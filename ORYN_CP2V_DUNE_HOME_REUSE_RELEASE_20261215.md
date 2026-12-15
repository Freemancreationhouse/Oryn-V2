# ORYN Studio CP2V — Dune-compatible startup HOME session reference (2026-12-15)

## Verified source comparison
Dune Weaver's Raspberry Pi startup (tuanchris/dune-weaver, main.py) invokes connection_manager.home after connecting when home_on_connect is enabled; the successful crash/stop result becomes the machine's logical home for ordinary pattern operation, without a second user-initiated HOME.
ORYN CP2T already invoked its calibrated mechanical-stop HOME automatically but then explicitly set position_reference_verified=False and required a second operator confirmation before any pattern.

## Corrected behavior
* Preserves owner's previously armed `startup_calibrated_stop_home_enabled` setting (does NOT switch it on automatically).
* After the *same* existing automatic HOME finishes, require successful controller homing outcome, controller connected and Idle, saved Theta/Rho calibration, no stop/position uncertainty, and logical radius at center.
* On success establish a runtime-only controller session reference with `home_reference_kind=calibrated_stop_assumed` and `startup_home_state=calibrated_stop_referenced`. Do not issue a HOME command on Play. Pattern 1, automatic cleaning, pattern 2 keep the same session reference after correct completion.
* On failure, reset, disconnect, stop, missed ACK, or uncertain movement: block drawing and DO NOT automatically reissue a second physical HOME.
* `home_reference_ready` is the operational software permission. `physical_home_verified` is separately true only for sensor-homing or explicit operator physical confirmation. An assumed mechanical-stop reference is NOT physically measured or guaranteed to be correct.
* Existing sensor HOME and manual physical confirmation remain available.

## Source boundaries
* No changes to motor kinematics, calibration values, motion commands, timeouts in the motor driver, pattern .thr files, firmware settings, LED code, queue engine or licensed branding.
* Changed startup/session state handling, status contracts, Pi Studio UI status labels and browser cache key, plus corresponding tests.
* Native Android, Windows build tools and existing offline mode are not modified.

## Validation
230/230 focused motion and UI offline tests PASSED, Node JS syntax PASSED, Python compilation PASSED. Original backend `modules/connection/connection_manager.py` unchanged. Raspberry Pi hardware acceptance not performed. **Observe the first restart with STOP accessible**. Mechanical-stop HOME is blind contact: it does not detect a jam or missed steps and is not equivalent to sensor/encoder homing.

## Update
Push the GitHub update ZIP's `oryn/` contents into the existing PI Git repository. After pushing, on the Pi run the already-installed `~/UPDATE_ORYN.sh` with motors supervised. No additional custom update sequence.
