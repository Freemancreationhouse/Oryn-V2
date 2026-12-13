# ORYN Studio — PLAY never initiates HOME

Status: OFFLINE TESTED, PHYSICAL RASPBERRY PI ACCEPTANCE PENDING.

## Observed issue
The prior Play helper still contained an `api('/send_home',{})` fallback when
it could not reuse the session reference. This allowed pressing Play on a
pattern to issue a new mechanical-stop HOME despite the user having watched
a startup HOME already.

## Corrective behavior
- PLAY/Run Pattern/Run Playlist/Run Cleaning/Quick Queue **never calls** `/send_home`.
- If the backend reports an already-verified and certain position reference,
  proceed with current Theta/Rho state, including when the last pattern ended
  away from center.
- If a sensorless startup HOME already completed at logical rho 0, request
  one physical-center confirmation through existing `confirm-home` endpoint,
  without any motor movement.
- If reference is unknown, controller disconnected, or position uncertain,
  block Play and point to explicit Calibration > HOME. Never bypass safety.
- Explicit Home buttons and the existing opt-in startup HOME retain their
  previous functionality. No backend motor math, GRBL command, kinematic,
  lighting, image-preview, or saved calibration changes.

## Important diagnostic distinction
Pattern execution may naturally move to the **first waypoint** of the .thr
file (e.g. `star.thr` begins at rho ~0.313, `circle_normalized.thr` begins
at rho 1.000). Such positioning travel is not a HOME command; the pattern
engine and THR coordinates are deliberately unchanged.

## Physical checks
1. Verify the exact deployed frontend JS hash and hard-refresh the browser.
2. Supervise one startup HOME, confirm physical center once.
3. Run a short pattern and then a second one. Clicking Play must not issue
   `/send_home`; inspect journal for `Homing started` and `Starting pattern execution`.
4. If motion still returns to center, capture the last 100 relevant log lines
   and the actual THR filename to identify first-waypoint positioning.
5. Stop on physical mismatch. Position continuity after an interrupted move
   remains unsafe until independently re-established.

Offline checks: 173 pytest motion_contract and UI tests PASS, nine Node session
scenarios PASS, JS syntax PASS. No physical test claimed.
