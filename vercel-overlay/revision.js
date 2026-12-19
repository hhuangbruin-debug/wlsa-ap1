// The source pages are authored by the edition-10 textbook. Load them only
// when a student opens the revision section, including in the extracted ZIP.
const revisionUI=(()=>{
 let loading=false;
 const label=(en,zh)=>isEnglish?en:zh;
 const esc=s=>String(s).replace(/[&"<]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;'}[c]));
 function load(){
  if(loading)return;
  loading=true;
  const script=document.createElement('script');
  script.src='revision-notes/data.js';
  script.onload=()=>{if(page==='revision')render(true)};
  script.onerror=()=>{const el=document.querySelector('#revisionLoading');if(el)el.textContent=label('The textbook pages could not be loaded.','教材页面加载失败。')};
  document.head.append(script);
 }
 function routeFor(chapter,section,sourcePage){return '#revision/'+encodeURIComponent(chapter)+'/'+encodeURIComponent(section)+(sourcePage?'/'+sourcePage:'')}
 function firstSection(chapter){return chapter.sections.find(s=>s.id!=='Start'&&chapter.pages.some(p=>p.section===s.id))||chapter.sections[0]}
 function cleaned(html){
  const template=document.createElement('template');
  template.innerHTML=html;
  // Demos and upload controls belong to the original interactive site.
  // Its explanatory text, equations, figures, questions, and solutions remain.
  template.content.querySelectorAll('.lab,[data-lab],.frq-photo-entry,button,input,select,textarea').forEach(x=>x.remove());
  template.content.querySelectorAll('a.ced-image-zoom').forEach(a=>a.replaceWith(...a.childNodes));
  // The source's torque-work equation has r where its own definition says τ.
  // Keep the archived source intact and correct this one displayed equation.
  template.content.querySelectorAll('.formula .katex-display').forEach(formula=>{
   if(formula.querySelector('annotation')?.textContent==='W=\\,\\,r\\Delta\\,\\theta'){
    formula.innerHTML='<math display="block" aria-label="W equals torque times angular displacement"><mi>W</mi><mo>=</mo><mi>τ</mi><mi>Δ</mi><mi>θ</mi></math>';
   }
  });
  // Keep the source wording while making examiner advice visually distinct.
  [...template.content.querySelectorAll('h3')].filter(h=>h.textContent.trim()==='Examiner Tips and Tricks').forEach(h=>{
   const box=document.createElement('aside');box.className='rev-examiner-tip';box.setAttribute('aria-label','Examiner Tips and Tricks');h.before(box);
   let node=h;
   while(node){
    if(node!==h&&node.nodeType===1&&node.matches('h2,h3,.worked,.understanding-check'))break;
    const next=node.nextSibling;box.append(node);node=next;
   }
  });
  return template.innerHTML;
 }
 function view(){
  const chapters=window.REVISION_CHAPTERS;
  if(!chapters){load();return '<section class="rev-loading" id="revisionLoading">'+label('Loading textbook notes…','正在加载教材笔记…')+'</section>'}
  const chapter=chapters.find(c=>c.id===route[1])||chapters[1];
  const requested=decodeURIComponent(route[2]||'');
  const oldPage=/^\d+$/.test(requested)?Math.min(chapter.pages.length,Math.max(1,Number(requested))):0;
  const section=chapter.sections.find(s=>s.id===(oldPage?chapter.pages[oldPage-1].section:requested))||firstSection(chapter);
  const entries=chapter.pages.map((p,i)=>({p,i})).filter(({p})=>p.section===section.id);
  const sections=chapters.flatMap(c=>c.sections.filter(s=>c.pages.some(p=>p.section===s.id)).map(s=>({c,s})));
  const position=sections.findIndex(({c,s})=>c===chapter&&s===section);
  const previous=sections[Math.max(0,position-1)],next=sections[Math.min(sections.length-1,position+1)];
  const before=routeFor(previous.c.id,previous.s.id),after=routeFor(next.c.id,next.s.id);
  const contents=chapter.sections.map(s=>!chapter.pages.some(p=>p.section===s.id)?'':`<a href="${routeFor(chapter.id,s.id)}" ${s===section?'aria-current="location"':''}><b>${esc(s.id)}</b> ${esc(s.title)}</a>`).join('');
  const focus=oldPage||Number(route[3]);
  if(focus&&entries.some(({i})=>i+1===focus))requestAnimationFrame(()=>{
   if(page==='revision')document.getElementById('rev-source-'+focus)?.scrollIntoView({block:'start'});
  });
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
    <div class="rev-layout"><nav class="rev-contents" aria-label="${label('Chapter contents','章节目录')}">${contents}</nav>
      <article class="rev-paper" lang="en">
       <div class="rev-meta">${esc(chapter.title)} · ${label('Section','节')} ${esc(section.id)}</div>
       <h2>${esc(section.id)} · ${esc(section.title)}</h2>
       <div class="rev-body">${entries.map(({p,i})=>`<div class="rev-part" id="rev-source-${i+1}">${cleaned(p.html)}</div>`).join('')}</div>
       <div class="rev-bottom"><a href="${before}">‹ ${label('Previous section','上一节')}</a><a href="${after}">${label('Next section','下一节')} ›</a></div>
      </article>
    </div>
  </section>`;
 }
 document.addEventListener('change',e=>{
  if(e.target.id==='revisionChapter'){
   const chapter=window.REVISION_CHAPTERS.find(c=>c.id===e.target.value);
   if(chapter)location.hash=routeFor(chapter.id,firstSection(chapter).id);
  }
 });
 document.addEventListener('input',e=>{
  if(e.target.id!=='revisionSearch')return;
  const box=document.querySelector('#revisionSearchResults'),q=e.target.value.trim().toLowerCase();
  if(!box)return;
  if(q.length<2){box.hidden=true;box.innerHTML='';return}
  const hits=window.REVISION_CHAPTERS.flatMap(c=>c.pages.map((p,i)=>({c,p,i}))).filter(({p})=>(p.title+' '+p.searchText).toLowerCase().includes(q)).slice(0,35);
  box.hidden=false;box.innerHTML=hits.length?hits.map(({c,p,i})=>`<a href="${routeFor(c.id,p.section,i+1)}"><b>${esc(c.id)} · ${esc(p.section)} · ${esc(p.title)}</b><small>${esc(p.searchText.slice(0,150))}</small></a>`).join(''):`<p>${label('No matching sections.','没有匹配的章节。')}</p>`;
 });
 document.addEventListener('click',e=>{
  const img=e.target.closest('.rev-body figure img');
  if(!img)return;
  const zoom=document.createElement('dialog');zoom.className='rev-zoom';zoom.setAttribute('aria-label',img.alt||'Diagram');
  const close=document.createElement('button');close.textContent=label('Close','关闭');close.addEventListener('click',()=>zoom.close());
  const copy=img.cloneNode();copy.removeAttribute('loading');zoom.append(close,copy);
  zoom.addEventListener('close',()=>zoom.remove(),{once:true});document.body.append(zoom);zoom.showModal();
 });
 return {view};
})();
