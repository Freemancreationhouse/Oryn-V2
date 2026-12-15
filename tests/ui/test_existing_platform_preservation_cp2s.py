"""CP2S preservation contract: existing sources are not missing features."""
from pathlib import Path
import importlib.util
from modules.connection.universal_workflow import (
    CAPABILITY_CATALOG, PLATFORM_CATALOG, snapshot, startup_motion_allowed,
)

ROOT = Path(__file__).resolve().parents[2]


def test_esp32_fluidnc_is_existing_not_future_only():
    controller = next(c for c in CAPABILITY_CATALOG if c['family'] == 'fluidnc_esp32')
    assert controller['implementation'] == 'existing_fluidnc_protocol_and_firmware_profiles'
    assert (ROOT / 'firmware/kinetiq_motion_mini_pro/config (28BYJ-48 variant).yaml').exists()
    assert startup_motion_allowed(firmware_type='fluidnc', mechanism='kinetiq_motion',
        connected=True, transport='usb_serial')[0]


def test_pi_websocket_is_visible_without_claiming_auto_motion():
    entry = next(c for c in CAPABILITY_CATALOG if c['family'] == 'pi_websocket')
    assert entry['implementation'] == 'connection_class_present_not_auto_selected'
    assert not startup_motion_allowed(firmware_type='fluidnc',
        mechanism='kinetiq_motion', connected=True, transport='wifi')[0]
    source = (ROOT / 'modules/connection/connection_manager.py').read_text()
    assert 'class WebSocketConnection(BaseConnection):' in source
    assert '# state.conn = WebSocketConnection(' in source


def test_existing_windows_and_android_distinction():
    platforms = {p['id']: p for p in PLATFORM_CATALOG}
    assert {'pi', 'windows', 'android_browser', 'android_native'} <= platforms.keys()
    assert 'not_in_this_repository' in platforms['android_native']['implementation']
    assert (ROOT / 'packaging/windows/ORYN.spec').is_file()
    assert (ROOT / 'packaging/windows/ORYN.iss').is_file()
    assert (ROOT / 'static/site.webmanifest').is_file()
    assert not (ROOT / 'app/src/main/AndroidManifest.xml').is_file()


def test_audit_is_read_only_and_can_check_all_evidence():
    spec = importlib.util.spec_from_file_location(
        'oryn_audit', ROOT / 'scripts/audit_oryn_existing_capabilities.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    result = module.audit(ROOT)
    assert result['source_checks_pass']
    assert len(result['source_checks']) >= 16
    source = (ROOT / 'scripts/audit_oryn_existing_capabilities.py').read_text()
    for forbidden in ('serial.Serial(', 'home(', 'send_grbl_coordinates(', 'subprocess.run('):
        assert forbidden not in source


def test_universal_snapshot_stays_backward_compatible():
    from types import SimpleNamespace
    state=SimpleNamespace(conn=SimpleNamespace(is_connected=lambda: True),
                          firmware_type='fluidnc', table_type='kinetiq_motion',
                          theta_calibrated=True, rho_calibrated=True,
                          theta_revolution_units=81.3, rho_travel_units=51.002,
                          position_reference_verified=True, motion_position_uncertain=False,
                          current_playing_file=None, is_homing=False)
    result=snapshot(state)
    assert result['version'] == 1
    assert result['catalog_revision'] == 2
    assert result['ready_for_pattern'] is True
    assert 'platforms' in result['capabilities']
