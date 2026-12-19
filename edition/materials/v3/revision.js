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
 function routeFor(chapter,index){return '#revision/'+chapter+'/'+(index+1)}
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
  return template.innerHTML;
 }
 function view(){
  const chapters=window.REVISION_CHAPTERS;
  if(!chapters){load();return '<section class="rev-loading" id="revisionLoading">'+label('Loading textbook notes…','正在加载教材笔记…')+'</section>'}
  const chapter=chapters.find(c=>c.id===route[1])||chapters[1];
  const index=Math.min(chapter.pages.length-1,Math.max(0,(Number(route[2])||1)-1));
  const item=chapter.pages[index];
  const section=chapter.sections.find(s=>s.id===item.section);
  const before=index>0?routeFor(chapter.id,index-1):routeFor(chapters[Math.max(0,chapters.indexOf(chapter)-1)].id,chapters[Math.max(0,chapters.indexOf(chapter)-1)].pages.length-1);
  const after=index<chapter.pages.length-1?routeFor(chapter.id,index+1):routeFor(chapters[Math.min(chapters.length-1,chapters.indexOf(chapter)+1)].id,0);
  const contents=chapter.sections.map(s=>{
   const first=chapter.pages.findIndex(p=>p.section===s.id);
   return first<0?'':`<a href="${routeFor(chapter.id,first)}" ${s.id===item.section?'aria-current="location"':''}><b>${esc(s.id)}</b> ${esc(s.title)}</a>`
  }).join('');
  return `<section class="rev-reader">
    <div class="rev-heading"><div><span>${label('Full textbook notes','教材原文笔记')}</span><h1>${esc(chapter.title)}</h1></div>
      <label>${label('Chapter','章节')} <select id="revisionChapter" aria-label="${label('Chapter','章节')}">${chapters.map(c=>`<option value="${esc(c.id)}" ${c===chapter?'selected':''}>${esc(c.id)} · ${esc(c.title)}</option>`).join('')}</select></label>
    </div>
    <div class="rev-tools">
      <label>${label('Find in textbook','搜索教材')} <input id="revisionSearch" type="search" placeholder="${label('Search all chapters','搜索所有章节')}" autocomplete="off"></label>
      <span>${label('Page','页')} ${index+1} / ${chapter.pages.length}</span>
      <a href="${before}" aria-label="${label('Previous page','上一页')}">‹ ${label('Previous','上一页')}</a>
      <a href="${after}" aria-label="${label('Next page','下一页')}">${label('Next','下一页')} ›</a>
    </div>
    <div id="revisionSearchResults" class="rev-results" hidden></div>
    <div class="rev-layout"><nav class="rev-contents" aria-label="${label('Chapter contents','章节目录')}">${contents}</nav>
      <article class="rev-paper" lang="en">
       <div class="rev-meta">${esc(chapter.title)} · ${esc(section?.title||item.section)} · ${label('Page','页')} ${index+1}</div>
       <h2>${esc(item.title)}</h2>
       <div class="rev-body">${cleaned(item.html)}</div>
       <div class="rev-bottom"><a href="${before}">‹ ${label('Previous','上一页')}</a><a href="${after}">${label('Next','下一页')} ›</a></div>
      </article>
    </div>
  </section>`;
 }
 document.addEventListener('change',e=>{
  if(e.target.id==='revisionChapter')location.hash=routeFor(e.target.value,0);
 });
 document.addEventListener('input',e=>{
  if(e.target.id!=='revisionSearch')return;
  const box=document.querySelector('#revisionSearchResults'),q=e.target.value.trim().toLowerCase();
  if(!box)return;
  if(q.length<2){box.hidden=true;box.innerHTML='';return}
  const hits=window.REVISION_CHAPTERS.flatMap(c=>c.pages.map((p,i)=>({c,p,i}))).filter(({p})=>(p.title+' '+p.searchText).toLowerCase().includes(q)).slice(0,35);
  box.hidden=false;box.innerHTML=hits.length?hits.map(({c,p,i})=>`<a href="${routeFor(c.id,i)}"><b>${esc(c.id)} · ${esc(p.title)}</b><small>${esc(p.searchText.slice(0,150))}</small></a>`).join(''):`<p>${label('No matching pages.','没有匹配的页面。')}</p>`;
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
