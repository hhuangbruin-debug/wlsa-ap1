// Rich responses are local to this browser. Legacy drafts are plain strings.
// Store only text and a small vocabulary of formatting, never student HTML.
const frqEditor=(()=>{
 // Cache successful markup only. Each editor still creates its own DOM.
 const formulas=new Map();
 function renderMath(tex,options){
  const key=JSON.stringify([tex,options]);
  if(formulas.has(key))return formulas.get(key);
  const html=katex.renderToString(tex,options);
  if(key.length+html.length<=32768){
   if(formulas.size>=128)formulas.delete(formulas.keys().next().value);
   formulas.set(key,html);
  }
  return html;
 }
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const attribute=s=>escape(s).replaceAll('"','&quot;').replaceAll("'",'&#39;');
 const tags=new Set(['b','i','u','strong','em','sub','sup','div','p','blockquote','br']);
 const imageId=/^[a-f0-9-]{36}$/;
 function pack(node){
  if(node.nodeType===3)return node.data;
  const tag=node.localName;
  if(tag==='img'&&imageId.test(node.dataset.photo))return ['img',node.dataset.photo];
  if(tag==='span'&&node.classList.contains('pt-equation')&&typeof node.dataset.latex==='string')return ['math',node.dataset.latex];
  let children=Array.from(node.childNodes,pack);
  if(tags.has(tag))return [tag,...children];
  // Some engines use styled spans instead of b, i or u.
  if(node.style?.fontWeight==='bold'||Number(node.style?.fontWeight)>=600)children=[['b',...children]];
  if(node.style?.fontStyle==='italic')children=[['i',...children]];
  if(node.style?.textDecorationLine.includes('underline'))children=[['u',...children]];
  return ['',...children]
 }
 const photoAlt='Attached work';
 function format(item){
  if(typeof item==='string')return escape(item);
  if(!Array.isArray(item))return '';
  const [tag,...children]=item;
  if(tag==='img'&&imageId.test(children[0]))return '<img data-photo="'+children[0]+'" alt="'+photoAlt+'">';
  if(tag==='math'&&typeof children[0]==='string'){
   const tex=children[0];
   let rendered=escape(tex);
   const multiStart=String.raw`\begin{array}{l}`,multiEnd=String.raw`\end{array}`;
   let displayTex=tex;
   if(tex.startsWith(multiStart)&&tex.endsWith(multiEnd)){
    const body=tex.slice(multiStart.length,-multiEnd.length);
    displayTex=body.includes(String.raw`\begin{`)?String.raw`\def\arraystretch{1.8}`+tex:
     String.raw`\begin{aligned}&`+body.replaceAll(String.raw`\\`,String.raw`\\&`)+String.raw`\end{aligned}`
   }
   try{if(window.katex)rendered=renderMath(String.raw`\displaystyle `+displayTex,{throwOnError:true,output:'htmlAndMathml',trust:false,strict:'ignore',maxExpand:1000})}catch{}
   return '<span class="pt-equation'+(tex.startsWith(String.raw`\begin{array}{l}`)?' pt-equation-multiline':'')+'" data-latex="'+attribute(tex)+'" contenteditable="false" tabindex="0" title="Double-click or press Enter to edit equation" aria-label="Equation: '+attribute(tex)+'">'+rendered+'</span>'
  }
  if(tag==='br')return '<br>';
  const content=children.map(format).join('');
  return tags.has(tag)?'<'+tag+'>'+content+'</'+tag+'>':content
 }
 function read(box){
  if(!box.childNodes)return box.value;
  const children=Array.from(box.childNodes,pack);
  return children.every(c=>typeof c==='string')?children.join(''):['',...children]
 }
 function plain(item){
  if(typeof item==='string')return item;
  if(!Array.isArray(item))return '';
  const [tag,...children]=item;
  if(tag==='math')return '$'+String(children[0]||'')+'$';
  if(tag==='img')return '[Attached work]';
  if(tag==='br')return '\n';
  return children.map(plain).join('')+(['div','p','blockquote'].includes(tag)?'\n':'')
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
   }catch{img.alt='Image unavailable in this browser'}
  }
 }
 let pending=0;
 async function attach(file,insert){
  if(!file)return;
  pending++;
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
  }catch{flash('Could not save the image locally. Check storage or try a PNG or JPEG.')}finally{pending--}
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
   ['Common','°±×÷≈≠≤≥∞√πΔΩμθλ→↔'],
   ['Currency','₽$£€¥¢₹₩'],
   ['Greek Alphabet','ΑαΒβΓγΔδΕεΖζΗηΘθΙιΚκΛλΜμΝνΞξΟοΠπΡρΣσςΤτΥυΦφΧχΨψΩωϵϑϕ'],
   ['Latin',latin],
   ['Mathematical','°±∓−×÷⋅·∙√∛∞∝≈≃≅≡≠≤≥≪≫∑∏∫∂∇∆∠⊥∥⊗⊙←↑→↓↔↕↗↘⇒⇔∈∉∪∩∅½⅓⅔¼¾¹²³'],
   ['Text','¡¿§¶†‡•…–—‘’“”«»©®™']
  ];
  groups.unshift(['All',[...new Set(latin+groups.map(g=>g[1]).join(''))].join('')]);
  const popup=document.createElement('dialog');
  popup.className='pt-symbols';
  popup.setAttribute('aria-labelledby','pt-symbols-title');
  popup.innerHTML=`<div class="pt-symbols-head"><h2 id="pt-symbols-title">Special characters</h2>
   <button type="button" aria-label="Close">${ic('X',20)}</button></div>
   <label><span>Category</span><select>${groups.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
   <div class="pt-symbols-list" role="group" aria-label="Characters"></div>`;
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
 // Only written responses need MathLive. The offline package already loads it locally.
 let editorLoad;
 function loadEditor(){
  if(window.MathfieldElement||customElements.get('math-field')||typeof embedded!=='undefined')return;
  if(!editorLoad)editorLoad=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src='mathlive.js?v='+release;
   script.onload=script.onerror=()=>{editorLoad=null;script.remove();resolve()};
   document.head.append(script);
  });
  return editorLoad;
 }
 async function openFrqEquation(button,insert,existing){
  if(button.hasAttribute('aria-busy'))return;
  const loading=loadEditor();
  if(loading){
   button.setAttribute('aria-busy','true');
   flash('Loading the formula editor…');
   await loading;
   button.removeAttribute('aria-busy');
   if(!button.isConnected||document.querySelector('dialog[open]'))return;
  }
  const Mathfield=window.MathfieldElement||customElements.get('math-field');
  if(!Mathfield)return flash('The formula editor did not load. Try again.');
  Mathfield.fontsDirectory=location.protocol==='file:'?null:new URL('mathlive-fonts/',document.baseURI).href;
  Mathfield.soundsDirectory=null;
  const displayPrefix=String.raw`\displaylines{`,arrayPrefix=String.raw`\begin{array}{l}`,arraySuffix=String.raw`\end{array}`;
  const editableValue=source=>displayPrefix+(source.startsWith(arrayPrefix)&&source.endsWith(arraySuffix)?source.slice(arrayPrefix.length,-arraySuffix.length):source)+'}';
  const sourceValue=value=>{
   const body=(value.startsWith(displayPrefix)&&value.endsWith('}')?value.slice(displayPrefix.length,-1):value).trim().replace(/(?:\\\\\s*)+$/,'').trim();
   return body.includes(String.raw`\\`)?arrayPrefix+body+arraySuffix:body
  };
  const popup=document.createElement('dialog');
  popup.className='pt-equation-dialog';
  popup.setAttribute('aria-label',existing?'Edit equation':'Insert equation');
  popup.innerHTML=`<div class="pt-equation-head"><h2>${existing?'Edit equation':'Equation'}</h2><button type="button" data-close aria-label="Close">${ic('X',20)}</button></div>
   <div class="pt-equation-stage"><label for="ptEquationField">Your formula</label><math-field id="ptEquationField" math-virtual-keyboard-policy="manual" aria-label="Edit formula visually"></math-field>
    <p>Press Enter for a new line. Tab moves between empty boxes. <button type="button" data-new-line>Add line</button> <button type="button" data-keyboard>More keys</button></p></div>
   <div class="pt-equation-tabs" role="tablist" aria-label="Formula tools"><button type="button" role="tab" data-eq-tab="build" aria-selected="true">Build a formula</button><button type="button" role="tab" data-eq-tab="formulas" aria-selected="false">AP Physics 1 formulas</button></div>
   <div class="pt-equation-panel" data-eq-panel="build" role="tabpanel"></div>
   <div class="pt-equation-panel" data-eq-panel="formulas" role="tabpanel" hidden><div class="pt-formula-filters"><input type="search" aria-label="Search formulas" placeholder="Find a formula, e.g. kinetic energy"><select aria-label="Formula topic"><option value="">All topics</option>${FRQ_EQUATION_BANK.map(([group])=>'<option>'+group+'</option>').join('')}</select></div><div class="pt-formula-list"></div></div>
   <div class="pt-equation-footer"><p class="pt-equation-error" role="status" aria-live="polite"></p><div class="pt-equation-actions"><button type="button" data-cancel>Cancel</button><button type="button" data-insert>${existing?'Save formula':'Insert formula'}</button></div></div>`;
  const field=popup.querySelector('math-field'),error=popup.querySelector('.pt-equation-error');
  const submit=popup.querySelector('[data-insert]');
  const symbolGroups=[
   ['Operations & symbols',[
    ['Plus','+'],['Minus','-'],['Equals','='],['Multiply',String.raw`\times`],['Divide',String.raw`\div`],['Open parenthesis','('],['Close parenthesis',')'],['Plus or minus',String.raw`\pm`],['Approximately',String.raw`\approx`],['Less than or equal',String.raw`\leq`],['Greater than or equal',String.raw`\geq`],['Because',String.raw`\because`],['Therefore',String.raw`\therefore`]
   ]],
   ['Physics variables',[
    ...'xvyat mFpEKUrIPTAVgk'.replaceAll(' ','').split('').map(x=>[x,x]),['Theta',String.raw`\theta`],['Omega',String.raw`\omega`],['Alpha',String.raw`\alpha`],['Torque',String.raw`\tau`],['Density',String.raw`\rho`],['Mu',String.raw`\mu`],['Pi',String.raw`\pi`],['Delta',String.raw`\Delta`],['Infinity',String.raw`\infty`]
   ]]
  ];
  const structures=[
   ['Fraction',String.raw`\frac{a}{b}`,String.raw`\frac{\placeholder{}}{\placeholder{}}`],
   ['Power',String.raw`x^n`,String.raw`x^{\placeholder{}}`],
   ['Subscript',String.raw`x_n`,String.raw`x_{\placeholder{}}`],
   ['Square root',String.raw`\sqrt{x}`,String.raw`\sqrt{\placeholder{}}`],
   ['Absolute value',String.raw`\left|x\right|`,String.raw`\left|\placeholder{}\right|`],
   ['Vector',String.raw`\vec{v}`,String.raw`\vec{\placeholder{}}`],
   ['Sine',String.raw`\sin\theta`,String.raw`\sin(\placeholder{})`],
   ['Cosine',String.raw`\cos\theta`,String.raw`\cos(\placeholder{})`],
   ['Tangent',String.raw`\tan\theta`,String.raw`\tan(\placeholder{})`],
   ['Sum',String.raw`\sum_i x_i`,String.raw`\sum_{\placeholder{}}\placeholder{}`],
   ['Integral',String.raw`\int_a^b f(x)\,dx`,String.raw`\int_{\placeholder{}}^{\placeholder{}}\placeholder{}\,dx`]
  ];
  const math=(tex,large=false)=>renderMath((large?String.raw`\displaystyle `:'')+tex,{throwOnError:false,output:'html',trust:false,strict:'ignore',maxExpand:1000});
  const build=popup.querySelector('[data-eq-panel=build]');
  const symbolSection=([title,keys])=>`<section><h3>${title}</h3><div class="pt-equation-keys">${keys.map(([name,tex])=>`<button type="button" data-symbol="${attribute(tex)}" aria-label="Insert ${attribute(name)}" title="${attribute(name)}">${math(tex)}</button>`).join('')}</div></section>`;
  build.innerHTML=symbolSection(symbolGroups[0])+
   `<section><h3>Layouts & functions</h3><div class="pt-equation-keys pt-equation-structures">${structures.map(([name,label,tex])=>`<button type="button" data-structure="${attribute(tex)}" aria-label="Insert ${attribute(name)}" title="${attribute(name)}">${math(label,true)}</button>`).join('')}</div></section>`+
   symbolSection(symbolGroups[1]);
  const all=FRQ_EQUATION_BANK.flatMap(([group,items])=>items.map(([name,tex])=>({group,name,tex})));
  const search=popup.querySelector('.pt-formula-filters input'),topic=popup.querySelector('.pt-formula-filters select');
  const list=popup.querySelector('.pt-formula-list');
  function showFormulas(){
   const query=search.value.trim().toLowerCase(),group=topic.value;
   const matches=all.map((item,index)=>({...item,index})).filter(item=>(!group||item.group===group)&&(!query||(item.name+' '+item.group).toLowerCase().includes(query)));
   list.innerHTML=matches.length?matches.map(item=>`<button type="button" data-formula="${item.index}" aria-label="Use ${attribute(item.name)} formula"><span class="pt-formula-name">${escape(item.name)}</span><span class="pt-formula-math">${math(item.tex,true)}</span></button>`).join(''):'<p>No formulas found. Try another term or topic.</p>'
  }
  search.oninput=showFormulas;topic.onchange=showFormulas;showFormulas();
  popup.querySelectorAll('[data-eq-tab]').forEach(tab=>tab.onclick=()=>{
   for(const b of popup.querySelectorAll('[data-eq-tab]'))b.setAttribute('aria-selected',String(b===tab));
   for(const panel of popup.querySelectorAll('[data-eq-panel]'))panel.hidden=panel.dataset.eqPanel!==tab.dataset.eqTab
  });
  popup.querySelector('[data-keyboard]').onclick=e=>{
   if(!window.mathVirtualKeyboard)return;
   window.mathVirtualKeyboard.visible=!window.mathVirtualKeyboard.visible;
   e.currentTarget.textContent=window.mathVirtualKeyboard.visible?'Hide keys':'More keys';
   field.focus()
  };
  popup.querySelectorAll('[data-new-line],[data-keyboard]').forEach(b=>b.addEventListener('mousedown',e=>e.preventDefault()));
  popup.querySelector('[data-new-line]').onclick=()=>{
   field.focus();field.executeCommand('addRowAfter');
   setTimeout(()=>{if(popup.open)field.focus({preventScroll:true})},0);refresh()
  };
  function refresh(){
   const tex=sourceValue(field.value);
   if(!tex){error.textContent='';submit.disabled=true;return}
   try{
    if(tex.length>4000)throw Error('Keep the work under 4,000 characters.');
    if(tex.includes(String.raw`\placeholder`))throw Error('Fill every empty box before inserting.');
    if(field.errors?.length)throw Error('Check the formula for an incomplete part.');
    if(!window.katex)throw Error('Equation renderer is unavailable. Reload this page.');
    renderMath(tex,{throwOnError:true,output:'htmlAndMathml',trust:false,strict:'ignore',maxExpand:1000});
    error.textContent='';submit.disabled=false
   }catch(e){error.textContent=e.message;submit.disabled=true}
  }
  field.addEventListener('input',refresh);
  build.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
  build.onclick=e=>{
   const key=e.target.closest('[data-symbol],[data-structure]');if(!key)return;
   field.insert(key.dataset.symbol||key.dataset.structure,{selectionMode:key.dataset.structure?'placeholder':'after'});
   field.focus();refresh()
  };
  list.addEventListener('mousedown',e=>{if(e.target.closest('[data-formula]')){e.preventDefault();field.focus()}});
  list.onclick=e=>{
   const card=e.target.closest('[data-formula]');if(!card)return;
   const tex=all[Number(card.dataset.formula)].tex;
   if(field.value.startsWith(displayPrefix)&&field.value.includes(String.raw`\\`))field.insert(tex,{selectionMode:'after'});
   else field.setValue(editableValue(tex));
   for(const b of list.querySelectorAll('[data-formula]'))b.setAttribute('aria-pressed',String(b===card));
   field.focus();setTimeout(()=>{if(popup.open)field.focus({preventScroll:true})},0);refresh()
  };
  popup.querySelector('[data-close]').onclick=()=>popup.close();
  popup.querySelector('[data-cancel]').onclick=()=>popup.close();
  submit.onclick=()=>{
   refresh();if(submit.disabled)return;
   const tex=sourceValue(field.value);popup.close();insert(tex,existing)
  };
  popup.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&e.composedPath().includes(field)){
    e.preventDefault();e.stopPropagation();field.executeCommand('addRowAfter');refresh();return
   }
  },true);
  popup.addEventListener('keydown',e=>e.stopPropagation());
  popup.onclose=()=>{
   if(window.mathVirtualKeyboard){window.mathVirtualKeyboard.visible=false;window.mathVirtualKeyboard.container=document.body}
   popup.remove();if(button.isConnected)button.focus({preventScroll:true})
  };
  document.body.append(popup);
  if(window.mathVirtualKeyboard)window.mathVirtualKeyboard.container=popup;
  popup.showModal();field.value=editableValue(existing?.dataset.latex||'');field.focus();refresh()
 }
 const groups=[
  [['bold','Bold (Ctrl+B)'],['italic','Italic (Ctrl+I)'],['underline','Underline (Ctrl+U)']],
  [['symbols','Special characters'],['equation','Equation (LaTeX)']],
  [['cut','Cut (Ctrl+X)'],['copy','Copy (Ctrl+C)'],['paste','Paste (Ctrl+V)']],
  [['undo','Undo (Ctrl+Z)'],['redo','Redo (Ctrl+Y)']],
  [['superscript','Superscript'],['subscript','Subscript']],
  [['indent','Indent'],['image','Image Upload']]
 ];
 const toggles=['bold','italic','underline','superscript','subscript'];
 function control([key,label]){
  return `<button type="button" data-edit="${key}" title="${label}" aria-label="${label}" aria-controls="ptDraft"
   ${toggles.includes(key)?'aria-pressed="false"':''} ${['symbols','equation'].includes(key)?'aria-haspopup="dialog"':''}
   ${key==='undo'||key==='redo'?'disabled':''}>${key==='equation'?'<span class="pt-fx-icon" aria-hidden="true">f(x)</span>':frqIcon(key)}</button>`
 }
 function view(draft){
  const label='Enter your response to the question here';
  return `<div class="pt-writing">
   <div class="pt-format" role="toolbar" aria-label="Response formatting">
    ${groups.map(g=>'<div>'+g.map(control).join('')+'</div>').join('')}
   </div>
   <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif">
   <div id="ptDraft" role="textbox" contenteditable="true" spellcheck="false" aria-multiline="true" aria-label="${label}" aria-describedby="ptDraftHelp">${format(draft)}</div>
   <span hidden id="ptDraftHelp">Responses and attached images are saved only in this browser.</span>
  </div>`
 }
 // Use the browser's native editing history for typing, formatting and inserts.
 // Keep the selection when opening the symbol dialog or file picker.
 function mount(root){
  restoreImages(root);
  const box=root.querySelector('#ptDraft');
  if(!box||box.dataset.ready)return;
  box.dataset.ready='true';
  loadEditor();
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
   // A dialog may return focus without restoring the browser selection.
   if(document.activeElement===box)update();
   const range=saved;
   box.focus({preventScroll:true});
   if(range&&box.contains(range.commonAncestorContainer)){
    const sel=window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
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
   if(command==='equation')return openFrqEquation(b,(tex,existing)=>{
    if(existing?.isConnected){existing.outerHTML=format(['math',tex]);box.dispatchEvent(new Event('input',{bubbles:true}))}
    else if(apply('insertHTML',format(['math',tex])+' '))box.dispatchEvent(new Event('input',{bubbles:true}))
   });
   if(command==='image')return picker.click();
   if(command==='paste'){
    try{apply('insertText',await navigator.clipboard.readText())}
    catch{box.focus();flash('Press Ctrl+V or ⌘V to paste.')}
    return
   }
   if((command==='cut'||command==='copy')&&!saved?.toString()&&!saved?.cloneContents().querySelector('img')){
    flash('Select part of your response first.');
    return
   }
   if(!apply(e.shiftKey&&command==='indent'?'outdent':command)&&['cut','copy'].includes(command)){
    flash('Use your keyboard shortcut to cut or copy.')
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
   if(e.key==='Enter'&&e.target.closest?.('.pt-equation')){
    e.preventDefault();openFrqEquation(toolbar.querySelector('[data-edit=equation]'),(tex,existing)=>{
     existing.outerHTML=format(['math',tex]);box.dispatchEvent(new Event('input',{bubbles:true}))
    },e.target.closest('.pt-equation'));return
   }
   if(e.isComposing)return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){
    e.preventDefault();apply('redo')
   }
  });
  box.addEventListener('dblclick',e=>{
   const equation=e.target.closest('.pt-equation');
   if(equation)openFrqEquation(toolbar.querySelector('[data-edit=equation]'),(tex,existing)=>{
    existing.outerHTML=format(['math',tex]);box.dispatchEvent(new Event('input',{bubbles:true}))
   },equation)
  });
  for(const event of ['focus','keyup','pointerup','input'])box.addEventListener(event,update);
  box.addEventListener('blur',update);
  box.frqUpdate=update
 }
 document.addEventListener('selectionchange',()=>{
  const box=document.activeElement;
  if(box?.id==='ptDraft')box.frqUpdate?.()
 });
 return {view,read,format,plain,mount,restoreImages,readPhoto:photo,busy(){if(pending)flash('Wait for the attachment to finish saving.');return pending>0}}
})();
