/* ORYN Studio V2 — native prebuilt Raspberry Pi screen.
 * Calls ORYN backend endpoints; no movement transforms, gear ratios,
 * GRBL settings, serial protocol, calibration algorithms or LED drivers modified.
 * Native controls only. No embedded previous-generation application pages.
 */
(()=>{'use strict';
const ORYN_LOCKED_LOGO='data:image/png;base64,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';
const nav=[['home','⌂','Home'],['gallery','▤','Patterns'],['studio','✺','Create'],['sequence','☷','Queue'],['motion','⊕','Calibrate'],['light','☼','Lighting'],['network','⌁','Network'],['system','⚙','Settings'],['clean','↻','Clean']];
const names={home:['Dashboard','Your sand art studio'],gallery:['Pattern Library','Explore and select designs'],studio:['Pattern Studio','Preview and create'],sequence:['Queue & Playlist','Continuous drawing'],clean:['Table Cleaning','Surface preparation'],motion:['Calibration','Machine reference and travel'],light:['Lighting','Colour and atmosphere'],system:['Settings','Machine and network'],network:['Network','Wi-Fi and hotspot']};
// ORYN V2 · CP2P — verified native source baseline.
// CP2P-SESSION-SAFETY-20261112: previous verification contract preserved; UI version not displayed.
const QUICK_QUEUE_NAME='ORYN Quick Queue';
const cleanFiles=['clear_from_out.thr','clear_from_in.thr','clear_sideway.thr','clear_from_out_mini.thr','clear_from_in_mini.thr','clear_sideway_mini.thr','clear_from_out_pro.thr','clear_from_in_pro.thr','clear_sideway_pro.thr','clear_from_out_Ultra.thr','clear_from_in_Ultra.thr'];
let thumbnailBusy=false;
const S={page:(location.hash.slice(1).split('?')[0]||'home').toLowerCase(),patterns:[],selected:null,coords:[],clean:'clear_from_out.thr',preExecution:'none',focusView:false,cleanCoords:[],gallery:[],previews:{},nextMini:{},playlists:[],status:null,serial:{},ports:[],online:false,led:{provider:'none'},ledStatus:null,rot:null,rho:null,version:'—',wifi:{mode:'unknown'},wifiNetworks:[],wifiSaved:[],search:'',view:'artwork',tableView:'live',rotation:0,active:0,msg:'',loading:false,connectionAttempt:0,selectedPort:'',calSpeed:30,calStep:.5,radialStep:.2,calBusy:{theta:false,rho:false},calFeedback:{theta:null,rho:null},calGuide:'reference',sequenceFiles:[],quickQueue:[],autoClean:true,nextPick:'',configInfo:null,forge:{token:null,coords:[],points:0,status:'Ready',stats:{}}};
// Restore only display preferences; never derive machine pose from browser storage.
try{
 const prep=localStorage.getItem('oryn-studio-pre-execution');
 if(['none','adaptive','clear_from_in','clear_from_out'].includes(prep))S.preExecution=prep;
 const clean=localStorage.getItem('oryn-studio-clean-file');
 if(cleanFiles.includes(clean))S.clean=clean;
 S.focusView=localStorage.getItem('oryn-studio-focus-view')==='true';
}catch{}
if(!names[S.page])S.page='home';
const root=document.getElementById('oryn-root');
root.setAttribute('data-oryn-design','studio-b-reference-match-r2');
// LED-only Appearance bridge. Real light states are read from the controller,
// never inferred from the position or pattern preview.
const ORYN_LIGHT={connected:false,power:null,color:null,brightness:null,effect:null,approximate:true,
 provider:'none',message:'Not checked',busy:false,lastChecked:0,draftColor:null,draftBrightness:null};
function validLightColor(color){return typeof color==='string'&&/^#[a-fA-F0-9]{6}$/.test(color)?color:'#f0bb81'}
function lightCss(){
 const power=ORYN_LIGHT.power===true,connected=ORYN_LIGHT.connected===true;
 const color=validLightColor(ORYN_LIGHT.draftColor||ORYN_LIGHT.color);
 const pct=ORYN_LIGHT.draftBrightness??ORYN_LIGHT.brightness??0;
 const opacity=connected&&power?Math.min(.98,Math.max(.12,Number(pct)/100))*.85:0;
 return `--oryn-live-led-color:${color};--oryn-live-led-opacity:${opacity.toFixed(3)};--oryn-live-sand-glow:${(opacity*.22).toFixed(3)}`;
}
function lightLabel(){
 if(!ORYN_LIGHT.connected)return 'Lighting unverified';
 if(ORYN_LIGHT.power===false)return 'Lights OFF · reported';
 if(ORYN_LIGHT.power!==true)return 'Power unknown';
 return (ORYN_LIGHT.approximate?'Approximate effect':'Solid light')+' · '+(ORYN_LIGHT.brightness??'—')+'%';
}
function paintLightPreview(){
 document.querySelectorAll('.oryn-ref-sand').forEach(el=>el.style.cssText=lightCss());
 document.querySelectorAll('[data-oryn-led-state]').forEach(el=>el.textContent=lightLabel());
 document.querySelectorAll('[data-oryn-led-color]').forEach(el=>{if(document.activeElement!==el&&ORYN_LIGHT.draftColor===null)el.value=validLightColor(ORYN_LIGHT.color)});
 document.querySelectorAll('[data-oryn-led-brightness]').forEach(el=>{if(document.activeElement!==el&&ORYN_LIGHT.draftBrightness===null)el.value=ORYN_LIGHT.brightness??70});
 document.querySelectorAll('[data-oryn-led-pct]').forEach(el=>el.textContent=(ORYN_LIGHT.draftBrightness??ORYN_LIGHT.brightness??'—')+'%');
 // Keep the existing full Lighting page aligned with real controller state too.
 const oldColor=document.getElementById('led-color');
 if(oldColor&&document.activeElement!==oldColor&&ORYN_LIGHT.draftColor===null&&ORYN_LIGHT.color)oldColor.value=validLightColor(ORYN_LIGHT.color);
 const oldBrightness=document.getElementById('led-brightness');
 if(oldBrightness&&document.activeElement!==oldBrightness&&ORYN_LIGHT.draftBrightness===null&&ORYN_LIGHT.brightness!==null)oldBrightness.value=ORYN_LIGHT.brightness;
 const oldBrightnessLabel=document.getElementById('bright-value');if(oldBrightnessLabel&&ORYN_LIGHT.brightness!==null)oldBrightnessLabel.textContent=ORYN_LIGHT.brightness;
 document.querySelectorAll('[data-oryn-led-note]').forEach(el=>el.textContent=ORYN_LIGHT.draftColor!==null||ORYN_LIGHT.draftBrightness!==null?'Preview only — press Apply to change physical lights':ORYN_LIGHT.connected?(ORYN_LIGHT.approximate?'Dynamic/multi-zone effect: approximate preview, not a camera feed':'Reading actual controller state'):'No verified hardware lighting state');
}
async function pollLight(){
 if(ORYN_LIGHT.busy||document.visibilityState==='hidden')return;
 ORYN_LIGHT.busy=true;
 try{const d=await api('/api/oryn-studio/lighting-live');
  if(d&&typeof d==='object'){Object.assign(ORYN_LIGHT,d,{lastChecked:Date.now()});
   if(ORYN_LIGHT.draftColor===null&&d.color)S.lightColor=validLightColor(d.color);
   if(ORYN_LIGHT.draftBrightness===null&&d.brightness!==null)S.lightBrightness=d.brightness;
  }
 }catch(e){ORYN_LIGHT.connected=false;ORYN_LIGHT.power=null;ORYN_LIGHT.message=e.message;}
 finally{ORYN_LIGHT.busy=false;paintLightPreview()}
}
async function controlLight(payload){
 try{const r=await api('/api/oryn-studio/lighting-control',payload);
  if(!r?.accepted)throw Error('Device did not accept lighting command');
  ORYN_LIGHT.draftColor=null;ORYN_LIGHT.draftBrightness=null;
  await pollLight();message('Lighting command sent; check physical table.');
 }catch(e){message('Lighting not changed: '+e.message,true);await pollLight();}
}
const LIGHT_STUDIO={catalog:{modes:[],provider:'none',per_led:false,verified:false,provider_note:''},
 selected:'',speed:38,intensity:60,tab:'all',filter:'',favoriteIds:[],lastMode:'',
 sceneColor:'#f3b36f'};
try{const v=JSON.parse(localStorage.getItem('oryn-studio-light-favorites-v1')||'[]');if(Array.isArray(v))LIGHT_STUDIO.favoriteIds=v.filter(x=>typeof x==='string').slice(0,70)}catch{}
const LIGHT_SWATCHES=[['Sand Gold','#ffb470'],['Candle','#ffd28a'],['Pearl','#f7efe6'],['Lagoon','#38dce6'],['Deep Blue','#356eea'],['Violet','#9060e6'],['Rose','#fc7896'],['Forest','#55bd89'],['Sunset','#f68954']];
const LIGHT_SCENES=[
 ['Warm Lounge','warm','#ffb470',62,28,'☀'],['Night Calm','night','#ff8a4e',15,22,'☾'],
 ['Slow Breathing','breathe','#60dfe0',60,20,'◉'],['Sunset Mood','sunset','#ffc080',72,23,'◐'],
 ['Candle Glow','candle','#ffb168',55,18,'♨'],['Ocean Calm','cycle','#20c1e0',52,15,'≋'],
 ['Soft Pulse','pulse','#9479f2',67,26,'◌'],['Solid Studio','solid','#f5d3a0',78,40,'✦']
];
async function loadLightModes(){
 try{const cat=await api('/api/oryn-studio/lighting-modes');
  if(cat&&Array.isArray(cat.modes)){
    LIGHT_STUDIO.catalog=cat;
    if(!cat.modes.some(m=>m.id===LIGHT_STUDIO.selected))LIGHT_STUDIO.selected=cat.modes[0]?.id||'';
    if(S.page==='light')draw();
  }
 }catch(e){LIGHT_STUDIO.catalog={modes:[],provider:S.led?.provider,verified:false,provider_note:'Effect discovery unavailable: '+e.message};if(S.page==='light')draw()}
}
function selectedLightMode(){return LIGHT_STUDIO.catalog.modes.find(m=>m.id===LIGHT_STUDIO.selected)}
function findLightMode(name){
 const modes=LIGHT_STUDIO.catalog.modes;
 const n=String(name).toLowerCase().replaceAll(' ','');
 let mode=modes.find(m=>m.id.toLowerCase()===n||m.name.toLowerCase().replaceAll(' ','')===n);
 if(!mode)mode=modes.find(m=>m.name.toLowerCase().includes(name.toLowerCase()));
 if(name==='warm'||name==='night'||name==='solid')mode=modes.find(m=>m.id===name)||modes.find(m=>m.name.toLowerCase()==='solid'||m.name.toLowerCase()==='static');
 if(name==='sunset')mode=mode||modes.find(m=>/colorloop|fade|gradient/i.test(m.name));
 if(name==='cycle')mode=mode||modes.find(m=>/colorloop|rainbow/i.test(m.name));
 if(name==='breathe')mode=mode||modes.find(m=>/breath/i.test(m.name));
 if(name==='candle')mode=mode||modes.find(m=>/candle|fire/i.test(m.name));
 if(name==='pulse')mode=mode||modes.find(m=>/pulse|breath/i.test(m.name));
 return mode;
}
async function applyLightStudio(modeId){
 const id=modeId||LIGHT_STUDIO.selected;
 if(!LIGHT_STUDIO.catalog.verified){message('Connect lighting first. Available effects depend on your controller.',true);return}
 if(!LIGHT_STUDIO.catalog.modes.some(m=>m.id===id)){message('This lighting mode is not supported by the configured controller.',true);return}
 try{
  const r=await api('/api/oryn-studio/lighting-mode',{
    mode:id,color:validLightColor(ORYN_LIGHT.draftColor||S.lightColor||ORYN_LIGHT.color||LIGHT_STUDIO.sceneColor),
    brightness:Math.round(Number(ORYN_LIGHT.draftBrightness??S.lightBrightness??ORYN_LIGHT.brightness??70)),
    speed:LIGHT_STUDIO.speed,intensity:LIGHT_STUDIO.intensity});
  if(!r?.accepted)throw Error('Controller did not accept this effect');
  LIGHT_STUDIO.selected=id;LIGHT_STUDIO.lastMode=id;
  ORYN_LIGHT.draftColor=null;ORYN_LIGHT.draftBrightness=null;
  message((r.message||'Lighting effect sent')+' · Check the physical LEDs.');
  await pollLight();if(S.page==='light')draw();
 }catch(e){message('Lighting effect failed: '+e.message,true);await pollLight()}
}
function lightingFavoritesSave(){try{localStorage.setItem('oryn-studio-light-favorites-v1',JSON.stringify(LIGHT_STUDIO.favoriteIds))}catch{}}
function lightingModeGlyph(m){const n=(m?.name||'').toLowerCase();return /rainbow|cycle|colorloop/.test(n)?'◉':/breath|pulse|fade/.test(n)?'◌':/wipe|chase|meteor|scan/.test(n)?'➤':/spark|twinkle|glitter/.test(n)?'✧':/fire|candle|sunset/.test(n)?'♨':/wave|flow|ocean/.test(n)?'≋':/night/.test(n)?'☾':'✦'}
function lightModesInView(){let list=LIGHT_STUDIO.catalog.modes.slice();
 if(LIGHT_STUDIO.tab==='favorites')list=list.filter(m=>LIGHT_STUDIO.favoriteIds.includes(m.id));
 if(LIGHT_STUDIO.tab==='ambient')list=list.filter(m=>/solid|static|warm|night|glow|breath|pulse|fade|candle|sunset|fire/i.test(m.name));
 if(LIGHT_STUDIO.tab==='dynamic')list=list.filter(m=>!/solid|static|warm|night/i.test(m.name));
 const text=LIGHT_STUDIO.filter.toLowerCase().trim();if(text)list=list.filter(m=>(m.name+' '+m.category+' '+m.description).toLowerCase().includes(text));
 return list;
}
function studioLightBridge(){
 const supported=['magic_home','wled','dw_leds'].includes(S.led?.provider);
 return `<div class="oryn-ref-box oryn-ref-light-bridge"><div class="oryn-ref-box-head"><b>Table lighting · Live sync</b><span data-oryn-led-state>${E(lightLabel())}</span></div>
 <p class="oryn-studio-tiny" data-oryn-led-note>${E(ORYN_LIGHT.message||'Checking LED controller')}</p>
 <div class="oryn-ref-light-power"><button data-action="studio-light-on" ${!supported?'disabled':''}>☀ Lights On</button><button data-action="studio-light-off" ${!supported?'disabled':''}>◌ Off</button><button data-action="studio-light-refresh">↻ Sync</button></div>
 <div class="oryn-ref-light-fields"><label>Colour<input aria-label="Table light colour" type="color" data-oryn-led-color value="${validLightColor(ORYN_LIGHT.draftColor||ORYN_LIGHT.color)}" ${!supported?'disabled':''}/></label>
 <label>Brightness <span data-oryn-led-pct>${ORYN_LIGHT.draftBrightness??ORYN_LIGHT.brightness??'—'}%</span><input aria-label="Table brightness" type="range" min="0" max="100" data-oryn-led-brightness value="${ORYN_LIGHT.draftBrightness??ORYN_LIGHT.brightness??70}" ${!supported?'disabled':''}/></label></div>
 <button class="oryn-ref-sidebar-button" data-action="studio-light-apply" ${!supported?'disabled':''}>Apply to physical table</button>
 <small class="oryn-studio-tiny">${supported?'LED controller: '+E(ledLabel(S.led?.provider)):'Connect Magic Home, WLED or GPIO LEDs in Lighting settings.'}</small></div>`;
}
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=p=>encodeURIComponent(p??'');
const leaf=s=>(s||'').split('/').pop();
const num=n=>typeof n==='number'&&Number.isFinite(n)?n.toFixed(3):'—';
const machineLabel=t=>t?({'kinetiq_motion':'ORYN Standard','kinetiq_motion_mini':'ORYN Mini','kinetiq_motion_gold':'ORYN Gold','kinetiq_motion_pro':'ORYN Pro','kinetiq_motion_mini_pro':'ORYN Mini Pro','kinetiq_motion_mini_pro_byj':'ORYN Mini Pro','kinetiq_motion_pro_pulley':'ORYN Pro Pulley'}[t]||'Custom machine profile'):'Not identified';
const ledLabel=t=>({'magic_home':'Magic Home Wi-Fi RGB','wled':'WLED network lighting','dw_leds':'ORYN GPIO lighting','none':'None'}[t]||'None');
const isRunning=()=>!!(S.status?.is_running||S.status?.is_homing||S.status?.is_paused);
const connected=()=>S.serial?.connected===true||S.status?.connection_status===true;
const pills=()=>`<span class="oryn-v2-pill ${connected()?'ok':'warn'}">${connected()?'● Controller connected':S.online?'○ Backend online':'○ Backend offline'}</span>`;
async function api(endpoint,body){const opt=body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)};const response=await fetch(endpoint,opt);if(!response.ok){let detail='';try{detail=JSON.stringify(await response.json())}catch{detail=await response.text()}throw Error(`HTTP ${response.status} ${detail.slice(0,300)}`)}const text=await response.text();try{return JSON.parse(text)}catch{return text}}
function message(s,bad=false){S.msg=s;const target=document.querySelector('#oryn-msg');if(target){target.textContent=s;target.style.color=bad?'#ffa79a':'#e9c59d'}}
function svgFor(coords,rotation=0,progress=1){if(!Array.isArray(coords)||!coords.length)return `<svg viewBox="-105 -105 210 210" class="oryn-v2-viz" role="img" aria-label="Empty sand table"><circle r="100" fill="#20323b" stroke="#67747a" stroke-width="1.2"/><path d="M-100 0H100M0-100V100" stroke="#60727a" opacity=".25"/></svg>`;let points=coords.filter(x=>Array.isArray(x)&&Number.isFinite(x[0])&&Number.isFinite(x[1])&&x[1]>=0&&x[1]<=1).map(p=>{const a=p[0]+rotation*Math.PI/180;return [90*p[1]*Math.cos(a),90*p[1]*Math.sin(a)]});let all=points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' '),end=points[Math.max(0,Math.ceil(points.length*progress)-1)];return `<svg viewBox="-105 -105 210 210" class="oryn-v2-viz" role="img" aria-label="Theta rho artwork preview"><circle r="101" fill="#192931" stroke="#6b777a" stroke-width=".9"/>${[25,50,75,100].map(r=>`<circle r="${r}" fill="none" stroke="#56666b" stroke-opacity=".3" stroke-width=".4" stroke-dasharray="2 4"/>`).join('')}<path d="M-100 0H100 M0-100V100" stroke="#52656b" stroke-width=".35" opacity=".4"/><path d="${all}" fill="none" stroke="#ecd0a4" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"/>${end?`<circle cx="${end[0]}" cy="${end[1]}" r="2" fill="#ee865e"/>`:''}</svg>`}
// CP2K - Visualized *reported/queued* THR waypoints. No GRBL position sensor is implied.
// The motion engine, controller settings and kinematics are untouched.
const LIVE={file:'',loading:'',points:[],sourceIndices:[],sourceCount:0,path:'',cumulative:[],length:0,displayed:0,target:0,animation:null,lastTick:0,lastReport:0,statusSeen:false,requestToken:0};
// ONE visual sand-table model shared by Home, Pattern Studio and Lighting.
// This is a renderer of backend-REPORTED waypoint execution, not a sensor feed.
// Do not fill it with the selected gallery pattern or write machine state here.
const TABLE_SURFACE={marks:[],limit:1};
// A fresh execution starts a fresh DIGITAL sand surface; physical sand may
// retain marks until cleaning. This preview is not a camera feed.
function tableBeginExecution(){TABLE_SURFACE.marks=[];}
function sharedTableCaption(){return activePattern()?'Drawing · controller-reported':TABLE_SURFACE.marks.length||tableDrawnLength()>0?'Last reported drawing · estimated':'Clean-sand preview · no pattern drawn';}
function tableIsCleaning(file){return /(?:^|\/)(?:clear|clean)[^/]*\.thr$/i.test(String(file||''));}
function tableTraceMark(path,length,drawn,archived=false){
 if(!path||!(length>0))return '';
 const rest=Math.max(0,length-Math.min(length,drawn));
 const dashed=`stroke-dasharray="${length.toFixed(3)}" stroke-dashoffset="${rest.toFixed(3)}"`;
 const active=archived?'':' oryn-table-live-trace';
 return `<g class="oryn-table-engraving${active}" data-table-length="${length.toFixed(3)}"><path class="oryn-ref-sand-bank" d="${path}" ${dashed}/><path class="oryn-ref-sand-shadow" d="${path}" ${dashed}/><path class="oryn-ref-sand-groove" d="${path}" ${dashed}/><path class="oryn-ref-sand-highlight" d="${path}" ${dashed}/></g>`;
}
function tableDrawnLength(){
 if(!LIVE.points.length||!(LIVE.length>0))return 0;
 return Math.max(0,Math.min(LIVE.length,waypointPosition(LIVE.displayed)[2]));
}
function tableKeepPrevious(){
 if(!LIVE.path||!(LIVE.length>0))return;
 const drawn=LIVE.points.length&&LIVE.length>0?waypointPosition(Math.max(LIVE.displayed,LIVE.target))[2]:0;
 if(drawn<=0)return;
 TABLE_SURFACE.marks.push({path:LIVE.path,length:LIVE.length,drawn});
 if(TABLE_SURFACE.marks.length>TABLE_SURFACE.limit)TABLE_SURFACE.marks.shift();
}
function tableMarkup(){
 const live=tableTraceMark(LIVE.path,LIVE.length,tableDrawnLength(),false);
 const point=LIVE.points.length?waypointPosition(LIVE.displayed):null;
 const ball=point?`<g class="oryn-table-ball-marker" transform="translate(${point[0].toFixed(3)} ${point[1].toFixed(3)})" opacity="${tableDrawnLength()>0?1:0}"><ellipse class="oryn-table-ball-shadow" cx=".9" cy="2.2" rx="3" ry="1.45"/><circle r="2.4" fill="url(#oryn-table-steel)" stroke="#6d6c65" stroke-width=".35"/><circle cx="-.65" cy="-.8" r=".7" fill="#fffaf0" opacity=".87"/></g>`:'';
 return `<svg viewBox="-105 -105 210 210" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><clipPath id="oryn-table-sand-boundary"><circle r="84"/></clipPath><radialGradient id="oryn-table-steel" cx="34%" cy="25%" r="78%"><stop offset="0%" stop-color="#fff7db"/><stop offset="38%" stop-color="#d9d7ce"/><stop offset="75%" stop-color="#8b969c"/><stop offset="100%" stop-color="#444c51"/></radialGradient></defs><g class="oryn-table-paths" clip-path="url(#oryn-table-sand-boundary)">${live}${ball}</g></svg>`;
}
function paintSharedTable(){
 // Lightweight SVG attribute updates during every animation frame. Never
 // reconstruct the image or SVG tree on each progress tick (Pi friendly).
 const drawn=tableDrawnLength(),rest=Math.max(0,LIVE.length-drawn);
 document.querySelectorAll('.oryn-table-live-trace path').forEach(el=>el.setAttribute('stroke-dashoffset',rest.toFixed(3)));
 const q=LIVE.points.length?waypointPosition(LIVE.displayed):null;
 document.querySelectorAll('.oryn-table-ball-marker').forEach(el=>{
   if(!q||!(drawn>0)){el.setAttribute('opacity','0');return;}
   el.setAttribute('transform',`translate(${q[0].toFixed(3)} ${q[1].toFixed(3)})`);
   el.setAttribute('opacity','1');
  });
 document.querySelectorAll('[data-oryn-table-caption]').forEach(x=>{
  const current=sharedTableCaption();
  if(x.textContent!==current)x.textContent=current;
 });
}

