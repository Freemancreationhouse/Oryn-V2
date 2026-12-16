"""CP2Z: Do not suggest manual USB connection after Pi startup has connected."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
SRC=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()


def test_real_connection_status_drives_calibration_panel():
    panel=SRC.split('function controllerConnectionPanel(){',1)[1].split('function motion(){',1)[0]
    assert 'const alreadyConnected=connected()' in panel
    assert 'S.serial?.port' in panel
    assert 'Controller already connected' in panel
    assert 'No manual Connect or repeated HOME is required' in panel
    assert 'const manual=alreadyConnected?' in panel
    assert 'Connect manually' in panel  # Fallback only when NOT connected.
    assert "S.selectedPort||(alreadyConnected?currentPort:'')" in panel
    assert 'data-action="connect-serial"' not in panel


def test_boot_status_poll_remains_readonly_and_motor_free():
    boot=SRC.split('// CP2X: Startup is backend-owned:')[1].split('(async()=>{orynBootStart()')[0]
    assert "api('/api/motion/startup-home')" in boot
    for bad in ("api('/connect'", "command('/connect'", "command('/send_home'", "api('/send_home'"):
        assert bad not in boot


def test_motion_calibration_uses_new_connection_panel():
    assert 'function motion(){return `<div class="oryn-v2-motion-top">${controllerConnectionPanel()}</div>' in SRC
    assert (ROOT/'static/dist/oryn-v2-live.js').read_text()==SRC
    for path in ['frontend/v2-native/index.html','static/dist/index.html']:
        assert 'ORYN-STUDIO-AUTO-CONNECTION-DISPLAY-20261216' in (ROOT/path).read_text()
