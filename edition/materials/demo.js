const demo=(()=>{
 const t=(zh,en)=>isEnglish?en:zh;
 const fields={
  initial:t('当时我是怎么想的？（最初想法）','What was I thinking? (Initial idea)'),
  where:t('哪一步想岔了？（失误位置）','Where did I go off track? (Error location)'),
  physics:t('用到了哪个物理规律？（物理依据）','Which principle applies? (Physics basis)'),
  check:t('下次怎么检查？（下次怎样检查）','How will I check next time? (Verification)')
 };
 const phrases=[t('公式用错场景','Formula used outside its conditions'),t('矢量方向搞反','Vector direction reversed'),t('过程跳步','Missing steps'),t('图像面积符号','Sign of graph area')];
 const states={pending:t('待提交','Pending'),submitted:t('已提交','Submitted'),returned:t('被退回，请根据反馈修订','Returned for revision'),confirmed:t('已确认','Confirmed')};
 // Replace this adapter with a server client. request(method, /api/v1/path, body)
 // resolves to a detached DTO or {error:{code,message,next,...}}.
 const api=(()=>{
  const key='wlsa-demo-v1', users={S07:['student','AP1-A'],T01:['teacher','AP1-A'],T02:['teacher','AP1-B'],guest:['guest']};
  const seed=()=>({user:'S07',attempt:null,reflection:null,days:[],sections:{
   'AP1-A':{total:24,answered:20,tags:[['S01','S03','S05'],['S03','S04']]},
   'AP1-B':{total:16,answered:8,tags:[['B01'],['B04']]}
  }});
  let memory;
  function read(){
   if(memory)return JSON.parse(memory);
   try{return JSON.parse(localStorage.getItem(key))||seed()}
   catch{return seed()}
  }
  function save(db){
   const json=JSON.stringify(db);
   try{localStorage.setItem(key,json);memory=null}
   catch{memory=json}
  }
  save(read());
  let recent=[],generation=0;
  function switchUser(user,reset=false){
   if(!Object.hasOwn(users,user))return;
   const db=reset?seed():read();
   db.user=user;save(db);generation++;recent=[];
  }
  function fail(code,extra={}){
   const login=t('请选择对应的演示账号。','Choose the matching demo account.');
   const [message,next]={
    400:[t('请填写完整内容或退回原因。','Complete all fields or give a return reason.'),t('补充后再提交。','Fill in the missing details and retry.')],
    401:[t('访客需要登录。','Guests need to sign in.'),login],
    403:[t('此页面需要另一种身份。','This page requires another role.'),login],
    404:[t('找不到这条记录。','Record not found.'),t('请返回自己的班级或任务。','Open your own class or tasks.')],
    409:[t('记录已更新。','The record changed.'),t('复制修改内容，再刷新核对。','Copy your changes and refresh to compare.')],
    429:[t('提交太快。','Too many submissions.'),t('请等 5 秒再试。','Wait 5 seconds and retry.')]
   }[code];
   return {error:{code,message,next,...extra}};
  }
  const day=()=>Math.floor((Date.now()+28800000)/86400000);
  function run(method,path,b){
   const db=read(),user=db.user,[role,section]=users[user],r=db.reflection;
   const endpoint=method+' '+path;
   if(endpoint==='GET /api/v1/me')return {user_id:user,role,sections:section?[section]:[],courses:section?['ap1']:[]};
   if(!section)return fail(401);
   const teacher=role==='teacher', summary=endpoint.match(/^GET \/api\/v1\/sections\/([^/]+)\/summary$/);
   if(!!(summary||endpoint==='POST /api/v1/reviews')!==teacher)return fail(403);
   if(summary){
    if(summary[1]!==section)return fail(404);
    const s=db.sections[section];
    return {assignment_id:'K2',...s,queue:section==='AP1-A'&&r?.status==='submitted'?[r]:[]};
   }
   const today=day(),monday=today-(today+3)%7;
   db.days=db.days.filter(d=>d>=monday&&d<monday+7);
   const mark=d=>{if(!db.days.includes(d))db.days.push(d)};
   const commit=value=>{save(db);return value};
   if(endpoint==='GET /api/v1/learn?course=ap1')return {assignment_id:'K2',question_version:1,attempt:db.attempt,reflection:r,retest:r?.status==='confirmed',goal:{count:db.days.length,target:3}};
   if(endpoint==='POST /api/v1/attempts'&&db.attempt&&db.attempt.request_id===b.request_id)return db.attempt;
   if(endpoint==='POST /api/v1/reviews'&&(section!=='AP1-A'||!r||b.reflection_id!==r.id))return fail(404);
   const put=method==='PUT'&&path.startsWith('/api/v1/reflections/');
   if(put){
    if(!r||path!=='/api/v1/reflections/'+r.id)return fail(404);
    if(b.base_version!==r.version)return fail(409,{version:r.version});
   }
   if(!put||b.mode!=='draft'){
    recent=recent.filter(x=>Date.now()-x<5000);
    if(recent.length>=4)return fail(429,{retry_after:5});
    recent.push(Date.now());
   }
   if(endpoint==='POST /api/v1/checkins'){
    const d=Array.from({length:7},(_,i)=>monday+i).find(d=>!db.days.includes(d));
    if(d!==undefined)mark(d);
    return commit(db.days);
   }
   if(endpoint==='POST /api/v1/attempts'){
    if(b.assignment_id!=='K2'||b.question_version!==1)return fail(404);
    if(!b.request_id||!['1','5','-1'].includes(b.answer))return fail(400);
    if(db.attempt)return fail(409,{version:1});
    const correct=b.answer==='1',s=db.sections[section];
    s.answered++;mark(today);
    if(!correct){
     s.tags[b.answer==='5'?0:1].push(user);
     db.reflection={id:'R07',student:user,answer:b.answer,status:'pending',version:0,answers:{},history:[]};
    }
    db.attempt={request_id:b.request_id,correct,answer:b.answer,reflection_id:db.reflection?.id};
    return commit(db.attempt);
   }
   if(put){
    if(!['pending','returned'].includes(r.status))return fail(409,{version:r.version});
    if(!['submit','draft'].includes(b.mode)||Object.keys(fields).some(k=>typeof b.answers?.[k]!=='string'||(b.mode==='submit'&&!b.answers[k].trim())))return fail(400);
    r.answers=b.answers;
    if(b.mode==='submit'){
     r.status='submitted';mark(today);
     r.history.push({answers:r.answers,version:r.version+1});
    }
   }else if(endpoint==='POST /api/v1/reviews'){
    if(r.status!=='submitted')return fail(409,{version:r.version});
    if(!['return','confirm'].includes(b.decision)||(b.decision==='return'&&!b.reason?.trim()))return fail(400);
    r.status=b.decision==='return'?'returned':'confirmed';
    r.history.push({status:r.status,reason:b.reason});
   }else return fail(404);
   r.version++;return commit(r);
  }
  async function request(method,path,body={}){
   const token=generation,user=read().user;
   await new Promise(resolve=>setTimeout(resolve,150+Math.floor(Math.random()*251)));
   return token===generation&&read().user===user?run(method,path,body):fail(401);
  }
  return {request,switchUser,temporary:()=>!!memory};
 })();
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const badge=t('DEMO · 虚构数据','DEMO · Fictional data');
 const links=`<div class="demo-nav"><strong>${badge}</strong> <a href="#learn">${t('学生端','Student')}</a> <a href="#teach">${t('教师端','Teacher')}</a></div>`;
 const css=`<style>
 .demo-panel{max-width:780px;margin:24px auto;color:#183147;background:#f1f6fa;padding:16px;border-radius:18px;overflow-wrap:anywhere}
 .demo-panel article{background:white;padding:18px;margin-top:14px;border-radius:12px}
 .demo-panel :is(button,a,summary,label),.demo-nav a{display:inline-flex;align-items:center;min-height:44px;min-width:44px;padding:8px;cursor:pointer}
 .demo-panel button,.demo-nav a{background:#11536a;color:white;border:0;border-radius:8px;margin:3px}
 .demo-nav strong,.demo-panel [role=status]{color:#803300;background:#fff0ce;padding:6px}
 .demo-panel textarea{display:block;width:100%;min-height:76px;color:#132f41;background:white;border:1px solid #546978;font:inherit;padding:10px}
 .demo-panel :focus-visible,.demo-nav a:focus-visible{outline:3px solid #a33800;outline-offset:3px}
 .demo-panel summary{color:#134f71;text-decoration:underline}
 </style>`;
 const button=(action,label)=>`<button type="button" data-demo="${action}">${label}</button>`;
 const card=(title,body)=>`<article><h2>${title}</h2>${body}</article>`;
 const call=(method,path,b)=>api.request(method,'/api/v1'+path,b);
 const error=e=>esc([e.code,e.message,e.next].join(' '));
 const answers=a=>Object.keys(fields).map(k=>`<p><b>${fields[k]}</b><br>${esc(a[k])}</p>`).join('');
 const initial=r=>t('初答','First answer')+' · '+esc(r.answer)+' m';
 const timeline=r=>`<ol><li>${initial(r)}</li>`+r.history.map(h=>`<li>${h.answers?`<details><summary>${t('提交版本','Submission')} ${h.version}</summary>${answers(h.answers)}</details>`:states[h.status]+' '+esc(h.reason)}</li>`).join('')+'</ol>';
 function learn({attempt:a,reflection:r,retest,goal}){
  const question=t('小车向东行驶 3 m，再向西行驶 2 m。向东为正，位移是多少？','A cart moves 3 m east and then 2 m west. With east positive, what is its displacement?');
  return card(t('本周任务','This week')+' · K2','<p>'+question+'</p>'+(!a?
   ['5','1','-1'].map(v=>button('answer:'+v,v+' m')).join(''):
   esc(a.answer)+' m · '+(a.correct?t('正确','Correct')+`<details><summary>${t('为什么不是 5 m？','Why not 5 m?')}</summary>${t('5 m 是路程。位移为 3 − 2 = 1 m。','5 m is distance. Displacement is 3 − 2 = 1 m.')}</details>`:t('再想想方向，打开反思。','Consider direction and open your reflection.'))))+
   card(t('待反思与记录','Reflections'),r?`<a href="#reflect/${r.id}">K2 · ${states[r.status]} →</a>`:t('没有待处理项，可查看本周任务。','Nothing pending. Review this week’s task.'))+
   card(t('复测','Retest'),`<details><summary>K2 · ${t('查看安排','Schedule')}</summary>${retest?t('到期后这里将显示变式题（演示占位）。','A variant will appear here when due (preview).'):t('反思确认后将安排变式题。','A variant will be scheduled after confirmation.')}</details>`)+
   card(t('周目标 · 上海时间周一起','Weekly goal · Monday start, Shanghai'),goal.count+'/3 '+t('个有效学习日','distinct study days')+button('day',t('模拟一天打卡','Simulate a study day')));
 }
 function reflect(r){
  const edit=['pending','returned'].includes(r.status);
  return card('K2 · '+states[r.status],timeline(r)+(edit?Object.keys(fields).map(k=>
   `<label for="demo-${k}">${fields[k]}</label><textarea id="demo-${k}" data-reflect="${k}">${esc(r.answers[k])}</textarea>`).join('')+button('submit',t('提交反思','Submit reflection')):`<a href="#learn">${t('返回任务','Back to tasks')}</a>`));
 }
 function teach(s,section){
  const r=s.queue[0];
  return card(section+' · K2',t('已完成','Completed')+' '+s.answered+'/'+s.total)+
   card(t('复核队列','Review queue'),!r?t('已处理完，稍后刷新查看新提交。','All caught up. Refresh later for submissions.')+button('refresh',t('刷新','Refresh')):
    '<b>'+esc(r.student)+'</b>'+answers(r.answers)+timeline(r)+phrases.map(p=>`<label><input type="checkbox" data-phrase>${p}</label>`).join('')+
    `<label for="demo-reason">${t('退回原因（勾选或补充）','Return reason (select or write)')}</label><textarea id="demo-reason"></textarea>`+button('return',t('退回修订','Return for revision'))+button('confirm',t('确认','Confirm')))+
   card(t('错因分布','Error patterns'),t('人数 / 已答人数，标签可重叠，合计可超过已答人数。','Students / respondents. Overlapping tags can exceed the total.')+
    s.tags.map((ids,i)=>`<details><summary>${i?phrases[1]:t('混淆路程与位移','Distance vs displacement')} · ${ids.length}/${s.answered}</summary>${ids.map(esc).join(' · ')}</details>`).join(''));
 }
 let epoch=0,timer,current,chain=Promise.resolve(),busy=false;
 async function load(token){
  const me=await call('GET','/me');
  if(token!==epoch)return;
  const section=route[1]||me.sections[0];
  const data=await call('GET',page==='teach'?'/sections/'+section+'/summary':'/learn?course=ap1');
  if(token!==epoch||!$('#demo-body'))return;
  current=data.reflection||data.queue?.[0];
  const accounts=['S07','T01','T02','guest'].map(u=>button('user:'+u,(u===me.user_id?'✓ ':'')+(u==='guest'?t('访客','Guest'):u))).join('');
  $('#demo-body').innerHTML=(api.temporary()?t("浏览器存储不可用，仅保留本次演示。","Storage unavailable. This demo lasts until reload."):"")+accounts+button('reset',t('重置演示数据','Reset demo'))+
   (data.error?card(error(data.error),links):page==='teach'?teach(data,section):page==='learn'?learn(data):
    current&&current.id===route[1]?reflect(current):card(t('404 找不到反思，请返回任务。','404 Reflection missing. Return to tasks.'),links));
 }
 function view(){
  load(epoch);
  return `<div class="demo-panel">${links}<div id="demo-body" aria-live="polite">${t('读取中…','Loading…')}</div><p id="demo-status" role="status"></p></div>`;
 }
 function leave(){epoch++;clearTimeout(timer);busy=false;current=null}
 function save(mode){
  const token=epoch,r=current;
  const values=Object.fromEntries(Object.keys(fields).map(k=>[k,$('#demo-'+k).value]));
  chain=chain.then(async()=>{
   if(token!==epoch)return;
   const result=await call('PUT','/reflections/'+r.id,{mode,base_version:r.version,answers:values});
   if(token!==epoch)return;
   if(!result.error)r.version=result.version;
   $('#demo-status').textContent=result.error?error(result.error):t('已保存','Saved');
   if(mode==='submit'){
    busy=false;
    if(!result.error)render(true);
    else $$('[data-reflect]').forEach(el=>el.readOnly=false);
   }
  });
 }
 document.addEventListener('input',e=>{
  if(!e.target.dataset?.reflect||busy)return;
  clearTimeout(timer);
  $('#demo-status').textContent=t('正在保存…','Saving…');
  timer=setTimeout(()=>save('draft'),450);
 });
 async function act(action){
  const [op,value]=action.split(':');
  if(op==='user'||op==='reset'){
   api.switchUser(value||'S07',op==='reset');
   render(true);return;
  }
  if(busy)return;
  if(op==='refresh')return render(true);
  busy=true;
  const token=epoch;
  if(op==='submit'){
   clearTimeout(timer);
   $$('[data-reflect]').forEach(el=>el.readOnly=true);
   return save('submit');
  }
  let result;
  if(op==='answer')result=await call('POST','/attempts',{assignment_id:'K2',question_version:1,answer:value,request_id:'K2-S07'});
  else if(op==='day')result=await call('POST','/checkins');
  else{
   const reason=$$('[data-phrase]:checked').map(x=>x.parentElement.textContent).concat($('#demo-reason').value.trim()).filter(Boolean).join(' · ');
   result=await call('POST','/reviews',{reflection_id:current.id,decision:op,reason:op==='return'?reason:''});
  }
  if(token!==epoch)return;
  busy=false;
  if(result.error)$('#demo-status').textContent=error(result.error);
  else render(true);
 }
 return {links:css+links,view,leave,handle(d){if(!d.demo)return false;act(d.demo);return true}};
})();
