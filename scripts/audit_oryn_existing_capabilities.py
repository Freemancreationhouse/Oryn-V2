#!/usr/bin/env python3
"""Static, hardware-free audit of retained ORYN source capabilities.

This deliberately never opens a serial port, homes, runs a motor, or modifies state.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = {
    "pi_theta_rho_executor": ("modules/core/pattern_manager.py", "def run_theta_rho_file"),
    "pi_serial_controller": ("modules/connection/connection_manager.py", "class SerialConnection"),
    "pi_websocket_class": ("modules/connection/connection_manager.py", "class WebSocketConnection"),
    "pi_auto_connect_usb_default": ("modules/connection/connection_manager.py", "# state.conn = WebSocketConnection"),
    "esp32_fluidnc_firmware": ("firmware/kinetiq_motion/config.yaml", ""),
    "esp32_28byj48_firmware": ("firmware/kinetiq_motion_mini_pro/config (28BYJ-48 variant).yaml", ""),
    "esp32_calibration_sketch": ("steps_calibration/steps_calibration_esp32.ino", ""),
    "windows_pyinstaller": ("packaging/windows/ORYN.spec", ""),
    "windows_inno_setup": ("packaging/windows/ORYN.iss", ""),
    "windows_build_script": ("build-ORYN-Setup-FINAL.bat", ""),
    "web_mobile_install_manifest": ("static/site.webmanifest", '"display": "standalone"'),
    "web_service_worker": ("static/dist/sw.js", ""),
    "locked_option_b_frontend": ("static/dist/oryn-v2-live.js", ""),
    "position_aware_cleaning": ("modules/core/pattern_manager.py", "def choose_position_aware_clean"),
    "home_session_gate": ("modules/connection/universal_workflow.py", "def startup_motion_allowed"),
    "legacy_qml_touch_panel": ("kinetiq-motion-touch/qml/main.qml", ""),
}


def audit(root=ROOT):
    results = {}
    for name, (rel, required) in EVIDENCE.items():
        path = root / rel
        if path.is_file():
            data = path.read_bytes()
            marker_present = not required or required.encode() in data
            results[name] = {"source_path": rel, "found": bool(marker_present),
                             "sha256": hashlib.sha256(data).hexdigest()}
        else:
            results[name] = {"source_path": rel, "found": False}
    return {"version": 1,
            "source_checks_pass": all(r["found"] for r in results.values()),
            "source_checks": results,
            "not_in_this_repository": ["native Android V10.4.1 Java/Gradle source", "Android APK", "Windows installer EXE"],
            "native_hardware_acceptance": "not_performed_by_this_script",
            "notes": [
                "ESP32 FluidNC USB works through existing protocol when configured and native-validated.",
                "A Pi WebSocket class exists but automatic Pi wireless controller connection is not enabled.",
                "The standalone Android Direct ESP32 source is a separate project; do not overwrite it.",
                "Windows packaging sources exist, not a built/tested EXE in this archive.",
            ]}


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--json", action="store_true")
    args=parser.parse_args()
    result=audit()
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        for key, value in result["source_checks"].items():
            print(("PASS" if value["found"] else "FAIL"), key, value["source_path"])
        print("SOURCE AUDIT PASS" if result["source_checks_pass"] else "SOURCE AUDIT FAIL")
        print("Android native and Windows binaries were not built by this audit.")
    return 0 if result["source_checks_pass"] else 1

if __name__ == "__main__":
    raise SystemExit(main())
