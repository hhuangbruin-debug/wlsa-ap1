// Pinning belongs to the browser. This guide only animates a demonstration.
const pinGuide=(()=>{
 const tr=trLevel, seenKey='wlsa-ap1-pin-guide-v2';
 const pin='<path d="m15 3 6 6-3 1-4 5-1 5-9-9 5-1 5-4 1-3ZM8.5 15.5 3 21"/>';
 function available(){
  return typeof embedded==='undefined' && /^https?:$/.test(location.protocol) &&
   typeof window.HTMLDialogElement?.prototype.showModal==='function' &&
   !navigator.standalone && !window.matchMedia('(display-mode: standalone)').matches &&
   !/MicroMessenger|FBAN|FBAV|Instagram|; wv\)/i.test(navigator.userAgent);
 }
 function button(){
  if(!available())return '';
  const label=tr('Pin website','置顶网站');
  return `<button class="pin-launch" data-do="pin-guide" aria-haspopup="dialog" aria-label="${label}" title="${label}">${campus.glyph(pin,18)}<span>${label}</span></button>`;
 }
 function browser(){
  const ua=navigator.userAgent;
  const touch=/Android|iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const safari=/Version\/.*Safari\//.test(ua)&&!/Chrome|CriOS|Edg|FxiOS|OPR/.test(ua);
  if(safari)return touch?'safariTouch':'safari';
  if(touch)return /CriOS|Chrome\//.test(ua)&&!/Edg|SamsungBrowser|OPR/.test(ua)?'chromeTouch':'otherTouch';
  if(/Edg\//.test(ua))return 'edge';
  if(/Firefox\//.test(ua))return 'firefox';
  return /Chrome\//.test(ua)&&!/OPR/.test(ua)?'chrome':'other';
 }
 const choices={
  chrome:'Chrome',safari:'Safari · Mac',edge:'Edge',firefox:'Firefox',
  safariTouch:tr('Safari · Mobile','Safari · 移动端'),chromeTouch:tr('Chrome · Mobile','Chrome · 移动端'),
  other:tr('Other browser','其他浏览器'),otherTouch:tr('Other · Mobile','其他移动浏览器')
 };
 function draw(dialog,kind){
  const drag=kind==='safari', touch=kind.endsWith('Touch'), other=kind.startsWith('other');
  const action=kind==='chrome'?tr('Pin','固定'):tr('Pin Tab','固定标签页');
  const steps=drag?[
   tr('Drag the AP Physics 1 tab to the far left.','按住上方的 AP Physics 1 标签页，拖到标签栏最左边。'),
   tr('Let go when you see just the blue icon.','等标签页缩成蓝色图标，再松手。')
  ]:[
   touch?tr('Open the tab overview. Press and hold AP Physics 1.','打开标签页总览，长按 AP Physics 1 卡片。'):
    tr('Right-click the AP Physics 1 tab at the top.','右键点击浏览器顶部的 AP Physics 1 标签页。'),
   other?tr('Choose Pin Tab if available.','如果菜单里有「固定标签页」，点选它。'):
    tr(`Choose <strong>${action}</strong> in the menu.`,`在菜单里点「<strong>${action}</strong>」。`)
  ];
  dialog.querySelector('.pg-benefit').textContent=touch?
   tr('Next time, find AP Physics 1 in your pinned tabs.','下次打开标签页总览，就能在置顶区找到 AP Physics 1。'):
   tr('Next time, click the blue atom at the left of your tab bar.','下次点标签栏左侧的蓝色原子图标，就能回来复习。');
  const icon='<img src="art/mark.svg" alt="">';
  const pageArt=`<div class="pg-paper"><span>AP Physics 1</span>${campus.plate(1)}</div>`;
  const badge=touch?`<i class="pg-badge">${campus.glyph(pin,18)}</i>`:'';
  const active=`<div class="pg-current">${icon}<span>AP Physics 1</span>${ic('X',14)}${badge}</div>`;
  const notes=tr('Notes','笔记');
  const lights='<div class="pg-lights"></div>';
  const bar=`<div class="pg-bar">${drag?lights:''}<span>‹　›</span><div class="pg-url"><span></span>↻</div>${drag?'＋　▢':'☆　⋮'}</div>`;
  const strip=`<div class="pg-strip">${!drag&&/Mac/.test(navigator.platform)?lights:''}<span class="pg-other">${notes}</span>${active}<span class="pg-plus">+</span></div>`;
  const tabs=touch?`<div class="pg-overview"><div class="pg-mobile-bar">${kind==='safariTouch'?tr('Edit','编辑'):'＋'}<span>${tr('2 Tabs','2 个标签页')}</span>${kind==='safariTouch'?tr('Done','完成'):'⋮'}</div>
    <div class="pg-card">${active}${pageArt}</div><div class="pg-note">${notes}　×</div></div>`:
   `<div class="pg-browser">${drag?bar+strip:strip+bar}${pageArt}<div class="pg-lines"></div></div>`;
  const scene=dialog.querySelector('.pg-scene');
  scene.dataset.gesture=drag?'drag':touch?'hold':'click';
  scene.dataset.browser=kind;
  scene.innerHTML=tabs+(drag?'':`<div class="pg-menu"><span>${tr('Duplicate','复制标签页')}</span><div>${campus.glyph(pin,18)}${action}</div><span>${tr('Close tab','关闭标签页')}</span></div>`)+
   `<div class="pg-pointer">${touch?'':campus.glyph('<path fill="#112349" stroke="white" stroke-width="1.35" d="M2 2 21 14l-8 1-4 7Z"/>',29)}</div>`;
  if(!touch)scene.querySelector('.pg-url span').textContent=location.host;
  dialog.querySelector('#pg-steps').innerHTML=`<ol>${steps.map(step=>`<li><span>${step}</span></li>`).join('')}</ol>`+
   (drag?`<p>${tr('No tab bar? Press ⌘T to open another tab.','看不到标签栏？按 ⌘T 多开一个标签页。')}</p>`:'');
 }
 function open(){
  if(page!=='home'||dlg.open||$('.pin-guide[open]'))return;
  const dialog=document.createElement('dialog');
  dialog.className='pin-guide';
  dialog.setAttribute('aria-labelledby','pg-title');
  dialog.setAttribute('aria-describedby','pg-steps');
  dialog.innerHTML=`<div class="pg-body">
   <div class="pg-head"><h2 id="pg-title" tabindex="-1" autofocus>${tr('Pin website','置顶网站')}</h2>
    <button class="pg-close" aria-label="${tr('Close','关闭')}">${ic('X',21)}</button></div>
   <p class="pg-benefit"></p>
   <div class="pg-stage"><div class="pg-scene" aria-hidden="true"></div></div>
   <div class="pg-tools">
    <select aria-label="${tr('Browser','浏览器')}">${Object.entries(choices).map(([key,name])=>`<option value="${key}">${name}</option>`).join('')}</select>
    <button class="pg-pause"></button><button class="pg-replay">${ic('RotateCcw',17)}${tr('Replay','重播')}</button>
   </div>
   <div id="pg-steps"></div>
   <div class="pg-actions"><button class="pg-later">${tr('Maybe later','稍后再说')}</button>
    <button class="pg-done">${tr('I’ve pinned it','我已置顶')}</button></div>
  </div>`;
  const select=dialog.querySelector('select');
  select.value=browser();
  const pause=dialog.querySelector('.pg-pause');
  function setPaused(paused){
   dialog.classList.toggle('pg-paused',paused);
   pause.textContent=paused?tr('Resume','继续'):tr('Pause','暂停');
  }
  pause.onclick=()=>setPaused(!dialog.classList.contains('pg-paused'));
  const play=()=>{
   setPaused(false);
   draw(dialog,select.value);
  };
  select.onchange=play;
  dialog.querySelector('.pg-replay').onclick=play;
  const close=()=>dialog.close();
  dialog.querySelector('.pg-close').onclick=dialog.querySelector('.pg-later').onclick=close;
  dialog.querySelector('.pg-done').onclick=()=>{
   try{localStorage.setItem(seenKey,'pinned')}catch{}
   close();
  };
  dialog.onclick=e=>{if(e.target===dialog)close()};
  dialog.onkeydown=e=>e.stopPropagation();
  dialog.onclose=()=>{
   window.removeEventListener('hashchange',close);
   dialog.remove();
  };
  play();
  document.body.append(dialog);
  dialog.showModal();
  window.addEventListener('hashchange',close);
  // A dismissal defers the next reminder for a week. Confirmation is permanent on this device.
  try{if(localStorage.getItem(seenKey)!=='pinned')localStorage.setItem(seenKey,String(Date.now()+7*86400000))}catch{}
 }
 function welcome(){
  // Only on initial overview loads, never on a return from a lesson or a timed exam.
  if(page!=='home'||!available()||finalExam?.blocksAI()||mockExam?.blocksAI())return;
  const url=new URL(location.href);
  if(url.searchParams.get('pin')==='1'){
   // A shared demo link should not keep reopening on reload or language changes.
   url.searchParams.delete('pin');
   try{history.replaceState(history.state,'',url)}catch{}
  }else{
   try{
    const reminder=localStorage.getItem(seenKey);
    if(reminder==='pinned'||Number(reminder)>Date.now())return;
   }catch{return}
  }
  open();
 }
 return {button,open,welcome};
})();
