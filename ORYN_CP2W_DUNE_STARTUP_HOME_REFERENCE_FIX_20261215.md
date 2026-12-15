# ORYN Studio CP2W — Dune-style startup HOME single-authority correction

Baseline: `ORYN_STUDIO_CP2V_DUNE_HOME_REUSE_COMPLETE_20261215.zip`.

## Observed owner issue
The Pi fetched/merged CP2V and restarted but ORYN Studio still showed “HOME has not been established in this controller session” even though a mechanical-stop HOME movement was observed at startup. Clicking supervised HOME drove the already-centered carriage into its stop again.

## Root cause addressed
The previously added `connect_and_home()` path called `connection_manager.home(...)`, whose current implementation already requires a completed, acknowledged HOME jog and GRBL Idle. It then performed a **second independent** `check_idle_async(timeout=8)` serial poll. A missing/late second status response wrongly denied session reference after an otherwise successful HOME. Dune Weaver's legacy Pi backend does not perform an additional confirm-home challenge after its startup `home()` operation.

CP2W uses the successful HOME executor result as the single authoritative controller-session event. It DOES NOT invoke HOME at Play time or infer HOME from saved files / logical GRBL coordinates. HOME failure, controller disconnection, STOP/uncertain position or missing calibration still block Play. A blind stop reference is explicitly `calibrated_stop_assumed`, not physical sensor validation.

## Modified source
- `main.py`: remove redundant second Idle poll; add precise diagnostics when reference cannot be accepted.
- `modules/connection/calibrated_home_reference.py`: no redundant `controller_idle` input; require actual completed acknowledged HOME, session connection, armed profile, calibration and no uncertainty.
- `tests/ui/test_dune_style_startup_reference.py` and `tests/ui/test_startup_calibrated_stop_home.py`: assert no duplicate poll and trust only successful HOME in the current process.

## Added
- `scripts/DIAGNOSE_HOME_SESSION_READONLY.sh`: inspection of saved settings, live backend GET status and journal, no motion commands.

## Protected baseline
No changes to `modules/connection/connection_manager.py`, `modules/core/pattern_manager.py`, `modules/core/state.py`, the two synchronized frontend JavaScript files, firmware profiles, UI/branding, patterns or lighting. Full replacement archive retains all original members.

## Validation
- `python -m pytest -q tests/motion_contract tests/ui`: 231 passed, offline.
- `python -m compileall -q`: PASS.
- Native Raspberry Pi/physical-home acceptance NOT established: requires owner's supervised observation of one startup HOME followed by direct Play without another HOME and no stop ticking.

## Residual diagnostic
If the user still sees the prompt, run `bash scripts/DIAGNOSE_HOME_SESSION_READONLY.sh` on Pi and inspect `startup_home_state` and `home_reported_success` to determine whether this Pi service performed its own HOME or a different component/firmware initiated the startup movement. Do not retry repeated blind HOME automatically.
