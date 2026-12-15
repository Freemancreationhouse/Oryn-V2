"""Tests for explicitly armed sensorless HOME on startup (never physical sensing)."""
import unittest
from pathlib import Path
from modules.connection.startup_home_policy import evaluate_calibrated_stop_startup_home

class TestCalibratedStopStartup(unittest.TestCase):
    def test_default_does_not_move(self):
        self.assertEqual(evaluate_calibrated_stop_startup_home(
            enabled=False, homing_mode=0, theta_calibrated=True,
            rho_calibrated=True), (False,'calibrated_stop_disabled'))
    def test_both_calibrations_needed(self):
        for t,r in [(False,True),(True,False),(False,False)]:
            with self.subTest(theta=t,rho=r):
                self.assertEqual(evaluate_calibrated_stop_startup_home(
                    enabled=True, homing_mode=0,theta_calibrated=t,rho_calibrated=r),
                    (False,'calibration_required'))
    def test_sensor_mode_must_not_take_hardstop_branch(self):
        self.assertEqual(evaluate_calibrated_stop_startup_home(
            enabled=True, homing_mode=1, theta_calibrated=True,rho_calibrated=True),
            (False,'calibrated_stop_mode_required'))
    def test_machine_busy_must_not_move(self):
        self.assertEqual(evaluate_calibrated_stop_startup_home(
            enabled=True, homing_mode=0,theta_calibrated=True,rho_calibrated=True,busy=True),
            (False,'controller_busy'))
    def test_armed_calibrated_idle_sensorless_passes(self):
        self.assertEqual(evaluate_calibrated_stop_startup_home(
            enabled=True, homing_mode=0,theta_calibrated=True,rho_calibrated=True,busy=False),
            (True,'calibrated_stop_ready'))
    def test_armed_completed_calibrated_home_is_accepted_as_assumed_reference(self):
        main=(Path(__file__).resolve().parents[2]/'main.py').read_text()
        code=main[main.index('async def connect_and_home():'):main.index('    # Initialize LED controller based on saved configuration')]
        self.assertIn('state.position_reference_verified = False',code)
        self.assertIn("state.startup_home_state = 'calibrated_stop_referenced'",code)
        self.assertIn("state.home_reference_kind = 'calibrated_stop_assumed'",code)
        self.assertNotIn("controller_idle = await connection_manager.check_idle_async(timeout=8)",code)
        # connection_manager.home() already waits for confirmed GRBL Idle.
        # Extra polling here previously discarded the valid session reference.
        self.assertIn("can_reuse_completed_calibrated_home(",code)
        self.assertIn('require_both_sensors=use_sensors',code)
        self.assertIn('return\n                finally:',code)
        self.assertIn('Physical center is ASSUMED, not sensor-measured.',code)
    def test_settings_are_explicit_and_persistent(self):
        main=(Path(__file__).resolve().parents[2]/'main.py').read_text()
        state=(Path(__file__).resolve().parents[2]/'modules/core/state.py').read_text()
        for term in ['@app.post(\'/api/motion/calibrated-stop-startup\')',
                     'acknowledge_mechanical_stop_risk',
                     'acknowledge_supervision_at_first_start',
                     'state.position_reference_verified']:
            self.assertIn(term,main)
        self.assertIn('startup_calibrated_stop_home_enabled',state)
        self.assertIn("data.get('startup_calibrated_stop_home_enabled', False)",state)

if __name__=='__main__': unittest.main()
