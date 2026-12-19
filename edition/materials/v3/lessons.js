// Lessons use the same topic ids and browser storage as practice. Quick checks are
// deliberately unscored. They must not affect what the scheduler thinks a student knows.
const lessons = (() => {
 const tr = trLevel;
 const isModel = x => x.id.startsWith('m');
 const models = u => per(M,u).sort((a,b) => a.id==='m25' ? -1 : b.id==='m25' ? 1 : 0);
 // Use one set of links for discovery in both directions. A model can use multiple topics.
 const modelTopics=new Map(M.map(m=>[m.id,T.filter(t=>relationships[t.ref].models.includes(m.id))]));
 function keywords(x){
   const linked=isModel(x)?modelTopics.get(x.id):x.ref?[x]:[];
   const tags=linked.map(t=>`${t.ref} ${t.name} ${t.ref} ${TOPIC_NAMES[t.ref]}`);
   const note=LESSONS[x.id]?.note;
   if(note)tags.push(note.title,note.intro);
   if(x.id==='m25')tags.push('铰链 墙 斜绳 横梁 拉力 torque cable beam hinge tension equilibrium');
   return tags.join(' ');
 }
 const picture = (x,i) => DIAGRAMS[x.id][i];
 const magnify = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';
 const plain = value => value.replace(/<[^>]*>/g,'').replace(/"/g,'&quot;');
 const listLabel = (isM,n) => isEnglish
    ? n+(isM?(n===1?' model':' models'):(n===1?' topic':' topics'))
    : n+(isM?' 个模型':' 个考点');

 function row(x){
   const lesson = LESSONS[x.id], model=isModel(x);
   return `<div class="book-row${model?' model-row':''}">
    <a href="#${x.id}">
     ${model?`<img src="${picture(x,0)}" width="156" height="90" loading="lazy" alt="">`:`<span class="book-code">${x.ref}</span>`}
     <div><strong>${model?`<span class="book-ref">${x.ref}</span>`:''}${x.name}</strong>
     <span class="book-prompt">${lesson.hook}</span></div>
     ${done(x)?`<span class="book-done" aria-label="${tr('Mastered','已掌握')}">${ic('CircleCheck',21)}</span>`:''}
     ${model&&demo(x)?`<span class="book-lab">${ic('SlidersHorizontal',17)}${tr('Interactive','互动演示')}</span>`:''}
    </a>${mark(x)}</div>`;
 }
 function listing(input=''){
   const model=page==='models', lab=model&&route[2]==='lab', q=norm(input);
   const unitFilter=U.find(u=>u.id===route[1]);
   const shown=U.filter(u=>!unitFilter||unitFilter===u||q);
   const html=shown.map(u=>{
      const matches=(model?models(u):u.topics).filter(x=>{
        if(lab&&!demo(x))return false;
        if(!q)return true;
        const words=[x.name,x.en,x.ref,LESSONS[x.id].hook,TOPIC_NAMES[x.ref],u.name,titles[u.n-1],
                     'Unit '+u.n,aliases[x.ref],searchTerms(x.ref),keywords(x)];
        return words.some(w=>w&&norm(w).includes(q));
      });
      if(!matches.length)return '';
      return `<section class="book-section">
        <div class="book-section-head"><h2><span>Unit ${u.n}</span>${u.name}</h2><span>${listLabel(model,matches.length)}</span></div>
        <div class="book-list">${matches.map(row).join('')}</div>
       </section>`;
   }).join('');
   return html||`<p class="book-none">${tr('No match. Try a topic number or a shorter keyword.','没有匹配结果。试试考点编号或更短的关键词。')}</p>`;
 }
 function index(){
   const model=page==='models', lab=model&&route[2]==='lab';
   const unitFilter=U.find(u=>u.id===route[1])?.id||'all';
   const placeholder=model?tr('Find a model or topic','搜索模型或考点，如「横梁」'):tr('Find a concept or topic number','搜索概念或编号，如「力矩」或 5.3');
   const anchor=(value,text)=>`<a href="#${page}/${value}${lab?'/lab':''}" data-chapter="${value}" ${unitFilter===value?'aria-current="page"':''}>${text}</a>`;
   const title=nav[page];
   return `<div class="book-directory">
     <div class="book-top">
      <h1>${title}</h1>
      <div class="book-tools">
       <label>${ic('Search',20)}<input type="search" id="bookSearch" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off"></label>
       ${model?`<a class="btn ${lab?'blue':'quiet'}" href="#models/${unitFilter}${lab?'':'/lab'}">${ic('SlidersHorizontal')}${lab?tr('All models','全部模型'):tr('Interactive only','只看互动演示')}</a>`:''}
      </div>
     </div>
     <div class="book-layout">
      <div class="book-chapters" role="navigation" aria-label="${tr('Select a unit','选择单元')}">
       ${anchor('all',tr('All units','全部单元'))}
       ${U.map(u=>anchor(u.id,`<span>${String(u.n).padStart(2,'0')}</span><b>${u.name}</b>`)).join('')}
      </div>
      <select class="book-select" id="bookUnit" aria-label="${tr('Select a unit','选择单元')}">
       <option value="all">${tr('All units','全部单元')}</option>
       ${U.map(u=>`<option value="${u.id}" ${unitFilter===u.id?'selected':''}>Unit ${u.n}　${u.name}</option>`).join('')}
      </select>
      <div id="bookResults" aria-live="polite">${listing()}</div>
     </div>
   </div>`;
 }
 function illustration(x,i){
    const l=LESSONS[x.id];
    if(!i)return {title:x.name,alt:plain(l.alt)};
    if(l.note)return {title:l.note.title,alt:plain(l.note.alt)};
    return {title:l.caption,alt:plain(l.analysis)};
 }
 const figure=(x,i)=>{
    const {alt}=illustration(x,i);
    return `<button type="button" class="book-figure" data-illustration="${i}" aria-label="${tr('Enlarge diagram','放大图示')} · ${alt}">
      <img src="${picture(x,i)}" alt="${alt}" width="520" height="300"><span>${magnify}</span>
     </button>`;
 };
 function enlarge(x,i){
   const {title,alt}=illustration(x,i);
   dlg.innerHTML=`<div class="book-zoom"><div><b>${title}</b><button data-do="close" aria-label="${tr('Close','关闭')}">${ic('X',22)}</button></div>
    <div class="book-zoom-image"><img src="${picture(x,i)}" alt="${alt}"></div></div>`;
   dlg.setAttribute('aria-label',plain(title));
   dlg.addEventListener('close',()=>dlg.setAttribute('aria-label',tr('Site search','全站搜索')),{once:true});
   dlg.showModal();
 }
 function system(rows){
   return `<div class="book-system" role="group" aria-label="${tr('Governing equations','关键方程组')}">
     <svg aria-hidden="true" width="17" viewBox="0 0 18 120" preserveAspectRatio="none">
       <path d="M17 1 Q7 1 7 14 V48 Q7 59 1 60 Q7 61 7 72 V106 Q7 119 17 119" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     </svg>
     <div>${rows.map(e=>`<div class="book-relation"><div>${e.math}</div><span>${e.label}</span></div>`).join('')}</div>
    </div>`;
 }
 const equations=rows=>rows.length?`<div class="book-math">${rows.map(line=>`<div>${line}</div>`).join('')}</div>`:'';
 function working(l){
   return `<ol class="book-steps">${l.steps.map(({title,why,math,result},i)=>
    `<li><h3><span aria-hidden="true">${i+1}</span>${title}</h3><p>${why}</p>${equations(math)}
      ${result?`<p class="book-result">${result}</p>`:''}</li>`).join('')}</ol>`;
 }
 function revisionNote(x){
    const n=LESSONS[x.id].note;
    if(!n)return '';
    return `<details class="book-note"${route[1]==='notes'?' open':''}>
      <summary>${ic('BookOpen',21)}<span><span>${tr('Revision notes','复习笔记')}</span>${n.title}</span></summary>
      <div class="book-note-body">
        <p>${n.intro}</p>
        ${figure(x,1)}
        <div class="book-note-law">${n.equation}</div>
        <p>${n.why}</p>
        <div class="book-note-prompt">
          <b>${tr('Try it','想一想')}</b>
          <p>${n.ask}</p>
          <details><summary>${tr('Check your reasoning','核对思路')}</summary><p>${n.answer}</p></details>
        </div>
      </div>
    </details>`;
 }
 // Keep a shareable link without re-rendering the lesson or clearing an answer.
 document.addEventListener('toggle',e=>{
    const note=e.target;
    if(!note.matches?.('.book-note')||!note.isConnected||window.matchMedia('print').matches)return;
    const hash='#'+page+(note.open?'/notes':'');
    if(note.open && (location.hash===hash || note.getBoundingClientRect().top>innerHeight/2)){
      note.scrollIntoView({block:'start'});
    }
    if(location.hash!==hash)history.replaceState(history.state,'',hash);
 },true);
 function question(x){
    const c=LESSONS[x.id].check;
    return `<div class="book-quiz" role="group" aria-labelledby="reviewTitle">
      <h2>${tr('Check your understanding','换个条件，你会判断吗？')}</h2><p id="reviewTitle">${c.ask}</p>
      <div class="book-answers">${c.options.map((s,i)=>`<button type="button" data-check-option="${i}" aria-pressed="false">
        <b>${String.fromCharCode(i+65)}</b><span>${s}</span></button>`).join('')}</div>
      <div id="checkFeedback" role="status" aria-live="polite"></div>
      <div class="book-print-key">${String.fromCharCode(65+c.correct)}　${c.feedback[c.correct]}</div>
     </div>`;
 }
 function grade(x,i){
    const c=LESSONS[x.id].check, right=i===c.correct;
    for (const b of $$('[data-check-option]')){
       const selected=Number(b.dataset.checkOption)===i;
       b.setAttribute('aria-pressed',String(selected));
       b.classList.toggle('correct',selected&&right);
       b.classList.toggle('retry',selected&&!right);
    }
    $('#checkFeedback').innerHTML=`<div class="${right?'correct':'retry'}">
      <b>${right?ic('CircleCheck')+tr('Correct','答对了'):ic('RotateCcw')+tr('Try again','再试一次')}</b><p>${c.feedback[i]}</p></div>`;
 }
 function mastery(x){
    const yes=done(x);
    return `<button class="btn ${yes?'good':'quiet'}" data-done="${x.id}" aria-pressed="${yes}">${ic(yes?'CheckCheck':'CircleCheck')}${yes?tr('Mastered','已掌握'):tr('Mark as mastered','标记为已掌握')}</button>`;
 }
 function pathways(x){
    const m=isModel(x), index=T.indexOf(x), next=T[index+1];
    const targets=m?modelTopics.get(x.id):relationships[x.ref].models.map(id);
    return `<div class="book-end">
      <div class="actions">${practiceUI.topicLink(topic(x))}${m?btn('models/'+unit(x).id,tr('Unit models','本单元模型'),'Layers','quiet'):mastery(x)}
      ${!m&&next?btn(next.id,tr('Next topic ','下一考点 ')+next.ref,'ChevronRight','quiet'):''}</div>
      <div class="book-more"><b>${m?tr('Review','回顾考点'):tr('Apply it','相关模型')}</b>
        ${targets.map(y=>`<a href="#${y.id}">${m?y.ref+' ':''}${y.name}${ic('ChevronRight',16)}</a>`).join('')}
      </div>
    </div>`;
 }
 function lessonPage(x){
    const l=LESSONS[x.id],u=unit(x),m=isModel(x),key=m?'models':'concepts';
    if(!m){state.last=x.id;save()}
    const trail=`<div class="book-trail"><div><a href="#${key}">${nav[key]}</a>${ic('ChevronRight',15)}
      <a href="#${key}/${u.id}">Unit ${u.n}　${u.name}</a></div>
      <div class="actions">${mark(x,true)}${print}</div></div>`;
    const lead=`<div class="book-lead">
      <h1><span>${x.ref}</span>${x.name}</h1>
      <h2>${l.hook}</h2>
      ${m?`<p>${l.example}</p>`:`<p>${l.idea}</p><p class="book-when">${l.when}</p>${revisionNote(x)}`}
     </div>`;
    const body=m?`<div class="book-intro">${lead}${figure(x,0)}</div>
        <div class="book-walk">
         <div class="book-panel"><h2>${l.caption}</h2>${figure(x,1)}${system(l.system)}</div>
         ${working(l)}
        </div>
        <details class="book-transfer"><summary><span>${l.ask}</span></summary><p>${l.predict}</p></details>
        ${demo(x)?'<div id="lab"></div>':''}`:
       `<div class="book-core">
         ${lead}
         <div class="book-panel">
          ${figure(x,0)}
          <h2>${tr('Worked example','用一道题弄懂')}</h2><p>${l.example}</p>
         </div>
         <div class="book-explain">
          ${working(l)}
          <div class="book-trap"><b>${tr('Watch for','易错点')}</b><p>${l.trap}</p></div>
         </div>
        </div>
        <div class="book-apply">${question(x)}${scaleLab(x)}</div>`;
    return `<article class="book-lesson ${m?'is-model':'is-concept'}">
       ${trail}
       <div class="book-paper">${body}</div>
       ${pathways(x)}
      </article>`;
 }

 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-illustration],[data-check-option]');
   if(!b)return;
   if(b.hasAttribute('data-illustration'))enlarge(id(page),Number(b.dataset.illustration));
   else grade(id(page),Number(b.dataset.checkOption));
 });
 document.addEventListener('change',e=>{
   if(e.target.id==='bookUnit')location.hash=page+'/'+e.target.value+(route[2]==='lab'?'/lab':'');
 });
 document.addEventListener('input',e=>{
   if(e.target.id!=='bookSearch')return;
   const query=e.target.value;
   $('#bookResults').innerHTML=listing(query);
   const selected=norm(query)?'all':U.find(u=>u.id===route[1])?.id||'all';
   $('#bookUnit').value=selected;
   for (const a of $$('[data-chapter]')){
      if(a.dataset.chapter===selected)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
   }
 });
 return {index,row,models,page:lessonPage,mastery,keywords};
})();
