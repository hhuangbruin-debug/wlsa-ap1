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
 const marks=q=>sum(q.parts.map(p=>p.points.length));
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
   <p>${t('Units 1–5 · Focus on Units 3–5','第 1–5 单元 · 重点为第 3–5 单元')} &nbsp; · &nbsp; 20 MCQ + 4 FRQ</p></div>
   <a href="${link}" class="course-btn">${action} ${campus.arrow}</a></section>`;
 }
 function intro(){
  return `<article class="fe-sheet">
   <div class="fe-tag"><span>Specialty Limited</span> ${t('Can only attempt once','仅可作答一次')}</div>
   <h1 lang="en">${name}</h1>
   <p>${t('Units 1–5, from kinematics to rotational dynamics. Eighteen of the 20 multiple-choice questions focus on energy, momentum or torque and rotation.','范围为第 1–5 单元，从运动学到转动动力学。20 道选择题中有 18 道重点考查能量、动量或力矩与转动。')}</p>
   <div class="fe-list">
    <div><b>20 MCQ</b><span>${t('Multiple choice · 1 mark each','单选题 · 每题 1 分')}</span><b>20</b></div>
    ${bank.frq.map((q,i)=>`<div><b>FRQ ${i+1}</b><span>${t(q.kind,['数学运算','定性与定量表征转换','实验设计与分析','综合数学推导'][i])}</span><b>${marks(q)}</b></div>`).join('')}
    <div><b>${t('Total','总计')}</b><span>${t('Practice marks','练习分值')}</span><b>80</b></div>
   </div>
   <p>${t('Allow about 40 minutes for MCQs and 95 for FRQs. This practice is untimed. Questions are in English. Have a calculator and paper ready for calculations and graphs.','建议选择题 40 分钟，简答题 95 分钟，不强制计时。英文试题，请备好计算器和草稿纸用于计算、作图。')}</p>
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
 const graded=(s,i)=>questions[i].parts.every((_,j)=>s.grades[i+'-'+j]!=null);
 function results(s){
  const correct=bank.mcq.filter((q,i)=>s.answers[i]===q.key).length;
  const fr=sum(bank.frq.map((_,j)=>earned(s,j+20)));
  const count=bank.frq.filter((_,j)=>graded(s,j+20)).length;
  return `<div class="fe-results"><strong>${t('Submitted','已交卷')} · MCQ ${correct}/20</strong>
   <span>FRQ ${fr}/60 · ${count}/4 ${t('self-scored','已自评')}</span>
   <b>${count===4?t('Total ','总分 ')+(correct+fr)+'/80':t('Total pending self-scoring','自评后显示总分')}</b></div>`;
 }
 function navigator(s,i){
  const done=s.submitted;
  const tile=(q,k)=>{
   const status=done?k<20?s.answers[k]===q.key?'correct':'missed':graded(s,k)?'scored':'pending':complete(s,k)?'answered':'blank';
   const flag=!done&&s.flags[k];
   const note=done?k<20?status==='correct'?' ✓':' ×':graded(s,k)?' · '+earned(s,k)+'/'+marks(q):'':flag?' ⚑':complete(s,k)?' ✓':'';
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
  }).join('')}</div>${s.submitted?`<aside><b>Your answer  ${answer||'—'} &nbsp; · &nbsp; Correct answer  ${q.key}</b><p>${q.solution}</p></aside>`:''}`;
 }
 function response(q,i,s){
  const a=s.answers[i];
  return `<p class="fe-note">${s.submitted?'Self-score each part using the practice criteria. Award one mark per criterion met. Equivalent reasoning earns credit.':'Write on paper or type below. Use paper for graphs. Show your reasoning and include units.'}</p>
  ${q.parts.map((p,j)=>{
   const l='abcde'[j],id=i+'-'+j;
   const table=p.table?`<div class="fe-table"><table>${p.table.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table></div>`:'';
   return `<section class="fe-part"><div class="fe-row"><strong>Part (${l})</strong><span>${p.points.length} marks</span></div>
    <p>${p.ask}</p>${table}
    ${s.submitted?`<div class="fe-answer">${esc(a[j]|| (a.paper?'On paper':'No typed response'))}</div>
     <aside><b>Example response</b><p>${p.solution}</p>
     <ol>${p.points.map(c=>`<li>${c}</li>`).join('')}</ol>
     <label>Marks earned <select data-fe-score="${id}"><option value="">Choose</option>${Array.from({length:p.points.length+1},(_,n)=>`<option ${s.grades[id]===n?'selected':''}>${n}</option>`).join('')}</select> / ${p.points.length}</label></aside>`:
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
    <div class="fe-row"><strong>${label(i)} ${i<20?'/ 20':'/ 4 · '+marks(q)+' marks'}</strong>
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
 function view(){
  confirmation=false;
  if(offline)return back()+panel();
  if(!bank)return back()+'<p role="alert">'+t('Exam data could not load. Reload to try again.','试卷加载失败，请刷新重试。')+'</p>';
  try{state=read()}catch{return back()+`<p role="alert">${errorText()}</p>`}
  if(!state)return `<div class="fe-wrap">${back()}${intro()}</div>`;
  if(!state.submitted)position=null;
  return `<div class="fe-wrap"><div class="fe-row">${back()}<small role="status" id="fe-save">${state.submitted?t('Answers locked','答案已锁定'):t('Saved in this browser','已保存在此浏览器')}</small></div>
   <article class="fe-sheet">${sitting(state,state.submitted?position??0:state.at)}</article></div>`;
 }

 // Serialize read-modify-write across tabs. A stale draft must never replace a submission.
 const status=text=>{const node=$('#fe-save');if(node)node.textContent=text};
 let pending=Promise.resolve(), dirty=false;
 function change(edit,{start=false,grade=false,refresh=true,stay=false}={}){
  const write=()=>{
   const s=read();
   if(start?s!==null:!s||s.started!==state?.started||!!s.submitted!==grade){
    if(active())render();
    return;
   }
   const next=edit(s);
   localStorage.setItem(key,JSON.stringify(next));
   state=next;
   if(!active())return;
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
   if(dirty&&refresh)throw Error('Unsaved response');
   return run();
  }).then(()=>{dirty=false}).catch(()=>{
   if(!refresh)dirty=true;
   status(errorText());
   flash(errorText());
  });
 }
 document.addEventListener('click',e=>{
  if(!active()||!bank)return;
  const b=e.target.closest?.('[data-fe]');
  if(!b||b.disabled)return;
  const act=b.dataset.fe;
  if(['start','confirm','cancel'].includes(act)){
   confirmation=act!=='cancel';
   if(state)$('.fe-sheet').innerHTML=checklist(state);
   else $('.fe-sheet').outerHTML=intro();
   $('.fe-actions button')?.focus();
   return;
  }
  if(act==='begin'&&confirmation&&!state){
   return change(()=>({started:Date.now(),at:0,answers:questions.map((q,i)=>i<20?'':{}),flags:questions.map(()=>false),grades:{}}),{start:true});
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
  if(e.key===key&&page==='mock'&&(!route[1]||active()))render(true);
 });
 return {panel,view};
})();
