# ORYN Studio — current-drawing live sand renderer (candidate)

Date: 2026-12-13
Scope: Browser UI only. No changes to motor coordinates, homing, calibration,
serial transport, controller status or LED drivers.

## What changed

1. When a **new pattern actually starts executing**, the DIGITAL sand preview
   begins a fresh drawing. It no longer retains the previous star beneath a
   subsequently executed circle. Merely selecting a design does not erase it.
2. THR radius 0..1 is projected to an inset of 82 SVG units rather than 90.
   Drawing geometry and the virtual ball are hard-clipped at 84 units, staying
   on the sand, away from the decorative metal rim.
3. Virtual engraving uses restrained layered sand banks, groove shadows and
   highlights plus a metallic marker. It remains based on backend-reported
   waypoint progress, not a static rendered pattern picture.
4. Home, Pattern Studio and Lighting all use the same table renderer and state.
   Gallery and Queue keep their separate actual THR thumbnails.
5. Updated asset cache keys so the previous JS/CSS does not linger in browsers.

## Why startup HOME did not occur

The existing sensorless mechanical-stop home workflow is **opt-in**.
Saving calibration alone does not turn on physical movement at restart.
Power-on settings are stored in `settings.json` as:
- `home_on_connect`
- `startup_calibrated_stop_home_enabled`
- `startup_sensor_home_enabled`

The source's Settings -> Power-on HOME panel can arm the calibrated-stop mode,
but only after a successful physically verified HOME in the current session.
Its risk acknowledgment and confirmation are intentional. Never bypass them.
Physical homing still needs a supervised test, and sensorless homing cannot
independently prove the ball reached center.

Read-only diagnostic on Raspberry Pi:

    cd ~/oryn
    bash scripts/DIAGNOSE_POWER_ON_HOME_READONLY.sh

## Offline acceptance

- `python -m pytest -q tests/motion_contract tests/ui` -> 165 passed
- `node --check frontend/v2-native/oryn-v2-live.js` -> PASS
- Browser mock-status simulation: star -> finish -> circle (50%) -> switch
  Home to Pattern Studio -> old trace 0, current trace 4 paths,
  no JavaScript errors.
- Browser previews use synthetic status updates, not connected motor data.

## Physical acceptance needed

1. Install from GitHub safely; preserve Pi configuration, pattern library and
   local Git commits.
2. Select a star and run; then start a circle. Verify only the new circle is
   depicted in the virtual table. Prior physical sand marks may still be there.
3. Switch Home <-> Studio during motion; same progress and colour state.
4. Test startup HOME separately: the operator must arm the existing startup
   mode (if appropriate for the hardware) and supervise the first restart.
   Physical center confirmation remains necessary without sensors.
