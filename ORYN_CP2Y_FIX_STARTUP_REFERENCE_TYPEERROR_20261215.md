# ORYN Studio CP2Y — Fix startup HOME Python helper mismatch

## Native failure evidence (owner Raspberry Pi, 2026-12-15 23:03:54)

- Physical calibrated-stop HOME returned success and controller Idle: `Homing completed successfully`.
- `main.py` then raised `TypeError: can_reuse_completed_calibrated_home() missing 1 required keyword-only argument: 'controller_idle'`.
- `startup_home_state = startup_home_exception`; the UI correctly withheld Play.

## Proven source cause

- CP2V introduced a helper requiring `controller_idle`.
- CP2W revised the helper to trust the already completed HOME executor, which has itself checked controller Idle.
- CP2X full package contained CP2W helper, but **CP2X incremental GitHub ZIP omitted that changed dependency**. Applying incremental ZIP over a CP2V repo could retain CP2V's helper while updating CP2X `main.py`, resulting in a runtime signature mismatch after physical motor HOME.

## CP2Y correction

- Re-publish the correct CP2W/CP2X helper at `modules/connection/calibrated_home_reference.py` in the **small GitHub update**, not just the full ZIP.
- Introduce AST/signature regression tests, including the exact failure path and `github_update_paths` manifest assertion.
- Do **not** change `main.py` or the motor HOME routine, motor feed, acceleration, calibration, queue, cleaning, lights, locked Option B UI or Android app.
- Do not claim sensor-measured center: calibrated mechanical-stop HOME is an assumed reference from successful controller-acknowledged movement and Idle.

## Acceptance

Offline Python tests and ZIP/source integrity verified at packaging. Actual owner Raspberry Pi startup and Play still require one native test. Supervise initial mechanical-stop startup; if motion does not genuinely reach center, stop operation.

## Operator update

Install the small ZIP's `oryn/` contents in the **Pi** ORYN GitHub repository, commit and push. On Pi, run the existing `~/UPDATE_ORYN.sh` command. Do not press a second HOME after a successful auto HOME. If it fails, inspect `journalctl -u oryn.service -b` instead of repeatedly driving the hard stop.
