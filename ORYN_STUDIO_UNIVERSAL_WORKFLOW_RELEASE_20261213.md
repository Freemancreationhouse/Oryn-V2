# ORYN Studio — Universal workflow / adapter safety foundation (candidate)

**Release date:** 2026-12-13  
**Status:** Offline-tested source candidate. No new machine/hardware native acceptance.

## Owner-approved common workflow

1. Power on; detect and connect the **configured and genuinely supported** controller.
2. Load the machine's **persisted calibration** without altering it.
3. Run one configured HOME procedure after connection.
4. Become Ready **only when the current-session physical reference is verified**.
5. Draw the selected pattern; preserve its trustworthy endpoint reference.
6. Automatically clean between successive queued designs (unless disabled).
7. Continue to the next pattern without another HOME if position remains verified.
8. Fail closed on disconnection, sensor/HOME failure, lost confidence, missing clearing path or interrupted move.

## Implementation in this update

- Adds `modules/connection/universal_workflow.py`, a pure read-only machine/controller capability contract.
- Adds `GET /api/motion/universal-workflow` to expose actual firmware, mechanism, transport, stored calibration state, session position trust, HOME policy, cleaning settings and next recommended state. No new motor commands.
- Guards **automatic startup HOME** against unsupported firmware, transport or mechanism adapters; avoids accidentally issuing existing Theta–Rho motion to an unimplemented machine family.
- Differentiates detected grblHAL from existing GRBL/FluidNC in firmware reporting. grblHAL must undergo adapter/homing validation before unattended movement; it is **not automatically treated as accepted**.
- Preserves the existing USB-serial Theta–Rho GRBL/FluidNC path, startup-sensor HOME and supervised calibrated-stop HOME, and the existing position-aware queue auto-clean.
- Preserves the *approved Option B locked interface* (logo, symbols, fonts, colors, view toggles, image-based queue), lighting providers, motion calculations and pattern trajectories byte-for-byte.

## Supported versus planned

| Combination | Status in this build |
|---|---|
| Theta–Rho + USB serial GRBL | Existing software path; physical acceptance machine-specific |
| Theta–Rho + USB serial FluidNC | Existing software path; physical acceptance machine-specific |
| grblHAL serial | Compatibility adapter requires validation; **no unattended HOME** |
| ESP32 / MKS DLC32 running FluidNC and connected by USB serial | Covered by the existing FluidNC protocol **if** detected and configured; board-specific hardware validation required |
| ESP32 direct-coil firmware | Not implemented in this repository |
| Wi-Fi/WebSocket native motor transport | Not implemented as a validated motor-control adapter |
| SCARA / SANDSARA-type | Not implemented in this repository |
| CoreXY | Not implemented in this repository |

The planned machine/controller families will use this same universal workflow **after** their kinematics, adapter and physical HOME reference are implemented and tested. Do not infer a controller is supported from its product name.

## Safety and persistent calibration

- `settings.json`, `state.json`, playlists, saved patterns, cached images and Python `.venv` are not distributed or overwritten in the GitHub update.
- Stored `machine_x/y`, `current_theta/rho` and GRBL MPos are **not physical location measurements after power loss**.
- On a machine with independently verified X/Y HOME sensors, unattended startup HOME can become Ready when both sensor confirmations succeed.
- On a sensorless mechanical-stop machine, the automatic HOME *movement* may be separately armed, but operator physical-center confirmation remains required before drawing. This cannot be safely bypassed merely by persisting calibration.
- The next pattern and cleaning do not require extra HOME **when position verification remains valid**. The existing optional periodic playlist homing setting is reported by the new endpoint; turn it off if redundant homing is undesired.

## Read-only diagnostic after deploying

```bash
curl -fsS http://127.0.0.1:8000/api/motion/universal-workflow
```

Port may differ from the ORYN service configuration; when using the usual reverse proxy, use:

```bash
curl -fsS http://oryn.local/api/motion/universal-workflow
```

## Tests and source integrity

Run without connected hardware:

```bash
python3 -m pytest tests/motion_contract tests/ui -q
```

The prepared source was verified offline with **216 passing tests** (including 20 new tests for the adapter/capability contract). The test result **does not** establish native hardware acceptance for any additional controller or mechanism.

## Commercial licensing

This is a maintenance release to the **existing Dune Weaver-derived ORYN repository**, and retains its upstream GPL/licensing files. It does **not** transform that project into the separately planned independent proprietary commercial product.
