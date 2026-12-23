/* Idealized smooth, frictionless billiard balls. All coordinates and velocities in SI units. */
const momentumPhysics=(()=>{
 const W=3,H=1.65,R=.10,dt=1/240;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const totals=balls=>{
  const p=balls.map(b=>({x:b.m*b.vx,y:b.m*b.vy}));
  return {p,x:p.reduce((s,v)=>s+v.x,0),y:p.reduce((s,v)=>s+v.y,0),ke:balls.reduce((s,b)=>s+.5*b.m*(b.vx*b.vx+b.vy*b.vy),0)};
 };
 const create=({m1=.17,m2=.17,speed=2,angle=0,e=1}={})=>{
  const a=angle*Math.PI/180;
  return {balls:[{x:.55,y:H/2,m:m1,vx:speed*Math.cos(a),vy:speed*Math.sin(a)},{x:2.05,y:H/2,m:m2,vx:0,vy:0}],e,time:0,event:null,ended:false};
 };
 function collide(balls,e){
  const [a,b]=balls,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d<1e-12)return null;
  const nx=dx/d,ny=dy/d, closing=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
  if(closing<=1e-10)return null;
  const before=totals(balls),j=(1+e)*closing/(1/a.m+1/b.m);
  a.vx-=j*nx/a.m;a.vy-=j*ny/a.m;b.vx+=j*nx/b.m;b.vy+=j*ny/b.m;
  return {before,after:totals(balls),j};
 }
 function step(s,h=dt){
  if(s.ended)return null;
  const [a,b]=s.balls;
  // Continuous time of impact: solve |relative position + relative velocity*t| = 2R.
  let wall=Infinity;
  for(const q of s.balls){
   if(q.vx>0)wall=Math.min(wall,(W-R-q.x)/q.vx);
   if(q.vx<0)wall=Math.min(wall,(R-q.x)/q.vx);
   if(q.vy>0)wall=Math.min(wall,(H-R-q.y)/q.vy);
   if(q.vy<0)wall=Math.min(wall,(R-q.y)/q.vy);
  }
  const rx=b.x-a.x,ry=b.y-a.y,vx=b.vx-a.vx,vy=b.vy-a.vy;
  const aa=vx*vx+vy*vy,bb=rx*vx+ry*vy,cc=rx*rx+ry*ry-4*R*R,disc=bb*bb-aa*cc;
  let hit=Infinity;
  if(aa>1e-12&&bb< -1e-10&&disc>=0)hit=Math.max(0,(-bb-Math.sqrt(disc))/aa);
  const move=t=>{s.balls.forEach(q=>{q.x+=q.vx*t;q.y+=q.vy*t});s.time+=t};
  if(hit<=h&&hit<=wall){
   move(hit);const event=collide(s.balls,s.e);
   if(event){s.event=event;return 'collision'}
  }
  if(wall<=h){move(clamp(wall,0,h));s.ended=true;return 'boundary'}
  move(h);return null;
 }
 return {W,H,R,dt,create,step,collide,totals,clamp};
})();

