"""Prevent fake cross-table chords caused by uniform THR point skipping.

No movement, firmware or motor math is exercised by these UI tests.
"""
from pathlib import Path
import shutil
import subprocess
import pytest

ROOT=Path(__file__).resolve().parents[2]
JS=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()


def test_geometry_renderer_does_not_stride_skip_curve_points():
    parser=JS.split('function pointsForLive(coords){',1)[1].split('function waypointPosition(index){',1)[0]
    assert 'Math.ceil(input.length/3500)' not in parser
    assert 'simplifyLiveGeometry(raw,tolerance)' in parser
    assert 'sourceIndices.push(q.i)' in parser
    assert 'return {points,sourceIndices,sourceCount:input.length' in parser
    assert 'liveSourceWaypointIndex(sourcePoint)' in JS


def test_static_dist_is_identical_and_cache_changed():
    assert JS == (ROOT/'static/dist/oryn-v2-live.js').read_text()
    for p in ['frontend/v2-native/index.html','static/dist/index.html']:
        assert 'ORYN-STUDIO-AUTO-CONNECTION-DISPLAY-20261216' in (ROOT/p).read_text()


def test_only_ui_changes_in_release_contract():
    assert 'G91 G21 G1' not in JS
    assert 'function pointsForLive' in JS
    assert 'backend-REPORTED waypoint execution' in JS


@pytest.mark.skipif(not shutil.which('node'),reason='Node is not installed')
def test_curve_and_source_progress_rdp_runtime():
    # Execute precisely the production path simplifier, not a rewritten Python model.
    begin=JS.index('function simplifyLiveGeometry(')
    end=JS.index('\nfunction waypointPosition(index){',begin)
    production=JS[begin:end]
    program=production+'''
const n=36000,coords=[];
for(let i=0;i<n;i++){
 const a=i*.018, r=.7+.12*Math.sin(i*.004);
 coords.push([a,r]);
}
const out=pointsForLive(coords);
if(!(out.points.length>3500&&out.points.length<n))throw Error('curve unexpectedly decimated or no simplification');
if(out.sourceIndices[0]!==0||out.sourceIndices.at(-1)!==n-1)throw Error('source endpoints missing');
const LIVE={sourceIndices:out.sourceIndices};
for(const target of [0,1,10,500,15000,n-2,n-1]){
 const idx=liveSourceWaypointIndex(target);
 const lo=out.sourceIndices[Math.floor(idx)],hi=out.sourceIndices[Math.ceil(idx)];
 if(lo>target||hi<target)throw Error('progress source mapping wrong');
}
// A slow circle should not acquire fake chord shortcuts over long gaps.
const uniform=Array.from({length:8001},(_,i)=>[i*Math.PI*2/8000,1]);
const circle=pointsForLive(uniform);
if(circle.points.length<=4||circle.points.length>=8001)throw Error('circle fidelity or complexity wrong');
console.log('curve fidelity, source progression, and circle geometry PASS');
'''
    result=subprocess.run(['node','-e',program],capture_output=True,text=True,timeout=20)
    assert result.returncode == 0,result.stderr