function activePattern(){return !!(S.status?.current_file&&(S.status?.is_running||S.status?.is_paused));}
function liveFileName(){return leaf(S.status?.current_file||LIVE.file||'');}
// Preserve the geometry of long curved .thr paths. Uniform point skipping
// creates straight-line shortcuts across loops and made the virtual sand
// trace look like unintended diagonal moves, even though the motor source is
// unchanged. Geometry-error simplification removes redundant points instead.
// The tolerance is expressed in SVG viewBox units, not machine coordinates.
function simplifyLiveGeometry(raw, tolerance){
 if(raw.length<=2)return raw.map((_,i)=>i);
 const keep=new Uint8Array(raw.length);keep[0]=1;keep[raw.length-1]=1;
 const stack=[[0,raw.length-1]],limit=tolerance*tolerance;
 while(stack.length){
  const [a,b]=stack.pop();if(b-a<2)continue;
  const pa=raw[a],pb=raw[b],dx=pb.x-pa.x,dy=pb.y-pa.y,dist=dx*dx+dy*dy;
  let candidate=-1,maxError=limit;
  for(let i=a+1;i<b;i++){
   const pt=raw[i],x=pt.x-pa.x,y=pt.y-pa.y;
   const t=dist>1e-12?Math.max(0,Math.min(1,(x*dx+y*dy)/dist)):0;
   const ex=x-t*dx,ey=y-t*dy,error=ex*ex+ey*ey;
   if(error>maxError){maxError=error;candidate=i;}
  }
  if(candidate!==-1){keep[candidate]=1;stack.push([a,candidate],[candidate,b]);}
 }
 const out=[];for(let i=0;i<keep.length;i++)if(keep[i])out.push(i);
 return out;
}
function pointsForLive(coords){
 const input=Array.isArray(coords)?coords:[],raw=[];
 for(let i=0;i<input.length;i++){
  const p=input[i];if(!Array.isArray(p)||!Number.isFinite(p[0])||!Number.isFinite(p[1])||p[1]<0||p[1]>1)continue;
  const radius=82*p[1];raw.push({x:radius*Math.cos(p[0]),y:radius*Math.sin(p[0]),i});
 }
 // Start below a pixel of error; grow conservatively only for exceptionally
 // complex files so low-powered Pi browsers do not render enormous SVGs.
 let tolerance=.18,indices=simplifyLiveGeometry(raw,tolerance);
 while(indices.length>20000&&tolerance<1.2){tolerance*=1.5;indices=simplifyLiveGeometry(raw,tolerance);}
 const points=[],sourceIndices=[],cumulative=[];let length=0;
 for(const k of indices){
  const q=raw[k];if(points.length)length+=Math.hypot(q.x-points[points.length-1][0],q.y-points[points.length-1][1]);
  points.push([q.x,q.y]);sourceIndices.push(q.i);cumulative.push(length);
 }
 return {points,sourceIndices,sourceCount:input.length,cumulative,length,path:points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+' '+y.toFixed(3)).join(' ')};
}
function liveSourceWaypointIndex(sourcePoint){
 const src=LIVE.sourceIndices;if(!src||!src.length)return 0;
 if(sourcePoint<=src[0])return 0;
 if(sourcePoint>=src[src.length-1])return src.length-1;
 let lo=0,hi=src.length-1;
 while(lo+1<hi){const mid=(lo+hi)>>1;if(src[mid]<=sourcePoint)lo=mid;else hi=mid;}
 const span=src[hi]-src[lo];return lo+(span>0?(sourcePoint-src[lo])/span:0);
}
function waypointPosition(index){
 const pts=LIVE.points;if(!pts.length)return [0,0,0];
 const n=Math.max(0,Math.min(pts.length-1,Number(index)||0)),i=Math.floor(n),f=n-i,a=pts[i],b=pts[Math.min(i+1,pts.length-1)];
 const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
 const len=LIVE.cumulative[i]+(LIVE.cumulative[Math.min(i+1,pts.length-1)]-LIVE.cumulative[i])*f;
 return [x,y,len];
}
function liveFigure(){
 if(!LIVE.points.length)return `<div class="oryn-v2-live-wait"><p>Waiting for current pattern coordinates…</p><p class="oryn-v2-slim">Motion tracking starts after the Pi reports a pattern and waypoint progress.</p></div>`;
 const [x,y,dist]=waypointPosition(LIVE.displayed),rest=Math.max(0,LIVE.length-dist);
 return `<svg class="oryn-v2-viz oryn-v2-live-viz" viewBox="-105 -105 210 210" role="img" aria-label="Live reported THR toolpath; estimated from queued waypoints, not physical sensor data"><circle r="101" fill="#192931" stroke="#6b777a" stroke-width=".9"/>${[25,50,75,100].map(r=>`<circle r="${r}" fill="none" stroke="#56666b" stroke-opacity=".3" stroke-width=".4" stroke-dasharray="2 4"/>`).join('')}<path d="M-100 0H100 M0-100V100" stroke="#52656b" stroke-width=".35" opacity=".4"/><path class="oryn-v2-live-plan" d="${LIVE.path}"/><path id="oryn-live-trail" d="${LIVE.path}" stroke-dasharray="${LIVE.length.toFixed(3)}" stroke-dashoffset="${rest.toFixed(3)}"/><circle id="oryn-live-cursor" cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="3.6"/></svg>`;
}
function liveStatusCaption(){
 const p=S.status?.progress,active=activePattern();
 const pct=(p&&Number.isFinite(Number(p.current))&&Number(p.total)>0)?Math.max(0,Math.min(100,100*Number(p.current)/Number(p.total))):null;
 const stage=!S.online?'Connection lost':S.status?.is_paused?'Paused':active?'Executing':LIVE.file?'Last reported':'Awaiting pattern';
 return `<div class="oryn-v2-live-heading"><b><span class="oryn-v2-live-dot"></span> ${stage} · ${E(liveFileName()||'No active pattern')}</b><strong id="oryn-live-pct">${pct!==null?pct.toFixed(1)+'%':'—'}</strong></div><div class="oryn-v2-progress oryn-v2-live-bar"><i id="oryn-live-bar" style="width:${pct===null?0:pct}%"></i></div><p class="oryn-v2-live-note">Cursor follows reported/queued waypoints on a sampled path; GRBL provides no measured ball position. It can lag or lead actual movement.</p>`;
}
function liveCanvas(){return `<div class="oryn-v2-live-box">${liveFigure()}${liveStatusCaption()}</div>`;}
function shouldShowLive(){return S.view==='live';}
function showActiveOrPreview(coords,rotation=0){return shouldShowLive()?liveCanvas():svgFor(coords,rotation);}
function paintLive(){
 if(!LIVE.points.length)return;
 const cursor=document.getElementById('oryn-live-cursor'),trail=document.getElementById('oryn-live-trail');
 if(cursor&&trail){const [x,y,distance]=waypointPosition(LIVE.displayed);cursor.setAttribute('cx',x.toFixed(3));cursor.setAttribute('cy',y.toFixed(3));trail.setAttribute('stroke-dashoffset',Math.max(0,LIVE.length-distance).toFixed(3));}
 const p=S.status?.progress;
 const pct=(p&&Number.isFinite(Number(p.current))&&Number(p.total)>0)?Math.max(0,Math.min(100,100*Number(p.current)/Number(p.total))):null;
 const value=document.getElementById('oryn-live-pct'),bar=document.getElementById('oryn-live-bar');
 if(value)value.textContent=pct!==null?pct.toFixed(1)+'%':'—';if(bar)bar.style.width=(pct||0)+'%';
 paintSharedTable();
 const footer=document.getElementById('oryn-live-footer-progress');
 if(footer)footer.textContent=activePattern()?(pct!==null?pct.toFixed(1)+'% reported (not physical feedback)':'Running · awaiting progress'):'No physical position feedback';
}
function animateWaypoints(now){
 const a=LIVE.animation;if(!a)return;
 if(!activePattern()||S.status?.is_paused||!S.online){LIVE.animation=null;return;}
 const fraction=Math.min(1,Math.max(0,(now-a.start)/a.duration));
 LIVE.displayed=a.from+(a.to-a.from)*fraction;paintLive();
 if(fraction<1)LIVE.animationFrame=requestAnimationFrame(animateWaypoints);else{LIVE.displayed=a.to;LIVE.animation=null;paintLive();}
}
function acceptReportedProgress(){
 const p=S.status?.progress;if(!activePattern()||!p||!(Number(p.total)>0)||!Number.isFinite(Number(p.current))||!LIVE.points.length)return;
 const sourcePoint=Math.max(0,Math.min((LIVE.sourceCount||p.total)-1,((Number(p.current)-1)/Math.max(1,Number(p.total)-1))*Math.max(0,(LIVE.sourceCount||p.total)-1)));
 const idx=liveSourceWaypointIndex(sourcePoint);
 if(idx<LIVE.target-1){LIVE.displayed=0;LIVE.target=0;LIVE.animation=null;}
 if(Math.abs(idx-LIVE.target)<.001){paintLive();return;}
 if(LIVE.animationFrame)cancelAnimationFrame(LIVE.animationFrame);
 LIVE.target=idx;
 if(S.status.is_paused){LIVE.displayed=idx;LIVE.animation=null;paintLive();return;}
 // Smooth only *between* Pi-reported waypoints, never invent future progress.
 LIVE.animation={from:LIVE.displayed,to:idx,start:performance.now(),duration:Math.min(850,Math.max(200,performance.now()-LIVE.lastReport||650))};
 LIVE.lastReport=performance.now();LIVE.animationFrame=requestAnimationFrame(animateWaypoints);
}
async function ensureLiveFile(){
 const file=S.status?.current_file;if(!file||!activePattern())return;
 const name=leaf(file);if(!name)return;
 if(LIVE.file!==name){
  // New execution: show only this drawing, not the previously completed star.
  tableBeginExecution();
  if(LIVE.animationFrame)cancelAnimationFrame(LIVE.animationFrame);
  LIVE.file=name;LIVE.points=[];LIVE.sourceIndices=[];LIVE.sourceCount=0;LIVE.cumulative=[];LIVE.path='';LIVE.length=0;LIVE.target=0;LIVE.displayed=0;LIVE.animation=null;LIVE.lastReport=0;
  // A selected gallery design must never be painted onto the live sand.
  S.view='live';draw();
 }
 if(LIVE.points.length||LIVE.loading===name)return;
 LIVE.loading=name;const request=++LIVE.requestToken;
 let coords=null;
 if(S.selected&&leaf(S.selected.path)===name&&S.coords.length)coords=S.coords;
 else if(leaf(S.clean)===name&&S.cleanCoords.length)coords=S.cleanCoords;
 else {
  const meta=S.patterns.find(x=>leaf(x.path)===name);
  try{const data=await api('/get_theta_rho_coordinates',{file_name:meta?.path||name});coords=data?.coordinates||[];}catch(err){message('Live path unavailable: '+err.message,true)}
 }
 if(request!==LIVE.requestToken||LIVE.file!==name)return;
 const prepared=pointsForLive(coords||[]);Object.assign(LIVE,prepared);LIVE.loading='';
 if(activePattern()){draw();acceptReportedProgress();}
}
function receiveLiveStatus(next){
 const old=S.status,oldRun=!!old?.is_running,oldFile=leaf(old?.current_file||''),oldPause=!!old?.is_paused;
 S.status=next;
 const nowRun=!!next?.is_running,nowFile=leaf(next?.current_file||''),nowPause=!!next?.is_paused;
 // A new execution of the same pattern is a new drawing, not a reset of
 // the entire table. Wait for real progress before showing the new trace.
 if(nowRun&&!oldRun&&nowFile&&nowFile===LIVE.file&&LIVE.points.length){
  tableBeginExecution();
  LIVE.file='';LIVE.loading='';LIVE.requestToken++;LIVE.points=[];LIVE.sourceIndices=[];LIVE.sourceCount=0;LIVE.path='';LIVE.cumulative=[];LIVE.length=0;LIVE.displayed=0;LIVE.target=0;LIVE.animation=null;
 }
 // At completion/STOP show only the latest controller-reported waypoint,
 // rather than falsely jumping to the end of the selected pattern.
 if(oldRun&&!nowRun&&LIVE.points.length){
  if(LIVE.animationFrame)cancelAnimationFrame(LIVE.animationFrame);
  LIVE.displayed=Math.max(LIVE.displayed,LIVE.target);LIVE.animation=null;
 }
 // The original listener omitted progress-only updates; render state changes and update the live overlay on every message.
 const changed=oldRun!==nowRun||oldFile!==nowFile||oldPause!==nowPause||old?.connection_status!==next?.connection_status||old?.is_homing!==next?.is_homing||JSON.stringify(old?.playlist?.files||[])!==JSON.stringify(next?.playlist?.files||[])||old?.home_reference_ready!==next?.home_reference_ready||old?.position_uncertain!==next?.position_uncertain||old?.last_position_check!==next?.last_position_check;
 if(changed)draw();
 if(activePattern())void ensureLiveFile();
 if(changed&&S.page==='home'&&next?.playlist?.files?.length){const p=next.playlist.files[next.playlist.current_index+1];if(p)void ensureNextPreview(p);}
 acceptReportedProgress();paintLive();paintSharedTable();
 const detail=document.querySelector('.oryn-v2-execution-detail');if(detail)detail.textContent=leaf(next?.current_file)||'No active pattern';
}
function panel(inner,extra=''){return `<section class="oryn-v2-panel ${extra}">${inner}</section>`}
const action=(key,title,kind='')=>`<button class="oryn-v2-action ${kind}" data-action="${key}">${title}</button>`;
const details=arr=>arr.map(([k,v])=>`<div class="oryn-v2-detail"><span>${E(k)}</span><strong>${E(v)}</strong></div>`).join('');
const warning=txt=>`<div class="oryn-v2-warning">${txt}</div>`;
function safety(){const verified=!!(S.status?.home_reference_ready&&!S.status?.position_uncertain&&connected());const homed=!!(connected()&&(S.serial?.home_reported_success===true||S.status?.homing_success===true)&&!(S.serial?.position_uncertain||S.status?.position_uncertain));const center=Number(S.serial?.current_rho??S.status?.current_rho);const readyToConfirm=!verified&&homed&&Number.isFinite(center)&&Math.abs(center)<=0.02;return `<div class="oryn-v2-session-reference ${verified?'ok':'warn'}" role="status"><b>${verified?'✓ HOME referenced for this session':readyToConfirm?'◉ HOME movement complete — center confirmation pending':'⚠ HOME reference unavailable'}</b><small>${verified?(S.status?.home_reference_kind==='calibrated_stop_assumed'?'Mechanical-stop HOME accepted without another motor move or prompt. Physical center is assumed, not sensor-measured.':'Current session referenced. No repeated HOME is needed while position tracking remains reliable.'):readyToConfirm?'The motor HOME already finished. Start asks only to confirm the real center once; it will NOT move HOME again.':'Go to Motion → run supervised HOME → visually confirm the real center before drawing.'}</small></div>`;}
function readiness(){return `${details([['Controller',connected()?'Connected':'Not connected'],['Motor state',S.status?.is_running?'Executing':S.status?.is_homing?'Homing':S.status?.is_paused?'Paused':'Idle / not verified'],['Theta calibration',S.status?.theta_calibrated?'Saved':'Not reported as calibrated'],['Radial calibration',S.status?.rho_calibrated?'Saved':'Not reported as calibrated'],['Home result',S.status?.homing_success===true?'Reported successful':S.status?.homing_success===false?'Failed / requires attention':'Not confirmed'],['Current radius (reported)',num(S.status?.current_rho)]])}`}
function nextUpPath(p){return S.patterns.find(x=>leaf(x.path)===leaf(p))?.path||p;}
function nextUpArt(p){
 if(!p)return `<div class="oryn-v2-next-empty">Select a pattern to preview it here</div>`;
 const name=nextUpPath(p),img=S.previews[name];
 return `<div class="oryn-v2-next-preview">${img?`<img src="${E(img)}" alt="Preview of ${E(leaf(name))}"/>`:S.nextMini[name]?.length?svgFor(S.nextMini[name]):`<span>${nextPreviewAttempted.has(name)?'Preview temporarily unavailable':'Loading pattern preview…'}<small>${E(leaf(name))}</small></span>`}</div>`;
}
async function ensureNextPreview(p){
 const name=nextUpPath(p);if(!name||S.previews[name]||nextPreviewPending.has(name)||nextPreviewAttempted.has(name))return;
 nextPreviewPending.add(name);
 try{
  const result=await api('/preview_thr_batch',{file_names:[name]});
  const art=result?.[name]?.image_data;
  if(typeof art==='string'&&art.startsWith('data:image/'))S.previews[name]=await recolor(art);
  else {
   // A cache miss must not leave a fake permanent 'Loading' thumbnail.
   // Fallback is the actual THR geometry, sampled for a compact SVG preview.
   const data=await api('/get_theta_rho_coordinates',{file_name:name});
   const pts=Array.isArray(data?.coordinates)?data.coordinates:[],stride=Math.max(1,Math.ceil(pts.length/420));
   S.nextMini[name]=pts.filter((_,i)=>i%stride===0||i===pts.length-1);
  }
 }catch(e){console.warn('Next Up preview unavailable',e)}
 finally{nextPreviewPending.delete(name);nextPreviewAttempted.add(name);if(['home','studio','sequence','gallery'].includes(S.page))draw()}
}
const nextPreviewPending=new Set(),nextPreviewAttempted=new Set();
function patternActions(file,small=false){
 const safe=E(file||'');if(!file)return '';
 return `<div class="oryn-studio-pattern-actions ${small?'compact':''}"><button type="button" data-action="pattern-queue" data-path="${safe}" title="Add this design to the queue">+ Queue</button><button type="button" data-action="pattern-next" data-path="${safe}" title="Play this after the current design, or start if idle">▶ Play Next</button></div>`;
}
async function loadQuickQueue(){
 try{
  const data=await api('/get_playlist?name='+encodeURIComponent(QUICK_QUEUE_NAME));
  S.quickQueue=Array.isArray(data?.files)?data.files.filter(f=>typeof f==='string'&&f.toLowerCase().endsWith('.thr')).slice(0,12):[];for(const file of S.quickQueue)void ensureNextPreview(file);
  if(S.page==='home'||S.page==='sequence')draw();
 }catch(e){message('Quick queue unavailable: '+e.message,true)}
}
async function persistQuickQueue(files){
 const safe=files.filter(p=>typeof p==='string'&&S.patterns.some(x=>x.path===p&&!x.name.toLowerCase().includes('clear')));
 if(safe.length>12)throw Error('Quick queue is limited to 12 designs');
 const result=await api('/create_playlist',{playlist_name:QUICK_QUEUE_NAME,files:safe});
 if(result?.success===false)throw Error('Could not save quick queue');
 S.quickQueue=safe;
 draw();return true;
}
async function queueDirect(file,playNext){
 const p=S.patterns.find(x=>x.path===file&&!x.name.toLowerCase().includes('clear'));
 if(!p){message('Choose a valid sand-art pattern.',true);return}
 if(isRunning()&&!activePattern()){message('The machine is busy or homing. Wait for a pattern or STOP safely.',true);return}
 if(activePattern()){
  if(!S.status?.home_reference_ready||S.status?.position_uncertain){message('HOME reference is uncertain; no new motion can be queued.',true);return}
  // Live Next Up accepts a position flag, performs no immediate motor movement,
  // and waits for the existing controller endpoint checks before transition.
  const result=await api('/api/v2/queue/next',{file_name:p.path,position:playNext?'next':'end'});
  message(playNext?'Playing '+p.name+' immediately after current drawing.':'Added '+p.name+' to running queue.');
  if(result?.success)void ensureNextPreview(p.path);
  return;
 }
 if(playNext){
  // When idle, Play Next is a supervised Start. HOME is only requested if the
  // controller has no reliable reference in this session.
  S.selected=p;S.rotation=0;
  await loadCoords(p.path);
  await safePrepareAndRun('pattern');return;
 }
 await persistQuickQueue([...S.quickQueue,p.path]);
 void ensureNextPreview(p.path);
 message('Added '+p.name+' to Quick Queue. Select Play Queue when ready.');
}
// APPROVED ORYN Studio Option B visual surface: images sourced from real THR coordinates.
function patternImage(p,small=false){
 const full=typeof p==='string'?nextUpPath(p):(p?.path||'');
 const meta=typeof p==='string'?S.patterns.find(q=>q.path===full):p;
 if(!full)return '<div class="oryn-ref-pattern-empty">No design</div>';
 const title=E(meta?.name||leaf(full).replace(/\.thr$/i,''));
 const img=S.previews[full];const points=S.nextMini[full]||(S.selected?.path===full?S.coords:null);
 return `<div class="oryn-ref-pattern-art ${small?'small':''}">${img?`<img src="${E(img)}" alt="Actual preview of ${title}"/>`:points?.length?svgFor(points):`<span class="oryn-ref-thumbnail-wait" aria-label="Preview loading">◌</span>`}</div>`;
}
function patternTile(p,mode='library'){
 const pathName=E(p.path), selected=S.selected?.path===p.path;
 return `<article class="oryn-ref-design-tile ${selected?'selected':''}"><button type="button" class="oryn-ref-design-preview" data-action="choose-pattern" data-path="${pathName}" title="Preview ${E(p.name)}">${patternImage(p)}<span class="oryn-ref-pattern-name">${E(p.name)}</span></button><div class="oryn-ref-design-buttons"><button type="button" data-action="pattern-queue" data-path="${pathName}" aria-label="Add ${E(p.name)} to queue">+ Queue</button><button type="button" data-action="pattern-next" data-path="${pathName}" aria-label="Play ${E(p.name)} next">▶ Next</button></div></article>`;
}
function sandScene(){
 // This SINGLE renderer is reused by Home, Studio and Lighting. The real
 // artwork thumbnail remains separate in the Library/vector preview.
 return `<div class="oryn-ref-sand oryn-shared-live-table" style="${lightCss()}" role="img" aria-label="Live virtual sand table: backend-reported drawing trace and lighting, not a physical camera"><img src="/static/oryn-sand-table.png" alt=""/>${tableMarkup()}</div>`;
}
// The mode is an interface preference only. Neither tab sends motor commands.
// Home and Pattern Studio share this one selection and the same live drawing state.
function viewSwitcher(){
 const vector=S.tableView==='vector';
 return `<div class="oryn-ref-view-switch" role="group" aria-label="Sand table display mode">
 <button type="button" data-action="viewer-vector" aria-pressed="${vector}" class="${vector?'active':''}">⌁ Vector</button>
 <button type="button" data-action="viewer-live" aria-pressed="${!vector}" class="${!vector?'active':''}">◉ Live Board</button>
 </div>`;
}
let lastRenderedTableMode=null;
function oneTableViewer(){
 const vector=S.tableView==='vector';
 const mode=vector?'vector':'live';
 const fade=lastRenderedTableMode!==null&&lastRenderedTableMode!==mode;
 lastRenderedTableMode=mode;
 return `<div class="oryn-ref-one-view ${vector?'is-vector':'is-live'} ${fade?'oryn-view-changed':''}" data-oryn-view="${vector?'vector':'live'}" role="region" aria-label="${vector?'Vector pattern view':'Live virtual sand table view'}">
 ${vector?`<div class="oryn-ref-vector-stage">${activePattern()?liveCanvas():svgFor(S.coords,S.rotation)}</div>`:sandScene()}
 </div>`;
}
async function loadQueueAutoClean(){
 try{
  const data=await api('/api/v2/queue/auto-clean');
  S.autoClean=!!data.enabled;
  draw();
 }catch(e){
  // Old installation/fetch failure: show the new release default but never
  // claim an API result was received.
  console.warn('Queue cleaning setting not yet available:',e.message);
 }
}
function queueCleanControl(){
 return `<div class="oryn-ref-clean-transition"><div><strong>↻ Auto-clean between patterns</strong><small>${S.autoClean?'Smart spiral: finishes one design, cleans the sand, then draws the next.':'Off: patterns can overlap on the same sand.'}</small></div><button type="button" data-action="toggle-auto-clean" aria-pressed="${S.autoClean}" title="Change automatic cleaning (only while idle)">${S.autoClean?'ON · Smart':'OFF'}</button></div>`;
}
function queueVisualPanel(){
 const playlist=S.status?.playlist,files=Array.isArray(playlist?.files)?playlist.files:[];
 const idx=Number.isInteger(playlist?.current_index)?playlist.current_index:0;
 const live=activePattern(),items=live?files.slice(idx+1):S.quickQueue;
 const choices=S.patterns.filter(p=>!p.name.toLowerCase().includes('clear'));
 return panel(`<div class="oryn-studio-cardhead"><strong>${live?'Up Next':'Your Queue'}</strong><span class="oryn-studio-quiet">${items.length} design${items.length===1?'':'s'}</span></div>
 ${queueCleanControl()}
 <div class="oryn-ref-queue-selected">${items.length?items.map((file,k)=>`<div class="oryn-ref-queued-item">${patternImage(file,true)}<div><b>${E(S.patterns.find(p=>p.path===nextUpPath(file))?.name||leaf(file))}</b><small>Position ${k+1}</small></div><button data-action="${live?'next-remove':'draft-remove'}" data-index="${live?idx+k+1:k}" title="Remove this queued design">×</button></div>`).join(''):'<div class="oryn-ref-queue-empty">Choose a pattern below to add it to the queue.</div>'}</div>
 <div class="oryn-ref-queue-chooser-head"><b>Choose visually</b><button data-action="nav" data-page="gallery">Browse all →</button></div>
 <div class="oryn-ref-queue-picker">${choices.slice(0,10).map(p=>`<div class="oryn-ref-queue-pick">${patternImage(p,true)}<span title="${E(p.name)}">${E(p.name)}</span><div><button data-action="pattern-queue" data-path="${E(p.path)}" title="Add to queue">+ Queue</button><button data-action="pattern-next" data-path="${E(p.path)}" title="Play next">▶ Next</button></div></div>`).join('')||'<div class="oryn-ref-queue-empty">Library loading…</div>'}</div>
 ${!live?`<button class="oryn-v2-action primary oryn-ref-runqueue" data-action="run-quick-queue" ${!items.length?'disabled':''}>▶ Play Queue Automatically</button>`:'<p class="oryn-studio-tiny">Queued designs start automatically after successful completion; a fresh HOME is required only if position becomes uncertain.</p>'}`,'oryn-ref-queue-panel');
}
function nextUpPanel(){
 const playlist=S.status?.playlist,files=Array.isArray(playlist?.files)?playlist.files:[];
 const idx=Number.isInteger(playlist?.current_index)?playlist.current_index:0;
 const live=activePattern(),items=live?files.slice(idx+1):S.quickQueue;
 const candidates=S.patterns.filter(p=>!p.name.toLowerCase().includes('clear'));
 const picked=S.nextPick||candidates[0]?.path||'';
 const canLive=live&&!S.status?.position_uncertain&&S.status?.home_reference_ready;
 return panel(`<div class="oryn-studio-cardhead"><strong>${live?'Up Next':'Quick Queue'}</strong><span class="oryn-studio-count">${items.length} design${items.length===1?'':'s'}</span></div>
 <div class="oryn-studio-queue-rows">${items.map((p,k)=>`<div class="oryn-studio-queue-row"><span class="oryn-studio-queue-n">${k+1}</span><span title="${E(p)}">${E(leaf(p).replace(/\.thr$/i,''))}</span>${live?`<button data-action="next-remove" data-index="${idx+k+1}" title="Remove from queue" aria-label="Remove ${E(leaf(p))}">×</button>`:`<button data-action="draft-remove" data-index="${k}" title="Remove from queue" aria-label="Remove ${E(leaf(p))}">×</button>`}</div>`).join('')||`<p class="oryn-studio-muted">${live?'Add a design from the library to play automatically after this one.':'Add patterns directly from the Library, then Play Queue.'}</p>`}</div>
 <label class="oryn-studio-smalllabel" for="next-pattern">Choose another design</label>
 <select class="oryn-v2-input" id="next-pattern"><option value="">Select a design</option>${candidates.map(p=>`<option value="${E(p.path)}" ${picked===p.path?'selected':''}>${E(p.name)}</option>`).join('')}</select>
 <div class="oryn-studio-nextbuttons"><button class="oryn-v2-action" data-action="next-add" ${!picked||live&&!canLive?'disabled':''}>+ Add to Queue</button>${live?`<button class="oryn-v2-action primary" data-action="next-priority" ${!picked||!canLive?'disabled':''}>▶ Play Next</button>`:`<button class="oryn-v2-action primary" data-action="run-quick-queue" ${!items.length?'disabled':''}>▶ Play Queue</button>`}</div>
 <div class="oryn-studio-tiny">${live?'The next design starts only after successful pattern completion. No repeated HOME.':'Queue is saved on the Pi. First Start checks HOME; later patterns continue automatically.'}</div>`,'oryn-studio-next');
}
function home(){
 const running=activePattern(),name=running?leaf(S.status?.current_file).replace(/\.thr$/i,''):S.selected?.name||'Choose a design';
 const calibrated=!!(S.status?.theta_calibrated&&S.status?.rho_calibrated);
 const ready=!!(connected()&&S.status?.home_reference_ready&&!S.status?.position_uncertain);
 const recent=S.patterns.filter(p=>!p.name.toLowerCase().includes('clear')).slice(0,8);
 const pp=S.status?.progress||{};const progress=Number(pp.percentage)||((Number(pp.total)>0)?Number(pp.current)/Number(pp.total)*100:0);
 return `<div class="oryn-ref-home">
 <section class="oryn-ref-home-left"><p class="oryn-ref-welcome">Welcome to</p><h1>ORYN <em>STUDIO</em></h1><div class="oryn-ref-goldrule"></div><p class="oryn-ref-tagline">Create <span>│</span> Draw <span>│</span> Play <span>│</span> Exhibit</p>
  <div class="oryn-ref-selectedcard"><div class="oryn-ref-selected-thumb">${patternImage(S.selected?.path,true)}</div><div><small>Current Design</small><strong>${E(name)}</strong></div><button data-action="nav" data-page="gallery" aria-label="Choose another design">›</button></div>
  <div class="oryn-ref-infocard"><div><span>◎</span><label>Waypoints</label><b>${S.coords.length.toLocaleString()}</b></div><div><span>◴</span><label>Drawing</label><b>${running?'Active':'Ready to preview'}</b></div><div><span>⌖</span><label>Position</label><b>${ready?'Verified':'Needs HOME'}</b></div></div>
 </section>
 <section class="oryn-ref-center">${viewSwitcher()}<div class="oryn-ref-sand-scene">${oneTableViewer()}<div class="oryn-ref-zoomrail"><button data-action="nav" data-page="studio" title="Open Pattern Studio">⛶</button><button data-action="nav" data-page="gallery" title="Choose pattern">⊕</button><button data-action="nav" data-page="motion" title="Calibration">⟳</button></div></div>
  <div class="oryn-ref-playback"><button data-action="nav" data-page="sequence" title="Go to queue">◂◂</button><button data-action="nav" data-page="gallery" title="Choose another pattern">◂</button><button class="oryn-ref-play-primary" data-action="smart-start" title="Start drawing">▶</button><button data-action="stop" title="Stop drawing">■</button><button data-action="nav" data-page="sequence" title="Play next">▸▸</button></div>
  <div class="oryn-ref-preview-disclaimer"><span data-oryn-table-caption>${E(sharedTableCaption())}</span> · Controller waypoints, not measured ball position</div>
 </section>
 <section class="oryn-ref-home-right">
  <div class="oryn-ref-box oryn-ref-machine"><div class="oryn-ref-box-head"><b>Machine Status</b><span class="${ready?'oryn-ref-ready':'oryn-ref-alert'}">● ${connected()?(ready?'Connected':'Check HOME'):'Disconnected'}</span></div><div class="oryn-ref-machine-body"><div class="oryn-ref-machine-icon">◎</div><div><strong>${running?'Drawing':ready?'Idle':'Standby'}</strong><small>${running?'Running selected pattern':ready?'Ready to draw':'Verify position before drawing'}</small></div></div></div>
  <div class="oryn-ref-quick-grid"><button class="oryn-ref-primary" data-action="smart-start">▶ &nbsp; Start Drawing</button><button data-action="nav" data-page="gallery">▱ &nbsp; Choose Design</button><button data-action="nav" data-page="gallery">▦ &nbsp; Browse Patterns</button><button data-action="nav" data-page="studio">✎ &nbsp; Create Pattern</button><button data-action="nav" data-page="sequence">☷ &nbsp; Queue / Playlist</button><button data-action="nav" data-page="light">☼ &nbsp; Lighting</button></div>
  <div class="oryn-ref-box oryn-ref-live-ctrl"><div class="oryn-ref-ctrlrow"><span>◴ &nbsp; Drawing progress</span><b>${Math.min(100,Math.max(0,progress)).toFixed(0)}%</b></div><div class="oryn-v2-progress"><i style="width:${Math.min(100,Math.max(0,progress))}%"></i></div><div class="oryn-ref-ctrlrow"><span>Lighting</span><button data-action="nav" data-page="light">Open controls →</button></div></div>
  <div class="oryn-ref-box oryn-ref-machineinfo"><div class="oryn-ref-box-head"><b>Quick Info</b></div><div><span>Table radius</span><b>${num(S.status?.rho_travel_units)} units</b></div><div><span>Theta / Revolution</span><b>${num(S.status?.theta_revolution_units)} units</b></div><div><span>Calibration</span><b>${calibrated?'Saved':'Not confirmed'}</b></div></div>
 </section>
 <section class="oryn-ref-home-recents oryn-ref-box"><div class="oryn-ref-box-head"><b>Recent Designs</b><button data-action="nav" data-page="gallery">View library →</button></div><div class="oryn-ref-recent-grid">${recent.map(p=>patternTile(p,'recent')).join('')||'<p>Library loading…</p>'}</div></section>
 </div>`;
}
function searchBar(){return `<div class="oryn-v2-search"><span>⌕</span><input id="pattern-search" type="search" aria-label="Search patterns" placeholder="Search pattern names" value="${E(S.search)}"/><span>${S.gallery.length}/${S.patterns.length}</span></div>`}
function gallery(){const list=S.gallery.slice(0,S.active||60);return `<div class="oryn-ref-gallery-head"><div><b>Explore Designs</b><p>Real previews from your ORYN pattern library</p></div>${action('choose-upload','↑ Import THR')}</div><div class="oryn-v2-gallery">${searchBar()}<div class="oryn-ref-library-grid">${list.map(p=>patternTile(p)).join('')||'<p>Loading pattern library…</p>'}</div>${S.gallery.length>list.length?action('more','Load more designs'):''}</div>`;}
function studio(){const list=S.gallery.slice(0,24);return `<div class="oryn-ref-studio">
 <div class="oryn-ref-studio-top"><div class="oryn-ref-studio-modes">${viewSwitcher()}<button data-action="smart-start">▶ Execute</button><button data-action="toggle-focus" class="oryn-focus-switch" aria-pressed="${S.focusView}">${S.focusView?'▣ Show Controls':'▣ Focus View'}</button></div><div class="oryn-ref-studio-actions"><button data-action="choose-upload">↑ Import THR</button><button data-action="nav" data-page="gallery">▦ Pattern Library</button></div></div>
 <div class="oryn-ref-studio-work">
 <section class="oryn-ref-studio-main oryn-ref-box"><div class="oryn-ref-box-head"><b>${E(S.selected?.name||'Select a pattern')}</b><span>${S.coords.length.toLocaleString()} points</span></div><div class="oryn-ref-studio-stage">${oneTableViewer()}</div><div class="oryn-ref-under-preview"><span>◉ <span data-oryn-table-caption>${E(sharedTableCaption())}</span></span><span>Size · Physical calibration</span><span>Motion not initiated by preview</span></div><div class="oryn-ref-inline-actions">${action('smart-start','▶ Start Drawing','primary')}<button type="button" class="oryn-v2-action" data-action="orderly-stop" title="End at the last acknowledged waypoint, finish buffered motion, and verify controller Idle before changing design" ${activePattern()?'':'disabled'}>◻ Stop &amp; Change</button>${patternActions(S.selected?.path)}</div></section>
 <section class="oryn-ref-studio-sidebar"><div class="oryn-ref-box"><div class="oryn-ref-box-head"><b>Drawing Control</b></div>${details([['Design',S.selected?.name||'—'],['Points',String(S.coords.length)],['Controller',connected()?'Connected':'Offline']])}<label class="oryn-studio-smalllabel">Preview rotation</label><input type="range" id="rotate-preview" min="0" max="270" step="90" value="${S.rotation}"/><p class="oryn-studio-tiny">Preview rotation only; motor commands unchanged.</p><label class="oryn-studio-smalllabel">Surface preparation</label><select id="pre-execution" class="oryn-v2-input"><option value="none" ${S.preExecution==='none'?'selected':''}>None</option><option value="adaptive" ${S.preExecution==='adaptive'?'selected':''}>Adaptive cleaning</option><option value="clear_from_in" ${S.preExecution==='clear_from_in'?'selected':''}>From center</option><option value="clear_from_out" ${S.preExecution==='clear_from_out'?'selected':''}>From outer edge</option></select><small class="oryn-prep-note">Your choice stays selected when Studio refreshes. For queued designs, use the separate Auto-clean control.</small></div>
 ${studioLightBridge()}
 <div class="oryn-ref-box"><div class="oryn-ref-box-head"><b>Machine Status</b></div>${safety()}<button data-action="nav" data-page="motion" class="oryn-ref-sidebar-button">Open calibration →</button></div>
 <div class="oryn-ref-box"><div class="oryn-ref-box-head"><b>Up Next</b><button data-action="nav" data-page="sequence">Full Queue →</button></div><div class="oryn-ref-mini-queue">${(activePattern()?(S.status?.playlist?.files||[]).slice((S.status?.playlist?.current_index||0)+1):S.quickQueue).slice(0,3).map(file=>`<div>${patternImage(file,true)}<span>${E(leaf(file).replace(/\.thr$/i,''))}</span></div>`).join('')||'<span class="oryn-studio-muted">No queued designs</span>'}</div></div>
 </section></div>
 <section class="oryn-ref-studio-patterns oryn-ref-box"><div class="oryn-ref-box-head"><b>Quick Patterns</b><button data-action="nav" data-page="gallery">View library →</button></div><div class="oryn-ref-recent-grid">${list.slice(0,8).map(p=>patternTile(p)).join('')}</div></section>
 </div>`;}
