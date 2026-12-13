# ORYN Studio — Single Viewer (Vector / Live Board) — 2026-12-13

## UI behavior (candidate awaiting Raspberry Pi owner acceptance)

The Home dashboard and Pattern Studio now share **one viewer** instead of
showing vector and realistic sand views simultaneously. Both locations offer:

- **Vector:** displays the selected pattern as THR-derived vector linework when idle,
  or the reported progressive toolpath during execution.
- **Live Board:** displays the realistic sand table, LED state, and progressive
  backend-reported sand trace.

The buttons act as presentation controls **only**; clicking either does not issue
any movement, HOME, calibration, queue or lighting command. Switching pages keeps
the selected display mode and does not clear or restart the shared execution state.

Default is Live Board. The mode is kept in UI runtime state and defaults to Live
Board upon a fresh browser load. The logo, icons, page layout, queue thumbnails,
lighting integration and machine-control interface are retained.

## Scope and verification

Changed existing files: the paired frontend and dist JS/CSS/HTML copies, and
one UI contract test updated to reflect the single-viewport design.
Added `tests/ui/test_single_live_vector_view.py` and this release note.

Backend `main.py`, polar motion, GRBL, HOME, LED driver and queue API sources
are byte-identical to the prior execution-canvas full package.

Verification: 170 tests passed from `tests/motion_contract` and `tests/ui`.
Browser exercise: switch Vector -> Live Board -> Home -> Pattern Studio,
with correct single-view state and no JS errors using mocked endpoints.
No physical Pi test was run. This release does **not** correct or certify startup
HOME, which remains a separate pending machine-behavior check.

## Installation

This ZIP is **not** a firmware image. Update your existing Git repository with
only the files under its `oryn/` directory, review `git diff` and push normally.
On the Pi: `git fetch origin main`, inspect `git status -sb`, merge with
`git merge --no-edit origin/main` if safe, then restart `oryn.service`
under supervision because a separately armed automatic HOME may move motors.
Preserve `settings.json`, `state.json`, playlists, `.venv` and local patterns.
Do not delete or hard-reset the Pi repository.
