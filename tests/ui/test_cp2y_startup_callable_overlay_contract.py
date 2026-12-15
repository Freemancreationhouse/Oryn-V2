"""CP2Y: GitHub overlays must ship the helper matching main.py's startup call.

CP2X source was correct but CP2X *small update* omitted the CP2W helper.
Users updating from CP2V kept a required `controller_idle` kw-only param,
causing TypeError after successful physical HOME. This test catches the issue.
"""
import ast
import inspect
import json
from pathlib import Path
from modules.connection.calibrated_home_reference import can_reuse_completed_calibrated_home

ROOT=Path(__file__).resolve().parents[2]


def _startup_reference_call():
    tree=ast.parse((ROOT/'main.py').read_text(encoding='utf-8'))
    calls=[n for n in ast.walk(tree) if isinstance(n,ast.Call)
           and isinstance(n.func,ast.Name)
           and n.func.id=='can_reuse_completed_calibrated_home']
    assert len(calls)==1, 'Exactly one HOME reference call expected'
    return calls[0]


def test_main_call_keyword_arguments_match_callable_signature():
    call=_startup_reference_call()
    named={kw.arg for kw in call.keywords if kw.arg is not None}
    sig=inspect.signature(can_reuse_completed_calibrated_home)
    required={name for name,param in sig.parameters.items()
              if param.default is inspect.Parameter.empty}
    assert required <= named, f'Unpassed required HOME args: {required-named}'
    assert named <= set(sig.parameters), f'Unsupported HOME args: {named-set(sig.parameters)}'
    # CP2V specifically required controller_idle, causing the observed Pi crash.
    assert 'controller_idle' not in required
    assert not call.args, 'Never use fragile positional HOME bridge parameters'


def test_completed_controller_ack_suffices_without_second_idle_poll():
    kwargs=dict(armed=True,connected=True,homing_mode=0,
                theta_calibrated=True,rho_calibrated=True,
                homing_success=True,position_uncertain=False,
                stop_requested=False,commanded_radius=0.0)
    assert can_reuse_completed_calibrated_home(**kwargs) is True
    for field,changed in [('homing_success',False),('connected',False),
                           ('position_uncertain',True),('stop_requested',True),
                           ('commanded_radius',0.5)]:
        assert can_reuse_completed_calibrated_home(**{**kwargs,field:changed}) is False


def test_incremental_release_always_includes_home_signature_dependency():
    manifest=json.loads((ROOT/'ORYN_CP2Y_HOME_HELPER_DEPENDENCY_MANIFEST.json').read_text())
    assert 'modules/connection/calibrated_home_reference.py' in manifest['github_update_paths']
    assert 'tests/ui/test_cp2y_startup_callable_overlay_contract.py' in manifest['github_update_paths']
    assert manifest['motion_driver_unchanged'] is True
