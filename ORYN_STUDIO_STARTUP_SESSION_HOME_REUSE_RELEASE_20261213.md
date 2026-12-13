# ORYN Studio — Current-Session HOME Reuse (frontend-only candidate)

Date: 2026-12-13  
Status: OFFLINE TESTED; RASPBERRY PI NATIVE ACCEPTANCE PENDING

## User-observed regression

After the calibrated mechanical-stop HOME ran automatically once at ORYN service startup,
pressing Play could ask for another supervised HOME and issue a **second `/send_home`**
request. The completed startup HOME had `last_homing_success=True` but the existing
sensorless policy intentionally left `position_reference_verified=False` until the
physical center was visually confirmed by the operator. The frontend incorrectly
interpreted that as a request to repeat motor homing.

## Fix (only frontend JavaScript)

- Before each Start, read the authoritative `/api/motion/reference-status` for this
  controller session; never decide from a stale WebSocket/browser snapshot alone.
- When `physical_home_verified=True` and the position is not uncertain, run the
  pattern without **any** HOME command or repeated confirmation—even if the ball
  finished the previous pattern away from center.
- When the current session **already completed HOME**, `home_reported_success=True`,
  `position_uncertain=False`, and `current_rho` is within 0.02 of logical center,
  request physical-center confirmation **without moving**. The existing
  `/api/motion/confirm-home` endpoint records the operator's one-time observation.
- If HOME did not complete in this session or position has become uncertain,
  a supervised HOME can still be requested. No blind second attempt is made.
- After successful one-time confirmation, the verified position reference remains
  available for subsequent correctly completed patterns and automatic playlists.
- Clarify the UI status: `HOME completed — center confirmation pending` versus
  `HOME verified for this session` versus `HOME not verified`.
- The physical approach from a pattern's last position to its first THR waypoint
  is **not** a HOME command. That travel is unchanged here.

## Safety limitation

This mechanism uses **sensorless mechanical-stop homing**, not absolute position
sensing. A controller's successful step movement and GRBL Idle status do **not**
prove that the physical ball reached center. This candidate deliberately does NOT
silently assert `physical_home_verified=True` for sensorless HOME. One observation
per controller session is still necessary without suitable homing sensors.

Do not auto-retry a failed hard-stop HOME. Stop immediately if the hardware contacts
an obstruction or motion diverges. After disconnect, controller restart, STOP or
uncertain endpoint, the previous session's position reference must not be reused.

## Preservation

All existing machine/kinematics/calibration, connection, pattern execution, LED,
startup HOME backend source and saved machine files are unchanged in this release.
The approved UI layout, logo, icons, Pattern Studio, Live Board/Vector switch,
image-based queue and lighting screens remain unchanged except for the explanatory
HOME status text and Start decision logic.

## Tests (no motor interaction)

- Existing source regression: 170/170 PASS
- New Python UI regression: 3/3 PASS
- Node runtime simulation: 9 scenarios PASS
- `node --check`: PASS
- Full-source ZIP integrity and byte-preservation manifest: see adjacent JSON

## Owner's one-session acceptance

1. Make sure the selected sensorless Power-on HOME mode was deliberately enabled
   and the machine can safely contact the physical stop. With STOP immediately
   available, restart ORYN and observe **exactly one** HOME movement.
2. After it reaches the real center, press Start on a short pattern. Confirm
   center **once** when prompted; it must NOT send an additional HOME motion.
3. Let that pattern finish with endpoint confirmation. Start another pattern.
   There must be no new HOME command and no confirmation prompt. The machine
   may still visibly travel to the next THR pattern's **first drawing coordinate**.
4. Switch Home ↔ Pattern Studio and Live Board ↔ Vector without affecting motion.
5. Test STOP/uncertain-position safety: automatic next motion must not continue
   without restoring a valid reference.
6. Review `sudo journalctl -u oryn.service -n 200 --no-pager` to distinguish
   actual `Homing started` operations from ordinary pattern transitions.

**No actual Raspberry Pi hardware PASS is claimed by this package.**
