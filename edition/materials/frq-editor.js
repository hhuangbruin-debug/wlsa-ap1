// Rich responses are local to this browser. Legacy drafts are plain strings.
// Store only text and a small vocabulary of formatting, never student HTML.
const frqEditor=(()=>{
 const t=trLevel;
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const tags=new Set(['b','i','u','strong','em','sub','sup','div','p','blockquote','br']);
 const imageId=/^[a-f0-9-]{36}$/;
 function pack(node){
  if(node.nodeType===3)return node.data;
  const tag=node.localName;
  if(tag==='img'&&imageId.test(node.dataset.photo))return ['img',node.dataset.photo];
  let children=Array.from(node.childNodes,pack);
  if(tags.has(tag))return [tag,...children];
  // Some engines use styled spans instead of b, i or u.
  if(node.style?.fontWeight==='bold'||Number(node.style?.fontWeight)>=600)children=[['b',...children]];
  if(node.style?.fontStyle==='italic')children=[['i',...children]];
  if(node.style?.textDecorationLine.includes('underline'))children=[['u',...children]];
  return ['',...children]
 }
 const photoAlt=t('Attached work','作答图片');
 function format(item){
  if(typeof item==='string')return escape(item);
  if(!Array.isArray(item))return '';
  const [tag,...children]=item;
  if(tag==='img'&&imageId.test(children[0]))return '<img data-photo="'+children[0]+'" alt="'+photoAlt+'">';
  if(tag==='br')return '<br>';
  const content=children.map(format).join('');
  return tags.has(tag)?'<'+tag+'>'+content+'</'+tag+'>':content
 }
 function read(box){
  if(!box.childNodes)return box.value;
  const children=Array.from(box.childNodes,pack);
  return children.every(c=>typeof c==='string')?children.join(''):['',...children]
 }

 // Keep photos out of the localStorage quota used for progress and grades.
 // Re-encode a local image before storing it to strip file metadata.
 let database;
 function photo(key,data){
  database??=new Promise((resolve,reject)=>{
   const req=indexedDB.open('wlsa-ap1-frq-images',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('images');
   req.onsuccess=()=>resolve(req.result);
   req.onerror=()=>reject(req.error)
  });
  return database.then(db=>new Promise((resolve,reject)=>{
   const tx=db.transaction('images',data?'readwrite':'readonly'),store=tx.objectStore('images');
   const req=data?store.put(data,key):store.get(key);
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error)
  }))
 }
 async function restoreImages(root){
  for(const img of root.querySelectorAll('img[data-photo]:not([src])')){
   try{
    const src=await photo(img.dataset.photo);
    if(!/^data:image\/(webp|png|jpeg);base64,/.test(src))throw Error();
    img.src=src
   }catch{img.alt=t('Image unavailable in this browser','当前浏览器无法读取此图片')}
  }
 }
 async function attach(file,insert){
  if(!file)return;
  try{
   if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw Error();
   const bitmap=await createImageBitmap(file);
   const ratio=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(bitmap.width*ratio));
   canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
   canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
   bitmap.close();
   const key=crypto.randomUUID(),data=canvas.toDataURL('image/webp',.88);
   await photo(key,data);
   insert('insertHTML','<img data-photo="'+key+'" alt="'+photoAlt+'" src="'+data+'">')
  }catch{flash(t('Could not save the image locally. Check storage or try a PNG or JPEG.','图片未能保存在本机，请检查存储空间或改用 PNG、JPEG。'))}
 }
 const frqIcons={
  bold:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 3h6.6c3 0 4.7 1.3 4.7 3.7 0 1.4-.7 2.4-1.9 3 1.7.4 2.6 1.6 2.6 3.3 0 2.6-2 4-5.1 4H4zM7.2 5.5v3.1h3.1q1.8 0 1.8-1.6t-1.9-1.5zM7.2 11v3.5h3.5q2.1 0 2.1-1.8T10.6 11z"/>',
  italic:'<path stroke-linecap="butt" d="M9 3.6h7M4 16.4h7m1.5-12.8-5 12.8"/>',
  underline:'<path d="M5.5 3.5v6.8a4.5 4.5 0 0 0 9 0V3.5M3.6 17.5h12.8"/>',
  symbols:'<path stroke-width="1.8" d="M2.5 14v2.2h5v-1.6a6 6 0 1 1 5 0v1.6h5V14"/>',
  cut:'<g stroke-width="1.8"><circle cx="4.7" cy="15.6" r="2.8"/><circle cx="15.3" cy="15.6" r="2.8"/><path d="M6.6 13.6 16.2 1.4M13.4 13.6 3.8 1.4"/></g>',
  copy:'<path d="M5.5 4V2.5A1.5 1.5 0 0 1 7 1h9.5A1.5 1.5 0 0 1 18 2.5v11a1.5 1.5 0 0 1-1.5 1.5H15"/><rect x="2" y="4" width="12.5" height="15" rx="1.5"/><path d="M5 8h6.5M5 11.5h6.5M5 15h3"/>',
  paste:'<path d="M4.5 2.8H2.8Q1 2.8 1 4.6v10Q1 16 2.5 16h4M11 2.8h1.7q1.5 0 1.5 1.5v2M4.5 2.3h1.8a1.5 1.5 0 0 1 3 0H11V5H4.5z"/><rect x="6.5" y="6.5" width="12" height="12.5" rx="1.4"/><path d="M9.5 10h6m-6 3h6m-6 3h3"/>',
  undo:'<path d="M6.3 5 3 8.3l3.3 3.3M3 8.3h10.5a3.5 3.5 0 0 1 0 7H11"/>',
  redo:'<path d="M13.7 5 17 8.3l-3.3 3.3M17 8.3H6.5a3.5 3.5 0 0 0 0 7H9"/>',
  superscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 4.5a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  subscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 13.6a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  indent:'<path d="M1 5.5h7M5 2.5l3 3-3 3M12 1.5h7M12 5.5h7M12 9.5h7M1 14h18M1 18.5h18"/>',
  image:'<rect x="1.5" y="3.5" width="17" height="13" rx=".6"/><path fill="currentColor" stroke="none" d="m4 14 3.5-4.5 2.4 2.7 3.1-4.6 3.5 6.4z"/>'
 };
 function frqIcon(name){
  return `<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${frqIcons[name]}</svg>`
 }
 function openFrqSymbols(button,insert){
  const latin='áéíóúýÁÉÍÓÚÝàèìòùỳÀÈÌÒÙỲäëïöüÿÄËÏÖÜŸãñõÃÑÕâêîôûĀāĒēĪīŌōŪūÇçÅåÆæØøŒœß';
  const groups=[
   [t('Common','常用'),'°±×÷≈≠≤≥∞√πΔΩμθλ→↔'],
   [t('Currency','货币'),'₽$£€¥¢₹₩'],
   [t('Greek Alphabet','希腊字母'),'ΑαΒβΓγΔδΕεΖζΗηΘθΙιΚκΛλΜμΝνΞξΟοΠπΡρΣσςΤτΥυΦφΧχΨψΩωϵϑϕ'],
   [t('Latin','拉丁字母'),latin],
   [t('Mathematical','数学'),'°±∓−×÷⋅·∙√∛∞∝≈≃≅≡≠≤≥≪≫∑∏∫∂∇∆∠⊥∥⊗⊙←↑→↓↔↕↗↘⇒⇔∈∉∪∩∅½⅓⅔¼¾¹²³'],
   [t('Text','文字'),'¡¿§¶†‡•…–—‘’“”«»©®™']
  ];
  groups.unshift([t('All','全部'),[...new Set(latin+groups.map(g=>g[1]).join(''))].join('')]);
  const popup=document.createElement('dialog');
  popup.className='pt-symbols';
  popup.setAttribute('aria-labelledby','pt-symbols-title');
  popup.innerHTML=`<div class="pt-symbols-head"><h2 id="pt-symbols-title">${t('Special characters','特殊字符')}</h2>
   <button type="button" aria-label="${t('Close','关闭')}">${ic('X',20)}</button></div>
   <label><span>${t('Category','类别')}</span><select>${groups.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
   <div class="pt-symbols-list" role="group" aria-label="${t('Characters','字符')}"></div>`;
  const select=popup.querySelector('select'),list=popup.querySelector('.pt-symbols-list');
  function showGroup(){
   list.replaceChildren(...Array.from(groups[select.selectedIndex][1],(symbol,i)=>{
    const item=document.createElement('button');
    item.type='button';
    item.tabIndex=i?-1:0;
    item.textContent=symbol;
    return item
   }));
   list.scrollTop=0
  }
  showGroup();
  select.onchange=showGroup;
  popup.onkeydown=e=>{
   e.stopPropagation();
   if(e.target.parentNode!==list)return;
   const i=Array.prototype.indexOf.call(list.children,e.target),last=list.childElementCount-1;
   const next={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-10,ArrowDown:i+10,Home:0,End:last}[e.key];
   if(next===undefined)return;
   e.preventDefault();
   const item=list.children[next];
   if(item){
    e.target.tabIndex=-1;
    item.tabIndex=0;
    item.focus()
   }
  };
  popup.onclick=e=>{
   const item=e.target.closest('button');
   if(item)popup.close(item.parentNode===list?item.textContent:'');
   else if(e.target===popup){
    const r=popup.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
   }
  };
  function position(){
   const b=button.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
   const y=b.top-h>=8?b.top-h:b.bottom;
   popup.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left+18))+'px';
   popup.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'
  }
  popup.onclose=()=>{
   window.removeEventListener('resize',position);
   popup.remove();
   if(!button.isConnected)return;
   if(popup.returnValue)insert(popup.returnValue);
   else button.focus({preventScroll:true})
  };
  document.body.append(popup);
  popup.showModal();
  position();
  window.addEventListener('resize',position)
 }
 const groups=[
  [['bold','Bold (Ctrl+B)','粗体 (Ctrl+B)'],['italic','Italic (Ctrl+I)','斜体 (Ctrl+I)'],['underline','Underline (Ctrl+U)','下划线 (Ctrl+U)']],
  [['symbols','Special characters','特殊字符']],
  [['cut','Cut (Ctrl+X)','剪切 (Ctrl+X)'],['copy','Copy (Ctrl+C)','复制 (Ctrl+C)'],['paste','Paste (Ctrl+V)','粘贴 (Ctrl+V)']],
  [['undo','Undo (Ctrl+Z)','撤销 (Ctrl+Z)'],['redo','Redo (Ctrl+Y)','重做 (Ctrl+Y)']],
  [['superscript','Superscript','上标'],['subscript','Subscript','下标']],
  [['indent','Indent','增加缩进'],['image','Image Upload','插入本机图片']]
 ];
 const toggles=['bold','italic','underline','superscript','subscript'];
 function control([key,en,zh]){
  const label=t(en,zh);
  return `<button type="button" data-edit="${key}" title="${label}" aria-label="${label}" aria-controls="ptDraft"
   ${toggles.includes(key)?'aria-pressed="false"':''} ${key==='symbols'?'aria-haspopup="dialog"':''}
   ${key==='undo'||key==='redo'?'disabled':''}>${frqIcon(key)}</button>`
 }
 function view(draft){
  const label=t('Enter your response to the question here','在这里输入你的答案');
  return `<div class="pt-writing">
   <p class="pt-handwrite"><span>${t('Note','注意')}</span>${t('On your AP Exam, you will handwrite your responses to free-response questions in a test booklet','AP 考试时，自由回答题须在答题册上手写作答。')}</p>
   <div class="pt-format" role="toolbar" aria-label="${t('Response formatting','答案格式')}">
    ${groups.map(g=>'<div>'+g.map(control).join('')+'</div>').join('')}
   </div>
   <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif">
   <div id="ptDraft" role="textbox" contenteditable="true" spellcheck="false" aria-multiline="true" aria-label="${label}" aria-describedby="ptDraftHelp">${format(draft)}</div>
   <span hidden id="ptDraftHelp">${t('Responses and attached images are saved only in this browser.','作答内容和图片只保存在当前浏览器。')}</span>
  </div>`
 }
 // Use the browser's native editing history for typing, formatting and inserts.
 // Keep the selection when opening the symbol dialog or file picker.
 function mount(root){
  restoreImages(root);
  const box=root.querySelector('#ptDraft');
  if(!box||box.dataset.ready)return;
  box.dataset.ready='true';
  const toolbar=root.querySelector('.pt-format'),picker=root.querySelector('.pt-writing input[type=file]');
  let saved;
  function update(){
   const sel=window.getSelection();
   if(!sel.rangeCount||!box.contains(sel.anchorNode)||!box.contains(sel.focusNode))return;
   saved=sel.getRangeAt(0).cloneRange();
   for(const b of toolbar.querySelectorAll('[aria-pressed]')){
    b.setAttribute('aria-pressed',String(document.queryCommandState(b.dataset.edit)))
   }
   for(const name of ['undo','redo']){
    toolbar.querySelector('[data-edit='+name+']').disabled=!document.queryCommandEnabled(name)
   }
  }
  function apply(command,value){
   if(!box.isConnected)return;
   // Replacing a live range can clear the next character's typing style.
   if(document.activeElement!==box){
    const range=saved;
    box.focus({preventScroll:true});
    if(range&&box.contains(range.commonAncestorContainer)){
     const sel=window.getSelection();
     sel.removeAllRanges();
     sel.addRange(range)
    }
   }
   const ok=document.execCommand(command,false,value);
   update();
   return ok
  }
  toolbar.addEventListener('mousedown',e=>e.preventDefault());
  toolbar.addEventListener('click',async e=>{
   const b=e.target.closest('[data-edit]');
   if(!b||b.disabled)return;
   const command=b.dataset.edit;
   if(command==='symbols')return openFrqSymbols(b,s=>apply('insertText',s));
   if(command==='image')return picker.click();
   if(command==='paste'){
    try{apply('insertText',await navigator.clipboard.readText())}
    catch{box.focus();flash(t('Press Ctrl+V or ⌘V to paste.','按 Ctrl+V 或 ⌘V 粘贴。'))}
    return
   }
   if((command==='cut'||command==='copy')&&!saved?.toString()&&!saved?.cloneContents().querySelector('img')){
    flash(t('Select part of your response first.','请先选中作答内容。'));
    return
   }
   if(!apply(e.shiftKey&&command==='indent'?'outdent':command)&&['cut','copy'].includes(command)){
    flash(t('Use your keyboard shortcut to cut or copy.','请用键盘快捷键剪切或复制。'))
   }
  });
  picker.addEventListener('change',()=>{
   attach(picker.files[0],apply);
   picker.value=''
  });
  box.addEventListener('paste',e=>{
   e.preventDefault();
   update();
   const data=e.clipboardData;
   if(data.files.length)attach(data.files[0],apply);
   else apply('insertText',data.getData('text/plain'))
  });
  // Do not import links, styles or markup from another page.
  box.addEventListener('drop',e=>{
   e.preventDefault();
   if(e.dataTransfer.files.length)attach(e.dataTransfer.files[0],apply);
   else apply('insertText',e.dataTransfer.getData('text/plain'))
  });
  box.addEventListener('keydown',e=>{
   if(e.isComposing)return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){
    e.preventDefault();apply('redo')
   }
  });
  for(const event of ['focus','keyup','pointerup','input'])box.addEventListener(event,update);
  box.addEventListener('blur',update);
  box.frqUpdate=update
 }
 document.addEventListener('selectionchange',()=>{
  const box=document.activeElement;
  if(box?.id==='ptDraft')box.frqUpdate?.()
 });
 return {view,read,format,mount,restoreImages}
})();
