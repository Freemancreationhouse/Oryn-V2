"""CP30 safe-stop and minimal Studio UI regressions.

The controlled change must never claim an uncertain endpoint is verified,
or send HOME / realtime motor commands from a browser page.
"""
from pathlib import Path
import ast
import asyncio
from types import SimpleNamespace
import pytest
from fastapi import HTTPException

ROOT = Path(__file__).resolve().parents[2]
JS=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()
MAIN=(ROOT/'main.py').read_text()
PM=(ROOT/'modules/core/pattern_manager.py').read_text()


def _extract_route(state, lock=True):
    module=ast.parse(MAIN)
    fn=next(x for x in module.body if isinstance(x,ast.AsyncFunctionDef) and x.name=='stop_at_confirmed_waypoint')
    fn.decorator_list=[]
    conn=state.conn
    fake_mgr=SimpleNamespace(get_pattern_lock=lambda:SimpleNamespace(locked=lambda:lock))
    ns={'state':state,'pattern_manager':fake_mgr,'HTTPException':HTTPException,
        'logger':SimpleNamespace(info=lambda *a,**k:None)}
    exec(compile(ast.fix_missing_locations(ast.Module(body=[fn],type_ignores=[])),str(ROOT/'main.py'),'exec'),ns)
    return ns['stop_at_confirmed_waypoint']


def _state(**kw):
    defaults=dict(conn=SimpleNamespace(is_connected=lambda:True),current_playing_file='star.thr',
        stop_requested=False,pause_requested=False,is_homing=False,
        position_reference_verified=True,motion_position_uncertain=False,
        orderly_stop_requested=False,orderly_stop_verified=False)
    defaults.update(kw)
    return SimpleNamespace(**defaults)


def test_orderly_stop_request_only_sets_intent():
    s=_state()
    result=asyncio.run(_extract_route(s)())
    assert result['accepted'] and result['state']=='finishing_buffered_moves'
    assert s.orderly_stop_requested and not s.orderly_stop_verified
    # This action cannot itself send HOME, feed hold, serial reset or stop_actions.
    route=MAIN.split("@app.post('/api/v2/motion/stop-at-confirmed-waypoint'",1)[1].split('@app.post("/stop_execution")',1)[0]
    for forbidden in ('send_home(', 'connection_manager.home(', 'stop_actions(', 'soft_reset(', "send('!')"):
        assert forbidden not in route


def test_repeated_orderly_stop_request_is_idempotent():
    s=_state(orderly_stop_requested=True)
    r=asyncio.run(_extract_route(s)())
    assert r['accepted'] and r['repeated'] is True


@pytest.mark.parametrize('fault',[
    {'conn':SimpleNamespace(is_connected=lambda:False)},
    {'current_playing_file':None},
    {'stop_requested':True},
    {'pause_requested':True},
    {'is_homing':True},
    {'position_reference_verified':False},
    {'motion_position_uncertain':True},
])
def test_no_orderly_stop_in_uncertain_state(fault):
    s=_state(**fault)
    with pytest.raises(HTTPException) as e:
        asyncio.run(_extract_route(s)())
    assert e.value.status_code==409
    assert not s.orderly_stop_requested


def test_endpoint_verification_fail_closed_and_playlist_does_not_advance():
    assert "context='orderly stop endpoint' if orderly_ended else 'pattern finish'" in PM
    assert 'state.orderly_stop_verified = True' in PM
    assert 'state.motion_position_uncertain = True' in PM
    assert 'state.position_reference_verified = False' in PM
    assert "if (state.orderly_stop_verified and state.position_reference_verified" in PM
    assert 'if not completed:' in PM
    assert 'return' in PM.split('if not completed:',1)[1]
    assert 'state.orderly_stop_requested = False' in MAIN
    assert 'state.orderly_stop_verified = False' in MAIN


def test_clean_choice_is_kept_over_studio_redraw():
    assert "S.preExecution=e.target.value" in JS
    assert "localStorage.setItem('oryn-studio-pre-execution',S.preExecution)" in JS
    assert "const prep=S.preExecution;" in JS
    for mode in ('none','adaptive','clear_from_in','clear_from_out'):
        assert f"S.preExecution==='{mode}'?'selected':''" in JS
    assert "localStorage.setItem('oryn-studio-clean-file',S.clean)" in JS
    assert "if(cleanFiles.includes(clean))S.clean=clean" in JS


def test_minimal_focus_and_table_view_are_present_without_motion_change():
    assert "if(a==='toggle-focus')" in JS
    assert "data-action=\"toggle-focus\"" in JS
    assert "data-action=\"viewer-vector\"" in JS
    assert "data-action=\"viewer-live\"" in JS
    assert 'oryn-view-changed' in JS
    for name in ('main.py','modules/core/pattern_manager.py'):
        assert (ROOT/name).exists()
    assert JS==(ROOT/'static/dist/oryn-v2-live.js').read_text()
    assert (ROOT/'frontend/v2-native/oryn-v2.css').read_text()==(ROOT/'static/dist/oryn-v2.css').read_text()
