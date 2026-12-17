// Practice Book reader. Original question and
// scoring-guide regions are loaded separately, including in the offline ZIP.
const practiceUI=(()=>{
 const t=trLevel,bank=PRACTICE,byId=new Map(bank.map(q=>[q.id,q]));
 const topics=new Map(T.map(x=>[x.ref,x]));
 const byTopic=new Map(T.map(x=>[x.ref,bank.filter(q=>practiceRef(q,x.ref)===x.ref)]));
 const refOf=e=>practiceRef(byId.get(e.id),e.ref);
 const itemPath=(q,ref)=>'practice/item/'+q.id+(ref&&ref!==q.ref?'/'+topics.get(ref).id:'');
 const newSeed=()=>(Math.random()*2**31)|0;
 let upcoming=newSeed();
 const levelsByKind=Object.fromEntries(['MCQ','FRQ'].map(kind=>[kind,new Set(bank.filter(q=>q.kind===kind).map(q=>String(q.level)))]));
 const labels=['',t('Foundation','基础'),t('Standard','标准'),t('Challenge','综合')];
 // The dashboard reads the same stats for every row. Share one plan until
 // an attempt, a manual mark, or the next due time changes the inputs.
 let snapshot;
 function plan(){
  const now=Date.now(),revision=study.revision();
  if(snapshot&&snapshot.revision===revision&&snapshot.done===state.done&&now>=snapshot.at&&now<snapshot.until)return snapshot.p;
  const mistakes=study.mistakes();
  const p=practicePlan(bank,study.events(),mistakes,now,T.filter(done).map(x=>x.ref));
  const until=mistakes.find(e=>e.due>now)?.due??Infinity;
  snapshot={at:now,until,revision,done:state.done,p};
  return p
 }
 const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const prefix='wlsa-ap1-practice-v1-';
 function load(k,fallback,store='localStorage'){
  try{return JSON.parse(window[store].getItem(prefix+k))??fallback}catch{return fallback}
 }
 function saveLocal(k,v,store='localStorage'){
  try{window[store].setItem(prefix+k,JSON.stringify(v))}catch{temporary=true}
 }
 const refs=load('stars',[]);
 let starRefs=load('starRefs',{});
 let stars=new Set(Array.isArray(refs)?refs.filter(k=>byId.has(k)):[]);
 const banks={'':'Practice Book',wb:'Practice Book'};
 const sources=Object.keys(banks);
 const sourceName=q=>banks[practiceSource(q)];
 const fresh=()=>({unit:1,term:'',kind:'',level:'',src:load('source',''),focus:'',advanced:false});
 let browse={...fresh(),...load('browse',{},'sessionStorage')};
 if(!U[browse.unit-1]||typeof browse.term!=='string')browse=fresh();
 if(!sources.includes(browse.src))browse.src='';
 // Keep a separate in-progress round per source. Migrate pre-selector rounds on first use.
 const roundKey=src=>src?'round-'+src:'round';
 const previous=load('round',null);
 if(previous?.filters?.src&&sources.includes(previous.filters.src)){
  const src=previous.filters.src;
  if(!load(roundKey(src),null))saveLocal(roundKey(src),previous);
  if(!temporary)saveLocal('round',null);
  if(location.hash==='#practice/round'){
   browse.src=src;saveLocal('source',src);saveLocal('browse',browse,'sessionStorage')
  }
 }
 function restoreRound(){
  const a=load(roundKey(browse.src),null);
  const valid=e=>byId.has(e?.id)&&(!browse.src||practiceSource(byId.get(e.id))===browse.src);
  return a?.filters&&(a.filters.src||'')===browse.src&&Array.isArray(a.steps)&&a.steps.every(valid)&&
   (a.finished||valid(a.current))?a:null
 }
 let run=restoreRound(),solo=null;
 const remember=()=>saveLocal(roundKey(browse.src),run);
 const saveBrowse=()=>saveLocal('browse',browse,'sessionStorage');
 const current=()=>route[1]==='item'?solo:run;
 const active=()=>run&&!run.finished;
 const keyForDraft=q=>'draft-'+q.id;
 const unsaved=new Map();
 const draftFor=q=>unsaved.get(q.id)??load(keyForDraft(q),'');
 function saveDraft(q,value){
  try{
   window.localStorage.setItem(prefix+keyForDraft(q),JSON.stringify(value));
   unsaved.delete(q.id)
  }catch{
   if(!unsaved.has(q.id))flash(t('Storage full or unavailable. Copy your response before closing.','本机存储空间不足或不可用，关闭前请复制作答内容。'));
   unsaved.set(q.id,value)
  }
 }
 const mastery=ref=>plan().status(ref)?.ready;
 const eligible=x=>{
  const mc=byTopic.get(x.ref).filter(q=>q.kind==='MCQ');
  return mc.length>=3&&mc.filter(q=>q.level>=2).length>=2
 };
 const capacity=u=>(u?.topics||T).filter(eligible).length;
 const masteredCount=u=>{
  const p=plan();return (u?.topics||T).filter(x=>p.status(x.ref).ready).length
 };
 const num=n=>n.toLocaleString(isEnglish?'en-US':'zh-CN');
 const amount=n=>isEnglish?num(n)+(n===1?' question':' questions'):num(n)+' 题';
 const cta=(what,text,kind='blue')=>`<button type="button" class="btn ${kind}" data-act="${what}">${text}</button>`;
 const goto=hash=>{if(location.hash==='#'+hash)render();else location.hash=hash};
 const original=x=>classicLink('levels/'+x.id+'/1',x.ref+' · '+t('Original practice','原创分层练习'));
 const topicLink=x=>!byTopic.get(x.ref)?.length?original(x):active()&&refOf(run.current)===x.ref?
  btn('practice/round',t('Return to your round','回到本轮练习')+' · '+x.ref,'Play'):
  btn('practice/topic/'+x.id,t('Practice','练习')+' '+x.ref+' · '+x.name,'NotebookPen');
 const star=(q,ref)=>`<button class="mark pt-star ${stars.has(q.id)?'filled':''}" aria-pressed="${stars.has(q.id)}"
  data-star="${q.id}" data-focus="${practiceRef(q,ref)}" aria-label="${stars.has(q.id)?t('Remove bookmark','取消收藏'):t('Bookmark','收藏题目')}">${ic('Bookmark',22)}</button>`;
 function sourceNote(){
  return t('Selected AP Physics 1 Practice Workbook questions, including earlier exam items and adaptations. Difficulty is estimated. Original practice and its history remain available separately.','专项练习选自 AP Physics 1 Practice Workbook，含往年题与改编题。难度由本站估计。原创分层练习与原有记录单独保留。')
 }
 const inBank=(q,src=browse.src)=>!src||practiceSource(q)===src;
 const activeDue=p=>[...p.due].filter(key=>inBank(byId.get(key))).length;
 function bankPicker(items=bank){
  return '<span class="pt-source pt-source-wb">Practice Book · '+num(items.length)+'</span>'
 }
 function setSource(src){
  const changed=browse.src!==src;
  browse.src=src;
  saveLocal('source',src);saveBrowse();
  if(changed)run=restoreRound()
 }
 function switchBank(src){
  if(!sources.includes(src)||browse.src===src)return;
  setSource(src);
  render(true);
  $('[data-bank="'+src+'"]')?.focus({preventScroll:true})
 }
 function locator(q){return q.label||'Workbook 1'}
 const badge=q=>`<span class="pt-source pt-source-${practiceSource(q)}">${sourceName(q)}</span>`;
 function citation(q){
  const number=q.label?'':' · Q'+q.n;
  return `<span class="pt-origin" title="${esc(q.questionPdf)}">${badge(q)}<span>${esc(locator(q))} · p. ${q.page}${number}</span></span>`
 }
 const sourceTag=q=>`<span class="pt-origin">${badge(q)}</span>`;
 const difficultyInfo=['',
  t('Read a value, apply a definition or use one relationship.','直接读数、辨认概念或代入一个关系式。'),
  t('Choose a model, interpret a graph or connect two steps.','需要自己选模型、转换图像与公式，或衔接两步推理。'),
  t('Combine constraints, justify a derivation or design an experiment.','综合多个条件、推导论证或设计实验。')];
 const label=q=>`<span class="pt-type" title="${q.focus?groups[q.focus][0]:q.kind}">${q.kind}${q.focus?' · '+q.focus:''}</span><span class="pt-level pt-l${q.level}" title="${difficultyInfo[q.level]}">${labels[q.level]}</span>`;
 function levelHelp(){
  return `<details class="pt-help"><summary>${ic('Info',18)}${t('How selection and difficulty work','难度和选题是怎么定的？')}</summary>
   <dl>${labels.slice(1).map((label,i)=>`<div><dt>${label}</dt><dd>${difficultyInfo[i+1]}</dd></div>`).join('')}</dl>
   <p>${t('Difficulty is a site estimate of the full question. An FRQ can appear under several topics. Reviews follow the selected topic, and the total counts the question once.','难度按整题预估。跨考点 FRQ 会标出对应小问，按所选考点分别复习，题库总数只计一次。')}</p>
   <p>${t('Automatic practice prioritizes due reviews, then weak and untested topics. It skips topics you marked as known unless a mistake needs attention. A miss leads to a different problem on the same concept when possible.','自动选题优先安排到期错题、薄弱考点和未测考点。手动标记已掌握的考点会跳过，有错题时再安排。答错后会尽量换一道同考点的题巩固。')}</p>
   <p>${t('The dashboard counts only topics with enough distinct MCQs to meet the target. For topics without workbook questions, use original practice.','达标统计仅计入选择题数量和难度足够的考点。没有练习册题目的考点可使用原创分层练习。')}</p>
   <p>${t('Meet the target by getting three different MCQs right on the first try in a row, including two at Standard or above, with no review due. FRQs are self-checked and excluded from accuracy.','连续 3 道不同的选择题首次作答正确，其中至少 2 道为标准或综合，且没有到期错题，即为练习达标。FRQ 自评不计入正确率。')}</p>
   <p>${t('In FRQ filters, choose the skill you want to train. Each prompt has one main focus assigned here, including older questions with several types of tasks.','选中 FRQ 后，可在筛选中指定训练重点。每题按主要任务归入一类，旧题可能涉及多项能力。')}</p>
   <p>${sourceNote()}</p></details>`
 }
 function suggest(p){
  return p.next({seed:upcoming,filters:{src:browse.src}})
 }
 function focus(){const q=suggest(plan());return q?T.indexOf(topics.get(q.ref)):-1}
 function nextStep(i){
  if(active())return `<h2>${t('Continue your round','继续上次练习')} · ${banks[browse.src]}</h2>${btn('practice/round',t('Resume','继续练习'),'Play')}`;
  if(i<0)return `<h2>${t('No reviews due','暂无到期复习')}</h2>${btn('practice',nav.practice)}`;
  const x=T[i];
  return `<b>${t('Up next','下一步')} · ${x.ref} · ${banks[browse.src]}</b><h2>${x.name}</h2>${btn('practice/auto',t('Start a round','开始练习'),'Play')}`;
 }
 function recommendation(p){
  const q=active()?{ref:refOf(run.current)}:suggest(p),first=![...p.latest.keys()].some(key=>inBank(byId.get(key))),due=activeDue(p);
  const s=q?p.status(q.ref):null;
  let title,sub,action;
  if(active()){
   title=t('Continue','继续练习')+' · '+topics.get(q.ref).name;
   sub=t('Saved at question ','上次练到第 ')+(run.steps.length+1)+t(' of ',' 题，共 ')+run.limit+t('',' 题');
   action=btn('practice/round',t('Resume','继续练习'),'Play');
  }else if(!q){
   title=t('All caught up','暂时没有待练考点');
   sub=t('Choose a topic below to practice it again or try a free response.','可以从下方自选考点进阶，或试试自由回答题。');
   action=cta('frqs',t('Find FRQs','查看 FRQ'));
  }else if(first){
   title=t('Start with a 5-question check','先用 5 题，找到薄弱点');
   sub=t('Sample across units. A mistake brings up a similar question to check your understanding.','跨单元抽题，答错后换一道同考点的题巩固。');
   action=cta('auto',t('Start check','开始诊断')+ic('ChevronRight',19));
  }else{
   title=(due?t('Review','优先复习'):s.weak?t('Focus on','重点巩固'):t('Try next','建议练习'))+' · '+q.ref+' '+topics.get(q.ref).name;
   sub=due? (isEnglish?amount(due)+' due. Correct them, then review after 1, 3 and 7 days.':due+' 道题待复习，订正后间隔 1、3、7 天再练。'):
     t('Up to 5 questions across the course. Topics you know are skipped.','全科选题，每轮最多 5 题，自动跳过已掌握的考点。');
   action=cta('auto',t('Start round','开始练习')+ic('ChevronRight',19));
  }
  return `<section class="pt-next">
   <div><h2>${title}</h2><p>${sub}</p></div>
   <img src="${img('1.webp')}" alt="">${action}
  </section>`
 }
 const stateText=(s,x)=>s.due.some(k=>inBank(byId.get(k)))?['due',t('Review due','待复习')]:s.ready?['ok',t('Proficient','已达标')]:
  s.weak?['due',t('Needs work','需巩固')]:done(x)?['ok',t('Marked known','已标掌握')]:
  s.seen.size?['on',t('In progress','练习中')]:['',t('New','未练习')];
 function topicRow(x,p,filters={}){
  const matches=byTopic.get(x.ref).filter(q=>p.matches(q,filters)),mc=matches.filter(q=>q.kind==='MCQ').length,fr=matches.length-mc;
  if(!matches.length)return !byTopic.get(x.ref).length&&!filters.kind&&!filters.level?original(x):'';
  const s=p.status(x.ref),[status,txt]=stateText(s,x);
  const counts=[mc?'MCQ '+mc:'',fr?'FRQ '+fr:''].filter(Boolean).join('　');
  const available=matches.some(q=>p.available(q,'topic',x.ref));
  const text=available?t('Practice','练习'):t('Redo','重练');
  const tag=`<span class="pt-code">${x.ref}</span><span class="pt-topic-title"><strong>${x.name}</strong><span>${counts}</span></span>
  <span class="pt-status ${status}">${txt}</span><span class="pt-go">${text} ${ic('ChevronRight',17)}</span>`;
  return `<button class="pt-topic" type="button" data-choose="${x.id}" data-mode="${available?'topic':'repeat'}">${tag}</button>`
 }
 function unitLinks(u){
  const p=plan();
  const rows=u.topics.map(x=>topicRow(x,p,{src:browse.src})).join('');
  const items=[...new Set(u.topics.flatMap(x=>byTopic.get(x.ref)))];
  return bankPicker(items)+`<div class="pt-list">${rows||noSourceItems()}</div>`
 }
 const clean=s=>norm(s).replace(/['’·，、]/g,'');
 function searchTopics(q){
  const val=clean(q);
  if(!val)return U[browse.unit-1].topics;
  const short={'牛一':'2.4','牛二':'2.5','牛三':'2.3','转动牛二':'5.6'};
  if(Object.hasOwn(short,val))return [topics.get(short[val])];
  const unitNumber=/^(?:unit|u|第)?([1-8])(?:单元)?$/.exec(val);
  if(unitNumber)return U[Number(unitNumber[1])-1].topics;
  const matches=T.map(x=>{
   const direct=clean(TOPIC_NAMES[x.ref]);
   const extra=clean(searchTerms(x.ref));
   const u=unit(x);
   const score=x.ref===val?5:x.ref.startsWith(val)?4:direct.includes(val)?3:extra.includes(val)?2:
    clean(u.name+' '+titles[u.n-1]+' unit '+u.n).includes(val)?1:0;
   return {x,score}
  });
  return matches.filter(o=>o.score).sort((a,b)=>b.score-a.score).map(o=>o.x)
 }
 const inputs=()=>({level:browse.level,src:browse.src,kind:browse.kind,focus:browse.kind==='FRQ'?browse.focus:''});
 function listBody(){
  const p=plan(),term=browse.term.trim(),u=U[browse.unit-1],filters=inputs();
  const candidates=searchTopics(term);
  const matches=candidates.map(x=>topicRow(x,p,filters)).filter(Boolean);
  const elsewhere=!matches.length&&browse.src&&candidates.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,{...filters,src:''})));
  const other=!term&&!matches.length&&U.find(unit=>unit.topics.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,filters))));
  return `<div class="pt-browse">
   <div class="pt-units" aria-label="${t('Units','单元')}">${U.map(a=>`<button data-unit="${a.n}" aria-pressed="${!term&&u===a}"><span>${String(a.n).padStart(2,'0')}</span>${a.name}</button>`).join('')}</div>
   <section class="pt-topics"><div class="pt-title"><h2>${term?t('Matching topics','匹配考点'):u.name}</h2>
   <span role="status">${matches.length}${t(' topics',' 个考点')}</span></div>
   ${matches.length?`<div class="pt-list">${matches.join('')}</div>`:
     elsewhere?`<div class="pt-none"><strong>${banks[browse.src]}${t(' has no matches',' 暂无匹配题目')}</strong>
       <p>${t('Keep the topic and filters to see questions in the other bank.','保留考点和筛选条件，可查看另一题库的匹配题目。')}</p>
       ${cta('allSources',t('Show all banks','查看全部题库'))}</div>`:
     other?`<div class="pt-none"><strong>${t('No matches in this unit','本单元没有匹配题目')}</strong><p>${t('Try another unit or adjust the filters.','可切换单元或调整筛选条件。')}</p>
       <button type="button" class="btn blue" data-switch="${other.n}">${other.n} · ${other.name} ${ic('ChevronRight',17)}</button></div>`:
     `<div class="pt-none"><strong>${t('No topics match those filters','没有符合条件的题目')}</strong><p>${t('Try another keyword, source or difficulty.','试试更短的关键词，或放宽难度和来源限制。')}</p>${cta('clear',t('Reset filters','重置筛选'),'quiet')}</div>`}
   </section></div>`
 }
 const select=(key,title,items)=>`<label>${title}<select data-filter="${key}">${items.map(([val,txt])=>`<option value="${val}" ${key==='level'&&val&&browse.kind&&!levelsByKind[browse.kind]?.has(val)?'disabled':''} ${String(browse[key])===val?'selected':''}>${txt}</option>`).join('')}</select></label>`;
 function filtersBar(){
  const count=Number(!!browse.level)+Number(!!inputs().focus);
  return `<div class="pt-toolbar"><label class="pt-search">${ic('Search',22)}
   <input id="ptQuery" type="search" autocomplete="off" placeholder="${t('Find a topic, e.g. friction or 2.7','搜索考点，如「摩擦力」「牛二」或 2.7')}" aria-label="${t('Search all topics','搜索全部考点')}" value="${esc(browse.term)}"></label>
   <div class="pt-kinds" role="group" aria-label="${t('Format','题型')}">${['','MCQ','FRQ'].map(v=>`<button type="button" aria-pressed="${v===browse.kind}" data-kind="${v}">${v||t('All','全部')}</button>`).join('')}</div>
   <button class="pt-toggle" aria-expanded="${!!browse.advanced}" aria-controls="ptOptions" data-act="filters">${ic('SlidersHorizontal',19)}${t('Filters','筛选')}${count?' · '+count:''}</button></div>
   <div class="pt-options" id="ptOptions" ${browse.advanced?'':'hidden'}>
   ${select('level',t('Difficulty','难度'),[['',t('All','全部')],...labels.slice(1).map((l,i)=>[String(i+1),l])])}
   ${browse.kind==='FRQ'?select('focus',t('FRQ focus','训练重点'),[['',t('All','全部')],...Object.entries(groups).map(([code,labels])=>[code,code+' · '+labels[0]])]):''}
   ${cta('clear',t('Reset','重置'),'quiet')}</div>`
 }
 function totals(){
  const p=plan(),filters=inputs(),items=bank.filter(q=>p.matches(q,filters));
  const refs=new Set(items.flatMap(q=>[q.ref,...Object.keys(q.parts||{})]));
  return refs.size+t(' topics',' 个考点')+' · '+amount(items.length)
 }
 function directory(){
  const p=plan(),due=activeDue(p);
  requestAnimationFrame(showUnit);
  return `<div class="pt-hub"><div class="pt-heading">
   <h1>${nav.practice}</h1>${bankPicker()}<a href="#practice/wrong">${ic('History',20)}${t('Review','错题本')}${due?`<b>${due}</b>`:''}</a>
   </div>${classicMenu()}${recommendation(p)}
   <div class="pt-by-topic"><h2>${t('Choose a topic','按考点练习')}</h2><span id="ptTotals" aria-live="polite">${totals()}</span></div>
   <div id="ptFilter">${filtersBar()}</div>
   <div id="ptBody">${listBody()}</div>
   ${levelHelp()}</div>`
 }
 function updateList(all=false){
  if(!$('#ptBody'))return;
  saveBrowse();
  if(all){
   $('#ptFilter').innerHTML=filtersBar();
   $('#ptTotals').textContent=totals()
  }
  $('#ptBody').innerHTML=listBody();
  showUnit()
 }
 function showUnit(){
  const rail=$('.pt-units'),selected=$('.pt-units [aria-pressed="true"]');
  if(!selected||rail.scrollWidth<=rail.clientWidth)return;
  const a=rail.getBoundingClientRect(),b=selected.getBoundingClientRect();
  if(b.right>a.right-6)rail.scrollLeft+=b.right-a.right+6;
  if(b.left<a.left+6)rail.scrollLeft+=b.left-a.left-6
 }

 function itemRow(q,note='',ref=q.ref){
  const x=topics.get(practiceRef(q,ref)),url=itemPath(q,x.ref);
  return `<div class="pt-item"><a href="#${url}"><span><strong>${x.ref}　${x.name}</strong>${citation(q)}</span>
  <span>${q.kind} · ${labels[q.level]}</span><b>${note||t('Practice','练习')} ${ic('ChevronRight',17)}</b></a>${star(q,x.ref)}</div>`
 }
 function noSourceItems(){
  return `<div class="pt-none"><p>${t('No questions from this bank here.','当前题库在这里没有题目。')}</p>${cta('allSources',t('Show all banks','查看全部题库'),'quiet')}</div>`
 }
 function saved(){
  if(!stars.size)return '';
  const items=[...stars].reverse().map(k=>byId.get(k));
  const rows=items.filter(q=>inBank(q)).map(q=>itemRow(q,'',starRefs[q.id])).join('');
  return bankPicker(items)+`<div class="pt-list pt-bookmarks">${rows||noSourceItems()}</div>`
 }
 const back=()=>`<a class="pt-back" href="#practice">${ic('ChevronRight',18)}${t('All topics','返回专项练习')}</a>`;
 function wrong(){
  const queue=study.mistakes(),items=[...new Set(queue.map(m=>byId.get(m.key)))];
  const all=queue.filter(m=>inBank(byId.get(m.key))),due=all.filter(m=>m.due<=Date.now());
  const soon=all.filter(m=>m.due>Date.now());
  const dueItems=new Set(due.map(m=>m.key)).size;
  const date=at=>new Date(at).toLocaleDateString(isEnglish?'en-US':'zh-CN',{month:'short',day:'numeric'});
  const show=items=>`<div class="pt-list">${items.map(m=>itemRow(byId.get(m.key),m.due>Date.now()?date(m.due):t('Retry','重做'),m.ref)).join('')}</div>`;
  return `<div class="pt-hub">${back()}<div class="pt-heading"><h1>${t('Review','错题本')}</h1>${bankPicker(items)}
    ${due.length?cta('review',t('Practice due items','复习到期题')+' · '+Math.min(5,dueItems)):''}</div>
   ${all.length?`<p class="pt-explain">${t('After a correction, retry at intervals of 1, 3 and 7 days. Early retries do not advance the schedule.','订正后依次间隔 1、3、7 天再练。提前答对不会跳过下一次复习。')}</p>
    ${dueItems<due.length?`<p class="pt-explain">${t('Different topics on the same FRQ are reviewed separately. Each question appears once per round.','同一道 FRQ 的不同考点分开复习，本轮每道题只出现一次。')}</p>`:''}
    <h2 class="pt-section">${t('Due now','现在复习')} · ${due.length}</h2>
    ${due.length?show(due):`<p>${t('Nothing due today.','今天没有到期的错题。')}</p>`}
    ${soon.length?`<h2 class="pt-section">${t('Coming up','等待复习')} · ${soon.length}</h2>${show(soon)}`:''}`:
    queue.length?noSourceItems():empty(t('No mistakes yet','暂无错题'),t('Missed choices and free responses marked for review will appear here.','答错的选择题和自评需复习的 FRQ 会出现在这里。'),'practice',t('Choose a topic','选择考点'))}</div>`
 }
 const reasonText={
  review:t('Review due','错题复习'),follow:t('Try the concept again','同考点巩固'),weak:t('Needs practice','薄弱考点'),
  advance:t('Step up','进阶练习'),first:t('First check','首次检测'),fresh:t('New question','未做过'),repeat:t('Retry','自主重练')
 };
 function start(mode,filters={},redirect=false){
  filters={...filters,src:browse.src};
  const p=plan(),seed=mode==='smart'?upcoming:newSeed();
  const options={mode,filters,seed,steps:[]};
  let pick=p.next(options);
  if(!pick&&mode==='topic'&&filters.ref){
   options.mode='repeat';pick=p.next(options);
  }
  if(!pick){
   if(redirect){
    if(filters.ref){browse={...fresh(),src:browse.src,term:filters.ref,unit:+filters.ref[0]};saveBrowse()}
    history.replaceState(null,'','#practice');route=['practice'];
    return directory()
   }
   flash(t('No matching questions left.','暂无符合条件的题目。'));return
  }
  let pool=p.possible(filters,options.mode);
  if(mode==='smart')pool=pool.filter(q=>p.due.has(q.id)||(q.kind==='MCQ'&&!p.status(q.ref).skip));
  const limit=Math.min(filters.kind==='FRQ'?2:5,pool.length);
  run={...options,limit,current:pick,finished:false};upcoming=newSeed();
  remember();
  if(redirect){
   history.replaceState(null,'','#practice/round');route=['practice','round'];
   return question(run);
  }
  goto('practice/round')
 }
 const saveCurrent=()=>{if(route[1]==='item')saveLocal('solo',solo,'sessionStorage');else remember()};
 function jumpTo(node){
  const el=$(node);
  if(el)el.scrollIntoView({block:'start',behavior:'instant'})
 }
 function repaint(focus=''){
  render(true);if(focus)jumpTo(focus)
 }
 function advance(){
  if(!run||run.finished||!run.current.graded)return;
  const {id,ok,answer}=run.current;
  run.steps.push({id,ok,answer,ref:refOf(run.current),draft:byId.get(id).kind==='FRQ'?draftFor(byId.get(id)):undefined});
  pickNext()
 }
 function canMark(a){
  if(a?.mode!=='smart'||!a.current||a.current.graded||a.current.answer||a.current.shown)return false;
  const ref=refOf(a.current),s=plan().status(ref);
  return byId.get(a.current.id).kind==='MCQ'&&!s.due.length&&!s.weak&&!s.skip
 }
 function dismiss(){
  if(!canMark(run))return;
  const x=topics.get(refOf(run.current));
  (run.dismissed??=[]).push({ref:x.ref,step:run.current,index:run.steps.length});
  toggle('done',x.id);
  pickNext()
 }
 function undoDismiss(ref){
  const x=topics.get(ref),entry=run?.dismissed?.find(d=>d.ref===ref);
  if(!entry||!x||!done(x))return;
  toggle('done',x.id);
  run.dismissed=run.dismissed.filter(d=>d.ref!==ref);
  if(!run.finished&&entry.index===run.steps.length&&!run.current.graded&&!run.current.answer)run.current=entry.step;
  remember();
  render()
 }
 function undoButton(entry){
  if(!entry||!topics.has(entry.ref)||!done(topics.get(entry.ref)))return '';
  return `<div class="pt-undo"><span>${entry.ref} ${t('marked as known','已标记为掌握')}</span><button data-restore="${entry.ref}">${t('Undo','撤销')}</button></div>`
 }
 function pickNext(){
  const pick=run.steps.length<run.limit&&plan().next(run);
  run.finished=!pick;run.current=pick||null;remember();
  render()
 }
 function submit(ok,answer){
  const a=current(),step=a.current,q=byId.get(step.id);
  if(step.graded)return;
  if(q.kind==='MCQ'){
   if(!step.answer||step.answer.length!==q.key.length)return;
   ok=step.answer===q.key;answer=step.answer
  }else if(!step.shown)return;
  Object.assign(step,{graded:true,ok,answer});
  saveCurrent();
  study.record(T.indexOf(topics.get(refOf(step))),q.id,q.kind==='MCQ'?0:1,ok,answer);
  repaint();
  const msg=$('.pt-verdict');
  if(msg){
   const rect=msg.getBoundingClientRect();
   if(rect.bottom>innerHeight-68||rect.top<82)jumpTo('.pt-verdict');
   msg.focus({preventScroll:true})
  }
 }
 function choose(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||step.graded||!q.choices.includes(letter))return;
  $('[data-act="known"]')?.remove();$('.pt-undo')?.remove();
  const selected=new Set(step.answer||'');
  if(q.key.length===1)step.answer=letter;
  else{
   if(selected.has(letter))selected.delete(letter);
   else if(selected.size<q.key.length)selected.add(letter);
   else{flash(t('Deselect a choice first.','请先取消一个选项。'));return}
   step.answer=[...selected].sort().join('')
  }
  step.removed=step.removed?.filter(ch=>ch!==letter);
  saveCurrent();
  refreshChoices(step,'[data-option="'+letter+'"]')
 }
 function partControls(q,step,answer=false){
  if(!q.positions)return '';
  const focus=q.parts?.[refOf(step)];
  const selected=step.part||focus?.[0]?.toLowerCase();
  const highlighted=new Set((focus||'').toLowerCase().split(',').flatMap(label=>{
   const [first,last]=label.split('–');
   return Object.keys(q.positions).filter(k=>k>=first&&k<=(last||first))
  }));
  if(!focus&&q[answer?'a':'q'].length===1)return '';
  const title=answer?t('Scoring','评分定位'):focus?t('Focus on','重点做'):t('Jump to part','小问定位');
  const parts=Object.keys(q.positions).filter(k=>!focus||highlighted.has(k));
  return `<div class="pt-focus-part"><strong>${title}</strong>
   ${parts.map(k=>`<button type="button" data-part="${k}" aria-pressed="${selected===k}" data-side="${answer?'a':'q'}">(${focus?.includes(k.toUpperCase())?k.toUpperCase():k})</button>`).join('')}
   ${focus&&!answer?`<span>${t('Click to jump to the selected part.','点击小问，跳到对应位置')}</span>`:''}
  </div>`
 }
 function jumpPart(key,answer=false){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||answer&&!(step.graded||step.shown))return;
  const side=answer?'#ptSolution':'.pt-sheet';
  const letter=(key||step.part||q.parts?.[refOf(step)]?.[0])?.toLowerCase();
  const pos=letter&&q.positions?.[letter]?.[answer?1:0];
  if(key&&pos){
   step.part=letter;
   saveCurrent();
   for(const b of $$('[data-part]'))b.setAttribute('aria-pressed',String(b.dataset.part===letter));
  }
  if(!answer){
   $$('.pt-current-part').forEach(n=>n.classList.remove('pt-current-part'));
   const target=letter&&$('.pt-sheet [data-question-part="'+letter+'"]');
   if(!target)return jumpTo(side);
   target.classList.add('pt-current-part');
   target.scrollIntoView({block:'start',behavior:'instant'});
   return
  }
  const image=pos&&$$(side+' .pt-slices img')[pos[0]];
  if(!image)return jumpTo(side);
  const target=image.getBoundingClientRect();
  const y=target.top+target.height*pos[1];
  const sheet=$(side+' .pt-slices');
  $$('.pt-target').forEach(n=>n.remove());
  const marker=document.createElement('span');
  marker.className='pt-target';
  marker.setAttribute('aria-hidden','true');
  marker.style.top=(y-sheet.getBoundingClientRect().top)+'px';
  sheet.append(marker);
  marker.scrollIntoView({block:'start',behavior:'instant'})
 }
 // Preserve the original workbook corrections in the enlarged scan view.
 const relabelled=new Set(['WK-45','WE-3','WG-18']);
 const given={
  'WK-7':t('The trajectory is missing from the page. Assume an upward launch at an acute angle, positive y upward and negligible air resistance.',
   '原页缺少轨迹图。按斜向上抛出、竖直向上为正、忽略空气阻力作答。'),
  'WD-31':t('Figure A and figure B are missing from the page. In A the plate is horizontal, in B it is tilted. The pull is parallel to the plate in both cases.',
   '原页缺少两幅图。A 中钢板水平，B 中钢板倾斜，两种情况下拉力都平行于钢板。')
 };
 function workbookNote(q,original=false){
  if(q.src!=='wb')return '';
  const hint=given[q.id];
  const lang=isEnglish?'en':'zh-CN';
  if(relabelled.has(q.id))return `<div class="pt-repaired">
   ${original?`<ol type="A">${[...q.choices].map(k=>`<li>${reading(q,k,false)}</li>`).join('')}</ol>`:''}
   <p lang="${lang}">${t('Choice labels follow the workbook’s corrected order.','选项按站内勘误的顺序排列。')}</p></div>`;
  if(hint)return `<div class="pt-repaired" lang="${lang}"><p><b>${t('Site clarification','本站补充条件')}</b>　${hint}</p></div>`;
  if(!/^ABCDE?$/.test(q.choices)&&q.kind==='MCQ')return `<div class="pt-repaired" lang="${lang}"><p>${t('The source skips a letter. Use the labels as printed.','原页选项字母跳号，按题面所印字母选择。')}</p></div>`;
  return ''
 }
 function region(q,answer=false){
  const items=answer?q.a:q.q;
  const desc=answer?t('Scoring guide','评分说明'):t('Question','题目');
  // These page regions meet inside a figure shared with the next column.
  const joined=!answer&&['WT-7','WT-8','WD-32'].includes(q.id);
  return `<div class="pt-slices${joined?' pt-joined':''}" lang="en">${items.map(([key,w,h],i)=>
   `<span class="pt-scan" data-slice="${i}"><img width="${w}" height="${h}" ${i>1?'loading="lazy"':''} src="local-practice/slices/${key}.webp" alt="${desc} · ${q.id} · ${i+1}/${items.length}">${answer?'':paintMarks(q.id,i)}</span>`).join('')}${answer?'':workbookNote(q,true)}</div>`
 }
 const hasSolution=q=>!!(q.a.length||LOCAL_EXPLANATIONS[q.id]);
 // Only diagrams use image coordinates. Every line, choice and table cell
 // comes from the same escaped, typeset blocks for practice, review and print.
 function drawing(q,{slice:i,bounds,alt,mask}){
  const [key,w,h]=q.q[i], [x,y,cw,ch]=bounds;
  const overlay=mask?`<span class="pt-mask" style="left:${mask[0]/w*100}%;top:${mask[1]/h*100}%;width:${mask[2]/w*100}%;height:${mask[3]/h*100}%"></span>`:'';
  return `<span class="pt-crop" style="--original-width:${cw}px;aspect-ratio:${cw}/${ch}">
   <span class="pt-scan" data-slice="${i}" style="position:absolute;left:${-100*x/cw}%;top:${-100*y/ch}%;width:${100*w/cw}%">
    <img draggable="false" width="${w}" height="${h}" src="local-practice/slices/${key}.webp" alt="${esc(alt)}">
    ${overlay}${paintMarks(q.id,i)}</span></span>`
 }
 function reading(q,field,interactive=true){
  const row=PRACTICE_TEXT[q.id],option=field.length===1;
  const blocks=option?row.choices[field]:row[field];
  if(!blocks.length)return '';
  let body='';
  for(let i=0;i<blocks.length;i++){
   const block=blocks[i];
   if(typeof block==='string'){
    body+=block;
    continue
   }
   let content=drawing(q,block),height=block.bounds[3];
   // A diagram may cross a boundary between two original page regions.
   const next=blocks[i+1];
   if(next?.slice===block.slice+1&&next.bounds[2]===block.bounds[2]&&next.bounds[1]===0){
    content+=drawing(q,next);
    height+=next.bounds[3];
    i++
   }
   if(option)body+=content;
   else if(interactive)body+=figure(content,`style="--aspect:${block.bounds[2]/height}"`);
   else body+=`<div class="pt-static-figure" style="--size:${block.bounds[2]}px">${content}</div>`
  }
  const tag=option?'span':'div';
  return `<${tag} class="pt-reading" lang="en" data-reading="${field}">${body}</${tag}>`
 }
 function paper(q){
  const options=[...q.choices].map(letter=>
   `<div class="pt-static-choice"><b>(${letter})</b>${reading(q,letter,false)}</div>`).join('');
  return `<div class="pt-paper">${reading(q,'context',false)}${reading(q,'stem',false)}
   ${workbookNote(q)}${q.key.length===2?`<p>${t('Select two answers','选择两项')}</p>`:''}${options}</div>`
 }

 function magnify(sign){
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="8"/><path d="m16.5 16.5 5 5M6 10.5h9${sign>0?'M10.5 6v9':''}"/></svg>`
 }
 function figure(content,style=''){
  return `<figure class="pt-figure${style?' pt-diagram':''}" ${style}>
   <div class="pt-figure-tools">
    <button data-scale="25" aria-label="${t('Zoom in','放大')}">${magnify(1)}</button>
    <button data-scale="-25" aria-label="${t('Zoom out','缩小')}">${magnify(-1)}</button>
    <span aria-live="polite">100%</span>
    <button data-scale="0">${t('Reset','重置')}</button>
    <i></i>
    <button data-act="zoom" aria-label="${t('Enlarge original question','放大原题')}">
     <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9V3h6M3 3l7 7m5-7h6v6m0-6-7 7M3 15v6h6m-6 0 7-7m5 7h6v-6m0 6-7-7"/></svg>
    </button>
   </div>
   <div class="pt-viewport" tabindex="0"><div class="pt-zoomed">${content}</div></div>
  </figure>`
 }
 function changeScale(button){
  const fig=button.closest('.pt-figure'),body=fig.querySelector('.pt-zoomed');
  const delta=Number(button.dataset.scale),current=parseInt(body.style.width)||100;
  const scale=delta?Math.min(400,Math.max(50,current+delta)):100;
  body.style.width=scale+'%';
  fig.querySelector('.pt-figure-tools span').textContent=scale+'%';
  for(const b of fig.querySelectorAll('[data-scale]'))b.disabled=scale===400&&b.dataset.scale==='25'||scale===50&&b.dataset.scale==='-25'
 }
 function choices(q,step){
  const title=q.key.length===2?t('Select two answers','选择两项'):t('Select one answer','选择一项');
  return `<div class="pt-picks">
   ${q.key.length===2?'<h2>'+title+'</h2>':''}
   <div class="pt-options-row" role="group" aria-label="${title}">${[...q.choices].map(letter=>{
    const chosen=step.answer?.includes(letter),css=step.graded?(q.key.includes(letter)?'right':chosen?'wrong':''):'';
    const removed=!step.graded&&step.removed?.includes(letter);
    return `<div class="pt-choice${removed?' pt-removed':''}">
     <button type="button" class="${css}" data-option="${letter}" aria-pressed="${!!chosen}" ${step.graded?'disabled':''}>
      <span class="pt-letter">${letter}</span>${reading(q,letter)}${css?ic(css==='wrong'?'CircleX':'CircleCheck',20):''}
     </button>
     ${step.elimination&&!step.graded?`<button type="button" data-strike="${letter}" aria-pressed="${!!removed}" aria-label="${removed?t('Restore ','恢复 '):t('Eliminate ','排除 ')}${letter}">${removed?t('Undo','撤销'):`<span>${letter}</span>`}</button>`:''}
    </div>`
   }).join('')}</div>
  </div>`
 }
 function refreshChoices(step,focus){
  const q=byId.get(step.id),picks=$('.pt-picks');
  if(picks){
   picks.outerHTML=choices(q,step);
   restoreTextMarks(q.id);
   if(focus)$(focus)?.focus({preventScroll:true})
  }
  $('[data-act="submit"]').disabled=step.answer?.length!==q.key.length
 }
 function strike(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!step?.elimination||step.graded||!q.choices.includes(letter))return;
  const removed=new Set(step.removed);
  if(removed.has(letter))removed.delete(letter);
  else{
   removed.add(letter);
   step.answer=(step.answer||'').replace(letter,'')
  }
  step.removed=[...removed];
  saveCurrent();
  refreshChoices(step,'[data-strike="'+letter+'"]')
 }
 function nextActions(a,q){
  if(a===solo)return `${cta('retry',t('Retry','重试'),'quiet')}${btn('practice/topic/'+topics.get(refOf(a.current)).id,t('Practice','练习'))}`;
  const p=plan(),end=a.steps.length+1>=a.limit||!p.next({...a,steps:[...a.steps,a.current]});
  return cta('next',(end?t('See results','查看本轮结果'):t('Next','下一题'))+ic('ChevronRight',18))
 }
 function verdict(a,q){
  const s=a.current,mc=q.kind==='MCQ';
  const headline=mc?(s.ok?t('Correct','回答正确'):t('Incorrect','回答有误')):
    (s.ok?t('Self-checked','已自评掌握'):t('Added to review','已加入错题本'));
  return `<div class="pt-verdict ${s.ok?'pass':'miss'}" role="status" tabindex="-1">
   <b>${ic(s.ok?'CircleCheck':'CircleX',21)}${headline}</b>
   ${mc?`<p>${t('Your answer','你的答案')} <strong>${esc(s.answer)}</strong> · ${t('Key','正确答案')} <strong>${q.key}</strong></p>`:''}
   </div>
   ${hasSolution(q)?cta('solution',t('Go to explanation','查看解析'),'quiet'):''}`
 }
 function solution(q,step){
  const note=LOCAL_EXPLANATIONS[q.id]?.[isEnglish?'en':'zh'];
  const guide=region(q,true);
  return `<section class="pt-solution" id="ptSolution">
   <div class="pt-sheet-heading"><h2>${q.kind==='MCQ'?t('Explanation','答案解析'):t('Scoring guide','评分参考')}</h2>
    <span class="pt-origin" title="${esc(q.guidePdf)}">${badge(q)}<span>${!q.a.length?t('Answer key','答案出处'):t('Scoring guide','评分参考')} · p. ${q.answerPage}</span></span></div>
    ${partControls(q,step,true)}
    ${note?`<div class="pt-derivation">
      <b>${q.a.length?t('Supplementary working','本站补充推导'):t('Site explanation · original guide gives the key only','本站解析 · 原评分指南仅提供答案')}</b>
      ${note.split('\n').map(line=>'<p>'+line+'</p>').join('')}
      ${q.a.length?`<details><summary>${t('Original guide with a truncated formula','对照原评分页（原文件公式显示不全）')}</summary>${guide}</details>`:''}
    </div>`:guide}
   </section>`
 }
 // Session-only scratch work. Parse a fixed math grammar so typed input never runs as code.
 const calcState={entry:'',degrees:true,answer:0,previous:''};
 function calcValue(expression,degrees,answer){
  const clean=expression.toLowerCase().replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('√','sqrt');
  const tokens=clean.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|\S/g)||[];
  let i=0;
  const take=ch=>tokens[i]===ch&&(i++,true);
  function valid(n){if(!Number.isFinite(n))throw Error('Invalid calculation');return n}
  function group(){
   if(!take('('))throw Error('Expected (');
   const n=sum();
   if(!take(')'))throw Error('Expected )');
   return n
  }
  function atom(){
   if(tokens[i]==='(')return group();
   const name=tokens[i++];
   if(name==='π'||name==='pi')return Math.PI;
   if(name==='e')return Math.E;
   if(name==='ans')return answer;
   if(/^(sin|cos|tan|sqrt|log|ln)$/.test(name)){
    const x=group();
    if(name==='sqrt')return valid(Math.sqrt(x));
    if(name==='log')return valid(Math.log10(x));
    if(name==='ln')return valid(Math.log(x));
    const angle=degrees?(x%360)*Math.PI/180:x;
    if(name==='tan'&&Math.abs(Math.cos(angle))<1e-15)throw Error('Undefined tangent');
    if(name==='cos'&&Math.abs(angle%Math.PI)===Math.PI/2)return 0;
    if(name!=='cos'&&angle%Math.PI===0)return 0;
    return valid(Math[name](angle))
   }
   return valid(Number(name))
  }
  function power(){
   if(take('-'))return -power();
   if(take('+'))return power();
   const n=atom();
   return take('^')?valid(n**power()):n
  }
  function product(){
   let n=power();
   while(i<tokens.length){
    if(take('/'))n=valid(n/power());
    else if(take('*')||/^[a-zπ(]/.test(tokens[i]))n=valid(n*power());
    else break
   }
   return n
  }
  function sum(){
   let n=product();
   while(i<tokens.length){
    if(take('+'))n=valid(n+product());
    else if(take('-'))n=valid(n-product());
    else break
   }
   return n
  }
  const result=sum();
  if(i!==tokens.length)throw Error('Unexpected symbol');
  return result
 }
 function calculatorPanel(container){
  const state=calcState;
  const keys=['sin','cos','tan','√','^','(',')','π','ln','log','7','8','9','÷','⌫','4','5','6','×','AC','1','2','3','−','Ans','0','.','×10ˣ','+','='];
  const labels={'√':t('Square root','平方根'),'^':t('Power','乘方'),'⌫':t('Backspace','退格'),AC:t('Clear','清除'),Ans:t('Previous answer','上次结果'),'×10ˣ':t('Multiply by ten to a power','乘以十的幂'),'log':t('Base ten logarithm','常用对数'),'ln':t('Natural logarithm','自然对数')};
  container.innerHTML=`<div class="pt-calc">
   <div class="pt-calc-top"><div role="group" aria-label="${t('Angle unit','角度单位')}">
    <button type="button" data-calc-unit="deg" aria-label="${t('Degrees','角度')}">DEG</button>
    <button type="button" data-calc-unit="rad" aria-label="${t('Radians','弧度')}">RAD</button>
   </div><span role="status"></span></div>
   <input type="text" inputmode="none" maxlength="128" spellcheck="false" autocomplete="off" aria-label="${t('Calculation','计算式')}">
   <div class="pt-calc-keys">${keys.map(k=>`<button type="button" data-calc-key="${k}" ${/^[0-9.]$/.test(k)?'class="pt-digit"':''} ${labels[k]?`aria-label="${labels[k]}"`:''}>${k}</button>`).join('')}</div>
  </div>`;
  const panel=container.querySelector('.pt-calc'),input=panel.querySelector('input'),status=panel.querySelector('[role=status]');
  function units(){
   for(const b of panel.querySelectorAll('[data-calc-unit]'))b.setAttribute('aria-pressed',String(state.degrees===(b.dataset.calcUnit==='deg')))
  }
  function changed(){
   state.entry=input.value;
   state.previous=status.textContent='';
   input.removeAttribute('aria-invalid')
  }
  function press(key){
   if(key==='='){
    if(!input.value.trim())return;
    try{
     state.answer=calcValue(input.value,state.degrees,state.answer);
     status.textContent=state.previous=input.value+' =';
     input.value=state.entry=String(Number(state.answer.toPrecision(12)));
     input.removeAttribute('aria-invalid');
     input.select()
    }catch{
     status.textContent=t('Check the expression','请检查计算式');
     input.setAttribute('aria-invalid','true')
    }
    return
   }
   if(key==='AC')input.value='';
   else{
    let start=input.selectionStart,end=input.selectionEnd;
    if(key==='⌫'&&start===end)start=Math.max(0,start-1);
    if(state.previous&&/^[+−×÷^*/-]/.test(key))start=end=input.value.length;
    const value=key==='⌫'?'':key==='×10ˣ'?'×10^':/^(sin|cos|tan|√|log|ln)$/.test(key)?key+'(':key;
    if(input.value.length+value.length-(end-start)>input.maxLength)return;
    input.setRangeText(value,start,end,'end')
   }
   changed()
  }
  units();
  status.textContent=state.previous;
  input.value=state.entry;
  input.addEventListener('input',changed);
  input.addEventListener('keydown',e=>{
   if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Enter'||e.key==='='){e.preventDefault();press('=')}
   else if(state.previous&&/^[+\-*/^]$/.test(e.key))input.setSelectionRange(input.value.length,input.value.length)
  });
  panel.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.calcUnit){state.degrees=b.dataset.calcUnit==='deg';units()}
   else press(b.dataset.calcKey);
   input.focus({preventScroll:true})
  })
 }

 // Untimed practice. A single stopwatch spans rerenders of the same round.
 let clockHidden=false,clockId,startedAt,clockOwner;
 function timerText(){
  if(clockHidden)return '–:––';
  const seconds=Math.floor((Date.now()-startedAt)/1000);
  const pad=n=>String(n).padStart(2,'0');
  return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
 }
 function startClock(a){
  if(clockOwner===a)return;
  clearTimeout(clockId);
  clockOwner=a;startedAt=Date.now();
  function tick(){
   if(!$('.pt-work')){clockOwner=null;return}
   const el=$('.pt-clock [role=timer]');
   if(el)el.textContent=timerText();
   clockId=setTimeout(tick,1000)
  }
  clockId=setTimeout(tick,1000)
 }
 function navPanel(a){
  const single=a===solo,n=single?0:a.steps.length;
  const list=single?[a.current]:[...a.steps,a.current];
  const tiles=Array.from({length:single?1:a.limit},(_,i)=>{
   const entry=list[i],marked=stars.has(entry?.id);
   const status=!entry?t('Upcoming','尚未选题'):entry.skip?t('Skipped','已跳过'):
    i===n&&!entry.graded?t('Current','当前题目'):t('Answered','已作答');
   const label=(i+1)+' · '+status+(marked?' · '+t('Marked','已标记'):'');
   return `<button type="button" ${!entry?'disabled':i===n?'data-do="close" aria-current="step"':'data-history="'+i+'"'}
    aria-label="${label}" title="${label}" class="${entry&&(entry.graded||i<n&&!entry.skip)?'pt-answered':''}">${i+1}${marked?ic('Bookmark',13):''}</button>`
  });
  return `<p>${single?t('Individual practice','单题练习'):t('Review a previous response without changing your score. Upcoming questions are selected as you go.','可以回顾之前的作答，成绩不会改变。后续题目将根据作答情况选取。')}</p>
   <div class="pt-tiles">${tiles.join('')}</div>
   <div class="pt-legend"><span>${t('Answered','已作答')}</span><span>${t('Skipped','已跳过')}</span><span>${ic('Bookmark',14)}${t('Marked','已标记')}</span></div>
   <div class="pt-dialog-actions"><a href="#practice" class="btn quiet">${t('All topics','专项练习')}</a>
   <button class="btn blue" data-do="close">${t('Return to question','返回作答')}</button></div>`
 }
 function openTool(tool,index){
  const a=current(),step=a?.current;
  if(!step)return;
  const q=byId.get(step.id),x=topics.get(refOf(step));
  let body='',title=toolNames[tool];
  switch(tool){
   case 'directions':
    body=`<p>${q.kind==='FRQ'?t('Work on paper or in the response box. Open the scoring guide when you are ready to check your work.','请在纸上或答题框中作答，完成后打开评分参考进行自评。'):
     t('Select your answer, then press Next to check it.','选择答案后，点击下一步查看结果。')}</p>
     <p>${t('This practice is untimed. The clock shows time since you opened this practice screen. Mark for Review saves the item to your bookmarks on this device.','本练习不限时。计时器显示进入本次练习后的时间。标记待复习会将题目加入本机收藏。')}</p>
     <p>${t('Open More to enlarge the original question. Notes, responses and attached images stay in this browser.','点击更多中的放大原题查看细节。笔记、作答内容和图片只保存在当前浏览器。')}</p>`;
    break;
   case 'calc':break;
   case 'notes':
    body=`<label for="ptNote">${q.id} · ${t('My notes','我的笔记')}</label>
     <textarea id="ptNote" maxlength="4000" placeholder="${t('Write a note…','写下笔记…')}">${esc(load('note-'+q.id,''))}</textarea>
     <p>${t('Select text or drag across a diagram. On a touch screen, select the text and tap Apply.','可选中文字或在图上拖动。触屏上选中文字后点「应用」。')}</p>
     <div class="pt-dialog-actions"><button class="btn quiet" data-act="undoHighlight" ${highlights(q.id).length?'':'disabled'}>${t('Undo highlight','撤销高亮')}</button>
     ${cta('highlight',t('Highlight','高亮'))}</div>`;
    break;
   case 'more':{
    const reason=a.mode==='repeat'?reasonText.repeat:reasonText[step.reason];
    body=`<p>${x.ref} · ${x.name}</p>
     <div class="pt-meta">${citation(q)}<span>${q.id} · ${labels[q.level]}</span></div>
     ${reason?`<p>${reason}</p>`:''}
     <div class="pt-menu">
     ${q.kind==='FRQ'?`<button data-tool="directions">${ic('BookOpen',17)}${toolNames.directions}</button>
     <div class="pt-clock"><span role="timer" aria-label="${t('Elapsed practice time','本次练习用时')}">${timerText()}</span>
      <button data-act="clock">${clockHidden?t('Show','显示'):t('Hide','隐藏')}</button></div>`:''}
     <button data-act="original">${ic('Search',17)}${t('Enlarge original question','放大原题')}</button>
     ${a!==solo&&!step.graded?`<button data-act="skip">${t('Skip','跳过此题')}</button>
     ${canMark(a)?`<button data-act="known">${t('I know this topic','已会此考点')}</button>`:''}`:''}
     <a href="#${x.id}">${ic('BookOpen')}${t('Review concept','回顾考点')} ${x.ref}</a>
     <button data-do="language">${ic('RotateCcw')}${t('切换至中文','Switch to English')}</button>
     <button data-act="printQuestion">${ic('Printer')}${t('Print question','打印题目')}</button>
     <a href="#practice">${ic('List')}${t('All topics','返回专项练习')}</a>
     ${a===solo?'':`<button data-act="finish">${ic('CheckCheck')}${t('End round','结束本轮')}</button>`}</div>`;
    break;
   }
   case 'navigator':body=navPanel(a);break;
   case 'history':{
    const entry=a.steps?.[index];
    if(!entry)return;
    const prev=byId.get(entry.id);
    title=t('Question ','第 ')+(index+1)+t('',' 题')+' · '+prev.id;
    const status=entry.skip?t('Skipped','已跳过'):prev.kind==='FRQ'?entry.ok?t('Understood','已掌握'):t('Review','需复习'):
     t('Your answer','你的答案')+'　'+esc(entry.answer)+'　·　'+prev.key;
    body=`<p>${status}</p>${paper(prev)}${entry.draft?`<div class="pt-past-draft">${frqEditor.format(entry.draft)}</div>`:''}
     ${entry.skip?'':`<details><summary>${t('Scoring guide','评分参考')}</summary>${region(prev,true)}</details>`}
     <div class="pt-dialog-actions"><button class="btn quiet" data-tool="navigator">${toolNames.navigator}</button>
     <button class="btn blue" data-do="close">${t('Return to question','返回作答')}</button></div>`;
    break
   }
   default:return
  }
  if(!dlg.open){
   dlg.classList.add('pt-dialog');
   dlg.addEventListener('close',()=>{
    dlg.classList.remove('pt-dialog');delete dlg.dataset.panel;
    dlg.setAttribute('aria-label',t('Site search','全站搜索'));
    if(!dlg.open)dlg.innerHTML=''
   },{once:true})
  }
  dlg.dataset.panel=tool;dlg.setAttribute('aria-label',title);
  dlg.innerHTML=`<div class="pt-dialog-body"><div class="pt-dialog-title"><h2>${title}</h2>
   <button data-do="close" aria-label="${t('Close','关闭')}">${ic('X',22)}</button></div>
   <div class="pt-content">${body}</div></div>`;
  if(tool==='history')frqEditor.restoreImages(dlg);
  if(tool==='calc')calculatorPanel(dlg.querySelector('.pt-content'));
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  (dlg.querySelector('input,textarea,[aria-current]')||dlg.querySelector('button[data-do=close]'))?.focus({preventScroll:true})
 }

 // Keep older image marks in source coordinates. Text highlights are saved
 // as offsets within a paragraph, so a change in font or viewport is harmless.
 function highlights(id){
  const list=load('highlights-'+id,[]);
  return Array.isArray(list)?list.filter(h=>h&&(Array.isArray(h.ranges)||
   [h.i,h.x,h.y,h.w,h.h].every(Number.isFinite))):[]
 }
 function markableLines(){
  return $$('.pt-grid .pt-reading :is(.pt-line,th,td)')
 }
 function restoreTextMarks(id){
  const marks=highlights(id).flatMap(h=>h.ranges||[]);
  if(!marks.length)return;
  const lines=markableLines();
  for(const m of marks){
   const line=lines[m?.line];
   if(!line||!m.text||line.textContent.slice(m.start,m.end)!==m.text)continue;
   const walker=document.createTreeWalker(line,NodeFilter.SHOW_TEXT),nodes=[];
   while(walker.nextNode())nodes.push(walker.currentNode);
   let pos=0;
   for(const node of nodes){
    const start=Math.max(0,m.start-pos),end=Math.min(node.length,m.end-pos);
    pos+=node.length;
    if(start>=end)continue;
    const math=node.parentElement.closest('math');
    if(math){math.classList.add('pt-highlight');continue}
    if(node.parentElement.closest('mark'))continue;
    const range=document.createRange();
    range.setStart(node,start);range.setEnd(node,end);
    range.surroundContents(document.createElement('mark'))
   }
  }
 }
 function highlightSelection(){
  if(!$('.pt-marking'))return;
  const sel=window.getSelection();
  if(!sel.rangeCount||sel.isCollapsed)return;
  const range=sel.getRangeAt(0),ranges=[];
  markableLines().forEach((line,index)=>{
   if(!range.intersectsNode(line))return;
   function at(node,offset,fallback){
    if(!line.contains(node))return fallback;
    const prefix=document.createRange();
    prefix.selectNodeContents(line);
    prefix.setEnd(node,offset);
    return prefix.toString().length
   }
   const start=at(range.startContainer,range.startOffset,0);
   const end=at(range.endContainer,range.endOffset,line.textContent.length);
   const text=line.textContent.slice(start,end);
   if(text.trim())ranges.push({line:index,start,end,text})
  });
  if(!ranges.length)return;
  const id=current().current.id;
  saveLocal('highlights-'+id,[...highlights(id),{ranges}]);
  sel.removeAllRanges();
  restoreTextMarks(id);
  finishHighlight()
 }
 document.addEventListener('mouseup',e=>{
  if(e.button===0&&$('.pt-marking'))highlightSelection()
 });

 function paintMarks(id,i){
  return highlights(id).filter(h=>h.i===i).map(h=>
   `<span aria-hidden="true" class="pt-ink" style="left:${100*h.x}%;top:${100*h.y}%;width:${100*h.w}%;height:${100*h.h}%"></span>`).join('')
 }
 function finishHighlight(){
  $('.pt-work')?.classList.remove('pt-marking');
  $('.pt-mark-hint')?.remove()
 }
 function startHighlight(){
  dlg.close();
  const work=$('.pt-work');
  finishHighlight();
  work.classList.add('pt-marking');
  work.querySelector('.pt-sheet').insertAdjacentHTML('afterbegin',`<div class="pt-mark-hint">
   <span>${t('Select text or drag on a figure','选中文字或在图上拖动')}</span>
   <button data-act="applyHighlight">${t('Apply','应用')}</button>
   <button data-act="cancelHighlight">${t('Cancel','取消')}</button></div>`);
  jumpTo('.pt-sheet')
 }
 function markSlice(e,slice){
  const id=current().current.id,box=slice.getBoundingClientRect();
  const clamp=x=>Math.max(0,Math.min(1,x));
  const x=clamp((e.clientX-box.left)/box.width),y=clamp((e.clientY-box.top)/box.height);
  const ink=document.createElement('span');ink.className='pt-ink';
  slice.append(ink);
  function rect(ev){
   const u=clamp((ev.clientX-box.left)/box.width),v=clamp((ev.clientY-box.top)/box.height);
   const h={i:Number(slice.dataset.slice),x:Math.min(u,x),y:Math.min(v,y),w:Math.abs(x-u),h:Math.abs(y-v)};
   Object.assign(ink.style,{left:h.x*100+'%',top:h.y*100+'%',width:h.w*100+'%',height:h.h*100+'%'});
   return h
  }
  drag(e,slice,rect,ev=>{
   const h=rect(ev);
   if(ev.type!=='pointerup'||!slice.closest('.pt-marking')||h.w*box.width<3||h.h*box.height<3){ink.remove();return}
   saveLocal('highlights-'+id,[...highlights(id),h]);
   finishHighlight()
  })
 }
 function drag(e,node,move,done){
  e.preventDefault();
  node.setPointerCapture(e.pointerId);
  const onMove=ev=>{if(ev.pointerId===e.pointerId)move(ev)};
  function end(ev){
   if(ev.pointerId!==e.pointerId)return;
   node.removeEventListener('pointermove',onMove);
   node.removeEventListener('lostpointercapture',end);
   node.removeEventListener('pointerup',end);
   done?.(ev)
  }
  node.addEventListener('pointermove',onMove);
  node.addEventListener('pointerup',end);
  node.addEventListener('lostpointercapture',end)
 }
 function divide(handle,n){
  const v=Math.min(70,Math.max(30,Math.round(n)));
  handle.parentNode.style.setProperty('--pt-share',v+'%');
  handle.setAttribute('aria-valuenow',v)
 }
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  if(e.target.closest('[data-act=applyHighlight]')){e.preventDefault();return}
  const slice=e.target.closest('.pt-marking .pt-grid [data-slice]');
  if(slice)return markSlice(e,slice);
  const handle=e.target.closest('.pt-separator');
  if(!handle)return;
  const r=handle.parentNode.getBoundingClientRect();
  drag(e,handle,ev=>divide(handle,100*(ev.clientX-r.left)/r.width))
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')finishHighlight();
  if(!e.target.matches?.('.pt-separator')||!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
  e.preventDefault();
  divide(e.target,e.key==='Home'?50:Number(e.target.getAttribute('aria-valuenow'))+(e.key==='ArrowLeft'?-1:1))
 });

 // Keep the adaptive round and grading model as the source of truth.
 // The chrome is local to the two question routes, including feedback.
 const toolNames={
  directions:t('Directions','作答说明'),calc:t('Calculator','计算器'),
  notes:t('Highlights & Notes','高亮与笔记'),more:t('More','更多'),
  navigator:t('Question navigator','题目导航'),history:t('Review response','回顾作答')
 };
 const icons={
  notes:'<svg aria-hidden="true" width="32" height="14" viewBox="0 0 34 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3536 0.646443L10.0139 0.306747L9.66086 0.632594L3.16086 6.63259L3 6.78108V7V11.5L0 14H3.5L4.7 12H8H8.26759L8.41603 11.7773L13.416 4.27735L13.6434 3.93629L13.3536 3.64644L10.3536 0.646443ZM6.79289 11L4 8.2071V11H6.79289ZM4.22153 7.01442L7.92229 10.7152L12.3566 4.06371L9.98614 1.69324L4.22153 7.01442ZM20.5 0.999996H20V1.5V14V14.5H20.5H29.5H29.7071L29.8536 14.3535L33.3536 10.8535L33.5 10.7071V10.5V1.5V0.999996H33H20.5ZM21 13.5V2H32.5V10H29.5H29V10.5V13.5H21ZM30 11H31.7929L30 12.7929V11ZM22.5 5H31V4H22.5V5ZM22.5 7.5H31V6.5H22.5V7.5ZM5 14H13V13H5V14Z" fill="#151515"/> </svg>',
  calculator:'<svg aria-hidden="true" width="11" height="14" viewBox="0 0 11 14" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 13.385h10.952V.5H0v12.885zm.967-.966h9.02V1.467H.966v10.952z" fill="#1E1E1E" /> <path fill-rule="evenodd" clip-rule="evenodd" d="M1.932 5.497h7.087v-2.9H1.932v2.9zm.967-.962h5.154v-.967H2.899v.967zM1.932 7.431h1.61v-.966h-1.61v.966zM4.67 7.431H6.28v-.966H4.67v.966zM9.022 6.414H7.41V7.43h1.61V6.414zM1.932 9.357h1.61v-.966h-1.61v.966zM4.67 9.357H6.28v-.966H4.67v.966zM9.022 8.39H7.41v.967h1.61v-.966zM1.934 11.293h1.61v-.967h-1.61v.967zM4.67 11.293H6.28v-.967H4.67v.967zM7.408 11.293h1.61v-.967h-1.61v.967z" fill="#1E1E1E" /> </svg>',
  reference:'<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M15.644 3.718c.099-.074.2-.145.304-.21l.29-.18c.185-.111.346-.214.484-.302.137-.091.265-.188.382-.291.17-.154.31-.324.423-.511.11-.187.165-.41.165-.665a.996.996 0 0 0-.409-.846A1.381 1.381 0 0 0 16.827.5a2.193 2.193 0 0 0-.568-.07c-.18 0-.347.017-.501.05a3.264 3.264 0 0 0-.42.122 2.32 2.32 0 0 0-.333.155 3.55 3.55 0 0 0-.24.152l-.183.98c.257-.202.5-.355.727-.456.228-.101.463-.152.706-.152.198 0 .337.043.416.129a.422.422 0 0 1 .118.297.582.582 0 0 1-.158.409 2.398 2.398 0 0 1-.416.348c-.243.162-.48.317-.71.463a5.134 5.134 0 0 0-.635.477 3.088 3.088 0 0 0-.561.67c-.157.256-.273.58-.344.972h3.358l.25-1.284a.85.85 0 0 0-.22-.081.936.936 0 0 0-.22-.027c-.062 0-.136.006-.222.02a1.01 1.01 0 0 0-.25.074l-.094.466h-1.204c.068-.094.147-.182.237-.263.09-.081.184-.16.284-.233M12.783.848H8.487a1.186 1.186 0 0 0-.31.447c-.07.173-.105.342-.105.508 0 .056.004.125.011.208.007.083.038.2.094.353h1.12L7.118 4.356 5.519.848H2.572c-.276.264-.414.616-.414 1.059 0 .07.003.142.01.218.008.076.031.218.073.425h1.432l1.618 3.549-4.005 3.819H.414C.137 10.18 0 10.533 0 10.976c0 .069.003.143.01.218.006.076.031.218.073.425h4.565c.139-.125.241-.272.312-.445a1.39 1.39 0 0 0 .103-.51c0-.054-.004-.124-.009-.207-.007-.083-.04-.2-.094-.352H3.652l2.449-2.221 1.681 3.735h2.926c.291-.262.436-.615.436-1.058 0-.07-.004-.142-.01-.218a3.156 3.156 0 0 0-.093-.425H9.63L7.928 6.14l3.755-3.59h.769c.29-.262.435-.616.435-1.057 0-.071-.003-.143-.009-.22a3.383 3.383 0 0 0-.095-.425" fill="#1E1E1E" /> </svg>',
  more:'<svg aria-hidden="true" width="4" height="14" viewBox="0 0 4 14" fill="currentColor"><circle cx="2" cy="3" r="1.15"/><circle cx="2" cy="7" r="1.15"/><circle cx="2" cy="11" r="1.15"/></svg>'
 };
 const caret='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none"/></svg>';
 const reviewMark=(q,ref)=>`<button class="pt-star" data-star="${q.id}" data-focus="${ref}" aria-pressed="${stars.has(q.id)}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>${t('Mark for Review','标记待复习')}</span></button>`;
 const toolButton=(what,icon)=>`<button type="button" data-tool="${what}" aria-haspopup="dialog">${icon}<span>${toolNames[what]}</span></button>`;
 let battery;
 function showBattery(){
  if(typeof navigator==='undefined'||!navigator.getBattery)return;
  battery??=navigator.getBattery().catch(()=>null);
  battery.then(b=>{
   if(!b)return;
   function update(){
    const el=$('.pt-battery');
    if(!el||!Number.isFinite(b.level))return;
    const level=Math.round(b.level*100);
    el.innerHTML=`${level}%<i><span style="width:${level}%"></span></i>`
   }
   update();
   if(!b.onlevelchange)b.onlevelchange=update
  })
 }
 function question(a){
  startClock(a);
  const step=a.current,q=byId.get(step.id),x=topics.get(refOf(step)),mc=q.kind==='MCQ',soloMode=a===solo;
  const lastMark=a.dismissed?.at(-1);
  const undo=lastMark?.index===a.steps?.length&&!step.graded&&!step.answer?undoButton(lastMark):'';
  const show=step.graded||step.shown;
  const n=soloMode?1:a.steps.length+1,limit=soloMode?1:a.limit;
  const navTitle=t('Question '+n+' of '+limit,'第 '+n+' 题，共 '+limit+' 题');
  const previous=soloMode||n===1?`<a href="#practice" class="btn quiet">${t('Back','返回')}</a>`:
   `<button class="btn quiet" data-history="${n-2}">${t('Back','上一题')}</button>`;
  const action=step.graded?nextActions(a,q):mc?
   `<button class="btn blue" data-act="submit" title="${t('Check answer','提交答案')}" ${step.answer?.length===q.key.length?'':'disabled'}>${t('Next','下一步')}</button>`:
   step.shown?cta('miss',t('Review','需复习'),'quiet')+cta('pass',t('Understood','已掌握')):cta('reveal',t('Next','下一步'));
  const single=!mc||!PRACTICE_TEXT[q.id].context.length;
  requestAnimationFrame(()=>{
   if($('.pt-work')?.dataset.question!==q.id)return;
   restoreTextMarks(q.id);
   if(!mc)frqEditor.mount($('.pt-frq'))
  });
  const guide=show&&hasSolution(q)?solution(q,step):'';
  showBattery();
  return `<div class="pt-work" data-question="${q.id}" data-kind="${q.kind}">
   <div class="pt-top" role="region" aria-label="${t('Practice tools','练习工具')}">
    ${mc?`<div class="pt-section-info"><h1>${t('Section I','第一部分')}</h1>
     <button type="button" data-tool="directions" aria-haspopup="dialog">${toolNames.directions}${caret}</button>
    </div>
    <div class="pt-clock"><span role="timer" aria-label="${t('Elapsed practice time','本次练习用时')}">${timerText()}</span>
     <button data-act="clock">${clockHidden?t('Show','显示'):t('Hide','隐藏')}</button></div>
    <div class="pt-battery" aria-hidden="true"></div>`:
     `<div class="pt-section-info"><h1>${t('Free-response practice','自由回答题练习')}</h1></div>`}
    <div class="pt-tools">
     ${toolButton('notes',icons.notes)}${toolButton('calc',icons.calculator)}
     <a href="AP_Physics_1_Bilingual_Reference.pdf#page=2" target="_blank" rel="noopener">${icons.reference}<span>${t('Reference','公式表')}</span></a>
     ${toolButton('more',icons.more)}
    </div>
   </div>
   <div class="pt-grid${mc?'':' pt-frq'}${single?' pt-single':''}">
    ${single?'':`<div class="pt-doc" tabindex="0" role="region" aria-label="${t('Question','题目')}">
     <article class="pt-sheet">${reading(q,'context')}</article>
     ${guide}
    </div>
    <div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="${t('Resize question panel','调整题目宽度')}"><span></span></div>`}
    <div class="pt-controls" tabindex="0" role="region" aria-label="${t('Response','作答')}">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${n}</strong>${reviewMark(q,x.ref)}
       ${mc&&!step.graded?`<button class="pt-eliminate" data-act="elimination" aria-label="${t('Eliminate choices','排除选项')}" title="${t('Eliminate choices','排除选项')}" aria-pressed="${!!step.elimination}">ABC</button>`:''}
      </div>
      ${undo}
      ${mc?`<div class="pt-prompt${single?' pt-sheet':''}">${reading(q,'stem')}${workbookNote(q)}</div>${choices(q,step)}`:
       `<article class="pt-sheet">${partControls(q,step)}${reading(q,'stem')}</article>
        ${step.graded?(draftFor(q)?`<div class="pt-past-draft">${frqEditor.format(draftFor(q))}</div>`:''):frqEditor.view(draftFor(q))}`}
      ${step.graded?verdict(a,q):''}
      ${!mc&&step.shown&&!step.graded?cta('solution',t('Go to guide','定位评分参考'),'quiet'):''}
      ${!mc&&step.shown&&q.positions?cta('prompt',t('Back to part','返回对应小问'),'quiet'):''}
      ${show?`<a href="#${x.id}" class="pt-learn">${ic('BookOpen',18)}${t('Review concept','回顾考点')} ${x.ref}${ic('ChevronRight',16)}</a>`:''}
      ${single?guide:''}
     </div>
    </div>
   </div>
   <div class="pt-bottom">
    <a href="#practice" class="pt-exit" title="${t('All topics','专项练习')}">AP Physics 1</a>
    <button class="pt-navigator" data-tool="navigator" aria-haspopup="dialog"><span>${navTitle}</span>
     <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10.3 8 5.3l5 5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="pt-actions">${step.graded&&soloMode||!mc&&!step.graded&&(step.shown||n===1)?'':previous}${action}</div>
   </div>
   <div class="pt-print">${paper(q)}${guide?region(q,true):''}</div>
  </div>`
 }
 function endRound(){
  if(!run||run.finished)return;
  if(run.current.graded){
   const {id,ok,answer}=run.current;
   run.steps.push({id,ok,answer,ref:refOf(run.current),draft:byId.get(id).kind==='FRQ'?draftFor(byId.get(id)):undefined})
  }
  if(!run.steps.length&&!run.dismissed?.length){run=null;remember();goto('practice');return}
  run.current=null;run.finished=true;remember();render()
 }
 function results(a){
  const p=plan(),answered=a.steps.filter(e=>!e.skip),mc=answered.filter(e=>byId.get(e.id).kind==='MCQ');
  const wrong=answered.filter(e=>!e.ok),allRefs=[...new Set(answered.map(refOf))];
  const targets=[...new Set(wrong.map(refOf))];
  const ready=allRefs.filter(ref=>p.status(ref).ready);
  const next=!wrong.length&&a.mode==='smart'&&answered.length?suggest(p):null;
  const focus=targets[0]||allRefs.find(ref=>!p.status(ref).ready);
  const title=wrong.length?t('Review','建议巩固')+' · '+topics.get(focus).name:
    ready.length&&ready.length===allRefs.length?t('Target met','本轮考点已达标'):t('Round complete','本轮完成');
  const insight=next?t('Up next','下一轮建议')+' · '+next.ref+' '+topics.get(next.ref).name:focus?(wrong.length?t('Revisit the principle, then try the missed questions again.','先回顾考点，再重做本轮的错题。'):
    t('Try fresh questions to confirm your understanding.','继续用新题检验掌握情况。')):
    ready.length?t('These topics will be skipped during automatic practice.','达标考点会在自动选题时跳过。'):t('No answers recorded.','本轮没有提交作答。');
  const retry=targets.length?btn('practice/wrong',t('Review mistakes','复习错题'),'History'):'';
  const extra=allRefs.length===1&&p.possible({ref:allRefs[0],kind:'FRQ',src:browse.src}).length>0;
  return `<section class="pt-results">${back()}
    <div class="pt-summary">
     <h1>${title}</h1>
     <p>${[mc.length?t('MCQ correct ','选择题答对 ')+mc.filter(e=>e.ok).length+' / '+mc.length:'',
     answered.length>mc.length?t('FRQ self-checks ','自由回答题自评 ')+(answered.length-mc.length):'',
     a.steps.length>answered.length?t('Skipped ','跳过 ')+(a.steps.length-answered.length):''].filter(Boolean).join('　·　')}</p>
     <p>${insight}</p>${(a.dismissed||[]).map(undoButton).join('')}
     <div class="actions">${retry}
      ${focus&&wrong.length?btn(topics.get(focus).id,t('Review topic','回顾考点')+' '+focus,'BookOpen','quiet'):''}
      ${next?cta('auto',t('Next round','开始下一轮')):!wrong.length&&focus&&p.possible({ref:focus,src:browse.src}).length?btn('practice/topic/'+topics.get(focus).id,t('Keep practicing','继续巩固')+' '+focus):''}
      ${extra&&!wrong.length&&ready.length?cta('harder',t('Try an FRQ','挑战 FRQ')):''}
      ${btn('practice',t('Choose a topic','选择考点'),'','quiet')}
     </div>
    </div>
    ${a.steps.length?`<h2 class="pt-section">${t('This round','本轮题目')}</h2>`:''}
    <div class="pt-list">${a.steps.map(e=>itemRow(byId.get(e.id),e.skip?t('Skipped','已跳过'):e.ok?
     (byId.get(e.id).kind==='FRQ'?t('Understood','已自查'):t('Correct','正确')):t('Review','需复习'),e.ref)).join('')}</div></section>`
 }
 function view(){
  const [,tab,k]=route;
  if(tab!=='item')leave();
  if(tab==='round'&&run)return run.finished?results(run):question(run);
  if(tab==='wrong')return wrong();
  if(tab==='bank'&&['all','wb'].includes(k)){
   browse={...fresh(),src:browse.src};
   setSource(k==='all'?'':k);
   history.replaceState(null,'','#practice');route=['practice'];
   return directory()
  }
  if(tab==='item'&&byId.has(k)){
   const ref=practiceRef(byId.get(k),id(route[3])?.ref);
   if(solo?.current?.id!==k||solo?.current?.ref!==ref){
    const saved=load('solo',null,'sessionStorage');
    solo=saved?.current?.id===k&&saved.current.ref===ref?saved:{mode:'single',current:{id:k,ref}}
   }
   return question(solo)
  }
  if(tab==='topic'&&id(k)?.ref&&!byTopic.get(id(k).ref)?.length)return '<div class="paper pathBox">'+original(id(k))+'</div>';
  if(tab==='topic'&&/^t\d+$/.test(k)&&id(k))return start('topic',{ref:id(k).ref},true);
  if(tab==='auto')return start('smart',{},true);
  if(tab==='find'&&/^t\d+$/.test(k)&&id(k)){
   browse={...fresh(),src:browse.src,term:id(k).ref,unit:Number(id(k).ref[0])};
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  if(/^u[1-8]$/.test(tab||'')||tab==='frq'||tab==='mcq'){
   browse={...fresh(),src:browse.src};
   if(tab[0]==='u')browse.unit=+tab[1];
   else browse.kind=tab.toUpperCase();
   if(tab==='frq'&&Object.hasOwn(groups,k)){browse.focus=k;browse.advanced=true}
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  return directory()
 }
 function zoom(){
  const q=byId.get(current().current.id);
  dlg.classList.add('pt-viewer');
  dlg.setAttribute('aria-label',t('Enlarged question','放大原题'));
  dlg.innerHTML=`<div class="pt-viewer-bar"><strong>${sourceTag(q)}</strong><button data-do="close" aria-label="${t('Close','关闭')}">${ic('X',24)}</button></div>
   <div class="pt-viewer-page">${region(q)}</div>`;
  dlg.addEventListener('close',()=>{
   dlg.classList.remove('pt-viewer');dlg.setAttribute('aria-label',t('Site search','全站搜索'))
  },{once:true});
  dlg.showModal()
 }
 document.addEventListener('input',e=>{
  if(e.target.id==='ptNote'&&current()?.current)saveLocal('note-'+current().current.id,e.target.value);
  if(e.target.id==='ptQuery'){browse.term=e.target.value;updateList()}
  if(e.target.id==='ptDraft'&&current()?.current){
   saveDraft(byId.get(current().current.id),frqEditor.read(e.target))
  }
 });
 document.addEventListener('change',e=>{
  const f=e.target.dataset.filter;
  if(f==='level'||f==='focus'){browse[f]=e.target.value;updateList(true);$('[data-filter="'+f+'"]')?.focus({preventScroll:true})}
 });
 document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button||button.disabled)return;
  const d=button.dataset;
  if(d.star&&byId.has(d.star)){
   if(stars.has(d.star)){stars.delete(d.star);delete starRefs[d.star]}
   else{stars.add(d.star);starRefs[d.star]=practiceRef(byId.get(d.star),d.focus)}
   saveLocal('starRefs',starRefs);
   saveLocal('stars',[...stars]);flash(stars.has(d.star)?t('Bookmarked','已添加到我的收藏'):t('Bookmark removed','已取消收藏'));
   if(page==='saved')render(true);
   else if(button.closest('.pt-strip')){
    button.setAttribute('aria-pressed',String(stars.has(d.star)))
   }else button.outerHTML=star(byId.get(d.star),d.focus);
   return
  }
  if(Object.hasOwn(d,'bank'))return switchBank(d.bank);
  if(d.act==='allSources')return switchBank('');
  if(d.choose&&id(d.choose))return start(d.mode,{...(page==='practice'?inputs():{}),ref:id(d.choose).ref});
  if(page!=='practice')return;
  if(d.scale!==undefined)return changeScale(button);
  if(d.tool)return openTool(d.tool);
  if(d.history!==undefined)return openTool('history',Number(d.history));
  if(d.strike)return strike(d.strike);
  if(d.restore)return undoDismiss(d.restore);
  if(d.part)return jumpPart(d.part,d.side==='a');
  if(d.option){
   const selection=window.getSelection?.();
   if($('.pt-marking')||e.detail&&selection&&!selection.isCollapsed&&button.contains(selection.anchorNode))return;
   return choose(d.option)
  }
  if(d.unit||d.switch){browse.unit=+(d.unit||d.switch);browse.term='';updateList(true);return}
  if(Object.hasOwn(d,'kind')){
   browse.kind=d.kind;
   if(d.kind!=='FRQ')browse.focus='';
   if(d.kind&&browse.level&&!levelsByKind[d.kind].has(browse.level))browse.level='';
   updateList(true);return
  }
  switch(d.act){
   case 'clock':
    clockHidden=!clockHidden;
    $('.pt-clock [role=timer]').textContent=timerText();
    button.textContent=clockHidden?t('Show','显示'):t('Hide','隐藏');break;
   case 'printQuestion':dlg.close();window.print();break;
   case 'highlight':startHighlight();break
   case 'applyHighlight':highlightSelection();break;
   case 'cancelHighlight':finishHighlight();break;
   case 'undoHighlight':{
    const id=current().current.id,marks=highlights(id);
    marks.pop();saveLocal('highlights-'+id,marks);
    dlg.close();repaint();break
   }
   case 'elimination':{
    const step=current().current;
    step.elimination=!step.elimination;saveCurrent();
    button.setAttribute('aria-pressed',String(step.elimination));
    refreshChoices(step);break
   }
   case 'filters':browse.advanced=!browse.advanced;updateList(true);break;
   case 'clear':browse={...fresh(),src:browse.src,unit:browse.unit};updateList(true);break;
   case 'frqs':browse={...fresh(),src:browse.src,kind:'FRQ'};updateList(true);jumpTo('.pt-by-topic');break;
   case 'auto':start('smart');break;
   case 'review':start('review');break;
   case 'submit':submit();break;
   case 'reveal':current().current.shown=true;saveCurrent();repaint();jumpPart(null,true);break;
   case 'pass':submit(true,'');break;
   case 'miss':submit(false,'');break;
   case 'next':advance();break;
   case 'retry':solo.current={id:solo.current.id,ref:refOf(solo.current)};saveCurrent();render();break;
   case 'finish':if(dlg.open)dlg.close();endRound();break;
   case 'original':
    dlg.addEventListener('close',zoom,{once:true});dlg.close();break;
   case 'zoom':zoom();break;
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;
   case 'harder':start('topic',{ref:refOf(run.steps.find(e=>!e.skip)),kind:'FRQ'});break;
   case 'known':if(dlg.open)dlg.close();dismiss();break;
   case 'skip':{
    if(dlg.open)dlg.close();
    if(!active()||run.current.graded)break;
    run.steps.push({id:run.current.id,ref:refOf(run.current),skip:true});
    pickNext();break;
   }
  }
 });
 document.addEventListener('keydown',e=>{
  if(dlg.open||page!=='practice'||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.repeat)return;
  if(e.target.id==='ptQuery'&&e.key==='Enter'){
   const choices=$$('[data-choose]');
   if(choices.length===1){e.preventDefault();choices[0].click()}
   return
  }
  if(!$('.pt-work')||e.target.closest('input,textarea,select,summary,[contenteditable]'))return;
  const opt=e.key.toUpperCase();
  if(/^[A-E]$/.test(opt)&&$('[data-option="'+opt+'"]')){e.preventDefault();choose(opt)}
  if(e.key==='Enter'&&!e.target.closest('button:not([data-option]),a')){
   const b=$('[data-act="submit"]:not(:disabled)')||$('[data-act="next"]');
   if(b){e.preventDefault();b.click()}
  }
 });
 window.addEventListener('storage',e=>{
  if(e.key===prefix+'starRefs')starRefs=load('starRefs',{});
  if(e.key===prefix+'stars')stars=new Set(load('stars',[]).filter(k=>byId.has(k)))
 });
 function leave(){
  if(solo){solo=null;saveLocal('solo',null,'sessionStorage')}
 }
 return {view,sourceNote,citation,sourceName,topicLink,unitLinks,saved,capacity,savedCount:()=>stars.size,mastered:x=>mastery(x.ref),masteredCount,
  nextStep,focus,leave}
})();
