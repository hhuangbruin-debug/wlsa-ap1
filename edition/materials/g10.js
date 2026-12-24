const g10=(()=>{
 const key='wlsa-g10-prep-v1';
 let en=isEnglish, save=true, answers={}, step=-1, warning=false;
 const t=(zh,english)=>en?english:zh;
 const title=()=>t('入学准备','Incoming Grade 10 · Placement Prep');
 const links=here=>`<div>${t('新生专区','Incoming Grade 10')}</div>
 <a href="#g10" ${here==='g10'?'aria-current="page"':''}>${ic('BookOpen',17)}<span>${t('入学准备','Placement Prep')}</span></a>
 <div>${t('正式课程','Course')} · AP Physics 1</div>`;
 const topics=[
  ['基础电学','Electricity','标出各支路电压，用 I = V/R 分别算电流再相加。','Label each branch voltage, use I = V/R, then add the currents.'],
  ['运动学','Kinematics','圈出速度变号点，分别算出时间轴上下的面积。','Mark the sign change and calculate the areas above and below the time axis.'],
  ['受力与动力学','Forces','画出撤力前后的受力图，用合力判断加速度方向。','Draw force diagrams before and after the pull stops. Use net force to find the acceleration direction.'],
  ['功与能量','Energy','列出各力做的功，再用合功求动能变化。','List the work by each force and sum it to find the change in kinetic energy.']
 ];
 const questions=[
  ['E1','6 V 理想电源接一个 3 Ω 电阻，电流多大？','An ideal 6 V supply powers a 3 Ω resistor. What is the current?',
   ['0.5 A','2 A','18 A'],1,'由欧姆定律，I = 6/3 = 2 A。','By Ohm’s law, I = 6/3 = 2 A.'],
  ['E2','保持 6 V 电压不变，在 3 Ω 电阻旁并联一个 6 Ω 电阻。原支路电流和总电流分别是多少？','A 6 Ω resistor is added in parallel with the 3 Ω resistor across 6 V. Find the original branch current and the total current, in order.',
   ['2 A, 3 A','1 A, 2 A','2 A, 2 A'],0,'并联支路电压相同，原支路仍为 2 A。新增 6/6 = 1 A，总电流从 2 A 增至 3 A。','Both branches have 6 V. The original current stays at 2 A. Adding 6/6 = 1 A raises the total from 2 A to 3 A.'],
  ['K1','小车沿直线行驶，速度在 3 s 内从 4 m/s 均匀降至 −2 m/s。何时改变方向？','A cart moves along a line. Its velocity falls uniformly from 4 to −2 m/s in 3 s. When does it reverse?',
   ['1 s','3 s','2 s'],2,'速度 v = 4 − 2t，在第 2 秒末过零变号。','Velocity v = 4 − 2t crosses zero and changes sign at 2 s.'],
  ['K2','小车沿直线运动，速度在 3 s 内从 4 m/s 均匀降至 −2 m/s。位移与路程分别是多少？','The cart’s velocity falls uniformly from 4 to −2 m/s in 3 s along a line. Find displacement and distance, in order.',
   ['+5 m, 5 m','+3 m, 5 m','+3 m, 3 m'],1,'两块三角形面积大小为 4 和 1。位移为 4 − 1 = +3 m，路程为 4 + 1 = 5 m。','The triangular areas have magnitudes 4 and 1. Displacement is 4 − 1 = +3 m and distance is 4 + 1 = 5 m.'],
  ['F1','2 kg 箱子向右滑动，受到向右 10 N 水平拉力和向左 4 N 动摩擦力。加速度是多少？（向右为正）','A 2 kg box slides right with a 10 N horizontal pull right and 4 N kinetic friction left. Find acceleration, taking right as positive.',
   ['+3 m/s²','+7 m/s²','−2 m/s²'],0,'合力向右，a = (10 − 4)/2 = 3 m/s²，向右。','Net force points right, so a = (10 − 4)/2 = 3 m/s² right.'],
  ['F2','撤去拉力，2 kg 箱子仍向右滑动，动摩擦力仍为 4 N。速度与加速度分别朝哪边？','The pull stops while the 2 kg box still slides right with 4 N friction. Which way do velocity and acceleration point, in order?',
   [['左，左','右，右','右，左'],['Left, left','Right, right','Right, left']],2,'速度仍向右，合力向左，因此加速度向左，大小为 4/2 = 2 m/s²。','Velocity remains rightward. Net force points left, so acceleration is 4/2 = 2 m/s² left.'],
  ['W1','2 kg 物块从静止沿斜面下滑，竖直下降 5 m，取 g = 10 m/s²。重力做功多少？','A 2 kg block slides down a ramp from rest, dropping 5 m vertically. With g = 10 m/s², how much work does gravity do?',
   ['−100 J','+100 J','+50 J'],1,'重力与竖直位移同向，做功 +2 × 10 × 5 = +100 J。','Gravity acts along the vertical drop, doing +2 × 10 × 5 = +100 J of work.'],
  ['W2','2 kg 物块从静止沿斜面下降 5 m（竖直高度），g = 10 m/s²。摩擦力做功 −36 J，支持力不做功，无其他力。末速多大？','A 2 kg block starts from rest and drops 5 m vertically along a ramp. Take g = 10 m/s². Friction does −36 J and the normal force does zero work. Only gravity also acts. Find the final speed.',
   ['8 m/s','10 m/s','6 m/s'],0,'合功 100 − 36 = 64 J，动能增加 64 J。由 ½mv² = 64 J 得 v = 8 m/s。','Net work is 100 − 36 = 64 J, so kinetic energy increases by 64 J. Solving ½mv² = 64 J gives 8 m/s.']
 ];
 const end=questions.length;
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data && Number.isInteger(data.step)&&data.step>=-1&&data.step<=end){
   step=data.step;
   for(const [id] of questions)if([0,1,2,3].includes(data.answers?.[id]))answers[id]=data.answers[id];
  }
 }catch{save=false;warning=true}
 const topic=i=>topics[Math.floor(i/2)];
 const options=q=>[...(q[0]==='F2'?q[3][+en]:q[3]),t('不确定','Not sure')];
 const button=(action,label,primary=false)=>`<button data-prep="${action}" class="${primary?'btn':'btn quiet'}">${label}</button>`;
 const graph=`<svg viewBox="0 0 290 144" width="290" style="max-width:100%" aria-label="v (m/s), t (s)" role="img">
 <path d="M36 6V136 M30 92H270" fill="none" stroke="currentColor"/>
 <path d="M36 12L246 132" stroke="#2463ce" stroke-width="3"/>
 <g fill="currentColor" font-size="12"><text x="43" y="13">v (m/s)</text><text x="17" y="16">4</text><text x="10" y="136">−2</text><text x="22" y="104">0</text><text x="102" y="108">1</text><text x="172" y="108">2</text><text x="242" y="108">3</text><text x="260" y="82">t (s)</text></g></svg>`;
 function results(){
  const missed=questions.findIndex(q=>q[0] in answers&&answers[q[0]]!==q[4]);
  const next=questions.findIndex(q=>!(q[0] in answers));
  const i=missed>=0?missed:next;
  return `<h2>${t('下一步','Next step')}</h2><p>${i<0?t('任选一题，遮住答案，口述推理过程。','Cover one answer and explain your reasoning aloud.') : topic(i)[+en]+' · '+topic(i)[2+Number(en)]}</p>
  ${button('resume',t('继续练习','Continue practice'),true)}
  ${questions.map((q,j)=>{
   const a=answers[q[0]], opts=options(q);
   return `<article><strong>${q[0]} · ${topic(j)[+en]} · ${a==null?t('尚未尝试','Not attempted'):a===3?opts[a]:a===q[4]?t('正确','Correct'):t('答错','Incorrect')}</strong>
   ${a==null?'':`<p>${q[1+Number(en)]}</p>${t('你的选择','Your choice')} · ${opts[a]}<br>${t('正确答案','Answer')} · ${opts[q[4]]}<p>${q[5+Number(en)]}</p>`}
   ${button(j,t('练习','Practice'))}</article>`
  }).join('')}`;
 }
 function view(){
  const q=questions[step], count=Object.keys(answers).length;
  let body;
  if(step===end)body=results();
  else if(!q)body=`<p>${topics.map(a=>a[+en]).join(' · ')}</p>${button('resume',t('开始短测','Start quiz'),true)}`;
  else body=`<p>${topic(step)[+en]} · ${q[0]}</p><h2>${q[1+Number(en)]}</h2>
   ${q[0][0]==='K'?graph:''}
   <div class="prep-options">${options(q).map((label,i)=>button('a'+i,label,answers[q[0]]===i)).join('')}</div>
   ${button('results',t('暂停并查看建议','Pause and review'))}`;
  return `<section class="prep" lang="${en?'en':'zh-CN'}"><h1>${title()}</h1>
   <p>${t('无需登录，练习结果不参与分班','No login needed. Practice results do not affect placement.')}</p>
   <small>${t('已作答','Answered')} · ${count} / ${end}</small>
   <div class="prep-card">${body}</div>
   ${button('save',save?t('关闭本机保存并移除已存记录','Stop saving and remove saved progress'):t('当前不保存，开启本机保存','Saving off · Enable local saving'))}
   ${button('clear',t('清除记录','Clear progress'))}
   ${warning?t('无法访问本机记录，请检查浏览器设置。','Cannot access local records. Check browser settings.'):''}</section>`;
 }
 function handle(d){
  const action=d.prep;
  // The site language switch reloads the document. Keep private attempts in memory.
  if(d.do==='language'&&!save){en=!en;render();return true}
  if(!action)return false;
  if(action==='clear'){answers={};step=-1}
  else if(action==='save'){save=!save}
  else if(action==='results')step=end;
  else if(action==='resume'){
   step=questions.findIndex(q=>!(q[0] in answers));
   if(step<0)step=Math.max(0,questions.findIndex(q=>answers[q[0]]!==q[4]));
  }else if(action.startsWith('a')){
   answers[questions[step][0]]=Number(action.slice(1));
   step++;
  }else step=Number(action);
  try{
   if(action==='clear'||(action==='save'&&!save))localStorage.removeItem(key);
   else if(save)localStorage.setItem(key,JSON.stringify({step,answers}));
   if(save||action==='clear'||action==='save')warning=false;
  }catch{save=false;warning=true}
  render();
  return true;
 }
 return {view,handle,links,title};
})();
