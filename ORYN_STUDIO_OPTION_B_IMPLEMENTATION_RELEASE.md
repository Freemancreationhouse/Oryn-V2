# ORYN STUDIO — Approved Option B User Interface

**Owner visual direction: APPROVED / LOCKED.** Implementation in this package is a candidate pending Raspberry Pi native/physical validation.

## What is implemented

- Approved ORYN cyan spiral-style symbol, ORYN STUDIO title and by Studio Kinematics™ branding.
- Compact charcoal/navy UI with cyan/teal and muted gold accents, smaller text, fixed status footer and responsive layouts.
- Functional Home, Pattern Studio, Library, Queue & Play, Clean Table, Calibration, Lighting and Settings using the existing ORYN backend routes.
- THR previews and Pattern Forge preserved (including artwork import and generated THR storage).
- Direct **+ Queue** and **Play Next** buttons on every Library card and in Pattern Studio.
- **+ Queue** while idle saves a 12-item maximum Quick Queue in existing `playlists.json` under `ORYN Quick Queue`.
- **Play Queue** starts the existing single-pass playlist executor; following designs start automatically only after the prior pattern completed successfully and its controller endpoint was checked.
- **+ Queue** while drawing appends to the live pending list. **Play Next** inserts immediately after the current drawing, without interrupting its motion.
- On first Start after reboot, reconnect, or uncertain position, the UI initiates the existing supervised HOME routine and asks the user to visually confirm center. Later successful drawings skip HOME while the position reference remains valid. No blind/sensorless unattended homing was added.
- Existing calibration algorithms, GRBL transfer, motion transforms, state persistence, connection algorithms and LED providers are unchanged.

## IMPORTANT: Install safely through GitHub

Prefer `ORYN_STUDIO_OPTION_B_GITHUB_PATCH_ONLY.zip` to stage the UI update into your existing GitHub checkout. The patch contains only seven modified source files and the three new UI-logo/test files, plus this guide.

1. Before editing your Git working copy, commit/stash any changes and back up your copy. Do not overwrite `.git`, `settings.json`, `state.json`, or `playlists.json`.
2. Extract the patch at the repository's parent directory, so its `oryn/...` paths overlay the correct source checkout (or copy those `oryn` files manually into the repository root). Prefer inspecting `git diff` before committing.
3. Push the changes to `main` only after reviewing them.
4. On Raspberry Pi: `cd ~/oryn; git fetch origin main; git status -sb; git log -3 --oneline origin/main`.
5. Because previous ORYN Pi sessions had local commits and untracked pattern images, never use `git reset --hard`, `git clean -fd` or a blind `git pull`. If working tree is safe, merge `origin/main`; stop on conflicts.
6. Run `python3 -m compileall -q main.py` and `python3 -m pytest -q tests/motion_contract` in an isolated test environment with project dependencies.
7. Power controller on, clear moving area, and `sudo systemctl restart oryn.service`; refresh ORYN browser with Ctrl+Shift+R.

## Physical validation checklist (not yet passed on this release)

1. Launch ORYN, confirm the new logo and compact UI. Existing calibration values must remain your saved values (most recent owner-reported Theta 81.300 and Rho 51.002; the software does not install or change them).
2. First Start with unverified reference: safety prompt, HOME, observed center, confirm; must not start if HOME fails or center is not confirmed.
3. Run a short supervised star, ensure physical finish and return to verified endpoint. A subsequent short pattern should run without a repeat HOME.
4. From Library while idle: + Queue on two cards, then Play Queue; must run in selected order with no extra HOME as long as reference remains verified.
5. While a pattern is drawing: tap + Queue on one card, then Play Next on another. Current pattern must continue undisturbed; priority item should run next; queued item should follow.
6. STOP while moving: next playback must be blocked pending a fresh supervised HOME; do not auto-resume uncertain motion.
7. Test Pattern Forge import/export, Wi-Fi/hotspot, calibration, lighting, and queue removal on the actual Pi.

**Safety:** Open-loop GRBL reports command position, not measured physical ball position. Any missed steps/slip requires stopping and physically re-establishing HOME.

## Verification

- Offline motion contracts: 111/111 passed with mocked controller (no motor actuation).
- Browser simulation: Home, Library, Pattern Studio, SVG fallback thumbnails, + Queue, responsive 1560/1024/768/390px; zero JavaScript page errors.
- Source preservation: all 765 original CP2R file entries retained; only seven original source files changed. 3 logo/test source additions, plus this document and visual-lock spec.
- **No native Pi runtime or unattended physical-motion acceptance was performed in this environment.**
