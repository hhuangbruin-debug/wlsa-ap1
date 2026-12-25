const g10=(()=>{
 const key='wlsa-g10-prep-v1';
 let en=isEnglish, save=true, answers={}, page="map", retry=[], warning=false;
 const t=(zh,english)=>en?english:zh;
 const title=()=>t('入学准备','Incoming Grade 10 · Placement Prep');
 const links=here=>`<div>${t('新生专区','Incoming Grade 10')}</div>
 <a href="#g10" ${here==='g10'?'aria-current="page"':''}>${ic('BookOpen',17)}<span>${t('入学准备','Placement Prep')}</span></a>
 <div>${t('正式课程','Course')} · AP Physics 1</div>`;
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
   ['8 m/s','10 m/s','6 m/s'],0,'合功 100 − 36 = 64 J，动能增加 64 J。由 ½mv² = 64 J 得 v = 8 m/s。','Net work is 100 − 36 = 64 J, so kinetic energy increases by 64 J. Solving ½mv² = 64 J gives 8 m/s.'],
  ['M1','由 v = u + at 解出 t（a ≠ 0）。','Solve v = u + at for t (a ≠ 0).',
   ['(v − u)/a','v − u/a','(u − v)/a'],0,'两边减 u，再整体除以 a。','Subtract u from both sides, then divide the difference by a.'],
  ['M2','10 N 的力与水平向右方向成 60° 角，水平分量是多少？','A 10 N force makes a 60° angle with the positive x-axis. Find its x-component.',
   ['10 N','5 N','8.66 N'],1,'邻边用余弦，10 cos 60° = 5 N。','The adjacent side is 10 cos 60° = 5 N.'],
  ['M3','速度从 36 km/h 在 5 s 内均匀增至 72 km/h。v–t 图斜率是多少？','Velocity rises uniformly from 36 to 72 km/h in 5 s. Find the slope of the v–t graph.',
   ['7.2 m/s²','4 m/s²','2 m/s²'],2,'除以 3.6 得 10 和 20 m/s，斜率为 (20 − 10)/5。','Divide by 3.6 to get 10 and 20 m/s. The slope is (20 − 10)/5.'],
  ['M4','力从 2 N 随时间线性增至 8 N，历时 3 s。F–t 图下的面积是多少？','Force increases linearly from 2 to 8 N over 3 s. Find the area under the F–t graph.',
   ['15 N·s','9 N·s','24 N·s'],0,'梯形面积等于平均力乘时间，(2 + 8) × 3/2 = 15 N·s。','Use the trapezoid area, mean force times time, (2 + 8) × 3/2 = 15 N·s.'],
  ['K3','汽车以 12 m/s 前进，反应时间 1 s 内匀速，随后以 3 m/s² 匀减速至停。总路程？','A car travels at 12 m/s for a 1 s reaction time, then slows uniformly at 3 m/s² to rest. Total distance?',
   ['24 m','36 m','48 m'],1,'反应段 12 m，制动 4 s，平均速率 6 m/s，再走 24 m。','Reaction adds 12 m. Braking takes 4 s at a mean speed of 6 m/s, adding 24 m.'],
  ['K4','球以 20 m/s 竖直上抛，忽略阻力，g = 10 m/s²。3 s 后比抛出点高多少？','A ball is thrown straight up at 20 m/s. Ignore drag and use g = 10 m/s². How high above launch is it after 3 s?',
   ['15 m','20 m','25 m'],0,'向上为正，位移 20 × 3 − 5 × 3² = 15 m。','Taking up as positive gives 20 × 3 − 5 × 3² = 15 m.'],
  ['F3','水平地面上 5 kg 箱子向右滑，水平向右拉力 20 N，动摩擦因数 0.2，g = 10 m/s²。加速度大小？','A 5 kg crate slides right on level ground under a horizontal 20 N pull right. With μₖ = 0.2 and g = 10 m/s², find the acceleration magnitude.',
   ['4 m/s²','6 m/s²','2 m/s²'],2,'支持力 50 N，摩擦力 10 N，合力 10 N 除以 5 kg。','Normal force is 50 N, so friction is 10 N. Divide the remaining 10 N by 5 kg.'],
  ['F4','光滑水平面上 2 kg 和 4 kg 两车以水平轻绳相连。水平拉前方 2 kg 车，拉力 18 N。绳绷紧，张力多大？','Carts of 2 and 4 kg are linked by a taut horizontal massless string on a frictionless level track. A horizontal 18 N force pulls the leading 2 kg cart. Find tension.',
   ['6 N','12 N','18 N'],1,'整体加速度 18/6 = 3 m/s²，后车靠张力加速，T = 4 × 3 N。','Both accelerate at 18/6 = 3 m/s². Tension alone accelerates the rear cart, so T = 4 × 3 N.'],
  ['W3','2 kg 车初速 3 m/s，沿直线前进 4 m，合力恒为向前 4 N。末速？','A 2 kg cart starts at 3 m/s and moves 4 m straight ahead under a constant forward net force of 4 N. Final speed?',
   ['4 m/s','7 m/s','5 m/s'],2,'初动能 9 J，加上合功 16 J 得 25 J，末速为 √25 m/s。','Add 16 J of net work to the initial 9 J. Final kinetic energy is 25 J, giving √25 m/s.'],
  ['W4','弹簧劲度系数 200 N/m，压缩 0.30 m 后释放，将静止的 1 kg 物块水平推出。到原长时摩擦耗能共 1 J，此时速率？','A 200 N/m spring compressed 0.30 m launches a stationary 1 kg block horizontally. Friction dissipates 1 J by the time the spring reaches natural length. Speed then?',
   ['4 m/s','8 m/s','3 m/s'],0,'弹性势能 ½ × 200 × 0.30² = 9 J，剩下 8 J 动能，v = √16 m/s。','Spring energy is ½ × 200 × 0.30² = 9 J. With 8 J left as kinetic energy, v = √16 m/s.'],
  ['P1','向右为正，2 kg 球以 3 m/s 向左运动。动量？','Right is positive. A 2 kg ball travels left at 3 m/s. Momentum?',
   ['+6 kg·m/s','−6 kg·m/s','−3 kg·m/s'],1,'速度为负，p = 2 × (−3) kg·m/s。','Velocity is negative, so p = 2 × (−3) kg·m/s.'],
  ['P2','恒定合力 8 N 作用 0.5 s，动量变化量的大小？','A constant net force of 8 N acts for 0.5 s. Magnitude of momentum change?',
   ['4 N·s','16 N·s','8 N·s'],0,'合冲量等于动量变化，8 × 0.5 = 4 N·s。','Net impulse equals momentum change, 8 × 0.5 = 4 N·s.'],
  ['P3','向右为正。2 kg 车以 +4 m/s 与 1 kg、速度 −2 m/s 的车相撞并粘住。忽略外冲量，共同速度？','Right is positive. A 2 kg cart at +4 m/s sticks to a 1 kg cart at −2 m/s. Neglect external impulse. Shared velocity?',
   ['+1 m/s','+3 m/s','+2 m/s'],2,'总动量 8 − 2 = 6 kg·m/s，除以总质量 3 kg。','Total momentum is 8 − 2 = 6 kg·m/s. Divide by the combined 3 kg.'],
  ['P4','0.5 kg 球沿直线从 +6 m/s 反弹到 −4 m/s，接触历时 0.1 s。平均合力？','A 0.5 kg ball rebounds along a line from +6 to −4 m/s in 0.1 s. Average net force?',
   ['−10 N','−50 N','+50 N'],1,'速度变化 −10 m/s，平均合力 = 0.5 × (−10)/0.1 N。','Velocity changes by −10 m/s. Average net force is 0.5 × (−10)/0.1 N.'],
  ['E3','2 Ω 与 4 Ω 串联接在 12 V 理想电源上，4 Ω 电阻的功率？','A 2 Ω and a 4 Ω resistor are in series across an ideal 12 V supply. Power in the 4 Ω resistor?',
   ['16 W','24 W','36 W'],0,'串联电流 12/6 = 2 A，P = I²R = 4 × 4 W。','Series current is 12/6 = 2 A. P = I²R = 4 × 4 W.'],
  ['E4','两个 6 Ω 电阻并联后与 1 Ω 电阻串联，接 12 V 理想电源。每个 6 Ω 电阻的电流？','Two parallel 6 Ω resistors are in series as a pair with 1 Ω across an ideal 12 V supply. Current in each 6 Ω resistor?',
   ['3 A','2 A','1.5 A'],2,'并联等效 3 Ω，总电阻 4 Ω，总电流 3 A 在相同支路平分。','The pair gives 3 Ω, so total resistance is 4 Ω. The 3 A total splits equally.']
 ];
 const options=q=>[...(Array.isArray(q[3][0])?q[3][+en]:q[3]),t('不确定','Not sure')];
 const button=(action,label,primary=false)=>`<button data-prep="${action}" class="${primary?'btn':'btn quiet'}">${label}</button>`;
 const graph=`<svg viewBox="0 0 290 144" width="290" style="max-width:100%" aria-label="v (m/s), t (s)" role="img">
 <path d="M36 6V136 M30 92H270" fill="none" stroke="currentColor"/>
 <path d="M36 12L246 132" stroke="#2463ce" stroke-width="3"/>
 <g fill="currentColor" font-size="12"><text x="43" y="13">v (m/s)</text><text x="17" y="16">4</text><text x="10" y="136">−2</text><text x="22" y="104">0</text><text x="102" y="108">1</text><text x="172" y="108">2</text><text x="242" y="108">3</text><text x="260" y="82">t (s)</text></g></svg>`;
 // Each lesson has a title, concept, formula, example, two steps and a pitfall.
 const lessons={
  M:[
   ['数学与向量','Math & vectors'],
   ['垂直分量可独立计算。图像斜率是纵轴变化量除以横轴变化量，面积的单位是两轴单位的乘积。','Resolve perpendicular components independently. Slope is rise over run. Area carries the product of the axis units.'],
   'x = r cos θ · y = r sin θ',
   ['向右上走 5 m，与水平夹角 θ 的余弦为 0.8，求两个分量。','Walk 5 m up and right at angle θ above horizontal with cos θ = 0.8. Find both components.'],
   ['水平投影 x = 5 × 0.8 = 4 m。','Project horizontally to get x = 5 × 0.8 = 4 m.'],
   ['由勾股定理，y = √(25 − 16) = 3 m。','Use Pythagoras to find y = √(25 − 16) = 3 m.'],
   ['先找角的邻边。若从竖直方向量角，余弦对应竖直分量。','Identify the adjacent side first. For an angle from vertical, cosine gives the vertical component.']],
  K:[
   ['运动学','Kinematics'],
   ['速度图的斜率给出加速度，带符号面积给出位移。','On a velocity–time graph, slope gives acceleration and signed area gives displacement.'],
   'a = Δv/Δt · Δx = v̄ Δt',
   ['看图，求前 1 s 的加速度和位移。','From the graph, find acceleration and displacement in the first second.'],
   ['直线斜率 (−2 − 4)/3 = −2 m/s²，1 s 时速度为 2 m/s。','The slope is (−2 − 4)/3 = −2 m/s², giving 2 m/s at 1 s.'],
   ['梯形面积为 (4 + 2) × 1/2 = 3 m。','The trapezoid area is (4 + 2) × 1/2 = 3 m.'],
   ['计算路程时，时间轴下方的面积也取正值。','For distance, count areas below the time axis as positive too.']],
  F:[
   ['受力与动力学','Forces & dynamics'],
   ['先选研究对象，再沿各轴把作用在它身上的力相加。','Choose one body and sum the forces acting on it along each axis.'],
   'ΣF = ma · fₖ = μₖN',
   ['3 kg 箱子在水平面上向右滑，向右拉力 9 N，向左摩擦力 3 N。求加速度。','A 3 kg box slides right on level ground. A 9 N pull right opposes 3 N friction. Find acceleration.'],
   ['竖直方向平衡，水平方向合力为 9 − 3 = 6 N。','Vertical forces balance. Horizontal net force is 9 − 3 = 6 N right.'],
   ['除以质量，a = 6/3 = 2 m/s²，向右。','Divide by mass to get a = 6/3 = 2 m/s² right.'],
   ['加速度跟随合力方向，速度可能与它相反。','Acceleration follows the net force. Velocity can point the other way.']],
  W:[
   ['功与能量','Work & energy'],
   ['合功改变动能。重力做功只取决于竖直高度变化。','Net work changes kinetic energy. Work by gravity depends on the vertical drop.'],
   'Wₙₑₜ = ΔK · K = ½mv² · U = mgh',
   ['1 kg 小球从静止沿光滑轨道下降 1.8 m，g = 10 m/s²。求末速。','A 1 kg bead slides from rest down a smooth track, dropping 1.8 m. With g = 10 m/s², find final speed.'],
   ['支持力垂直于运动方向，重力做功 1 × 10 × 1.8 = 18 J。','The normal force is perpendicular to motion. Gravity does 1 × 10 × 1.8 = 18 J.'],
   ['末动能为 18 J，v = √(2 × 18/1) = 6 m/s。','Final kinetic energy is 18 J, so v = √(2 × 18/1) = 6 m/s.'],
   ['用竖直落差计算重力功，沿轨道的路程通常更长。','Use the vertical drop for gravitational work. The path along the track is usually longer.']],
  P:[
   ['动量入门','Momentum basics'],
   ['系统所受合外冲量为零时，总动量守恒。','Total momentum is conserved when net external impulse is zero.'],
   'p = mv · Δp = F̄ₙₑₜ Δt',
   ['2 kg 车以 3 m/s 向右撞上静止的 1 kg 车并粘住。忽略外冲量，求末速度。','A 2 kg cart at 3 m/s right sticks to a stationary 1 kg cart. Neglect external impulse. Find final velocity.'],
   ['向右为正，碰前总动量 2 × 3 + 0 = 6 kg·m/s。','Take right as positive. Initial momentum is 2 × 3 + 0 = 6 kg·m/s.'],
   ['碰后共同速度 6/(2 + 1) = 2 m/s，向右。','Shared velocity is 6/(2 + 1) = 2 m/s right.'],
   ['粘连碰撞中，部分动能转化为内能等其他形式。','When carts stick, some kinetic energy changes into other forms such as internal energy.']],
  E:[
   ['基础电学','Electricity'],
   ['串联电流相同，并联支路电压相同。先化简电路，再回到各电阻。','Series elements share current. Parallel branches share voltage. Simplify first, then examine each resistor.'],
   'I = V/R · P = VI · Rₛ = R₁ + R₂',
   ['9 V 理想电源接串联的 1 Ω 和 2 Ω 电阻，求 2 Ω 两端电压。','An ideal 9 V supply drives 1 Ω and 2 Ω in series. Find the voltage across 2 Ω.'],
   ['总电阻 3 Ω，所以电流为 9/3 = 3 A。','Total resistance is 3 Ω, giving 9/3 = 3 A.'],
   ['电压为 3 × 2 = 6 V，另一电阻分得 3 V。','The voltage is 3 × 2 = 6 V, leaving 3 V across the other resistor.'],
   ['串联时各电阻分压，只有阻值相同才平分。','Series resistors split voltage equally only when their resistances match.']]
 };
 function diagram(id){
  if(id==='K')return graph;
  const [label,base,accent,labels]={
   M:[t('5 米向量的水平与竖直分量','Components of a 5 m vector'),'M40 130H200V10 M188 130V118H200','M40 130L200 10L185 13M200 10L193 25',[[110,143,'4 m'],[208,76,'3 m'],[91,67,'5 m']]],
   F:[t('箱子受支持力、重力、拉力和摩擦力','Normal force, weight, pull and friction on the box'),'M90 51H132V93H90Z','M111 72V14l-5 8m5 -8l5 8M111 72V130l-5 -8m5 8l5 -8M111 72H65l8 -5m-8 5l8 5M111 72H249l-8 -5m8 5l-8 5',[[123,22,'N'],[123,131,'mg'],[30,76,'3 N'],[185,60,'9 N']]],
   W:[t('轨道竖直落差 1.8 米','Track with a vertical drop of 1.8 m'),'M68 24L252 122H68Z','M59 24V122M54 24H64M54 122H64',[[8,77,'1.8 m'],[78,23,'v = 0'],[198,77,'v = ?']]],
   P:[t('碰前两车分开，碰后粘连','Separate carts before impact and joined carts after'),'M20 28h60v28H20ZM182 28h45v28h-45ZM110 100h60v28h-60ZM170 100h45v28h-45Z','M83 42h84l-8 -5m8 5l-8 5M218 114h56l-8 -5m8 5l-8 5',[[35,47,'2 kg'],[190,47,'1 kg'],[99,32,'3 m/s'],[183,22,'0 m/s'],[225,101,'2 m/s'],[13,90,'t ↓']]],
   E:[t('电池与两个串联电阻','Battery with two series resistors'),'M38 62V32H90m48 0h32m48 0h32v84H38V78M20 62H56M28 78H48','M90 22h48v20H90ZM170 22h48v20h-48Z',[[100,37,'1 Ω'],[180,37,'2 Ω'],[62,75,'9 V'],[16,54,'+']]]
  }[id];
  return `<svg viewBox="0 0 290 150" width="290" role="img" aria-label="${label}">
   <g fill="none" stroke-width="2"><path stroke="currentColor" d="${base}"/><path stroke="#2463ce" d="${accent}"/></g>
   <g fill="currentColor" font-size="13">${labels.map(([x,y,s])=>`<text x="${x}" y="${y}">${s}</text>`).join('')}</g></svg>`;
 }
 const modules=Object.keys(lessons);
 const bank=new Map(questions.map(q=>[q[0],q]));
 const ids=m=>[1,2,3,4].map(n=>m+n);
 const all=modules.flatMap(ids);
 const answered=id=>id in answers;
 const correct=id=>answers[id]===bank.get(id)[4];
 const missed=()=>all.filter(id=>answered(id)&&!correct(id));
 const name=m=>lessons[m][0][+en];
 const cardLabel=()=>t('学习卡','Study card');
 const resultsLabel=()=>t('查看结果','View results');
 const mapLabel=()=>t('模块地图','Module map');
 // Legacy numeric step referred to the eight-question sequence. Only IDs are stable.
 let pending=false;
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data){
   for(const id of all)if([0,1,2,3].includes(data.answers?.[id]))answers[id]=data.answers[id];
   if(bank.has(data.page)||data.page==='results'||modules.includes(data.page))page=data.page;
   if(Array.isArray(data.retry)&&data.retry[0]===page&&data.retry.every(id=>bank.has(id)&&answered(id))){
    retry=data.retry;
    pending=data.pending===true;
   }
  }
 }catch{save=false;warning=true}
 function lesson(m){
  const [,concept,formula,example,first,second,trap]=lessons[m];
  return `<h2>${name(m)} · ${cardLabel()}</h2><p>${concept[+en]}</p>
   <strong>${t('关键公式','Key formulas')} · ${formula}</strong>
   <h3>${t('例题','Worked example')}</h3>${example[+en]}${diagram(m)}
   <ol><li>${first[+en]}</li><li>${second[+en]}</li></ol>
   <p><strong>${t('常见坑','Common pitfall')}</strong> · ${trap[+en]}</p>
   ${button('start'+m,t('进入练习','Practice'),true)}`;
 }
 function score(m){
  const count=ids(m).filter(answered).length, right=ids(m).filter(correct).length;
  const status=!count?t('未开始','Not started'):count<4?t('进行中','In progress'):
   right===4?t('已掌握','Mastered'):t('需复习','Needs review');
  return {m,count,right,status};
 }
 function mapView(){
  return `<h2>${mapLabel()}</h2><div class="prep-grid">${modules.map(m=>{
   const {count,status}=score(m);
   return `<div class="prep-card"><h3>${name(m)}</h3><p>${count} / 4 · ${status}</p>
    ${button(m,cardLabel(),true)} ${button('start'+m,count===4?t('回看','Review'):t('直接做题','Skip to quiz'))}
    <div>${ids(m).filter(answered).map(id=>button(id,id+(correct(id)?' ✓':' ↺'))).join(' ')}</div></div>`;
  }).join('')}</div>${button('results',resultsLabel())}`;
 }
 function results(){
  const ranked=modules.map(score).sort((a,b)=>a.right-b.right);
  const complete=ranked.filter(s=>s.count===4);
  const weak=complete.filter(s=>s.right<4&&s.right===complete[0].right);
  return `<h2>${t('复习顺序（按答对数从少到多）','Review order (fewest correct first)')}</h2>
   <p>${weak.length?t('最弱模块（已完成）','Weakest completed modules')+' · '+weak.map(s=>name(s.m)).join(' / '):
    complete.length===6?t('全部已掌握','All mastered'):t('完成模块后可比较薄弱项。','Finish modules to compare weak areas.')}</p>
   ${missed().length?button('retry',t('只重做错题（含不确定）','Retry mistakes and unsure answers'),true):''}
   ${ranked.map(({m,right,count,status})=>`<article><strong>${name(m)} · ${right} / 4</strong>
    <p>${status} · ${t('已作答','Answered')} ${count} / 4</p>
    ${button(m,cardLabel())} ${ids(m).map(id=>button(id,id+(!answered(id)?'':correct(id)?' ✓':' ↺'))).join(' ')}</article>`).join('')}`;
 }
 function quiz(){
  const q=bank.get(page),opts=options(q), a=pending?undefined:answers[page];
  const last=retry.length?retry.length===1:page[1]==='4';
  const nextLabel=!last?t('下一题','Next question'):retry.length||all.every(answered)?resultsLabel():mapLabel();
  const verdict=a===3?opts[3]:correct(page)?t('正确','Correct'):t('答错','Incorrect');
  return `<p>${name(page[0])} · ${page} · ${+page[1]<3?t('基础','Basics'):t('综合','Application')}</p>
   <h2>${q[1+Number(en)]}</h2>${['K1','K2'].includes(page)?graph:''}
   ${a===undefined?`<div class="prep-options">${opts.map((s,i)=>button('a'+i,s)).join('')}</div>`:
    `<div class="prep-feedback" role="status"><strong>${verdict}</strong>
     <p>${t('你的选择','Your choice')} · ${opts[a]}<br>${t('正确答案','Correct answer')} · ${opts[q[4]]}</p>
     <p>${q[5+Number(en)]}</p></div>
     ${button('next',nextLabel,true)}`}
   ${a===undefined||nextLabel!==resultsLabel()?button('results',resultsLabel()):''}
   ${a===undefined||nextLabel!==mapLabel()?button('map',mapLabel()):''}`;
 }
 function view(){
  const body=page==='map'?mapView():page==='results'?results():modules.includes(page)?lesson(page):quiz();
  return `<section class="prep" lang="${en?'en':'zh-CN'}"><h1>${title()}</h1>
   <p>${t('无需登录，练习结果不参与分班','No login needed. Practice results do not affect placement.')}</p>
   <small>${t('已作答','Answered')} · ${all.filter(answered).length} / ${all.length} · ${t('答对','Correct')} ${all.filter(correct).length}</small>
   <progress aria-label="${t('总进度','Overall progress')}" max="${all.length}" value="${all.filter(answered).length}"></progress>
   ${page==='map'?body:`<div class="prep-card">${body} ${bank.has(page)?'':button('map',mapLabel())}</div>`}
   ${button('save',save?t('关闭本机保存并移除已存记录','Stop saving and remove saved progress'):t('当前不保存，开启本机保存','Saving off · Enable local saving'))}
   ${button('clear',t('清除记录','Clear progress'))}
   ${warning?t('无法访问本机记录，请检查浏览器设置。','Cannot access local records. Check browser settings.'):''}</section>`;
 }
 function handle(d){
  const action=d.prep;
  // The site language switch reloads the document. Keep private attempts in memory.
  if(d.do==='language'&&!save){en=!en;render();return true}
  if(!action)return false;
  if(action==='save')save=!save;
  else if(/^a[0-3]$/.test(action)){
   if(!bank.has(page)||(!pending&&answered(page)))return true;
   answers[page]=Number(action[1]);
   pending=false;
  }else if(action==='next'){
   if(retry.length){
    retry.shift();
    pending=retry.length>0;
    page=retry[0]||'results';
   }else page=ids(page[0])[Number(page[1])]||(all.every(answered)?'results':'map');
  }else{
   retry=[];
   pending=false;
   if(action==='clear'){answers={};page='map'}
   else if(action==='retry'){retry=missed();page=retry[0];pending=true}
   else if(action.startsWith('start')){
    const list=ids(action.slice(5));
    page=list.find(id=>!answered(id))||list[0];
   }else page=action;
  }
  try{
   if(action==='clear'||(action==='save'&&!save))localStorage.removeItem(key);
   else if(save)localStorage.setItem(key,JSON.stringify({page,answers,retry,pending}));
   if(save||action==='clear'||action==='save')warning=false;
  }catch{save=false;warning=true}
  render();
  return true;
 }
 return {view,handle,links,title};
})();
