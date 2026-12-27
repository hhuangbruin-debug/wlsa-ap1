const demo=(()=>{
 const t=(zh,en)=>isEnglish?en:zh;
 const fields={
  initial:t('当时我是怎么想的？（最初想法）','What was I thinking? (Initial idea)'),
  where:t('哪一步想岔了？（失误位置）','Where did I go off track? (Error location)'),
  physics:t('用到了哪个物理规律？（物理依据）','Which principle applies? (Physics basis)'),
  check:t('下次怎么检查？（下次怎样检查）','How will I check next time? (Verification)')
 };
 const phrases=[t('公式用错场景','Formula used outside its conditions'),t('矢量方向搞反','Vector direction reversed'),t('过程跳步','Missing steps'),t('图像面积符号','Sign of graph area')];
 const states={pending:t('待提交','Pending'),submitted:t('已交','Submitted'),returned:t('老师已看 · 已退回，请根据反馈修订','Returned for revision'),confirmed:t('已确认','Confirmed')};
 const names=t('运动学图像|牛顿第二定律|圆周运动|功与能量|动量守恒|转动|简谐运动|万有引力','Motion graphs|Newton’s second law|Circular motion|Work and energy|Momentum conservation|Rotation|Simple harmonic motion|Gravitation').split('|');
 const tags=[t('混淆路程与位移','Distance vs displacement'),phrases[1],t('漏力','Missing force'),t('建系错误','Incorrect axes'),t('公式代错场景','Wrong formula context'),phrases[3],phrases[2]];
 const causes=[5,2,1,4,6,3,4,1];
 const variants=[
  [t('速度 −2 m/s 持续 3 s，位移（m）？','Velocity −2 m/s for 3 s. Displacement (m)?'),'-6','6'],
  [t('2 kg 物体受合力 6 N，加速度大小（m/s²）？','Net force 6 N on 2 kg. Acceleration magnitude (m/s²)?'),'3','12'],
  [t('速率 4 m/s，半径 2 m，向心加速度（m/s²）？','Speed 4 m/s, radius 2 m. Centripetal acceleration (m/s²)?'),'8','2'],
  [t('恒力 3 N 与 2 m 位移反向，功（J）？','3 N opposite a 2 m displacement. Work (J)?'),'-6','6'],
  [t('系统初动量 4，外冲量 −1，末动量（SI）？','Initial momentum 4, external impulse −1. Final momentum (SI)?'),'3','5'],
  [t('力 4 N，垂直力臂 2 m，力矩大小（N·m）？','4 N with perpendicular arm 2 m. Torque magnitude (N·m)?'),'8','2'],
  [t('弹簧振子质量变为四倍，周期变为几倍？','Spring oscillator mass quadruples. Period factor?'),'2','4'],
  [t('两质点距离加倍，引力变为几倍？','Double the separation. Gravitational force factor?'),'0.25','0.5']
 ];
 const mastery=record=>record.length<3?'unknown':record.filter(Boolean).length>=4?'steady':'focus';
 const byPriority=(a,b)=>b.priority-a.priority||a.time?.localeCompare(b.time)||a.id.localeCompare(b.id);
 const sectionSeed=(prefix,total,answered)=>{
  const students=Array.from({length:total},(_,i)=>{
   const id=prefix+String(i+1).padStart(2,'0'),done=i<answered+1&&i!==6;
   const inactive=i%9===0?5:i%3,returns=i%8===2?2:0,failed=i===6||i%10===4,late=!done&&i!==6;
   return {id,done,completed:8+i%6+Number(done),active:7-inactive,inactive,returns,failed,late};
  });
  const ids=students.filter(x=>x.done).map(x=>x.id);
  return {total,answered,students,tags:[ids.slice(0,5).filter((_,i)=>i%2===0),ids.slice(2,4),...Array.from({length:5},(_,i)=>ids.slice(i,10-i))],
   reviews:ids.slice(0,4).map((student,i)=>({id:'R'+student,student,answer:i%2?'-1':'5',tag:i%2,time:'12-26 1'+i+':20',priority:[2,3,1,2][i],status:'submitted',version:1,history:[],answers:{initial:i%2?'−3 + 2':'3 + 2',where:['3 + 2','−3','+2','−2 → 2'][i],physics:'Δx = x₂ − x₁',check:i%2?'← / →':'|Δx| ≤ 5'}})),log:[]};
 };
 // GET learn exposes only S07. Summary includes class groups and reviewQueue.
 // POST assignments {topic,target:'all'|'group'|studentId,tag?}, nudges {target:studentId}
 // return a section-local log entry. POST variants {id,answer} grades a task.
 // Replace this adapter with a server client. request(method, /api/v1/path, body)
 // resolves to a detached DTO or {error:{code,message,next,...}}.
 const api=(()=>{
  const key='wlsa-demo-v1', users={S07:['student','AP1-A'],T01:['teacher','AP1-A'],T02:['teacher','AP1-B'],guest:['guest']};
  // v1 has no version. Reset only this fictional demo store on upgrade.
  const seed=()=>({version:2,user:'S07',attempt:null,reflection:null,days:[],
   sections:{'AP1-A':sectionSeed('S',24,20),'AP1-B':sectionSeed('B',16,8)},
   records:[[0,1,0,0,1],[1,1,1,0,1],[0,1],[0,0,1,1,1],[1,1,1,1,1],[0,1,0,1,0],[1],[1,0,1,1,1]],
   mistakes:[{id:'G1',topic:0,answer:'6 m',status:'confirmed',tries:[{answer:'6',correct:false}]},
    {id:'W3',topic:3,answer:'6 J',status:'confirmed'},
    {id:'T4',topic:5,answer:'2 N·m',status:'confirmed',passed:true,tries:[{answer:'8',correct:true}]}],
   weeks:[[2,50,40],[3,60,60],[4,75,65],[4,90,80]]
  });
  let memory;
  function read(){
   if(memory)return JSON.parse(memory);
   try{const db=JSON.parse(localStorage.getItem(key));return db?.version===2?db:seed()}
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
   const db=read(),user=db.user,[role,section]=users[user];let r=db.reflection;
   const endpoint=method+' '+path;
   if(endpoint==='GET /api/v1/me')return {user_id:user,role,sections:section?[section]:[],courses:section?['ap1']:[]};
   if(!section)return fail(401);
   const teacher=role==='teacher', summary=endpoint.match(/^GET \/api\/v1\/sections\/([^/]+)\/summary$/);
   const s=db.sections[section],roster=s.students;
   const reviewing=endpoint==='POST /api/v1/reviews';
   const assigning=endpoint==='POST /api/v1/assignments',nudging=endpoint==='POST /api/v1/nudges';
   if(!!(summary||reviewing||assigning||nudging)!==teacher)return fail(403);
   const queue=section==='AP1-A'&&r?.status==='submitted'?[r]:[];
   if(summary){
    if(summary[1]!==section)return fail(404);
    const topics=names.map((name,i)=>{
     const focus=[],stable=[],unknown=[];
     roster.forEach((x,j)=>{
      const level=x.id==='S07'?mastery(db.records[i]):
       (j+i)%13===0?'unknown':(j*5+i)%s.total<[9,7,5,6,4,8,3,5][i]?'focus':'steady';
      ({focus,steady:stable,unknown})[level].push(x.id);
     });
     return {name,focus,stable,unknown,tag:causes[i],rate:Math.round(100*stable.length/(s.total-unknown.length))};
    });
    const alerts=roster.map(x=>({...x,priority:8*x.late+4*(x.returns>=2)+2*x.failed+Number(x.inactive>=4)})).filter(x=>x.priority).sort(byPriority);
    const reviewQueue=queue.concat(s.reviews.filter(x=>x.status==='submitted')).sort(byPriority);
    return {assignment_id:'K2',...s,confirmed:section==='AP1-A'&&r?.status==='confirmed',queue,reviewQueue,alerts,topics,errorTags:tags,completion:Math.round(100*s.answered/s.total)};
   }
   const today=day(),monday=today-(today+3)%7;
   db.days=db.days.filter(d=>d>=monday&&d<monday+7);
   const mark=d=>{if(!db.days.includes(d))db.days.push(d)};
   const commit=value=>{save(db);return value};
   const tasks=s.log.filter(x=>x.kind==='assignments'&&x.ids.includes(user));
   const mistakes=db.mistakes.slice();
   if(r)mistakes.unshift({id:'K2',topic:0,answer:r.answer+' m',status:r.status,passed:r.passed,tries:r.tries});
   if(endpoint==='GET /api/v1/learn?course=ap1'){
    const todos=[];
    for(const x of mistakes)if(!x.passed&&x.status==='confirmed')todos.push({kind:'due',id:x.id,min:4});
    if(r&&['pending','returned'].includes(r.status))todos.push({kind:'reflect',id:r.id,min:6});
    if(!db.attempt)todos.push({kind:'week',id:'K2',min:5});
    for(const x of tasks)if(!x.passed)todos.push({kind:'extra',id:x.id,min:4});
    return {todos,mistakes,tasks:tasks.map(({id,topic,passed,tries})=>({id,topic,passed,tries})),records:db.records,weeks:db.weeks,countdown:12,
     assignment_id:'K2',question_version:1,attempt:db.attempt,reflection:r,retest:r?.status==='confirmed',goal:{count:db.days.length,target:3}};
   }
   if(reviewing){
    r=section==='AP1-A'&&r&&b.reflection_id===r.id?r:s.reviews.find(x=>x.id===b.reflection_id);
    if(!r)return fail(404);
   }
   if(endpoint==='POST /api/v1/attempts'&&db.attempt&&db.attempt.request_id===b.request_id)return db.attempt;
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
   if(assigning||nudging){
    if(b.section&&b.section!==section)return fail(404);
    if(assigning&&(!Number.isInteger(b.topic)||!names[b.topic]))return fail(400);
    const ids=assigning&&b.target==='all'?roster.map(x=>x.id):
     assigning&&b.target==='group'&&Number.isInteger(b.tag)?s.tags[b.tag]:
     roster.filter(x=>x.id===b.target).map(x=>x.id);
    if(!ids?.length)return fail(404);
    const entry={id:'A'+(s.log.length+1),kind:assigning?'assignments':'nudges',ids:[...ids],topic:b.topic};
    s.log.push(entry);return commit(entry);
   }
   if(endpoint==='POST /api/v1/variants'){
    const x=b.id==='K2'&&r?.status==='confirmed'?r:[...db.mistakes,...tasks].find(y=>y.id===b.id);
    if(!x)return fail(404);
    const [,right,wrong]=variants[x.topic];
    if(![right,wrong].includes(b.answer))return fail(400);
    const correct=right===b.answer;
    (x.tries??=[]).push({answer:b.answer,correct});
    if(correct)x.passed=true;
    roster[6].failed=[...db.mistakes,...tasks,r].some(y=>y?.tries?.length&&!y.passed);
    mark(today);return commit({correct});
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
    db.records[0]=[...db.records[0].slice(-4),Number(correct)];
    s.answered++;roster[6].done=true;roster[6].completed++;mark(today);
    if(!correct){
     s.tags[b.answer==='5'?0:1].push(user);
     db.reflection={id:'R07',topic:0,tag:b.answer==='5'?0:1,priority:4,student:user,answer:b.answer,status:'pending',version:0,answers:{},history:[]};
    }
    db.attempt={request_id:b.request_id,correct,answer:b.answer,reflection_id:db.reflection?.id};
    return commit(db.attempt);
   }
   if(put){
    if(!['pending','returned'].includes(r.status))return fail(409,{version:r.version});
    if(!['submit','draft'].includes(b.mode)||Object.keys(fields).some(k=>typeof b.answers?.[k]!=='string'||(b.mode==='submit'&&!b.answers[k].trim())))return fail(400);
    r.answers=b.answers;
    if(b.mode==='submit'){
     r.time=new Date().toISOString().slice(5,16).replace('T',' ');r.status='submitted';mark(today);
     r.history.push({answers:r.answers,version:r.version+1});
    }
   }else if(endpoint==='POST /api/v1/reviews'){
    if(r.status!=='submitted')return fail(409,{version:r.version});
    if(!['return','confirm'].includes(b.decision)||(b.decision==='return'&&(typeof b.reason!=='string'||!b.reason.trim())))return fail(400);
    if(b.field&&(typeof b.field!=='string'||!Object.hasOwn(fields,b.field)))return fail(400);
    r.field=b.decision==='return'?b.field:null;
    if(b.decision==='return')roster.find(x=>x.id===r.student).returns++;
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
 .demo-panel select{min-height:44px;max-width:100%;background:white;color:#183147}
 .demo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:6px}
 .demo-panel .demo-grid button{display:block;text-align:left}
 .demo-panel .demo-revise{outline:3px solid #a33800;background:#fff0ce}
 .demo-panel .demo-grid :is(.steady,.focus,.unknown){padding:10px;border-radius:6px;width:100%;box-sizing:border-box;text-decoration:none}
 .demo-panel .steady{background:#126044}.demo-panel .focus{background:#903d10}.demo-panel .unknown{background:#495361}
 .demo-panel .demo-row{border-top:1px solid #acbbc5;padding:12px 0}
 .demo-panel input[type=checkbox]{width:20px;height:20px}
 .demo-panel meter{width:55%}
 .demo-panel .demo-mark{display:inline-block;background:#dcebf4;color:#183147;padding:4px}
 </style>`;
 const button=(action,label)=>`<button type="button" data-demo="${action}">${label}</button>`;
 const card=(title,body)=>`<article><h2>${title}</h2>${body}</article>`;
 const call=(method,path,b)=>api.request(method,'/api/v1'+path,b);
 const error=e=>esc([e.code,e.message,e.next].join(' '));
 const answers=a=>Object.keys(fields).map(k=>`<p><b>${fields[k]}</b><br>${esc(a[k])}</p>`).join('');
 const initial=r=>t('初答','First answer')+' · '+esc(r.answer)+' m';
 const timeline=r=>`<ol><li>${initial(r)}</li>`+r.history.map(h=>`<li>${h.answers?`<details><summary>${t('提交版本','Submission')} ${h.version}</summary>${answers(h.answers)}</details>`:states[h.status]+' '+esc(h.reason)}</li>`).join('')+'</ol>';
 let snapshot,selected='',filter='',anchor='';
 const row=body=>'<div class="demo-row">'+body+'</div>';
 const more=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>';
 const options=(id,label,items)=>'<label>'+label+' <select id="demo-'+id+'">'+items.map(([v,name])=>'<option value="'+v+'">'+name+'</option>').join('')+'</select></label>';
 const grid=items=>'<div class="demo-grid">'+items.join('')+'</div>';
 const mark=text=>'<span class="demo-mark">'+text+'</span>';
 const practice='<a href="#practice">'+t('去练习，先画方向再代数','Practice · sketch directions before calculating')+'</a>';
 const feedback=x=>x.correct?t('正确','Correct'):t('再试一次','Try again');
 function variant(x){
  const [q,a,b]=variants[x.topic],tries=x.tries||[];
  return '<details id="demo-'+x.id+'" '+(anchor===x.id?'open':'')+'><summary>'+x.id+' · '+names[x.topic]+' · '+t('重做','Retry')+'</summary>'+q+
   (x.topic%2?[a,b]:[b,a]).map(v=>button('try:'+x.id+':'+v,v)).join('')+
   (tries.length?mark(esc(tries.at(-1).answer)+' · '+feedback(tries.at(-1))):'')+'</details>';
 }
 function notebook({mistakes,reflection}){
  return mistakes.filter(x=>!filter||String(x.topic)===filter).map(x=>row(
   '<b>'+names[x.topic]+'</b> · '+t('初答 ','First answer ')+esc(x.answer)+' '+mark(states[x.status])+' '+
   mark(x.passed?t('已攻克','Mastered'):x.tries?.length?t('复测未过','Retry needed'):x.status==='confirmed'?t('待复测','Retest due'):t('等待确认','Awaiting confirmation'))+
   more(t('版本链','History'),(x.id==='K2'?timeline(reflection):esc(x.answer)+' → '+states[x.status])+(x.tries||[]).map(y=>' → '+esc(y.answer)+' '+feedback(y)).join(''))+
   (x.status==='confirmed'?variant(x):'<a href="#reflect/R07">'+t('查看反思','Reflection')+'</a>'))).join('')||practice;
 }
 function learn(data){
  const {attempt:a,reflection:r,goal,todos,records,weeks,tasks,countdown}=data;
  const labels={due:t('到期复测','Retest due'),reflect:t('待反思','Reflection due'),week:t('本周任务','This week'),extra:t('个性化巩固任务','Personalized practice')};
  const start=t('开始','Start');
  const today=todos.map(x=>row(labels[x.kind]+' · '+x.id+' · '+x.min+t(' 分钟',' min')+
   (x.kind==='reflect'?mark(states[r.status])+'<a href="#reflect/R07">'+start+'</a>':button('jump:'+(x.kind==='week'?'week':x.id),start)))).join('');
  const topics=records.map((v,i)=>({i,n:v.length,h:v.reduce((a,b)=>a+b,0)}));
  const link=i=>button('filter:'+i,names[i]+' · '+t('错题与练习','Review & practice'));
  const map=topics.map(({i,n,h})=>{
   const state=mastery(records[i]);
   const label=n<3?t('记录不足（'+n+'道）','Insufficient records ('+n+')'):(h>=4?t('趋稳','Steady'):t('待突破','Needs practice'))+' '+h+'/'+n;
   return more('<span class="'+state+'">'+names[i]+'<br>'+label+'</span>',link(i)+practice);
  });
  const priorities=topics.filter(x=>mastery(records[x.i])!=='steady'||data.mistakes.some(m=>m.topic===x.i&&!m.passed))
   .sort((a,b)=>Number(a.n<3)-Number(b.n<3)||a.h-b.h).map(x=>link(x.i));
  const trends=[t('有效学习日','Study days'),t('反思完成率','Reflections completed'),t('复测通过率','Retests passed')].map((label,i)=>row(label+weeks.map((w,j)=>'<div>W'+(j+1)+' <meter min="0" max="'+(i?100:7)+'" value="'+w[i]+'"></meter> '+w[i]+(i?'%':'')+'</div>').join(''))).join('');
  const dashboard=card(t('今日待办','Today'),(today||t('今天已完成，休息一下吧。','All done for today. Take a break.'))+
   (r?mark('K2 · '+states[r.status]):'')+tasks.map(variant).join(''))+
   card(t('弱点地图','Skills map'),t('最近五道不同题的首次独立作答','First independent attempts on up to five distinct questions')+grid(map))+
   card(t('错题本','Mistake notebook'),'<div id="demo-book">'+button('filter:',t('全部','All'))+names.map((n,i)=>button('filter:'+i,n)).join('')+'</div><div id="demo-list">'+notebook(data)+'</div>')+
   card(t('进步可见 · 和自己上周比','Progress · compare with your last week'),trends+t('累计达标 ','Weekly goals met · ')+weeks.filter(w=>w[0]>=3).length+t(' 周',' weeks'))+
   card(t('考前急救包','Exam essentials'),t('距模考 ','Mock exam in ')+countdown+t(' 天',' days')+'<br>'+priorities.slice(0,3).join('')+(priorities.length>3?more(t('其余考点','Other topics'),priorities.slice(3).join('')):''));

  const question=t('小车向东行驶 3 m，再向西行驶 2 m。向东为正，位移是多少？','A cart moves 3 m east and then 2 m west. With east positive, what is its displacement?');
  return dashboard+'<div id="demo-week"></div>'+card(t('本周任务','This week')+' · K2','<p>'+question+'</p>'+(!a?
   ['5','1','-1'].map(v=>button('answer:'+v,v+' m')).join(''):
   esc(a.answer)+' m · '+(a.correct?t('正确','Correct')+`<details><summary>${t('为什么不是 5 m？','Why not 5 m?')}</summary>${t('5 m 是路程。位移为 3 − 2 = 1 m。','5 m is distance. Displacement is 3 − 2 = 1 m.')}</details>`:t('再想想方向，打开反思。','Consider direction and open your reflection.'))))+
   card(t('待反思与记录','Reflections'),r?`<a href="#reflect/${r.id}">K2 · ${states[r.status]} →</a>`:t('没有待处理项，可查看本周任务。','Nothing pending. Review this week’s task.'))+
   card(t('周目标 · 上海时间周一起','Weekly goal · Monday start, Shanghai'),goal.count+'/3 '+t('个有效学习日','distinct study days')+button('day',t('模拟一天打卡','Simulate a study day')));
 }
 function reflect(r){
  const edit=['pending','returned'].includes(r.status);
  return card('K2 · '+states[r.status],timeline(r)+(edit?Object.keys(fields).map(k=>
   `<label for="demo-${k}">${fields[k]}</label><textarea ${r.field===k?'class="demo-revise" autofocus':''} id="demo-${k}" data-reflect="${k}">${esc(r.answers[k])}</textarea>`).join('')+button('submit',t('提交反思','Submit reflection')):`<a href="#learn">${t('返回任务','Back to tasks')}</a>`));
 }
 const progress=x=>x.done?t('已完成','Completed'):t('未完成','Incomplete');
 function csv(s,kind){
  const rows=kind==='class'?[[t('学生','Student'),'K2',t('完成数','Completed')],...s.students.map(x=>[x.id,progress(x),x.completed])]:
   [[t('错因','Error'),t('人数','Students'),t('已答人数','Respondents')],...s.tags.map((ids,i)=>[tags[i],ids.length,s.answered])];
  return rows.map(r=>r.join(',')).join('\r\n');
 }
 const report=x=>x.id+' · K2 '+progress(x)+' · '+t('累计完成 ','Total completed ')+x.completed+' · '+t('近七天活跃 ','Days active this week ')+x.active;
 function workbench(s){
  const r=current;
  if(!r)return t('已处理完','All caught up')+button('refresh',t('刷新','Refresh'));
  const sheet=x=>row('<b>'+x.student+' · K2</b>'+answers(x.answers)+timeline(x));
  return '<div id="demo-review">'+t('j/k 切换 · a 确认 · r 退回原因','j/k navigate · a confirm · r focus reason')+'</div>'+
   s.reviewQueue.map(x=>button('select:'+x.id,(x.id===r.id?'✓ ':'')+x.student+' · P'+x.priority+' · '+x.time+' · '+tags[x.tag])).join('')+
   more(t('同题并排对比','Compare K2 submissions'),grid(s.reviewQueue.map(sheet)))+
   sheet(r)+[...new Set([...phrases,...tags])].map(p=>'<label><input type="checkbox" data-phrase>'+p+'</label>').join('')+
   options('field',t('定位问题','Revision field'),[['',t('不限','Any')],...Object.entries(fields)])+
   '<label for="demo-reason">'+t('退回原因（勾选或补充）','Return reason (select or write)')+'</label><textarea id="demo-reason"></textarea>'+
   button('return',t('退回修订','Return for revision'))+button('confirm',t('确认','Confirm'));
 }
 function teach(s,section){
  const errors=s.tags.map((ids,i)=>({i,ids,label:tags[i]+' · '+ids.length+'/'+s.answered})).sort((a,b)=>b.ids.length-a.ids.length);
  const heat=s.topics.map(x=>'<details><summary class="'+(x.rate>=70?'steady':'focus')+'">'+x.name+' · '+x.rate+'%</summary>'+
   tags[x.tag]+'<br>'+t('待突破','Needs practice')+' '+x.focus.length+' · '+x.focus.join(' ')+'<br>'+t('稳定','Stable')+' '+x.stable.length+' · '+t('记录不足','Insufficient records')+' '+x.unknown.length+'</details>');
  const alerts=s.alerts.map(x=>{
   const reasons=[x.late&&t('超时未交','Overdue'),x.returns>=2&&t('退回次数 ','Returns ')+x.returns,x.failed&&t('复测未过','Retest failed'),x.inactive>=4&&t('连续未活跃天数 ','Inactive days ')+x.inactive];
   const sent=kind=>s.log.some(y=>y.kind===kind&&y.ids.includes(x.id));
   const topic=Math.max(0,s.topics.findIndex(y=>y.focus.includes(x.id)));
   return row(x.id+' · '+reasons.filter(Boolean).join(' · ')+
    (sent('assignments')?mark(t('已派','Assigned')):button('assign:'+x.id+':'+topic,t('派变式','Assign variant')))+
    (sent('nudges')?mark(t('已提醒','Reminded')):button('nudge:'+x.id,t('提醒','Remind'))));
  });
  return card(section+' · '+t('班级总览','Overview'),t('完成率 ','Completion ')+s.completion+'% · '+s.answered+'/'+s.total+
   t(' · 待复核 ',' · Pending ')+s.reviewQueue.length+t(' · 学情预警 ',' · Alerts ')+s.alerts.length+
   '<h3>'+t('本周共性错因 TOP3','Top 3 weekly errors')+'</h3>'+errors.slice(0,3).map(x=>x.label).join(' · ')+
   more(t('错因分布 · 人数 / 已答人数（可重叠）','Error patterns · students / respondents (overlap allowed)'),errors.map(x=>more(x.label,x.ids.join(' '))).join('')))+
   card(t('考点热力图','Topic mastery'),grid(heat))+
   card(t('学情预警与帮扶队列','Alerts and support'),'<div id="demo-alerts">'+alerts.join('')+'</div>')+
   card(t('主观题批改工作台','Review queue'),(!s.queue.length&&s.confirmed?mark(t('S07 已处理完','S07 · All caught up')):'')+workbench(s))+
   card(t('一键派题','Assign practice'),'<div id="demo-dispatch">'+options('topic',t('考点','Topic'),names.map((n,i)=>[i,n]))+
    options('target',t('目标','Target'),[['all',t('全班','Class')],['group',t('按错因','By error')],[s.students[6].id,s.students[6].id]])+
    options('group',t('错因组','Error group'),errors.map(x=>[x.i,x.label]))+button('assign',t('派题','Assign'))+
    s.log.slice().reverse().map(x=>row(x.id+' · '+(x.kind==='assignments'?t('已派 ','Assigned ')+names[x.topic]:t('已提醒','Reminded'))+' · '+x.ids.join(' '))).join('')+'</div>')+
   card(t('导出','Export'),button('csv:class',t('班级完成情况','Class completion')+' CSV')+button('csv:errors',t('错因分布','Error patterns')+' CSV')+
    more(t('个人报告预览','Individual report'),options('student',t('学生','Student'),s.students.map(x=>[x.id,x.id]))+'<p id="demo-report">'+report(s.students[0])+'</p>'));
 }
 let epoch=0,timer,current,chain=Promise.resolve(),busy=false;
 async function load(token){
  const me=await call('GET','/me');
  if(token!==epoch)return;
  const section=route[1]||me.sections[0];
  const data=await call('GET',page==='teach'?'/sections/'+section+'/summary':'/learn?course=ap1');
  if(token!==epoch||!$('#demo-body'))return;
  snapshot=data;
  current=data.reflection||data.reviewQueue?.find(x=>x.id===selected)||data.reviewQueue?.[0];
  const accounts=['S07','T01','T02','guest'].map(u=>button('user:'+u,(u===me.user_id?'✓ ':'')+(u==='guest'?t('访客','Guest'):u))).join('');
  $('#demo-body').innerHTML=(api.temporary()?t("浏览器存储不可用，仅保留本次演示。","Storage unavailable. This demo lasts until reload."):"")+accounts+button('reset',t('重置演示数据','Reset demo'))+
   (data.error?card(error(data.error),links):page==='teach'?teach(data,section):page==='learn'?learn(data):
    current&&current.id===route[1]?reflect(current):card(t('404 找不到反思，请返回任务。','404 Reflection missing. Return to tasks.'),links));
  if(page==='reflect'&&current?.status==='returned'&&current.field)$('#demo-'+current.field)?.focus?.();
  if(anchor){jump(anchor);anchor=''}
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
 function jump(id){
  const el=$('#demo-'+id);
  if(!el)return;
  if(el.tagName==='DETAILS')el.open=true;
  el.scrollIntoView?.({block:'center'});
  el.tabIndex=-1;el.focus?.({preventScroll:true});
 }
 document.addEventListener('change',e=>{
  if(e.target.id==='demo-student')$('#demo-report').textContent=report(snapshot.students.find(x=>x.id===e.target.value));
 });
 document.addEventListener('keydown',e=>{
  if(page!=='teach'||!current||busy||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  const k=e.key.toLowerCase(),q=snapshot.reviewQueue;
  if(!['j','k','a','r'].includes(k))return;
  e.preventDefault();
  if(k==='r')return $('#demo-reason').focus();
  if(k==='a')return act('confirm');
  act('select:'+q[(q.indexOf(current)+(k==='j'?1:-1)+q.length)%q.length].id);
 });
 async function act(action){
  const [op,value,choice]=action.split(':');
  if(op==='user'||op==='reset'){
   selected=filter=anchor='';api.switchUser(value||'S07',op==='reset');
   render(true);return;
  }
  if(busy)return;
  if(op==='jump'||op==='filter'){
   if(op==='filter'||filter){
    filter=op==='filter'?value:'';
    $('#demo-list').innerHTML=notebook(snapshot);
   }
   return jump(op==='filter'?'book':value);
  }
  if(op==='select'){
   selected=value;anchor='review';return render(true);
  }
  if(op==='csv'){
   const url=URL.createObjectURL(new Blob(['\ufeff',csv(snapshot,value)],{type:'text/csv;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download=value+'.csv';a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);return;
  }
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
  else if(op==='try'){
   result=await call('POST','/variants',{id:value,answer:choice});
   if(token===epoch)anchor=value;
  }else if(op==='assign'||op==='nudge'){
   const target=value||$('#demo-target').value;
   result=await call('POST',op==='assign'?'/assignments':'/nudges',{target,topic:value?Number(choice):Number($('#demo-topic').value),tag:Number($('#demo-group')?.value)});
   if(token===epoch)anchor=value?'alerts':'dispatch';
  }
  else if(op==='day')result=await call('POST','/checkins');
  else{
   const reason=$$('[data-phrase]:checked').map(x=>x.parentElement.textContent).concat($('#demo-reason').value.trim()).filter(Boolean).join(' · ');
   anchor='review';
   result=await call('POST','/reviews',{reflection_id:current.id,decision:op,field:Object.hasOwn(fields,$('#demo-field')?.value)?$('#demo-field').value:'',reason:op==='return'?reason:''});
  }
  if(token!==epoch)return;
  if(result.error)anchor='';
  busy=false;
  if(result.error)$('#demo-status').textContent=error(result.error);
  else render(true);
 }
 return {links:css+links,view,leave,handle(d){if(!d.demo)return false;act(d.demo);return true}};
})();
