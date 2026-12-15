"""ORYN Studio fresh execution sand overlay. Browser source checks only."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = (ROOT / "frontend/v2-native/oryn-v2-live.js").read_text(encoding="utf-8")
STYLE = (ROOT / "frontend/v2-native/oryn-v2.css").read_text(encoding="utf-8")
SERVER_SCRIPT = (ROOT / "static/dist/oryn-v2-live.js").read_text(encoding="utf-8")
SERVER_STYLE = (ROOT / "static/dist/oryn-v2.css").read_text(encoding="utf-8")

def test_source_and_deployed_scripts_remain_identical():
    assert SCRIPT == SERVER_SCRIPT and STYLE == SERVER_STYLE

def test_new_execution_resets_virtual_layer_in_both_change_paths():
    newfile = SCRIPT.split("async function ensureLiveFile(){", 1)[1].split("if(LIVE.points.length||",1)[0]
    repeat = SCRIPT.split("function receiveLiveStatus(next){", 1)[1].split("// At completion",1)[0]
    assert "tableBeginExecution();" in newfile
    assert "tableBeginExecution();" in repeat
    assert "tableKeepPrevious()" not in newfile
    assert "tableKeepPrevious()" not in repeat

def test_preview_never_draws_outside_visible_sand():
    parser = SCRIPT.split("function pointsForLive(coords){",1)[1].split("function waypointPosition",1)[0]
    assert "const radius=82*p[1];" in parser
    assert "simplifyLiveGeometry(raw,tolerance)" in parser
    renderer = SCRIPT.split("function tableMarkup(){",1)[1].split("function paintSharedTable",1)[0]
    assert "clip-path=\"url(#oryn-table-sand-boundary)\"" in renderer
    assert '<circle r="84"/>' in renderer

def test_reported_progress_only_and_sand_effects():
    assert "const live=tableTraceMark(LIVE.path,LIVE.length,tableDrawnLength(),false);" in SCRIPT
    assert "const drawn=tableDrawnLength()" in SCRIPT
    assert "oryn-ref-sand-bank" in SCRIPT
    assert ".oryn-ref-sand-bank" in STYLE
    assert "oryn-table-ball-marker" in SCRIPT
    assert "backend-REPORTED waypoint execution" in SCRIPT

def test_no_changes_to_machine_by_visual_update():
    """A source-only check: physical behavioral validation remains separate."""
    assert "function tableBeginExecution()" in SCRIPT
    assert "tableBeginExecution();" in SCRIPT
