#!/usr/bin/env bash
# ORYN CP2W: read-only Pi HOME state and backend log snapshot.
# This script does not issue HOME, jog, reset, unlock, calibrate or change settings.
set -eu
cd "$HOME/oryn"
echo '=== SAVED HOME SETTINGS (read-only) ==='
python3 - <<'PY'
import json
from pathlib import Path
p=Path('settings.json')
if p.exists():
    d=json.loads(p.read_text())
    for k in ('home_on_connect','startup_calibrated_stop_home_enabled','startup_sensor_home_enabled', 'homing','theta_calibrated','rho_calibrated'):
        print(k, '=', d.get(k, 'not saved'))
else:
    print('settings.json not found')
PY
echo '=== CONTROLLER SESSION API (read-only) ==='
for endpoint in /api/motion/startup-home /api/motion/reference-status; do
  echo "$endpoint"
  curl --max-time 5 -fsS "http://127.0.0.1:8080$endpoint" || echo 'Port 8080 did not respond (check configured service port)'
  echo
done
echo '=== ORYN SERVICE HOME LOGS (read-only) ==='
sudo journalctl -u oryn.service -b --no-pager \
 | grep -Ei 'Startup HOME|calibrated.stop|calibrated_stop|home completed|homing|position uncertain|controller idle|controller jog confirmed|HOME not executed' \
 | tail -70 || true