function forge(){const g=S.forge;return panel(`<div class="oryn-v2-panel-heading"><span>PATTERN FORGE</span><span>Convert artwork into ORYN machine-ready THR geometry</span></div><div class="oryn-v2-forge-grid"><div><label class="oryn-v2-labeltext">Artwork / vector / toolpath</label><input id="forge-file" class="oryn-v2-input" type="file" accept=".png,.jpg,.jpeg,.webp,.bmp,.svg,.dxf,.gcode,.nc,.ngc,.tap,.thr"/><div class="oryn-v2-forge-params"><label>Threshold<input id="forge-threshold" class="oryn-v2-input" type="number" min="0" max="255" value="128"/></label><label>Fit within table<input id="forge-fit" class="oryn-v2-input" type="number" min=".1" max="1" step=".01" value=".94"/></label><label>Smoothing<input id="forge-smoothing" class="oryn-v2-input" type="number" min="0" max="10" value="1"/></label><label>Simplify<input id="forge-simplify" class="oryn-v2-input" type="number" min="0" max=".5" step=".0005" value=".0025"/></label><label>Rotation (degrees)<input id="forge-rotation" class="oryn-v2-input" type="number" step="1" value="0"/></label><label>Detail<input id="forge-detail" class="oryn-v2-input" type="number" min="1" max="8" value="3"/></label></div><label class="oryn-v2-checkline"><input type="checkbox" id="forge-invert"/> Invert image</label><div class="oryn-v2-actionbar">${action('forge-preview','Generate preview','primary')}</div><p class="oryn-v2-slim">Conversion happens on the Pi. Pattern preview creates no motor movement.</p></div><div><span class="oryn-v2-label">GENERATED ARTWORK</span>${svgFor(g.coords)}${details([['Status',g.status],['Generated coordinates',String(g.points||0)]])}<label class="oryn-v2-labeltext">Save pattern as</label><input class="oryn-v2-input" id="forge-name" value="ORYN artwork" placeholder="Pattern name"/><div class="oryn-v2-actionbar">${action('forge-save','Save into Gallery','primary')}</div></div></div>`,'oryn-v2-forge')}


