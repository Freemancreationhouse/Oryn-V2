# ORYN CP2T — Pi-only THR visual tracing fidelity correction

## Scope and evidence

- Cumulative source baseline: CP2S (2026-12-14), preserving prior CP2R native-accepted Dune Weaver coupled motion and subsequent locked Option B single-view UI, automatic queue cleaning and controller calibration.
- This checkpoint is strictly a **browser Live Board/vector execution rendering** correction. It does not change machine G-code, theta/rho kinematics, position tracking, cleaning planner, HOME, ESP32 configurations, LEDs, Wi-Fi, Windows packaging, or Android source.
- Previous browser renderer uniformly skipped all but about 3,500 THR points, drawing direct chords between arbitrarily separated source points. On highly curved or intricate patterns these chords produce fictitious diagonal/racing lines not present in the actual THR trajectory.
- The new renderer uses Cartesian geometry-error simplification (Ramer–Douglas–Peucker) with bounded complexity, preserving curved path geometry instead of evenly spaced point skipping. Live reported progress maps through retained original source point indices rather than assuming equal waypoint spacing. This remains an **estimated controller-reported** visualization, not a sensor/camera reading.
- Cache-busting tags updated in both served HTML copies. Both served JS copies are byte-identical.
- `scripts/DIAGNOSE_TRACING_READONLY.sh` reads selected calibration/speed values and motion events for distinguishing digital tracing anomalies from actual physical movement. It never sends motor commands.

## Physical motion clarification

- This fixes **virtual traced line artifacts**. It is not evidence of a physical smoothness improvement. Actual stray marks, stutters, controller acceleration/step settings, or ball positioning require supervised native evidence before adjusting locked kinematics, feeds or firmware.
- Physical sand is not reset by digital view changes. Cleaning remains governed by the previously accepted queue controller.

## Tests

- `python3 -m pytest -q tests/motion_contract tests/ui`: 225 PASS on authoring environment.
- `node --check frontend/v2-native/oryn-v2-live.js`: PASS.
- New runtime Node geometry/progress test: PASS.
- ZIP testzip: PASS for both packages.
- Raspberry Pi native physical and browser acceptance: PENDING. Do not mark FINAL LOCKED until owner verification.

## GitHub / Pi deployment

- Extract the smaller GitHub update and copy its nested `oryn/` contents into the **existing Raspberry Pi ORYN source repository** in Windows, review, commit and push as usual.
- Update Pi through existing `~/UPDATE_ORYN.sh` (created earlier), not `git reset --hard` or `git clean`.
- The update script's Git merge may fail on locally edited tracked files; stop and preserve those changes.
- First do a browser hard-refresh. The Pi service may not need a restart for static assets; if restarting, ensure the machine is stationary and HOME movement supervised.
- Read-only diagnostic after a short pattern: `bash ~/oryn/scripts/DIAGNOSE_TRACING_READONLY.sh`.
