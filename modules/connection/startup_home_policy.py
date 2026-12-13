"""Fail-closed startup HOME policy; no controller I/O in this module.

Unattended power-on homing is safe to offer only on a machine with explicitly
confirmed physical switches and a configured sensor-homing routine. Saved GRBL
coordinates, calibrated travel and a 10:1 ratio are NOT position feedback.
"""

def evaluate_startup_home(*, enabled, sensors_attested, homing_mode,
                          theta_calibrated, rho_calibrated, busy=False):
    if not enabled:
        return False, "disabled"
    if int(homing_mode or 0) != 1:
        return False, "sensor_mode_required"
    if not sensors_attested:
        return False, "physical_sensors_not_confirmed"
    if not (theta_calibrated and rho_calibrated):
        return False, "calibration_required"
    if busy:
        return False, "controller_busy"
    return True, "sensor_home_ready"


def evaluate_calibrated_stop_startup_home(*, enabled, homing_mode,
                                          theta_calibrated, rho_calibrated,
                                          busy=False):
    """Only arm the explicit existing sensorless HOME routine on a saved profile.

    This deliberately does NOT attest physical center. Open-loop GRBL status
    verifies commanded motor travel, not ball location or motor slip.
    """
    if not enabled:
        return False, 'calibrated_stop_disabled'
    if int(homing_mode or 0) != 0:
        return False, 'calibrated_stop_mode_required'
    if not (theta_calibrated and rho_calibrated):
        return False, 'calibration_required'
    if busy:
        return False, 'controller_busy'
    return True, 'calibrated_stop_ready'
