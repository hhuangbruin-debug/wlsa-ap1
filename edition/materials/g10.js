const g10=(()=>{
 const key='wlsa-g10-prep-v1';
 let en=isEnglish, save=true, answers={}, step=-1, warning=false, damaged=false, reviewed=-1;
 const t=(zh,english)=>en?english:zh;
 const title=()=>t('新十年级分班考准备','Incoming Grade 10 · Placement Prep');
 let page='map', retry=[], pending=false;
 const slugs={M:'math',K:'kinematics',F:'forces',W:'energy',P:'momentum',E:'electricity'};
 const questionBank=[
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
 const button=(action,label,primary=false)=>`<button data-prep="${action}" class="${primary?'btn blue':'btn quiet'}">${label}</button>`;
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
 const bank=new Map(questionBank.map(q=>[q[0],q]));
 const ids=m=>[1,2,3,4].map(n=>m+n);
 const all=modules.flatMap(ids);
 const answered=id=>id in answers;
 const correct=id=>answers[id]===bank.get(id)[4];
 const missed=()=>all.filter(id=>answered(id)&&!correct(id));
 const name=m=>lessons[m][0][+en];
 const cardLabel=()=>t('学习卡','Study card');
 const resultsLabel=()=>t('查看结果','View results');
 const mapLabel=()=>t('模块地图','Module map');

 // These are the same questions as in the six-module bank. Share answers by ID.
 const quickModules=['E','K','F','W'];
 const topicNames=quickModules.map(m=>slugs[m]);
 const quick=quickModules.flatMap(m=>ids(m).slice(0,2)).map(id=>bank.get(id));
 const quickCount=()=>quick.filter(([id])=>answered(id)).length;
 const topics=[
  ['基础电学','Electricity','标出各支路电压，用 I = V/R 分别算电流再相加。','Label each branch voltage, use I = V/R, then add the currents.'],
  ['运动学','Kinematics','圈出速度变号点，分别算出时间轴上下的面积。','Mark the sign change and calculate the areas above and below the time axis.'],
  ['受力与动力学','Forces','画出撤力前后的受力图，用合力判断加速度方向。','Draw force diagrams before and after the pull stops. Use net force to find the acceleration direction.'],
  ['功与能量','Energy','列出各力做的功，再用合功求动能变化。','List the work by each force and sum it to find the change in kinetic energy.']
 ];
 const end=quick.length;
 // Address what differs in each distractor, without inferring a student's reasoning.
 // The "Not sure" option goes straight to the worked solution.
 const feedback={
  E1:{
   0:['注意除法顺序。电压除以电阻，单位才是安培。','Check the order of division. Volts divided by ohms give amperes.'],
   2:['把 6 和 3 相乘会得到 18，但电阻越大，同一电压下的电流越小。','Multiplying gives 18, but at a fixed voltage, increasing resistance reduces current.']
  },
  E2:{
   1:['1 A 流过新增的 6 Ω 支路。题目先问原来的 3 Ω 支路。','The 1 A current flows through the new 6 Ω branch. The first value is for the original 3 Ω branch.'],
   2:['原支路电流没变，电源还要为新支路供电。','The original branch still carries 2 A. The supply must also feed the new branch.']
  },
  K1:{
   0:['第 1 秒末速度仍为 +2 m/s，小车还在向正方向运动。','At 1 s the velocity is still +2 m/s, so the cart is still moving in the positive direction.'],
   1:['第 3 秒末速度已经是负值。沿图线往回找它穿过时间轴的时刻。','At 3 s the velocity is already negative. Trace the line back to where it crosses the time axis.']
  },
  K2:{
   0:['最后 1 秒小车在往回走。返程会减小位移。','The cart moves back during the last second. That return trip reduces the displacement.'],
   2:['最后 1 秒往回走的路程也要计入总路程。','The return trip in the last second still counts toward total distance.']
  },
  F1:{
   1:['拉力和摩擦力方向相反，不能把两个力的大小直接相加。','The pull and friction point in opposite directions. Their magnitudes must be subtracted.'],
   2:['−2 m/s² 是只有摩擦力作用时的水平加速度。此时拉力仍在。','Friction alone would give −2 m/s². The pull is still acting here.']
  },
  F2:{
   0:['撤去拉力的瞬间，箱子仍然有向右的速度。','The box still has a rightward velocity just after the pull stops.'],
   1:['箱子向右滑动时，摩擦力向左，箱子正在减速。','As the box slides right, friction acts left and slows it down.']
  },
  W1:{
   0:['物块下降时重力势能减少，重力做正功。','Gravitational potential energy decreases during the descent, so gravity does positive work.'],
   2:['5 m 的落差对应每千克 50 J，这个物块有 2 kg。','A 5 m drop gives 50 J per kilogram. The block has a mass of 2 kg.']
  },
  W2:{
   1:['10 m/s 是忽略摩擦力时的结果。摩擦力使末动能减小。','A final speed of 10 m/s would require a frictionless ramp. Friction reduces the final kinetic energy.'],
   2:['36 J 是克服摩擦损失的机械能。末动能要由所有力的总功求得。','The 36 J is the energy lost to friction. Use the work of all forces to find the final kinetic energy.']
  }
 };

 // Legacy numeric steps have no meaning in the 24-question map. Only restore
 // a quick quiz cursor when its record explicitly identifies that flow.
 try{
  const raw=localStorage.getItem(key);
  if(raw!==null){
   // Keep an unreadable record intact until the student explicitly replaces or clears it.
   let data;
   try{data=JSON.parse(raw)}catch{}
   if(data?.answers&&typeof data.answers==='object'&&!Array.isArray(data.answers)&&
      Object.entries(data.answers).every(([id,value])=>bank.has(id)&&[0,1,2,3].includes(value))){
    answers=data.answers;
    if(data.page==='quick'&&Number.isInteger(data.step)&&data.step>=0&&data.step<=end){
     page='quick';step=data.step;
    }else if(bank.has(data.page)||data.page==='results'||modules.includes(data.page))page=data.page;
    if(Array.isArray(data.retry)&&data.retry[0]===page&&data.retry.every(id=>bank.has(id)&&answered(id))){
     retry=data.retry;
     pending=data.pending===true;
    }
   }else{save=false;damaged=true}
  }
 }catch{save=false;warning=true}
 const topic=i=>topics[Math.floor(i/2)];

 function current(){
  if(!route[1])return page;
  if(route[1]==='quiz'||route[1]==='review')return 'quick';
  if(route[1]==='results')return 'results';
  const m=modules.find(id=>slugs[id]===route[1]);
  if(!m)return 'map';
  return bank.has(m+route[2])?m+route[2]:route[2]==='review'?'results':m;
 }
 function links(symbols){
  const active=current();
  const reviewing=active==='quick'&&(route[1]==='review'||(!route[1]&&step===end));
  const row=(href,label,icon,active)=>`<a href="#g10${href}" ${active?'aria-current="page"':''}>${icon}<span>${label}</span></a>`;
  return `<div>${t('分班考准备','Placement prep')}</div>
   ${row('/overview',t('备考总览','Overview'),symbols.home,active==='map')}
   ${row('/quiz',t('8 题自测','8-question quiz'),symbols.practice,active==='quick'&&!reviewing)}
   ${row('/review',t('自测回顾','Quiz review'),symbols['practice/wrong'],reviewing)}
   ${row('/results',t('全部成绩','All results'),symbols.dashboard,active==='results')}
   <div>${t('专题复习','Study topics')}</div>
   ${modules.map(m=>row('/'+slugs[m],name(m),ic('BookOpen',17),active[0]===m)).join('')}`;
 }
 const searchRows=()=>modules.map(m=>['#g10/'+slugs[m],name(m),lessons[m][2]]);
 // Keep the same physical values as the eight original prompts. The circuit and
 // force diagrams change between the two questions in each of those pairs.
 function questionDiagram(index){
  const first=index%2===0;
  let caption,plot;
  if(index<2){
   caption=first?t('6 V 电源接 3 Ω 电阻','6 V supply with one 3 Ω resistor'):
    t('3 Ω 和 6 Ω 电阻并联在 6 V 电源上','3 Ω and 6 Ω branches in parallel across 6 V');
   const source=first?78:62,load=first?222:162;
   const branch=(x,r)=>`<path d="M${x} 24v30m0 40v30"/><rect class="component" x="${x-9}" y="54" width="18" height="40" rx="1.4"/>
    <text x="${x+19}" y="80">${r} Ω</text>`;
   plot=`<path d="M${source} 68V24H${first?load:268} M${source} 80v44H${first?load:268} M${source-19} 68h38M${source-9} 80h18"/>
    <text x="${source-26}" text-anchor="end" y="80">6 V</text><text x="${source-21}" y="60">+</text>
    ${branch(load,3)}
    ${first?'':branch(268,6)+'<circle class="node" cx="162" cy="24" r="3.4"/><circle class="node" cx="162" cy="124" r="3.4"/>'}`;
  }else if(index<4){
   caption=t('速度从零秒时的 4 m/s 匀减至三秒时的 −2 m/s','Velocity decreases linearly from 4 m/s at 0 s to −2 m/s at 3 s');
   plot=`<path class="guide" d="M56 23H287V125H56 M133 23V125 M210 23V125"/>
    <path d="M56 135V10m-5 7 5-7 5 7 M42 91H317m-7-5 7 5-7 5"/>
    <path class="accent" d="M56 23 287 125"/>
    <circle class="node" cx="56" cy="23" r="3.7"/><circle class="node" cx="287" cy="125" r="3.7"/>
    <text x="19" y="28">4</text><text x="10" y="131">−2</text>
    <text x="35" y="109">0</text><text x="129" y="110">1</text>
    <text x="194" y="110">2</text><text x="283" y="110">3</text>
    <text x="73" y="17">v (m/s)</text><text x="290" y="80">t (s)</text>`;
  }else if(index<6){
   caption=first?t('箱子向右滑动，拉力向右 10 N，摩擦力向左 4 N','Box sliding right with a 10 N pull to the right and 4 N friction to the left'):
    t('箱子仍向右滑动，撤去拉力后仅剩向左 4 N 的水平摩擦力','The box still slides right. Only 4 N friction to the left acts horizontally.');
   plot=`<path d="M22 111H315"/><path class="guide" d="M38 120H305"/>
    <rect class="component" x="98" y="55" width="89" height="55" rx="4"/>
    <text x="142.5" y="88" text-anchor="middle">2 kg</text>
    <path class="drag-force" d="M98 83H54m8-6-8 6 8 6"/><text x="59" y="68">4 N</text>
    ${first?'<path class="accent" d="M187 83H297m-8-6 8 6-8 6"/><text x="224" y="68">10 N</text>':''}
    <path d="M136 29H191m-7-5 7 5-7 5"/><text x="118" y="33" font-style="italic">v</text>`;
  }else{
   caption=t('2 kg 物块沿斜面向下滑动，竖直高度减小 5 m','A 2 kg block slides down an incline with a vertical drop of 5 m');
   // Half unit slope, with the block's lower face touching the incline.
   plot=`<path fill="#e3ecfa" d="M95 30 287 126H95Z"/>
    <path class="guide" d="M50 30H95 M50 126H95"/>
    <path d="M60 30v96m-5-7 5 7 5-7 M55 37l5-7 5 7"/>
    <text x="12" y="84">5 m</text>
    <g transform="translate(95 30) rotate(26.565)">
     <rect class="component" x="0" y="-31" width="50" height="31" rx="3"/>
     <text x="25" y="-10" text-anchor="middle">2 kg</text>
     <path class="accent" d="M75-15h68m-8-5 8 5-8 5"/>
    </g>`;
  }
  return `<svg class="prep-diagram" viewBox="0 0 336 148" aria-label="${caption}" role="img">${plot}</svg>`;
 }
 function choices(q,selected){
  return `<div class="prep-options">${options(q).map((label,k)=>`<button data-prep="a${k}" aria-pressed="${selected===k}" class="btn ${selected===k?'blue':'quiet'}"><span>${k===3?'?':'ABC'[k]}</span>${label}</button>`).join('')}</div>`;
 }
 function question(index,redo=false){
  const q=quick[index],num=index+1,n=end;
  const number=t('第 '+num+' 题，共 '+n+' 题','Question '+num+' of '+n);
  const picker=redo?'':`<div class="prep-steps" role="group" aria-label="${t('选择题目','Go to question')}">
   ${quick.map(([id],j)=>{
    const label=t('第 '+(j+1)+' 题','Question '+(j+1))+' · '+topic(j)[+en]+' · '+
     (id in answers?t('已作答','Answered'):t('未作答','Not answered'));
    return `<button type="button" data-prep="${j}" class="${id in answers?'answered':''}" ${index===j?'aria-current="step"':''} aria-label="${label}" title="${label}">${j+1}</button>`;
   }).join('')}</div>`;
  const back=redo?'review':'overview';
  const backLabel=redo?t('自测回顾','Quiz review'):t('分班考准备','Placement prep');
  return `<a class="course-back" href="#g10/${back}">← ${backLabel}</a>
   <div class="course-section-title"><h1>${topic(index)[+en]}</h1><span class="course-count">${number}</span></div>
   ${picker}
   <div class="check-card prep-question" data-question-id="${q[0]}">
    <h2>${q[1+Number(en)]}</h2>
    <div class="prep-task">${questionDiagram(index)}${choices(q,redo?undefined:answers[q[0]])}</div>
    ${redo?'':`<div class="prep-controls">
     ${num>1?button(index-1,t('← 上一题','← Previous')):''}
     ${button('results',t('暂停并回顾','Pause and review'))}
    </div>`}</div>`;
 }
 function reviewItem(q,j){
  const a=answers[q[0]],opts=options(q);
  const ok=a===q[4],num=j+1;
  const selected=reviewed===j,explanation=feedback[q[0]][a]?.[+en];
  const practice=a==null?t('去答题','Answer question'):t('重做本题','Try again');
  const target='review/'+num;
  const result=a==null?t('尚未尝试','Not attempted'):a===3?opts[a]:a===q[4]?t('正确','Correct'):t('答错','Incorrect');
  const status=ok?'right':a==null?'empty':'missed';
  const title=t('第 '+num+' 题','Question '+num)+' · '+topic(j)[+en];
  return `<article class="prep-review" data-result="${status}" ${selected?'data-reviewed':''}>
   <details ${selected||status==='missed'?'open':''}>
    <summary>${a==null?campus.glyph('<circle cx="12" cy="12" r="9"/>',19):ic(ok?'CircleCheck':'RotateCcw',19)}<strong>${title} · ${result}</strong>${ic('ChevronRight',18)}</summary>
    <p>${q[1+Number(en)]}</p>
    ${a==null?'':`<div class="prep-compare">
     ${ok?'':`<span>${t('你的选择','Your choice')} <b>${opts[a]}</b></span>`}
     <span>${t('正确答案','Answer')} <b>${opts[q[4]]}</b></span></div>
     <p>${explanation?`<span class="prep-reason">${explanation}</span> `:''}${q[5+Number(en)]}</p>`}
    <div class="check-actions"><a class="btn quiet" href="#g10/${target}">${practice}</a>
    ${ok||a==null?'':`<a href="#g10/${topicNames[Math.floor(j/2)]}">${t('复习专题','Review topic')} ${campus.arrow}</a>`}</div>
   </details></article>`;
 }
 function quickResults(){
  if(!quickCount())return `<p>${t('答完第一题后，可以在这里查看解析。','Answer a question to see its solution here.')}</p>${button('resume',t('开始自测','Start quiz'),true)}`;
  const missed=quick.findIndex(q=>q[0] in answers&&answers[q[0]]!==q[4]);
  const next=quick.findIndex(q=>!(q[0] in answers));
  const i=next>=0?next:missed;
  const action=next>=0?t('继续自测','Resume quiz'):missed>=0?t('从第 '+(i+1)+' 题练起','Practice from question '+(i+1)):t('再练一次','Practice again');
  return `<h2>${t('下一步','Next step')}</h2><p>${i<0?t('任选一题，遮住答案，口述推理过程。','Cover one answer and explain your reasoning aloud.') : topic(i)[+en]+' · '+topic(i)[2+Number(en)]}</p>
  <div class="check-actions">${button('resume',action,true)}
  ${i<0?'':`<a href="#g10/${topicNames[Math.floor(i/2)]}">${t('复习专题','Review topic')} ${campus.arrow}</a>`}</div>
  ${quick.map(reviewItem).join('')}`;
 }
 const refreshers=()=>[
  [t('并联电路中，每条支路两端的电压都等于电源电压。先计算每条支路的电流，再把它们相加。','Parallel branches share the supply voltage. Divide that voltage by each branch resistance, then add the currents.'),
   t('两个电阻分别为 4 Ω 和 12 Ω，并联接在 12 V 的电源上。电源提供多大的电流？','A 4 Ω resistor and a 12 Ω resistor are in parallel across 12 V. How much current leaves the supply?'),
   t('两条支路的电流分别为 12/4 = 3 A 和 12/12 = 1 A，所以电源提供 4 A。','The branches carry 12/4 = 3 A and 12/12 = 1 A. Together they draw 4 A.')],
  [t('在速度与时间图上，图线下的带符号面积是位移。求路程时，把时间轴下方的面积也取正。','On a velocity–time graph, signed area gives displacement. To find distance, count areas below the time axis as positive too.'),
   t('物体向右以 3 m/s 运动 2 s，接着向左以 2 m/s 运动 1 s。位移与路程各是多少？','A cart moves right at 3 m/s for 2 s, then left at 2 m/s for 1 s. What are its displacement and distance?'),
   t('向右为正。先向右 6 m，然后向左 2 m。位移为 +4 m，路程为 8 m。','Choose right as positive. The two signed areas are +6 m and −2 m. Displacement is +4 m and distance is 8 m.')],
  [t('先规定正方向，然后把各个力带符号相加。加速度与合力方向相同，速度可以与加速度方向相反。','Choose a positive direction and add the forces with their signs. Acceleration follows the net force, even when velocity points the other way.'),
   t('一辆 4 kg 小车向右行驶，受到 5 N 向右的推力和 9 N 向左的阻力。它的加速度是多少？','A 4 kg cart rolls right. A 5 N push acts right and a 9 N resistance acts left. What is the acceleration?'),
   t('取向右为正。合力为 5 − 9 = −4 N，加速度为 −4/4 = −1 m/s²。此时车仍向右运动，但正在减速。','Take right as positive. Net force is 5 − 9 = −4 N, so a = −4/4 = −1 m/s². The cart is moving right and slowing down.')],
  [t('先列出各个力做的功。与运动方向相反的力做负功，合功等于动能的变化。','Add the work done by each force. A force opposing the motion does negative work. The total work equals the change in kinetic energy.'),
   t('箱子初动能为 12 J。拉力做功 25 J，摩擦力做功 −9 J，其他力不做功。末动能是多少？','A box starts with 12 J of kinetic energy. A pull does 25 J of work and friction does −9 J. No other force does work. Find the final kinetic energy.'),
   t('合功为 25 − 9 = 16 J。加上初动能，得到末动能 12 + 16 = 28 J。','The net work is 25 − 9 = 16 J. Add that change to the initial kinetic energy to get 12 + 16 = 28 J.')]
 ];
 function lesson(m){
  const [,concept,formula,example,first,second,trap]=lessons[m];
  const extra=refreshers()[quickModules.indexOf(m)];
  return `<a class="course-back" href="#g10/overview">← ${mapLabel()}</a>
   <h1>${name(m)}</h1>
   <div class="check-card prep-lesson">
    <div class="course-kicker">${cardLabel()}</div>
    <p>${concept[+en]}</p>
    <div class="course-formula"><strong>${t('关键公式','Key formulas')}</strong> · ${formula}</div>
    <h2>${t('例题','Worked example')}</h2><p>${example[+en]}</p>${diagram(m)}
    <ol><li>${first[+en]}</li><li>${second[+en]}</li></ol>
    <p><strong>${t('常见坑','Common pitfall')}</strong> · ${trap[+en]}</p>
    ${extra?`<details class="check-hint"><summary>${t('再看一道例题','Another worked example')}</summary>
     <p>${extra[1]}</p><p>${extra[0]} ${extra[2]}</p></details>`:''}
    <div class="check-actions">${button('start'+m,t('进入练习','Practice'),true)}${button('map',mapLabel())}</div>
   </div>`;
 }
 function score(m){
  const count=ids(m).filter(answered).length, right=ids(m).filter(correct).length;
  const status=!count?t('未开始','Not started'):count<4?t('进行中','In progress'):
   right===4?t('已掌握','Mastered'):t('需复习','Needs review');
  return {m,count,right,status};
 }
 function progress(){
  return all.filter(answered).length+' / '+all.length+' · '+t('答对','Correct')+' '+all.filter(correct).length;
 }
 function questionLinks(m,answeredOnly=false){
  const list=ids(m).filter(id=>!answeredOnly||answered(id));
  return `<div class="prep-history">${list.map(id=>{
   const state=!answered(id)?'empty':correct(id)?'right':'missed';
   const result=!answered(id)?t('未作答','Not answered'):correct(id)?t('正确','Correct'):t('需复习','Needs review');
   const label=name(m)+' · '+t('第 '+id[1]+' 题','Question '+id[1])+' · '+result;
   return `<button data-prep="${id}" title="${label}" aria-label="${label}" class="${state}">${id[1]}${!answered(id)?'':correct(id)?' ✓':' ↺'}</button>`;
  }).join('')}</div>`;
 }
 function mapView(){
  const n=quickCount();
  const label=!n?t('8 题自测','8-question quiz'):n===end?t('自测回顾','Quiz review'):t('继续自测','Resume quiz');
  const body=t('无需登录，练习结果不参与分班。','No login needed. Practice results do not affect placement.');
  return `${courses.hero({eyebrow:t('新十年级','Incoming Grade 10'),title:t('分班考准备','Placement prep'),body,
    action:`<button class="btn blue" data-prep="${n===end?'review':'resume'}">${label}${campus.arrow}</button>`,
    meta:n?t('自测已答 ','Quiz · ')+n+' / '+end:t('4 个专题','4 topics')})}
   <div class="course-section-title"><h2>${mapLabel()}</h2>
    <button class="course-all" data-prep="results">${resultsLabel()}${campus.arrow}</button></div>
   <div class="prep-total"><span>${t('全部练习','All questions')} · ${progress()}</span>
    <progress aria-label="${t('总进度','Overall progress')}" max="${all.length}" value="${all.filter(answered).length}"></progress></div>
   <div class="course-rows topic-rows">${modules.map((m,i)=>{
    const {count,status,right}=score(m);
    const action=count===4?t('回看','Review'):count?t('继续','Continue'):t('练习','Practice');
    return `<div class="prep-module" data-module="${m}" data-count="${count}">
     <div class="prep-subject"><span class="course-index">0${i+1}</span>
      <span><strong>${name(m)}</strong><span class="topic-focus ${count===4?(right===4?'course-ok':'course-review'):''}">${count} / 4 · ${status}</span></span>
     </div>
     ${questionLinks(m,true)}
     <div class="prep-links">${button(m,cardLabel())}${button('start'+m,action)}</div>
    </div>`;
   }).join('')}</div>`;
 }
 function results(){
  const ranked=modules.map(score).sort((a,b)=>a.right-b.right);
  const complete=ranked.filter(s=>s.count===4);
  const weak=complete.filter(s=>s.right<4&&s.right===complete[0].right);
  return `<h2>${t('复习顺序（按答对数从少到多）','Review order (fewest correct first)')}</h2>
   <p>${weak.length?t('最弱模块（已完成）','Weakest completed modules')+' · '+weak.map(s=>name(s.m)).join(' / '):
    complete.length===6?t('全部已掌握','All mastered'):t('完成模块后可比较薄弱项。','Finish modules to compare weak areas.')}</p>
   ${missed().length?button('retry',t('只重做错题（含不确定）','Retry mistakes and unsure answers'),true):''}
   ${ranked.map(({m,right,count,status})=>`<article class="prep-result">
    <div><strong>${name(m)} · ${right} / 4</strong>
     <span class="topic-focus">${status} · ${t('已作答','Answered')} ${count} / 4</span></div>
    ${questionLinks(m)}${button(m,cardLabel())}
   </article>`).join('')}`;
 }
 function quiz(id){
  const q=bank.get(id),opts=options(q),m=id[0],index=quick.indexOf(q);
  const retrying=!route[1]&&retry.length>0;
  const a=retrying&&pending?undefined:answers[id];
  const last=retrying?retry.length===1:id[1]==='4';
  const nextLabel=!last?t('下一题','Next question'):retrying||all.every(answered)?resultsLabel():mapLabel();
  const verdict=a===3?opts[3]:correct(id)?t('正确','Correct'):t('答错','Incorrect');
  const reason=feedback[id]?.[a]?.[+en];
  const picker=retrying?'':`<div class="prep-steps prep-four" role="group" aria-label="${t('选择题目','Go to question')}">
    ${ids(m).map(item=>`<button data-prep="${item}" class="${answered(item)?'answered':''}" ${item===id?'aria-current="step"':''}
     aria-label="${t('第 '+item[1]+' 题','Question '+item[1])} · ${answered(item)?t('已作答','Answered'):t('未作答','Not answered')}">${item[1]}</button>`).join('')}</div>`;
  const optionsOrFeedback=a===undefined?choices(q):
   `<div class="prep-feedback" role="status"><strong>${verdict}</strong>
    <p>${t('你的选择','Your choice')} · ${opts[a]}<br>${t('正确答案','Correct answer')} · ${opts[q[4]]}</p>
    <p>${reason?`<span class="prep-reason">${reason}</span> `:''}${q[5+Number(en)]}</p></div>`;
  return `<a class="course-back" href="#g10/overview">← ${mapLabel()}</a>
   <div class="course-section-title"><h1>${name(m)}</h1><span class="course-count">${retrying?t('剩余错题 ','Retry · ')+retry.length:
    id[1]+' / 4 · '+(+id[1]<3?t('基础','Basics'):t('综合','Application'))}</span></div>
   ${picker}
   <div class="check-card prep-question" data-question-id="${id}">
    <h2>${q[1+Number(en)]}</h2>
    ${index>=0?`<div class="prep-task">${questionDiagram(index)}${optionsOrFeedback}</div>`:optionsOrFeedback}
    <div class="check-actions">
     ${a===undefined?'':button('next',nextLabel,true)}
     ${a===undefined||nextLabel!==resultsLabel()?button('results',resultsLabel()):''}
     ${a===undefined||nextLabel!==mapLabel()?button('map',mapLabel()):''}
    </div>
   </div>`;
 }
 function retryStep(){
  return route[1]==='review'?quick.findIndex((_,i)=>String(i+1)===route[2]):-1;
 }
 function quickView(){
  if(retryStep()>=0)return question(retryStep(),true);
  if(route[1]==='review'||(!route[1]&&step===end)){
   const right=quick.filter(([id])=>correct(id)).length;
   return `<a class="course-back" href="#g10/overview">← ${mapLabel()}</a><h1>${t('自测回顾','Quiz review')}</h1>
    <p class="course-sub">${quickCount()} / ${end} ${t('已作答','answered')} · ${right} ${t('题正确','correct')}</p>
    <div class="check-card">${quickResults()}</div>`;
  }
  if(!quick[step]||page!=='quick')step=resumeIndex();
  return question(step);
 }
 function view(){
  const active=current();
  const body=active==='map'?mapView():active==='quick'?quickView():active==='results'?
   `<a class="course-back" href="#g10/overview">← ${mapLabel()}</a><h1>${t('全部成绩','All results')}</h1>
    <p class="course-sub">${progress()}</p><div class="check-card">${results()}<div class="check-actions">${button('map',mapLabel())}</div></div>`:
    modules.includes(active)?lesson(active):quiz(active);
  reviewed=-1;
  return `<section class="prep course-study" lang="${en?'en':'zh-CN'}">${body}
   <details class="prep-privacy" ${save?'':'open'}><summary>${ic('SlidersHorizontal',17)}${t('进度设置','Progress settings')}</summary>
   ${button('save',save?t('关闭本机保存并移除已存记录','Stop saving and remove saved progress'):t('当前不保存，开启本机保存','Saving off · Enable local saving'))}
   ${button('clear',t('清除记录','Clear progress'))}</details>
   ${damaged?`<p role="status">${t('原记录无法读取，已暂停保存。重新开启保存会覆盖原记录。','Unable to read saved progress. Saving is paused. Enabling it will replace the old record.')}</p>`:
     warning?`<p role="status">${t('无法访问本机记录，请检查浏览器设置。','Cannot access local records. Check browser settings.')}</p>`:''}</section>`;
 }
 function resumeIndex(){
  const pending=quick.findIndex(q=>!(q[0] in answers));
  return pending>=0?pending:Math.max(0,quick.findIndex(q=>answers[q[0]]!==q[4]));
 }
 function handle(d){
  const action=d.prep;
  // The site language switch reloads the document. Keep private attempts in memory.
  if(d.do==='language'&&(!save||en!==isEnglish)){en=!en;render();return true}
  if(!action)return false;
  if(action==='clear'&&(damaged||Object.keys(answers).length)&&window.confirm&&!window.confirm(t('清除分班考的练习记录？','Clear your placement practice answers?')))return true;
  if(action==='save'&&damaged&&window.confirm&&!window.confirm(t('用当前答案替换无法读取的旧记录？','Replace unreadable progress with your current answers?')))return true;
  if(action==='save'&&save&&Object.keys(answers).length&&window.confirm&&!window.confirm(t('移除本机保存的分班考记录？','Remove the saved placement answers from this browser?')))return true;
  let destination='g10';
  if(action==='clear'){
   answers={};step=-1;page='map';retry=[];pending=false;
  }else if(action==='save')save=!save;
  else{
   // Deep links select a view without discarding a student's saved retry queue.
   // Once they start working there, keep that view as their new resume point.
   if(route[1]){
    page=current();retry=[];pending=false;
    if(route[1]==='review')step=end;
   }
   if(action==='resume'||action==='review'){
    page='quick';retry=[];pending=false;
    step=action==='review'?end:resumeIndex();
   }else if(page==='quick'){
    if(action==='results')step=end;
    else if(/^a[0-3]$/.test(action)){
     if(retryStep()>=0){
      reviewed=retryStep();
      answers[quick[reviewed][0]]=Number(action[1]);
      destination='g10/review';
     }else{
      const wasComplete=quickCount()===end;
      answers[quick[step][0]]=Number(action[1]);
      // Include skipped items after a jump to the last question.
      if(wasComplete)step++;
      else if(quickCount()===end)step=end;
      else{
       const next=quick.findIndex(([id],i)=>i>step&&!answered(id));
       step=next>=0?next:resumeIndex();
      }
     }
    }else if(quick[action])step=Number(action);
   }else if(/^a[0-3]$/.test(action)){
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
    if(action==='retry'){retry=missed();page=retry[0]||'results';pending=retry.length>0}
    else if(action.startsWith('start')){
     const list=ids(action.slice(5));
     page=list.find(id=>!answered(id))||list[0];
    }else page=action;
   }
  }
  try{
   if(action==='clear'||(action==='save'&&!save))localStorage.removeItem(key);
   else if(save)localStorage.setItem(key,JSON.stringify({page,step,answers,retry,pending}));
   if(save||action==='clear'||action==='save'){warning=false;damaged=false}
  }catch{save=false;warning=true}
  if(route[1]&&action!=='save')location.hash=destination;
  else render();
  return true;
 }
 return {view,handle,links,title,searchRows,english:()=>en};
})();
