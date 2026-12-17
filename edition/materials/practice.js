// Practice Book reader. Original question and
// scoring-guide regions are loaded separately, including in the offline ZIP.
const practiceUI=(()=>{
 const bank=PRACTICE,byId=new Map(bank.map(q=>[q.id,q]));
 const inReader=()=>page==='practice';
 const t=(en,zh)=>inReader()?en:trLevel(en,zh);
 const topicName=x=>inReader()?x.en||x.name:x.name;
 const topics=new Map(T.map(x=>[x.ref,x]));
 const byTopic=new Map(T.map(x=>[x.ref,bank.filter(q=>practiceRef(q,x.ref)===x.ref)]));
 const refOf=e=>practiceRef(byId.get(e.id),e.ref);
 const itemPath=(q,ref)=>'practice/item/'+q.id+(ref&&ref!==q.ref?'/'+topics.get(ref).id:'');
 const newSeed=()=>(Math.random()*2**31)|0;
 let upcoming=newSeed();
 const levelsByKind=Object.fromEntries(['MCQ','FRQ'].map(kind=>[kind,new Set(bank.filter(q=>q.kind===kind).map(q=>String(q.level)))]));
 const levels=['','Foundation','Standard','Challenge'];
 const labels=levels;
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
 // A round has a stable order. Selection reads completed attempts only.
 const active=()=>run&&!run.finished;
 const draftKey=a=>a.mode==='single'?'single-'+a.items[0].id:roundKey(a.filters.src);
 const valid=e=>byId.has(e?.id);
 const current=()=>recordView||(route[1]==='item'?solo:run);
 let solo=null,recordView=null,clockOwner=null,startedAt=0,clockId,clockHidden=false;
 function bind(a){
  // A choice made on the retired two-answer prompt cannot answer a new question.
  if(!a.finished)for(const e of a.items){
   const version=byId.get(e.id).promptVersion;
   if(!version||e.promptVersion===version)continue;
   if(e.answer||e.removed?.length||e.marks?.length){
    e.previousDraft={answer:e.answer,removed:e.removed,marks:e.marks};
    delete e.answer;delete e.removed;delete e.marks
   }
   e.promptVersion=version
  }
  // Keep one copy of each response when serializing a sitting.
  Object.defineProperty(a,'current',{get(){return this.items[this.index]},configurable:true});
  return a
 }
 function create(options,items){
  const uid=Date.now().toString(36)+'-'+newSeed().toString(36);
  return bind({uid,mode:options.mode,filters:options.filters,items,index:0,stage:'answer',elapsed:0,finished:false})
 }
 function saveDraft(q,value){
  const a=current();
  if(!a?.current||a.finished||a.current.id!==q.id)return;
  a.current.draft=value;saveCurrent()
 }
 function saveBrowse(){saveLocal('browse',browse,'sessionStorage')}
 function resumeDraft(a){
  if(!a?.uid||!['answer','check'].includes(a.stage)||!Array.isArray(a.items)||!a.items.every(e=>valid(e)&&!e.graded)||!a.items[a.index]||a.finished||study.attempt(a.uid))return null;
  return bind(a)
 }
 function fill(options,items,limit,p=plan()){
  while(items.length<limit){
   const pick=p.next({...options,steps:items});
   if(!pick)break;
   items.push(pick)
  }
  // Daily practice permits navigation between both sections.
  return items.sort((a,b)=>Number(byId.get(a.id).kind==='FRQ')-Number(byId.get(b.id).kind==='FRQ'))
 }
 function restoreRound(){
  const data=load(roundKey(browse.src),null);
  if(data?.uid)return resumeDraft(data);
  if(!data||data.finished||!valid(data.current)||!Array.isArray(data.steps))return null;
  // Old rounds may already have posted grades. Keep them in their original log.
  const occupied=[...data.steps,data.current].filter(valid);
  const remaining=Math.max(0,data.limit-occupied.length);
  const extras=fill(data,[...occupied],occupied.length+remaining).filter(x=>!occupied.includes(x));
  const items=data.current.graded?extras:[{id:data.current.id,ref:refOf(data.current),
    answer:data.current.answer,removed:data.current.removed,draft:load('draft-'+data.current.id,'')},...extras];
  if(!items.length)return null;
  return create(data,items)
 }
 let run=null;
 function saveCurrent(){
  const a=current();
  if(!a||a.finished)return;
  const key=draftKey(a),saved=load(key,null);
  if(study.attempt(a.uid)||saved?.uid&&saved.uid!==a.uid&&a.saved)return;
  a.saved=true;
  const warn=!temporary;
  saveLocal(key,a);
  if(warn&&temporary)flash('Storage is full or unavailable. Keep this tab open and copy your work.')
 }
 function saveClock(stop=false){
  if(!clockOwner)return;
  const a=clockOwner,now=Date.now(),ms=Math.max(0,now-startedAt);
  a.elapsed+=ms;a.current.ms=(a.current.ms||0)+ms;startedAt=now;
  if(!a.finished&&!study.attempt(a.uid)&&a.saved){
   const key=draftKey(a),saved=load(key,null);
   if(!saved?.uid||saved.uid===a.uid)saveLocal(key,a)
  }
  if(stop){clockOwner=null;clearTimeout(clockId)}
 }
 const duration=ms=>{
  const seconds=Math.floor(ms/1000),pad=n=>String(n).padStart(2,'0');
  return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
 };
 function timerText(){
  return clockHidden?'–:––':duration(clockOwner?clockOwner.elapsed+Date.now()-startedAt:0)
 }
 function startClock(a){
  if(!a||clockOwner===a||a.finished)return;
  saveClock(true);
  clockOwner=a;startedAt=Date.now();
  function tick(){
   if(clockOwner!==a)return;
   const el=$('.pt-clock [role=timer]');
   if(el)el.textContent=timerText();
   clockId=setTimeout(tick,1000)
  }
  clockId=setTimeout(tick,1000)
 }
 window.addEventListener('pagehide',()=>saveClock(true));
 window.addEventListener('pageshow',()=>{if(inReader()&&$('.pt-clock'))startClock(current())});
 function filled(value){
  if(typeof value==='string')return !!value.replace(/[\s\u200B\uFEFF]/g,'');
  return Array.isArray(value)&&(value[0]==='img'||value.slice(1).some(filled))
 }
 function answered(step){
  const q=byId.get(step.id);
  return q.kind==='MCQ'?step.answer?.length===q.key.length:filled(step.draft)
 }
 function start(mode,filters={},redirect=false){
  filters={...filters,src:browse.src};
  const p=plan(),options={mode,filters,seed:mode==='smart'?upcoming:newSeed()};
  const limit=filters.kind==='FRQ'?2:5;
  let items=fill(options,[],limit,p);
  if(!items.length&&mode==='topic'){options.mode='repeat';items=fill(options,[],limit,p)}
  if(!items.length){
   if(!redirect)return flash('No matching questions left.');
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  if(active()&&typeof window.confirm==='function'&&!window.confirm('Replace the unfinished round? Your submitted attempts will stay in history.')){
   if(!redirect)return;
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  saveClock(true);
  run=create(options,items);recordView=null;upcoming=newSeed();
  run.saved=true;saveLocal(draftKey(run),run);
  if(redirect){
   history.replaceState(null,'','#practice/round');route=['practice','round'];
   return question(run)
  }
  goto('practice/round')
 }
 function jumpTo(node){$(node)?.scrollIntoView({block:'start',behavior:'instant'})}
 function repaint(focus=''){render(true);if(focus)jumpTo(focus)}
 function navigate(i,stage){
  const a=current();
  if(!a||!Number.isInteger(i)||!a.items[i]||frqEditor.busy())return;
  if(dlg.open)dlg.close();
  saveClock();a.index=i;a.stage=stage||(a.finished?'feedback':'answer');
  saveCurrent();render()
 }
 function submitRound(){
  const a=current();
  if(!a||a.finished||a.stage!=='check'||frqEditor.busy()||!a.items.every(answered))return;
  saveClock(true);
  if(!study.attempt(a.uid)){
   for(const e of a.items){
    const q=byId.get(e.id);
    e.graded=true;
    if(q.kind==='MCQ'){e.ok=e.answer===q.key;e.key=q.key}
   }
   a.finished=true;a.at=Date.now();a.stage='score';
   study.submit(a)
  }
  if(!study.isTemporary()&&load(draftKey(a),null)?.uid===a.uid)saveLocal(draftKey(a),null);
  if(a===run)run=null;
  if(a===solo)solo=null;
  goto('practice/record/'+a.uid)
 }
 function markFRQ(ok){
  const a=current(),e=a?.current;
  if(!a?.finished||a.revoked||a.stage!=='feedback'||typeof e.ok==='boolean'||byId.get(e.id).kind!=='FRQ')return;
  if(study.assess(a.uid,e.id,ok)){e.ok=ok;render(true)}
 }
 function retryAttempt(){
  const previous=recordView;
  if(!previous)return;
  if(previous.mode==='single'){
   const old=previous.items[0];
   goto(itemPath(byId.get(old.id),old.ref));return
  }
  if(active()&&!window.confirm('Replace the unfinished round and start again?'))return;
  setSource(previous.filters.src||'');
  run=create(previous,previous.items.map(({id,ref})=>({id,ref})));
  run.saved=true;saveLocal(draftKey(run),run);goto('practice/round')
 }
 function leave(){
  saveClock(true);solo=null;recordView=null
 }
 run=restoreRound();
 const mastery=ref=>plan().status(ref)?.ready;
 const eligible=x=>{
  const mc=byTopic.get(x.ref).filter(q=>q.kind==='MCQ');
  return mc.length>=3&&mc.filter(q=>q.level>=2).length>=2
 };
 const capacity=u=>(u?.topics||T).filter(eligible).length;
 const masteredCount=u=>{
  const p=plan();return (u?.topics||T).filter(x=>p.status(x.ref).ready).length
 };
 const num=n=>n.toLocaleString('en-US');
 const amount=n=>num(n)+(n===1?' question':' questions');
 const cta=(what,text,kind='blue')=>`<button type="button" class="btn ${kind}" data-act="${what}">${text}</button>`;
 const goto=hash=>{if(location.hash==='#'+hash)render();else location.hash=hash};
 const original=x=>classicLink('levels/'+x.id+'/1',x.ref+' · '+t('Original practice','原创分层练习')).replace('?lang=zh#',inReader()?'?lang=en#':'?lang=zh#');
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
  'Read a value, apply a definition or use one relationship.',
  'Choose a model, interpret a graph or connect two steps.',
  'Combine constraints, justify a derivation or design an experiment.'];
 const label=q=>`<span class="pt-type" title="${q.focus?groups[q.focus][1]:q.kind}">${q.kind}${q.focus?' · '+q.focus:''}</span><span class="pt-level pt-l${q.level}" title="${difficultyInfo[q.level]}">${labels[q.level]}</span>`;
 function levelHelp(){
  return `<details class="pt-help"><summary>${ic('Info',18)}${t('How selection and difficulty work','难度和选题是怎么定的？')}</summary>
   <dl>${labels.slice(1).map((label,i)=>`<div><dt>${label}</dt><dd>${difficultyInfo[i+1]}</dd></div>`).join('')}</dl>
   <p>${t('Difficulty is a site estimate of the full question. An FRQ can appear under several topics. Reviews follow the selected topic, and the total counts the question once.','难度按整题预估。跨考点 FRQ 会标出对应小问，按所选考点分别复习，题库总数只计一次。')}</p>
   <p>${t('Automatic practice prioritizes due reviews, then weak and untested topics. It skips topics you marked as known unless a mistake needs attention. Results guide the next round.','自动选题优先安排到期错题、薄弱考点和未测考点。手动标记已掌握的考点会跳过，有错题时再安排。答错后会尽量换一道同考点的题巩固。')}</p>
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
  return `<b>${t('Up next','下一步')} · ${x.ref} · ${banks[browse.src]}</b><h2>${topicName(x)}</h2>${btn('practice/auto',t('Start a round','开始练习'),'Play')}`;
 }
 function recommendation(p){
  const q=active()?{ref:refOf(run.current)}:suggest(p),first=![...p.latest.keys()].some(key=>inBank(byId.get(key))),due=activeDue(p);
  const s=q?p.status(q.ref):null;
  let title,sub,action;
  if(active()){
   title=t('Continue','继续练习')+' · '+topicName(topics.get(q.ref));
   sub=t('Saved at question ','上次练到第 ')+(run.index+1)+t(' of ',' 题，共 ')+run.items.length+t('',' 题');
   action=btn('practice/round',t('Resume','继续练习'),'Play');
  }else if(!q){
   title=t('All caught up','暂时没有待练考点');
   sub=t('Choose a topic below to practice it again or try a free response.','可以从下方自选考点进阶，或试试自由回答题。');
   action=cta('frqs',t('Find FRQs','查看 FRQ'));
  }else if(first){
   title=t('Start with a 5-question check','先用 5 题，找到薄弱点');
   sub=t('Answer the full set, then submit to see feedback.','跨单元抽题，答错后换一道同考点的题巩固。');
   action=cta('auto',t('Start check','开始诊断')+ic('ChevronRight',19));
  }else{
   title=(due?t('Review','优先复习'):s.weak?t('Focus on','重点巩固'):t('Try next','建议练习'))+' · '+q.ref+' '+topicName(topics.get(q.ref));
   sub=due? (inReader()?amount(due)+' due. Correct them, then review after 1, 3 and 7 days.':due+' 道题待复习，订正后间隔 1、3、7 天再练。'):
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
  const tag=`<span class="pt-code">${x.ref}</span><span class="pt-topic-title"><strong>${topicName(x)}</strong><span>${counts}</span></span>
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
   <div class="pt-units" aria-label="${t('Units','单元')}">${U.map(a=>`<button data-unit="${a.n}" aria-pressed="${!term&&u===a}"><span>${String(a.n).padStart(2,'0')}</span>${titles[a.n-1]}</button>`).join('')}</div>
   <section class="pt-topics"><div class="pt-title"><h2>${term?t('Matching topics','匹配考点'):titles[u.n-1]}</h2>
   <span role="status">${matches.length}${t(' topics',' 个考点')}</span></div>
   ${matches.length?`<div class="pt-list">${matches.join('')}</div>`:
     elsewhere?`<div class="pt-none"><strong>${banks[browse.src]}${t(' has no matches',' 暂无匹配题目')}</strong>
       <p>${t('Keep the topic and filters to see questions in the other bank.','保留考点和筛选条件，可查看另一题库的匹配题目。')}</p>
       ${cta('allSources',t('Show all banks','查看全部题库'))}</div>`:
     other?`<div class="pt-none"><strong>${t('No matches in this unit','本单元没有匹配题目')}</strong><p>${t('Try another unit or adjust the filters.','可切换单元或调整筛选条件。')}</p>
       <button type="button" class="btn blue" data-switch="${other.n}">${other.n} · ${titles[other.n-1]} ${ic('ChevronRight',17)}</button></div>`:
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
   ${browse.kind==='FRQ'?select('focus',t('FRQ focus','训练重点'),[['',t('All','全部')],...Object.entries(groups).map(([code,labels])=>[code,code+' · '+labels[1]])]):''}
   ${cta('clear',t('Reset','重置'),'quiet')}</div>`
 }
 function totals(){
  const p=plan(),filters=inputs(),items=bank.filter(q=>p.matches(q,filters));
  const refs=new Set(items.flatMap(q=>[q.ref,...Object.keys(q.parts||{})]));
  return refs.size+t(' topics',' 个考点')+' · '+amount(items.length)
 }
 function resumeSingles(){
  const drafts=bank.filter(q=>resumeDraft(load('single-'+q.id,null)));
  return drafts.length?`<details class="pt-recent"><summary>Saved individual questions (${drafts.length})</summary>
   ${drafts.map(q=>itemRow(q,'Resume',load('single-'+q.id,null)?.items?.[0]?.ref)).join('')}</details>`:''
 }
 function directory(){
  const p=plan(),due=activeDue(p);
  requestAnimationFrame(showUnit);
  return `<div class="pt-hub"><div class="pt-heading">
   <h1>AP Physics 1 Practice</h1>${bankPicker()}<a href="#practice/wrong">${ic('History',20)}${t('Review','错题本')}${due?`<b>${due}</b>`:''}</a>
   </div>${recommendation(p)}${attemptHistory()}${resumeSingles()}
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
  return `<div class="pt-item"><a href="#${url}"><span><strong>${x.ref}　${topicName(x)}</strong>${citation(q)}</span>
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
  const date=at=>new Date(at).toLocaleDateString('en-US',{month:'short',day:'numeric'});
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
 function choose(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||current().stage!=='answer'||step.graded||!q.choices.includes(letter))return;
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
   ${parts.map(k=>`<button type="button" data-part="${k}" aria-pressed="${selected===k}" data-side="${answer?'a':'q'}">${answer?'('+k+')':'Part '+k.toUpperCase()}</button>`).join('')}
   ${focus&&!answer?`<span>${t('Click to jump to the selected part.','点击小问，跳到对应位置')}</span>`:''}
  </div>`
 }
 function jumpPart(key,answer=false){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||answer&&!current().finished)return;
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
  'WK-7':'The trajectory is missing from the page. Assume an upward launch at an acute angle, positive y upward and negligible air resistance.',
  'WD-31':'Figure A and figure B are missing from the page. In A the plate is horizontal, in B it is tilted. The pull is parallel to the plate in both cases.'
 };
 function workbookNote(q,original=false){
  if(q.src!=='wb')return '';
  if(original&&q.id==='WP-15')return '<p class="pt-repaired">Retired wording. This scan asks for two true statements. The revised question asks for one false statement.</p>';
  const hint=given[q.id];
  const lang='en';
  if(relabelled.has(q.id))return `<div class="pt-repaired">
   ${original?`<ol type="A">${[...q.choices].map(k=>`<li>${reading(q,k,false)}</li>`).join('')}</ol>`:''}
   <p lang="${lang}">${t('Choice labels follow the workbook’s corrected order.','选项按站内勘误的顺序排列。')}</p></div>`;
  if(hint)return `<div class="pt-repaired" lang="${lang}"><p><b>Site clarification</b> ${hint}</p></div>`;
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
 // The offline build supplies self-contained artwork shared by practice, review and print.
 function drawing(q,{slice:i,file,width,height,alt}){
  return `<span class="pt-crop" style="--original-width:${width}px;aspect-ratio:${width}/${height}">
   <span class="pt-scan" data-slice="${i}">
    <img draggable="false" width="${width}" height="${height}" src="local-practice/figures/${file}" alt="${esc(alt)}">
    ${paintMarks(q.id,i)}</span></span>`
 }
 function reading(q,field,interactive=true){
  const row=PRACTICE_TEXT[q.id],option=field.length===1;
  const blocks=option?row.choices[field]:row[field];
  if(!blocks.length)return '';
  let body='';
  for(const block of blocks){
   if(typeof block==='string'){
    body+=block;
    continue
   }
   const content=drawing(q,block),size=`--size:${block.width}px;--aspect:${block.width/block.height}`;
   if(option){body+=content;continue}
   const visual=interactive?figure(content,`style="${size}"`):
    `<div class="pt-static-figure" style="${size}">${content}</div>`;
   body+=block.caption?`<div class="pt-captioned" role="group" aria-label="${block.caption}">
    <div class="pt-caption">${block.caption}</div>${visual}</div>`:visual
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
    <button data-act="zoom" aria-label="${t('Enlarge figure','放大图形')}">
     <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9V3h6M3 3l7 7m5-7h6v6m0-6-7 7M3 15v6h6m-6 0 7-7m5 7h6v-6m0 6-7-7"/></svg>
    </button>
   </div>
   <div class="pt-viewport" tabindex="0"><div class="pt-zoomed">${content}</div></div>
  </figure>`
 }
 function changeScale(button){
  const fig=button.closest('.pt-figure'),body=fig.querySelector('.pt-zoomed');
  const delta=Number(button.dataset.scale),current=Number(fig.dataset.zoom)||100;
  const scale=delta?Math.min(200,Math.max(50,current+delta)):100;
  fig.dataset.zoom=String(scale);
  fig.style.setProperty('--scale',scale/100);
  fig.classList.toggle('pt-enlarged',scale>100);
  if(!delta)body.parentElement.scrollTo(0,0);
  fig.querySelector('.pt-figure-tools span').textContent=scale+'%';
  for(const b of fig.querySelectorAll('[data-scale]'))b.disabled=scale===200&&b.dataset.scale==='25'||scale===50&&b.dataset.scale==='-25'
 }
 function choices(q,step){
  const title=q.key.length===2?t('Select two answers','选择两项'):t('Select one answer','选择一项');
  return `<div class="pt-picks">
   ${q.key.length===2?'<h2>'+title+'</h2>':''}
   <div class="pt-options-row" role="${q.key.length===1?'radiogroup':'group'}" aria-label="${title}">${[...q.choices].map(letter=>{
    const chosen=step.answer?.includes(letter),css=step.graded?((step.key||q.key).includes(letter)?'right':chosen?'wrong':''):'';
    const removed=!step.graded&&step.removed?.includes(letter);
    return `<div class="pt-choice${removed?' pt-removed':''}">
     <button type="button" class="${css}" data-option="${letter}" role="${q.key.length===1?'radio':'checkbox'}" aria-checked="${!!chosen}" ${step.graded?'disabled':''}>
      <span class="pt-letter">${letter}</span>${reading(q,letter)}${css?ic(css==='wrong'?'CircleX':'CircleCheck',20):''}
     </button>
     ${PRACTICE_TEXT[q.id].choices[letter].some(b=>b.file)?`<button type="button" class="pt-figure-zoom" data-enlarge="${letter}" aria-label="Enlarge choice ${letter}">${magnify(1)}</button>`:''}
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
 function explanation(q,step,print=false){
  const note=LOCAL_EXPLANATIONS[q.id]?.en;
  if(!note)return region(q,true);
  const label=q.id==='WP-15'?'Original workbook pages (retired question)':'Original scoring guide (incorrect answer label)';
  const warning=step.unscored?'<p>The original question asked for two true statements. If “smaller” means less massive, A, C and D are all true. This item does not count toward your score. The revised question asks which statement is false.</p>':'';
  return `<div class="pt-derivation">${warning}<b>${q.id==='WP-15'?'Revised question':'Corrected answer'} · ${q.key}</b>
   ${note.split('\n').map(line=>'<p>'+line+'</p>').join('')}
   ${print?'':`<details><summary>${label}</summary>${q.id==='WP-15'&&!step.unscored?region(q):''}${region(q,true)}</details>`}
  </div>`
 }
 function solution(q,step){
  return `<section class="pt-solution" id="ptSolution">
   <div class="pt-sheet-heading"><h2>${q.kind==='MCQ'?t('Explanation','答案解析'):t('Scoring guide','评分参考')}</h2>
    <span class="pt-origin" title="${esc(q.guidePdf)}">${badge(q)}<span>${!q.a.length?t('Answer key','答案出处'):t('Scoring guide','评分参考')} · p. ${q.answerPage}</span></span></div>
    ${partControls(q,step,true)}
    ${explanation(q,step)}
   </section>`
 }
 // Session-only scratch work. Parse a fixed math grammar so typed input never runs as code.
 const calcState={entry:'',degrees:true,answer:0,previous:''};
 function calcValue(expression,degrees,answer,xValue){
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
   if(name==='x'&&Number.isFinite(xValue))return xValue;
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

 // Keep Reference independent of modal tools and the answer editor. Moving
 // between items reattaches the same sheet, including expanded sections.
 let sheet;
 function referencePanel(){
  return `<div class="pt-ref-head">
   <h2>Reference</h2>
   <button type="button" data-act="expandRef" aria-label="Increase Reference size" aria-pressed="false">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">
     <path d="M1.5 9.5v5h5m-5 0L7 9m2-7.5h5v5m0-5L9 7"/>
     <path d="M7 14V9H2m5 0-5.5 5.5M9 2v5h5M9 7l5.5-5.5"/>
    </svg></button>
   <button type="button" data-act="closeRef" aria-label="Close Reference">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="m2.3 2.3 11.4 11.4M13.7 2.3 2.3 13.7"/></svg></button>
  </div>
  <div class="pt-ref-scroll" role="region" aria-label="Equations and tables" tabindex="0">
   <div class="pt-ref-actions"><button data-act="expandAll">Expand All</button><button data-act="collapseAll">Collapse All</button></div>
   ${PRACTICE_REFERENCE}
  </div>`
 }
 function mountReference(a,focus=false){
  const opener=$('.pt-tools [data-tool="reference"]');
  if(!opener||sheet?.uid!==a.uid||!sheet.open||a.finished)return;
  const {panel,scroll,top}=sheet;
  opener.setAttribute('aria-expanded','true');
  opener.setAttribute('aria-controls',panel.id);
  $('.pt-bottom').before(panel);
  scroll.scrollTop=top;
  if(focus)scroll.focus({preventScroll:true})
 }
 function toggleReference(){
  const a=current();
  if(!a||a.finished)return;
  if(sheet?.uid!==a.uid){
   const panel=document.createElement('section');
   panel.id='ptReference';panel.className='pt-reference';
   panel.setAttribute('aria-label','Reference');
   panel.innerHTML=referencePanel();
   const scroll=panel.querySelector('.pt-ref-scroll');
   sheet={uid:a.uid,panel,scroll,open:false,top:0};
   scroll.addEventListener('scroll',()=>{
    if(sheet?.scroll===scroll&&scroll.isConnected)sheet.top=scroll.scrollTop
   },{passive:true})
  }
  sheet.open=!sheet.open;
  if(sheet.open)return mountReference(a,true);
  sheet.top=sheet.scroll.scrollTop;
  sheet.panel.remove();
  const opener=$('.pt-tools [data-tool="reference"]');
  opener?.setAttribute('aria-expanded','false');
  opener?.removeAttribute('aria-controls');
  opener?.focus({preventScroll:true})
 }
 function resizeReference(button){
  const {panel,scroll}=sheet;
  const y=scroll.getBoundingClientRect().top;
  const anchor=Array.from(scroll.querySelectorAll('summary,details[open] :is(.pt-ref-eq,.pt-ref-def,.pt-ref-entry,svg,tr,h3)'))
   .find(row=>row.getBoundingClientRect().bottom>y);
  const before=anchor?.getBoundingClientRect().top;
  const wide=panel.classList.toggle('pt-wide');
  button.setAttribute('aria-label',wide?'Reduce Reference size':'Increase Reference size');
  button.setAttribute('aria-pressed',String(wide));
  if(anchor&&scroll.scrollTop>0)scroll.scrollTop+=anchor.getBoundingClientRect().top-before;
  sheet.top=scroll.scrollTop
 }
 function calculatorTools(container){
  const graph=calcState.graph||={expr:'',range:10};
  container.innerHTML=`<div class="pt-modes" role="tablist"><button role="tab" data-mode="graph">Graphing</button><button role="tab" data-mode="scientific">Scientific</button></div>
   <div class="pt-graph" role="tabpanel"><label>y = <input aria-label="Function of x" placeholder="x^2 - 4" maxlength="100" value="${esc(graph.expr)}"></label>
   <canvas width="620" height="620" aria-label="Graph of the entered function"></canvas>
   <div><button data-factor="0.5" aria-label="Zoom in">+</button><button data-factor="2" aria-label="Zoom out">−</button><button data-factor="0">Reset</button></div>
   <p role="status"></p></div><div role="tabpanel" class="pt-scientific"></div>`;
  const field=container.querySelector('.pt-graph input'),canvas=container.querySelector('canvas');
  const ctx=canvas.getContext('2d'),status=container.querySelector('.pt-graph p');
  function draw(){
   graph.expr=field.value;ctx.clearRect(0,0,620,620);
   for(let i=-5;i<=5;i++){
    ctx.strokeStyle=i?'#ddd':'#222';ctx.lineWidth=i?1:2;
    const x=310+i*62;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,620);ctx.moveTo(0,x);ctx.lineTo(620,x);ctx.stroke()
   }
   let previous=null,valid=0;ctx.strokeStyle='#334bc8';ctx.lineWidth=3;ctx.beginPath();
   if(graph.expr.trim())for(let i=0;i<=620;i++){
    try{
     const y=310-310/graph.range*calcValue(graph.expr,calcState.degrees,calcState.answer,(i-310)*graph.range/310);
     if(!Number.isFinite(y))throw Error();
     if(previous===null||Math.abs(y-previous)>600)ctx.moveTo(i,y);else ctx.lineTo(i,y);
     previous=y;valid++
    }catch{previous=null}
   }
   ctx.stroke();status.textContent=graph.expr.trim()&&!valid?'Check the function or change the scale.':`Both axes from −${graph.range} to ${graph.range} · ${calcState.degrees?'Degrees':'Radians'}`
  }
  function mode(value){
   calcState.mode=value;
   for(const b of container.querySelectorAll('[data-mode]'))b.setAttribute('aria-selected',String(value===b.dataset.mode));
   container.querySelector('.pt-graph').hidden=value!=='graph';
   container.querySelector('.pt-scientific').hidden=value==='graph';
   if(value==='graph')draw()
  }
  field.addEventListener('input',draw);
  container.addEventListener('click',e=>{
   const d=e.target.dataset;
   if(d.mode)mode(d.mode);
   if(d.factor){graph.range=Number(d.factor)?Math.min(1e5,Math.max(.01,graph.range*Number(d.factor))):10;draw()}
  });
  calculatorPanel(container.querySelector('.pt-scientific'));mode(calcState.mode||'graph')
 }
 function openTool(tool){
  const a=current(),step=a?.current;
  if(!step||a.finished&&!['navigator','revoke'].includes(tool))return;
  const q=byId.get(step.id);
  let body='',title=toolNames[tool];
  switch(tool){
   case 'directions':
    body=`<p>This untimed set has ${amount(a.items.length)}. The clock counts elapsed time.</p>
     <p>Choose the requested number of answers for each multiple-choice question. Type your free responses or attach a photo of your work.</p>
     <p>Use the question menu to revisit any answer. Complete the entire set, then submit from Check Your Work to unlock feedback.</p>`;break;
   case 'calc':break;
   case 'reference':return toggleReference();
   case 'notes':
    body=`<label for="ptNote">Notes for question ${a.index+1}</label>
     <textarea id="ptNote" maxlength="4000" placeholder="Write a note…">${esc(step.note||'')}</textarea>
     <p>Select text for highlight and underline options. Choose Highlight to mark a diagram.</p>
     ${highlights(q.id).map((h,i)=>h.ranges?`<button class="pt-quote" data-annot="${i}">${esc(h.ranges.map(r=>r.text).join(' '))}${h.note?'<br>'+esc(h.note):''}</button>`:'').join('')}
     <div class="pt-dialog-actions"><button class="btn quiet" data-act="undoHighlight" ${highlights(q.id).length?'':'disabled'}>Undo highlight</button>
     ${a.stage==='answer'?cta('highlight','Highlight'):''}</div>`;break;
   case 'more':
    body=`<div class="pt-menu">
     ${q.kind==='FRQ'&&a.stage==='answer'?partControls(q,step):''}
     <label>Display name <input id="ptName" maxlength="40" placeholder="Student" value="${esc(load('studentName',''))}"></label>
     ${a.stage==='answer'?'<button data-act="check">Go to Review Page</button><button data-act="printQuestion">Print question</button>':''}
     <button data-act="exit">Save &amp; exit</button></div>
     <p>Responses and images are saved in this browser.</p>`;break;
   case 'navigator':body=navPanel(a);break;
   case 'revoke':
    if(!a.finished||a.revoked)return;
    body=`<p>${when(a)} · ${summary(a)}</p><p>This submission will stop counting toward your accuracy, topic progress, and scheduled reviews. Your responses will remain in history.</p>
     <div class="pt-dialog-actions"><button class="btn quiet" data-do="close">Cancel</button>${cta('confirmRevoke','Revoke attempt')}</div>`;break;
   default:return
  }
  if(!dlg.open){
   const opener=document.activeElement;
   dlg.classList.add('pt-dialog');
   dlg.addEventListener('close',()=>{
    if(dlg.open)return;
    dlg.classList.remove('pt-dialog');
    delete dlg.dataset.panel;dlg.setAttribute('aria-label','Practice tools');dlg.innerHTML='';
    if(opener?.isConnected)opener.focus({preventScroll:true})
   },{once:true})
  }
  dlg.dataset.panel=tool;dlg.setAttribute('aria-label',title);
  dlg.innerHTML=`<div class="pt-dialog-body"><div class="pt-dialog-title"><h2>${title}</h2>
   <button data-do="close" aria-label="Close">${ic('X',22)}</button></div>
   <div class="pt-content">${body}</div></div>`;
  if(tool==='calc')calculatorTools(dlg.querySelector('.pt-content'));
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  (dlg.querySelector('input,textarea,[aria-current]')||dlg.querySelector('button[data-do=close]'))?.focus({preventScroll:true})
 }
 // Keep older image marks in source coordinates. Text highlights are saved
 // as offsets within a paragraph, so a change in font or viewport is harmless.
 function highlights(id){
  const step=current()?.current;
  return step?.id===id&&Array.isArray(step.marks)?step.marks:[]
 }
 function setMarks(list){
  if(current()?.finished)return;
  current().current.marks=list;saveCurrent()
 }
 function decorate(node,index){
  const h=current().current.marks[index];
  node.dataset.ink=index;
  const palette={yellow:'#ffe77d',blue:'#a9dcfa',pink:'#ffd5f4',none:'transparent'};
  node.style.backgroundColor=palette[h.color]||palette.yellow;
  if(h.line&&['solid','dotted','dashed'].includes(h.line))node.style.textDecoration='underline '+h.line;
  if(h.note){node.title=h.note;node.style.borderBottom='1px dashed #363636'}
 }
 function swatches(range,entry,index=-1){
  const a=current(),step=a.current;
  if(a.finished||!entry)return;
  const bar=document.createElement('div');
  $('.pt-inks')?.remove();
  bar.className='pt-inks';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Annotate selection');
  bar.innerHTML=`<button data-color="yellow" aria-label="Yellow highlight"></button>
   <button data-color="blue" aria-label="Blue highlight"></button>
   <button data-color="pink" aria-label="Pink highlight"></button>
   <select aria-label="Underline"><option value="">U</option><option>solid</option><option>dashed</option><option>dotted</option><option>none</option></select>
   <button data-note aria-label="Add note">${ic('NotebookPen',18)}</button>
   <button data-remove aria-label="Remove annotation">${ic('X',18)}</button>`;
  $('.pt-work').append(bar);
  const reposition=()=>{
   const rect=range.getBoundingClientRect();
   bar.style.left=Math.max(8,Math.min(innerWidth-bar.offsetWidth-8,rect.left+(rect.width-bar.offsetWidth)/2))+'px';
   bar.style.top=Math.max(8,rect.top>bar.offsetHeight+12?rect.top-bar.offsetHeight-4:Math.min(innerHeight-bar.offsetHeight-8,rect.bottom+4))+'px'
  };
  reposition();
  const ctl=new AbortController();
  function close(){ctl.abort();bar.remove()}
  window.addEventListener('resize',reposition,{signal:ctl.signal});
  document.addEventListener('scroll',reposition,{capture:true,signal:ctl.signal});
  document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))close()},{signal:ctl.signal});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()},{signal:ctl.signal});
  window.addEventListener('hashchange',close,{once:true,signal:ctl.signal});
  function apply(update){
   close();window.getSelection().removeAllRanges();
   if(current()?.current!==step)return;
   const marks=highlights(step.id).slice();
   if(index>=0)marks.splice(index,1);
   if(update)marks.push({...entry,...update});
   setMarks(marks);
   for(const n of $$('.pt-reading [data-ink]')){
    if(n.matches('mark'))n.replaceWith(...n.childNodes);
    else{n.classList.remove('pt-highlight');n.removeAttribute('style');n.removeAttribute('title');delete n.dataset.ink}
   }
   restoreTextMarks(step.id);finishHighlight()
  }
  bar.querySelector('select').onchange=e=>apply({line:e.target.value,color:entry.color||'none'});
  bar.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.color)apply({color:b.dataset.color});
   else if(b.hasAttribute('data-note')){
    const note=window.prompt('Note for this selection',entry.note||'');
    if(note!==null)apply({note:note.trim().slice(0,4000)})
   }else apply(null)
  }
 }
 document.addEventListener('click',e=>{
  const target=e.target.closest?.('[data-ink]');
  if(!target||!inReader())return;
  const i=Number(target.dataset.ink);
  swatches(target,highlights(current().current.id)[i],i)
 });
 document.addEventListener('keyup',e=>{
  if(e.shiftKey&&e.key.startsWith('Arrow')&&inReader())highlightSelection()
 });
 document.addEventListener('touchend',()=>{if(inReader())setTimeout(highlightSelection,60)});
 function markableLines(){
  return $$('.pt-grid .pt-reading :is(.pt-line,th,td)')
 }
 function restoreTextMarks(id){
  const marks=highlights(id).flatMap((h,i)=>(h.ranges||[]).map(r=>({...r,index:i})));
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
    if(math){math.classList.add('pt-highlight');decorate(math,m.index);continue}
    if(node.parentElement.closest('mark'))continue;
    const range=document.createRange();
    range.setStart(node,start);range.setEnd(node,end);
    const mark=document.createElement('mark');decorate(mark,m.index);range.surroundContents(mark)
   }
  }
 }
 function highlightSelection(){
  if(!inReader()||!$('.pt-grid')||current()?.finished||dlg.open)return;
  const sel=window.getSelection();
  if(!sel.rangeCount||sel.isCollapsed)return;
  const range=sel.getRangeAt(0),ranges=[];
  if(!sel.anchorNode?.parentElement?.closest('.pt-reading')||!sel.focusNode?.parentElement?.closest('.pt-reading'))return;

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
  if(!$('.pt-marking'))return swatches(range,{ranges});
  setMarks([...highlights(id),{ranges}]);
  sel.removeAllRanges();
  restoreTextMarks(id);
  finishHighlight()
 }
 document.addEventListener('mouseup',e=>{
  if(e.button===0)highlightSelection()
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
   setMarks([...highlights(id),h]);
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
  directions:'Directions',calc:'Calculator',
  notes:'Highlights & Notes',more:'More',
  navigator:'Question navigator',reference:'Reference',revoke:'Revoke attempt'
 };
 const icons={
  notes:'<svg aria-hidden="true" width="32" height="14" viewBox="0 0 34 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3536 0.646443L10.0139 0.306747L9.66086 0.632594L3.16086 6.63259L3 6.78108V7V11.5L0 14H3.5L4.7 12H8H8.26759L8.41603 11.7773L13.416 4.27735L13.6434 3.93629L13.3536 3.64644L10.3536 0.646443ZM6.79289 11L4 8.2071V11H6.79289ZM4.22153 7.01442L7.92229 10.7152L12.3566 4.06371L9.98614 1.69324L4.22153 7.01442ZM20.5 0.999996H20V1.5V14V14.5H20.5H29.5H29.7071L29.8536 14.3535L33.3536 10.8535L33.5 10.7071V10.5V1.5V0.999996H33H20.5ZM21 13.5V2H32.5V10H29.5H29V10.5V13.5H21ZM30 11H31.7929L30 12.7929V11ZM22.5 5H31V4H22.5V5ZM22.5 7.5H31V6.5H22.5V7.5ZM5 14H13V13H5V14Z" fill="#151515"/> </svg>',
  calculator:'<svg aria-hidden="true" width="11" height="14" viewBox="0 0 11 14" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 13.385h10.952V.5H0v12.885zm.967-.966h9.02V1.467H.966v10.952z" fill="#1E1E1E" /> <path fill-rule="evenodd" clip-rule="evenodd" d="M1.932 5.497h7.087v-2.9H1.932v2.9zm.967-.962h5.154v-.967H2.899v.967zM1.932 7.431h1.61v-.966h-1.61v.966zM4.67 7.431H6.28v-.966H4.67v.966zM9.022 6.414H7.41V7.43h1.61V6.414zM1.932 9.357h1.61v-.966h-1.61v.966zM4.67 9.357H6.28v-.966H4.67v.966zM9.022 8.39H7.41v.967h1.61v-.966zM1.934 11.293h1.61v-.967h-1.61v.967zM4.67 11.293H6.28v-.967H4.67v.967zM7.408 11.293h1.61v-.967h-1.61v.967z" fill="#1E1E1E" /> </svg>',
  reference:'<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M15.644 3.718c.099-.074.2-.145.304-.21l.29-.18c.185-.111.346-.214.484-.302.137-.091.265-.188.382-.291.17-.154.31-.324.423-.511.11-.187.165-.41.165-.665a.996.996 0 0 0-.409-.846A1.381 1.381 0 0 0 16.827.5a2.193 2.193 0 0 0-.568-.07c-.18 0-.347.017-.501.05a3.264 3.264 0 0 0-.42.122 2.32 2.32 0 0 0-.333.155 3.55 3.55 0 0 0-.24.152l-.183.98c.257-.202.5-.355.727-.456.228-.101.463-.152.706-.152.198 0 .337.043.416.129a.422.422 0 0 1 .118.297.582.582 0 0 1-.158.409 2.398 2.398 0 0 1-.416.348c-.243.162-.48.317-.71.463a5.134 5.134 0 0 0-.635.477 3.088 3.088 0 0 0-.561.67c-.157.256-.273.58-.344.972h3.358l.25-1.284a.85.85 0 0 0-.22-.081.936.936 0 0 0-.22-.027c-.062 0-.136.006-.222.02a1.01 1.01 0 0 0-.25.074l-.094.466h-1.204c.068-.094.147-.182.237-.263.09-.081.184-.16.284-.233M12.783.848H8.487a1.186 1.186 0 0 0-.31.447c-.07.173-.105.342-.105.508 0 .056.004.125.011.208.007.083.038.2.094.353h1.12L7.118 4.356 5.519.848H2.572c-.276.264-.414.616-.414 1.059 0 .07.003.142.01.218.008.076.031.218.073.425h1.432l1.618 3.549-4.005 3.819H.414C.137 10.18 0 10.533 0 10.976c0 .069.003.143.01.218.006.076.031.218.073.425h4.565c.139-.125.241-.272.312-.445a1.39 1.39 0 0 0 .103-.51c0-.054-.004-.124-.009-.207-.007-.083-.04-.2-.094-.352H3.652l2.449-2.221 1.681 3.735h2.926c.291-.262.436-.615.436-1.058 0-.07-.004-.142-.01-.218a3.156 3.156 0 0 0-.093-.425H9.63L7.928 6.14l3.755-3.59h.769c.29-.262.435-.616.435-1.057 0-.071-.003-.143-.009-.22a3.383 3.383 0 0 0-.095-.425" fill="#1E1E1E" /> </svg>',
  more:'<svg aria-hidden="true" width="4" height="14" viewBox="0 0 4 14" fill="currentColor"><circle cx="2" cy="3" r="1.15"/><circle cx="2" cy="7" r="1.15"/><circle cx="2" cy="11" r="1.15"/></svg>'
 };
 const caret='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none"/></svg>';
 const reviewMark=(q,ref)=>`<button class="pt-star" data-star="${q.id}" data-focus="${ref}" aria-pressed="${!!current().current.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>${t('Mark for Review','标记待复习')}</span></button>`;
 const toolButton=(what,icon)=>`<button type="button" data-tool="${what}" ${what==='reference'?'aria-expanded="false"':'aria-haspopup="dialog"'}>${icon}<span>${toolNames[what]}</span></button>`;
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
 function section(q){return q.kind==='MCQ'?'Section I':'Section II'}
 function status(e){
  if(e.unscored)return 'Not scored';
  if(!e.graded)return answered(e)?'Answered':e.answer?'Incomplete':'Unanswered';
  if(byId.get(e.id).kind==='FRQ')return e.ok===undefined?'Self-check pending':e.ok?'Understood':'Needs review';
  return e.ok?'Correct':'Incorrect'
 }
 function tiles(a,popup=false){
  const group=kind=>a.items.map((e,i)=>{
   if(byId.get(e.id).kind!==kind)return '';
   const label=status(e),marked=e.flag;
   const cls=e.unscored?'unscored':e.graded?(e.ok===undefined?'pending':e.ok?'correct':'missed'):answered(e)?'pt-answered':'';
   return `<button type="button" data-goto="${i}" class="${cls}" ${i===a.index&&popup?'aria-current="step"':''}
    aria-label="Question ${i+1}, ${label}${marked?', marked for review':''}">${i+1}${marked?ic('Bookmark',13):''}</button>`
  }).join('');
  const label=a.finished?`<span>Correct</span><span>Incorrect</span>${a.items.some(e=>e.unscored)?'<span class="unscored">Not scored</span>':''}<span>Pending</span>`:
   `<span>Answered</span><span>Unanswered</span><span>${ic('Bookmark',15)} For review</span>`;
  return `<div class="pt-legend ${a.finished?'pt-scored':''}">${label}</div>`+
   ['MCQ','FRQ'].map(kind=>{
    const list=group(kind);
    return list?`<h3>${kind==='MCQ'?'Section I · Multiple Choice':'Section II · Free Response'}</h3><div class="pt-tiles">${list}</div>`:''
   }).join('')
 }
 function navPanel(a){
  return tiles(a,true)+`<div class="pt-dialog-actions">${cta(a.finished?'record':'check',a.finished?'View results':'Go to Review Page')}</div>`
 }
 function chrome(a,title){
  if(sheet?.uid!==a.uid||a.finished)sheet=null;
  if(sheet?.open)requestAnimationFrame(()=>mountReference(a));
  if(a.finished)return `<div class="pt-top pt-review-bar"><div class="pt-section-info"><h1>AP Physics 1</h1>Answer review</div>
   <button class="btn quiet" data-act="record">Exit review</button></div>`;
  return `<div class="pt-top" role="region" aria-label="Practice tools">
   <div class="pt-section-info"><h1>${title}</h1><button type="button" data-tool="directions" aria-haspopup="dialog">Directions${caret}</button></div>
   <div class="pt-clock"><span role="timer" aria-label="Elapsed practice time">${timerText()}</span>
    <button data-act="clock">${clockHidden?'Show':'Hide'}</button></div>
   <div class="pt-battery" aria-hidden="true"></div>
   <div class="pt-tools">${toolButton('notes',icons.notes)}${toolButton('calc',icons.calculator)}${toolButton('reference',icons.reference)}${toolButton('more',icons.more)}</div>
  </div>`
 }
 function bottom(a,check=false){
  const name=esc(load('studentName','')||'Student');
  const backButton=cta(a.index===0&&!check?(a.finished?'record':'exit'):'back','Back','quiet');
  const actions=check?`<button class="btn blue" data-act="submit" ${a.items.every(answered)?'':'disabled'}>Submit</button>`:
    cta('forward',a.finished&&a.index===a.items.length-1?'Done':'Next');
  return `<div class="pt-bottom">
   <span class="pt-exit" title="${name}">${name}</span>
   ${check?'<span></span>':`<button class="pt-navigator" aria-haspopup="dialog" data-tool="navigator"><span>Question ${a.index+1} of ${a.items.length}</span>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 10 5-5 5 5" stroke="currentColor" stroke-width="2"/></svg></button>`}
   <div class="pt-actions">${backButton}${actions}</div></div>`
 }
 function checkWork(a){
  const missing=a.items.filter(e=>!answered(e)).length;
  return `<div class="pt-work" lang="en">${chrome(a,'Practice')}
   <div class="pt-overview"><h1>Check Your Work</h1>
    <p>Select a question to return to it. You can still change your answers.</p>
    <div class="pt-review-card"><h2>AP Physics 1</h2>${tiles(a)}</div>
    <p role="status">${missing?`Complete ${missing} more question${missing===1?'':'s'} to submit.`:'All questions are answered. Submit to see your results. You cannot change answers after submission.'}</p>
   </div>${bottom(a,true)}</div>`
 }
 function summary(a){
  const scored=a.items.filter(e=>!e.unscored),excluded=a.items.length-scored.length;
  const mc=scored.filter(e=>byId.get(e.id).kind==='MCQ');
  const pending=scored.filter(e=>e.ok===undefined).length;
  const frq=scored.length-mc.length;
  return [mc.length?`${mc.filter(e=>e.ok).length} of ${mc.length} MCQs correct`:'',
   frq?`${frq-pending} of ${frq} FRQs self-checked`:'',excluded?`${excluded} not scored`:'',duration(a.elapsed)].filter(Boolean).join(' · ')
 }
 const when=a=>new Date(a.at).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
 function attemptHistory(){
  const list=study.history();
  return list.length?`<details class="pt-recent"><summary>Attempt history (${list.length})</summary>
    ${list.map(a=>`<a href="#practice/record/${a.uid}"><strong>${when(a)}</strong><span>${a.revoked?'Revoked':summary(a)}</span>${ic('ChevronRight',16)}</a>`).join('')}</details>`:''
 }
 function results(a){
  const pending=a.items.findIndex(e=>!e.unscored&&e.ok===undefined);
  return `<div class="pt-work" lang="en"><div class="pt-top pt-review-bar"><h1>AP Physics 1</h1>${btn('practice','All practice','','quiet')}</div>
   <div class="pt-overview"><h1>${a.revoked?'Attempt revoked':'Practice complete'}</h1>
   <p>${when(a)} · ${duration(a.elapsed)} elapsed</p>
   <div class="pt-review-card">
    <h2>${a.revoked?'Excluded from your progress':summary(a)}</h2>
    ${!a.revoked&&pending!==-1?'<p>Review your free responses against the scoring guides. Only multiple-choice answers count toward accuracy.</p>':''}
    ${tiles(a)}
    <div class="pt-dialog-actions">${cta('retry','Start new attempt','quiet')}${cta('responses','Review responses')}</div>
   </div>
   ${!a.revoked?'<button class="pt-link" data-tool="revoke">Revoke attempt</button>':''}
   ${study.isTemporary()||temporary?'<p role="alert">Storage unavailable. Keep this tab open to retain your work.</p>':''}
   </div></div>`
 }
 function question(a){
  if(!a.finished)startClock(a);
  if(a.stage==='check')return checkWork(a);
  if(a.stage==='score')return results(a);
  const step=a.current,q=byId.get(step.id),x=topics.get(refOf(step)),mc=q.kind==='MCQ';
  const single=!PRACTICE_TEXT[q.id].context.length;
  const review=a.finished;
  requestAnimationFrame(()=>{
   if($('.pt-work')?.dataset.question!==q.id)return;
   restoreTextMarks(q.id);
   if(!mc){
    if(review)frqEditor.restoreImages($('.pt-grid'));
    else frqEditor.mount($('.pt-frq'))
   }
   const next=a.items[a.index+1];
   if(next&&typeof Image!=='undefined'&&!navigator.connection?.saveData){
    const entry=PRACTICE_TEXT[next.id];
    for(const block of [...entry.context,...entry.stem,...Object.values(entry.choices).flat()]){
     if(block?.file){const image=new Image();image.fetchPriority='low';image.src='local-practice/figures/'+block.file}
    }
   }
  });
  const guide=review&&hasSolution(q)?solution(q,step):'';
  const regraded=step.originalOk!==undefined?'<p>The workbook answer key was corrected. Your score now reflects the corrected key.</p>':'';
  const mark=review?`<span class="pt-outcome">${status(step)} · ${duration(step.ms||0)}</span>`:reviewMark(q,x.ref);
  const feedback=!review?'':step.unscored?`<p>Your original answer <strong>${esc(step.answer)}</strong> · Not scored. Start a new attempt to answer the revised question.</p>`:mc?`<p>Your answer <strong>${esc(step.answer)}</strong> · Correct answer <strong>${esc(step.key)}</strong></p>`:
   `<h2>Your response</h2><div class="pt-past-draft">${frqEditor.format(step.draft)}</div>
   ${!a.revoked&&step.ok===undefined?`<p>Compare your work with the scoring guide.</p><div class="pt-dialog-actions">${cta('miss','Needs review','quiet')}${cta('pass','Understood')}</div>`:''}`;
  if(!review)showBattery();
  return `<div class="pt-work" lang="en" data-question="${q.id}" data-kind="${q.kind}">
   ${chrome(a,section(q))}
   <div class="pt-grid${mc?'':' pt-frq'}${single?' pt-single':''}">
    ${single?'':`<div class="pt-doc" tabindex="0" role="region" aria-label="Question">
     <article class="pt-sheet">${reading(q,'context')}</article>${guide}
    </div><div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`}
    <div class="pt-controls" tabindex="0" role="region" aria-label="Response">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}
       ${mc&&!review?`<button class="pt-eliminate" data-act="elimination" aria-label="Eliminate choices" title="Eliminate choices" aria-pressed="${!!step.elimination}">ABC</button>`:''}
      </div>
      ${step.unscored?region(q):mc?`<div class="pt-prompt${single?' pt-sheet':''}">${step.previousDraft&&!review?'<p class="pt-repaired">This question has changed. Please select an answer to the revised question.</p>':''}${reading(q,'stem')}${workbookNote(q)}</div>${choices(q,step)}`:
       `<article class="pt-sheet">${reading(q,'stem')}</article>${review?'':frqEditor.view(step.draft||'')}`}
      ${review?`<div class="pt-response">${feedback}${regraded}${guide?cta('solution',mc?'View explanation':'View scoring guide','quiet'):''}
        ${step.note?`<p>Notes · ${esc(step.note)}</p>`:''}</div>`:''}
      ${single?guide:''}
     </div>
    </div>
   </div>
   ${bottom(a)}
   <div class="pt-print">${step.unscored?region(q):paper(q)}${guide?explanation(q,step,true):''}</div>
  </div>`
 }
 function view(){
  const [,tab,k]=route;
  if(tab!=='record')recordView=null;
  if(run&&study.attempt(run.uid))run=null;
  if(tab!=='item'&&tab!=='round')saveClock(true);
  if(tab!=='item')solo=null;
  if(tab==='record'){
   const saved=study.attempt(k);
   if(saved){
    if(recordView?.uid!==k||recordView.revoked!==saved.revoked)
     recordView=bind({...JSON.parse(JSON.stringify(saved)),stage:'score',index:0});
    return question(recordView)
   }
  }
  if(tab==='round'&&active())return question(run);
  if(tab==='wrong')return wrong();
  if(tab==='bank'&&['all','wb'].includes(k)){
   browse={...fresh(),src:browse.src};
   setSource(k==='all'?'':k);
   history.replaceState(null,'','#practice');route=['practice'];
   return directory()
  }
  if(tab==='item'&&byId.has(k)){
   const ref=practiceRef(byId.get(k),id(route[3])?.ref);
   if(solo?.current?.id!==k||solo.current.ref!==ref){
    const saved=resumeDraft(load('single-'+k,null));
    const legacy=load('solo',null,'sessionStorage')?.current;
    const step={id:k,ref};
    if(!study.history().some(a=>a.items.some(e=>e.id===k))){
     step.draft=load('draft-'+k,'');step.note=load('note-'+k,'');step.marks=load('highlights-'+k,[]);
     if(legacy?.id===k&&!legacy.graded)step.answer=legacy.answer
    }
    solo=saved&&saved.current.ref===ref?saved:create({mode:'single',filters:{}},[step])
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
 function zoom(fig){
  const q=byId.get(current().current.id);
  dlg.classList.add('pt-viewer');
  const title=fig?.closest('.pt-captioned')?.getAttribute('aria-label')||t('Figure','图形');
  dlg.setAttribute('aria-label',fig?title:t('Enlarged question','放大原题'));
  dlg.innerHTML=`<div class="pt-viewer-bar"><strong>${fig?title:sourceTag(q)}</strong><button data-do="close" aria-label="${t('Close','关闭')}">${ic('X',24)}</button></div>
   <div class="pt-viewer-page">${fig?fig.outerHTML:region(q)}</div>`;
  if(fig)dlg.querySelector('[data-act="zoom"]').remove();
  dlg.addEventListener('close',()=>{
   dlg.classList.remove('pt-viewer');dlg.setAttribute('aria-label',t('Site search','全站搜索'))
  },{once:true});
  dlg.showModal()
 }
 document.addEventListener('input',e=>{
  if(e.target.id==='ptNote'&&current()?.current){current().current.note=e.target.value;saveCurrent()}
  if(e.target.id==='ptName'){saveLocal('studentName',e.target.value);$('.pt-exit').textContent=e.target.value||'Student'}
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
  if(d.star&&button.closest('.pt-strip')&&current()?.current){
   const step=current().current;
   step.flag=!step.flag;button.setAttribute('aria-pressed',String(step.flag));saveCurrent();return
  }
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
  if(d.enlarge){
   const temp=document.createElement('div');
   temp.innerHTML=figure(button.closest('.pt-choice').querySelector('.pt-crop').outerHTML);
   return zoom(temp.firstElementChild)
  }

  if(d.strike)return strike(d.strike);
  if(d.goto!==undefined)return navigate(Number(d.goto));
  if(d.annot!==undefined){
   const index=Number(d.annot),target=$('[data-ink="'+index+'"]');
   if(target){dlg.close();target.scrollIntoView({block:'center'});swatches(target,highlights(current().current.id)[index],index)}
   return
  }
  if(d.part){if(dlg.open)dlg.close();return jumpPart(d.part,d.side==='a')}
  if(d.option){
   if(e.target.closest?.("[data-ink]"))return;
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
    setMarks(marks.slice(0,-1));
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
   case 'forward':{
    const a=current();if(!a)break;
    if(a.index+1<a.items.length)navigate(a.index+1);
    else navigate(a.index,a.finished?'score':'check');
    break
   }
   case 'back':{const a=current();navigate(a.stage==='check'?a.index:a.index-1);break}
   case 'check':navigate(current().index,'check');break;
   case 'submit':submitRound();break;
   case 'responses':navigate(0,'feedback');break;
   case 'record':navigate(current().index,'score');break;
   case 'pass':markFRQ(true);break;
   case 'miss':markFRQ(false);break;
   case 'retry':retryAttempt();break;
   case 'confirmRevoke':{
    const a=recordView;
    if(a?.finished&&!a.revoked&&dlg.open&&dlg.dataset.panel==='revoke'){
     study.revoke(a.uid);dlg.close();recordView=null;render()
    }
    break
   }
   case 'exit':
    if(frqEditor.busy())break;
    if(dlg.open)dlg.close();
    saveClock(true);saveCurrent();goto('practice');break;
   case 'expandAll':
   case 'collapseAll':
    for(const section of sheet.panel.querySelectorAll('details'))section.open=d.act==='expandAll';
    break;
   case 'expandRef':resizeReference(button);break;
   case 'closeRef':toggleReference();break;
   case 'zoom':zoom(button.closest('.pt-figure'));break;
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;

  }
 });
 document.addEventListener('keydown',e=>{
  if(dlg.open||page!=='practice'||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.repeat)return;
  if($('.pt-reference')){
   if(e.key==='Escape'){e.preventDefault();toggleReference();return}
   if(e.target.closest('.pt-reference')||!$('.pt-grid')?.getClientRects().length||getComputedStyle($('.pt-grid')).visibility==='hidden')return
  }
  if(e.target.id==='ptQuery'&&e.key==='Enter'){
   const choices=$$('[data-choose]');
   if(choices.length===1){e.preventDefault();choices[0].click()}
   return
  }
  if(!$('.pt-grid')||current()?.finished||e.target.closest('input,textarea,select,summary,[contenteditable]'))return;
  if(e.target.matches?.('[role=radio]')&&['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)){
   e.preventDefault();
   const items=$$('[data-option]'),delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   choose(items[(items.indexOf(e.target)+delta+items.length)%items.length].dataset.option);
   return
  }
  const opt=e.key.toUpperCase();
  if(/^[A-E]$/.test(opt)&&$('[data-option="'+opt+'"]')){e.preventDefault();choose(opt)}
  if(e.key==='Enter'&&!e.target.closest('button:not([data-option]),a')){
   const b=$('[data-act="forward"]');
   if(b){e.preventDefault();b.click()}
  }
 });
 window.addEventListener('storage',e=>{
  if(e.key===prefix+'starRefs')starRefs=load('starRefs',{});
  if(e.key===prefix+'stars')stars=new Set(load('stars',[]).filter(k=>byId.has(k)))
 });
 return {view,inReader,saveClock,sourceNote,citation,sourceName,topicLink,unitLinks,saved,capacity,savedCount:()=>stars.size,mastered:x=>mastery(x.ref),masteredCount,
  nextStep,focus,leave}
})();
