"""Read-only, fail-closed universal ORYN controller/machine workflow contract.

The current Raspberry Pi application has a calibrated Theta/Rho executor and a
USB serial GRBL-compatible transport. Its connection manager includes a WebSocket
class but does not select it during normal automatic connection. A modular *contract* is not evidence of
new SCARA, CoreXY, Pi wireless motion or grblHAL implementations. The separate
native Android project has documented ESP32-direct playback; it is not contained
in this Pi source distribution. Those require
independent adapters, safety validation and owner-native hardware acceptance.

Never trust saved coordinates as a physical HOME measurement. This module does
no device I/O and makes no movement requests.
"""
from __future__ import annotations

from typing import Any

SUPPORTED_FIRMWARE = frozenset({'grbl', 'fluidnc'})
POLAR_TYPES = frozenset({'kinetiq_motion', 'kinetiq_motion_mini', 'dune_weaver', 'dune_weaver_mini'})

CAPABILITY_CATALOG = (
    {'name': 'USB serial GRBL', 'family': 'grbl', 'transport': 'usb_serial',
     'implementation': 'existing', 'physical_acceptance': 'machine_specific'},
    {'name': 'USB serial FluidNC', 'family': 'fluidnc', 'transport': 'usb_serial',
     'implementation': 'existing', 'physical_acceptance': 'machine_specific'},
    {'name': 'USB serial grblHAL', 'family': 'grblhal', 'transport': 'usb_serial',
     'implementation': 'firmware_detection_exists_adapter_validation_required',
     'physical_acceptance': 'pending'},
    {'name': 'ESP32 / MKS DLC32 with FluidNC over USB serial', 'family': 'fluidnc_esp32',
     'transport': 'usb_serial', 'implementation': 'existing_fluidnc_protocol_and_firmware_profiles',
     'physical_acceptance': 'machine_specific'},
    {'name': 'ESP32 custom GPIO calibration firmware', 'family': 'esp32_gpio_calibration',
     'transport': 'usb_serial', 'implementation': 'existing_calibration_sketch_only',
     'physical_acceptance': 'not_pattern_executor'},
    {'name': 'Standalone ESP32-direct native Android', 'family': 'android_direct_esp32',
     'transport': 'wifi', 'implementation': 'separate_android_project_documented',
     'physical_acceptance': 'native_device_recheck_required'},
    {'name': 'Pi WebSocketConnection class', 'family': 'pi_websocket', 'transport': 'wifi',
     'implementation': 'connection_class_present_not_auto_selected',
     'physical_acceptance': 'native_wifi_executor_not_accepted'},
)

# This is a source audit, not a claim that a binary/APK shipped with this archive.
PLATFORM_CATALOG = (
    {'name': 'Raspberry Pi / Linux server', 'id': 'pi',
     'implementation': 'existing_runtime_source', 'acceptance': 'owner_motion_pass_prior_checkpoints'},
    {'name': 'Windows desktop', 'id': 'windows',
     'implementation': 'pyinstaller_and_inno_setup_build_sources_in_this_repository',
     'acceptance': 'installer_build_and_clean_pc_native_recheck_required'},
    {'name': 'Android / phone browser', 'id': 'android_browser',
     'implementation': 'installable_web_app_manifest_and_service_workers_present',
     'acceptance': 'offline_control_and_native_install_not_proved_by_manifest'},
    {'name': 'Standalone Android app', 'id': 'android_native',
     'implementation': 'independent_android_v10_4_1_project_not_in_this_repository',
     'acceptance': 'source_report_offline_tests_pass_apk_native_recheck_required'},
)

MECHANISM_CATALOG = (
    {'name': 'Theta–Rho', 'id': 'theta_rho', 'implementation': 'existing',
     'physical_acceptance': 'machine_specific'},
    {'name': 'SCARA', 'id': 'scara', 'implementation': 'not_implemented',
     'physical_acceptance': 'pending'},
    {'name': 'CoreXY', 'id': 'corexy', 'implementation': 'not_implemented',
     'physical_acceptance': 'pending'},
)


def mechanism_for_table_type(table_type: Any) -> str:
    """Unknown physical machine types MUST NOT silently use Theta/Rho moves."""
    if table_type is None or table_type == '':
        # Historic firmware-probed table_type is null before successful serial
        # initialization. This is the only currently shipped motion mechanism.
        return 'theta_rho'
    name = str(table_type).strip().lower()
    if name in POLAR_TYPES or name.startswith('kinetiq_motion'):
        return 'theta_rho'
    if 'scara' in name or 'sandsara' in name:
        return 'scara'
    if 'corexy' in name:
        return 'corexy'
    return 'unrecognized'


def supported_motion_adapter(*, firmware_type: Any, mechanism: Any,
                             transport: str = 'usb_serial') -> bool:
    """True only for existing serial Theta/Rho execution implementation."""
    return (str(firmware_type or '').strip().lower() in SUPPORTED_FIRMWARE
            and mechanism_for_table_type(mechanism) == 'theta_rho'
            and transport == 'usb_serial')


