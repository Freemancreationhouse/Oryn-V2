#!/usr/bin/env bash
# Read-only ORYN startup HOME diagnostics. Does not initiate motor commands.
set -u
cd "$HOME/oryn" || exit 1
printf '=== SAVED POWER-ON HOME SETTINGS (READ ONLY) ===\n'
python3 - <<'PY'
import json
try:
    with open('settings.json',encoding='utf-8') as f: data=json.load(f)
except Exception as e:
    print('Cannot read settings.json:',e)
else:
    for key in ('home_on_connect','startup_calibrated_stop_home_enabled','startup_sensor_home_enabled',
                'startup_sensor_home_sensors_attested','homing','theta_calibrated','rho_calibrated',
                'theta_revolution_units','rho_travel_units'):
        print(f'{key}: {data.get(key, "<not saved>")}')
PY
printf '\n=== STARTUP HOME BACKEND STATUS (READ ONLY) ===\n'
curl --max-time 5 --silent --show-error http://127.0.0.1/api/motion/startup-home || true
printf '\n\n=== RECENT STARTUP HOME LOGS (READ ONLY) ===\n'
sudo journalctl -u oryn.service -b --no-pager 2>/dev/null | grep -Ei 'startup HOME|Startup connection attempt|calibrated.*home|sensor.*home|home not executed' | tail -60 || true
