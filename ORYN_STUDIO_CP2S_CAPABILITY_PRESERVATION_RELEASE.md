# ORYN Studio CP2S — Existing Platform Capability Preservation

Date: 2026-12-14  
Status: Offline-tested cumulative source candidate; **not a new native acceptance**.

## Source baseline

Cumulative continuation of `ORYN_STUDIO_UNIVERSAL_WORKFLOW_COMPLETE_REPLACEMENT_20261213.zip`, which already includes CP2Q/CP2R, Option B, lighting, one-view toggle, Play-never-HOME correction, and automatic cleaning.

## Audit corrections

- ESP32/MKS DLC32 running FluidNC over USB is **existing software and firmware-profile functionality**, not a future adapter. The existing 28BYJ-48 FluidNC firmware YAML and direct ESP32 calibration sketch are retained.
- Raspberry Pi `WebSocketConnection` class **exists**; normal automatic connection chooses serial ports and leaves WebSocket fallback disabled. Source presence does **not** establish Pi native Wi-Fi motor acceptance.
- `ORYN Android V10.4.1` is **a separately built Java/Gradle Android project**, whose historical source validation describes offline-first bundled patterns and direct FluidNC WebSocket motion. Its full native source/APK is not in this Raspberry Pi package; no Android code is overwritten or reinvented.
- Windows desktop contains a PyInstaller spec, Inno Setup installer script, and build BAT. The build recipes are retained byte-for-byte; no Windows EXE was compiled or tested here.
- Android/phone-browser PWA web manifest and service workers exist in the Pi source. They are not the same artifact as the separate native Android application.
- Prior owner-reported Pi physical HOME/pattern runs are kept as historical evidence; this audit itself does not physically run a Pi or motor.
- Native sensorless mechanical-stop HOME still requires trustworthy physical center confirmation. No safety rule was bypassed.
- SCARA/CoreXY profiles remain future validated adapters; no incorrect Theta-Rho motor dispatch is enabled.

## Scope of code modifications

The **only pre-existing runtime source modified** is `modules/connection/universal_workflow.py`'s read-only capability catalog and diagnostic response; the `startup_motion_allowed` behavior remains unchanged. Added read-only audit script and five regression tests. No motion, calibration, automatic HOME, frontend, LED, Wi-Fi connection, queue, cleaning or Windows packaging files changed.

## Operational compatibility

The existing `GET /api/motion/universal-workflow` remains `version=1`; its diagnostic catalog has revision 2 and newly lists `capabilities.platforms`. No extra motor commands. The original legacy caller contract remains intact.

## Verification

`python3 -m pytest -q tests/motion_contract tests/ui` (offline).  
`python3 scripts/audit_oryn_existing_capabilities.py` (read-only source audit).  
`python3 -m compileall -q main.py modules scripts/audit_oryn_existing_capabilities.py`.

## Installation

Keep the existing GitHub repository and current Pi service; **do not** reset Git, delete patterns, or overwrite `settings.json`, `state.json`, playlists or `.venv`. Merge remote changes using the previously installed `~/UPDATE_ORYN.sh` after pushing. Restart is supervised because startup HOME may physically move the table.

## Licensing

Original repository's upstream GPL-3.0 licensing preserved. This Pi-source continuation does not change the separate commercial-product ownership or the separate Android project's license.
