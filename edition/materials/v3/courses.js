// The hash identifies the course. Existing AP1 deep links and saved records stay unchanged.
const courses=(()=>{
 // Private G10 sessions change language in place so unsaved answers survive.
 const english=()=>page==='g10'&&g10?g10.english():isEnglish;
 const t=(en,zh)=>english()?en:zh;
 const catalog=[
  {id:'home',title:'AP Physics 1',short:'AP Physics 1',kind:'algebra'},
  {id:'ap2',title:'AP Physics 2',short:'AP Physics 2',kind:'algebra',slug:'ap-physics-2-algebra-based'},
  {id:'mechanics',get title(){return t('AP Physics C: Mechanics','AP 物理 C 力学')},get short(){return t('AP C · Mechanics','AP 物理 C 力学')},
   kind:'calculus',slug:'ap-physics-c-mechanics'},
  {id:'em',get title(){return t('AP Physics C: Electricity and Magnetism','AP 物理 C 电磁学')},get short(){return t('AP C · E&M','AP 物理 C 电磁学')},
   kind:'calculus',slug:'ap-physics-c-electricity-and-magnetism'}
 ];
 if(g10)catalog.push({id:'g10',get title(){return t('Grade 10 Placement Prep','新十年级分班考准备')},get short(){return t('Grade 10','新十年级')}});
 const current=()=>catalog.find(c=>c.id===page)||catalog[0];
 const separate=()=>current()!==catalog[0];
 const units=()=>courseUnits[current().id]||[];
 const lesson=()=>units().find(u=>String(u.number)===route[1]);
 const unitLabel=u=>t('Unit '+u.number,'第 '+u.number+' 单元');
 const unitLink=u=>'#'+current().id+'/'+u.number;
 function art(id,small=false){
  const path='instruments/'+id+(small?'-small':'')+'.webp';
  const url=typeof embedded==='undefined'?path+'?v='+release:embedded[path];
  return `<img src="${url}" width="${small?196:1120}" height="${small?137:784}" alt="" decoding="async" fetchpriority="${small?'low':'auto'}">`;
 }
 function brand(logo){
  const c=current(),action=t('Switch course','切换课程');
  const swap=campus.glyph('<path d="M3 7h17l-4-4m5 14H4l4 4"/>',18);
  const down=campus.glyph('<path d="m6 9 6 6 6-6"/>',16);
  return `<button type="button" class="course-brand course-picker" data-do="courses"
   aria-label="${action} · ${c.title}" aria-haspopup="dialog" aria-expanded="false" aria-controls="coursePicker">
   ${logo}<span>${c.short}</span><strong>${swap}${action}${down}</strong></button>`;
 }
 function picker(){
  return `<dialog class="course-picker-list" id="coursePicker" aria-labelledby="coursePickerTitle">
   <div class="picker-inner"><div class="picker-top"><h2 id="coursePickerTitle">${t('Switch course','切换课程')}</h2>
    <button type="button" data-dismiss-picker aria-label="${t('Close','关闭')}">${ic('X',20)}</button></div>
   ${catalog.map(c=>{
    const label=c.id==='g10'?t('Placement prep','分班考准备'):c.kind==='calculus'?'AP Physics C':c.title;
    const detail=c.kind==='algebra'?t('Algebra-based','代数基础'):c.id==='mechanics'?t('Mechanics','力学'):
     c.id==='em'?t('Electricity and Magnetism','电磁学'):t('Incoming Grade 10','新十年级');
    return `<a href="#${c.id}" aria-label="${c.title}" ${c===current()?'aria-current="true" autofocus':''}>
     ${art(c.id,true)}<div><strong>${label}</strong><span>${detail}</span></div>
     ${c===current()?campus.glyph('<path d="m4 13 5 5L20 6"/>',21):''}</a>`;
   }).join('')}</div></dialog>`;
 }
 function open(trigger){
  const panel=$('.course-picker-list');
  if(!panel||panel.open)return;
  const items=Array.from(panel.querySelectorAll('a'));
  const close=()=>{
   window.removeEventListener('resize',place);
   window.removeEventListener('hashchange',close);
   if(panel.open)panel.close();
  };
  const place=()=>{
   const box=trigger.getBoundingClientRect();
   if(!box.width||!box.height){close();return}
   panel.style.left=Math.max(10,Math.min(box.left,window.innerWidth-panel.offsetWidth-10))+'px';
   panel.style.top=Math.max(10,Math.min(box.bottom+8,window.innerHeight-panel.offsetHeight-10))+'px';
  };
  panel.onclose=()=>{
   trigger.setAttribute('aria-expanded','false');
   window.removeEventListener('resize',place);
   window.removeEventListener('hashchange',close);
  };
  panel.onclick=e=>{
   if(e.target===panel||e.target.closest('a,[data-dismiss-picker]'))close();
  };
  panel.onkeydown=e=>{
   e.stopPropagation();
   const at=items.indexOf(document.activeElement);
   const index={ArrowDown:(at+1)%items.length,ArrowUp:at<=0?items.length-1:at-1,Home:0,End:items.length-1}[e.key];
   if(Number.isInteger(index)){e.preventDefault();items[index].focus()}
  };
  trigger.setAttribute('aria-expanded','true');
  panel.showModal();
  place();
  window.addEventListener('resize',place);
  window.addEventListener('hashchange',close);
  panel.querySelector('[aria-current]').focus();
 }
 function nav(symbols){
  if(page==='g10')return g10.links(symbols);
  const active=lesson();
  return `<div>${t('Course','课程')}</div>
   <a href="#${page}" ${active?'':'aria-current="page"'}>${symbols.home}<span>${t('Overview','课程总览')}</span></a>
   <div>${t('Practice by unit','按单元练习')}</div>
   ${units().map(u=>`<a class="course-unit-link" href="${unitLink(u)}" ${active===u?'aria-current="page"':''}><b>${u.number}</b><span>${u.name}</span></a>`).join('')}`;
 }
 function searchLabel(){
  return page==='g10'?t('Search study topics','搜索复习专题'):t('Search units or equations','搜索单元或公式');
 }
 function setupSearch(){
  const input=$('#term');
  input.placeholder=searchLabel();
  input.setAttribute('aria-label',searchLabel());
  dlg.querySelector('button[data-do=close]').setAttribute('aria-label',t('Close search','关闭搜索'));
 }
 function search(term){
  const rows=page==='g10'?g10.searchRows():units().map(u=>[unitLink(u),u.name,unitLabel(u)+' '+u.formula]);
  const matches=rows.filter(row=>norm(row.join(' ')).includes(norm(term)));
  $('#results').innerHTML=matches.map(([href,label,hint])=>`<a href="${href}" class="result"><strong>${label}</strong><small>${hint}</small></a>`).join('')||
   `<p>${t('No matches in this course.','当前课程中没有匹配的内容。')}</p>`;
 }
 function title(){
  if(page==='g10')return g10.title();
  return (lesson()?lesson().name+' · ':'')+current().title;
 }
 function footer(){
  const c=current();
  const source=c.slug?`<a href="https://apstudents.collegeboard.org/courses/${c.slug}" rel="noopener" target="_blank">College Board ${ic('SquareArrowOutUpRight',15)}</a>`:'';
  return `<div><b>${wm}</b>${students}</div><div class="links">${source}${offlineLink(t('Download offline edition','下载离线版'))}</div>`;
 }
 // Local warm-ups have their own keys. Never add them to the AP1 graded log.
 const memory=new Map();
 let unavailable=false,damaged=false;
 function key(u){return 'wlsa-course-check-v1-'+current().id+'-'+u.number}
 function answer(u){
  const k=key(u);
  if(unavailable&&memory.has(k))return memory.get(k);
  try{
   const raw=localStorage.getItem(k);
   if(['0','1','2'].includes(raw))return +raw;
   if(raw!==null)damaged=true;
  }catch{unavailable=true;return memory.get(k)}
 }
 function respond(value){
  const u=lesson();
  if(!u)return;
  const reset=value==='retry',choice=reset?undefined:Number(value);
  if(!reset&&(!Number.isInteger(choice)||!u.choices[choice]||answer(u)!==undefined))return;
  const k=key(u);
  memory.set(k,choice);
  try{
   if(reset)localStorage.removeItem(k);
   else localStorage.setItem(k,String(choice));
  }catch{unavailable=true}
  render(true);
  const target=$(reset?'[data-course-answer="0"]':'.check-feedback');
  target?.focus({preventScroll:true});
  target?.scrollIntoView({block:'nearest'});
 }
 const warning=()=>unavailable?`<p role="status">${t('Browser storage is unavailable. Answers may only last for this visit.','浏览器存储不可用，本次答案可能无法保留。')}</p>`:damaged?`<p role="status">${t('A saved answer could not be read. Please try the affected unit again.','有已保存的答案无法读取，请重新练习对应单元。')}</p>`:'';
 function hero({eyebrow,title,body,action,meta}){
  return `<section class="subject-hero" data-course="${current().id}">
   <div class="subject-heading"><div class="course-kicker">${eyebrow}</div>
    <h1>${title}</h1><p>${body}</p>
    <div class="subject-action">${action}<span>${meta}</span></div>
   </div><div class="subject-instrument">${art(current().id)}</div>
  </section>`;
 }
 function overview(c,all,correct){
  const unanswered=all.filter(u=>answer(u)===undefined);
  const missed=all.filter(u=>answer(u)!==undefined&&answer(u)!==u.answer);
  const next=unanswered[0]||missed[0]||all[0];
  const pending=unanswered.length>0,fresh=unanswered.length===all.length;
  const action=fresh?t('Start practice','开始练习'):pending?t('Continue practice','继续练习'):
   missed.length?t('Review mistakes','复习错题'):t('Review solutions','回顾解析');
  const subject=c.kind==='calculus'?t('Calculus-based','微积分基础'):t('Algebra-based','代数基础');
  const intro={
   ap2:t('Work through heat transfer, electric circuits, optics, and modern physics.','从热传递、电路到光学与近代物理，逐个单元练习。'),
   mechanics:t('Use derivatives and integrals to connect motion, forces, and energy.','用导数和积分理解运动、力和能量之间的关系。'),
   em:t('Explore electric fields, capacitor circuits, and electromagnetic induction.','从电荷产生的电场出发，练习电容电路和电磁感应。')
  };
  const body=fresh?intro[c.id]:
   pending?t('Up next · ','下一题 · ')+next.name:
   missed.length?t('Review '+(missed.length===1?'your missed question.':'the '+missed.length+' questions you missed.'),'还有 '+missed.length+' 道错题可以复习。'):
   t('All answers are correct. Revisit any unit to check your reasoning.','全部答对了。可以回到任一单元，核对解题思路。');
  const meta=fresh?t(all.length+' unit warm-ups',all.length+' 道单元入门题'):t((all.length-unanswered.length)+' of '+all.length+' answered','已答 '+(all.length-unanswered.length)+' / '+all.length+' 题');
  return `<section class="course-study">
   ${hero({eyebrow:subject,title:c.title,body,action:`<a class="btn blue" href="${unitLink(next)}">${action}${campus.arrow}</a>`,meta})}
   ${warning()}
   <div class="course-section-title"><h2>${t('Unit practice','单元练习')}</h2>
    ${fresh?'':`<span class="course-count">${t(correct+' of '+all.length+' correct','已答对 '+correct+' / '+all.length+' 题')}</span>`}</div>
   <div class="course-rows">${all.map(x=>{
    const a=answer(x);
    const status=a===undefined?'':a===x.answer?`<span class="course-ok">${ic('CircleCheck',18)}${t('Correct','正确')}</span>`:
      `<span class="course-review">${ic('RotateCcw',17)}${t('Review','需复习')}</span>`;
    return `<a href="${unitLink(x)}"><span class="course-index">${unitLabel(x)}</span>
     <strong>${x.name}</strong><span class="topic-formula">${x.formula}</span>${status}
     ${ic('ChevronRight')}</a>`;
   }).join('')}</div>
  </section>`;
 }
 function view(){
  damaged=false;
  const c=current(),all=units(),u=lesson();
  const correct=all.filter(x=>answer(x)===x.answer).length;
  const href='#'+c.id;
  const progress=`<span class="course-count">${t(correct+' of '+all.length+' correct','答对 '+correct+' / '+all.length+' 题')}</span>`;
  if(!u)return overview(c,all,correct);
  const choice=answer(u),done=choice!==undefined,ok=choice===u.answer;
  const following=all[all.indexOf(u)+1];
  return `<section class="course-study unit-check">
   <a class="course-back" href="${href}">← ${c.title}</a>
   <div class="course-section-title"><span class="course-kicker">${unitLabel(u)}</span>${progress}</div>
   <h1>${u.name}</h1>
   <div class="check-card"><h2>${u.prompt}</h2>
    <div class="check-options">${u.choices.map((label,i)=>`<button data-course-answer="${i}" ${done?'disabled':''}
     class="${done&&i===u.answer?'right':i===choice?'wrong':''}"><span>${'ABC'[i]}</span>${label}${i===choice?ic(ok?'CircleCheck':'CircleX',20):''}</button>`).join('')}</div>
    ${done?`<div class="check-feedback" role="status" tabindex="-1"><h3>${ok?t('Correct','答对了'):t('Answer','正确答案')+' · '+u.choices[u.answer]}</h3>
     <div class="course-formula">${u.formula}</div><p>${u.solution}</p></div>
     <div class="check-actions"><button class="btn quiet" data-course-answer="retry">${t('Try again','重做')}</button>
     <a class="btn blue" href="${following?unitLink(following):href}">${following?t('Next unit','下一单元'):t('Overview','课程总览')} ${campus.arrow}</a></div>`:
     `<details class="check-hint"><summary>${t('Show a hint','查看提示')}</summary><p>${u.hint}</p><div class="course-formula">${u.formula}</div></details>`}
    ${warning()}</div>
  </section>`;
 }
 return {hero,brand,picker,open,nav,search,searchLabel,setupSearch,footer,title,separate,view,respond,english,translate:t};
})();
