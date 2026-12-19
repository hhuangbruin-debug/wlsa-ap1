if(isEnglish){(()=>{
'use strict';
// The offline file does not load this script or make any update requests.
(()=>{
 const current=document.documentElement.dataset.release;
 const check=async (initial=false)=>{
  if (!current || document.hidden || inFlight) return;
  inFlight=true;
  try{
   const response=await fetch('release.json?t='+Date.now(),{cache:'no-store',credentials:'same-origin'});
   if(!response.ok)return;
   const {release}=await response.json();
   if(!/^[0-9a-f]{16}$/.test(release)||release===current)return;
   const address=new URL(location.href);
   if(address.searchParams.get('rev')===release)return;
   address.searchParams.set('rev',release);
   const update=()=>location.replace(address.href);
   if((initial&&!touched)||(!document.querySelector('dialog[open]')&&/^(#(home|practice(\/.*)?)?)?$/.test(location.hash))){
    update();return;
   }
   if(document.getElementById('newRelease'))return;
   const link=document.createElement('button');
   link.id='newRelease';link.className='btn blue';link.textContent='New questions available. Refresh';
   link.addEventListener('click',()=>{address.hash=location.hash;update()});
   document.body.append(link);
  }catch{/* Keep the loaded lesson usable if the device goes offline. */}
  finally{inFlight=false}
 };
 let inFlight=false,touched=false;
 for(const event of ['pointerdown','keydown','hashchange']) window.addEventListener(event,()=>{touched=true},{once:true});
 window.addEventListener('pageshow',e=>check(!e.persisted));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 window.addEventListener('online',()=>check());
})();

})();}else{(()=>{
'use strict';
// The offline file does not load this script or make any update requests.
(()=>{
 const current=document.documentElement.dataset.release;
 const check=async (initial=false)=>{
  if (!current || document.hidden || inFlight) return;
  inFlight=true;
  try{
   const response=await fetch('release.json?t='+Date.now(),{cache:'no-store',credentials:'same-origin'});
   if(!response.ok)return;
   const {release}=await response.json();
   if(!/^[0-9a-f]{16}$/.test(release)||release===current)return;
   const address=new URL(location.href);
   if(address.searchParams.get('rev')===release)return;
   address.searchParams.set('rev',release);
   const update=()=>location.replace(address.href);
   if((initial&&!touched)||(!document.querySelector('dialog[open]')&&/^(#(home|practice(\/.*)?)?)?$/.test(location.hash))){
    update();return;
   }
   if(document.getElementById('newRelease'))return;
   const link=document.createElement('button');
   link.id='newRelease';link.className='btn blue';link.textContent='题库有更新，点击刷新';
   link.addEventListener('click',()=>{address.hash=location.hash;update()});
   document.body.append(link);
  }catch{/* Keep the loaded lesson usable if the device goes offline. */}
  finally{inFlight=false}
 };
 let inFlight=false,touched=false;
 for(const event of ['pointerdown','keydown','hashchange']) window.addEventListener(event,()=>{touched=true},{once:true});
 window.addEventListener('pageshow',e=>check(!e.persisted));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 window.addEventListener('online',()=>check());
})();

})();}