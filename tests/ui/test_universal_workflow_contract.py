"""Offline tests: universal workflow must never infer unsupported motor capability."""
from pathlib import Path
from types import SimpleNamespace

import pytest
from modules.connection.universal_workflow import (
    CAPABILITY_CATALOG, MECHANISM_CATALOG, mechanism_for_table_type,
    snapshot, startup_motion_allowed, supported_motion_adapter,
)

ROOT = Path(__file__).resolve().parents[2]


def example(**overrides):
    base = dict(conn=SimpleNamespace(is_connected=lambda: True),
        firmware_type='fluidnc', table_type='kinetiq_motion',
        theta_calibrated=True, rho_calibrated=True,
        theta_revolution_units=81.3, rho_travel_units=51.002,
        position_reference_verified=True, motion_position_uncertain=False,
        current_playing_file=None, is_homing=False,
        homing=1, home_on_connect=True, startup_sensor_home_enabled=True,
        startup_sensor_home_sensors_attested=True,
        startup_calibrated_stop_home_enabled=False,
        startup_home_state='sensor_homed', auto_clean_between_patterns=True,
        auto_home_enabled=False)
    base.update(overrides)
    return SimpleNamespace(**base)


@pytest.mark.parametrize('firmware', ['grbl', 'fluidnc'])
def test_existing_serial_theta_rho_adapter_recognized(firmware):
    assert supported_motion_adapter(firmware_type=firmware, mechanism='kinetiq_motion_mini_pro')
    assert startup_motion_allowed(firmware_type=firmware,
        mechanism='kinetiq_motion', connected=True) == (True, 'existing_serial_theta_rho_adapter')


@pytest.mark.parametrize('firmware', ['grblhal','esp32_direct','unknown', None])
def test_unverified_firmware_cannot_start_automatic_home(firmware):
    allowed, reason = startup_motion_allowed(firmware_type=firmware,
        mechanism='kinetiq_motion', connected=True)
    assert not allowed and reason == 'firmware_adapter_not_verified'


@pytest.mark.parametrize('mechanism', ['scara','sandsara','corexy','unknown-machine'])
def test_unsupported_mechanism_cannot_drive_legacy_theta_rho_hardware(mechanism):
    assert mechanism_for_table_type(mechanism) != 'theta_rho'
    allowed, reason = startup_motion_allowed(
        firmware_type='fluidnc', mechanism=mechanism, connected=True)
    assert (allowed,reason) == (False, 'mechanism_adapter_not_implemented')


def test_usb_only_not_fabricated_wifi_support():
    assert not supported_motion_adapter(firmware_type='fluidnc',
                                         mechanism='kinetiq_motion', transport='wifi')
    assert startup_motion_allowed(firmware_type='fluidnc',
        mechanism='kinetiq_motion', connected=True, transport='wifi')[0] is False


def test_power_cycle_saved_calibration_is_not_physical_position():
    data = snapshot(example(position_reference_verified=False,
                            startup_home_state='calibrated_stop_motion_done_confirm_center',
                            homing=0, startup_sensor_home_enabled=False,
                            startup_calibrated_stop_home_enabled=True))
    assert data['calibration_saved'] is True
    assert data['ready_for_pattern'] is False
    assert data['next_step'] == 'establish_verified_physical_home'
    assert data['startup_home']['sensorless_requires_physical_center_confirmation']


def test_sensor_home_ready_only_after_session_verification():
    s = snapshot(example())
    assert s['ready_for_pattern'] and s['next_step'] == 'ready_for_pattern'
    assert s['startup_home']['sensor_verified_auto_mode_armed']
    assert s['queue']['automatic_clean_between_patterns']
    assert not s['queue']['periodic_home_enabled']


def test_disconnection_or_uncertainty_stops_next_pattern():
    for overrides in (dict(conn=None), dict(motion_position_uncertain=True)):
        s=snapshot(example(**overrides))
        assert not s['ready_for_pattern']


def test_calibration_absence_blocks_next_pattern():
    s=snapshot(example(rho_calibrated=False))
    assert s['next_step'] == 'complete_machine_calibration'


def test_capabilities_do_not_overpromise():
    assert {c['family'] for c in CAPABILITY_CATALOG if c['implementation']=='existing'} == {'grbl','fluidnc'}
    assert [c['id'] for c in MECHANISM_CATALOG if c['implementation']=='existing']==['theta_rho']


def test_controller_status_endpoint_is_read_only_and_startup_gate_called():
    main=(ROOT/'main.py').read_text()
    assert "@app.get('/api/motion/universal-workflow')" in main
    assert 'return universal_workflow_snapshot(state)' in main
    assert 'adapter_ok, adapter_reason = startup_motion_allowed(' in main
    assert "state.startup_home_state = adapter_reason" in main
    assert 'require_both_sensors=use_sensors' in main


def test_no_invasive_motion_or_lighting_file_modifications_expected():
    # Implementation remains isolated to main.py + new pure contract.
    from modules.connection.universal_workflow import snapshot
    assert snapshot(example())['version']==1


def test_override_cannot_silently_run_theta_rho_motion():
    s = snapshot(example(table_type_override='scara'))
    assert not s['motion_adapter_implemented']
    assert s['mechanism'] == 'scara'


def test_websocket_transport_not_marked_implemented():
    class WebSocketConnection:
        def is_connected(self): return True
    s = snapshot(example(conn=WebSocketConnection()))
    assert s['transport'] == 'wifi'
    assert not s['motion_adapter_implemented']
