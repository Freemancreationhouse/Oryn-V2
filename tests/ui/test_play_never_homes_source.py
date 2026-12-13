"""No-hardware safety contract: Play may never call physical HOME."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]


def test_play_never_issues_physical_home():
    src=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()
    assert (ROOT/'static/dist/oryn-v2-live.js').read_text()==src
    start=src.index('async function supervisedHomeIfNeeded(){')
    end=src.index('function requiresSafeRun(label){',start)
    block=src[start:end]
    assert '/send_home' not in block.replace('`/send_home`','')  # only comment reference allowed
    assert "await api('/api/motion/reference-status')" in block
    assert "await api('/api/motion/confirm-home',{confirmed_center:true})" in block
    assert "if(ref.position_uncertain===true)" in block
    assert 'const startupHomed=' in block
    assert "if(!(await supervisedHomeIfNeeded()))return;" in src
    assert "a==='home-machine'" in src
    assert "command('/send_home',{}" in src  # explicit home only
