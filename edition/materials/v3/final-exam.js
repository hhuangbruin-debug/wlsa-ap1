// The final is deliberately separate from repeatable forms, previews and their history.
const finalExam=(()=>{
 const t=trLevel, bank=window.WLSA_FINAL, key='wlsa-physics.final.units1-5.v1';
 const name='WLSA AP Physics 1 Final Exam Tailored Practice';
 const title='Specialty Limited: '+name+' (Can only attempt once)';
 const offline=typeof embedded!=='undefined';
 const questions=bank?[...bank.mcq,...bank.frq]:[];
 const label=i=>i<20?'MCQ '+(i+1):'FRQ '+(i-19);
 const letters='ABCD';
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const rawMax=q=>sum(q.parts.map(p=>p.points.length));
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const active=()=>page==='mock'&&route[1]==='final';
 const link=offline?'https://wlsa-ap1-olive.vercel.app/?lang='+(isEnglish?'en':'zh')+'#mock/final':'#mock/final';
 const back=()=>`<a href="#mock" class="fe-back">← ${t('All mock exams','全部模考')}</a>`;
 const button=(act,text,primary=false)=>`<button class="course-btn${primary?'':' secondary'}" data-fe="${act}">${text}</button>`;
 let state, position=null, confirmation=false;
 const errorText=()=>t('Could not save in this browser. Check site storage and use a single tab. Your last saved answers are retained.','无法保存，请检查浏览器存储空间并只用一个标签页。上次保存的答案会保留。');
 function read(){
  const raw=localStorage.getItem(key);
  if(raw===null)return null;
  const s=JSON.parse(raw);
  if(!s?.started||!Array.isArray(s.answers)||s.answers.length!==24||!s.flags||!s.grades||!Number.isInteger(s.at)||s.at<0||s.at>24)throw Error('Invalid sitting');
  return s;
 }
 function panel(){
  let s;
  try{s=read()}catch{}
  const action=offline?t('Open on Olive','在 Olive 打开'):s?.submitted?t('View results','查看成绩'):s?t('Resume exam','继续考试'):t('Exam details','查看详情');
  return `<section class="fe-banner" aria-label="${title}">
   <div><div class="fe-tag"><span lang="en">Specialty Limited</span> ${t('Can only attempt once','仅可作答一次')}</div>
   <h2 lang="en">${name}</h2>
   <p>${t('Units 1–5 · Focus on Units 3–5','第 1–5 单元 · 重点为第 3–5 单元')} &nbsp; · &nbsp; 20 MCQ + 4 FRQ · ${t('90 minutes','90 分钟')}</p></div>
   <a href="${link}" class="course-btn">${action} ${campus.arrow}</a></section>`;
 }
 function intro(){
  return `<article class="fe-sheet">
   <div class="fe-tag"><span>Specialty Limited</span> ${t('Can only attempt once','仅可作答一次')}</div>
   <h1 lang="en">${name}</h1>
   <p>${t('Units 1–5, from kinematics to rotational dynamics. Eighteen of the 20 multiple-choice questions focus on energy, momentum or torque and rotation.','范围为第 1–5 单元，从运动学到转动动力学。20 道选择题中有 18 道重点考查能量、动量或力矩与转动。')}</p>
   <div class="fe-list">
    <div><b>20 MCQ</b><span>${t('Multiple choice · 2 points each','单选题 · 每题 2 分')}</span><b>40</b></div>
    ${bank.frq.map((q,i)=>`<div><b>FRQ ${i+1}</b><span>${t(q.kind,['数学运算','定性与定量表征转换','实验设计与分析','综合数学推导 · 转动动力学'][i])}</span><b>15</b></div>`).join('')}
    <div><b>${t('Total','总计')}</b><span>${t('Points','分值')}</span><b>100</b></div>
   </div>
   <p>${t('You have 90 minutes for both sections. The timer keeps running if you leave. It turns red at 5:00 and submits your saved answers at 0:00. Each FRQ is scaled to 15 points. Have a calculator and paper ready.','两部分共 90 分钟。离开页面后继续计时，剩余 5 分钟时倒计时变红，归零时自动提交已保存的答案。每道简答题按比例折算为 15 分。英文试题，请备好计算器和草稿纸。')}</p>
   <aside>${t('Starting uses your only attempt in this browser. Your work saves here as you go. Return on the same device and browser to resume. Submission locks your answers and opens the MCQ results and FRQ self-scoring guides.','开始后将使用此浏览器唯一一次作答机会。进度自动保存在本机。请使用同一设备和浏览器继续。交卷后答案锁定，并开放选择题成绩与简答题自评指南。')}</aside>
   ${confirmation?`<div class="fe-actions">${button('cancel',t('Cancel','取消'))}${button('begin',t('Use my one attempt','确认开始唯一一次作答'),true)}</div>`:`<div class="fe-actions">${button('start',t('Start exam','开始考试'),true)}</div>`}
  </article>`;
 }

 function complete(s,i){
  const a=s.answers[i];
  return i<20?!!a:a.paper||questions[i].parts.every((_,j)=>a[j]?.trim());
 }
 function earned(s,i){
  return sum(questions[i].parts.map((_,j)=>s.grades[i+'-'+j]||0));
 }
 // Preserve the original per-criterion scores. Round only for display.
 const scaled=(s,i)=>15*earned(s,i)/rawMax(questions[i]);
 const points=n=>Number(n.toFixed(2));
 const graded=(s,i)=>questions[i].parts.every((_,j)=>s.grades[i+'-'+j]!=null);
 function results(s){
  const correct=bank.mcq.filter((q,i)=>s.answers[i]===q.key).length;
  const fr=sum(bank.frq.map((_,j)=>scaled(s,j+20)));
  const count=bank.frq.filter((_,j)=>graded(s,j+20)).length;
  return `<div class="fe-results"><strong>${t('Submitted','已交卷')} · MCQ ${correct*2}/40</strong>
   <span>FRQ ${points(fr)}/60 · ${count}/4 ${t('self-scored','已自评')}</span>
   <b>${count===4?t('Total ','总分 ')+points(correct*2+fr)+'/100':t('Total pending self-scoring','自评后显示总分')}</b></div>`;
 }
 function navigator(s,i){
  const done=s.submitted;
  const tile=(q,k)=>{
   const status=done?k<20?s.answers[k]===q.key?'correct':'missed':graded(s,k)?'scored':'pending':complete(s,k)?'answered':'blank';
   const flag=!done&&s.flags[k];
   const note=done?k<20?status==='correct'?' ✓':' ×':graded(s,k)?' · '+points(scaled(s,k))+'/15':'':flag?' ⚑':complete(s,k)?' ✓':'';
   return `<button data-fe="go" data-index="${k}" class="${status}" aria-label="${label(k)}, ${status}${flag?', flagged':''}" ${i===k?'aria-current="step"':''}>${k<20?k+1:label(k)}${note}</button>`;
  };
  return `<div role="navigation" aria-label="Exam questions" class="fe-nav"><b>MCQ</b><div>${questions.slice(0,20).map(tile).join('')}</div>
   <b>FRQ</b><div>${bank.frq.map((q,j)=>tile(q,j+20)).join('')}</div></div>`;
 }
 function checklist(s){
  const remaining=questions.filter((_,k)=>!complete(s,k)).length;
  const flagged=s.flags.filter(Boolean).length;
  return `<h1>${t('Check your work','检查作答')}</h1>
   <p>${t(remaining+' incomplete · '+flagged+' flagged. Select a question to go back.',remaining+' 题未完成 · '+flagged+' 题已标记。点击题号可返回。')}</p>
   ${navigator(s,24)}
   <aside>${t('Submission is final. Check your written work and graphs on paper too. You cannot change answers or start over after submitting.','交卷后不可修改答案或重考。请同时检查纸上的解答和图表。')}</aside>
   <div class="fe-actions">${confirmation?button('cancel',t('Cancel','取消'))+button('submit',t('Submit and lock answers','确认交卷并锁定答案'),true):button('last',t('Back to FRQ 4','返回简答题 4'))+button('confirm',t('Submit exam','交卷'),true)}</div>`;
 }
 function choice(q,i,s){
  const answer=s.answers[i];
  return `<div class="fe-options">${q.options.map((v,j)=>{
   const l=letters[j];
   return `<button data-fe="choose" data-letter="${l}" aria-pressed="${answer===l}" ${s.submitted?'disabled':''} class="${s.submitted&&l===q.key?'correct':''}"><b>${l}</b><span>${v}</span></button>`;
  }).join('')}</div>${s.submitted?`<aside><b>Your answer  ${answer||'—'} &nbsp; · &nbsp; Correct answer  ${q.key} &nbsp; · &nbsp; ${q.key===answer?2:0}/2 points</b><p>${q.solution}</p></aside>`:''}`;
 }
 function response(q,i,s){
  const a=s.answers[i];
  return `<p class="fe-note">${s.submitted?'Award one raw mark per criterion met. Equivalent reasoning earns credit.':'Write on paper or type below. Use paper for graphs. Show your reasoning and include units.'} ${rawMax(q)} raw marks scale to 15 points.${s.submitted?' Current score: '+earned(s,i)+'/'+rawMax(q)+' raw → '+points(scaled(s,i))+'/15 points.':''}</p>
  ${q.parts.map((p,j)=>{
   const l='abcde'[j],id=i+'-'+j;
   const table=p.table?`<div class="fe-table"><table>${p.table.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table></div>`:'';
   return `<section class="fe-part"><div class="fe-row"><strong>Part (${l})</strong><span>${p.points.length} raw marks</span></div>
    <p>${p.ask}</p>${table}
    ${s.submitted?`<div class="fe-answer">${esc(a[j]|| (a.paper?'On paper':'No typed response'))}</div>
     <aside><b>Example response</b><p>${p.solution}</p>
     <ol>${p.points.map(c=>`<li>${c}</li>`).join('')}</ol>
     <label>Raw marks earned <select data-fe-score="${id}"><option value="">Choose</option>${Array.from({length:p.points.length+1},(_,n)=>`<option ${s.grades[id]===n?'selected':''}>${n}</option>`).join('')}</select> / ${p.points.length}</label></aside>`:
     `<textarea rows="4" maxlength="5000" data-fe-part="${j}" aria-label="Response to part ${l}" placeholder="Your response to part (${l})">${esc(a[j]||'')}</textarea>`}
   </section>`;
  }).join('')}
  ${s.submitted?'':`<label class="fe-paper"><input type="checkbox" data-fe-paper ${a.paper?'checked':''}> I completed this question on paper.</label>`}`;
 }
 function sitting(s,i){
  const q=questions[i];
  if(i===24)return checklist(s);
  const done=s.submitted;
  return `${done?results(s):''}
    <details class="fe-jump" ${done?'open':''}><summary>${t('Question navigator','题目导航')} · ${questions.filter((_,j)=>complete(s,j)).length}/24 ${t('answered','已答')}</summary>${navigator(s,i)}</details>
    <div class="fe-row"><strong>${label(i)} ${i<20?'/ 20 · 2 points':'/ 4 · 15 points'}</strong>
     ${done?'':`<button class="fe-flag" data-fe="flag" aria-pressed="${!!s.flags[i]}">⚑ ${s.flags[i]?t('Flagged','已标记'):t('Flag for review','标记此题')}</button>`}</div>
    <div lang="en" class="fe-body">
     ${q.title?`<h2>${q.title}</h2>`:''}<p>${q.ask||q.stem}</p>
     ${q.figure?bank.figures[q.figure]:''}
     ${i<20?choice(q,i,s):response(q,i,s)}
    </div>
    <div class="fe-actions">${i?button('prev',t('Previous','上一题')):''}
     ${done?'':button('check',t('Check all','检查全卷'))}
     ${i<23?button('next',i===19?t('Go to FRQs','进入简答题'):t('Next','下一题'),true):done?button('first',t('Back to results','返回成绩'),true):''}</div>`;
 }
 const duration=90*60*1000;
 let clockTask,expiring=false,ending=null,showing=false;
 const seconds=s=>Math.max(0,Math.ceil((s.deadline-Date.now())/1000));
 const clockText=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
 function timer(s){
  const n=seconds(s);
  return `<div class="fe-timebar"><span>${t('Time remaining','剩余时间')}</span>
   <strong role="timer" class="fe-clock${n<=300?' urgent':''}">${clockText(n)}</strong></div>`;
 }
 function expire(){
  if(expiring)return;
  expiring=true;
  change(null,{timeout:true}).finally(()=>{
   expiring=false;
   if(state&&!state.submitted)clockTask=setTimeout(tick,1000);
  });
 }
 function tick(){
  clearTimeout(clockTask);
  if(!state?.deadline||state.submitted)return;
  const n=seconds(state);
  const clock=$('.fe-clock');
  if(clock){
   clock.textContent=clockText(n);
   clock.classList.toggle('urgent',n<=300);
  }
  if(n===0){expire();return}
  clockTask=setTimeout(tick,Math.max(1,state.deadline-Date.now()-(n-1)*1000));
 }

 function finishScreen(){
  return `<section class="fe-end fe-over" role="status" lang="en">
   <div><h1>This Module Is Over</h1>
   <p>All your work has been saved.</p>
   <p>You’ll move on automatically in just a moment.</p>
   <p>Do not refresh this page or quit the app.</p>
   <svg aria-hidden="true" viewBox="0 0 64 64">${[4,3.8,3.3,2.9,2.1,1.5,.9,.5].map((r,i)=>`<circle cx="32" cy="5" r="${r}" transform="rotate(${235-i*28} 32 32)"/>`).join('')}</svg></div>
  </section>`;
 }
 function confetti(){
  const colors=['#ffca05','#df7296','#93e8e6','#96cee1','#9da7d5'];
  return `<div class="fe-confetti" aria-hidden="true">${Array.from({length:135},(_,i)=>{
   const random=Math.random;
   return `<i style="left:${random()*100}%;background:${colors[i%5]};animation-delay:${random()*3}s;animation-duration:${3.3+random()*2.8}s;--drift:${random()*16-8}vw;--spin:${(i%2?1:-1)*(450+random()*550)}deg"></i>`;
  }).join('')}</div>`;
 }
 function finished(){
  return `<section class="fe-end fe-finished" lang="en">
   <div class="fe-top"><a href="#home">Return to Home <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 9 10 1l9 8M4 7v11h12V7M8 18v-5a2 2 0 0 1 4 0v5"/></svg></a></div>
   <h1 tabindex="-1">You're All Finished!</h1>
   <div class="fe-card">
    <svg viewBox="0 0 246 224" aria-hidden="true">
     <circle cx="123" cy="112" r="110.5" fill="#f5f8fe" stroke="#e6edf8" stroke-width="3"/>
     <ellipse cx="123" cy="198" rx="120" ry="7" fill="#000" opacity=".12"/>
     <g stroke="#45413c" stroke-width="2.7" stroke-linejoin="round">
      <path fill="#d7dee8" d="M20 170V52a11 11 0 0 1 11-11h184a12 12 0 0 1 12 12v117Z"/>
      <path fill="#edf1f7" stroke="none" d="M21.5 167V53q0-10.5 10-10.5H177Z"/>
      <rect x="44.5" y="55" width="157" height="101" rx="1" fill="#fafafa"/>
      <path fill="#c9d2df" d="M3 186v-11q0-6 6-6h228q6 0 6 6v11Z"/>
      <path fill="#eff4fa" d="M3 186h240q-6 11-19 11H22Q9 197 3 186Z"/>
      <g stroke-width="3.6" stroke-linecap="round">
       <circle cx="123" cy="106" r="36" fill="#d1f2ff"/>
       <path fill="none" d="M105 97c0-6 11-6 11 0m14 0c0-6 11-6 11 0"/>
       <path fill="#fff" d="M106 114h34c-6 16-28 16-34 0Z"/>
      </g>
     </g>
    </svg>
    <p>${state.timedOut?'Time is up. Your answers were submitted automatically and saved in this browser.':'Your exam has been submitted. All your answers are saved in this browser for review.'} You’ve used your one attempt.</p>
    <p><button data-fe="results">View results</button> to check your multiple-choice answers and score your written responses.</p>
    <a class="fe-home" href="#home">Return to Home</a>
   </div>${confetti()}
  </section>`;
 }

 function view(){
  confirmation=false;
  if(offline)return back()+panel();
  if(!bank)return back()+'<p role="alert">'+t('Exam data could not load. Reload to try again.','试卷加载失败，请刷新重试。')+'</p>';
  try{state=read()}catch{return back()+`<p role="alert">${errorText()}</p>`}
  if(!state)return `<div class="fe-wrap">${back()}${intro()}</div>`;
  if(!state.submitted){
   position=null;
   if(!state.deadline){
    // Students with an unfinished untimed draft get the full time on first resume.
    change(s=>({...s,deadline:s.deadline||Date.now()+duration}));
    return '<p role="status" id="fe-save">'+t('Resuming your saved work…','正在恢复作答…')+'</p>';
   }
   if(Date.now()>=state.deadline){
    expire();
    return '<p role="status" id="fe-save">'+t('Time is up. Submitting…','时间到，正在交卷…')+'</p>';
   }
  }else if(ending===state.started)return finishScreen();
  return `<div class="fe-wrap"><div class="fe-row">${back()}<small role="status" id="fe-save">${state.submitted?t('Answers locked','答案已锁定'):t('Saved in this browser','已保存在此浏览器')}</small></div>
   ${state.submitted?'':timer(state)}
   <article class="fe-sheet">${sitting(state,state.submitted?position??0:state.at)}</article></div>`;
 }

 // Serialize read-modify-write across tabs. A stale draft must never replace a submission.
 const status=text=>{const node=$('#fe-save');if(node)node.textContent=text};
 let pending=Promise.resolve(), dirty=false;
 function change(edit,{start=false,grade=false,refresh=true,stay=false,timeout=false}={}){
  const started=state?.started;
  const requested=Date.now();
  const write=()=>{
   const s=read();
   if(start?s!==null:!s||s.started!==started||!!s.submitted!==grade){
    if(s?.submitted&&!grade&&!start&&started===s.started)ending=s.started;
    if(active())render();
    return;
   }
   // Even a resumed tab or a queued event must respect the original deadline.
   const expired=s?.deadline&&!s.submitted&&requested>=s.deadline;
   if(timeout&&!expired)return;
   const next=expired?{...s,at:0,submitted:s.deadline,timedOut:true}:edit(s);
   localStorage.setItem(key,JSON.stringify(next));
   state=next;
   if(next.submitted&&!grade){
    ending=next.started;
    position=0;
    clearTimeout(clockTask);
    if(active()||page==='mock'&&!route[1])render();
    return;
   }
   if(!active()){tick();return}
   if(refresh)render(stay);
   else{
    status(t('Saved in this browser','已保存在此浏览器'));
    const jump=$('.fe-jump');
    if(jump){
     jump.querySelector('summary').textContent=t('Question navigator','题目导航')+' · '+questions.filter((_,j)=>complete(next,j)).length+'/24 '+t('answered','已答');
     jump.querySelector('.fe-nav').outerHTML=navigator(next,next.at);
    }
   }
  };
  const run=()=>window.navigator?.locks?window.navigator.locks.request(key,write):write();
  pending=pending.then(()=>{
   if(dirty&&refresh&&!timeout)throw Error('Unsaved response');
   return run();
  }).then(()=>{dirty=false}).catch(()=>{
   if(!refresh)dirty=true;
   status(errorText());
   flash(errorText());
  });
  return pending;
 }
 document.addEventListener('click',e=>{
  if(!active()||!bank)return;
  const b=e.target.closest?.('[data-fe]');
  if(!b||b.disabled)return;
  const act=b.dataset.fe;
  if(act==='results'&&state?.submitted){
   ending=null;position=0;render();return;
  }
  if(['start','confirm','cancel'].includes(act)){
   confirmation=act!=='cancel';
   if(state)$('.fe-sheet').innerHTML=checklist(state);
   else $('.fe-sheet').outerHTML=intro();
   $('.fe-actions button')?.focus();
   return;
  }
  if(act==='begin'&&confirmation&&!state){
   return change(()=>{
    const started=Date.now();
    return {started,deadline:started+duration,at:0,answers:questions.map((q,i)=>i<20?'':{}),flags:questions.map(()=>false),grades:{}};
   },{start:true});
  }
  if(!state)return;
  const i=state.submitted?position??0:state.at;
  const target=({next:i+1,prev:i-1,first:0,go:Number(b.dataset.index),check:24,last:23})[act];
  if(Number.isInteger(target)&&target>=0&&target<=(state.submitted?23:24)){
   if(state.submitted){position=target;render();return}
   return change(s=>({...s,at:target}));
  }
  if(state.submitted)return;
  if(act==='submit'&&confirmation&&i===24){
   position=0;
   change(s=>({...s,submitted:Date.now(),at:0}));
  }
  if(act==='flag')change(s=>{s.flags[i]=!s.flags[i];return s},{stay:true});
  if(act==='choose'&&i<20){
   const l=b.dataset.letter;
   change(s=>{s.answers[i]=l;return s},{stay:true});
  }
 });
 document.addEventListener('input',e=>{
  if(!active()||!state||state.submitted)return;
  const node=e.target,part=node.dataset?.fePart;
  const field=part??(node.hasAttribute?.('data-fe-paper')?'paper':null);
  if(field===null)return;
  const value=field==='paper'?node.checked:node.value,i=state.at;
  status(t('Saving…','正在保存…'));
  change(s=>{s.answers[i][field]=value;return s},{refresh:false});
 });
 document.addEventListener('change',e=>{
  const id=e.target.dataset?.feScore;
  if(!active()||!state?.submitted||!id)return;
  const value=e.target.value;
  change(s=>{
   if(value==='')delete s.grades[id];else s.grades[id]=Number(value);
   return s;
  },{grade:true,stay:true});
 });
 window.addEventListener('storage',e=>{
  if(e.key!==key||!bank)return;
  const before=state;
  try{state=read()}catch{return}
  if(state?.submitted&&before&&!before.submitted)ending=state.started;
  if(showing&&ending&&active()&&before?.submitted)return;
  if(page==='mock'&&(!route[1]||active()))render(!ending);
  else tick();
 });
 function mount(){
  if(!bank||offline)return;
  if(!active()&&showing){ending=null;showing=false}
  if(!state)try{state=read()}catch{return}
  const screen=active()&&$('.fe-over');
  if(screen){
   showing=true;
   setTimeout(()=>{
    if(screen.isConnected&&active()){
     screen.outerHTML=finished();
     $('.fe-finished h1')?.focus({preventScroll:true});
    }
   },2800);
  }
  tick();
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 window.addEventListener('pageshow',()=>{
  if(!bank||offline)return;
  const before=state;
  try{state=read()}catch{return}
  if(active()&&before&&!before.submitted&&state?.submitted){ending=state.started;render()}
  else tick();
 });
 return {panel,view,mount};
})();
