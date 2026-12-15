const trLevel=(en,zh)=>isEnglish?en:zh;
const levels=['Easy','Medium','Hard Extension'];
function scaleLab(i){
 const [x,y,formula,k]=paths.data[i][10];
 return `<section class="scaler"><strong>${trLevel('Explore the relationship','互动探究')} · ${formula}</strong><p>${trLevel('Scale the input while keeping other parameters fixed. Compare positive magnitudes with their initial values.','保持其余参数不变，拖动滑块，比较两个量的大小相对初始值的倍数。')}</p>
 <label>${x} <input type="range" data-scale="${k}" min=".5" max="2" value="1" step=".05"><output>1.00 ×</output></label>
 <label>${y} <meter min="0" max="4" value="1"></meter><output>1.00 ×</output></label></section>`
}
document.addEventListener('input',e=>{
 const r=e.target;if(!r.matches('[data-scale]'))return;
 const box=r.closest('.scaler'),outs=box.querySelectorAll('output'),y=r.value**Number(r.dataset.scale);
 outs[0].textContent=Number(r.value).toFixed(2)+' ×';outs[1].textContent=y.toFixed(2)+' ×';box.querySelector('meter').value=y
});
const paperTopics = {
 "AAPT PhysicsBowl · 2024 · Div. 1 · Q1–2": [
  "共用速度–时间图",
  "Shared velocity–time graph"
 ],
 "BPhO · 2024 · Round 1 · Section 1 · Q1(a)": [
  "落石的分段运动",
  "Stages of a falling stone’s motion"
 ],
 "AAPT PhysicsBowl · 2019 · Div. 1 & 2 · Q38": [
  "电梯加速度记录",
  "Elevator accelerometer trace"
 ],
 "AAPT PhysicsBowl · 2022 · Div. 1 & 2 · Q37": [
  "两车制动与反应时间",
  "Braking and reaction time"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 & 2 · Q39": [
  "平抛与斜面相交",
  "Horizontal launch onto an incline"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 & 2 · Q24": [
  "杆上两物体的质心",
  "Center of mass of two connected masses"
 ],
 "BPhO · 2025 · Round 1 · Section 1 · Q1(b)": [
  "绕树绳索的张力",
  "Tension in a rope around a tree"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 · Q5": [
  "落石与地球的相互作用",
  "Interaction between Earth and a falling rock"
 ],
 "AAPT PhysicsBowl · 2025 · Div. 1 & 2 · Q15": [
  "风扇小车与位置图像选项",
  "Fan cart and position–time graph choices"
 ],
 "BPhO · 2023 · Round 1 · Section 1 · Q1(b)": [
  "汽车牵引拖车",
  "Car towing a caravan"
 ],
 "AAPT PhysicsBowl · 2024 · Div. 2 · Q45": [
  "月球轨道",
  "Lunar orbit"
 ],
 "AAPT PhysicsBowl · 2019 · Div. 2 · Q43": [
  "叠放箱子的摩擦力",
  "Friction between stacked boxes"
 ],
 "AAPT PhysicsBowl · 2019 · Div. 1 & 2 · Q12": [
  "旋转圆盘上的弹簧",
  "Spring on a rotating disk"
 ],
 "BPhO · 2024 · Round 1 · Section 1 · Q1(d)": [
  "悬挂物体的受力分析",
  "Forces on a suspended mass"
 ],
 "AAPT PhysicsBowl · 2025 · Div. 1 & 2 · Q21": [
  "平动动能与动量",
  "Translational kinetic energy and momentum"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 & 2 · Q38": [
  "粗糙斜面上的功",
  "Work on a rough incline"
 ],
 "BPhO · 2025 · Round 1 · Section 1 · Q1(k)(i)": [
  "碗内弹簧的弹性势能 · 图 5",
  "Spring energy in a bowl · Fig. 5"
 ],
 "BPhO · 2023 · Round 1 · Section 1 · Q1(a)": [
  "滑雪者的能量变化",
  "Energy changes on a ski slope"
 ],
 "AAPT PhysicsBowl · 2022 · Div. 1 & 2 · Q29": [
  "骑行功率计",
  "Cycling power meter"
 ],
 "AAPT PhysicsBowl · 2025 · Div. 2 · Q44": [
  "平面内的动量",
  "Momentum in two dimensions"
 ],
 "AAPT PhysicsBowl · 2023 · Div. 1 & 2 · Q29": [
  "粒子撞击秤盘",
  "Particles striking a balance pan"
 ],
 "AAPT PhysicsBowl · 2021 · Div. 1 & 2 · Q38": [
  "人从船上跳离",
  "Jumping from a boat"
 ],
 "AAPT PhysicsBowl · 2025 · Div. 1 & 2 · Q18": [
  "一维弹性碰撞",
  "Head-on elastic collision"
 ],
 "AAPT PhysicsBowl · 2019 · Div. 1 & 2 · Q30": [
  "自行车轮的转动",
  "Rotating bicycle wheel"
 ],
 "AAPT PhysicsBowl · 2022 · Div. 1 & 2 · Q22": [
  "圆周运动的运动学",
  "Kinematics of circular motion"
 ],
 "BPhO · 2024 · Round 1 · Section 1 · Q1(e)": [
  "L 形杠杆的力矩",
  "Torques on an L-shaped lever"
 ],
 "AAPT PhysicsBowl · 2021 · Div. 1 & 2 · Q33": [
  "悬挂点不同的两根杆",
  "Two sticks with different pivots"
 ],
 "BPhO · 2023 · Round 1 · Section 1 · Q1(k)": [
  "铰接杆的平衡",
  "Equilibrium of a hinged rod"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 2 · Q42": [
  "绕线与转动",
  "Unwinding string and rotation"
 ],
 "AAPT PhysicsBowl · 2024 · Div. 2 · Q47": [
  "直升机旋翼",
  "Helicopter rotor blades"
 ],
 "AAPT PhysicsBowl · 2018 · Div. 1 & 2 · Q33": [
  "传动轴的力矩与功",
  "Torque and work on a driveshaft"
 ],
 "AAPT PhysicsBowl · 2023 · Div. 2 · Q46": [
  "斜向力与车轮转动",
  "Angled force on a wheel"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 & 2 · Q40": [
  "小球粘在摆杆上",
  "Ball sticking to a pendulum rod"
 ],
 "AAPT PhysicsBowl · 2024 · Div. 1 & 2 · Q23": [
  "圆盘与球的滚动",
  "Rolling disk and sphere"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 1 & 2 · Q19": [
  "椭圆轨道的远日点与近日点",
  "Aphelion and perihelion"
 ],
 "BPhO · 2025 · Round 1 · Section 1 · Q1(r)": [
  "沿导轨滑动的杆 · 图 7",
  "Rod sliding on rails · Fig. 7"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 2 · Q44": [
  "月球上的弹簧振子与单摆",
  "Spring oscillator and pendulum on the Moon"
 ],
 "AAPT PhysicsBowl · 2018 · Div. 1 & 2 · Q39": [
  "从运动方程分析简谐运动",
  "Interpreting an oscillation equation"
 ],
 "AAPT PhysicsBowl · 2022 · Div. 1 · Q10": [
  "弹簧的最大作用力",
  "Maximum spring force"
 ],
 "BPhO · 2024 · Round 1 · Section 1 · Q1(o)": [
  "密度不均匀的圆锥",
  "Cone with a density gradient"
 ],
 "AAPT PhysicsBowl · 2025 · Div. 1 & 2 · Q28": [
  "电梯中的漂浮物",
  "Floating block in an elevator"
 ],
 "BPhO · 2023 · Round 1 · Section 1 · Q1(s)": [
  "浮力、滑轮与弹簧",
  "Buoyancy, pulley and spring"
 ],
 "AAPT PhysicsBowl · 2026 · Div. 2 · Q49": [
  "变截面水平管道",
  "Horizontal pipe with a constriction"
 ]
};
function paperReader(cite,p,paper,ms,link){
 const [zh,en]=paperTopics[cite]||[cite,cite];
 const target=paper+'#page='+p;
 const pageLabel=trLevel('PDF page '+p,'PDF 第 '+p+' 页');
 return `<div class="paperReader">
 <p class="citation">${cite} · ${pageLabel}</p>
 <h3>${trLevel(en,zh)}</h3>
 <div class="sourceLinks">${link(target,trLevel('Open original PDF','新窗口打开原卷'))}</div>
 <p class="paperHelp">${trLevel('Read the numbered question and any shared material on the original page. If the preview is blank or opens at the cover, open the PDF and go to page '+p+'.','请按上方题号作答，注意共用题干和图表。若预览空白或停在封面，请打开原卷并跳至第 '+p+' 页。')}</p>
 <iframe loading="lazy" title="${cite} · ${pageLabel}" referrerpolicy="no-referrer" src="${target}&view=FitH&pagemode=none"></iframe>
 <div class="sourceLinks">${link(ms,trLevel('Official solutions','官方解答'))}</div></div>`
}
function ladder(i,selected=-1){
 const [model,easy,ea,med,answer,u,work,[key,cite,p],extra,solution]=paths.data[i], [paper,ms]=paths.refs[key];
 const reveal=s=>`<details><summary>${trLevel('Show reasoning','查看解析')}</summary><p lang="en">${s}</p></details>`;
 const link=(href,title)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
 const rate=k=>`<div class="studyLinks"><button type="button" data-rate="${i}-${k}-1">${trLevel('Self-check · understood','自评 · 已理解')}</button><button type="button" data-rate="${i}-${k}-0">${trLevel('Needs review','需要复习')}</button></div>`;
 const panels=[
 `<p lang="en">${easy}</p>${reveal(ea)}${rate(3)}`,
 `<p lang="en">${med}</p><form data-grade="${i}"><input required type="number" step="any" aria-label="${trLevel('Numerical answer','数值答案')}"> ${u}<button type="submit">${trLevel('Check','核对')}</button><output aria-live="polite"></output></form>${reveal(work+' <b>'+answer+' '+u+'</b>')}`,
 `${paperReader(cite,p,paper,ms,link)}<details class="bonus"><summary>${trLevel('Optional follow-up · original practice','选做 · 本站原创追问')}</summary><p lang="en">${extra}</p>${reveal(solution)}</details>${rate(4)}`];
 return `<div class="ladder">${levels.map((name,j)=>`<details class="rung r${j}" ${j===selected?'open':''}><summary>${name} <small>${[trLevel('Concept check','概念确认'),'AP-style · '+trLevel('Original','原创'),cite.split(' · ')[0]][j]}</small></summary>${panels[j]}</details>`).join('')}</div>`
}
function pathDirectory(topics,route){
 const i=Math.max(0,topics.findIndex(t=>t.id===route[1])),t=topics[i],level=Number(route[2]||0);
 return `<div class="paper pathBox"><a href="#practice">← ${trLevel('Practice','题型训练')}</a><h1>${trLevel('Practice by level','分层练习')}</h1><select aria-label="Topic" id="pathTopic">${topics.map((v,j)=>`<option value="${v.id}" ${i===j?'selected':''}>${v.ref} · ${v.name}</option>`).join('')}</select><div class="actions">${levels.map((l,j)=>`<a class="btn ${j===level?'blue':'quiet'}" href="#levels/${t.id}/${j}">${l}</a>`).join('')}</div><h2>${t.ref} · ${t.name}</h2>${ladder(i,level)}<div class="actions"><a class="btn quiet" href="#${t.id}">${trLevel('Review concept','复习考点')}</a>${topics[i+1]?`<a class="btn blue" href="#levels/${topics[i+1].id}/${level}">${trLevel('Next topic','下一考点')} →</a>`:''}</div></div>`
}
document.addEventListener('change',e=>{if(e.target.id==='pathTopic')location.hash='levels/'+e.target.value+'/'+(location.hash.split('/')[2]||0)});
function modelSketch(t){
 const i=Number(t.id.slice(1)),blue='#235acf',ink='#233959',orange='#bd580e';
 const path=(d,c=ink)=>`<path d="${d}" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" fill="none"/>`,
 dot=(x,y,r=6,c=blue)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 label=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${ink}" font-size="14">${s}</text>`,
 box=(x,y,s)=>`<rect x="${x-25}" y="${y-15}" width="50" height="30" rx="4" fill="#dae7ff" stroke="${blue}"/>`+label(x,y+5,s),
 wheel=(x,y,r)=>dot(x,y,r,ink)+dot(x,y,r-3,'white')+dot(x,y,4),
 axis=path('M40 15V135 M28 100H335')+label(320,117,'t (s)'),
 ramp=path('M25 122H155L330 35'),
 spring=path('M215 106h12l6 -10 10 20 10 -20 10 20 10 -20 10 20 8 -10h22 M313 83V122',blue);
 const sketches={
 2:axis+path('M40 100L160 28L320 124',blue)+label(90,19,'v (m/s)')+label(160,116,'3')+label(280,116,'6')+label(324,140,'7')+label(26,32,'6')+label(20,128,'−2'),
 3:path('M20 20H340 M20 125H340')+path('M104 125V20H183L175 15 M183 20L175 25',blue)+path('M104 125L183 20',orange)+label(65,76,'120 m')+label(144,14,'3 m/s')+label(186,82,'5 m/s')+label(263,60,'N ↑')+label(266,90,'E →'),
 5:wheel(180,43,34)+path('M146 43V114 M214 43V85')+box(146,114,'3 kg')+box(214,85,'2 kg')+label(91,122,'a ↓')+label(273,90,'a ↑'),
 6:wheel(165,74,65)+dot(230,74,8)+path('M220 74H176l8 -5 M176 74l8 5',orange)+path('M230 65V15l-5 8 M230 15l5 8',blue)+label(254,36,'v')+label(198,95,'fₛ')+label(129,60,'50 m'),
 8:path('M40 12V137 M24 98H337')+path('M40 98L205 26 M205 125H315',blue)+label(90,17,'F (N)')+label(23,30,'8')+label(20,131,'−3')+label(205,113,'3')+label(315,113,'5')+label(305,90,'x (m)'),
 9:path('M12 122H340')+path('M90 123H180',orange)+box(55,106,'1 kg')+spring+label(133,141,'2 m')+label(256,70,'200 N/m')+label(78,76,'4 m/s →'),
 11:axis.replaceAll('100','34').replace('117','27')+path('M40 34L170 122L300 34',blue)+label(80,22,'F (N)')+label(20,127,'−50')+label(303,51,'0.10'),
 12:ramp+box(48,106,'m')+box(122,106,'2m')+label(48,74,'v →')+path('M328 45V122',orange)+label(342,88,'h'),
 14:wheel(160,55,43)+path('M203 55V121 M160 55H203')+label(180,48,'R')+box(203,120,'m')+label(254,124,'a ↓')+label(140,77,'I'),
 15:path('M49 45H310',blue)+dot(49,45)+dot(180,45)+path('M180 45V117l-5 -7 M180 117l5 -7',orange)+label(180,136,'Mg')+label(114,35,'L/2')+label(49,68,'O'),
 17:path('M14 48L148 118H14Z M195 48L329 118H195Z')+wheel(61,47,22)+dot(242,47,22,blue)+dot(242,47,3,'white')+label(34,98,'h')+label(215,98,'h')+label(91,139,'I = MR²')+label(268,139,'I = MR²/2'),
 18:wheel(157,74,66)+path('M157 74H203',blue)+dot(203,74,8,orange)+label(180,66,'r')+label(155,110,'ω ↺')+label(246,77,'m ⊗'),
 20:path('M33 32H150 M95 32V126 M95 32L121 122')+dot(121,122,8)+label(123,78,'ℓ')+path('M194 16V122H330 M194 122L309 28',blue)+label(173,29,'T²')+label(322,140,'ℓ')+label(270,98,'4π²/g'),
 21:path('M28 120H332 M180 13V130')+path('M47 26Q180 214 313 26',blue)+path('M47 26H313 M246.5 26V120',orange)+label(92,17,'E')+label(313,139,'A')+label(47,139,'−A')+label(247,139,'A/2')+label(297,78,'U(x)'),
 23:path('M55 13V132H305V13')+path('M55 48H305',blue)+box(180,88,'ρ < ρw'.replace('<','&lt;'))+path('M180 73V15l-5 8 M180 15l5 8',blue)+path('M166 103V126l-5 -7 M166 126l5 -7 M196 103V119l-5 -7 M196 119l5 -7',orange)+label(203,28,'Fʙ')+label(142,120,'mg')+label(212,120,'F'),
 24:path('M35 15V125H165V80 M165 73V15 M25 125H340')+path('M35 26H165 M165 76Q234 76 303 125',blue)+label(22,72,'H')+label(181,105,'y')+label(240,141,'R')+label(195,64,'v →')
 };
 return sketches[i]?`<svg class="sketch" role="img" aria-label="${t.name}" viewBox="0 0 360 150">${sketches[i]}</svg>`:''
}

