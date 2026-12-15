"""CP2X: The browser cannot destroy a controller's successful HOME reference."""
import ast
import asyncio
from pathlib import Path
from types import SimpleNamespace
import pytest

ROOT=Path(__file__).resolve().parents[2]
MAIN=(ROOT/'main.py').read_text()
JS=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()

class FakeHTTPException(Exception):
    def __init__(self,status_code,detail):
        self.status_code=status_code;self.detail=detail
        super().__init__(detail)

class Conn:
    def __init__(self,port='/dev/ttyUSB0', connected=True):
        self.port=port;self.connected=connected
    def is_connected(self):return self.connected


def connect_fn(state,counter):
    tree=ast.parse(MAIN)
    fn=next(x for x in tree.body if isinstance(x,ast.AsyncFunctionDef) and x.name=='connect')
    fn.decorator_list=[]
    ns={'state':state,'HTTPException':FakeHTTPException,'ConnectRequest':object,
        '_home_reference_fields':lambda:{'home_reference_ready':state.position_reference_verified},
        'logger':SimpleNamespace(info=lambda *x:None,error=lambda *x:None),
        'connection_manager':SimpleNamespace(device_init=lambda homing=False: counter.append('device_init') or True,
                                             SerialConnection=lambda p:counter.append('serial') or Conn(p),
                                             WebSocketConnection=lambda p:counter.append('websocket') or Conn(p))}
    exec(compile(ast.Module(body=[fn],type_ignores=[]),'<extract>','exec'),ns)
    return ns['connect']


def test_repeated_connect_to_same_port_does_not_discard_valid_home():
    s=SimpleNamespace(is_homing=False,conn=Conn(),port='/dev/ttyUSB0',
                      position_reference_verified=True,startup_home_state='calibrated_stop_referenced')
    called=[]; r=asyncio.run(connect_fn(s,called)(SimpleNamespace(port='/dev/ttyUSB0')))
    assert r['reused_existing_session'] is True
    assert r['home_reference_ready'] is True
    assert s.position_reference_verified is True
    assert not called


def test_repeated_connect_during_homing_is_blocked_without_touching_motion():
    s=SimpleNamespace(is_homing=True,conn=Conn(),port='/dev/ttyUSB0',
                      position_reference_verified=False,startup_home_state='calibrated_stop_homing')
    called=[]
    with pytest.raises(FakeHTTPException) as exc:
        asyncio.run(connect_fn(s,called)(SimpleNamespace(port='/dev/ttyUSB0')))
    assert exc.value.status_code==409 and not called


def test_switching_controller_requires_explicit_disconnect():
    s=SimpleNamespace(is_homing=False,conn=Conn(),port='/dev/ttyUSB0',
                      position_reference_verified=True,startup_home_state='calibrated_stop_referenced')
    called=[]
    with pytest.raises(FakeHTTPException) as exc:
        asyncio.run(connect_fn(s,called)(SimpleNamespace(port='/dev/ttyUSB1')))
    assert exc.value.status_code==409
    assert s.position_reference_verified and not called


def test_new_connection_still_initializes_controller_normally():
    s=SimpleNamespace(is_homing=False,conn=None,port=None,
                      position_reference_verified=False,startup_home_state='disabled')
    called=[]; r=asyncio.run(connect_fn(s,called)(SimpleNamespace(port='/dev/ttyUSB0')))
    assert r['success'] is True and called==['serial','device_init']


def test_boot_screen_waits_for_backend_reference_without_sending_motor_commands():
    assert 'orynBootStart();draw();connectWS()' in JS
    assert "api('/api/motion/startup-home')" in JS
    assert 'status.home_reference_ready===true' in JS
    assert 'Homing machine…' in JS
    assert 'Browse without controller' in JS
    b=JS.split('// CP2X: Startup is backend-owned:')[1].split('(async()=>{orynBootStart()')[0]
    for command in ('/send_home','/connect','/move_to_center','/reset'):
        assert command not in b


def test_static_and_native_frontends_are_identical():
    assert (ROOT/'frontend/v2-native/oryn-v2-live.js').read_bytes()==(ROOT/'static/dist/oryn-v2-live.js').read_bytes()
