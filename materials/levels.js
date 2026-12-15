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
function ladder(i,selected=-1){
 const [model,easy,ea,med,answer,u,work,[key,cite,p],extra,solution]=paths.data[i], [paper,ms]=paths.refs[key];
 const reveal=s=>`<details><summary>${trLevel('Show reasoning','查看解析')}</summary><p lang="en">${s}</p></details>`;
 const link=(href,title)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
 const panels=[
 `<p lang="en">${easy}</p>${reveal(ea)}`,
 `<p lang="en">${med}</p><form data-grade="${i}"><input required type="number" step="any" aria-label="${trLevel('Numerical answer','数值答案')}"> ${u}<button type="submit">${trLevel('Check','核对')}</button><output aria-live="polite"></output></form>${reveal(work+' <b>'+answer+' '+u+'</b>')}`,
 `<p class="citation">${cite}</p><div class="sourceLinks">${link(paper+'#page='+p,trLevel('Original paper','官方原卷'))}${link(ms,trLevel('Official solutions','官方解答'))}</div><p>${trLevel('Attempt the cited problem first. Then try this original extension.','请先打开上方原卷完成指定题目，再尝试以下本站原创追问。')}</p><p lang="en">${extra}</p>${reveal(solution)}`];
 return `<div class="ladder">${levels.map((name,j)=>`<details class="rung r${j}" ${j===selected?'open':''}><summary>${name} <small>${[trLevel('Concept check','概念确认'),'AP-style · '+trLevel('Original','原创'),cite.split(' · ')[0]][j]}</small></summary>${panels[j]}</details>`).join('')}</div>`
}
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.matches('[data-grade]'))return;e.preventDefault();
 const expected=Number(paths.data[f.dataset.grade][4]);
 f.querySelector('output').textContent=Math.abs(f.querySelector('input').valueAsNumber-expected)<=Math.abs(expected)*.01?trLevel('Correct (±1%)','正确（±1%）'):trLevel('Try again. Check signs and units.','请检查正负号和单位后重试。')
});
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
 17:path('M25 30L320 124H25Z')+wheel(100,30,22)+dot(200,62,22,blue)+dot(200,62,3,'white')+label(21,86,'h')+label(98,103,'MR²')+label(223,31,'MR²/2'),
 18:wheel(157,74,66)+path('M157 74H203',blue)+dot(203,74,8,orange)+label(180,66,'r')+label(155,110,'ω ↺')+label(246,77,'m ⊗'),
 20:path('M33 32H150 M95 32V126 M95 32L121 122')+dot(121,122,8)+label(123,78,'ℓ')+path('M194 16V122H330 M194 122L309 28',blue)+label(173,29,'T²')+label(322,140,'ℓ')+label(270,98,'4π²/g'),
 21:path('M28 120H332 M180 13V130')+path('M47 26Q180 214 313 26',blue)+path('M47 26H313 M246.5 26V120',orange)+label(92,17,'E')+label(313,139,'A')+label(47,139,'−A')+label(247,139,'A/2')+label(297,78,'U(x)'),
 23:path('M55 13V132H305V13')+path('M55 48H305',blue)+box(180,88,'ρ < ρw'.replace('<','&lt;'))+path('M180 73V15l-5 8 M180 15l5 8',blue)+path('M166 103V126l-5 -7 M166 126l5 -7 M196 103V119l-5 -7 M196 119l5 -7',orange)+label(203,28,'Fʙ')+label(142,120,'mg')+label(212,120,'F'),
 24:path('M35 15V125H165V80 M165 73V15 M25 125H340')+path('M35 26H165 M165 76Q234 76 303 125',blue)+label(22,72,'H')+label(181,105,'y')+label(240,141,'R')+label(195,64,'v →')
 };
 return sketches[i]?`<svg class="sketch" role="img" aria-label="${t.name}" viewBox="0 0 360 150">${sketches[i]}</svg>`:''
}
