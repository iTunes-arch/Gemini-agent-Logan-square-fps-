/* Title-screen download and version status, independent of the 3D loader. */
const build = "v59.3";
const button=document.querySelector('#download-all');
const bar=document.querySelector('#offline-progress');
const size=document.querySelector('#offline-size');
const label=document.querySelector('#offline-status');
const unit=n=>((n||0)/1e6).toFixed(1)+' MB';
let reg, working=false;
const setText=t=>{if(label.textContent!==t)label.textContent=t};
function setProgress(saved,total){
  bar.max=Math.max(1,total);bar.value=Math.min(saved,total);
  size.textContent=unit(saved)+' / '+unit(total)+' saved';
}
function showStatus(s){
  setProgress(s.saved,s.total);
  if(s.ready){setText('Offline ready · all seven stations');label.dataset.state='ready'}
  else{
    label.dataset.state='';
    setText(s.running?'Downloading the campaign…':s.saved?'Partial download saved. Tap to resume.':'Download once to play all seven stations offline.');
  }
}
function rpc(worker,command,progress){
  return new Promise((resolve,reject)=>{
    if(!worker)return reject(Error('Offline setup is still starting. Try again.'));
    const channel=new MessageChannel();
    let timeout;
    const close=()=>{
      clearTimeout(timeout);channel.port1.close();
    };
    const reset=()=>{
      clearTimeout(timeout);
      timeout=setTimeout(()=>{close();reject(Error('No response from offline storage. Retry online.'))},command==='PACK_DOWNLOAD'?45000:3000);
    };
    reset();
    channel.port1.onmessage=event=>{
      const message=event.data||{};
      if(message.type==='progress'){reset();progress?.(message);return;}
      close();
      if(message.type==='error')reject(Error(message.message));
      else resolve(message);
    };
    try{worker.postMessage({type:command},[channel.port2])}catch(e){close();reject(e)}
  });
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function targetWorker(version){
  const expected='./sw.js?build='+encodeURIComponent(version);
  let registeredVersion=version===build;
  for(let i=0;i<24;i++){
    // A newly published page can initially receive the previous worker from a CDN edge.
    // Register the exact release URL rather than waiting on the old worker to update itself.
    if(!registeredVersion){
      reg=await navigator.serviceWorker.register(expected,{updateViaCache:'none'});
      registeredVersion=true;
    }
    const matches=await Promise.all([reg.waiting,reg.active].filter(Boolean).map(async worker=>{
      const status=await rpc(worker,'PACK_STATUS').catch(()=>null);
      return status?.version===version?{worker,status}:null;
    }));
    const current=matches.find(Boolean);
    if(current)return current;
    await sleep(340);
  }
  throw Error('Offline setup did not start. Reload while online to retry.');
}
async function ensureControlled(worker, version){
  // Activate only after every file of the replacement has been verified.
  if(worker!==reg.active)worker.postMessage({type:'SKIP_WAITING'});
  for(let i=0;i<25;i++){
    const active=navigator.serviceWorker.controller;
    if(reg.active===worker&&active&&active.state==='activated'){
      const status=await rpc(active,'PACK_STATUS').catch(()=>null);
      if(status?.version===version)return;
    }
    await sleep(250);
  }
  throw Error('Files are saved. Reload the game to finish applying the update.');
}
async function initialize(){
  if(!('serviceWorker' in navigator)||!('caches' in window)){
    button.disabled=true;setText('Offline downloads need a regular HTTPS browser window.');
    return;
  }
  try{
    reg=await navigator.serviceWorker.register('./sw.js?build='+encodeURIComponent(build),{updateViaCache:'none'});
    button.disabled=false;
    const current=await targetWorker(build);
    if(!working)showStatus(current.status);
  }catch(e){
    if(!working)setText(e.message||'Offline setup is unavailable.');
  }
}
button.addEventListener('click',async()=>{
  if(working||!reg)return;
  working=true;button.disabled=true;label.dataset.state='';setText('Checking for an update…');
  try{
    let newest=build;
    try{
      const response=await fetch('./version.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(8000)});
      if(response.ok){const live=await response.json();if(typeof live.id==='string')newest=live.id;}
    }catch{}
    const pendingVersion=newest!==build;
    const current=await targetWorker(newest);
    showStatus(current.status);
    if(!current.status.ready){
      setText('Downloading the full campaign…');
      const done=await rpc(current.worker,'PACK_DOWNLOAD',s=>setProgress(s.saved,s.total));
      if(!done.ready)throw Error('Some files are still missing. Tap to resume.');
      showStatus(done);
    }
    const controller=navigator.serviceWorker.controller;
    if(controller!==current.worker || pendingVersion){
      setText('All files saved. Applying the update…');
      await ensureControlled(current.worker,newest);
      if(pendingVersion){location.reload();return;}
      showStatus(await rpc(navigator.serviceWorker.controller,'PACK_STATUS'));
    }
  } catch(e) {
    label.dataset.state='';
    setText((navigator.onLine?e.message:'Connection lost. Saved files will be reused when you try again.')||'Download interrupted. Tap to retry.');
  } finally{working=false;button.disabled=false}
});
initialize();
