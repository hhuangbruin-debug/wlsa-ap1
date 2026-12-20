// A radical has both accessible MathML and a visual KaTeX layer. Both
// readers store offsets in the original MathML text, counting it only once.
function annotationLine(line){
 const parts=[];
 let source='';
 function visit(node){
  const math=node.localName==='math'||node.classList?.contains('math-root')||node.classList?.contains('pt-equation');
  if(node.nodeType===3||math){
   const start=source.length;
   source+=(node.classList?.contains('math-root')?node.querySelector('math'):node).textContent;
   if(start<source.length)parts.push({node,start,end:source.length,math})
  }else for(const child of node.childNodes)visit(child)
 }
 visit(line);
 function offset(node,n,isEnd){
  if(!line.contains(node))return isEnd?source.length:0;
  const formula=parts.find(part=>part.math&&part.node.contains(node));
  if(formula)return isEnd?formula.end:formula.start;
  const before=document.createRange();
  before.selectNodeContents(line);before.setEnd(node,n);
  const fragment=before.cloneContents();
  fragment.querySelectorAll('.math-root .katex-html').forEach(el=>el.remove());
  return fragment.textContent.length
 }
 function selection(range){
  let start=offset(range.startContainer,range.startOffset,false);
  let end=offset(range.endContainer,range.endOffset,true);
  for(const part of parts)if(part.math&&part.start<end&&part.end>start){
   start=Math.min(start,part.start);end=Math.max(end,part.end)
  }
  return {start,end,text:source.slice(start,end)}
 }
 return {parts,source,selection}
}
// Both readers use the same controls. The active reader owns the selection and its storage.
const annotationToolbar=(()=>{
 const colors=['yellow','blue','pink'];
 const styles={single:'Solid',dashed:'Dashed',dotted:'Dotted',none:'None'};
 const colorOf=h=>h?(colors.includes(h.color)||h.color==='none'?h.color:'yellow'):'none';
 const lineOf=h=>h?.line===true||h?.line==='solid'?'single':Object.hasOwn(styles,h?.line)?h.line:'none';
 const trash=card=>`<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none"
   stroke="${card?'#1e1e1e':'#202020'}" stroke-width="${card?1.25:1.35}" stroke-linecap="round" stroke-linejoin="round">
   <path d="${card?'M3.1 5.8h13.8M6.9 5.8V3.6c0-.8.6-1.45 1.4-1.45h3.3c.8 0 1.4.65 1.4 1.45v2.2':'M2.5 5.8h15M7 5.8V3.5c0-.9.6-1.5 1.5-1.5h3c.9 0 1.5.6 1.5 1.5v2.3'}"/>
   <path d="${card?'m4.7 8.25 1.05 8.9q.1.65.8.65h6.9q.7 0 .8-.65l1.05-8.9':'m4.6 8.1 1.3 9.1c.1.5.5.8 1 .8h6.2c.5 0 .9-.3 1-.8l1.3-9.1'}"/></svg>`;
 const ink=`<svg width="12" height="16" viewBox="0 0 24 32" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path fill="var(--annotation-ink-fill)" d="M12 2C10.5 2 2 15 2 21a10 10 0 0 0 20 0C22 15 13.5 2 12 2Z"/>
  <path fill="none" d="M12 25c3 0 4.7-2.5 4.7-5"/></svg>`;
 function paper(color){
  const [fill,fold]={yellow:['#fff4ba','#fff8d8'],blue:['#d7ebfd','#eaf4ff'],pink:['#f8d7f2','#fff5fc']}[color];
  return `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="#242024" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
   <path fill="${fill}" d="M3 2.2h14a.8.8 0 0 1 .8.8v10.5l-4.2 4.3H3a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8Z"/>
   <path fill="${fold}" d="M13.6 17.8v-3.2c0-.6.5-1.1 1.1-1.1h3.1"/>
   <path fill="none" stroke-width="1.05" d="M7.4 8.9h5.2M10 6.3v5.2"/></svg>`
 }

 function mount(el,{getMark,position,editNote,apply,defaultColor=()=>'yellow'}){
  function renderTools(menu=false,focus=''){
   const h=getMark(),color=colorOf(h),line=lineOf(h),label=h?.note?'Edit note':'Add note';
   el.innerHTML=`<div class="bb-selection-row" role="toolbar" aria-label="Annotate selected text">
    <div class="bb-highlight-colors" role="group" aria-label="Highlight color">
    ${colors.map(c=>`<button class="bb-selection-command" type="button" title="Highlight ${c}" aria-label="Highlight ${c}" aria-pressed="${c===color}" data-highlight="${c}"><span class="bb-highlight-swatch" data-color="${c}" aria-hidden="true">${c===color?ink:''}</span></button>`).join('')}</div>
    ${h?.box?'':`<div class="bb-underline-control">
     <button class="bb-selection-command bb-underline-command" type="button" data-annotation-command="underline" aria-label="Underline style: ${styles[line]}" title="Underline style" aria-haspopup="menu" aria-expanded="${menu}">
      <span class="bb-underline-glyph" aria-hidden="true">U</span><svg class="bb-underline-chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m1 3 4 4 4-4" stroke="currentColor" stroke-width="1"/></svg>
     </button>
     ${menu?`<div class="bb-underline-menu" role="menu" aria-label="Underline style">${Object.entries(styles).map(([k,name])=>`<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${line===k}" aria-label="${name}" title="${name}" data-line="${k}"><span class="bb-underline-sample" data-underline="${k}" aria-hidden="true">${k==='none'?'None':'U'}</span></button>`).join('')}</div>`:''}
    </div>`}
    <button class="bb-selection-command bb-remove-command" type="button" aria-label="Remove annotation" title="Remove annotation" ${h?'':'disabled'}>${trash(false)}</button>
    <button class="bb-selection-command bb-note-command" type="button" data-annotation-command="note" aria-label="${label}" title="${label}">${paper(color==='none'?defaultColor():color)}</button></div>`;
   position();if(focus)el.querySelector(focus)?.focus({preventScroll:true})
  }
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  el.addEventListener('keydown',e=>{
   const menu=el.querySelector('.bb-underline-menu');
   if(e.key==='Escape'&&menu){e.stopPropagation();return renderTools(false,'.bb-underline-command')}
   if(!['ArrowLeft','ArrowRight',...(menu?['ArrowUp','ArrowDown','Home','End']:[])].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   const buttons=[...el.querySelectorAll(menu?'[data-line]':'.bb-selection-command:enabled')];
   const delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(buttons.indexOf(e.target)+delta+buttons.length)%buttons.length].focus()
  });
  el.addEventListener('click',e=>{
   const button=e.target.closest('button');if(!button||button.disabled)return;
   const {highlight,line,annotationCommand:cmd}=button.dataset;
   if(cmd==='underline'){
    const open=!el.querySelector('.bb-underline-menu');
    return renderTools(open,open?'[aria-checked=true]':'.bb-underline-command')
   }
   if(cmd==='note')return editNote();
   let update=null;
   if(highlight){
    const color=colorOf(getMark())===highlight&&!getMark()?.box?'none':highlight;
    update={color}
   }else if(line){
    if(line==='none'&&!getMark())return renderTools(false,'.bb-underline-command');
    update={line}
   }
   apply(update);
   if(!el.isConnected)return;
   renderTools(false,line?'.bb-underline-command':!e.detail?'[data-highlight="'+highlight+'"]':'')
  });
  renderTools()
 }
 return {mount,colorOf,lineOf,trash}
})();
function positionUnderlineMenu(el,top,h,y,bottom){
  const menu=el.querySelector('.bb-underline-menu');
  const down=bottom-top-h-2,up=top-y-2;
  const flip=!!menu&&menu.scrollHeight>down&&up>down;
  el.toggleAttribute('data-menu-above',flip);
  if(menu)menu.style.maxHeight=Math.max(36,Math.floor(flip?up:down))+'px'
}
// APStudy controls use the existing practice draft. Each entry can have
// several text ranges or a single legacy rectangle on a diagram.
function createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,closeReference,finishHighlight}){
 const {colorOf,lineOf,trash}=annotationToolbar;
 const quote=h=>h.quote||h.ranges.map(r=>r.text).join(' ').trim().slice(0,500);
 const step=()=>current()?.current;
 const entries=()=>highlights(step()?.id);
 const lines=()=>$$('.pt-grid .pt-reading :is(.pt-line,th,td)');
 const available=()=>!!step()&&current().stage==='answer'&&!current().finished&&!dlg.open&&!!$('.pt-grid');
 let keyboardOpener=null;
 let lastColor='yellow',lastLine='none',popup=null,drawer=null,frame=0,held=false;
 function restore(id){
  if(step()?.id!==id)return;
  const parents=new Set();
  for(const mark of $$('.pt-grid mark[data-ink]')){
   parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)
  }
  for(const parent of parents)parent.normalize();
  const byLine=new Map();
  highlights(id).forEach((h,index)=>{
   for(const r of h.ranges||[]){
    if(!byLine.has(r.line))byLine.set(r.line,[]);
    byLine.get(r.line).push({...r,index,h})
   }
  });
  const all=lines();
  for(const [n,ranges] of byLine){
   const line=all[n];if(!line)continue;
   const {source,parts}=annotationLine(line);
   // Work backwards so a split leaves earlier offsets on the original node.
   for(const r of ranges.sort((a,b)=>b.start-a.start)){
    if(!r.text||source.slice(r.start,r.end)!==r.text)continue;
    for(const {node,start,end,math} of parts){
     if(start>=r.end||end<=r.start||node.parentElement.closest('mark[data-ink]'))continue;
     const mark=document.createElement('mark');
     mark.dataset.ink=mark.dataset.annotationKey=String(r.index);
     mark.dataset.color=colorOf(r.h);mark.dataset.underline=lineOf(r.h);
     if(r.h.note){mark.dataset.hasNote='';mark.title=current().finished?r.h.note:'Open text note'}
     if(math){node.before(mark);mark.append(node);continue}
     const left=Math.max(0,r.start-start),right=Math.min(node.length,r.end-start);
     if(right<=left)continue;
     const range=document.createRange();
     range.setStart(node,left);range.setEnd(node,right);range.surroundContents(mark)
    }
   }
  }
 }
 function selection(){
  if(!available())return;
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed)return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  const owner=node=>(node.nodeType===1?node:node.parentElement)?.closest('.pt-grid .pt-reading');
  if(!owner(range.startContainer)||!owner(range.endContainer))return;
  lines().forEach((line,index)=>{
   if(!range.intersectsNode(line))return;
   const {start,end,text}=annotationLine(line).selection(range);
   if(text.trim())ranges.push({line:index,start,end,text})
  });
  if(!ranges.length)return;
  const index=entries().findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>
   ['line','start','end'].every(k=>h.ranges[i][k]===r[k])));
  return {range,ranges,index,owner:owner(range.startContainer)}
 }
 // Subtract the overlap without throwing away other highlighted words.
 function subtract(parts,cuts){
  for(const c of cuts)parts=parts.flatMap(r=>{
   if(r.line!==c.line||c.start>=r.end||c.end<=r.start)return [r];
   const keep=[];
   if(r.start<c.start)keep.push({...r,end:c.start,text:r.text.slice(0,c.start-r.start)});
   if(r.end>c.end)keep.push({...r,start:c.end,text:r.text.slice(c.end-r.start)});
   return keep
  });
  return parts
 }
 function change(target,update){
  const list=entries().slice(),i=target.index;
  if(i>=0){
   const next={...list[i],...update};
   if(!update||colorOf(next)==='none'&&lineOf(next)==='none'&&!next.note?.trim()){
    list.splice(i,1);target.index=-1
   }else list[i]=next
  }else if(update){
   let parts=target.ranges;
   // Preserve existing notes even when a new selection crosses a saved note.
   for(const old of list)if(old.ranges&&old.note?.trim())parts=subtract(parts,old.ranges);
   if(!parts.length)return false;
   for(let j=list.length-1;j>=0;j--){
    if(!list[j].ranges)continue;
    const ranges=subtract(list[j].ranges,parts);
    if(!ranges.length)list.splice(j,1);
    else list[j]={...list[j],ranges}
   }
   target.index=list.length;
   list.push({ranges:parts,color:'none',line:'none',...update})
  }else return false;
  setMarks(list);restore(step().id);
  return true
 }
 function hideTools(){
  if(!popup)return;
  popup.controller.abort();popup.observer.disconnect();popup.el.remove();popup=null;
  for(const el of $$('[data-annotation-active]'))el.removeAttribute('data-annotation-active')
 }
 function hideNotes(focus=false){
  if(!drawer)return;
  drawer.controller.abort();drawer.el.remove();drawer=null;
  const toggle=$('.pt-tools [data-tool=notes]');
  toggle?.setAttribute('aria-expanded','false');
  if(focus)toggle?.focus({preventScroll:true})
 }
 function reset(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;held=false;keyboardOpener=null;hideTools();hideNotes()
 }
 function position(){
  if(!popup)return;
  const {el,target}=popup;
  const anchor=target.index<0?target.range:
   target.owner?.querySelector('[data-ink="'+target.index+'"]')||$('.pt-grid [data-ink="'+target.index+'"]');
  if(!anchor||!target.owner?.isConnected){hideTools();return}
  const pane=target.owner.closest('.pt-doc,.pt-controls');
  const clip=getComputedStyle(pane).overflowY==='visible'?$('.pt-grid'):pane;
  const box=clip.getBoundingClientRect(),v=window.visualViewport;
  const x=(v?.offsetLeft??0)+8,y=(v?.offsetTop??0)+8;
  const right=x+(v?.width??innerWidth)-16,bottom=y+(v?.height??innerHeight)-16;
  const rect=Array.from(anchor.getClientRects()).find(r=>r.width>0&&r.bottom>Math.max(y,box.top)&&r.top<Math.min(bottom,box.bottom));
  el.style.visibility=rect?'visible':'hidden';
  if(!rect)return;
  const w=el.offsetWidth,h=el.offsetHeight,style=getComputedStyle(pane);
  const edge=pane.getBoundingClientRect().left+pane.clientLeft;
  let leftEdge=Math.max(x,edge),rightEdge=Math.min(right,edge+pane.clientWidth);
  const start=Math.max(x,edge+parseFloat(style.paddingLeft)),end=Math.min(right,edge+pane.clientWidth-parseFloat(style.paddingRight));
  if(end-start>=w){leftEdge=start;rightEdge=end}
  else if(rightEdge-leftEdge<w){leftEdge=x;rightEdge=right}
  const left=Math.max(leftEdge,Math.min(rightEdge-w,rect.left+(rect.width-w)/2));
  const above=rect.top-y-4,below=bottom-rect.bottom-4;
  const top=Math.max(y,Math.min(bottom-h,above<h&&below>above?rect.bottom+4:rect.top-h-4));
  el.style.left=Math.round(left)+'px';el.style.top=Math.round(top)+'px';
  positionUnderlineMenu(el,top,h,y,bottom)
 }

 function showNotes(index=-1){
  hideNotes();hideTools();closeReference();
  const grid=$('.pt-grid'),cards=entries().map((h,i)=>{
   if(!h.ranges||!(i===index||h.note?.trim()))return '';
   const excerpt=esc(quote(h));
   return `<article class="ap-annotation-card" data-note-annotation-key="${i}" data-color="${colorOf(h)}" data-editing="${i===index}">
    <div><div class="ap-annotation-card-head"><h3 title="${excerpt}"><span data-underline="${lineOf(h)}">${excerpt}</span></h3>
    <button type="button" aria-label="Delete note" title="Delete note" data-delete>${trash(true)}</button></div>
    <textarea class="ap-annotation-note-input" rows="1" aria-label="Note on selected text" placeholder="Notes are saved automatically." maxlength="4000">${esc(h.note||'')}</textarea></div></article>`
  }).join('');
  const el=document.createElement(cards||step().note?'section':'span');
  const controller=new AbortController(),{signal}=controller;
  drawer={el,controller};
  const button=$('.pt-tools [data-tool=notes]');
  button.setAttribute('aria-expanded','true');
  if(!cards&&!step().note){
   el.className='ap-annotation-hint';el.setAttribute('role','status');
   el.textContent='Select text to create highlights or notes';button.after(el);
   const timer=setTimeout(()=>{if(drawer?.el===el)hideNotes()},3000);
   signal.addEventListener('abort',()=>clearTimeout(timer));return
  }
  el.className='ap-annotation-drawer';el.setAttribute('aria-label','Notes');
  el.innerHTML=`<div class="ap-annotation-body">${cards}${step().note?`<div class="ap-annotation-question-card"><label for="ptNote">Question notes</label>
   <textarea id="ptNote" class="ap-annotation-note-input" rows="2" maxlength="4000">${esc(step().note)}</textarea></div>`:''}</div>
   <button type="button" class="ap-annotation-toggle" aria-label="Hide notes"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>`;
  const separator=grid.querySelector('.pt-separator'),wide=matchMedia('(min-width:1100px)');
  function layout(){
   el.classList.toggle('is-split',!!separator&&wide.matches);
   const v=window.visualViewport;
   if(v)el.style.setProperty('--notes-keyboard',Math.max(0,innerHeight-v.height-v.offsetTop)+'px')
  }
  layout();grid.insertBefore(el,separator);
  wide.addEventListener('change',layout,{signal});
  window.visualViewport?.addEventListener('resize',layout,{signal});
  const cardFor=node=>node.closest('.ap-annotation-card');
  const key=card=>Number(card.dataset.noteAnnotationKey);
  el.addEventListener('input',e=>{
   const card=cardFor(e.target);
   if(!card)return;
   const i=key(card),h=entries()[i];if(!h?.ranges)return;
   h.note=e.target.value;saveCurrent();
   for(const mark of $$('.pt-grid [data-ink="'+i+'"]')){
    mark.toggleAttribute('data-has-note',!!h.note);mark.title=h.note?'Open text note':''
   }
  });
  function cancel(){
   const dialog=el.querySelector('.ap-annotation-confirm');if(!dialog)return;
   const card=cardFor(dialog);dialog.remove();card.firstElementChild.inert=false;
   card.querySelector('[data-delete]').focus({preventScroll:true})
  }
  el.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&el.querySelector('.ap-annotation-confirm')){e.stopPropagation();cancel()}
  });
  el.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.matches('.ap-annotation-toggle'))return hideNotes(true);
   const card=cardFor(btn);
   if(btn.hasAttribute('data-delete')){
    cancel();card.firstElementChild.inert=true;
    card.insertAdjacentHTML('beforeend',`<div class="ap-annotation-confirm" role="group" aria-label="Delete This Note?">
     <h3>Delete This Note?</h3><div class="ap-annotation-confirm-actions"><button type="button" data-no>No</button><button type="button" data-yes>Yes</button></div></div>`);
    card.querySelector('[data-no]').focus({preventScroll:true})
   }else if(btn.hasAttribute('data-no'))cancel();
   else if(btn.hasAttribute('data-yes')){
    change({index:key(card)},{note:''});
    if(entries().some(h=>h.note?.trim())||step().note)showNotes();else hideNotes(true)
   }
  });
  const selected=el.querySelector('[data-editing=true]');
  if(selected){
   const body=el.firstElementChild;
   body.scrollTop+=selected.getBoundingClientRect().top-body.getBoundingClientRect().top-8;
   selected.querySelector('textarea').focus({preventScroll:true})
  }
 }
 function showTools(target){
  hideTools();
  const el=document.createElement('div'),controller=new AbortController(),{signal}=controller;
  el.className='bb-selection-tools';el.style.visibility='hidden';
  const observer=new ResizeObserver(position);
  popup={target,controller,observer,el};
  function place(){
   if(target.index>=0)for(const mark of $$('.pt-grid [data-ink="'+target.index+'"]'))mark.setAttribute('data-annotation-active','');
   position()
  }
  function apply(update){
   if(update?.color&&update.color!=='none')lastColor=update.color;
   if(update?.line)lastLine=update.line;
   const active=drawer?.el.querySelector('[data-editing=true] textarea');
   window.getSelection()?.removeAllRanges();finishHighlight();
   change(target,update);
   if(drawer){
    const i=entries().findIndex(h=>h.ranges&&active&&quote(h)===cardTitle(active));
    if(i>=0||entries().some(h=>h.note?.trim())||step().note)showNotes(i);else hideNotes();
    if(!popup)return
   }
   if(target.index<0)return hideTools();
  }
  function cardTitle(input){return input.closest('article').querySelector('h3').title}
  $('.pt-work').append(el);
  annotationToolbar.mount(el,{getMark:()=>entries()[target.index],position:place,editNote:()=>editNote(target),apply,defaultColor:()=>lastColor});
  observer.observe(el);observer.observe(target.owner);
  document.addEventListener('scroll',position,{signal,capture:true});
  window.addEventListener('resize',position,{signal});
  for(const event of ['resize','scroll'])window.visualViewport?.addEventListener(event,position,{signal})
 }
 function editNote(target){
  window.getSelection()?.removeAllRanges();
  if(target.index<0&&!change(target,{color:lastColor,line:lastLine,note:''})){
   target.index=entries().findIndex(h=>h.ranges&&subtract(target.ranges,h.ranges).length===0)
  }
  if(target.index>=0)showNotes(target.index)
 }
 function toggle(){
  const target=popup?.target||selection();
  if(target)return editNote(target);
  if(drawer)return hideNotes(true);
  if(available())showNotes()
 }
 function highlightSelection(){
  const target=popup?.target||selection();
  if(target&&target.index<0)change(target,{color:lastColor,line:lastLine});
  window.getSelection()?.removeAllRanges();hideTools();finishHighlight()
 }
 function queue(){
  if(frame||held||!available()||popup?.el.contains(document.activeElement))return;
  frame=requestAnimationFrame(()=>{
   frame=0;if(held||!available())return;
   const target=selection();
   if(target)showTools(target);
   else if(popup?.target.index<0)hideTools()
  })
 }
 document.addEventListener('selectionchange',()=>{if(!held&&(!window.getSelection()?.isCollapsed||popup?.target.index<0))queue()});
 document.addEventListener('pointerdown',e=>{
  if(!available()||e.target.closest('.bb-selection-tools,[data-tool=notes],[data-act=applyHighlight]'))return;
  keyboardOpener=null;hideTools();held=!!e.target.closest('.pt-reading')
 });
 document.addEventListener('pointercancel',()=>{held=false});
 document.addEventListener('pointerup',e=>{
  if(!held)return;
  held=false;
  const mark=e.target.closest('[data-ink]');
  if(mark&&window.getSelection()?.isCollapsed&&available()){
   const index=Number(mark.dataset.ink);
   showTools({owner:mark.closest('.pt-reading'),index,ranges:entries()[index].ranges})
  }else queue()
 });
 document.addEventListener('keydown',e=>{
  if(!available())return;
  if(e.key==='Escape'&&(popup||drawer)){
   e.stopImmediatePropagation();e.preventDefault();
   if(popup){
    hideTools();window.getSelection()?.removeAllRanges();
    if(keyboardOpener?.isConnected)keyboardOpener.focus({preventScroll:true});
    keyboardOpener=null
   }else hideNotes(true)
  }else if(e.ctrlKey&&e.key.toLowerCase()==='h'&&!e.target.closest('input,textarea,[contenteditable]')){
   e.preventDefault();
   if(frame)cancelAnimationFrame(frame);frame=0;
   if(!popup){const selected=selection();if(selected)showTools(selected)}
   if(popup&&popup.el.style.visibility==='visible'){
    keyboardOpener=document.activeElement;
    popup.el.querySelector('.bb-selection-command:enabled').focus({preventScroll:true})
   }else toggle()
  }
 });
 return {reset,restore,toggle,hideTools,hideNotes,highlightSelection}
}
