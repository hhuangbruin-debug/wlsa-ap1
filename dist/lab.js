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
 [[['斜面角','°',8,55,1,30],['动摩擦因数','',0,.75,.05,.2]],'质量为 2 kg，g = 10 m/s²，物块正向下滑动。沿下坡方向取正，加速度为负表示减速。箭头仅示意方向。',([d,m])=>{
 let t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t),n=20*c,f=n*m,acc=10*(s-m*c),x=267+28*s,y=129+28*c;
 let x1=x-Math.min(125,82/s)*c,x2=x+Math.min(174,117/s)*c,y1=y+(x-x1)*s/c,y2=y-(x2-x)*s/c;
 let a=path(`M${x1},${y1} L${x2},${y2} L${x2},${y1}Z`,'#91cdbc',2,'#cfeee7')+line(x1,y1,x2,y2,G,3)+`<g transform="translate(267 129) rotate(${-d})">${box(-39,-28,78,56,'#62cead',6)}</g>`+ar(267,129,267,215,R)+tx(296,209,'mg',R)+ar(267,129,267-91*s,129-91*c,B)+tx(267-108*s,134-109*c,'N',B);
 if(m>0)a+=ar(267,129,267+82*c,129-82*s,O)+tx(267+103*c,134-103*s,'fₖ',O);
 a+=ar(142,68,142-75*c,68+75*s,G)+tx(121-79*c,73+79*s,'v',G)+dot(267,129,4,I)+tx(x2+43,y1,'θ = '+d+'°',A);
 return [a,[['支持力',num(n)+' N'],['滑动摩擦',num(f)+' N'],['加速度',num(acc)+' m/s²']]]
 }],
 [[['释放高度','R',1.5,4,.05,2.5],['圆环半径','m',.5,5,.5,2]],'由静止释放，轨道光滑，g = 10 m/s²。蓝线表示保持接触的轨迹，圆点标出顶点或首次脱轨处。',([h,r])=>{
 let y=227-h*55,ok=h>=2.5,t=Math.acos(Math.max(-1,-2*(h-1)/3)),x=359+55*Math.sin(t),z=172+55*Math.cos(t);
 let a=line(64,227,503,227,L)+path(`M119,${y} C159,${y+28} 192,227 302,227 L359,227`)+dot(359,172,55,'none',L,4)+path(`M359 227 A55 55 0 0 0 ${x} ${z}`,B,4)+ball(119,y,6)+line(93,y,93,227,A,1.5,'5 4')+tx(74,(y+227)/2+5,'h',A)+line(359,172,414,172,A,1.5,'3 4')+dot(359,172,3,A)+tx(385,163,'R',A)+dot(x,z,7,ok?G:R,'#fff',2)+(ok?tx(x,z-16,h===2.5?'N = 0':'N = '+num(2*h-5)+' mg',G):tx(x+15,z-8,'脱轨',R,17,'start'));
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
 let left=a*15,right=b*20,total=left-right;
 let k=path('M256 104 L296 167 L216 167 Z',I,1,I)+box(55,97,449,14,A)+dot(256,104,5,'#fff')+tx(256,190,'O',I,17)
   +line(112,73,448,73,A,1.5)+tx(184,61,'1.5 m')+tx(352,61,'2.0 m')+line(256,66,256,97,A,1.5,'3 4');
 for(let [x,m,c] of [[112,a,B],[448,b,O]]){
   k+=line(x,67,x,97,A,1.5,'3 4')+line(x,107,x,136,I,2.4)+box(x-37,134,74,36,c,5)+tx(x,158,num(m)+' kg','#fff');
   k+=ar(x,170,x,170+m*9,c,3);
 }
 k+=tx(272,25,total===0?'平衡':total>0?'逆时针加速':'顺时针加速',total===0?G:total>0?B:O,20);
 return [k,[['左力矩',num(left)+' N·m'],['右力矩',num(-right)+' N·m'],['合力矩',num(total)+' N·m']]]
 }],
 [[['轨道半径','r₀',1,4,.1,4]],'参考圆轨道半径为 r₀，参考周期 4 秒仅用于演示。改变半径，比较速率、周期和总机械能的绝对值。两轨道的总能量均为负。箭头仅表示方向。',([r],p)=>{
 let a=p*2*Math.PI,x=255+r*27*Math.cos(a),y=125-r*27*Math.sin(a);
 let k=dot(255,125,27,'none',L,2)+dot(255,125,27*r,'none','#6d9eee',2)+line(255,125,x,y,'#6693ce',1.5,'3 4')+ball(255,125,9)+tx(85,130,'r = '+num(r)+' r₀',A)+tx(459,114,'引力',R)+tx(459,145,'速度',G)+ar(409,107,380,107,R,2.5)+ar(380,139,409,139,G,2.5)+ar(x,y,x-17*Math.cos(a),y+17*Math.sin(a),R)+ar(x,y,x-44*Math.sin(a),y-44*Math.cos(a),G)+dot(x,y,6.8,O,'white',1.3);
 return [k,[[orbitRatio('v'),num(1/Math.sqrt(r),3)],[orbitRatio('T'),num(r**1.5,3)],[orbitRatio('E',true),num(1/r,3)]],4*r**1.5]
 }],
 [[['质量','kg',.25,4,.25,1],['劲度系数','N/m',1,16,1,4]],'振幅固定为 0.20 m，从正端点静止释放。图线表示前 4 秒的位移，圆点对应上方振子的当前位置。',([m,k],p)=>{
 let w=Math.sqrt(k/m),period=2*Math.PI/w,t=p*4,cs=Math.cos(t*w),x=303+137*cs;
 let a=box(42,31,13,52,A)+line(51,83,502,83,A,2)+line(303,10,303,94,A,1.4,'4 4')+tx(303,109,'x = 0',A,15)+path('M 55,58 '+seq(18,i=>'L'+(55+(x-82)*(i+1)/19)+','+(i%2?72:44)+' ')+'L'+(x-27)+',58',A,2.6)+box(x-28,36,56,46,B,6)+tx(x,65,'m','#fff',19)+tx(510,27,num(t,1)+' s',B);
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
 [[['重物到铰链的距离','m',0,4,.1,3]],'把重物向梁端移。绳的竖直分量承担的力矩变大，铰链承担的向上分力随之减小。',([d])=>{
 const ty=(120*2+80*d)/4,t=ty*5/3,rx=t*4/5,ry=200-ty;
 const x=90+48*d, px=363+42*d, py=202-.7*t;
 const beam=box(68,7,17,177,'#dce6f5')+seq(12,i=>line(68,21+14*i,85,7+14*i,L,1.7))+
   line(86,7,86,184,I,3)+line(90,12,282,156,'#779fec',2.5)+box(86,150,201,12,I,3)+
   ar(282,156,282-.8*t*.65,156-.6*t*.65,B,4)+
   dot(90,12,4,I)+dot(90,156,5,'#fff',I,2)+tx(54,161,'O',I,20)+tx(303,162,'B',I,20)+
   tx(54,23,'A',I,19)+tx(213,85,'T',B,20)+tx(185,138,'120 N',I,18)+
   line(x,159,x,185,I)+box(x-33,184,66,31,'#ffe4cf',4)+tx(x,205,'80 N','#963c0a',17)+
   line(90,219,90,237,A,1.6)+line(x,219,x,237,A,1.6)+line(90,229,x,229,A,1.6)+tx(67,235,'d',O,18);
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
 sliders.forEach(s=>s.oninput=()=>{if(!active&&n!==6)p=0;caption();paint()});
 $('#reset').onclick=()=>{stopLab();p=n===6?.07:0;active=false;caption();sliders.forEach((s,i)=>s.value=params[i][5]);paint()};
 paint()
}