function sequence(){const choices=S.gallery.slice(0,Math.min(S.active||60,24));return `<div class="oryn-ref-queue-page"><div class="oryn-ref-queue-page-head"><div><h2>Queue & Playlist</h2><p>Choose designs by preview, set their order, and play automatically.</p></div></div><div class="oryn-ref-queue-page-layout"><div>${queueVisualPanel()}<details class="oryn-ref-advanced-list"><summary>Saved Playlists & Advanced Sequence Tools</summary><div class="oryn-v2-content-grid">${panel(`<div class="oryn-studio-cardhead"><strong>Saved Playlists</strong></div><div class="oryn-v2-smallgap">${S.playlists.length?S.playlists.map(p=>`<button class="oryn-v2-cardbtn ${S.playlist===p?'active':''}" data-action="choose-playlist" data-playlist="${E(p)}">${E(p)}</button>`).join(''):'No saved playlists'}</div><div class="oryn-v2-actionbar">${action('reload-playlists','Refresh')}</div><label class="oryn-v2-labeltext">Playlist name</label><input class="oryn-v2-input" id="seq-name" value="${E(S.playlist||'')}" placeholder="My playlist"/><label class="oryn-v2-labeltext">Pattern</label><select class="oryn-v2-input" id="seq-pattern"><option value="">Choose design</option>${S.patterns.filter(p=>!p.name.toLowerCase().includes('clear')).map(p=>`<option value="${E(p.path)}">${E(p.name)}</option>`).join('')}</select><div class="oryn-v2-actionbar">${action('seq-add','Add to playlist')}${action('seq-save','Save playlist','primary')}</div>${S.sequenceFiles.map((p,i)=>`<div class="oryn-v2-seq-row">${patternImage(p,true)}<span>${E(leaf(p))}</span><button data-action="seq-up" data-index="${i}">↑</button><button data-action="seq-down" data-index="${i}">↓</button><button data-action="seq-remove" data-index="${i}">×</button></div>`).join('')}`)}${panel(`<div class="oryn-studio-cardhead"><strong>Playlist Execution</strong></div>${safety()}<div class="oryn-v2-actionbar">${action('run-playlist','Run saved playlist','primary')}${action('stop','■ STOP','danger')}</div>`)}</div></details></div><div class="oryn-ref-queue-browse oryn-ref-box"><div class="oryn-ref-box-head"><b>Pattern Gallery</b><button data-action="nav" data-page="gallery">All patterns →</button></div><div class="oryn-ref-queue-gallery">${choices.map(p=>patternTile(p)).join('')||'<p>Loading patterns…</p>'}</div></div></div></div>`;}
function clean(){return `<div class="oryn-v2-content-grid">${panel(`<div class="oryn-v2-panel-heading"><span>CLEANING TRAJECTORY</span><span>${S.cleanCoords.length} THR points</span></div>${activePattern()?liveCanvas():svgFor(S.cleanCoords)}<div class="oryn-v2-caption">Preview does not send movement commands or modify pattern geometry.</div>${action('run-clean','Run selected cleaning path','primary')} ${action('stop','Stop cleaning','danger')}`,'oryn-v2-main-canvas')}${panel(`<span class="oryn-v2-label">CLEAN MODE</span><h2>Surface preparation</h2><div class="oryn-v2-clean-options">${cleanFiles.map(p=>`<button data-action="select-clean" data-clean="${E(p)}" class="${S.clean===p?'active':''}">${E(p.replace('clear_','').replace('.thr','').replaceAll('_',' '))}</button>`).join('')}</div>${safety()}${warning('Only run the cleaning file matched to your table type. Full-length physical cleaning must be verified on this machine before unattended operation.')}<p class="oryn-v2-slim">Cleaning operations use the existing verified execution engine. Do not run unsupervised until the full physical cleaning cycle passes.</p>`)}</div>`}
function calibrationGuide(){
 const stages=[['reference','1 · Home reference'],['theta','2 · Rotation 360°'],['rho','3 · Table radius'],['verify','4 · Check & finish']];
 const explain={
  reference:`<h3>First identify the true center</h3><p>Stop every pattern and ensure the mechanism has clearance. ORYN connects automatically on startup; do not reconnect an already connected controller. Use the previously established ORYN HOME procedure only when motor power and physical position are known. <b>USB connected, GRBL coordinate zero, or a ball manually placed at center do NOT prove HOME.</b></p><p>Do not move to a saved perimeter with an unverified or outdated calibration. If this is a new/larger table, do not assume its previous radial travel value is correct.</p>`,
  theta:`<h3>Teach one exact revolution</h3><p>Mark the rotating arm orientation. Select <b>Start rotation teaching</b>, then make short, supervised X jogs with the + / − buttons below until the arm has returned to its mark after <b>exactly one complete turn</b>. Save only after visually verifying 360°. Your existing 10:1 gearing setting is not changed.</p><p>If the theta gearing and drive have not changed, the previously measured theta travel may remain valid; verify it instead of automatically recalibrating.</p>`,
  rho:`<h3>Teach the usable radius of THIS table</h3><p>From a physically established center reference, choose <b>Start radial teaching</b>. Use small + Y jogs to move the ball outward, slowing and reducing the step near the edge. Stop at the <b>safe usable drawing perimeter</b>, BEFORE any hard stop, and then save. A larger table normally needs a new saved radial travel value.</p><p>The displayed jog increment is in controller units—not millimetres of table diameter. Do not guess travel from the table diameter or from an old machine profile.</p>`,
  verify:`<h3>Confirm before drawing</h3><p>Check the physical HOME reference, the actual 360° return, and the center-to-safe-edge travel. The software may show “Saved” without confirming physical accuracy. Return the ball only through a known, safe path and verify both positions before running patterns.</p><p>Use one short supervised pattern first. Cleaning and full-length operation remain separate acceptance tests.</p>`
 };
 return panel(`<span class="oryn-v2-label">GUIDED MACHINE SETUP</span><h2>Calibrate your ORYN table in four steps</h2><p class="oryn-v2-slim">Follow the steps in order for a new table. Revisit only the relevant step when changing the table size. Calibration is physical teaching, not a change to motion mathematics.</p><div class="oryn-v2-guide-tabs">${stages.map(([key,name])=>`<button type="button" class="${S.calGuide===key?'active':''}" data-action="guide-step" data-step="${key}">${name}</button>`).join('')}</div><div class="oryn-v2-guide-explain" role="region" aria-label="Calibration instructions">${explain[S.calGuide]||explain.reference}</div>${S.calGuide==='verify'?details([['Controller',connected()?'Connected':'Disconnected'],['Physical home',S.status?.home_reference_ready?'Controller referenced (sensorless = assumed)':'Not physically verified'],['Theta 360° taught',S.rot?.calibrated?'Saved (verify physically)':'Not saved'],['Center to edge taught',S.rho?.calibrated?'Saved (verify physically)':'Not saved'],['Theta travel',S.rot?.theta_revolution_units!=null?Number(S.rot.theta_revolution_units).toFixed(3)+' controller units':'—'],['Radial travel',S.rho?.rho_travel_units!=null?Number(S.rho.rho_travel_units).toFixed(3)+' controller units':'—']]):''}<div class="oryn-v2-actionbar">${action('refresh-status','Refresh readings')}${action('stop','STOP','danger')}</div>`,'oryn-v2-guide');
}
function calCard(axis){
 const theta=axis==='theta',c=theta?S.rot:S.rho,canJog=!!c?.active&&!S.calBusy[axis],notice=S.calFeedback[axis];
 const id=theta?'theta':'rho',title=theta?'Teach rotation — ONE full turn':'Teach radial travel — center to safe edge';
 const val=theta?c?.theta_revolution_units:c?.rho_travel_units;
 const step=theta?S.calStep:S.radialStep;
 const instructions=theta?'Place a stationary angle reference. Jog slowly until exactly 360° is completed, then save.':'Start from the verified physical center. Jog outward in small increments; stop BEFORE a physical limit and save the safe drawing radius.';
 return `<section class="oryn-v2-calcard" id="cal-${id}"><div class="oryn-v2-calhead"><div><span class="oryn-v2-label">${theta?'STEP 2 • THETA':'STEP 3 • RHO'}</span><h3>${title}</h3></div><span class="oryn-v2-tag ${c?.calibrated?'verified':'pending'}">${c?.calibrated?'Previously saved':'Not calibrated'}</span></div><p class="oryn-v2-slim">${instructions}</p>${details([['Previously saved',val!=null?Number(val).toFixed(3)+' controller units':'Not saved'],['Session',canJog?'Teaching in progress':'Not started'],['Travel taught this session',c?.current_units!=null?Number(c.current_units).toFixed(3)+' controller units':'—']])}<div class="oryn-v2-cal-state ${c?.active?'active':'inactive'}"><b>${c?.active?'TEACHING SESSION ACTIVE':'TEACHING SESSION NOT ACTIVE'}</b><span>${c?.active?'Jog with the + and − buttons below. The numbers update after each confirmed move.':'Press Start teaching. Jogs become enabled ONLY after the Pi confirms an active session.'}</span></div><div class="oryn-v2-actionbar">${action('cal-start-'+id,c?.active?'Restart teaching session':theta?'Start rotation teaching':'Start radial teaching','primary')}${action('cal-refresh-'+id,'Check session status')}</div><div id="cal-feedback-${id}" class="oryn-v2-cal-feedback ${notice?.bad?'bad':notice?'ok':''}" role="status" aria-live="polite">${E(notice?.text||'No movement is permitted until the teaching session is active.')}</div><div class="oryn-v2-jog"><label class="oryn-v2-labeltext" for="${id}-step">Jog increment · controller units (smaller near the edge)</label><input id="${id}-step" class="oryn-v2-input" type="number" min="0.01" max="${theta?'25':'10'}" step="0.01" value="${step}"/><button type="button" data-action="cal-jog-minus-${id}" ${!canJog?'disabled title="Start teaching and confirm active session first"':''}>${theta?'↶ − Rotate':'← − Inward'}</button><button type="button" data-action="cal-jog-plus-${id}" ${!canJog?'disabled title="Start teaching and confirm active session first"':''}>${theta?'↷ + Rotate':'→ + Outward'}</button></div><div class="oryn-v2-actionbar"><button type="button" class="oryn-v2-action primary" data-action="cal-save-${id}" ${!canJog?'disabled':''}>${theta?'Save exactly 360°':'Save safe edge travel'}</button>${!theta?action('cal-cancel-rho','Cancel radial teaching'):''}</div><details class="oryn-v2-native-advanced"><summary>Advanced: enter an independently measured value</summary><p class="oryn-v2-slim">Only when you have physically measured the exact travel in controller units. This does not move motors, but overwrites the saved calibration.</p><div class="oryn-v2-actionbar"><input id="${id}-exact" class="oryn-v2-input" type="number" step="0.001" placeholder="Controller units" value="${val??''}"/>${action('cal-set-'+id,'Save measured value')}</div>${action('cal-reset-'+id,'Clear saved calibration','danger')}</details></section>`;
}
// The controller is auto-connected by the Pi service, not by this page.
// Do not render the manual Connect button when /serial_status already reports
// an active controller: that misleading control caused operators to connect
// again after a successful startup HOME.
function controllerConnectionPanel(){
 const alreadyConnected=connected();
 const currentPort=String(S.serial?.port||'').trim();
 const selected=String(S.selectedPort||(alreadyConnected?currentPort:'')||'');
 const knownPorts=(Array.isArray(S.ports)?S.ports:[]).map(p=>typeof p==='string'?p:p.device||p.port||p.path||'').filter(Boolean);
 if(currentPort&&!knownPorts.includes(currentPort))knownPorts.unshift(currentPort);
 const statusText=alreadyConnected?`<p class="oryn-v2-slim">✓ Controller already connected${currentPort?' to <b>'+E(currentPort)+'</b>':''}. No manual Connect or repeated HOME is required to select a pattern.</p>`:
  '<p class="oryn-v2-slim">ORYN tries to connect to the saved controller when the service starts. If it is not connected, check the USB cable and available ports before using manual Connect.</p>';
 const manual=alreadyConnected?
  `<details class="oryn-ref-advanced-list"><summary>Change connected controller (advanced)</summary><p class="oryn-v2-slim">Disconnecting invalidates the current HOME reference. Only disconnect if changing hardware.</p><div class="oryn-v2-actionbar">${action('disconnect-serial','Disconnect controller','danger')}</div></details>`:
  `<select id="serial-select" class="oryn-v2-input"><option value="">Select serial port</option>${knownPorts.map(value=>`<option value="${E(value)}" ${selected===value?'selected':''}>${E(value)}</option>`).join('')}</select><div class="oryn-v2-actionbar">${action('refresh-ports','Scan ports')}${action('connect-serial','Connect manually','primary')}</div>`;
 return panel(`<span class="oryn-v2-label">MACHINE CONNECTION</span><h2>${alreadyConnected?'Controller connected':'Controller connection'}</h2>${statusText}${manual}${details([['Connection',alreadyConnected?'Connected':'Disconnected'],['Port',currentPort||'Not reported'],['Firmware',firmwareLabel()]])}${alreadyConnected?`<div class="oryn-v2-actionbar">${action('refresh-status','Refresh controller status')}</div>`:''}`);
}

