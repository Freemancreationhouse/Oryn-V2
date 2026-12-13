"""LED-only effect tests; no motor/controller or movement interfaces invoked."""
from unittest.mock import patch, Mock
import time
import pytest
from modules.led.studio_effects import mode_catalog,apply_mode,RUNNER,stop_effect,effect_status

class FakeRGB:
    def __init__(self):self.calls=[]
    def check_status(self):return {'connected':True,'power_on':True}
    def set_power(self,p):self.calls.append(('power',p));return {'connected':True}
    def set_color(self,*args,**kw):self.calls.append(('color',args,kw));return {'connected':True}
    def get_effects(self):return [(0,'Static'),(2,'Breathe'),(3,'Wipe')]
    def set_effect(self,i,**kw):self.calls.append(('effect',i,kw));return {'connected':True}
    def set_brightness(self,x):self.calls.append(('brightness',x));return {'connected':True}

class FakeInterface:
    is_configured=True
    def __init__(self):self.c=FakeRGB()
    def check_status(self):return self.c.check_status()
    def get_controller(self):return self.c

@pytest.fixture(autouse=True)
def cleanup():
    stop_effect();yield;stop_effect()

def test_unconfigured_has_no_modes():
    assert mode_catalog('magic_home',None)['modes']==[]

def test_magic_home_menus_no_pixel_control():
    cat=mode_catalog('magic_home',FakeInterface())
    assert cat['verified'] and not cat['per_led']
    assert 'breathe' in [m['id'] for m in cat['modes']]
    assert 'chase' not in [m['id'] for m in cat['modes']]

def test_magic_home_solid_on_and_rgb():
    f=FakeInterface();r=apply_mode('magic_home',f,{'mode':'solid','color':'#63b7e4','brightness':65,'speed':50,'intensity':50})
    assert r['accepted'] and f.c.calls==[('power',1),('color',(99,183,228),{'brightness':65})]

def test_magic_home_breathe_slow_and_stop():
    f=FakeInterface();r=apply_mode('magic_home',f,{'mode':'breathe','color':'#aabbcc','brightness':60,'speed':50,'intensity':50})
    assert r['accepted']
    time.sleep(.04)
    assert any(c[0]=='color' for c in f.c.calls)
    assert effect_status()['active']
    stop_effect();assert not effect_status()['active']
    n=len(f.c.calls);time.sleep(.08);assert len(f.c.calls)==n

def test_invalid_mode_rejected_before_writes():
    f=FakeInterface()
    with pytest.raises(ValueError):apply_mode('magic_home',f,{'mode':'per-led-chase','color':'#aabbcc','brightness':50,'speed':50,'intensity':50})
    assert f.c.calls==[]

@pytest.mark.parametrize('payload',[
 {'mode':'solid','color':'rgba(0,0,0)','brightness':50,'speed':50,'intensity':50},
 {'mode':'solid','color':'#abcdef','brightness':-1,'speed':50,'intensity':50},
 {'mode':'solid','color':'#abcdef','brightness':50,'speed':True,'intensity':50},
 {'mode':'solid','color':'#abcdef','brightness':50,'speed':50,'intensity':101},
])
def test_invalid_inputs_never_write(payload):
    f=FakeInterface()
    with pytest.raises(ValueError):apply_mode('magic_home',f,payload)
    assert f.c.calls==[]

def test_gpio_registry_and_native_mode():
    f=FakeInterface();cat=mode_catalog('dw_leds',f)
    assert [m['id'] for m in cat['modes']]==['gpio:0','gpio:2','gpio:3']
    r=apply_mode('dw_leds',f,{'mode':'gpio:2','color':'#aabbcc','brightness':45,'speed':25,'intensity':50})
    assert r['accepted'] and ('effect',2,{'speed':64,'intensity':128}) in f.c.calls

def test_gpio_rejects_unknown_mode():
    f=FakeInterface()
    with pytest.raises(ValueError):apply_mode('dw_leds',f,{'mode':'gpio:23','color':'#fffabc','brightness':45,'speed':25,'intensity':50})

def test_wled_firmware_catalog_and_native_post():
    f=FakeInterface();f.c._get_base_url=lambda:'http://192.168.0.40/json'
    with patch('requests.get',return_value=Mock(**{'raise_for_status.return_value':None,'json.return_value':['Solid','Breathe','Rainbow']})) as g:
        cat=mode_catalog('wled',f)
    assert cat['verified'] and len(cat['modes'])==3
    assert cat['modes'][2]['id']=='wled:2'
    with patch('requests.get',return_value=Mock(**{'raise_for_status.return_value':None,'json.return_value':['Solid','Breathe','Rainbow']})),patch('requests.post',return_value=Mock(**{'raise_for_status.return_value':None})) as post:
        r=apply_mode('wled',f,{'mode':'wled:2','color':'#ee8899','brightness':40,'speed':60,'intensity':65})
    assert r['accepted'] and post.call_args.kwargs['json']['seg'][0]['fx']==2

def test_wled_rejects_unadvertised_effect():
    f=FakeInterface();f.c._get_base_url=lambda:'http://192.168.0.40/json'
    with patch('requests.get',return_value=Mock(**{'raise_for_status.return_value':None,'json.return_value':['Solid']})):
        with pytest.raises(ValueError):apply_mode('wled',f,{'mode':'wled:37','color':'#abcdef','brightness':40,'speed':20,'intensity':50})
