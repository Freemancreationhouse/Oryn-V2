#!/bin/bash
# CP2X: Read-only boot/connection/HOME handshake checks. No motor writes.
set -eu
cd "$HOME/oryn"
echo '=== ORYN boot HOME status ==='
curl -fsS --max-time 5 http://127.0.0.1:8080/api/motion/startup-home || true
echo
echo '=== ORYN connection/session status ==='
curl -fsS --max-time 5 http://127.0.0.1:8080/serial_status || true
echo
echo '=== This boot: auto-connect and reference changes ==='
sudo journalctl -u oryn.service -b --no-pager | grep -Ei 'Connecting to |Successfully connected|Already connected|startup home|calibrated.stop|reference accepted|reference unconfirmed|device initialization failed|Home not executed|controller disconnected' | tail -80 || true
