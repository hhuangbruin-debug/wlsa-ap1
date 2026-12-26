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
 const ui=(en,zh)=>browserEnglish?en:zh;
 function chromeMenu(){
  // macOS Chrome, one tab. Keep separators and unavailable commands in place.
  const groups=[
   [ui('New Tab to the Right','在右侧新建标签页'),ui('Add Tab to New Split View','将标签页添加到新的分屏视图'),
    ui('Add Tab to New Group','将标签页添加到新组'),ui('Move Tab to New Window','将标签页移至新窗口')],
   [ui('Reload','重新加载'),ui('Duplicate','复制'),ui('Pin','固定'),ui('Mute Site','将此网站静音')],
   [ui('Add Tab to Reading List','将标签页添加到阅读清单'),ui('Send to Your Device','发送到您的设备')],
   [ui('Show Tabs Vertically','垂直显示标签页')],
   [ui('Close','关闭'),ui('Close Other Tabs','关闭其他标签页'),ui('Close Tabs to the Right','关闭右侧的标签页')]
  ];
  return '<div class="pg-menu pg-chrome-menu">'+groups.map((rows,g)=>rows.map((label,i)=>{
   const cls=g===1&&i===2?'pg-target':(g===0&&i===3)||(g===4&&i>0)?'pg-disabled':'';
   return `<span class="${cls}">${label}</span>`;
  }).join('')).join('<i></i>')+'</div>';
 }
 function desktopMenu(kind,action){
  const reload=ui('Reload tab','重新加载标签页'),mute=ui('Mute tab','静音标签页');
  const duplicate=ui('Duplicate tab','复制标签页'),close=ui('Close tab','关闭标签页');
  const groups=kind==='firefox'?[
   [ui('New Tab to Right','在右侧新建标签页'),ui('Add Tab to Group','添加到标签组')],
   [ui('Reload Tab','重新加载标签页'),ui('Mute Tab','静音标签页'),action,ui('Unload Tab','卸载标签页'),ui('Duplicate Tab','复制标签页')],
   [ui('Bookmark Tab','将标签页加入书签'),ui('Move Tab','移动标签页'),ui('Select All Tabs','选择所有标签页')],
   [ui('Close Tab','关闭标签页'),ui('Close Multiple Tabs','关闭多个标签页'),ui('Reopen Closed Tab','恢复关闭的标签页')]
  ]:[
   [ui('New tab to the right','在右侧新建标签页'),reload,duplicate],
   [mute,action,ui('Add tab to new group','将标签页添加到新组'),ui('Move tab to','将标签页移至')],
   [ui('Refresh all tabs','刷新所有标签页'),ui('Add all tabs to favorites','将所有标签页添加到收藏夹')],
   [close,ui('Close other tabs','关闭其他标签页'),ui('Close tabs to the right','关闭右侧的标签页')]
  ];
  return '<div class="pg-menu pg-desktop-menu">'+groups.map(group=>group.map(label=>
   `<span class="${label===action?'pg-target':''}">${label}</span>`).join('')).join('<i></i>')+'</div>';
 }
 function safariWindow(lights,active,notes){
  const glyph=path=>campus.glyph('<path d="'+path+'"/>',18);
  const sidebar=glyph('M3 4H21V20H3Z M9 4V20 M5 8H7 M5 12H7');
  const share=glyph('M8 9H4V21H20V9H16 M12 15V2 M7 7L12 2L17 7');
  const overview=glyph('M8 8H21V21H8Z M5 16H3V3H16V5');
  const arrows=glyph('M15 5L8 12L15 19')+glyph('M9 5L16 12L9 19');
  return `<div class="pg-bar">${lights}<div>${sidebar}⌄</div><div>${arrows}</div>
   <div class="pg-url">${glyph('M4 4H20V14H4Z M4 18H15 M4 22H11')}<span></span>↻</div>
   <div>${share}＋${overview}</div></div>
   <div class="pg-favorites">${sidebar}<span>Apple</span><span>iCloud</span><span>Google</span><span>Bing</span><span>Wikipedia</span></div>
   <div class="pg-strip"><div class="pg-other"><b>W</b><b>D</b><b>G</b><span>${notes}</span></div>${active}</div>`;
 }
 function draw(dialog,kind){
  const chrome=kind==='chrome';
  const drag=kind==='safari', touch=kind.endsWith('Touch'), other=kind.startsWith('other');
  const action=chrome?ui('Pin','固定'):kind==='edge'||kind==='chromeTouch'?ui('Pin tab','固定标签页'):ui('Pin Tab','固定标签页');
  const steps=drag?[
   tr('Drag the tab to the far left','把标签页拖到最左边'),
   tr('Release when it shrinks to an icon','缩成图标后松手')
  ]:[
   touch?tr('In tab view, hold AP Physics 1','在标签页总览中长按本站卡片'):
    tr('Right-click the AP Physics 1 tab','右键点击顶部的 AP Physics 1 标签页'),
   other?tr('Choose Pin Tab if available','如有「固定标签页」，点选它'):
    tr(`Choose “${action}”`,`选择「${action}」`)
  ];
  const icon='<img src="art/mark.svg" alt="">';
  const pageArt=`<div class="pg-paper"><span>AP Physics 1</span>${campus.plate(1)}</div>`;
  const badge=touch?`<i class="pg-badge">${campus.glyph(pin,18)}</i>`:'';
  const active=`<div class="pg-current">${icon}<span>AP Physics 1</span>${ic('X',14)}${badge}</div>`;
  const notes=ui('Notes','笔记');
  const lights='<div class="pg-lights"></div>';
  const bar=`<div class="pg-bar"><span>←　→　↻</span><div class="pg-url"><span></span>${chrome?'☆':'↻'}</div>${chrome?'◉　⋮':kind==='firefox'?'☆　☰':'☆　⋯'}</div>`;
  const strip=`<div class="pg-strip">${!drag&&/Mac/.test(navigator.platform)?lights:''}${chrome?'<span class="pg-search-tabs">⌄</span>':`<span class="pg-other">${notes}</span>`}${active}<span class="pg-plus">+</span></div>`;
  const tabs=touch?`<div class="pg-overview"><div class="pg-mobile-bar">${kind==='safariTouch'?ui('Edit','编辑'):'＋'}<span>${ui('2 Tabs','2 个标签页')}</span>${kind==='safariTouch'?ui('Done','完成'):'⋮'}</div>
    <div class="pg-card">${active}${pageArt}</div><div class="pg-note">${notes}　×</div></div>`:
   `<div class="pg-browser">${drag?safariWindow(lights,active,notes):strip+bar}${pageArt}<div class="pg-lines"></div></div>`;
  const scene=dialog.querySelector('.pg-scene');
  scene.dataset.gesture=drag?'drag':touch?'hold':'click';
  scene.dataset.browser=kind;
  scene.innerHTML=tabs+(drag?'':chrome?chromeMenu():kind==='edge'||kind==='firefox'?desktopMenu(kind,action):`<div class="pg-menu"><span>${ui('Duplicate','复制标签页')}</span><div>${campus.glyph(pin,18)}${action}</div><span>${ui('Close tab','关闭标签页')}</span></div>`)+
   `<div class="pg-pointer">${touch?'':campus.glyph('<path fill="#112349" stroke="white" stroke-width="1.35" d="M2 2 21 14l-8 1-4 7Z"/>',29)}</div>`;
  if(!touch)scene.querySelector('.pg-url span').textContent=location.host;
  if(drag)scene.querySelector('.pg-current span').textContent=ui('Overview','复习总览')+' · AP Physics 1';
  dialog.querySelector('#pg-steps').innerHTML=steps.map(step=>`<span>${step}</span>`).join('');

 }
 function open(reminder=false){
  if(page!=='home'||dlg.open||$('.course-picker-list[open]'))return;
  const previous=$('.pin-guide[open]');
  if(previous){
   if(reminder||!previous.classList.contains('pg-intro'))return;
   previous.close();
   previous.remove();
  }
  const dialog=document.createElement('dialog');
  dialog.className='pin-guide';
  dialog.setAttribute('aria-labelledby','pg-title');
  dialog.setAttribute('aria-describedby','pg-steps');
  dialog.innerHTML=`<div class="pg-body">
   <h2 id="pg-title" tabindex="-1" autofocus>${tr('Pin your website','置顶你的网站')}</h2>
   <div class="pg-stage"><div class="pg-scene" aria-hidden="true"></div></div>
   <div id="pg-steps"></div>
   <div class="pg-actions"><button class="pg-later">${tr('Maybe later','稍后再说')}</button>
    <button class="pg-done">${tr('I’ve pinned it','我已置顶')}</button></div>
  </div>`;
  const close=()=>dialog.close();
  dialog.querySelector('.pg-later').onclick=close;
  dialog.querySelector('.pg-done').onclick=()=>{
   try{localStorage.setItem(seenKey,'pinned')}catch{}
   close();
  };
  dialog.onclick=e=>{if(e.target===dialog)close()};
  const dismiss=e=>{
   if(e.type==='keydown'){
    if(e.key==='Escape'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))close();
   }else if(!dialog.contains(e.target)&&!e.target.closest('.pin-launch'))close();
  };
  // Only a deliberate replay is modal. The introductory reminder must not
  // swallow site shortcuts, even when focus is on one of its buttons.
  if(!reminder)dialog.onkeydown=e=>e.stopPropagation();
  dialog.onclose=()=>{
   window.removeEventListener('hashchange',close);
   document.removeEventListener('pointerdown',dismiss,true);
   document.removeEventListener('click',dismiss,true);
   document.removeEventListener('keydown',dismiss,true);
   dialog.remove();
  };
  draw(dialog,browser());
  document.body.append(dialog);
  if(reminder){
   // The automatic reminder must leave the course switcher and navigation usable.
   dialog.classList.add('pg-intro');
   dialog.show();
   document.addEventListener('pointerdown',dismiss,true);
   document.addEventListener('click',dismiss,true);
   document.addEventListener('keydown',dismiss,true);
  }else dialog.showModal();
  window.addEventListener('hashchange',close);
  // A dismissal defers the next reminder for a week. Confirmation is permanent on this device.
  try{if(localStorage.getItem(seenKey)!=='pinned')localStorage.setItem(seenKey,String(Date.now()+7*86400000))}catch{}
 }
 function welcome(){
  // Only on initial overview loads, never on a return from a lesson or a timed exam.
  if(page!=='home'||!available()||finalExam?.blocksAI()||mockExam?.blocksAI())return;
  const url=new URL(location.href);
  const demo=url.searchParams.get('pin')==='1';
  if(demo){
   // A shared demo link should not keep reopening on reload or language changes.
   url.searchParams.delete('pin');
   try{history.replaceState(history.state,'',url)}catch{}
  }else{
   try{
    const reminder=localStorage.getItem(seenKey);
    if(reminder==='pinned'||Number(reminder)>Date.now())return;
   }catch{return}
  }
  open(!demo);
 }
 return {button,open,welcome};
})();
