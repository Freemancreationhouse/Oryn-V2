"""No-hardware startup state contract; Dune-compatible assumed hard-stop reference."""
from pathlib import Path
from types import SimpleNamespace
from modules.connection.calibrated_home_reference import can_reuse_completed_calibrated_home as ready

ROOT=Path(__file__).resolve().parents[2]
BASE=dict(armed=True, connected=True, homing_mode=0,
          theta_calibrated=True, rho_calibrated=True,
          homing_success=True,
          position_uncertain=False, stop_requested=False,
          commanded_radius=0.0)


def test_acknowledged_armed_hardstop_is_operationally_referenced():
    assert ready(**BASE)


def test_failure_cases_never_acquire_trust():
    for key,value in {
        'armed':False, 'connected':False, 'homing_mode':1,
        'theta_calibrated':False,'rho_calibrated':False,
        'homing_success':False,
        'position_uncertain':True,'stop_requested':True,
        'commanded_radius':0.2
    }.items():
        assert not ready(**{**BASE,key:value}),key
    assert not ready(**{**BASE,'homing_success':None})
    for bad in [None,float('nan'),float('inf'),'not a number']:
        assert not ready(**{**BASE,'commanded_radius':bad})


def test_startup_bridge_trusts_home_executor_terminal_ack_without_second_poll():
    src=(ROOT/'main.py').read_text()
    block=src[src.index('async def connect_and_home():'):src.index('    # Initialize LED controller based on saved configuration')]
    assert block.index('success = await asyncio.to_thread(connection_manager.home') < block.index("state.home_reference_kind = 'calibrated_stop_assumed'")
    # A successful connection_manager.home() already checked the controller's
    # original jog, full travel and Idle state. Duplicated polling caused false negatives.
    assert 'controller_idle = await connection_manager.check_idle_async' not in block
    assert "state.startup_home_state = 'calibrated_stop_referenced'" in block
    assert "state.startup_home_state = 'calibrated_stop_reference_unconfirmed'" in block
    assert 'state.position_reference_verified = False' in block
    assert 'state.position_reference_verified = True' in block
    assert 'require_both_sensors=use_sensors' in block


def test_no_second_idle_check_or_home_command_on_successful_boot():
    src=(ROOT/'main.py').read_text()
    block=src[src.index('async def connect_and_home():'):src.index('    # Initialize LED controller based on saved configuration')]
    assert block.count('connection_manager.home, 120') == 1
    assert block.count('connection_manager.check_idle_async') == 0
    assert "home_reference_kind = 'calibrated_stop_assumed'" in block


def test_references_advertise_method_not_false_sensor_proof():
    src=(ROOT/'main.py').read_text()
    assert "kind in ('physical_sensors', 'operator_confirmed')" in src
    assert "'physical_home_verified': bool(ready" in src
    assert "'home_reference_ready': ready" in src
    assert "'home_reference_kind': kind" in src
    js=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()
    assert 'if(ref.home_reference_ready===true)' in js
    assert 'home_reference_kind' in js
    assert "'Mechanical-stop HOME accepted without another motor move or prompt." in js
    assert "await api('/send_home',{})" not in js[js.index('async function supervisedHomeIfNeeded(){'):js.index('function requiresSafeRun(label){')]
    assert js==(ROOT/'static/dist/oryn-v2-live.js').read_text()


def test_status_fields_do_not_claim_hardstop_sensor_proof():
    import ast
    src=(ROOT/'main.py').read_text()
    node=next(x for x in ast.parse(src).body if isinstance(x, ast.FunctionDef) and x.name=='_home_reference_fields')
    node.decorator_list=[]
    namespace={'state':None}
    exec(compile(ast.fix_missing_locations(ast.Module(body=[node],type_ignores=[])),str(ROOT/'main.py'),'exec'),namespace)
    conn=SimpleNamespace(is_connected=lambda:True)
    for kind,phys in [('calibrated_stop_assumed',False),('physical_sensors',True),('operator_confirmed',True)]:
        namespace['state']=SimpleNamespace(position_reference_verified=True,motion_position_uncertain=False,conn=conn,home_reference_kind=kind)
        fields=namespace['_home_reference_fields']()
        assert fields['home_reference_ready'] is True
        assert fields['physical_home_verified'] is phys
    namespace['state']=SimpleNamespace(position_reference_verified=False,motion_position_uncertain=False,conn=conn,home_reference_kind='calibrated_stop_assumed')
    assert namespace['_home_reference_fields']()['home_reference_ready'] is False
    namespace['state']=SimpleNamespace(position_reference_verified=True,motion_position_uncertain=True,conn=conn,home_reference_kind='calibrated_stop_assumed')
    assert namespace['_home_reference_fields']()['home_reference_ready'] is False
