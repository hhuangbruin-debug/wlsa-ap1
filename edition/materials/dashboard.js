// Match pre-relabeling answers by position. A saved letter can have a different
// meaning now, so mark both new and converted records before the next save.
function restoreChoiceLabels(e,q){
 if(!q?.legacyChoices||e.choiceLabels===q.choices)return;
 const letter=c=>q.choices[q.legacyChoices.indexOf(c)]??c;
 if(typeof e.answer==='string')e.answer=[...e.answer].map(letter).join('');
 if(e.id&&typeof e.key==='string')e.key=[...e.key].map(letter).join('');
 if(Array.isArray(e.removed))e.removed=e.removed.map(letter);
 e.choiceLabels=q.choices
}

const study = (()=>{
 const t=trLevel, title=t('Study record','学习记录'), storage='wlsa-ap1-sources-log-v1',day=86400000;
 const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=()=>dateKey(new Date()), dateLabel=ms=>ms?new Date(ms).toLocaleString(isEnglish?'en-GB':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):t('Imported','历史导入');
 const kinds=['MCQ','FRQ'];
 const topicIndex=q=>T.findIndex(x=>x.ref===q.ref);
 let log,volatile=false,revision=0;
 try{log=JSON.parse(localStorage.getItem(storage)||'null')}catch{volatile=true}
 const saveLog=()=>{try{localStorage.setItem(storage,JSON.stringify(log))}catch{volatile=true}};
 const known=new Map(PRACTICE.map(q=>[q.id,q]));
 // An event's key is an item ID. A submitted item's key is its answer key.
 // Keep the original responses and first verdict even after repeated reloads.
 function reconcile(e,q,item=false){
  restoreChoiceLabels(e,q);
  if(q.promptVersion && e.promptVersion!==q.promptVersion){
   e.unscored=true;
   return
  }
  if(!['WK-23','WK-70','WE-35','WS-19'].includes(q.id))return;
  if(typeof e.answer!=='string'||e.answer.length!==1||!q.choices.includes(e.answer))return;
  const ok=e.answer===q.key;
  if(e.ok!==ok){e.originalOk??=e.ok;e.ok=ok}
  if(item&&e.key!==q.key){e.originalKey??=e.key;e.key=q.key}
 }
 function clean(value){
  const events=[];
  if(Array.isArray(value?.events))for(const e of value.events){
   const q=known.get(e?.key);
   if(!q||typeof e.ok!=='boolean'||!Number.isFinite(e.at))continue;
   reconcile(e,q);
   const ref=q.parts&&Object.hasOwn(q.parts,e.ref)?e.ref:q.ref;
   events.push({...e,i:T.findIndex(x=>x.ref===ref),ref,k:q.kind==='MCQ'?0:1})
  }
  const attempts=Array.isArray(value?.attempts)?value.attempts.filter(a=>a?.finished&&/^[a-z0-9-]+$/.test(a.uid)&&Array.isArray(a.items)&&a.items.length&&a.items.every(e=>known.has(e?.id))):[];
  for(const a of attempts)for(const e of a.items){
   if(Number.isFinite(e.ms)){
    e.seconds??=Math.round(e.ms/100)/10;
    delete e.ms
   }
   reconcile(e,known.get(e.id),true)
  }
  return {attempts,events,seconds:value?.seconds||{}}
 }
 log=clean(log);
 window.addEventListener('storage',e=>{if(e.key===storage&&!volatile){try{log=clean(JSON.parse(e.newValue));revision++}catch{}}});
 let start=Date.now(),last=start,active=0;
 function tick(){
  const now=Date.now(),dt=Math.min(20,Math.floor((now-start)/1000));
  // The AP1 log must not accumulate placement or other courses' study time.
  if(dt>0&&!courses.separate()&&now-last<=90000&&!document.hidden&&document.hasFocus()){
   log.seconds[today()]=(log.seconds[today()]||0)+dt;active+=dt;saveLog()
  }
  if(dt>0)start=now
 }
 if(typeof setInterval==='function'){
  setInterval(tick,15000);
  for(const ev of ['pointerdown','scroll','keydown','input','focus'])window.addEventListener(ev,()=>{if(Date.now()-last>90000)start=Date.now();last=Date.now()},{passive:true});
  window.addEventListener('pagehide',tick);
  document.addEventListener('visibilitychange',()=>{start=last=Date.now()});
  window.addEventListener('hashchange',()=>{tick();active=0})
 }
 const record=(i,key,k,ok,answer='')=>{
  const q=known.get(key);
  tick();revision++;
  log.events.push({i,ref:T[i].ref,key,k,ok,answer,choiceLabels:q?.legacyChoices?q.choices:undefined,
   promptVersion:q?.promptVersion,at:Date.now(),seconds:active});
  active=0;saveLog()
 };
 const counted=e=>!e.unscored;
 const auto=e=>e.k===0&&counted(e), pct=events=>events.length?Math.round(100*events.filter(e=>e.ok).length/events.length):null;
 const percent=x=>x==null?'—':x+'%';
 function mistakes(){
  const items=new Map();
  for(const e of log.events){
   if(!counted(e)||e.ok===null)continue;
   // One prompt can have several weak subparts. A pass or a miss on
   // one topic must not replace a scheduled review on another.
   const key=e.key+'@'+e.ref,prev=items.get(key);
   if(!e.ok)items.set(key,{...e,stage:0,due:0});
   else if(prev&&e.at>=prev.due){
    const stage=prev.stage+1;
    if(stage>3)items.delete(key);
    else items.set(key,{...e,stage,due:e.at+[0,1,3,7][stage]*day})
   }
  }
  return [...items.values()].sort((a,b)=>a.due-b.due)
 }
 const routeFor=e=>'practice/item/'+e.key+(e.ref!==known.get(e.key).ref?'/'+T[e.i].id:'');
 function trend(graded){
  const recent=graded.filter(e=>e.at).slice(-50);
  const points=recent.map((e,i)=>[12+396*i/Math.max(1,recent.length-1),100-.88*pct(recent.slice(Math.max(0,i-9),i+1))]);
  return `<section class="paper"><h2>${t('Accuracy trend','正确率趋势')}</h2><small>${t('Up to 50 recent graded attempts. Each point shows accuracy over the last 10 attempts so far, or fewer at the start.','最近 50 次自动判分，每个点统计图内截至该题的最近 10 次，不足按实际次数计算。')}</small>${points.length?`<svg viewBox="0 0 462 118" role="img" aria-label="${percent(pct(recent.slice(-10)))}"><path d="M12 12H408 M12 56H408 M12 100H408" stroke="#dce4f2"/><g fill="#45618a" font-size="11"><text x="416" y="16">100%</text><text x="416" y="60">50%</text><text x="416" y="104">0%</text></g><polyline points="${points.join(' ')}" stroke="#2259ef" stroke-width="2.5" fill="none"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#2259ef"/>`).join('')}</svg><b>${t('Latest','最近')} · ${percent(pct(recent.slice(-10)))}</b>`:anchor('practice',t('Start practice','开始练习'))}</section>`
 }
 const anchor=(url,s)=>`<a class="studyLink" href="#${url}">${s} →</a>`;
 function links(i){
  return `<div class="studyLinks">${anchor('practice/topic/'+T[i].id,t('Practice this topic','练这个考点'))}${anchor(T[i].id,t('Review','回顾考点'))}</div>`
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-report]'))report()});
 function stats(){
  const graded=log.events.filter(auto);
  // Use the same first-try evidence as selection. Repeated answers still
  // belong in the overall score, the history and the exported attempt count.
  const first=new Map();
  for(const e of graded)if(!first.has(e.key))first.set(e.key,e);
  const initial=[...first.values()];
  return T.map((x,i)=>{
   const a=graded.filter(e=>e.i===i);
   return {i,x,a,score:pct(a),recent:pct(initial.filter(e=>e.i===i).slice(-5))}
  })
 }
 function radar(){
  const point=(j,v)=>[130+Math.sin(j*Math.PI/4)*v,115-Math.cos(j*Math.PI/4)*v];
  const poly=r=>U.map((u,j)=>point(j,r(u))).join(' ');
  return `<svg role="img" aria-label="${t('Unit mastery','单元掌握度')}" viewBox="0 0 260 230">${[20,40,60,80].map(r=>`<polygon fill="none" stroke="#ccd9ef" points="${poly(()=>r)}"/>`).join('')}${U.map((u,j)=>`<path stroke="#d9e4f6" d="M130 115L${point(j,80)}"/><text text-anchor="middle" x="${point(j,100)[0]}" y="${point(j,100)[1]+4}" font-size="12" fill="#274276">U${j+1}</text>`).join('')}<polygon stroke-width="2.5" stroke="#205ce0" fill="#3976ff40" points="${poly(u=>80*practiceUI.masteredCount(u)/Math.max(1,practiceUI.capacity(u)))}"/></svg>`
 }
 const resultText=e=>e.unscored?t('Not scored (retired question)','旧版题目不计分'):
  e.k===1&&Number.isInteger(e.earned)?`${e.earned} / ${e.maximum} · ${t('Self-assessed','自评')}`:
  e.k===1&&e.ok?t('Checked','已自查'):e.ok?t('Correct','正确'):t('Review','需复习');
 function studyCalendar(events,duration){
  // Walk local calendar dates (a day is not always 24 hours across DST).
  const now=new Date(),weeks=16,offset=(now.getDay()+6)%7;
  const first=new Date(now.getFullYear(),now.getMonth(),now.getDate()-offset-7*(weeks-1),12);
  const days=new Map(),months=[];
  const monthName=new Intl.DateTimeFormat(isEnglish?'en-US':'zh-CN',{month:'short'});
  const shortDate=new Intl.DateTimeFormat(isEnglish?'en-US':'zh-CN',{month:'short',day:'numeric'});
  for(let i=0;i<7*(weeks-1)+offset+1;i++){
   const d=new Date(first);
   d.setDate(first.getDate()+i);
   const col=Math.floor(i/7);
   if(i%7===0&&col<weeks-1&&(i===0||d.getDate()<=7)){
    if(months.length&&col-months.at(-1).col<3)months.pop();
    months.push({col,label:monthName.format(d)});
   }
   days.set(dateKey(d),{d,col,row:i%7,ids:new Set()});
  }
  for(const e of events)if(e.at&&counted(e))days.get(dateKey(new Date(e.at)))?.ids.add(e.key);
  const labels=t(['Mon','Wed','Fri','Sun'],['一','三','五','日']);
  const current=dateKey(now);
  let activeDays=0,detail='';
  const cells=Array.from(days,([key,{d,col,row,ids}])=>{
   const n=ids.size,level=n>=10?4:n>=5?3:n>=2?2:n?1:0;
   if(n)activeDays++;
   const count=t(n+' question'+(n===1?'':'s'),n+' 道题');
   const selected=key===current;
   const seconds=Number(log.seconds[key])||0;
   const text=key+' · '+count+' · '+t(duration(seconds),Math.floor(seconds/60)+' 分 '+seconds%60+' 秒');
   if(selected)detail=text;
   return `<button type="button" data-day="${key}" data-level="${level}" aria-label="${text}" aria-pressed="${selected}" tabindex="${selected?0:-1}" style="grid-area:${row+2}/${col+2}"><span aria-hidden="true">${shortDate.format(d)} · ${count}</span></button>`;
  }).join('');
  return `<h2>${t('Study calendar','学习日历')}</h2>
   <small>${t('Last 16 weeks · '+activeDays+' active day'+(activeDays===1?'':'s'),'近 16 周 · 已练习 '+activeDays+' 天')}</small>
   <div class="studyCal" role="group" aria-label="${t('Daily unique questions','每日做题数（去重）')}">
    ${months.map(m=>`<span aria-hidden="true" class="calMonth" style="grid-area:1/${m.col+2}">${m.label}</span>`).join('')}
    ${labels.map((l,i)=>`<span aria-hidden="true" style="grid-area:${2+i*2}/1">${l}</span>`).join('')}
    ${cells}
   </div>
   <div class="calScale">${t('Fewer','少')}${[0,1,2,3,4].map(k=>`<i data-level="${k}"></i>`).join('')}${t('More','多')}</div>
   <p id="daily" aria-live="polite">${detail}</p>
   <small>${t('Each question counts once per day. Active time excludes idle periods.','每天同一道题只计一次，时长为估算的活跃时间。')}</small>`;
 }
 function dashboard(){
  tick();
  const s=stats(),all=log.events,graded=all.filter(auto),queue=mistakes(),due=queue.filter(e=>e.due<=Date.now());
  const weak=s.filter(z=>z.recent!==null&&z.recent<80&&!practiceUI.mastered(z.x)).sort((a,b)=>a.recent-b.recent||b.a.length-a.a.length).slice(0,4);
  const focus=practiceUI.focus();
  const duration=sec=>Math.floor(sec/60)+' min '+sec%60+' s';
  const card=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
  return `<div class="study"><div class="line"><h1>${title}</h1><button class="btn quiet" data-report>↓ ${t('Export CSV','导出报告')}</button></div>
  <p>${volatile||temporary?t('Storage unavailable. Changes may not persist.','存储不可用，当前记录可能无法保存。'):t('Saved on this browser. Only MCQs count toward accuracy.','仅保存在当前浏览器，正确率只统计选择题。')}</p>
    <section class="paper"><h2>${t('Focus areas','薄弱点推荐')}</h2><small>${t('Below 80% on first attempts at the latest five distinct MCQs per topic. Proficient topics are excluded.','每个考点最近 5 道不同选择题的首答正确率低于 80%，不足 5 道按已有记录计算。已达标考点不列入。')}</small>
  ${weak.map(z=>`<h3>${z.x.ref} · ${z.x.name} · ${z.recent}%</h3>${links(z.i,z.a.at(-1)?.key)}`).join('')||(graded.length?t('No flagged topics yet.','暂无标记的薄弱考点。'):`<p><a class="btn" href="#practice/auto">${t('Start a 5-question diagnostic','先做 5 题诊断')} →</a></p>`)}</section>
  ${classicMenu()}<div class="studyNums">${card(t('Graded attempts','自动判分次数'),graded.length)}${card(t('Accuracy','累计正确率'),percent(pct(graded)))}${card(t('Proficient topics','练习达标'),practiceUI.masteredCount()+' / '+practiceUI.capacity())}${card(t('Due now','待复习'),new Set(due.map(e=>e.key)).size)}</div>
  <section class="studyFocus">${practiceUI.nextStep(focus)}</section>
  <div class="studyGrid"><section class="paper"><h2>${t('Unit mastery','单元掌握度')}</h2><small>${t('Share of eligible Practice Book topics verified','按练习中达到掌握标准的考点比例计算')}</small>${radar()}
  ${U.map(u=>`<a class="studyRow" href="#${u.id}"><span>U${u.n} · ${u.name}</span><b>${practiceUI.capacity(u)?practiceUI.masteredCount(u)+'/'+practiceUI.capacity(u):'—'}</b></a>`).join('')}</section>
  <section class="paper">${studyCalendar(all,duration)}
  <h2>${t('Practice mix','练习分布')}</h2>
  ${kinds.map((l,k)=>{let a=all.filter(e=>e.k===k&&counted(e));return `<div class="studyRow"><span>${l}</span><b>${a.length} · ${k===0?percent(pct(a)):t('Self-check','自查')}</b></div>`}).join('')}
  </section></div>${trend(graded)}
  <section class="paper"><h2>${t('Topic accuracy','考点正确率')}</h2><small>${t('MCQs including retries. Choose a topic to practice.','选择题含重试。横线表示未练习，点击考点即可开始。')}</small>
  ${U.map(u=>`<div class="studyHeat"><b>U${u.n}</b>${s.filter(z=>unit(z.x)===u).map(z=>`<a href="#practice/topic/${z.x.id}" title="${z.x.name}" style="background:${z.score===null?'#eef2f7':z.score<60?'#ffdfd4':z.score<80?'#ffefbd':'#bceedd'}">${z.x.ref}<strong>${percent(z.score)}</strong></a>`).join('')}</div>`).join('')}</section>
  <section class="paper"><h2>${t('Spaced review','错题与间隔复习')}</h2><small>${t('Correct an error, then revisit after 1, 3 and 7 days. Early attempts do not advance the schedule.','订正后依次间隔 1、3、7 天复习，提前答对不跳级。')}</small>
  ${queue.map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}</span><b>${e.due<=Date.now()?t('Due','待复习'):dateKey(new Date(e.due))} →</b></a>`).join('')||'<p>'+t('No reviews pending.','暂无待复习题。')+'</p>'}</section>
  <section class="paper"><h2>${t('Practice history','答题历史')}</h2><small>${t('Latest 30 entries · export for full history. Time estimates cover active time since navigation or the last answer.','最近 30 条，导出可查看全部。用时估算从进入页面或上次提交开始。')}</small>
  ${all.slice(-30).reverse().map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${T[e.i].ref} · ${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}<small>${dateLabel(e.at)} · ${e.at?duration(e.seconds||0):'—'}</small></span><b>${resultText(e)}</b></a>`).join('')||anchor('practice',t('Start practice','开始练习'))}</section></div>`
 }
 function selectDay(b){
  const grid=b.closest('.studyCal');
  const prev=grid.querySelector('[aria-pressed="true"]');
  prev.tabIndex=-1;
  prev.setAttribute('aria-pressed','false');
  b.tabIndex=0;
  b.setAttribute('aria-pressed','true');
  $('#daily').textContent=b.getAttribute('aria-label');
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.studyCal [data-day]');
  if(b)selectDay(b);
 });
 document.addEventListener('keydown',e=>{
  const b=e.target.closest('.studyCal [data-day]');
  if(!b)return;
  const delta={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key];
  if(!delta)return;
  e.preventDefault();
  const cells=Array.from(b.parentElement.querySelectorAll('[data-day]'));
  const next=cells[cells.indexOf(b)+delta];
  if(next){selectDay(next);next.focus()}
 });
 function report(){
  const rows=[['WLSA AP Physics 1',today()],['Topic','Name','Attempts','Accuracy','Mastered'],...stats().map(z=>[z.x.ref,z.x.name,z.a.length,percent(z.score),practiceUI.mastered(z.x)]),[],['Date','Active seconds'],...Object.entries(log.seconds),[],['Local time','Topic','Type','Item','Response','Result','Active seconds','Bank','Question PDF','Question page','Guide PDF','Guide page','Earned points','Maximum points'],...log.events.map(e=>[e.at?new Date(e.at).toLocaleString():'Imported',T[e.i].ref,kinds[e.k],e.key,e.answer??'',resultText(e),e.seconds??'',practiceUI.sourceName(known.get(e.key)),known.get(e.key).questionPdf,known.get(e.key).page,known.get(e.key).guidePdf,known.get(e.key).answerPage,e.k===0?Number(e.ok):e.earned??'',e.k===0?1:e.maximum??''])];
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='AP1-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 // A single storage write commits the record and its dashboard events.
 // Older events have no attempt ID and are never removed by revocation.
 const attempt=uid=>log.attempts.find(a=>a.uid===uid);
 function sync(){
  if(!volatile)try{log=clean(JSON.parse(localStorage.getItem(storage)||'null'))}catch{volatile=true}
 }
 function post(a,e){
  const q=known.get(e.id),ref=practiceRef(q,e.ref);
  log.events.push({i:T.findIndex(x=>x.ref===ref),ref,key:e.id,k:q.kind==='MCQ'?0:1,
   ok:e.ok,answer:e.answer||'',choiceLabels:e.choiceLabels,promptVersion:e.promptVersion,at:Date.now(),seconds:Math.round(e.seconds||0),attempt:a.uid})
 }
 function submit(a){
  sync();
  if(attempt(a.uid))return;
  const entry=JSON.parse(JSON.stringify(a));
  log.attempts.push(entry);
  for(const e of entry.items)if(typeof e.ok==='boolean')post(entry,e);
  revision++;active=0;saveLog()
 }
 function assess(uid,key,ok){
  sync();
  const a=attempt(uid),e=a?.items.find(s=>s.id===key);
  if(!e||a.revoked||typeof e.ok==='boolean'||known.get(key)?.kind!=='FRQ')return false;
  e.ok=ok;post(a,e);revision++;saveLog();return true
 }
 function postRubric(a,e){
  const s=frqGuides.score(e);
  if(!s.complete)return;
  e.selfCheckedAt??=Date.now();
  e.ok=s.earned===s.maximum;
  let event=log.events.find(v=>v.attempt===a.uid&&v.key===e.id);
  if(!event){post(a,e);event=log.events.at(-1)}
  Object.assign(event,{ok:e.ok,earned:s.earned,maximum:s.maximum,assessment:'self'})
 }
 // A completed FRQ has one editable self-assessment event per attempt.
 // Its points remain separate from MCQ accuracy.
 function saveRubric(uid,id,key,mark){
  sync();
  const a=attempt(uid),e=a?.items.find(s=>s.id===id);
  if(!e||!a.finished||a.revoked||e.unscored||!FRQ_GUIDES[id]?.[key])return false;
  const max=FRQ_GUIDES[id][key].criteria.length;
  const checked=mark&&frqGuides.selection(max,mark.score,mark.checks);
  if(mark&&!checked)return false;
  e.rubric??={};
  if(checked)e.rubric[key]=checked;
  else delete e.rubric[key];
  postRubric(a,e);
  revision++;saveLog();return true
 }
 function finishRubric(uid,id){
  sync();
  const a=attempt(uid),e=a?.items.find(s=>s.id===id),parts=FRQ_GUIDES[id];
  if(!e||!a.finished||a.revoked||e.unscored||!parts)return false;
  e.rubric=Object.fromEntries(Object.entries(parts).map(([key,part])=>
   [key,frqGuides.selection(part.criteria.length,e.rubric?.[key]?.score,e.rubric?.[key]?.checks)||{score:0,checks:[]}]));
  e.selfCheckedAt=Date.now();
  postRubric(a,e);
  revision++;saveLog();return true
 }
 function revoke(uid){
  sync();
  const a=attempt(uid);
  if(!a||a.revoked)return;
  a.revoked=true;
  log.events=log.events.filter(e=>e.attempt!==uid);
  revision++;saveLog()
 }
 return {title,dashboard,record,attempt,submit,assess,saveRubric,finishRubric,revoke,history:()=>log.attempts.slice().reverse(),links,topicIndex,mistakes,stats,events:()=>log.events.filter(counted),revision:()=>revision,isTemporary:()=>volatile}
})();

nav.dashboard=study.title;

