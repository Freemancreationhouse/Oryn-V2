"""Current-controller-session startup reference policy.

Replicates Dune Weaver's operational *assumed* position reference after
successful blind/crash-stop homing, without claiming sensor measurement.
This is only called AFTER an explicitly armed startup HOME command completes.
"""

def can_reuse_completed_calibrated_home(*, armed, connected, homing_mode,
                                         theta_calibrated, rho_calibrated,
                                         homing_success, controller_idle,
                                         position_uncertain, stop_requested,
                                         commanded_radius):
    try:
        centered = abs(float(commanded_radius)) <= 0.02
    except (TypeError, ValueError, OverflowError):
        centered = False
    return bool(armed and connected and int(homing_mode) == 0
                and theta_calibrated and rho_calibrated
                and homing_success is True and controller_idle
                and not position_uncertain and not stop_requested and centered)
