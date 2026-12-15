# ORYN Studio — Position-aware Auto-clean (offline candidate)

## Scope
- Automatically run one whole-surface clearing spiral **between** main designs in an active queue, Playlist and Play Next chain; do not clean before the first main design.
- Choose inside-out vs outside-in based on previously reported normalized Rho endpoint and the next design's first THR radial waypoint, minimizing unnecessary radial positioning travel.
- If the previous design, cleaning or controller endpoint is unverified, STOP the queue rather than starting the next design.
- In the Queue panel, an ON/OFF preference allows intentional overlapping designs. Default is ON. Save to machine's existing settings state.
- Do not reset Theta/Rho, issue HOME or recalibrate just to clean. Use existing cleaning paths and established executor.
- Preserve locked Option B logo/icons/navigation, Vector / Live Board switch, lighting and backend motion math. Existing source GPL and other applicable licences remain in force.

## Important limitations
- The current machine's sensorless mechanical-stop HOME cannot **independently prove physical center** from motor-command acknowledgements. No unattended-confirmation bypass is added. A verified Theta/Rho physical reference (sensors/absolute feedback) is necessary to eliminate physical HOME confirmation safely after power loss. This update does NOT alter the startup HOME policy.
- Backend position continuity is derived from the controller-reported commanded motion and is not a camera or ball-position sensor.
- A new standalone Play command after a completed and closed queue is a separate execution session; auto-clean is guaranteed **between items within one live queue/playlist**. First-item pre-clean remains separately configurable.
- Check actual selected cleaning file for your table type and verify running direction/speed during physical trial. Always supervise first cleaning trial.

## Verification
- 196/196 offline Python motion-contract and UI tests PASS.
- JavaScript syntax check PASS; synchronized frontend/deployed CSS and JS PASS.
- GitHub/Raspberry Pi physical testing NOT PERFORMED. Machine-native acceptance PENDING.

## Safe update
1. Use the PATCH ZIP within an existing cloned repository and review all changed files before committing/pushing.
2. On the Pi: git fetch; git status; git merge --no-edit origin/main only when safe; stop on conflict.
3. Before restarting, ensure no active movement, physical STOP accessible; keep user settings/state and untracked patterns intact.
4. After restart, test HOME once per session as permitted by existing safety policy, a small pattern followed by a queued second, inspect clearing/endpoint logs, confirm the next starts only when clearing finishes.
