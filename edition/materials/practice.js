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
 const banks={'':'All practice',wb:'Practice Book',apb:'AP Physics B style',bowl:'PhysicsBowl style',bpho:'BPhO adaptations',graphs:'Graph practice'};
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
   const q=byId.get(e.id);
   if(q.kind==='MCQ')e.elimination??=true;
   const version=q.promptVersion;
   if(!version||e.promptVersion===version)continue;
   if(e.answer||e.removed?.length||e.marks?.length){
    e.previousDraft={answer:e.answer,removed:e.removed,marks:e.marks};
    delete e.answer;delete e.removed;delete e.marks
   }
   delete e.activity;delete e.activeMs;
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
 // The review records actions and time, never keystrokes, text revisions or images.
 // Reserve the final slot for leaving a question. Older attempts have no timeline.
 let visit=null;
 function activity(type,option){
  if(!visit||document.hidden)return;
  const {step,since}=visit,events=step.activity;
  if(events.length>=511)return;
  events.push({type,atMs:(step.activeMs||0)+Math.max(0,Date.now()-since),...(option?{option}:{})})
 }
 function leaveVisit(){
  if(!visit)return;
  const {step,since}=visit;
  step.activeMs=(step.activeMs||0)+Math.max(0,Date.now()-since);
  if(step.activity.length<512)step.activity.push({type:'left',atMs:step.activeMs});
  visit=null
 }
 function enterVisit(a){
  if(!a||a.finished||a.stage!=='answer'||document.hidden||visit?.step===a.current)return;
  leaveVisit();
  const step=a.current;
  step.activity??=[];
  visit={step,since:Date.now()};
  if(step.activity.length<511)activity('opened')
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){leaveVisit();saveClock()}
  else enterVisit(clockOwner)
 });
 function photoCount(value){
  if(!Array.isArray(value))return 0;
  return value[0]==='img'?1:value.reduce((n,x)=>n+photoCount(x),0)
 }

 function saveDraft(q,value){
  const a=current();
  if(!a?.current||a.finished||a.current.id!==q.id)return;
  const previous=a.current.draft,diff=photoCount(value)-photoCount(previous);
  if(diff)activity(diff>0?'attached':'removed');
  else if(filled(value)!==filled(previous))activity(filled(value)?'response-started':'response-cleared');
  else if(filled(value)&&a.current.activity?.at(-1)?.type==='opened')activity('response-updated');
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
  if(stop)leaveVisit();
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
  return clockHidden?'—:——':duration(clockOwner?clockOwner.elapsed+Date.now()-startedAt:0)
 }
 function startClock(a){
  if(!a||a.finished)return;
  if(clockOwner===a)return enterVisit(a);
  saveClock(true);
  clockOwner=a;startedAt=Date.now();enterVisit(a);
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
  const limit=mode==='repeat'&&filters.src==='graphs'&&!filters.ref?bank.filter(q=>inBank(q,'graphs')).length:filters.kind==='FRQ'?2:5;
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
  if(a.finished&&stage==='score')a.restoreReviewFocus=true;
  leaveVisit();saveClock();a.index=i;a.stage=stage||(a.finished?'feedback':'answer');
  saveCurrent();render()
 }
 function submitRound(){
  const a=current();
  if(!a||a.finished||a.stage!=='check'||frqEditor.busy()||!a.items.every(answered))return;
  if(dlg.open)dlg.close();
  destroyCalc();readerTop=null;saveClock(true);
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
  clearPreloads();annotations.reset();destroyCalc();readerTop=null;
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
  return t('Practice Book includes earlier exam questions. Graph practice, AP Physics B style and PhysicsBowl style contain original questions. BPhO items are adapted from British Physics Olympiad papers under CC BY 4.0. Source links appear with the explanations after submission.','专项练习选自 AP Physics 1 Practice Workbook，含往年题与改编题。难度由本站估计。原创分层练习与原有记录单独保留。')
 }
 const inBank=(q,src=browse.src)=>!src||practiceSource(q)===src;
 const activeDue=p=>[...p.due].filter(key=>inBank(byId.get(key))).length;
 function bankPicker(items=bank){
  return '<label class="pt-bank-filter">Source <select data-filter="src">'+
   sources.map(key=>'<option value="'+key+'" '+(key===browse.src?'selected':'')+'>'+
    banks[key]+' · '+num(items.filter(q=>inBank(q,key)).length)+'</option>').join('')+'</select></label>'
 }
 function setSource(src){
  const changed=browse.src!==src;
  browse.src=src;
  saveLocal('source',src);saveBrowse();
  if(changed)run=restoreRound()
 }
 function switchBank(src){
  if(!sources.includes(src)||browse.src===src)return;
  if(src&&src!=='wb'&&browse.kind==='FRQ'){browse.kind='';browse.focus=''}
  setSource(src);
  render(true);
  $('[data-filter="src"]')?.focus({preventScroll:true})
 }
 function locator(q){return q.label||'Workbook 1'}
 const badge=q=>`<span class="pt-source pt-source-${practiceSource(q)}">${sourceName(q)}</span>`;
 function citation(q){
  if(q.src!=='wb')return '<span class="pt-origin">'+badge(q)+'<span>'+esc(q.id)+'</span></span>';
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
  }else if(browse.src==='graphs'){
   title='Graph practice';
   sub='One question from each unit. Submit the full set to see the solutions.';
   action=cta('graphs','Practice all '+bank.filter(q=>inBank(q,'graphs')).length+ic('ChevronRight',19));
  }else if(!q){
   title=t('All caught up','暂时没有待练考点');
   sub=t('Choose a topic below to practice it again or try a free response.','可以从下方自选考点进阶，或试试自由回答题。');
   action=browse.src&&browse.src!=='wb'?cta('allSources','Show all practice'):cta('frqs',t('Find FRQs','查看 FRQ'));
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
  if(!matches.length)return !filters.src&&!byTopic.get(x.ref).length&&!filters.kind&&!filters.level?original(x):'';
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
   <div class="pt-kinds" role="group" aria-label="${t('Format','题型')}">${(browse.src&&browse.src!=='wb'?['','MCQ']:['','MCQ','FRQ']).map(v=>`<button type="button" aria-pressed="${v===browse.kind}" data-kind="${v}">${v||t('All','全部')}</button>`).join('')}</div>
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
  const previous=step.answer,selected=new Set(previous||'');
  if(q.key.length===1)step.answer=letter;
  else{
   if(selected.has(letter))selected.delete(letter);
   else if(selected.size<q.key.length)selected.add(letter);
   else{flash(t('Deselect a choice first.','请先取消一个选项。'));return}
   step.answer=[...selected].sort().join('')
  }
  if(previous!==step.answer)activity(step.answer?'selected':'cleared',step.answer);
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
 const pictureUrl=file=>'local-practice/figures/'+file;
 // Load the current diagrams first, then decode two images at a time.
 // Never request a scoring guide until the round has been submitted.
 let owner=null, preloadQueue=[];
 const warmed=new Map();
 let pending=0;
 function clearPreloads(){
  owner=null;preloadQueue=[];warmed.clear()
 }
 function warmNext(){
  while(pending<2&&preloadQueue.length){
   const url=preloadQueue.shift();
   if(warmed.has(url))continue;
   const img=new Image();
   pending++;
   warmed.set(url,img);
   img.fetchPriority='low';img.decoding='async';
   const finish=ok=>{
    pending--;
    if(!ok&&warmed.get(url)===img)warmed.delete(url);
    warmNext()
   };
   img.onerror=()=>finish(false);
   img.onload=()=>{
    if(img.decode)img.decode().then(()=>finish(true),()=>finish(false));
    else finish(true)
   };
   img.src=url
  }
 }
 function preloadRound(a){
  if(typeof Image==='undefined'||globalThis.navigator?.connection?.saveData)return;
  if(owner!==a){clearPreloads();owner=a}
  const upcoming=new Set(),visible=new Set();
  for(let j=0;j<a.items.length;j++){
   const id=a.items[(a.index+j)%a.items.length].id,row=PRACTICE_TEXT[id];
   const urls=j===0?visible:upcoming;
   for(const block of [...row.context,...row.stem,...Object.values(row.choices).flat()]){
    if(block.file)urls.add(pictureUrl(block.file))
   }
   if(a.finished)for(const [key] of byId.get(id).a)urls.add('local-practice/slices/'+key+'.webp')
  }
  preloadQueue=[...upcoming].filter(url=>!visible.has(url)&&!warmed.has(url));
  warmNext()
 }
 function drawing(q,{slice:i,file,width,height,alt}){
  return `<span class="pt-crop" style="--original-width:${width}px;aspect-ratio:${width}/${height}">
   <span class="pt-scan" data-slice="${i}">
    <img draggable="false" loading="eager" fetchpriority="high" width="${width}" height="${height}" src="${pictureUrl(file)}" alt="${esc(alt)}">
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
     ${step.elimination&&!step.graded?`<button type="button" data-strike="${letter}" aria-pressed="${!!removed}" aria-label="${removed?t('Restore option ','恢复 '):t('Eliminate option ','排除 ')}${letter}">${removed?t('Undo','撤销'):`<span>${letter}</span>`}</button>`:''}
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
   if(step.answer?.includes(letter)){
    step.answer=step.answer.replace(letter,'');
    activity(step.answer?'selected':'cleared',step.answer)
   }
  }
  step.removed=[...removed];
  saveCurrent();
  refreshChoices(step,'[data-strike="'+letter+'"]')
 }
 function credit(q){
  if(q.src==='graphs')return 'Original AP Physics 1 graph practice.';
  if(q.src==='apb')return 'Original AP Physics B–style practice.';
  const link='<a target="_blank" rel="noopener noreferrer" href="'+esc(q.sourceUrl)+'">'+esc(q.label)+'</a>';
  if(q.src==='bowl')return 'Original practice. Related problem in AAPT’s '+link+'.';
  return 'Adapted from © British Physics Olympiad, '+link+' (<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Wording and options revised. Data and figures may differ.'
 }
 function explanation(q,step,print=false,inlineCredit=true){
  const note=LOCAL_EXPLANATIONS[q.id]?.en;
  if(!note)return region(q,true);
  if(q.src!=='wb')return '<div class="pt-derivation"><div class="pt-reading" lang="en">'+note+'</div>'+(inlineCredit?'<p class="pt-credit">'+credit(q)+'</p>':'')+'</div>';
  const label=q.id==='WP-15'?'Original workbook pages (retired question)':'Original scoring guide (incorrect answer label)';
  const warning=step.unscored?'<p>The original question asked for two true statements. If “smaller” means less massive, A, C and D are all true. This item does not count toward your score. The revised question asks which statement is false.</p>':'';
  return `<div class="pt-derivation">${warning}<b>${q.id==='WP-15'?'Revised question':'Corrected answer'} · ${q.key}</b>
   ${note.split('\n').map(line=>'<p>'+line+'</p>').join('')}
   ${print?'':`<details><summary>${label}</summary>${q.id==='WP-15'&&!step.unscored?region(q):''}${region(q,true)}</details>`}
  </div>`
 }
 function solution(q,step){
  const mc=q.kind==='MCQ';
  return `<section class="${mc?'mcq-feedback-explanation':'frq-feedback-section'}" id="ptSolution" aria-labelledby="question-explanation">
    <h2 id="question-explanation">${mc?'Explanation':'Scoring feedback'}</h2>
    ${partControls(q,step,true)}${explanation(q,step,false,false)}
   </section>${q.src==='wb'?`<p class="pt-credit" title="${esc(q.guidePdf)}">${badge(q)} · ${q.a.length?'Scoring guide':'Answer key'} · p. ${q.answerPage}</p>`:`<p class="pt-credit">${credit(q)}</p>`}`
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
  container.switchMode=mode;
  calculatorPanel(container.querySelector('.pt-scientific'));mode(calcState.mode||'graph')
 }

 const utilityIcons={
  "help": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-question-mark\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"></path><path d=\"M12 17h.01\"></path></svg>",
  "shortcuts": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-keyboard\" aria-hidden=\"true\"><path d=\"M10 8h.01\"></path><path d=\"M12 12h.01\"></path><path d=\"M14 8h.01\"></path><path d=\"M16 12h.01\"></path><path d=\"M18 8h.01\"></path><path d=\"M6 8h.01\"></path><path d=\"M7 16h10\"></path><path d=\"M8 12h.01\"></path><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect></svg>",
  "accessibility": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-accessibility\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"4\" r=\"1\"></circle><path d=\"m18 19 1-7-6 1\"></path><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"></path><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"></path><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"></path></svg>",
  "reader": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-text-align-center\" aria-hidden=\"true\"><path d=\"M21 5H3\"></path><path d=\"M17 12H7\"></path><path d=\"M19 19H5\"></path></svg>",
  "pause": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-door-open\" aria-hidden=\"true\"><path d=\"M11 20H2\"></path><path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"></path><path d=\"M11 4H8a2 2 0 0 0-2 2v14\"></path><path d=\"M14 12h.01\"></path><path d=\"M22 20h-3\"></path></svg>",
  "exit": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert\" aria-hidden=\"true\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg>",
  "grip": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-grip-horizontal\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"1\"></circle><circle cx=\"19\" cy=\"9\" r=\"1\"></circle><circle cx=\"5\" cy=\"9\" r=\"1\"></circle><circle cx=\"12\" cy=\"15\" r=\"1\"></circle><circle cx=\"19\" cy=\"15\" r=\"1\"></circle><circle cx=\"5\" cy=\"15\" r=\"1\"></circle></svg>",
  "graph": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chart-spline\" aria-hidden=\"true\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"></path><path d=\"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7\"></path></svg>",
  "scientific": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-calculator\" aria-hidden=\"true\"><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"></rect><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"></line><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"></line><path d=\"M16 10h.01\"></path><path d=\"M12 10h.01\"></path><path d=\"M8 10h.01\"></path><path d=\"M12 14h.01\"></path><path d=\"M8 14h.01\"></path><path d=\"M12 18h.01\"></path><path d=\"M8 18h.01\"></path></svg>",
  "left": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal2 lucide-move-diagonal-2\" aria-hidden=\"true\"><path d=\"M19 13v6h-6\"></path><path d=\"M5 11V5h6\"></path><path d=\"m5 5 14 14\"></path></svg>",
  "right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal\" aria-hidden=\"true\"><path d=\"M11 19H5v-6\"></path><path d=\"M13 5h6v6\"></path><path d=\"M19 5 5 19\"></path></svg>"
};
 const utilityNames={help:'Help',shortcuts:'Shortcuts',accessibility:'Assistive Technology',reader:'Line Reader',pause:'Unscheduled Break',exit:'Exit the Exam'};
 let readerTop=null,calculator=null;
 function closeMore(focus=false){
  const menu=$('.pt-tools .bb-more-menu');if(!menu)return;
  const trigger=menu.previousElementSibling;
  trigger.setAttribute('aria-expanded','false');menu.remove();
  if(focus)trigger.focus({preventScroll:true})
 }
 function moreOptions(){
  if($('.pt-tools .bb-more-menu'))return closeMore(true);
  closePanels();
  const button=$('.pt-tools [data-tool=more]');
  button.setAttribute('aria-expanded','true');
  button.insertAdjacentHTML('afterend',`<div class="bb-more-menu" role="menu" aria-label="More options">
   ${Object.entries(utilityNames).map(([key,name])=>`<button type="button" data-utility="${key}" ${key==='reader'?`role="menuitemcheckbox" aria-checked="${readerTop!==null}"`:'role="menuitem"'}>${utilityIcons[key]}${name}</button>`).join('')}</div>`);
  button.nextElementSibling.querySelector('button').focus({preventScroll:true})
 }
 function lineReader(){
  const old=$('.bb-csa-line-reader');
  if(readerTop===null){old?.remove();$('.pt-tools [data-tool=more]')?.focus({preventScroll:true});return}
  if(old)return;
  const guide=document.createElement('div');guide.className='bb-csa-line-reader';
  guide.setAttribute('role','region');guide.setAttribute('aria-label','Line Reader. Use up and down arrows to move the guide.');guide.tabIndex=0;
  guide.innerHTML=`<div class="bb-csa-line-controls">${utilityIcons.grip}<button aria-label="Close Line Reader" type="button">${ic('X',16)}</button></div>`;
  const move=y=>{readerTop=Math.max(21,Math.min(innerHeight-52,y));guide.style.top=readerTop+'px'};
  const close=()=>{readerTop=null;lineReader()};
  guide.querySelector('button').addEventListener('click',close);
  guide.addEventListener('keydown',e=>{
   if(e.key==='Escape')close();
   else if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(readerTop+(e.key==='ArrowUp'?-12:12))}
   e.stopPropagation()
  });
  guide.addEventListener('pointerdown',e=>{
   if(e.target.closest('button'))return;
   guide.focus({preventScroll:true});const dy=e.clientY-readerTop;
   drag(e,guide,ev=>move(ev.clientY-dy))
  });
  $('.pt-work').append(guide);move(readerTop);guide.focus({preventScroll:true})
 }
 function utility(key){
  closeMore(true);
  if(key==='reader'){readerTop=readerTop===null?Math.round(innerHeight/2):null;return lineReader()}
  const a=current(),q=byId.get(a.current.id);
  const name=esc(load('studentName','')||'Student');
  const title=key==='pause'?'Take a Break':utilityNames[key];
  const body={
   help:`<p>Use the question menu to revisit answers and flags. Select text to add highlights, underlines, or notes. Complete every question before submitting.</p>
    <div class="pt-menu">${a.stage==='answer'?`${q.kind==='FRQ'?partControls(q,a.current):''}
     <button data-act="highlight">Highlight a diagram</button><button data-act="undoHighlight" ${highlights(q.id).some(h=>!h.ranges)?'':'disabled'}>Undo diagram highlight</button><button data-act="printQuestion">Print question</button>`:''}
     <label>Display name <input id="ptName" maxlength="40" placeholder="Student" value="${name}"></label></div>`,
   shortcuts:`<dl class="bb-csa-shortcuts">${[['Tab / Shift+Tab','Move to the next or previous control.'],['A–E','Choose an answer.'],['Enter','Activate a control or move to the next question.'],['Ctrl+H','Open Highlights &amp; Notes.'],['Left / Right','Adjust the divider or move between toolbar choices.'],['Escape','Close the current tool.']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
   accessibility:'<p>Use Tab to move through controls and Enter or Space to activate them. Browser zoom enlarges text and equations. Choose Line Reader from More for a movable reading guide.</p>',
   pause:'<p>You may return to this assessment when you are ready.</p><p>The stopwatch continues during this break.</p><p>Do not close this tab or your device.</p>',
   exit:'<p>Exit this assessment and return to your course?</p><p>The stopwatch pauses and resumes with your draft in this browser.</p>'
  };
  const dialog=practiceDialog('bb-csa-utility-dialog'+(key==='pause'?' is-break':''),title,
   `<div class="bb-csa-utility-content"><h2>${title}</h2>${body[key]}<div class="bb-csa-utility-actions">
    ${key==='exit'?'<button class="utility-outline" data-do="close">Keep Testing</button><button data-act="exit" class="utility-primary">Save and Exit</button>':`<button class="utility-primary" data-do="close">${key==='pause'?'Resume Testing':'Close'}</button>`}</div>
    ${key==='pause'?`<span class="bb-csa-break-name">${name}</span>`:''}</div>`);
  dialog.querySelector('[data-do=close]').focus()
 }
 function practiceDialog(cls,title,html){
  const opener=document.activeElement;
  const classes=cls.split(' ');
  dlg.classList.add(...classes);dlg.setAttribute('aria-label',title);
  dlg.innerHTML=html;
  dlg.addEventListener('close',()=>{
   dlg.classList.remove(...classes);dlg.removeAttribute('style');
   if(!dlg.open){dlg.innerHTML='';dlg.setAttribute('aria-label','Practice tools')}
   if(opener?.isConnected)opener.focus({preventScroll:true})
  },{once:true});
  dlg.showModal();return dlg
 }
 function directions(body){
  const button=$('.pt-section-info [data-tool=directions]'),header=button.closest('.pt-top');
  button.setAttribute('aria-expanded','true');
  const dialog=practiceDialog('csa-directions-dialog','Directions',`<div class="csa-directions-frame"><div class="csa-directions-copy"><h2>AP Physics 1</h2>${body}</div><div class="csa-directions-actions"><button data-do="close">Close</button></div></div>`);
  const observer=new ResizeObserver(()=>dialog.style.setProperty('--csa-directions-top',Math.round(header.getBoundingClientRect().bottom+3)+'px'));
  observer.observe(header);dialog.addEventListener('close',()=>{observer.disconnect();button.setAttribute('aria-expanded','false')},{once:true})
 }
 function confirmPractice(){
  const a=current();
  if(a?.stage!=='check')return;
  if(!a.items.every(answered)){
   const message=$('.bb-review-message');
   message.innerHTML='<p role="alert">Answer all questions before submitting.</p>';
   message.scrollIntoView({block:'nearest'});
   return
  }
  const dialog=practiceDialog('csa-dialog','Submit your practice?',`<button class="csa-dialog-close" data-do="close" aria-label="Close confirmation">${ic('X',24)}</button>
   <h2>Submit your practice?</h2><div class="csa-dialog-description"><p>You won’t be able to change your answers after you submit.</p></div>
   <div class="csa-dialog-actions"><button data-do="close" class="csa-dialog-cancel">Cancel</button><button class="csa-dialog-confirm" data-act="submit">Submit</button></div>`);
  dialog.querySelector('.csa-dialog-cancel').focus()
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-tools .bb-more-menu')&&!e.target.closest('.bb-more'))closeMore()
 });
 document.addEventListener('keydown',e=>{
  if(dlg.open||!inReader())return;
  const menu=$('.pt-tools .bb-more-menu');
  if(!menu&&e.key==='ArrowDown'&&e.target.closest?.('[data-tool=more]')){
   e.preventDefault();moreOptions();return
  }
  if(menu){
   if(e.key==='Escape'){e.preventDefault();closeMore(true)}
   if(e.key==='Tab')closeMore();
   if(['Home','End','ArrowUp','ArrowDown'].includes(e.key)){
    const items=[...menu.querySelectorAll('button')],delta=e.key==='ArrowDown'?1:-1;
    e.preventDefault();items[e.key==='Home'?0:e.key==='End'?items.length-1:(items.indexOf(e.target)+delta+items.length)%items.length].focus()
   }
  }else if(calculator?.open&&e.key==='Escape'){e.preventDefault();closeCalc(true)}
 });
 function closeCalc(focus=false){
  if(!calculator?.open)return;
  calculator.open=false;calculator.panel.hidden=true;
  const button=$('.pt-tools [data-tool=calc]');
  button?.setAttribute('aria-expanded','false');
  if(focus)button?.focus({preventScroll:true})
 }
 function closePanels(){
  annotations.hideTools();annotations.hideNotes();closeCalc();
  if(sheet?.open)toggleReference()
 }
 function destroyCalc(){
  if(!calculator)return;
  calculator.controller.abort();calculator.host.remove();calculator=null
 }
 function toggleCalc(){
  if(calculator?.open)return closeCalc(true);
  closePanels();
  if(!calculator)calculator=createCalculator();
  calculator.open=true;calculator.panel.hidden=false;calculator.fit();
  $('.pt-tools [data-tool=calc]').setAttribute('aria-expanded','true');
  calculator.panel.querySelector('[aria-selected=true]').focus({preventScroll:true})
 }
 function createCalculator(){
  const host=document.createElement('div'),controller=new AbortController();
  host.className='shared-calculator';
  const online=location.protocol!=='file:'&&navigator.onLine;
  const labels={graph:'Graphing',scientific:'Scientific'};
  host.innerHTML=`<section class="work-panel calculator-panel" role="dialog" aria-label="Calculator">
   <div class="work-panel-header"><div class="calculator-modes" role="tablist" aria-label="Calculator mode">
   ${Object.entries(labels).map(([id,label])=>`<button type="button" role="tab" id="ptMode-${id}" aria-controls="ptFrame-${id}" data-tab="${id}">${utilityIcons[id]}<span>${label}</span></button>`).join('')}</div>
   <button class="calculator-move" data-move="move" title="Drag to move" aria-label="Move calculator with the arrow keys">${utilityIcons.grip}</button>
   <button data-close-calc aria-label="Close calculator">${ic('X',23)}</button></div>
   <div class="pt-local-calc" hidden></div>
   ${['left','right'].map(side=>`<button class="calculator-resize resize-${side}" data-move="${side}" aria-label="Resize calculator from ${side} corner with the arrow keys" title="Drag to resize">${utilityIcons[side]}</button>`).join('')}</section>`;
  const panel=host.firstElementChild,local=panel.querySelector('.pt-local-calc');
  const tabs=[...panel.querySelectorAll('[data-tab]')];
  let mode=calcState.mode||'graph',offline=!online;
  function useLocal(){
   offline=true;
   if(!local.childElementCount){
    calculatorTools(local);
    local.querySelector('.pt-modes').remove();
    for(const [key,selector] of [['graph','.pt-graph'],['scientific','.pt-scientific']]){
     const node=local.querySelector(selector);node.id='ptFrame-'+key;node.setAttribute('aria-labelledby','ptMode-'+key)
    }
   }
   panel.querySelectorAll('.calculator-frame').forEach(f=>f.remove());
   local.hidden=false;select(mode)
  }
  function select(key){
   mode=calcState.mode=key;
   for(const tab of tabs){
    const id=tab.dataset.tab,active=id===key;
    tab.tabIndex=active?0:-1;tab.setAttribute('aria-selected',String(active));
    if(offline)continue;
    let frame=panel.querySelector('#ptFrame-'+id);
    if(!frame){
     frame=document.createElement('div');frame.className='calculator-frame calculator-frame-'+id;
     frame.id='ptFrame-'+id;frame.setAttribute('role','tabpanel');frame.setAttribute('aria-labelledby','ptMode-'+id);
     local.before(frame)
    }
    frame.hidden=!active;
    if(active&&!frame.childElementCount){
     const embed=document.createElement('iframe');
     embed.referrerPolicy='no-referrer';embed.title='Desmos '+labels[id]+' Calculator';
     embed.src=id==='graph'?'https://www.desmos.com/testing/collegeboard/graphing?lang=en':'https://www.desmos.com/scientific?embed&lang=en';
     embed.addEventListener('error',useLocal,{once:true});
     frame.append(embed)
    }
   }
   if(offline)local.switchMode(key)
  }
  if(offline)useLocal();else select(mode);
  window.addEventListener('offline',useLocal,{signal:controller.signal});
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.tab);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    next.focus();select(next.dataset.tab)
   }
  }
  panel.querySelector('[data-close-calc]').onclick=()=>closeCalc(true);
  function adjust(kind,b,dx,dy){
   const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
   const w=innerWidth-16,h=innerHeight-16;
   const width=clamp(b.width+(kind==='move'?0:kind==='left'?-dx:dx),280,kind==='left'?b.right-8:kind==='right'?innerWidth-b.left-8:w);
   const height=clamp(b.height+(kind==='move'?0:dy),250,kind==='move'?h:innerHeight-b.top-8);
   const left=clamp(kind==='move'?b.left+dx:kind==='left'?b.right-width:b.left,8,innerWidth-width-8);
   const top=clamp(b.top+(kind==='move'?dy:0),8,innerHeight-height-8);
   panel.classList.add('is-positioned');
   for(const [key,value] of Object.entries({width,height,left,top}))panel.style[key]=value+'px'
  }
  function fit(){if(panel.classList.contains('is-positioned')&&!panel.hidden)adjust('move',panel.getBoundingClientRect(),0,0)}
  for(const control of panel.querySelectorAll('[data-move]')){
   control.onpointerdown=e=>{
    if(e.button!==0)return;
    const b=panel.getBoundingClientRect();panel.classList.add('is-adjusting');
    drag(e,control,ev=>adjust(control.dataset.move,b,ev.clientX-e.clientX,ev.clientY-e.clientY),()=>panel.classList.remove('is-adjusting'))
   };
   control.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();const delta=e.shiftKey?40:10;
    adjust(control.dataset.move,panel.getBoundingClientRect(),e.key==='ArrowRight'?delta:e.key==='ArrowLeft'?-delta:0,e.key==='ArrowDown'?delta:e.key==='ArrowUp'?-delta:0)
   }
  }
  window.addEventListener('resize',fit,{signal:controller.signal});
  document.body.append(host);
  return {uid:current().uid,host,panel,controller,fit,open:false}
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
     <p>Use the question menu to revisit any answer. Complete the entire set, then submit from Check Your Work to unlock feedback.</p>`;return directions(body);
   case 'calc':return toggleCalc();
   case 'reference':closeCalc();annotations.hideNotes();return toggleReference();
   case 'notes':closeCalc();return annotations.toggle();
   case 'more':return moreOptions();
   case 'navigator':return toggleNav(a);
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
 const annotations=createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,finishHighlight,
  closeReference:()=>{closeCalc();if(sheet?.open)toggleReference()}
 });
 const restoreTextMarks=annotations.restore;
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
  const notes=handle.parentNode.querySelector(".ap-annotation-drawer.is-split");
  const shift=notes?notes.offsetWidth+20:0;
  drag(e,handle,ev=>divide(handle,100*(ev.clientX-r.left-shift)/r.width))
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
  more:'<svg class="bb-more-icon" aria-hidden="true" width="4" height="14" viewBox="0 0 4 14" fill="currentColor"><circle cx="2" cy="3" r="1.15"/><circle cx="2" cy="7" r="1.15"/><circle cx="2" cy="11" r="1.15"/></svg>'
 };
 const caret='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"/></svg>';
 const reviewMark=(q,ref)=>`<button class="pt-star" data-star="${q.id}" data-focus="${ref}" aria-pressed="${!!current().current.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>${t('Mark for Review','标记待复习')}</span></button>`;
 const toolButton=(what,icon)=>`<button type="button" data-tool="${what}" ${what==='notes'?'aria-keyshortcuts="Control+H" aria-expanded="false"':what==='calc'?`aria-expanded="${!!calculator?.open}"`:what==='reference'?'aria-expanded="false"':'aria-haspopup="dialog"'}>${icon}<span>${toolNames[what]}</span></button>`;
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

 // The footer owns the non-modal navigator. Both grids derive from the same
 // ordered responses, including incomplete select-two and pending self-checks.
 const pin=size=>`<svg class="${size===18?'bb-current-pin ':''}lucide lucide-map-pin" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`;
 function navTitle(a){
  return new Set(a.items.map(e=>byId.get(e.id).kind)).size>1?'All questions':section(byId.get(a.items[0].id))+' Questions'
 }
 function outcome(e){
  return e.unscored?'unscored':e.ok===undefined?'pending':e.ok?'correct':'incorrect'
 }
 const reviewIcons={"Check":"<path d=\"M20 6 9 17l-5-5\"></path>","X":"<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>","Minus":"<path d=\"M5 12h14\"></path>","Hourglass":"<path d=\"M5 22h14\"></path><path d=\"M5 2h14\"></path><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"></path><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"></path>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path><path d=\"M3 3v5h5\"></path><path d=\"M12 7v5l4 2\"></path>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"></path><path d=\"M22 10v6\"></path><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"></path>","Waves":"<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\"></path><path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\"></path><path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\"></path>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"></path>","ClipboardList":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"M12 11h4\"></path><path d=\"M12 16h4\"></path><path d=\"M8 11h.01\"></path><path d=\"M8 16h.01\"></path>"};
 const reviewIcon=(name,size)=>`<svg width="${size}" height="${size}" stroke="currentColor" stroke-width="2" fill="none" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${reviewIcons[name]}</svg>`;
 function reviewScore(a){
  const mc=a.items.filter(e=>!e.unscored&&byId.get(e.id).kind==='MCQ');
  const written=a.items.filter(e=>!e.unscored&&byId.get(e.id).kind==='FRQ');
  return {count:mc.length,correct:mc.filter(e=>e.ok).length,frq:written.length,checked:written.filter(e=>e.ok!==undefined).length}
 }
 function reviewPosition(a){
  const mc=byId.get(a.current.id).kind==='MCQ';
  const indexes=a.items.map((e,i)=>byId.get(e.id).kind===byId.get(a.current.id).kind?i:-1).filter(i=>i>=0);
  return {index:indexes.indexOf(a.index),count:indexes.length,section:indexes.length===a.items.length?'':mc?'Section I - MCQ':'Section II - FRQ'}
 }
 function feedbackHeader(a){
  const {correct,count,frq}=reviewScore(a),{section}=reviewPosition(a);
  const score=a.revoked?'Attempt revoked':count?`${correct}/${count}`:'';
  return `<div class="mechanics-header pt-review-bar">
   <div class="mechanics-feedback-heading"><h1>AP Physics 1</h1><span>Answer review${section?' · '+section:''}</span></div>
   <div class="mechanics-feedback-header-actions">
    ${score?`<span class="mechanics-feedback-score">${a.revoked?'':frq?'MCQ score ':'Score '}<strong>${score}</strong></span>`:''}
    <button type="button" class="mcq-feedback-exit" data-act="record">Exit review</button>
   </div></div>`
 }
 function feedbackFooter(a){
  const name=esc(load('studentName','')||'Student');
  return `<div class="mechanics-footer">
   <span class="footer-brand" title="${name}">${name}</span>${navButton(a)}
   <div class="footer-actions">
    ${a.index?cta('back','Back','outline'):''}${cta('forward',a.index===a.items.length-1?'Done':'Next','primary')}
   </div></div>`
 }
 function resultLegend(a,popup){
  const kinds=new Set(a.items.map(e=>byId.get(e.id).kind));
  const self=kinds.has('FRQ')&&!kinds.has('MCQ');
  const states=new Set(a.items.map(outcome));
  const labels={correct:self?'Understood':'Correct',incorrect:self?'Needs review':'Incorrect',pending:'Self-check pending',unscored:'Not scored'};
  // A mixed round includes self-assessment, never an automatic FRQ grade.
  if(kinds.size>1&&a.items.some(e=>byId.get(e.id).kind==='FRQ'&&e.ok!==undefined)){
   labels.correct='Correct / Understood';labels.incorrect='Incorrect / Needs review'
  }
  const key=Object.entries(labels).filter(([state])=>states.has(state)||(!self&&['correct','incorrect'].includes(state)))
   .map(([state,label])=>`<span><i class="bb-legend-result is-${state}" aria-hidden="true"></i>${label}</span>`).join('');
  return key+(!popup&&a.items.some(e=>e.flag)?'<span><i class="bb-legend-flag" aria-hidden="true"></i>For Review</span>':'')
 }
 function legend(a,popup){
  const states=a.finished?resultLegend(a,popup):
   '<span><i class="bb-legend-unanswered" aria-hidden="true"></i>Unanswered</span><span><i class="bb-legend-flag" aria-hidden="true"></i>For Review</span>';
  return `<div class="bb-legend${a.finished?' bb-feedback-legend':''}">${popup?`<span>${pin(19)}Current</span>`:''}${states}</div>`
 }
 function tiles(a,popup=false){
  const byKind=new Map(),numbers={MCQ:0,FRQ:0};
  a.items.forEach((e,i)=>{
   const kind=byId.get(e.id).kind,here=popup&&i===a.index;
   const marked=e.flag&&!(popup&&a.finished),number=popup&&a.finished?++numbers[kind]:i+1;
   const result=a.finished?' is-'+outcome(e):'';
   const cls=(here?' is-current':'')+(marked?' is-marked':'')+(answered(e)?' is-answered':' is-unanswered')+result;
   const tile=`<button type="button" data-goto="${i}" class="bb-square${cls}" ${here?'aria-current="step"':''}
    aria-label="Question ${number}, ${status(e).toLowerCase()}${marked?', marked for review':''}">${here?pin(18):''}<span class="bb-square-number${number>99?' is-compact-label':''}">${number}</span>${marked?'<span class="bb-corner-flag" aria-hidden="true"></span>':''}</button>`;
   byKind.set(kind,(byKind.get(kind)||'')+tile)
  });
  const lists=[...byKind].map(([kind,squares])=>{
   const title=popup&&a.finished?(kind==='MCQ'?'Section I - MCQ':'Section II - FRQ'):kind==='MCQ'?'Section I: Multiple Choice':'Section II: Free Response';
   const grid=`<div class="bb-question-grid">${squares}</div>`;
   const list=popup?grid:`<div class="bb-review-grid">${grid}</div>`;
   if(byKind.size===1)return list;
   return popup?`<section class="bb-nav-section" aria-label="${title}"><h2 class="bb-nav-section-title">${title}</h2>${list}</section>`:
    `<section class="bb-review-group" aria-label="${title}"><h3>${title}</h3>${list}</section>`
  }).join('');
  return popup&&byKind.size>1?`<div class="bb-nav-sections">${lists}</div>`:lists
 }
 function navPanel(a){
  return `<section class="bb-nav-popover" role="dialog" aria-label="Question navigation">
   <div class="bb-nav-heading"><strong>${a.finished?(reviewPosition(a).section?'Answer review questions':'AP Physics 1 Questions'):navTitle(a)}</strong><button type="button" data-act="closeNav" aria-label="Close question navigation"><svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
   ${legend(a,true)}${tiles(a,true)}
   ${a.finished?'':'<button type="button" class="bb-go-review" data-act="check">Go to Review Page</button>'}</section>`
 }
 function navButton(a){
  const pos=a.finished?reviewPosition(a):a;
  const position=`${pos.index+1} of ${pos.count||a.items.length}`;
  return `<div class="pt-nav-anchor${a.finished?' navigator':''}"><button type="button" class="pt-navigator bb-nav-toggle${a.finished?' navigator-toggle':''}${byId.get(a.current.id).kind==='FRQ'?' is-free-response':''}" data-tool="navigator"
   aria-expanded="false" aria-haspopup="dialog" aria-label="Question ${position}">
   <svg class="bb-nav-toggle-arrow" viewBox="5 5 14 14" width="16" height="16" aria-hidden="true"><path d="M11.29 8.70998L6.7 13.3C6.31 13.69 6.31 14.32 6.7 14.71C7.09 15.1 7.72 15.1 8.11 14.71L12 10.83L15.88 14.71C16.27 15.1 16.9 15.1 17.29 14.71C17.68 14.32 17.68 13.69 17.29 13.3L12.7 8.70998C12.32 8.31998 11.68 8.31998 11.29 8.70998Z"/></svg>
   <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${position}</span></span></span></button></div>`
 }
 function closeNav(focus=false){
  const panel=$('.pt-nav-anchor .bb-nav-popover');
  if(!panel)return;
  const button=panel.previousElementSibling;
  panel.remove();button.setAttribute('aria-expanded','false');
  button.querySelector('svg').classList.remove('is-open');
  if(focus)button.focus({preventScroll:true})
 }
 function toggleNav(a){
  const button=$('.pt-navigator');
  if(!button)return;
  if(button.getAttribute('aria-expanded')==='true')return closeNav(true);
  annotations.hideTools();window.getSelection()?.removeAllRanges();
  button.setAttribute('aria-expanded','true');
  button.querySelector('svg').classList.add('is-open');
  button.insertAdjacentHTML('afterend',navPanel(a));
  const active=button.nextElementSibling.querySelector('[aria-current=step]');
  active?.focus({preventScroll:true});active?.scrollIntoView({block:'nearest'})
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-nav-anchor .bb-nav-popover')&&!e.target.closest('.pt-nav-anchor'))closeNav()
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('.pt-nav-anchor .bb-nav-popover')){
   e.preventDefault();e.stopImmediatePropagation();closeNav(true)
  }
 },true);
 function chrome(a,title){
  if(calculator&&(calculator.uid!==a.uid||a.finished))destroyCalc();
  if(readerTop!==null&&!a.finished)requestAnimationFrame(()=>{if($('.pt-work'))lineReader()});
  if(sheet?.uid!==a.uid||a.finished)sheet=null;
  if(sheet?.open)requestAnimationFrame(()=>mountReference(a));
  if(a.finished)return feedbackHeader(a);
  return `<div class="pt-top" role="region" aria-label="Practice tools">
   <div class="pt-section-info"><h1>${title}</h1><button type="button" class="csa-directions-trigger" data-tool="directions" aria-expanded="false" aria-haspopup="dialog">Directions${caret}</button></div>
   <div class="pt-clock"><span role="timer" aria-label="${clockHidden?'Stopwatch hidden':'Elapsed practice time'}">${timerText()}</span>
    <button data-act="clock" aria-pressed="${clockHidden}">${clockHidden?'Show':'Hide'}</button></div>
   <div class="pt-battery" aria-hidden="true"></div>
   <div class="pt-tools">${toolButton('notes',icons.notes)}${toolButton('calc',icons.calculator)}${toolButton('reference',icons.reference)}<div class="bb-more bb-more-csa"><button type="button" class="bb-more-trigger" data-tool="more" aria-label="More" aria-expanded="false" aria-haspopup="menu">${icons.more}<span>More</span></button></div></div>
  </div>`
 }
 function bottom(a,check=false){
  const name=esc(load('studentName','')||'Student');
  const backButton=cta(a.index===0&&!check?'exit':'back','Back','quiet');
  const actions=check?`<button class="btn blue" data-act="requestSubmit">Submit assessment</button>`:
    cta('forward','Next');
  return `<div class="pt-bottom${check?' pt-check-footer':''}">
   <span class="pt-exit" title="${name}">${name}</span>
   ${check?'':navButton(a)}
   <div class="pt-actions">${check||a.index>0?backButton:''}${actions}</div></div>`
 }
 function checkWork(a){
  requestAnimationFrame(()=>$('.bb-review-intro h1')?.focus({preventScroll:true}));
  return `<div class="pt-work" lang="en">${chrome(a,section(byId.get(a.current.id)))}
   <section class="bb-section-review" aria-labelledby="ptReviewHeading">
    <div class="bb-review-intro"><h1 id="ptReviewHeading" tabindex="-1">Check Your Work</h1>
     <p>Select a question number to review your work.</p></div>
    <section class="bb-review-card" aria-labelledby="ptReviewQuestions">
     <div class="bb-review-card-header"><h2 id="ptReviewQuestions">${navTitle(a)}</h2>${legend(a,false)}</div>
     ${tiles(a)}
    </section>
    <div class="bb-review-message"></div>
   </section>${bottom(a,true)}</div>`
 }
 function summary(a,showScore=false){
  const scored=a.items.filter(e=>!e.unscored),excluded=a.items.length-scored.length;
  const mc=scored.filter(e=>byId.get(e.id).kind==='MCQ');
  const pending=scored.filter(e=>e.ok===undefined).length;
  const frq=scored.length-mc.length;
  const correct=mc.filter(e=>e.ok).length;
  const percent=showScore&&mc.length?Math.round(correct*100/mc.length)+'% MCQ accuracy':'';
  return [percent,mc.length?`${correct} of ${mc.length} MCQs correct`:'',
   frq?`${frq-pending} of ${frq} FRQs self-checked`:'',excluded?`${excluded} not scored`:'',showScore?'':duration(a.elapsed)].filter(Boolean).join(' · ')
 }
 const when=a=>new Date(a.at).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
 function attemptHistory(){
  const list=study.history();
  return list.length?`<details class="pt-recent"><summary>Attempt history (${list.length})</summary>
    ${list.map(a=>`<a href="#practice/record/${a.uid}"><strong>${when(a)}</strong><span>${a.revoked?'Revoked':summary(a)}</span>${ic('ChevronRight',16)}</a>`).join('')}</details>`:''
 }
 function results(a){
  const {count,correct,frq,checked}=reviewScore(a);
  const name=load('studentName','')||'Student';
  const fact=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const title=a.revoked?'Attempt revoked':'Assessment submitted';
  const primary=`<button type="button" class="assessment-overview-primary" data-act="responses">Review answers</button>`;
  const facts=a.revoked?fact('Status','Excluded from your progress'):
   (count?fact(frq?'Multiple choice':'Total score',`${correct} / ${count}`)+fact(frq?'MCQ percentage':'Percentage',`${Math.round(correct*100/count)}%`):'')+
   (frq?fact('Free response',`${checked} of ${frq} FRQs self-checked`):'')+
   (count+frq<a.items.length?fact('Excluded',`${a.items.length-count-frq} not scored`):'');
  requestAnimationFrame(()=>$('.pt-work[data-review="results"] '+(a.restoreReviewFocus?'[data-act=responses]':'#ptResultsTitle'))?.focus({preventScroll:true}));
  return `<div class="pt-work course-shell assessment-overview-shell" lang="en" data-review="results">
   <div class="course-header ap-study-header">
    <div class="ap-study-header-start">
     <a class="ap-study-brand" href="#home" aria-label="AP Physics 1 home"><span class="ap-study-mark">${reviewIcon('GraduationCap',21)}</span><strong>APStudy</strong></a>
     <div class="course-switcher"><a href="#practice" class="course-switch-trigger"><span class="course-switch-icon">${reviewIcon('Waves',18)}</span><span class="course-switch-name">AP Physics 1: Algebra-Based</span></a></div>
    </div>
    <details class="student-account"><summary class="student-account-trigger" aria-label="Practice record, ${esc(name)}"><span class="profile-avatar">${esc([...name][0].toUpperCase())}</span><span class="course-profile-name">${esc(name)}</span>${reviewIcon('ChevronDown',15)}</summary>
     <div class="pt-record-menu"><a href="#dashboard">Student dashboard</a><a href="#practice">All practice</a></div></details>
   </div>
   <div class="assessment-overview-main">
    <a class="assessment-overview-return" href="#practice">Back to assignments</a>
    <section class="assessment-overview-panel" aria-labelledby="ptResultsTitle">
     <div class="assessment-overview-heading">
      <span class="assessment-overview-icon">${reviewIcon('ClipboardList',23)}</span>
      <div><p class="assessment-overview-context">AP Physics 1</p><h1 id="ptResultsTitle" tabindex="-1">${title}</h1></div>
     </div>
     <dl class="assessment-overview-facts" aria-label="Assessment details">${facts}${fact('Elapsed time',duration(a.elapsed))}</dl>
     <div class="assessment-overview-controls"><div class="assessment-overview-actions">${primary}
      <button type="button" data-act="overview" aria-controls="ptOverview" aria-expanded="false">Assessment overview</button>
     </div></div>
    </section>
    <section id="ptOverview" class="bb-section-review" hidden>
     <div class="bb-review-card">
      <div class="bb-review-card-header"><h2>${navTitle(a)}</h2>${legend(a,false)}</div>${tiles(a)}
      <p>${when(a)} · ${a.revoked?'Excluded from your progress':summary(a)}</p>
      <div class="assessment-overview-actions">${cta('retry','Start new attempt','quiet')}${!a.revoked?'<button type="button" data-tool="revoke">Revoke attempt</button>':''}</div>
     </div>
    </section>
    ${study.isTemporary()||temporary?'<p role="alert">Storage unavailable. Keep this tab open to retain your work.</p>':''}
   </div></div>`
 }
 const divider='<div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>';
 function reviewNotes(step){
  const notes=(step.marks||[]).filter(m=>m.note).map(m=>{
   const quote=m.quote||m.ranges?.map(r=>r.text).join(' ');
   return `${quote?`<blockquote>${esc(quote)}</blockquote>`:''}<p>${esc(m.note)}</p>`
  });
  if(step.note)notes.unshift(`<p>${esc(step.note)}</p>`);
  return notes.length?`<details class="pt-review-notes"><summary>My notes (${notes.length})</summary>${notes.join('')}</details>`:''
 }
 function spent(ms){
  if(ms===undefined)return 'Not recorded';
  if(ms===null)return 'Not visited';
  const seconds=Math.floor(ms/1000);
  if(seconds<1&&ms>0)return '&lt;1 s';
  return seconds<60?`${seconds} s`:`${Math.floor(seconds/60)} min ${seconds%60} s`
 }
 function historyDialog(events,label){
  const labels={opened:'Opened question',left:'Left question',cleared:'Cleared answer',
   'response-started':'Started response','response-cleared':'Cleared response',
   'response-updated':'Updated response',attached:'Attached response file',removed:'Removed response file'};
  const lines=events.map(e=>{
   const ms=Number(e.atMs)||0,minutes=Math.floor(ms/60000),seconds=(Math.floor(ms/100)%600/10).toFixed(1);
   const time=minutes?`${minutes}:${seconds.padStart(4,'0')}`:`${seconds} s`;
   const action=e.type==='selected'?'Selected '+esc([...e.option].join(', ')):labels[e.type];
   return `<li><span>${action}</span><time datetime="PT${ms/1000}S">${time}</time></li>`
  }).join('');
  return `<dialog class="bb-answer-history" aria-labelledby="ptHistoryTitle" aria-describedby="ptHistoryHelp">
   <div class="pt-history-head"><h2 id="ptHistoryTitle">${label}</h2><button type="button" aria-label="Close ${label.toLowerCase()}" data-act="closeHistory">${reviewIcon('X',21)}</button></div>
   <div class="bb-answer-history-body"><p id="ptHistoryHelp">Times show active time on this question.</p><ol>${lines}</ol></div>
  </dialog>`
 }
 function recap(q,step){
  const mc=q.kind==='MCQ',name=mc?'Answer':'Response',label=name+' history';
  const logged=Array.isArray(step.activity)&&step.activity.length;
  const letters=value=>value?esc([...value].join(', ')):'Unanswered';
  const answer=mc?`<div><dt>${step.unscored?'Your original answer':'Your answer'}</dt><dd class="is-${outcome(step)}">${letters(step.answer)}</dd></div>`:'';
  const key=mc&&!step.unscored?`<div><dt>Correct answer</dt><dd>${letters(step.key||q.key)}</dd></div>`:'';
  return `<section class="bb-question-feedback pt-response" aria-label="${name} recap">
   <dl>${answer}${key}<div><dt>Time spent</dt><dd>${spent(step.activeMs??step.ms)}</dd></div></dl>
   ${logged?`<button class="bb-history-open" data-act="history" type="button">${reviewIcon('History',16)} ${label}</button>`:''}
  </section>${logged?historyDialog(step.activity,label):''}`
 }
 function reviewedOptions(q,step){
  return `<div class="mechanics-options" role="list" aria-label="Answer choices">${[...q.choices].map(letter=>{
   const chosen=step.answer?.includes(letter),correct=(step.key||q.key).includes(letter);
   const result=correct?' is-correct':chosen?' is-incorrect':'';
   const label=correct?(chosen?'Your answer · Correct':'Correct answer'):'Your answer · Incorrect';
   return `<div class="mechanics-option mcq-reviewed-option${result}" role="listitem">
    <span class="option-letter">${letter}</span><div class="mcq-option-text">
     <div class="mcq-option-content">${reading(q,letter,false)}</div>
     ${result?`<span class="mcq-option-outcome">${label}</span>`:''}
    </div>
   </div>`
  }).join('')}</div>`
 }
 function reviewQuestion(a,q,step){
  const mc=q.kind==='MCQ',result=outcome(step),pos=reviewPosition(a);
  const stimulus=step.unscored?'':reading(q,'context'),guide=hasSolution(q)?solution(q,step):'';
  const icon={correct:'Check',incorrect:'X',pending:'Hourglass',unscored:'Minus'}[result];
  const prompt=step.unscored?region(q):reading(q,'stem')+(mc?workbookNote(q):'');
  const question=mc?`<fieldset class="mechanics-question" aria-labelledby="chapter-question-prompt">
    <div class="chapter-question-prompt pt-prompt" id="chapter-question-prompt" tabindex="-1">${prompt}</div>
    ${step.unscored?'':(q.key.length===2?'<p class="pt-select-two">Select two answers</p>':'')+reviewedOptions(q,step)}
   </fieldset>`:`<article class="frq-feedback-prompt pt-sheet" id="chapter-question-prompt" tabindex="-1">${prompt}</article>
    <section class="frq-feedback-section" aria-labelledby="ptYourResponse"><h2 id="ptYourResponse">Your response</h2>
     <div class="pt-past-draft">${frqEditor.format(step.draft)||'No response on file.'}</div>
    </section>`;
  const assess=!mc&&!a.revoked&&result==='pending'?`<div class="assessment-overview-actions pt-self-check">
   ${cta('miss','Needs review','outline')}${cta('pass','Understood','primary')}</div>`:'';
  const correction=step.unscored?'<p>This question has changed. Your original answer is excluded from your score.</p>':
   step.originalOk!==undefined?'<p>The workbook answer key was corrected. Your score now reflects the corrected key.</p>':'';
  return `<div class="pt-work" lang="en" data-review="answers" data-question="${q.id}" data-kind="${q.kind}">
   ${chrome(a,section(q))}
   <div class="mechanics-workspace" role="region" aria-label="Answer review">
    <div class="pt-grid mechanics-panes ${stimulus?'split':'single'}${mc?'':' pt-frq bb-frq-panes'}">
     ${stimulus?`<div class="pt-doc mechanics-source-pane" tabindex="0" role="region" aria-label="Question stimulus"><article class="pt-sheet">${stimulus}</article></div>${divider}`:''}
     <div class="pt-controls mechanics-answer-pane" role="region" aria-label="Question and answer">
      <div class="question-bar${mc?'':' bb-frq-question-bar'}"><span class="question-number">${pos.index+1}</span>
       <span class="mcq-question-outcome is-${result}">${reviewIcon(icon,17)}${status(step)}</span>
      </div>
      ${question}${recap(q,step)}${correction}${guide}${assess}
      ${mc?'':`<button type="button" class="pt-link" data-ai-grade data-ai-id="${esc(q.id)}">AI review of your work</button>`}
      ${reviewNotes(step)}
     </div>
    </div>
   </div>
   ${feedbackFooter(a)}
   <div class="pt-print">${step.unscored?region(q):paper(q)}${guide?explanation(q,step,true):''}</div>
  </div>`
 }
 function question(a){
  if(!a.finished)startClock(a);
  if(!a.finished&&a.stage==='check')return checkWork(a);
  if(a.finished&&a.stage==='score')return results(a);
  const step=a.current,q=byId.get(step.id),mc=q.kind==='MCQ';
  const review=a.finished;
  requestAnimationFrame(()=>{
   if($('.pt-work')?.dataset.question!==q.id)return;
   restoreTextMarks(q.id);
   if(review)$('#chapter-question-prompt')?.focus({preventScroll:true});
   if(!mc){
    if(review)frqEditor.restoreImages($('.pt-grid'));
    else frqEditor.mount($('.pt-frq'))
   }
   preloadRound(a)
  });
  if(review)return reviewQuestion(a,q,step);
  const single=!PRACTICE_TEXT[q.id].context.length,x=topics.get(refOf(step));
  showBattery();
  return `<div class="pt-work" lang="en" data-question="${q.id}" data-kind="${q.kind}">
   ${chrome(a,section(q))}
   <div class="pt-grid${mc?'':' pt-frq'}${single?' pt-single':''}">
    ${single?'':`<div class="pt-doc" tabindex="0" role="region" aria-label="Question">
     <article class="pt-sheet">${reading(q,'context')}</article>
    </div>${divider}`}
    <div class="pt-controls" tabindex="0" role="region" aria-label="Response">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${reviewMark(q,x.ref)}
       ${mc?`<button class="pt-eliminate" data-act="elimination" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${!!step.elimination}"><span>ABC</span></button>`:''}
      </div>
      ${mc?`<div class="pt-prompt${single?' pt-sheet':''}">${step.previousDraft?'<p class="pt-repaired">This question has changed. Please select an answer to the revised question.</p>':''}${reading(q,'stem')}${workbookNote(q)}</div>${choices(q,step)}`:
       `<article class="pt-sheet">${reading(q,'stem')}</article>${frqEditor.view(step.draft||'')}`}
     </div>
    </div>
   </div>
   ${bottom(a)}
   <div class="pt-print">${paper(q)}</div>
  </div>`
 }
 function view(){
  annotations.reset();
  const [,tab,k]=route;
  if(!['round','item'].includes(tab)||calculator&&calculator.uid!==current()?.uid){destroyCalc();readerTop=null}
  if(!['round','item','record'].includes(tab))clearPreloads();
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
  if(tab==='bank'&&(k==='all'||sources.includes(k))){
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
  if(f==='src')return switchBank(e.target.value);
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
  if(d.utility)return utility(d.utility);
  if(d.tool)return openTool(d.tool);
  if(d.strike)return strike(d.strike);
  if(d.goto!==undefined)return navigate(Number(d.goto));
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
    button.setAttribute('aria-pressed',String(clockHidden));
    $('.pt-clock [role=timer]').setAttribute('aria-label',clockHidden?'Stopwatch hidden':'Elapsed practice time');
    $('.pt-clock [role=timer]').textContent=timerText();
    button.textContent=clockHidden?t('Show','显示'):t('Hide','隐藏');break;
   case 'printQuestion':dlg.close();window.print();break;
   case 'highlight':startHighlight();break
   case 'closeNav':closeNav(true);break;
   case 'applyHighlight':annotations.highlightSelection();break;
   case 'cancelHighlight':finishHighlight();break;
   case 'undoHighlight':{
    const id=current().current.id,marks=highlights(id);
    const index=marks.findLastIndex(h=>!h.ranges);
    if(index>=0)setMarks(marks.filter((h,i)=>i!==index));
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
   case 'graphs':start('repeat',{kind:'MCQ'});break;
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
   case 'requestSubmit':confirmPractice();break;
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
   case 'history':$('.bb-answer-history')?.showModal();break;
   case 'closeHistory':$('.bb-answer-history')?.close();break;
   case 'overview':{
    const panel=$('#ptOverview');
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
    if(!panel.hidden)panel.scrollIntoView({block:'nearest'});
    break
   }
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;

  }
 });
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.target.closest?.('.bb-selection-tools,.ap-annotation-drawer,.bb-nav-popover,.bb-more-menu,.shared-calculator')||$('.pt-nav-anchor .bb-nav-popover'))return;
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
