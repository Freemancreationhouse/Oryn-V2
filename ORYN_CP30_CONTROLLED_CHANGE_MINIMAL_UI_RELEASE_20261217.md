# ORYN Studio CP30 — Controlled Pattern Change & Minimal Studio UI

**Release date:** 2026-12-17  
**Baseline:** complete CP2Z Pi source — 2026-12-16.  
**Scope:** Raspberry Pi ORYN Studio only. Android and separate commercial app untouched.

## Owner-visible corrections

1. **Controlled Stop & Change** in Pattern Studio. This is NOT emergency Stop: it ceases scheduling new THR waypoints at a loop boundary, allows controller-buffered moves to finish, then compares two fresh stable GRBL Idle positions with the last acknowledged target. Only then may an existing controller-session HOME reference be retained. New drawing is blocked until the verification completes; failed/disconnected/uncertain verification revokes reference. This may take time if the planner has buffered moves. No HOME command is made by the new endpoint.
2. Existing **red Emergency STOP** still interrupts and requires a newly established reference; this is intentional because partial motion may be untracked. Never mislabel emergency Stop as position-preserving.
3. **Surface preparation** selection persists through Studio re-renders, navigation and browser reloads via browser localStorage (not a machine calibration value). The separate **Clean** page selection also persists. Queue Auto-clean remains the saved server-side queue policy, separate from single-pattern pre-execution cleaning.
4. **Minimal interface refinement** within the approved Option B palette: simpler panel surfaces, more restrained graphite/teal/gold, improved table sizing, less duplicated toolbar content, Focus View and a one-time subtle Vector/Live Board mode transition. Live tracing still uses real backend THR progress and is not camera feedback.

## Safety / technical contracts

- The calibrated motor transforms, existing Dune coupling, HOME, controller driver, serial transport, Wi-Fi/LED bridge and THR files are preserved without edits.
- `/api/v2/motion/stop-at-confirmed-waypoint` is accepted **only** during a connected, active, nonpaused pattern with an existing trusted controller-session reference; otherwise HTTP 409.
- `orderly_stop_requested` and `orderly_stop_verified` are **runtime-only**, never restored after restart.
- The machine must be allowed to finish its already buffered moves. This is **not** an instant stop. Use the separate red STOP if immediate interruption is required, accepting that HOME will be required afterward.
- GRBL Idle and MPos/WPos reports do not independently prove actual mechanical ball position on an open-loop stepper; lost steps and belt slip are still possible.
- No acceptance on physical Pi motors is claimed. First test with a safe, short, supervised drawing and an accessible physical emergency cut-off.

## Installation

**Current GitHub repository:** Extract the GitHub-update archive, copy the contents of its `oryn` folder over the matching repository files; review `git status -sb`, `git diff --check`, then commit and push. Do not copy `.git` from another folder.

**Raspberry Pi:** With machine stationary and safe for possible startup HOME, run `~/UPDATE_ORYN.sh` once. Reload `http://oryn.local` with Ctrl+Shift+R.

**Physical acceptance procedure:** (1) Start a short pattern; (2) press `Stop & Change` in Pattern Studio while drawing; (3) allow buffered movement to finish; (4) confirm Ready and select the next design; (5) verify no HOME movement occurs and adaptive cleaning mode stays selected; (6) separately test the emergency STOP while safely prepared to re-HOME. If any status is uncertain, do not force a second drawing.

## Offline validation

- `python -m pytest -q tests/motion_contract tests/ui`: **255 passed**.
- `node --check` of both frontend scripts and Python syntax checks: **PASS**.
- Chromium `set_content` browser simulation: **PASS** for selecting and retaining cleaning, Vector/Live mode switching, Focus View, absence of unexpected startup motor requests and zero JavaScript errors. Actual networking/motors not tested by this simulation.
- Both complete source and GitHub update are ZIP-integrity checked at creation.