function motion(){return `<div class="oryn-v2-motion-top">${controllerConnectionPanel()}</div>${calibrationGuide()}${S.calGuide==='reference'?panel(`<span class="oryn-v2-label">STEP 1 · PHYSICAL CENTER REFERENCE</span><h2>HOME and position memory</h2>${warning('A saved coordinate alone is not HOME. If calibrated mechanical-stop startup HOME was armed and finished with controller Idle, ORYN reuses that assumed session reference just like Dune Weaver. It is not sensor-measured. Never run HOME with power off or a blocked arm.')}${details([['Position reference',S.status?.home_reference_ready===true?(S.status?.home_reference_kind==='calibrated_stop_assumed'?'READY — calibrated stop assumed':'READY — session referenced'):'NOT REFERENCED — patterns locked'],['HOME command',S.status?.homing_success===true?(S.status?.home_reference_ready?'Completed — no repeat HOME needed':'Completed — confirm center once'):(S.status?.homing_success===false?'Failed':'Not completed this session')],['Commanded theta',num(S.status?.current_theta)+' rad'],['Commanded radius',num(S.status?.current_rho)+' (0=center, 1=edge)'],['Tracking',S.status?.position_uncertain?'UNRELIABLE — HOME required':'Commanded/estimated, no sensor']])}<div class="oryn-v2-actionbar">${action('home-machine',S.status?.home_reference_ready?'Manual HOME again (only if needed)':'Run supervised HOME','primary')}${S.status?.homing_success===true&&!S.status?.home_reference_ready?action('confirm-home','2. Confirm ball is at CENTER','primary'):''}${action('refresh-status','Refresh status')}${action('stop','STOP','danger')}</div><div class="oryn-v2-position-controls"><h3>Move using the saved table calibration</h3><p class="oryn-v2-slim">Once the current-session HOME reference is ready, move the ball to the safe perimeter, observe it, then return to center. These are radial-only movements; they never reset theta or the controller. No need to drag the ball by hand.</p><div class="oryn-v2-actionbar"><button type="button" class="oryn-v2-action" data-action="move-perimeter" ${!S.status?.home_reference_ready?'disabled':''}>Move to safe perimeter →</button><button type="button" class="oryn-v2-action primary" data-action="move-center" ${!S.status?.home_reference_ready?'disabled':''}>← Return to center</button></div></div><p class="oryn-v2-slim">ORYN remembers commanded radius across successfully completed patterns while the same controller stays connected. Reconnect, restart, STOP during movement, missed steps or controller reset invalidates the reference; a newly completed and acknowledged startup HOME establishes another session reference if configured. This is not physical encoder feedback.</p>`):''}${S.calGuide==='theta'?`<div class="oryn-v2-calgrid">${calCard('theta')}</div>`:''}${S.calGuide==='rho'?`<div class="oryn-v2-calgrid">${calCard('rho')}</div>`:''}${S.calGuide==='verify'?panel(`<span class="oryn-v2-label">PHYSICAL VALIDATION</span><h2>Ready to verify, not yet certified</h2><p class="oryn-v2-slim">Saved values do not guarantee correct mechanical travel. Verify HOME and endpoint positions in person before enabling a drawing or cleaning cycle.</p><div class="oryn-v2-actionbar">${action('open-studio','Preview a short pattern','primary')}${action('stop','STOP','danger')}</div>`):''}`;}

function light(){
 const led=S.led||{},cat=LIGHT_STUDIO.catalog,enabled=cat.verified===true;
 const color=validLightColor(ORYN_LIGHT.draftColor||S.lightColor||ORYN_LIGHT.color||'#ffb470');
 const brightness=ORYN_LIGHT.draftBrightness??S.lightBrightness??ORYN_LIGHT.brightness??70;
 const selected=selectedLightMode();
 const modes=lightModesInView();
 return `<div class="oryn-lx-dashboard">
 <section class="oryn-lx-hero oryn-ref-box">
  <div class="oryn-lx-heading"><div><span class="oryn-lx-kicker">LIGHTING STUDIO</span><h2>Shape the atmosphere.</h2><p>Ambient light designed around your sand art.</p></div><div class="oryn-lx-live ${ORYN_LIGHT.connected?'is-online':''}"><span>●</span>${E(ORYN_LIGHT.connected?'LIVE DEVICE':'NO LIGHT CONNECTION')}</div></div>
  <div class="oryn-lx-scene">${sandScene()}<div class="oryn-lx-device-caption"><strong>YOUR SAND TABLE</strong><span data-oryn-led-state>${E(lightLabel())}</span></div></div>
  <div class="oryn-lx-powerbar"><span>${E(ORYN_LIGHT.message||'Connect your LED controller')}</span><div class="oryn-lx-power-actions"><button data-action="led-check">↻ Sync</button><button data-action="led-off">◯ Off</button><button data-action="led-on" class="primary">☀ On</button></div></div>
  <p class="oryn-lx-disclaimer">Colours and brightness reflect controller reports when available. Dynamic animation is an approximate preview; it is not a camera feed.</p>
 </section>
 <section class="oryn-lx-controls oryn-ref-box">
  <div class="oryn-lx-boxheader"><span><b>Light composer</b><small>Colour · brightness · motion</small></span><span class="oryn-lx-connect">${E(ledLabel(led.provider))}</span></div>
  <div class="oryn-lx-picker"><div class="oryn-lx-wheel"><input id="led-color" aria-label="Choose table light colour" type="color" value="${E(color)}" ${!enabled?'disabled':''}/><div class="oryn-lx-wheel-core" style="background:${E(color)}"></div></div>
  <div class="oryn-lx-picker-text"><b>Choose your colour</b><span>Tap the wheel to open the colour picker.</span><strong id="oryn-lx-hex">${E(color.toUpperCase())}</strong></div></div>
  <div class="oryn-lx-swatches">${LIGHT_SWATCHES.map(([name,hex])=>`<button class="oryn-lx-chip ${color.toLowerCase()===hex.toLowerCase()?'active':''}" style="--swatch:${hex}" data-action="lx-swatch" data-color="${hex}" title="${E(name)}" aria-label="${E(name)}" ${!enabled?'disabled':''}></button>`).join('')}</div>
  <div class="oryn-lx-slide"><label for="led-brightness"><span>☀ Brightness</span><b><span id="bright-value">${brightness}</span>%</b></label><input type="range" min="0" max="100" id="led-brightness" value="${brightness}" ${!enabled?'disabled':''}/></div>
  <div class="oryn-lx-slide"><label for="led-effect-speed"><span>◌ Effect speed</span><b id="led-speed-value">${LIGHT_STUDIO.speed}%</b></label><input type="range" min="0" max="100" id="led-effect-speed" value="${LIGHT_STUDIO.speed}" ${!enabled?'disabled':''}/></div>
  <div class="oryn-lx-slide"><label for="led-effect-intensity"><span>✦ Effect intensity</span><b id="led-intensity-value">${LIGHT_STUDIO.intensity}%</b></label><input type="range" min="0" max="100" id="led-effect-intensity" value="${LIGHT_STUDIO.intensity}" ${!enabled?'disabled':''}/></div>
  <button class="oryn-lx-apply" data-action="lx-apply" ${!enabled?'disabled':''}>▶ Apply ${E(selected?.name||'light effect')} to table</button>
  <button class="oryn-lx-solid" data-action="led-apply" ${!enabled?'disabled':''}>✦ Apply steady colour</button>
  <span class="oryn-lx-help">Apply sends the effect to the physical LED controller. Motion controls and pattern paths are never changed.</span>
 </section>
 <section class="oryn-lx-scenes oryn-ref-box">
  <div class="oryn-lx-boxheader"><span><b>Quick moods</b><small>Ready-made atmospheres</small></span><span class="oryn-lx-kicker">8 SCENES</span></div>
  <div class="oryn-lx-scenegrid">${LIGHT_SCENES.map(([name,id,col,bri,speed,icon])=>`<button data-action="lx-scene" data-scene="${E(name)}" title="${E(name)}" ${!enabled?'disabled':''}><span class="oryn-lx-scene-icon" style="--lx-scene:${col}">${icon}</span><span>${E(name)}</span></button>`).join('')}</div>
 </section>
 <section class="oryn-lx-library oryn-ref-box">
  <div class="oryn-lx-boxheader"><span><b>Lighting effects</b><small>${cat.modes.length} controller-supported mode${cat.modes.length===1?'':'s'} · ${cat.per_led?'Addressable LED support':'Whole-strip RGB'}</small></span><button data-action="lx-refresh" title="Refresh available lighting effects">↻ Refresh</button></div>
  <p class="oryn-lx-hardware">${E(cat.provider_note||'Connect the lighting controller to discover effects.')}</p>
  <div class="oryn-lx-librarytop"><input id="lx-mode-search" type="search" value="${E(LIGHT_STUDIO.filter)}" placeholder="Search effects…" aria-label="Search lighting modes"/><div class="oryn-lx-tabs">${[['all','All'],['ambient','Ambient'],['dynamic','Dynamic'],['favorites','★ Favorites']].map(([id,label])=>`<button data-action="lx-tab" data-tab="${id}" class="${LIGHT_STUDIO.tab===id?'active':''}">${label}</button>`).join('')}</div></div>
  <div class="oryn-lx-modegrid">${modes.length?modes.map(m=>`<article class="oryn-lx-mode ${LIGHT_STUDIO.selected===m.id?'selected':''}"><button data-action="lx-mode" data-mode="${E(m.id)}" title="Choose ${E(m.name)}"><span class="oryn-lx-mode-symbol">${lightingModeGlyph(m)}</span><b>${E(m.name)}</b><small>${E(m.category||'Lighting')}</small></button><button class="oryn-lx-favorite ${LIGHT_STUDIO.favoriteIds.includes(m.id)?'on':''}" data-action="lx-fav" data-mode="${E(m.id)}" title="${LIGHT_STUDIO.favoriteIds.includes(m.id)?'Remove favorite':'Add favorite'}">${LIGHT_STUDIO.favoriteIds.includes(m.id)?'★':'☆'}</button></article>`).join(''):cat.modes.length?'<div class="oryn-lx-no-modes">No effects match your filter.</div>':'<div class="oryn-lx-no-modes">Connect your LED controller and choose Refresh to load supported effects.</div>'}</div>
 </section>
 <section class="oryn-lx-device oryn-ref-box">
  <details><summary><b>⚙ LED device & connection</b><span>Set up Magic Home / WLED / GPIO</span></summary>
   <div class="oryn-lx-device-grid"><label>Controller<select id="led-provider" class="oryn-v2-input"><option value="magic_home" ${led.provider==='magic_home'?'selected':''}>Magic Home RGB Wi-Fi</option><option value="wled" ${led.provider==='wled'?'selected':''}>WLED · Addressable</option><option value="dw_leds" ${led.provider==='dw_leds'?'selected':''}>ORYN GPIO LEDs</option><option value="none" ${led.provider==='none'?'selected':''}>None</option></select></label>
   <label>Local LED IP address<input id="led-ip" class="oryn-v2-input" value="${E(led.magic_home_ip||led.wled_ip||'')}" placeholder="192.168.0.100"/></label></div>
   <div class="oryn-v2-actionbar">${action('led-save','Save controller','primary')}${action('led-check','Test connection')}${action('lx-refresh','Refresh effects')}</div>
   <p class="oryn-lx-disclaimer">Legacy Magic Home controls all RGB LEDs together and cannot create individual LED chase effects. Hardware-supported dynamic effects vary by controller and firmware.</p>
  </details>
 </section>
 </div>`;
}
function firmwareLabel(){if(!connected())return 'Connect controller to identify';const v=S.serial?.firmware_version||S.status?.firmware_version;if(v)return ((S.serial?.firmware_type||S.status?.firmware_type)==='fluidnc'?'FluidNC ':'GRBL ')+String(v);return ((S.serial?.firmware_type||S.status?.firmware_type)==='grbl-compatible'?'GRBL-compatible — version not reported':'Connected — version not reported')}
function wifiPanel(){
 const mode=S.wifi?.mode||'unknown',ssid=S.wifi?.ssid||'',ip=S.wifi?.ip||'—';
 const networks=Array.isArray(S.wifiNetworks)?S.wifiNetworks:[];
 const installed=S.wifi?.hotspot_configured===true;
 return panel(`<span class="oryn-v2-label">NETWORK SETUP</span><h2>Wi-Fi & ORYN hotspot</h2>
 ${details([['Mode',mode==='client'?'Connected to router':mode==='hotspot'?'ORYN setup hotspot':mode==='disconnected'?'Disconnected':'Not yet determined'],['Connected network',ssid||'None'],['Pi IP address',ip],['ORYN fallback hotspot',installed?(S.wifi?.hotspot_recovery_enabled?'Ready when home Wi-Fi is unavailable':'Profile exists; recovery service not enabled'):'Not configured on this Pi']])}
 <p class="oryn-v2-slim">The ORYN setup Wi-Fi appears when no saved router is reachable and fallback hotspot service is installed. With one Pi Wi-Fi radio it normally does NOT broadcast while connected to your home router.</p>
 <div class="oryn-v2-actionbar">${action('wifi-scan','Scan nearby Wi-Fi','primary')}${action('wifi-status','Refresh network status')}</div>
 <label class="oryn-v2-labeltext" for="wifi-select">Choose another Wi-Fi network</label>
 <select class="oryn-v2-input" id="wifi-select"><option value="">Select network</option>${networks.map(n=>`<option value="${E(n.ssid)}">${E(n.ssid)}${n.active?' · Connected':''}${n.saved?' · Saved':''} · ${Number(n.signal||0)}%</option>`).join('')}</select>
 <label class="oryn-v2-labeltext" for="wifi-password">Wi-Fi password (leave empty for saved or open networks)</label>
 <input id="wifi-password" type="password" autocomplete="new-password" class="oryn-v2-input" placeholder="Network password"/>
 <div class="oryn-v2-actionbar">${action('wifi-save','Save network without switching')}${action('wifi-connect','Connect to selected Wi-Fi','primary')}</div>
 <p class="oryn-v2-slim">Switching Wi-Fi can change the Pi IP address and disconnect this page or SSH. Your existing saved networks are retained. An unsupported hotspot cannot be created by this screen until its Pi service is installed.</p>
 `)}
