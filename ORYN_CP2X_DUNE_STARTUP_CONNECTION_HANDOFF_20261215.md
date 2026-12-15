# ORYN Studio CP2X — Dune-style startup connection/HOME handoff

## User-observed regression
The Pi web page loaded immediately, asked for a manual connection, and then lost its startup HOME reference even after the ball had reached center. Repeating the manual HOME drove the motors against the already-reached stop.

## Root cause confirmed in previous source
- The backend `lifespan` already schedules `connect_and_home()` in the background.
- The frontend showed Studio immediately, without waiting for the backend's startup connection/HOME state.
- `POST /connect` **always** recreated the serial connection and called `connection_manager.device_init()`.
- `device_init()` resets `position_reference_verified`, `last_homing_success`, and `is_homed` on each new connection. Manually reconnecting could thus erase successful HOME session state.

## Changes
1. `POST /connect` is idempotent on the **same active port**. It returns `reused_existing_session=true` without calling `device_init()` or touching the existing HOME reference.
2. Attempts to connect during HOME are rejected with HTTP 409; a different controller requires explicit disconnect. No implicit switching or duplicate serial connection.
3. On browser entry, the approved Studio remains behind a startup status overlay: Connecting → Homing → Ready. Status uses only `GET /api/motion/startup-home`; it sends NO motion or connection commands.
4. The overlay closes automatically once the backend reports a current-session HOME reference. If disconnected, failed, or waiting for a controller, **Browse without controller** allows access without granting motion permission.
5. Browser refresh NEVER issues HOME. The Pi service's existing startup `connect_and_home` owns the one HOME attempt.
6. Cache keys updated in both mirrored index pages.

## Protected files
The existing HOME routine, calibrated motion, gear/coupling math, lighting, clearing/queue execution, patterns, Wi-Fi configuration, Android project, and Windows packaging are untouched.

## Safety and verification
- This is not encoder or sensor validation. Sensorless mechanical-stop HOME assumes contact after the existing acknowledged command and Idle check; physically monitor the first restart and keep STOP accessible.
- There is no auto retry of failed or uncertain HOME.
- Offline regression: 237/237 focused motion and UI tests PASS.
- Browser-simulated startup HOME in progress → READY → overlay dismissed: PASS, no JS errors.
- Native Raspberry Pi and motor validation: NOT RUN in this environment. A physical pass is required before locking CP2X.

## Deploy
Commit the GitHub patch to the existing Pi repo, then execute `~/UPDATE_ORYN.sh` on Pi as usual. Restart may initiate HOME; supervise the table. Once the browser shows Ready, pressing Play must not require a second Connect or HOME.