def startup_motion_allowed(*, firmware_type: Any, mechanism: Any,
                           connected: bool, transport: str = 'usb_serial') -> tuple[bool, str]:
    """Protects auto-HOME from being dispatched to unverified controller families."""
    if not connected:
        return False, 'controller_disconnected'
    if mechanism_for_table_type(mechanism) != 'theta_rho':
        return False, 'mechanism_adapter_not_implemented'
    if transport != 'usb_serial':
        return False, 'motion_transport_not_implemented'
    if str(firmware_type or '').strip().lower() not in SUPPORTED_FIRMWARE:
        return False, 'firmware_adapter_not_verified'
    return True, 'existing_serial_theta_rho_adapter'


def transport_for_connection(connection: Any) -> str:
    """Report actual connection class; Wi-Fi remains unvalidated for Pi motion."""
    if connection is not None and 'websocket' in type(connection).__name__.lower():
        return 'wifi'
    return 'usb_serial'


def _effective_mechanism_type(state: Any) -> Any:
    return getattr(state, 'table_type_override', None) or getattr(state, 'table_type', None)


def snapshot(state: Any) -> dict:
    """Return only observable, non-secret status. Never query a running controller."""
    try:
        connected = bool(state.conn and state.conn.is_connected())
    except Exception:
        connected = False
    firmware = str(getattr(state, 'firmware_type', None) or 'unknown').lower()
    mechanism_type = _effective_mechanism_type(state)
    mechanism = mechanism_for_table_type(mechanism_type)
    transport = transport_for_connection(getattr(state, 'conn', None))
    possible, reason = startup_motion_allowed(
        firmware_type=firmware, mechanism=mechanism_type,
        connected=connected, transport=transport)
    calibrated = bool(getattr(state, 'theta_calibrated', False)
                      and getattr(state, 'rho_calibrated', False)
                      and getattr(state, 'theta_revolution_units', None)
                      and getattr(state, 'rho_travel_units', None))
    position_verified = bool(getattr(state, 'position_reference_verified', False))
    uncertain = bool(getattr(state, 'motion_position_uncertain', False))
    idle = not bool(getattr(state, 'current_playing_file', None) or
                    getattr(state, 'is_homing', False))
    physical_sensor_mode = int(getattr(state, 'homing', 0) or 0) == 1
    sensors_attested = bool(getattr(state, 'startup_sensor_home_sensors_attested', False))
    sensor_home_armed = bool(getattr(state, 'home_on_connect', True)
                             and getattr(state, 'startup_sensor_home_enabled', False)
                             and physical_sensor_mode and sensors_attested)
    calibrated_stop_armed = bool(getattr(state, 'home_on_connect', True)
                                  and getattr(state, 'startup_calibrated_stop_home_enabled', False)
                                  and not physical_sensor_mode)
    ready = bool(possible and calibrated and position_verified and not uncertain and idle)
    # All build targets use one abstract workflow; support still depends on
    # real adapter+physical hardware, not on labels or saved calibration.
    if not connected:
        next_step = 'connect_controller'
    elif not possible:
        next_step = 'validate_controller_and_mechanism'
    elif not calibrated:
        next_step = 'complete_machine_calibration'
    elif uncertain or not position_verified:
        next_step = 'establish_verified_physical_home'
    elif not idle:
        next_step = 'wait_for_idle'
    else:
        next_step = 'ready_for_pattern'
    return {
        'version': 1,
        'catalog_revision': 2,
        'transport': transport,
        'firmware': firmware,
        'mechanism': mechanism,
        'connected': connected,
        'motion_adapter_implemented': possible,
        'adapter_reason': reason,
        'calibration_saved': calibrated,
        'position_reference_verified_this_session': position_verified,
        'reference_kind': (str(getattr(state, 'home_reference_kind', 'none')) if position_verified else 'none'),
        'position_uncertain': uncertain,
        'startup_home': {
            'state': str(getattr(state, 'startup_home_state', 'disabled')),
            'sensor_verified_auto_mode_armed': sensor_home_armed,
            'calibrated_stop_supervised_mode_armed': calibrated_stop_armed,
            'sensorless_requires_physical_center_confirmation': (calibrated_stop_armed and not position_verified),
            'sensorless_assumes_stop_as_reference_when_controller_acknowledges': calibrated_stop_armed,
        },
        'queue': {
            'automatic_clean_between_patterns': bool(getattr(state, 'auto_clean_between_patterns', True)),
            'requires_verified_position_to_continue': True,
            'periodic_home_enabled': bool(getattr(state, 'auto_home_enabled', False)),
        },
        'ready_for_pattern': ready,
        'next_step': next_step,
        'capabilities': {
            'controllers': list(CAPABILITY_CATALOG),
            'mechanisms': list(MECHANISM_CATALOG),
            'platforms': list(PLATFORM_CATALOG),
        },
        'note': ('This is controller-reported position, not independent ball sensing. '
                 'Unattended HOME requires physically verified HOME feedback; '
                 'SCARA/CoreXY and standalone Pi Wi-Fi motion are not validated in this build. '
                 'Pi WebSocket source exists but auto-connect uses USB; separate Android '
                 'native ESP32 Direct project has its own motion implementation.'),
    }
