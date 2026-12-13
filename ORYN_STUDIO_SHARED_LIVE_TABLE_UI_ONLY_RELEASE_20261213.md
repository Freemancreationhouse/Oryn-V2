# ORYN Studio — Shared Virtual Sand Table UI Release (2026-12-13)

## Owner-approved visual contract

Home, Pattern Studio and Lighting reuse the same *virtual* sand-table drawing state. The locked Option B logo, symbols, buttons, navigation, colours, galleries, image-based queue, and hardware controls remain unchanged. The selected THR artwork can still be previewed in its dedicated vector / Library thumbnail view, but must NOT be pre-engraved in the realistic sand table.

**What is rendered**

- Idle on a fresh browser session: blank sand with the existing rim image and the latest reported LED colour, brightness, effect approximation and power setting.
- During drawing: only the portion of the THR trajectory covered by the backend's already-reported waypoint progress, with a software-reported ball cursor.
- On navigation: Home and Pattern Studio show the same single JS state; no reset or replacement of the drawing with the selected artwork.
- On completion or interruption: retain the final *reported* trace (not an invented 100% completion).
- On queued pattern transition: preserve previously reported traces and begin a second segment; on a cleaning path, reset the virtual surface, since a cleaning operation changes it.
- Gallery and queue: retain their original design thumbnails; they do not control the live sand drawing overlay.
- The same sand-table model is also used in Lighting Studio.

**What this release does not claim**

- There is no physical camera, force sensor, ball-position encoder or measurement of actual scratches in the sand. A ball that physically slips can differ from the virtual display.
- Previous sand marks that existed before opening the browser cannot be reconstructed automatically from the controller status. A browser refresh / new device begins a clean virtual surface unless current live execution is being reported.
- Machine-specific pre-positioning and return travel outside the reported THR waypoints cannot be reconstructed reliably and are not invented by the preview.
- LED effects are representations of controller-reported state; dynamic / multizone effects may be approximate.

## Source change isolation

Four existing UI files only are changed: `frontend/v2-native/oryn-v2-live.js`, `static/dist/oryn-v2-live.js`, `frontend/v2-native/index.html`, `static/dist/index.html`. One source-contract test is added. No `main.py`, motion, GRBL, homing, kinematics, calibration, queue executor or LED-controller backend file is modified.

## Validation

- Browser simulated-status checks: idle blank table; reported 20% progressive trace; Home → Studio identical progress; later 65% progress; Studio → Home no reset; idle retains last reported trace; zero JS errors.
- `PYTHONPATH=. pytest -q tests/motion_contract tests/ui`: 155 baseline tests PASS before adding the shared-table source-contract test.
- Native Raspberry Pi Home/Studio lighting and physical drawing acceptance is PENDING. Prior owner-accepted motion is not reclassified as unverified, but this UI release is not a native-pass claim.

## Installation precautions

Use existing controlled GitHub update process, preserving `settings.json`, `state.json`, cached images/patterns, playlists, `.venv`, calibration and Git history. Never blindly extract over the Pi working directory, `git reset --hard`, or `git clean`. On a sensorless table, do not attempt unattended HOME to validate the UI. This release intentionally contains no auto-homing changes.