const momentumLab=(()=>{
 const P=momentumPhysics,t=trLevel, defaults={m1:.17,m2:.17,speed:2,angle:0,e:1};
 const fmt=(n,d=2)=>(Math.abs(n)<.5*10**-d?0:n).toFixed(d);
 const icon=(name)=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+({play:'M7 4l13 8-13 8z',pause:'M8 5v14M16 5v14',step:'M5 5l10 7-10 7zM19 5v14',reset:'M3 12a9 9 0 1 0 3-6.5L3 8M3 3v5h5',expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',close:'M6 6l12 12M18 6L6 18'}[name])+'"/></svg>';
 const control=(key,label,body,min='',extra='')=>'<button type="button" data-ml-action="'+key+'" aria-label="'+label+'" title="'+label+'" '+extra+'>'+body+'</button>';
 const slider=(key,label,min,max,step,value,unit)=>'<label class="ml-range"><span>'+label+'<output data-ml-val="'+key+'">'+fmt(value,2)+' '+unit+'</output></span><input type="range" data-ml-param="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
 const preset=(id,label)=>'<button type="button" data-ml-preset="'+id+'">'+label+'</button>';
 function html(){
  return `<section class="momentum-lab" aria-label="${t('Momentum laboratory','动量实验室')}">
   <div class="ml-heading"><div><h2>${t('Momentum laboratory','动量实验室')}</h2><p>${t('Explore collisions on a frictionless billiard table.','在无摩擦台球桌上探究碰撞。')}</p></div><span class="ml-law">∑<b>p</b><sub>i</sub> = ∑<b>p</b><sub>f</sub></span></div>
   <div class="ml-body">
    <div class="ml-visual">
     <div class="ml-tools"><div class="ml-buttons">
      ${control('play',t('Launch or pause','击球或暂停'),icon('play'))}
      ${control('step',t('Advance 1/60 s','前进 1/60 秒'),icon('step'))}
      ${control('speed',t('Playback speed','播放速度'),'1×')}
      ${control('reset',t('Reset experiment','重置实验'),icon('reset'))}
      ${control('expand',t('Expand experiment','展开实验'),icon('expand'))}
      </div><span class="ml-timer">t = <output data-ml-time>0.00</output> s</span></div>
     <div class="ml-table-wrap">
      <svg class="ml-table" viewBox="0 0 624 354" role="img" aria-label="${t('Two billiard balls on a table, showing momentum vectors','两颗台球及其动量矢量')}">
       <defs>
        <linearGradient id="ml-felt" x2="0" y2="1"><stop stop-color="#286a5f"/><stop offset="1" stop-color="#12493f"/></linearGradient>
        <linearGradient id="ml-rail" x2="0" y2="1"><stop stop-color="#213d49"/><stop offset="1" stop-color="#102b38"/></linearGradient>
        <radialGradient id="ml-white" cx="32%" cy="26%" r="72%"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f7f4e8"/><stop offset="1" stop-color="#b9c5c9"/></radialGradient>
        <radialGradient id="ml-red" cx="32%" cy="26%" r="72%"><stop stop-color="#fcb4a5"/><stop offset=".42" stop-color="#eb6154"/><stop offset="1" stop-color="#9b271f"/></radialGradient>
        <pattern id="ml-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#cae6db" stroke-opacity=".13" stroke-width="1"/></pattern>
        <marker id="ml-arrow-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4 0 8z" fill="#aee5ff"/></marker>
        <marker id="ml-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4 0 8z" fill="#ffb0a5"/></marker>
       </defs>
       <rect width="624" height="354" rx="17" fill="url(#ml-rail)"/>
       <rect x="12" y="12" width="600" height="330" rx="8" fill="url(#ml-felt)" stroke="#497e71" stroke-width="2"/>
       <rect x="12" y="12" width="600" height="330" rx="8" fill="url(#ml-grid)"/>
       <path d="M12 177H612M312 12V342" stroke="#d8f4e8" stroke-opacity=".18" stroke-dasharray="5 7"/>
       <g fill="#a3bdbf">${[112,212,312,412,512].map(x=>'<circle cx="'+x+'" cy="6" r="2"/><circle cx="'+x+'" cy="348" r="2"/>').join('')}</g>
       <g data-ml-drawing></g>
      </svg>
      <button type="button" class="ml-cue" aria-label="${t('Cue ball: drag backward to aim and release, or press Enter to launch','母球：向后拖动瞄准并松开击球，或按回车击球')}"></button>
     </div>
     <div class="ml-status"><span data-ml-status aria-live="polite">${t('Drag the cue ball backward, then release.','向后拉动母球并松开。')}</span><span class="ml-axis">+x → &nbsp; +y ↓</span></div>
     <div class="ml-live"><div><i class="ml-dot a"></i><span>${t('Cue ball','母球')}</span><b data-ml-live="0">—</b></div><div><i class="ml-dot b"></i><span>${t('Object ball','目标球')}</span><b data-ml-live="1">—</b></div><div><span>${t('System momentum','系统动量')}</span><b data-ml-total>—</b></div></div>
    </div>
    <aside class="ml-settings">
     <div class="ml-presets">${preset('equal',t('Equal mass','等质量'))}${preset('heavy',t('Heavy target','重目标球'))}${preset('oblique',t('Glancing','非正碰'))}${preset('inelastic',t('Inelastic','非弹性'))}</div>
     ${slider('m1',t('Cue mass','母球质量'),.10,.50,.01,.17,'kg')}
     ${slider('m2',t('Target mass','目标球质量'),.10,.50,.01,.17,'kg')}
     ${slider('speed',t('Launch speed','初速度'),.5,4,.05,2,'m/s')}
     ${slider('angle',t('Aim angle','瞄准角度'),-25,25,.5,0,'°')}
     ${slider('e',t('Restitution (e)','恢复系数 (e)'),0,1,.05,1,'')}
     <div class="ml-options"><label><input type="checkbox" data-ml-vectors checked> ${t('Momentum vectors','动量矢量')}</label><label><input type="checkbox" data-ml-pause checked> ${t('Pause at collision','碰撞时暂停')}</label></div>
    </aside>
   </div>
   <div class="ml-analysis">
    <div class="ml-results-heading"><h3>${t('Collision analysis','碰撞分析')}</h3><strong data-ml-result>${t('Awaiting collision','等待碰撞')}</strong></div>
    <div class="ml-analysis-grid"><div class="ml-vector-compare" data-ml-compare></div><div class="ml-ledger"><table><thead><tr><th>${t('System','系统')}</th><th>${t('Before','碰撞前')}</th><th>${t('After','碰撞后')}</th></tr></thead><tbody>
    <tr><th>p<sub>x</sub> (kg·m/s)</th><td data-ml-before="x">—</td><td data-ml-after="x">—</td></tr>
    <tr><th>p<sub>y</sub> (kg·m/s)</th><td data-ml-before="y">—</td><td data-ml-after="y">—</td></tr>
    <tr><th>K (J)</th><td data-ml-before="ke">—</td><td data-ml-after="ke">—</td></tr>
    </tbody></table><p data-ml-energy>${t('Momentum is conserved in both axes; kinetic energy may change.','两个方向的动量均守恒；动能可以改变。')}</p></div></div>
   </div>
   <p class="ml-note">${t('Ideal model: no friction or spin. The experiment stops before any cushion impact; the two-ball collision is isolated.','理想模型：忽略摩擦与转动。实验在撞击桌边前结束；两球碰撞视为孤立过程。')}</p>
  </section>`;
 }
 let dispose=()=>{};
 function mount(root){
  dispose();if(!root)return;
  let config={...defaults},s=P.create(config),running=false,launched=false,ratio=1,raf=0,last=0,acc=0,drag=null,dialog=null,anchor=null;
  const $=sel=>root.querySelector(sel),$$=sel=>[...root.querySelectorAll(sel)];
  const svg=$('.ml-table'),drawing=$('[data-ml-drawing]'),cue=$('.ml-cue'),play=$('[data-ml-action=play]');
  const coords=b=>[12+200*b.x,12+200*b.y];
  const msg=(text)=>{$('[data-ml-status]').textContent=text};
  const setPlaying=on=>{running=on;play.innerHTML=icon(on?'pause':'play');play.setAttribute('aria-label',on?t('Pause','暂停'):t('Launch or resume','击球或继续'));play.title=play.getAttribute('aria-label');};
  const init=()=>{setPlaying(false);s=P.create(config);launched=false;drag=null;acc=0;last=0;msg(t('Drag the cue ball backward, then release.','向后拉动母球并松开。'));render();};
  const sync=()=>{$$('[data-ml-param]').forEach(el=>{let k=el.dataset.mlParam;el.value=config[k];$('[data-ml-val='+k+']').textContent=fmt(config[k],k==='angle'?1:2)+({m1:' kg',m2:' kg',speed:' m/s',angle:'°',e:''}[k])});};
  function vectors(x,y,v,idx,scale=115){
   const len=Math.hypot(v.x,v.y)*scale;
   if(len<1)return '';
   const color=idx===0?'#aee5ff':'#ffb0a5',mark=idx===0?'a':'b', dx=v.x*scale,dy=v.y*scale;
   return `<line x1="${x}" y1="${y}" x2="${x+dx}" y2="${y+dy}" stroke="${color}" stroke-width="3" marker-end="url(#ml-arrow-${mark})" stroke-linecap="round"/><text x="${x+dx*.72}" y="${y+dy*.72-10}" fill="${color}" font-size="14" font-weight="700">p${idx+1}</text>`;
  }
  const compare=(event)=>{
   const stages=event?[event.before,event.after]:[P.totals(s.balls),null];
   const max=Math.max(.1,...stages.filter(Boolean).flatMap(q=>[Math.hypot(q.x,q.y),...q.p.map(v=>Math.hypot(v.x,v.y))]));
   const scale=57/max;
   $('[data-ml-compare]').innerHTML=stages.map((q,i)=>{
    let content='';
    if(q){
     let x=76,y=64;
     q.p.forEach((v,j)=>{const dx=v.x*scale,dy=v.y*scale; if(Math.hypot(dx,dy)<.5)return;
      const color=j===0?'#337fbb':'#df6659',ex=x+dx,ey=y+dy;
      const angle=Math.atan2(dy,dx),l=Math.min(6,Math.hypot(dx,dy)/2),px=ex-l*Math.cos(angle),py=ey-l*Math.sin(angle);
      content+=`<path d="M${x} ${y}L${ex} ${ey}" stroke="${color}" stroke-width="3" fill="none"/><path d="M${ex} ${ey}L${px+3*Math.sin(angle)} ${py-3*Math.cos(angle)}L${px-3*Math.sin(angle)} ${py+3*Math.cos(angle)}Z" fill="${color}"/>`;x=ex;y=ey;
     });
     content+=`<line x1="76" y1="64" x2="${x}" y2="${y}" stroke="#116b55" stroke-dasharray="3 3" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#116b55"/>`;
    }
    return `<div><span>${i?t('After','碰撞后'):t('Before','碰撞前')}</span><svg viewBox="0 0 152 128" role="img" aria-label="${t('Head-to-tail momentum sum','动量矢量首尾相接求和')}"><path d="M9 64H143M76 8V120" stroke="#c5d5d4" stroke-dasharray="3 3"/>${content||'<circle cx="76" cy="64" r="2" fill="#b7cacc"/>'}</svg></div>`;
   }).join('')+`<p><i></i> ${t('Resultant momentum (same scale)','合动量（同一比例尺）')}</p>`;
  };
  function render(){
   const total=P.totals(s.balls),e=s.event;let scene='';
   const a=s.balls[0],[ax,ay]=coords(a);
   if(!launched){
    const speed=Math.hypot(a.vx,a.vy),dx=a.vx/speed,dy=a.vy/speed;
    scene+=`<line x1="${ax}" y1="${ay}" x2="${ax+dx*260}" y2="${ay+dy*260}" stroke="#f4fbdd" opacity=".65" stroke-dasharray="5 6" stroke-width="2"/>`;
    const back=drag?Math.min(100,20+Math.hypot(drag.dx,drag.dy)):32;
    scene+=`<line x1="${ax-dx*back}" y1="${ay-dy*back}" x2="${ax-dx*(back+82)}" y2="${ay-dy*(back+82)}" stroke="#d5bb8c" stroke-width="7" stroke-linecap="round"/><line x1="${ax-dx*back}" y1="${ay-dy*back}" x2="${ax-dx*(back+16)}" y2="${ay-dy*(back+16)}" stroke="#e8e3cc" stroke-width="7" stroke-linecap="round"/>`;
   }
   s.balls.forEach((b,i)=>{const [x,y]=coords(b);scene+=`<ellipse cx="${x+3}" cy="${y+8}" rx="20" ry="18" fill="#05251f" opacity=".34"/><circle cx="${x}" cy="${y}" r="20" fill="url(#ml-${i?'red':'white'})" stroke="${i?'#bf5145':'#f4efdd'}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="8" fill="${i?'#fff4e4':'#183b39'}" opacity=".94"/><text x="${x}" y="${y+3.6}" text-anchor="middle" font-size="11" font-weight="700" fill="${i?'#98362c':'#fff'}">${i+1}</text>`;});
   if($('[data-ml-vectors]').checked)s.balls.forEach((b,i)=>{const [x,y]=coords(b);scene+=vectors(x,y,total.p[i],i,100/Math.max(.34,config.m1*config.speed))});
   drawing.innerHTML=scene;
   const sw=svg.getBoundingClientRect(),wr=svg.parentElement.getBoundingClientRect();
   cue.style.left=(sw.left-wr.left+ax/624*sw.width)+'px';cue.style.top=(sw.top-wr.top+ay/354*sw.height)+'px';
   cue.disabled=launched;cue.hidden=launched;
   $('[data-ml-time]').textContent=fmt(s.time);
   s.balls.forEach((b,i)=>{$('[data-ml-live="'+i+'"]').textContent='v = '+fmt(Math.hypot(b.vx,b.vy))+' m/s · |p| = '+fmt(Math.hypot(total.p[i].x,total.p[i].y),3)+' kg·m/s'});
   $('[data-ml-total]').textContent='('+fmt(total.x,3)+', '+fmt(total.y,3)+') kg·m/s';
   const before=e?e.before:total,after=e?e.after:null;
   ['x','y','ke'].forEach(k=>{$('[data-ml-before="'+k+'"]').textContent=fmt(before[k],3);$('[data-ml-after="'+k+'"]').textContent=after?fmt(after[k],3):'—';});
   $('[data-ml-result]').textContent=e?t('Momentum conserved','动量守恒'):t('Awaiting collision','等待碰撞');
   $('[data-ml-result]').classList.toggle('verified',!!e);
   $('[data-ml-energy]').textContent=e?(t('Kinetic energy change: ','动能变化：')+fmt(e.after.ke-e.before.ke,3)+' J · '+(Math.abs(e.after.ke-e.before.ke)<1e-9?t('Elastic','弹性碰撞'):t('Inelastic','非弹性碰撞'))):t('Momentum is conserved in both axes; kinetic energy may change.','两个方向的动量均守恒；动能可以改变。');
   compare(e);
  }
  function start(){if(s.ended){init()}launched=true;setPlaying(true);msg(t('Experiment running','实验进行中'));last=0;render();}
  function advance(){
   const outcome=P.step(s);
   if(outcome==='collision'){msg(t('Collision captured — compare before and after.','已记录碰撞：比较碰撞前后。'));if($('[data-ml-pause]').checked)setPlaying(false);}
   if(outcome==='boundary'){msg(s.event?t('Stopped before cushion contact.','撞击桌边前已停止。'):t('Missed the target — reset and adjust the aim.','未击中目标球：重置并调整瞄准。'));setPlaying(false);}
  }
  function tick(now){
   if(!root.isConnected)return;
   if(running){if(last)acc+=Math.min(.05,(now-last)/1000)*ratio;while(acc>=P.dt&&running){advance();acc-=P.dt}render();}
   last=now;raf=requestAnimationFrame(tick);
  }
  function closeDialog(){if(!dialog)return;const d=dialog;dialog=null;if(anchor?.isConnected)anchor.replaceWith(root);d.remove();anchor=null;$('[data-ml-action=expand]').innerHTML=icon('expand');render();}
  function expand(){
   if(dialog){closeDialog();return;}
   anchor=document.createComment('momentum-lab');root.before(anchor);
   dialog=document.createElement('dialog');dialog.className='ml-expanded';document.body.appendChild(dialog);dialog.appendChild(root);
   dialog.addEventListener('cancel',ev=>{ev.preventDefault();closeDialog()});
   dialog.showModal();$('[data-ml-action=expand]').innerHTML=icon('close');render();
  }
  root.addEventListener('click',ev=>{
   const btn=ev.target.closest('button');if(!btn)return;
   const action=btn.dataset.mlAction,pr=btn.dataset.mlPreset;
   if(pr){config={...defaults,...({equal:{},heavy:{m2:.40},oblique:{angle:5},inelastic:{e:.35}}[pr])};sync();init();return}
   if(action==='play'){if(running){setPlaying(false);msg(t('Paused','已暂停'));}else start()}
   if(action==='step'){setPlaying(false);if(s.ended)init();launched=true;for(let i=0;i<4;i++){const previous=s.event;advance();if(s.ended||s.event!==previous&&$('[data-ml-pause]').checked)break}render();}
   if(action==='reset')init();
   if(action==='speed'){ratio=ratio===1?.25:ratio===.25?.5:1;btn.textContent=ratio+'×';}
   if(action==='expand')expand();
  });
  root.addEventListener('input',ev=>{const key=ev.target.dataset.mlParam;if(key){config[key]=Number(ev.target.value);sync();init()}else render()});
  cue.addEventListener('pointerdown',ev=>{if(launched)return;ev.preventDefault();cue.setPointerCapture(ev.pointerId);drag={x:ev.clientX,y:ev.clientY,dx:0,dy:0};});
  cue.addEventListener('pointermove',ev=>{if(!drag)return;drag.dx=ev.clientX-drag.x;drag.dy=ev.clientY-drag.y;if(Math.hypot(drag.dx,drag.dy)<5)return;
   const w=svg.getBoundingClientRect().width;
   config.speed=Math.round(P.clamp(Math.hypot(drag.dx,drag.dy)/w*16,.5,4)*20)/20;
   config.angle=Math.round(P.clamp(Math.atan2(-drag.dy,Math.max(1,-drag.dx))*180/Math.PI,-25,25)*2)/2;
   s=P.create(config);sync();render();
  });
  cue.addEventListener('pointerup',()=>{if(drag){const moved=Math.hypot(drag.dx,drag.dy)>5;drag=null;if(moved)start();else render()}});
  cue.addEventListener('pointercancel',()=>{drag=null;render()});
  cue.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();start()}});
  const ro=new ResizeObserver(()=>render());ro.observe(svg);render();raf=requestAnimationFrame(tick);
  dispose=()=>{cancelAnimationFrame(raf);ro.disconnect();if(dialog){dialog.remove();anchor?.remove();dialog=null}dispose=()=>{}};
 }
 return {html,mount};
})();