function system(){return `<div class="oryn-v2-content-grid">${wifiPanel()}${panel(`<span class="oryn-v2-label">SYSTEM STATUS</span><h2>ORYN Studio V2</h2>${details([['Application','ORYN Studio V2 · Studio Kinematics™'],['Backend',S.version],['Controller',connected()?'Connected':'Offline'],['Port',S.serial?.port||'None'],['Firmware',firmwareLabel()],['Machine profile',machineLabel(S.status?.table_type)],['Motion configuration','ORYN standard 10:1'],['LED provider',ledLabel(S.led?.provider)],['Current file',S.status?.current_file||'None']])}<div class="oryn-v2-actionbar">${action('refresh-status','Refresh system status','primary')}${action('open-motion','Connect a controller')}</div>`)}${panel(`<span class="oryn-v2-label">FIRMWARE & DIAGNOSTICS</span><h2>Controller identification</h2><p class="oryn-v2-slim">ORYN reads the controller firmware version after a supported connection. No firmware is installed or flashed from this screen.</p>${connected()?details([['Connection','Online'],['Reported firmware',firmwareLabel()]]) : warning('No controller is connected. Attach your Arduino/ESP32 to the Pi and connect in Motion. A missing firmware label does not mean the controller firmware was erased.')}<h3>Supported transports</h3><div class="oryn-v2-device-types"><span>Arduino GRBL (USB)</span><span>ESP32 FluidNC</span><span>ESP32 GRBL</span><span>MKS DLC32</span></div><div class="oryn-v2-actionbar">${action('refresh-status','Check again')}${action('open-motion','Open Motion','primary')}</div><p class="oryn-v2-slim">Automatic firmware identification depends on the live controller response. Never flash firmware merely to fix an offline status.</p>`)}${panel(`<span class="oryn-v2-label">MACHINE READINESS</span><h2>Calibration & safety</h2>${readiness()}<div class="oryn-v2-actionbar">${action('open-motion','Configure machine','primary')}${action('open-light','Configure lighting')}</div>`)}${panel(`<span class="oryn-v2-label">NETWORK & PRODUCT</span><h2>ORYN · Designed to Move</h2><p class="oryn-v2-slim">Studio Kinematics™. Local-first machine control with dedicated Pi/USB and network LED providers.</p>${details([['Controller status',connected()?'Connected':'Disconnected'],['Backend communication',S.online?'Online':'Not connected'],['Firmware flashing','Not performed by this interface']])}<p class="oryn-v2-slim">To update from your GitHub repository, use your controlled Pi deployment process. Do not overwrite working machine configurations without a deliberate backup.</p>` )}</div>`}

function startupHomePanel(){
 const enabled=S.serial?.startup_home_enabled===true;
 const stopEnabled=S.serial?.startup_calibrated_stop_enabled===true;
 const sensor=S.serial?.startup_home_mode===1;
 return panel(`<span class="oryn-v2-label">POWER-ON HOME</span><h2>Automatic startup reference</h2><p class="oryn-v2-slim">Save Theta and radius once. On the next power-on, ORYN reconnects and runs the selected HOME routine once. Sensorless mechanical-stop movement cannot measure the ball position, so verify the center before drawing.</p>${details([['Startup HOME',enabled?'Sensor HOME enabled':stopEnabled?'Calibrated stop HOME enabled':'Off'],['HOME hardware',sensor?'X/Y sensors':'Calibrated mechanical stop'],['Current session',S.serial?.startup_home_state||'Not checked']])}<div class="oryn-v2-actionbar">${sensor?(enabled?action('startup-home-disable','Disable startup HOME','danger'):action('startup-home-enable','Enable sensor HOME','primary')):(stopEnabled?action('startup-stop-disable','Disable startup HOME','danger'):action('startup-stop-enable','Auto HOME on power-on','primary'))}${action('refresh-status','Refresh')}</div><p class="oryn-v2-slim">Calibrated mechanical-stop mode runs the existing HOME movement without pressing HOME on every boot, but can push against a hard stop. Arm it only after a tested HOME and a clear supervised first startup. Without sensors, pressing Confirm physical center remains necessary before drawing.</p>`);
}

