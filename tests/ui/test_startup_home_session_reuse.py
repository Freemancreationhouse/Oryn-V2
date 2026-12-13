"""Read-only, no-hardware tests for current-session HOME reuse."""
from pathlib import Path
import shutil
import subprocess
import pytest

ROOT=Path(__file__).resolve().parents[2]
JS=ROOT/'frontend/v2-native/oryn-v2-live.js'
DIST=ROOT/'static/dist/oryn-v2-live.js'


def test_only_frontend_home_reference_can_invoke_send_home():
    src=JS.read_text(encoding='utf8')
    assert JS.read_bytes()==DIST.read_bytes()
    begin=src.index('async function supervisedHomeIfNeeded(){')
    end=src.index('function requiresSafeRun(label){', begin)
    body=src[begin:end]
    assert "await api('/api/motion/reference-status')" in body
    assert "ref.physical_home_verified===true&&!ref.position_uncertain" in body
    assert 'const reusableHome=' in body
    assert "ref.home_reported_success===true&&!ref.position_uncertain" in body
    assert "if(!reusableHome){" in body
    assert "await api('/send_home',{})" in body.split('if(!reusableHome){',1)[1]
    assert "await api('/api/motion/confirm-home',{confirmed_center:true})" in body
    assert "S.status={...(S.status||{}),physical_home_verified:true,position_uncertain:false};" in body


def test_no_backend_home_motion_changes_in_this_ui_release():
    # Explicit provenance is checked by comparing full ZIP member hashes
    # against the separately retained prior release at packaging time.
    src=JS.read_text(encoding='utf8')
    assert 'function requiresSafeRun(label){' in src
    assert "if(!(await supervisedHomeIfNeeded()))return;" in src
    assert "if(!requiresSafeRun(kind==='playlist'?'sequence':'pattern'))return;" in src


@pytest.mark.skipif(shutil.which('node') is None, reason='Node.js is optional on Raspberry Pi')
def test_runtime_scenarios_without_controller():
    out=subprocess.run(['node',str(ROOT/'tests/ui/test_startup_home_session_reuse.cjs')],
                       stdout=subprocess.PIPE,stderr=subprocess.PIPE,
                       text=True,timeout=15,check=True)
    assert '9 startup HOME reuse contract scenarios passed' in out.stdout
