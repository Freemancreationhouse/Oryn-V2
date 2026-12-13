import sys, unittest, importlib.util
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from modules.led.studio_preview_sync import normalize_snapshot, apply_lighting, read_lighting

class FakeController:
 def __init__(self):self.calls=[]
 def set_power(self,state):self.calls.append(('power',state));return {'connected':True}
 def set_color(self,*args,**kwargs):self.calls.append(('color',args,kwargs));return {'connected':True}
 def set_brightness(self,value):self.calls.append(('brightness',value));return {'connected':True}
 def check_status(self):return {'connected':True,'power_on':True,'brightness':70,'colors':['#1a2b3c'],'effect_running':False}
class FakeInterface:
 is_configured=True
 def __init__(self):self.c=FakeController()
 def get_controller(self):return self.c
 def check_status(self):return self.c.check_status()
class Tests(unittest.TestCase):
 def test_wled_power_and_rgb(self):
  x=normalize_snapshot('wled',{'on':True,'bri':255,'seg':[{'col':[[255,34,0]],'fx':0}]});self.assertEqual((x['power'],x['color'],x['brightness'],x['approximate']),(True,'#ff2200',100,False))
 def test_wled_effect_is_approximate(self):
  x=normalize_snapshot('wled',{'on':True,'bri':128,'seg':[{'col':[[11,22,33]],'fx':25}]});self.assertTrue(x['approximate'])
 def test_wled_off(self):self.assertFalse(normalize_snapshot('wled',{'on':False,'bri':0,'seg':[{'col':[[1,2,3]],'fx':0}]})['power'])
 def test_magic_home(self):self.assertEqual(normalize_snapshot('magic_home',{'connected':True,'power_on':True,'brightness':30,'color':'#AA00bb'})['color'],'#aa00bb')
 def test_gpio(self):self.assertEqual(normalize_snapshot('dw_leds',FakeInterface().check_status())['color'],'#1a2b3c')
 def test_unknown_power_not_turned_on(self):self.assertIsNone(normalize_snapshot('dw_leds',{'connected':True})['power'])
 def test_power_api_gpio(self):
  f=FakeInterface();self.assertTrue(apply_lighting('dw_leds',f,{'action':'power','on':False})['accepted']);self.assertEqual(f.c.calls,[('power',0)])
 def test_solid_gpio(self):
  f=FakeInterface();self.assertTrue(apply_lighting('dw_leds',f,{'action':'solid','color':'#0AFF17','brightness':55})['accepted']);self.assertEqual(f.c.calls,[('color',(10,255,23),{}),('brightness',55)])
 def test_solid_magic_home(self):
  f=FakeInterface();apply_lighting('magic_home',f,{'action':'solid','color':'#fa0f04','brightness':25});self.assertEqual(f.c.calls,[('color',(250,15,4),{'brightness':25})])
 def test_solid_wled(self):
  f=FakeInterface();apply_lighting('wled',f,{'action':'solid','color':'#ff0000','brightness':50});self.assertEqual(f.c.calls,[('color',(255,0,0),{}),('brightness',128)])
 def test_reject_unsafe_input(self):
  for payload in [{'action':'solid','color':'javascript:bad','brightness':10},{'action':'solid','color':'#abc000','brightness':300},{'action':'power','on':1},{'action':'foo'}]:
   with self.subTest(payload=payload),self.assertRaises(ValueError):apply_lighting('magic_home',FakeInterface(),payload)
 def test_unconfigured_does_not_set_hardware(self):
  with self.assertRaises(ValueError):apply_lighting('none',None,{'action':'power','on':True})
 def test_backend_read_known_status(self):
  x=read_lighting('dw_leds',FakeInterface());self.assertTrue(x['connected']);self.assertEqual(x['brightness'],70)
 def test_backend_read_none(self):self.assertFalse(read_lighting('none',None)['connected'])

if __name__=='__main__':unittest.main()
