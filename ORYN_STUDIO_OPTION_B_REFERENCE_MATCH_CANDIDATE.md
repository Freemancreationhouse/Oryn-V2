# ORYN Studio — Approved Option B reference-matched UI candidate

User-approved visual baseline: dark midnight navy, cyan ORYN emblem, warm gold ORYN STUDIO text, large realistic sand-table centerpiece, clean three-column home, compact left navigation, right machine console, dual vector/sand preview in Pattern Studio, image-based Queue and Playlist.

## Source and backend preservation

This is a **UI-only** incremental revision of the previously delivered `ORYN_STUDIO_OPTION_B_COMPLETE_SOURCE_APPROVED_UI_20261213.zip`. All original 770 members are retained. Only four browser UI files differ (`frontend/v2-native/oryn-v2-live.js`, `frontend/v2-native/oryn-v2.css`, and mirrored dist copies). Crucially, `main.py`, `modules/`, `settings`, motor/kinematics/calibration/GRBL code, firmware, pattern conversion engine, controller connections, playlist backend and previous tests are **byte-identical** to the previous candidate. No motion algorithm has been edited. This is a consumer UI change, not a new motor checkpoint.

## UI functionality

1. Home: large central sand-table *illustrated preview* with real THR geometry composited onto a sand photograph, full feature navigation, selected pattern, machine readiness, buttons and thumbnail carousel.
2. Pattern Studio: side-by-side actual THR vector path + sand-style preview, direct `+ Queue` and `Play Next` actions, controller state and retained Pattern Forge conversion/import below.
3. Library: per-pattern thumbnail tile displays actual stored THR data, both `+ Queue` and `Play Next` actions. No generic name-only queuing.
4. Queue & Play: image-based queued-item list; image-based fast picker; full gallery thumbnail selector; existing playlist engine and reordering exposed in expandable Saved Playlists & Advanced tools. The Quick Queue API and live Next Up API are unchanged.
5. Machine/Calibration, Cleaning, Lighting, Settings, Wi-Fi/hotspot keep existing controls and routes; visual CSS is harmonized with approved theme.
6. HOME behavior and automatic next-pattern continuation are **unchanged from previous candidate**. Controller position must remain verified; on missing HOME, automatic Start guides the existing supervised HOME-and-physical-confirmation flow, never assumes physical coordinates from GRBL.
7. Branding: approved teal ORYN emblem from earlier candidate retained. Approved reference images are bundled under docs/ for visual regression.

## Verification performed here

- 111/111 existing motion-contract tests pass OFFLINE (mock hardware).
- Browser simulation: Home, Library, Pattern Studio, Queue, Machine/Calibration render without errors at desktop width. Library + Queue submits correct existing backend API request; image previews are sourced from real THR geometry.
- Responsive layout checked at 1024px, 768px and 390px without page-wide horizontal overflow.
- Browser mock `star.thr` preview uses the actual 181-point source path.
- All unchanged backend and engine source files verified byte-for-byte against previous full-source ZIP.
- This is NOT Raspberry Pi native acceptance. Browser visuals shown with mock status; no physical actuation was performed.

## Safe GitHub deployment (one native acceptance only)

1. Back up your GitHub working checkout and your Pi `~/oryn`; preserve `.git`, `settings.json`, `state.json`, `playlists.json`, locally generated patterns and prior stashes.
2. The complete-source ZIP is the full handover and **not** an instruction to overwrite the existing Pi folder blindly.
3. To update your existing GitHub checkout, use the smaller **GitHub Patch ZIP**. Its `oryn/` folder mirrors source paths; copy changed/new files to the repo root, inspect `git diff`, then commit and push. Do NOT overwrite `.git` or any Pi config.
4. On Pi: `cd ~/oryn; git fetch origin main; git status -sb; git log -3 --oneline origin/main`. Merge only after reviewing divergent/uncommitted state; never use blind `reset --hard`, `clean -fd` or `stash pop`.
5. After safe merge, restart service once and hard-refresh UI (Ctrl+Shift+R).
6. One acceptance pass: visually compare Home + Studio + Library + Queue with bundled references; select two real pattern thumbnails, +Queue and Play Queue, confirm existing supervised HOME behavior and next-design continuation. Check Calibration, Lighting and Settings are present. Stop physical motion if ball diverges; preserve old installation/backup.

**Status:** complete reference-matched UI candidate, not owner native PASS or a new locked software checkpoint.
