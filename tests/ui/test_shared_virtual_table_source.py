"""ORYN Studio one-table source contract (UI-only / no hardware movement)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
JS = ROOT / 'frontend' / 'v2-native' / 'oryn-v2-live.js'
DIST = ROOT / 'static' / 'dist' / 'oryn-v2-live.js'


def test_two_deployed_javascript_copies_are_identical():
    assert JS.read_bytes() == DIST.read_bytes()


def test_one_shared_table_renderer_for_home_studio_and_lighting():
    src = JS.read_text(encoding='utf-8')
    assert 'const TABLE_SURFACE=' in src
    assert 'function sandScene(){' in src
    assert src.count('function sandScene(){') == 1
    assert src.count('${oneTableViewer()}') == 2  # Home and Studio share the switchable viewport
    assert 'function oneTableViewer(){' in src
    assert 'sandScene()' in src.split('function oneTableViewer(){',1)[1].split('function queueVisualPanel(){',1)[0]
    assert '${sandScene(S.coords,S.rotation)}' not in src


def test_selected_pattern_not_prerendered_on_sand():
    src = JS.read_text(encoding='utf-8')
    scene = src.split('function sandScene(){', 1)[1].split('function viewSwitcher()', 1)[0]
    assert 'tableMarkup()' in scene
    assert 'S.coords' not in scene and 'S.rotation' not in scene
    assert '/static/oryn-sand-table.png' in scene


def test_live_progress_is_not_future_position_projection():
    src = JS.read_text(encoding='utf-8')
    assert 'waypointPosition(LIVE.displayed)' in src
    assert 'acceptReportedProgress()' in src
    assert 'tableBeginExecution()' in src
    assert 'clip-path="url(#oryn-table-sand-boundary)"' in src
    assert 'not a physical camera' in src


def test_index_cache_busting_is_updated_and_mirrored():
    html = (ROOT / 'frontend' / 'v2-native' / 'index.html').read_bytes()
    assert html == (ROOT / 'static' / 'dist' / 'index.html').read_bytes()
    assert b'ORYN-STUDIO-AUTO-CONNECTION-DISPLAY-20261216' in html
