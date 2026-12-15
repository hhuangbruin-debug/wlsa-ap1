'use strict';
const B='#2563eb',O='#da6b10',R='#d33953',G='#078268',A='#566c8d',L='#c0d1ea',I='#17325d';
const line=(x,y,u,v,c=A,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`;
const path=(d,c=B,w=3,fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
const dot=(x,y,r,c=B,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const box=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const tx=(x,y,t,c=I,s=17,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${s}" font-weight="550" font-family="Inter,sans-serif">${t}</text>`;
function ar(x,y,a,b,c=B,w=3){
 let t=Math.atan2(b-y,a-x),r=Math.min(10,Math.hypot(b-y,a-x)*.45),dx=Math.cos(t)*r,dy=Math.sin(t)*r;
 return line(x,y,a-dx*.7,b-dy*.7,c,w)+path(`M${a},${b} l${-dx+.45*dy},${-dy-.45*dx} l${-.9*dy},${.9*dx} Z`,c,1,c)
}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),num=(n,d=2)=>String(+n.toFixed(d)).replace('-','−');
const fig=(body,label)=>`<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><defs><radialGradient id="sphere" cx=".32" cy=".24" r=".73"><stop stop-color="#effbff"/><stop offset=".23" stop-color="#73b8ff"/><stop offset=".75" stop-color="#2466e2"/><stop offset="1" stop-color="#103c99"/></radialGradient></defs>${body}</svg>`;
const ball=(x,y,r)=>dot(x,y,r,'url(#sphere)');
const labs=[
 [[['初速','m/s',10,26,1,20],['抛射角','°',15,75,1,30]],'起落等高，g = 10 m/s²，忽略空气阻力。虚线是同一初速下 45° 的轨迹。试着比较 30° 和 60°。',([v,d],p)=>{
 let t=d*Math.PI/180,g=10,h=v*v*Math.sin(t)**2/(2*g),r=v*v*Math.sin(2*t)/g,T=2*v*Math.sin(t)/g,s=6.4,x=48+r*s,y=218-h*s,u=v*v/g*s,X=48+r*s*p,Y=218-4*h*s*p*(1-p),vx=v*Math.cos(t),vy=v*Math.sin(t)*(1-2*p);
 let a=seq(7,i=>line(48+64*i,16,48+64*i,218,'#dce7f8',1)+tx(48+64*i,241,10*i,A,15))+seq(3,i=>line(48,218-64*(i+1),530,218-64*(i+1),'#dce7f8',1)+tx(25,223-64*(i+1),10*(i+1),A,15));
 a+=ar(48,218,541,218,A,2)+ar(48,218,48,8,A,2)+tx(84,19,'y (m)',A)+tx(520,241,'x (m)',A)+path(`M48 218 Q${48+u/2} ${218-u/2} ${48+u} 218`,'#94add4',2.5,'none','6 6')+path(`M48,218 Q${(x+48)/2},${218-2*h*s} ${x},218`)+line((x+48)/2,218,(x+48)/2,y,B,1.5,'4 6')+dot(x,218,4);
 if(vy>=0||Y-vy*2.1<217)a+=ar(X,Y,X+vx*2.1,Y-vy*2.1,O);
 else a+=ar(X-vx*2.1,Y+vy*2.1,X,Y,O);
 return [a+ball(X,Y,8),[['最高点',num(h)+' m'],['水平射程',num(r)+' m'],['飞行时间',num(T)+' s']],3.6]
 }],
 [[['斜面角','°',8,55,1,30],['动摩擦因数','',0,.75,.05,.2]],'质量为 2 kg，g = 10 m/s²，物块正向下滑动。沿下坡方向取正，加速度为负表示减速。箭头仅示意方向。',([d,m])=>{
 let t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t),n=20*c,f=n*m,acc=10*(s-m*c),x=267+28*s,y=129+28*c;
 let x1=x-Math.min(125,82/s)*c,x2=x+Math.min(174,117/s)*c,y1=y+(x-x1)*s/c,y2=y-(x2-x)*s/c;
 let a=path(`M${x1},${y1} L${x2},${y2} L${x2},${y1}Z`,'#91cdbc',2,'#cfeee7')+line(x1,y1,x2,y2,G,3)+`<g transform="translate(267 129) rotate(${-d})">${box(-39,-28,78,56,'#62cead',6)}</g>`+ar(267,129,267,215,R)+tx(267,238,'mg',R)+ar(267,129,267-91*s,129-91*c,B)+tx(267-108*s,134-109*c,'N',B);
 if(m>0)a+=ar(267,129,267+82*c,129-82*s,O)+tx(267+103*c,134-103*s,'fₖ',O);
 a+=ar(203,68,203-73*c,68+73*s,G)+tx(180-79*c,73+79*s,'v',G)+dot(267,129,4,I)+tx(x2+43,y1,'θ = '+d+'°',A);
 return [a,[['支持力',num(n)+' N'],['滑动摩擦',num(f)+' N'],['加速度',num(acc)+' m/s²']]]
 }],
 [[['释放高度','R',1.5,4,.05,2.5],['圆环半径','m',.5,5,.5,2]],'由静止释放，轨道光滑，g = 10 m/s²。蓝线表示保持接触的轨迹，圆点标出顶点或首次脱轨处。',([h,r])=>{
 let y=227-h*55,ok=h>=2.5,t=Math.acos(Math.max(-1,-2*(h-1)/3)),x=359+55*Math.sin(t),z=172+55*Math.cos(t);
 let a=line(64,227,503,227,L)+path(`M119,${y} C159,${y} 192,227 302,227 L359,227`)+dot(359,172,55,'none',L,4)+path(`M359 227 A55 55 0 0 0 ${x} ${z}`,B,4)+ball(119,y,6)+line(93,y,93,227,A,1.5,'5 4')+tx(74,(y+227)/2+5,'h',A)+line(359,172,414,172,A,1.5,'3 4')+dot(359,172,3,A)+tx(385,163,'R',A)+dot(x,z,7,ok?G:R,'#fff',2)+tx(x+10,z-16,ok?'N = '+num(2*h-5)+' mg':'脱轨',ok?G:R);
 return [a,[['释放高度',num(h*r)+' m'],['顶端速率',ok?num(Math.sqrt(20*r*(h-2)))+' m/s':'未到达'],['接触情况',!ok?'会脱轨':h===2.5?'恰好通过':'保持接触']]]
 }],
 [[['A 初速度','m/s',0,6,.5,3],['B 初速度','m/s',-8,-.5,.5,-3]],'两车粘连，取向右为正，水平外冲量忽略不计。把总动量调到零，观察碰撞前后动能的变化。',([a,b])=>{
 let p=2*a+b,v=p/3,loss=a*a+b*b/2-1.5*v*v;
 const cart=(x,y,big)=>box(x-34,y-37,68,34,big?B:O,6)+tx(x,y-14,(big?'2':'1')+' kg','#fff',16)+[-19,19].map(dx=>dot(x+dx,y,8,I)+dot(x+dx,y,3,'#bfcfe8')).join('');
 let k=tx(45,74,'碰前',A)+tx(45,194,'碰后',A)+line(96,102,530,102,L,3)+line(96,222,530,222,L,3)+cart(147,93,true)+cart(459,93,false)+cart(266,213,true)+cart(334,213,false)+tx(147,42,num(a)+' m/s',B)+tx(459,42,num(b)+' m/s',O)+tx(300,159,num(v)+' m/s',G);
 if(a>0)k+=ar(188,74,188+15*a,74,B);
 k+=ar(418,74,418+15*b,74,O);
 if(v)k+=ar(300+76*Math.sign(v),194,300+76*Math.sign(v)+v*31,194,G);
 return [k,[['总动量',num(p)+' N·s'],['共同速度',num(v)+' m/s'],['动能损失',num(loss)+' J']]]
 }],
 [[['左侧质量','kg',1,8,.5,4],['右侧质量','kg',1,8,.5,3]],'左力臂 1.5 m，右力臂 2.0 m。支点固定，杆质量忽略，g = 10 m/s²。图示为释放瞬间，逆时针取正。',([a,b])=>{
 let left=a*15,right=b*20,total=left-right;
 let k=path('M256 164 L296 220 L216 220 Z',I,1,I)+box(55,157,449,15,A)+dot(256,164,6,'#fff')+line(112,114,256,114,A,1.5)+line(256,114,448,114,A,1.5)+tx(183,101,'1.5 m')+tx(347,101,'2.0 m')+line(256,106,256,157,A,1.5,'3 4');
 for(let [x,m,c] of [[112,a,B],[448,b,O]])k+=box(x-36,122,72,35,c,5)+tx(x,145,num(m)+' kg','#fff')+ar(x,160,x,168+m*8,c);
 k+=tx(267,43,total===0?'平衡':total>0?'逆时针加速':'顺时针加速',total===0?G:total>0?B:O,20);
 return [k,[['左力矩',num(left)+' N·m'],['右力矩',num(-right)+' N·m'],['合力矩',num(total)+' N·m']]]
 }],
 [[['轨道半径','r₀',1,4,.1,2]],'参考圆轨道半径为 r₀，参考周期 4 秒仅用于演示。调大半径，比较速率、周期和总机械能的绝对值。两轨道的总能量均为负。',([r],p)=>{
 let a=p*2*Math.PI,x=255+r*27*Math.cos(a),y=125-r*27*Math.sin(a);
 let k=dot(255,125,27,'none',L,2)+dot(255,125,27*r,'none','#6d9eee',2)+line(255,125,x,y,'#6693ce',1.5,'3 4')+ball(255,125,17)+tx(85,130,'r = '+num(r)+' r₀',A)+tx(459,114,'引力',R)+tx(459,145,'速度',G)+ar(409,107,380,107,R,2.5)+ar(380,139,409,139,G,2.5)+ar(x,y,x-23*Math.cos(a),y+23*Math.sin(a),R)+ar(x,y,x-44*Math.sin(a),y-44*Math.cos(a),G)+dot(x,y,6.8,O,'white',1.3);
 return [k,[['v / v₀',num(1/Math.sqrt(r),3)],['T / T₀',num(r**1.5,3)],['|E| / |E₀|',num(1/r,3)]],4*r**1.5]
 }],
 [[['质量','kg',.25,4,.25,1],['劲度系数','N/m',1,16,1,4]],'振幅固定为 0.20 m，从正端点静止释放。图线表示前 4 秒的位移，圆点对应上方振子的当前位置。',([m,k],p)=>{
 let w=Math.sqrt(k/m),period=2*Math.PI/w,t=p*4,cs=Math.cos(t*w),x=303+137*cs;
 let a=box(42,31,13,52,A)+line(51,83,502,83,A,2)+line(303,10,303,94,A,1.4,'4 4')+tx(303,109,'x = 0',A,15)+path('M 55,58 '+seq(18,i=>'L'+(55+(x-82)*(i+1)/19)+','+(i%2?72:44)+' ')+'L'+(x-27)+',58',A,2.6)+box(x-28,36,56,46,B,6)+tx(x,65,'m','#fff',19)+tx(510,27,num(t,1)+' s',B);
 let pts=seq(241,i=>(i?'L':'M')+(68+i*1.9)+' '+(180-45*Math.cos(i*w/60))+' ');
 a+=line(68,180,536,180,A,1.5)+line(68,121,68,234,A,1.5)+tx(42,140,'+A',A,15)+tx(42,230,'−A',A,15)+tx(548,185,'t',A)+path(pts,B,2.4)+dot(68+456*p,180-45*cs,5,O)+seq(4,i=>tx(68+114*(i+1),244,i+1+' s',A,14));
 return [a,[['周期 T',num(period)+' s'],['频率 f',num(1/period)+' Hz'],['最大速率',num(.2*w)+' m/s']],4]
 }],
 [[['出口面积','cm²',2,12,.5,4],['入口流速','m/s',.5,3,.25,2]],'入口截面积 8 cm²，水的密度 1000 kg/m³。水在水平管内稳定流动，忽略黏滞。压降为负表示出口压强更高。',([a,v])=>{
 let v2=8*v/a,press=(v2*v2-v*v)*.5,r=57*Math.sqrt(a/8);
 let up=`M30 68 H164 C242 68 274 ${125-r} 362 ${125-r} H530`,down=`M530 ${125+r} H362 C274 ${125+r} 242 182 164 182 H30`;
 let k=path(up+' '+down.replace('M','L')+'Z','none',0,'#b8e7ff')+path(up,A,4)+path(down,A,4);
 for(let i of [-.62,0,.62])k+=path(`M32 ${125+57*i} H164 C242 ${125+57*i} 274 ${125+r*i} 362 ${125+r*i} H528`,'#5295c4',1.2,'none','6 4')+ar(62,125+i*57,62+v*12,125+i*57,B,2.7)+ar(370,125+i*r,370+v2*12,125+i*r,B,2.7);
 k+=tx(102,42,'A₁ = 8 cm²')+tx(434,32,'A₂ = '+num(a)+' cm²')+tx(102,224,'v₁ = '+num(v)+' m/s',B)+tx(434,230,'v₂ = '+num(v2)+' m/s',B);
 return [k,[['体积流量',num(.8*v)+' L/s'],['出口流速',num(v2)+' m/s'],['压降',num(press)+' kPa']]]
 }]
];
let anim=0;
function stopLab(){cancelAnimationFrame(anim)}
function createLab(n){
 const [params,info,draw]=labs[n-1];
 let p=n===6?.07:0,active=false,sec=4,last=0;
 $('#lab').innerHTML=`<div class="line"><b>${ic('SlidersHorizontal',17)}互动演示</b>${[1,6,7].includes(n)?'<button id="play">'+ic('Play',16)+'播放</button>':''}<button id="reset">${ic('RotateCcw',15)}重置</button></div><div class="diagram"></div><div class="readings" aria-live="polite"></div><div class="sliders">${params.map(([label,dim,min,max,step,start],i)=>`<label><span class="line">${label}<output for="slider${i}"></output></span><input type="range" aria-label="${label}" id="slider${i}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('')}</div><p>${info}</p>`;
 const sliders=$$('.sliders input'),graphic=$('.diagram'),play=$('#play');
 function paint(update=true){
  const [shape,readings,duration]=draw(sliders.map(s=>+s.value),p);
  sec=duration||4;graphic.innerHTML=fig(shape,M[(n-1)*3].name+'示意图');
  if(update){
   sliders.forEach((s,i)=>{let v=num(+s.value)+' '+params[i][1];s.setAttribute('aria-valuetext',v);s.previousElementSibling.querySelector('output').textContent=v});
   $('.readings').innerHTML=readings.map(([label,value])=>`<div><small>${label}</small><strong>${value}</strong></div>`).join('')
  }
 }
 function caption(){if(play)play.innerHTML=active?ic('Pause',16)+'暂停':ic('Play',16)+(p>=1?'重播':'播放')}
 function tick(t){if(!active||!graphic.isConnected)return;if(last)p+=Math.min(70,t-last)/1000/sec;last=t;if(p>=1){if(n===6)p%=1;else{p=1;active=false;caption()}}paint(false);if(active)anim=requestAnimationFrame(tick)}
 if(play)play.onclick=()=>{stopLab();if(p>=1)p=0;active=!active;last=0;caption();if(active)anim=requestAnimationFrame(tick)};
 sliders.forEach(s=>s.oninput=()=>{if(!active&&n!==6)p=0;caption();paint()});
 $('#reset').onclick=()=>{stopLab();p=n===6?.07:0;active=false;caption();sliders.forEach((s,i)=>s.value=params[i][5]);paint()};
 paint()
}

