/* Runtime contract test, no controller access or motor command execution. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const src=fs.readFileSync(path.join(root,'frontend/v2-native/oryn-v2-live.js'),'utf8');
const dist=fs.readFileSync(path.join(root,'static/dist/oryn-v2-live.js'),'utf8');
assert.equal(src,dist,'deployed JavaScript must be identical');
const start=src.indexOf('async function supervisedHomeIfNeeded(){');
const end=src.indexOf('function requiresSafeRun(label){',start);
assert.ok(start>=0 && end>start,'reuse function must be present');
const func=src.slice(start,end);

async function runCase({ref, confirmations=[], afterHome, confirmResult={success:true}, connected=true, running=false}){
 const calls=[], messages=[], prompts=[], queue=[...confirmations];
 const S={status:{home_reference_ready:false,physical_home_verified:false,position_uncertain:false}};
 let current={...ref};
 const ctx={
  S,
  connected:()=>connected,
  isRunning:()=>running,
  message:(...x)=>messages.push(x),
  refreshStatus:async()=>{calls.push('/refreshStatus')},
  confirm:(question)=>{prompts.push(question); return queue.shift()??false},
  api:async(name,arg)=>{
   calls.push(name);
   if(name==='/api/motion/reference-status')return {...current};
   if(name==='/send_home'){current={...(afterHome??current)};return {success:true}}
   if(name==='/api/motion/confirm-home') { if(confirmResult.success===true)current={...current,home_reference_ready:true,physical_home_verified:true};return confirmResult }
   throw Error('Unexpected route '+name);
  }
 };
 vm.runInNewContext(func+'\nthis.reuse=supervisedHomeIfNeeded;',ctx);
 const ok=await ctx.reuse();
 return {ok,calls,prompts,messages,S,ctx};
}

(async()=>{
 let n=0;
 // Dune-style session reference must allow Play with NO confirmation and NO second HOME.
 {
  const r=await runCase({ref:{connected:true,home_reference_ready:true,home_reference_kind:'calibrated_stop_assumed',physical_home_verified:false,position_uncertain:false,current_rho:0.7,home_reported_success:true}});
  assert.equal(r.ok,true);assert.deepEqual(r.calls,['/api/motion/reference-status']);assert.equal(r.prompts.length,0);assert.equal(r.S.status.home_reference_ready,true);assert.equal(r.S.status.physical_home_verified,false);n++;
 }
 // Startup sensorless HOME completed: require only one physical-center acknowledgment (NO motor jog).
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:false,current_rho:0,home_reported_success:true},confirmations:[true]});
  assert.equal(r.ok,true);assert.deepEqual(r.calls,['/api/motion/reference-status','/api/motion/confirm-home']);assert.equal(r.prompts.length,1);assert.ok(r.prompts[0].includes('will NOT repeat HOME'));n++;
 }
 // When the operator declines, no movement, no incorrect verification.
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:false,current_rho:0,home_reported_success:true},confirmations:[false]});
  assert.equal(r.ok,false);assert.deepEqual(r.calls,['/api/motion/reference-status']);n++;
 }
 // No successful home: refuse Play without moving motors.
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:false,current_rho:0.5,home_reported_success:null},confirmations:[true]});
  assert.equal(r.ok,false);assert.deepEqual(r.calls,['/api/motion/reference-status']);assert.equal(r.prompts.length,0);n++;
 }
 // Uncertain position must not be confirmed as a HOME just because a previous HOME had succeeded.
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:true,current_rho:0,home_reported_success:true},confirmations:[false]});
  assert.equal(r.ok,false);assert.deepEqual(r.calls,['/api/motion/reference-status']);n++;
 }
 // Controller reset/lost connection must not silently reuse a stale websocket verified flag.
 {
  const r=await runCase({ref:{connected:false,physical_home_verified:false,position_uncertain:false,home_reported_success:false}});
  assert.equal(r.ok,false);assert.deepEqual(r.calls,['/api/motion/reference-status']);n++;
 }
 // Bad controller response rejects play, rather than motion without a valid reference.
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:false,current_rho:0,home_reported_success:true},confirmations:[true],confirmResult:{success:false}});
  assert.equal(r.ok,false);assert.ok(r.calls.includes('/refreshStatus'));n++;
 }
 // If the session is verified and the ball now ends elsewhere, this is NOT a reason to HOME again.
 {
  const r=await runCase({ref:{connected:true,home_reference_ready:true,home_reference_kind:'calibrated_stop_assumed',physical_home_verified:false,position_uncertain:false,current_rho:0.83,home_reported_success:true}});
  assert.equal(r.ok,true);assert.equal(r.calls.includes('/send_home'),false);n++;
 }
 // A missing or invalid physical-center coordinate cannot skip the home branch.
 {
  const r=await runCase({ref:{connected:true,physical_home_verified:false,position_uncertain:false,current_rho:null,home_reported_success:true},confirmations:[false]});
  assert.equal(r.ok,false);assert.equal(r.calls.includes('/api/motion/confirm-home'),false);assert.equal(r.prompts.length,0);n++;
 }
 console.log(`${n} startup HOME reuse contract scenarios passed`);
})().catch(e=>{console.error(e);process.exitCode=1});
