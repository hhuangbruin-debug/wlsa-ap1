// The source pages are authored by the edition-10 textbook. Load them only
// when a student opens the revision section, including in the extracted ZIP.
const revisionUI=(()=>{
 let loading=false;
 let contentsOpen=true;
 const progress=new Map();
 const offset=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav'))+16;
 const motion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
 const label=(en,zh)=>isEnglish?en:zh;
 const esc=s=>String(s).replace(/[&"<]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;'}[c]));
 // Blue boxes in the archived textbook include worked arithmetic and intermediate
 // steps. These page/formula positions are the reusable AP Physics 1 relations.
 // Green source boxes are its reference equations and are kept prominent.
 const examBlue=new Set([
  '1/4/1','1/4/2','1/6/2','1/9/1','1/27/1','1/27/2','1/28/1','1/29/1','1/54/1',
  '2/4/1','2/7/1','2/8/1','2/19/2','2/22/1','2/24/2','2/30/1','2/33/4',
  '3/7/2','3/11/1','3/11/3','3/16/2','3/17/1','3/18/1',
  '4/6/1','4/8/1','4/9/3','4/13/1',
  '5/4/2','5/6/1','5/7/1','5/8/1','5/13/1','5/13/2','5/16/1','5/19/1','5/26/2',
  '6/3/1','6/5/1','6/8/1','6/9/3','6/10/2','6/12/1','6/13/2','6/15/1','6/16/1','6/21/1','6/23/1',
  '7/6/1','7/10/1','7/12/1','7/16/1',
  '8/7/1','8/8/1','8/15/1','8/16/2','8/17/1'
 ]);
 function load(){
  if(loading)return;
  loading=true;
  const script=document.createElement('script');
  script.src='revision-notes/data.js'+(release?'?v='+release:'');
  script.onload=()=>{if(page==='revision')render(true)};
  script.onerror=()=>{loading=false;const el=document.querySelector('#revisionLoading');if(el)el.textContent=label('The textbook pages could not be loaded.','教材页面加载失败。')};
  document.head.append(script);
 }
 function routeFor(chapter,section,sourcePage){return '#revision/'+encodeURIComponent(chapter)+'/'+encodeURIComponent(section)+(sourcePage?'/'+sourcePage:'')}
 function firstSection(chapter){return chapter.sections.find(s=>s.id!=='Start'&&chapter.pages.some(p=>p.section===s.id))||chapter.sections[0]}
 function prepareQuiz(quiz,id){
  const check=quiz.querySelector('button.check');
  check.textContent=label('Check answer','检查答案');
  const reveal=document.createElement('button');
  reveal.type='button';
  reveal.className='rev-reveal';
  reveal.textContent=label('Show answer','查看答案');
  reveal.setAttribute('aria-controls',id+'-explanation');
  reveal.setAttribute('aria-expanded','false');
  check.after(reveal);
  quiz.querySelector('.reason').id=id+'-explanation';
  quiz.querySelectorAll('input[type=radio]').forEach(input=>input.name=id);
 }
 const questions=revisionQuestions(label,prepareQuiz);
 function quizFeedback(quiz,action,restoring=false){
  quiz.dataset.feedback=action;
  const feedback=quiz.querySelector('.feedback'),reason=quiz.querySelector('.reason');
  const reveal=quiz.querySelector('.rev-reveal');
  const selected=quiz.querySelector('input:checked');
  const correct=quiz.querySelector('input[value="'+quiz.dataset.answer+'"]');
  const key=correct.closest('label').querySelector('b').textContent;
  const needsChoice=action==='check'&&!selected;
  const show=action==='reveal'||(action==='check'&&selected!==null);
  const graded=action==='check'&&show;
  quiz.querySelectorAll('label').forEach(row=>{
   row.classList.toggle('rev-right',show&&row.contains(correct));
   row.classList.toggle('rev-wrong',graded&&selected!==correct&&row.contains(selected));
  });
  reason.hidden=!show;
  reveal.setAttribute('aria-expanded',String(show));
  reveal.textContent=show?label('Hide answer','隐藏答案'):label('Show answer','查看答案');
  feedback.hidden=!show&&!needsChoice;
  feedback.textContent=needsChoice?label('Choose an answer first.','请先选择一个选项。'):'';
  const state=quiz.closest('.rev-task').querySelector('.rev-task-state');
  state.dataset.result=graded?(selected===correct?'right':'wrong'):'';
  const letter=selected?.closest('label').querySelector('b').textContent;
  state.textContent=graded?letter+' · '+(selected===correct?label('Correct','正确'):label('Retry','需重试')):
    show?label('Answer viewed','已看答案'):selected?label('Selected ','已选 ')+letter:'';
  if(needsChoice&&!restoring)showFeedback(feedback);
  if(!show)return;
  const verdict=graded?(selected===correct?label('Correct. ','回答正确。'):label('Incorrect. ','回答错误。')):'';
  feedback.textContent=verdict+label('The answer is '+key+'.','正确答案是 '+key+'。');
  if(!restoring)showFeedback(feedback,reason);
 }
 // Show the verdict with the smallest displacement. Keep the answer controls in sight.
 function showFeedback(feedback,reason){
  const last=reason&&reason.offsetHeight<innerHeight/2?reason:feedback;
  const delta=last.getBoundingClientRect().bottom+16-innerHeight;
  if(delta>0&&feedback.getBoundingClientRect().top<innerHeight+90)
   window.scrollBy({top:delta,behavior:motion()});
 }
 function cleaned(html,chapterId,pageNumber){
  const template=document.createElement('template');
  template.innerHTML=html;
  // Demos and upload controls belong to the original interactive site.
  // Its explanatory text, equations, figures, questions, and solutions remain.
  const content=template.content;
  content.querySelectorAll('.lab,[data-lab],.frq-photo-entry,select,textarea').forEach(x=>x.remove());
  content.querySelectorAll('button,input').forEach(control=>{
   if(!control.matches('fieldset.mcq[data-answer] > button.check,fieldset.mcq[data-answer] > label > input[type=radio]'))control.remove();
  });
  template.content.querySelectorAll('a.ced-image-zoom').forEach(a=>a.replaceWith(...a.childNodes));
  let blueNumber=0;
  template.content.querySelectorAll('.formula').forEach(box=>{
   const reference=box.classList.contains('green');
   const blue=box.classList.contains('blue');
   if(blue)blueNumber++;
   const exam=reference||(blue&&examBlue.has(`${chapterId}/${pageNumber}/${blueNumber}`));
   box.classList.remove('blue','green','red');
   box.classList.add(exam?'rev-exam-equation':'rev-working-equation');
  });
  // The source's torque-work equation has r where its own definition says τ.
  // Keep the archived source intact and correct this one displayed equation.
  template.content.querySelectorAll('.formula .katex-display').forEach(formula=>{
   if(formula.querySelector('annotation')?.textContent==='W=\\,\\,r\\Delta\\,\\theta'){
    formula.innerHTML='<math display="block" aria-label="W equals torque times angular displacement"><mi>W</mi><mo>=</mo><mi>τ</mi><mi>Δ</mi><mi>θ</mi></math>';
   }
  });
  // Keep the source wording while making examiner advice visually distinct.
  [...template.content.querySelectorAll('h3')].filter(h=>h.textContent.trim()==='Examiner Tips and Tricks').forEach(h=>{
   h.insertAdjacentHTML('afterbegin','<svg class="rev-tip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6m-5.2 3h4.4M9.1 14.5C7.8 13.6 7 12.2 7 10.5a5 5 0 0 1 10 0c0 1.7-.8 3.1-2.1 4-.7.5-.9 1.2-.9 2H10c0-.8-.2-1.5-.9-2Z"/><path d="M12 1.8v1.5M3.8 10.5h1.5m13.4 0h1.5M5.9 4.4 7 5.5m10-1.1-1.1 1.1"/></svg>');
   const box=document.createElement('aside');box.className='rev-examiner-tip';box.setAttribute('aria-label','Examiner Tips and Tricks');h.before(box);
   let node=h;
   while(node){
    if(node!==h&&node.nodeType===1&&node.matches('h2,h3,.worked,.understanding-check'))break;
    const next=node.nextSibling;box.append(node);node=next;
   }
  });
  return content;
 }
 function view(){
  const chapters=window.REVISION_CHAPTERS;
  if(!chapters){load();return '<section class="rev-loading" id="revisionLoading">'+label('Loading textbook notes…','正在加载教材笔记…')+'</section>'}
  const chapter=chapters.find(c=>c.id===route[1])||chapters[1];
  let requested=route[2]||'';
  try{requested=decodeURIComponent(requested)}catch{requested=''}
  const oldPage=/^\d+$/.test(requested)?Math.min(chapter.pages.length,Math.max(1,Number(requested))):0;
  const section=chapter.sections.find(s=>s.id===(oldPage?chapter.pages[oldPage-1].section:requested))||firstSection(chapter);
  const entries=chapter.pages.map((p,i)=>({p,i})).filter(({p})=>p.section===section.id);
  const sections=chapters.flatMap(c=>c.sections.filter(s=>c.pages.some(p=>p.section===s.id)).map(s=>({c,s})));
  const position=sections.findIndex(({c,s})=>c===chapter&&s===section);
  const previous=sections[Math.max(0,position-1)],next=sections[Math.min(sections.length-1,position+1)];
  const before=routeFor(previous.c.id,previous.s.id),after=routeFor(next.c.id,next.s.id);
  const contents=chapter.sections.map(s=>!chapter.pages.some(p=>p.section===s.id)?'':`<a href="${routeFor(chapter.id,s.id)}" ${s===section?'aria-current="location"':''}><b class="rev-contents-key">${esc(s.id)}</b> <span class="rev-contents-title">${esc(s.title)}</span></a>`).join('');
  const focus=oldPage||Number(route[3]);
  const source=entries.some(({i})=>i+1===focus)?focus:'';
  return `<section class="rev-reader">
    <div class="rev-heading"><div><span>${label('Full textbook notes','教材原文笔记')}</span><h1>${esc(chapter.title)}</h1></div>
      <label>${label('Chapter','章节')} <select id="revisionChapter" aria-label="${label('Chapter','章节')}">${chapters.map(c=>`<option value="${esc(c.id)}" ${c===chapter?'selected':''}>${esc(c.id)} · ${esc(c.title)}</option>`).join('')}</select></label>
    </div>
    <div class="rev-tools">
      <label>${label('Find in textbook','搜索教材')} <input id="revisionSearch" type="search" placeholder="${label('Search all chapters','搜索所有章节')}" autocomplete="off"></label>
      <span>${label('Section','节')} ${esc(section.id)}</span>
      <a href="${before}" aria-label="${label('Previous section','上一节')}">‹ ${label('Previous section','上一节')}</a>
      <a href="${after}" aria-label="${label('Next section','下一节')}">${label('Next section','下一节')} ›</a>
    </div>
    <div id="revisionSearchResults" class="rev-results" hidden></div>
    <div class="rev-layout${contentsOpen?'':' is-folded'}"><details class="rev-contents-panel" ${contentsOpen?'open':''}><summary title="${label('Chapter contents','章节目录')}">${label('Chapter contents','章节目录')}<span class="rev-contents-action rev-contents-hide">${label('Hide','收起')}</span><span class="rev-contents-action rev-contents-show">${label('Show','展开')}</span></summary><nav class="rev-contents" aria-label="${label('Chapter contents','章节目录')}">${contents}</nav></details>
      <article class="rev-paper" lang="en" tabindex="-1" data-section="${routeFor(chapter.id,section.id)}" data-source="${source}">
       <div class="rev-meta">${esc(chapter.title)} · ${label('Section','节')} ${esc(section.id)}</div>
       <h2>${esc(section.id)} · ${esc(section.title)}</h2>
       <div class="rev-body">${questions.render(entries,chapter.id,focus,cleaned)}</div>
       <div class="rev-bottom"><a href="${before}">‹ ${label('Previous section','上一节')}</a><a href="${after}">${label('Next section','下一节')} ›</a></div>
      </article>
    </div>
  </section>`;
 }
 document.addEventListener('change',e=>{
  if(e.target.matches('.rev-body .mcq input[type=radio]'))quizFeedback(e.target.closest('.mcq'),'reset');
  if(e.target.id==='revisionChapter'){
   const chapter=window.REVISION_CHAPTERS.find(c=>c.id===e.target.value);
   if(chapter){
    const review=document.querySelector('.rev-counts')&&chapter.sections.find(s=>s.id==='Review');
    location.hash=routeFor(chapter.id,(review||firstSection(chapter)).id);
   }
  }
 });
 document.addEventListener('toggle',e=>{
  if(!e.target.isConnected||!e.target.classList?.contains('rev-contents-panel'))return;
  contentsOpen=e.target.open;
  e.target.closest('.rev-layout')?.classList.toggle('is-folded',!contentsOpen);
 },true);
 document.addEventListener('input',e=>{
  if(e.target.id!=='revisionSearch')return;
  const box=document.querySelector('#revisionSearchResults'),q=e.target.value.trim().toLowerCase();
  if(!box)return;
  if(q.length<2){box.hidden=true;box.innerHTML='';return}
  const hits=window.REVISION_CHAPTERS.flatMap(c=>c.pages.map((p,i)=>({c,p,i}))).filter(({p})=>(p.title+' '+p.searchText).toLowerCase().includes(q)).slice(0,35);
  box.hidden=false;box.innerHTML=hits.length?hits.map(({c,p,i})=>`<a href="${routeFor(c.id,p.section,i+1)}"><b>${esc(c.id)} · ${esc(p.section)} · ${esc(p.title)}</b><small>${esc(p.searchText.slice(0,150))}</small></a>`).join(''):`<p>${label('No matching sections.','没有匹配的章节。')}</p>`;
 });
 document.addEventListener('click',e=>{
  const summary=e.target.closest('.rev-contents-panel > summary');
  if(summary&&window.matchMedia('(min-width:1201px)').matches){
   e.preventDefault();
   const panel=summary.parentElement;
   const anchor=readingAnchor();
   contentsOpen=panel.open=!panel.open;
   panel.closest('.rev-layout').classList.toggle('is-folded',!contentsOpen);
   if(contentsOpen)showCurrentLink();
   align(anchor);
   return
  }
  const button=e.target.closest('.rev-body .mcq button');
  if(button){
   const action=button.classList.contains('check')?'check':button.getAttribute('aria-expanded')==='true'?'reset':'reveal';
   quizFeedback(button.closest('.mcq'),action);
   return;
  }
 });
 // Store lightweight control state, never a copy of the textbook DOM.
 function remember(){
  const paper=$('.rev-paper');
  if(!paper)return null;
  const state={
   tasks:$$('.rev-task-head').map(h=>h.getAttribute('aria-expanded')==='true'),
   details:$$('.rev-body details').map(el=>el.open),
   quizzes:$$('.rev-body .mcq').map(q=>[q.querySelector(':checked')?.value,q.dataset.feedback])
  };
  progress.set(paper.dataset.section,state);
  return {state,anchor:readingAnchor(),contents:$('.rev-contents-panel').open,menu:$('.rev-contents').scrollTop,
   query:$('#revisionSearch').value,results:$('#revisionSearchResults').scrollTop};
 }
 function restoreControls(state){
  if(!state)return;
  $$('.rev-task').forEach((card,i)=>questions.setOpen(card,state.tasks[i]!==false));
  $$('.rev-body details').forEach((el,i)=>{if(i<state.details.length)el.open=state.details[i]});
  $$('.rev-body .mcq').forEach((quiz,i)=>{
   const [choice,action]=state.quizzes[i]||[];
   const radio=[...quiz.querySelectorAll('input')].find(el=>el.value===choice);
   if(radio)radio.checked=true;
   if(action)quizFeedback(quiz,action,true)
  })
 }
 // Use a content anchor when a font, language or column width changes the height above it.
 function readingAnchor(){
  const line=offset()+48;
  const blocks=$$('.rev-part,.rev-task');
  for(let i=blocks.length-1;i>=0;i--){
   const rect=blocks[i].getBoundingClientRect();
   if(rect.top<=line)return {i,top:rect.top}
  }
 }
 function align(anchor){
  if(!anchor)return;
  const item=$$('.rev-part,.rev-task')[anchor.i];
  if(item)window.scrollBy({top:item.getBoundingClientRect().top-anchor.top,behavior:'instant'})
 }
 function showCurrentLink(){
  const menu=$('.rev-contents'),active=menu?.querySelector('[aria-current]');
  if(!active||!menu.clientHeight)return;
  const box=menu.getBoundingClientRect(),item=active.getBoundingClientRect();
  if(item.top<box.top)menu.scrollTop+=item.top-box.top-4;
  else if(item.bottom>box.bottom)menu.scrollTop+=item.bottom-box.bottom+4
 }
 function pointTo(node){
  node.tabIndex=-1;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:'start',behavior:'instant'})
 }
 function mount(position){
  const paper=$('.rev-paper');
  if(!paper)return false;
  const saved=position?.reader;
  if(saved){
   contentsOpen=saved.contents;
   $('.rev-contents-panel').open=contentsOpen;
   $('.rev-layout').classList.toggle('is-folded',!contentsOpen);
   if(saved.query){
    const input=$('#revisionSearch');
    input.value=saved.query;input.dispatchEvent(new Event('input',{bubbles:true}));
    $('#revisionSearchResults').scrollTop=saved.results
   }
   $('.rev-contents').scrollTop=saved.menu
  }
  // An older history entry must not overwrite an answer just corrected in this section.
  restoreControls(progress.get(paper.dataset.section)||saved?.state);
  showCurrentLink();
  const source=document.getElementById('rev-source-'+paper.dataset.source);
  if(saved){
   paper.focus({preventScroll:true});
   if(saved.anchor)align(saved.anchor);else window.scrollTo(0,position.y)
  }else if(source)pointTo(source);
  else if(route[1]){
   // Desktop controls stay visible when already at the start. The stacked
   // mobile directory must not cover the selected chapter or section.
   const top=paper.getBoundingClientRect().top;
   if(top<offset()||top>innerHeight*.42)pointTo(paper);
   else paper.focus({preventScroll:true})
  }else window.scrollTo(0,0);
  const y=window.scrollY;
  if((source||saved)&&document.fonts?.status==='loading'){
   document.fonts.ready.then(()=>{
    if(!paper.isConnected||Math.abs(window.scrollY-y)>3)return;
    if(saved)align(saved.anchor);else source.scrollIntoView({block:'start',behavior:'instant'})
   })
  }
  return true
 }
 function repeat(link){
  if(link.closest('.rev-results')){
   $('#revisionSearchResults').hidden=true;
   const paper=$('.rev-paper');
   pointTo(document.getElementById('rev-source-'+paper.dataset.source)||paper)
  }
 }
 return {view,mount,remember,repeat};
})();
