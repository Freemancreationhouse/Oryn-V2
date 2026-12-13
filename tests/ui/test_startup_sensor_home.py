"""Sensor startup HOME requires verified physical switch hardware."""
import unittest
from modules.connection.startup_home_policy import evaluate_startup_home

class StartupSensorHomeGate(unittest.TestCase):
    def test_default_blocks(self):
        allowed, reason = evaluate_startup_home(enabled=False, sensors_attested=False,
             homing_mode=0, theta_calibrated=True, rho_calibrated=True)
        self.assertEqual((allowed,reason), (False, 'disabled'))
    def test_sensorless_even_if_armed_blocks(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=True,
             homing_mode=0,theta_calibrated=True,rho_calibrated=True),
             (False,'sensor_mode_required'))
    def test_no_switch_attestation_blocks(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=False,
             homing_mode=1,theta_calibrated=True,rho_calibrated=True),
             (False,'physical_sensors_not_confirmed'))
    def test_missing_theta_blocks(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=True,
             homing_mode=1,theta_calibrated=False,rho_calibrated=True),
             (False,'calibration_required'))
    def test_missing_rho_blocks(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=True,
             homing_mode=1,theta_calibrated=True,rho_calibrated=False),
             (False,'calibration_required'))
    def test_busy_blocks(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=True,
             homing_mode=1,theta_calibrated=True,rho_calibrated=True,busy=True),
             (False,'controller_busy'))
    def test_sensor_hardware_and_calibration_pass(self):
        self.assertEqual(evaluate_startup_home(enabled=True,sensors_attested=True,
             homing_mode=1,theta_calibrated=True,rho_calibrated=True,busy=False),
             (True,'sensor_home_ready'))
    def test_no_surprise_motion_on_legacy_flag(self):
        from pathlib import Path
        main = (Path(__file__).resolve().parents[2] / 'main.py').read_text()
        self.assertIn('require_both_sensors=use_sensors', main)
        self.assertIn("startup_sensor_home_enabled", main)
        self.assertIn('if not (sensor_allowed or stop_allowed):',main)
        self.assertNotIn('unattended_opt_in or not state.home_on_connect',main)
    def test_strict_home_suppresses_fallback(self):
        from pathlib import Path
        c=(Path(__file__).resolve().parents[2]/'modules/connection/connection_manager.py').read_text()
        gate = c.index('if not (state.homed_x and state.homed_y):')
        fallback = c.index('if state.homed_x and not state.homed_y:',gate)
        self.assertIn('if require_both_sensors:',c[gate:fallback])
        self.assertIn('return',c[gate:fallback])
    def test_state_not_trusted_on_restart(self):
        from pathlib import Path
        s=(Path(__file__).resolve().parents[2]/'modules/core/state.py').read_text()
        self.assertIn('self.position_reference_verified = False',s)
        self.assertIn("data.get('startup_sensor_home_enabled', False)",s)
