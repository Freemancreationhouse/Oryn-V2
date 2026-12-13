# ORYN Studio — Calibrated Automatic HOME at Power-on (opt-in candidate)

**Intended behavior**: Save Theta and radius once. After a subsequent Pi/service startup, automatically reconnect to the GRBL controller, then command the EXISTING HOME sequence ONCE without requiring the HOME button. Do not recalibrate. Continue normal successful pattern-to-pattern operation without inserting additional HOME cycles.

## Enable once on your real machine
1. Install update, keep the mechanism visible, and ensure the table has a reliable clear mechanical stop and low-force/safe hard-stop design. This mode is NOT suitable for uncontrolled high-torque motors or mechanisms that may jam or cause damage at the stop.
2. Using the existing controls, HOME manually one final time and **visually confirm the ball is at true center** through the existing `Confirm physical center` action. Both Theta 360 and radial travel must already be saved. Keep your measured calibration values; do not substitute example values from screenshots.
3. Settings -> Power-on HOME -> `Auto HOME on power-on`. Acknowledge that automatic movement will drive toward the hard stop and supervise the FIRST startup.
4. Restart `oryn.service` / power cycle with the machine in sight. After USB connection, ORYN invokes the exact existing calibrated sensorless HOME routine once. On success, machine status will show `calibrated_stop_motion_done_confirm_center`.
5. Before any drawing, **physically check the center and tap `Confirm physical center`**. No physical sensor exists on a sensorless machine; motor steps reported by GRBL cannot independently establish ball position. Automated playback remains blocked until center confirmation. A failed or ambiguous HOME is never automatically repeated.

## Fully unattended readiness limitation
To reach physical HOME and automatically certify Ready-to-Draw on every boot without checking, install and test **X and Y physical homing switches** (or an equivalent validated absolute reference) and select sensor HOME mode. The separate `Enable sensor HOME` path supports this and can verify both switches. This package does NOT falsely mark sensorless HOME as physically verified.

## Preservation
- Original ORYN Studio Option B approved visuals, logo, icons, pattern thumbnails, image-based Queue, calibration and physical motion transforms preserved.
- Existing sensorless HOME motor routine reused without alteration; calibrated travel and direction loaded from saved state and machine profile.
- Adds once-per-process startup invocation only after one-time user arming; no automatic retries, no repeated HOME during queue transitions, no automatic pattern playback after a sensorless HOME.
- Lighting live readback from prior additive release retained.
- GUI remains visual-consistent, with a compact additional Settings button and status.
- No settings.json, state.json, local files, cached images, or calibrated values are included in the GitHub PATCH.

## Safety / test status
- 142/142 offline regression checks pass (111 original motion-contract, 14 LED, 10 sensor-home + 7 calibrated-stop checks).
- JavaScript syntactic check and Python compile pass.
- **No Raspberry Pi motor movement / hard-stop impact has been tested here.** The owner must supervise the first startup and stop if any movement is wrong. No accepted physical PASS until then.

## GitHub update
Update the files inside `oryn/` of the smaller cumulative ZIP into your EXISTING repository root, review the diff, commit and push. On Pi, back up ~/oryn, fetch, inspect `git status -sb`, and merge only if safe. Do not reset/clean/stash-pop automatically. This cumulative patch is based on the approved reference-matched UI baseline and includes subsequent lighting and auto-home features.
