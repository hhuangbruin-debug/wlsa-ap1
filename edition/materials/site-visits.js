// Only installed by the production packaging step. Keep the paper, item,
// search and attempt identifiers out of Analytics, even on direct entry.
(()=>{
  if(location.origin!=='https://wlsa-ap1.vercel.app'||navigator.globalPrivacyControl||
     navigator.doNotTrack==='1'||window.va)return;
  const sections=new Set(['concepts','revision','formulas','models','practice','mock','guide','dashboard','saved','ai']);
  function section(){
    if(location.pathname.startsWith('/classic/'))return '/classic';
    const page=location.hash.slice(1).split('/')[0];
    if(!page||page==='home')return '/';
    if(sections.has(page))return '/'+page;
    if(/^[tu]\d+$/.test(page))return '/concepts';
    if(/^m\d+$/.test(page))return '/models';
    return null;
  }
  window.va=(...args)=>(window.vaq=window.vaq||[]).push(args);
  window.va('beforeSend',event=>{
    if(event.type!=='pageview')return null;
    const path=new URL(event.url).pathname;
    return {type:'pageview',url:location.origin+path};
  });
  let previous;
  function view(){
    const path=section();
    if(!path||path===previous||document.visibilityState==='hidden')return;
    previous=path;
    window.va('pageview',{path,route:path});
  }
  const script=document.createElement('script');
  script.src='/_vercel/insights/script.js';
  script.dataset.disableAutoTrack='1';
  script.referrerPolicy='origin';
  script.async=true;
  script.onerror=()=>{
    window.removeEventListener('hashchange',view);
    document.removeEventListener('visibilitychange',view);
  };
  document.head.append(script);
  window.addEventListener('hashchange',view);
  document.addEventListener('visibilitychange',view);
  view();
})();