function mainContent(){return S.page==='studio'?studio()+forge():S.page==='network'?wifiPanel():S.page==='system'?system()+startupHomePanel():({home,gallery,studio,sequence,clean,motion,light}[S.page]||home)()}
function draw(){
 const header=names[S.page],state=S.status?.is_running?'Drawing':S.status?.is_homing?'Homing':S.status?.is_paused?'Paused':'Idle';
 root.innerHTML=`<div class="oryn-v2-shell oryn-studio-theme oryn-ref-release ${S.focusView&&S.page==='studio'?'oryn-focus-mode':''}">
 <aside class="oryn-v2-rail" id="v2-rail" aria-label="ORYN navigation">
  <button class="oryn-v2-mark" data-action="nav" data-page="home" title="ORYN home"><img src="/static/oryn-studio-logo.png" onerror="this.onerror=null;this.src='${ORYN_LOCKED_LOGO}'" alt="ORYN logo"/></button>
  <div class="oryn-v2-rail-links">${nav.map(([key,ico,name])=>`<button class="oryn-v2-navbtn ${S.page===key?'active':''}" data-action="nav" data-page="${key}" aria-label="${name}" aria-current="${S.page===key?'page':'false'}"><span class="oryn-studio-navicon">${ico}</span><span>${name}</span></button>`).join('')}</div>
  <div class="oryn-studio-rail-end"><small>ORYN STUDIO</small><span>by Studio Kinematics™</span></div>
 </aside>
 <div class="oryn-v2-viewport">
 <header class="oryn-v2-topbar"><div class="oryn-v2-top-left"><button class="oryn-v2-mobile-menu" data-action="menu" aria-label="Menu">☰</button><img class="oryn-studio-toplogo" src="/static/oryn-studio-logo.png" onerror="this.onerror=null;this.src='${ORYN_LOCKED_LOGO}'" alt=""/><b>ORYN <span>STUDIO</span></b><span class="oryn-studio-topdesc">SAND ART CONTROLLER</span></div><div class="oryn-v2-top-right">${pills()}<button class="oryn-studio-topicon" data-action="nav" data-page="system" title="Settings">⚙</button></div></header>
 <main class="oryn-v2-screen"><div class="oryn-v2-heading" ${S.page==='home'?'hidden':''}><div><span class="oryn-v2-label">ORYN STUDIO</span><h1>${header[0]}</h1><p>${header[1]}</p></div>${S.page==='motion'||S.page==='system'?action('refresh-status','Refresh'):''}</div><div class="oryn-v2-msg" id="oryn-msg" role="status">${E(S.msg)}</div>${mainContent()}<input id="import-thr" type="file" accept=".thr,text/plain" hidden/>
 <footer class="oryn-v2-execution"><div><span class="oryn-studio-led-indicator"></span><b>${E(state)}</b><span class="oryn-v2-execution-detail">${E(leaf(S.status?.current_file)||'No active pattern')}</span></div><div><span id="oryn-live-footer-progress">${S.status?.progress?.percentage!=null?Number(S.status.progress.percentage).toFixed(1)+'% reported':'No measured ball position'}</span><button class="oryn-v2-stop" data-action="stop">■ STOP</button></div></footer>
 </main></div></div>`;
 const ps=document.querySelector('#pattern-search,#studio-search');if(ps)ps.oninput=e=>{const pos=e.target.selectionStart;S.search=e.target.value;updateGallery();if(S.page==='gallery'||S.page==='studio'){draw();const renewed=document.querySelector('#pattern-search,#studio-search');if(renewed){renewed.focus();try{renewed.setSelectionRange(pos,pos)}catch{}}}};
 const bright=document.getElementById('led-brightness');if(bright)bright.oninput=e=>{S.lightBrightness=Number(e.target.value);ORYN_LIGHT.draftBrightness=S.lightBrightness;document.getElementById('bright-value').textContent=e.target.value;paintLightPreview()};
 const col=document.getElementById('led-color');if(col)col.oninput=e=>{S.lightColor=e.target.value;ORYN_LIGHT.draftColor=S.lightColor;const hex=document.getElementById('oryn-lx-hex');if(hex)hex.textContent=S.lightColor.toUpperCase();const core=document.querySelector('.oryn-lx-wheel-core');if(core)core.style.background=S.lightColor;paintLightPreview()};
 const lxSpeed=document.getElementById('led-effect-speed');if(lxSpeed)lxSpeed.oninput=e=>{LIGHT_STUDIO.speed=Number(e.target.value);document.getElementById('led-speed-value').textContent=e.target.value+'%'};
 const lxIntensity=document.getElementById('led-effect-intensity');if(lxIntensity)lxIntensity.oninput=e=>{LIGHT_STUDIO.intensity=Number(e.target.value);document.getElementById('led-intensity-value').textContent=e.target.value+'%'};
 const lxSearch=document.getElementById('lx-mode-search');if(lxSearch)lxSearch.oninput=e=>{LIGHT_STUDIO.filter=e.target.value;const pos=e.target.selectionStart;draw();const v=document.getElementById('lx-mode-search');if(v){v.focus();try{v.setSelectionRange(pos,pos)}catch{}}};
 document.querySelectorAll('[data-oryn-led-color]').forEach(el=>el.oninput=e=>{ORYN_LIGHT.draftColor=e.target.value;paintLightPreview()});
 document.querySelectorAll('[data-oryn-led-brightness]').forEach(el=>el.oninput=e=>{ORYN_LIGHT.draftBrightness=Number(e.target.value);paintLightPreview()});
 paintLightPreview();
 const rot=document.getElementById('rotate-preview');if(rot)rot.oninput=e=>{S.rotation=Number(e.target.value);draw()};
 if(['gallery','home','studio','sequence'].includes(S.page)&&!thumbnailBusy)loadThumbnails();
}
function updateGallery(){const q=S.search.trim().toLowerCase();S.gallery=S.patterns.filter(p=>(p.name+' '+(p.category||'')).toLowerCase().includes(q))}
function selectPage(p){if(!names[p])return;S.page=p;S.msg='';S.active=60;history.replaceState(null,'','#'+p);if(['gallery','home','studio','sequence'].includes(p))loadThumbnails();if(p==='clean')loadCoords(S.clean,true);if(p==='sequence')loadPlaylists();if(p==='light'||p==='system')loadLed();if(p==='studio'||p==='home'||p==='light')void pollLight();if(p==='system'||p==='network')loadWifi(false);if(p==='motion')loadPortsAndCal();draw()}
async function loadPatterns(){try{const p=await api('/list_theta_rho_files_with_metadata');S.patterns=Array.isArray(p)?p.filter(x=>x&&typeof x.path==='string'):[];updateGallery();if(!S.nextPick){const primary=S.patterns.find(x=>x.path.toLowerCase().endsWith('/star.thr')||x.path.toLowerCase()==='star.thr')?.path||S.selected?.path;S.nextPick=S.patterns.find(x=>!x.name.toLowerCase().includes('clear')&&x.path!==primary)?.path||S.patterns.find(x=>!x.name.toLowerCase().includes('clear'))?.path||'';}if(!S.selected){S.selected=S.patterns.find(x=>x.path.toLowerCase().endsWith('/star.thr')||x.path.toLowerCase()==='star.thr')||S.patterns.find(x=>!x.name.toLowerCase().includes('clear'))||S.patterns[0];if(S.selected)await loadCoords(S.selected.path)}else draw();if(['gallery','home','studio','sequence'].includes(S.page))loadThumbnails()}catch(e){message('Pattern library unavailable: '+e.message,true)}}
async function loadCoords(file,isClean=false){try{const data=await api('/get_theta_rho_coordinates',{file_name:file});const coords=Array.isArray(data.coordinates)?data.coordinates:[];if(isClean)S.cleanCoords=coords;else S.coords=coords;draw()}catch(e){if(isClean)S.cleanCoords=[];else S.coords=[];message('Pattern coordinates unavailable: '+e.message,true)}}
async function loadPlaylists(){try{S.playlists=await api('/list_all_playlists');if(!Array.isArray(S.playlists))S.playlists=[];draw()}catch(e){message('Playlist fetch: '+e.message,true)}}
async function loadWifi(scan=false){
 const paths=scan?['/api/wifi/status','/api/wifi/saved','/api/wifi/networks']:['/api/wifi/status','/api/wifi/saved'];
 const values=await Promise.allSettled(paths.map(x=>api(x)));
 if(values[0].status==='fulfilled')S.wifi=values[0].value;
 if(values[1].status==='fulfilled')S.wifiSaved=values[1].value;
 if(scan){if(values[2].status==='fulfilled')S.wifiNetworks=values[2].value;else message('Wi-Fi scan unavailable: '+values[2].reason.message,true)}
 if(S.page==='system')draw();
}
async function loadLed(){try{S.led=await api('/get_led_config');draw()}catch(e){message('LED settings: '+e.message,true)}}
async function loadPortsAndCal(){const results=await Promise.allSettled([api('/list_serial_ports'),api('/api/rotation-calibration'),api('/api/perimeter-calibration')]);if(results[0].status==='fulfilled'){const res=results[0].value;S.ports=Array.isArray(res)?res:Array.isArray(res.ports)?res.ports:[]}if(results[1].status==='fulfilled')S.rot=results[1].value;if(results[2].status==='fulfilled')S.rho=results[2].value;try{S.serial=await api('/serial_status')}catch{}draw()}
async function loadThumbnails(){
 if(thumbnailBusy)return;
 thumbnailBusy=true;
 try{
  const files=S.gallery.slice(0,S.page==='gallery'?S.active||60:S.page==='sequence'?24:10).map(p=>p.path).filter(p=>!S.previews[p]&&!S.nextMini[p]);
  for(let i=0;i<files.length;i+=8){
   if(!['gallery','home','studio','sequence'].includes(S.page))break;
   try{
    const batch=files.slice(i,i+8),d=await api('/preview_thr_batch',{file_names:batch});
    for(const p of batch){
     const art=d?.[p]?.image_data;
     if(typeof art==='string'&&art.startsWith('data:image/'))S.previews[p]=await recolor(art);
     else if(!S.previews[p]&&!S.nextMini[p]){
      // Real THR fallback instead of a permanent 'Preview loading' tile.
      // Samples only a limited number of coordinates to bound browser memory.
      try{const raw=await api('/get_theta_rho_coordinates',{file_name:p}),pts=raw?.coordinates||[];
       const stride=Math.max(1,Math.ceil(pts.length/400));
       S.nextMini[p]=pts.filter((_,k)=>k%stride===0||k===pts.length-1);
      }catch(e){console.warn('ORYN THR thumbnail fallback unavailable',e)}
     }
    }
    if(['gallery','home','studio','sequence'].includes(S.page))draw();
   }catch(e){console.warn('ORYN thumbnail unavailable',e)}
  }
 }finally{thumbnailBusy=false;}
}
function recolor(src){return new Promise(resolve=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const pixels=ctx.getImageData(0,0,c.width,c.height),b=pixels.data;for(let i=0;i<b.length;i+=4){if(b[i+3]&&b[i]<=35&&b[i+1]<=35&&b[i+2]<=35){b[i]=236;b[i+1]=208;b[i+2]=164;b[i+3]=Math.min(255,Math.round(b[i+3]*2.8))}}ctx.putImageData(pixels,0,0);resolve(c.toDataURL('image/webp',.9))}catch{resolve(src)}};im.onerror=()=>resolve(src);im.src=src})}
async function refreshStatus(){try{S.serial=await api('/serial_status')}catch(e){S.serial={connected:false,port:null}}if(S.page==='motion')await loadPortsAndCal();else draw()}
// Reuse a HOME that already completed during THIS controller session.
// A stale websocket snapshot must never cause a second mechanical-stop seek.
// Only the backend can attest controller HOME completion. Sensorless HOME still
// requires ONE real physical-center observation; it is never auto-certified.
// Run/Play is a NON-HOMING operation. A completed startup HOME is reusable
// for this controller session once the physical center has been observed.
// No pattern-launch path may send /send_home: a missing/uncertain reference
// blocks Play rather than unexpectedly crashing into the mechanical stop.
async function supervisedHomeIfNeeded(){
 if(!connected()){message('Controller disconnected. Connect before drawing.',true);return false}
 if(isRunning()){message('Movement is still active. Wait for Idle.',true);return false}
 try{
  const ref=await api('/api/motion/reference-status');
  if(ref?.connected!==true){message('Controller disconnected. Connect before drawing.',true);return false}
  if(ref.position_uncertain===true){
   message('Position reference lost after interrupted/unconfirmed motion. Play will NOT auto-HOME. Use Calibration → HOME under supervision.',true);
   return false;
  }
  if(ref.home_reference_ready===true){
   S.status={...(S.status||{}),home_reference_ready:true,physical_home_verified:ref.physical_home_verified===true,home_reference_kind:ref.home_reference_kind||'unknown',position_uncertain:false};
   return true;
  }
  // Sensorless startup HOME reports success but cannot measure the actual ball.
  // Confirm the real center ONCE, with no additional motor movement.
  const startupHomed=ref.home_reported_success===true
   && ref.current_rho!==null&&ref.current_rho!==undefined
   && Number.isFinite(Number(ref.current_rho))
   && Math.abs(Number(ref.current_rho))<=0.02;
  if(!startupHomed){
   message('HOME has not been established in this controller session. Play will NOT move HOME. Go to Calibration, run supervised HOME and confirm the actual center.',true);
   return false;
  }
  if(!confirm('The startup HOME movement has already finished. Is the ball physically at the true CENTER? Confirm once; Play will NOT repeat HOME.')){
   message('Center confirmation is pending. No HOME command was sent.',true);
   return false;
  }
  const confirmed=await api('/api/motion/confirm-home',{confirmed_center:true});
  if(confirmed?.success!==true)throw Error('Physical center confirmation was not accepted');
  S.status={...(S.status||{}),home_reference_ready:true,physical_home_verified:true,home_reference_kind:'operator_confirmed',position_uncertain:false};
  return true;
 }catch(e){message('Start blocked — position reference: '+e.message,true);await refreshStatus();return false}
}
function requiresSafeRun(label){if(!connected()){message('Controller not connected: use Calibration → Connect first.',true);return false}if(isRunning()){message('Controller is busy; stop/finish current execution first.',true);return false}if(!S.status?.home_reference_ready){message('No current-session HOME reference. Check startup HOME result; never repeat HOME automatically from Play.',true);return false}if(S.status?.position_uncertain){message('Controller position uncertain: HOME again before any movement.',true);return false}if(!S.status?.theta_calibrated||!S.status?.rho_calibrated){message('Theta and radial calibration must both be saved and verified before physical drawing.',true);return false}return true;}
async function safePrepareAndRun(kind){
 if(!connected()){message('Connect your controller first in Calibration.',true);return;}
 if(isRunning()){message('The machine is busy. Add the next design to the queue instead.',true);return;}
 if(!S.status?.theta_calibrated||!S.status?.rho_calibrated){message('Save Theta and Radial calibration before drawing.',true);return;}
 if(!(await supervisedHomeIfNeeded()))return;
 if(!requiresSafeRun(kind==='playlist'?'sequence':'pattern'))return;
 if(kind==='clean'){
  if(!S.clean){message('Choose a cleaning pattern first.',true);return;}
  await command('/run_theta_rho',{file_name:S.clean,pre_execution:'none'},'Surface cleaning');
 }else if(kind==='quick-queue'){
  if(!S.quickQueue.length){message('Add patterns to the Quick Queue first.',true);return;}
  try{
   const result=await api('/run_playlist',{playlist_name:QUICK_QUEUE_NAME,run_mode:'single',pause_time:0,clear_pattern:'none',shuffle:false});
   if(!result?.message)throw Error('Queue start not acknowledged');
   message('Quick Queue started. Following designs play automatically after verified completion.');
   // Keep the running list in the backend executor; consume the saved draft only
   // after the backend has accepted it, to prevent unintended replay.
   await persistQuickQueue([]);
  }catch(e){message('Quick Queue start: '+e.message,true)}
 }else if(kind==='playlist'){
  if(!S.playlist){message('Choose a saved playlist first.',true);return;}
  await command('/run_playlist',{playlist_name:S.playlist,run_mode:'single',pause_time:0,clear_pattern:'none',shuffle:false},'Playlist');
 }else{
  if(!S.selected){message('Choose a design first.',true);return;}
  const prep=S.preExecution;
  await command('/run_theta_rho',{file_name:S.selected.path,pre_execution:prep},'Drawing');
 }
}
async function command(endpoint,data,label){try{const res=await api(endpoint,data);message(label+' — request accepted. Observe physical mechanism.');return res}catch(e){message(label+': '+e.message,true);return null}}
async function dispatchAction(event){const t=event.target.closest('[data-action]');if(!t)return;const a=t.dataset.action;try{
 if(a==='smart-start')return safePrepareAndRun('pattern');
 if(a==='pattern-queue'||a==='pattern-next')return queueDirect(t.dataset.path,a==='pattern-next');
 if(a==='toggle-auto-clean'){
  if(isRunning()){message('Finish or stop the current drawing before changing automatic cleaning.',true);return}
  try{
   const result=await api('/api/v2/queue/auto-clean',{enabled:!S.autoClean});
   S.autoClean=!!result.enabled;draw();
   message(S.autoClean?'Automatic full-surface cleaning is ON between designs.':'Automatic cleaning is OFF; queued drawings may overlap.');
  }catch(e){message('Cleaning preference: '+e.message,true)}
  return;
 }
 if(a==='run-quick-queue')return safePrepareAndRun('quick-queue');
 if(a==='draft-remove'){const idx=Number(t.dataset.index);if(Number.isInteger(idx)&&idx>=0&&idx<S.quickQueue.length){await persistQuickQueue(S.quickQueue.filter((_,i)=>i!==idx));message('Removed from Quick Queue.')}return;}
 if(a==='next-priority')return queueDirect(document.getElementById('next-pattern')?.value||S.nextPick,true);
 if(a==='next-add')return queueDirect(document.getElementById('next-pattern')?.value||S.nextPick,false);
 if(a==='next-remove'){
  const index=Number(t.dataset.index);
  if(!Number.isInteger(index)||!confirm('Remove this future pattern from Next Up? The current pattern will continue.'))return;
  await command('/api/v2/queue/remove',{index},'Remove from Next Up');return;
 }
 if(a==='nav')return selectPage(t.dataset.page);if(a==='menu'){document.getElementById('v2-rail').classList.toggle('mobile-open');return}if(a==='forge-preview'){
 const file=document.getElementById('forge-file')?.files?.[0];
 if(!file){message('Select artwork to convert first.',true);return}
 if(file.size>25*1024*1024){message('Artwork exceeds the 25 MB limit.',true);return}
 const form=new FormData();form.append('file',file);
 for(const [id,key] of [['threshold','threshold'],['fit','fit'],['smoothing','smoothing'],['simplify','simplify'],['rotation','rotation_deg'],['detail','detail']])form.append(key,document.getElementById('forge-'+id)?.value||'');
 form.append('invert',document.getElementById('forge-invert')?.checked?'true':'false');
 S.forge={token:null,coords:[],points:0,status:'Converting…',stats:{}};draw();
 try{
  // FormData is intentionally sent without a JSON content-type.
  const res=await fetch('/api/v2/pattern-generator/preview-start',{method:'POST',body:form});
  if(!res.ok)throw Error('Preview request failed: HTTP '+res.status);
  const result=await res.json();if(!result.job_id)throw Error('No conversion job returned');
  let ready=null;
  for(let tries=0;tries<90;tries++){
   await new Promise(resolve=>setTimeout(resolve,1000));
   const job=await api('/api/v2/pattern-generator/preview-job/'+encodeURIComponent(result.job_id));
   if(job.status==='error')throw Error(job.error||'Conversion failed');
   if(job.status==='done'){ready=job;break}
  }
  if(!ready)throw Error('Conversion took too long. Retry with smaller artwork.');
  S.forge={token:ready.token,coords:Array.isArray(ready.coordinates)?ready.coordinates:[],points:ready.points||0,status:'Preview ready',stats:ready.stats||{}};
  draw();message('Artwork converted. Review preview before saving; no motors were moved.');
 }catch(e){S.forge.status='Conversion failed';draw();message('Pattern Forge: '+e.message,true)}
 return;
}
if(a==='forge-save'){
 if(!S.forge?.token){message('Generate a preview before saving.',true);return}
 const name=document.getElementById('forge-name')?.value.trim();if(!name){message('Name the pattern first.',true);return}
 const saved=await command('/api/v2/pattern-generator/save',{token:S.forge.token,name},'Save generated pattern');
 if(saved){S.forge.token=null;await loadPatterns();message('Saved '+name+' to ORYN Gallery')}
 return;
}
if(a==='choose-upload'){document.getElementById('import-thr')?.click();return}
if(a==='wifi-scan'){await loadWifi(true);message('Wi-Fi scan finished. Choose a network, or keep the current connection.');return}
if(a==='wifi-status'){await loadWifi(false);return}
if(a==='wifi-save'||a==='wifi-connect'){
 const ssid=document.getElementById('wifi-select')?.value||'';
 const password=document.getElementById('wifi-password')?.value||'';
 if(!ssid){message('Scan and select a Wi-Fi network first.',true);return}
 const switching=a==='wifi-connect';
 if(!confirm(switching?'Change ORYN to Wi-Fi '+ssid+'? This may disconnect the browser and SSH and change the Pi IP address.':'Save credentials for '+ssid+' without switching away from the current Wi-Fi?'))return;
 if(switching)message('Connecting to '+ssid+'… If the page disconnects, reconnect through your router or oryn.local.');
 try{const result=await api(switching?'/api/wifi/connect':'/api/wifi/save',{ssid,password});message(result?.message||'Wi-Fi request sent.');if(!switching)await loadWifi(false)}
 catch(e){message('Wi-Fi request: '+e.message+'; check the Pi/router connection before retrying.',true)}
 return;
}
if(a==='guide-step'){const next=t.dataset.step;if(['reference','theta','rho','verify'].includes(next)){S.calGuide=next;draw()}return;}
if(a==='startup-stop-enable'){
 if(S.serial?.startup_home_mode!==0){message('Calibrated stop startup is available only for the existing sensorless HOME mode.',true);return}
 if(!confirm('The mechanical stop HOME movement will start AUTOMATICALLY at every ORYN service startup once the controller connects. This can drive against the hard stop. Confirm both calibrations are saved, you have just completed and visually verified HOME, and your table can safely handle the existing hard-stop seek. Keep the machine supervised for its FIRST automatic startup. Enable?'))return;
 const r=await command('/api/motion/calibrated-stop-startup',{enabled:true,acknowledge_mechanical_stop_risk:true,acknowledge_supervision_at_first_start:true},'Power-on calibrated HOME');
 if(r){await refreshStatus();message('Automatic calibrated HOME is armed for the next startup. Watch its first power-on movement. Verify physical center before drawing.');}return;
}
if(a==='startup-stop-disable'){
 const r=await command('/api/motion/calibrated-stop-startup',{enabled:false},'Disable power-on calibrated HOME');
 if(r){await refreshStatus();message('Automatic calibrated HOME disabled.');}return;
}
if(a==='startup-home-enable'){
 if(S.serial?.startup_home_mode!==1){message('This table is configured for sensorless HOME. Automatic power-on movement is not safe without physical X/Y homing switches; use supervised HOME.',true);return}
 if(!confirm('Enable unattended sensor HOME on every power-on? ONLY accept if both physical X and Y home switches are installed, working and previously tested. The motors may move while you are away. Never enable for crash/sensorless HOME.'))return;
 const r=await command('/api/motion/startup-home',{enabled:true,sensors_confirmed:true,acknowledge_unattended_motion:true},'Automatic sensor HOME');
 if(r){await refreshStatus();message('Sensor-only HOME armed for next startup. No crash fallback will run.');}return;
}
if(a==='startup-home-disable'){
 const r=await command('/api/motion/startup-home',{enabled:false},'Disable automatic HOME');
 if(r){await refreshStatus();message('Power-on HOME disabled.');}return;
}
if(a==='open-light')return selectPage('light');
if(a==='confirm-home'){
 if(!connected()||isRunning()){message('Controller must be connected and Idle before HOME confirmation.',true);return}
 if(!confirm('I have WATCHED the powered ORYN mechanism complete HOME, and I confirm the ball/carriage is PHYSICALLY at the TRUE CENTER. No motor movement will happen from this confirmation. An unpowered HOME or GRBL zero does not count.'))return;
 const result=await command('/api/motion/confirm-home',{confirmed_center:true},'Physical center reference');
 if(result){await refreshStatus();message('CENTER CONFIRMED for this controller session. ORYN will track the commanded position between completed patterns.');}
 return;
}
if(a==='move-center'||a==='move-perimeter'){
 if(!connected()||isRunning()||!S.status?.home_reference_ready||S.status?.position_uncertain){message('HOME session reference must be ready and controller Idle. Do not use stale coordinates.',true);return}
 if(a==='move-perimeter'&&(!S.status?.rho_calibrated||!S.status?.theta_calibrated)){message('Save and verify both theta and radial calibrations before moving to the perimeter.',true);return}
 if(!confirm('REAL RADIAL MOVEMENT to '+(a==='move-center'?'CENTER':'SAFE PERIMETER')+'. The movement uses the saved table travel and retains theta. Confirm clearance, correct size calibration and power cutoff access.'))return;
 const result=await command(a==='move-center'?'/move_to_center':'/move_to_perimeter',{},a==='move-center'?'Return to center':'Move to perimeter');
 if(result)await refreshStatus();return;
}
if(a.startsWith('cal-')){
 const tokens=a.split('-'),verb=tokens[1],axis=verb==='jog'?tokens[3]:tokens[2],theta=axis==='theta';
 if(!['theta','rho'].includes(axis))return;
 const name=theta?'rotation':'perimeter',src='/api/'+name+'-calibration';
 const setFeedback=(text,bad=false)=>{S.calFeedback[axis]={text,bad};message(text,bad);draw();};
 if(S.calBusy[axis])return;
 if(verb==='refresh'){
  try{await loadPortsAndCal();setFeedback((theta?S.rot:S.rho)?.active?'Teaching active: jog buttons are enabled.':'No active teaching session. Press Start teaching first.');}
  catch(e){setFeedback('Cannot read calibration state: '+e.message,true)}
  return;
 }
 if(!connected()||isRunning()){setFeedback('Controller must be CONNECTED and IDLE. Stop any pattern and reconnect before calibration.',true);return;}
 let body={};
 if(verb==='start'){
  if(!confirm('Begin supervised '+(theta?'360° rotation':'center-to-safe-edge radial')+' teaching? Check motor power, physical reference, clearance and stop access. Starting a session alone does not move motors.'))return;
 }else if(verb==='jog'){
  const v=Number(document.getElementById(axis+'-step')?.value),max=theta?25:10;
  if(!Number.isFinite(v)||v<.01||v>max){setFeedback('Enter a valid step from 0.01 to '+max+' controller units.',true);return;}
  if(!((theta?S.rot:S.rho)?.active)){setFeedback('Teaching is not active. Press Start teaching and wait for ACTIVE before using a jog button.',true);return;}
  body={units:tokens[2]==='minus'?-v:v,speed:30};
  if(!confirm('REAL MOTOR MOVE: '+(theta?'theta':'rho')+' '+(body.units>0?'+':'')+body.units+' controller units at feed 30. Clear of hard stops?'))return;
 }else if(verb==='set'){
  const v=Number(document.getElementById(axis+'-exact')?.value);
  if(!Number.isFinite(v)||v<=0){setFeedback('Enter an independently measured positive travel value.',true);return;}
  if(!confirm('Override saved '+axis+' calibration with '+v+' controller units? Only if physically measured.'))return;
  body={units:v};
 }else if(verb==='reset'){
  if(!confirm('Clear saved '+axis+' calibration? This cannot be undone.'))return;
 }else if(verb==='save'){
  if(!((theta?S.rot:S.rho)?.active)){setFeedback('Start teaching and make controlled physical jogs before saving.',true);return;}
  if(!confirm('Save '+axis+' calibration? Verify '+(theta?'exactly ONE physical 360° rotation':'the real safe center-to-edge radius')+' before saving.'))return;
 }else if(verb==='cancel'&&axis==='rho'){
  if(!confirm('Cancel radial teaching without changing saved calibration?'))return;
 }else return;
 S.calBusy[axis]=true;
 S.calFeedback[axis]={text:verb==='start'?'Starting teaching on Raspberry Pi…':verb==='jog'?'Jog request sent; waiting for controller Idle…':'Sending '+verb+' request…',bad:false};
 draw();
 try{
  const res=await api(src+'/'+verb,body);
  if(res?.success!==true)throw Error('Controller did not confirm '+verb+'. No motion assumed.');
  // Confirm the state by reading the real backend, rather than enabling jogs from a popup alone.
  const session=await api(src);
  if(!session||typeof session.active!=='boolean')throw Error('Session state could not be confirmed; jogging remains blocked. Refresh state.');
  if(theta)S.rot=session;else S.rho=session;
  if(verb==='start'&&!session.active)throw Error('Start was acknowledged but Pi did NOT retain an active session. Jogging is blocked.');
  if(verb==='jog'&&!session.active)throw Error('Session ended unexpectedly after jog; stop and check connection.');
  const v=Number(session.current_units||0).toFixed(3);
  S.calFeedback[axis]={bad:false,text:verb==='start'?'ACTIVE. Choose a small step and press + / − to physically '+(theta?'rotate':'move the carriage')+'.':verb==='jog'?'Jog acknowledged and controller returned Idle. Session travel: '+v+' units. Check the physical position before the next step.':verb==='save'?'CALIBRATION SAVED. Verify the physical end position before running a pattern.':'Calibration '+verb+' confirmed.'};
  message(S.calFeedback[axis].text);
 }catch(e){
  // Read back state on errors (a rejected start must never leave fake active controls).
  try{const session=await api(src);if(theta)S.rot=session;else S.rho=session}catch{}
  let detail=e.message||String(e);
  const match=detail.match(/^HTTP \d+ (.*)$/);
  if(match){try{const d=JSON.parse(match[1]);detail=typeof d.detail==='string'?d.detail:JSON.stringify(d.detail||d)}catch{}}
  const tip=(verb==='start'&&!theta)?' If radial start is rejected, check that ORYN reports the ball at the true center (rho near 0), then use the approved HOME procedure.':' Check controller connection and idle status.';
  S.calFeedback[axis]={bad:true,text:'NOT STARTED / NOT COMPLETED: '+detail+tip};
  message(S.calFeedback[axis].text,true);
 }finally{S.calBusy[axis]=false;draw();}
 return;
}
if(a==='seq-add'){
 const p=document.getElementById('seq-pattern')?.value;
 if(!p){message('Select a pattern to add.',true);return}
 S.sequenceFiles.push(p);draw();return;
}
if(['seq-up','seq-down','seq-remove'].includes(a)){
 const i=Number(t.dataset.index);if(!Number.isInteger(i)||i<0||i>=S.sequenceFiles.length)return;
 if(a==='seq-remove')S.sequenceFiles.splice(i,1);else{const j=i+(a==='seq-up'?-1:1);if(j>=0&&j<S.sequenceFiles.length)[S.sequenceFiles[i],S.sequenceFiles[j]]=[S.sequenceFiles[j],S.sequenceFiles[i]]}
 draw();return;
}
if(a==='seq-save'){
 const name=document.getElementById('seq-name')?.value.trim();if(!name){message('Enter a playlist name.',true);return}
 if(!S.sequenceFiles.length){message('Add at least one pattern.',true);return}
 const res=await command('/create_playlist',{playlist_name:name,files:S.sequenceFiles},'Save sequence');if(res){S.playlist=name;await loadPlaylists()};return;
}
if(a==='studio-light-on')return controlLight({action:'power',on:true});
if(a==='studio-light-off')return controlLight({action:'power',on:false});
if(a==='studio-light-refresh')return pollLight();
if(a==='studio-light-apply')return controlLight({action:'solid',color:validLightColor(ORYN_LIGHT.draftColor||ORYN_LIGHT.color),brightness:Number(ORYN_LIGHT.draftBrightness??ORYN_LIGHT.brightness??70)});
if(a==='toggle-focus'){S.focusView=!S.focusView;try{localStorage.setItem('oryn-studio-focus-view',String(S.focusView))}catch{}draw();return}
 if(a==='open-studio')return selectPage('studio');if(a==='open-motion')return selectPage('motion');if(a==='choose-pattern'){S.selected=S.patterns.find(p=>p.path===t.dataset.path)||S.selected;S.rotation=0;if(!activePattern())S.view='artwork';selectPage('studio');return loadCoords(S.selected.path)}if(a==='select-clean'){
  if(!cleanFiles.includes(t.dataset.clean))return;
  S.clean=t.dataset.clean;
  try{localStorage.setItem('oryn-studio-clean-file',S.clean)}catch{}
  draw();return loadCoords(S.clean,true)
 }if(['viewer-vector','viewer-live','view-art','view-live'].includes(a)){S.tableView=(a==='viewer-vector'||a==='view-art')?'vector':'live';return draw()}if(a==='more'){S.active=(S.active||60)+60;draw();return loadThumbnails()}if(a==='orderly-stop'){
  if(!activePattern()){message('No active drawing. Choose another pattern.');return}
  try{const d=await api('/api/v2/motion/stop-at-confirmed-waypoint');if(d?.accepted)message('Finishing buffered moves, then verifying position. New drawing available only after confirmed Idle. Emergency STOP remains available.')}catch(e){message('Controlled change unavailable: '+e.message,true)}
  return;
 }
 if(a==='run-pattern')return safePrepareAndRun('pattern');if(a==='run-clean')return safePrepareAndRun('clean');if(a==='run-playlist')return safePrepareAndRun('playlist');if(a==='stop'){if(!connected()){message('No controller connected; stop motor power directly if movement is unsafe.',true);return}const r=await command('/stop_execution',{},'Stop');if(!r&&confirm('Normal stop failed. Request force stop?'))await command('/force_stop',{},'Force stop');return}if(a==='home-machine'){if(!connected()){message('Connect controller first.',true);return}if(!confirm('Run ORYN HOME routine? This physically moves motors. A manually centered ball is NOT the controller home reference. Verify clearances and be ready to cut power.'))return;const result=await command('/send_home',{},'Home');if(result)await refreshStatus();return}if(a==='refresh-ports')return loadPortsAndCal();if(a==='connect-serial'){if(connected()){message('Controller is already connected. No second connection is needed.');return}const port=document.getElementById('serial-select')?.value;if(!port){message('Choose the Raspberry Pi USB serial port.',true);return}await command('/connect',{port},'Serial connection');await refreshStatus();return}if(a==='disconnect-serial'){await command('/disconnect',{},'Serial disconnect');await refreshStatus();return}if(a==='refresh-status')return refreshStatus();if(a==='choose-playlist'){S.playlist=t.dataset.playlist;try{const seq=await api('/get_playlist?name='+encodeURIComponent(S.playlist));S.sequenceFiles=Array.isArray(seq.files)?seq.files:[]}catch(e){message('Could not open playlist: '+e.message,true)}return draw()}if(a==='reload-playlists')return loadPlaylists();if(a==='lx-refresh'){await loadLightModes();await pollLight();return}
if(a==='lx-tab'){LIGHT_STUDIO.tab=t.dataset.tab||'all';draw();return}
if(a==='lx-mode'){LIGHT_STUDIO.selected=t.dataset.mode||'';draw();return}
if(a==='lx-fav'){
 const id=t.dataset.mode||'';const p=LIGHT_STUDIO.favoriteIds.indexOf(id);
 if(p<0)LIGHT_STUDIO.favoriteIds.push(id);else LIGHT_STUDIO.favoriteIds.splice(p,1);
 lightingFavoritesSave();draw();return;
}
if(a==='lx-swatch'){
 S.lightColor=validLightColor(t.dataset.color);ORYN_LIGHT.draftColor=S.lightColor;
 draw();return;
}
if(a==='lx-scene'){
 const scene=LIGHT_SCENES.find(s=>s[0]===t.dataset.scene);if(!scene)return;
 const mode=findLightMode(scene[1]);if(!mode){message('Scene not supported on this LED controller. Choose a mode from the available effects.',true);return}
 LIGHT_STUDIO.selected=mode.id;S.lightColor=scene[2];S.lightBrightness=scene[3];
 LIGHT_STUDIO.speed=scene[4];ORYN_LIGHT.draftColor=scene[2];ORYN_LIGHT.draftBrightness=scene[3];
 draw();await applyLightStudio(mode.id);return;
}
if(a==='lx-apply')return applyLightStudio();
if(a==='led-save'){const provider=document.getElementById('led-provider').value,ip=document.getElementById('led-ip').value.trim();if(provider==='dw_leds'){message('GPIO strip pin/count settings must be validated by your Pi installer before enabling. The current provider has been preserved.',true);return}const config={provider};if(provider==='magic_home')config.magic_home_ip=ip;if(provider==='wled')config.ip_address=ip;const r=await command('/set_led_config',config,'LED configuration');if(r){await loadLed();await loadLightModes()}return}if(a==='led-check'){try{await pollLight();S.ledStatus={connected:ORYN_LIGHT.connected,message:ORYN_LIGHT.message};message(S.ledStatus.connected?'LED controller connected':S.led?.provider==='wled'?'WLED saved; check power from the configured controller':'LED status: '+(S.ledStatus.message||'Not connected'),!S.ledStatus.connected);draw()}catch(e){message(e.message,true)}return}if(a==='led-on'||a==='led-off')return controlLight({action:'power',on:a==='led-on'});
if(a==='led-apply'){
 const color=document.getElementById('led-color')?.value||'#ffb470';
 const brightness=Number(document.getElementById('led-brightness')?.value||50);
 return controlLight({action:'solid',color,brightness});
}}
catch(e){message('Action error: '+e.message,true)}}


