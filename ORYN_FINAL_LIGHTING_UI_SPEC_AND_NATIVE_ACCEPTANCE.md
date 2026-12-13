# ORYN Studio — Final Lighting UI and cumulative full-source release

**Design status:** The owner-approved Option B dark navy/graphite, cyan and warm-gold visual system is LOCKED. All existing ORYN icons, buttons, mark/logo and navigation are preserved. The standard user UI shows no developer checkpoint badges.

**Hardware result:** CANDIDATE. Offline tests are not evidence of native Raspberry Pi or physical LED confirmation. The owner needs one supervised native acceptance pass.

## Screen by screen

### 1 · Home dashboard
Unchanged owner-locked reference-matched Home: ORYN mark and wordmark, sand-table preview, pattern selection, direct Start, machine readiness, quick queue and recent design cards. The real LED controller's reported colour/brightness/power update the table illustration where available. An animation is represented approximately, not as a camera feed.

### 2 · Pattern Studio / Sand Appearance
The approved split geometry/sand view remains. The lighting mini-panel uses actual LED controller status and sends real power, RGB and brightness commands (not motion commands). Playing a pattern continues to use the accepted path planner and controller execution flow. Pattern cards retain image thumbnails and direct Add to Queue / Play Next actions.

### 3 · Lighting Studio (new interface)
* **Live table scene:** a realistic illustrated sand table, light-state indication and On / Off / Sync controls.
* **Light composer:** interactive native colour wheel, nine colour swatches, RGB hex display, brightness, effect speed and intensity; explicit Apply Effect and Apply Steady Colour actions.
* **Quick moods:** Warm Lounge, Night Calm, Slow Breathing, Sunset Mood, Candle Glow, Ocean Calm, Soft Pulse and Solid Studio. Unsupported hardware-specific scenes are disabled by a message; no fake success.
* **Available effects gallery:** controller-discovered modes (All / Ambient / Dynamic / Favorites), search, visual icons and favourites stored locally in the user's browser. Effect choices show only what the configured controller advertises or what ORYN implements for that controller.
* **Device setup:** Magic Home RGB local IP, WLED and ORYN GPIO selector, connection test and effect refresh. Core connection settings are retained behind an expandable panel.

### 4 · Queue and Playlist
Unchanged: thumbnail-based selection, one-click Queue and Play Next, order and continuous playback through the same existing motion engine. No new homing between correctly completed patterns.

### 5 · Calibration, Machine, Home and Settings
Unchanged Theta/Rho kinematics and calibrated mechanical-stop startup HOME candidate, including prior safety confirmations. Settings/profile files are NOT packaged or overwritten. Physical position cannot be inferred after motor power loss; sensorless HOME remains an at-your-risk supervised mechanical operation and still requires physical-center confirmation before drawing.

### 6 · Connection and LEDs — capability rules
* **Legacy Magic Home RGB (TCP 5577):** global RGB / power / brightness; ORYN-generated slow Breathing, Slow Glow, Soft Pulse, Slow Fade, Colour Cycle, Candle and Sunset. This hardware normally controls all strip LEDs together, not individual pixels. Animations require ORYN to remain online; ORYN caps update frequency to avoid excessive LAN writes. Exact supported Magic Home protocol requires on-device verification.
* **WLED:** discovers the actual effect list from `/json/eff` and applies native effects through `/json/state`; supported modes and addressable patterns depend on installed WLED firmware and strip type. Exact image reproduction, RGBW fidelity and per-pixel layout require hardware validation.
* **ORYN GPIO addressable strip:** discovers the installed native effect registry (including chase, wipe, fire, sparkle, wave and others) and applies its chosen effect, speed, intensity and brightness. Only available with working Pi GPIO LED dependencies/hardware.
* **No connected lighting:** controls remain disabled or report unavailable; do not simulate a successful physical change.
* Dynamic controller animations are represented approximately in the preview, not measured pixel-for-pixel.

## Source-preservation contract
All untouched files are carried forward byte-for-byte from the complete source archive `ORYN_STUDIO_CALIBRATED_STARTUP_AUTO_HOME_COMPLETE_20261213.zip`. No changes to `modules/core` motion, `modules/connection` GRBL transport, Theta-Rho transforms, saved settings, state files or pattern data. New LED-only module `modules/led/studio_effects.py` and LED-only API routes are additive. Frontend and deployed copies remain identical.

## Tests, installation and safety
See `ORYN_FINAL_LIGHTING_MANIFEST.json` for every replaced or added file and previous/updated SHA256 values. Tests are Python source tests plus browser mock-controller interaction; physical Pi LED effect tests, startup HOME and full drawing acceptance remain pending.

For GitHub: Extract to a separate folder. Run `SAFE_STAGE_ORYN_GITHUB_UPDATE.py --target PATH_TO_EXISTING_GITHUB_CHECKOUT` using Python 3. The script will preflight every changed file, refusing unexpected local edits, then stage only the changed/added files. Review `git diff`, commit and push. On the Pi: back up `~/oryn`, `git fetch origin main`, inspect `git status -sb`, merge only when safe, restart `oryn.service`, refresh `http://oryn.local`. Never `git reset --hard`, `git clean -fd`, or overwrite user patterns/configs. If no Windows Python is installed, manually copy only the files listed under `modified` and `added` in the manifest into the Git checkout after reviewing paths.

**Native acceptance check (single session):** boot/reconnect/startup HOME while supervised; verify saved calibration and center confirmation; Home and Pattern Studio appearance/logo; LED on/off, steady RGB, brightness, slow breathing/fade and sync; image-based Queue and Play Next; one short physical pattern. Do not certify untested hardware effects.