function graph(id){
 function plot(X,Y,pts,xt,yt,curve='',area=false){
  let min=Math.min(0,...pts.map(a=>a[1])),max=Math.max(0,...pts.map(a=>a[1])),span=pts.at(-1)[0];
  const x=v=>62+239*v/span,y=v=>160-(v-min)*111/(max-min);
  let d=curve||pts.map(([a,b],i)=>(i?'L':'M')+x(a)+' '+y(b)).join(' ');
  return `<svg viewBox="0 0 350 207" role="img" aria-label="${Y} 对 ${X} 图">${tx(8,21,Y,A,14,'start')+tx(323,201,X,A,14,'end')+yt.map(k=>line(62,y(k),301,y(k),L,1,'4 4')+tx(53,y(k)+4,k,A,13,'end')).join('')+xt.map(k=>line(x(k),49,x(k),160,L,1,'4 4')+tx(x(k),180,k,A,13)).join('')+ar(62,y(0),329,y(0),A,1.6)+ar(62,160,62,32,A,1.6)+(area?path(d+' L301 '+y(0)+' H62 Z','none',0,'#90c4ff52'):'')+path(d,B,2.7)+pts.map(([a,b])=>dot(x(a),y(b),3.5)).join('')}</svg>`
 }
 const input={q1:['t (s)','v (m/s)',[[0,-4],[3,2]],[0,1,2,3],[-4,-2,0,2]],q9:['x (m)','Fₓ (N)',[[0,2],[4,10]],[0,1,2,3,4],[0,2,4,6,8,10]],q13:['t (s)','F (N)',[[0,0],[.2,15],[.4,0]],[0,.1,.2,.3,.4],[0,5,10,15]],q19:['t (s)','ω (rad/s)',[[0,2],[4,8]],[0,1,2,3,4],[0,2,4,6,8]],q24:['θ (rad)','τ (N·m)',[[0,6],[3,0]],[0,1,2,3],[0,2,4,6]],f7:['m (kg)','T² (s²)',[[0,0],[.1,.2],[.4,.8]],[0,.1,.2,.3,.4],[0,.2,.4,.6,.8]]}[id];
 let body=input?plot(...input):'';
 if(id==='f1')body=plot('t (s)','v (m/s)',[[0,0],[2,4],[4,0],[6,-4]],[0,2,4,6],[-4,0,4],'',true)+plot('t (s)','x (m)',[[0,0],[2,4],[4,8],[6,4]],[0,2,4,6],[0,4,8],'M62 160 Q101.833 160 141.667 104.5 Q221.333 -6.5 301 104.5');
 if(id==='f4')body=plot('t (s)','F (N)',[[0,0],[.05,-30],[.1,0]],[0,.05,.1],[-30,-15,0],'',true)+plot('t (s)','p (kg·m/s)',[[0,2],[.05,1.25],[.1,.5]],[0,.05,.1],[0,.5,1.25,2],'M62 49 Q121.75 49 181.5 90.625 Q241.25 132.25 301 132.25');
 if(id==='f2')body=fig(tx(142,29,'M')+tx(420,29,'m')+ar(142,128,142,69)+tx(142,59,'N')+ar(142,128,142,187)+tx(142,208,'Mg')+ar(142,128,215,128)+tx(231,134,'T')+dot(142,128,6,I)+ar(420,128,420,79)+tx(420,65,'T')+ar(420,128,420,203)+tx(420,224,'mg')+dot(420,128,6,I),'小车和悬挂物受力图');
 return body?`<div class="graph">${body}</div>`:'';
}
// Figures visible before answering are kept separate from solution graphs.
function xyChart(X,Y,xt,yt,points,opts={}){
 const sx=x=>61+(x-xt[0])*280/(xt.at(-1)-xt[0]),sy=y=>174-(y-yt[0])*131/(yt.at(-1)-yt[0]);
 const at=pts=>pts.map(([a,b],i)=>(i?'L':'M')+num(sx(a))+' '+num(sy(b))).join(' ');
 const labels=points.map(([a,b])=>'('+a+', '+b+')').join(', ');
 const grid=xt.map((v,i)=>line(sx(v),43,sx(v),174,L,1,'3 4')+tx(sx(v),195,opts.xNames?.[i]??v,A,13.5)).join('')+
 yt.map(v=>line(61,sy(v),341,sy(v),L,1,'3 4')+tx(52,sy(v)+5,v,A,13.5,'end')).join('');
 const axes=ar(61,sy(0),363,sy(0),A,1.6)+ar(sx(0),174,sx(0),28,A,1.6);
 const stroke=path(at(opts.curve||points),B,2.6);
 return '<svg viewBox="0 0 382 224" role="img" aria-label="'+(opts.alt||Y+' vs. '+X+' — '+labels)+'">'+tx(13,19,Y,I,15,'start')+tx(357,217,X,I,15,'end')+grid+axes+stroke+points.map(([a,b])=>dot(sx(a),sy(b),3.9,opts.scatter?O:B,'#fff',1)).join('')+'</svg>';
}
const graphWrap=body=>body?'<div class="graph studyGraph">'+body+'</div>':'';
function expTable(title,headers,rows){
 return '<div class="measured"><table aria-label="'+title+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const rawTrials={
 tow:['Sled experiment',['Pull (N)','Acceleration (m/s²)'],[['4.0','1.0'],['6.0','2.0'],['8.0','3.0'],['10.0','4.0']]],
 impact:['Velocities before and after contact',['Cart','Mass (kg)','Before (m/s)','After (m/s)'],[['A','2.0','+3.0','−1.0'],['B','4.0','−1.0','?']]],
 cycle:['Position measurements',['Time (s)','Position (m)'],[['0.00','0.00'],['0.20','+0.12'],['0.40','0.00'],['0.60','−0.12'],['0.80','0.00']]],
 float:['Submerged length and tension',['d (cm)','T (N)'],[[0,'6.0'],[2,'5.0'],[4,'4.0'],[6,'3.0'],[8,'2.0']]],
 f9:['Horizontal launches',['Height h (m)','Mean range R (m)'],[['0.20','0.60'],['0.40','0.85'],['0.60','1.03'],['0.80','1.21'],['1.00','1.34']]],
 f16:['Floating container',['Added mass m (kg)','Depth d (cm)'],[['0.00','2.5'],['0.10','3.8'],['0.20','4.9'],['0.30','6.3'],['0.40','7.5']]]
};
function givenGraphic(code){
 if(rawTrials[code])return expTable(...rawTrials[code]);
 const seconds=[0,1,2,3,4,5,6],pm=[-4,-2,0,2,4];
 const charts={
  run:['t (s)','v (m/s)',seconds,pm,[[0,4],[2,4],[4,0],[6,-4]]],
  work:['x (m)','Fₓ (N)',seconds,[-6,-3,0,3,6],[[0,0],[2,6],[4,0],[6,-6]]],
  q62:['x (m)','U (J)',[0,1,2,3,4],[0,2,4,6,8,10],[[0,10],[2,2],[4,10]]],
  q65:['t (s)','K (J)',seconds,[0,2,4,8,12,16],[[0,2],[1,8],[3,16],[4,16],[6,8]]],
  q73:['t (s)','Fₓ (N)',seconds,pm,[[0,0],[1,4],[2,0],[4,-4],[6,0]]],
  q83:['t (s)','ω (rad/s)',seconds,pm,[[0,-4],[2,0],[6,4]]],
  spin:['t (s)','τ (N·m)',[0,1,2,3,4],[0,1,2,3,4],[[0,0],[2,4],[4,0]]],
  f15:['x (m)','Fₓ (N)',[-.2,-.1,0,.1,.2],[-1.6,-.8,0,.8,1.6],[[-.2,1.6],[0,0],[.2,-1.6]]]
 };
 if(charts[code])return graphWrap(xyChart(...charts[code]));
 const schematic=(s,desc)=>graphWrap('<svg class="setup" viewBox="0 0 380 158" role="img" aria-label="'+desc+'">'+s+'</svg>');
 if(code==='stack')return schematic(line(14,126,362,126,A,2.2)+box(69,77,193,48,'#c7dcff')+box(112,33,107,43,'#ffe1b3')+tx(166,60,'A  ·  m')+tx(165,108,'B  ·  3m')+ar(262,100,342,100,B)+tx(307,85,'F',B),'Block A above B, with a rightward force on B.');
 if(code==='patch')return schematic(path('M41 26 L130 115 H249 L344 20',I,3)+line(130,115,249,115,O,5)+seq(12,i=>line(133+10*i,119,129+10*i,125,O,1.4))+box(39,14,18,18,B,2).replace('<rect','<rect transform="rotate(45 48 23)"')+line(41,26,18,26,A,1,'4 3')+line(20,26,20,115,A,1.4)+line(20,115,130,115,A,1,'4 3')+tx(10,76,'h',I,14)+line(298,66,349,66,A,1,'4 3')+line(348,66,348,115,A,1.5)+line(249,115,348,115,A,1,'4 3')+tx(365,96,'h/2',I,14)+line(130,137,249,137,A,1.2)+tx(189,151,'L',I,14),'The rough strip of length L separates two smooth ramps. Starting height h, return height h/2.');
 if(code==='beam')return schematic(box(17,14,15,116,'#bccce0',1)+box(32,90,304,12,'#789ee4',1)+box(84,46,48,44,'#ffd395')+tx(108,74,'2M')+dot(32,96,7,I)+line(336,90,336,17,I,2.6)+line(311,17,360,17,A,4)+tx(307,55,'cable',A,14)+tx(189,80,'M',I,15)+line(32,116,108,116,A,1.5)+line(32,110,32,122,A,1.5)+line(108,110,108,122,A,1.5)+tx(70,135,'L/4',I,14)+line(32,146,336,146,A,1.5)+tx(184,140,'L',I,15),'The beam is supported by a hinge on the left and a cable on the right. The load is one-quarter of the length from the hinge.');
 return '';
}
function workedGraphic(qid){
 if(qid==='f9')return graphWrap(xyChart('h (m)','R² (m²)',[0,.2,.4,.6,.8,1],[0,.5,1,1.5,2],rawTrials.f9[2].map(([h,v])=>[+h,+num(v*v,3)]),{curve:[[0,0],[1,1.8]],scatter:true}));
 if(qid==='f16')return graphWrap(xyChart('m (kg)','d (m)',[0,.1,.2,.3,.4],[0,.02,.04,.06,.08],rawTrials.f16[2].map(([m,d])=>[+m,+num(d/100,3)]),{curve:[[0,.025],[.4,.075]],scatter:true}));
 if(qid==='f10')return graphWrap('<svg role="img" aria-label="At 6 s, a 400 N force up from the scale and a 500 N force down from Earth." viewBox="0 0 382 224">'+ar(184,99,184,31,B,3)+ar(184,99,184,184,O,3)+dot(184,99,6,I)+tx(184,19,'Scale · 400 N',B,15)+tx(184,205,'Earth · 500 N',O,15)+'</svg>'+xyChart('t (s)','v (m/s)',[0,2,5,7],[0,1,2,3,4],[[0,0],[2,4],[5,4],[7,0]]));
 if(qid==='f15'){
  const wave=Array.from({length:81},(_,i)=>[i/80,-.8*Math.sin(2*Math.PI*i/80)]);
  const parabola=Array.from({length:81},(_,i)=>[(i-40)/200,.16-4*((i-40)/200)**2]);
  return graphWrap(xyChart('t','v (m/s)',[0,.25,.5,.75,1],[-.8,-.4,0,.4,.8],[[0,0],[.25,-.8],[.5,0],[.75,.8],[1,0]],{xNames:['0','T/4','T/2','3T/4','T'],curve:wave,alt:'Velocity is a negative sine wave of amplitude 0.80 m/s and period T.'})+xyChart('x (m)','K (J)',[-.2,-.1,0,.1,.2],[0,.04,.08,.12,.16],[[-.2,0],[0,.16],[.2,0]],{curve:parabola,alt:'Kinetic energy is a downward opening parabola with maximum 0.16 J at x=0 and zeros at ±0.20 m.'}));
 }
 return graph(qid);
}
