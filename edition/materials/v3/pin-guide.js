// Pinning belongs to the browser. This guide only animates a demonstration.
const pinGuide=(()=>{
 const tr=trLevel, seenKey='wlsa-ap1-pin-guide-v1';
 const pin='<path d="m15 3 6 6-3 1-4 5-1 5-9-9 5-1 5-4 1-3ZM8.5 15.5 3 21"/>';
 function available(){
  return typeof embedded==='undefined' && /^https?:$/.test(location.protocol) &&
   typeof window.HTMLDialogElement?.prototype.showModal==='function' &&
   !navigator.standalone && !window.matchMedia('(display-mode: standalone)').matches &&
   !/MicroMessenger|FBAN|FBAV|Instagram|; wv\)/i.test(navigator.userAgent);
 }
 function button(){
  if(!available())return '';
  const label=tr('Pin this tab','固定标签页');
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
   tr('Drag the AP Physics 1 tab all the way left.','把 AP Physics 1 标签页拖到标签栏最左端。'),
   tr('Release when the tab shrinks to an icon.','标签页缩成图标时松手。')
  ]:[
   touch?tr('In the tab switcher, press and hold this tab.','在标签页总览中长按此页。'):
    tr('Right-click the AP Physics 1 tab.','右键点击 AP Physics 1 标签页。'),
   other?tr('Choose Pin Tab if available.','如果菜单里有「固定标签页」，点选它。'):
    tr(`Choose <strong>${action}</strong> from the menu.`,`在菜单里选择「<strong>${action}</strong>」。`)
  ];
  const icon='<img src="art/mark.svg" alt="">';
  const pageArt=`<div class="pg-paper"><span>AP Physics 1</span>${campus.plate(1)}</div>`;
  const badge=touch?`<i class="pg-badge">${campus.glyph(pin,18)}</i>`:'';
  const active=`<div class="pg-current">${icon}<span>AP Physics 1</span>${ic('X',14)}${badge}</div>`;
  const tabs=touch?`<div class="pg-card">${active}${pageArt}</div>`:
   `<div class="pg-browser"><div class="pg-strip"><span class="pg-other">${tr('Notes','笔记')}</span>${active}<span class="pg-plus">+</span></div>${pageArt}</div>`;
  const scene=dialog.querySelector('.pg-scene');
  scene.dataset.gesture=drag?'drag':touch?'hold':'click';
  scene.innerHTML=tabs+(drag?'':`<div class="pg-menu">${campus.glyph(pin,18)}${action}</div>`)+
   `<div class="pg-pointer">${touch?'':campus.glyph('<path fill="#112349" stroke="white" stroke-width="1.35" d="M2 2 21 14l-8 1-4 7Z"/>',29)}</div>`;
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
   <div class="pg-head"><h2 id="pg-title" tabindex="-1" autofocus>${tr('Pin AP Physics 1','固定 AP Physics 1')}</h2>
    <button class="pg-close" aria-label="${tr('Close','关闭')}">${ic('X',21)}</button></div>
   <div class="pg-stage"><div class="pg-scene" aria-hidden="true"></div></div>
   <div class="pg-tools">
    <select aria-label="${tr('Browser','浏览器')}">${Object.entries(choices).map(([key,name])=>`<option value="${key}">${name}</option>`).join('')}</select>
    <button class="pg-replay">${ic('RotateCcw',17)}${tr('Replay','重播')}</button>
   </div>
   <div id="pg-steps"></div>
   <button class="pg-done">${tr('Got it','知道了')}</button>
  </div>`;
  const select=dialog.querySelector('select');
  select.value=browser();
  const play=()=>draw(dialog,select.value);
  select.onchange=play;
  dialog.querySelector('.pg-replay').onclick=play;
  const close=()=>dialog.close();
  dialog.querySelector('.pg-close').onclick=dialog.querySelector('.pg-done').onclick=close;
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
  try{localStorage.setItem(seenKey,'1')}catch{}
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
   try{if(localStorage.getItem(seenKey))return}catch{return}
  }
  open();
 }
 return {button,open,welcome};
})();
