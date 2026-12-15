#!/usr/bin/env bash
# Read-only: never sends motor commands or modifies settings.
set -euo pipefail
cd "${HOME}/oryn" || exit 1
printf '\n=== ORYN SOURCE / GIT ===\n'
git log -1 --format='%h %s' 2>/dev/null || true
git status -sb 2>/dev/null || true
printf '\n=== MOTION / CALIBRATION VALUES (NO WIFI PASSWORDS) ===\n'
python3 - <<'PY'
import json
from pathlib import Path
p=Path('settings.json')
if not p.exists():
    print('No settings.json found')
else:
    d=json.loads(p.read_text())
    for k in ('table_type', 'speed', 'clear_pattern_speed', 'gear_ratio',
              'theta_revolution_units', 'rho_travel_units', 'rho_direction',
              'theta_calibrated', 'rho_calibrated', 'auto_clean_between_patterns',
              'x_steps_per_mm', 'y_steps_per_mm', 'x_max_rate_mm_per_min',
              'y_max_rate_mm_per_min'):
        print(f'{k}: {d.get(k,"not saved")}')
PY
printf '\n=== LAST MOTOR / PATTERN EVENTS (CURRENT BOOT) ===\n'
sudo journalctl -u oryn.service -b --no-pager 2>/dev/null \
 | grep -Ei 'Starting pattern execution|Universal V9 Dune|auto-clean before next design|Running pre-execution clear|pattern entry|pattern endpoint|relative move ACK UNKNOWN|position check failed|stopping pattern|controller rejected|homing started|homing completed|motion failed' \
 | tail -90 || true
printf '\nThis script did not move the motors.\n'
