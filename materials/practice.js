// One route for the private Physics 1 practice bank. Original question and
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
 const banks={'':t('All banks','全部题库'),cb:'AP Classroom',wb:'Practice Book'};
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
 const mastery=ref=>plan().status(ref)?.ready;
 const masteredCount=u=>{
  const p=plan();return (u?.topics||T).filter(x=>p.status(x.ref).ready).length
 };
 const num=n=>n.toLocaleString(isEnglish?'en-US':'zh-CN');
 const amount=n=>isEnglish?num(n)+(n===1?' question':' questions'):num(n)+' 题';
 const cta=(what,text,kind='blue')=>`<button type="button" class="btn ${kind}" data-act="${what}">${text}</button>`;
 const goto=hash=>{if(location.hash==='#'+hash)render();else location.hash=hash};
 const topicLink=x=>active()&&refOf(run.current)===x.ref?
  btn('practice/round',t('Return to your round','回到本轮练习')+' · '+x.ref,'Play'):
  btn('practice/topic/'+x.id,t('Practice','练习')+' '+x.ref+' · '+x.name,'NotebookPen');
 const star=(q,ref)=>`<button class="mark pt-star ${stars.has(q.id)?'filled':''}" aria-pressed="${stars.has(q.id)}"
  data-star="${q.id}" data-focus="${practiceRef(q,ref)}" aria-label="${stars.has(q.id)?t('Remove bookmark','取消收藏'):t('Bookmark','收藏题目')}">${ic('Bookmark',22)}</button>`;
 function sourceNote(){
  return t('AP Physics 1 only. Classroom booklets and Progress Checks are combined with selected pages from the AP Physics 1 Practice Workbook. Practice Book (workbook1.pdf) includes adapted and older exam questions. Reprints are counted under the displayed edition. Difficulty is estimated for this site.',
  '范围限 AP Physics 1。练习来自 AP Classroom 单元题、Progress Check 和 Workbook 中符合本课程的内容。Practice Book 对应 workbook1.pdf，含往年题及改编题。重复题按当前展示的版本归类，难度由本站估计。')
 }
 const inBank=(q,src=browse.src)=>!src||practiceSource(q)===src;
 const activeDue=p=>[...p.due].filter(key=>inBank(byId.get(key))).length;
 function bankPicker(items=bank){
  return `<div class="pt-banks" role="group" aria-label="${t('Question bank','题库筛选')}">${sources.map(src=>{
    const total=items.filter(q=>inBank(q,src)).length;
    return `<button type="button" data-bank="${src}" aria-pressed="${browse.src===src}">${banks[src]}<span>${num(total)}</span></button>`
  }).join('')}</div>`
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
 function locator(q){
  if(q.src==='pc')return 'Progress Check U'+q.id[1];
  if(q.src==='wb')return q.label||'Workbook 1';
  const span=/^MCQ(\d)(\d)\s*(?:(\d)(\d))?/.exec(q.file);
  if(span)return 'U'+span[1]+'.'+span[2]+(span[3]?'–'+span[3]+'.'+span[4]:'');
  return 'FRQ '+q.id.split('-')[0].slice(1)
 }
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
   <p>${t('The selected bank applies to checks, practice and review. Each bank keeps its own round. Progress is shared.','题库选择适用于诊断、专项练习和错题复习。切换题库会保留各自的练习轮次，掌握记录共用。')}</p>
   <p>${t('Automatic practice prioritizes due reviews, then weak and untested topics. It skips topics you marked as known unless a mistake needs attention. A miss leads to a different problem on the same concept when possible.','自动选题优先安排到期错题、薄弱考点和未测考点。手动标记已掌握的考点会跳过，有错题时再安排。答错后会尽量换一道同考点的题巩固。')}</p>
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
  if(!matches.length)return '';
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
   </div>${recommendation(p)}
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
  run.steps.push({id,ok,answer,ref:refOf(run.current)});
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
   if(rect.bottom>innerHeight-12||rect.top<82)jumpTo('.pt-controls');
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
  saveCurrent();
  for(const b of $$('[data-option]'))b.setAttribute('aria-pressed',String(step.answer.includes(b.dataset.option)));
  $('[data-act="submit"]').disabled=step.answer.length!==q.key.length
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
 // Errata in the supplied Workbook. Keep every numerical value and original
 // answer key intact. Only repeated labels are typeset again, in source order.
 const relabelled={
  'WK-45':['car #2 and car #3 had the same average speed','car #2','all three cars had the same average speed','car #3'],
  'WE-3':['90 J','72 J','16 J','zero'],
  'WG-18':['Only a decreasing gravitational force that acts downward','Only a constant gravitational force that acts downward','Both a constant gravitational force that acts downward and a decreasing force that acts upward','No forces act on the ball.']
 };
 const given={
  'WK-7':t('The trajectory is missing from the page. Assume an upward launch at an acute angle, positive y upward and negligible air resistance.',
   '原页缺少轨迹图。按斜向上抛出、竖直向上为正、忽略空气阻力作答。'),
  'WD-31':t('Figure A and figure B are missing from the page. In A the plate is horizontal, in B it is tilted. The pull is parallel to the plate in both cases.',
   '原页缺少两幅图。A 中钢板水平，B 中钢板倾斜，两种情况下拉力都平行于钢板。')
 };
 function workbookNote(q){
  if(q.src!=='wb')return '';
  const options=relabelled[q.id],hint=given[q.id];
  const lang=isEnglish?'en':'zh-CN';
  if(options)return `<div class="pt-repaired">
   <ol type="A">${options.map(s=>`<li>${s}</li>`).join('')}</ol>
   <p lang="${lang}">${t('The printed choices repeat a letter. Labels follow the original option order.','原页有重复字母。这里按选项原顺序标为 A–D。')}</p></div>`;
  if(hint)return `<div class="pt-repaired" lang="${lang}"><p><b>${t('Site clarification','本站补充条件')}</b>　${hint}</p></div>`;
  if(!/^ABCDE?$/.test(q.choices)&&q.kind==='MCQ')return `<div class="pt-repaired" lang="${lang}"><p>${t('The source skips a letter. Use the labels as printed.','原页选项字母跳号，按题面所印字母选择。')}</p></div>`;
  return ''
 }
 function region(q,answer=false){
  const items=answer?q.a:q.q;
  const desc=answer?t('Scoring guide','评分说明'):t('Question','题目');
  const setup=!answer&&q.group==='incline-table'?`<div class="pt-setup">
    <strong>${t('Setup recovered from the printed text','按题册文字还原的条件')}</strong>
    <p>The incline has two sections of equal length with different roughness. A block of mass M is placed on the incline. The coefficient of static friction in section 1 is μ<sub>s1</sub>. The coefficients of kinetic friction in sections 1 and 2 are μ<sub>k</sub> and 2μ<sub>k</sub>, respectively.</p>
   </div>`:'';
  // These page regions meet inside a figure shared with the next column.
  const joined=!answer&&['WT-7','WT-8','WD-32'].includes(q.id);
  return `<div class="pt-slices${joined?' pt-joined':''}" lang="en">${items.map(([key,w,h],i)=>
   `<img width="${w}" height="${h}" ${i>1?'loading="lazy"':''} src="local-practice/slices/${key}.webp" alt="${desc} · ${q.id} · ${i+1}/${items.length}">${i===0?setup:''}`).join('')}${answer?'':workbookNote(q)}</div>`
 }
 const hasSolution=q=>!!(q.a.length||LOCAL_EXPLANATIONS[q.id]);
 function choices(q,step){
  const multi=q.key.length===2;
  const title=multi?t('Select two answers','选择两项'):t('Select one answer','选择一项');
  return `<div class="pt-picks">
   <h2>${title}</h2>
   <div class="pt-options-row" role="group" aria-label="${title}">${[...q.choices].map(letter=>{
    const chosen=step.answer?.includes(letter),css=step.graded?(q.key.includes(letter)?'right':chosen?'wrong':''):'';
    return `<button type="button" class="${css}" data-option="${letter}" aria-pressed="${!!chosen}" ${step.graded?'disabled':''}>${letter}</button>`
   }).join('')}</div>
   ${step.graded?'':`<button class="btn blue" data-act="submit" ${step.answer?.length===q.key.length?'':'disabled'}>${t('Submit answer','提交答案')}</button>`}
   </div>`
 }
 function selfCheck(q,step){
  return `<div class="pt-writing"><h2>${t('Free response','自由回答题')}</h2>
   <p>${t('Work on paper or jot down your reasoning here.','在纸上作答，或在下方写下思路。')}</p>
   <textarea maxlength="6000" id="ptDraft" aria-label="${t('Your working','我的作答')}" placeholder="${t('Your notes','记录推导或结论')}">${esc(load(keyForDraft(q),''))}</textarea>
   ${step.shown?`<p>${t('Compare your work to the rubric.','对照评分参考，自评作答。')}</p>
   <div class="pt-evaluate">${cta('pass',t('Understood','已掌握'))}${cta('miss',t('Review','需复习'),'quiet')}</div>`:
   cta('reveal',t('Show scoring guide','查看评分参考'))}</div>`
 }
 function nextActions(a,q){
  if(a===solo)return `${cta('retry',t('Try again','重新作答'),'quiet')}${btn('practice/topic/'+topics.get(refOf(a.current)).id,t('Practice this topic','练习同考点'))}`;
  const p=plan(),end=a.steps.length+1>=a.limit||!p.next({...a,steps:[...a.steps,a.current]});
  return cta('next',(end?t('See results','查看本轮结果'):t('Next question','下一题'))+ic('ChevronRight',18))
 }
 function verdict(a,q){
  const s=a.current,mc=q.kind==='MCQ';
  const headline=mc?(s.ok?t('Correct','回答正确'):t('Incorrect','回答有误')):
    (s.ok?t('Self-checked','已自评掌握'):t('Added to review','已加入错题本'));
  return `<div class="pt-verdict ${s.ok?'pass':'miss'}" role="status" tabindex="-1">
   <b>${ic(s.ok?'CircleCheck':'CircleX',21)}${headline}</b>
   ${mc?`<p>${t('Your answer','你的答案')} <strong>${esc(s.answer)}</strong> · ${t('Key','正确答案')} <strong>${q.key}</strong></p>`:''}
   </div>
   <div class="pt-next-actions">${nextActions(a,q)}</div>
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
 function question(a){
  const step=a.current,q=byId.get(step.id),x=topics.get(refOf(step)),mc=q.kind==='MCQ',soloMode=a===solo;
  const focus=partControls(q,step);
  const lastMark=a.dismissed?.at(-1);
  const undo=lastMark?.index===a.steps?.length&&!step.graded&&!step.answer?undoButton(lastMark):'';
  const show=step.graded||step.shown;
  const reason=a.mode==='repeat'?reasonText.repeat:reasonText[step.reason];
  const bar=soloMode?'':`<div class="pt-roundinfo">
   <div class="pt-dots" aria-hidden="true">${Array.from({length:a.limit},(_,i)=>
    `<i class="${i<a.steps.length?(a.steps[i].skip?'skip':a.steps[i].ok?'pass':'miss'):i===a.steps.length?'now':''}"></i>`).join('')}</div>
   <span>${a.steps.length+1} / ${a.limit}</span></div>`;
  return `<div class="pt-work" data-question="${q.id}"><div class="pt-trail">${back()}${bar}</div>
   <div class="pt-question-title"><h1>${x.ref}　${x.name}</h1>${star(q,x.ref)}</div>
   <div class="pt-grid">
    <div class="pt-doc">
    <article class="pt-sheet">
     <div class="pt-sheet-heading"><div>${label(q)}</div>${sourceTag(q)}</div>
     ${focus}${region(q)}
     <button class="pt-zoom" data-act="zoom">${ic('Search',17)}${t('Enlarge','放大原题')}</button>
    </article>
    ${show&&hasSolution(q)?solution(q,step):''}
    </div>
    <div class="pt-controls">
     ${undo}<div class="pt-pane">
     ${reason?`<div class="pt-why">${reason}</div>`:''}
     ${mc?choices(q,step):step.graded?'':selfCheck(q,step)}
     ${step.graded?verdict(a,q):''}
     ${!mc&&step.shown&&!step.graded?cta('solution',t('Go to guide','定位评分参考'),'quiet'):''}
     ${!mc&&step.shown&&q.positions?cta('prompt',t('Back to part','返回对应小问'),'quiet'):''}
     <a href="#${x.id}" class="pt-learn">${ic('BookOpen',19)}${t('Review concept','回顾考点')} ${x.ref}${ic('ChevronRight',17)}</a>
     </div>
     ${!soloMode?`<div class="pt-round-links">
       ${step.graded?'':`<button data-act="skip">${t('Skip','跳过此题')}</button>`}
       ${canMark(a)?`<button data-act="known">${t('I know this topic','已会此考点')}</button>`:''}
       <button class="pt-end" data-act="finish">${t('End round','结束本轮')}</button></div>`:''}
    </div>
   </div>
   ${show&&hasSolution(q)?`<div class="pt-tail">${step.graded?nextActions(a,q):`<span>${t('Your self-check','自评结果')}</span>${cta('miss',t('Review','需复习'),'quiet')}${cta('pass',t('Understood','已掌握'))}`}</div>`:''}
  </div>`
 }

 function endRound(){
  if(!run||run.finished)return;
  if(run.current.graded){
   const {id,ok,answer}=run.current;
   run.steps.push({id,ok,answer,ref:refOf(run.current)})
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
  if(tab==='bank'&&['all','cb','wb'].includes(k)){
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
  if(e.target.id==='ptQuery'){browse.term=e.target.value;updateList()}
  if(e.target.id==='ptDraft'&&current()?.current)saveLocal(keyForDraft(byId.get(current().current.id)),e.target.value)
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
   if(page==='saved')render(true);else button.outerHTML=star(byId.get(d.star),d.focus);
   return
  }
  if(Object.hasOwn(d,'bank'))return switchBank(d.bank);
  if(d.act==='allSources')return switchBank('');
  if(d.choose&&id(d.choose))return start(d.mode,{...(page==='practice'?inputs():{}),ref:id(d.choose).ref});
  if(page!=='practice')return;
  if(d.restore)return undoDismiss(d.restore);
  if(d.part)return jumpPart(d.part,d.side==='a');
  if(d.option)return choose(d.option);
  if(d.unit||d.switch){browse.unit=+(d.unit||d.switch);browse.term='';updateList(true);return}
  if(Object.hasOwn(d,'kind')){
   browse.kind=d.kind;
   if(d.kind!=='FRQ')browse.focus='';
   if(d.kind&&browse.level&&!levelsByKind[d.kind].has(browse.level))browse.level='';
   updateList(true);return
  }
  switch(d.act){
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
   case 'finish':endRound();break;
   case 'zoom':zoom();break;
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;
   case 'harder':start('topic',{ref:refOf(run.steps.find(e=>!e.skip)),kind:'FRQ'});break;
   case 'known':dismiss();break;
   case 'skip':{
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
 return {view,sourceNote,citation,sourceName,topicLink,unitLinks,saved,savedCount:()=>stars.size,mastered:x=>mastery(x.ref),masteredCount,
  nextStep,focus,leave}
})();