document.body.addEventListener('click',dispatchAction);
document.body.addEventListener('change',async e=>{
 if(e.target.id==='next-pattern'){S.nextPick=e.target.value;draw();if(S.nextPick)void ensureNextPreview(S.nextPick);return}
 if(e.target.id==='pre-execution'){
  if(!['none','adaptive','clear_from_in','clear_from_out'].includes(e.target.value))return;
  S.preExecution=e.target.value;
  try{localStorage.setItem('oryn-studio-pre-execution',S.preExecution)}catch{}
  return;
 }
 if(e.target.id==='serial-select'){S.selectedPort=e.target.value;return}
 if(e.target.id==='theta-step'){S.calStep=Number(e.target.value);return}
 if(e.target.id==='rho-step'){S.radialStep=Number(e.target.value);return}
 if(e.target.id!=='import-thr')return;
 const file=e.target.files?.[0];if(!file)return;
 if(!file.name.toLowerCase().endsWith('.thr')){message('Only THR patterns are accepted.',true);return}
 if(!confirm('Import '+file.name+' into the ORYN pattern library? This does not move motors.'))return;
 const form=new FormData();form.append('file',file);
 try{const response=await fetch('/upload_theta_rho',{method:'POST',body:form});if(!response.ok)throw Error('Upload HTTP '+response.status);await loadPatterns();message('Pattern imported: '+file.name)}catch(err){message('Import failed: '+err.message,true)}
});
window.addEventListener('hashchange',()=>{const p=location.hash.slice(1);if(names[p])selectPage(p)});
function connectWS(){const url=(location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws/status';let sock;try{sock=new WebSocket(url)}catch{return}sock.onopen=()=>{S.online=true;draw()};sock.onmessage=e=>{try{const d=JSON.parse(e.data);if(d.type==='status_update')receiveLiveStatus(d.data)}catch(err){message('Live status update failed: '+err.message,true)}};sock.onclose=()=>{S.online=false;S.status=null;LIVE.animation=null;draw();setTimeout(connectWS,3000)};sock.onerror=()=>{S.online=false}}

// CP2X: Startup is backend-owned: connect once, HOME once, then expose controls.
// A page refresh NEVER sends HOME or opens another serial connection.
// Do not hide failures: let the owner browse read-only if the controller is absent.
const ORYN_BOOT={dismissed:false,finished:false,overlay:null,interval:null};
function orynBootOverlay(){
 if(ORYN_BOOT.dismissed||ORYN_BOOT.finished)return null;
 if(ORYN_BOOT.overlay&&document.body.contains(ORYN_BOOT.overlay))return ORYN_BOOT.overlay;
 const style=document.createElement('style');style.id='oryn-boot-screen-styles';
 style.textContent=`#oryn-boot-screen{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 44%,#102f3a,#08131f 70%);color:#e8f6f8;font:15px system-ui,sans-serif;padding:18px;box-sizing:border-box}#oryn-boot-screen .oryn-boot-panel{max-width:500px;width:100%;text-align:center;padding:32px 22px;border:1px solid #2f6672;border-radius:19px;background:#0b2333;box-shadow:0 24px 70px #0008}#oryn-boot-screen .oryn-boot-mark{font-size:32px;color:#47d4df;font-weight:800;letter-spacing:.08em}#oryn-boot-screen h2{font-size:22px;margin:22px 0 8px}#oryn-boot-screen p{line-height:1.55;color:#b9d3de}#oryn-boot-screen button{background:#174a59;border:1px solid #3c8491;color:#eff;border-radius:9px;padding:10px 18px;cursor:pointer;margin-top:12px}#oryn-boot-screen .oryn-boot-spinner{margin:16px auto;width:34px;height:34px;border-radius:50%;border:3px solid #2f5260;border-top-color:#44dae6;animation:oryn-boot-spin 1s linear infinite}@keyframes oryn-boot-spin{to{transform:rotate(360deg)}}`;
 if(!document.getElementById('oryn-boot-screen-styles'))document.head.appendChild(style);
 const el=document.createElement('div');el.id='oryn-boot-screen';el.setAttribute('role','status');
 el.setAttribute('aria-live','polite');
 el.innerHTML='<div class="oryn-boot-panel"><div class="oryn-boot-mark">◉ ORYN STUDIO</div><div class="oryn-boot-spinner" aria-hidden="true"></div><h2 id="oryn-boot-phase">Connecting to controller</h2><p id="oryn-boot-detail">Loading saved configuration and checking machine startup status…</p><button type="button" id="oryn-boot-browse">Browse without controller</button></div>';
 el.querySelector('#oryn-boot-browse').addEventListener('click',()=>{ORYN_BOOT.dismissed=true;orynBootClose()});
 document.body.appendChild(el);ORYN_BOOT.overlay=el;return el;
}
function orynBootClose(){if(ORYN_BOOT.overlay){ORYN_BOOT.overlay.remove();ORYN_BOOT.overlay=null}if(ORYN_BOOT.interval){clearInterval(ORYN_BOOT.interval);ORYN_BOOT.interval=null}}
async function orynBootPoll(){
 if(ORYN_BOOT.dismissed||ORYN_BOOT.finished){orynBootClose();return}
 const overlay=orynBootOverlay();
 try{
  const status=await api('/api/motion/startup-home');
  if(status.home_reference_ready===true){
   ORYN_BOOT.finished=true;orynBootClose();await refreshStatus();return;
  }
  const phase=String(status.startup_state||'disabled');
  const busy=phase==='calibrated_stop_homing'||phase==='sensor_homing';
  const connecting=phase==='disabled'||phase==='connection_retry'||phase==='waiting_for_controller';
  const heading=busy?'Homing machine…':connecting?'Connecting to controller…':'Machine not ready';
  const details=busy?'Startup HOME is running. Please keep the table clear; do not press Connect or HOME again.':
   connecting?'ORYN is attempting the saved controller connection. If the controller is unavailable, you can still browse patterns.':
   'Startup state: '+phase.replace(/_/g,' ')+'. See Calibration for details; drawing is not authorized.';
  const h=overlay.querySelector('#oryn-boot-phase'),d=overlay.querySelector('#oryn-boot-detail');
  if(h)h.textContent=heading;if(d)d.textContent=details;
  const spinner=overlay.querySelector('.oryn-boot-spinner');if(spinner)spinner.hidden=!busy&&!connecting;
 }catch(err){const h=overlay.querySelector('#oryn-boot-phase');if(h)h.textContent='Waiting for ORYN service…';}
}
function orynBootStart(){orynBootOverlay();void orynBootPoll();ORYN_BOOT.interval=setInterval(()=>{void orynBootPoll()},1000)}

(async()=>{orynBootStart();draw();connectWS();await Promise.allSettled([loadPatterns(),api('/api/version').then(d=>S.version=d.current||d.version||'—'),loadLed(),api('/serial_status').then(d=>S.serial=d)]);await loadQuickQueue();await loadQueueAutoClean();void pollLight();void loadLightModes();setInterval(()=>{if(['studio','home','light'].includes(S.page))void pollLight()},5000);if(S.page==='clean')await loadCoords(S.clean,true);if(S.page==='sequence')await loadPlaylists();if(S.page==='motion')await loadPortsAndCal();if(S.page==='system'||S.page==='network')await loadWifi(false);draw()})();
})();
