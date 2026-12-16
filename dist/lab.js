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
// One fixed number of SVG units per newton throughout each experiment.
// Components are in screen coordinates (+y down). The tip is the exact endpoint,
// including short vectors where a normal-sized arrowhead would hide the shaft.
const forceScale=scale=>(name,x,y,fx,fy,color)=>{
 const length=scale*Math.hypot(fx,fy);
 if(length<1e-9)return '';
 const angle=Math.atan2(fy,fx)*180/Math.PI;
 const head=Math.min(11,length*.72), half=Math.min(1.8,head*.27);
 const base=length-head, wing=Math.min(5.2,head*.68);
 return `<g data-force="${name}" transform="translate(${x} ${y}) rotate(${angle})"><path fill="${color}" d="M0 ${-half} H${base} V${-wing} L${length} 0 L${base} ${wing} V${half} H0 Z"/></g>`;
};
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),num=(n,d=2)=>String(+n.toFixed(d)).replace('-','−');
const fig=(body,label)=>`<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><defs><radialGradient id="sphere" cx=".32" cy=".24" r=".73"><stop stop-color="#effbff"/><stop offset=".23" stop-color="#73b8ff"/><stop offset=".75" stop-color="#2466e2"/><stop offset="1" stop-color="#103c99"/></radialGradient></defs>${body}</svg>`;
const ball=(x,y,r)=>dot(x,y,r,'url(#sphere)');
const orbitRatio=(symbol,absolute=false)=>{
 const term=value=>absolute?'<mrow><mo>|</mo>'+value+'<mo>|</mo></mrow>':value;
 const quantity='<mi>'+symbol+'</mi>';
 return '<math><mfrac>'+term(quantity)+term('<msub>'+quantity+'<mn>0</mn></msub>')+'</mfrac></math>';
};
const labs=[
 [[['初速','m/s',10,26,1,20],['抛射角','°',15,75,1,30]],'起落等高，g = 10 m/s²，忽略空气阻力。虚线是同一初速下 45° 的轨迹。试着比较 30° 和 60°。',([v,d],p)=>{
 let t=d*Math.PI/180,g=10,h=v*v*Math.sin(t)**2/(2*g),r=v*v*Math.sin(2*t)/g,T=2*v*Math.sin(t)/g,s=6.4,x=48+r*s,y=218-h*s,u=v*v/g*s,X=48+r*s*p,Y=218-4*h*s*p*(1-p),vx=v*Math.cos(t),vy=v*Math.sin(t)*(1-2*p);
 let a=seq(7,i=>line(48+64*i,16,48+64*i,218,'#dce7f8',1)+tx(48+64*i,241,10*i,A,15))+seq(3,i=>line(48,218-64*(i+1),530,218-64*(i+1),'#dce7f8',1)+tx(25,223-64*(i+1),10*(i+1),A,15));
 a+=ar(48,218,541,218,A,2)+ar(48,218,48,8,A,2)+tx(84,19,'y (m)',A)+tx(520,241,'x (m)',A)+path(`M48 218 Q${48+u/2} ${218-u/2} ${48+u} 218`,'#94add4',2.5,'none','6 6')+path(`M48,218 Q${(x+48)/2},${218-2*h*s} ${x},218`)+line((x+48)/2,218,(x+48)/2,y,B,1.5,'4 6')+dot(x,218,4);
 if(vy>=0||Y-vy*2.1<217)a+=ar(X,Y,X+vx*2.1,Y-vy*2.1,O);
 else a+=ar(X-vx*2.1,Y+vy*2.1,X,Y,O);
 return [a+ball(X,Y,8),[['最高点',num(h)+' m'],['水平射程',num(r)+' m'],['飞行时间',num(T)+' s']],T]
 }],
 [[['斜面角','°',8,55,1,30],['动摩擦因数','',0,.75,.05,.2]],'质量为 2 kg，g = 10 m/s²，物块向下滑，沿下坡方向取正，加速度为负时物块减速。力箭头共用比例尺，绿色 v 只表示速度方向。',([d,m])=>{
 const t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t),n=20*c,f=n*m,acc=10*(s-m*c),x=267+28*s,y=129+28*c;
 const x1=x-Math.min(125,(209-y)/s)*c,x2=x+Math.min(174,117/s)*c,y1=y+(x-x1)*s/c,y2=y-(x2-x)*s/c;
 const scale=5.35,force=forceScale(scale);
 let a=path(`M${x1},${y1} L${x2},${y2} L${x2},${y1}Z`,'#91cdbc',2,'#cfeee7')+line(x1,y1,x2,y2,G,3)+`<g transform="translate(267 129) rotate(${-d})">${box(-39,-28,78,56,'#8fdcc4',6)}</g>`;
 a+=dot(267,129,2,I)+force('mg',267,129,0,20,R)+tx(296,233,'mg',R)
   +force('N',267,129,-n*s,-n*c,B)+tx(251-scale*n*s,134-scale*n*c,'N',B)
   +force('fk',267,129,f*c,-f*s,O);
 if(f>0){
   const offset=Math.max(55,scale*f+17);
   a+=tx(267+offset*c,134-offset*s,'fₖ',O);
 }
 a+=ar(142,68,142-75*c,68+75*s,G)+tx(121-79*c,73+79*s,'v',G)+tx(x2+43,y1,'θ = '+d+'°',A);
 return [a,[['支持力',num(n)+' N'],['滑动摩擦',num(f)+' N'],['加速度',num(acc)+' m/s²']]]
 }],
 [[['释放高度','R',1.5,4,.05,2.5],['圆环半径','m',.5,5,.5,2]],'由静止释放，轨道光滑，g = 10 m/s²。蓝线表示保持接触的轨迹。右图比较标记点的重力和支持力。脱轨时支持力为零。',([h,r])=>{
 const y=227-h*55,ok=h>=2.5,t=Math.acos(Math.max(-1,-2*(h-1)/3)),x=294+55*Math.sin(t),z=172+55*Math.cos(t);
 const normal=Math.max(0,2*h-5),force=forceScale(43); // in units of mg
 let a=line(22,227,365,227,L)+path(`M65,${y} C105,${y+28} 127,227 237,227 L294,227`)+dot(294,172,55,'none',L,4)+path(`M294 227 A55 55 0 0 0 ${x} ${z}`,B,4)+ball(65,y,6)+line(39,y,39,227,A,1.5,'5 4')+tx(22,(y+227)/2+5,'h',A)+line(294,172,349,172,A,1.5,'3 4')+dot(294,172,3,A)+tx(320,165,'R',A)+dot(x,z,7,ok?G:R,'#fff',2);
 a+=tx(294,91,ok?(normal?'N = '+num(normal)+' mg':'N = 0'):'脱轨',ok?G:R)
   +line(389,20,389,230,L,1.5)+tx(432,43,'mg',R)+tx(509,43,normal?'N':'N = 0',B)
   +line(410,62,531,62,L,2)+force('mg',432,62,0,1,R)+force('N',509,62,0,normal,B);
 return [a,[['释放高度',num(h*r)+' m'],['顶端速率',ok?num(Math.sqrt(20*r*(h-2)))+' m/s':'未到达'],['接触情况',!ok?'会脱轨':h===2.5?'恰好通过':'保持接触']]]
 }],
 [[['A 初速度','m/s',0,6,.5,3],['B 初速度','m/s',-8,-.5,.5,-3]],'两车粘连，取向右为正，水平外冲量忽略不计。把总动量调到零，观察碰撞前后动能的变化。',([a,b])=>{
 let p=2*a+b,v=p/3,loss=a*a+b*b/2-1.5*v*v;
 const cart=(x,y,big)=>box(x-34,y-37,68,34,big?B:O,6)+tx(x,y-14,(big?'2':'1')+' kg','#fff',16)+[-19,19].map(dx=>dot(x+dx,y,8,I)+dot(x+dx,y,3,'#bfcfe8')).join('');
 let k=tx(45,74,'碰前',A)+tx(45,194,'碰后',A)+line(96,102,530,102,L,3)+line(96,222,530,222,L,3)+cart(147,93,true)+cart(459,93,false)+cart(266,213,true)+cart(334,213,false)+tx(147,42,num(a)+' m/s',B)+tx(459,42,num(b)+' m/s',O)+tx(300,159,num(v)+' m/s',G);
 if(a>0)k+=ar(188,74,188+15*a,74,B);
 k+=ar(418,74,418+15*b,74,O);
 if(v)k+=ar(300+76*Math.sign(v),194,300+76*Math.sign(v)+v*15,194,G);
 return [k,[['总动量',num(p)+' kg·m/s'],['共同速度',num(v)+' m/s'],['动能损失',num(loss)+' J']]]
 }],
 [[['左侧质量','kg',1,8,.5,4],['右侧质量','kg',1,8,.5,3]],'左力臂 1.5 m，右力臂 2.0 m。支点固定，杆质量忽略，g = 10 m/s²。算两个重物绕 O 的重力矩，逆时针取正。观察松手后杆开始转向哪边。',([a,b])=>{
 const left=a*15,right=b*20,total=left-right,force=forceScale(.9);
 let k=path('M256 104 L296 167 L216 167 Z',I,1,I)+box(55,97,449,14,A)+dot(256,104,5,'#fff')+tx(256,190,'O',I,17)
   +line(112,73,448,73,A,1.5)+tx(184,61,'1.5 m')+tx(352,61,'2.0 m')+line(256,66,256,97,A,1.5,'3 4');
 for(let [x,m,c] of [[112,a,B],[448,b,O]]){
   k+=line(x,67,x,97,A,1.5,'3 4')+line(x,107,x,136,I,2.4)+box(x-37,134,74,36,c,5)+tx(x,158,num(m)+' kg','#fff');
   k+=force(x===112?'left':'right',x,170,0,m*10,c);
 }
 k+=tx(272,25,total===0?'平衡':total>0?'逆时针加速':'顺时针加速',total===0?G:total>0?B:O,20);
 return [k,[['左力矩',num(left)+' N·m'],['右力矩',num(-right)+' N·m'],['合力矩',num(total)+' N·m']]]
 }],
 [[['轨道半径','r₀',1,4,.1,4]],'参考圆轨道半径为 r₀，参考周期 4 秒仅用于演示。右图以卫星为中心。红色引力始终指向圆心，绿色速度沿切线，两者各用固定比例尺。两轨道的总能量都为负。',([r],p)=>{
 const a=p*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=148+r*27*c,y=125-r*27*s;
 const gravity=1/(r*r),speed=1/Math.sqrt(r),force=forceScale(94); // in units of F₀
 const k=dot(148,125,27,'none',L,2)+dot(148,125,27*r,'none','#6d9eee',2)
   +line(148,125,x,y,'#6693ce',1.5,'3 4')+ball(148,125,9)+dot(x,y,6.8,O,'white',1.3)
   +tx(70,25,'r = '+num(r)+' r₀',A)+line(285,18,285,232,L,1.5)
   +tx(420,21,'引力  F = '+num(gravity,4)+' F₀',R)
   +tx(420,243,'速度  v = '+num(speed,3)+' v₀',G)
   +ar(420,125,420-77*speed*s,125-77*speed*c,G)
   +dot(420,125,5,O,'white',1.3)+force('gravity',420-5*c,125+5*s,-gravity*c,gravity*s,R);
 return [k,[[orbitRatio('v'),num(1/Math.sqrt(r),3)],[orbitRatio('T'),num(r**1.5,3)],[orbitRatio('E',true),num(1/r,3)]],4*r**1.5]
 }],
 [[['质量','kg',.25,4,.25,1],['劲度系数','N/m',1,16,1,4]],'振幅固定为 0.20 m，从正端点静止释放。图线表示前 4 秒的位移。弹力指向平衡点，经过平衡点时为零。',([m,k],p)=>{
 let w=Math.sqrt(k/m),period=2*Math.PI/w,t=p*4,cs=Math.cos(t*w),x=303+137*cs;
 let a=box(42,31,13,52,A)+line(51,83,502,83,A,2)+line(303,30,303,94,A,1.4,'4 4')+tx(303,109,'x = 0',A,15)+path('M 55,58 '+seq(18,i=>'L'+(55+(x-82)*(i+1)/19)+','+(i%2?72:44)+' ')+'L'+(x-27)+',58',A,2.6)+box(x-28,36,56,46,B,6)+tx(x,65,'m','#fff',19)+tx(510,27,num(t,1)+' s',B);
 const spring=-k*.2*cs;
 a+=forceScale(39)('spring',x,20,spring,0,O)+tx(73,24,'Fₛ = '+num(spring)+' N',O,16);
 let pts=seq(241,i=>(i?'L':'M')+(68+i*1.9)+' '+(180-45*Math.cos(i*w/60))+' ');
 a+=line(68,180,536,180,A,1.5)+line(68,121,68,234,A,1.5)+tx(42,140,'+A',A,15)+tx(42,230,'−A',A,15)+tx(548,185,'t',A)+path(pts,B,2.4)+dot(68+456*p,180-45*cs,5,O)+seq(4,i=>tx(68+114*(i+1),244,i+1+' s',A,14));
 return [a,[['周期 T',num(period)+' s'],['频率 f',num(1/period)+' Hz'],['最大速率',num(.2*w)+' m/s']],4]
 }],
 [[['出口面积','cm²',2,12,.5,4],['入口流速','m/s',.5,3,.25,2]],'入口截面积 8 cm²，水的密度 1000 kg/m³。水在水平管内稳定流动，忽略黏滞。压降为负表示出口压强更高。',([a,v])=>{
 let v2=8*v/a,press=(v2*v2-v*v)*.5,r=57*Math.sqrt(a/8),s=Math.min(36,130/Math.max(v,v2));
 let up=`M30 68 H164 C242 68 274 ${125-r} 362 ${125-r} H530`,down=`M530 ${125+r} H362 C274 ${125+r} 242 182 164 182 H30`;
 let k=path(up+' '+down.replace('M','L')+'Z','none',0,'#b8e7ff')+path(up,A,4)+path(down,A,4);
 for(let i of [-.62,0,.62])k+=path(`M32 ${125+57*i} H164 C242 ${125+57*i} 274 ${125+r*i} 362 ${125+r*i} H528`,'#5295c4',1.2,'none','6 4')+ar(48,125+i*57,48+v*s,125+i*57,B,2.7)+ar(378,125+i*r,378+v2*s,125+i*r,B,2.7);
 k+=tx(102,42,'A₁ = 8 cm²')+tx(434,32,'A₂ = '+num(a)+' cm²')+tx(102,224,'v₁ = '+num(v)+' m/s',B)+tx(434,230,'v₂ = '+num(v2)+' m/s',B);
 return [k,[['体积流量',num(.8*v)+' L/s'],['出口流速',num(v2)+' m/s'],['压降',num(press)+' kPa']]]
 }],
 [[['重物到铰链的距离','m',0,4,.1,3]],'把重物向梁端移，绳张力和铰链水平分力增大，竖直分力减小。梁重和载荷不变，五支力箭头共用比例尺。',([d])=>{
 const ty=(120*2+80*d)/4,t=ty*5/3,rx=t*4/5,ry=200-ty;
 const x=82+44*d,px=363+42*d,py=202-.7*t,scale=.46,force=forceScale(scale);
 // Beam and load together. Keep the two weights on separate vertical levels
 // so both remain visible even with the load at the beam's midpoint.
 const beam=box(60,11,17,156,'#dce6f5')+seq(11,i=>line(60,25+14*i,77,11+14*i,L,1.7))+
   line(78,11,78,167,I,3)+line(82,11,258,143,'#96aed1',2.5)+box(78,138,184,10,'#b7cbe3',3)+
   line(x,148,x,198,A,1.5,'3 4')+dot(x,200,5,O)+
   force('T',258,143,-rx,-ty,B)+tx(273-scale*rx,134-scale*ty,'T',B,18)+
   force('Rx',82,143,rx,0,G)+tx(82+scale*rx,129,'Rₓ',G,18)+
   force('Ry',82,143,0,-ry,G)+tx(48,147-scale*ry,'Rᵧ',G,18)+
   force('W',170,143,0,120,R)+tx(x<170?206:134,185,'120 N',R,17)+
   force('P',x,200,0,80,O)+tx(x+33,232,'80 N',O,17)+
   dot(82,11,4,I)+dot(82,143,4,I)+tx(52,163,'O',I,18)+tx(276,150,'B',I,18)+tx(46,25,'A',I,18);
 const graph=ar(363,202,546,202,A,2)+ar(363,202,363,27,A,2)+
   [100,200].map(value=>tx(352,207-.7*value,value,A,15,'end')+line(363,202-.7*value,531,202-.7*value,L,1.5,'5 5')).join('')+
   line(px,202,px,py,O,1.5,'5 4')+line(363,py,px,py,O,1.5,'5 4')+
   line(363,132,531,202-140*5/3*.7,B,3)+dot(px,py,6,O,'#fff',2)+
   tx(362,18,'T (N)',A,16)+tx(363,224,'0',A,16)+tx(531,224,'4',A,16)+tx(446,239,'d (m)',A,16);
 return [beam+graph,[['绳张力 T',num(t,1)+' N'],['铰链水平分力 Rₓ',num(rx,1)+' N'],['铰链竖直分力 Rᵧ',num(ry,1)+' N']]]
 }]
];
let anim=0;
function stopLab(){cancelAnimationFrame(anim)}
function createLab(n,modelId){
 if(modelId==='m25')n=9;
 const [params,info,draw]=labs[n-1];
 let p=n===6?.07:0,active=false,sec=4,last=0;
 $('#lab').innerHTML=`<div class="line"><b>${ic('SlidersHorizontal',17)}互动演示</b>${[1,6,7].includes(n)?'<button id="play">'+ic('Play',16)+'播放</button>':''}<button id="reset">${ic('RotateCcw',15)}重置</button></div><div class="diagram"></div><div class="readings" aria-live="polite"></div><div class="sliders">${params.map(([label,dim,min,max,step,start],i)=>`<label><span class="line">${label}<output for="slider${i}"></output></span><input type="range" aria-label="${label}" id="slider${i}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('')}</div><p>${info}</p>`;
 const sliders=$$('.sliders input'),graphic=$('.diagram'),play=$('#play');
 function paint(update=true){
  const [shape,readings,duration]=draw(sliders.map(s=>+s.value),p);
  sec=duration||4;graphic.innerHTML=fig(shape,id(modelId).name+'示意图');
  if(update){
   sliders.forEach((s,i)=>{let v=num(+s.value)+' '+params[i][1];s.setAttribute('aria-valuetext',v);s.previousElementSibling.querySelector('output').textContent=v});
   $('.readings').innerHTML=readings.map(([label,value])=>`<div><small>${label}</small><strong>${value}</strong></div>`).join('')
  }
 }
 function caption(){if(play)play.innerHTML=active?ic('Pause',16)+'暂停':ic('Play',16)+(p>=1?'重播':'播放')}
 function tick(t){if(!active||!graphic.isConnected)return;if(last)p+=Math.min(70,t-last)/1000/sec;last=t;if(p>=1){if(n===6)p%=1;else{p=1;active=false;caption()}}paint(false);if(active)anim=requestAnimationFrame(tick)}
 if(play)play.onclick=()=>{stopLab();if(p>=1)p=0;active=!active;last=0;caption();if(active)anim=requestAnimationFrame(tick)};
 sliders.forEach(s=>s.oninput=()=>{if(!active&&n===1)p=0;caption();paint()});
 $('#reset').onclick=()=>{stopLab();p=n===6?.07:0;active=false;caption();sliders.forEach((s,i)=>s.value=params[i][5]);paint()};
 paint()
}
