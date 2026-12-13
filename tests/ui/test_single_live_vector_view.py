"""ORYN Studio single-viewport UI contract; no motor/controller code touched."""
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
JS=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text(encoding='utf-8')
CSS=(ROOT/'frontend/v2-native/oryn-v2.css').read_text(encoding='utf-8')


def test_only_one_active_view_in_home_and_studio():
    assert 'oryn-ref-dualcanvas' not in JS
    assert JS.count('${oneTableViewer()}') == 2
    assert "vector?`<div class=\"oryn-ref-vector-stage\"" in JS
    assert "`:sandScene()}" in JS


def test_accessible_tab_buttons_share_state():
    view=JS.split('function viewSwitcher(){',1)[1].split('function oneTableViewer(){',1)[0]
    assert 'aria-pressed=' in view
    assert 'data-action="viewer-vector"' in view
    assert 'data-action="viewer-live"' in view
    assert 'Vector' in view and 'Live Board' in view
    assert "tableView:'live'" in JS
    assert "S.tableView=(a==='viewer-vector'||a==='view-art')?'vector':'live'" in JS


def test_switch_does_not_call_hardware_routes_or_reset_progress():
    branch=JS.split("if(['viewer-vector','viewer-live','view-art','view-live'].includes(a)){",1)[1].split('if(a===\'more\')',1)[0]
    assert 'draw()' in branch
    for unexpected in ['command(', 'fetch(', 'api(', 'LIVE=', 'tableBeginExecution(', 'safePrepareAndRun']:
        assert unexpected not in branch


def test_live_table_and_vector_have_distinct_renderer_but_shared_position():
    scene=JS.split('function oneTableViewer(){',1)[1].split('function queueVisualPanel(){',1)[0]
    assert 'activePattern()?liveCanvas():svgFor(S.coords,S.rotation)' in scene
    assert 'sandScene()' in scene
    assert 'function sandScene(){' in JS
    assert 'function tableMarkup(){' in JS


def test_unchanged_locked_branding_and_effects():
    assert 'ORYN_LOCKED_LOGO' in JS
    assert '/static/oryn-studio-logo.png' in JS
    assert 'function studioLightBridge()' in JS
    assert '.oryn-ref-one-view' in CSS
    assert 'oryn-ref-view-switch' in CSS
    assert JS.encode()==(ROOT/'static/dist/oryn-v2-live.js').read_bytes()
    assert CSS.encode()==(ROOT/'static/dist/oryn-v2.css').read_bytes()
