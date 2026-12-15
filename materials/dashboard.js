// One parameterized problem per course topic. n is an integer from 2 to 12.
function variation(i,n){
 const rows=[
 [`Walk ${3*n} m east and ${n} m west. By how much does distance exceed displacement magnitude?`,2*n,'m',`(${3*n}+${n}) − (${3*n}−${n}) = ${2*n}`],
 [`A cart accelerates uniformly from −${n} to +${2*n} m/s in 6 s. Find total distance.`,5*n,'m',`The cart reverses at 2 s. Add triangle areas of ${n} m and ${4*n} m.`],
 [`Velocity rises linearly from −${n} to ${3*n} m/s in 4 s, then stays constant for 2 s. Find displacement.`,10*n,'m','Δx = 4(v₀+v₁)/2 + 2v₁'],
 [`A boat moves at 5 m/s relative to water flowing at 3 m/s. Find the time to cross ${8*n} m directly opposite the start.`,2*n,'s','The transverse speed is √(25−9) = 4 m/s. Divide width by speed.'],
 [`A ball leaves a cliff horizontally at ${n} m/s, 45 m above the ground. Find range without drag.`,3*n,'m','t = √(2h/g) = 3 s. R = vt.'],
 [`Masses of 1 kg and 3 kg lie at x = 0 and x = ${4*n} m. Find the center-of-mass coordinate.`,3*n,'m','xCM = (m₁x₁+m₂x₂)/(m₁+m₂)'],
 [`A ${n} kg box slides on a floor while a rope pulls upward with a vertical component of ${2*n} N. Find the normal force.`,8*n,'N','N = mg − Fᵧ'],
 [`On a level track, a 2 kg cart accelerates at ${n} m/s² solely due to a 4 kg cart. Find the horizontal acceleration magnitude of the second cart if the interaction is its only horizontal force.`,n/2,'m/s²','Equal interaction forces give m₁a₁ = m₂a₂ in magnitude.'],
 [`A puck moving at ${n} m/s coasts for 4 s with zero net force. Find its displacement magnitude.`,4*n,'m','a = 0, so Δx = vt.'],
 [`A 2 kg cart pulls a 3 kg cart by a taut, horizontal, massless, inextensible cord on a frictionless track. A ${5*n} N horizontal force acts on the first cart. Find tension.`,3*n,'N','a = F/(2+3), then T = 3a.'],
 [`Surface gravity on a planet is ${4*n} m/s². Find field strength one planetary radius above its surface.`,n,'m/s²','g scales as 1/r². The center distance doubles.'],
 [`A ${n} kg box rests on a horizontal surface with μₛ = 0.4. Find the largest horizontal pull before slipping.`,4*n,'N','Fmax = μₛmg'],
 [`An ideal spring stretches 5 cm under a ${n} N load. Find the force magnitude at an extension of 8 cm within the elastic range.`,1.6*n,'N','F₂ = F₁x₂/x₁'],
 [`A ${n} kg mass travels at 6 m/s around a circle of radius 3 m. Find net inward force.`,12*n,'N','Fᵣ = mv²/r'],
 [`A 2 kg cart speeds up from ${n} to ${2*n} m/s. Find its kinetic energy gain.`,3*n*n,'J','ΔK = m(vf²−vi²)/2'],
 [`A force along the direction of motion increases linearly with position from ${n} N to ${3*n} N over 5 m. Find work.`,10*n,'J','W = (F₁+F₂)d/2'],
 [`A 200 N/m spring is compressed ${n} cm. Find stored energy in joules.`,n*n/100,'J','U = kx²/2, with x in meters.'],
 [`Treat a 2 kg sled as a particle. It starts at rest and descends ${n} m vertically, losing ${4*n} J to friction. Find final speed.`,4*Math.sqrt(n),'m/s','v = √[2(mgh−Eₗₒₛₜ)/m]'],
 [`A hoist lifts a ${n} kg load vertically at a constant speed of 2 m/s with 80% efficiency. Find input power.`,25*n,'W','Pin = mgv/0.8'],
 [`Two carts carry momenta ${3*n} east and ${4*n} north in kg·m/s. Find total momentum magnitude.`,5*n,'kg·m/s','p = √(pₓ²+pᵧ²)'],
 [`A 0.5 kg ball moving along the x axis rebounds from +${n} to −${2*n} m/s. Find the signed impulse.`,-1.5*n,'N·s','J = m(vf−vi)'],
 [`Two initially stationary masses of 2 kg and 5 kg push apart on frictionless ice. The 2 kg mass moves east at ${n} m/s. Find the signed velocity of the 5 kg mass, east positive.`,-.4*n,'m/s','0 = 2v₁ + 5v₂'],
 [`A 2 kg cart at ${n} m/s sticks to an identical stationary cart on a frictionless track. Find kinetic energy lost.`,n*n/2,'J','Common speed is v/2. Subtract final kinetic energy from initial.'],
 [`Angular velocity increases uniformly from −${n} to +${3*n} rad/s over 4 s. Find signed angular displacement.`,4*n,'rad','Δθ = (ω₀+ωf)t/2'],
 [`A wheel spins at ${n} rad/s. Find the radial acceleration at 0.40 m from the axis.`,.4*n*n,'m/s²','aᵣ = rω²'],
 [`A ${2*n} N force acts 30° to a 0.5 m wrench at its end. Find torque magnitude.`,n/2,'N·m','τ = rF sin θ'],
 [`A uniform slender rod of length L = 2.0 m and mass M = ${3*n} kg rotates about an axis perpendicular to the rod through one end. Its rotational inertia about a parallel axis through the midpoint is I_cm = ML²/12. Use I = I_cm + Md² to find the rotational inertia about the end.`,4*n,'kg·m²',`The axis separation is L/2 = 1 m. I_cm = ${n} kg·m². Add Md² = ${3*n} kg·m² to obtain I_end.`],
 [`A ${n} kg load hangs 1.5 m left of a pivot. What mass balances it 2 m to the right on a light beam?`,.75*n,'kg','m₁gℓ₁ = m₂gℓ₂'],
 [`A wheel on a fixed axle with rotational inertia 0.5 kg·m² experiences a tangential force of ${5*n} N at radius 0.2 m and a 1 N·m opposing torque. Find angular acceleration magnitude.`,2*(n-1),'rad/s²','α = (FR − τres)/I'],
 [`A uniform solid disk of mass M = 4.0 kg and radius R = 0.50 m spins at ${n} rad/s about a fixed axis perpendicular to its face through its center. Given I_cm = MR²/2 about this axis, find the rotational kinetic energy.`,n*n/4,'J',`I_cm = 4(0.50)²/2 = 0.50 kg·m². Substitute into K = I_cm ω²/2 = (0.50)(${n})²/2 J.`],
 [`Net torque falls linearly from ${2*n} N·m to zero through 3 rad. Find rotational work.`,3*n,'J','Work equals triangular area under τ versus θ.'],
 [`Initial angular momentum is −${n} kg·m²/s. Apply a positive torque of ${n} N·m for 3 s. Find final angular momentum.`,2*n,'kg·m²/s','Lf = Li + τΔt'],
 [`A skater spins at ${n} rad/s and reduces inertia to 40% of its original value. Find final angular speed without external torque.`,2.5*n,'rad/s','ωf = Iiωi/If'],
 [`A wheel of radius 0.25 m rolls without slipping at angular speed ${2*n} rad/s. Find the speed of its top point relative to the road.`,n,'m/s','vtop = 2Rω'],
 [`One circular orbit has period ${n} h. Find the period at four times the radius around the same planet.`,8*n,'h','T₂/T₁ = (r₂/r₁)^(3/2)'],
 [`A simple harmonic oscillator has angular frequency ${n} rad/s. Find signed acceleration at +0.10 m.`,-.1*n*n,'m/s²','a = −ω²x'],
 [`A spring oscillator completes 10 cycles in ${10*n} s. Its mass quadruples at fixed stiffness. Find the new period.`,2*n,'s','T = total time/10. The period scales as √m.'],
 [`An ideal simple harmonic oscillator starts at +${n} cm from rest with period 4 s. Find signed velocity at 1 s in cm/s.`,-n*Math.PI/2,'cm/s','At T/4 the velocity is −2πA/T.'],
 [`A spring oscillator has total energy ${4*n} J. Find kinetic energy at half amplitude.`,3*n,'J','U/E = (x/A)² = 1/4. K = E−U.'],
 [`A sample of mass ${25*n} g occupies 25 cm³. Find density in SI units.`,1000*n,'kg/m³','Divide mass by volume and multiply g/cm³ by 1000.'],
 [`A tank contains ${n} m of oil of density 800 kg/m³ above 2 m of water. Find gauge pressure at the bottom in kPa.`,8*n+20,'kPa','Add ρgh for each layer, then divide Pa by 1000.'],
 [`A rigid body of volume ${n} L and density 600 kg/m³ is held fully underwater. Find the downward holding force.`,4*n,'N','F = (ρwater−ρbody)gV, where 1 L = 0.001 m³.'],
 [`Water enters a horizontal ideal pipe at ${n} m/s. Its area halves. Find the pressure drop in kPa.`,1.5*n*n,'kPa','v₂ = 2v₁ by continuity. ΔP = ρ(v₂²−v₁²)/2.']
 ];
 return rows[i];
}
// Runs inside the localized app scope. No network requests or student identifiers.
const study = (()=>{
 const t=trLevel, title=t('Student dashboard','学习中心'), storage='wlsa-study-v1',day=86400000;
 const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=()=>dateKey(new Date()), dateLabel=ms=>ms?new Date(ms).toLocaleString(isEnglish?'en-GB':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):t('Imported','历史导入');
 const kinds=['MCQ','Medium',t('Variant','变式'),'Easy','Hard Extension','FRQ'];
 const topicIndex=q=>T.findIndex(x=>x.ref===q.ref);
 let log,volatile=false;
 try{log=JSON.parse(localStorage.getItem(storage)||'null')}catch{volatile=true}
 const saveLog=()=>{try{localStorage.setItem(storage,JSON.stringify(log))}catch{volatile=true}};
 if(!log){
  log={events:[],seconds:{}};
  for(const q of Q)if(state.answers[q.id])log.events.push({i:topicIndex(q),key:q.id,k:0,ok:!wrong(q),at:0,answer:state.answers[q.id]});
  for(const q of F)if(state.fr.includes(q.id))log.events.push({i:topicIndex(q),key:q.id,k:5,ok:null,at:0});
  saveLog()
 }
 window.addEventListener('storage',e=>{if(e.key===storage&&e.newValue&&!volatile)log=JSON.parse(e.newValue)});
 let start=Date.now(),last=start,active=0;
 function tick(){
  const now=Date.now(),dt=Math.min(20,Math.floor((now-start)/1000));
  if(dt>0&&now-last<=90000&&!document.hidden&&document.hasFocus()){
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
  tick();log.events.push({i,key,k,ok,answer,at:Date.now(),seconds:active});active=0;saveLog()
 };
 const auto=e=>e.k<3, pct=events=>events.length?Math.round(100*events.filter(e=>e.ok).length/events.length):null;
 const percent=x=>x==null?'—':x+'%';
 function mistakes(){
  const items=new Map();
  for(const e of log.events){
   if(e.ok===null)continue;
   const prev=items.get(e.key);
   if(!e.ok)items.set(e.key,{...e,stage:0,due:0});
   else if(prev&&e.at>=prev.due){
    const stage=prev.stage+1;
    if(stage>3)items.delete(e.key);
    else items.set(e.key,{...e,stage,due:e.at+[0,1,3,7][stage]*day})
   }
  }
  return [...items.values()].sort((a,b)=>a.due-b.due)
 }
 const routeFor=e=>e.k===0||e.k===5?e.key:e.k===2?'drill/t'+(e.i+1)+'/'+e.key.split('-')[2]:'levels/t'+(e.i+1)+'/'+({1:1,3:0,4:2}[e.k]);
 function trend(graded){
  const recent=graded.filter(e=>e.at).slice(-50);
  const points=recent.map((e,i)=>[12+396*i/Math.max(1,recent.length-1),100-.88*pct(recent.slice(Math.max(0,i-9),i+1))]);
  return `<section class="paper"><h2>${t('Accuracy trend','正确率趋势')}</h2><small>${t('Up to 50 recent graded attempts. Each point shows accuracy over the last 10 attempts so far, or fewer at the start. Imported results excluded.','最近 50 次自动判分，每个点统计图内截至该题的最近 10 次，不足按实际次数计算。历史导入不计入趋势。')}</small>${points.length?`<svg viewBox="0 0 462 118" role="img" aria-label="${percent(pct(recent.slice(-10)))}"><path d="M12 12H408 M12 56H408 M12 100H408" stroke="#dce4f2"/><g fill="#45618a" font-size="11"><text x="416" y="16">100%</text><text x="416" y="60">50%</text><text x="416" y="104">0%</text></g><polyline points="${points.join(' ')}" stroke="#2259ef" stroke-width="2.5" fill="none"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#2259ef"/>`).join('')}</svg><b>${t('Latest','最近')} · ${percent(pct(recent.slice(-10)))}</b>`:anchor('practice',t('Start practice','开始练习'))}</section>`
 }
 const anchor=(url,s)=>`<a class="studyLink" href="#${url}">${s} →</a>`;
 function nextVariant(i,exclude){
  const seen=log.events.filter(e=>e.k===2&&e.i===i).map(e=>+e.key.split('-')[2]);
  let n=2+Math.floor(Math.random()*11);
  for(let j=0;j<11&&(n===exclude||seen.slice(-5).includes(n));j++)n=2+(n-1)%11;
  return 'drill/t'+(i+1)+'/'+n
 }
 function links(i,exclude){
  const match=Q.filter(q=>q.ref===T[i].ref&&q.id!==exclude).sort((a,b)=>Number(answered(a))-Number(answered(b)))[0];
  return `<div class="studyLinks">${anchor(nextVariant(i,exclude),t('New variant','换数练习'))}${match?anchor(match.id,t('Related MCQ','同考点选择题')+' '+match.id.slice(1)):anchor('levels/'+T[i].id+'/1','Medium')}${anchor(T[i].id,t('Review','回顾考点'))}</div>`
 }
 function drill(){
  const i=T.findIndex(x=>x.id===route[1]),n=Number(route[2]);
  if(i<0||!Number.isInteger(n)||n<2||n>12)return dashboard();
  const [ask,result,u,reason]=variation(i,n);
  return `<section class="paper pathBox study"><a href="#dashboard">← ${title}</a><h1>${T[i].ref} · ${T[i].name}</h1>
  <div class="rung r1"><b>${t('Locally generated · numerical practice','本地生成 · 数值变式')}</b><p lang="en">${ask}</p><small>g = 10 m/s² · ρ(water) = 1000 kg/m³ · ±1%</small>
  <form data-variant="${i}" data-n="${n}"><input aria-label="${t('Numerical answer','数值答案')}" type="number" required step="any"> ${u}<button type="submit">${t('Check','核对答案')}</button><output aria-live="polite"></output></form>
  <details><summary>${t('Show reasoning','查看解析')}</summary><p>${reason} · <b>${Number(result.toPrecision(5))} ${u}</b></p></details></div>${links(i,n)}</section>`
 }
 document.addEventListener('submit',e=>{
  let f=e.target;if(!f.matches('[data-variant],[data-grade]'))return;
  e.preventDefault();const v=f.hasAttribute('data-variant'),i=+(v?f.dataset.variant:f.dataset.grade),n=+f.dataset.n;
  const value=f.querySelector('input').valueAsNumber,expected=v?variation(i,n)[1]:Number(paths.data[i][4]);
  if(!Number.isFinite(value)||f.dataset.previous===String(value))return;
  f.dataset.previous=String(value);
  let ok=Math.abs(value-expected)<=Math.abs(expected)*.01;
  record(i,v?'v-'+i+'-'+n:'medium-'+i,v?2:1,ok,value);
  f.querySelector('output').textContent=ok?t('Correct (±1%)','正确（±1%）'):t('Check your signs and units.','请检查正负号和单位。');
  if(!v&&!f.parentElement.querySelector('.studyLinks'))f.insertAdjacentHTML('afterend',links(i));
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-rate],[data-report]');if(!b)return;
  if(b.hasAttribute('data-report'))return report();
  const [i,k,ok]=b.dataset.rate.split('-').map(Number);
  record(i,'self-'+i+'-'+k,k,!!ok);
  b.parentElement.innerHTML=t('Self-check saved','自评已记录')+links(i)
 });
 function stats(){
  const graded=log.events.filter(auto);
  return T.map((x,i)=>{const a=graded.filter(e=>e.i===i);return {i,x,a,score:pct(a),recent:pct(a.slice(-5))}})
 }
 function radar(){
  const point=(j,v)=>[130+Math.sin(j*Math.PI/4)*v,115-Math.cos(j*Math.PI/4)*v];
  const poly=r=>U.map((u,j)=>point(j,r(u))).join(' ');
  return `<svg role="img" aria-label="${t('Unit mastery','单元掌握度')}" viewBox="0 0 260 230">${[20,40,60,80].map(r=>`<polygon fill="none" stroke="#ccd9ef" points="${poly(()=>r)}"/>`).join('')}${U.map((u,j)=>`<path stroke="#d9e4f6" d="M130 115L${point(j,80)}"/><text text-anchor="middle" x="${point(j,100)[0]}" y="${point(j,100)[1]+4}" font-size="12" fill="#274276">U${j+1}</text>`).join('')}<polygon stroke-width="2.5" stroke="#205ce0" fill="#3976ff40" points="${poly(u=>80*count(u)/u.topics.length)}"/></svg>`
 }
 const resultText=e=>e.ok===null?t('Checked','已自查'):e.ok?t('Correct','正确'):t('Review','需复习');
 function dashboard(){
  tick();
  const s=stats(),all=log.events,graded=all.filter(auto),queue=mistakes(),due=queue.filter(e=>e.due<=Date.now());
  const weak=s.filter(z=>z.recent!==null&&z.recent<80).sort((a,b)=>a.recent-b.recent||b.a.length-a.a.length).slice(0,4);
  const focus=due[0]?.i??weak[0]?.i??s.find(z=>!z.a.length)?.i??0;
  const cal=Array.from({length:35},(_,j)=>{let d=new Date();d.setDate(d.getDate()-34+j);let key=dateKey(d),num=all.filter(e=>e.at&&dateKey(new Date(e.at))===key).length;return {key,num,sec:log.seconds[key]||0}});
  const duration=sec=>Math.floor(sec/60)+' min '+sec%60+' s';
  const card=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
  return `<div class="study"><div class="line"><h1>${title}</h1><button class="btn quiet" data-report>↓ ${t('Export CSV','导出报告')}</button></div>
  <p>${volatile||temporary?t('Storage unavailable. Changes may not persist.','存储不可用，当前记录可能无法保存。'):t('Private to this browser. Imported answers have no date or time.','仅保存在本浏览器。历史导入记录没有日期和用时。')}</p>
  <div class="studyNums">${card(t('Graded attempts','自动判分次数'),graded.length)}${card(t('Accuracy','累计正确率'),percent(pct(graded)))}${card(t('Mastered','已掌握'),state.done.length+' / 43')}${card(t('Due now','待复习'),due.length)}</div>
  <section class="studyFocus"><b>${t('Up next','下一步')} · ${T[focus].ref}</b><h2>${T[focus].name}</h2>
  ${due.length?anchor(routeFor(due[0]),t('Retry due item','复习到期题')):''}${links(focus,due[0]?.key)}</section>
  <div class="studyGrid"><section class="paper"><h2>${t('Unit mastery','单元掌握度')}</h2><small>${t('Based on topics marked mastered','按手动标记掌握的考点比例计算')}</small>${radar()}
  ${U.map(u=>`<a class="studyRow" href="#${u.id}"><span>U${u.n} · ${u.name}</span><b>${count(u)}/${u.topics.length}</b></a>`).join('')}</section>
  <section class="paper"><h2>${t('Study calendar','学习日历')}</h2><small>${t('Last 35 days · darker means more attempts','近 35 天 · 颜色越深表示练习次数越多')}</small>
  <div class="studyCal">${cal.map(d=>`<button title="${d.key} · ${d.num} · ${duration(d.sec)}" data-day="${d.key}" style="--shade:${d.num>5?4:d.num>2?3:d.num?2:d.sec?1:0}">${d.key.slice(-2)}</button>`).join('')}</div>
  <p id="daily">${today()} · ${cal[34].num} ${t('attempts','次作答')} · ${duration(cal[34].sec)}</p>
  <small>${t('Estimated active time, paused after 90 s of inactivity. Select a day for details.','估算前台活跃时间，静置 90 秒后暂停。点日期查看详情。')}</small>
  <h2>${t('Practice mix','练习分布')}</h2>
  ${kinds.map((l,k)=>{let a=all.filter(e=>e.k===k);return `<div class="studyRow"><span>${l}</span><b>${a.length} · ${k<3?percent(pct(a)):t('Self-check','自查')}</b></div>`}).join('')}
  </section></div>${trend(graded)}
  <section class="paper"><h2>${t('Focus areas','薄弱点推荐')}</h2><small>${t('Below 80% over the last five graded attempts per topic, or all available if fewer.','每个考点最近 5 次自动判分正确率低于 80%，不足 5 次按已有记录计算。')}</small>
  ${weak.map(z=>`<h3>${z.x.ref} · ${z.x.name} · ${z.recent}%</h3>${links(z.i,z.a.at(-1)?.key)}`).join('')||t('No flagged topics yet.','暂无标记的薄弱考点。')}</section>
  <section class="paper"><h2>${t('Topic accuracy','考点正确率')}</h2><small>${t('MCQ, Medium and variants, including retries. Dash means no data. Select a topic to practice.','统计选择题、Medium 和变式，含重试。横线表示未练习。点击考点进入练习。')}</small>
  ${U.map(u=>`<div class="studyHeat"><b>U${u.n}</b>${s.filter(z=>unit(z.x)===u).map(z=>`<a href="#levels/${z.x.id}/1" title="${z.x.name}" style="background:${z.score===null?'#eef2f7':z.score<60?'#ffdfd4':z.score<80?'#ffefbd':'#bceedd'}">${z.x.ref}<strong>${percent(z.score)}</strong></a>`).join('')}</div>`).join('')}</section>
  <section class="paper"><h2>${t('Spaced review','错题与间隔复习')}</h2><small>${t('Correct an error, then revisit after 1, 3 and 7 days. Early attempts do not advance the schedule.','订正后依次间隔 1、3、7 天复习，提前答对不跳级。选择题请点击重新作答。')}</small>
  ${queue.map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${kinds[e.k]} · ${T[e.i].name}</span><b>${e.due<=Date.now()?t('Due','待复习'):dateKey(new Date(e.due))} →</b></a>`).join('')||'<p>'+t('No reviews pending.','暂无待复习题。')+'</p>'}</section>
  <section class="paper"><h2>${t('Practice history','答题历史')}</h2><small>${t('Latest 30 entries · export for full history. Time estimates cover active time since navigation or the last answer.','最近 30 条，导出可查看全部。用时估算从进入页面或上次提交开始。')}</small>
  ${all.slice(-30).reverse().map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${T[e.i].ref} · ${kinds[e.k]} · ${T[e.i].name}<small>${dateLabel(e.at)} · ${e.at?duration(e.seconds||0):'—'}</small></span><b>${resultText(e)}</b></a>`).join('')||anchor('practice',t('Start practice','开始练习'))}</section></div>`
 }
 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-day]');if(b)$('#daily').textContent=b.title.replace(' · '+b.title.split(' · ')[1]+' · ',' · '+b.title.split(' · ')[1]+t(' attempts',' 次作答')+' · ')
 });
 function report(){
  const rows=[['WLSA AP Physics 1',today()],['Topic','Name','Attempts','Accuracy','Mastered'],...stats().map(z=>[z.x.ref,z.x.name,z.a.length,percent(z.score),done(z.x)]),[],['Date','Active seconds'],...Object.entries(log.seconds),[],['Local time','Topic','Type','Item','Response','Result','Active seconds'],...log.events.map(e=>[e.at?new Date(e.at).toLocaleString():'Imported',T[e.i].ref,kinds[e.k],e.key,e.answer??'',resultText(e),e.seconds??''])];
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='AP1-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 return {title,dashboard,drill,record,links,topicIndex,mistakes,stats}
})();

nav.dashboard=study.title;

