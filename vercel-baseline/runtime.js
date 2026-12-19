if(isEnglish){(()=>{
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
 [[['Launch speed','m/s',10,26,1,20],['Launch angle','°',15,75,1,30]],'Equal launch and landing heights, g = 10 m/s². Neglect drag. The dashed path uses the same speed at 45°. Compare 30° and 60°. ',([v,d],p)=>{
 let t=d*Math.PI/180,g=10,h=v*v*Math.sin(t)**2/(2*g),r=v*v*Math.sin(2*t)/g,T=2*v*Math.sin(t)/g,s=6.4,x=48+r*s,y=218-h*s,u=v*v/g*s,X=48+r*s*p,Y=218-4*h*s*p*(1-p),vx=v*Math.cos(t),vy=v*Math.sin(t)*(1-2*p);
 let a=seq(7,i=>line(48+64*i,16,48+64*i,218,'#dce7f8',1)+tx(48+64*i,241,10*i,A,15))+seq(3,i=>line(48,218-64*(i+1),530,218-64*(i+1),'#dce7f8',1)+tx(25,223-64*(i+1),10*(i+1),A,15));
 a+=ar(48,218,541,218,A,2)+ar(48,218,48,8,A,2)+tx(84,19,'y (m)',A)+tx(520,241,'x (m)',A)+path(`M48 218 Q${48+u/2} ${218-u/2} ${48+u} 218`,'#94add4',2.5,'none','6 6')+path(`M48,218 Q${(x+48)/2},${218-2*h*s} ${x},218`)+line((x+48)/2,218,(x+48)/2,y,B,1.5,'4 6')+dot(x,218,4);
 if(vy>=0||Y-vy*2.1<217)a+=ar(X,Y,X+vx*2.1,Y-vy*2.1,O);
 else a+=ar(X-vx*2.1,Y+vy*2.1,X,Y,O);
 return [a+ball(X,Y,8),[['Peak height',num(h)+' m'],['Range',num(r)+' m'],['Flight time',num(T)+' s']],T]
 }],
 [[['Inclination','°',8,55,1,30],['Kinetic friction coefficient','',0,.75,.05,.2]],'Mass 2 kg, g = 10 m/s², downhill is positive. Negative acceleration slows the sliding block. The forces share one scale. The green v shows the direction of motion.',([d,m])=>{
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
 return [a,[['Normal force',num(n)+' N'],['Kinetic friction',num(f)+' N'],['Acceleration',num(acc)+' m/s²']]]
 }],
 [[['Release height','R',1.5,4,.05,2.5],['Loop radius','m',.5,5,.5,2]],'Released from rest on a frictionless track, g = 10 m/s². Blue marks contact. Compare weight and normal force at the marked point on the right-hand diagram. The normal force vanishes at separation.',([h,r])=>{
 const y=227-h*55,ok=h>=2.5,t=Math.acos(Math.max(-1,-2*(h-1)/3)),x=294+55*Math.sin(t),z=172+55*Math.cos(t);
 const normal=Math.max(0,2*h-5),force=forceScale(43); // in units of mg
 let a=line(22,227,365,227,L)+path(`M65,${y} C105,${y+28} 127,227 237,227 L294,227`)+dot(294,172,55,'none',L,4)+path(`M294 227 A55 55 0 0 0 ${x} ${z}`,B,4)+ball(65,y,6)+line(39,y,39,227,A,1.5,'5 4')+tx(22,(y+227)/2+5,'h',A)+line(294,172,349,172,A,1.5,'3 4')+dot(294,172,3,A)+tx(320,165,'R',A)+dot(x,z,7,ok?G:R,'#fff',2);
 a+=tx(294,91,ok?(normal?'N = '+num(normal)+' mg':'N = 0'):'Separation',ok?G:R)
   +line(389,20,389,230,L,1.5)+tx(432,43,'mg',R)+tx(509,43,normal?'N':'N = 0',B)
   +line(410,62,531,62,L,2)+force('mg',432,62,0,1,R)+force('N',509,62,0,normal,B);
 return [a,[['Release height',num(h*r)+' m'],['Speed at top',ok?num(Math.sqrt(20*r*(h-2)))+' m/s':'Unreached'],['Contact',!ok?'Lost':h===2.5?'Threshold':'Maintained']]]
 }],
 [[['A initial velocity','m/s',0,6,.5,3],['B initial velocity','m/s',-8,-.5,.5,-3]],'The carts stick. Right is positive. Neglect external horizontal impulse. Set total momentum to zero and compare kinetic energies.',([a,b])=>{
 let p=2*a+b,v=p/3,loss=a*a+b*b/2-1.5*v*v;
 const cart=(x,y,big)=>box(x-34,y-37,68,34,big?B:O,6)+tx(x,y-14,(big?'2':'1')+' kg','#fff',16)+[-19,19].map(dx=>dot(x+dx,y,8,I)+dot(x+dx,y,3,'#bfcfe8')).join('');
 let k=tx(45,74,'Before',A)+tx(45,194,'After',A)+line(96,102,530,102,L,3)+line(96,222,530,222,L,3)+cart(147,93,true)+cart(459,93,false)+cart(266,213,true)+cart(334,213,false)+tx(147,42,num(a)+' m/s',B)+tx(459,42,num(b)+' m/s',O)+tx(300,159,num(v)+' m/s',G);
 if(a>0)k+=ar(188,74,188+15*a,74,B);
 k+=ar(418,74,418+15*b,74,O);
 if(v)k+=ar(300+76*Math.sign(v),194,300+76*Math.sign(v)+v*15,194,G);
 return [k,[['Momentum',num(p)+' kg·m/s'],['Final velocity',num(v)+' m/s'],['Kinetic energy lost',num(loss)+' J']]]
 }],
 [[['Left mass','kg',1,8,.5,4],['Right mass','kg',1,8,.5,3]],'Left arm 1.5 m, right arm 2.0 m. Fixed pivot, negligible rod mass, g = 10 m/s². Compare the two gravitational torques about O. Take counterclockwise as positive. Which way does the lever start to turn upon release?',([a,b])=>{
 const left=a*15,right=b*20,total=left-right,force=forceScale(.9);
 let k=path('M256 104 L296 167 L216 167 Z',I,1,I)+box(55,97,449,14,A)+dot(256,104,5,'#fff')+tx(256,190,'O',I,17)
   +line(112,73,448,73,A,1.5)+tx(184,61,'1.5 m')+tx(352,61,'2.0 m')+line(256,66,256,97,A,1.5,'3 4');
 for(let [x,m,c] of [[112,a,B],[448,b,O]]){
   k+=line(x,67,x,97,A,1.5,'3 4')+line(x,107,x,136,I,2.4)+box(x-37,134,74,36,c,5)+tx(x,158,num(m)+' kg','#fff');
   k+=force(x===112?'left':'right',x,170,0,m*10,c);
 }
 k+=tx(272,25,total===0?'Equilibrium':total>0?'Counterclockwise acceleration':'Clockwise acceleration',total===0?G:total>0?B:O,20);
 return [k,[['Left torque',num(left)+' N·m'],['Right torque',num(-right)+' N·m'],['Net torque',num(total)+' N·m']]]
 }],
 [[['Orbital radius','r₀',1,4,.1,4]],'The reference orbit has radius r₀ and a 4 s demonstration period. The right panel centers on the satellite. Gravity (red) points inward and velocity (green) is tangent. Each uses its own fixed scale. Both orbital energies are negative.',([r],p)=>{
 const a=p*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=148+r*27*c,y=125-r*27*s;
 const gravity=1/(r*r),speed=1/Math.sqrt(r),force=forceScale(94); // in units of F₀
 const k=dot(148,125,27,'none',L,2)+dot(148,125,27*r,'none','#6d9eee',2)
   +line(148,125,x,y,'#6693ce',1.5,'3 4')+ball(148,125,9)+dot(x,y,6.8,O,'white',1.3)
   +tx(70,25,'r = '+num(r)+' r₀',A)+line(285,18,285,232,L,1.5)
   +tx(420,21,'Gravity  F = '+num(gravity,4)+' F₀',R)
   +tx(420,243,'Velocity  v = '+num(speed,3)+' v₀',G)
   +ar(420,125,420-77*speed*s,125-77*speed*c,G)
   +dot(420,125,5,O,'white',1.3)+force('gravity',420-5*c,125+5*s,-gravity*c,gravity*s,R);
 return [k,[[orbitRatio('v'),num(1/Math.sqrt(r),3)],[orbitRatio('T'),num(r**1.5,3)],[orbitRatio('E',true),num(1/r,3)]],4*r**1.5]
 }],
 [[['Mass','kg',.25,4,.25,1],['Spring constant','N/m',1,16,1,4]],'Amplitude 0.20 m, released from rest at the positive extreme. The graph shows displacement for the first 4 s. The spring force points toward equilibrium and vanishes there.',([m,k],p)=>{
 let w=Math.sqrt(k/m),period=2*Math.PI/w,t=p*4,cs=Math.cos(t*w),x=303+137*cs;
 let a=box(42,31,13,52,A)+line(51,83,502,83,A,2)+line(303,30,303,94,A,1.4,'4 4')+tx(303,109,'x = 0',A,15)+path('M 55,58 '+seq(18,i=>'L'+(55+(x-82)*(i+1)/19)+','+(i%2?72:44)+' ')+'L'+(x-27)+',58',A,2.6)+box(x-28,36,56,46,B,6)+tx(x,65,'m','#fff',19)+tx(510,27,num(t,1)+' s',B);
 const spring=-k*.2*cs;
 a+=forceScale(39)('spring',x,20,spring,0,O)+tx(73,24,'Fₛ = '+num(spring)+' N',O,16);
 let pts=seq(241,i=>(i?'L':'M')+(68+i*1.9)+' '+(180-45*Math.cos(i*w/60))+' ');
 a+=line(68,180,536,180,A,1.5)+line(68,121,68,234,A,1.5)+tx(42,140,'+A',A,15)+tx(42,230,'−A',A,15)+tx(548,185,'t',A)+path(pts,B,2.4)+dot(68+456*p,180-45*cs,5,O)+seq(4,i=>tx(68+114*(i+1),244,i+1+' s',A,14));
 return [a,[['Period T',num(period)+' s'],['Frequency f',num(1/period)+' Hz'],['Peak speed',num(.2*w)+' m/s']],4]
 }],
 [[['Outlet area','cm²',2,12,.5,4],['Inlet speed','m/s',.5,3,.25,2]],'Inlet area 8 cm², water density 1000 kg/m³. Steady horizontal flow with negligible viscosity. A negative drop indicates higher outlet pressure.',([a,v])=>{
 let v2=8*v/a,press=(v2*v2-v*v)*.5,r=57*Math.sqrt(a/8),s=Math.min(36,130/Math.max(v,v2));
 let up=`M30 68 H164 C242 68 274 ${125-r} 362 ${125-r} H530`,down=`M530 ${125+r} H362 C274 ${125+r} 242 182 164 182 H30`;
 let k=path(up+' '+down.replace('M','L')+'Z','none',0,'#b8e7ff')+path(up,A,4)+path(down,A,4);
 for(let i of [-.62,0,.62])k+=path(`M32 ${125+57*i} H164 C242 ${125+57*i} 274 ${125+r*i} 362 ${125+r*i} H528`,'#5295c4',1.2,'none','6 4')+ar(48,125+i*57,48+v*s,125+i*57,B,2.7)+ar(378,125+i*r,378+v2*s,125+i*r,B,2.7);
 k+=tx(102,42,'A₁ = 8 cm²')+tx(434,32,'A₂ = '+num(a)+' cm²')+tx(102,224,'v₁ = '+num(v)+' m/s',B)+tx(434,230,'v₂ = '+num(v2)+' m/s',B);
 return [k,[['Volume flow rate',num(.8*v)+' L/s'],['Outlet speed',num(v2)+' m/s'],['Pressure drop',num(press)+' kPa']]]
 }],
 [[['Distance from hinge to load','m',0,4,.1,3]],'Moving the load outward increases tension and the horizontal hinge force, while the vertical hinge force decreases. The weights stay constant. All five arrows share one scale.',([d])=>{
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
 return [beam+graph,[['Tension T',num(t,1)+' N'],['Hinge force Rₓ',num(rx,1)+' N'],['Hinge force Rᵧ',num(ry,1)+' N']]]
 }]
];
let anim=0;
function stopLab(){cancelAnimationFrame(anim)}
function createLab(n,modelId){
 if(modelId==='m25')n=9;
 const [params,info,draw]=labs[n-1];
 let p=n===6?.07:0,active=false,sec=4,last=0;
 $('#lab').innerHTML=`<div class="line"><b>${ic('SlidersHorizontal',17)}Interactive simulation</b>${[1,6,7].includes(n)?'<button id="play">'+ic('Play',16)+'Play</button>':''}<button id="reset">${ic('RotateCcw',15)}Reset</button></div><div class="diagram"></div><div class="readings" aria-live="polite"></div><div class="sliders">${params.map(([label,dim,min,max,step,start],i)=>`<label><span class="line">${label}<output for="slider${i}"></output></span><input type="range" aria-label="${label}" id="slider${i}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('')}</div><p>${info}</p>`;
 const sliders=$$('.sliders input'),graphic=$('.diagram'),play=$('#play');
 function paint(update=true){
  const [shape,readings,duration]=draw(sliders.map(s=>+s.value),p);
  sec=duration||4;graphic.innerHTML=fig(shape,id(modelId).name+' diagram');
  if(update){
   sliders.forEach((s,i)=>{let v=num(+s.value)+' '+params[i][1];s.setAttribute('aria-valuetext',v);s.previousElementSibling.querySelector('output').textContent=v});
   $('.readings').innerHTML=readings.map(([label,value])=>`<div><small>${label}</small><strong>${value}</strong></div>`).join('')
  }
 }
 function caption(){if(play)play.innerHTML=active?ic('Pause',16)+'Pause':ic('Play',16)+(p>=1?'Replay':'Play')}
 function tick(t){if(!active||!graphic.isConnected)return;if(last)p+=Math.min(70,t-last)/1000/sec;last=t;if(p>=1){if(n===6)p%=1;else{p=1;active=false;caption()}}paint(false);if(active)anim=requestAnimationFrame(tick)}
 if(play)play.onclick=()=>{stopLab();if(p>=1)p=0;active=!active;last=0;caption();if(active)anim=requestAnimationFrame(tick)};
 sliders.forEach(s=>s.oninput=()=>{if(!active&&n===1)p=0;caption();paint()});
 $('#reset').onclick=()=>{stopLab();p=n===6?.07:0;active=false;caption();sliders.forEach((s,i)=>s.value=params[i][5]);paint()};
 paint()
}

'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=$('main'),dlg=$('dialog');
const searchLabel=dlg.getAttribute?.('aria-label')||'Site search';
const {topics:T,models:M}=BANK;
const release=typeof embedded==='undefined'?document.documentElement?.dataset?.release:'';
const labels=['Kinematics','Force and Translational Dynamics','Work, Energy, and Power','Linear Momentum','Torque and Rotational Dynamics','Energy and Momentum of Rotating Systems','Oscillations','Fluids'];
const titles=['Kinematics','Force and Translational Dynamics','Work, Energy, and Power','Linear Momentum','Torque and Rotational Dynamics','Energy and Momentum of Rotating Systems','Oscillations','Fluids'];
const U=labels.map((name,i)=>({name,en:isEnglish?'':titles[i],id:'u'+(i+1),n:i+1,weight:i===1||i===2?'18%–23%':i===5||i===6?'5%–8%':'10%–15%',topics:T.filter(t=>+t.ref[0]===i+1)}));
const groups={MR:['Derivation','Mathematical Routines','Start with physical laws and constraints. Eliminate intermediate variables and check units and limiting cases.'],TBR:['Representations','Translation Between Representations','Connect graphs, verbal descriptions and equations through slopes, areas, directions and endpoints.'],ED:['Experimental design','Experimental Design and Analysis','Identify variables, measurements and ways to reduce uncertainty. Interpret the fitted slope or intercept.'],QQT:['Qualitative reasoning','Qualitative/Quantitative Translation','Predict in physical terms before deriving a result. Identify the term that supports or revises the prediction.']};
const nav={home:'Overview',concepts:'Concepts',models:'Models',practice:'Practice',mock:'Mock Exam',formulas:'Equations'},kind={t:'Topic',m:'Model',u:'Unit'};
const DB=[...U,...T,...M],id=k=>DB.find(t=>t.id===k),unit=x=>U[+(x.n||x.ref[0])-1],topic=x=>T.find(t=>t.ref===x.ref),name=x=>x.name||topic(x).name+' · '+x.type;
const wm='Henry Huang · WLSA Shanghai Academy',students=`<span class="studentByline" lang="en">Student Collaborators: <span>Kenneth Yao</span>, <span>Silas Hao</span>, <span>Victor Dong</span></span>`,stamp=`<span class="wm">${wm}${students}</span>`,official='https://apcentral.collegeboard.org/courses/ap-physics-1',pdf='https://apcentral.collegeboard.org/media/pdf/ap-physics-1-';
const img=s=>typeof embedded==='undefined'?'art/'+s:embedded['art/'+s],download=typeof embedded==='undefined'?`<a download="AP_Physics_1_2027.zip" href="AP_Physics_1_2027.zip?v=${release||'2'}">Download offline edition</a>`:'';
const ic=(s,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[s]}</svg>`;
const btn=(h,label,icon='',c='blue')=>`<a class="btn ${c}" href="#${h}">${icon?ic(icon):''}${label}</a>`;
const print=`<button class="btn quiet print" data-do="print">${ic('Printer')}Print</button>`;
const state={done:[],saved:[],last:'',view:'grid'},key='hh-physics-27-v2';
let temporary=false;try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{temporary=true}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary=true}}
function toggle(k,x){let set=new Set(state[k]);set.has(x)?set.delete(x):set.add(x);state[k]=[...set];save();return set.has(x)}
const done=x=>state.done.includes(x.id),count=u=>u.topics.filter(done).length;
let page,route,toastClock;
function flash(msg){let e=$('#toast');e.textContent=msg;e.hidden=false;e.className='show';clearTimeout(toastClock);toastClock=setTimeout(()=>e.className='',1600)}
function mark(x,full=false){let y=state.saved.includes(x.id);return `<button class="mark ${full?'btn quiet':''} ${y?'filled':''}" data-save="${x.id}" aria-pressed="${y}" aria-label="${y?'Remove bookmark ':'Bookmark'}${name(x)}">${ic('Bookmark',19)}${full?(y?'Saved':'Bookmark'):''}</button>`}
const tag=u=>`<span class="tag c${u.n}">UNIT ${u.n}</span>`;
function frame(){
 const active=({t:'concepts',u:'concepts',m:'models'})[id(page)?.id[0]]||page;
 $('header').innerHTML=campus.navigation(active);
 $('footer').innerHTML=`<div><b>${wm} · V3.0</b>${students}<p>${temporary?'Browser storage unavailable. Progress is temporary.':'Progress, bookmarks and answers are stored in this browser only.'}</p></div><div class="links"><a href="#guide">Exam guide</a><a href="#guide/sources">Course framework</a><a href="#practice/wrong">Corrections</a><a href="#ai">AI study</a>${download}</div>`
}
function home(){return campus.home()}
const heading=(h,p,act='')=>`<div class="heading"><div><h1>${h}</h1><p>${p}</p></div><div>${act}${stamp}</div></div>`;
const crumb=arr=>`<div class="crumb"><a href="#home">Overview</a>${arr.map(([url,label])=>ic('ChevronRight',14)+(url?`<a href="#${url}">${label}</a>`:label)).join('')}${stamp}</div>`;
const eq=t=>`<div class="equations">${t.math.split(';</math>').join('').split(';<math').map((m,j)=>'<span>'+(j?'<math':'')+m+'</span>').join('')}</div>`;
const per=(arr,x)=>arr.filter(t=>unit(t)===unit(x)),rel=(arr,x)=>per(arr,x).sort((a,b)=>Number(b.ref===x.ref)-Number(a.ref===x.ref));
const demo=x=>['m1','m4','m7','m10','m13','m16','m19','m22','m25'].includes(x.id);
function tabs(items,active,fn){return `<div class="tabs">${Object.entries(items).map(([k,t])=>`<a class="${k==active?'on':''}" href="#${fn(k)}">${t}</a>`).join('')}</div>`}
function row(t){
 return `<div class="row paper"><a href="#${t.id}">${t.id[0]==='t'?'<b>'+t.ref+'</b>':tag(unit(t))}<div><strong>${name(t)}</strong><small>${t.en||kind[t.id[0]]+' · '+t.ref}</small></div>${done(t)?ic('CircleCheck'):''}</a>${mark(t)}</div>`
}
function formula(t){return `<article class="formula"><div class="line"><a href="#${t.id}"><b>${t.ref}</b>　${t.name}</a>${mark(t)}</div>${eq(t)}<p>${t.idea}</p><details><summary>Applications and common errors</summary><p>${t.use}</p><p>${t.note}</p></details></article>`}
function list(){
 if(page!=='formulas')return lessons.index();
 const sel=route[1]||'all';
 const act=`<div class="actions">${print}<a class="btn blue" href="${pdf}equations-sheet.pdf" target="_blank" rel="noopener">${ic('FileText')}Official equation sheet</a></div>`;
 return heading(nav[page],'Review relationships and assumptions by unit. Select a title to return to the topic.',act)+reviewHandbook()
  +tabs(Object.fromEntries([['all','All units'],...U.map(u=>[u.id,'Unit '+u.n])]),sel,k=>page+'/'+k)
  +U.filter(u=>sel==='all'||sel===u.id).map(u=>`<div class="line group"><a href="#${u.id}">${tag(u)}<h2>${u.name}</h2></a><small>MCQ ${u.weight}</small></div><div class="paper">${u.topics.map(formula).join('')}</div>`).join('')
}
function unitPage(u){
 let first=u.topics.find(t=>!done(t))||u.topics[0];
 return crumb([['concepts','Concepts'],['',u.name]])+`<section class="banner paper c${u.n}"><div>${tag(u)}<h1>${u.name}</h1><p>${u.en}</p><b>MCQ weight ${u.weight}　 ·　${count(u)} / ${u.topics.length} topics mastered</b></div><img src="${img(u.n+'.webp')}" alt=""></section>
 <div class="group line"><h2>Concepts</h2><div class="actions">${mark(u,true)}${btn(first.id,count(u)?'Resume':'Start review','BookOpen')}</div></div><div class="book-list">${u.topics.map(lessons.row).join('')}</div>
 <div class="group"><h2>Models</h2></div><div class="book-list">${lessons.models(u).map(lessons.row).join('')}</div>
 <div class="group line"><h2>Unit practice</h2>${btn('formulas/'+u.id,'Unit equations','Sigma','quiet')}</div>${practiceUI.unitLinks(u)}`
}
function empty(msg,sub,url,label){return `<section class="paper empty">${ic('BookMarked',35)}<h2>${msg}</h2><p>${sub}</p>${btn(url,label,'BookOpen')}</section>`}
function saved(){
 const a=state.saved.map(id).filter(Boolean).reverse();
 return heading('Saved','Collect units, topics, models and questions for later review.',btn('practice/wrong','Corrections','History','quiet'))+practiceUI.saved()+(a.length?'<div class="pair">'+a.map(row).join('')+'</div>':practiceUI.savedCount()?'':empty('No bookmarks yet','Use the bookmark icon beside a topic, model or question.','concepts','Explore topics'))
}
function guide(){
 const sources=[[official,'Course framework and unit weights'],[official+'/exam','2027 exam format and timing'],[pdf+'course-and-exam-description.pdf','Course and Exam Description (CED)'],[pdf+'course-and-exam-description-clarifications.pdf','Fall 2026 clarifications'],[pdf+'equations-sheet.pdf','Exam equation sheet'],[official+'/exam/past-exam-questions','Past FRQs and scoring guidelines']];
 return heading('2027 Exam guide','AP Physics 1 · Algebra-Based　·　Wednesday, May 5, 2027. Confirm the start time with your test center.',print)+
 `<section class="pair">${[['Multiple choice (MCQ)',42,85,'Use Bluebook to read and answer individual questions and shared-stimulus sets.'],['Free response (FRQ)',4,95,'Use Bluebook to read the prompts. Write answers in the paper booklet. One question of each type is included.']].map(([k,n,m,p])=>`<article class="paper exam"><h2>${k}</h2><div><b>${n} questions</b><b>${m} minutes</b><b>Weight 50%</b></div><p>${p}</p></article>`).join('')}</section>
 <div class="tip">Effective May 2027, the exam lasts 180 minutes. Approved calculators are permitted. The equation sheet is available in Bluebook and on paper.</div>
 <h2 class="group">Four free-response formats</h2><div class="pair">${Object.entries(groups).map(([k,[n,en,p]])=>`<a class="exam paper" href="#practice/frq/${k}"><h3>${n} · ${k}</h3><small>${en}</small><p>${p}</p><b>Practice this format</b></a>`).join('')}</div>
 <h2 class="group">Unit weights on the multiple-choice section</h2><div class="paper">${U.map(u=>`<a class="weightRow c${u.n}" href="#${u.id}">${tag(u)}<span>${u.name}</span><i style="--w:${parseInt(u.weight.split('–')[1])*100/23}%"></i><strong>${u.weight}</strong></a>`).join('')}</div>
 <h2 class="group">Science practices and response strategies</h2><div class="three">${[['Creating Representations · SP 1','FRQ weight 20%–35%. Label quantities and units. Check scales, intercepts, slopes and endpoints. Identify the source of every external force on a free-body diagram.'],['Mathematical Routines · SP 2','FRQ weight 30%–40%. Derive symbolically and eliminate unknowns. Check dimensions, limits and signs. Use ratios for comparisons.'],['Scientific Questioning and Argumentation · SP 3','FRQ weight 35%–45%. Specify equipment, variables, controls, data collection and uncertainty reduction. Explain how evidence supports the claim.']].map(([n,s])=>`<article class="exam paper"><h3>${n}</h3><p>${s}</p></article>`).join('')}</div>
 <h2 class="group" id="sources">College Board resources</h2><section class="pair">${sources.map(([url,txt])=>`<a href="${url}" target="_blank" rel="noopener" class="resource paper">${ic('FileText')}${txt}${ic('SquareArrowOutUpRight',16)}</a>`).join('')}</section>
 <p class="disclaimer">${practiceUI.sourceNote()}</p>
 ${download?`<div class="tip"><b>${download}</b>　Extract the archive and open the HTML file in a browser. Download a fresh copy after updates. The archive excludes personal progress. Official links require internet access.</div>`:''}`
}
function render(stay=false){
 if(dlg.open)dlg.close();stopLab();
 route=location.hash.slice(1).split('/');page=route[0]||'home';
 if(page==='levels'||page==='drill'||/^[qf]\d+$/.test(page)){
  location.replace((typeof embedded==='undefined'?'classic/':'classic/AP_Physics_1_Henry_Huang.html')+'?lang='+(isEnglish?'en':'zh')+location.hash);return;


 }
 if(page!=='practice')practiceUI.leave();
 let x=id(page),k=x?.id[0];
 let fn={mock:mockExam.view,dashboard:study.dashboard,home,guide,concepts:list,formulas:list,models:list,practice:practiceUI.view,saved,ai:aiStudy.view}[page];
 if(x)fn=()=>({t:lessons.page,u:unitPage,m:lessons.page}[k])(x);
 mockExam.unmount();
 frame();
 root.innerHTML=(typeof fn==='function'?fn:home)();
 if(page==='mock')mockExam.mount();
 campus.mount(stay);
 const reader=practiceUI.inReader()||mockExam.testing();
 document.documentElement.lang=reader||isEnglish?'en':'zh-CN';
 dlg.setAttribute('aria-label',reader?'Practice tools':searchLabel);
 document.title=(page==='mock'?'Mock Exam':reader?'Practice':x?name(x):nav[page]||({guide:'Exam guide',saved:'Saved'})[page]||'Review Guide')+' · AP Physics 1 | Henry Huang';
 if($('#lab'))createLab(unit(x).n,x.id);
 if(!stay){root.focus({preventScroll:true});if(page==='guide'&&route[1]==='sources')$('#sources').scrollIntoView();else window.scrollTo(0,0)}
}
const aliases={'1.3':'graphs v-t x-t a-t','1.5':'parabola horizontal launch oblique launch projectile','2.2':'fbd free-body diagram','2.5':'Newton II F=ma','2.6':'gravitation','2.7':'kinetic friction','2.8':'Hooke’s law','2.9':'centripetal force centripetal','3.4':'energy conservation mechanical energy','3.3':'gravitational potential energy elastic potential energy','4.2':'impulse momentum theorem f-t','5.3':'torque','5.4':'moment of inertia','6.6':'satellite orbit orbital','7.2':'pendulum pendulum','8.3':'buoyancy Archimedes','8.4':'Bernoulli flow rate continuity equation'};
const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s–-]/g,'');
const study = (()=>{
 const t=trLevel, title=t('Student dashboard','学习中心'), storage='wlsa-ap1-sources-log-v1',day=86400000;
 const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=()=>dateKey(new Date()), dateLabel=ms=>ms?new Date(ms).toLocaleString(isEnglish?'en-GB':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):t('Imported','历史导入');
 const kinds=['MCQ','FRQ'];
 const topicIndex=q=>T.findIndex(x=>x.ref===q.ref);
 let log,volatile=false,revision=0;
 try{log=JSON.parse(localStorage.getItem(storage)||'null')}catch{volatile=true}
 const saveLog=()=>{try{localStorage.setItem(storage,JSON.stringify(log))}catch{volatile=true}};
 const known=new Map(PRACTICE.map(q=>[q.id,q]));
 // An event's key is an item ID. A submitted item's key is its answer key.
 // Keep the original responses and first verdict even after repeated reloads.
 function reconcile(e,q,item=false){
  if(q.promptVersion && e.promptVersion!==q.promptVersion){
   e.unscored=true;
   return
  }
  if(q.id!=='WE-35'&&q.id!=='WS-19')return;
  if(typeof e.answer!=='string'||e.answer.length!==1||!q.choices.includes(e.answer))return;
  const ok=e.answer===q.key;
  if(e.ok!==ok){e.originalOk??=e.ok;e.ok=ok}
  if(item&&e.key!==q.key){e.originalKey??=e.key;e.key=q.key}
 }
 function clean(value){
  const events=[];
  if(Array.isArray(value?.events))for(const e of value.events){
   const q=known.get(e?.key);
   if(!q||typeof e.ok!=='boolean'||!Number.isFinite(e.at))continue;
   reconcile(e,q);
   const ref=q.parts&&Object.hasOwn(q.parts,e.ref)?e.ref:q.ref;
   events.push({...e,i:T.findIndex(x=>x.ref===ref),ref,k:q.kind==='MCQ'?0:1})
  }
  const attempts=Array.isArray(value?.attempts)?value.attempts.filter(a=>a?.finished&&/^[a-z0-9-]+$/.test(a.uid)&&Array.isArray(a.items)&&a.items.length&&a.items.every(e=>known.has(e?.id))):[];
  for(const a of attempts)for(const e of a.items)reconcile(e,known.get(e.id),true);
  return {attempts,events,seconds:value?.seconds||{}}
 }
 log=clean(log);
 window.addEventListener('storage',e=>{if(e.key===storage&&!volatile){try{log=clean(JSON.parse(e.newValue));revision++}catch{}}});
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
  tick();revision++;log.events.push({i,ref:T[i].ref,key,k,ok,answer,promptVersion:known.get(key)?.promptVersion,at:Date.now(),seconds:active});active=0;saveLog()
 };
 const counted=e=>!e.unscored;
 const auto=e=>e.k===0&&counted(e), pct=events=>events.length?Math.round(100*events.filter(e=>e.ok).length/events.length):null;
 const percent=x=>x==null?'—':x+'%';
 function mistakes(){
  const items=new Map();
  for(const e of log.events){
   if(!counted(e)||e.ok===null)continue;
   // One prompt can have several weak subparts. A pass or a miss on
   // one topic must not replace a scheduled review on another.
   const key=e.key+'@'+e.ref,prev=items.get(key);
   if(!e.ok)items.set(key,{...e,stage:0,due:0});
   else if(prev&&e.at>=prev.due){
    const stage=prev.stage+1;
    if(stage>3)items.delete(key);
    else items.set(key,{...e,stage,due:e.at+[0,1,3,7][stage]*day})
   }
  }
  return [...items.values()].sort((a,b)=>a.due-b.due)
 }
 const routeFor=e=>'practice/item/'+e.key+(e.ref!==known.get(e.key).ref?'/'+T[e.i].id:'');
 function trend(graded){
  const recent=graded.filter(e=>e.at).slice(-50);
  const points=recent.map((e,i)=>[12+396*i/Math.max(1,recent.length-1),100-.88*pct(recent.slice(Math.max(0,i-9),i+1))]);
  return `<section class="paper"><h2>${t('Accuracy trend','正确率趋势')}</h2><small>${t('Up to 50 recent graded attempts. Each point shows accuracy over the last 10 attempts so far, or fewer at the start.','最近 50 次自动判分，每个点统计图内截至该题的最近 10 次，不足按实际次数计算。')}</small>${points.length?`<svg viewBox="0 0 462 118" role="img" aria-label="${percent(pct(recent.slice(-10)))}"><path d="M12 12H408 M12 56H408 M12 100H408" stroke="#dce4f2"/><g fill="#45618a" font-size="11"><text x="416" y="16">100%</text><text x="416" y="60">50%</text><text x="416" y="104">0%</text></g><polyline points="${points.join(' ')}" stroke="#2259ef" stroke-width="2.5" fill="none"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#2259ef"/>`).join('')}</svg><b>${t('Latest','最近')} · ${percent(pct(recent.slice(-10)))}</b>`:anchor('practice',t('Start practice','开始练习'))}</section>`
 }
 const anchor=(url,s)=>`<a class="studyLink" href="#${url}">${s} →</a>`;
 function links(i){
  return `<div class="studyLinks">${anchor('practice/topic/'+T[i].id,t('Practice this topic','练这个考点'))}${anchor(T[i].id,t('Review','回顾考点'))}</div>`
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-report]'))report()});
 function stats(){
  const graded=log.events.filter(auto);
  // Use the same first-try evidence as selection. Repeated answers still
  // belong in the overall score, the history and the exported attempt count.
  const first=new Map();
  for(const e of graded)if(!first.has(e.key))first.set(e.key,e);
  const initial=[...first.values()];
  return T.map((x,i)=>{
   const a=graded.filter(e=>e.i===i);
   return {i,x,a,score:pct(a),recent:pct(initial.filter(e=>e.i===i).slice(-5))}
  })
 }
 function radar(){
  const point=(j,v)=>[130+Math.sin(j*Math.PI/4)*v,115-Math.cos(j*Math.PI/4)*v];
  const poly=r=>U.map((u,j)=>point(j,r(u))).join(' ');
  return `<svg role="img" aria-label="${t('Unit mastery','单元掌握度')}" viewBox="0 0 260 230">${[20,40,60,80].map(r=>`<polygon fill="none" stroke="#ccd9ef" points="${poly(()=>r)}"/>`).join('')}${U.map((u,j)=>`<path stroke="#d9e4f6" d="M130 115L${point(j,80)}"/><text text-anchor="middle" x="${point(j,100)[0]}" y="${point(j,100)[1]+4}" font-size="12" fill="#274276">U${j+1}</text>`).join('')}<polygon stroke-width="2.5" stroke="#205ce0" fill="#3976ff40" points="${poly(u=>80*practiceUI.masteredCount(u)/Math.max(1,practiceUI.capacity(u)))}"/></svg>`
 }
 const resultText=e=>e.unscored?t('Not scored (retired question)','旧版题目不计分'):e.k===1&&e.ok?t('Checked','已自查'):e.ok?t('Correct','正确'):t('Review','需复习');
 function dashboard(){
  tick();
  const s=stats(),all=log.events,graded=all.filter(auto),queue=mistakes(),due=queue.filter(e=>e.due<=Date.now());
  const weak=s.filter(z=>z.recent!==null&&z.recent<80&&!practiceUI.mastered(z.x)).sort((a,b)=>a.recent-b.recent||b.a.length-a.a.length).slice(0,4);
  const focus=practiceUI.focus();
  const cal=Array.from({length:35},(_,j)=>{let d=new Date();d.setDate(d.getDate()-34+j);let key=dateKey(d),num=all.filter(e=>e.at&&dateKey(new Date(e.at))===key).length;return {key,num,sec:log.seconds[key]||0}});
  const duration=sec=>Math.floor(sec/60)+' min '+sec%60+' s';
  const card=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
  return `<div class="study"><div class="line"><h1>${title}</h1><button class="btn quiet" data-report>↓ ${t('Export CSV','导出报告')}</button></div>
  <p>${volatile||temporary?t('Storage unavailable. Changes may not persist.','存储不可用，当前记录可能无法保存。'):t('Saved on this browser. Only MCQs count toward accuracy.','仅保存在当前浏览器，正确率只统计选择题。')}</p>
  ${classicMenu()}<div class="studyNums">${card(t('Graded attempts','自动判分次数'),graded.length)}${card(t('Accuracy','累计正确率'),percent(pct(graded)))}${card(t('Proficient topics','练习达标'),practiceUI.masteredCount()+' / '+practiceUI.capacity())}${card(t('Due now','待复习'),new Set(due.map(e=>e.key)).size)}</div>
  <section class="studyFocus">${practiceUI.nextStep(focus)}</section>
  <div class="studyGrid"><section class="paper"><h2>${t('Unit mastery','单元掌握度')}</h2><small>${t('Share of eligible Practice Book topics verified','按练习中达到掌握标准的考点比例计算')}</small>${radar()}
  ${U.map(u=>`<a class="studyRow" href="#${u.id}"><span>U${u.n} · ${u.name}</span><b>${practiceUI.capacity(u)?practiceUI.masteredCount(u)+'/'+practiceUI.capacity(u):'—'}</b></a>`).join('')}</section>
  <section class="paper"><h2>${t('Study calendar','学习日历')}</h2><small>${t('Last 35 days · darker means more attempts','近 35 天 · 颜色越深表示练习次数越多')}</small>
  <div class="studyCal">${cal.map(d=>`<button title="${d.key} · ${d.num} · ${duration(d.sec)}" data-day="${d.key}" style="--shade:${d.num>5?4:d.num>2?3:d.num?2:d.sec?1:0}">${d.key.slice(-2)}</button>`).join('')}</div>
  <p id="daily">${today()} · ${cal[34].num} ${t('attempts','次作答')} · ${duration(cal[34].sec)}</p>
  <small>${t('Estimated active time, paused after 90 s of inactivity. Select a day for details.','估算前台活跃时间，静置 90 秒后暂停。点日期查看详情。')}</small>
  <h2>${t('Practice mix','练习分布')}</h2>
  ${kinds.map((l,k)=>{let a=all.filter(e=>e.k===k&&counted(e));return `<div class="studyRow"><span>${l}</span><b>${a.length} · ${k===0?percent(pct(a)):t('Self-check','自查')}</b></div>`}).join('')}
  </section></div>${trend(graded)}
  <section class="paper"><h2>${t('Focus areas','薄弱点推荐')}</h2><small>${t('Below 80% on first attempts at the latest five distinct MCQs per topic. Proficient topics are excluded.','每个考点最近 5 道不同选择题的首答正确率低于 80%，不足 5 道按已有记录计算。已达标考点不列入。')}</small>
  ${weak.map(z=>`<h3>${z.x.ref} · ${z.x.name} · ${z.recent}%</h3>${links(z.i,z.a.at(-1)?.key)}`).join('')||t('No flagged topics yet.','暂无标记的薄弱考点。')}</section>
  <section class="paper"><h2>${t('Topic accuracy','考点正确率')}</h2><small>${t('MCQs including retries. Choose a topic to practice.','选择题含重试。横线表示未练习，点击考点即可开始。')}</small>
  ${U.map(u=>`<div class="studyHeat"><b>U${u.n}</b>${s.filter(z=>unit(z.x)===u).map(z=>`<a href="#practice/topic/${z.x.id}" title="${z.x.name}" style="background:${z.score===null?'#eef2f7':z.score<60?'#ffdfd4':z.score<80?'#ffefbd':'#bceedd'}">${z.x.ref}<strong>${percent(z.score)}</strong></a>`).join('')}</div>`).join('')}</section>
  <section class="paper"><h2>${t('Spaced review','错题与间隔复习')}</h2><small>${t('Correct an error, then revisit after 1, 3 and 7 days. Early attempts do not advance the schedule.','订正后依次间隔 1、3、7 天复习，提前答对不跳级。')}</small>
  ${queue.map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}</span><b>${e.due<=Date.now()?t('Due','待复习'):dateKey(new Date(e.due))} →</b></a>`).join('')||'<p>'+t('No reviews pending.','暂无待复习题。')+'</p>'}</section>
  <section class="paper"><h2>${t('Practice history','答题历史')}</h2><small>${t('Latest 30 entries · export for full history. Time estimates cover active time since navigation or the last answer.','最近 30 条，导出可查看全部。用时估算从进入页面或上次提交开始。')}</small>
  ${all.slice(-30).reverse().map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${T[e.i].ref} · ${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}<small>${dateLabel(e.at)} · ${e.at?duration(e.seconds||0):'—'}</small></span><b>${resultText(e)}</b></a>`).join('')||anchor('practice',t('Start practice','开始练习'))}</section></div>`
 }
 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-day]');if(b)$('#daily').textContent=b.title.replace(' · '+b.title.split(' · ')[1]+' · ',' · '+b.title.split(' · ')[1]+t(' attempts',' 次作答')+' · ')
 });
 function report(){
  const rows=[['WLSA AP Physics 1',today()],['Topic','Name','Attempts','Accuracy','Mastered'],...stats().map(z=>[z.x.ref,z.x.name,z.a.length,percent(z.score),practiceUI.mastered(z.x)]),[],['Date','Active seconds'],...Object.entries(log.seconds),[],['Local time','Topic','Type','Item','Response','Result','Active seconds','Bank','Question PDF','Question page','Guide PDF','Guide page'],...log.events.map(e=>[e.at?new Date(e.at).toLocaleString():'Imported',T[e.i].ref,kinds[e.k],e.key,e.answer??'',resultText(e),e.seconds??'',practiceUI.sourceName(known.get(e.key)),known.get(e.key).questionPdf,known.get(e.key).page,known.get(e.key).guidePdf,known.get(e.key).answerPage])];
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='AP1-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 // A single storage write commits the record and its dashboard events.
 // Older events have no attempt ID and are never removed by revocation.
 const attempt=uid=>log.attempts.find(a=>a.uid===uid);
 function sync(){
  if(!volatile)try{log=clean(JSON.parse(localStorage.getItem(storage)||'null'))}catch{volatile=true}
 }
 function post(a,e){
  const q=known.get(e.id),ref=practiceRef(q,e.ref);
  log.events.push({i:T.findIndex(x=>x.ref===ref),ref,key:e.id,k:q.kind==='MCQ'?0:1,
   ok:e.ok,answer:e.answer||'',promptVersion:e.promptVersion,at:Date.now(),seconds:Math.round((e.ms||0)/1000),attempt:a.uid})
 }
 function submit(a){
  sync();
  if(attempt(a.uid))return;
  const entry=JSON.parse(JSON.stringify(a));
  log.attempts.push(entry);
  for(const e of entry.items)if(typeof e.ok==='boolean')post(entry,e);
  revision++;active=0;saveLog()
 }
 function assess(uid,key,ok){
  sync();
  const a=attempt(uid),e=a?.items.find(s=>s.id===key);
  if(!e||a.revoked||typeof e.ok==='boolean'||known.get(key)?.kind!=='FRQ')return false;
  e.ok=ok;post(a,e);revision++;saveLog();return true
 }
 function revoke(uid){
  sync();
  const a=attempt(uid);
  if(!a||a.revoked)return;
  a.revoked=true;
  log.events=log.events.filter(e=>e.attempt!==uid);
  revision++;saveLog()
 }
 return {title,dashboard,record,attempt,submit,assess,revoke,history:()=>log.attempts.slice().reverse(),links,topicIndex,mistakes,stats,events:()=>log.events.filter(counted),revision:()=>revision,isTemporary:()=>volatile}
})();

nav.dashboard=study.title;


// One source ID can be reached through several FRQ subparts. Keep the original
// question as the unit of deduplication and preserve the chosen focus on review.
const practiceRef=(q,ref)=>q.parts&&Object.hasOwn(q.parts,ref)?ref:q.ref;
const practiceSource=q=>q.src;
// Pure selection logic, shared by the directory, dashboard and live rounds.
function practicePlan(bank,events,mistakes,now=Date.now(),manual=[]){
 const index=new Map(bank.map(q=>[q.id,q]));
 const statuses=new Map(), latest=new Map(), due=new Set(),dueRef=new Map(),claimed=new Set(manual);
 const recentGroups=new Set(events.slice(-8).map(e=>index.get(e.key)?.group).filter(Boolean));
 for(const q of [...T,...bank]){
  if(!statuses.has(q.ref))statuses.set(q.ref,{ref:q.ref,mc:[],seen:new Set(),due:[],errors:[],last:0});
 }
 for(const event of events){
  const q=index.get(event.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,event.ref));
  if(!s.seen.has(q.id)&&q.kind==='MCQ')s.mc.push({id:q.id,level:q.level,ok:event.ok===true});
  s.seen.add(q.id);s.last=event.at;latest.set(q.id,event);
 }
 for(const m of mistakes){
  const q=index.get(m.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,m.ref));
  if(!m.stage)s.errors.push(m.key);
  if(m.due<=now){
   s.due.push(m.key);due.add(m.key);
   if(!dueRef.has(m.key))dueRef.set(m.key,new Set());
   dueRef.get(m.key).add(s.ref)
  }
 }
 for(const s of statuses.values()){
  const recent=s.mc.slice(-3);
  s.streak=0;
  for(const x of recent.slice().reverse()){if(!x.ok)break;s.streak++}
  s.ready=!s.due.length&&s.streak===3&&recent.filter(x=>x.level>=2).length>=2;
  const sample=s.mc.slice(-5);
  s.weak=!!(s.errors.length||(!s.ready&&sample.length&&sample.filter(x=>x.ok).length/sample.length<.8));
  s.skip=s.ready||(claimed.has(s.ref)&&!s.weak&&!s.due.length);
 }
 const status=ref=>statuses.get(ref);
 const matches=(q,f)=> (!f.ref||practiceRef(q,f.ref)===f.ref)&&(!f.unit||practiceRef(q,f.ref)[0]===String(f.unit))&&
  (!f.level||q.level===Number(f.level))&&(!f.kind||q.kind===f.kind)&&(!f.focus||q.focus===f.focus)&&
  (!f.src||practiceSource(q)===f.src);
 const available=(q,mode,ref)=>mode==='repeat'||(mode!=='review'&&!latest.has(q.id))||
  (due.has(q.id)&&(!ref||dueRef.get(q.id).has(ref)));
 const possible=(f={},mode='topic')=>bank.filter(q=>matches(q,f)&&available(q,mode,f.ref));
 // Deterministic tie break for the duration of one round. A new round gets a fresh seed.
 function order(id,seed){
  let x=seed|0;
  for(const ch of id)x=Math.imul(x^ch.charCodeAt(0),16777619);
  x=Math.imul(x^(x>>>16),0x7feb352d);
  return (x^(x>>>15))>>>0
 }
 function next({filters={},mode='smart',steps=[],seed=0}={}){
  const prev=steps.at(-1),last=index.get(prev?.id);
  const used=new Set(steps.map(e=>e.id)),groups=new Set(),seen=new Map(),units=new Set();
  for(const e of steps){
   const q=index.get(e.id);if(!q)continue;
   if(q.group)groups.add(q.group);
   const ref=practiceRef(q,e.ref);
   units.add(ref[0]);
   seen.set(ref,(seen.get(ref)||0)+1);
  }
  const smart=mode==='smart', adaptive=mode==='topic'&&!filters.kind&&!filters.level;
  if(adaptive&&steps.length&&status(filters.ref)?.ready&&prev?.ok)return null;
  let best=null;
  for(const q of bank){
   if(used.has(q.id)||!matches(q,filters)||!available(q,mode,filters.ref))continue;
   const refs=dueRef.get(q.id);
   const ref=practiceRef(q,filters.ref||refs?.values().next().value);
   const review=refs?.has(ref),first=!latest.has(q.id);
   const s=status(ref);
   if(smart&&s.skip)continue;
   // Unseen MCQs establish proficiency. Self-checked responses never count as proof.
   if(smart&&!review&&q.kind!=='MCQ')continue;
   const follow=prev?.ok===false&&last&&practiceRef(last,prev.ref)===ref&&first;
   const target=follow?Math.max(1,last.level-1):s.weak&&!s.streak?1:s.streak>=2?3:2;
   const hits=seen.get(ref)||0;
   let rank=0;
   if(follow&&mode!=='review')rank+=500;
   if(review)rank+=300;
   if(smart){
    rank+=s.weak?150:s.mc.length===0?85:Math.max(0,65-s.mc.length);
    if(!follow&&!review&&!s.weak&&units.has(ref[0]))rank-=21;
    rank-=hits*105;
    if(hits>=2&&!review)rank-=680;
   }
   if(!filters.kind&&!review)rank+=q.kind==='MCQ'?45:0;
   rank-=Math.abs(q.level-target)*12;
   if(!follow&&s.streak>=1&&q.level===1)rank-=15;
   if(q.group&&!review){
    if(groups.has(q.group))rank-=90;
    else if(recentGroups.has(q.group))rank-=40;
   }
   if(q.a.length)rank+=3;
   if(!first&&!review)rank-=30;
   const tie=order(q.id,seed);
   if(!best||rank>best.rank||(rank===best.rank&&tie>best.tie)){
    const reason=review?'review':follow?'follow':s.weak?'weak':s.streak>=2&&q.level===3?'advance':!s.seen.size?'first':'fresh';
    best={id:q.id,ref,reason,rank,tie};
   }
  }
  return best&&{id:best.id,ref:best.ref,reason:best.reason}
 }
 return {status,latest,due,matches,available,possible,next};
}

const topicWords={
 '1.1':'向量 标量 矢量 相加 vector addition scalar direction',
 '1.2':'匀变速 直线运动 路程 速率 自由落体 加速 刹车 平均速度 free fall kinematics velocity distance speed motion',
 '1.3':'运动图象 位移图 速度图 斜率 面积 vt xt at graphs slope area velocity time',
 '1.4':'相对速度 参考系 过河 relative velocity reference frame',
 '1.5':'斜抛 平抛 射程 二维 抛物线 projectile range launch horizontal motion',
 '2.1':'质心 物体系 COM centre of mass mass distribution',
 '2.2':'画图 拉力 支持力 正压力 合力 力的分解 FBD tension normal force free body diagram',
 '2.3':'牛三 相互作用 作用力 反作用力 newton 3 third law interaction action reaction',
 '2.4':'牛一 惯性 平衡力 静止 匀速 newton 1 first law inertia equilibrium',
 '2.5':'牛二 斜面 电梯 滑轮 连接体 超重 失重 F=ma Newton 2 second law dynamics tension incline net force',
 '2.6':'引力常量 重力加速度 重量 万有引力定律 重力场 gravity gravitation weight',
 '2.7':'摩擦系数 摩擦力 摩擦 临界 动摩擦 斜面 friction static kinetic coefficient',
 '2.8':'弹力 弹性形变 伸长 弹簧 劲度系数 胡克定律 spring constant Hooke restoring force',
 '2.9':'圆周 向心加速度 向心力 过弯 转弯 circular centripetal vertical loop',
 '3.1':'动能 速度 质量 kinetic energy KE',
 '3.2':'变力做功 正功 负功 净功 功能关系 动能定理 work energy theorem work done net work F-x',
 '3.3':'势能 弹性势能 重力势能 势能曲线 势能图 potential energy potential curve',
 '3.4':'机械能守恒 能量转化 耗散 热能 摩擦 功能关系 conservation of energy mechanical energy system',
 '3.5':'平均功率 瞬时功率 power Fv rate',
 '4.1':'动量 质心速度 线动量 linear momentum center of mass',
 '4.2':'动量变化 冲量 动量定理 力时间 缓冲 impulse change in momentum force time',
 '4.3':'反冲 爆炸 动量守恒 碰撞 recoil conservation of momentum explosion collision',
 '4.4':'弹性碰撞 完全非弹性碰撞 粘连 动能损失 collision elastic inelastic',
 '5.1':'角位移 角速度 角加速度 转动 旋转 angular displacement velocity acceleration rotational motion',
 '5.2':'线速度 切向加速度 半径 角速度 角量 线量 tangential linear speed angular',
 '5.3':'力矩 力臂 转矩 扭矩 杠杆 torque lever arm moment of force',
 '5.4':'转动惯量 平行轴 转动惯性 rotational inertia moment of inertia parallel axis',
 '5.5':'杠杆平衡 静力学 力矩平衡 转动平衡 旋转平衡 static rotational equilibrium balance torque',
 '5.6':'转动牛二 转动定律 合力矩 转动动力学 角加速度 滑轮 torque angular acceleration rotational dynamics net torque',
 '6.1':'转动动能 旋转动能 rotational kinetic energy',
 '6.2':'转矩 做功 力矩做功 rotational work torque angle',
 '6.3':'角冲量 角动量 力矩 变化 angular momentum angular impulse',
 '6.4':'角动量守恒 碰撞 转盘 花滑 conservation angular momentum',
 '6.5':'纯滚动 无滑动 滚动 滑动 圆柱 rolling without slipping',
 '6.6':'轨道 天体 引力势能 开普勒 卫星 行星 satellite gravity orbital speed orbit kepler',
 '7.1':'振动 振子 简谐 回复力 弹簧 SHM equilibrium restoring force simple harmonic motion',
 '7.2':'单摆 摆长 弹簧振子 振动 频率 周期 pendulum oscillation spring period frequency SHM',
 '7.3':'振幅 位相 相位 振动图像 振动图象 简谐 位置时间 oscillation amplitude SHM graphs',
 '7.4':'弹簧 势能 动能 振子 振动 单摆 振幅 pendulum oscillator energy SHM oscillation',
 '8.1':'密度 体积 液体 流体 density volume mass fluid',
 '8.2':'液压 静水 压力 大气压 液体压强 流体 hydrostatic pressure gauge absolute fluid',
 '8.3':'浮沉 漂浮 悬浮 浮力 阿基米德 排水 流体 buoyancy archimedes floating submerged',
 '8.4':'连续性方程 伯努利 流体力学 流速 流量 水管 流体 continuity bernoulli flow rate'
};
function searchTerms(ref){return topicWords[ref]||''}

// Rich responses are local to this browser. Legacy drafts are plain strings.
// Store only text and a small vocabulary of formatting, never student HTML.
const frqEditor=(()=>{
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const tags=new Set(['b','i','u','strong','em','sub','sup','div','p','blockquote','br']);
 const imageId=/^[a-f0-9-]{36}$/;
 function pack(node){
  if(node.nodeType===3)return node.data;
  const tag=node.localName;
  if(tag==='img'&&imageId.test(node.dataset.photo))return ['img',node.dataset.photo];
  let children=Array.from(node.childNodes,pack);
  if(tags.has(tag))return [tag,...children];
  // Some engines use styled spans instead of b, i or u.
  if(node.style?.fontWeight==='bold'||Number(node.style?.fontWeight)>=600)children=[['b',...children]];
  if(node.style?.fontStyle==='italic')children=[['i',...children]];
  if(node.style?.textDecorationLine.includes('underline'))children=[['u',...children]];
  return ['',...children]
 }
 const photoAlt='Attached work';
 function format(item){
  if(typeof item==='string')return escape(item);
  if(!Array.isArray(item))return '';
  const [tag,...children]=item;
  if(tag==='img'&&imageId.test(children[0]))return '<img data-photo="'+children[0]+'" alt="'+photoAlt+'">';
  if(tag==='br')return '<br>';
  const content=children.map(format).join('');
  return tags.has(tag)?'<'+tag+'>'+content+'</'+tag+'>':content
 }
 function read(box){
  if(!box.childNodes)return box.value;
  const children=Array.from(box.childNodes,pack);
  return children.every(c=>typeof c==='string')?children.join(''):['',...children]
 }

 // Keep photos out of the localStorage quota used for progress and grades.
 // Re-encode a local image before storing it to strip file metadata.
 let database;
 function photo(key,data){
  database??=new Promise((resolve,reject)=>{
   const req=indexedDB.open('wlsa-ap1-frq-images',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('images');
   req.onsuccess=()=>resolve(req.result);
   req.onerror=()=>reject(req.error)
  });
  return database.then(db=>new Promise((resolve,reject)=>{
   const tx=db.transaction('images',data?'readwrite':'readonly'),store=tx.objectStore('images');
   const req=data?store.put(data,key):store.get(key);
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error)
  }))
 }
 async function restoreImages(root){
  for(const img of root.querySelectorAll('img[data-photo]:not([src])')){
   try{
    const src=await photo(img.dataset.photo);
    if(!/^data:image\/(webp|png|jpeg);base64,/.test(src))throw Error();
    img.src=src
   }catch{img.alt='Image unavailable in this browser'}
  }
 }
 let pending=0;
 async function attach(file,insert){
  if(!file)return;
  pending++;
  try{
   if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw Error();
   const bitmap=await createImageBitmap(file);
   const ratio=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(bitmap.width*ratio));
   canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
   canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
   bitmap.close();
   const key=crypto.randomUUID(),data=canvas.toDataURL('image/webp',.88);
   await photo(key,data);
   insert('insertHTML','<img data-photo="'+key+'" alt="'+photoAlt+'" src="'+data+'">')
  }catch{flash('Could not save the image locally. Check storage or try a PNG or JPEG.')}finally{pending--}
 }
 const frqIcons={
  bold:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 3h6.6c3 0 4.7 1.3 4.7 3.7 0 1.4-.7 2.4-1.9 3 1.7.4 2.6 1.6 2.6 3.3 0 2.6-2 4-5.1 4H4zM7.2 5.5v3.1h3.1q1.8 0 1.8-1.6t-1.9-1.5zM7.2 11v3.5h3.5q2.1 0 2.1-1.8T10.6 11z"/>',
  italic:'<path stroke-linecap="butt" d="M9 3.6h7M4 16.4h7m1.5-12.8-5 12.8"/>',
  underline:'<path d="M5.5 3.5v6.8a4.5 4.5 0 0 0 9 0V3.5M3.6 17.5h12.8"/>',
  symbols:'<path stroke-width="1.8" d="M2.5 14v2.2h5v-1.6a6 6 0 1 1 5 0v1.6h5V14"/>',
  cut:'<g stroke-width="1.8"><circle cx="4.7" cy="15.6" r="2.8"/><circle cx="15.3" cy="15.6" r="2.8"/><path d="M6.6 13.6 16.2 1.4M13.4 13.6 3.8 1.4"/></g>',
  copy:'<path d="M5.5 4V2.5A1.5 1.5 0 0 1 7 1h9.5A1.5 1.5 0 0 1 18 2.5v11a1.5 1.5 0 0 1-1.5 1.5H15"/><rect x="2" y="4" width="12.5" height="15" rx="1.5"/><path d="M5 8h6.5M5 11.5h6.5M5 15h3"/>',
  paste:'<path d="M4.5 2.8H2.8Q1 2.8 1 4.6v10Q1 16 2.5 16h4M11 2.8h1.7q1.5 0 1.5 1.5v2M4.5 2.3h1.8a1.5 1.5 0 0 1 3 0H11V5H4.5z"/><rect x="6.5" y="6.5" width="12" height="12.5" rx="1.4"/><path d="M9.5 10h6m-6 3h6m-6 3h3"/>',
  undo:'<path d="M6.3 5 3 8.3l3.3 3.3M3 8.3h10.5a3.5 3.5 0 0 1 0 7H11"/>',
  redo:'<path d="M13.7 5 17 8.3l-3.3 3.3M17 8.3H6.5a3.5 3.5 0 0 0 0 7H9"/>',
  superscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 4.5a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  subscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 13.6a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  indent:'<path d="M1 5.5h7M5 2.5l3 3-3 3M12 1.5h7M12 5.5h7M12 9.5h7M1 14h18M1 18.5h18"/>',
  image:'<rect x="1.5" y="3.5" width="17" height="13" rx=".6"/><path fill="currentColor" stroke="none" d="m4 14 3.5-4.5 2.4 2.7 3.1-4.6 3.5 6.4z"/>'
 };
 function frqIcon(name){
  return `<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${frqIcons[name]}</svg>`
 }
 function openFrqSymbols(button,insert){
  const latin='áéíóúýÁÉÍÓÚÝàèìòùỳÀÈÌÒÙỲäëïöüÿÄËÏÖÜŸãñõÃÑÕâêîôûĀāĒēĪīŌōŪūÇçÅåÆæØøŒœß';
  const groups=[
   ['Common','°±×÷≈≠≤≥∞√πΔΩμθλ→↔'],
   ['Currency','₽$£€¥¢₹₩'],
   ['Greek Alphabet','ΑαΒβΓγΔδΕεΖζΗηΘθΙιΚκΛλΜμΝνΞξΟοΠπΡρΣσςΤτΥυΦφΧχΨψΩωϵϑϕ'],
   ['Latin',latin],
   ['Mathematical','°±∓−×÷⋅·∙√∛∞∝≈≃≅≡≠≤≥≪≫∑∏∫∂∇∆∠⊥∥⊗⊙←↑→↓↔↕↗↘⇒⇔∈∉∪∩∅½⅓⅔¼¾¹²³'],
   ['Text','¡¿§¶†‡•…–—‘’“”«»©®™']
  ];
  groups.unshift(['All',[...new Set(latin+groups.map(g=>g[1]).join(''))].join('')]);
  const popup=document.createElement('dialog');
  popup.className='pt-symbols';
  popup.setAttribute('aria-labelledby','pt-symbols-title');
  popup.innerHTML=`<div class="pt-symbols-head"><h2 id="pt-symbols-title">Special characters</h2>
   <button type="button" aria-label="Close">${ic('X',20)}</button></div>
   <label><span>Category</span><select>${groups.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
   <div class="pt-symbols-list" role="group" aria-label="Characters"></div>`;
  const select=popup.querySelector('select'),list=popup.querySelector('.pt-symbols-list');
  function showGroup(){
   list.replaceChildren(...Array.from(groups[select.selectedIndex][1],(symbol,i)=>{
    const item=document.createElement('button');
    item.type='button';
    item.tabIndex=i?-1:0;
    item.textContent=symbol;
    return item
   }));
   list.scrollTop=0
  }
  showGroup();
  select.onchange=showGroup;
  popup.onkeydown=e=>{
   e.stopPropagation();
   if(e.target.parentNode!==list)return;
   const i=Array.prototype.indexOf.call(list.children,e.target),last=list.childElementCount-1;
   const next={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-10,ArrowDown:i+10,Home:0,End:last}[e.key];
   if(next===undefined)return;
   e.preventDefault();
   const item=list.children[next];
   if(item){
    e.target.tabIndex=-1;
    item.tabIndex=0;
    item.focus()
   }
  };
  popup.onclick=e=>{
   const item=e.target.closest('button');
   if(item)popup.close(item.parentNode===list?item.textContent:'');
   else if(e.target===popup){
    const r=popup.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
   }
  };
  function position(){
   const b=button.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
   const y=b.top-h>=8?b.top-h:b.bottom;
   popup.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left+18))+'px';
   popup.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'
  }
  popup.onclose=()=>{
   window.removeEventListener('resize',position);
   popup.remove();
   if(!button.isConnected)return;
   if(popup.returnValue)insert(popup.returnValue);
   else button.focus({preventScroll:true})
  };
  document.body.append(popup);
  popup.showModal();
  position();
  window.addEventListener('resize',position)
 }
 const groups=[
  [['bold','Bold (Ctrl+B)'],['italic','Italic (Ctrl+I)'],['underline','Underline (Ctrl+U)']],
  [['symbols','Special characters']],
  [['cut','Cut (Ctrl+X)'],['copy','Copy (Ctrl+C)'],['paste','Paste (Ctrl+V)']],
  [['undo','Undo (Ctrl+Z)'],['redo','Redo (Ctrl+Y)']],
  [['superscript','Superscript'],['subscript','Subscript']],
  [['indent','Indent'],['image','Image Upload']]
 ];
 const toggles=['bold','italic','underline','superscript','subscript'];
 function control([key,label]){
  return `<button type="button" data-edit="${key}" title="${label}" aria-label="${label}" aria-controls="ptDraft"
   ${toggles.includes(key)?'aria-pressed="false"':''} ${key==='symbols'?'aria-haspopup="dialog"':''}
   ${key==='undo'||key==='redo'?'disabled':''}>${frqIcon(key)}</button>`
 }
 function view(draft){
  const label='Enter your response to the question here';
  return `<div class="pt-writing">
   <div class="pt-format" role="toolbar" aria-label="Response formatting">
    ${groups.map(g=>'<div>'+g.map(control).join('')+'</div>').join('')}
   </div>
   <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif">
   <div id="ptDraft" role="textbox" contenteditable="true" spellcheck="false" aria-multiline="true" aria-label="${label}" aria-describedby="ptDraftHelp">${format(draft)}</div>
   <span hidden id="ptDraftHelp">Responses and attached images are saved only in this browser.</span>
  </div>`
 }
 // Use the browser's native editing history for typing, formatting and inserts.
 // Keep the selection when opening the symbol dialog or file picker.
 function mount(root){
  restoreImages(root);
  const box=root.querySelector('#ptDraft');
  if(!box||box.dataset.ready)return;
  box.dataset.ready='true';
  const toolbar=root.querySelector('.pt-format'),picker=root.querySelector('.pt-writing input[type=file]');
  let saved;
  function update(){
   const sel=window.getSelection();
   if(!sel.rangeCount||!box.contains(sel.anchorNode)||!box.contains(sel.focusNode))return;
   saved=sel.getRangeAt(0).cloneRange();
   for(const b of toolbar.querySelectorAll('[aria-pressed]')){
    b.setAttribute('aria-pressed',String(document.queryCommandState(b.dataset.edit)))
   }
   for(const name of ['undo','redo']){
    toolbar.querySelector('[data-edit='+name+']').disabled=!document.queryCommandEnabled(name)
   }
  }
  function apply(command,value){
   if(!box.isConnected)return;
   // A dialog may return focus without restoring the browser selection.
   if(document.activeElement===box)update();
   const range=saved;
   box.focus({preventScroll:true});
   if(range&&box.contains(range.commonAncestorContainer)){
    const sel=window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
   }
   const ok=document.execCommand(command,false,value);
   update();
   return ok
  }
  toolbar.addEventListener('mousedown',e=>e.preventDefault());
  toolbar.addEventListener('click',async e=>{
   const b=e.target.closest('[data-edit]');
   if(!b||b.disabled)return;
   const command=b.dataset.edit;
   if(command==='symbols')return openFrqSymbols(b,s=>apply('insertText',s));
   if(command==='image')return picker.click();
   if(command==='paste'){
    try{apply('insertText',await navigator.clipboard.readText())}
    catch{box.focus();flash('Press Ctrl+V or ⌘V to paste.')}
    return
   }
   if((command==='cut'||command==='copy')&&!saved?.toString()&&!saved?.cloneContents().querySelector('img')){
    flash('Select part of your response first.');
    return
   }
   if(!apply(e.shiftKey&&command==='indent'?'outdent':command)&&['cut','copy'].includes(command)){
    flash('Use your keyboard shortcut to cut or copy.')
   }
  });
  picker.addEventListener('change',()=>{
   attach(picker.files[0],apply);
   picker.value=''
  });
  box.addEventListener('paste',e=>{
   e.preventDefault();
   update();
   const data=e.clipboardData;
   if(data.files.length)attach(data.files[0],apply);
   else apply('insertText',data.getData('text/plain'))
  });
  // Do not import links, styles or markup from another page.
  box.addEventListener('drop',e=>{
   e.preventDefault();
   if(e.dataTransfer.files.length)attach(e.dataTransfer.files[0],apply);
   else apply('insertText',e.dataTransfer.getData('text/plain'))
  });
  box.addEventListener('keydown',e=>{
   if(e.isComposing)return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){
    e.preventDefault();apply('redo')
   }
  });
  for(const event of ['focus','keyup','pointerup','input'])box.addEventListener(event,update);
  box.addEventListener('blur',update);
  box.frqUpdate=update
 }
 document.addEventListener('selectionchange',()=>{
  const box=document.activeElement;
  if(box?.id==='ptDraft')box.frqUpdate?.()
 });
 return {view,read,format,mount,restoreImages,busy(){if(pending)flash('Wait for the attachment to finish saving.');return pending>0}}
})();

// APStudy controls use the existing practice draft. Each entry can have
// several text ranges or a single legacy rectangle on a diagram.
function createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,closeReference,finishHighlight}){
 const colors=['yellow','blue','pink'];
 const styles={single:'Solid',dashed:'Dashed',dotted:'Dotted',none:'None'};
 const colorOf=h=>h?(colors.includes(h.color)||h.color==='none'?h.color:'yellow'):'none';
 const lineOf=h=>h?.line==='solid'?'single':Object.hasOwn(styles,h?.line)?h.line:'none';
 const quote=h=>h.quote||h.ranges.map(r=>r.text).join(' ').trim().slice(0,500);
 const step=()=>current()?.current;
 const entries=()=>highlights(step()?.id);
 const lines=()=>$$('.pt-grid .pt-reading :is(.pt-line,th,td)');
 const available=()=>!!step()&&current().stage==='answer'&&!current().finished&&!dlg.open&&!!$('.pt-grid');
 let keyboardOpener=null;
 let lastColor='yellow',lastLine='none',popup=null,drawer=null,frame=0,held=false;
 const trash=card=>`<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none"
   stroke="${card?'#1e1e1e':'#202020'}" stroke-width="${card?1.25:1.35}" stroke-linecap="round" stroke-linejoin="round">
   <path d="${card?'M3.1 5.8h13.8M6.9 5.8V3.6c0-.8.6-1.45 1.4-1.45h3.3c.8 0 1.4.65 1.4 1.45v2.2':'M2.5 5.8h15M7 5.8V3.5c0-.9.6-1.5 1.5-1.5h3c.9 0 1.5.6 1.5 1.5v2.3'}"/>
   <path d="${card?'m4.7 8.25 1.05 8.9q.1.65.8.65h6.9q.7 0 .8-.65l1.05-8.9':'m4.6 8.1 1.3 9.1c.1.5.5.8 1 .8h6.2c.5 0 .9-.3 1-.8l1.3-9.1'}"/></svg>`;
 const ink=`<svg width="12" height="16" viewBox="0 0 24 32" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path fill="var(--annotation-ink-fill)" d="M12 2C10.5 2 2 15 2 21a10 10 0 0 0 20 0C22 15 13.5 2 12 2Z"/>
  <path fill="none" d="M12 25c3 0 4.7-2.5 4.7-5"/></svg>`;
 function paper(color){
  const [fill,fold]={yellow:['#fff4ba','#fff8d8'],blue:['#d7ebfd','#eaf4ff'],pink:['#f8d7f2','#fff5fc']}[color];
  return `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="#242024" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
   <path fill="${fill}" d="M3 2.2h14a.8.8 0 0 1 .8.8v10.5l-4.2 4.3H3a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8Z"/>
   <path fill="${fold}" d="M13.6 17.8v-3.2c0-.6.5-1.1 1.1-1.1h3.1"/>
   <path fill="none" stroke-width="1.05" d="M7.4 8.9h5.2M10 6.3v5.2"/></svg>`
 }

 // Offsets count text only. A formula moves as one unit so the mark never
 // splits a fraction, radical or superscript into invalid MathML.
 function lineParts(line){
  const parts=[];
  let offset=0;
  function visit(node){
   if(node.nodeType===Node.TEXT_NODE||node.localName==='math'){
    const start=offset;
    offset+=node.textContent.length;
    parts.push({node,start,end:offset,math:node.localName==='math'})
   }else for(const child of node.childNodes)visit(child)
  }
  visit(line);return parts
 }
 function restore(id){
  if(step()?.id!==id)return;
  const parents=new Set();
  for(const mark of $$('.pt-grid mark[data-ink]')){
   parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)
  }
  for(const parent of parents)parent.normalize();
  const byLine=new Map();
  highlights(id).forEach((h,index)=>{
   for(const r of h.ranges||[]){
    if(!byLine.has(r.line))byLine.set(r.line,[]);
    byLine.get(r.line).push({...r,index,h})
   }
  });
  const all=lines();
  for(const [n,ranges] of byLine){
   const line=all[n];if(!line)continue;
   const source=line.textContent,parts=lineParts(line);
   // Work backwards so a split leaves earlier offsets on the original node.
   for(const r of ranges.sort((a,b)=>b.start-a.start)){
    if(!r.text||source.slice(r.start,r.end)!==r.text)continue;
    for(const {node,start,end,math} of parts){
     if(start>=r.end||end<=r.start||node.parentElement.closest('mark[data-ink]'))continue;
     const mark=document.createElement('mark');
     mark.dataset.ink=mark.dataset.annotationKey=String(r.index);
     mark.dataset.color=colorOf(r.h);mark.dataset.underline=lineOf(r.h);
     if(r.h.note){mark.dataset.hasNote='';mark.title=current().finished?r.h.note:'Open text note'}
     if(math){node.before(mark);mark.append(node);continue}
     const left=Math.max(0,r.start-start),right=Math.min(node.length,r.end-start);
     if(right<=left)continue;
     const range=document.createRange();
     range.setStart(node,left);range.setEnd(node,right);range.surroundContents(mark)
    }
   }
  }
 }
 function selection(){
  if(!available())return;
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed)return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  const owner=node=>(node.nodeType===1?node:node.parentElement)?.closest('.pt-grid .pt-reading');
  if(!owner(range.startContainer)||!owner(range.endContainer))return;
  lines().forEach((line,index)=>{
   if(!range.intersectsNode(line))return;
   function at(node,offset,fallback){
    if(!line.contains(node))return fallback;
    const before=document.createRange();
    before.selectNodeContents(line);before.setEnd(node,offset);return before.toString().length
   }
   let start=at(range.startContainer,range.startOffset,0);
   let end=at(range.endContainer,range.endOffset,line.textContent.length);
   for(const part of lineParts(line)){
    if(part.math&&part.start<end&&part.end>start){
     start=Math.min(start,part.start);end=Math.max(end,part.end)
    }
   }
   const text=line.textContent.slice(start,end);
   if(text.trim())ranges.push({line:index,start,end,text})
  });
  if(!ranges.length)return;
  const index=entries().findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>
   ['line','start','end'].every(k=>h.ranges[i][k]===r[k])));
  return {range,ranges,index,owner:owner(range.startContainer)}
 }
 // Subtract the overlap without throwing away other highlighted words.
 function subtract(parts,cuts){
  for(const c of cuts)parts=parts.flatMap(r=>{
   if(r.line!==c.line||c.start>=r.end||c.end<=r.start)return [r];
   const keep=[];
   if(r.start<c.start)keep.push({...r,end:c.start,text:r.text.slice(0,c.start-r.start)});
   if(r.end>c.end)keep.push({...r,start:c.end,text:r.text.slice(c.end-r.start)});
   return keep
  });
  return parts
 }
 function change(target,update){
  const list=entries().slice(),i=target.index;
  if(i>=0){
   const next={...list[i],...update};
   if(!update||colorOf(next)==='none'&&lineOf(next)==='none'&&!next.note?.trim()){
    list.splice(i,1);target.index=-1
   }else list[i]=next
  }else if(update){
   let parts=target.ranges;
   // Preserve existing notes even when a new selection crosses a saved note.
   for(const old of list)if(old.ranges&&old.note?.trim())parts=subtract(parts,old.ranges);
   if(!parts.length)return false;
   for(let j=list.length-1;j>=0;j--){
    if(!list[j].ranges)continue;
    const ranges=subtract(list[j].ranges,parts);
    if(!ranges.length)list.splice(j,1);
    else list[j]={...list[j],ranges}
   }
   target.index=list.length;
   list.push({ranges:parts,color:'none',line:'none',...update})
  }else return false;
  setMarks(list);restore(step().id);
  return true
 }
 function hideTools(){
  if(!popup)return;
  popup.controller.abort();popup.observer.disconnect();popup.el.remove();popup=null;
  for(const el of $$('[data-annotation-active]'))el.removeAttribute('data-annotation-active')
 }
 function hideNotes(focus=false){
  if(!drawer)return;
  drawer.controller.abort();drawer.el.remove();drawer=null;
  const toggle=$('.pt-tools [data-tool=notes]');
  toggle?.setAttribute('aria-expanded','false');
  if(focus)toggle?.focus({preventScroll:true})
 }
 function reset(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;held=false;keyboardOpener=null;hideTools();hideNotes()
 }
 function position(){
  if(!popup)return;
  const {el,target}=popup;
  const anchor=target.index<0?target.range:
   target.owner?.querySelector('[data-ink="'+target.index+'"]')||$('.pt-grid [data-ink="'+target.index+'"]');
  if(!anchor||!target.owner?.isConnected){hideTools();return}
  const pane=target.owner.closest('.pt-doc,.pt-controls');
  const clip=getComputedStyle(pane).overflowY==='visible'?$('.pt-grid'):pane;
  const box=clip.getBoundingClientRect(),v=window.visualViewport;
  const x=(v?.offsetLeft??0)+8,y=(v?.offsetTop??0)+8;
  const right=x+(v?.width??innerWidth)-16,bottom=y+(v?.height??innerHeight)-16;
  const rect=Array.from(anchor.getClientRects()).find(r=>r.width>0&&r.bottom>Math.max(y,box.top)&&r.top<Math.min(bottom,box.bottom));
  el.style.visibility=rect?'visible':'hidden';
  if(!rect)return;
  const w=el.offsetWidth,h=el.offsetHeight,style=getComputedStyle(pane);
  const edge=pane.getBoundingClientRect().left+pane.clientLeft;
  let leftEdge=Math.max(x,edge),rightEdge=Math.min(right,edge+pane.clientWidth);
  const start=Math.max(x,edge+parseFloat(style.paddingLeft)),end=Math.min(right,edge+pane.clientWidth-parseFloat(style.paddingRight));
  if(end-start>=w){leftEdge=start;rightEdge=end}
  else if(rightEdge-leftEdge<w){leftEdge=x;rightEdge=right}
  const left=Math.max(leftEdge,Math.min(rightEdge-w,rect.left+(rect.width-w)/2));
  const above=rect.top-y-4,below=bottom-rect.bottom-4;
  const top=Math.max(y,Math.min(bottom-h,above<h&&below>above?rect.bottom+4:rect.top-h-4));
  el.style.left=Math.round(left)+'px';el.style.top=Math.round(top)+'px';
  const menu=el.querySelector('.bb-underline-menu');
  const down=bottom-top-h-2,up=top-y-2;
  const flip=!!menu&&menu.scrollHeight>down&&up>down;
  el.toggleAttribute('data-menu-above',flip);
  if(menu)menu.style.maxHeight=Math.max(36,Math.floor(flip?up:down))+'px'
 }

 function showNotes(index=-1){
  hideNotes();hideTools();closeReference();
  const grid=$('.pt-grid'),cards=entries().map((h,i)=>{
   if(!h.ranges||!(i===index||h.note?.trim()))return '';
   const excerpt=esc(quote(h));
   return `<article class="ap-annotation-card" data-note-annotation-key="${i}" data-color="${colorOf(h)}" data-editing="${i===index}">
    <div><div class="ap-annotation-card-head"><h3 title="${excerpt}"><span data-underline="${lineOf(h)}">${excerpt}</span></h3>
    <button type="button" aria-label="Delete note" title="Delete note" data-delete>${trash(true)}</button></div>
    <textarea class="ap-annotation-note-input" rows="1" aria-label="Note on selected text" placeholder="Notes are saved automatically." maxlength="4000">${esc(h.note||'')}</textarea></div></article>`
  }).join('');
  const el=document.createElement(cards||step().note?'section':'span');
  const controller=new AbortController(),{signal}=controller;
  drawer={el,controller};
  const button=$('.pt-tools [data-tool=notes]');
  button.setAttribute('aria-expanded','true');
  if(!cards&&!step().note){
   el.className='ap-annotation-hint';el.setAttribute('role','status');
   el.textContent='Select text to create highlights or notes';button.after(el);
   const timer=setTimeout(()=>{if(drawer?.el===el)hideNotes()},3000);
   signal.addEventListener('abort',()=>clearTimeout(timer));return
  }
  el.className='ap-annotation-drawer';el.setAttribute('aria-label','Notes');
  el.innerHTML=`<div class="ap-annotation-body">${cards}${step().note?`<div class="ap-annotation-question-card"><label for="ptNote">Question notes</label>
   <textarea id="ptNote" class="ap-annotation-note-input" rows="2" maxlength="4000">${esc(step().note)}</textarea></div>`:''}</div>
   <button type="button" class="ap-annotation-toggle" aria-label="Hide notes"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>`;
  const separator=grid.querySelector('.pt-separator'),wide=matchMedia('(min-width:1100px)');
  function layout(){
   el.classList.toggle('is-split',!!separator&&wide.matches);
   const v=window.visualViewport;
   if(v)el.style.setProperty('--notes-keyboard',Math.max(0,innerHeight-v.height-v.offsetTop)+'px')
  }
  layout();grid.insertBefore(el,separator);
  wide.addEventListener('change',layout,{signal});
  window.visualViewport?.addEventListener('resize',layout,{signal});
  const cardFor=node=>node.closest('.ap-annotation-card');
  const key=card=>Number(card.dataset.noteAnnotationKey);
  el.addEventListener('input',e=>{
   const card=cardFor(e.target);
   if(!card)return;
   const i=key(card),h=entries()[i];if(!h?.ranges)return;
   h.note=e.target.value;saveCurrent();
   for(const mark of $$('.pt-grid [data-ink="'+i+'"]')){
    mark.toggleAttribute('data-has-note',!!h.note);mark.title=h.note?'Open text note':''
   }
  });
  function cancel(){
   const dialog=el.querySelector('.ap-annotation-confirm');if(!dialog)return;
   const card=cardFor(dialog);dialog.remove();card.firstElementChild.inert=false;
   card.querySelector('[data-delete]').focus({preventScroll:true})
  }
  el.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&el.querySelector('.ap-annotation-confirm')){e.stopPropagation();cancel()}
  });
  el.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.matches('.ap-annotation-toggle'))return hideNotes(true);
   const card=cardFor(btn);
   if(btn.hasAttribute('data-delete')){
    cancel();card.firstElementChild.inert=true;
    card.insertAdjacentHTML('beforeend',`<div class="ap-annotation-confirm" role="group" aria-label="Delete This Note?">
     <h3>Delete This Note?</h3><div class="ap-annotation-confirm-actions"><button type="button" data-no>No</button><button type="button" data-yes>Yes</button></div></div>`);
    card.querySelector('[data-no]').focus({preventScroll:true})
   }else if(btn.hasAttribute('data-no'))cancel();
   else if(btn.hasAttribute('data-yes')){
    change({index:key(card)},{note:''});
    if(entries().some(h=>h.note?.trim())||step().note)showNotes();else hideNotes(true)
   }
  });
  const selected=el.querySelector('[data-editing=true]');
  if(selected){
   const body=el.firstElementChild;
   body.scrollTop+=selected.getBoundingClientRect().top-body.getBoundingClientRect().top-8;
   selected.querySelector('textarea').focus({preventScroll:true})
  }
 }
 function showTools(target){
  hideTools();
  const el=document.createElement('div'),controller=new AbortController(),{signal}=controller;
  el.className='bb-selection-tools';el.style.visibility='hidden';
  const observer=new ResizeObserver(position);
  popup={target,controller,observer,el};
  function renderTools(menu=false,focus=''){
   const h=entries()[target.index],color=colorOf(h),line=lineOf(h),label=h?.note?'Edit note':'Add note';
   el.innerHTML=`<div class="bb-selection-row" role="toolbar" aria-label="Annotate selected text">
    <div class="bb-highlight-colors" role="group" aria-label="Highlight color">
    ${colors.map(c=>`<button class="bb-selection-command" type="button" title="Highlight ${c}" aria-label="Highlight ${c}" aria-pressed="${c===color}" data-highlight="${c}"><span class="bb-highlight-swatch" data-color="${c}" aria-hidden="true">${c===color?ink:''}</span></button>`).join('')}</div>
    <div class="bb-underline-control">
     <button class="bb-selection-command bb-underline-command" type="button" data-annotation-command="underline" aria-label="Underline style: ${styles[line]}" title="Underline style" aria-haspopup="menu" aria-expanded="${menu}">
      <span class="bb-underline-glyph" aria-hidden="true">U</span><svg class="bb-underline-chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m1 3 4 4 4-4" stroke="currentColor" stroke-width="1"/></svg>
     </button>
     ${menu?`<div class="bb-underline-menu" role="menu" aria-label="Underline style">${Object.entries(styles).map(([k,name])=>`<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${line===k}" aria-label="${name}" title="${name}" data-line="${k}"><span class="bb-underline-sample" data-underline="${k}" aria-hidden="true">${k==='none'?'None':'U'}</span></button>`).join('')}</div>`:''}
    </div>
    <button class="bb-selection-command bb-remove-command" type="button" aria-label="Remove annotation" title="Remove annotation" ${h?'':'disabled'}>${trash(false)}</button>
    <button class="bb-selection-command bb-note-command" type="button" data-annotation-command="note" aria-label="${label}" title="${label}">${paper(color==='none'?lastColor:color)}</button></div>`;
   if(h)for(const mark of $$('.pt-grid [data-ink="'+target.index+'"]'))mark.setAttribute('data-annotation-active','');
   position();if(focus)el.querySelector(focus)?.focus({preventScroll:true})
  }
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  el.addEventListener('keydown',e=>{
   const menu=el.querySelector('.bb-underline-menu');
   if(e.key==='Escape'&&menu){e.stopPropagation();return renderTools(false,'.bb-underline-command')}
   if(!['ArrowLeft','ArrowRight',...(menu?['ArrowUp','ArrowDown','Home','End']:[])].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   const buttons=[...el.querySelectorAll(menu?'[data-line]':'.bb-selection-command:enabled')];
   const delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(buttons.indexOf(e.target)+delta+buttons.length)%buttons.length].focus()
  });
  el.addEventListener('click',e=>{
   const button=e.target.closest('button');if(!button||button.disabled)return;
   const {highlight,line,annotationCommand:cmd}=button.dataset;
   if(cmd==='underline'){
    const open=!el.querySelector('.bb-underline-menu');
    return renderTools(open,open?'[aria-checked=true]':'.bb-underline-command')
   }
   if(cmd==='note')return editNote(target);
   let update=null;
   if(highlight){
    const color=colorOf(entries()[target.index])===highlight?'none':highlight;
    if(color!=='none')lastColor=color;
    update={color}
   }else if(line){
    lastLine=line;
    if(line==='none'&&target.index<0)return renderTools(false,'.bb-underline-command');
    update={line}
   }
   const active=drawer?.el.querySelector('[data-editing=true] textarea');
   window.getSelection()?.removeAllRanges();finishHighlight();
   change(target,update);
   if(drawer){
    const i=entries().findIndex(h=>h.ranges&&active&&quote(h)===cardTitle(active));
    if(i>=0||entries().some(h=>h.note?.trim())||step().note)showNotes(i);else hideNotes();
    if(!popup)return
   }
   if(target.index<0)return hideTools();
   renderTools(false,line?'.bb-underline-command':!e.detail?'[data-highlight="'+highlight+'"]':'')
  });
  function cardTitle(input){return input.closest('article').querySelector('h3').title}
  $('.pt-work').append(el);renderTools();
  observer.observe(el);observer.observe(target.owner);
  document.addEventListener('scroll',position,{signal,capture:true});
  window.addEventListener('resize',position,{signal});
  for(const event of ['resize','scroll'])window.visualViewport?.addEventListener(event,position,{signal})
 }
 function editNote(target){
  window.getSelection()?.removeAllRanges();
  if(target.index<0&&!change(target,{color:lastColor,line:lastLine,note:''})){
   target.index=entries().findIndex(h=>h.ranges&&subtract(target.ranges,h.ranges).length===0)
  }
  if(target.index>=0)showNotes(target.index)
 }
 function toggle(){
  const target=popup?.target||selection();
  if(target)return editNote(target);
  if(drawer)return hideNotes(true);
  if(available())showNotes()
 }
 function highlightSelection(){
  const target=popup?.target||selection();
  if(target&&target.index<0)change(target,{color:lastColor,line:lastLine});
  window.getSelection()?.removeAllRanges();hideTools();finishHighlight()
 }
 function queue(){
  if(frame||held||!available()||popup?.el.contains(document.activeElement))return;
  frame=requestAnimationFrame(()=>{
   frame=0;if(held||!available())return;
   const target=selection();
   if(target)showTools(target);
   else if(popup?.target.index<0)hideTools()
  })
 }
 document.addEventListener('selectionchange',()=>{if(!held&&(!window.getSelection()?.isCollapsed||popup?.target.index<0))queue()});
 document.addEventListener('pointerdown',e=>{
  if(!available()||e.target.closest('.bb-selection-tools,[data-tool=notes],[data-act=applyHighlight]'))return;
  keyboardOpener=null;hideTools();held=!!e.target.closest('.pt-reading')
 });
 document.addEventListener('pointercancel',()=>{held=false});
 document.addEventListener('pointerup',e=>{
  if(!held)return;
  held=false;
  const mark=e.target.closest('[data-ink]');
  if(mark&&window.getSelection()?.isCollapsed&&available()){
   const index=Number(mark.dataset.ink);
   showTools({owner:mark.closest('.pt-reading'),index,ranges:entries()[index].ranges})
  }else queue()
 });
 document.addEventListener('keydown',e=>{
  if(!available())return;
  if(e.key==='Escape'&&(popup||drawer)){
   e.stopImmediatePropagation();e.preventDefault();
   if(popup){
    hideTools();window.getSelection()?.removeAllRanges();
    if(keyboardOpener?.isConnected)keyboardOpener.focus({preventScroll:true});
    keyboardOpener=null
   }else hideNotes(true)
  }else if(e.ctrlKey&&e.key.toLowerCase()==='h'&&!e.target.closest('input,textarea,[contenteditable]')){
   e.preventDefault();
   if(frame)cancelAnimationFrame(frame);frame=0;
   if(!popup){const selected=selection();if(selected)showTools(selected)}
   if(popup&&popup.el.style.visibility==='visible'){
    keyboardOpener=document.activeElement;
    popup.el.querySelector('.bb-selection-command:enabled').focus({preventScroll:true})
   }else toggle()
  }
 });
 return {reset,restore,toggle,hideTools,hideNotes,highlightSelection}
}

// Practice Book reader. Original question and
// scoring-guide regions are loaded separately, including in the offline ZIP.
const practiceUI=(()=>{
 const bank=PRACTICE,byId=new Map(bank.map(q=>[q.id,q]));
 const inReader=()=>page==='practice';
 const t=(en,zh)=>inReader()||page==='mock'?en:trLevel(en,zh);
 const topicName=x=>inReader()?x.en||x.name:x.name;
 const topics=new Map(T.map(x=>[x.ref,x]));
 const byTopic=new Map(T.map(x=>[x.ref,bank.filter(q=>practiceRef(q,x.ref)===x.ref)]));
 const refOf=e=>practiceRef(byId.get(e.id),e.ref);
 const itemPath=(q,ref)=>'practice/item/'+q.id+(ref&&ref!==q.ref?'/'+topics.get(ref).id:'');
 const newSeed=()=>(Math.random()*2**31)|0;
 let upcoming=newSeed();
 const levelsByKind=Object.fromEntries(['MCQ','FRQ'].map(kind=>[kind,new Set(bank.filter(q=>q.kind===kind).map(q=>String(q.level)))]));
 const levels=['','Foundation','Standard','Challenge'];
 const labels=levels;
 // The dashboard reads the same stats for every row. Share one plan until
 // an attempt, a manual mark, or the next due time changes the inputs.
 let snapshot;
 function plan(){
  const now=Date.now(),revision=study.revision();
  if(snapshot&&snapshot.revision===revision&&snapshot.done===state.done&&now>=snapshot.at&&now<snapshot.until)return snapshot.p;
  const mistakes=study.mistakes();
  const p=practicePlan(bank,study.events(),mistakes,now,T.filter(done).map(x=>x.ref));
  const until=mistakes.find(e=>e.due>now)?.due??Infinity;
  snapshot={at:now,until,revision,done:state.done,p};
  return p
 }
 const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const prefix='wlsa-ap1-practice-v1-';
 function load(k,fallback,store='localStorage'){
  try{return JSON.parse(window[store].getItem(prefix+k))??fallback}catch{return fallback}
 }
 function saveLocal(k,v,store='localStorage'){
  try{window[store].setItem(prefix+k,JSON.stringify(v))}catch{temporary=true}
 }
 const refs=load('stars',[]);
 let starRefs=load('starRefs',{});
 let stars=new Set(Array.isArray(refs)?refs.filter(k=>byId.has(k)):[]);
 const banks={'':'All practice',wb:'Practice Book',apb:'AP Physics B style',bowl:'PhysicsBowl style',bpho:'BPhO adaptations',graphs:'Graph practice'};
 const sources=Object.keys(banks);
 const sourceName=q=>banks[practiceSource(q)];
 const fresh=()=>({unit:1,term:'',kind:'',level:'',src:load('source',''),focus:'',advanced:false});
 let browse={...fresh(),...load('browse',{},'sessionStorage')};
 if(!U[browse.unit-1]||typeof browse.term!=='string')browse=fresh();
 if(!sources.includes(browse.src))browse.src='';
 // Keep a separate in-progress round per source. Migrate pre-selector rounds on first use.
 const roundKey=src=>src?'round-'+src:'round';
 const previous=load('round',null);
 if(previous?.filters?.src&&sources.includes(previous.filters.src)){
  const src=previous.filters.src;
  if(!load(roundKey(src),null))saveLocal(roundKey(src),previous);
  if(!temporary)saveLocal('round',null);
  if(location.hash==='#practice/round'){
   browse.src=src;saveLocal('source',src);saveLocal('browse',browse,'sessionStorage')
  }
 }
 // A round has a stable order. Selection reads completed attempts only.
 const active=()=>run&&!run.finished;
 const draftKey=a=>a.mode==='single'?'single-'+a.items[0].id:roundKey(a.filters.src);
 const valid=e=>byId.has(e?.id);
 const current=()=>page==='mock'?null:recordView||(route[1]==='item'?solo:run);
 let solo=null,recordView=null,clockOwner=null,startedAt=0,clockId,clockHidden=false;
 function bind(a){
  // A choice made on the retired two-answer prompt cannot answer a new question.
  if(!a.finished)for(const e of a.items){
   const q=byId.get(e.id);
   if(q.kind==='MCQ')e.elimination??=true;
   const version=q.promptVersion;
   if(!version||e.promptVersion===version)continue;
   if(e.answer||e.removed?.length||e.marks?.length){
    e.previousDraft={answer:e.answer,removed:e.removed,marks:e.marks};
    delete e.answer;delete e.removed;delete e.marks
   }
   e.promptVersion=version
  }
  // Keep one copy of each response when serializing a sitting.
  Object.defineProperty(a,'current',{get(){return this.items[this.index]},configurable:true});
  return a
 }
 function create(options,items){
  const uid=Date.now().toString(36)+'-'+newSeed().toString(36);
  return bind({uid,mode:options.mode,filters:options.filters,items,index:0,stage:'answer',elapsed:0,finished:false})
 }
 function saveDraft(q,value){
  const a=current();
  if(!a?.current||a.finished||a.current.id!==q.id)return;
  a.current.draft=value;saveCurrent()
 }
 function saveBrowse(){saveLocal('browse',browse,'sessionStorage')}
 function resumeDraft(a){
  if(!a?.uid||!['answer','check'].includes(a.stage)||!Array.isArray(a.items)||!a.items.every(e=>valid(e)&&!e.graded)||!a.items[a.index]||a.finished||study.attempt(a.uid))return null;
  return bind(a)
 }
 function fill(options,items,limit,p=plan()){
  while(items.length<limit){
   const pick=p.next({...options,steps:items});
   if(!pick)break;
   items.push(pick)
  }
  // Daily practice permits navigation between both sections.
  return items.sort((a,b)=>Number(byId.get(a.id).kind==='FRQ')-Number(byId.get(b.id).kind==='FRQ'))
 }
 function restoreRound(){
  const data=load(roundKey(browse.src),null);
  if(data?.uid)return resumeDraft(data);
  if(!data||data.finished||!valid(data.current)||!Array.isArray(data.steps))return null;
  // Old rounds may already have posted grades. Keep them in their original log.
  const occupied=[...data.steps,data.current].filter(valid);
  const remaining=Math.max(0,data.limit-occupied.length);
  const extras=fill(data,[...occupied],occupied.length+remaining).filter(x=>!occupied.includes(x));
  const items=data.current.graded?extras:[{id:data.current.id,ref:refOf(data.current),
    answer:data.current.answer,removed:data.current.removed,draft:load('draft-'+data.current.id,'')},...extras];
  if(!items.length)return null;
  return create(data,items)
 }
 let run=null;
 function saveCurrent(){
  const a=current();
  if(!a||a.finished)return;
  const key=draftKey(a),saved=load(key,null);
  if(study.attempt(a.uid)||saved?.uid&&saved.uid!==a.uid&&a.saved)return;
  a.saved=true;
  const warn=!temporary;
  saveLocal(key,a);
  if(warn&&temporary)flash('Storage is full or unavailable. Keep this tab open and copy your work.')
 }
 function saveClock(stop=false){
  if(!clockOwner)return;
  const a=clockOwner,now=Date.now(),ms=Math.max(0,now-startedAt);
  a.elapsed+=ms;a.current.ms=(a.current.ms||0)+ms;startedAt=now;
  if(!a.finished&&!study.attempt(a.uid)&&a.saved){
   const key=draftKey(a),saved=load(key,null);
   if(!saved?.uid||saved.uid===a.uid)saveLocal(key,a)
  }
  if(stop){clockOwner=null;clearTimeout(clockId)}
 }
 const duration=ms=>{
  const seconds=Math.floor(ms/1000),pad=n=>String(n).padStart(2,'0');
  return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
 };
 function timerText(){
  return clockHidden?'—:——':duration(clockOwner?clockOwner.elapsed+Date.now()-startedAt:0)
 }
 function startClock(a){
  if(!a||clockOwner===a||a.finished)return;
  saveClock(true);
  clockOwner=a;startedAt=Date.now();
  function tick(){
   if(clockOwner!==a)return;
   const el=$('.pt-clock [role=timer]');
   if(el)el.textContent=timerText();
   clockId=setTimeout(tick,1000)
  }
  clockId=setTimeout(tick,1000)
 }
 window.addEventListener('pagehide',()=>saveClock(true));
 window.addEventListener('pageshow',()=>{if(inReader()&&$('.pt-clock'))startClock(current())});
 function filled(value){
  if(typeof value==='string')return !!value.replace(/[\s\u200B\uFEFF]/g,'');
  return Array.isArray(value)&&(value[0]==='img'||value.slice(1).some(filled))
 }
 function answered(step){
  const q=byId.get(step.id);
  return q.kind==='MCQ'?step.answer?.length===q.key.length:filled(step.draft)
 }
 function start(mode,filters={},redirect=false){
  filters={...filters,src:browse.src};
  const p=plan(),options={mode,filters,seed:mode==='smart'?upcoming:newSeed()};
  const limit=mode==='repeat'&&filters.src==='graphs'&&!filters.ref?bank.filter(q=>inBank(q,'graphs')).length:filters.kind==='FRQ'?2:5;
  let items=fill(options,[],limit,p);
  if(!items.length&&mode==='topic'){options.mode='repeat';items=fill(options,[],limit,p)}
  if(!items.length){
   if(!redirect)return flash('No matching questions left.');
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  if(active()&&typeof window.confirm==='function'&&!window.confirm('Replace the unfinished round? Your submitted attempts will stay in history.')){
   if(!redirect)return;
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  saveClock(true);
  run=create(options,items);recordView=null;upcoming=newSeed();
  run.saved=true;saveLocal(draftKey(run),run);
  if(redirect){
   history.replaceState(null,'','#practice/round');route=['practice','round'];
   return question(run)
  }
  goto('practice/round')
 }
 function jumpTo(node){$(node)?.scrollIntoView({block:'start',behavior:'instant'})}
 function repaint(focus=''){render(true);if(focus)jumpTo(focus)}
 function navigate(i,stage){
  const a=current();
  if(!a||!Number.isInteger(i)||!a.items[i]||frqEditor.busy())return;
  if(dlg.open)dlg.close();
  saveClock();a.index=i;a.stage=stage||(a.finished?'feedback':'answer');
  saveCurrent();render()
 }
 function submitRound(){
  const a=current();
  if(!a||a.finished||a.stage!=='check'||frqEditor.busy()||!a.items.every(answered))return;
  if(dlg.open)dlg.close();
  destroyCalc();readerTop=null;saveClock(true);
  if(!study.attempt(a.uid)){
   for(const e of a.items){
    const q=byId.get(e.id);
    e.graded=true;
    if(q.kind==='MCQ'){e.ok=e.answer===q.key;e.key=q.key}
   }
   a.finished=true;a.at=Date.now();a.stage='score';
   study.submit(a)
  }
  if(!study.isTemporary()&&load(draftKey(a),null)?.uid===a.uid)saveLocal(draftKey(a),null);
  if(a===run)run=null;
  if(a===solo)solo=null;
  goto('practice/record/'+a.uid)
 }
 function markFRQ(ok){
  const a=current(),e=a?.current;
  if(!a?.finished||a.revoked||a.stage!=='feedback'||typeof e.ok==='boolean'||byId.get(e.id).kind!=='FRQ')return;
  if(study.assess(a.uid,e.id,ok)){e.ok=ok;render(true)}
 }
 function retryAttempt(){
  const previous=recordView;
  if(!previous)return;
  if(previous.mode==='single'){
   const old=previous.items[0];
   goto(itemPath(byId.get(old.id),old.ref));return
  }
  if(active()&&!window.confirm('Replace the unfinished round and start again?'))return;
  setSource(previous.filters.src||'');
  run=create(previous,previous.items.map(({id,ref})=>({id,ref})));
  run.saved=true;saveLocal(draftKey(run),run);goto('practice/round')
 }
 function leave(){
  clearPreloads();annotations.reset();destroyCalc();readerTop=null;
  saveClock(true);solo=null;recordView=null
 }
 run=restoreRound();
 const mastery=ref=>plan().status(ref)?.ready;
 const eligible=x=>{
  const mc=byTopic.get(x.ref).filter(q=>q.kind==='MCQ');
  return mc.length>=3&&mc.filter(q=>q.level>=2).length>=2
 };
 const capacity=u=>(u?.topics||T).filter(eligible).length;
 const masteredCount=u=>{
  const p=plan();return (u?.topics||T).filter(x=>p.status(x.ref).ready).length
 };
 const num=n=>n.toLocaleString('en-US');
 const amount=n=>num(n)+(n===1?' question':' questions');
 const cta=(what,text,kind='blue')=>`<button type="button" class="btn ${kind}" data-act="${what}">${text}</button>`;
 const goto=hash=>{if(location.hash==='#'+hash)render();else location.hash=hash};
 const original=x=>classicLink('levels/'+x.id+'/1',x.ref+' · '+t('Original practice','原创分层练习')).replace('?lang=zh#',inReader()?'?lang=en#':'?lang=zh#');
 const topicLink=x=>!byTopic.get(x.ref)?.length?original(x):active()&&refOf(run.current)===x.ref?
  btn('practice/round',t('Return to your round','回到本轮练习')+' · '+x.ref,'Play'):
  btn('practice/topic/'+x.id,t('Practice','练习')+' '+x.ref+' · '+x.name,'NotebookPen');
 const star=(q,ref)=>`<button class="mark pt-star ${stars.has(q.id)?'filled':''}" aria-pressed="${stars.has(q.id)}"
  data-star="${q.id}" data-focus="${practiceRef(q,ref)}" aria-label="${stars.has(q.id)?t('Remove bookmark','取消收藏'):t('Bookmark','收藏题目')}">${ic('Bookmark',22)}</button>`;
 function sourceNote(){
  return t('Practice Book includes earlier exam questions. Graph practice, AP Physics B style and PhysicsBowl style contain original questions. BPhO items are adapted from British Physics Olympiad papers under CC BY 4.0. Source links appear with the explanations after submission.','专项练习选自 AP Physics 1 Practice Workbook，含往年题与改编题。难度由本站估计。原创分层练习与原有记录单独保留。')
 }
 const inBank=(q,src=browse.src)=>!src||practiceSource(q)===src;
 const activeDue=p=>[...p.due].filter(key=>inBank(byId.get(key))).length;
 function bankPicker(items=bank){
  return '<label class="pt-bank-filter">Source <select data-filter="src">'+
   sources.map(key=>'<option value="'+key+'" '+(key===browse.src?'selected':'')+'>'+
    banks[key]+' · '+num(items.filter(q=>inBank(q,key)).length)+'</option>').join('')+'</select></label>'
 }
 function setSource(src){
  const changed=browse.src!==src;
  browse.src=src;
  saveLocal('source',src);saveBrowse();
  if(changed)run=restoreRound()
 }
 function switchBank(src){
  if(!sources.includes(src)||browse.src===src)return;
  if(src&&src!=='wb'&&browse.kind==='FRQ'){browse.kind='';browse.focus=''}
  setSource(src);
  render(true);
  $('[data-filter="src"]')?.focus({preventScroll:true})
 }
 function locator(q){return q.label||'Workbook 1'}
 const badge=q=>`<span class="pt-source pt-source-${practiceSource(q)}">${sourceName(q)}</span>`;
 function citation(q){
  if(q.src!=='wb')return '<span class="pt-origin">'+badge(q)+'<span>'+esc(q.id)+'</span></span>';
  const number=q.label?'':' · Q'+q.n;
  return `<span class="pt-origin" title="${esc(q.questionPdf)}">${badge(q)}<span>${esc(locator(q))} · p. ${q.page}${number}</span></span>`
 }
 const sourceTag=q=>`<span class="pt-origin">${badge(q)}</span>`;
 const difficultyInfo=['',
  'Read a value, apply a definition or use one relationship.',
  'Choose a model, interpret a graph or connect two steps.',
  'Combine constraints, justify a derivation or design an experiment.'];
 const label=q=>`<span class="pt-type" title="${q.focus?groups[q.focus][1]:q.kind}">${q.kind}${q.focus?' · '+q.focus:''}</span><span class="pt-level pt-l${q.level}" title="${difficultyInfo[q.level]}">${labels[q.level]}</span>`;
 function levelHelp(){
  return `<details class="pt-help"><summary>${ic('Info',18)}${t('How selection and difficulty work','难度和选题是怎么定的？')}</summary>
   <dl>${labels.slice(1).map((label,i)=>`<div><dt>${label}</dt><dd>${difficultyInfo[i+1]}</dd></div>`).join('')}</dl>
   <p>${t('Difficulty is a site estimate of the full question. An FRQ can appear under several topics. Reviews follow the selected topic, and the total counts the question once.','难度按整题预估。跨考点 FRQ 会标出对应小问，按所选考点分别复习，题库总数只计一次。')}</p>
   <p>${t('Automatic practice prioritizes due reviews, then weak and untested topics. It skips topics you marked as known unless a mistake needs attention. Results guide the next round.','自动选题优先安排到期错题、薄弱考点和未测考点。手动标记已掌握的考点会跳过，有错题时再安排。答错后会尽量换一道同考点的题巩固。')}</p>
   <p>${t('The dashboard counts only topics with enough distinct MCQs to meet the target. For topics without workbook questions, use original practice.','达标统计仅计入选择题数量和难度足够的考点。没有练习册题目的考点可使用原创分层练习。')}</p>
   <p>${t('Meet the target by getting three different MCQs right on the first try in a row, including two at Standard or above, with no review due. FRQs are self-checked and excluded from accuracy.','连续 3 道不同的选择题首次作答正确，其中至少 2 道为标准或综合，且没有到期错题，即为练习达标。FRQ 自评不计入正确率。')}</p>
   <p>${t('In FRQ filters, choose the skill you want to train. Each prompt has one main focus assigned here, including older questions with several types of tasks.','选中 FRQ 后，可在筛选中指定训练重点。每题按主要任务归入一类，旧题可能涉及多项能力。')}</p>
   <p>${sourceNote()}</p></details>`
 }
 function suggest(p){
  return p.next({seed:upcoming,filters:{src:browse.src}})
 }
 function focus(){const q=suggest(plan());return q?T.indexOf(topics.get(q.ref)):-1}
 function nextStep(i){
  if(active())return `<h2>${t('Continue your round','继续上次练习')} · ${banks[browse.src]}</h2>${btn('practice/round',t('Resume','继续练习'),'Play')}`;
  if(i<0)return `<h2>${t('No reviews due','暂无到期复习')}</h2>${btn('practice',nav.practice)}`;
  const x=T[i];
  return `<b>${t('Up next','下一步')} · ${x.ref} · ${banks[browse.src]}</b><h2>${topicName(x)}</h2>${btn('practice/auto',t('Start a round','开始练习'),'Play')}`;
 }
 function recommendation(p){
  const q=active()?{ref:refOf(run.current)}:suggest(p),first=![...p.latest.keys()].some(key=>inBank(byId.get(key))),due=activeDue(p);
  const s=q?p.status(q.ref):null;
  let title,sub,action;
  if(active()){
   title=t('Continue','继续练习')+' · '+topicName(topics.get(q.ref));
   sub=t('Saved at question ','上次练到第 ')+(run.index+1)+t(' of ',' 题，共 ')+run.items.length+t('',' 题');
   action=btn('practice/round',t('Resume','继续练习'),'Play');
  }else if(browse.src==='graphs'){
   title='Graph practice';
   sub='One question from each unit. Submit the full set to see the solutions.';
   action=cta('graphs','Practice all '+bank.filter(q=>inBank(q,'graphs')).length+ic('ChevronRight',19));
  }else if(!q){
   title=t('All caught up','暂时没有待练考点');
   sub=t('Choose a topic below to practice it again or try a free response.','可以从下方自选考点进阶，或试试自由回答题。');
   action=browse.src&&browse.src!=='wb'?cta('allSources','Show all practice'):cta('frqs',t('Find FRQs','查看 FRQ'));
  }else if(first){
   title=t('Start with a 5-question check','先用 5 题，找到薄弱点');
   sub=t('Answer the full set, then submit to see feedback.','跨单元抽题，答错后换一道同考点的题巩固。');
   action=cta('auto',t('Start check','开始诊断')+ic('ChevronRight',19));
  }else{
   title=(due?t('Review','优先复习'):s.weak?t('Focus on','重点巩固'):t('Try next','建议练习'))+' · '+q.ref+' '+topicName(topics.get(q.ref));
   sub=due? (inReader()?amount(due)+' due. Correct them, then review after 1, 3 and 7 days.':due+' 道题待复习，订正后间隔 1、3、7 天再练。'):
     t('Up to 5 questions across the course. Topics you know are skipped.','全科选题，每轮最多 5 题，自动跳过已掌握的考点。');
   action=cta('auto',t('Start round','开始练习')+ic('ChevronRight',19));
  }
  return `<section class="pt-next">
   <div><h2>${title}</h2><p>${sub}</p></div>
   <img src="${img('1.webp')}" alt="">${action}
  </section>`
 }
 const stateText=(s,x)=>s.due.some(k=>inBank(byId.get(k)))?['due',t('Review due','待复习')]:s.ready?['ok',t('Proficient','已达标')]:
  s.weak?['due',t('Needs work','需巩固')]:done(x)?['ok',t('Marked known','已标掌握')]:
  s.seen.size?['on',t('In progress','练习中')]:['',t('New','未练习')];
 function topicRow(x,p,filters={}){
  const matches=byTopic.get(x.ref).filter(q=>p.matches(q,filters)),mc=matches.filter(q=>q.kind==='MCQ').length,fr=matches.length-mc;
  if(!matches.length)return !filters.src&&!byTopic.get(x.ref).length&&!filters.kind&&!filters.level?original(x):'';
  const s=p.status(x.ref),[status,txt]=stateText(s,x);
  const counts=[mc?'MCQ '+mc:'',fr?'FRQ '+fr:''].filter(Boolean).join('　');
  const available=matches.some(q=>p.available(q,'topic',x.ref));
  const text=available?t('Practice','练习'):t('Redo','重练');
  const tag=`<span class="pt-code">${x.ref}</span><span class="pt-topic-title"><strong>${topicName(x)}</strong><span>${counts}</span></span>
  <span class="pt-status ${status}">${txt}</span><span class="pt-go">${text} ${ic('ChevronRight',17)}</span>`;
  return `<button class="pt-topic" type="button" data-choose="${x.id}" data-mode="${available?'topic':'repeat'}">${tag}</button>`
 }
 function unitLinks(u){
  const p=plan();
  const rows=u.topics.map(x=>topicRow(x,p,{src:browse.src})).join('');
  const items=[...new Set(u.topics.flatMap(x=>byTopic.get(x.ref)))];
  return bankPicker(items)+`<div class="pt-list">${rows||noSourceItems()}</div>`
 }
 const clean=s=>norm(s).replace(/['’·，、]/g,'');
 function searchTopics(q){
  const val=clean(q);
  if(!val)return U[browse.unit-1].topics;
  const short={'牛一':'2.4','牛二':'2.5','牛三':'2.3','转动牛二':'5.6'};
  if(Object.hasOwn(short,val))return [topics.get(short[val])];
  const unitNumber=/^(?:unit|u|第)?([1-8])(?:单元)?$/.exec(val);
  if(unitNumber)return U[Number(unitNumber[1])-1].topics;
  const matches=T.map(x=>{
   const direct=clean(TOPIC_NAMES[x.ref]);
   const extra=clean(searchTerms(x.ref));
   const u=unit(x);
   const score=x.ref===val?5:x.ref.startsWith(val)?4:direct.includes(val)?3:extra.includes(val)?2:
    clean(u.name+' '+titles[u.n-1]+' unit '+u.n).includes(val)?1:0;
   return {x,score}
  });
  return matches.filter(o=>o.score).sort((a,b)=>b.score-a.score).map(o=>o.x)
 }
 const inputs=()=>({level:browse.level,src:browse.src,kind:browse.kind,focus:browse.kind==='FRQ'?browse.focus:''});
 function listBody(){
  const p=plan(),term=browse.term.trim(),u=U[browse.unit-1],filters=inputs();
  const candidates=searchTopics(term);
  const matches=candidates.map(x=>topicRow(x,p,filters)).filter(Boolean);
  const elsewhere=!matches.length&&browse.src&&candidates.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,{...filters,src:''})));
  const other=!term&&!matches.length&&U.find(unit=>unit.topics.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,filters))));
  return `<div class="pt-browse">
   <div class="pt-units" aria-label="${t('Units','单元')}">${U.map(a=>`<button data-unit="${a.n}" aria-pressed="${!term&&u===a}"><span>${String(a.n).padStart(2,'0')}</span>${titles[a.n-1]}</button>`).join('')}</div>
   <section class="pt-topics"><div class="pt-title"><h2>${term?t('Matching topics','匹配考点'):titles[u.n-1]}</h2>
   <span role="status">${matches.length}${t(' topics',' 个考点')}</span></div>
   ${matches.length?`<div class="pt-list">${matches.join('')}</div>`:
     elsewhere?`<div class="pt-none"><strong>${banks[browse.src]}${t(' has no matches',' 暂无匹配题目')}</strong>
       <p>${t('Keep the topic and filters to see questions in the other bank.','保留考点和筛选条件，可查看另一题库的匹配题目。')}</p>
       ${cta('allSources',t('Show all banks','查看全部题库'))}</div>`:
     other?`<div class="pt-none"><strong>${t('No matches in this unit','本单元没有匹配题目')}</strong><p>${t('Try another unit or adjust the filters.','可切换单元或调整筛选条件。')}</p>
       <button type="button" class="btn blue" data-switch="${other.n}">${other.n} · ${titles[other.n-1]} ${ic('ChevronRight',17)}</button></div>`:
     `<div class="pt-none"><strong>${t('No topics match those filters','没有符合条件的题目')}</strong><p>${t('Try another keyword, source or difficulty.','试试更短的关键词，或放宽难度和来源限制。')}</p>${cta('clear',t('Reset filters','重置筛选'),'quiet')}</div>`}
   </section></div>`
 }
 const select=(key,title,items)=>`<label>${title}<select data-filter="${key}">${items.map(([val,txt])=>`<option value="${val}" ${key==='level'&&val&&browse.kind&&!levelsByKind[browse.kind]?.has(val)?'disabled':''} ${String(browse[key])===val?'selected':''}>${txt}</option>`).join('')}</select></label>`;
 function filtersBar(){
  const count=Number(!!browse.level)+Number(!!inputs().focus);
  return `<div class="pt-toolbar"><label class="pt-search">${ic('Search',22)}
   <input id="ptQuery" type="search" autocomplete="off" placeholder="${t('Find a topic, e.g. friction or 2.7','搜索考点，如「摩擦力」「牛二」或 2.7')}" aria-label="${t('Search all topics','搜索全部考点')}" value="${esc(browse.term)}"></label>
   <div class="pt-kinds" role="group" aria-label="${t('Format','题型')}">${(browse.src&&browse.src!=='wb'?['','MCQ']:['','MCQ','FRQ']).map(v=>`<button type="button" aria-pressed="${v===browse.kind}" data-kind="${v}">${v||t('All','全部')}</button>`).join('')}</div>
   <button class="pt-toggle" aria-expanded="${!!browse.advanced}" aria-controls="ptOptions" data-act="filters">${ic('SlidersHorizontal',19)}${t('Filters','筛选')}${count?' · '+count:''}</button></div>
   <div class="pt-options" id="ptOptions" ${browse.advanced?'':'hidden'}>
   ${select('level',t('Difficulty','难度'),[['',t('All','全部')],...labels.slice(1).map((l,i)=>[String(i+1),l])])}
   ${browse.kind==='FRQ'?select('focus',t('FRQ focus','训练重点'),[['',t('All','全部')],...Object.entries(groups).map(([code,labels])=>[code,code+' · '+labels[1]])]):''}
   ${cta('clear',t('Reset','重置'),'quiet')}</div>`
 }
 function totals(){
  const p=plan(),filters=inputs(),items=bank.filter(q=>p.matches(q,filters));
  const refs=new Set(items.flatMap(q=>[q.ref,...Object.keys(q.parts||{})]));
  return refs.size+t(' topics',' 个考点')+' · '+amount(items.length)
 }
 function resumeSingles(){
  const drafts=bank.filter(q=>resumeDraft(load('single-'+q.id,null)));
  return drafts.length?`<details class="pt-recent"><summary>Saved individual questions (${drafts.length})</summary>
   ${drafts.map(q=>itemRow(q,'Resume',load('single-'+q.id,null)?.items?.[0]?.ref)).join('')}</details>`:''
 }
 function directory(){
  const p=plan(),due=activeDue(p);
  requestAnimationFrame(showUnit);
  return `<div class="pt-hub"><div class="pt-heading">
   <h1>AP Physics 1 Practice</h1>${bankPicker()}<a href="#practice/wrong">${ic('History',20)}${t('Review','错题本')}${due?`<b>${due}</b>`:''}</a>
   </div>${recommendation(p)}${attemptHistory()}${resumeSingles()}
   <div class="pt-by-topic"><h2>${t('Choose a topic','按考点练习')}</h2><span id="ptTotals" aria-live="polite">${totals()}</span></div>
   <div id="ptFilter">${filtersBar()}</div>
   <div id="ptBody">${listBody()}</div>
   ${levelHelp()}</div>`
 }
 function updateList(all=false){
  if(!$('#ptBody'))return;
  saveBrowse();
  if(all){
   $('#ptFilter').innerHTML=filtersBar();
   $('#ptTotals').textContent=totals()
  }
  $('#ptBody').innerHTML=listBody();
  showUnit()
 }
 function showUnit(){
  const rail=$('.pt-units'),selected=$('.pt-units [aria-pressed="true"]');
  if(!selected||rail.scrollWidth<=rail.clientWidth)return;
  const a=rail.getBoundingClientRect(),b=selected.getBoundingClientRect();
  if(b.right>a.right-6)rail.scrollLeft+=b.right-a.right+6;
  if(b.left<a.left+6)rail.scrollLeft+=b.left-a.left-6
 }

 function itemRow(q,note='',ref=q.ref){
  const x=topics.get(practiceRef(q,ref)),url=itemPath(q,x.ref);
  return `<div class="pt-item"><a href="#${url}"><span><strong>${x.ref}　${topicName(x)}</strong>${citation(q)}</span>
  <span>${q.kind} · ${labels[q.level]}</span><b>${note||t('Practice','练习')} ${ic('ChevronRight',17)}</b></a>${star(q,x.ref)}</div>`
 }
 function noSourceItems(){
  return `<div class="pt-none"><p>${t('No questions from this bank here.','当前题库在这里没有题目。')}</p>${cta('allSources',t('Show all banks','查看全部题库'),'quiet')}</div>`
 }
 function saved(){
  if(!stars.size)return '';
  const items=[...stars].reverse().map(k=>byId.get(k));
  const rows=items.filter(q=>inBank(q)).map(q=>itemRow(q,'',starRefs[q.id])).join('');
  return bankPicker(items)+`<div class="pt-list pt-bookmarks">${rows||noSourceItems()}</div>`
 }
 const back=()=>`<a class="pt-back" href="#practice">${ic('ChevronRight',18)}${t('All topics','返回专项练习')}</a>`;
 function wrong(){
  const queue=study.mistakes(),items=[...new Set(queue.map(m=>byId.get(m.key)))];
  const all=queue.filter(m=>inBank(byId.get(m.key))),due=all.filter(m=>m.due<=Date.now());
  const soon=all.filter(m=>m.due>Date.now());
  const dueItems=new Set(due.map(m=>m.key)).size;
  const date=at=>new Date(at).toLocaleDateString('en-US',{month:'short',day:'numeric'});
  const show=items=>`<div class="pt-list">${items.map(m=>itemRow(byId.get(m.key),m.due>Date.now()?date(m.due):t('Retry','重做'),m.ref)).join('')}</div>`;
  return `<div class="pt-hub">${back()}<div class="pt-heading"><h1>${t('Review','错题本')}</h1>${bankPicker(items)}
    ${due.length?cta('review',t('Practice due items','复习到期题')+' · '+Math.min(5,dueItems)):''}</div>
   ${all.length?`<p class="pt-explain">${t('After a correction, retry at intervals of 1, 3 and 7 days. Early retries do not advance the schedule.','订正后依次间隔 1、3、7 天再练。提前答对不会跳过下一次复习。')}</p>
    ${dueItems<due.length?`<p class="pt-explain">${t('Different topics on the same FRQ are reviewed separately. Each question appears once per round.','同一道 FRQ 的不同考点分开复习，本轮每道题只出现一次。')}</p>`:''}
    <h2 class="pt-section">${t('Due now','现在复习')} · ${due.length}</h2>
    ${due.length?show(due):`<p>${t('Nothing due today.','今天没有到期的错题。')}</p>`}
    ${soon.length?`<h2 class="pt-section">${t('Coming up','等待复习')} · ${soon.length}</h2>${show(soon)}`:''}`:
    queue.length?noSourceItems():empty(t('No mistakes yet','暂无错题'),t('Missed choices and free responses marked for review will appear here.','答错的选择题和自评需复习的 FRQ 会出现在这里。'),'practice',t('Choose a topic','选择考点'))}</div>`
 }
 function choose(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||current().stage!=='answer'||step.graded||!q.choices.includes(letter))return;
  const selected=new Set(step.answer||'');
  if(q.key.length===1)step.answer=letter;
  else{
   if(selected.has(letter))selected.delete(letter);
   else if(selected.size<q.key.length)selected.add(letter);
   else{flash(t('Deselect a choice first.','请先取消一个选项。'));return}
   step.answer=[...selected].sort().join('')
  }
  step.removed=step.removed?.filter(ch=>ch!==letter);
  saveCurrent();
  refreshChoices(step,'[data-option="'+letter+'"]')
 }
 function partControls(q,step,answer=false){
  if(!q.positions)return '';
  const focus=q.parts?.[refOf(step)];
  const selected=step.part||focus?.[0]?.toLowerCase();
  const highlighted=new Set((focus||'').toLowerCase().split(',').flatMap(label=>{
   const [first,last]=label.split('–');
   return Object.keys(q.positions).filter(k=>k>=first&&k<=(last||first))
  }));
  if(!focus&&q[answer?'a':'q'].length===1)return '';
  const title=answer?t('Scoring','评分定位'):focus?t('Focus on','重点做'):t('Jump to part','小问定位');
  const parts=Object.keys(q.positions).filter(k=>!focus||highlighted.has(k));
  return `<div class="pt-focus-part"><strong>${title}</strong>
   ${parts.map(k=>`<button type="button" data-part="${k}" aria-pressed="${selected===k}" data-side="${answer?'a':'q'}">${answer?'('+k+')':'Part '+k.toUpperCase()}</button>`).join('')}
   ${focus&&!answer?`<span>${t('Click to jump to the selected part.','点击小问，跳到对应位置')}</span>`:''}
  </div>`
 }
 function jumpPart(key,answer=false){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||answer&&!current().finished)return;
  const side=answer?'#ptSolution':'.pt-sheet';
  const letter=(key||step.part||q.parts?.[refOf(step)]?.[0])?.toLowerCase();
  const pos=letter&&q.positions?.[letter]?.[answer?1:0];
  if(key&&pos){
   step.part=letter;
   saveCurrent();
   for(const b of $$('[data-part]'))b.setAttribute('aria-pressed',String(b.dataset.part===letter));
  }
  if(!answer){
   $$('.pt-current-part').forEach(n=>n.classList.remove('pt-current-part'));
   const target=letter&&$('.pt-sheet [data-question-part="'+letter+'"]');
   if(!target)return jumpTo(side);
   target.classList.add('pt-current-part');
   target.scrollIntoView({block:'start',behavior:'instant'});
   return
  }
  const image=pos&&$$(side+' .pt-slices img')[pos[0]];
  if(!image)return jumpTo(side);
  const target=image.getBoundingClientRect();
  const y=target.top+target.height*pos[1];
  const sheet=$(side+' .pt-slices');
  $$('.pt-target').forEach(n=>n.remove());
  const marker=document.createElement('span');
  marker.className='pt-target';
  marker.setAttribute('aria-hidden','true');
  marker.style.top=(y-sheet.getBoundingClientRect().top)+'px';
  sheet.append(marker);
  marker.scrollIntoView({block:'start',behavior:'instant'})
 }
 // Preserve the original workbook corrections in the enlarged scan view.
 const relabelled=new Set(['WK-45','WE-3','WG-18']);
 const given={
  'WK-7':'The trajectory is missing from the page. Assume an upward launch at an acute angle, positive y upward and negligible air resistance.',
  'WD-31':'Figure A and figure B are missing from the page. In A the plate is horizontal, in B it is tilted. The pull is parallel to the plate in both cases.'
 };
 function workbookNote(q,original=false){
  if(q.src!=='wb')return '';
  if(original&&q.id==='WP-15')return '<p class="pt-repaired">Retired wording. This scan asks for two true statements. The revised question asks for one false statement.</p>';
  const hint=given[q.id];
  const lang='en';
  if(relabelled.has(q.id))return `<div class="pt-repaired">
   ${original?`<ol type="A">${[...q.choices].map(k=>`<li>${reading(q,k,false)}</li>`).join('')}</ol>`:''}
   <p lang="${lang}">${t('Choice labels follow the workbook’s corrected order.','选项按站内勘误的顺序排列。')}</p></div>`;
  if(hint)return `<div class="pt-repaired" lang="${lang}"><p><b>Site clarification</b> ${hint}</p></div>`;
  if(!/^ABCDE?$/.test(q.choices)&&q.kind==='MCQ')return `<div class="pt-repaired" lang="${lang}"><p>${t('The source skips a letter. Use the labels as printed.','原页选项字母跳号，按题面所印字母选择。')}</p></div>`;
  return ''
 }
 function region(q,answer=false){
  const items=answer?q.a:q.q;
  const desc=answer?t('Scoring guide','评分说明'):t('Question','题目');
  // These page regions meet inside a figure shared with the next column.
  const joined=!answer&&['WT-7','WT-8','WD-32'].includes(q.id);
  return `<div class="pt-slices${joined?' pt-joined':''}" lang="en">${items.map(([key,w,h],i)=>
   `<span class="pt-scan" data-slice="${i}"><img width="${w}" height="${h}" ${i>1?'loading="lazy"':''} src="local-practice/slices/${key}.webp" alt="${desc} · ${q.id} · ${i+1}/${items.length}">${answer?'':paintMarks(q.id,i)}</span>`).join('')}${answer?'':workbookNote(q,true)}</div>`
 }
 const hasSolution=q=>!!(q.a.length||LOCAL_EXPLANATIONS[q.id]);
 // The offline build supplies self-contained artwork shared by practice, review and print.
 const pictureUrl=file=>'local-practice/figures/'+file;
 // Load the current diagrams first, then decode two images at a time.
 // Never request a scoring guide until the round has been submitted.
 let owner=null, preloadQueue=[];
 const warmed=new Map();
 let pending=0;
 function clearPreloads(){
  owner=null;preloadQueue=[];warmed.clear()
 }
 function warmNext(){
  while(pending<2&&preloadQueue.length){
   const url=preloadQueue.shift();
   if(warmed.has(url))continue;
   const img=new Image();
   pending++;
   warmed.set(url,img);
   img.fetchPriority='low';img.decoding='async';
   const finish=ok=>{
    pending--;
    if(!ok&&warmed.get(url)===img)warmed.delete(url);
    warmNext()
   };
   img.onerror=()=>finish(false);
   img.onload=()=>{
    if(img.decode)img.decode().then(()=>finish(true),()=>finish(false));
    else finish(true)
   };
   img.src=url
  }
 }
 function preloadRound(a){
  if(typeof Image==='undefined'||globalThis.navigator?.connection?.saveData)return;
  if(owner!==a){clearPreloads();owner=a}
  const upcoming=new Set(),visible=new Set();
  for(let j=0;j<a.items.length;j++){
   const id=a.items[(a.index+j)%a.items.length].id,row=PRACTICE_TEXT[id];
   const urls=j===0?visible:upcoming;
   for(const block of [...row.context,...row.stem,...Object.values(row.choices).flat()]){
    if(block.file)urls.add(pictureUrl(block.file))
   }
   if(a.finished)for(const [key] of byId.get(id).a)urls.add('local-practice/slices/'+key+'.webp')
  }
  preloadQueue=[...upcoming].filter(url=>!visible.has(url)&&!warmed.has(url));
  warmNext()
 }
 function drawing(q,{slice:i,file,width,height,alt}){
  return `<span class="pt-crop" style="--original-width:${width}px;aspect-ratio:${width}/${height}">
   <span class="pt-scan" data-slice="${i}">
    <img draggable="false" loading="eager" fetchpriority="high" width="${width}" height="${height}" src="${pictureUrl(file)}" alt="${esc(alt)}">
    ${page==='mock'?'':paintMarks(q.id,i)}</span></span>`
 }
 function reading(q,field,interactive=true){
  const row=PRACTICE_TEXT[q.id],option=field.length===1;
  const blocks=option?row.choices[field]:row[field];
  if(!blocks.length)return '';
  let body='';
  for(const block of blocks){
   if(typeof block==='string'){
    body+=block;
    continue
   }
   const content=drawing(q,block),size=`--size:${block.width}px;--aspect:${block.width/block.height}`;
   if(option){body+=content;continue}
   const visual=interactive?figure(content,`style="${size}"`):
    `<div class="pt-static-figure" style="${size}">${content}</div>`;
   body+=block.caption?`<div class="pt-captioned" role="group" aria-label="${block.caption}">
    <div class="pt-caption">${block.caption}</div>${visual}</div>`:visual
  }
  const tag=option?'span':'div';
  return `<${tag} class="pt-reading" lang="en" data-reading="${field}">${body}</${tag}>`
 }
 function paper(q){
  const options=[...q.choices].map(letter=>
   `<div class="pt-static-choice"><b>(${letter})</b>${reading(q,letter,false)}</div>`).join('');
  return `<div class="pt-paper">${reading(q,'context',false)}${reading(q,'stem',false)}
   ${workbookNote(q)}${q.key.length===2?`<p>${t('Select two answers','选择两项')}</p>`:''}${options}</div>`
 }

 function magnify(sign){
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="8"/><path d="m16.5 16.5 5 5M6 10.5h9${sign>0?'M10.5 6v9':''}"/></svg>`
 }
 function figure(content,style=''){
  return `<figure class="pt-figure${style?' pt-diagram':''}" ${style}>
   <div class="pt-figure-tools">
    <button data-scale="25" aria-label="${t('Zoom in','放大')}">${magnify(1)}</button>
    <button data-scale="-25" aria-label="${t('Zoom out','缩小')}">${magnify(-1)}</button>
    <span aria-live="polite">100%</span>
    <button data-scale="0">${t('Reset','重置')}</button>
    <i></i>
    <button data-act="zoom" aria-label="${t('Enlarge figure','放大图形')}">
     <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9V3h6M3 3l7 7m5-7h6v6m0-6-7 7M3 15v6h6m-6 0 7-7m5 7h6v-6m0 6-7-7"/></svg>
    </button>
   </div>
   <div class="pt-viewport" tabindex="0"><div class="pt-zoomed">${content}</div></div>
  </figure>`
 }
 function changeScale(button){
  const fig=button.closest('.pt-figure'),body=fig.querySelector('.pt-zoomed');
  const delta=Number(button.dataset.scale),current=Number(fig.dataset.zoom)||100;
  const scale=delta?Math.min(200,Math.max(50,current+delta)):100;
  fig.dataset.zoom=String(scale);
  fig.style.setProperty('--scale',scale/100);
  fig.classList.toggle('pt-enlarged',scale>100);
  if(!delta)body.parentElement.scrollTo(0,0);
  fig.querySelector('.pt-figure-tools span').textContent=scale+'%';
  for(const b of fig.querySelectorAll('[data-scale]'))b.disabled=scale===200&&b.dataset.scale==='25'||scale===50&&b.dataset.scale==='-25'
 }
 function choices(q,step){
  const title=q.key.length===2?t('Select two answers','选择两项'):t('Select one answer','选择一项');
  return `<div class="pt-picks">
   ${q.key.length===2?'<h2>'+title+'</h2>':''}
   <div class="pt-options-row" role="${q.key.length===1?'radiogroup':'group'}" aria-label="${title}">${[...q.choices].map(letter=>{
    const chosen=step.answer?.includes(letter),css=step.graded?((step.key||q.key).includes(letter)?'right':chosen?'wrong':''):'';
    const removed=!step.graded&&step.removed?.includes(letter);
    return `<div class="pt-choice${removed?' pt-removed':''}">
     <button type="button" class="${css}" data-option="${letter}" role="${q.key.length===1?'radio':'checkbox'}" aria-checked="${!!chosen}" ${step.graded?'disabled':''}>
      <span class="pt-letter">${letter}</span>${reading(q,letter)}${css?ic(css==='wrong'?'CircleX':'CircleCheck',20):''}
     </button>
     ${step.elimination&&!step.graded?`<button type="button" data-strike="${letter}" aria-pressed="${!!removed}" aria-label="${removed?t('Restore option ','恢复 '):t('Eliminate option ','排除 ')}${letter}">${removed?t('Undo','撤销'):`<span>${letter}</span>`}</button>`:''}
    </div>`
   }).join('')}</div>
  </div>`
 }
 function refreshChoices(step,focus){
  const q=byId.get(step.id),picks=$('.pt-picks');
  if(picks){
   picks.outerHTML=choices(q,step);
   restoreTextMarks(q.id);
   if(focus)$(focus)?.focus({preventScroll:true})
  }

 }
 function strike(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!step?.elimination||step.graded||!q.choices.includes(letter))return;
  const removed=new Set(step.removed);
  if(removed.has(letter))removed.delete(letter);
  else{
   removed.add(letter);
   step.answer=(step.answer||'').replace(letter,'')
  }
  step.removed=[...removed];
  saveCurrent();
  refreshChoices(step,'[data-strike="'+letter+'"]')
 }
 function credit(q){
  if(q.src==='graphs')return 'Original AP Physics 1 graph practice.';
  if(q.src==='apb')return 'Original AP Physics B–style practice.';
  const link='<a target="_blank" rel="noopener noreferrer" href="'+esc(q.sourceUrl)+'">'+esc(q.label)+'</a>';
  if(q.src==='bowl')return 'Original practice. Related problem in AAPT’s '+link+'.';
  return 'Adapted from © British Physics Olympiad, '+link+' (<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Wording and options revised. Data and figures may differ.'
 }
 function explanation(q,step,print=false){
  const note=LOCAL_EXPLANATIONS[q.id]?.en;
  if(!note)return region(q,true);
  if(q.src!=='wb')return '<div class="pt-derivation"><div class="pt-reading" lang="en">'+note+'</div><p class="pt-credit">'+credit(q)+'</p></div>';
  const label=q.id==='WP-15'?'Original workbook pages (retired question)':'Original scoring guide (incorrect answer label)';
  const warning=step.unscored?'<p>The original question asked for two true statements. If “smaller” means less massive, A, C and D are all true. This item does not count toward your score. The revised question asks which statement is false.</p>':'';
  return `<div class="pt-derivation">${warning}<b>${q.id==='WP-15'?'Revised question':'Corrected answer'} · ${q.key}</b>
   ${note.split('\n').map(line=>'<p>'+line+'</p>').join('')}
   ${print?'':`<details><summary>${label}</summary>${q.id==='WP-15'&&!step.unscored?region(q):''}${region(q,true)}</details>`}
  </div>`
 }
 function solution(q,step){
  return `<section class="pt-solution" id="ptSolution">
   <div class="pt-sheet-heading"><h2>${q.kind==='MCQ'?t('Explanation','答案解析'):t('Scoring guide','评分参考')}</h2>
    ${q.src!=='wb'?citation(q):`<span class="pt-origin" title="${esc(q.guidePdf)}">${badge(q)}<span>${!q.a.length?t('Answer key','答案出处'):t('Scoring guide','评分参考')} · p. ${q.answerPage}</span></span>`}</div>
    ${partControls(q,step,true)}
    ${explanation(q,step)}
   </section>`
 }
 // Session-only scratch work. Parse a fixed math grammar so typed input never runs as code.
 const calcState={entry:'',degrees:true,answer:0,previous:''};
 function calcValue(expression,degrees,answer,xValue){
  const clean=expression.toLowerCase().replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('√','sqrt');
  const tokens=clean.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|\S/g)||[];
  let i=0;
  const take=ch=>tokens[i]===ch&&(i++,true);
  function valid(n){if(!Number.isFinite(n))throw Error('Invalid calculation');return n}
  function group(){
   if(!take('('))throw Error('Expected (');
   const n=sum();
   if(!take(')'))throw Error('Expected )');
   return n
  }
  function atom(){
   if(tokens[i]==='(')return group();
   const name=tokens[i++];
   if(name==='π'||name==='pi')return Math.PI;
   if(name==='e')return Math.E;
   if(name==='ans')return answer;
   if(name==='x'&&Number.isFinite(xValue))return xValue;
   if(/^(sin|cos|tan|sqrt|log|ln)$/.test(name)){
    const x=group();
    if(name==='sqrt')return valid(Math.sqrt(x));
    if(name==='log')return valid(Math.log10(x));
    if(name==='ln')return valid(Math.log(x));
    const angle=degrees?(x%360)*Math.PI/180:x;
    if(name==='tan'&&Math.abs(Math.cos(angle))<1e-15)throw Error('Undefined tangent');
    if(name==='cos'&&Math.abs(angle%Math.PI)===Math.PI/2)return 0;
    if(name!=='cos'&&angle%Math.PI===0)return 0;
    return valid(Math[name](angle))
   }
   return valid(Number(name))
  }
  function power(){
   if(take('-'))return -power();
   if(take('+'))return power();
   const n=atom();
   return take('^')?valid(n**power()):n
  }
  function product(){
   let n=power();
   while(i<tokens.length){
    if(take('/'))n=valid(n/power());
    else if(take('*')||/^[a-zπ(]/.test(tokens[i]))n=valid(n*power());
    else break
   }
   return n
  }
  function sum(){
   let n=product();
   while(i<tokens.length){
    if(take('+'))n=valid(n+product());
    else if(take('-'))n=valid(n-product());
    else break
   }
   return n
  }
  const result=sum();
  if(i!==tokens.length)throw Error('Unexpected symbol');
  return result
 }
 function calculatorPanel(container){
  const state=calcState;
  const keys=['sin','cos','tan','√','^','(',')','π','ln','log','7','8','9','÷','⌫','4','5','6','×','AC','1','2','3','−','Ans','0','.','×10ˣ','+','='];
  const labels={'√':t('Square root','平方根'),'^':t('Power','乘方'),'⌫':t('Backspace','退格'),AC:t('Clear','清除'),Ans:t('Previous answer','上次结果'),'×10ˣ':t('Multiply by ten to a power','乘以十的幂'),'log':t('Base ten logarithm','常用对数'),'ln':t('Natural logarithm','自然对数')};
  container.innerHTML=`<div class="pt-calc">
   <div class="pt-calc-top"><div role="group" aria-label="${t('Angle unit','角度单位')}">
    <button type="button" data-calc-unit="deg" aria-label="${t('Degrees','角度')}">DEG</button>
    <button type="button" data-calc-unit="rad" aria-label="${t('Radians','弧度')}">RAD</button>
   </div><span role="status"></span></div>
   <input type="text" inputmode="none" maxlength="128" spellcheck="false" autocomplete="off" aria-label="${t('Calculation','计算式')}">
   <div class="pt-calc-keys">${keys.map(k=>`<button type="button" data-calc-key="${k}" ${/^[0-9.]$/.test(k)?'class="pt-digit"':''} ${labels[k]?`aria-label="${labels[k]}"`:''}>${k}</button>`).join('')}</div>
  </div>`;
  const panel=container.querySelector('.pt-calc'),input=panel.querySelector('input'),status=panel.querySelector('[role=status]');
  function units(){
   for(const b of panel.querySelectorAll('[data-calc-unit]'))b.setAttribute('aria-pressed',String(state.degrees===(b.dataset.calcUnit==='deg')))
  }
  function changed(){
   state.entry=input.value;
   state.previous=status.textContent='';
   input.removeAttribute('aria-invalid')
  }
  function press(key){
   if(key==='='){
    if(!input.value.trim())return;
    try{
     state.answer=calcValue(input.value,state.degrees,state.answer);
     status.textContent=state.previous=input.value+' =';
     input.value=state.entry=String(Number(state.answer.toPrecision(12)));
     input.removeAttribute('aria-invalid');
     input.select()
    }catch{
     status.textContent=t('Check the expression','请检查计算式');
     input.setAttribute('aria-invalid','true')
    }
    return
   }
   if(key==='AC')input.value='';
   else{
    let start=input.selectionStart,end=input.selectionEnd;
    if(key==='⌫'&&start===end)start=Math.max(0,start-1);
    if(state.previous&&/^[+−×÷^*/-]/.test(key))start=end=input.value.length;
    const value=key==='⌫'?'':key==='×10ˣ'?'×10^':/^(sin|cos|tan|√|log|ln)$/.test(key)?key+'(':key;
    if(input.value.length+value.length-(end-start)>input.maxLength)return;
    input.setRangeText(value,start,end,'end')
   }
   changed()
  }
  units();
  status.textContent=state.previous;
  input.value=state.entry;
  input.addEventListener('input',changed);
  input.addEventListener('keydown',e=>{
   if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Enter'||e.key==='='){e.preventDefault();press('=')}
   else if(state.previous&&/^[+\-*/^]$/.test(e.key))input.setSelectionRange(input.value.length,input.value.length)
  });
  panel.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.calcUnit){state.degrees=b.dataset.calcUnit==='deg';units()}
   else press(b.dataset.calcKey);
   input.focus({preventScroll:true})
  })
 }

 // Keep Reference independent of modal tools and the answer editor. Moving
 // between items reattaches the same sheet, including expanded sections.
 let sheet;
 function referencePanel(){
  return `<div class="pt-ref-head">
   <h2>Reference</h2>
   <button type="button" data-act="expandRef" aria-label="Increase Reference size" aria-pressed="false">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">
     <path d="M1.5 9.5v5h5m-5 0L7 9m2-7.5h5v5m0-5L9 7"/>
     <path d="M7 14V9H2m5 0-5.5 5.5M9 2v5h5M9 7l5.5-5.5"/>
    </svg></button>
   <button type="button" data-act="closeRef" aria-label="Close Reference">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="m2.3 2.3 11.4 11.4M13.7 2.3 2.3 13.7"/></svg></button>
  </div>
  <div class="pt-ref-scroll" role="region" aria-label="Equations and tables" tabindex="0">
   <div class="pt-ref-actions"><button data-act="expandAll">Expand All</button><button data-act="collapseAll">Collapse All</button></div>
   ${PRACTICE_REFERENCE}
  </div>`
 }
 function mountReference(a,focus=false){
  const opener=$('.pt-tools [data-tool="reference"]');
  if(!opener||sheet?.uid!==a.uid||!sheet.open||a.finished)return;
  const {panel,scroll,top}=sheet;
  opener.setAttribute('aria-expanded','true');
  opener.setAttribute('aria-controls',panel.id);
  $('.pt-bottom').before(panel);
  scroll.scrollTop=top;
  if(focus)scroll.focus({preventScroll:true})
 }
 function toggleReference(){
  const a=current();
  if(!a||a.finished)return;
  if(sheet?.uid!==a.uid){
   const panel=document.createElement('section');
   panel.id='ptReference';panel.className='pt-reference';
   panel.setAttribute('aria-label','Reference');
   panel.innerHTML=referencePanel();
   const scroll=panel.querySelector('.pt-ref-scroll');
   sheet={uid:a.uid,panel,scroll,open:false,top:0};
   scroll.addEventListener('scroll',()=>{
    if(sheet?.scroll===scroll&&scroll.isConnected)sheet.top=scroll.scrollTop
   },{passive:true})
  }
  sheet.open=!sheet.open;
  if(sheet.open)return mountReference(a,true);
  sheet.top=sheet.scroll.scrollTop;
  sheet.panel.remove();
  const opener=$('.pt-tools [data-tool="reference"]');
  opener?.setAttribute('aria-expanded','false');
  opener?.removeAttribute('aria-controls');
  opener?.focus({preventScroll:true})
 }
 function resizeReference(button){
  const {panel,scroll}=sheet;
  const y=scroll.getBoundingClientRect().top;
  const anchor=Array.from(scroll.querySelectorAll('summary,details[open] :is(.pt-ref-eq,.pt-ref-def,.pt-ref-entry,svg,tr,h3)'))
   .find(row=>row.getBoundingClientRect().bottom>y);
  const before=anchor?.getBoundingClientRect().top;
  const wide=panel.classList.toggle('pt-wide');
  button.setAttribute('aria-label',wide?'Reduce Reference size':'Increase Reference size');
  button.setAttribute('aria-pressed',String(wide));
  if(anchor&&scroll.scrollTop>0)scroll.scrollTop+=anchor.getBoundingClientRect().top-before;
  sheet.top=scroll.scrollTop
 }
 function calculatorTools(container){
  const graph=calcState.graph||={expr:'',range:10};
  container.innerHTML=`<div class="pt-modes" role="tablist"><button role="tab" data-mode="graph">Graphing</button><button role="tab" data-mode="scientific">Scientific</button></div>
   <div class="pt-graph" role="tabpanel"><label>y = <input aria-label="Function of x" placeholder="x^2 - 4" maxlength="100" value="${esc(graph.expr)}"></label>
   <canvas width="620" height="620" aria-label="Graph of the entered function"></canvas>
   <div><button data-factor="0.5" aria-label="Zoom in">+</button><button data-factor="2" aria-label="Zoom out">−</button><button data-factor="0">Reset</button></div>
   <p role="status"></p></div><div role="tabpanel" class="pt-scientific"></div>`;
  const field=container.querySelector('.pt-graph input'),canvas=container.querySelector('canvas');
  const ctx=canvas.getContext('2d'),status=container.querySelector('.pt-graph p');
  function draw(){
   graph.expr=field.value;ctx.clearRect(0,0,620,620);
   for(let i=-5;i<=5;i++){
    ctx.strokeStyle=i?'#ddd':'#222';ctx.lineWidth=i?1:2;
    const x=310+i*62;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,620);ctx.moveTo(0,x);ctx.lineTo(620,x);ctx.stroke()
   }
   let previous=null,valid=0;ctx.strokeStyle='#334bc8';ctx.lineWidth=3;ctx.beginPath();
   if(graph.expr.trim())for(let i=0;i<=620;i++){
    try{
     const y=310-310/graph.range*calcValue(graph.expr,calcState.degrees,calcState.answer,(i-310)*graph.range/310);
     if(!Number.isFinite(y))throw Error();
     if(previous===null||Math.abs(y-previous)>600)ctx.moveTo(i,y);else ctx.lineTo(i,y);
     previous=y;valid++
    }catch{previous=null}
   }
   ctx.stroke();status.textContent=graph.expr.trim()&&!valid?'Check the function or change the scale.':`Both axes from −${graph.range} to ${graph.range} · ${calcState.degrees?'Degrees':'Radians'}`
  }
  function mode(value){
   calcState.mode=value;
   for(const b of container.querySelectorAll('[data-mode]'))b.setAttribute('aria-selected',String(value===b.dataset.mode));
   container.querySelector('.pt-graph').hidden=value!=='graph';
   container.querySelector('.pt-scientific').hidden=value==='graph';
   if(value==='graph')draw()
  }
  field.addEventListener('input',draw);
  container.addEventListener('click',e=>{
   const d=e.target.dataset;
   if(d.mode)mode(d.mode);
   if(d.factor){graph.range=Number(d.factor)?Math.min(1e5,Math.max(.01,graph.range*Number(d.factor))):10;draw()}
  });
  container.switchMode=mode;
  calculatorPanel(container.querySelector('.pt-scientific'));mode(calcState.mode||'graph')
 }

 const utilityIcons={
  "help": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-question-mark\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"></path><path d=\"M12 17h.01\"></path></svg>",
  "shortcuts": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-keyboard\" aria-hidden=\"true\"><path d=\"M10 8h.01\"></path><path d=\"M12 12h.01\"></path><path d=\"M14 8h.01\"></path><path d=\"M16 12h.01\"></path><path d=\"M18 8h.01\"></path><path d=\"M6 8h.01\"></path><path d=\"M7 16h10\"></path><path d=\"M8 12h.01\"></path><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect></svg>",
  "accessibility": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-accessibility\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"4\" r=\"1\"></circle><path d=\"m18 19 1-7-6 1\"></path><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"></path><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"></path><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"></path></svg>",
  "reader": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-text-align-center\" aria-hidden=\"true\"><path d=\"M21 5H3\"></path><path d=\"M17 12H7\"></path><path d=\"M19 19H5\"></path></svg>",
  "pause": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-door-open\" aria-hidden=\"true\"><path d=\"M11 20H2\"></path><path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"></path><path d=\"M11 4H8a2 2 0 0 0-2 2v14\"></path><path d=\"M14 12h.01\"></path><path d=\"M22 20h-3\"></path></svg>",
  "exit": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert\" aria-hidden=\"true\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg>",
  "grip": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-grip-horizontal\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"1\"></circle><circle cx=\"19\" cy=\"9\" r=\"1\"></circle><circle cx=\"5\" cy=\"9\" r=\"1\"></circle><circle cx=\"12\" cy=\"15\" r=\"1\"></circle><circle cx=\"19\" cy=\"15\" r=\"1\"></circle><circle cx=\"5\" cy=\"15\" r=\"1\"></circle></svg>",
  "graph": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chart-spline\" aria-hidden=\"true\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"></path><path d=\"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7\"></path></svg>",
  "scientific": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-calculator\" aria-hidden=\"true\"><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"></rect><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"></line><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"></line><path d=\"M16 10h.01\"></path><path d=\"M12 10h.01\"></path><path d=\"M8 10h.01\"></path><path d=\"M12 14h.01\"></path><path d=\"M8 14h.01\"></path><path d=\"M12 18h.01\"></path><path d=\"M8 18h.01\"></path></svg>",
  "left": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal2 lucide-move-diagonal-2\" aria-hidden=\"true\"><path d=\"M19 13v6h-6\"></path><path d=\"M5 11V5h6\"></path><path d=\"m5 5 14 14\"></path></svg>",
  "right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal\" aria-hidden=\"true\"><path d=\"M11 19H5v-6\"></path><path d=\"M13 5h6v6\"></path><path d=\"M19 5 5 19\"></path></svg>"
};
 const utilityNames={help:'Help',shortcuts:'Shortcuts',accessibility:'Assistive Technology',reader:'Line Reader',pause:'Unscheduled Break',exit:'Exit the Exam'};
 let readerTop=null,calculator=null;
 function closeMore(focus=false){
  const menu=$('.pt-tools .bb-more-menu');if(!menu)return;
  const trigger=menu.previousElementSibling;
  trigger.setAttribute('aria-expanded','false');menu.remove();
  if(focus)trigger.focus({preventScroll:true})
 }
 function moreOptions(){
  if($('.pt-tools .bb-more-menu'))return closeMore(true);
  closePanels();
  const button=$('.pt-tools [data-tool=more]');
  button.setAttribute('aria-expanded','true');
  button.insertAdjacentHTML('afterend',`<div class="bb-more-menu" role="menu" aria-label="More options">
   ${Object.entries(utilityNames).map(([key,name])=>`<button type="button" data-utility="${key}" ${key==='reader'?`role="menuitemcheckbox" aria-checked="${readerTop!==null}"`:'role="menuitem"'}>${utilityIcons[key]}${name}</button>`).join('')}</div>`);
  button.nextElementSibling.querySelector('button').focus({preventScroll:true})
 }
 function lineReader(){
  const old=$('.bb-csa-line-reader');
  if(readerTop===null){old?.remove();$('.pt-tools [data-tool=more]')?.focus({preventScroll:true});return}
  if(old)return;
  const guide=document.createElement('div');guide.className='bb-csa-line-reader';
  guide.setAttribute('role','region');guide.setAttribute('aria-label','Line Reader. Use up and down arrows to move the guide.');guide.tabIndex=0;
  guide.innerHTML=`<div class="bb-csa-line-controls">${utilityIcons.grip}<button aria-label="Close Line Reader" type="button">${ic('X',16)}</button></div>`;
  const move=y=>{readerTop=Math.max(21,Math.min(innerHeight-52,y));guide.style.top=readerTop+'px'};
  const close=()=>{readerTop=null;lineReader()};
  guide.querySelector('button').addEventListener('click',close);
  guide.addEventListener('keydown',e=>{
   if(e.key==='Escape')close();
   else if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(readerTop+(e.key==='ArrowUp'?-12:12))}
   e.stopPropagation()
  });
  guide.addEventListener('pointerdown',e=>{
   if(e.target.closest('button'))return;
   guide.focus({preventScroll:true});const dy=e.clientY-readerTop;
   drag(e,guide,ev=>move(ev.clientY-dy))
  });
  $('.pt-work').append(guide);move(readerTop);guide.focus({preventScroll:true})
 }
 function utility(key){
  closeMore(true);
  if(key==='reader'){readerTop=readerTop===null?Math.round(innerHeight/2):null;return lineReader()}
  const a=current(),q=byId.get(a.current.id);
  const name=esc(load('studentName','')||'Student');
  const title=key==='pause'?'Take a Break':utilityNames[key];
  const body={
   help:`<p>Use the question menu to revisit answers and flags. Select text to add highlights, underlines, or notes. Complete every question before submitting.</p>
    <div class="pt-menu">${a.stage==='answer'?`${q.kind==='FRQ'?partControls(q,a.current):''}
     <button data-act="highlight">Highlight a diagram</button><button data-act="undoHighlight" ${highlights(q.id).some(h=>!h.ranges)?'':'disabled'}>Undo diagram highlight</button><button data-act="printQuestion">Print question</button>`:''}
     <label>Display name <input id="ptName" maxlength="40" placeholder="Student" value="${name}"></label></div>`,
   shortcuts:`<dl class="bb-csa-shortcuts">${[['Tab / Shift+Tab','Move to the next or previous control.'],['A–E','Choose an answer.'],['Enter','Activate a control or move to the next question.'],['Ctrl+H','Open Highlights &amp; Notes.'],['Left / Right','Adjust the divider or move between toolbar choices.'],['Escape','Close the current tool.']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
   accessibility:'<p>Use Tab to move through controls and Enter or Space to activate them. Browser zoom enlarges text and equations. Choose Line Reader from More for a movable reading guide.</p>',
   pause:'<p>You may return to this assessment when you are ready.</p><p>The stopwatch continues during this break.</p><p>Do not close this tab or your device.</p>',
   exit:'<p>Exit this assessment and return to your course?</p><p>The stopwatch pauses and resumes with your draft in this browser.</p>'
  };
  const dialog=practiceDialog('bb-csa-utility-dialog'+(key==='pause'?' is-break':''),title,
   `<div class="bb-csa-utility-content"><h2>${title}</h2>${body[key]}<div class="bb-csa-utility-actions">
    ${key==='exit'?'<button class="utility-outline" data-do="close">Keep Testing</button><button data-act="exit" class="utility-primary">Save and Exit</button>':`<button class="utility-primary" data-do="close">${key==='pause'?'Resume Testing':'Close'}</button>`}</div>
    ${key==='pause'?`<span class="bb-csa-break-name">${name}</span>`:''}</div>`);
  dialog.querySelector('[data-do=close]').focus()
 }
 function practiceDialog(cls,title,html){
  const opener=document.activeElement;
  const classes=cls.split(' ');
  dlg.classList.add(...classes);dlg.setAttribute('aria-label',title);
  dlg.innerHTML=html;
  dlg.addEventListener('close',()=>{
   dlg.classList.remove(...classes);dlg.removeAttribute('style');
   if(!dlg.open){dlg.innerHTML='';dlg.setAttribute('aria-label','Practice tools')}
   if(opener?.isConnected)opener.focus({preventScroll:true})
  },{once:true});
  dlg.showModal();return dlg
 }
 function directions(body){
  const button=$('.pt-section-info [data-tool=directions]'),header=button.closest('.pt-top');
  button.setAttribute('aria-expanded','true');
  const dialog=practiceDialog('csa-directions-dialog','Directions',`<div class="csa-directions-frame"><div class="csa-directions-copy"><h2>AP Physics 1</h2>${body}</div><div class="csa-directions-actions"><button data-do="close">Close</button></div></div>`);
  const observer=new ResizeObserver(()=>dialog.style.setProperty('--csa-directions-top',Math.round(header.getBoundingClientRect().bottom+3)+'px'));
  observer.observe(header);dialog.addEventListener('close',()=>{observer.disconnect();button.setAttribute('aria-expanded','false')},{once:true})
 }
 function confirmPractice(){
  const a=current();
  if(a?.stage!=='check')return;
  if(!a.items.every(answered)){
   const message=$('.bb-review-message');
   message.innerHTML='<p role="alert">Answer all questions before submitting.</p>';
   message.scrollIntoView({block:'nearest'});
   return
  }
  const dialog=practiceDialog('csa-dialog','Submit your practice?',`<button class="csa-dialog-close" data-do="close" aria-label="Close confirmation">${ic('X',24)}</button>
   <h2>Submit your practice?</h2><div class="csa-dialog-description"><p>You won’t be able to change your answers after you submit.</p></div>
   <div class="csa-dialog-actions"><button data-do="close" class="csa-dialog-cancel">Cancel</button><button class="csa-dialog-confirm" data-act="submit">Submit</button></div>`);
  dialog.querySelector('.csa-dialog-cancel').focus()
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-tools .bb-more-menu')&&!e.target.closest('.bb-more'))closeMore()
 });
 document.addEventListener('keydown',e=>{
  if(dlg.open||!inReader())return;
  const menu=$('.pt-tools .bb-more-menu');
  if(!menu&&e.key==='ArrowDown'&&e.target.closest?.('[data-tool=more]')){
   e.preventDefault();moreOptions();return
  }
  if(menu){
   if(e.key==='Escape'){e.preventDefault();closeMore(true)}
   if(e.key==='Tab')closeMore();
   if(['Home','End','ArrowUp','ArrowDown'].includes(e.key)){
    const items=[...menu.querySelectorAll('button')],delta=e.key==='ArrowDown'?1:-1;
    e.preventDefault();items[e.key==='Home'?0:e.key==='End'?items.length-1:(items.indexOf(e.target)+delta+items.length)%items.length].focus()
   }
  }else if(calculator?.open&&e.key==='Escape'){e.preventDefault();closeCalc(true)}
 });
 function closeCalc(focus=false){
  if(!calculator?.open)return;
  calculator.open=false;calculator.panel.hidden=true;
  const button=$('.pt-tools [data-tool=calc]');
  button?.setAttribute('aria-expanded','false');
  if(focus)button?.focus({preventScroll:true})
 }
 function closePanels(){
  annotations.hideTools();annotations.hideNotes();closeCalc();
  if(sheet?.open)toggleReference()
 }
 function destroyCalc(){
  if(!calculator)return;
  calculator.controller.abort();calculator.host.remove();calculator=null
 }
 function toggleCalc(){
  if(calculator?.open)return closeCalc(true);
  closePanels();
  if(!calculator)calculator=createCalculator();
  calculator.open=true;calculator.panel.hidden=false;calculator.fit();
  $('.pt-tools [data-tool=calc]').setAttribute('aria-expanded','true');
  calculator.panel.querySelector('[aria-selected=true]').focus({preventScroll:true})
 }
 function createCalculator(){
  const host=document.createElement('div'),controller=new AbortController();
  host.className='shared-calculator';
  const online=location.protocol!=='file:'&&navigator.onLine;
  const labels={graph:'Graphing',scientific:'Scientific'};
  host.innerHTML=`<section class="work-panel calculator-panel" role="dialog" aria-label="Calculator">
   <div class="work-panel-header"><div class="calculator-modes" role="tablist" aria-label="Calculator mode">
   ${Object.entries(labels).map(([id,label])=>`<button type="button" role="tab" id="ptMode-${id}" aria-controls="ptFrame-${id}" data-tab="${id}">${utilityIcons[id]}<span>${label}</span></button>`).join('')}</div>
   <button class="calculator-move" data-move="move" title="Drag to move" aria-label="Move calculator with the arrow keys">${utilityIcons.grip}</button>
   <button data-close-calc aria-label="Close calculator">${ic('X',23)}</button></div>
   <div class="pt-local-calc" hidden></div>
   ${['left','right'].map(side=>`<button class="calculator-resize resize-${side}" data-move="${side}" aria-label="Resize calculator from ${side} corner with the arrow keys" title="Drag to resize">${utilityIcons[side]}</button>`).join('')}</section>`;
  const panel=host.firstElementChild,local=panel.querySelector('.pt-local-calc');
  const tabs=[...panel.querySelectorAll('[data-tab]')];
  let mode=calcState.mode||'graph',offline=!online;
  function useLocal(){
   offline=true;
   if(!local.childElementCount){
    calculatorTools(local);
    local.querySelector('.pt-modes').remove();
    for(const [key,selector] of [['graph','.pt-graph'],['scientific','.pt-scientific']]){
     const node=local.querySelector(selector);node.id='ptFrame-'+key;node.setAttribute('aria-labelledby','ptMode-'+key)
    }
   }
   panel.querySelectorAll('.calculator-frame').forEach(f=>f.remove());
   local.hidden=false;select(mode)
  }
  function select(key){
   mode=calcState.mode=key;
   for(const tab of tabs){
    const id=tab.dataset.tab,active=id===key;
    tab.tabIndex=active?0:-1;tab.setAttribute('aria-selected',String(active));
    if(offline)continue;
    let frame=panel.querySelector('#ptFrame-'+id);
    if(!frame){
     frame=document.createElement('div');frame.className='calculator-frame calculator-frame-'+id;
     frame.id='ptFrame-'+id;frame.setAttribute('role','tabpanel');frame.setAttribute('aria-labelledby','ptMode-'+id);
     local.before(frame)
    }
    frame.hidden=!active;
    if(active&&!frame.childElementCount){
     const embed=document.createElement('iframe');
     embed.referrerPolicy='no-referrer';embed.title='Desmos '+labels[id]+' Calculator';
     embed.src=id==='graph'?'https://www.desmos.com/testing/collegeboard/graphing?lang=en':'https://www.desmos.com/scientific?embed&lang=en';
     embed.addEventListener('error',useLocal,{once:true});
     frame.append(embed)
    }
   }
   if(offline)local.switchMode(key)
  }
  if(offline)useLocal();else select(mode);
  window.addEventListener('offline',useLocal,{signal:controller.signal});
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.tab);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    next.focus();select(next.dataset.tab)
   }
  }
  panel.querySelector('[data-close-calc]').onclick=()=>closeCalc(true);
  function adjust(kind,b,dx,dy){
   const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
   const w=innerWidth-16,h=innerHeight-16;
   const width=clamp(b.width+(kind==='move'?0:kind==='left'?-dx:dx),280,kind==='left'?b.right-8:kind==='right'?innerWidth-b.left-8:w);
   const height=clamp(b.height+(kind==='move'?0:dy),250,kind==='move'?h:innerHeight-b.top-8);
   const left=clamp(kind==='move'?b.left+dx:kind==='left'?b.right-width:b.left,8,innerWidth-width-8);
   const top=clamp(b.top+(kind==='move'?dy:0),8,innerHeight-height-8);
   panel.classList.add('is-positioned');
   for(const [key,value] of Object.entries({width,height,left,top}))panel.style[key]=value+'px'
  }
  function fit(){if(panel.classList.contains('is-positioned')&&!panel.hidden)adjust('move',panel.getBoundingClientRect(),0,0)}
  for(const control of panel.querySelectorAll('[data-move]')){
   control.onpointerdown=e=>{
    if(e.button!==0)return;
    const b=panel.getBoundingClientRect();panel.classList.add('is-adjusting');
    drag(e,control,ev=>adjust(control.dataset.move,b,ev.clientX-e.clientX,ev.clientY-e.clientY),()=>panel.classList.remove('is-adjusting'))
   };
   control.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();const delta=e.shiftKey?40:10;
    adjust(control.dataset.move,panel.getBoundingClientRect(),e.key==='ArrowRight'?delta:e.key==='ArrowLeft'?-delta:0,e.key==='ArrowDown'?delta:e.key==='ArrowUp'?-delta:0)
   }
  }
  window.addEventListener('resize',fit,{signal:controller.signal});
  document.body.append(host);
  return {uid:current().uid,host,panel,controller,fit,open:false}
 }
 function openTool(tool){
  const a=current(),step=a?.current;
  if(!step||a.finished&&!['navigator','revoke'].includes(tool))return;
  const q=byId.get(step.id);
  let body='',title=toolNames[tool];
  switch(tool){
   case 'directions':
    body=`<p>This untimed set has ${amount(a.items.length)}. The clock counts elapsed time.</p>
     <p>Choose the requested number of answers for each multiple-choice question. Type your free responses or attach a photo of your work.</p>
     <p>Use the question menu to revisit any answer. Complete the entire set, then submit from Check Your Work to unlock feedback.</p>`;return directions(body);
   case 'calc':return toggleCalc();
   case 'reference':closeCalc();annotations.hideNotes();return toggleReference();
   case 'notes':closeCalc();return annotations.toggle();
   case 'more':return moreOptions();
   case 'navigator':return toggleNav(a);
   case 'revoke':
    if(!a.finished||a.revoked)return;
    body=`<p>${when(a)} · ${summary(a)}</p><p>This submission will stop counting toward your accuracy, topic progress, and scheduled reviews. Your responses will remain in history.</p>
     <div class="pt-dialog-actions"><button class="btn quiet" data-do="close">Cancel</button>${cta('confirmRevoke','Revoke attempt')}</div>`;break;
   default:return
  }
  if(!dlg.open){
   const opener=document.activeElement;
   dlg.classList.add('pt-dialog');
   dlg.addEventListener('close',()=>{
    if(dlg.open)return;
    dlg.classList.remove('pt-dialog');
    delete dlg.dataset.panel;dlg.setAttribute('aria-label','Practice tools');dlg.innerHTML='';
    if(opener?.isConnected)opener.focus({preventScroll:true})
   },{once:true})
  }
  dlg.dataset.panel=tool;dlg.setAttribute('aria-label',title);
  dlg.innerHTML=`<div class="pt-dialog-body"><div class="pt-dialog-title"><h2>${title}</h2>
   <button data-do="close" aria-label="Close">${ic('X',22)}</button></div>
   <div class="pt-content">${body}</div></div>`;
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  (dlg.querySelector('input,textarea,[aria-current]')||dlg.querySelector('button[data-do=close]'))?.focus({preventScroll:true})
 }
 // Keep older image marks in source coordinates. Text highlights are saved
 // as offsets within a paragraph, so a change in font or viewport is harmless.
 function highlights(id){
  const step=current()?.current;
  return step?.id===id&&Array.isArray(step.marks)?step.marks:[]
 }
 function setMarks(list){
  if(current()?.finished)return;
  current().current.marks=list;saveCurrent()
 }
 const annotations=createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,finishHighlight,
  closeReference:()=>{closeCalc();if(sheet?.open)toggleReference()}
 });
 const restoreTextMarks=annotations.restore;
 function paintMarks(id,i){
  return highlights(id).filter(h=>h.i===i).map(h=>
   `<span aria-hidden="true" class="pt-ink" style="left:${100*h.x}%;top:${100*h.y}%;width:${100*h.w}%;height:${100*h.h}%"></span>`).join('')
 }
 function finishHighlight(){
  $('.pt-work')?.classList.remove('pt-marking');
  $('.pt-mark-hint')?.remove()
 }
 function startHighlight(){
  dlg.close();
  const work=$('.pt-work');
  finishHighlight();
  work.classList.add('pt-marking');
  work.querySelector('.pt-sheet').insertAdjacentHTML('afterbegin',`<div class="pt-mark-hint">
   <span>${t('Select text or drag on a figure','选中文字或在图上拖动')}</span>
   <button data-act="applyHighlight">${t('Apply','应用')}</button>
   <button data-act="cancelHighlight">${t('Cancel','取消')}</button></div>`);
  jumpTo('.pt-sheet')
 }
 function markSlice(e,slice){
  const id=current().current.id,box=slice.getBoundingClientRect();
  const clamp=x=>Math.max(0,Math.min(1,x));
  const x=clamp((e.clientX-box.left)/box.width),y=clamp((e.clientY-box.top)/box.height);
  const ink=document.createElement('span');ink.className='pt-ink';
  slice.append(ink);
  function rect(ev){
   const u=clamp((ev.clientX-box.left)/box.width),v=clamp((ev.clientY-box.top)/box.height);
   const h={i:Number(slice.dataset.slice),x:Math.min(u,x),y:Math.min(v,y),w:Math.abs(x-u),h:Math.abs(y-v)};
   Object.assign(ink.style,{left:h.x*100+'%',top:h.y*100+'%',width:h.w*100+'%',height:h.h*100+'%'});
   return h
  }
  drag(e,slice,rect,ev=>{
   const h=rect(ev);
   if(ev.type!=='pointerup'||!slice.closest('.pt-marking')||h.w*box.width<3||h.h*box.height<3){ink.remove();return}
   setMarks([...highlights(id),h]);
   finishHighlight()
  })
 }
 function drag(e,node,move,done){
  e.preventDefault();
  node.setPointerCapture(e.pointerId);
  const onMove=ev=>{if(ev.pointerId===e.pointerId)move(ev)};
  function end(ev){
   if(ev.pointerId!==e.pointerId)return;
   node.removeEventListener('pointermove',onMove);
   node.removeEventListener('lostpointercapture',end);
   node.removeEventListener('pointerup',end);
   done?.(ev)
  }
  node.addEventListener('pointermove',onMove);
  node.addEventListener('pointerup',end);
  node.addEventListener('lostpointercapture',end)
 }
 function divide(handle,n){
  const v=Math.min(70,Math.max(30,Math.round(n)));
  handle.parentNode.style.setProperty('--pt-share',v+'%');
  handle.setAttribute('aria-valuenow',v)
 }
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  if(e.target.closest('[data-act=applyHighlight]')){e.preventDefault();return}
  const slice=e.target.closest('.pt-marking .pt-grid [data-slice]');
  if(slice)return markSlice(e,slice);
  const handle=e.target.closest('.pt-separator');
  if(!handle)return;
  const r=handle.parentNode.getBoundingClientRect();
  const notes=handle.parentNode.querySelector(".ap-annotation-drawer.is-split");
  const shift=notes?notes.offsetWidth+20:0;
  drag(e,handle,ev=>divide(handle,100*(ev.clientX-r.left-shift)/r.width))
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')finishHighlight();
  if(!e.target.matches?.('.pt-separator')||!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
  e.preventDefault();
  divide(e.target,e.key==='Home'?50:Number(e.target.getAttribute('aria-valuenow'))+(e.key==='ArrowLeft'?-1:1))
 });

 // Keep the adaptive round and grading model as the source of truth.
 // The chrome is local to the two question routes, including feedback.
 const toolNames={
  directions:'Directions',calc:'Calculator',
  notes:'Highlights & Notes',more:'More',
  navigator:'Question navigator',reference:'Reference',revoke:'Revoke attempt'
 };
 const icons={
  notes:'<svg aria-hidden="true" width="32" height="14" viewBox="0 0 34 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3536 0.646443L10.0139 0.306747L9.66086 0.632594L3.16086 6.63259L3 6.78108V7V11.5L0 14H3.5L4.7 12H8H8.26759L8.41603 11.7773L13.416 4.27735L13.6434 3.93629L13.3536 3.64644L10.3536 0.646443ZM6.79289 11L4 8.2071V11H6.79289ZM4.22153 7.01442L7.92229 10.7152L12.3566 4.06371L9.98614 1.69324L4.22153 7.01442ZM20.5 0.999996H20V1.5V14V14.5H20.5H29.5H29.7071L29.8536 14.3535L33.3536 10.8535L33.5 10.7071V10.5V1.5V0.999996H33H20.5ZM21 13.5V2H32.5V10H29.5H29V10.5V13.5H21ZM30 11H31.7929L30 12.7929V11ZM22.5 5H31V4H22.5V5ZM22.5 7.5H31V6.5H22.5V7.5ZM5 14H13V13H5V14Z" fill="#151515"/> </svg>',
  calculator:'<svg aria-hidden="true" width="11" height="14" viewBox="0 0 11 14" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 13.385h10.952V.5H0v12.885zm.967-.966h9.02V1.467H.966v10.952z" fill="#1E1E1E" /> <path fill-rule="evenodd" clip-rule="evenodd" d="M1.932 5.497h7.087v-2.9H1.932v2.9zm.967-.962h5.154v-.967H2.899v.967zM1.932 7.431h1.61v-.966h-1.61v.966zM4.67 7.431H6.28v-.966H4.67v.966zM9.022 6.414H7.41V7.43h1.61V6.414zM1.932 9.357h1.61v-.966h-1.61v.966zM4.67 9.357H6.28v-.966H4.67v.966zM9.022 8.39H7.41v.967h1.61v-.966zM1.934 11.293h1.61v-.967h-1.61v.967zM4.67 11.293H6.28v-.967H4.67v.967zM7.408 11.293h1.61v-.967h-1.61v.967z" fill="#1E1E1E" /> </svg>',
  reference:'<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M15.644 3.718c.099-.074.2-.145.304-.21l.29-.18c.185-.111.346-.214.484-.302.137-.091.265-.188.382-.291.17-.154.31-.324.423-.511.11-.187.165-.41.165-.665a.996.996 0 0 0-.409-.846A1.381 1.381 0 0 0 16.827.5a2.193 2.193 0 0 0-.568-.07c-.18 0-.347.017-.501.05a3.264 3.264 0 0 0-.42.122 2.32 2.32 0 0 0-.333.155 3.55 3.55 0 0 0-.24.152l-.183.98c.257-.202.5-.355.727-.456.228-.101.463-.152.706-.152.198 0 .337.043.416.129a.422.422 0 0 1 .118.297.582.582 0 0 1-.158.409 2.398 2.398 0 0 1-.416.348c-.243.162-.48.317-.71.463a5.134 5.134 0 0 0-.635.477 3.088 3.088 0 0 0-.561.67c-.157.256-.273.58-.344.972h3.358l.25-1.284a.85.85 0 0 0-.22-.081.936.936 0 0 0-.22-.027c-.062 0-.136.006-.222.02a1.01 1.01 0 0 0-.25.074l-.094.466h-1.204c.068-.094.147-.182.237-.263.09-.081.184-.16.284-.233M12.783.848H8.487a1.186 1.186 0 0 0-.31.447c-.07.173-.105.342-.105.508 0 .056.004.125.011.208.007.083.038.2.094.353h1.12L7.118 4.356 5.519.848H2.572c-.276.264-.414.616-.414 1.059 0 .07.003.142.01.218.008.076.031.218.073.425h1.432l1.618 3.549-4.005 3.819H.414C.137 10.18 0 10.533 0 10.976c0 .069.003.143.01.218.006.076.031.218.073.425h4.565c.139-.125.241-.272.312-.445a1.39 1.39 0 0 0 .103-.51c0-.054-.004-.124-.009-.207-.007-.083-.04-.2-.094-.352H3.652l2.449-2.221 1.681 3.735h2.926c.291-.262.436-.615.436-1.058 0-.07-.004-.142-.01-.218a3.156 3.156 0 0 0-.093-.425H9.63L7.928 6.14l3.755-3.59h.769c.29-.262.435-.616.435-1.057 0-.071-.003-.143-.009-.22a3.383 3.383 0 0 0-.095-.425" fill="#1E1E1E" /> </svg>',
  more:'<svg class="bb-more-icon" aria-hidden="true" width="4" height="14" viewBox="0 0 4 14" fill="currentColor"><circle cx="2" cy="3" r="1.15"/><circle cx="2" cy="7" r="1.15"/><circle cx="2" cy="11" r="1.15"/></svg>'
 };
 const caret='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"/></svg>';
 const reviewMark=(q,ref)=>`<button class="pt-star" data-star="${q.id}" data-focus="${ref}" aria-pressed="${!!current().current.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>${t('Mark for Review','标记待复习')}</span></button>`;
 const toolButton=(what,icon)=>`<button type="button" data-tool="${what}" ${what==='notes'?'aria-keyshortcuts="Control+H" aria-expanded="false"':what==='calc'?`aria-expanded="${!!calculator?.open}"`:what==='reference'?'aria-expanded="false"':'aria-haspopup="dialog"'}>${icon}<span>${toolNames[what]}</span></button>`;
 let battery;
 function showBattery(){
  if(typeof navigator==='undefined'||!navigator.getBattery)return;
  battery??=navigator.getBattery().catch(()=>null);
  battery.then(b=>{
   if(!b)return;
   function update(){
    const el=$('.pt-battery');
    if(!el||!Number.isFinite(b.level))return;
    const level=Math.round(b.level*100);
    el.innerHTML=`${level}%<i><span style="width:${level}%"></span></i>`
   }
   update();
   if(!b.onlevelchange)b.onlevelchange=update
  })
 }
 function section(q){return q.kind==='MCQ'?'Section I':'Section II'}
 function status(e){
  if(e.unscored)return 'Not scored';
  if(!e.graded)return answered(e)?'Answered':e.answer?'Incomplete':'Unanswered';
  if(byId.get(e.id).kind==='FRQ')return e.ok===undefined?'Self-check pending':e.ok?'Understood':'Needs review';
  return e.ok?'Correct':'Incorrect'
 }

 // The footer owns the non-modal navigator. Both grids derive from the same
 // ordered responses, including incomplete select-two and pending self-checks.
 const pin=size=>`<svg class="${size===18?'bb-current-pin ':''}lucide lucide-map-pin" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`;
 function navTitle(a){
  return new Set(a.items.map(e=>byId.get(e.id).kind)).size>1?'All questions':section(byId.get(a.items[0].id))+' Questions'
 }
 function legend(a,popup){
  const states=a.finished?['correct','incorrect',...(a.items.some(e=>e.unscored)?['unscored']:[]),...(a.items.some(e=>!e.unscored&&e.ok===undefined)?['pending']:[])].map(s=>
   `<span><i class="bb-legend-result is-${s}" aria-hidden="true"></i>${s==='unscored'?'Not scored':s==='pending'?'Self-check pending':s==='correct'?'Correct':'Incorrect'}</span>`).join(''):
   '<span><i class="bb-legend-unanswered" aria-hidden="true"></i>Unanswered</span><span><i class="bb-legend-flag" aria-hidden="true"></i>For Review</span>';
  return `<div class="bb-legend${a.finished?' bb-feedback-legend':''}">${popup?`<span>${pin(19)}Current</span>`:''}${states}</div>`
 }
 function tiles(a,popup=false){
  const byKind=new Map();
  a.items.forEach((e,i)=>{
   const kind=byId.get(e.id).kind,here=popup&&i===a.index;
   const result=a.finished?' is-'+(e.unscored?'unscored':e.ok===undefined?'pending':e.ok?'correct':'incorrect'):'';
   const cls=(here?' is-current':'')+(e.flag?' is-marked':'')+(answered(e)?' is-answered':' is-unanswered')+result;
   const tile=`<button type="button" data-goto="${i}" class="bb-square${cls}" ${here?'aria-current="step"':''}
    aria-label="Question ${i+1}, ${status(e).toLowerCase()}${e.flag?', marked for review':''}">${here?pin(18):''}<span class="bb-square-number${i>=99?' is-compact-label':''}">${i+1}</span>${e.flag?'<span class="bb-corner-flag" aria-hidden="true"></span>':''}</button>`;
   byKind.set(kind,(byKind.get(kind)||'')+tile)
  });
  const lists=[...byKind].map(([kind,squares])=>{
   const title=kind==='MCQ'?'Section I: Multiple Choice':'Section II: Free Response';
   const grid=`<div class="bb-question-grid">${squares}</div>`;
   const list=popup?grid:`<div class="bb-review-grid">${grid}</div>`;
   if(byKind.size===1)return list;
   return popup?`<section class="bb-nav-section" aria-label="${title}"><h2 class="bb-nav-section-title">${title}</h2>${list}</section>`:
    `<section class="bb-review-group" aria-label="${title}"><h3>${title}</h3>${list}</section>`
  }).join('');
  return popup&&byKind.size>1?`<div class="bb-nav-sections">${lists}</div>`:lists
 }
 function navPanel(a){
  return `<section class="bb-nav-popover" role="dialog" aria-label="Question navigation">
   <div class="bb-nav-heading"><strong>${navTitle(a)}</strong><button type="button" data-act="closeNav" aria-label="Close question navigation"><svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
   ${legend(a,true)}${tiles(a,true)}
   <button type="button" class="bb-go-review" data-act="${a.finished?'record':'check'}">${a.finished?'View results':'Go to Review Page'}</button></section>`
 }
 function navButton(a){
  const position=`${a.index+1} of ${a.items.length}`;
  return `<div class="pt-nav-anchor"><button type="button" class="pt-navigator bb-nav-toggle${byId.get(a.current.id).kind==='FRQ'?' is-free-response':''}" data-tool="navigator"
   aria-expanded="false" aria-haspopup="dialog" aria-label="Question ${position}">
   <svg class="bb-nav-toggle-arrow" viewBox="5 5 14 14" width="16" height="16" aria-hidden="true"><path d="M11.29 8.70998L6.7 13.3C6.31 13.69 6.31 14.32 6.7 14.71C7.09 15.1 7.72 15.1 8.11 14.71L12 10.83L15.88 14.71C16.27 15.1 16.9 15.1 17.29 14.71C17.68 14.32 17.68 13.69 17.29 13.3L12.7 8.70998C12.32 8.31998 11.68 8.31998 11.29 8.70998Z"/></svg>
   <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${position}</span></span></span></button></div>`
 }
 function closeNav(focus=false){
  const panel=$('.pt-nav-anchor .bb-nav-popover');
  if(!panel)return;
  const button=panel.previousElementSibling;
  panel.remove();button.setAttribute('aria-expanded','false');
  button.querySelector('svg').classList.remove('is-open');
  if(focus)button.focus({preventScroll:true})
 }
 function toggleNav(a){
  const button=$('.pt-navigator');
  if(!button)return;
  if(button.getAttribute('aria-expanded')==='true')return closeNav(true);
  annotations.hideTools();window.getSelection()?.removeAllRanges();
  button.setAttribute('aria-expanded','true');
  button.querySelector('svg').classList.add('is-open');
  button.insertAdjacentHTML('afterend',navPanel(a));
  const active=button.nextElementSibling.querySelector('[aria-current=step]');
  active?.focus({preventScroll:true});active?.scrollIntoView({block:'nearest'})
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-nav-anchor .bb-nav-popover')&&!e.target.closest('.pt-nav-anchor'))closeNav()
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('.pt-nav-anchor .bb-nav-popover')){
   e.preventDefault();e.stopImmediatePropagation();closeNav(true)
  }
 },true);
 function chrome(a,title){
  if(calculator&&(calculator.uid!==a.uid||a.finished))destroyCalc();
  if(readerTop!==null&&!a.finished)requestAnimationFrame(()=>{if($('.pt-work'))lineReader()});
  if(sheet?.uid!==a.uid||a.finished)sheet=null;
  if(sheet?.open)requestAnimationFrame(()=>mountReference(a));
  if(a.finished)return `<div class="pt-top pt-review-bar"><div class="pt-section-info"><h1>AP Physics 1</h1>Answer review</div>
   <button class="btn quiet" data-act="record">Exit review</button></div>`;
  return `<div class="pt-top" role="region" aria-label="Practice tools">
   <div class="pt-section-info"><h1>${title}</h1><button type="button" class="csa-directions-trigger" data-tool="directions" aria-expanded="false" aria-haspopup="dialog">Directions${caret}</button></div>
   <div class="pt-clock"><span role="timer" aria-label="${clockHidden?'Stopwatch hidden':'Elapsed practice time'}">${timerText()}</span>
    <button data-act="clock" aria-pressed="${clockHidden}">${clockHidden?'Show':'Hide'}</button></div>
   <div class="pt-battery" aria-hidden="true"></div>
   <div class="pt-tools">${toolButton('notes',icons.notes)}${toolButton('calc',icons.calculator)}${toolButton('reference',icons.reference)}<div class="bb-more bb-more-csa"><button type="button" class="bb-more-trigger" data-tool="more" aria-label="More" aria-expanded="false" aria-haspopup="menu">${icons.more}<span>More</span></button></div></div>
  </div>`
 }
 function bottom(a,check=false){
  const name=esc(load('studentName','')||'Student');
  const backButton=cta(a.index===0&&!check?(a.finished?'record':'exit'):'back','Back','quiet');
  const actions=check?`<button class="btn blue" data-act="requestSubmit">Submit assessment</button>`:
    cta('forward',a.finished&&a.index===a.items.length-1?'Done':'Next');
  return `<div class="pt-bottom${check?' pt-check-footer':''}">
   <span class="pt-exit" title="${name}">${name}</span>
   ${check?'':navButton(a)}
   <div class="pt-actions">${check||a.index>0||a.finished?backButton:''}${actions}</div></div>`
 }
 function checkWork(a){
  requestAnimationFrame(()=>$('.bb-review-intro h1')?.focus({preventScroll:true}));
  return `<div class="pt-work" lang="en">${chrome(a,section(byId.get(a.current.id)))}
   <section class="bb-section-review" aria-labelledby="ptReviewHeading">
    <div class="bb-review-intro"><h1 id="ptReviewHeading" tabindex="-1">Check Your Work</h1>
     <p>Select a question number to review your work.</p></div>
    <section class="bb-review-card" aria-labelledby="ptReviewQuestions">
     <div class="bb-review-card-header"><h2 id="ptReviewQuestions">${navTitle(a)}</h2>${legend(a,false)}</div>
     ${tiles(a)}
    </section>
    <div class="bb-review-message"></div>
   </section>${bottom(a,true)}</div>`
 }
 function summary(a){
  const scored=a.items.filter(e=>!e.unscored),excluded=a.items.length-scored.length;
  const mc=scored.filter(e=>byId.get(e.id).kind==='MCQ');
  const pending=scored.filter(e=>e.ok===undefined).length;
  const frq=scored.length-mc.length;
  return [mc.length?`${mc.filter(e=>e.ok).length} of ${mc.length} MCQs correct`:'',
   frq?`${frq-pending} of ${frq} FRQs self-checked`:'',excluded?`${excluded} not scored`:'',duration(a.elapsed)].filter(Boolean).join(' · ')
 }
 const when=a=>new Date(a.at).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
 function attemptHistory(){
  const list=study.history();
  return list.length?`<details class="pt-recent"><summary>Attempt history (${list.length})</summary>
    ${list.map(a=>`<a href="#practice/record/${a.uid}"><strong>${when(a)}</strong><span>${a.revoked?'Revoked':summary(a)}</span>${ic('ChevronRight',16)}</a>`).join('')}</details>`:''
 }
 function results(a){
  const pending=a.items.findIndex(e=>!e.unscored&&e.ok===undefined);
  return `<div class="pt-work" lang="en"><div class="pt-top pt-review-bar"><h1>AP Physics 1</h1>${btn('practice','All practice','','quiet')}</div>
   <div class="pt-overview"><h1>${a.revoked?'Attempt revoked':'Practice complete'}</h1>
   <p>${when(a)} · ${duration(a.elapsed)} elapsed</p>
   <div class="pt-review-card">
    <h2>${a.revoked?'Excluded from your progress':summary(a)}</h2>
    ${!a.revoked&&pending!==-1?'<p>Review your free responses against the scoring guides. Only multiple-choice answers count toward accuracy.</p>':''}
    ${legend(a,false)}${tiles(a)}
    <div class="pt-dialog-actions">${cta('retry','Start new attempt','quiet')}${cta('responses','Review responses')}</div>
   </div>
   ${!a.revoked?'<button class="pt-link" data-tool="revoke">Revoke attempt</button>':''}
   ${study.isTemporary()||temporary?'<p role="alert">Storage unavailable. Keep this tab open to retain your work.</p>':''}
   </div></div>`
 }
 function question(a){
  if(!a.finished)startClock(a);
  if(a.stage==='check')return checkWork(a);
  if(a.stage==='score')return results(a);
  const step=a.current,q=byId.get(step.id),x=topics.get(refOf(step)),mc=q.kind==='MCQ';
  const single=!PRACTICE_TEXT[q.id].context.length;
  const review=a.finished;
  requestAnimationFrame(()=>{
   if($('.pt-work')?.dataset.question!==q.id)return;
   restoreTextMarks(q.id);
   if(!mc){
    if(review)frqEditor.restoreImages($('.pt-grid'));
    else frqEditor.mount($('.pt-frq'))
   }
   preloadRound(a)
  });
  const guide=review&&hasSolution(q)?solution(q,step):'';
  const regraded=step.originalOk!==undefined?'<p>The workbook answer key was corrected. Your score now reflects the corrected key.</p>':'';
  const mark=review?`<span class="pt-outcome">${status(step)} · ${duration(step.ms||0)}</span>`:reviewMark(q,x.ref);
  const feedback=!review?'':step.unscored?`<p>Your original answer <strong>${esc(step.answer)}</strong> · Not scored. Start a new attempt to answer the revised question.</p>`:mc?`<p>Your answer <strong>${esc(step.answer)}</strong> · Correct answer <strong>${esc(step.key)}</strong></p>`:
   `<h2>Your response</h2><div class="pt-past-draft">${frqEditor.format(step.draft)}</div>
   ${!a.revoked&&step.ok===undefined?`<p>Compare your work with the scoring guide.</p><div class="pt-dialog-actions">${cta('miss','Needs review','quiet')}${cta('pass','Understood')}</div>`:''}`;
  if(!review)showBattery();
  return `<div class="pt-work" lang="en" data-question="${q.id}" data-kind="${q.kind}">
   ${chrome(a,section(q))}
   <div class="pt-grid${mc?'':' pt-frq'}${single?' pt-single':''}">
    ${single?'':`<div class="pt-doc" tabindex="0" role="region" aria-label="Question">
     <article class="pt-sheet">${reading(q,'context')}</article>${guide}
    </div><div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`}
    <div class="pt-controls" tabindex="0" role="region" aria-label="Response">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}
       ${mc&&!review?`<button class="pt-eliminate" data-act="elimination" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${!!step.elimination}"><span>ABC</span></button>`:''}
      </div>
      ${step.unscored?region(q):mc?`<div class="pt-prompt${single?' pt-sheet':''}">${step.previousDraft&&!review?'<p class="pt-repaired">This question has changed. Please select an answer to the revised question.</p>':''}${reading(q,'stem')}${workbookNote(q)}</div>${choices(q,step)}`:
       `<article class="pt-sheet">${reading(q,'stem')}</article>${review?'':frqEditor.view(step.draft||'')}`}
      ${review?`<div class="pt-response">${feedback}${regraded}${!mc?`<button type="button" class="btn quiet" data-ai-grade data-ai-id="${esc(q.id)}">AI review of your work</button>`:''}${guide?cta('solution',mc?'View explanation':'View scoring guide','quiet'):''}
        ${step.note?`<p>Notes · ${esc(step.note)}</p>`:''}</div>`:''}
      ${single?guide:''}
     </div>
    </div>
   </div>
   ${bottom(a)}
   <div class="pt-print">${step.unscored?region(q):paper(q)}${guide?explanation(q,step,true):''}</div>
  </div>`
 }
 function view(){
  annotations.reset();
  const [,tab,k]=route;
  if(!['round','item'].includes(tab)||calculator&&calculator.uid!==current()?.uid){destroyCalc();readerTop=null}
  if(!['round','item','record'].includes(tab))clearPreloads();
  if(tab!=='record')recordView=null;
  if(run&&study.attempt(run.uid))run=null;
  if(tab!=='item'&&tab!=='round')saveClock(true);
  if(tab!=='item')solo=null;
  if(tab==='record'){
   const saved=study.attempt(k);
   if(saved){
    if(recordView?.uid!==k||recordView.revoked!==saved.revoked)
     recordView=bind({...JSON.parse(JSON.stringify(saved)),stage:'score',index:0});
    return question(recordView)
   }
  }
  if(tab==='round'&&active())return question(run);
  if(tab==='wrong')return wrong();
  if(tab==='bank'&&(k==='all'||sources.includes(k))){
   browse={...fresh(),src:browse.src};
   setSource(k==='all'?'':k);
   history.replaceState(null,'','#practice');route=['practice'];
   return directory()
  }
  if(tab==='item'&&byId.has(k)){
   const ref=practiceRef(byId.get(k),id(route[3])?.ref);
   if(solo?.current?.id!==k||solo.current.ref!==ref){
    const saved=resumeDraft(load('single-'+k,null));
    const legacy=load('solo',null,'sessionStorage')?.current;
    const step={id:k,ref};
    if(!study.history().some(a=>a.items.some(e=>e.id===k))){
     step.draft=load('draft-'+k,'');step.note=load('note-'+k,'');step.marks=load('highlights-'+k,[]);
     if(legacy?.id===k&&!legacy.graded)step.answer=legacy.answer
    }
    solo=saved&&saved.current.ref===ref?saved:create({mode:'single',filters:{}},[step])
   }
   return question(solo)
  }
  if(tab==='topic'&&id(k)?.ref&&!byTopic.get(id(k).ref)?.length)return '<div class="paper pathBox">'+original(id(k))+'</div>';
  if(tab==='topic'&&/^t\d+$/.test(k)&&id(k))return start('topic',{ref:id(k).ref},true);
  if(tab==='auto')return start('smart',{},true);
  if(tab==='find'&&/^t\d+$/.test(k)&&id(k)){
   browse={...fresh(),src:browse.src,term:id(k).ref,unit:Number(id(k).ref[0])};
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  if(/^u[1-8]$/.test(tab||'')||tab==='frq'||tab==='mcq'){
   browse={...fresh(),src:browse.src};
   if(tab[0]==='u')browse.unit=+tab[1];
   else browse.kind=tab.toUpperCase();
   if(tab==='frq'&&Object.hasOwn(groups,k)){browse.focus=k;browse.advanced=true}
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  return directory()
 }
 function zoom(fig){
  const q=byId.get(current().current.id);
  dlg.classList.add('pt-viewer');
  const title=fig?.closest('.pt-captioned')?.getAttribute('aria-label')||t('Figure','图形');
  dlg.setAttribute('aria-label',fig?title:t('Enlarged question','放大原题'));
  dlg.innerHTML=`<div class="pt-viewer-bar"><strong>${fig?title:sourceTag(q)}</strong><button data-do="close" aria-label="${t('Close','关闭')}">${ic('X',24)}</button></div>
   <div class="pt-viewer-page">${fig?fig.outerHTML:region(q)}</div>`;
  if(fig)dlg.querySelector('[data-act="zoom"]').remove();
  dlg.addEventListener('close',()=>{
   dlg.classList.remove('pt-viewer');dlg.setAttribute('aria-label',t('Site search','全站搜索'))
  },{once:true});
  dlg.showModal()
 }
 document.addEventListener('input',e=>{
  if(e.target.id==='ptNote'&&current()?.current){current().current.note=e.target.value;saveCurrent()}
  if(e.target.id==='ptName'){saveLocal('studentName',e.target.value);$('.pt-exit').textContent=e.target.value||'Student'}
  if(e.target.id==='ptQuery'){browse.term=e.target.value;updateList()}
  if(e.target.id==='ptDraft'&&current()?.current){
   saveDraft(byId.get(current().current.id),frqEditor.read(e.target))
  }
 });
 document.addEventListener('change',e=>{
  const f=e.target.dataset.filter;
  if(f==='src')return switchBank(e.target.value);
  if(f==='level'||f==='focus'){browse[f]=e.target.value;updateList(true);$('[data-filter="'+f+'"]')?.focus({preventScroll:true})}
 });
 document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button||button.disabled)return;
  const d=button.dataset;
  if(d.star&&button.closest('.pt-strip')&&current()?.current){
   const step=current().current;
   step.flag=!step.flag;button.setAttribute('aria-pressed',String(step.flag));saveCurrent();return
  }
  if(d.star&&byId.has(d.star)){
   if(stars.has(d.star)){stars.delete(d.star);delete starRefs[d.star]}
   else{stars.add(d.star);starRefs[d.star]=practiceRef(byId.get(d.star),d.focus)}
   saveLocal('starRefs',starRefs);
   saveLocal('stars',[...stars]);flash(stars.has(d.star)?t('Bookmarked','已添加到我的收藏'):t('Bookmark removed','已取消收藏'));
   if(page==='saved')render(true);
   else if(button.closest('.pt-strip')){
    button.setAttribute('aria-pressed',String(stars.has(d.star)))
   }else button.outerHTML=star(byId.get(d.star),d.focus);
   return
  }
  if(Object.hasOwn(d,'bank'))return switchBank(d.bank);
  if(d.act==='allSources')return switchBank('');
  if(d.choose&&id(d.choose))return start(d.mode,{...(page==='practice'?inputs():{}),ref:id(d.choose).ref});
  if(page!=='practice')return;
  if(d.scale!==undefined)return changeScale(button);
  if(d.utility)return utility(d.utility);
  if(d.tool)return openTool(d.tool);
  if(d.strike)return strike(d.strike);
  if(d.goto!==undefined)return navigate(Number(d.goto));
  if(d.part){if(dlg.open)dlg.close();return jumpPart(d.part,d.side==='a')}
  if(d.option){
   if(e.target.closest?.("[data-ink]"))return;
   const selection=window.getSelection?.();
   if($('.pt-marking')||e.detail&&selection&&!selection.isCollapsed&&button.contains(selection.anchorNode))return;
   return choose(d.option)
  }
  if(d.unit||d.switch){browse.unit=+(d.unit||d.switch);browse.term='';updateList(true);return}
  if(Object.hasOwn(d,'kind')){
   browse.kind=d.kind;
   if(d.kind!=='FRQ')browse.focus='';
   if(d.kind&&browse.level&&!levelsByKind[d.kind].has(browse.level))browse.level='';
   updateList(true);return
  }
  switch(d.act){
   case 'clock':
    clockHidden=!clockHidden;
    button.setAttribute('aria-pressed',String(clockHidden));
    $('.pt-clock [role=timer]').setAttribute('aria-label',clockHidden?'Stopwatch hidden':'Elapsed practice time');
    $('.pt-clock [role=timer]').textContent=timerText();
    button.textContent=clockHidden?t('Show','显示'):t('Hide','隐藏');break;
   case 'printQuestion':dlg.close();window.print();break;
   case 'highlight':startHighlight();break
   case 'closeNav':closeNav(true);break;
   case 'applyHighlight':annotations.highlightSelection();break;
   case 'cancelHighlight':finishHighlight();break;
   case 'undoHighlight':{
    const id=current().current.id,marks=highlights(id);
    const index=marks.findLastIndex(h=>!h.ranges);
    if(index>=0)setMarks(marks.filter((h,i)=>i!==index));
    dlg.close();repaint();break
   }
   case 'elimination':{
    const step=current().current;
    step.elimination=!step.elimination;saveCurrent();
    button.setAttribute('aria-pressed',String(step.elimination));
    refreshChoices(step);break
   }
   case 'filters':browse.advanced=!browse.advanced;updateList(true);break;
   case 'clear':browse={...fresh(),src:browse.src,unit:browse.unit};updateList(true);break;
   case 'frqs':browse={...fresh(),src:browse.src,kind:'FRQ'};updateList(true);jumpTo('.pt-by-topic');break;
   case 'graphs':start('repeat',{kind:'MCQ'});break;
   case 'auto':start('smart');break;
   case 'review':start('review');break;
   case 'forward':{
    const a=current();if(!a)break;
    if(a.index+1<a.items.length)navigate(a.index+1);
    else navigate(a.index,a.finished?'score':'check');
    break
   }
   case 'back':{const a=current();navigate(a.stage==='check'?a.index:a.index-1);break}
   case 'check':navigate(current().index,'check');break;
   case 'requestSubmit':confirmPractice();break;
   case 'submit':submitRound();break;
   case 'responses':navigate(0,'feedback');break;
   case 'record':navigate(current().index,'score');break;
   case 'pass':markFRQ(true);break;
   case 'miss':markFRQ(false);break;
   case 'retry':retryAttempt();break;
   case 'confirmRevoke':{
    const a=recordView;
    if(a?.finished&&!a.revoked&&dlg.open&&dlg.dataset.panel==='revoke'){
     study.revoke(a.uid);dlg.close();recordView=null;render()
    }
    break
   }
   case 'exit':
    if(frqEditor.busy())break;
    if(dlg.open)dlg.close();
    saveClock(true);saveCurrent();goto('practice');break;
   case 'expandAll':
   case 'collapseAll':
    for(const section of sheet.panel.querySelectorAll('details'))section.open=d.act==='expandAll';
    break;
   case 'expandRef':resizeReference(button);break;
   case 'closeRef':toggleReference();break;
   case 'zoom':zoom(button.closest('.pt-figure'));break;
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;

  }
 });
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.target.closest?.('.bb-selection-tools,.ap-annotation-drawer,.bb-nav-popover,.bb-more-menu,.shared-calculator')||$('.pt-nav-anchor .bb-nav-popover'))return;
  if(dlg.open||page!=='practice'||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.repeat)return;
  if($('.pt-reference')){
   if(e.key==='Escape'){e.preventDefault();toggleReference();return}
   if(e.target.closest('.pt-reference')||!$('.pt-grid')?.getClientRects().length||getComputedStyle($('.pt-grid')).visibility==='hidden')return
  }
  if(e.target.id==='ptQuery'&&e.key==='Enter'){
   const choices=$$('[data-choose]');
   if(choices.length===1){e.preventDefault();choices[0].click()}
   return
  }
  if(!$('.pt-grid')||current()?.finished||e.target.closest('input,textarea,select,summary,[contenteditable]'))return;
  if(e.target.matches?.('[role=radio]')&&['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)){
   e.preventDefault();
   const items=$$('[data-option]'),delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   choose(items[(items.indexOf(e.target)+delta+items.length)%items.length].dataset.option);
   return
  }
  const opt=e.key.toUpperCase();
  if(/^[A-E]$/.test(opt)&&$('[data-option="'+opt+'"]')){e.preventDefault();choose(opt)}
  if(e.key==='Enter'&&!e.target.closest('button:not([data-option]),a')){
   const b=$('[data-act="forward"]');
   if(b){e.preventDefault();b.click()}
  }
 });
 window.addEventListener('storage',e=>{
  if(e.key===prefix+'starRefs')starRefs=load('starRefs',{});
  if(e.key===prefix+'stars')stars=new Set(load('stars',[]).filter(k=>byId.has(k)))
 });
 return {view,inReader,calculatorTools,saveClock,sourceNote,citation,sourceName,topicLink,unitLinks,saved,capacity,savedCount:()=>stars.size,mastered:x=>mastery(x.ref),masteredCount,
  nextStep,focus,leave,
  exam:{reading,workbookNote,choices,explanation,figure,icons,caret,changeScale,showBattery,pin}}
})();

// These diagrams belong to the adjustable trial, not to the fixed worked example.
// Use the unrounded slider input x and output y, in the units of relationships.json.
function trialDrawing(ref,x,y){
 const value=(symbol,f)=>symbol+' = '+num(f,3)+' N';
 const point=(x,y)=>dot(x,y,2.4,I);
 function vertical(scale,top,up,bottom,down){
   const force=forceScale(scale);
   return point(180,72)+force('up',180,72,0,-up,B)+force('down',180,72,0,down,R)
     +tx(162,39,value(top,up),B,16,'end')+tx(198,117,value(bottom,down),R,16,'start');
 }
 function radial(magnitude,label,scale){
   return dot(40,54,21,'#adcafa')+line(61,54,316,54,L,1.5,'4 4')+dot(324,54,8,O)
     +forceScale(scale)('gravity',316,54,-magnitude,0,R)+tx(180,25,label,R);
 }
 function horizontal(f,label,scale){
   return line(36,58,324,58,L,1.5,'4 4')+point(180,58)
     +forceScale(scale)('net',180,58,f,0,O)+tx(180,25,label,O);
 }
 switch(ref){
  case '2.2': {
   const force=forceScale(.9),weight=x*10,tension=weight*.5,c=Math.sqrt(3)/2;
   return line(98,132,253,132-155/Math.sqrt(3),L,3)
     +`<g transform="translate(180 60) rotate(-30)">${box(-24,-21,48,42,'#c4ece2')}</g>`
     +force('mg',180,60,0,weight,R)+force('N',180,60,-y*.5,-y*c,B)
     +force('T',180,60,tension*c,-tension*.5,O)+point(180,60)
     +tx(129,26,value('N',y),B,15,'end')+tx(227,28,value('T',tension),O,15,'start')
     +tx(194,127,value('mg',weight),R,15,'start');
  }
  case '2.3': {
   const force=forceScale(4.6);
   return box(139,40,40,36,'#cfe0ff')+box(181,40,40,36,'#ffdfc4')+tx(159,64,'A')+tx(201,64,'B')
     +force('B-A',139,58,-x,0,B)+force('A-B',221,58,x,0,O)
     +tx(85,29,num(-x)+' N',B,16)+tx(275,29,'+'+num(x)+' N',O,16);
  }
  case '2.5': {
   const force=forceScale(3.5);
   return line(67,58,181,58,L,2)+box(27,40,40,36,'#cfe0ff')+box(181,40,52,36,'#ffdfc4')
     +tx(47,64,'A')+tx(207,64,'B')+force('TA',67,58,y,0,B)+force('TB',181,58,-y,0,B)
     +force('pull',233,58,x,0,O)+tx(124,29,value('T',y),B,16)+tx(285,29,value('F',x),O,16);
  }
  case '2.6': return radial(4*y,value('F',4*y),6.6);
  case '2.7': {
   const force=forceScale(4.7);
   return line(23,76,337,76,L,2)+box(160,40,40,35,'#a8dfcc')
     +force('friction',160,58,-y,0,B)+force('pull',200,58,x,0,O)
     +tx(91,29,value(x<=20?'fₛ':'fₖ',y),B)+tx(269,29,value('F',x),O);
  }
  case '2.8': return vertical(10,'Fₛ',y,'mg',2);
  case '2.9': return vertical(.012,'N',y,'mg',5000);
  case '3.2': return horizontal(8-2*x,value('ΣF',8-2*x),17);
  case '3.3': return horizontal(-100*x,value('Fₛ',-100*x),4.6);
  case '5.3': {
   const at=32+340*x;
   return line(32,34,255,34,A,6)+point(32,34)+tx(32,19,'O')
     +forceScale(3.8)('pull',at,34,10*Math.sqrt(3),10,O)+tx(at+75,81,'20 N',O,15,'start');
  }
  case '5.5': {
   const at=170+68*x,force=forceScale(.05);
   return line(20,78,340,78,L,7)+force('support',170,78,0,-(400+y),B)
     +force('left',34,78,0,300,R)+force('board',170,78,0,100,R)+force('right',at,78,0,y,O)
     +tx(183,37,value('N',400+y),B,15,'start')+tx(39,117,'300 N',R,15)
     +tx(160,106,'100 N',R,15)+tx(at,137,num(y,1)+' N',O,15);
  }
  case '5.6': return vertical(3,'T',2*(10-y),'mg',20);
  case '6.6': {
   const ratio=(relationships[ref].x0/x)**2;
   return radial(ratio,'F = '+num(ratio,3)+' F₀   (r₀ = 4000 km)',148);
  }
  case '7.1': return vertical(6.8,'Fₛ',5-.5*y,'mg',5);
  case '7.3': {
   const ratio=-Math.cos(Math.PI*x/2);
   return horizontal(ratio,'F = '+num(ratio,3)+' Fₘₐₓ',138);
  }
  case '7.4': return horizontal(-50*x,value('Fₛ',-50*x),13.8);
  case '8.2': return box(112,39,136,9,A)+forceScale(.072)('net',180,48,0,y,B)+tx(180,26,value('ΣF',y),B);
  case '8.3': return vertical(3,trLevel('Buoyancy','浮力'),y,'mg',15);
  default: return '';
 }
}
function trialVisual(ref,x,y){
 const shape=trialDrawing(ref,x,y);
 if(!shape)return '';
 const height=['2.2','2.8','2.9','5.5','5.6','7.1','8.2','8.3'].includes(ref)?144:90;
 return `<svg class="trial-forces" viewBox="0 0 360 ${height}" role="img" aria-label="${trLevel('Forces at this setting','当前参数下的力')}">${shape}</svg>`;
}
function scaleLab(x){
 const ref=x.ref, trial=relationships[ref], [low,high,step]=trial.range;
 const tick=Math.round((1-low)/step), max=Math.round((high-low)/step);
 const [input,ratio,output,u,v]=trialReadings(ref,tick);
 const words=isEnglish?trial.en:trial.zh;
 return `<section class="scaler">
  <h2>${trLevel('Change one quantity','改一个量试试')}</h2>
  <p>${words.given}</p>
  <div class="trial-law">${trial.law}</div>
  ${trialVisual(ref,u,v)}
  <label for="trialControl"><span>${words.input}</span><output for="trialControl"><strong>${input}</strong> <span>${ratio}</span></output></label>
  <input type="range" id="trialControl" data-scale="${ref}" min="0" max="${max}" step="1" value="${tick}" aria-label="${words.input}" aria-valuetext="${input}">
  <div class="trial-out"><span>${words.output}</span><output for="trialControl">${output}</output></div>
 </section>`;
}
document.addEventListener('input',e=>{
 const r=e.target;if(!r.matches('[data-scale]'))return;
 const box=r.closest('.scaler'), [input,ratio,output,u,v]=trialReadings(r.dataset.scale,Number(r.value));
 const diagram=box.querySelector('.trial-forces');
 if(diagram)diagram.innerHTML=trialDrawing(r.dataset.scale,u,v);
 const display=box.querySelector('label output');
 r.setAttribute('aria-valuetext',input);
 display.querySelector('strong').textContent=input;
 display.querySelector('span').textContent=ratio;
 box.querySelector('.trial-out output').textContent=output;
});

// Lessons use the same topic ids and browser storage as practice. Quick checks are
// deliberately unscored. They must not affect what the scheduler thinks a student knows.
const lessons = (() => {
 const tr = trLevel;
 const isModel = x => x.id.startsWith('m');
 const models = u => per(M,u).sort((a,b) => a.id==='m25' ? -1 : b.id==='m25' ? 1 : 0);
 // Use one set of links for discovery in both directions. A model can use multiple topics.
 const modelTopics=new Map(M.map(m=>[m.id,T.filter(t=>relationships[t.ref].models.includes(m.id))]));
 function keywords(x){
   const linked=isModel(x)?modelTopics.get(x.id):x.ref?[x]:[];
   const tags=linked.map(t=>`${t.ref} ${t.name} ${t.ref} ${TOPIC_NAMES[t.ref]}`);
   if(x.id==='m25')tags.push('铰链 墙 斜绳 横梁 拉力 torque cable beam hinge tension equilibrium');
   return tags.join(' ');
 }
 const picture = (x,i) => DIAGRAMS[x.id][i];
 const magnify = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';
 const plain = value => value.replace(/<[^>]*>/g,'').replace(/"/g,'&quot;');
 const listLabel = (isM,n) => isEnglish
    ? n+(isM?(n===1?' model':' models'):(n===1?' topic':' topics'))
    : n+(isM?' 个模型':' 个考点');

 function row(x){
   const lesson = LESSONS[x.id], model=isModel(x);
   return `<div class="book-row${model?' model-row':''}">
    <a href="#${x.id}">
     ${model?`<img src="${picture(x,0)}" width="156" height="90" loading="lazy" alt="">`:`<span class="book-code">${x.ref}</span>`}
     <div><strong>${model?`<span class="book-ref">${x.ref}</span>`:''}${x.name}</strong>
     <span class="book-prompt">${lesson.hook}</span></div>
     ${done(x)?`<span class="book-done" aria-label="${tr('Mastered','已掌握')}">${ic('CircleCheck',21)}</span>`:''}
     ${model&&demo(x)?`<span class="book-lab">${ic('SlidersHorizontal',17)}${tr('Interactive','互动演示')}</span>`:''}
    </a>${mark(x)}</div>`;
 }
 function listing(input=''){
   const model=page==='models', lab=model&&route[2]==='lab', q=norm(input);
   const unitFilter=U.find(u=>u.id===route[1]);
   const shown=U.filter(u=>!unitFilter||unitFilter===u||q);
   const html=shown.map(u=>{
      const matches=(model?models(u):u.topics).filter(x=>{
        if(lab&&!demo(x))return false;
        if(!q)return true;
        const words=[x.name,x.en,x.ref,LESSONS[x.id].hook,TOPIC_NAMES[x.ref],u.name,titles[u.n-1],
                     'Unit '+u.n,aliases[x.ref],searchTerms(x.ref),keywords(x)];
        return words.some(w=>w&&norm(w).includes(q));
      });
      if(!matches.length)return '';
      return `<section class="book-section">
        <div class="book-section-head"><h2><span>Unit ${u.n}</span>${u.name}</h2><span>${listLabel(model,matches.length)}</span></div>
        <div class="book-list">${matches.map(row).join('')}</div>
       </section>`;
   }).join('');
   return html||`<p class="book-none">${tr('No match. Try a topic number or a shorter keyword.','没有匹配结果。试试考点编号或更短的关键词。')}</p>`;
 }
 function index(){
   const model=page==='models', lab=model&&route[2]==='lab';
   const unitFilter=U.find(u=>u.id===route[1])?.id||'all';
   const placeholder=model?tr('Find a model or topic','搜索模型或考点，如「横梁」'):tr('Find a concept or topic number','搜索概念或编号，如「力矩」或 5.3');
   const anchor=(value,text)=>`<a href="#${page}/${value}${lab?'/lab':''}" data-chapter="${value}" ${unitFilter===value?'aria-current="page"':''}>${text}</a>`;
   const title=nav[page];
   return `<div class="book-directory">
     <div class="book-top">
      <h1>${title}</h1>
      <div class="book-tools">
       <label>${ic('Search',20)}<input type="search" id="bookSearch" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off"></label>
       ${model?`<a class="btn ${lab?'blue':'quiet'}" href="#models/${unitFilter}${lab?'':'/lab'}">${ic('SlidersHorizontal')}${lab?tr('All models','全部模型'):tr('Interactive only','只看互动演示')}</a>`:''}
      </div>
     </div>
     <div class="book-layout">
      <div class="book-chapters" role="navigation" aria-label="${tr('Select a unit','选择单元')}">
       ${anchor('all',tr('All units','全部单元'))}
       ${U.map(u=>anchor(u.id,`<span>${String(u.n).padStart(2,'0')}</span><b>${u.name}</b>`)).join('')}
      </div>
      <select class="book-select" id="bookUnit" aria-label="${tr('Select a unit','选择单元')}">
       <option value="all">${tr('All units','全部单元')}</option>
       ${U.map(u=>`<option value="${u.id}" ${unitFilter===u.id?'selected':''}>Unit ${u.n}　${u.name}</option>`).join('')}
      </select>
      <div id="bookResults" aria-live="polite">${listing()}</div>
     </div>
   </div>`;
 }
 const figure=(x,i)=>{
    const l=LESSONS[x.id],alt=plain(i?l.analysis:l.alt);
    return `<button type="button" class="book-figure" data-illustration="${i}" aria-label="${tr('Enlarge diagram','放大图示')} · ${alt}">
      <img src="${picture(x,i)}" alt="${alt}" width="520" height="300"><span>${magnify}</span>
     </button>`;
 };
 function enlarge(x,i){
   const l=LESSONS[x.id],title=i?l.caption:x.name;
   dlg.innerHTML=`<div class="book-zoom"><div><b>${title}</b><button data-do="close" aria-label="${tr('Close','关闭')}">${ic('X',22)}</button></div>
    <div class="book-zoom-image"><img src="${picture(x,i)}" alt="${plain(i?l.analysis:l.alt)}"></div></div>`;
   dlg.setAttribute('aria-label',plain(title));
   dlg.addEventListener('close',()=>dlg.setAttribute('aria-label',tr('Site search','全站搜索')),{once:true});
   dlg.showModal();
 }
 function system(rows){
   return `<div class="book-system" role="group" aria-label="${tr('Governing equations','关键方程组')}">
     <svg aria-hidden="true" width="17" viewBox="0 0 18 120" preserveAspectRatio="none">
       <path d="M17 1 Q7 1 7 14 V48 Q7 59 1 60 Q7 61 7 72 V106 Q7 119 17 119" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     </svg>
     <div>${rows.map(e=>`<div class="book-relation"><div>${e.math}</div><span>${e.label}</span></div>`).join('')}</div>
    </div>`;
 }
 const equations=rows=>rows.length?`<div class="book-math">${rows.map(line=>`<div>${line}</div>`).join('')}</div>`:'';
 function working(l){
   return `<ol class="book-steps">${l.steps.map(({title,why,math,result},i)=>
    `<li><h3><span aria-hidden="true">${i+1}</span>${title}</h3><p>${why}</p>${equations(math)}
      ${result?`<p class="book-result">${result}</p>`:''}</li>`).join('')}</ol>`;
 }
 function question(x){
    const c=LESSONS[x.id].check;
    return `<div class="book-quiz" role="group" aria-labelledby="reviewTitle">
      <h2>${tr('Check your understanding','换个条件，你会判断吗？')}</h2><p id="reviewTitle">${c.ask}</p>
      <div class="book-answers">${c.options.map((s,i)=>`<button type="button" data-check-option="${i}" aria-pressed="false">
        <b>${String.fromCharCode(i+65)}</b><span>${s}</span></button>`).join('')}</div>
      <div id="checkFeedback" role="status" aria-live="polite"></div>
      <div class="book-print-key">${String.fromCharCode(65+c.correct)}　${c.feedback[c.correct]}</div>
     </div>`;
 }
 function grade(x,i){
    const c=LESSONS[x.id].check, right=i===c.correct;
    for (const b of $$('[data-check-option]')){
       const selected=Number(b.dataset.checkOption)===i;
       b.setAttribute('aria-pressed',String(selected));
       b.classList.toggle('correct',selected&&right);
       b.classList.toggle('retry',selected&&!right);
    }
    $('#checkFeedback').innerHTML=`<div class="${right?'correct':'retry'}">
      <b>${right?ic('CircleCheck')+tr('Correct','答对了'):ic('RotateCcw')+tr('Try again','再试一次')}</b><p>${c.feedback[i]}</p></div>`;
 }
 function mastery(x){
    const yes=done(x);
    return `<button class="btn ${yes?'good':'quiet'}" data-done="${x.id}" aria-pressed="${yes}">${ic(yes?'CheckCheck':'CircleCheck')}${yes?tr('Mastered','已掌握'):tr('Mark as mastered','标记为已掌握')}</button>`;
 }
 function pathways(x){
    const m=isModel(x), index=T.indexOf(x), next=T[index+1];
    const targets=m?modelTopics.get(x.id):relationships[x.ref].models.map(id);
    return `<div class="book-end">
      <div class="actions">${practiceUI.topicLink(topic(x))}${m?btn('models/'+unit(x).id,tr('Unit models','本单元模型'),'Layers','quiet'):mastery(x)}
      ${!m&&next?btn(next.id,tr('Next topic ','下一考点 ')+next.ref,'ChevronRight','quiet'):''}</div>
      <div class="book-more"><b>${m?tr('Review','回顾考点'):tr('Apply it','相关模型')}</b>
        ${targets.map(y=>`<a href="#${y.id}">${m?y.ref+' ':''}${y.name}${ic('ChevronRight',16)}</a>`).join('')}
      </div>
    </div>`;
 }
 function lessonPage(x){
    const l=LESSONS[x.id],u=unit(x),m=isModel(x),key=m?'models':'concepts';
    if(!m){state.last=x.id;save()}
    const trail=`<div class="book-trail"><div><a href="#${key}">${nav[key]}</a>${ic('ChevronRight',15)}
      <a href="#${key}/${u.id}">Unit ${u.n}　${u.name}</a></div>
      <div class="actions">${mark(x,true)}${print}</div></div>`;
    const lead=`<div class="book-lead">
      <h1><span>${x.ref}</span>${x.name}</h1>
      <h2>${l.hook}</h2>
      ${m?`<p>${l.example}</p>`:`<p>${l.idea}</p><p class="book-when">${l.when}</p>`}
     </div>`;
    const body=m?`<div class="book-intro">${lead}${figure(x,0)}</div>
        <div class="book-walk">
         <div class="book-panel"><h2>${l.caption}</h2>${figure(x,1)}${system(l.system)}</div>
         ${working(l)}
        </div>
        <details class="book-transfer"><summary><span>${l.ask}</span></summary><p>${l.predict}</p></details>
        ${demo(x)?'<div id="lab"></div>':''}`:
       `<div class="book-core">
         ${lead}
         <div class="book-panel">
          ${figure(x,0)}
          <h2>${tr('Worked example','用一道题弄懂')}</h2><p>${l.example}</p>
         </div>
         <div class="book-explain">
          ${working(l)}
          <div class="book-trap"><b>${tr('Watch for','易错点')}</b><p>${l.trap}</p></div>
         </div>
        </div>
        <div class="book-apply">${question(x)}${scaleLab(x)}</div>`;
    return `<article class="book-lesson ${m?'is-model':'is-concept'}">
       ${trail}
       <div class="book-paper">${body}</div>
       ${pathways(x)}
      </article>`;
 }

 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-illustration],[data-check-option]');
   if(!b)return;
   if(b.hasAttribute('data-illustration'))enlarge(id(page),Number(b.dataset.illustration));
   else grade(id(page),Number(b.dataset.checkOption));
 });
 document.addEventListener('change',e=>{
   if(e.target.id==='bookUnit')location.hash=page+'/'+e.target.value+(route[2]==='lab'?'/lab':'');
 });
 document.addEventListener('input',e=>{
   if(e.target.id!=='bookSearch')return;
   const query=e.target.value;
   $('#bookResults').innerHTML=listing(query);
   const selected=norm(query)?'all':U.find(u=>u.id===route[1])?.id||'all';
   $('#bookUnit').value=selected;
   for (const a of $$('[data-chapter]')){
      if(a.dataset.chapter===selected)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
   }
 });
 return {index,row,models,page:lessonPage,mastery,keywords};
})();

// The endpoint and public Turnstile site key are filled in only after service setup.
const aiStudy=(()=>{
 const config={endpoint:'',siteKey:''}, esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let image='',tutorImage='',context='',selected='',questionId='',reviewed=false,busy=false,token='',widget=null;
 const ready=()=>/^https:\/\//.test(config.endpoint)&&!!config.siteKey;
 const lang=(en,zh)=>isEnglish?en:zh;
 function view(){widget=null;token='';if(ready())setTimeout(setup,0);return `<section class="paper ai-page"><div class="ai-heading"><h1>${lang('AI study assistant','AI 物理学习助手')}</h1><p>${lang('Ask a physics question or review handwritten work. Check the transcription before grading.','提问物理问题，或检查手写作答。评分前请核对识别内容。')}</p></div>
 ${ready()?'':`<p class="ai-notice" role="status">${lang('AI service is not connected yet.','AI 服务尚未连接。')}</p>`}
 <div class="ai-tabs" role="group"><button type="button" data-ai-tab="tutor">${lang('Ask a question','提问')}</button><button type="button" data-ai-tab="grade">${lang('Review my work','检查作答')}</button></div>
 <section id="ai-tutor"><label>${lang('Physics question or selected text','物理问题或选中文字')}<textarea id="ai-question" rows="5">${esc(selected||context)}</textarea></label><label>${lang('Screenshot (optional)','截图（选填）')}<input type="file" id="ai-tutor-image" accept="image/jpeg,image/png,image/webp"></label><label>${lang('Explanation detail','解释详略')}<select id="ai-depth"><option>Concise</option><option>Detailed</option><option>Hints first</option><option>Follow-up practice</option></select></label><label><input id="ai-history" type="checkbox"> ${lang('Use my recent mistakes from this browser to personalize the answer','使用此浏览器的近期错题来个性化解答')}</label><button class="btn blue" type="button" data-ai-action="tutor" ${ready()?'':'disabled'}>${lang('Ask AI','向 AI 提问')}</button></section>
 <section id="ai-grade" hidden><p>${lang('1. Upload a photo. 2. Check and edit the transcription. 3. Confirm it and submit for feedback.','1. 上传照片。2. 检查并修改识别内容。3. 确认后提交评分。')}</p><label>${lang('Physics question and relevant details','物理题目和相关条件')}<textarea id="ai-prompt" rows="5">${esc(context)}</textarea></label><label>${lang('Photo of your work','作答照片')}<input type="file" id="ai-image" accept="image/jpeg,image/png,image/webp"></label><button type="button" class="btn quiet" data-ai-action="transcribe" ${ready()?'':'disabled'}>${lang('Scan handwriting','识别手写内容')}</button><label>${lang('Review and edit the transcription (LaTeX supported as text)','核对并修改识别内容（支持 LaTeX 文本）')}<textarea id="ai-answer" rows="8" placeholder="Your transcription"></textarea></label><label>${lang('Scoring guide, if available (optional)','评分标准（如有，可选）')}<textarea id="ai-guide" rows="4"></textarea></label><label><input type="checkbox" id="ai-confirm"> ${lang('I have checked that this transcription matches my work.','我已核对识别内容与我的作答一致。')}</label><button type="button" class="btn blue" data-ai-action="grade" ${ready()?'':'disabled'}>${lang('Submit for feedback','提交并获取反馈')}</button></section>
 <p class="ai-privacy">${lang('Your submitted text, images, and available workbook scoring guide are sent to the AI service. Avoid names and grades. Review the feedback: AI can make mistakes.','提交的文本与图片会发送至 AI 服务。请勿包含姓名或成绩。AI 可能出错，请核对反馈。')}</p><div id="ai-turnstile"></div><div id="ai-status" role="status" aria-live="polite"></div><pre id="ai-result" tabindex="0"></pre></section>`}
 function showTab(name){const a=document.getElementById('ai-tutor'),b=document.getElementById('ai-grade');if(a&&b){a.hidden=name!=='tutor';b.hidden=name!=='grade'}}
 function setup(){if(!ready()||!document.getElementById('ai-turnstile'))return;if(!window.turnstile){let s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=setup;document.head.append(s);return}widget=window.turnstile.render('#ai-turnstile',{sitekey:config.siteKey,callback:t=>token=t,'expired-callback':()=>token=''});}
 function history(){try{return JSON.stringify(study.mistakes().slice(0,12).map(x=>({question:x.key,topic:x.ref})));}catch{return ''}}
 async function request(mode){const status=document.getElementById('ai-status'),result=document.getElementById('ai-result');if(busy)return;if(!ready()){status.textContent='AI service is not connected.';return}if(!token){status.textContent='Complete verification before continuing.';return}
 const val=id=>document.getElementById(id)?.value.trim()||'';const body={mode,token,depth:val('ai-depth'),prompt:val(mode==='tutor'?'ai-question':'ai-prompt'),answer:val('ai-answer'),guide:val('ai-guide'),history:document.getElementById('ai-history')?.checked?history():'',confirmed:!!document.getElementById('ai-confirm')?.checked};
 if(mode==='grade'&&questionId){const q=PRACTICE.find(q=>q.id===questionId);if(q&&q.a?.length){try{body.guideImages=await Promise.all(q.a.slice(0,2).map(async ([key])=>{const response=await fetch('local-practice/slices/'+key+'.webp');if(!response.ok)throw Error('missing scoring guide');const blob=await response.blob();return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob)})}));body.guide='Workbook scoring guide images attached. '+body.guide}catch{status.textContent='Could not load the scoring guide. Check your connection or paste it below.';return}}}
 if(mode==='tutor'&&tutorImage)body.image=tutorImage;
 if(mode==='transcribe'){if(!image){status.textContent='Choose an image first.';return}body.image=image}
 if(mode==='grade'&&(!body.confirmed||!body.answer||!body.prompt)){status.textContent='Provide the question, check your transcription, and confirm it before submitting.';return}if(mode==='tutor'&&!body.prompt){status.textContent='Enter a physics question first.';return}
 busy=true;status.textContent='Working…';try{const res=await fetch(config.endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');if(mode==='transcribe'){document.getElementById('ai-answer').value=data.text;document.getElementById('ai-confirm').checked=false;reviewed=false;status.textContent='Check and correct the transcription before you submit.'}else{result.textContent=data.text;status.textContent='';result.focus()}}catch(e){status.textContent=e.message||'Request failed.'}finally{busy=false;token='';if(widget!==null&&window.turnstile)window.turnstile.reset(widget)}}
 document.addEventListener('change',e=>{if(e.target.id==='ai-image'||e.target.id==='ai-tutor-image'){const isTutor=e.target.id==='ai-tutor-image';const f=e.target.files?.[0];if(isTutor)tutorImage='';else image='';if(!f)return;const status=document.getElementById('ai-status');if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>4500000){status.textContent='Choose a PNG, JPEG, or WebP under 4.5 MB.';return}const reader=new FileReader();reader.onload=()=>{if(isTutor)tutorImage=String(reader.result);else image=String(reader.result);status.textContent='Image ready.'};reader.readAsDataURL(f)}if(e.target.id==='ai-confirm')reviewed=e.target.checked});
 document.addEventListener('input',e=>{if(e.target.id==='ai-answer'&&reviewed){reviewed=false;document.getElementById('ai-confirm').checked=false}});
 document.addEventListener('click',e=>{const grade=e.target.closest('[data-ai-grade]');if(grade){questionId=grade.dataset.aiId||'';const work=grade.closest('.pt-work');context=Array.from(work?.querySelectorAll('.pt-doc .pt-sheet,.pt-prompt,.pt-controls article.pt-sheet')||[]).map(x=>x.innerText).join('\n').slice(0,10000);selected='';location.hash='#ai';setTimeout(()=>showTab('grade'),0);return}const tab=e.target.closest('[data-ai-tab]');if(tab){showTab(tab.dataset.aiTab);return}const action=e.target.closest('[data-ai-action]');if(action)request(action.dataset.aiAction);const ask=e.target.closest('[data-ai-selection]');if(ask){selected=window.getSelection()?.toString().slice(0,5000)||selected;context='';location.hash='#ai'}});
 document.addEventListener('mouseup',()=>{const old=document.getElementById('ai-selection');old?.remove();const selection=window.getSelection();if(page==='ai'||!selection||selection.isCollapsed||!root.contains(selection.anchorNode)||page==='practice')return;const text=selection.toString().trim();if(!text)return;selected=text.slice(0,5000);const range=selection.getRangeAt(0).getBoundingClientRect(),button=document.createElement('button');button.id='ai-selection';button.type='button';button.dataset.aiSelection='1';button.textContent='Ask AI';button.style.cssText=`position:fixed;z-index:90;left:${Math.max(8,Math.min(innerWidth-95,range.left))}px;top:${Math.max(8,range.top-42)}px`;document.body.append(button)});
 window.addEventListener('hashchange',()=>document.getElementById('ai-selection')?.remove());
 return {view};
})();

// SI units. Coordinates are right/up, with counterclockwise rotation positive.
const hoopPhysics = (() => {
  const dt = 1 / 480, g = 9.8, m = 0.62, r = 0.12, inertia = 2 * m * r * r / 3;
  const bounds = Object.freeze({left: -1.05, right: 5.65, top: 7.3});
  const rim = Object.freeze({x: 4, y: 3.05, radius: 0.238, tube: 0.0095});
  const glass = Object.freeze({x: 4.38, bottom: 2.9, top: 3.95});
  // Solid silhouette of the foot, padding, shaft and cap in hoops-art.js.
  const post = [
    {left: 4.716, right: 5.040, bottom: 0, top: 0.044},
    {left: 4.778, right: 5.027, bottom: 0.044, top: 2.113},
    {left: 4.849, right: 4.995, bottom: 2.113, top: 2.958},
    {left: 4.790, right: 4.995, bottom: 2.958, top: 3.083}
  ];
  const left = rim.x - rim.radius, right = rim.x + rim.radius;
  const clearance = r + rim.tube, exit = rim.y - 0.45 - r;
  const settleSpeed = Math.sqrt(2 * g * 0.003);
  const dragK = 0.5 * 1.2 * 0.5 * Math.PI * r * r;
  const limit = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const eps = 1e-10;
  // Normal restitution and Coulomb friction are model parameters.
  const material = {
    floor: [0.79, 0.68], glass: [0.76, 0.42], rim: [0.69, 0.5],
    post: [0.43, 0.71], wall: [0.45, 0.45], ceiling: [0.45, 0.45]
  };

  // Project an initial position supplied by the caller out of solid surfaces.
  // A ball cannot fit between the rear rim and the front face of the glass.
  function place(s) {
    s.x = limit(s.x, bounds.left + r, bounds.right - r);
    s.y = limit(s.y, r, bounds.top - r);
    function separate(x, y, radius) {
      const dx = s.x - x, dy = s.y - y, dist = Math.hypot(dx, dy);
      if (dist >= radius) return;
      s.x = x + (dist ? dx / dist : 0) * radius;
      s.y = y + (dist ? dy / dist : 1) * radius;
    }
    if (s.y >= glass.bottom && s.y <= glass.top && Math.abs(s.x - glass.x) < r) {
      s.x = glass.x + (s.x < glass.x ? -r : r);
    } else {
      separate(glass.x, limit(s.y, glass.bottom, glass.top), r);
    }
    // Find the nearest exit from the union, including the rounded corners
    // traced by the ball center. Keep a ball behind the post on that side.
    let lo = Infinity, hi = -Infinity, top = 0;
    for (const box of post) {
      const dx = s.x - limit(s.x, box.left, box.right);
      const dy = s.y - limit(s.y, box.bottom, box.top);
      if (Math.abs(dx) < r) top = Math.max(top, box.top + Math.sqrt(r * r - dx * dx));
      if (Math.abs(dy) < r) {
        const side = Math.sqrt(r * r - dy * dy);
        lo = Math.min(lo, box.left - side);
        hi = Math.max(hi, box.right + side);
      }
    }
    if (s.x > lo && s.x < hi) {
      if (top - s.y < Math.min(s.x - lo, hi - s.x)) s.y = top;
      else s.x = s.x - lo < hi - s.x ? lo : hi;
    }
    separate(left, rim.y, clearance);
    if (s.x >= right && s.x <= glass.x - r + eps && Math.hypot(s.x - right, s.y - rim.y) < clearance) {
      s.y = rim.y + (s.y < rim.y ? -1 : 1) * Math.sqrt(clearance ** 2 - (s.x - right) ** 2);
    } else {
      separate(right, rim.y, clearance);
    }
  }

  function create(x, y, vx = 0, vy = 0, omega = 0) {
    const forces = {};
    for (const key of ['gravity', 'drag', 'normal', 'friction', 'hand', 'net']) {
      forces[key] = {x: 0, y: 0};
    }
    const s = {
      x, y, vx, vy, omega, angle: 0, ax: 0, ay: 0, forces,
      scored: 0, impact: null, inNet: false
    };
    place(s);
    applied(s, null);
    return s;
  }

  function applied(s, grip) {
    const f = s.forces;
    f.normal.x = f.normal.y = f.friction.x = f.friction.y = 0;
    f.gravity.y = -m * g;
    const k = dragK * Math.hypot(s.vx, s.vy);
    f.drag.x = -k * s.vx;
    f.drag.y = -k * s.vy;
    f.hand.x = f.hand.y = 0;
    if (grip) {
      // Damped spring tracking a moving hand. Limit the target speed when a
      // pointer jumps, retaining the tracking velocity on ordinary throws.
      let u = (grip.vx || 0) + 29 * (grip.x - s.x);
      let v = (grip.vy || 0) + 29 * (grip.y - s.y);
      const scale = Math.min(1, 16 / (Math.hypot(u, v) || 1));
      const ax = 116 * (scale * u - s.vx), ay = 116 * (scale * v - s.vy);
      const gain = m * Math.min(1, 400 / (Math.hypot(ax, ay) || 1));
      f.hand.x = gain * ax;
      f.hand.y = gain * ay + m * g;
    }
    f.net.x = f.net.y = 0;
    if (s.inNet) {
      // Tapered, compliant strands. Their spring force points inward and
      // upward. The moving mesh damps lateral motion and slows the descent.
      const depth = rim.y - s.y;
      const load = limit(depth / 0.08, 0, 1) * limit((s.y - exit) / r, 0, 1);
      const offset = s.x - rim.x;
      const slope = (rim.radius - rim.tube - 0.115) / 0.45;
      const gap = rim.radius - clearance - slope * Math.min(0.45, depth);
      const pull = 145 * Math.max(0, Math.abs(offset) - gap);
      f.net.x = load * (-Math.sign(offset) * pull - 7.2 * s.vx);
      f.net.y = load * (slope * pull - 2.3 * s.vy);
    } else if (s.y < rim.y && s.y > rim.y - .46) {
      // A missed shot can brush the outside of the hanging mesh.
      const depth = rim.y - s.y, offset = s.x - rim.x;
      const gap = Math.abs(offset) - (.228 - .25 * depth);
      if (offset * s.vx < 0 && gap > 0 && gap < r) {
        const contact = Math.sin(Math.PI * gap / r);
        f.net.x = -1.9 * contact * s.vx;
        f.net.y = -.45 * contact * s.vy;
      }
    }
    s.ax = (f.hand.x + f.drag.x + f.net.x) / m;
    s.ay = (f.hand.y + f.drag.y + f.net.y + f.gravity.y) / m;
  }

  // Sweep the ball center against expanded shapes. The first intersection
  // wins even if the whole obstacle would be crossed within one time step.
  function hit(s, vx, vy, remaining) {
    let best = null;
    function offer(t, nx, ny, type) {
      if (t < -eps || t > remaining || (best && t >= best.t) || nx * vx + ny * vy >= -eps) return;
      best = {t: Math.max(0, t), nx, ny, type};
    }
    if (vy < 0) offer((r - s.y) / vy, 0, 1, 'floor');
    if (vy > 0) offer((bounds.top - r - s.y) / vy, 0, -1, 'ceiling');
    if (vx < 0) offer((bounds.left + r - s.x) / vx, 1, 0, 'wall');
    if (vx > 0) offer((bounds.right - r - s.x) / vx, -1, 0, 'wall');
    const minX = s.x + Math.min(0, vx * remaining), maxX = s.x + Math.max(0, vx * remaining);
    const minY = s.y + Math.min(0, vy * remaining), maxY = s.y + Math.max(0, vy * remaining);
    if (maxX >= post[0].left - r && minX <= post[0].right + r) {
      for (const box of post) {
        if (minY > box.top + r || maxY < box.bottom - r) continue;
        if (vx) {
          const t = ((vx > 0 ? box.left - r : box.right + r) - s.x) / vx;
          const y = s.y + vy * t;
          if (y >= box.bottom && y <= box.top) offer(t, vx > 0 ? -1 : 1, 0, 'post');
        }
        if (vy) {
          const t = ((vy > 0 ? box.bottom - r : box.top + r) - s.y) / vy;
          const x = s.x + vx * t;
          if (x >= box.left && x <= box.right) offer(t, 0, vy > 0 ? -1 : 1, 'post');
        }
        circle(box.left, box.top, r, 'post');
        circle(box.right, box.top, r, 'post');
        circle(box.left, box.bottom, r, 'post');
        circle(box.right, box.bottom, r, 'post');
      }
    }
    if (maxY < glass.bottom - r || minY > glass.top + r ||
        maxX < left - clearance || minX > glass.x + r) return best;

    function circle(x, y, radius, type) {
      const dx = s.x - x, dy = s.y - y;
      const dot = dx * vx + dy * vy;
      if (dot >= 0) return;
      const vv = vx * vx + vy * vy;
      const disc = dot * dot - vv * (dx * dx + dy * dy - radius * radius);
      if (disc <= 0) return;
      const time = Math.max(0, (-dot - Math.sqrt(disc)) / vv);
      if (time > remaining) return;
      const a = dx + time * vx, b = dy + time * vy, d = Math.hypot(a, b);
      if (d > eps) offer(time, a / d, b / d, type);
    }
    circle(left, rim.y, clearance, 'rim');
    circle(right, rim.y, clearance, 'rim');
    circle(glass.x, glass.bottom, r, 'glass');
    circle(glass.x, glass.top, r, 'glass');
    if (vx) {
      const nx = vx > 0 ? -1 : 1;
      const time = (glass.x + nx * r - s.x) / vx;
      const y = s.y + time * vy;
      if (y >= glass.bottom && y <= glass.top) offer(time, nx, 0, 'glass');
    }
    return best;
  }

  function impulse(s, {nx, ny, type}, held) {
    const approaching = -(s.vx * nx + s.vy * ny);
    if (approaching <= 0) return;
    const [bounce, mu] = material[type];
    let e = held ? 0 : bounce * limit((approaching - 0.15) / 0.65, 0, 1);
    // Settle rebounds below 3 mm into continuous rolling contact. Otherwise
    // a barely visible hop switches the displayed support force on and off.
    if (type === 'floor' && e * approaching < settleSpeed) e = 0;
    const jn = (1 + e) * m * approaching;
    // Contact arm is -r n. In the tangent direction t = (-ny,nx) the
    // surface velocity is v·t - r omega. Limit the sticking impulse to μJn.
    const tx = -ny, ty = nx;
    const slip = s.vx * tx + s.vy * ty - r * s.omega;
    const stick = -slip / (1 / m + r * r / inertia);
    let jt = limit(stick, -mu * jn, mu * jn);
    // At a floor/wall corner, a second contact can kick the ball off the
    // floor again from residual spin. Allow the wall to slip for tiny lifts.
    if (ny === 0 && s.y <= r + eps && s.vy === 0 && ty * jt > 0 && ty * jt < m * settleSpeed) jt = 0;
    s.omega -= r * jt / inertia;
    if (type === 'floor' && !e && stick === jt) {
      // Rolling resistance torque 0.035 r N acts against spin. Solve for
      // the matching change in center speed that preserves no-slip rolling.
      const dv = 0.035 * jn / (m + inertia / (r * r));
      const extra = limit(m * limit(-s.omega * r, -dv, dv), -mu * jn - jt, mu * jn - jt);
      jt += extra;
      s.omega += extra / (m * r);
    }
    s.vx += (jn * nx + jt * tx) / m;
    s.vy += (jn * ny + jt * ty) / m;
    if (type === 'floor' && !e) { s.y = r; s.vy = 0; }
    s.forces.normal.x += jn * nx / dt;
    s.forces.normal.y += jn * ny / dt;
    s.forces.friction.x += jt * tx / dt;
    s.forces.friction.y += jt * ty / dt;
    if (approaching > (s.impact?.strength || 0.15)) {
      s.impact = {type, x: s.x - nx * r, y: s.y - ny * r, strength: approaching};
    }
  }

  function advance(s, vx, vy, elapsed, held) {
    const x = s.x + vx * elapsed, y = s.y + vy * elapsed;
    if (!held && !s.inNet && s.y >= rim.y && y < rim.y) {
      const crossing = s.x + vx * (rim.y - s.y) / vy;
      if (Math.abs(crossing - rim.x) < rim.radius - clearance) {
        s.scored++;
        s.inNet = true;
      }
    }
    if (y <= exit || y > rim.y + r || Math.abs(x - rim.x) > 0.36) s.inNet = false;
    s.x = x;
    s.y = y;
    s.angle += s.omega * elapsed;
  }

  function step(s, grip = null) {
    s.impact = null;
    applied(s, grip);
    // Midpoint displacement for free flight and impulse response at each
    // swept contact. Retain the unused time for secondary hits in the step.
    let vx = s.vx + 0.5 * dt * s.ax, vy = s.vy + 0.5 * dt * s.ay;
    s.vx += dt * s.ax;
    s.vy += dt * s.ay;
    let remaining = dt;
    for (let i = 0; i < 8 && remaining > eps; i++) {
      const collision = hit(s, vx, vy, remaining);
      advance(s, vx, vy, collision ? collision.t : remaining, !!grip);
      if (!collision) break;
      remaining -= collision.t;
      impulse(s, collision, !!grip);
      vx = s.vx;
      vy = s.vy;
    }
    const {normal, friction} = s.forces;
    s.ax += (normal.x + friction.x) / m;
    s.ay += (normal.y + friction.y) / m;
    return s;
  }

  return {dt, g, m, r, inertia, bounds, rim, glass, create, step};
})();

// Pointer velocity stays independent of the camera, a blocked grip and the
// render loop. Coordinates are CSS pixels, positive y points up.
const hoopGesture=(()=>{
 const {hypot,min,max}=Math;
 function create(x,y,time,scale){
  return {scale,x,y,moved:false,points:[{x,y,time}],vx:0,vy:0,stroke:null,restart:null}
 }
 function sample(g,x,y,time){
  const points=g.points,prev=points[points.length-1];
  if(time<prev.time||hypot(x-prev.x,y-prev.y)<.7)return;
  if(hypot(x-g.x,y-g.y)>3)g.moved=true;
  if(!g.moved)return;
  // Following a long hold the old timestamp is not a measure of how long
  // the new flick took. Keep one frame of stationary history at its start.
  // A new stroke after a hold is independent of the pickup motion.
  if(g.stroke&&!g.restart&&time-prev.time>120)g.restart=prev;
  if(time-prev.time>72){
   points.splice(0,points.length,{x:prev.x,y:prev.y,time:time-32});
  }
  if(time===prev.time&&points.length>1)points.pop();
  points.push({x,y,time});
  while(points.length>2&&time-points[0].time>88)points.shift();
  const start=points[0];
  let sum=0,at=0,ax=0,ay=0,tt=0,tx=0,ty=0;
  for(const p of points){
   const age=(time-p.time)/1000,w=Math.exp(-age*17);
   sum+=w;at+=age*w;ax+=(p.x-x)*w;ay+=(p.y-y)*w;
   tt+=age*age*w;tx+=age*(p.x-x)*w;ty+=age*(p.y-y)*w
  }
  const den=tt*sum-at*at;
  const seconds=max(12,time-start.time)/1000;
  const vx=(den>1e-9&&time-start.time>=12?(at*ax-tx*sum)/den:(x-start.x)/seconds)/g.scale;
  const vy=(den>1e-9&&time-start.time>=12?(at*ay-ty*sum)/den:(y-start.y)/seconds)/g.scale;
  const speed=hypot(vx,vy),cap=min(1,12/(speed||1));
  g.vx=vx*cap;g.vy=vy*cap;
  // A stationary hand and a remembered throw are different quantities.
  // Spatial checkpoints keep a short wrist recoil from replacing the last
  // clear stroke, even when the pointer pauses before lift-off.
  const last=g.stroke;
  const anchor=g.restart||last||g;
  const dx=x-anchor.x,dy=y-anchor.y,d=hypot(dx,dy);
  // A flick can end between two checkpoints. Count its last forward
  // sample without refreshing the throw on a stationary finger or recoil.
  if(last&&time-last.time<70&&speed>.65&&speed*g.scale>55&&
     (x-prev.x)*last.ux+(y-prev.y)*last.uy>0)last.activeAt=time;
  if(d<(g.restart?14:7))return;
  const ux=dx/d,uy=dy/d;
  const aligned=last&&ux*last.ux+uy*last.uy>.72;
  if(last&&!aligned&&d<19)return;

  // Blend small course corrections. On a real turn use only the new
  // movement, since the velocity fit may still include the old direction.
  const continuing=aligned&&!g.restart;
  const mix=continuing ? .45 : 0;
  const sx=ux*(1-mix)+(last?.ux||0)*mix,sy=uy*(1-mix)+(last?.uy||0)*mix;
  const length=hypot(sx,sy);
  const along=vx*ux+vy*uy;
  const segmentTime=max(16,time-max(start.time,last?.time??start.time));
  const measured=along>.7*speed?along:d*1000/(segmentTime*g.scale);
  // Slow placement must not generate a minimum launch impulse. Ignore
  // hand tremor without refreshing the time of the previous flick.
  if(measured<.65||measured*g.scale<55)return;
  // Roll off fast flicks gradually instead of clipping all of them at 12 m/s.
  const raw=1.24*measured,extra=max(0,raw-5);
  const speedOut=min(raw,5)+7*extra/(7+extra);
  const strength=continuing&&time-last.time<90?max(speedOut,last.speed*.95):speedOut;
  g.restart=null;
  g.stroke={x,y,time,activeAt:time,ux:sx/length,uy:sy/length,speed:strength}
 }
 // Allow time for finger lift and a little recoil. Once the hand has
 // stopped, release from rest even if the browser sent no more moves.
 const grace=160,stop=240;
 function canThrow(g,now){
  return !!g.stroke&&now-g.stroke.activeAt<stop
 }
 function launch(g,now){
  if(!canThrow(g,now))return {vx:0,vy:0};
  const s=g.stroke,u=max(0,(now-s.activeAt-grace)/(stop-grace));
  const speed=s.speed*(1-u*u*(3-2*u));
  return {vx:speed*s.ux,vy:speed*s.uy}
 }
 return {create,sample,canThrow,launch}
})();

// Coordinates inside the hoop artwork are millimetres, measured from the rim.
const hoopArt=(()=>{
 const ink='#122951',steel='#477bb2',ice='#c6e1f9',white='#f9fdff',tau=Math.PI*2;
 const surface=(w,h)=>{
  if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas
 };
 // Keep a few exact half-size copies. Single-pass downscaling can leave
 // holes in fine outlines and make the grain shimmer during a long shot.
 function sizes(image,count){
  const copies=[image];
  while(--count){
   const next=surface(image.width/2,image.height/2);
   next.getContext('2d').drawImage(image,0,0,next.width,next.height);
   copies.push(next);image=next
  }
  return copies
 }
 function pick(copies,width){
  const pixels=width*(globalThis.devicePixelRatio||1);
  let i=0;
  while(i+1<copies.length&&copies[i].width>pixels*1.65)i++;
  return copies[i]
 }
 function stops(gradient,colors){
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
  return gradient
 }
 const tint=(c,x,y,u,v,...colors)=>stops(c.createLinearGradient(x,y,u,v),colors);
 function path(c,pts,fill,edge,size=9){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(edge){c.lineWidth=size;c.strokeStyle=edge;c.stroke()}
 }
 const line=(c,pts,color,size)=>path(c,pts,null,color,size);
 function bolt(c,x,y,r=12){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=ink;c.fill();
  c.beginPath();c.arc(x-r*.11,y-r*.17,r*.63,0,tau);c.fillStyle=ice;c.fill();
 }
 function beam(c,x,y,u,v,w){
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const d=Math.hypot(v-y,u-x),b=w/2;
  path(c,[0,-b,d,-b,d,b,0,b],tint(c,0,-b,0,b,white,ice,'#88b4e6'),ink,10);
  line(c,[2,b*.65,d-2,b*.65],steel,w*.22);
  c.restore()
 }
 function frame(c){
  // Box-section truss with paired gussets and pivot hardware.
  path(c,[405,-692,545,-645,545,74,405,35],steel,ink);
  beam(c,514,-612,922,57,64);
  beam(c,506,70,915,626,72);
  beam(c,500,26,930,44,105);
  beam(c,525,-558,779,2,42);
  path(c,[790,-33,922,-33,965,13,966,223,928,223,816,81],
   tint(c,785,40,971,40,ice,'#6b9ed6'),ink);
  line(c,[790,-19,911,-19,951,20],white,8);
  bolt(c,828,32,16);bolt(c,924,76,16);
  path(c,[854,92,964,94,995,112,995,3004,849,3004],
   tint(c,850,90,996,90,'#5786bd','#294f89','#183562'),ink,12);
  path(c,[964,94,995,112,995,2940,964,2940],'#0b2249');
  line(c,[868,123,863,2856],'#88b9e7',9);
  path(c,[837,462,951,464,950,748,844,747,796,656],tint(c,800,500,956,500,ice,'#74a5d9'),ink);
  line(c,[837,484,845,720],white,7);
  bolt(c,893,519,17);bolt(c,893,680,17);
  // Padded upright and the steel foot. No cast shadow on the playing surface.
  path(c,[775,2978,995,2978,1040,3006,1040,3044,716,3044,716,3008],steel,ink,11);
  path(c,[716,3008,1040,3006,1040,3044,716,3044],ink);
  line(c,[734,3005,1009,3005],ice,8);
  path(c,[794,968,823,937,982,937,1027,965,1027,2971,1002,2994,802,2994,778,2975,778,988],
   tint(c,778,0,1027,0,'#3466a3','#1a4183','#15316f','#0d244f'),ink,13);
  path(c,[963,962,996,947,1026,966,1026,2971,998,2988,963,2975],'#0c2047');
  path(c,[794,969,824,942,979,942,1007,959,960,974],'#6594c4');
  line(c,[798,2971,798,1007,813,982,945,982],'#6998cb',7);
  line(c,[963,980,963,2967],'#31528a',6);
  for(const y of [1074,2848]){
   path(c,[785,y,962,y+48,1021,y+37,1021,y+79,962,y+89,785,y+41],'#0e2855');
   line(c,[785,y,962,y+48,1018,y+38],'#527db7',6)
  }
  // Sewn chevrons wrap onto the narrow return of the padding.
  for(let i=0;i<2;i++){
   const y=1260+i*107;
   path(c,[783,y+64,885,y,962,y+53,962,y+103,885,y+54,783,y+117],i?'#5d9bd8':'#d4e8fb');
   path(c,[962,y+53,1020,y+38,1020,y+88,962,y+103],i?'#2b548e':'#7096be')
  }
 }
 function glass(c){
  // A shallow return gives the laminated glass a visible edge. The board's
  // centreline meets the mounting plate at x = 380, y = 0.
  const xy=(x,y)=>[x,y+(x-380)*.49];
  const quad=(l,t,r,b)=>[...xy(l,t),...xy(r,t),...xy(r,b),...xy(l,b)];
  path(c,[...xy(200,-900),226,-998,585,-821,...xy(560,-900)],ice,ink,10);
  path(c,[...xy(560,-900),585,-821,585,229,...xy(560,150)],
   tint(c,558,0,585,0,'#9dc5e9','#4773ac'),ink,10);
  path(c,quad(200,-900,560,150),
   tint(c,200,-920,560,115,'#d5f3ffcf','#99c8ee94','#83bde99c','#5996d7a8'),ink,12);
  c.save();c.clip();
  path(c,[202,-993,460,-870,206,-140],'#ffffff64');
  path(c,[477,-877,522,-857,203,48,203,-99],'#ffffff51');
  path(c,[552,-510,552,-336,351,141,290,88],'#ffffff33');
  path(c,[549,-263,549,-241,392,170,375,165],'#ffffff68');
  c.restore();
  path(c,quad(216,-858,544,100),'#ffffff06','#ffffffec',12);
  path(c,quad(322,-455,438,-3),'#a2d2ff20','#325d915e',24);
  path(c,quad(322,-455,438,-3),'#ffffff13',white,15);
  line(c,[...xy(205,-889),...xy(205,119)],'#295588',8);
  line(c,[...xy(207,-897),...xy(551,-897)],white,5);
  for(const x of [232,528])for(const y of [-815,60])bolt(c,...xy(x,y),10);
  path(c,[...xy(195,100),...xy(564,100),...xy(564,154),...xy(195,154)],
   tint(c,196,40,561,160,'#416eab','#173e78','#10285a'),ink,8);
  line(c,[...xy(202,110),...xy(555,110)],'#87b9ee',8);
  path(c,[...xy(564,100),590,174,590,227,...xy(564,154)],ink,ink,5)
 }
 function mount(c){
  path(c,[355,-96,426,-62,426,87,355,54],tint(c,350,-33,424,-31,'#739dc3','#416d9b'),ink,8);
  for(const y of [-60,35])bolt(c,404,y+15,9);
  path(c,[341,-78,373,-64,373,77,341,61],'#ad341d',ink,9);
  path(c,[239,0,346,-19,347,66,310,59],tint(c,268,-5,317,60,'#ff7925','#cd3717','#852121'),ink,8);
  path(c,[228,-14,328,-30,371,-9,348,7,235,6],'#ff7c21',ink,7);
  line(c,[247,-10,324,-21,355,-9],'#ffc56c',6);
  line(c,[250,4,343,4],'#dc3d10',9);
  bolt(c,328,28,11)
 }
 let panel;
 function board(ctx,x,y,S){
  // The camera zooms continuously. Rasterise just once, above the largest
  // normal display density, and composite in CSS pixels on each frame.
  if(!panel){
   const image=surface(452,2052),c=image.getContext('2d');
   c.scale(.5,.5);c.translate(-168,1022);c.lineJoin='round';c.lineCap='round';
   frame(c);glass(c);mount(c);
   panel=sizes(image,3)
  }
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(pick(panel,.904*S),x+.168*S,y-1.022*S,.904*S,4.104*S);ctx.restore()
 }
 function rim(ctx,x,y,S,front){
  ctx.save();ctx.translate(x,y);ctx.scale(S/1000,S/1000);ctx.lineCap='round';
  function arc(dy,w,stroke){
   ctx.beginPath();ctx.ellipse(0,dy,238,48,0,0,Math.PI,!front);
   ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()
  }
  arc(0,19+Math.max(6,940/S),ink);
  arc(0,19,tint(ctx,-238,0,238,0,'#c6401d','#ff7824','#f15211','#ce3414','#f7691b'));
  arc(4,7,front?'#bd3110':'#a52b14');
  arc(-4,5,tint(ctx,-238,0,238,0,'#ff8c31','#ffe0a1','#ff9633','#ff7130','#ffc55d'));
  ctx.restore()
 }
 let hide;
 function leather(){
  // The grain follows the sphere. A jittered, latitude-dependent count keeps
  // the pebbles foreshortened along the silhouette without per-frame noise.
  const texture=surface(320,320),c=texture.getContext('2d');
  c.translate(160,160);c.scale(1.6,1.6);
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.fillStyle='#f77821';c.fillRect(-100,-100,200,200);
  let seed=37;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let ring=0;ring<32;ring++){
   const phi=ring*.049,n=Math.max(1,Math.round(tau*Math.sin(phi)/.052));
   for(let i=0;i<n;i++){
    const a=tau*(i+.5*(ring%2)+.26*rand())/n;
    const r=100*Math.sin(phi+.014*rand()),x=r*Math.cos(a),y=r*Math.sin(a);
    const b=1.4+rand()*.65,d=b*Math.cos(phi);
    c.beginPath();c.ellipse(x+.4,y+.75,d,b,a,0,tau);c.fillStyle='#9d260454';c.fill();
    c.beginPath();c.ellipse(x-.35,y-.45,d,b,a,0,tau);c.fillStyle='#ffc26080';c.fill()
   }
  }
  return sizes(texture,4)
 }
 function ball(ctx,x,y,radiusPx,angle=0){
  if(!(radiusPx>0))return;
  if(!hide)hide=leather();
  const c=ctx,r=radiusPx,channel=5.9+22/r,edge=3.7+52/r;
  c.save();c.translate(x,y);c.scale(r/100,r/100);c.imageSmoothingEnabled=true;
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.save();c.rotate(-angle-.39);
  c.drawImage(pick(hide,r*2),-100,-100,200,200);
  c.beginPath();
  c.moveTo(-100,7);c.bezierCurveTo(-60,-15,39,-27,100,-6);
  c.moveTo(2,-100);c.bezierCurveTo(30,-73,34,57,-1,100);
  c.moveTo(-38,-94);c.bezierCurveTo(-87,-62,-79,45,-48,90);
  c.moveTo(38,-94);c.bezierCurveTo(83,-70,91,54,43,92);
  for(const [w,color] of [[channel+4,'#ffad57'],[channel+2,'#ac380c'],[channel,'#231e28']]){
   c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  c.restore();
  // The seams turn with the ball while the key light stays in world space.
  const light=c.createRadialGradient(-43,-53,2,-18,-18,123);
  for(const [offset,color] of [[0,'#fff8c5a8'],[.21,'#ffcb513f'],[.46,'#fc581000'],
   [.70,'#92240348'],[.88,'#4d120990'],[.96,'#65201978'],[1,'#ff9d4a88']])light.addColorStop(offset,color);
  c.fillStyle=light;c.fillRect(-100,-100,200,200);
  c.beginPath();c.arc(0,0,100-edge*.5,0,tau);c.lineWidth=edge;c.strokeStyle='#251f2b';c.stroke();
  c.restore()
 }
 return {board,rim,ball}
})();

// Coordinates relative to the rim, in metres. Y points down, Z toward the viewer.
const hoopNet = (() => {
  const count = 12, projection = .048 / .238;
  const radii = [.238, .213, .182, .155, .136, .121, .112, .109, .113];
  const depths = [0, .045, .101, .159, .219, .279, .339, .398, .455];
  const last = radii.length - 1;

  function create() {
    const nodes = [], links = [];
    const layers = [0, 1].map(() => ({cords: [], knots: [], hem: []}));
    const point = (row, j) => nodes[row * count + (j + count) % count];
    for (let row = 0; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        // Half a pitch between rows forms the opposing diagonals of each knot.
        const angle = (j + .25 + .5 * (row % 2)) * 2 * Math.PI / count;
        const x = radii[row] * Math.cos(angle), y = depths[row], z = radii[row] * Math.sin(angle);
        const p = {x, y, z, px: x, py: y, pz: z, x0: x, y0: y, z0: z, fixed: !row};
        nodes.push(p);
        if (row) layers[+(z > 0)].knots.push(p);
      }
    }
    function tie(a, b, stiffness, visible) {
      const length = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      links.push({a, b, length, stiffness});
      if (visible) layers[+(a.z + b.z >= 0)][visible].push({a, b});
    }
    for (let row = 1; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        const p = point(row, j);
        tie(p, point(row - 1, j), .75, 'cords');
        tie(p, point(row - 1, j + (row % 2 ? 1 : -1)), .75, 'cords');
        // Soft, invisible cross-links resist folding without locking the weave.
        tie(p, point(row, j + 1), row === last ? .55 : .2, row === last && 'hem');
        if (row > 1) tie(p, point(row - 2, j), .13);
        if (j < count / 2) tie(p, point(row, j + count / 2), .08);
      }
    }
    return {nodes, links, layers, awake: 0};
  }

  function step(net, s, dt) {
    const bx = s.x - 4, by = 3.05 - s.y;
    const near = Math.abs(bx) < .52 && by > -.13 && by < .78;
    if (near) net.awake = 2.8;
    else if (net.awake <= 0) return;
    else net.awake -= dt;
    const {nodes, links} = net;
    const damping = Math.exp(-4.8 * dt), h2 = dt * dt;
    const load = s.inNet && s.forces.net;
    for (let i = count; i < nodes.length; i++) {
      const p = nodes[i];
      if (net.awake <= 0) {
        p.px = p.x = p.x0;
        p.py = p.y = p.y0;
        p.pz = p.z = p.z0;
        continue;
      }
      // Damped Verlet integration. Bound the inherited velocity when a pointer
      // moves the ball through several diamonds between consecutive frames.
      const dx = p.x - p.px, dy = p.y - p.py, dz = p.z - p.pz;
      const decay = damping * Math.min(1, 5 * dt / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-8));
      p.px = p.x; p.py = p.y; p.pz = p.z;
      const contact = load ? Math.max(0, 1 - Math.abs(p.y - by) / .19) : 0;
      p.x += dx * decay + h2 * (32 * (p.x0 - p.x) - (load ? load.x * contact * 1.7 : 0));
      p.y += dy * decay + h2 * (50 * (p.y0 - p.y) + (load ? load.y * contact * 2.4 : 0));
      p.z += dz * decay + h2 * 68 * (p.z0 - p.z);
    }
    if (net.awake <= 0) return;

    // Transmit a lateral pull through the hanging skirt, even before the ball
    // reaches it. Move each ring as a unit, leaving individual knots free to stretch.
    if (s.inNet) {
      const gain = .31 * Math.max(0, Math.min(1, by / .095, (.575 - by) / .12));
      for (let row = 1; row <= last; row++) {
        const start = row * count;
        let center = 0;
        for (let i = start; i < start + count; i++) center += nodes[i].x;
        const pull = bx * Math.min(1, depths[row] / Math.max(.11, by + .04));
        const shift = gain * (pull - center / count);
        for (let i = start; i < start + count; i++) {
          nodes[i].x += shift;
          nodes[i].px += .78 * shift;
        }
      }
    }

    // Project cord lengths, then keep each mobile knot outside the ball.
    // The ball solver owns the reaction force and scoring.
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < links.length; i++) {
        const {a, b, length, stiffness} = links[pass === 1 ? links.length - 1 - i : i];
        const x = a.x - b.x, y = a.y - b.y, z = a.z - b.z;
        const distance = Math.sqrt(x * x + y * y + z * z);
        const k = stiffness * (1 - length / (distance || 1e-8)) * (b.fixed ? 1 : .5);
        a.x -= x * k; a.y -= y * k; a.z -= z * k;
        if (!b.fixed) {
          b.x += x * k; b.y += y * k; b.z += z * k;
        }
        if (a.y0 > b.y0 && a.y - b.y < .58 * (a.y0 - b.y0)) {
          const gap = (.58 * (a.y0 - b.y0) - (a.y - b.y)) * (b.fixed ? .65 : .32);
          a.y += gap;
          if (!b.fixed) b.y -= gap;
        }
      }
      if (!near) continue;
      const radius = s.inNet ? .129 : .123;
      for (let i = count; i < nodes.length; i++) {
        const p = nodes[i], x = p.x - bx, y = p.y - by, z = p.z;
        const d2 = x * x + y * y + z * z;
        if (d2 >= radius * radius) continue;
        const push = .92 * (radius / (Math.sqrt(d2) || 1e-8) - 1);
        p.x += x * push; p.y += y * push; p.z += z * push;
      }
    }
  }

  function draw(net, ctx, x, y, S, front) {
    const {cords, knots, hem} = net.layers[front ? 1 : 0];
    const thread = Math.max(.68, .0063 * S), border = Math.max(.92, .0068 * S);
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    for (const {a, b} of cords) {
      ctx.moveTo(a.x * S, (a.y + a.z * projection) * S);
      ctx.lineTo(b.x * S, (b.y + b.z * projection) * S);
    }
    for (const {a, b} of hem) {
      const ax = a.x * S, ay = (a.y + a.z * projection) * S;
      const bx = b.x * S, by = (b.y + b.z * projection) * S;
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + .011 * S, bx, by);
    }
    ctx.lineWidth = thread + border;
    ctx.strokeStyle = front ? '#143f73dc' : '#38659591';
    ctx.stroke();
    ctx.lineWidth = thread;
    ctx.strokeStyle = front ? '#fff' : '#d4ecff';
    ctx.stroke();
    ctx.beginPath();
    const r = .9 * thread;
    for (const p of knots) {
      const u = p.x * S, v = (p.y + p.z * projection) * S;
      ctx.moveTo(u + r, v);
      ctx.arc(u, v, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = front ? '#fff' : '#d0e7fc';
    ctx.fill();
    ctx.restore();
  }
  return {create, step, draw};
})();

// Court coordinates are SI units. The camera alone converts to screen space.
const hoops=(()=>{
 const t=trLevel, P=hoopPhysics, bounds=P.bounds, dt=P.dt, {hypot,abs,min,max,sin,cos,PI}=Math;
 const clamp=(n,l,h)=>min(h,max(l,n));
 const forceInfo=[
  ['gravity','mg',t('Gravity','重力'),'#c84a17'],
  ['drag','Fᴅ',t('Drag','空气阻力'),'#00766e'],
  ['normal','N',t('Normal','支持力'),'#ae4018'],
  ['friction','f',t('Friction','摩擦力'),'#c12558'],
  ['net','T',t('Net','球网作用力'),'#037693'],
  ['hand','Fʜ',t('Hand','手的作用力'),'#165eac']
 ];
 const glyph={
  play:'M6 4l13 8-13 8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  reset:'M3 12a9 9 0 1 0 2.7-6.4L3 8M3 3v5h5',
  expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  shrink:'M10 4v6H4M14 4v6h6M14 20v-6h6M10 20v-6H4',
  step:'M5 5l10 7-10 7ZM19 5v14',
  grab:'M8.5 12V4a1.6 1.6 0 0 1 3.2 0v6-7a1.6 1.6 0 0 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v6c0 5-3.6 8-7 8-3.2 0-5.4-1.2-7.2-4l-4.3-6a1.9 1.9 0 0 1 3-2z'
 };
 const icon=k=>`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="${k==='play'||k==='pause'?'currentColor':'none'}" stroke-width="${k==='play'||k==='pause'?1:1.8}"><path d="${glyph[k]}"/></svg>`;
 const button=(k,label,content=icon(k),extra='')=>`<button type="button" data-court="${k}" aria-label="${label}" title="${label}" ${extra}>${content}</button>`;
 const hint=()=>icon('grab')+'<span>'+t('Drag & throw','拖动投篮')+'</span>';
 function html(){
  return `<div class="hoop-slot"><div class="hoop" role="group" aria-label="${t('Basketball physics','篮球运动与受力')}">
    <canvas aria-hidden="true"></canvas>
    <div class="hoop-tools">
     <div class="hoop-indicators"><div class="hoop-status" aria-live="polite">${hint()}</div><span>g = 9.8 m/s²</span></div>
     <div class="hoop-buttons">
      ${button('play',t('Drop ball','松开篮球'))}
      ${button('step',t('Step 1/60 s','前进 1/60 秒'),icon('step'),'hidden')}
      ${button('speed',t('Playback speed','播放速度'),'1×')}
      ${button('reset',t('Reset shot','复位'))}<i></i>
      ${button('expand',t('Expand court','展开球场'))}
     </div>
    </div>
    <div class="hoop-court">
     <button type="button" class="hoop-grab" aria-label="${t('Basketball. Drag and release, or press Enter to drop.','篮球。拖动后松手投篮，或按回车松开。')}"></button>
    </div>
    <div class="hoop-metrics">
     ${[['v','m/s',t('Speed','速率')],['a','m/s²',t('Acceleration magnitude','加速度大小')],['ΣF','N',t('Net force magnitude','合力大小')]].map(([symbol,unit,label])=>`<span title="${label}"><em>${symbol}</em><output aria-live="off" aria-label="${label}"></output><small>${unit}</small></span>`).join('')}
    </div>
    <div class="hoop-forces">${forceInfo.map(([,symbol,label,color])=>`<span title="${symbol}"><b style="--force:${color}">${label}</b><output aria-live="off" aria-label="${label}"></output><small>N</small></span>`).join('')}</div>
   </div></div>`
 }
 let dispose;
 function mount(slot){
  dispose?.();dispose=null;
  if(!slot)return;
  const scene=slot.querySelector('.hoop'),find=s=>scene.querySelector(s);
  const canvas=find('canvas'),frontBuffer=canvas.getContext('2d'),grab=find('.hoop-grab');
  const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d');
  if(!ctx||!frontBuffer)return;
  const values=scene.querySelectorAll('output'),status=find('.hoop-status'),buttonFor=k=>find('[data-court="'+k+'"]');
  const events=new AbortController(),on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const popup=document.createElement('dialog');
  popup.className='hoop-big';popup.setAttribute('aria-label',scene.getAttribute('aria-label'));
  const zoomed=()=>popup.open;
  let ball,net,grip,impacts=[],swish=-1,phase='',steps=0,rate=1;
  let pointer=null,hover=false,visible=true,frame=0,last=0,debt=0,settled=0;
  let width=0,height=0,top=0,bottom=0,scale=1,ox=0,oy=0,hit=64;
  let baseY=0,lowY=0,ratio=0,followFloor=false;
  const labels=new Map();
  const toX=x=>ox+x*scale, toY=y=>oy-y*scale;
  const iconOf=(k,symbol,label)=>{
   const b=buttonFor(k);
   b.innerHTML=icon(symbol);b.title=label;b.setAttribute('aria-label',label)
  };
  function mode(next){
   if(phase===next)return;
   phase=next;scene.dataset.phase=next;
   const moving=phase==='live'||phase==='held';
   iconOf('play',moving?'pause':'play',moving?t('Pause','暂停'):phase==='paused'?t('Resume','继续'):t('Drop ball','松开篮球'));
   if(next==='ready'||next==='rest')status.innerHTML=hint();
   else if(next==='held')status.textContent=t('Release to drop','松手下落');
   else if(next==='paused')status.textContent=t('Paused','已暂停');
   else status.textContent='';
   debt=0;last=performance.now()
  }
  function size(){
   const w=scene.clientWidth,h=scene.clientHeight,court=find('.hoop-court');
   if(!w||!h)return;
   const dpr=clamp(devicePixelRatio||1,1,3),inset=court.offsetTop,end=inset+court.clientHeight;
   if(w===width&&h===height&&top===inset&&bottom===end&&dpr===ratio)return;
   width=w;height=h;top=inset;bottom=end;ratio=dpr;
   const W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(canvas.width!==W||buffer.width!==W)canvas.width=buffer.width=W;
   if(canvas.height!==H||buffer.height!==H)canvas.height=buffer.height=H;
   frontBuffer.globalCompositeOperation='copy';
   ctx.setTransform(W/w,0,0,H/h,0,0);
   const margin=zoomed()?16:7;
   scale=min((width-2*margin)/(bounds.right-bounds.left),(bottom-top-2*margin)/(zoomed()?4.72:4.28));
   ox=(width-scale*(bounds.left+bounds.right))/2;
   lowY=bottom-margin-.22*scale;
   baseY=max((top+bottom)/2+2.10*scale,top+margin+4.46*scale);
   lowY=min(baseY,lowY);
   hit=max(66,Math.round(2*P.r*scale+28));
   grab.style.setProperty('--hit',hit+'px');
   scene.style.setProperty('--grid',clamp(Math.round(scale*.42),22,38)+'px');
   labels.clear();camera(0,true);paint()
  }
  function camera(elapsed,snap=false){
   // A fixed projection keeps the ball the same size from pickup to landing.
   // Follow vertically only when necessary, with room for the next rebound.
   if(!width)return;
   const head=top+5+P.r*scale,foot=bottom-5-P.r*scale;
   const lo=head+ball.y*scale,hi=foot+ball.y*scale;
   if(pointer&&!snap){
    oy=clamp(oy,lo,hi);
    return
   }
   if(ball.y<.45)followFloor=true;
   const rest=followFloor?lowY:baseY;
   const lead=clamp(ball.vy*.13,-1.1,1.1)*scale;
   const target=clamp(rest,lo+max(0,lead)+.13*scale,hi+min(0,lead)-.22*scale);
   const desired=clamp(target,lowY,max(baseY,lo+max(0,lead)+.13*scale));
   const mix=snap?1:1-Math.exp(-elapsed*12);
   oy=clamp(oy+(desired-oy)*mix,lo,hi);
   if(abs(oy-desired)<.06)oy=desired
  }
  function reset(){
   dropPointer();
   followFloor=false;labels.clear();net=hoopNet.create();
   ball=P.create(1.15,2.05);
   // Hold the ball at rest at hand height until a drag or a free drop.
   P.step(ball,{x:ball.x,y:ball.y});
   steps=0;settled=0;swish=-1;impacts=[];
   instant();mode('ready');camera(0,true);paint();wake()
  }
  function tick(count){
   // Integrate contact impulses over the displayed frame. A 2 ms collision
   // must still be visible on a 60 Hz display. Sum accelerations exactly.
   if(!count)return;
   const sums=forceInfo.map(()=>[0,0]);
   let scored=ball.scored,contact=false;
   // Move the spring target continuously across all solver substeps. A slower
   // screen must not produce a stronger series of jerks at the player's hand.
   const hand=grip&&{...grip};
   for(let n=0;n<count;n++){
    if(hand){
     const u=n/count;
     hand.x=grip.px+u*(grip.x-grip.px);
     hand.y=grip.py+u*(grip.y-grip.py)
    }
    P.step(ball,hand);steps++;
    if(steps%4===0)hoopNet.step(net,ball,dt*4);
    if(!grip&&ball.scored>scored){
     swish=steps;scored=ball.scored;
     status.innerHTML='<span class="hoop-makes">✓ '+t('Basket','命中')+'</span>'
    }
    if(ball.impact)contact=true;
    if(ball.impact&&ball.impact.strength>.58){
     const impact=ball.impact;
     impacts.push({...impact,t:steps,axis:Math.atan2(impact.y-ball.y,ball.x-impact.x)});
     if(impacts.length>7)impacts.shift();
    }
    for(let i=0;i<forceInfo.length;i++){
     const f=ball.forces[forceInfo[i][0]];if(!f)continue;
     sums[i][0]+=f.x;sums[i][1]+=f.y
    }
   }
   if(contact||grip){
    let fx=0,fy=0;
    displayed=sums.map(([x,y])=>{fx+=x/count;fy+=y/count;return {x:x/count,y:y/count}});
    accel={x:fx/P.m,y:fy/P.m};
   }else instant();
   if(swish>=0&&steps-swish>800){swish=-1;if(phase==='live')status.textContent=''}
   if(grip){grip.px=grip.x;grip.py=grip.y;return}
   settled=ball.y<P.r+.004&&hypot(ball.vx,ball.vy)<.012&&abs(ball.omega)<.12?settled+count:0;
   if(settled>380&&phase==='live')mode('rest')
  }
  let displayed=null,accel=null;
  function instant(){
   displayed=forceInfo.map(([name])=>ball.forces[name]||{x:0,y:0});
   accel={x:ball.ax,y:ball.ay}
  }
  function advance(now){
   const elapsed=clamp((now-last)*.001,0,.08);
   last=now;
   if(phase==='live'||phase==='held'){
    debt+=elapsed*(pointer?1:rate);
    const count=Math.floor(debt/dt);debt-=count*dt;
    tick(count);camera(elapsed);
   }
  }
  function animate(){
   frame=0;
   if(!active())return;
   const now=performance.now();
   if(pointer)target(now);
   advance(now);
   paint();
   if(phase==='live'||phase==='held')wake()
  }
  const active=()=>!document.hidden&&(visible||zoomed())&&scene.isConnected;
  function wake(){if(!frame&&active())frame=requestAnimationFrame(animate)}
  function resume(){last=performance.now();wake()}
  function play(){
   if(pointer)return;
   if(phase==='live')mode('paused');
   else{
    if(phase==='rest')reset();
    mode('live');wake()
   }
  }
  function expand(){
   dropPointer();
   if(zoomed()){popup.close();return}
   document.body.append(popup);popup.append(scene);
   buttonFor('step').hidden=false;
   iconOf('expand','shrink',t('Close court','收起球场'));
   popup.showModal();buttonFor('expand').focus({preventScroll:true});size();resume()
  }
  on(popup,'close',()=>{
   dropPointer();slot.append(scene);
   buttonFor('step').hidden=true;
   iconOf('expand','expand',t('Expand court','展开球场'));
   popup.remove();buttonFor('expand').focus({preventScroll:true});size();resume()
  });
  on(scene,'click',e=>{
   const key=e.target.closest('[data-court]')?.dataset.court;
   if(!key||pointer)return;
   if(key==='play')play();
   if(key==='reset')reset();
   if(key==='speed'){
    rate=rate===1?.5:rate===.5?.25:1;
    buttonFor('speed').textContent=rate+'×';
   }
   if(key==='step'){
    if(phase==='rest')reset();
    mode('paused');tick(8);camera(1/60);paint()
   }
   if(key==='expand')expand()
  });
  on(grab,'click',e=>{if(e.detail===0)play()});
  function eventTime(e){
   const now=performance.now();
   return abs(e.timeStamp-now)<5000?e.timeStamp:now
  }
  function addSample(e){
   // Raw deltas still carry upward momentum after the visible ball reaches
   // the top of the canvas. Only the spring anchor is clipped to the court.
   hoopGesture.sample(pointer.motion,e.clientX,-e.clientY,eventTime(e))
  }
  function target(now){
   const motion=pointer.motion,last=motion.points[motion.points.length-1];
   const throwing=hoopGesture.canThrow(motion,now);
   if(grip.throwing!==throwing){
    grip.throwing=throwing;
    status.textContent=throwing?t('Release to throw','松手投篮'):t('Release to drop','松手下落')
   }
   const decay=clamp((75-(now-last.time))/45,0,1);
   grip.x=clamp(pointer.originX+(last.x-motion.x)/motion.scale,bounds.left+P.r,bounds.right-P.r);
   grip.y=clamp(pointer.originY+(last.y-motion.y)/motion.scale,P.r,bounds.top-P.r);
   grip.vx=motion.vx*decay;grip.vy=motion.vy*decay;
   if(grip.y<=P.r&&grip.vy<0||grip.y>=bounds.top-P.r&&grip.vy>0)grip.vy=0;
   if(grip.x<=bounds.left+P.r&&grip.vx<0||grip.x>=bounds.right-P.r&&grip.vx>0)grip.vx=0;
  }
  function dropPointer(){
   const id=pointer?.id;
   pointer=null;grip=null;
   if(id!=null&&grab.hasPointerCapture(id))grab.releasePointerCapture(id);
   if(phase==='held')mode('live')
  }
  on(grab,'pointerdown',e=>{
   if(pointer||e.button!==0||!e.isPrimary)return;
   e.preventDefault();
   const rect=canvas.getBoundingClientRect();
   pointer={id:e.pointerId,originX:ball.x,originY:ball.y,
    motion:hoopGesture.create(e.clientX,-e.clientY,eventTime(e),scale),
    dx:ball.x-(e.clientX-rect.left-ox)/scale,dy:ball.y-(oy-e.clientY+rect.top)/scale};
   grab.setPointerCapture(e.pointerId);
   grip={x:ball.x,y:ball.y,px:ball.x,py:ball.y,vx:0,vy:0,throwing:false};
   settled=0;swish=-1;ball.omega=0;
   mode('held');wake()
  });
  on(window,'pointermove',e=>{
   if(pointer?.id!==e.pointerId)return;
   if(e.pointerType==='mouse'&&!(e.buttons&1)){release(e);return}
   for(const p of e.getCoalescedEvents?.()||[])addSample(p);
   addSample(e)
  });
  function release(e,cancel=false){
   if(pointer?.id!==e.pointerId)return;
   // A lift event can report a different fingertip centroid or no useful
   // coordinates. Use the last deliberate movement before release.
   if(e.type==='pointerup'&&!pointer.motion.moved)addSample(e);
   const now=eventTime(e);
   target(now);advance(max(now,last));
   if(!cancel&&hoopGesture.canThrow(pointer.motion,now)){
    const {vx,vy}=hoopGesture.launch(pointer.motion,now);
    ball.vx=vx;ball.vy=vy;
    const spin=(pointer.dy*vx-pointer.dx*vy)/(P.r*P.r);
    ball.omega=clamp(spin*.32,-28,28)
   }else ball.vx=ball.vy=ball.omega=0;
   followFloor=ball.y<1.2;dropPointer();wake()
  }
  on(window,'pointerup',release);
  on(window,'pointercancel',e=>release(e,true));
  on(grab,'lostpointercapture',e=>{
   if(pointer?.id!==e.pointerId)return;
   // Losing capture is not a lift if the button is still pressed. Window
   // listeners continue to track the gesture until capture is restored.
   if(!(e.buttons&1)){release(e);return}
   try{grab.setPointerCapture(e.pointerId)}catch{/* The pointer left the window. */}
  });
  on(grab,'pointerenter',()=>{hover=true;wake()});
  on(grab,'pointerleave',()=>{hover=false;wake()});
  on(window,'blur',()=>{if(pointer){dropPointer();wake()}});
  on(document,'visibilitychange',()=>{if(document.hidden)dropPointer();resume()});
  on(window,'resize',size);

  // Draw the moving parts above a stationary CSS grid.
  function path(points,style,w){
   ctx.beginPath();for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
   ctx.strokeStyle=style;ctx.lineWidth=w;ctx.stroke()
  }
  function dot(x,y,r,fill,line,w=1){
   ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=fill;ctx.fill();
   if(line){ctx.lineWidth=w;ctx.strokeStyle=line;ctx.stroke()}
  }
  function ground(){
   const s=scale,fy=toY(0);
   if(fy<bottom){
    ctx.fillStyle='#d6e6fa';ctx.fillRect(0,fy,width,bottom-fy);
    for(let x=-s;x<width+s;x+=s*.75)path([x,fy,x+(x-width/2)*.14,bottom],'#b8cfee',.9);
    path([0,fy,width,fy],'#6b8cbd',1.6);
    const lift=ball.y-P.r;
    ctx.save();ctx.translate(toX(ball.x),fy);ctx.scale(1,.14);
    const r=(P.r+.07+lift*.13)*s;
    const shade=ctx.createRadialGradient(0,0,0,0,0,r);
    shade.addColorStop(0,'#1633706b');shade.addColorStop(1,'#1c407200');
    ctx.globalAlpha=1/(1+lift*3);dot(0,0,r,shade);ctx.restore()
   }
   for(const x of [toX(bounds.left),toX(bounds.right)])path([x,top,x,min(bottom,fy)],'#83a2ce66',1)
  }
  function feedback(){
   if(reduced)return;
   ctx.save();
   for(const p of impacts){
    const u=(steps-p.t)/99;if(u>=1)continue;
    const x=toX(p.x),y=toY(p.y),r=scale*(.04+u*.14);
    ctx.globalAlpha=(1-u)*.72;
    dot(x,y,r,'transparent','#2c68c1',1.6);
    for(let j=0;j<5;j++){
     const a=2*PI*(j/5+.08);
     path([x+cos(a)*r*1.2,y+sin(a)*r*1.2,x+cos(a)*r*1.48,y+sin(a)*r*1.48],'#335da1',1.3)
    }
   }
   if(swish>=0&&steps-swish<200){
    const u=(steps-swish)/200;
    ctx.globalAlpha=(1-u)*.85;
    ctx.strokeStyle='#158b86';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(toX(4),toY(3.05),scale*(.24+.23*u),scale*(.049+.085*u),0,0,2*PI);ctx.stroke()
   }
   ctx.restore()
  }
  function vectors(x,y,r){
   const big=zoomed(),mult=width<385?.79:big?1.24:1;
   const arrows=[], boxes=[];
   function arrow(vx,vy,length,symbol,color,weight){
    const mag=hypot(vx,vy);if(mag<.02)return;
    const u=vx/mag,v=-vy/mag;
    // Keep gravity on the same side as the ball passes the apex. Taper
    // separation smoothly rather than flipping sides at almost equal angles.
    let offset=0;
    for(const a of arrows){
     const overlap=clamp((u*a.u+v*a.v-.84)/.14,0,1);
     const sign=symbol==='mg'||symbol==='N'||symbol==='T'?1:-1;
     offset+=sign*overlap*max(11,r*.88)
    }
    const start=Math.sqrt(max(0,(r+1)**2-offset**2));
    const X=x-offset*v+start*u,Y=y+offset*u+start*v;
    let len=length*mult;
    if(u>0)len=min(len,(width-5-X)/u);else if(u<0)len=min(len,(4-X)/u);
    if(v>0)len=min(len,(bottom-3-Y)/v);else if(v<0)len=min(len,(8-Y)/v);
    // Near a wall the vector is shifted inward without reversing its direction.
    const endX=X+u*len,endY=Y+v*len;
    const span=max(13*mult,len);
    const baseX=endX-u*span,baseY=endY-v*span;
    arrows.push({u,v,endX,endY,symbol,color});
    const q=min(7.5*mult,span*.41),bx=endX-u*q,by=endY-v*q;
    path([baseX,baseY,bx,by],color,weight*mult);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(endX,endY);
    ctx.lineTo(bx+v*q*.43,by-u*q*.43);ctx.lineTo(bx-v*q*.43,by+u*q*.43);ctx.closePath();ctx.fill()
   }
   ctx.save();ctx.lineCap='round';
   arrow(ball.vx,ball.vy,min(87,16+11*hypot(ball.vx,ball.vy)),'v','#1558cc',2.35);
   arrow(accel.x,accel.y,min(68,12+4.3*hypot(accel.x,accel.y)),'a','#7943bf',2.05);
   for(let i=0;i<forceInfo.length;i++){
    const {x:fx,y:fy}=displayed[i],F=hypot(fx,fy);
    if(F<.006)continue;
    const [,symbol,,color]=forceInfo[i];
    arrow(fx,fy,min(74,13+10*Math.sqrt(F)),symbol,color,1.85)
   }
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round';
   ctx.font='italic 600 '+(big?17:width<390?12:14)+'px Georgia,serif';
   for(const a of arrows){
    const {endX:ex,endY:ey,u,v,symbol,color}=a;
    const radius=ctx.measureText(symbol).width*.5+2;
    let tx,ty;
    const positions=symbol==='mg'?[[4,14],[4,-14],[11,0],[-7,16],[-7,-16]]:[[12,0],[2,13],[2,-13],[-10,14],[-10,-14],[12,14],[12,-14]];
    // Prefer a label's previous slot until it really overlaps another.
    const prior=labels.get(symbol);
    let best=Infinity;
    for(let i=0;i<positions.length;i++){
     const [f,l]=positions[i];
     const px=clamp(ex+f*u-l*v,radius+1,width-radius-1),py=clamp(ey+f*v+l*u,top+5,bottom-10);
     let cost=i*2+max(0,r+radius+2-hypot(px-x,py-y))*8;
     for(const b of boxes)cost+=max(0,min(b.radius+radius-abs(px-b.x),15-abs(py-b.y)))*5;
     for(const b of arrows)if(b!==a)cost+=max(0,min(radius+4-abs(px-b.endX),10-abs(py-b.endY)))*2;
     if(prior)cost+=.53*hypot(px-x-prior.x,py-y-prior.y);
     if(cost<best){best=cost;tx=px;ty=py}
    }
    if(prior&&steps-prior.t<=24&&steps>prior.t){
     const k=1-Math.exp(-(steps-prior.t)*dt*48);
     tx=x+prior.x+(tx-x-prior.x)*k;
     ty=y+prior.y+(ty-y-prior.y)*k
    }
    labels.set(symbol,{x:tx-x,y:ty-y,t:steps});
    boxes.push({x:tx,y:ty,radius});
    ctx.strokeStyle='#ecf5ff';ctx.lineWidth=3;ctx.strokeText(symbol,tx,ty);ctx.fillStyle=color;ctx.fillText(symbol,tx,ty)
   }
   ctx.restore()
  }
  function metrics(){
   const speed=hypot(ball.vx,ball.vy),a=hypot(accel.x,accel.y);
   function set(i,n){
    const val=n<.005?'0.00':n>=100?n.toFixed(0):n.toFixed(2);
    if(values[i].textContent!==val)values[i].textContent=val
   }
   set(0,speed);set(1,a);set(2,P.m*a);
   if(zoomed())displayed.forEach((f,i)=>set(i+3,hypot(f.x,f.y)))
  }
  function paint(){
   if(!width||!height||!ball)return;
   metrics();
   const x=toX(ball.x),y=toY(ball.y),r=scale*P.r;
   const bx=toX(P.rim.x),mountY=toY(P.rim.y);
   // A small damped oscillation is visual only. Impulses use the steel rim.
   let by=mountY;
   if(!reduced)for(const p of impacts){
    if(p.type!=='rim')continue;
    const t=(steps-p.t)*dt;
    by+=scale*min(.014,.0025*p.strength)*Math.exp(-14*t)*sin(69*t)
   }
   grab.style.transform='translate3d('+(x-hit/2)+'px,'+(y-top-hit/2)+'px,0)';
   ctx.clearRect(0,0,width,height);
   ctx.save();ctx.beginPath();ctx.rect(0,0,width,bottom);ctx.clip();
   ground();
   const inside=ball.inNet||abs(ball.x-4)<.23&&ball.y>2.53;
   hoopArt.board(ctx,bx,mountY,scale);
   hoopArt.rim(ctx,bx,by,scale,false);
   hoopNet.draw(net,ctx,bx,by,scale,false);
   function front(){
    hoopNet.draw(net,ctx,bx,by,scale,true);
    hoopArt.rim(ctx,bx,by,scale,true)
   }
   if(!inside)front();
   if(phase==='ready'||phase==='rest'||hover||pointer){
    const activeGrip=pointer||hover;
    dot(x,y,max(14,r+5),activeGrip?'#3873c91f':'#ffffff5c',activeGrip?'#2c64bbaf':'#467bb870',1.3);
    if(pointer){
     const a=toX(grip.x),b=toY(grip.y);
     if(hypot(a-x,b-y)>r+3){path([x,y,a,b],'#2b4c8e99',1.5);dot(a,b,3,'white','#2b4c8e')}
    }
   }
   vectors(x,y,r);
   const p=impacts[impacts.length-1];
   const age=p?(steps-p.t)*dt:1;
   if(!reduced&&age<.062){
    const compression=min(.085,p.strength*.012)*sin(PI*age/.062);
    ctx.save();ctx.translate(x,y);ctx.rotate(p.axis);
    ctx.scale(1-compression,1+compression*.54);ctx.rotate(-p.axis);
    hoopArt.ball(ctx,0,0,r,ball.angle);ctx.restore()
   }else hoopArt.ball(ctx,x,y,r,ball.angle);
   if(inside)front();
   feedback();ctx.restore();
   // Only present complete frames. Never clear the on-screen canvas first.
   frontBuffer.drawImage(buffer,0,0)
  }

  reset();size();
  const resize=new ResizeObserver(size);
  resize.observe(scene);
  const view=new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting;if(visible)resume()
  });
  view.observe(slot);
  dispose=()=>{
   events.abort();cancelAnimationFrame(frame);
   resize.disconnect();view.disconnect();popup.remove();
  }
 }
 return {html,mount}
})();

// Course navigation, learning shortcuts and interactive illustrations.
const campus=(()=>{
 const tr=trLevel;
 const glyph=(paths,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
 const arrow=glyph('<path d="M4 12h16m-6-6 6 6-6 6"/>',17);
 const logo=`<svg width="35" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g transform="rotate(-36 20 20)" stroke="var(--wlsa)" stroke-width="2.1"><ellipse cx="20" cy="20" rx="20" ry="9.4"/><ellipse cx="20" cy="20" rx="9.4" ry="19.6"/></g><circle cx="20" cy="20" r="4" fill="var(--wlsa)"/><circle cx="33.4" cy="9.2" r="3.7" fill="var(--accent)" stroke="white" stroke-width="1.2"/></svg>`;
 const symbols={
  home:glyph('<rect x="3" y="3" width="7" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/>'),
  models:glyph('<path d="M12 3 3 8v9l9 5 9-5V8l-9-5Zm0 19V12M3 8l9 4 9-4M7 5.8l9 4.3"/>'),
  dashboard:glyph('<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>'),
  mock:glyph('<circle cx="12" cy="14" r="8.25"/><path d="M12 10v4l3 2M9 2h6m-3 0v3m7 3 1.6-1.7"/>'),
  guide:ic('CalendarDays',19), practice:ic('NotebookPen',19), formulas:ic('Sigma',20), concepts:ic('BookOpen',19),saved:ic('Bookmark',19),'practice/wrong':ic('History',19)
 };
 const brand=`<a class="course-brand" href="#home">${logo}<span>AP Physics 1</span></a>`;
 const lang=()=>`<button data-do="language" aria-label="${tr('Switch to Chinese','切换至英文')}" class="switch-locale">${glyph('<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.1" ry="9.5"/><path d="M3 9h18M3 15h18"/>',17)}${tr('中文','EN')}</button>`;
 function navigation(active){
  const here=active==='practice'&&route[1]==='wrong'?'practice/wrong':active;
  const labels={...nav,home:tr('Overview','复习总览'),practice:tr('Practice','专项练习'),mock:tr('Mock exam','模拟考试'),guide:tr('Exam guide','考试指南'),saved:tr('Bookmarks','我的收藏'),dashboard:tr('Progress','学习记录'),'practice/wrong':tr('Review','错题本')};
  const link=k=>`<a href="#${k}" ${here===k?'aria-current="page"':''}>${symbols[k]}<span>${labels[k]}</span></a>`;
  const menu=`<button class="course-menu" data-do="menu" aria-label="${tr('Menu','菜单')}" aria-expanded="false" aria-controls="courseNav">${ic('Menu',22)}</button>`;
  return `<div class="mobile-head">${menu}${brand}<a href="#mock" class="mob-mock">${tr('Mock','模考')}</a><button data-do="search" aria-label="${tr('Search','搜索')}">${ic('Search',20)}</button>${lang()}</div>
   <button class="rail-shade" tabindex="-1" data-do="menu" aria-label="${tr('Close','关闭')}"></button>
   <div class="course-rail" id="courseNav">
    <div class="rail-name">${brand}<button data-do="menu" aria-label="${tr('Close','关闭')}">${ic('X')}</button></div>
    <button class="course-search" data-do="search">${ic('Search',17)}${tr('Search topics','搜索考点')}<kbd>⌘ K</kbd></button>
    <nav class="course-nav" aria-label="${tr('Course','课程')}">
     ${['home','concepts','models','formulas'].map(link).join('')}
     <div>${tr('Practice','训练')}</div>${['practice','mock','practice/wrong'].map(link).join('')}
     <div>${tr('My study','学习')}</div>${['dashboard','saved','guide'].map(link).join('')}
    </nav>
    <div class="rail-bottom"><img src="${img('wlsa.webp')}" alt="WLSA Shanghai Academy" width="92">${lang()}</div>
   </div>`
 }
 function menu(){
  const open=$('.course-rail').classList.toggle('open');
  $('.course-menu').setAttribute('aria-expanded',String(open));
  $(open?'.rail-name button':'.course-menu').focus({preventScroll:true});
 }
 // Small chapter plates share an ink line and two spot colours.
 const plates=[
  '<path d="M6 62q35-36 45-18t-21 9Q22 42 73 30" stroke-dasharray="4 5"/><g class="motion"><path fill="white" d="M53 24 134 6 93 64 80 40 55 56 63 34Z"/><path fill="var(--spot)" d="m134 6-71 28-8 22 25-16Z"/><path fill="var(--wash)" d="M55 56 78 39 88 53Z"/></g>',
  '<path fill="var(--wash)" d="M14 64h115V17Z"/><path d="m108 64 1-9 9-3v12M7 64h133"/><g transform="rotate(-22 73 42)"><rect x="53" y="10" width="39" height="32" rx="2" fill="white"/><path fill="var(--spot)" d="M83 10h9v32h-9Z"/><path stroke="var(--spot)" stroke-width="3" d="M72 26h57m-7-5 7 5-7 5"/><circle cx="72" cy="26" r="3" fill="currentColor"/></g>',
  '<path d="M18 29v35m14-35v35m38-18v18m14-21v21m15-37v37m16-52v52m17-51v51M7 64h133M18 33l14 31M99 27l16 37 17-46" opacity=".65"/><path d="M8 34C43 5 52 86 96 31q19-24 43-14" stroke-width="5" stroke="var(--spot)"/><path d="M8 30C43 1 52 82 96 27q19-24 43-14"/><g transform="translate(67 40) rotate(-10)"><path d="M-18-15h36l-5 14h-26Z" fill="var(--spot)"/><circle cx="-9" r="4" fill="white"/><circle cx="9" r="4" fill="white"/><path d="M-12-15v-7h7v7m11 0v-7h7v7"/></g>',
  '<path d="M14 48h22M6 40h30m47-17 17-13m-10 0h10v9M97 54l26 10m-9 3 9-3-4-8" stroke="var(--spot)" stroke-width="2.6"/><circle cx="60" cy="44" r="20" fill="white"/><circle cx="96" cy="33" r="18" fill="var(--spot)"/><path d="M47 40q4-9 11-9m26-1q4-8 10-8" stroke-width="3"/><path d="M35 66h66" opacity=".5"/>',
  '<path d="M54 62h38L73 34Z" fill="var(--spot)"/><path d="M28 63h90"/><g transform="rotate(-10 73 35)"><rect x="10" y="30" width="126" height="9" fill="white"/><circle cx="73" cy="35" r="3" fill="var(--spot)"/><path d="M19 8h23v22H19Z" fill="var(--wash)"/><path d="M106 14h16v16h-16Z" fill="var(--spot)"/><path d="M56 30v4m8-4v4m18-4v4m8-4v4"/></g>',
  '<g transform="rotate(-19 72 37)"><ellipse cx="72" cy="37" rx="63" ry="20" stroke-dasharray="4 6"/><circle cx="72" cy="37" r="25" fill="var(--wash)"/><path fill="var(--spot)" d="M48 32q18 5 22-5t18-8q-21-18-39 9Zm1 16q18 1 18 9l3 5a25 25 0 0 1-21-14Zm31-9q-9 2 1 13l6 5q8-6 10-22Z"/><path d="M10 40q14 24 91 15"/><circle cx="123" cy="25" r="8" fill="white"/></g>',
  '<path d="M40 6h66M73 6v49M34 38q37 39 78 0" stroke-dasharray="4 4" opacity=".56"/><path d="M48 6h50M73 6 34 38" stroke-width="2.6"/><circle cx="34" cy="38" r="11" fill="var(--spot)"/><circle cx="73" cy="55" r="11" fill="white"/><path d="M73 6 112 38"/><circle cx="112" cy="38" r="11" fill="var(--wash)"/><path d="M56 20q15 13 33 0" stroke="var(--spot)"/>',
  '<path fill="white" d="M36 9h76l-9 10v45H46V19Z"/><path d="M46 34q9-7 20 0t19 0q10-6 18 0v30H46Z" fill="var(--wash)"/><g transform="rotate(15 72 31)"><path d="M61 17h23v24H61Z" fill="var(--spot)"/></g><path d="M46 34q9-7 20 0t19 0q10-6 18 0M94 23h9m-6 8h6m-9 12h9m-6 9h6M32 65h86"/>'
 ];
 const plate=n=>`<svg aria-hidden="true" class="chapter-art" viewBox="0 0 146 74" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linejoin="round" stroke-linecap="round">${plates[n-1]}</svg>`;
 const pad=n=>String(n).padStart(2,'0');
 function chapter(u){
  const mastered=count(u),total=u.topics.length;
  return `<a class="chapter chapter-${u.n}" href="#${u.id}">
   <span class="unit-code">UNIT ${pad(u.n)}</span>
   ${plate(u.n)}
   <div class="chapter-name">${u.name}</div>
   <small>${mastered?'✓ '+mastered+' / ':''}${total}${tr(' topics',' 个考点')}<i></i>${u.weight}</small>${ic('ChevronRight',16)}
  </a>`
 }
 function home(){
  const last=T.find(x=>x.id===state.last&&!done(x)), next=last||T.find(x=>!done(x))||T[0], u=unit(next);
  const progress=T.filter(done).length;
  return `<div class="overview" data-edition="V3.0">
   <div class="course-title"><h1>${tr('Overview','复习总览')}</h1>
    <a href="#dashboard">${tr('Mastered','已掌握')} <b>${progress} / ${T.length}</b><progress aria-label="${tr('Progress','学习进度')}" value="${progress}" max="${T.length}"></progress>${ic('ChevronRight',15)}</a>
   </div>
   <section class="resume-card">
    <div class="resume-copy">
     <div><span>UNIT ${pad(u.n)}</span> <i></i> ${u.name}</div>
     <h2>${next.name}</h2>
     <p>${tr('Topic','考点')} ${next.ref} <i></i> ${tr('Chapter progress','单元进度')} ${count(u)}/${u.topics.length}</p>
     <div class="resume-actions"><a href="#${next.id}">${last||progress?tr('Continue','继续复习'):tr('Start learning','开始复习')}${arrow}</a>
      <a href="#practice/topic/${next.id}">${ic('NotebookPen',16)}${tr('Practice','专项练习')}</a></div>
    </div>${hoops.html()}
   </section>
   <div class="chapter-heading"><h2>${tr('Units','课程单元')}</h2><div class="chapter-switch">${['grid','list'].map((k,j)=>`<button data-view="${k}" aria-label="${j?tr('List','列表视图'):tr('Grid','网格视图')}" aria-pressed="${state.view===k}">${ic(j?'List':'LayoutGrid',17)}</button>`).join('')}</div></div>
   <div class="chapters ${state.view==='list'?'list':'grid'}">${U.map(chapter).join('')}</div>
   <div class="study-resources">
    <a href="#mock">${symbols.mock}<span>${tr('Mock exam','模拟考试')}</span>${ic('ChevronRight',16)}</a>
    <a href="AP_Physics_1_Bilingual_Reference.pdf" target="_blank" rel="noopener">${ic('FileText')}<span>${tr('Bilingual reference','双语复习手册')}</span>${ic('SquareArrowOutUpRight',15)}</a>
    <a href="#guide">${symbols.guide}<span>${tr('Exam guide','考试指南')} · 2027</span>${ic('ChevronRight',16)}</a>
   </div>
   <details class="classic-links"><summary>${tr('Classic edition','原版资料')} </summary>${classicMenu()}</details>
  </div>`
 }
 function layout(k){
  const grid=$('.chapters');
  const bounds=[...grid.children].map(el=>el.getBoundingClientRect());
  grid.className='chapters '+k;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  [...grid.children].forEach((el,i)=>{
   const box=el.getBoundingClientRect(),prev=bounds[i];
   el.animate([{transform:`translate(${prev.x-box.x}px,${prev.y-box.y}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:335,easing:'cubic-bezier(.2,.8,.32,1)'});
  });
 }
 function mount(stay){
  if(!document.body)return;
  document.body.dataset.screen=page;
  const reader=!!root.querySelector('.pt-work');
  document.body.classList.toggle('full-reader',reader);
  hoops.mount(page==='home'?root.querySelector('.hoop-slot'):null);
  if(stay||reader||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  root.animate?.([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
  if(page==='home'){
   $$('.chapter').forEach((node,i)=>node.animate?.([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:335,delay:30+i*32,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}));
  }
 }
 return {home,navigation,layout,mount,menu,arrow,glyph};
})();

// Practice forms assembled for the 2027 format. These are mixed-source sets.
// https://apcentral.collegeboard.org/courses/ap-physics-1/exam
// https://apcentral.collegeboard.org/courses/ap-physics-1
// At 42 items the eight minimum whole-question counts already sum to 42.
// Both forms use 5, 8, 8, 5, 5, 3, 3, 5. Four fluid items recur across forms
// because six distinct items cover that unit in the current practice bank.
// Keep item order stable for saved exams. FRQs follow MR, TBR, ED, QQT.
const mockForms = [
  {
    id: 'A',
    mcq: [
      'WD-30', 'WP-1', 'BP-06', 'WT-3', 'WE-8', 'WS-6', 'APB-08',
      'WP-38', 'WP-21', 'WK-73', 'APB-07', 'GR-08', 'WD-9', 'APB-12',
      'APB-09', 'WS-17', 'WK-79', 'WP-42', 'WD-49', 'WE-37', 'WK-19',
      'BP-04', 'WE-3', 'WT-7', 'WD-29', 'WG-22', 'WK-32', 'WE-30',
      'APB-15', 'WP-33', 'WE-20', 'WC-29', 'WS-9', 'WT-13', 'WP-5',
      'WG-16', 'GR-05', 'WE-2', 'WK-17', 'APB-16', 'WD-42', 'WE-4'
    ],
    frq: ['WFP-11', 'WFE-7', 'WFS-4', 'WFE-25']
  },
  {
    id: 'B',
    mcq: [
      'WK-11', 'WK-12', 'WE-15', 'GR-06', 'WD-17', 'APB-06', 'APB-10',
      'WK-6', 'APB-15', 'WC-6', 'APB-13', 'WS-16', 'WE-7', 'WT-8',
      'BP-04', 'WP-41', 'WK-14', 'WC-16', 'WD-25', 'WE-18', 'WE-19',
      'WE-14', 'PB-08', 'GR-02', 'BP-06', 'WP-40', 'WE-39', 'WD-53',
      'APB-16', 'WT-15', 'WE-29', 'WP-36', 'APB-01', 'WS-24', 'GR-03',
      'WK-36', 'WD-51', 'BP-08', 'WP-34', 'BP-03', 'WT-16', 'WG-3'
    ],
    frq: ['WFP-9', 'WFT-1', 'WFC-4', 'WFS-1']
  }
];

// Independent review notes, shown only after the exam. Keep source transcripts
// and scans unchanged. Point allocations by part are for self-assessment.
const mockReviewNotes = {
  // Form A
  'WD-30': 'The tractor pulls forward on the trailer, and the trailer pulls back on the tractor. Newton’s third law gives these two forces equal magnitudes even when the masses differ.',
  'WP-1': 'The impulse needed to stop the first car has magnitude Ft = mv. At the same speed the heavier car starts with twice the momentum, so the same braking force must act for 2t.',
  'WT-3': 'The torque magnitude is rF sin θ. At the free end, r is greatest. Pushing perpendicular to the door also makes sin θ = 1, giving the largest torque.',
  'WE-8': 'Friction removes the car’s kinetic energy on dry pavement, so μmgd = ½mv². Doubling the speed quadruples the energy and the stopping distance to 4d.',
  'WS-6': 'The pendulum period 2π√(L/g) is independent of mass and stays T. The spring period 2π√(m/k) increases to √2 times T when the mass doubles.',
  'WP-38': 'The tension acts through the hole, so it exerts zero torque about that point. Angular momentum stays constant as the radius shrinks and the tangential speed rises.',
  'WP-21': 'The two momenta cancel both before and after the collision. Doubling each speed quadruples the total kinetic energy. A release of stored potential energy could supply the increase.',
  'WK-73': 'The velocity points up at P and down at Q. Subtracting the initial velocity from the final velocity gives a downward change. Average acceleration points in that same direction.',
  'WD-9': 'The hanging weight mg must accelerate both blocks. Adding the equations along the cord cancels tension and gives mg = (m + 3m)a, so a = g/4.',
  'WS-17': 'The particle moves fastest through equilibrium at 0, T/2 and T. It stops momentarily at T/4 and 3T/4. Kinetic energy peaks three times on the displayed interval and never goes negative.',
  'WK-79': 'The cars close the gap at 60 + 40 = 100 km/h. They meet after 150 km ÷ (100 km/h) = 1.5 h.',
  'WP-42': 'The velocity component parallel to the wall stays the same. The normal component reverses from v cos θ to −v cos θ. The ball and wall receive opposite impulses of magnitude 2mv cos θ.',
  'WD-49': 'At either terminal velocity the acceleration is zero. The total upward force balances the same weight in both cases.',
  'WE-37': 'The block starts and ends at rest. Friction must remove all the initial spring energy over distance x. Setting μMgx = ½kx² gives μ = kx/(2Mg).',
  'WK-19': 'As a light ball gains speed, upward air resistance increases. Its downward acceleration decreases, so the fall takes longer than a constant-g calculation predicts.',
  'WE-3': 'The ball’s speed stays constant as its velocity changes direction. Its kinetic energy stays constant too, so the net work equals ΔK = 0.',
  'WT-7': 'At tipping, the roof edge is the pivot. The plank’s center lies 2.5 − 2.0 = 0.50 m inside that edge. Balancing torques gives 100g(0.50 m) = 50gx, so x = 1.0 m.',
  'WD-29': 'Take upward as positive. The scale reads the normal force N. The downward acceleration gives N − mg = −m(1.0 m/s²), so N = 50(9.8 − 1.0) N = 440 N. The nearest choice is 450 N.',
  'WG-22': 'The spacecraft is still at P immediately after the brief forward thrust. Its tangential speed now exceeds the circular speed at that radius. It moves outward into an ellipse whose closest point to Earth is P.',
  'WK-32': 'From rest, distance fallen is proportional to elapsed time squared. At 2 s the total distance is 4h. Subtract the first second’s h to obtain 3h during the next second.',
  'WE-30': 'The area under the force–displacement graph equals the change in kinetic energy. The first three graphs each cover half the grid. The curved graph lies above the diagonal and encloses more area.',
  'WP-33': 'The vertical momenta cancel. The horizontal momenta add to 2m₀v₀ cos 60°. Dividing by the combined mass 2m₀ gives a final speed of v₀/2.',
  'WE-20': 'The block moves past the bottom, so it rises some distance. Friction converts part of the initial energy mgh into thermal energy. The turning height lies between zero and h and depends on the energy lost.',
  'WC-29': 'The radius is 4.0 m and f = 45/60 = 0.75 Hz. The wall provides the inward force N = m(2πf)²r. At the threshold of slipping, μₛN = mg, so μₛ = g/[(2πf)²r] ≈ 0.11.',
  'WS-9': 'In simple harmonic motion a = −ω²y. The most positive acceleration occurs at the most negative displacement, y = −5 cm at t = 1 s.',
  'WT-13': 'Balance torques about O. The rope acts at twice the distance of the weight, so its upward component is W/2. The pivot supplies the remaining W/2 upward and balances the rope’s leftward pull by pushing right.',
  'WP-5': 'Choose the 75 kg player’s direction as positive. The total momentum is 75(6) − 100(8) = −350 kg·m/s. Dividing by 175 kg gives a velocity of −2 m/s and a speed of 2 m/s.',
  'WG-16': 'Surface gravity is GM/R². Doubling the mass while keeping gravity fixed requires doubling the radius squared. The new radius is √2 times Earth’s radius.',
  'WE-2': 'At constant velocity the horizontal forces balance, so friction has magnitude F cos θ. Friction points opposite the displacement and does work −Fd cos θ.',
  'WK-17': 'The ball starts with zero vertical velocity. Falling 10 m takes √(2h/g) ≈ √2 s. The horizontal speed needed to cover 3 m in that time is about 3/√2 m/s.',
  'WD-42': 'Both surfaces oppose the lower block’s motion. The top interface supports W and can supply μW of friction. The floor supports 2W and can supply 2μW. Together they resist a pull of up to 3μW.',
  'WE-4': 'The bob’s vertical distance below the pivot decreases from L to L cos θ. Its height increases by L(1 − cos θ), so the gain in gravitational potential energy is mgL(1 − cos θ).',

  // Form B
  'WK-11': 'At 20 s the cars have the same speed. Compare the areas under their speed curves up to that instant. Y’s triangle has half the area of X’s rectangle, so Y is still behind X.',
  'WK-12': 'The cars start side by side and travel in the same direction. Equal areas under the curves mean they are side by side again at 40 s. Y is moving faster at that instant, so Y is passing X.',
  'WE-15': 'The horizontal velocity stays v₀ while the downward speed grows to gt. Adding the squared components gives K = ½m(v₀² + g²t²). The graph starts above zero with a horizontal tangent and curves upward.',
  'WD-17': 'Consider just the left half of the rope. The person pulls it outward with 100 N. To balance that force, the right half must pull it inward with 100 N. This internal force is the tension.',
  'WK-6': 'The same height and initial vertical velocity give the same time in the air. Horizontal distance is speed times flight time, so doubling the horizontal speed gives 2d.',
  'WC-6': 'At the lowest point the velocity is tangent to the road and points right. The car’s speed stays constant, so the acceleration points toward the center of curvature, directly upward.',
  'WS-16': 'The fall takes √(2h/g) ≈ 1.4 s. An elastic bounce returns the ball to its original height in another 1.4 s. This 2.8 s cycle is periodic. Between impacts the acceleration stays constant, unlike the restoring acceleration in simple harmonic motion.',
  'WE-7': 'During the skid μmgd = ½mv². Solving gives d = v²/(2μg). Doubling the mass doubles both the braking force and the initial energy, leaving the distance unchanged.',
  'WT-8': 'The uniform pole’s weight acts at the pivot. The fish’s lever arm is L/4, half the lever arm of either end mass. After canceling gL/2, torque balance gives 3.5 + m/2 = 5.0 with masses in kilograms. The fish has mass 3.0 kg.',
  'WP-41': 'The area under the force–time graph is the impulse. Each triangle contributes 1 N·s and the rectangle contributes 4 N·s. Divide the total 6 N·s by 2 kg to get a speed increase of 3 m/s.',
  'WK-14': 'Draw both velocity vectors with their tails together. The arrow from the tip of V₁ to the tip of V₂ points west and slightly north. This change in velocity sets the direction of the average acceleration.',
  'WC-16': 'The wheel center moves at constant velocity. The stone rotates about that center at constant angular speed, so its acceleration points toward the hub. At the bottom of the tire that direction is straight up.',
  'WD-25': 'Horizontal balance gives f = P cos θ, which is smaller than P. The upward component of the pull also supports part of the weight, so N = W − P sin θ is smaller than W.',
  'WE-18': 'At IV the ball is at rest 1 m above II. When half the total energy is potential energy, the ball is at half that height, 0.5 m above II. This is point III.',
  'WE-19': 'From a turning point to II the ball descends 1 m. Gravitational potential energy becomes kinetic energy, giving v = √(2gh) ≈ 4.43 m/s. The nearest choice is 4.5 m/s.',
  'WE-14': 'At each turning point the energy of oscillation is entirely potential. At equilibrium it is entirely kinetic. Both maxima equal the conserved energy and occur a quarter period apart.',
  'WP-40': 'With negligible external impulse, the total momentum stays Mv. The collision is elastic, so the total kinetic energy also keeps its initial value of ½Mv².',
  'WE-39': 'The object starts with kinetic energy mgH. By H/2 it has gained mgH/2 in potential energy, leaving half the initial kinetic energy.',
  'WD-53': 'All three blocks share acceleration a = F/(3m). Only static friction accelerates block 1 horizontally. Its required magnitude is ma = F/3. Setting the limiting force μₛmg equal to F/3 gives μₛ = F/(3mg).',
  'WT-15': 'The two torque balances give mℓ₁ = M₁ℓ₂ and M₂ℓ₁ = mℓ₂. Dividing the first equation by the second cancels both lever arms, leaving m/M₂ = M₁/m. Thus m = √(M₁M₂).',
  'WE-29': 'As m₂ drops by h it loses m₂gh of potential energy. The cord lifts m₁ by h, adding m₁gh. The net decrease is (m₂ − m₁)gh.',
  'WP-36': 'Both discs move right. Their momenta add to mv + 2m(v/2) = 2mv. The joined mass 3m moves at 2v/3, so its kinetic energy is ½(3m)(2v/3)² = 2mv²/3.',
  'WS-24': 'For a fixed length, T = 2π√(L/g) makes T² inversely proportional to g. Doubling the period reduces the gravitational acceleration to g/4.',
  'WK-36': 'With uniform acceleration the average speed is (0 + 20.0)/2 = 10.0 m/s. Over 15.0 s the car travels 150 m.',
  'WD-51': 'The acceleration is a = (6 − 4)g/(6 + 4) = 0.2g. The 4 kg cube accelerates upward, so T = 4(g + a) ≈ 47 N. The light string and ideal pulley give the same tension on both sides.',
  'WP-34': 'The masses are equal. Subtract X’s final velocity from the initial velocity to get Y’s velocity, (10 − 6 cos 53°, −6 sin 53°) ≈ (6.4, −4.8) m/s. That is 8 m/s at 37° below the original direction.',
  'WT-16': 'Take counterclockwise as positive. The downward force on the left gives 3FR. The two bottom forces add 2FR and 3FR. The top force gives −6FR. Their sum is 2FR.',
  'WG-3': 'Weight scales as GMm/R². Doubling both the planet’s mass and its radius multiplies weight by 2/2² = 1/2. The new weight is 400 N.',

  // Written responses
  'WFP-11': [
    '(a) 2 pts · Taking right as positive, the initial momentum is M(3v₀) + Mv₀ = 4Mv₀ to the right.',
    '(b) 2 pts · If the objects stick, 2M v = 4Mv₀, so both move right at 2v₀.',
    '(c) 3 pts · For the observed collision, M vₐ + M(2.5v₀) = 4Mv₀. Object A moves right at 1.5v₀.',
    '(d) 3 pts · Initial kinetic energy is 5Mv₀². Final kinetic energy is ½M[(1.5v₀)² + (2.5v₀)²] = 4.25Mv₀². The change is −0.75Mv₀², so the amount dissipated is positive 0.75Mv₀².'
  ].join('\n'),
  'WFE-7': [
    '(a) 3 pts · With zero potential energy at the bottom, U = mgh = 320 J, K = ½mv² = 180 J and E = 500 J.',
    '(b) 4 pts · Use distance fallen d in meters. Draw straight lines U = 320 − 4d and K = 180 + 4d in joules, with total energy horizontal at 500 J. Label all three. At d = 80 m, U = 0 and K = 500 J.',
    '(c) 5 pts · Substitute d = 5t². In joules, U = 320 − 20t² curves down and K = 180 + 20t² curves up. Both have zero slope initially. Label the curves and stop at impact, t = 4 s.'
  ].join('\n'),
  'WFS-4': [
    '(a) 4 pts · Use a ruler and known masses. Measure the unloaded length, then record the equilibrium extension Δx and weight mg for several loads. The slope of weight versus extension is k. A single ideal measurement also gives k = mg/Δx.',
    '(b) 2 pts · The frequency is f = √(k/m)/(2π) = √(500/2.0)/(2π) ≈ 2.5 Hz.',
    '(c) 4 pts · One valid design uses a balanced meterstick pivoted at its center. Draw the load hanging close to the pivot on one side and the scale pulling down farther out on the other. Begin with the load supported, then transfer its weight gradually. Keep the scale reading F below 25 N by shortening the load arm. Measure both arms with the stick level. Torque balance gives weight = F × (scale arm)/(load arm). Other safe, justified designs earn credit.'
  ].join('\n'),
  'WFE-25': [
    '(a) 2 pts · Use 55 = 25(3.0) + ½a(3.0)². The acceleration points left and has magnitude 4.44 m/s².',
    '(b) 1 pt · Draw the upward normal force, downward weight and leftward static friction on the crate.',
    '(c) 2 pts · The crate stays fixed relative to the bed. The largest static friction is μₛmg, so the minimum coefficient is 4.44/9.8 ≈ 0.45.',
    '(d) 2 pts · For the new setup, a = 25/10 = 2.5 m/s². The spring alone accelerates the crate. Its extension is ma/k = 900(2.5)/9200 ≈ 0.245 m.',
    '(e) 1 pt · Less. At constant velocity in equilibrium, the net horizontal force is zero. With no friction the spring must be relaxed.'
  ].join('\n'),
  'WFP-9': [
    '(a) 2 pts · With no friction along the arc, MgR = ½Mv². The incoming speed is √(2gR).',
    '(b) 3 pts · During the brief collision, horizontal momentum is conserved. Mv = 2Mu gives a shared speed u = √(2gR)/2.',
    '(c) 3 pts · Kinetic energy falls from MgR to ½(2M)u² = MgR/2. The internal energy of the blocks increases by MgR/2.',
    '(d) 2 pts · On the level track, the sliding friction has magnitude μ(2Mg). Over distance L the additional thermal energy is 2μMgL.'
  ].join('\n'),
  'WFT-1': [
    '(a) 4 pts · Draw four forces on the box. Weight acts down at its center, the floor pushes up at the base, kinetic friction acts left at the floor, and the rope pulls right at its attachment.',
    '(b) 3 pts · Vertical balance gives N = 100 N. At constant speed, the rope balances kinetic friction, so F = 0.4(100 N) = 40 N.',
    '(c) 5 pts · At impending tip the ground forces act through P. Weight gives a counterclockwise torque of 100 N × 0.50 m. For the horizontal pull, the moment arm is 5/3 m. Balance the opposing torques to obtain F′ = 50 N·m ÷ (5/3 m) = 30 N.'
  ].join('\n'),
  'WFC-4': [
    '(a) 2 pts · Time N complete revolutions. Divide the total distance 2πrN by the elapsed time. Multiple turns reduce the effect of reaction time.',
    '(b) 2 pts · The horizontal-cord model gives T = mv²/r = 0.200(3.7)²/0.500 = 5.476 N, or about 5.5 N.',
    '(c) 2 pts · State your denominator. Using the mean of the two values gives 100 × |5.8 − 5.476| ÷ 5.638 ≈ 5.7%. The scan uses a signed comparison with the measured value and rounds the prediction first.',
    '(d) 4 pts · Show weight downward and tension toward the tube, above horizontal. The vertical component balances weight. The inward component gives the centripetal force. Hence tan θ = gr/v², giving about 20° above horizontal. Using the measured tension instead with sin θ = mg/T gives a similar angle.'
  ].join('\n'),
  'WFS-1': [
    '(a) 2 pts · Draw weight straight down, cord tension up toward the pivot and the horizontal string force to the right.',
    '(b) 2 pts · Vertical equilibrium gives T cos 60° = mg, hence T = 2mg.',
    '(c) 3 pts · The bob falls L(1 − cos 60°) = L/2. Energy conservation gives v² = gL. At the bottom T − mg = mv²/L, so T = 2mg, the same load the cord already supported.',
    '(d) 1 pt · The motion is periodic. Its tangential restoring force is −mg sin θ, which is not proportional to the angular displacement over a 60° swing. Simple harmonic motion is a small-angle approximation here.'
  ].join('\n'),
};

// Exam tools are mounted only while a question is visible. The calculator
// lives outside the reader so that changing questions preserves its work.
const examTools=(()=>{
 const titles={calculator:'Calculator',reference:'Reference',notes:'Highlights & Notes',line:'Line Reader'};
 const paths={
  move:'M8 5h.1M12 5h.1M16 5h.1M8 10h.1M12 10h.1M16 10h.1M8 15h.1M12 15h.1M16 15h.1M8 20h.1M12 20h.1M16 20h.1',
  close:'M5 5l14 14M5 19L19 5',min:'M4 16h16',restore:'M4 5h16v14H4zM4 9h16',
  expand:'M4 14v6h6M20 10V4h-6M4 20l6-6M20 4l-6 6',
  shrink:'M10 20v-6H4M14 4v6h6M10 14l-6 6M14 10l6-6',
  left:'M3 9l12 12M4 16l4 4',right:'M21 9L9 21M20 16l-4 4',
  graph:'M3 3v18h18M6 14c5-12 8 10 15-9',
  science:'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 6h8M8 11h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2m3.8 0v3M8 18h.2m3.8 0h.2',
  note:'M4 3h16v12l-6 6H4zM14 21v-6h6M12 6v6M9 9h6',
  trash:'M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7M14 10v7',
  draw:'M4 14V4h10m-5 5H4M9 4v5m5 11H4v-3M17 4h3v3m0 4v3m0 3v3h-3',
  up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
 };
 const icon=(name,size=19)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="'+(name==='move'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
 const button=(id,title,symbol=id)=>'<button type="button" data-et="'+id+'" title="'+title+'" aria-label="'+title+'">'+icon(symbol)+'</button>';
 const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
 const focus=el=>el?.focus({preventScroll:true});
 const el=(name,cls)=>{const item=document.createElement(name);item.className=cls;return item};
 const cache=new Map();
 let context,session,portal,active='',line,palette,selection,highlightMode=false,panels={},guideY=0;
 const isOpen=name=>!!context&&(name==='line'?!!line:active===name);
 function mount(params){
  unmount();
  if(!params.content?.querySelector||!params.host?.append)return;
  if(session!==params.session){
   session=params.session;portal?.remove();portal=null;panels={};active='';guideY=0;cache.clear();
  }
  if(!portal){
   portal=el('div','et-portal');portal.lang='en';
   portal.addEventListener('keydown',e=>e.stopPropagation());
   portal.addEventListener('click',e=>e.stopPropagation());
  }
  if(!portal.isConnected)document.body.append(portal);
  portal.hidden=false;
  const controller=new AbortController(),{signal}=controller;
  context={...params,controller,signal};
  const {host,content,key}=context;
  host.classList.add('et-tools');
  context.storageKey='wlsa-ap1-exam-notes:'+key;
  let saved=cache.get(key);
  if(!saved)try{saved=JSON.parse(localStorage.getItem(context.storageKey))}catch{}
  context.notes=Array.isArray(saved?.marks)?saved:{marks:[],note:''};
  cache.set(key,context.notes);
  setupAnnotations();
  if(guideY)showLine();
  if(active){
   const panel=panels[active];
   if(active==='notes')renderNotes();
   panel.hidden=false;fit(panel);
  }
  window.addEventListener('resize',resized,{signal});
  window.visualViewport?.addEventListener('resize',resized,{signal});
  document.addEventListener('keydown',shortcut,{signal,capture:true});
  window.addEventListener('offline',()=>panels.calculator?.local(),{signal});
  window.addEventListener('online',()=>panels.calculator?.refresh(),{signal});
  context.onChange?.();
 }
 function unmount(){
  if(!context)return;
  context.controller.abort();
  context.observer?.disconnect();
  context.host.classList.remove('et-tools');
  dismissSelection();
  finishDrawing();
  line?.remove();line=null;
  portal.hidden=true;
  context=null;
  // Navigating to the next item remounts synchronously. Outside the exam
  // the practice reader must never match a hidden exam sheet or calculator.
  queueMicrotask(()=>{if(!context)portal?.remove()})
 }
 function shortcut(e){
  if(e.defaultPrevented||e.isComposing||e.repeat||document.querySelector('dialog[open],.mx-pop,[aria-modal="true"]:not([hidden])'))return;
  const k=e.key.toLowerCase();
  const cmd=e.ctrlKey&&!e.shiftKey&&!e.metaKey?(e.altKey?{c:'calculator',r:'reference'}:{h:'notes',l:'line'})[k]:null;
  if(cmd){
   e.preventDefault();e.stopImmediatePropagation();
   if(cmd==='notes'&&selection){focus(palette?.querySelector('button'));return}
   toggle(cmd);
  }else if(k==='escape'&&(selection||highlightMode||active||line)){
   e.preventDefault();e.stopImmediatePropagation();
   if(selection){dismissSelection();window.getSelection()?.removeAllRanges()}
   else if(highlightMode)finishDrawing();
   else if(active)toggle(active);
   else toggle('line')
  }
 }
 function toggle(name){
  if(!context||!Object.hasOwn(titles,name))return;
  if(name==='line'){
   if(line){line.remove();line=null;guideY=0}
   else{guideY=innerHeight/2;showLine();focus(line.querySelector('[data-et=move]'))}
   context.onChange?.();return;
  }
  if(name==='notes'&&selection){saveMark({edit:true});return}
  if(isOpen(name))closePanel();else openPanel(name);
 }
 function closePanel(){
  if(!active)return;
  const name=active;
  panels[name].hidden=true;active='';
  focus(document.querySelector('[data-exam-tool="'+name+'"]'));
  context.onChange?.();
 }
 function openPanel(name,autoFocus=true){
  finishDrawing();dismissSelection();
  if(active&&active!==name)panels[active].hidden=true;
  const panel=panels[name]??=makePanel(name);
  if(name==='notes')renderNotes();
  panel.hidden=false;active=name;
  minimize(panel,false);
  if(name==='calculator'&&!navigator.onLine)panel.local();
  if(autoFocus)focus(panel.querySelector('[role="tab"][aria-selected="true"],.pt-ref-scroll,.et-question-note'));
  context.onChange?.();
  return panel
 }
 function resized(){
  if(active)fit(panels[active]);
  if(line)positionLine(guideY);
  positionPalette()
 }
 function makePanel(name){
  const title=titles[name];
  const panel=el('section','et-panel et-'+name+(name==='reference'?' pt-reference':''));
  panel.setAttribute('role','dialog');panel.setAttribute('aria-label',title);
  panel.innerHTML='<div class="et-cap">'+button('move','Move '+title+' with arrow keys or drag')+
   (name==='calculator'?'<div class="et-modes" role="tablist" aria-label="Calculator mode">'+
    '<button role="tab" data-type="graph">'+icon('graph',16)+'Graphing</button>'+
    '<button role="tab" data-type="scientific">'+icon('science',16)+'Scientific</button></div>':'<h2>'+title+'</h2>')+
   '<span class="et-grab"></span>'+button('min','Minimize '+title)+button('expand','Expand '+title)+button('close','Close '+title)+'</div>'+
   '<div class="et-body"></div>'+button('left','Resize from left corner')+button('right','Resize from right corner');
  portal.append(panel);
  const body=panel.querySelector('.et-body');
  if(name==='calculator')calculator(panel,body);
  if(name==='reference'){
   body.classList.add('pt-ref-scroll');body.tabIndex=0;
   body.setAttribute('aria-label','Equations and tables');body.setAttribute('role','region');
   body.innerHTML='<div class="pt-ref-actions"><button data-refs="open">Expand All</button><button data-refs="close">Collapse All</button></div>'+PRACTICE_REFERENCE;
   body.addEventListener('click',e=>{
    if(e.target.dataset.refs)for(const group of body.querySelectorAll('details'))group.open=e.target.dataset.refs==='open'
   })
  }
  const cap=panel.querySelector('.et-cap');
  const control=id=>panel.querySelector('[data-et="'+id+'"]');
  control('close').onclick=closePanel;
  control('min').onclick=()=>minimize(panel,!panel.classList.contains('et-mini'));
  control('expand').onclick=()=>{
   minimize(panel,false);
   const big=panel.classList.toggle('et-expanded');
   control('expand').innerHTML=icon(big?'shrink':'expand');
   control('expand').title=big?'Restore size':'Expand '+title;
   control('expand').setAttribute('aria-label',control('expand').title);
   fit(panel)
  };
  for(const node of [cap,control('left'),control('right')]){
   const kind=node.dataset.et||'move',handle=control(kind);
   const adjust=(rect,dx,dy)=>{
    if(panel.classList.contains('et-expanded'))control('expand').click();
    fit(panel,rect,kind,dx,dy)
   };
   node.onpointerdown=e=>{
    if(e.button!==0||(e.target.closest('button')&&e.target.closest('button')!==handle))return;
    const rect=panel.getBoundingClientRect();
    panel.classList.add('et-drag');
    drag(e,node,(x,y)=>adjust(rect,x-e.clientX,y-e.clientY),()=>panel.classList.remove('et-drag'))
   };
   arrowKeys(handle,(x,y)=>adjust(panel.getBoundingClientRect(),x,y))
  }
  return panel
 }
 function arrowKeys(handle,adjust){
  handle.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const delta=e.shiftKey?36:8;
   adjust(e.key==='ArrowLeft'?-delta:e.key==='ArrowRight'?delta:0,e.key==='ArrowUp'?-delta:e.key==='ArrowDown'?delta:0)
  }
 }
 function drag(e,handle,update,finish=()=>{}){
  e.preventDefault();e.stopPropagation();handle.setPointerCapture(e.pointerId);
  const controller=new AbortController(),{signal}=controller;
  const stop=()=>{if(signal.aborted)return;controller.abort();finish()};
  context.signal.addEventListener('abort',stop,{signal,once:true});
  handle.addEventListener('pointermove',evt=>{if(evt.pointerId===e.pointerId)update(evt.clientX,evt.clientY)},{signal});
  handle.addEventListener('lostpointercapture',stop,{signal,once:true})
 }
 function minimize(panel,value){
  panel.classList.toggle('et-mini',value);
  const btn=panel.querySelector('[data-et=min]');
  btn.innerHTML=icon(value?'restore':'min');
  btn.title=(value?'Restore ':'Minimize ')+panel.getAttribute('aria-label');
  btn.setAttribute('aria-label',btn.title);
  fit(panel)
 }
 function fit(panel,rect=panel.getBoundingClientRect(),kind='move',dx=0,dy=0){
  if(panel.hidden||panel.classList.contains('et-expanded'))return;
  const vw=innerWidth,vh=window.visualViewport?.height||innerHeight,margin=8;
  const width=clamp(rect.width+(kind==='left'?-dx:kind==='right'?dx:0),Math.min(328,vw-16),
   (kind==='left'?rect.right:kind==='right'?vw-rect.left:vw-margin)-margin);
  const height=panel.classList.contains('et-mini')?rect.height:
    clamp(rect.height+(kind==='move'?0:dy),Math.min(220,vh-16),vh-(kind==='move'?margin:rect.top)-margin);
  const left=clamp(kind==='left'?rect.right-width:rect.left+(kind==='move'?dx:0),margin,vw-width-margin);
  const top=clamp(rect.top+(kind==='move'?dy:0),margin,vh-height-margin);
  panel.style.left=left+'px';panel.style.top=top+'px';
  panel.style.width=width+'px';
  if(!panel.classList.contains('et-mini'))panel.style.height=height+'px'
 }
 function calculator(panel,body){
  // No question or page URL is sent with a calculator request.
  const tabs=Array.from(panel.querySelectorAll('[data-type]'));
  body.innerHTML='<div class="et-screen"><div class="pt-local-calc" hidden></div></div>'+
    '<div class="et-engine"><span role="status"></span><button type="button"></button></div>';
  const screen=body.firstElementChild,local=screen.firstElementChild,status=body.querySelector('[role=status]'),swap=body.querySelector('.et-engine button');
  let mode='graph',online=location.protocol!=='file:'&&navigator.onLine;
  function select(type){
   mode=type;
   for(const tab of tabs){
    const shown=tab.dataset.type===type;
    tab.setAttribute('aria-selected',String(shown));tab.tabIndex=shown?0:-1
   }
   local.hidden=online;
   for(const frame of screen.querySelectorAll('iframe'))frame.hidden=!online||frame.dataset.mode!==type;
   status.textContent=online?'Desmos':'Built-in calculator';
   swap.textContent=online?'Use built-in instead':'Use Desmos';
   swap.hidden=location.protocol==='file:'||!navigator.onLine;
   if(!online){
    if(!local.childElementCount){
     practiceUI.calculatorTools(local);
     local.querySelector('.pt-modes').remove()
    }
    local.switchMode(type);
    return
   }
   if(screen.querySelector('iframe[data-mode="'+type+'"]'))return;
   const frame=document.createElement('iframe');
   frame.dataset.mode=type;frame.referrerPolicy='no-referrer';
   frame.title='Desmos '+(type==='graph'?'Graphing':'Scientific')+' Calculator';
   frame.src='https://www.desmos.com/testing/collegeboard/'+(type==='graph'?'graphing':'scientific')+'?lang=en';
   frame.addEventListener('error',()=>{if(type===mode)panel.local()},{once:true});
   screen.append(frame)
  }
  panel.local=()=>{online=false;select(mode)};
  panel.refresh=()=>select(mode);
  swap.onclick=()=>{online=!online;select(mode)};
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.type);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const target=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    focus(target);target.click()
   }
  }
  select(mode)
 }
 function showLine(){
  line=el('div','et-line');
  line.innerHTML='<span>'+button('move','Move line reader')+button('up','Move up')+button('down','Move down')+button('close','Close line reader')+'</span>';
  portal.append(line);positionLine(guideY);
  const move=line.querySelector('[data-et=move]');
  arrowKeys(move,(_,dy)=>positionLine(guideY+dy));
  line.onpointerdown=e=>{
   if(e.button!==0||e.target.closest('button')!==move&&e.target.closest('button'))return;
   const shift=e.clientY-guideY;drag(e,line,(_,y)=>positionLine(y-shift))
  };
  line.onclick=e=>{
   const cmd=e.target.closest('button')?.dataset.et;
   if(cmd==='up'||cmd==='down')positionLine(guideY+(cmd==='up'?-24:24));
   if(cmd==='close')toggle('line')
  }
 }
 function positionLine(y){
  guideY=clamp(y,38,innerHeight-36);line.style.top=guideY+'px'
 }

 // Address text by paragraph and character offset so reflow, zoom and
 // resizing a pane never invalidate a saved highlight. Keep MathML intact.
 const lineSelector='.pt-reading .pt-line,.pt-reading td,.pt-reading th,[data-exam-text]';
 const pictureSelector='.pt-scan,.et-annotatable';
 const colors=['yellow','blue','pink'];
 const lines=()=>[...context.content.querySelectorAll(lineSelector)].filter(x=>!x.querySelector(lineSelector));
 const pictures=()=>[...context.content.querySelectorAll(pictureSelector)];
 function parts(line){
  let position=0;
  const list=[];
  function visit(n){
   if(n.nodeType===3||n.localName==='math'){
    const start=position;position+=n.textContent.length;
    if(start!==position)list.push({node:n,start,end:position})
   }else for(const child of n.childNodes)visit(child)
  }
  visit(line);return list
 }
 function save(){
  try{localStorage.setItem(context.storageKey,JSON.stringify(context.notes))}
  catch{
   if(!context.warned){
    context.warned=true;
    const message=el('div','et-message');
    message.setAttribute('role','status');
    message.textContent='Storage unavailable. Keep this tab open to retain notes.';
    portal.append(message);setTimeout(()=>message.remove(),5000)
   }
  }
 }
 function textSelection(){
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed||!context.content.contains(sel.anchorNode)||!context.content.contains(sel.focusNode))return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  lines().forEach((line,i)=>{
   if(!range.intersectsNode(line))return;
   function offset(node,n,fallback){
    if(!line.contains(node))return fallback;
    const before=document.createRange();before.selectNodeContents(line);
    before.setEnd(node,n);return before.toString().length
   }
   const source=line.textContent;
   let a=offset(range.startContainer,range.startOffset,0),b=offset(range.endContainer,range.endOffset,source.length);
   for(const {node,start,end} of parts(line))if(node.localName==='math'&&start<b&&end>a){a=Math.min(a,start);b=Math.max(b,end)}
   const text=source.slice(a,b);
   if(text.trim())ranges.push({i,a,b,text})
  });
  if(!ranges.length)return;
  const index=context.notes.marks.findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>r.i===h.ranges[i].i&&r.a===h.ranges[i].a&&r.b===h.ranges[i].b));
  return {index,ranges,range}
 }
 function styleInk(node,h,index){
  node.className='et-ink';node.dataset.etMark=index;
  node.dataset.color=h.color;node.dataset.line=h.line;
  node.title=h.note||'Edit annotation'
 }
 function positionBox(node,{x,y,w,h}){
  node.style.left=x*100+'%';node.style.top=y*100+'%';
  node.style.width=w*100+'%';node.style.height=h*100+'%'
 }
 function restore(){
  const nodes=lines(),imgs=pictures(),groups=new Map();
  const parents=new Set();
  for(const mark of context.content.querySelectorAll('.et-ink')){
   if(mark.tagName==='MARK'){parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)}
   else mark.remove()
  }
  for(const p of parents)p.normalize();
  context.notes.marks.forEach((h,index)=>{
   if(h.box){
    const img=imgs[h.box.i];if(!img)return;
    const node=el('span','');styleInk(node,h,index);
    positionBox(node,h.box);img.append(node);return
   }
   for(const r of h.ranges){
    if(!groups.has(r.i))groups.set(r.i,[]);
    groups.get(r.i).push({...r,h,index})
   }
  });
  for(const [i,ranges] of groups){
   const line=nodes[i];if(!line)continue;
   const pieces=parts(line),source=line.textContent;
   for(const {a,b,text,h,index} of ranges.sort((r,s)=>s.a-r.a)){
    if(source.slice(a,b)!==text)continue;
    for(const {node,start,end} of pieces){
     if(a>=end||b<=start)continue;
     const mark=el('mark','');styleInk(mark,h,index);
     if(node.localName==='math'){node.before(mark);mark.append(node);continue}
     const lo=Math.max(0,a-start),hi=Math.min(b-start,node.length);
     if(lo>=hi)continue;
     const piece=node.splitText(lo);
     if(hi-lo<piece.length)piece.splitText(hi-lo);
     piece.before(mark);mark.append(piece)
    }
   }
  }
 }
 function dismissSelection(){
  palette?.remove();palette=null;selection=null
 }
 function positionPalette(){
  if(!selection||!palette)return;
  const anchor=selection.range||context.content.querySelector('[data-et-mark="'+selection.index+'"]');
  if(!anchor)return dismissSelection();
  const bounds=context.content.getBoundingClientRect();
  const rect=Array.from(anchor.getClientRects()).find(r=>r.bottom>bounds.top&&r.top<bounds.bottom&&r.width>0);
  palette.style.visibility=rect?'visible':'hidden';if(!rect)return;
  palette.style.left=clamp((rect.left+rect.right-palette.offsetWidth)/2,8,innerWidth-palette.offsetWidth-8)+'px';
  const top=rect.top-palette.offsetHeight-7;
  palette.style.top=clamp(top>8?top:rect.bottom+7,8,innerHeight-palette.offsetHeight-8)+'px'
 }
 function showPalette(target){
  dismissSelection();selection=target;
  const h=context.notes.marks[target.index];
  palette=el('div','et-palette');
  palette.setAttribute('role','toolbar');palette.setAttribute('aria-label','Highlights & Notes');
  palette.innerHTML=colors.map(c=>'<button type="button" data-color="'+c+'" aria-label="Highlight '+c+'" aria-pressed="'+(h?.color===c)+'" title="Highlight '+c+'"><span></span></button>').join('')+
   (h?.box?'':'<button type="button" data-et="underline" title="Underline" aria-label="Underline" aria-pressed="'+!!h?.line+'"><u>U</u></button>')+
   button('trash','Remove annotation')+button('note','Add or edit note');
  palette.querySelector('[data-et=trash]').disabled=!h;
  palette.onpointerdown=e=>e.preventDefault();
  palette.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const {color,et}=b.dataset;
   if(color)saveMark({color:h?.color===color&&!h.box?'none':color});
   else if(et==='note')saveMark({edit:true});
   else if(et==='underline')saveMark({line:!h?.line});
   else if(et==='trash')saveMark({remove:true})
  };
  portal.append(palette);positionPalette()
 }
 // When highlights overlap, keep the unselected parts of older marks.
 function subtract(ranges,cuts){
  for(const cut of cuts)ranges=ranges.flatMap(r=>{
   if(r.i!==cut.i||cut.b<=r.a||r.b<=cut.a)return [r];
   const keep=[];
   if(cut.a>r.a)keep.push({...r,b:cut.a,text:r.text.slice(0,cut.a-r.a)});
   if(cut.b<r.b)keep.push({...r,a:cut.b,text:r.text.slice(cut.b-r.a)});
   return keep
  });
  return ranges
 }
 function saveMark({color,line,edit,remove}){
  let {index,ranges}=selection;
  const marks=context.notes.marks;
  window.getSelection()?.removeAllRanges();dismissSelection();
  if(index===-1){
   for(const previous of marks)if(previous.ranges&&previous.note)ranges=subtract(ranges,previous.ranges);
   if(!ranges.length)return openPanel('notes');
   for(let i=marks.length-1;i>=0;i--){
    if(!marks[i].ranges)continue;
    marks[i].ranges=subtract(marks[i].ranges,ranges);
    if(!marks[i].ranges.length)marks.splice(i,1)
   }
   index=marks.push({ranges,color:line?'none':'yellow',line:false,note:''})-1
  }
  const h=marks[index];if(!h)return;
  if(color)h.color=color;
  if(line!==undefined)h.line=line;
  if(remove||!edit&&h.color==='none'&&!h.line&&!h.note)marks.splice(index,1);
  save();restore();
  if(edit){
   const panel=openPanel('notes',false);
   focus(panel.querySelector('[data-index="'+index+'"] textarea'));
   panel.querySelector('[data-index="'+index+'"]')?.scrollIntoView({block:'nearest'})
  }else if(active==='notes')renderNotes()
 }
 function renderNotes(){
  const body=panels.notes.querySelector('.et-body');
  body.innerHTML='<label>Question notes<textarea class="et-question-note" maxlength="4000" rows="3" placeholder="Write a note for this question."></textarea></label>'+
   '<p>Select words in the question to highlight, underline or annotate them.</p>';
  const note=body.querySelector('textarea');
  note.value=context.notes.note;
  note.oninput=()=>{context.notes.note=note.value;save()};
  if(pictures().length){
   const draw=el('button','et-draw');draw.type='button';
   draw.innerHTML=icon('draw')+'Highlight an image';
   draw.onclick=beginDrawing;body.append(draw)
  }
  context.notes.marks.forEach((h,index)=>{
   const card=el('article','et-card');
   card.dataset.index=index;
   card.innerHTML='<div><button class="et-quote" title="Go to highlight"><span></span></button>'+button('trash','Remove annotation')+'</div>'+
     '<textarea aria-label="Note on highlight" rows="2" maxlength="4000" placeholder="Add a note"></textarea>';
   const quote=card.querySelector('.et-quote'),span=quote.querySelector('span');
   span.dataset.color=h.color;span.dataset.line=h.line;
   span.textContent=h.box?'Image '+(h.box.i+1):h.ranges.map(r=>r.text).join(' ').slice(0,320);
   quote.onclick=()=>{
    const mark=context.content.querySelector('[data-et-mark="'+index+'"]');
    if(!mark)return;
    closePanel();mark.scrollIntoView({block:'center',inline:'nearest'});
    showPalette({index})
   };
   const textarea=card.querySelector('textarea');
   textarea.value=h.note;
   textarea.oninput=()=>{
    h.note=textarea.value;save();
    for(const m of context.content.querySelectorAll('[data-et-mark="'+index+'"]'))m.title=h.note||'Edit annotation'
   };
   const trash=card.querySelector('[data-et=trash]');
   trash.onclick=()=>{
    if(h.note&&!card.querySelector('.et-confirm')){
     const confirm=el('div','et-confirm');confirm.innerHTML='Delete note and highlight?<button>Cancel</button><button>Delete</button>';
     card.append(confirm);confirm.firstElementChild.onclick=()=>{confirm.remove();focus(trash)};
     confirm.lastElementChild.onclick=()=>{selection={index};saveMark({remove:true})};
     focus(confirm.firstElementChild)
    }else if(!h.note){selection={index};saveMark({remove:true})}
   };
   body.append(card)
  });
  const status=el('p','');status.textContent=context.warned?'Storage unavailable. Keep this tab open.':'Notes save automatically in this browser.';
  body.append(status)
 }
 function finishDrawing(){
  if(!highlightMode)return;
  context.content.classList.remove('et-drawing');highlightMode.remove();highlightMode=false
 }
 function beginDrawing(){
  closePanel();dismissSelection();
  highlightMode=el('div','et-message');
  highlightMode.innerHTML='Drag across part of an image to highlight it. <button type="button">Cancel</button>';
  highlightMode.querySelector('button').onclick=finishDrawing;
  context.content.classList.add('et-drawing');portal.append(highlightMode)
 }
 function drawBox(e,figure){
  const rect=figure.getBoundingClientRect();
  const startX=clamp((e.clientX-rect.left)/rect.width,0,1),startY=clamp((e.clientY-rect.top)/rect.height,0,1);
  const box={i:pictures().indexOf(figure),x:startX,y:startY,w:0,h:0};
  const ghost=el('span','et-ink');ghost.dataset.color='yellow';figure.append(ghost);
  const mounted=context;
  drag(e,figure,(x,y)=>{
   const endX=clamp((x-rect.left)/rect.width,0,1),endY=clamp((y-rect.top)/rect.height,0,1);
   box.x=Math.min(startX,endX);box.y=Math.min(startY,endY);
   box.w=Math.abs(endX-startX);box.h=Math.abs(endY-startY);positionBox(ghost,box)
  },()=>{
   ghost.remove();if(mounted.signal.aborted||!highlightMode)return;
   if(box.w*rect.width<5||box.h*rect.height<5)return;
   const index=context.notes.marks.push({box,color:'yellow',note:''})-1;
   finishDrawing();save();restore();showPalette({index})
  })
 }
 function setupAnnotations(){
  const {content,signal}=context;
  // Some local imports supply one or more image regions instead of text.
  for(const img of content.querySelectorAll('img.mx-scan')){
   if(img.closest(pictureSelector))continue;
   const box=el('span','et-annotatable');
   img.before(box);box.append(img)
  }
  restore();
  // Reapply answer highlights when the eliminator refreshes just the choices.
  context.observer=new MutationObserver(records=>{
   if(records.some(record=>Array.from(record.addedNodes).some(n=>n.nodeType===1&&
    (n.matches('.pt-reading,.pt-picks')||n.querySelector('.pt-reading')))))restore()
  });
  context.observer.observe(content,{childList:true,subtree:true});
  let held=false,annotationGesture=false,firstClick;
  function check(){
   if(held||highlightMode||signal.aborted||palette?.contains(document.activeElement))return;
   const target=textSelection();
   if(target)showPalette(target);else if(selection?.range)dismissSelection()
  }
  document.addEventListener('selectionchange',check,{signal});
  document.addEventListener('pointerdown',e=>{
   annotationGesture=false;
   if(e.target.closest('.et-palette,[data-exam-tool=notes]'))return;
   dismissSelection();held=content.contains(e.target);
   const figure=e.target.closest(pictureSelector);
   if(held&&highlightMode&&figure&&e.button===0){
    annotationGesture=true;
    drawBox(e,figure)
   }
  },{signal,capture:true});
  document.addEventListener('pointerup',()=>{
   if(!held)return;
   const sel=window.getSelection();
   if(sel&&!sel.isCollapsed&&content.contains(sel.anchorNode))annotationGesture=true;
   held=false;requestAnimationFrame(check)
  },{capture:true,signal});
  document.addEventListener('pointercancel',()=>{held=false},{signal});
  content.addEventListener('click',e=>{
   const option=e.target.closest('[data-option]');
   // Keyboard activation and restoring an earlier answer do not select text.
   if(!e.detail&&!highlightMode&&e.target.matches('[data-option],[data-strike]'))return;
   // A drag can generate a click on the answer button after pointer capture
   // ends and drawing mode closes. Never turn that gesture into an answer.
   const target=e.target.closest('[data-et-mark]');
   if(annotationGesture||highlightMode||target||textSelection()){
    e.preventDefault();e.stopImmediatePropagation();
    // On a double-click the browser selects the word only after the first
    // click already changed the answer. Restore it through the exam controls.
    if(e.detail===2&&option&&option===firstClick?.option&&textSelection()){
     (firstClick.answer||option).click();
     firstClick.strike?.click()
    }
    firstClick=null;
    if(target&&!annotationGesture&&!highlightMode&&window.getSelection()?.isCollapsed)showPalette({index:Number(target.dataset.etMark)})
   }else{
    firstClick=e.detail===1&&option?{
     option,answer:content.querySelector('[data-option][aria-checked=true]'),
     strike:option.parentNode.querySelector('[data-strike][aria-pressed=true]')
    }:null
   }
  },{capture:true,signal});
  document.addEventListener('scroll',positionPalette,{capture:true,signal,passive:true})
 }
 return {mount,unmount,isOpen,toggle}
})();

// Timed, hybrid AP Physics 1 simulation. A section's deadline, not a ticking
// counter, is authoritative even across reloads and background tab throttling.
const mockExam=(()=>{
 const tr=trLevel, P=practiceUI.exam, bank=new Map(PRACTICE.map(q=>[q.id,q]));
 const liveKey='wlsa-physics.mock.active.v1', historyKey='wlsa-physics.mock.results.v1';
 const labels=['Section I: Multiple Choice','Section II: Free Response'];
 const types=['Mathematical Routines','Translation Between Representations','Experimental Design and Analysis','Qualitative/Quantitative Translation'];
 const durations=[85,95], weights=[10,12,10,8], gap=10*60*1000;
 const sections=['mcq','frq'];
 const formatDate=ts=>new Date(ts).toLocaleString(isEnglish?'en-US':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clock=ms=>{const n=Math.max(0,Math.ceil(ms/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
 let forms=[...mockForms], storageOK=true, interval, mounted=false, review=null;
 let demo=null, stored=null, initialHelp=false;
 let selected='A', mode='both',strict=true, a, log, inTest=false, navOpen=false;
 function read(k,fallback){
  try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}
 }
 function write(k,val){
  try{localStorage.setItem(k,JSON.stringify(val))}
  catch{if(storageOK){storageOK=false;flash(tr('Storage unavailable. Keep this page open.','浏览器无法保存，请保持页面打开。'))}}
 }
 a=read(liveKey,null);log=read(historyKey,[]);
 const persist=()=>{if(!a?.preview)write(liveKey,a)};
 const grading=()=>!!review;
 const testing=()=>inTest;
 const title=f=>f.id==='Mix'?tr('Unit bank · Random','单元题库 · 随机组卷'):f.local?tr('Unit bank','分单元题库')+' '+f.id:tr('Form ','模拟卷 ')+f.id;
 const uses=(s,i)=>s.mode==='both'||s.mode===sections[i];
 const local=q=>q?.local===true;
 function addLibrary(){
  // The optional unit index is provided only by a library-enabled server or
  // a packaged deployment. The standalone edition works without this script.
  const library=window.AP1_UNIT_BANK||window.AP1_LOCAL;
  if(!Array.isArray(library?.items))return;
  for(const q of library.items){
   if(!/^[\w-]+$/.test(q.id)||bank.has(q.id))continue;
   bank.set(q.id,{...q,local:true,choices:q.kind==='MCQ'?'ABCD':'',ref:String(q.unit)});
  }
  for(const form of library.forms||[]){
   if(!/^[A-Z]\d?$/.test(form.id)||form.mcq.length!==42||form.frq.length!==4)continue;
   if(form.mcq.every(k=>bank.get(k)?.kind==='MCQ')&&form.frq.every(k=>bank.get(k)?.kind==='FRQ'))forms.push({...form,local:true})
  }
 }
 addLibrary();
 // Keep the IDs in an attempt, so even a random paper survives a reload.
 function mixedForm(){
  const pool=[...bank.values()].filter(local), used=new Set(),units=new Set();
  const draw=(list,n)=>{
   const picked=[];
   while(list.length&&picked.length<n){
    const [q]=list.splice(Math.floor(Math.random()*list.length),1);
    if(used.has(q.fingerprint))continue;
    used.add(q.fingerprint);picked.push(q.id)
   }
   return picked
  };
  const mcq=[5,8,8,5,5,3,3,5].flatMap((n,i)=>draw(pool.filter(q=>q.kind==='MCQ'&&q.unit===i+1),n));
  for(let i=mcq.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[mcq[i],mcq[j]]=[mcq[j],mcq[i]]
  }
  const frq=['MR','TBR','ED','QQT'].map((type,i)=>{
   const [id]=draw(pool.filter(q=>q.kind==='FRQ'&&q.type===type&&q.points===weights[i]&&!units.has(q.unit)),1);
   units.add(bank.get(id)?.unit);return id
  });
  return {id:'Mix',mcq,frq,local:true}
 }
 if(forms.some(f=>f.local))forms.push({id:'Mix',local:true});

 const ready=s=>[...s.mcq,...s.frq].every(e=>bank.has(e.id));
 const items=()=>a[sections[a.section]];
 const current=()=>items()[a.index];
 const left=()=>a.preview?0:a.paused??Math.max(0,a.until-Date.now());
 function jump(hash){
  history.replaceState(null,'','#mock'+hash);render()
 }
 function initSection(section){
  a.section=section;a.stage='question';a.index=0;a.hidden=false;a.alerted=false;
  a.until=Date.now()+durations[section]*60000;delete a.paused;
  persist()
 }
 function preview(){
  if(!demo){
   const make=id=>({id,answer:'',flag:false,removed:[],elimination:true});
   demo={id:'Sample',preview:true,name:guest.trim()||'Student',uid:'preview',section:0,index:0,mode:'both',stage:'question',
    mcq:['WE-18','WP-1','GR-06','WD-30','WK-11','WS-6','APB-08','WP-38','WP-21','WK-73','APB-07','GR-08','WD-9','APB-12','APB-09'].map(make),
    frq:mockForms[0].frq.map(make),strict:false,until:Infinity};
  }
  if(!a?.preview)stored=a;
  a=demo;
 }
 function start(){
  const f=selected==='Mix'?mixedForm():forms.find(x=>x.id===selected);if(!f||a)return;
  if(f.mcq.length!==42||f.frq.some(k=>!k))return flash(tr('Choose a fixed form.','请改选固定试卷。'));
  const entries=ids=>ids.map(id=>({id,answer:'',flag:false,removed:[],elimination:true}));
  a={id:f.id,uid:Date.now().toString(36),local:!!f.local,at:Date.now(),mode,strict,mcq:entries(f.mcq),frq:entries(f.frq),name:($('#exam-name')?.value.trim()||'Student').slice(0,42)};
  initSection(mode==='frq'?1:0);initialHelp=true;
  if(location.hash==='#mock/exam')redraw();else location.hash='mock/exam'
 }
 function finish(at){
  a.finished=at;a.stage='results';
  for(const e of a.mcq)e.correct=e.answer===bank.get(e.id)?.key;
  const id=a.uid;
  log=[a,...log.filter(x=>x.uid!==id)].slice(0,30);
  write(historyKey,log);a=null;persist();
  return id
 }
 function endSection(at=Date.now()){
  if(a.section===0&&a.mode==='both'){
   a.stage='break';a.until=at+gap;a.hidden=false;delete a.paused;persist();return ''
  }
  return finish(at)
 }
 // Breaking out of a tab never buys extra time. Section II waits until
 // "Resume Testing", as it does after the scheduled break on test day.
 function reconcile(){
  if(!a||a.preview||!ready(a)||a.paused!=null||a.until>Date.now())return '';
  if(a.stage==='break'||a.stage==='ready'){
   if(a.stage!=='ready'){a.stage='ready';persist()}
   return ''
  }
  const id=endSection(a.until);if(!id&&a.until<=Date.now()){a.stage='ready';persist()}
  return id
 }
 const score=s=>s.mcq.filter(x=>x.correct).length;
 const total=s=>{
  if(!uses(s,1))return score(s)+' / 42';
  if(s.frq.some(e=>e.points==null))return tr('FRQ self-check','FRQ 待自评');
  const earned=s.frq.reduce((sum,e)=>sum+e.points,0);
  return s.mode==='both'?Math.round(50*(score(s)/42+earned/40)*10)/10+'%':earned+' / 40'
 };
 function historyList(){
  if(!log.length)return '';
  return `<h2 class="mock-sub">${tr('Past attempts','模考记录')}</h2><div class="mx-history">${log.map(s=>`<a href="#mock/results/${escape(s.uid)}"><strong>${escape(title(s))}</strong><span>${s.mode==='both'?tr('Full exam','全卷'):s.mode.toUpperCase()}</span><time>${formatDate(s.finished)}</time><b>${total(s)}</b>${ic('ChevronRight',16)}</a>`).join('')}</div>`
 }
 function hub(){
  const f=forms.find(x=>x.id===selected)||forms[0];
  const modes=[['both',tr('Full exam','完整模考')],['mcq',tr('Multiple choice','只做选择题')],['frq',tr('Free response','只做简答题')]];
  const minutes=mode==='both'?180:mode==='mcq'?85:95;
  const resume=a&&ready(a);
  const status=a&&(a.stage==='break'||a.stage==='ready'?tr('Break','中场休息'):labels[a.section]+' · '+(a.index+1)+' / '+items().length);
  return `<div class="mock-hub">
    <div class="course-title"><h1>${tr('Mock exam','模拟考试')}</h1><a href="#guide">${tr('Exam guide','考试指南')+' 2027'}${ic('ChevronRight',17)}</a></div>
    ${a?`<section class="mx-config"><h2>${escape(title(a))}</h2><p>${status}</p><p>${!resume?tr('Reopen the version with the same question bank to continue.','请在含有这套题库的版本中继续。'):a.paused!=null?tr('Paused','已暂停'):a.stage==='ready'?tr('Ready for Section II','可以开始第二部分'):tr('Time remaining','剩余时间')+' <b data-mx-time>'+clock(left())+'</b>'}</p><div class="mx-launch">${resume?`<a class="course-btn" href="#mock/exam">${tr('Resume','继续考试')}${campus.arrow}</a>`:''}<button class="mx-plain" data-mx="discard">${tr('Discard attempt','放弃本次')}</button></div></section>`:`<section class="mx-config">
     <div class="mx-pick"><div class="mx-modes">${modes.map(([k,v])=>`<button data-mx="mode" data-value="${k}" aria-pressed="${mode===k}">${v}</button>`).join('')}</div>
      <label class="mx-select">${tr('Test','试卷')}<select id="exam-form">${forms.map(x=>`<option value="${x.id}" ${x===f?'selected':''}>${title(x)}</option>`).join('')}</select></label></div>
     <div class="mx-config-body">
      <div class="mx-schedule">
       <h2>AP Physics 1 <span>${minutes} ${tr('min','分钟')}</span></h2>
       ${mode!=='frq'?`<div class="mx-part"><b>I</b><div><strong>${tr('Multiple choice','选择题')}</strong><small>${tr('42 questions · Answer on screen','42 道单选题 · 屏幕作答')}</small></div><span>85 min</span></div>`:''}
       ${mode==='both'?`<div class="mx-gap"><i></i>${tr('Break','中场休息')}<span>10 min</span></div>`:''}
       ${mode!=='mcq'?`<div class="mx-part"><b>II</b><div><strong>${tr('Free response','简答题')}</strong><small>${tr('4 questions · Write on paper','4 道大题 · 屏幕读题，纸笔作答')}</small></div><span>95 min</span></div>`:''}
       ${mode!=='mcq'?`<button class="mx-print" data-mx="booklet">${ic('Printer',16)}${tr('Print answer booklet','打印答题纸')}</button>`:''}
      </div>
      <div class="mx-settings">
       <label>${tr('Name on screen','屏幕显示名')}<input id="exam-name" maxlength="42" placeholder="Student" autocomplete="off" value="${escape(guest)}"></label>
       <label class="mx-toggle"><input type="checkbox" id="exam-strict" ${strict?'checked':''}>${tr('Exam timing','正式计时')}</label>
       <small id="timing-hint">${timingHint()}</small>
       <button data-mx="start" class="course-btn">${tr('Start exam','开始考试')}${campus.arrow}</button>
       <a class="mx-try" href="#mock/preview">${ic('Play',14)}${tr('Test preview · 15 questions','界面预览 · 15 题不限时')}</a>
      </div></div>
    </section>
    <p class="mx-source">${f.local?tr('Unit bank · Unofficial practice.','单元题库组卷，非官方整卷。'):tr('Workbook questions and supplemental items · Unofficial practice.','历年题与补充题混编，非官方整卷。')} ${tr('Saved in this browser.','记录仅保存在当前浏览器。')}</p>`}
    ${historyList()}
   </div>`
 }
 let guest='';
 function timingHint(){
  return strict?tr('Auto-submit when time ends. No pause or early finish.','到时自动交卷，不能暂停或提前交卷。'):tr('You can pause, skip the break and finish early.','可暂停、提前交卷和跳过休息。')
 }
 function top(){
  const tool=(name,label)=>`<button type="button" data-exam-tool="${name}" aria-expanded="false" aria-label="${label}">${P.icons[name]}<span>${label}</span></button>`;
  return `<div class="pt-top">
    <div class="pt-section-info"><h1>Section ${a.section?'II':'I'}</h1>
     <button data-mx="directions" class="csa-directions-trigger" aria-expanded="false">Directions${P.caret}</button></div>
    <div class="pt-clock"><span role="timer" data-mx-time>${clock(left())}</span><button data-mx="hide">Hide</button></div>
    <div class="pt-battery" aria-hidden="true"></div>
    <div class="pt-tools">${tool('notes','Highlights & Notes')}${tool('calculator','Calculator')}${tool('reference','Reference')}
     <div class="bb-more"><button class="bb-more-trigger" data-mx="more" aria-label="More" aria-expanded="false">${P.icons.more}<span>More</span></button></div>
    </div>
   </div>`
 }
 function legend(popup){
  return `<div class="bb-legend">${popup?'<span>'+P.pin(19)+'Current</span>':''}<span><i class="bb-legend-unanswered"></i>${a.section?'Not viewed':'Unanswered'}</span><span><i class="bb-legend-flag"></i>For Review</span></div>`
 }
 function grid(popup=false){
  const html=items().map((e,i)=>{
   const here=popup&&i===a.index,answered=a.section?e.seen:!!e.answer;
   const caption=a.section?answered?'viewed':'not viewed':answered?'answered':'unanswered';
   return `<button class="bb-square ${answered?'is-answered':'is-unanswered'}${here?' is-current':''}${e.flag?' is-marked':''}" data-mx="go" data-value="${i}" aria-label="Question ${i+1}, ${caption}${e.flag?', marked for review':''}" ${here?'aria-current="step"':''}>${here?P.pin(18):''}<span class="bb-square-number">${i+1}</span>${e.flag?'<span class="bb-corner-flag"></span>':''}</button>`
  }).join('');
  return '<div class="bb-question-grid">'+html+'</div>'
 }
 function bottom(check=false){
  const p=a.index+1+' of '+items().length;
  return `<div class="pt-bottom ${check?'pt-check-footer':''}"><span class="pt-exit">${escape(a.name)}</span>
   ${check?'':`<div class="pt-nav-anchor"><button class="pt-navigator bb-nav-toggle" aria-haspopup="dialog" aria-expanded="false" data-mx="nav">
    <svg viewBox="5 5 14 14" class="bb-nav-toggle-arrow" width="16" height="16" aria-hidden="true"><path d="m6 14 6-6 6 6-1.5 1.5-4.5-4.4-4.5 4.4z"/></svg>
    <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${p}</span></span></span></button></div>`}
   <div class="pt-actions">${a.index||check?'<button class="btn blue" data-mx="back">Back</button>':''}
    ${check?a.preview?'<button class="btn blue" data-mx="advance">'+(a.section?'End Preview':'Next')+'</button>':a.strict?'<button class="btn blue" data-mx="go" data-value="0">Review</button>':'<button class="btn blue" data-mx="submit">Submit</button>':'<button class="btn blue" data-mx="next">Next</button>'}
   </div></div>`
 }
 function check(){
  return `<section class="bb-section-review">
   <div class="bb-review-intro"><h1>Check Your Work</h1><p>Select a question number to review your work.${a.strict?' This section ends when time runs out.':''}</p></div>
   <div class="bb-review-card"><div class="bb-review-card-header"><h2>Section ${a.section?"II":"I"} Questions</h2>${legend(false)}</div><div class="bb-review-grid">${grid()}</div></div>
  </section>`
 }
 function scans(paths,desc){
  return (paths||[]).map((src,i)=>`<img class="mx-scan" src="/local-exam-library/${src.split('/').map(encodeURIComponent).join('/')}" alt="${desc} · ${i+1}">`).join('')
 }
 function contextOf(q){
  if(!local(q))return P.reading(q,'context');
  if(!q.sharedCount)return '';
  const material=scans(q.stem.slice(0,q.sharedCount),'Source material');
  const width=Math.max(205,Number(q.diagramWidth)||640);
  return '<div class="pt-reading">'+P.figure(material,q.diagram?'style="--size:'+width+'px;--aspect:1"':'')+'</div>'
 }
 function stem(q){
  return local(q)?'<div class="pt-reading mx-scans">'+scans(q.stem.slice(q.sharedCount||0),'Question')+'</div>':P.reading(q,'stem')+P.workbookNote(q)
 }
 function choices(q,e,graded){
  if(!local(q))return P.choices(q,{...e,graded});
  return `<div class="pt-picks"><div class="pt-options-row" role="radiogroup" aria-label="Select one answer">${[...q.choices].map(k=>{
   const out=e.removed.includes(k)&&!graded;
   return `<div class="pt-choice ${out?'pt-removed':''}"><button data-option="${k}" role="radio" aria-checked="${e.answer===k}" ${graded?'disabled':''} class="${graded?(q.key===k?'right':e.answer===k?'wrong':''):''}"><span class="pt-letter">${k}</span><span class="pt-reading">${scans(q.options[k],k)}</span></button>
    ${e.elimination&&!graded?`<button data-strike="${k}" aria-pressed="${out}" aria-label="${out?'Restore':'Eliminate'} option ${k}">${out?'Undo':'<span>'+k+'</span>'}</button>`:''}</div>`
  }).join('')}</div></div>`
 }

 function question(){
  const e=current(),q=bank.get(e.id),free=a.section===1;
  if(!e.seen){e.seen=true;persist()}
  const context=contextOf(q);
  const zoomScan=local(q)?'<button data-mx="scan" class="mx-zoom-scan" aria-label="Enlarge question" title="Enlarge question">'+ic('Search',17)+'</button>':'';
  const mark=`<button data-mx="flag" class="pt-star" aria-pressed="${e.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>Mark for Review</span></button>`;
  return `<div class="pt-grid ${context?'':'pt-single'} ${free?'mx-free':''}">
    ${context?`<div class="pt-doc" role="region" tabindex="0" aria-label="Question information"><article class="pt-sheet">${context}</article></div>
     <div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`:''}
    <div class="pt-controls" role="region" tabindex="0" aria-label="Question ${a.index+1}">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}${zoomScan}
       ${free?'':`<button class="pt-eliminate" data-mx="eliminate" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${e.elimination}"><span>ABC</span></button>`}
      </div>
      ${free?'<p class="mx-paper">Write your response to question '+(a.index+1)+' in your free-response booklet.</p>':''}
      <div class="pt-prompt pt-sheet">${stem(q)}</div>${free?'':choices(q,e,false)}
     </div>
    </div>
   </div>`
 }
 function exam(){
  if(a.stage==='break'||a.stage==='ready')return `<div class="pt-work mx-break" lang="en"><section><h1>Take a Break</h1>
    <p>Remaining Break Time</p><b data-mx-time>${clock(left())}</b>
    <p>Section I is complete. Have your free-response booklet and calculator ready for Section II.</p>
    <button class="btn" data-mx="resume" ${a.stage==='break'&&a.strict?'disabled':''}>${a.stage==='break'&&!a.strict?'Skip Break':'Resume Testing'}</button>
    </section><div>${escape(a.name)}</div></div>`;
  if(a.paused!=null)return `<div class="pt-work mx-break" lang="en"><section><h1>Test Paused</h1><p>${labels[a.section]}</p><b>${clock(left())}</b><button class="btn" data-mx="resume">Resume Testing</button></section></div>`;
  return `<div class="pt-work mx-work" lang="en">${top()}<div class="mx-preview">${a.preview?'THIS IS A TEST PREVIEW':'THIS IS A MOCK EXAM'}</div>${a.stage==='check'?check():question()}${bottom(a.stage==='check')}<div id="exam-tool-host"></div></div>`
 }
 function results(s){
  if(!ready(s))return `<div class="mock-hub"><a href="#mock">← ${tr('Mock exam','模拟考试')}</a><p>${tr('Reopen the version with the same bank to review.','请在含有这套题库的版本中复盘。')}</p></div>`;
  const mc=uses(s,0),fr=uses(s,1),earned=s.frq.reduce((sum,e)=>sum+(e.points||0),0);
  return `<div class="mock-hub">
   <div class="course-title"><h1>${tr('Exam results','模考结果')}</h1><a href="#mock">${tr('All exams','全部模考')+' →'}</a></div>
   <section class="mx-outcome"><div><h2>${escape(title(s))}</h2><small>${formatDate(s.finished)}</small></div>
    ${mc?`<div>MCQ <b>${score(s)} / 42</b></div>`:''}
    ${fr?`<div>FRQ <b>${s.frq.some(e=>e.points==null)?s.frq.filter(e=>e.points!=null).length+' / 4 '+tr('checked','已自评'):earned+' / 40'}</b></div>`:''}
    ${mc&&fr?`<div>${tr('Weighted score','加权成绩')}<b>${total(s)}</b></div>`:''}
   </section>
   ${sections.map((k,i)=>!uses(s,i)?'':`<section class="mx-out-grid"><h2>${labels[i]}</h2>
    <div class="mx-stats">${i?tr('Compare your paper with the guide and record your points.','请对照评分说明，给纸上答案打分。'):tr('Correct','答对')+' '+score(s)+'　'+tr('Incorrect','答错')+' '+s.mcq.filter(e=>!e.correct&&e.answer).length+'　'+tr('Skipped','未答')+' '+s.mcq.filter(e=>!e.answer).length}</div>
    <div class="mx-tiles ${k}">${s[k].map((e,j)=>`<a href="#mock/review/${s.uid}/${i}/${j}" class="${i?'mx-fr-tile':e.correct?'good':e.answer?'miss':''}" aria-label="${i?types[j]:'Question '+(j+1)+(!e.answer?', skipped':e.correct?', correct':', incorrect')}">${j+1}${i?`<span>${types[j]}</span><strong>${e.points??'—'} / ${weights[j]}</strong>`:''}${e.flag?'<i class="bb-corner-flag"></i>':''}</a>`).join('')}</div></section>`).join('')}
   <div class="mx-launch">${mc&&score(s)<42?`<a class="course-btn" href="#mock/review/${s.uid}/0/${s.mcq.findIndex(e=>!e.correct)}">${tr('Review mistakes','查看错题')}${campus.arrow}</a>`:''}
   <a class="course-btn secondary" href="#mock">${tr('Another exam','再做一套')}</a></div>
   ${mc&&fr?`<p class="mx-source">${tr('Practice score only. MCQ and FRQ each count for 50%.','选择题和简答题各占 50%，仅供练习参考。')}</p>`:''}
   </div>`
 }
 function source(q){
  if(local(q))return escape(q.source)+' · Q'+Number(q.number)+' · p. '+Number(q.page);
  if(q.src==='wb')return 'Practice Book · '+escape(q.label||'p. '+q.page)+' · '+q.id;
  return escape(practiceUI.sourceName(q))+' · '+q.id
 }
 function reviewItem(s,i,j){
  review={s,i,j};
  const e=s[sections[i]][j],q=bank.get(e.id),note=mockReviewNotes[q.id];
  const link=n=>'#mock/review/'+s.uid+'/'+i+'/'+n;
  const guide=local(q)?scans(q.guide,'Scoring guide'):P.explanation(q,e);
  return `<div class="mx-review" lang="en">
   <div class="mx-crumb"><a href="#mock/results/${s.uid}">← Results</a> / ${labels[i]} / Question ${j+1}</div>
   <div class="mx-reading">
    <article class="pt-sheet">${contextOf(q)}${stem(q)}${i?'':choices(q,e,true)}</article>
    <section class="mx-guidance">
     ${i?`<h2>${types[j]}</h2><label>Your points <select id="mx-marks"><option value="">—</option>${Array.from({length:weights[j]+1},(_,n)=>`<option ${e.points===n?'selected':''}>${n}</option>`).join('')}</select> / ${weights[j]}</label>`:`<h2>${e.answer?e.correct?'Correct':'Incorrect':'Unanswered'}</h2><p>Your answer <b>${escape(e.answer||'—')}</b>　 Correct answer <b>${q.key}</b></p>`}
     <div class="mx-meta">${source(q)}</div>${local(q)?'<button class="course-btn secondary" data-mx="scan">Enlarge scan</button>':''}
     ${note?`<p class="mx-explanation">${escape(note)}</p><details><summary>${i?'Original scoring guide':'Workbook solution · option labels may differ'}</summary>${guide}</details>`:guide}
     ${i?'<small>Use the mock point scale. The source guide may use different totals.</small>':''}
    </section>
   </div><div class="mx-launch">${j?`<a class="course-btn secondary" href="${link(j-1)}">Back</a>`:''}<a class="course-btn" href="${j<s[sections[i]].length-1?link(j+1):'#mock/results/'+s.uid}">${j<s[sections[i]].length-1?'Next':'Results'}${campus.arrow}</a></div></div>`
 }
 function view(){
  const ended=reconcile();
  if(route[1]==='preview')preview();
  if(ended&&route[1]==='exam'){route=['mock','results',ended];history.replaceState(null,'','#'+route.join('/'))}
  inTest=['exam','preview'].includes(route[1])&&!!a&&ready(a);
  if(inTest)return exam();
  const s=log.find(x=>x.uid===route[2]);
  if(s&&route[1]==='results')return results(s);
  if(s&&route[1]==='review'){
   const i=+route[3],j=+route[4];
   if(ready(s)&&sections[i]&&uses(s,i)&&s[sections[i]][j]&&Number.isInteger(j))return reviewItem(s,i,j);
   return results(s)
  }
  return hub()
 }
 function redraw(){render(true)}
 function toolStatus(){
  $$('[data-exam-tool]').forEach(node=>node.setAttribute('aria-expanded',String(examTools.isOpen(node.dataset.examTool))))
 }
 function mount(){
  if(!document.body||!a||!ready(a))return;
  if(inTest&&$('.mx-work')){
   const host=$('#exam-tool-host');
   P.showBattery();
   examTools.mount({key:a.uid+'-'+a.section+'-'+a.index,session:a.uid,content:$('.mx-work .pt-grid')||$('.bb-section-review'),host,onChange:toolStatus});
   mounted=true;toolStatus();
   if(initialHelp){initialHelp=false;togglePop('directions')}
  }
  if(!review&&$('[data-mx-time]')){
   updateClock();interval=window.setInterval(tick,300)
  }
 }
 function unmount(){
  if(interval){window.clearInterval(interval);interval=null}
  if(mounted){examTools.unmount();mounted=false}
  if(a?.preview&&(page!=='mock'||route[1]!=='preview')){a=stored;stored=null}
  inTest=false;review=null;navOpen=false
 }
 function updateClock(){
  const node=$('[data-mx-time]');if(!node||!a)return;
  const ms=left(),urgent=!a.preview&&ms<=300000&&a.stage!=='break',hide=a.hidden&&!urgent&&inTest;
  const text=hide?'—:——':clock(ms);
  if(node.textContent!==text)node.textContent=text;
  const b=$('[data-mx="hide"]');
  if(b){
   node.classList.toggle('mx-warn',urgent);
   b.disabled=urgent;b.hidden=urgent;b.textContent=hide?'Show':'Hide';b.setAttribute('aria-pressed',String(hide));
   if(urgent&&!a.alerted){a.alerted=true;persist();flash('5 minutes remaining')}
  }
 }
 function tick(){
  if(!a)return;
  const before=a.stage,ended=reconcile();
  if(ended||before!==a.stage){
   if(ended)jump('/results/'+ended);else redraw();
   return
  }
  updateClock()
 }
 function setQuestion(i){
  if(!Number.isInteger(i)||i<0||i>=items().length)return;
  a.index=i;a.stage='question';persist();redraw();root.focus({preventScroll:true})
 }
 function goCheck(){a.stage='check';persist();redraw();$('.bb-review-intro h1')?.setAttribute('tabindex','-1');$('.bb-review-intro h1')?.focus()}
 function forward(){if(a.stage==='check'){if(a.preview)commands.advance();else if(!a.strict)ask('submit');return}if(a.index===items().length-1)goCheck();else setQuestion(a.index+1)}
 function back(){setQuestion(a.stage==='check'?a.index:a.index-1)}
 function closeMenus(){
  $$('.mx-pop').forEach(el=>el.remove());
  $$('[data-mx][aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
  navOpen=false
 }
 function togglePop(key){
  const b=$('[data-mx="'+key+'"]');if(!b)return;
  const opened=b.getAttribute('aria-expanded')==='true';closeMenus();if(opened)return;
  b.setAttribute('aria-expanded','true');
  let html;
  if(key==='nav'){
   navOpen=true;
   html=`<section class="mx-pop bb-nav-popover" role="dialog" aria-label="Question navigation"><div class="bb-nav-heading"><strong>Section ${a.section?"II":"I"} Questions</strong><button data-mx="closepop" aria-label="Close">${ic('X',22)}</button></div>
    ${legend(true)}${grid(true)}<button class="bb-go-review" data-mx="check">Go to Review Page</button></section>`
  }else if(key==='more'){
   html=`<div class="mx-pop mx-more" role="menu">
    <button data-exam-tool="line" role="menuitem">${examTools.isOpen('line')?'Hide ':''}Line Reader</button>
    <button data-mx="keys" role="menuitem">Keyboard Shortcuts</button>
    <button data-mx="full" role="menuitem">${document.fullscreenElement?'Exit Full Screen':'Full Screen'}</button>
    ${a.preview?'<button data-mx="endPreview" role="menuitem">Exit Preview</button>':(!a.strict?'<button data-mx="pause" role="menuitem">Pause Test</button>':'')+'<button data-mx="exit" role="menuitem">Save and Exit</button>'}</div>`
  }else{
   html=`<div class="mx-pop mx-directions" role="dialog" aria-label="Directions">
    <div><strong>${a.preview?'This untimed preview lets you explore the controls. It contains fewer questions than a full exam.':'This is a timed AP Physics 1 practice exam. Your responses are saved on this device.'}</strong>
    <h2>Physics 1</h2><p>${a.section?'Section II contains four free-response questions. Write all answers in your paper booklet. Show your reasoning and include units when appropriate.':'In the 2027 format, Section I has 42 multiple-choice questions and lasts 85 minutes. Choose the best of four answers for each question.'}</p>
    <p>Unless stated otherwise, you may use <i>g</i> = 10 m/s² in your calculations.</p>
    <p>You may use a calculator, a ruler and a straightedge. Select Reference to open the physics equations.</p>
    <p>You can revisit any question in this section.${a.preview?'':' At five minutes remaining, the clock will turn red. When the timer reaches zero, this section will close automatically.'}</p></div>
    <button class="btn" data-mx="closepop">Close</button></div>`
  }
  b.insertAdjacentHTML('afterend',html);
  const pop=b.nextElementSibling;pop.querySelector('[aria-current=step],button[role=menuitem],.btn')?.focus({preventScroll:true});
  if(navOpen)pop.querySelector('[aria-current=step]')?.scrollIntoView({block:'nearest'})
 }
 function modal(body){
  if(dlg.open)dlg.close();
  dlg.classList.add('exam-modal');
  dlg.setAttribute('aria-label','Mock exam');
  dlg.innerHTML=body;
  dlg.addEventListener('close',()=>{dlg.classList.remove('exam-modal');dlg.setAttribute('aria-label',searchLabel)},{once:true});
  dlg.showModal()
 }
 function ask(action){
  closeMenus();
  const miss=items().filter(x=>!x.answer).length;
  const [headline,desc,yes]={
   discard:[tr('Discard this attempt?','放弃本次考试？'),tr('Your answers for this attempt will be removed.','本次作答将清除，历史记录不受影响。'),tr('Discard','放弃本次')],
   exit:['Save and Exit?',a.strict?'The timer will keep running while you are away.':'The timer will pause until you resume.','Save and Exit'],
   submit:[a.section||a.mode!=='both'?'Submit your exam?':'Finish Section I?',(!a.section&&miss?'You have '+miss+' unanswered question'+(miss===1?'':'s')+'. ':'')+'You won’t be able to change your answers in this section.','Submit']
  }[action];
  modal(`<h2>${headline}</h2><p>${desc}</p><div><button class="btn quiet" data-mx="close">${action==='discard'?tr('Cancel','取消'):'Cancel'}</button><button class="btn blue" data-mx="confirm-${action}">${yes}</button></div>`)
 }
 function booklet(){
  const sheet=document.createElement('div');sheet.id='mx-book';
  sheet.innerHTML=types.map((type,i)=>`<section><h2>AP Physics 1 · ${escape(selected)}</h2><h3>Question ${i+1}　${type}　/ ${weights[i]} pt</h3><div></div></section>`).join('');
  document.body.append(sheet);
  window.addEventListener('afterprint',()=>sheet.remove(),{once:true});window.print()
 }
 function changeOption(letter,strike){
  if(a.stage!=='question'||a.section)return;
  const e=current(),q=bank.get(e.id);
  if(!q.choices.includes(letter))return;
  const removed=new Set(e.removed);
  if(strike){
   if(!e.elimination)return;
   if(removed.has(letter))removed.delete(letter);else{removed.add(letter);if(e.answer===letter)e.answer=''}
  }else{
   removed.delete(letter);e.answer=e.answer===letter?'':letter
  }
  e.removed=[...removed];persist();
  // Don't replace the reading nodes. They can contain highlights and selections.
  for(const option of $$('.mx-work [data-option]')){
   const k=option.dataset.option,off=removed.has(k);
   option.setAttribute('aria-checked',String(e.answer===k));option.parentNode.classList.toggle('pt-removed',off);
   const b=option.parentNode.querySelector('[data-strike]');
   if(b&&b.getAttribute('aria-pressed')!==String(off)){
    b.setAttribute('aria-pressed',String(off));b.setAttribute('aria-label',(off?'Restore':'Eliminate')+' option '+k);
    b.innerHTML=off?'Undo':'<span>'+k+'</span>'
   }
  }
 }
 function elimination(){
  if(a.section||a.stage!=='question')return;
  const e=current();e.elimination=!e.elimination;persist();
  const btn=$('[data-mx="eliminate"]');btn.setAttribute('aria-pressed',String(e.elimination));
  const template=document.createElement('template');
  template.innerHTML=choices(bank.get(e.id),e,false);
  for(const option of $$('.mx-work [data-option]')){
   option.parentNode.querySelector('[data-strike]')?.remove();
   if(e.elimination)option.after(template.content.querySelector('[data-strike="'+option.dataset.option+'"]'))
  }
 }
 function flag(){
  if(a.stage!=='question')return;
  const e=current();e.flag=!e.flag;persist();
  $('[data-mx="flag"]').setAttribute('aria-pressed',String(e.flag))
 }
 function hide(){if(a.preview||left()>300000){a.hidden=!a.hidden;persist();updateClock()}}
 function pause(){a.paused=left();persist()}
 function keys(){
  closeMenus();
  modal(`<h2>Keyboard Shortcuts</h2><dl>${Object.entries({'A – D':'Select answer','Ctrl + Alt + B / X':'Back / Next','Ctrl + Alt + G':'Question menu','Ctrl + Alt + V':'Mark for review','Ctrl + Alt + T':'Show / hide timer','Ctrl + Alt + O':'Answer elimination','Ctrl + Alt + 1–4':'Eliminate choice','Ctrl + Alt + C / R':'Calculator / Reference','Ctrl + H / L':'Notes / Line reader'}).map(([k,v])=>'<dt>'+v+'</dt><dd>'+k+'</dd>').join('')}</dl><div><button class="btn blue" data-mx="close">Close</button></div>`)
 }
 function scanView(){
  const entry=review?review.s[sections[review.i]][review.j]:current(),q=bank.get(entry.id);
  const choices=Object.entries(q.options).map(([letter,imgs])=>'<div class="scan-line"><b>'+letter+'</b><div>'+scans(imgs,letter)+'</div></div>').join('');
  modal('<div class="scan-view"><div>'+scans(q.stem,'Question')+choices+(review?scans(q.guide,'Scoring guide'):'')+'</div></div>'+
    '<div class="scan-actions"><button class="btn quiet" data-mx="smaller" aria-label="Zoom out">−</button><button class="btn quiet" data-mx="bigger" aria-label="Zoom in">+</button><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function resizeScan(factor){
  const inner=$('.scan-view>div');
  inner.style.width=Math.min(1500,Math.max(300,inner.offsetWidth*factor))+'px'
 }
 function zoom(button){
  const fig=button.closest('figure');if(!fig)return;
  const copy=fig.cloneNode(true);copy.querySelector('[data-act=zoom]')?.remove();
  modal('<div class="mx-large pt-sheet">'+copy.outerHTML+'</div><div><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function syncDeadline(){
  if(!a||a.preview||a.paused!=null||a.stage==='ready'||left()>0||!ready(a))return false;
  tick();return true
 }
 const commands={
  endPreview:()=>{demo=null;jump('')},
  advance:()=>{if(!a.preview)return;if(a.section)return commands.endPreview();a.section=1;a.index=0;a.stage='question';redraw()},
  scan:scanView,smaller:()=>resizeScan(.8),bigger:()=>resizeScan(1.25),
  mode:v=>{mode=v;redraw()},start,booklet,hide,flag,eliminate:elimination,go:v=>setQuestion(Number(v)),
  check:goCheck,next:forward,back,nav:()=>togglePop('nav'),more:()=>togglePop('more'),directions:()=>togglePop('directions'),
  closepop:()=>{const trigger=$('[data-mx][aria-expanded=true]');closeMenus();trigger?.focus()},
  close:()=>dlg.close(),discard:()=>ask('discard'),exit:()=>ask('exit'),submit:()=>ask('submit'),keys,
  'confirm-discard':()=>{a=null;persist();jump('')},
  'confirm-exit':()=>{if(!a.strict)pause();jump('')},
  'confirm-submit':()=>{const id=endSection();if(id)jump('/results/'+id);else redraw()},
  pause:()=>{if(!a.strict){pause();redraw()}},
  resume:()=>{
   if(a.paused!=null){a.until=Date.now()+a.paused;delete a.paused;persist()}
   else if(a.stage==='ready'||a.stage==='break'&&!a.strict)initSection(1);
   redraw()
  },
  full:async()=>{
   closeMenus();
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch{flash('Full screen is unavailable in this browser.')}
  }
 };
 document.addEventListener('input',e=>{
  if(e.target.id==='exam-name')guest=e.target.value;
 });
 document.addEventListener('change',e=>{
  const f=e.target;
  if(f.id==='exam-strict'){strict=f.checked;$('#timing-hint').textContent=timingHint()}
  if(f.id==='exam-form'){selected=f.value;redraw()}
  if(f.id==='mx-marks'&&review){
   const e=review.s.frq[review.j];
   e.points=f.value!==''?+f.value:null;write(historyKey,log)
  }
 });
 document.addEventListener('pointerdown',e=>{
  if(inTest&&!e.target.closest('.mx-pop,[data-mx="nav"],[data-mx="more"],[data-mx="directions"]'))closeMenus()
 });
 document.addEventListener('click',e=>{
  if(page!=='mock')return;
  const b=e.target.closest?.('button');if(!b||b.disabled||syncDeadline())return;
  const d=b.dataset;
  if(d.scale!==undefined)return P.changeScale(b);
  if(d.act==='zoom')return zoom(b);
  if(d.mx&&Object.hasOwn(commands,d.mx))return commands[d.mx](d.value);
  if(!mounted)return;
  if(d.examTool){closeMenus();examTools.toggle(d.examTool);toolStatus();return}
  if(d.option||d.strike)changeOption(d.option||d.strike,!!d.strike)
 });
 document.addEventListener('keydown',e=>{
  if(!mounted||dlg.open||e.defaultPrevented||e.isComposing||e.repeat||e.target.closest?.('input,select,textarea,[contenteditable],.et-tools,.et-portal'))return;
  if(syncDeadline())return;
  if(e.key==='Escape'&&$('.mx-pop')){commands.closepop();return}
  const k=e.key.toLowerCase();
  if(e.ctrlKey&&e.altKey){
   const fn=({b:back,x:forward,g:commands.nav,v:flag,t:hide,o:elimination})[k];
   if(fn){e.preventDefault();fn()}
   else if(/^[1-4]$/.test(k)){e.preventDefault();changeOption('ABCD'[+k-1],true)}
   return
  }
  if(e.ctrlKey||e.altKey||e.metaKey||$('.mx-pop'))return;
  if(/^[abcd]$/.test(k)){e.preventDefault();changeOption(k.toUpperCase(),false)}
  if(e.target.hasAttribute?.('data-option')&&k.startsWith('arrow')){
   const os=$$('.mx-work [data-option]'),i=os.indexOf(e.target);
   const o=os[(i+(['arrowright','arrowdown'].includes(k)?1:-1)+os.length)%os.length];
   e.preventDefault();o.focus();if(o.getAttribute('aria-checked')!=='true')changeOption(o.dataset.option,false)
  }
 });
 document.addEventListener('visibilitychange',()=>{if(inTest&&!document.hidden)tick()});
 window.addEventListener('storage',e=>{
  if(e.key===historyKey)log=read(historyKey,[]);
  if(e.key===liveKey){if(a?.preview){stored=read(liveKey,null);return}a=read(liveKey,null);if(page==='mock'&&!review)redraw()}
 });
 return {view,mount,unmount,testing}
})();

const idx=DB.map(x=>({x,key:norm(name(x)+' '+(x.en||'')+' '+(x.ref||'')+' unit '+unit(x).n),body:norm([kind[x.id[0]],x.idea,x.use,x.ask,x.note,x.math,x.id,LESSONS[x.id]?.hook,lessons.keywords(x),TOPIC_NAMES[x.ref],aliases[x.ref],searchTerms(x.ref)].filter(Boolean).join(' '))}));
function search(term){
 let s=norm(term),hits=idx.filter(i=>i.key.includes(s)||i.body.includes(s)).sort((a,b)=>Number(b.key.includes(s))-Number(a.key.includes(s)));
 $('#results').innerHTML=s?`<small>${hits.length?'Found '+hits.length+' results':'No results. Try “pendulum” or “energy”.'}</small>${hits.map(({x})=>`<a href="#${x.id}" class="result">${tag(unit(x))}<strong>${name(x)}</strong><small>${kind[x.id[0]]} ${x.ref||''}</small></a>`).join('')}`:`<small>Popular searches</small><div class="actions">${['Projectile motion','Free-body diagram','mechanical energy','Impulse','Rotational inertia','Simple harmonic motion','Buoyancy','Newton’s second law'].map(t=>`<button class="btn quiet" data-term="${t}">${t}</button>`).join('')}</div>`
}
function openSearch(){
 dlg.innerHTML=`<div class="searchline">${ic('Search',21)}<input type="search" aria-label="Search terms" id="term" placeholder="Search topics, models or topic numbers" autocomplete="off"><button data-do="close" aria-label="Close search">${ic('X',20)}</button></div><div id="results"></div>`;dlg.showModal();$('#term').focus();search('')
}
document.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 let b=e.target.closest('a,button');if(!b)return;
 if(b.tagName==='A'){if(dlg.open)dlg.close();if(b.hash&&b.hash===location.hash){e.preventDefault();render()}return}
 let d=b.dataset;
 if(d.do==='menu')campus.menu()
 if(d.do==='search')openSearch();
 if(d.do==='print')window.print();
 if(d.do==='close')dlg.close();
 if(d.do==='language')switchLanguage();
 if(d.term){$('#term').value=d.term;search(d.term);$('#term').focus()}
 if(d.view){state.view=d.view;save();campus.layout(d.view);$$('[data-view]').forEach(a=>a.setAttribute('aria-pressed',a===b))}
 if(d.save){
  let yes=toggle('saved',d.save);if(page==='saved')render(true);else b.outerHTML=mark(id(d.save),b.classList.contains('btn'));flash(yes?'Bookmark added':'Bookmark removed')
 }
 if(d.done){let yes=toggle('done',d.done);b.outerHTML=lessons.mastery(id(d.done));document.querySelector('[data-done]').focus({preventScroll:true});flash(yes?'Topic mastered':'Returned to review')}
});
document.addEventListener('input',e=>{if(e.target.id==='term')search(e.target.value)});
document.addEventListener('keydown',e=>{
 if(!mockExam.testing()&&!$('.pt-work')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)openSearch();else $('#term')?.focus()}
 if(dlg.open&&e.key==='Enter'&&e.target.id==='term'&&$('.result')){e.preventDefault();$('.result').click()}
 if(e.key==='Escape'&&$('.course-rail.open'))campus.menu()
});
let notOpen=[];
window.addEventListener('beforeprint',()=>{notOpen=$$('details:not([open])');notOpen.forEach(t=>t.open=true)});
window.addEventListener('afterprint',()=>notOpen.forEach(t=>t.open=false));
window.addEventListener('hashchange',()=>render());
render();

})();}else{(()=>{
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

'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=$('main'),dlg=$('dialog');
const searchLabel=dlg.getAttribute?.('aria-label')||'Site search';
const {topics:T,models:M}=BANK;
const release=typeof embedded==='undefined'?document.documentElement?.dataset?.release:'';
const labels=['运动学','力与平动动力学','功、能量与功率','线动量','力矩与转动动力学','转动系统的能量与动量','振动','流体'];
const titles=['Kinematics','Force and Translational Dynamics','Work, Energy, and Power','Linear Momentum','Torque and Rotational Dynamics','Energy and Momentum of Rotating Systems','Oscillations','Fluids'];
const U=labels.map((name,i)=>({name,en:isEnglish?'':titles[i],id:'u'+(i+1),n:i+1,weight:i===1||i===2?'18%–23%':i===5||i===6?'5%–8%':'10%–15%',topics:T.filter(t=>+t.ref[0]===i+1)}));
const groups={MR:['数学推导','Mathematical Routines','从物理定律出发，列出约束，消去中间量，最后检查单位和极限。'],TBR:['表征转换','Translation Between Representations','用斜率、面积、方向或端点，把图像、语言和方程联系起来。'],ED:['实验设计与分析','Experimental Design and Analysis','说明改变什么、怎样测、怎样减小不确定度。解释拟合线斜率或截距的含义。'],QQT:['定性与定量分析','Qualitative/Quantitative Translation','先用物理语言预测，再用代数推导。说明结果中的哪一项支持或修正了预测。']};
const nav={home:'复习总览',concepts:'核心概念',models:'重点模型',practice:'专项练习',mock:'Mock Exam',formulas:'公式速查'},kind={t:'考点',m:'模型',u:'单元'};
const DB=[...U,...T,...M],id=k=>DB.find(t=>t.id===k),unit=x=>U[+(x.n||x.ref[0])-1],topic=x=>T.find(t=>t.ref===x.ref),name=x=>x.name||topic(x).name+' · '+x.type;
const wm='Henry Huang · WLSA Shanghai Academy',students=`<span class="studentByline" lang="en">Student Collaborators: <span>Kenneth Yao</span>, <span>Silas Hao</span>, <span>Victor Dong</span></span>`,stamp=`<span class="wm">${wm}${students}</span>`,official='https://apcentral.collegeboard.org/courses/ap-physics-1',pdf='https://apcentral.collegeboard.org/media/pdf/ap-physics-1-';
const img=s=>typeof embedded==='undefined'?'art/'+s:embedded['art/'+s],download=typeof embedded==='undefined'?`<a download="AP_Physics_1_2027.zip" href="AP_Physics_1_2027.zip?v=${release||'2'}">下载离线版</a>`:'';
const ic=(s,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[s]}</svg>`;
const btn=(h,label,icon='',c='blue')=>`<a class="btn ${c}" href="#${h}">${icon?ic(icon):''}${label}</a>`;
const print=`<button class="btn quiet print" data-do="print">${ic('Printer')}打印</button>`;
const state={done:[],saved:[],last:'',view:'grid'},key='hh-physics-27-v2';
let temporary=false;try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{temporary=true}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary=true}}
function toggle(k,x){let set=new Set(state[k]);set.has(x)?set.delete(x):set.add(x);state[k]=[...set];save();return set.has(x)}
const done=x=>state.done.includes(x.id),count=u=>u.topics.filter(done).length;
let page,route,toastClock;
function flash(msg){let e=$('#toast');e.textContent=msg;e.hidden=false;e.className='show';clearTimeout(toastClock);toastClock=setTimeout(()=>e.className='',1600)}
function mark(x,full=false){let y=state.saved.includes(x.id);return `<button class="mark ${full?'btn quiet':''} ${y?'filled':''}" data-save="${x.id}" aria-pressed="${y}" aria-label="${y?'取消收藏':'收藏'}${name(x)}">${ic('Bookmark',19)}${full?(y?'已收藏':'收藏'):''}</button>`}
const tag=u=>`<span class="tag c${u.n}">UNIT ${u.n}</span>`;
function frame(){
 const active=({t:'concepts',u:'concepts',m:'models'})[id(page)?.id[0]]||page;
 $('header').innerHTML=campus.navigation(active);
 $('footer').innerHTML=`<div><b>${wm} · V3.0</b>${students}<p>${temporary?'浏览器存储不可用，进度仅在本次访问中保留。':'复习进度、收藏和答题记录仅保存在当前浏览器。'}</p></div><div class="links"><a href="#guide">考试指南</a><a href="#guide/sources">考纲来源</a><a href="#practice/wrong">错题本</a><a href="#ai">AI study</a>${download}</div>`
}
function home(){return campus.home()}
const heading=(h,p,act='')=>`<div class="heading"><div><h1>${h}</h1><p>${p}</p></div><div>${act}${stamp}</div></div>`;
const crumb=arr=>`<div class="crumb"><a href="#home">复习总览</a>${arr.map(([url,label])=>ic('ChevronRight',14)+(url?`<a href="#${url}">${label}</a>`:label)).join('')}${stamp}</div>`;
const eq=t=>`<div class="equations">${t.math.split(';</math>').join('').split(';<math').map((m,j)=>'<span>'+(j?'<math':'')+m+'</span>').join('')}</div>`;
const per=(arr,x)=>arr.filter(t=>unit(t)===unit(x)),rel=(arr,x)=>per(arr,x).sort((a,b)=>Number(b.ref===x.ref)-Number(a.ref===x.ref));
const demo=x=>['m1','m4','m7','m10','m13','m16','m19','m22','m25'].includes(x.id);
function tabs(items,active,fn){return `<div class="tabs">${Object.entries(items).map(([k,t])=>`<a class="${k==active?'on':''}" href="#${fn(k)}">${t}</a>`).join('')}</div>`}
function row(t){
 return `<div class="row paper"><a href="#${t.id}">${t.id[0]==='t'?'<b>'+t.ref+'</b>':tag(unit(t))}<div><strong>${name(t)}</strong><small>${t.en||kind[t.id[0]]+' · '+t.ref}</small></div>${done(t)?ic('CircleCheck'):''}</a>${mark(t)}</div>`
}
function formula(t){return `<article class="formula"><div class="line"><a href="#${t.id}"><b>${t.ref}</b>　${t.name}</a>${mark(t)}</div>${eq(t)}<p>${t.idea}</p><details><summary>用法与易错点</summary><p>${t.use}</p><p>${t.note}</p></details></article>`}
function list(){
 if(page!=='formulas')return lessons.index();
 const sel=route[1]||'all';
 const act=`<div class="actions">${print}<a class="btn blue" href="${pdf}equations-sheet.pdf" target="_blank" rel="noopener">${ic('FileText')}官方公式表</a></div>`;
 return heading(nav[page],'按单元速查物理关系和使用条件。点击标题回到对应考点。',act)+reviewHandbook()
  +tabs(Object.fromEntries([['all','全部单元'],...U.map(u=>[u.id,'Unit '+u.n])]),sel,k=>page+'/'+k)
  +U.filter(u=>sel==='all'||sel===u.id).map(u=>`<div class="line group"><a href="#${u.id}">${tag(u)}<h2>${u.name}</h2></a><small>MCQ ${u.weight}</small></div><div class="paper">${u.topics.map(formula).join('')}</div>`).join('')
}
function unitPage(u){
 let first=u.topics.find(t=>!done(t))||u.topics[0];
 return crumb([['concepts','核心概念'],['',u.name]])+`<section class="banner paper c${u.n}"><div>${tag(u)}<h1>${u.name}</h1><p>${u.en}</p><b>MCQ 占比 ${u.weight}　 ·　${count(u)} / ${u.topics.length} 个考点已掌握</b></div><img src="${img(u.n+'.webp')}" alt=""></section>
 <div class="group line"><h2>核心概念</h2><div class="actions">${mark(u,true)}${btn(first.id,count(u)?'继续复习':'开始复习','BookOpen')}</div></div><div class="book-list">${u.topics.map(lessons.row).join('')}</div>
 <div class="group"><h2>重点模型</h2></div><div class="book-list">${lessons.models(u).map(lessons.row).join('')}</div>
 <div class="group line"><h2>单元练习</h2>${btn('formulas/'+u.id,'本单元公式','Sigma','quiet')}</div>${practiceUI.unitLinks(u)}`
}
function empty(msg,sub,url,label){return `<section class="paper empty">${ic('BookMarked',35)}<h2>${msg}</h2><p>${sub}</p>${btn(url,label,'BookOpen')}</section>`}
function saved(){
 const a=state.saved.map(id).filter(Boolean).reverse();
 return heading('我的收藏','将需要回顾的单元、考点、模型和题目收在一起。',btn('practice/wrong','错题本','History','quiet'))+practiceUI.saved()+(a.length?'<div class="pair">'+a.map(row).join('')+'</div>':practiceUI.savedCount()?'':empty('还没有收藏','点击考点、模型或题目旁的书签即可收藏。','concepts','浏览考点'))
}
function guide(){
 const sources=[[official,'课程框架与单元权重'],[official+'/exam','2027 考试形式与时间'],[pdf+'course-and-exam-description.pdf','课程与考试说明（CED）'],[pdf+'course-and-exam-description-clarifications.pdf','2026 年秋季更新说明'],[pdf+'equations-sheet.pdf','考试公式表'],[official+'/exam/past-exam-questions','历年 FRQ 与评分标准']];
 return heading('2027 考试指南','AP Physics 1 · Algebra-Based　｜　2027 年 5 月 5 日（周三），具体开考时间以考点通知为准。',print)+
 `<section class="pair">${[['选择题 MCQ',42,85,'在 Bluebook 内阅读并作答，包含独立题和共用材料的题组。'],['自由回答题 FRQ',4,95,'在 Bluebook 内读题，在纸质答题册上手写作答。四类题型各一道。']].map(([k,n,m,p])=>`<article class="paper exam"><h2>${k}</h2><div><b>${n} 题</b><b>${m} 分钟</b><b>占 50%</b></div><p>${p}</p></article>`).join('')}</section>
 <div class="tip">2027 年 5 月起采用以上题量与时间，共 180 分钟。可使用符合要求的计算器。考试公式表可在 Bluebook 内查看，考场也提供纸质版。</div>
 <h2 class="group">四类自由回答题</h2><div class="pair">${Object.entries(groups).map(([k,[n,en,p]])=>`<a class="exam paper" href="#practice/frq/${k}"><h3>${n} · ${k}</h3><small>${en}</small><p>${p}</p><b>练习此题型</b></a>`).join('')}</div>
 <h2 class="group">单元与选择题权重</h2><div class="paper">${U.map(u=>`<a class="weightRow c${u.n}" href="#${u.id}">${tag(u)}<span>${u.name}</span><i style="--w:${parseInt(u.weight.split('–')[1])*100/23}%"></i><strong>${u.weight}</strong></a>`).join('')}</div>
 <h2 class="group">科学实践与作答方法</h2><div class="three">${[['构建表征 · SP 1','FRQ 占比 20%–35%。标明物理量与单位，核对刻度、截距、斜率和端点。在受力图里注明每个外力的来源。'],['数学运算 · SP 2','FRQ 占比 30%–40%。推导先用符号列式，消去题目未给的量，检查量纲、极限和正负号。比较题先写两式的比值。'],['科学提问与论证 · SP 3','FRQ 占比 35%–45%。写清仪器、改变与控制的量、数据采集和减小误差的做法。论证中说明证据如何支持结论。']].map(([n,s])=>`<article class="exam paper"><h3>${n}</h3><p>${s}</p></article>`).join('')}</div>
 <h2 class="group" id="sources">College Board 官方资料</h2><section class="pair">${sources.map(([url,txt])=>`<a href="${url}" target="_blank" rel="noopener" class="resource paper">${ic('FileText')}${txt}${ic('SquareArrowOutUpRight',16)}</a>`).join('')}</section>
 <p class="disclaimer">${practiceUI.sourceNote()}</p>
 ${download?`<div class="tip"><b>${download}</b>　解压后用浏览器打开 HTML 文件即可复习。离线版不自动更新，请在题库更新后重新下载。下载包不含个人进度，官方资料链接需要联网。</div>`:''}`
}
function render(stay=false){
 if(dlg.open)dlg.close();stopLab();
 route=location.hash.slice(1).split('/');page=route[0]||'home';
 if(page==='levels'||page==='drill'||/^[qf]\d+$/.test(page)){
  location.replace((typeof embedded==='undefined'?'classic/':'classic/AP_Physics_1_Henry_Huang.html')+'?lang='+(isEnglish?'en':'zh')+location.hash);return;


 }
 if(page!=='practice')practiceUI.leave();
 let x=id(page),k=x?.id[0];
 let fn={mock:mockExam.view,dashboard:study.dashboard,home,guide,concepts:list,formulas:list,models:list,practice:practiceUI.view,saved,ai:aiStudy.view}[page];
 if(x)fn=()=>({t:lessons.page,u:unitPage,m:lessons.page}[k])(x);
 mockExam.unmount();
 frame();
 root.innerHTML=(typeof fn==='function'?fn:home)();
 if(page==='mock')mockExam.mount();
 campus.mount(stay);
 const reader=practiceUI.inReader()||mockExam.testing();
 document.documentElement.lang=reader||isEnglish?'en':'zh-CN';
 dlg.setAttribute('aria-label',reader?'Practice tools':searchLabel);
 document.title=(page==='mock'?'Mock Exam':reader?'Practice':x?name(x):nav[page]||({guide:'考试指南',saved:'我的收藏'})[page]||'复习指南')+' · AP Physics 1 | Henry Huang';
 if($('#lab'))createLab(unit(x).n,x.id);
 if(!stay){root.focus({preventScroll:true});if(page==='guide'&&route[1]==='sources')$('#sources').scrollIntoView();else window.scrollTo(0,0)}
}
const aliases={'1.3':'图像 v-t x-t a-t','1.5':'抛物线 平抛 斜抛 projectile','2.2':'fbd 受力分析','2.5':'牛二 F=ma','2.6':'万有引力','2.7':'动摩擦','2.8':'胡克定律','2.9':'向心力 centripetal','3.4':'能量守恒 机械能','3.3':'重力势能 弹性势能','4.2':'冲量定理 动量定理 f-t','5.3':'扭矩','5.4':'moment of inertia','6.6':'天体 轨道 orbital','7.2':'单摆 pendulum','8.3':'阿基米德 Archimedes','8.4':'伯努利方程 流量 连续性方程'};
const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s–-]/g,'');
const study = (()=>{
 const t=trLevel, title=t('Student dashboard','学习中心'), storage='wlsa-ap1-sources-log-v1',day=86400000;
 const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=()=>dateKey(new Date()), dateLabel=ms=>ms?new Date(ms).toLocaleString(isEnglish?'en-GB':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):t('Imported','历史导入');
 const kinds=['MCQ','FRQ'];
 const topicIndex=q=>T.findIndex(x=>x.ref===q.ref);
 let log,volatile=false,revision=0;
 try{log=JSON.parse(localStorage.getItem(storage)||'null')}catch{volatile=true}
 const saveLog=()=>{try{localStorage.setItem(storage,JSON.stringify(log))}catch{volatile=true}};
 const known=new Map(PRACTICE.map(q=>[q.id,q]));
 // An event's key is an item ID. A submitted item's key is its answer key.
 // Keep the original responses and first verdict even after repeated reloads.
 function reconcile(e,q,item=false){
  if(q.promptVersion && e.promptVersion!==q.promptVersion){
   e.unscored=true;
   return
  }
  if(q.id!=='WE-35'&&q.id!=='WS-19')return;
  if(typeof e.answer!=='string'||e.answer.length!==1||!q.choices.includes(e.answer))return;
  const ok=e.answer===q.key;
  if(e.ok!==ok){e.originalOk??=e.ok;e.ok=ok}
  if(item&&e.key!==q.key){e.originalKey??=e.key;e.key=q.key}
 }
 function clean(value){
  const events=[];
  if(Array.isArray(value?.events))for(const e of value.events){
   const q=known.get(e?.key);
   if(!q||typeof e.ok!=='boolean'||!Number.isFinite(e.at))continue;
   reconcile(e,q);
   const ref=q.parts&&Object.hasOwn(q.parts,e.ref)?e.ref:q.ref;
   events.push({...e,i:T.findIndex(x=>x.ref===ref),ref,k:q.kind==='MCQ'?0:1})
  }
  const attempts=Array.isArray(value?.attempts)?value.attempts.filter(a=>a?.finished&&/^[a-z0-9-]+$/.test(a.uid)&&Array.isArray(a.items)&&a.items.length&&a.items.every(e=>known.has(e?.id))):[];
  for(const a of attempts)for(const e of a.items)reconcile(e,known.get(e.id),true);
  return {attempts,events,seconds:value?.seconds||{}}
 }
 log=clean(log);
 window.addEventListener('storage',e=>{if(e.key===storage&&!volatile){try{log=clean(JSON.parse(e.newValue));revision++}catch{}}});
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
  tick();revision++;log.events.push({i,ref:T[i].ref,key,k,ok,answer,promptVersion:known.get(key)?.promptVersion,at:Date.now(),seconds:active});active=0;saveLog()
 };
 const counted=e=>!e.unscored;
 const auto=e=>e.k===0&&counted(e), pct=events=>events.length?Math.round(100*events.filter(e=>e.ok).length/events.length):null;
 const percent=x=>x==null?'—':x+'%';
 function mistakes(){
  const items=new Map();
  for(const e of log.events){
   if(!counted(e)||e.ok===null)continue;
   // One prompt can have several weak subparts. A pass or a miss on
   // one topic must not replace a scheduled review on another.
   const key=e.key+'@'+e.ref,prev=items.get(key);
   if(!e.ok)items.set(key,{...e,stage:0,due:0});
   else if(prev&&e.at>=prev.due){
    const stage=prev.stage+1;
    if(stage>3)items.delete(key);
    else items.set(key,{...e,stage,due:e.at+[0,1,3,7][stage]*day})
   }
  }
  return [...items.values()].sort((a,b)=>a.due-b.due)
 }
 const routeFor=e=>'practice/item/'+e.key+(e.ref!==known.get(e.key).ref?'/'+T[e.i].id:'');
 function trend(graded){
  const recent=graded.filter(e=>e.at).slice(-50);
  const points=recent.map((e,i)=>[12+396*i/Math.max(1,recent.length-1),100-.88*pct(recent.slice(Math.max(0,i-9),i+1))]);
  return `<section class="paper"><h2>${t('Accuracy trend','正确率趋势')}</h2><small>${t('Up to 50 recent graded attempts. Each point shows accuracy over the last 10 attempts so far, or fewer at the start.','最近 50 次自动判分，每个点统计图内截至该题的最近 10 次，不足按实际次数计算。')}</small>${points.length?`<svg viewBox="0 0 462 118" role="img" aria-label="${percent(pct(recent.slice(-10)))}"><path d="M12 12H408 M12 56H408 M12 100H408" stroke="#dce4f2"/><g fill="#45618a" font-size="11"><text x="416" y="16">100%</text><text x="416" y="60">50%</text><text x="416" y="104">0%</text></g><polyline points="${points.join(' ')}" stroke="#2259ef" stroke-width="2.5" fill="none"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#2259ef"/>`).join('')}</svg><b>${t('Latest','最近')} · ${percent(pct(recent.slice(-10)))}</b>`:anchor('practice',t('Start practice','开始练习'))}</section>`
 }
 const anchor=(url,s)=>`<a class="studyLink" href="#${url}">${s} →</a>`;
 function links(i){
  return `<div class="studyLinks">${anchor('practice/topic/'+T[i].id,t('Practice this topic','练这个考点'))}${anchor(T[i].id,t('Review','回顾考点'))}</div>`
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-report]'))report()});
 function stats(){
  const graded=log.events.filter(auto);
  // Use the same first-try evidence as selection. Repeated answers still
  // belong in the overall score, the history and the exported attempt count.
  const first=new Map();
  for(const e of graded)if(!first.has(e.key))first.set(e.key,e);
  const initial=[...first.values()];
  return T.map((x,i)=>{
   const a=graded.filter(e=>e.i===i);
   return {i,x,a,score:pct(a),recent:pct(initial.filter(e=>e.i===i).slice(-5))}
  })
 }
 function radar(){
  const point=(j,v)=>[130+Math.sin(j*Math.PI/4)*v,115-Math.cos(j*Math.PI/4)*v];
  const poly=r=>U.map((u,j)=>point(j,r(u))).join(' ');
  return `<svg role="img" aria-label="${t('Unit mastery','单元掌握度')}" viewBox="0 0 260 230">${[20,40,60,80].map(r=>`<polygon fill="none" stroke="#ccd9ef" points="${poly(()=>r)}"/>`).join('')}${U.map((u,j)=>`<path stroke="#d9e4f6" d="M130 115L${point(j,80)}"/><text text-anchor="middle" x="${point(j,100)[0]}" y="${point(j,100)[1]+4}" font-size="12" fill="#274276">U${j+1}</text>`).join('')}<polygon stroke-width="2.5" stroke="#205ce0" fill="#3976ff40" points="${poly(u=>80*practiceUI.masteredCount(u)/Math.max(1,practiceUI.capacity(u)))}"/></svg>`
 }
 const resultText=e=>e.unscored?t('Not scored (retired question)','旧版题目不计分'):e.k===1&&e.ok?t('Checked','已自查'):e.ok?t('Correct','正确'):t('Review','需复习');
 function dashboard(){
  tick();
  const s=stats(),all=log.events,graded=all.filter(auto),queue=mistakes(),due=queue.filter(e=>e.due<=Date.now());
  const weak=s.filter(z=>z.recent!==null&&z.recent<80&&!practiceUI.mastered(z.x)).sort((a,b)=>a.recent-b.recent||b.a.length-a.a.length).slice(0,4);
  const focus=practiceUI.focus();
  const cal=Array.from({length:35},(_,j)=>{let d=new Date();d.setDate(d.getDate()-34+j);let key=dateKey(d),num=all.filter(e=>e.at&&dateKey(new Date(e.at))===key).length;return {key,num,sec:log.seconds[key]||0}});
  const duration=sec=>Math.floor(sec/60)+' min '+sec%60+' s';
  const card=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
  return `<div class="study"><div class="line"><h1>${title}</h1><button class="btn quiet" data-report>↓ ${t('Export CSV','导出报告')}</button></div>
  <p>${volatile||temporary?t('Storage unavailable. Changes may not persist.','存储不可用，当前记录可能无法保存。'):t('Saved on this browser. Only MCQs count toward accuracy.','仅保存在当前浏览器，正确率只统计选择题。')}</p>
  ${classicMenu()}<div class="studyNums">${card(t('Graded attempts','自动判分次数'),graded.length)}${card(t('Accuracy','累计正确率'),percent(pct(graded)))}${card(t('Proficient topics','练习达标'),practiceUI.masteredCount()+' / '+practiceUI.capacity())}${card(t('Due now','待复习'),new Set(due.map(e=>e.key)).size)}</div>
  <section class="studyFocus">${practiceUI.nextStep(focus)}</section>
  <div class="studyGrid"><section class="paper"><h2>${t('Unit mastery','单元掌握度')}</h2><small>${t('Share of eligible Practice Book topics verified','按练习中达到掌握标准的考点比例计算')}</small>${radar()}
  ${U.map(u=>`<a class="studyRow" href="#${u.id}"><span>U${u.n} · ${u.name}</span><b>${practiceUI.capacity(u)?practiceUI.masteredCount(u)+'/'+practiceUI.capacity(u):'—'}</b></a>`).join('')}</section>
  <section class="paper"><h2>${t('Study calendar','学习日历')}</h2><small>${t('Last 35 days · darker means more attempts','近 35 天 · 颜色越深表示练习次数越多')}</small>
  <div class="studyCal">${cal.map(d=>`<button title="${d.key} · ${d.num} · ${duration(d.sec)}" data-day="${d.key}" style="--shade:${d.num>5?4:d.num>2?3:d.num?2:d.sec?1:0}">${d.key.slice(-2)}</button>`).join('')}</div>
  <p id="daily">${today()} · ${cal[34].num} ${t('attempts','次作答')} · ${duration(cal[34].sec)}</p>
  <small>${t('Estimated active time, paused after 90 s of inactivity. Select a day for details.','估算前台活跃时间，静置 90 秒后暂停。点日期查看详情。')}</small>
  <h2>${t('Practice mix','练习分布')}</h2>
  ${kinds.map((l,k)=>{let a=all.filter(e=>e.k===k&&counted(e));return `<div class="studyRow"><span>${l}</span><b>${a.length} · ${k===0?percent(pct(a)):t('Self-check','自查')}</b></div>`}).join('')}
  </section></div>${trend(graded)}
  <section class="paper"><h2>${t('Focus areas','薄弱点推荐')}</h2><small>${t('Below 80% on first attempts at the latest five distinct MCQs per topic. Proficient topics are excluded.','每个考点最近 5 道不同选择题的首答正确率低于 80%，不足 5 道按已有记录计算。已达标考点不列入。')}</small>
  ${weak.map(z=>`<h3>${z.x.ref} · ${z.x.name} · ${z.recent}%</h3>${links(z.i,z.a.at(-1)?.key)}`).join('')||t('No flagged topics yet.','暂无标记的薄弱考点。')}</section>
  <section class="paper"><h2>${t('Topic accuracy','考点正确率')}</h2><small>${t('MCQs including retries. Choose a topic to practice.','选择题含重试。横线表示未练习，点击考点即可开始。')}</small>
  ${U.map(u=>`<div class="studyHeat"><b>U${u.n}</b>${s.filter(z=>unit(z.x)===u).map(z=>`<a href="#practice/topic/${z.x.id}" title="${z.x.name}" style="background:${z.score===null?'#eef2f7':z.score<60?'#ffdfd4':z.score<80?'#ffefbd':'#bceedd'}">${z.x.ref}<strong>${percent(z.score)}</strong></a>`).join('')}</div>`).join('')}</section>
  <section class="paper"><h2>${t('Spaced review','错题与间隔复习')}</h2><small>${t('Correct an error, then revisit after 1, 3 and 7 days. Early attempts do not advance the schedule.','订正后依次间隔 1、3、7 天复习，提前答对不跳级。')}</small>
  ${queue.map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}</span><b>${e.due<=Date.now()?t('Due','待复习'):dateKey(new Date(e.due))} →</b></a>`).join('')||'<p>'+t('No reviews pending.','暂无待复习题。')+'</p>'}</section>
  <section class="paper"><h2>${t('Practice history','答题历史')}</h2><small>${t('Latest 30 entries · export for full history. Time estimates cover active time since navigation or the last answer.','最近 30 条，导出可查看全部。用时估算从进入页面或上次提交开始。')}</small>
  ${all.slice(-30).reverse().map(e=>`<a class="studyRow" href="#${routeFor(e)}"><span>${T[e.i].ref} · ${kinds[e.k]} · ${T[e.i].name}${practiceUI.citation(known.get(e.key))}<small>${dateLabel(e.at)} · ${e.at?duration(e.seconds||0):'—'}</small></span><b>${resultText(e)}</b></a>`).join('')||anchor('practice',t('Start practice','开始练习'))}</section></div>`
 }
 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-day]');if(b)$('#daily').textContent=b.title.replace(' · '+b.title.split(' · ')[1]+' · ',' · '+b.title.split(' · ')[1]+t(' attempts',' 次作答')+' · ')
 });
 function report(){
  const rows=[['WLSA AP Physics 1',today()],['Topic','Name','Attempts','Accuracy','Mastered'],...stats().map(z=>[z.x.ref,z.x.name,z.a.length,percent(z.score),practiceUI.mastered(z.x)]),[],['Date','Active seconds'],...Object.entries(log.seconds),[],['Local time','Topic','Type','Item','Response','Result','Active seconds','Bank','Question PDF','Question page','Guide PDF','Guide page'],...log.events.map(e=>[e.at?new Date(e.at).toLocaleString():'Imported',T[e.i].ref,kinds[e.k],e.key,e.answer??'',resultText(e),e.seconds??'',practiceUI.sourceName(known.get(e.key)),known.get(e.key).questionPdf,known.get(e.key).page,known.get(e.key).guidePdf,known.get(e.key).answerPage])];
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='AP1-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 // A single storage write commits the record and its dashboard events.
 // Older events have no attempt ID and are never removed by revocation.
 const attempt=uid=>log.attempts.find(a=>a.uid===uid);
 function sync(){
  if(!volatile)try{log=clean(JSON.parse(localStorage.getItem(storage)||'null'))}catch{volatile=true}
 }
 function post(a,e){
  const q=known.get(e.id),ref=practiceRef(q,e.ref);
  log.events.push({i:T.findIndex(x=>x.ref===ref),ref,key:e.id,k:q.kind==='MCQ'?0:1,
   ok:e.ok,answer:e.answer||'',promptVersion:e.promptVersion,at:Date.now(),seconds:Math.round((e.ms||0)/1000),attempt:a.uid})
 }
 function submit(a){
  sync();
  if(attempt(a.uid))return;
  const entry=JSON.parse(JSON.stringify(a));
  log.attempts.push(entry);
  for(const e of entry.items)if(typeof e.ok==='boolean')post(entry,e);
  revision++;active=0;saveLog()
 }
 function assess(uid,key,ok){
  sync();
  const a=attempt(uid),e=a?.items.find(s=>s.id===key);
  if(!e||a.revoked||typeof e.ok==='boolean'||known.get(key)?.kind!=='FRQ')return false;
  e.ok=ok;post(a,e);revision++;saveLog();return true
 }
 function revoke(uid){
  sync();
  const a=attempt(uid);
  if(!a||a.revoked)return;
  a.revoked=true;
  log.events=log.events.filter(e=>e.attempt!==uid);
  revision++;saveLog()
 }
 return {title,dashboard,record,attempt,submit,assess,revoke,history:()=>log.attempts.slice().reverse(),links,topicIndex,mistakes,stats,events:()=>log.events.filter(counted),revision:()=>revision,isTemporary:()=>volatile}
})();

nav.dashboard=study.title;


// One source ID can be reached through several FRQ subparts. Keep the original
// question as the unit of deduplication and preserve the chosen focus on review.
const practiceRef=(q,ref)=>q.parts&&Object.hasOwn(q.parts,ref)?ref:q.ref;
const practiceSource=q=>q.src;
// Pure selection logic, shared by the directory, dashboard and live rounds.
function practicePlan(bank,events,mistakes,now=Date.now(),manual=[]){
 const index=new Map(bank.map(q=>[q.id,q]));
 const statuses=new Map(), latest=new Map(), due=new Set(),dueRef=new Map(),claimed=new Set(manual);
 const recentGroups=new Set(events.slice(-8).map(e=>index.get(e.key)?.group).filter(Boolean));
 for(const q of [...T,...bank]){
  if(!statuses.has(q.ref))statuses.set(q.ref,{ref:q.ref,mc:[],seen:new Set(),due:[],errors:[],last:0});
 }
 for(const event of events){
  const q=index.get(event.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,event.ref));
  if(!s.seen.has(q.id)&&q.kind==='MCQ')s.mc.push({id:q.id,level:q.level,ok:event.ok===true});
  s.seen.add(q.id);s.last=event.at;latest.set(q.id,event);
 }
 for(const m of mistakes){
  const q=index.get(m.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,m.ref));
  if(!m.stage)s.errors.push(m.key);
  if(m.due<=now){
   s.due.push(m.key);due.add(m.key);
   if(!dueRef.has(m.key))dueRef.set(m.key,new Set());
   dueRef.get(m.key).add(s.ref)
  }
 }
 for(const s of statuses.values()){
  const recent=s.mc.slice(-3);
  s.streak=0;
  for(const x of recent.slice().reverse()){if(!x.ok)break;s.streak++}
  s.ready=!s.due.length&&s.streak===3&&recent.filter(x=>x.level>=2).length>=2;
  const sample=s.mc.slice(-5);
  s.weak=!!(s.errors.length||(!s.ready&&sample.length&&sample.filter(x=>x.ok).length/sample.length<.8));
  s.skip=s.ready||(claimed.has(s.ref)&&!s.weak&&!s.due.length);
 }
 const status=ref=>statuses.get(ref);
 const matches=(q,f)=> (!f.ref||practiceRef(q,f.ref)===f.ref)&&(!f.unit||practiceRef(q,f.ref)[0]===String(f.unit))&&
  (!f.level||q.level===Number(f.level))&&(!f.kind||q.kind===f.kind)&&(!f.focus||q.focus===f.focus)&&
  (!f.src||practiceSource(q)===f.src);
 const available=(q,mode,ref)=>mode==='repeat'||(mode!=='review'&&!latest.has(q.id))||
  (due.has(q.id)&&(!ref||dueRef.get(q.id).has(ref)));
 const possible=(f={},mode='topic')=>bank.filter(q=>matches(q,f)&&available(q,mode,f.ref));
 // Deterministic tie break for the duration of one round. A new round gets a fresh seed.
 function order(id,seed){
  let x=seed|0;
  for(const ch of id)x=Math.imul(x^ch.charCodeAt(0),16777619);
  x=Math.imul(x^(x>>>16),0x7feb352d);
  return (x^(x>>>15))>>>0
 }
 function next({filters={},mode='smart',steps=[],seed=0}={}){
  const prev=steps.at(-1),last=index.get(prev?.id);
  const used=new Set(steps.map(e=>e.id)),groups=new Set(),seen=new Map(),units=new Set();
  for(const e of steps){
   const q=index.get(e.id);if(!q)continue;
   if(q.group)groups.add(q.group);
   const ref=practiceRef(q,e.ref);
   units.add(ref[0]);
   seen.set(ref,(seen.get(ref)||0)+1);
  }
  const smart=mode==='smart', adaptive=mode==='topic'&&!filters.kind&&!filters.level;
  if(adaptive&&steps.length&&status(filters.ref)?.ready&&prev?.ok)return null;
  let best=null;
  for(const q of bank){
   if(used.has(q.id)||!matches(q,filters)||!available(q,mode,filters.ref))continue;
   const refs=dueRef.get(q.id);
   const ref=practiceRef(q,filters.ref||refs?.values().next().value);
   const review=refs?.has(ref),first=!latest.has(q.id);
   const s=status(ref);
   if(smart&&s.skip)continue;
   // Unseen MCQs establish proficiency. Self-checked responses never count as proof.
   if(smart&&!review&&q.kind!=='MCQ')continue;
   const follow=prev?.ok===false&&last&&practiceRef(last,prev.ref)===ref&&first;
   const target=follow?Math.max(1,last.level-1):s.weak&&!s.streak?1:s.streak>=2?3:2;
   const hits=seen.get(ref)||0;
   let rank=0;
   if(follow&&mode!=='review')rank+=500;
   if(review)rank+=300;
   if(smart){
    rank+=s.weak?150:s.mc.length===0?85:Math.max(0,65-s.mc.length);
    if(!follow&&!review&&!s.weak&&units.has(ref[0]))rank-=21;
    rank-=hits*105;
    if(hits>=2&&!review)rank-=680;
   }
   if(!filters.kind&&!review)rank+=q.kind==='MCQ'?45:0;
   rank-=Math.abs(q.level-target)*12;
   if(!follow&&s.streak>=1&&q.level===1)rank-=15;
   if(q.group&&!review){
    if(groups.has(q.group))rank-=90;
    else if(recentGroups.has(q.group))rank-=40;
   }
   if(q.a.length)rank+=3;
   if(!first&&!review)rank-=30;
   const tie=order(q.id,seed);
   if(!best||rank>best.rank||(rank===best.rank&&tie>best.tie)){
    const reason=review?'review':follow?'follow':s.weak?'weak':s.streak>=2&&q.level===3?'advance':!s.seen.size?'first':'fresh';
    best={id:q.id,ref,reason,rank,tie};
   }
  }
  return best&&{id:best.id,ref:best.ref,reason:best.reason}
 }
 return {status,latest,due,matches,available,possible,next};
}

const topicWords={
 '1.1':'向量 标量 矢量 相加 vector addition scalar direction',
 '1.2':'匀变速 直线运动 路程 速率 自由落体 加速 刹车 平均速度 free fall kinematics velocity distance speed motion',
 '1.3':'运动图象 位移图 速度图 斜率 面积 vt xt at graphs slope area velocity time',
 '1.4':'相对速度 参考系 过河 relative velocity reference frame',
 '1.5':'斜抛 平抛 射程 二维 抛物线 projectile range launch horizontal motion',
 '2.1':'质心 物体系 COM centre of mass mass distribution',
 '2.2':'画图 拉力 支持力 正压力 合力 力的分解 FBD tension normal force free body diagram',
 '2.3':'牛三 相互作用 作用力 反作用力 newton 3 third law interaction action reaction',
 '2.4':'牛一 惯性 平衡力 静止 匀速 newton 1 first law inertia equilibrium',
 '2.5':'牛二 斜面 电梯 滑轮 连接体 超重 失重 F=ma Newton 2 second law dynamics tension incline net force',
 '2.6':'引力常量 重力加速度 重量 万有引力定律 重力场 gravity gravitation weight',
 '2.7':'摩擦系数 摩擦力 摩擦 临界 动摩擦 斜面 friction static kinetic coefficient',
 '2.8':'弹力 弹性形变 伸长 弹簧 劲度系数 胡克定律 spring constant Hooke restoring force',
 '2.9':'圆周 向心加速度 向心力 过弯 转弯 circular centripetal vertical loop',
 '3.1':'动能 速度 质量 kinetic energy KE',
 '3.2':'变力做功 正功 负功 净功 功能关系 动能定理 work energy theorem work done net work F-x',
 '3.3':'势能 弹性势能 重力势能 势能曲线 势能图 potential energy potential curve',
 '3.4':'机械能守恒 能量转化 耗散 热能 摩擦 功能关系 conservation of energy mechanical energy system',
 '3.5':'平均功率 瞬时功率 power Fv rate',
 '4.1':'动量 质心速度 线动量 linear momentum center of mass',
 '4.2':'动量变化 冲量 动量定理 力时间 缓冲 impulse change in momentum force time',
 '4.3':'反冲 爆炸 动量守恒 碰撞 recoil conservation of momentum explosion collision',
 '4.4':'弹性碰撞 完全非弹性碰撞 粘连 动能损失 collision elastic inelastic',
 '5.1':'角位移 角速度 角加速度 转动 旋转 angular displacement velocity acceleration rotational motion',
 '5.2':'线速度 切向加速度 半径 角速度 角量 线量 tangential linear speed angular',
 '5.3':'力矩 力臂 转矩 扭矩 杠杆 torque lever arm moment of force',
 '5.4':'转动惯量 平行轴 转动惯性 rotational inertia moment of inertia parallel axis',
 '5.5':'杠杆平衡 静力学 力矩平衡 转动平衡 旋转平衡 static rotational equilibrium balance torque',
 '5.6':'转动牛二 转动定律 合力矩 转动动力学 角加速度 滑轮 torque angular acceleration rotational dynamics net torque',
 '6.1':'转动动能 旋转动能 rotational kinetic energy',
 '6.2':'转矩 做功 力矩做功 rotational work torque angle',
 '6.3':'角冲量 角动量 力矩 变化 angular momentum angular impulse',
 '6.4':'角动量守恒 碰撞 转盘 花滑 conservation angular momentum',
 '6.5':'纯滚动 无滑动 滚动 滑动 圆柱 rolling without slipping',
 '6.6':'轨道 天体 引力势能 开普勒 卫星 行星 satellite gravity orbital speed orbit kepler',
 '7.1':'振动 振子 简谐 回复力 弹簧 SHM equilibrium restoring force simple harmonic motion',
 '7.2':'单摆 摆长 弹簧振子 振动 频率 周期 pendulum oscillation spring period frequency SHM',
 '7.3':'振幅 位相 相位 振动图像 振动图象 简谐 位置时间 oscillation amplitude SHM graphs',
 '7.4':'弹簧 势能 动能 振子 振动 单摆 振幅 pendulum oscillator energy SHM oscillation',
 '8.1':'密度 体积 液体 流体 density volume mass fluid',
 '8.2':'液压 静水 压力 大气压 液体压强 流体 hydrostatic pressure gauge absolute fluid',
 '8.3':'浮沉 漂浮 悬浮 浮力 阿基米德 排水 流体 buoyancy archimedes floating submerged',
 '8.4':'连续性方程 伯努利 流体力学 流速 流量 水管 流体 continuity bernoulli flow rate'
};
function searchTerms(ref){return topicWords[ref]||''}

// Rich responses are local to this browser. Legacy drafts are plain strings.
// Store only text and a small vocabulary of formatting, never student HTML.
const frqEditor=(()=>{
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const tags=new Set(['b','i','u','strong','em','sub','sup','div','p','blockquote','br']);
 const imageId=/^[a-f0-9-]{36}$/;
 function pack(node){
  if(node.nodeType===3)return node.data;
  const tag=node.localName;
  if(tag==='img'&&imageId.test(node.dataset.photo))return ['img',node.dataset.photo];
  let children=Array.from(node.childNodes,pack);
  if(tags.has(tag))return [tag,...children];
  // Some engines use styled spans instead of b, i or u.
  if(node.style?.fontWeight==='bold'||Number(node.style?.fontWeight)>=600)children=[['b',...children]];
  if(node.style?.fontStyle==='italic')children=[['i',...children]];
  if(node.style?.textDecorationLine.includes('underline'))children=[['u',...children]];
  return ['',...children]
 }
 const photoAlt='Attached work';
 function format(item){
  if(typeof item==='string')return escape(item);
  if(!Array.isArray(item))return '';
  const [tag,...children]=item;
  if(tag==='img'&&imageId.test(children[0]))return '<img data-photo="'+children[0]+'" alt="'+photoAlt+'">';
  if(tag==='br')return '<br>';
  const content=children.map(format).join('');
  return tags.has(tag)?'<'+tag+'>'+content+'</'+tag+'>':content
 }
 function read(box){
  if(!box.childNodes)return box.value;
  const children=Array.from(box.childNodes,pack);
  return children.every(c=>typeof c==='string')?children.join(''):['',...children]
 }

 // Keep photos out of the localStorage quota used for progress and grades.
 // Re-encode a local image before storing it to strip file metadata.
 let database;
 function photo(key,data){
  database??=new Promise((resolve,reject)=>{
   const req=indexedDB.open('wlsa-ap1-frq-images',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('images');
   req.onsuccess=()=>resolve(req.result);
   req.onerror=()=>reject(req.error)
  });
  return database.then(db=>new Promise((resolve,reject)=>{
   const tx=db.transaction('images',data?'readwrite':'readonly'),store=tx.objectStore('images');
   const req=data?store.put(data,key):store.get(key);
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error)
  }))
 }
 async function restoreImages(root){
  for(const img of root.querySelectorAll('img[data-photo]:not([src])')){
   try{
    const src=await photo(img.dataset.photo);
    if(!/^data:image\/(webp|png|jpeg);base64,/.test(src))throw Error();
    img.src=src
   }catch{img.alt='Image unavailable in this browser'}
  }
 }
 let pending=0;
 async function attach(file,insert){
  if(!file)return;
  pending++;
  try{
   if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw Error();
   const bitmap=await createImageBitmap(file);
   const ratio=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(bitmap.width*ratio));
   canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
   canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
   bitmap.close();
   const key=crypto.randomUUID(),data=canvas.toDataURL('image/webp',.88);
   await photo(key,data);
   insert('insertHTML','<img data-photo="'+key+'" alt="'+photoAlt+'" src="'+data+'">')
  }catch{flash('Could not save the image locally. Check storage or try a PNG or JPEG.')}finally{pending--}
 }
 const frqIcons={
  bold:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 3h6.6c3 0 4.7 1.3 4.7 3.7 0 1.4-.7 2.4-1.9 3 1.7.4 2.6 1.6 2.6 3.3 0 2.6-2 4-5.1 4H4zM7.2 5.5v3.1h3.1q1.8 0 1.8-1.6t-1.9-1.5zM7.2 11v3.5h3.5q2.1 0 2.1-1.8T10.6 11z"/>',
  italic:'<path stroke-linecap="butt" d="M9 3.6h7M4 16.4h7m1.5-12.8-5 12.8"/>',
  underline:'<path d="M5.5 3.5v6.8a4.5 4.5 0 0 0 9 0V3.5M3.6 17.5h12.8"/>',
  symbols:'<path stroke-width="1.8" d="M2.5 14v2.2h5v-1.6a6 6 0 1 1 5 0v1.6h5V14"/>',
  cut:'<g stroke-width="1.8"><circle cx="4.7" cy="15.6" r="2.8"/><circle cx="15.3" cy="15.6" r="2.8"/><path d="M6.6 13.6 16.2 1.4M13.4 13.6 3.8 1.4"/></g>',
  copy:'<path d="M5.5 4V2.5A1.5 1.5 0 0 1 7 1h9.5A1.5 1.5 0 0 1 18 2.5v11a1.5 1.5 0 0 1-1.5 1.5H15"/><rect x="2" y="4" width="12.5" height="15" rx="1.5"/><path d="M5 8h6.5M5 11.5h6.5M5 15h3"/>',
  paste:'<path d="M4.5 2.8H2.8Q1 2.8 1 4.6v10Q1 16 2.5 16h4M11 2.8h1.7q1.5 0 1.5 1.5v2M4.5 2.3h1.8a1.5 1.5 0 0 1 3 0H11V5H4.5z"/><rect x="6.5" y="6.5" width="12" height="12.5" rx="1.4"/><path d="M9.5 10h6m-6 3h6m-6 3h3"/>',
  undo:'<path d="M6.3 5 3 8.3l3.3 3.3M3 8.3h10.5a3.5 3.5 0 0 1 0 7H11"/>',
  redo:'<path d="M13.7 5 17 8.3l-3.3 3.3M17 8.3H6.5a3.5 3.5 0 0 0 0 7H9"/>',
  superscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 4.5a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  subscript:'<path stroke-width="1.8" d="m2 7 9 9m0-9-9 9"/><path d="M13.5 13.6a2.1 2.1 0 0 1 4.1.6c0 1.6-2.8 2.6-4.1 4.1H18"/>',
  indent:'<path d="M1 5.5h7M5 2.5l3 3-3 3M12 1.5h7M12 5.5h7M12 9.5h7M1 14h18M1 18.5h18"/>',
  image:'<rect x="1.5" y="3.5" width="17" height="13" rx=".6"/><path fill="currentColor" stroke="none" d="m4 14 3.5-4.5 2.4 2.7 3.1-4.6 3.5 6.4z"/>'
 };
 function frqIcon(name){
  return `<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${frqIcons[name]}</svg>`
 }
 function openFrqSymbols(button,insert){
  const latin='áéíóúýÁÉÍÓÚÝàèìòùỳÀÈÌÒÙỲäëïöüÿÄËÏÖÜŸãñõÃÑÕâêîôûĀāĒēĪīŌōŪūÇçÅåÆæØøŒœß';
  const groups=[
   ['Common','°±×÷≈≠≤≥∞√πΔΩμθλ→↔'],
   ['Currency','₽$£€¥¢₹₩'],
   ['Greek Alphabet','ΑαΒβΓγΔδΕεΖζΗηΘθΙιΚκΛλΜμΝνΞξΟοΠπΡρΣσςΤτΥυΦφΧχΨψΩωϵϑϕ'],
   ['Latin',latin],
   ['Mathematical','°±∓−×÷⋅·∙√∛∞∝≈≃≅≡≠≤≥≪≫∑∏∫∂∇∆∠⊥∥⊗⊙←↑→↓↔↕↗↘⇒⇔∈∉∪∩∅½⅓⅔¼¾¹²³'],
   ['Text','¡¿§¶†‡•…–—‘’“”«»©®™']
  ];
  groups.unshift(['All',[...new Set(latin+groups.map(g=>g[1]).join(''))].join('')]);
  const popup=document.createElement('dialog');
  popup.className='pt-symbols';
  popup.setAttribute('aria-labelledby','pt-symbols-title');
  popup.innerHTML=`<div class="pt-symbols-head"><h2 id="pt-symbols-title">Special characters</h2>
   <button type="button" aria-label="Close">${ic('X',20)}</button></div>
   <label><span>Category</span><select>${groups.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
   <div class="pt-symbols-list" role="group" aria-label="Characters"></div>`;
  const select=popup.querySelector('select'),list=popup.querySelector('.pt-symbols-list');
  function showGroup(){
   list.replaceChildren(...Array.from(groups[select.selectedIndex][1],(symbol,i)=>{
    const item=document.createElement('button');
    item.type='button';
    item.tabIndex=i?-1:0;
    item.textContent=symbol;
    return item
   }));
   list.scrollTop=0
  }
  showGroup();
  select.onchange=showGroup;
  popup.onkeydown=e=>{
   e.stopPropagation();
   if(e.target.parentNode!==list)return;
   const i=Array.prototype.indexOf.call(list.children,e.target),last=list.childElementCount-1;
   const next={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-10,ArrowDown:i+10,Home:0,End:last}[e.key];
   if(next===undefined)return;
   e.preventDefault();
   const item=list.children[next];
   if(item){
    e.target.tabIndex=-1;
    item.tabIndex=0;
    item.focus()
   }
  };
  popup.onclick=e=>{
   const item=e.target.closest('button');
   if(item)popup.close(item.parentNode===list?item.textContent:'');
   else if(e.target===popup){
    const r=popup.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
   }
  };
  function position(){
   const b=button.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
   const y=b.top-h>=8?b.top-h:b.bottom;
   popup.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left+18))+'px';
   popup.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'
  }
  popup.onclose=()=>{
   window.removeEventListener('resize',position);
   popup.remove();
   if(!button.isConnected)return;
   if(popup.returnValue)insert(popup.returnValue);
   else button.focus({preventScroll:true})
  };
  document.body.append(popup);
  popup.showModal();
  position();
  window.addEventListener('resize',position)
 }
 const groups=[
  [['bold','Bold (Ctrl+B)'],['italic','Italic (Ctrl+I)'],['underline','Underline (Ctrl+U)']],
  [['symbols','Special characters']],
  [['cut','Cut (Ctrl+X)'],['copy','Copy (Ctrl+C)'],['paste','Paste (Ctrl+V)']],
  [['undo','Undo (Ctrl+Z)'],['redo','Redo (Ctrl+Y)']],
  [['superscript','Superscript'],['subscript','Subscript']],
  [['indent','Indent'],['image','Image Upload']]
 ];
 const toggles=['bold','italic','underline','superscript','subscript'];
 function control([key,label]){
  return `<button type="button" data-edit="${key}" title="${label}" aria-label="${label}" aria-controls="ptDraft"
   ${toggles.includes(key)?'aria-pressed="false"':''} ${key==='symbols'?'aria-haspopup="dialog"':''}
   ${key==='undo'||key==='redo'?'disabled':''}>${frqIcon(key)}</button>`
 }
 function view(draft){
  const label='Enter your response to the question here';
  return `<div class="pt-writing">
   <div class="pt-format" role="toolbar" aria-label="Response formatting">
    ${groups.map(g=>'<div>'+g.map(control).join('')+'</div>').join('')}
   </div>
   <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif">
   <div id="ptDraft" role="textbox" contenteditable="true" spellcheck="false" aria-multiline="true" aria-label="${label}" aria-describedby="ptDraftHelp">${format(draft)}</div>
   <span hidden id="ptDraftHelp">Responses and attached images are saved only in this browser.</span>
  </div>`
 }
 // Use the browser's native editing history for typing, formatting and inserts.
 // Keep the selection when opening the symbol dialog or file picker.
 function mount(root){
  restoreImages(root);
  const box=root.querySelector('#ptDraft');
  if(!box||box.dataset.ready)return;
  box.dataset.ready='true';
  const toolbar=root.querySelector('.pt-format'),picker=root.querySelector('.pt-writing input[type=file]');
  let saved;
  function update(){
   const sel=window.getSelection();
   if(!sel.rangeCount||!box.contains(sel.anchorNode)||!box.contains(sel.focusNode))return;
   saved=sel.getRangeAt(0).cloneRange();
   for(const b of toolbar.querySelectorAll('[aria-pressed]')){
    b.setAttribute('aria-pressed',String(document.queryCommandState(b.dataset.edit)))
   }
   for(const name of ['undo','redo']){
    toolbar.querySelector('[data-edit='+name+']').disabled=!document.queryCommandEnabled(name)
   }
  }
  function apply(command,value){
   if(!box.isConnected)return;
   // A dialog may return focus without restoring the browser selection.
   if(document.activeElement===box)update();
   const range=saved;
   box.focus({preventScroll:true});
   if(range&&box.contains(range.commonAncestorContainer)){
    const sel=window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
   }
   const ok=document.execCommand(command,false,value);
   update();
   return ok
  }
  toolbar.addEventListener('mousedown',e=>e.preventDefault());
  toolbar.addEventListener('click',async e=>{
   const b=e.target.closest('[data-edit]');
   if(!b||b.disabled)return;
   const command=b.dataset.edit;
   if(command==='symbols')return openFrqSymbols(b,s=>apply('insertText',s));
   if(command==='image')return picker.click();
   if(command==='paste'){
    try{apply('insertText',await navigator.clipboard.readText())}
    catch{box.focus();flash('Press Ctrl+V or ⌘V to paste.')}
    return
   }
   if((command==='cut'||command==='copy')&&!saved?.toString()&&!saved?.cloneContents().querySelector('img')){
    flash('Select part of your response first.');
    return
   }
   if(!apply(e.shiftKey&&command==='indent'?'outdent':command)&&['cut','copy'].includes(command)){
    flash('Use your keyboard shortcut to cut or copy.')
   }
  });
  picker.addEventListener('change',()=>{
   attach(picker.files[0],apply);
   picker.value=''
  });
  box.addEventListener('paste',e=>{
   e.preventDefault();
   update();
   const data=e.clipboardData;
   if(data.files.length)attach(data.files[0],apply);
   else apply('insertText',data.getData('text/plain'))
  });
  // Do not import links, styles or markup from another page.
  box.addEventListener('drop',e=>{
   e.preventDefault();
   if(e.dataTransfer.files.length)attach(e.dataTransfer.files[0],apply);
   else apply('insertText',e.dataTransfer.getData('text/plain'))
  });
  box.addEventListener('keydown',e=>{
   if(e.isComposing)return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){
    e.preventDefault();apply('redo')
   }
  });
  for(const event of ['focus','keyup','pointerup','input'])box.addEventListener(event,update);
  box.addEventListener('blur',update);
  box.frqUpdate=update
 }
 document.addEventListener('selectionchange',()=>{
  const box=document.activeElement;
  if(box?.id==='ptDraft')box.frqUpdate?.()
 });
 return {view,read,format,mount,restoreImages,busy(){if(pending)flash('Wait for the attachment to finish saving.');return pending>0}}
})();

// APStudy controls use the existing practice draft. Each entry can have
// several text ranges or a single legacy rectangle on a diagram.
function createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,closeReference,finishHighlight}){
 const colors=['yellow','blue','pink'];
 const styles={single:'Solid',dashed:'Dashed',dotted:'Dotted',none:'None'};
 const colorOf=h=>h?(colors.includes(h.color)||h.color==='none'?h.color:'yellow'):'none';
 const lineOf=h=>h?.line==='solid'?'single':Object.hasOwn(styles,h?.line)?h.line:'none';
 const quote=h=>h.quote||h.ranges.map(r=>r.text).join(' ').trim().slice(0,500);
 const step=()=>current()?.current;
 const entries=()=>highlights(step()?.id);
 const lines=()=>$$('.pt-grid .pt-reading :is(.pt-line,th,td)');
 const available=()=>!!step()&&current().stage==='answer'&&!current().finished&&!dlg.open&&!!$('.pt-grid');
 let keyboardOpener=null;
 let lastColor='yellow',lastLine='none',popup=null,drawer=null,frame=0,held=false;
 const trash=card=>`<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none"
   stroke="${card?'#1e1e1e':'#202020'}" stroke-width="${card?1.25:1.35}" stroke-linecap="round" stroke-linejoin="round">
   <path d="${card?'M3.1 5.8h13.8M6.9 5.8V3.6c0-.8.6-1.45 1.4-1.45h3.3c.8 0 1.4.65 1.4 1.45v2.2':'M2.5 5.8h15M7 5.8V3.5c0-.9.6-1.5 1.5-1.5h3c.9 0 1.5.6 1.5 1.5v2.3'}"/>
   <path d="${card?'m4.7 8.25 1.05 8.9q.1.65.8.65h6.9q.7 0 .8-.65l1.05-8.9':'m4.6 8.1 1.3 9.1c.1.5.5.8 1 .8h6.2c.5 0 .9-.3 1-.8l1.3-9.1'}"/></svg>`;
 const ink=`<svg width="12" height="16" viewBox="0 0 24 32" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path fill="var(--annotation-ink-fill)" d="M12 2C10.5 2 2 15 2 21a10 10 0 0 0 20 0C22 15 13.5 2 12 2Z"/>
  <path fill="none" d="M12 25c3 0 4.7-2.5 4.7-5"/></svg>`;
 function paper(color){
  const [fill,fold]={yellow:['#fff4ba','#fff8d8'],blue:['#d7ebfd','#eaf4ff'],pink:['#f8d7f2','#fff5fc']}[color];
  return `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="#242024" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
   <path fill="${fill}" d="M3 2.2h14a.8.8 0 0 1 .8.8v10.5l-4.2 4.3H3a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8Z"/>
   <path fill="${fold}" d="M13.6 17.8v-3.2c0-.6.5-1.1 1.1-1.1h3.1"/>
   <path fill="none" stroke-width="1.05" d="M7.4 8.9h5.2M10 6.3v5.2"/></svg>`
 }

 // Offsets count text only. A formula moves as one unit so the mark never
 // splits a fraction, radical or superscript into invalid MathML.
 function lineParts(line){
  const parts=[];
  let offset=0;
  function visit(node){
   if(node.nodeType===Node.TEXT_NODE||node.localName==='math'){
    const start=offset;
    offset+=node.textContent.length;
    parts.push({node,start,end:offset,math:node.localName==='math'})
   }else for(const child of node.childNodes)visit(child)
  }
  visit(line);return parts
 }
 function restore(id){
  if(step()?.id!==id)return;
  const parents=new Set();
  for(const mark of $$('.pt-grid mark[data-ink]')){
   parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)
  }
  for(const parent of parents)parent.normalize();
  const byLine=new Map();
  highlights(id).forEach((h,index)=>{
   for(const r of h.ranges||[]){
    if(!byLine.has(r.line))byLine.set(r.line,[]);
    byLine.get(r.line).push({...r,index,h})
   }
  });
  const all=lines();
  for(const [n,ranges] of byLine){
   const line=all[n];if(!line)continue;
   const source=line.textContent,parts=lineParts(line);
   // Work backwards so a split leaves earlier offsets on the original node.
   for(const r of ranges.sort((a,b)=>b.start-a.start)){
    if(!r.text||source.slice(r.start,r.end)!==r.text)continue;
    for(const {node,start,end,math} of parts){
     if(start>=r.end||end<=r.start||node.parentElement.closest('mark[data-ink]'))continue;
     const mark=document.createElement('mark');
     mark.dataset.ink=mark.dataset.annotationKey=String(r.index);
     mark.dataset.color=colorOf(r.h);mark.dataset.underline=lineOf(r.h);
     if(r.h.note){mark.dataset.hasNote='';mark.title=current().finished?r.h.note:'Open text note'}
     if(math){node.before(mark);mark.append(node);continue}
     const left=Math.max(0,r.start-start),right=Math.min(node.length,r.end-start);
     if(right<=left)continue;
     const range=document.createRange();
     range.setStart(node,left);range.setEnd(node,right);range.surroundContents(mark)
    }
   }
  }
 }
 function selection(){
  if(!available())return;
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed)return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  const owner=node=>(node.nodeType===1?node:node.parentElement)?.closest('.pt-grid .pt-reading');
  if(!owner(range.startContainer)||!owner(range.endContainer))return;
  lines().forEach((line,index)=>{
   if(!range.intersectsNode(line))return;
   function at(node,offset,fallback){
    if(!line.contains(node))return fallback;
    const before=document.createRange();
    before.selectNodeContents(line);before.setEnd(node,offset);return before.toString().length
   }
   let start=at(range.startContainer,range.startOffset,0);
   let end=at(range.endContainer,range.endOffset,line.textContent.length);
   for(const part of lineParts(line)){
    if(part.math&&part.start<end&&part.end>start){
     start=Math.min(start,part.start);end=Math.max(end,part.end)
    }
   }
   const text=line.textContent.slice(start,end);
   if(text.trim())ranges.push({line:index,start,end,text})
  });
  if(!ranges.length)return;
  const index=entries().findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>
   ['line','start','end'].every(k=>h.ranges[i][k]===r[k])));
  return {range,ranges,index,owner:owner(range.startContainer)}
 }
 // Subtract the overlap without throwing away other highlighted words.
 function subtract(parts,cuts){
  for(const c of cuts)parts=parts.flatMap(r=>{
   if(r.line!==c.line||c.start>=r.end||c.end<=r.start)return [r];
   const keep=[];
   if(r.start<c.start)keep.push({...r,end:c.start,text:r.text.slice(0,c.start-r.start)});
   if(r.end>c.end)keep.push({...r,start:c.end,text:r.text.slice(c.end-r.start)});
   return keep
  });
  return parts
 }
 function change(target,update){
  const list=entries().slice(),i=target.index;
  if(i>=0){
   const next={...list[i],...update};
   if(!update||colorOf(next)==='none'&&lineOf(next)==='none'&&!next.note?.trim()){
    list.splice(i,1);target.index=-1
   }else list[i]=next
  }else if(update){
   let parts=target.ranges;
   // Preserve existing notes even when a new selection crosses a saved note.
   for(const old of list)if(old.ranges&&old.note?.trim())parts=subtract(parts,old.ranges);
   if(!parts.length)return false;
   for(let j=list.length-1;j>=0;j--){
    if(!list[j].ranges)continue;
    const ranges=subtract(list[j].ranges,parts);
    if(!ranges.length)list.splice(j,1);
    else list[j]={...list[j],ranges}
   }
   target.index=list.length;
   list.push({ranges:parts,color:'none',line:'none',...update})
  }else return false;
  setMarks(list);restore(step().id);
  return true
 }
 function hideTools(){
  if(!popup)return;
  popup.controller.abort();popup.observer.disconnect();popup.el.remove();popup=null;
  for(const el of $$('[data-annotation-active]'))el.removeAttribute('data-annotation-active')
 }
 function hideNotes(focus=false){
  if(!drawer)return;
  drawer.controller.abort();drawer.el.remove();drawer=null;
  const toggle=$('.pt-tools [data-tool=notes]');
  toggle?.setAttribute('aria-expanded','false');
  if(focus)toggle?.focus({preventScroll:true})
 }
 function reset(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;held=false;keyboardOpener=null;hideTools();hideNotes()
 }
 function position(){
  if(!popup)return;
  const {el,target}=popup;
  const anchor=target.index<0?target.range:
   target.owner?.querySelector('[data-ink="'+target.index+'"]')||$('.pt-grid [data-ink="'+target.index+'"]');
  if(!anchor||!target.owner?.isConnected){hideTools();return}
  const pane=target.owner.closest('.pt-doc,.pt-controls');
  const clip=getComputedStyle(pane).overflowY==='visible'?$('.pt-grid'):pane;
  const box=clip.getBoundingClientRect(),v=window.visualViewport;
  const x=(v?.offsetLeft??0)+8,y=(v?.offsetTop??0)+8;
  const right=x+(v?.width??innerWidth)-16,bottom=y+(v?.height??innerHeight)-16;
  const rect=Array.from(anchor.getClientRects()).find(r=>r.width>0&&r.bottom>Math.max(y,box.top)&&r.top<Math.min(bottom,box.bottom));
  el.style.visibility=rect?'visible':'hidden';
  if(!rect)return;
  const w=el.offsetWidth,h=el.offsetHeight,style=getComputedStyle(pane);
  const edge=pane.getBoundingClientRect().left+pane.clientLeft;
  let leftEdge=Math.max(x,edge),rightEdge=Math.min(right,edge+pane.clientWidth);
  const start=Math.max(x,edge+parseFloat(style.paddingLeft)),end=Math.min(right,edge+pane.clientWidth-parseFloat(style.paddingRight));
  if(end-start>=w){leftEdge=start;rightEdge=end}
  else if(rightEdge-leftEdge<w){leftEdge=x;rightEdge=right}
  const left=Math.max(leftEdge,Math.min(rightEdge-w,rect.left+(rect.width-w)/2));
  const above=rect.top-y-4,below=bottom-rect.bottom-4;
  const top=Math.max(y,Math.min(bottom-h,above<h&&below>above?rect.bottom+4:rect.top-h-4));
  el.style.left=Math.round(left)+'px';el.style.top=Math.round(top)+'px';
  const menu=el.querySelector('.bb-underline-menu');
  const down=bottom-top-h-2,up=top-y-2;
  const flip=!!menu&&menu.scrollHeight>down&&up>down;
  el.toggleAttribute('data-menu-above',flip);
  if(menu)menu.style.maxHeight=Math.max(36,Math.floor(flip?up:down))+'px'
 }

 function showNotes(index=-1){
  hideNotes();hideTools();closeReference();
  const grid=$('.pt-grid'),cards=entries().map((h,i)=>{
   if(!h.ranges||!(i===index||h.note?.trim()))return '';
   const excerpt=esc(quote(h));
   return `<article class="ap-annotation-card" data-note-annotation-key="${i}" data-color="${colorOf(h)}" data-editing="${i===index}">
    <div><div class="ap-annotation-card-head"><h3 title="${excerpt}"><span data-underline="${lineOf(h)}">${excerpt}</span></h3>
    <button type="button" aria-label="Delete note" title="Delete note" data-delete>${trash(true)}</button></div>
    <textarea class="ap-annotation-note-input" rows="1" aria-label="Note on selected text" placeholder="Notes are saved automatically." maxlength="4000">${esc(h.note||'')}</textarea></div></article>`
  }).join('');
  const el=document.createElement(cards||step().note?'section':'span');
  const controller=new AbortController(),{signal}=controller;
  drawer={el,controller};
  const button=$('.pt-tools [data-tool=notes]');
  button.setAttribute('aria-expanded','true');
  if(!cards&&!step().note){
   el.className='ap-annotation-hint';el.setAttribute('role','status');
   el.textContent='Select text to create highlights or notes';button.after(el);
   const timer=setTimeout(()=>{if(drawer?.el===el)hideNotes()},3000);
   signal.addEventListener('abort',()=>clearTimeout(timer));return
  }
  el.className='ap-annotation-drawer';el.setAttribute('aria-label','Notes');
  el.innerHTML=`<div class="ap-annotation-body">${cards}${step().note?`<div class="ap-annotation-question-card"><label for="ptNote">Question notes</label>
   <textarea id="ptNote" class="ap-annotation-note-input" rows="2" maxlength="4000">${esc(step().note)}</textarea></div>`:''}</div>
   <button type="button" class="ap-annotation-toggle" aria-label="Hide notes"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>`;
  const separator=grid.querySelector('.pt-separator'),wide=matchMedia('(min-width:1100px)');
  function layout(){
   el.classList.toggle('is-split',!!separator&&wide.matches);
   const v=window.visualViewport;
   if(v)el.style.setProperty('--notes-keyboard',Math.max(0,innerHeight-v.height-v.offsetTop)+'px')
  }
  layout();grid.insertBefore(el,separator);
  wide.addEventListener('change',layout,{signal});
  window.visualViewport?.addEventListener('resize',layout,{signal});
  const cardFor=node=>node.closest('.ap-annotation-card');
  const key=card=>Number(card.dataset.noteAnnotationKey);
  el.addEventListener('input',e=>{
   const card=cardFor(e.target);
   if(!card)return;
   const i=key(card),h=entries()[i];if(!h?.ranges)return;
   h.note=e.target.value;saveCurrent();
   for(const mark of $$('.pt-grid [data-ink="'+i+'"]')){
    mark.toggleAttribute('data-has-note',!!h.note);mark.title=h.note?'Open text note':''
   }
  });
  function cancel(){
   const dialog=el.querySelector('.ap-annotation-confirm');if(!dialog)return;
   const card=cardFor(dialog);dialog.remove();card.firstElementChild.inert=false;
   card.querySelector('[data-delete]').focus({preventScroll:true})
  }
  el.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&el.querySelector('.ap-annotation-confirm')){e.stopPropagation();cancel()}
  });
  el.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.matches('.ap-annotation-toggle'))return hideNotes(true);
   const card=cardFor(btn);
   if(btn.hasAttribute('data-delete')){
    cancel();card.firstElementChild.inert=true;
    card.insertAdjacentHTML('beforeend',`<div class="ap-annotation-confirm" role="group" aria-label="Delete This Note?">
     <h3>Delete This Note?</h3><div class="ap-annotation-confirm-actions"><button type="button" data-no>No</button><button type="button" data-yes>Yes</button></div></div>`);
    card.querySelector('[data-no]').focus({preventScroll:true})
   }else if(btn.hasAttribute('data-no'))cancel();
   else if(btn.hasAttribute('data-yes')){
    change({index:key(card)},{note:''});
    if(entries().some(h=>h.note?.trim())||step().note)showNotes();else hideNotes(true)
   }
  });
  const selected=el.querySelector('[data-editing=true]');
  if(selected){
   const body=el.firstElementChild;
   body.scrollTop+=selected.getBoundingClientRect().top-body.getBoundingClientRect().top-8;
   selected.querySelector('textarea').focus({preventScroll:true})
  }
 }
 function showTools(target){
  hideTools();
  const el=document.createElement('div'),controller=new AbortController(),{signal}=controller;
  el.className='bb-selection-tools';el.style.visibility='hidden';
  const observer=new ResizeObserver(position);
  popup={target,controller,observer,el};
  function renderTools(menu=false,focus=''){
   const h=entries()[target.index],color=colorOf(h),line=lineOf(h),label=h?.note?'Edit note':'Add note';
   el.innerHTML=`<div class="bb-selection-row" role="toolbar" aria-label="Annotate selected text">
    <div class="bb-highlight-colors" role="group" aria-label="Highlight color">
    ${colors.map(c=>`<button class="bb-selection-command" type="button" title="Highlight ${c}" aria-label="Highlight ${c}" aria-pressed="${c===color}" data-highlight="${c}"><span class="bb-highlight-swatch" data-color="${c}" aria-hidden="true">${c===color?ink:''}</span></button>`).join('')}</div>
    <div class="bb-underline-control">
     <button class="bb-selection-command bb-underline-command" type="button" data-annotation-command="underline" aria-label="Underline style: ${styles[line]}" title="Underline style" aria-haspopup="menu" aria-expanded="${menu}">
      <span class="bb-underline-glyph" aria-hidden="true">U</span><svg class="bb-underline-chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m1 3 4 4 4-4" stroke="currentColor" stroke-width="1"/></svg>
     </button>
     ${menu?`<div class="bb-underline-menu" role="menu" aria-label="Underline style">${Object.entries(styles).map(([k,name])=>`<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${line===k}" aria-label="${name}" title="${name}" data-line="${k}"><span class="bb-underline-sample" data-underline="${k}" aria-hidden="true">${k==='none'?'None':'U'}</span></button>`).join('')}</div>`:''}
    </div>
    <button class="bb-selection-command bb-remove-command" type="button" aria-label="Remove annotation" title="Remove annotation" ${h?'':'disabled'}>${trash(false)}</button>
    <button class="bb-selection-command bb-note-command" type="button" data-annotation-command="note" aria-label="${label}" title="${label}">${paper(color==='none'?lastColor:color)}</button></div>`;
   if(h)for(const mark of $$('.pt-grid [data-ink="'+target.index+'"]'))mark.setAttribute('data-annotation-active','');
   position();if(focus)el.querySelector(focus)?.focus({preventScroll:true})
  }
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  el.addEventListener('keydown',e=>{
   const menu=el.querySelector('.bb-underline-menu');
   if(e.key==='Escape'&&menu){e.stopPropagation();return renderTools(false,'.bb-underline-command')}
   if(!['ArrowLeft','ArrowRight',...(menu?['ArrowUp','ArrowDown','Home','End']:[])].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   const buttons=[...el.querySelectorAll(menu?'[data-line]':'.bb-selection-command:enabled')];
   const delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(buttons.indexOf(e.target)+delta+buttons.length)%buttons.length].focus()
  });
  el.addEventListener('click',e=>{
   const button=e.target.closest('button');if(!button||button.disabled)return;
   const {highlight,line,annotationCommand:cmd}=button.dataset;
   if(cmd==='underline'){
    const open=!el.querySelector('.bb-underline-menu');
    return renderTools(open,open?'[aria-checked=true]':'.bb-underline-command')
   }
   if(cmd==='note')return editNote(target);
   let update=null;
   if(highlight){
    const color=colorOf(entries()[target.index])===highlight?'none':highlight;
    if(color!=='none')lastColor=color;
    update={color}
   }else if(line){
    lastLine=line;
    if(line==='none'&&target.index<0)return renderTools(false,'.bb-underline-command');
    update={line}
   }
   const active=drawer?.el.querySelector('[data-editing=true] textarea');
   window.getSelection()?.removeAllRanges();finishHighlight();
   change(target,update);
   if(drawer){
    const i=entries().findIndex(h=>h.ranges&&active&&quote(h)===cardTitle(active));
    if(i>=0||entries().some(h=>h.note?.trim())||step().note)showNotes(i);else hideNotes();
    if(!popup)return
   }
   if(target.index<0)return hideTools();
   renderTools(false,line?'.bb-underline-command':!e.detail?'[data-highlight="'+highlight+'"]':'')
  });
  function cardTitle(input){return input.closest('article').querySelector('h3').title}
  $('.pt-work').append(el);renderTools();
  observer.observe(el);observer.observe(target.owner);
  document.addEventListener('scroll',position,{signal,capture:true});
  window.addEventListener('resize',position,{signal});
  for(const event of ['resize','scroll'])window.visualViewport?.addEventListener(event,position,{signal})
 }
 function editNote(target){
  window.getSelection()?.removeAllRanges();
  if(target.index<0&&!change(target,{color:lastColor,line:lastLine,note:''})){
   target.index=entries().findIndex(h=>h.ranges&&subtract(target.ranges,h.ranges).length===0)
  }
  if(target.index>=0)showNotes(target.index)
 }
 function toggle(){
  const target=popup?.target||selection();
  if(target)return editNote(target);
  if(drawer)return hideNotes(true);
  if(available())showNotes()
 }
 function highlightSelection(){
  const target=popup?.target||selection();
  if(target&&target.index<0)change(target,{color:lastColor,line:lastLine});
  window.getSelection()?.removeAllRanges();hideTools();finishHighlight()
 }
 function queue(){
  if(frame||held||!available()||popup?.el.contains(document.activeElement))return;
  frame=requestAnimationFrame(()=>{
   frame=0;if(held||!available())return;
   const target=selection();
   if(target)showTools(target);
   else if(popup?.target.index<0)hideTools()
  })
 }
 document.addEventListener('selectionchange',()=>{if(!held&&(!window.getSelection()?.isCollapsed||popup?.target.index<0))queue()});
 document.addEventListener('pointerdown',e=>{
  if(!available()||e.target.closest('.bb-selection-tools,[data-tool=notes],[data-act=applyHighlight]'))return;
  keyboardOpener=null;hideTools();held=!!e.target.closest('.pt-reading')
 });
 document.addEventListener('pointercancel',()=>{held=false});
 document.addEventListener('pointerup',e=>{
  if(!held)return;
  held=false;
  const mark=e.target.closest('[data-ink]');
  if(mark&&window.getSelection()?.isCollapsed&&available()){
   const index=Number(mark.dataset.ink);
   showTools({owner:mark.closest('.pt-reading'),index,ranges:entries()[index].ranges})
  }else queue()
 });
 document.addEventListener('keydown',e=>{
  if(!available())return;
  if(e.key==='Escape'&&(popup||drawer)){
   e.stopImmediatePropagation();e.preventDefault();
   if(popup){
    hideTools();window.getSelection()?.removeAllRanges();
    if(keyboardOpener?.isConnected)keyboardOpener.focus({preventScroll:true});
    keyboardOpener=null
   }else hideNotes(true)
  }else if(e.ctrlKey&&e.key.toLowerCase()==='h'&&!e.target.closest('input,textarea,[contenteditable]')){
   e.preventDefault();
   if(frame)cancelAnimationFrame(frame);frame=0;
   if(!popup){const selected=selection();if(selected)showTools(selected)}
   if(popup&&popup.el.style.visibility==='visible'){
    keyboardOpener=document.activeElement;
    popup.el.querySelector('.bb-selection-command:enabled').focus({preventScroll:true})
   }else toggle()
  }
 });
 return {reset,restore,toggle,hideTools,hideNotes,highlightSelection}
}

// Practice Book reader. Original question and
// scoring-guide regions are loaded separately, including in the offline ZIP.
const practiceUI=(()=>{
 const bank=PRACTICE,byId=new Map(bank.map(q=>[q.id,q]));
 const inReader=()=>page==='practice';
 const t=(en,zh)=>inReader()||page==='mock'?en:trLevel(en,zh);
 const topicName=x=>inReader()?x.en||x.name:x.name;
 const topics=new Map(T.map(x=>[x.ref,x]));
 const byTopic=new Map(T.map(x=>[x.ref,bank.filter(q=>practiceRef(q,x.ref)===x.ref)]));
 const refOf=e=>practiceRef(byId.get(e.id),e.ref);
 const itemPath=(q,ref)=>'practice/item/'+q.id+(ref&&ref!==q.ref?'/'+topics.get(ref).id:'');
 const newSeed=()=>(Math.random()*2**31)|0;
 let upcoming=newSeed();
 const levelsByKind=Object.fromEntries(['MCQ','FRQ'].map(kind=>[kind,new Set(bank.filter(q=>q.kind===kind).map(q=>String(q.level)))]));
 const levels=['','Foundation','Standard','Challenge'];
 const labels=levels;
 // The dashboard reads the same stats for every row. Share one plan until
 // an attempt, a manual mark, or the next due time changes the inputs.
 let snapshot;
 function plan(){
  const now=Date.now(),revision=study.revision();
  if(snapshot&&snapshot.revision===revision&&snapshot.done===state.done&&now>=snapshot.at&&now<snapshot.until)return snapshot.p;
  const mistakes=study.mistakes();
  const p=practicePlan(bank,study.events(),mistakes,now,T.filter(done).map(x=>x.ref));
  const until=mistakes.find(e=>e.due>now)?.due??Infinity;
  snapshot={at:now,until,revision,done:state.done,p};
  return p
 }
 const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const prefix='wlsa-ap1-practice-v1-';
 function load(k,fallback,store='localStorage'){
  try{return JSON.parse(window[store].getItem(prefix+k))??fallback}catch{return fallback}
 }
 function saveLocal(k,v,store='localStorage'){
  try{window[store].setItem(prefix+k,JSON.stringify(v))}catch{temporary=true}
 }
 const refs=load('stars',[]);
 let starRefs=load('starRefs',{});
 let stars=new Set(Array.isArray(refs)?refs.filter(k=>byId.has(k)):[]);
 const banks={'':'All practice',wb:'Practice Book',apb:'AP Physics B style',bowl:'PhysicsBowl style',bpho:'BPhO adaptations',graphs:'Graph practice'};
 const sources=Object.keys(banks);
 const sourceName=q=>banks[practiceSource(q)];
 const fresh=()=>({unit:1,term:'',kind:'',level:'',src:load('source',''),focus:'',advanced:false});
 let browse={...fresh(),...load('browse',{},'sessionStorage')};
 if(!U[browse.unit-1]||typeof browse.term!=='string')browse=fresh();
 if(!sources.includes(browse.src))browse.src='';
 // Keep a separate in-progress round per source. Migrate pre-selector rounds on first use.
 const roundKey=src=>src?'round-'+src:'round';
 const previous=load('round',null);
 if(previous?.filters?.src&&sources.includes(previous.filters.src)){
  const src=previous.filters.src;
  if(!load(roundKey(src),null))saveLocal(roundKey(src),previous);
  if(!temporary)saveLocal('round',null);
  if(location.hash==='#practice/round'){
   browse.src=src;saveLocal('source',src);saveLocal('browse',browse,'sessionStorage')
  }
 }
 // A round has a stable order. Selection reads completed attempts only.
 const active=()=>run&&!run.finished;
 const draftKey=a=>a.mode==='single'?'single-'+a.items[0].id:roundKey(a.filters.src);
 const valid=e=>byId.has(e?.id);
 const current=()=>page==='mock'?null:recordView||(route[1]==='item'?solo:run);
 let solo=null,recordView=null,clockOwner=null,startedAt=0,clockId,clockHidden=false;
 function bind(a){
  // A choice made on the retired two-answer prompt cannot answer a new question.
  if(!a.finished)for(const e of a.items){
   const q=byId.get(e.id);
   if(q.kind==='MCQ')e.elimination??=true;
   const version=q.promptVersion;
   if(!version||e.promptVersion===version)continue;
   if(e.answer||e.removed?.length||e.marks?.length){
    e.previousDraft={answer:e.answer,removed:e.removed,marks:e.marks};
    delete e.answer;delete e.removed;delete e.marks
   }
   e.promptVersion=version
  }
  // Keep one copy of each response when serializing a sitting.
  Object.defineProperty(a,'current',{get(){return this.items[this.index]},configurable:true});
  return a
 }
 function create(options,items){
  const uid=Date.now().toString(36)+'-'+newSeed().toString(36);
  return bind({uid,mode:options.mode,filters:options.filters,items,index:0,stage:'answer',elapsed:0,finished:false})
 }
 function saveDraft(q,value){
  const a=current();
  if(!a?.current||a.finished||a.current.id!==q.id)return;
  a.current.draft=value;saveCurrent()
 }
 function saveBrowse(){saveLocal('browse',browse,'sessionStorage')}
 function resumeDraft(a){
  if(!a?.uid||!['answer','check'].includes(a.stage)||!Array.isArray(a.items)||!a.items.every(e=>valid(e)&&!e.graded)||!a.items[a.index]||a.finished||study.attempt(a.uid))return null;
  return bind(a)
 }
 function fill(options,items,limit,p=plan()){
  while(items.length<limit){
   const pick=p.next({...options,steps:items});
   if(!pick)break;
   items.push(pick)
  }
  // Daily practice permits navigation between both sections.
  return items.sort((a,b)=>Number(byId.get(a.id).kind==='FRQ')-Number(byId.get(b.id).kind==='FRQ'))
 }
 function restoreRound(){
  const data=load(roundKey(browse.src),null);
  if(data?.uid)return resumeDraft(data);
  if(!data||data.finished||!valid(data.current)||!Array.isArray(data.steps))return null;
  // Old rounds may already have posted grades. Keep them in their original log.
  const occupied=[...data.steps,data.current].filter(valid);
  const remaining=Math.max(0,data.limit-occupied.length);
  const extras=fill(data,[...occupied],occupied.length+remaining).filter(x=>!occupied.includes(x));
  const items=data.current.graded?extras:[{id:data.current.id,ref:refOf(data.current),
    answer:data.current.answer,removed:data.current.removed,draft:load('draft-'+data.current.id,'')},...extras];
  if(!items.length)return null;
  return create(data,items)
 }
 let run=null;
 function saveCurrent(){
  const a=current();
  if(!a||a.finished)return;
  const key=draftKey(a),saved=load(key,null);
  if(study.attempt(a.uid)||saved?.uid&&saved.uid!==a.uid&&a.saved)return;
  a.saved=true;
  const warn=!temporary;
  saveLocal(key,a);
  if(warn&&temporary)flash('Storage is full or unavailable. Keep this tab open and copy your work.')
 }
 function saveClock(stop=false){
  if(!clockOwner)return;
  const a=clockOwner,now=Date.now(),ms=Math.max(0,now-startedAt);
  a.elapsed+=ms;a.current.ms=(a.current.ms||0)+ms;startedAt=now;
  if(!a.finished&&!study.attempt(a.uid)&&a.saved){
   const key=draftKey(a),saved=load(key,null);
   if(!saved?.uid||saved.uid===a.uid)saveLocal(key,a)
  }
  if(stop){clockOwner=null;clearTimeout(clockId)}
 }
 const duration=ms=>{
  const seconds=Math.floor(ms/1000),pad=n=>String(n).padStart(2,'0');
  return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
 };
 function timerText(){
  return clockHidden?'—:——':duration(clockOwner?clockOwner.elapsed+Date.now()-startedAt:0)
 }
 function startClock(a){
  if(!a||clockOwner===a||a.finished)return;
  saveClock(true);
  clockOwner=a;startedAt=Date.now();
  function tick(){
   if(clockOwner!==a)return;
   const el=$('.pt-clock [role=timer]');
   if(el)el.textContent=timerText();
   clockId=setTimeout(tick,1000)
  }
  clockId=setTimeout(tick,1000)
 }
 window.addEventListener('pagehide',()=>saveClock(true));
 window.addEventListener('pageshow',()=>{if(inReader()&&$('.pt-clock'))startClock(current())});
 function filled(value){
  if(typeof value==='string')return !!value.replace(/[\s\u200B\uFEFF]/g,'');
  return Array.isArray(value)&&(value[0]==='img'||value.slice(1).some(filled))
 }
 function answered(step){
  const q=byId.get(step.id);
  return q.kind==='MCQ'?step.answer?.length===q.key.length:filled(step.draft)
 }
 function start(mode,filters={},redirect=false){
  filters={...filters,src:browse.src};
  const p=plan(),options={mode,filters,seed:mode==='smart'?upcoming:newSeed()};
  const limit=mode==='repeat'&&filters.src==='graphs'&&!filters.ref?bank.filter(q=>inBank(q,'graphs')).length:filters.kind==='FRQ'?2:5;
  let items=fill(options,[],limit,p);
  if(!items.length&&mode==='topic'){options.mode='repeat';items=fill(options,[],limit,p)}
  if(!items.length){
   if(!redirect)return flash('No matching questions left.');
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  if(active()&&typeof window.confirm==='function'&&!window.confirm('Replace the unfinished round? Your submitted attempts will stay in history.')){
   if(!redirect)return;
   history.replaceState(null,'','#practice');route=['practice'];return directory()
  }
  saveClock(true);
  run=create(options,items);recordView=null;upcoming=newSeed();
  run.saved=true;saveLocal(draftKey(run),run);
  if(redirect){
   history.replaceState(null,'','#practice/round');route=['practice','round'];
   return question(run)
  }
  goto('practice/round')
 }
 function jumpTo(node){$(node)?.scrollIntoView({block:'start',behavior:'instant'})}
 function repaint(focus=''){render(true);if(focus)jumpTo(focus)}
 function navigate(i,stage){
  const a=current();
  if(!a||!Number.isInteger(i)||!a.items[i]||frqEditor.busy())return;
  if(dlg.open)dlg.close();
  saveClock();a.index=i;a.stage=stage||(a.finished?'feedback':'answer');
  saveCurrent();render()
 }
 function submitRound(){
  const a=current();
  if(!a||a.finished||a.stage!=='check'||frqEditor.busy()||!a.items.every(answered))return;
  if(dlg.open)dlg.close();
  destroyCalc();readerTop=null;saveClock(true);
  if(!study.attempt(a.uid)){
   for(const e of a.items){
    const q=byId.get(e.id);
    e.graded=true;
    if(q.kind==='MCQ'){e.ok=e.answer===q.key;e.key=q.key}
   }
   a.finished=true;a.at=Date.now();a.stage='score';
   study.submit(a)
  }
  if(!study.isTemporary()&&load(draftKey(a),null)?.uid===a.uid)saveLocal(draftKey(a),null);
  if(a===run)run=null;
  if(a===solo)solo=null;
  goto('practice/record/'+a.uid)
 }
 function markFRQ(ok){
  const a=current(),e=a?.current;
  if(!a?.finished||a.revoked||a.stage!=='feedback'||typeof e.ok==='boolean'||byId.get(e.id).kind!=='FRQ')return;
  if(study.assess(a.uid,e.id,ok)){e.ok=ok;render(true)}
 }
 function retryAttempt(){
  const previous=recordView;
  if(!previous)return;
  if(previous.mode==='single'){
   const old=previous.items[0];
   goto(itemPath(byId.get(old.id),old.ref));return
  }
  if(active()&&!window.confirm('Replace the unfinished round and start again?'))return;
  setSource(previous.filters.src||'');
  run=create(previous,previous.items.map(({id,ref})=>({id,ref})));
  run.saved=true;saveLocal(draftKey(run),run);goto('practice/round')
 }
 function leave(){
  clearPreloads();annotations.reset();destroyCalc();readerTop=null;
  saveClock(true);solo=null;recordView=null
 }
 run=restoreRound();
 const mastery=ref=>plan().status(ref)?.ready;
 const eligible=x=>{
  const mc=byTopic.get(x.ref).filter(q=>q.kind==='MCQ');
  return mc.length>=3&&mc.filter(q=>q.level>=2).length>=2
 };
 const capacity=u=>(u?.topics||T).filter(eligible).length;
 const masteredCount=u=>{
  const p=plan();return (u?.topics||T).filter(x=>p.status(x.ref).ready).length
 };
 const num=n=>n.toLocaleString('en-US');
 const amount=n=>num(n)+(n===1?' question':' questions');
 const cta=(what,text,kind='blue')=>`<button type="button" class="btn ${kind}" data-act="${what}">${text}</button>`;
 const goto=hash=>{if(location.hash==='#'+hash)render();else location.hash=hash};
 const original=x=>classicLink('levels/'+x.id+'/1',x.ref+' · '+t('Original practice','原创分层练习')).replace('?lang=zh#',inReader()?'?lang=en#':'?lang=zh#');
 const topicLink=x=>!byTopic.get(x.ref)?.length?original(x):active()&&refOf(run.current)===x.ref?
  btn('practice/round',t('Return to your round','回到本轮练习')+' · '+x.ref,'Play'):
  btn('practice/topic/'+x.id,t('Practice','练习')+' '+x.ref+' · '+x.name,'NotebookPen');
 const star=(q,ref)=>`<button class="mark pt-star ${stars.has(q.id)?'filled':''}" aria-pressed="${stars.has(q.id)}"
  data-star="${q.id}" data-focus="${practiceRef(q,ref)}" aria-label="${stars.has(q.id)?t('Remove bookmark','取消收藏'):t('Bookmark','收藏题目')}">${ic('Bookmark',22)}</button>`;
 function sourceNote(){
  return t('Practice Book includes earlier exam questions. Graph practice, AP Physics B style and PhysicsBowl style contain original questions. BPhO items are adapted from British Physics Olympiad papers under CC BY 4.0. Source links appear with the explanations after submission.','专项练习选自 AP Physics 1 Practice Workbook，含往年题与改编题。难度由本站估计。原创分层练习与原有记录单独保留。')
 }
 const inBank=(q,src=browse.src)=>!src||practiceSource(q)===src;
 const activeDue=p=>[...p.due].filter(key=>inBank(byId.get(key))).length;
 function bankPicker(items=bank){
  return '<label class="pt-bank-filter">Source <select data-filter="src">'+
   sources.map(key=>'<option value="'+key+'" '+(key===browse.src?'selected':'')+'>'+
    banks[key]+' · '+num(items.filter(q=>inBank(q,key)).length)+'</option>').join('')+'</select></label>'
 }
 function setSource(src){
  const changed=browse.src!==src;
  browse.src=src;
  saveLocal('source',src);saveBrowse();
  if(changed)run=restoreRound()
 }
 function switchBank(src){
  if(!sources.includes(src)||browse.src===src)return;
  if(src&&src!=='wb'&&browse.kind==='FRQ'){browse.kind='';browse.focus=''}
  setSource(src);
  render(true);
  $('[data-filter="src"]')?.focus({preventScroll:true})
 }
 function locator(q){return q.label||'Workbook 1'}
 const badge=q=>`<span class="pt-source pt-source-${practiceSource(q)}">${sourceName(q)}</span>`;
 function citation(q){
  if(q.src!=='wb')return '<span class="pt-origin">'+badge(q)+'<span>'+esc(q.id)+'</span></span>';
  const number=q.label?'':' · Q'+q.n;
  return `<span class="pt-origin" title="${esc(q.questionPdf)}">${badge(q)}<span>${esc(locator(q))} · p. ${q.page}${number}</span></span>`
 }
 const sourceTag=q=>`<span class="pt-origin">${badge(q)}</span>`;
 const difficultyInfo=['',
  'Read a value, apply a definition or use one relationship.',
  'Choose a model, interpret a graph or connect two steps.',
  'Combine constraints, justify a derivation or design an experiment.'];
 const label=q=>`<span class="pt-type" title="${q.focus?groups[q.focus][1]:q.kind}">${q.kind}${q.focus?' · '+q.focus:''}</span><span class="pt-level pt-l${q.level}" title="${difficultyInfo[q.level]}">${labels[q.level]}</span>`;
 function levelHelp(){
  return `<details class="pt-help"><summary>${ic('Info',18)}${t('How selection and difficulty work','难度和选题是怎么定的？')}</summary>
   <dl>${labels.slice(1).map((label,i)=>`<div><dt>${label}</dt><dd>${difficultyInfo[i+1]}</dd></div>`).join('')}</dl>
   <p>${t('Difficulty is a site estimate of the full question. An FRQ can appear under several topics. Reviews follow the selected topic, and the total counts the question once.','难度按整题预估。跨考点 FRQ 会标出对应小问，按所选考点分别复习，题库总数只计一次。')}</p>
   <p>${t('Automatic practice prioritizes due reviews, then weak and untested topics. It skips topics you marked as known unless a mistake needs attention. Results guide the next round.','自动选题优先安排到期错题、薄弱考点和未测考点。手动标记已掌握的考点会跳过，有错题时再安排。答错后会尽量换一道同考点的题巩固。')}</p>
   <p>${t('The dashboard counts only topics with enough distinct MCQs to meet the target. For topics without workbook questions, use original practice.','达标统计仅计入选择题数量和难度足够的考点。没有练习册题目的考点可使用原创分层练习。')}</p>
   <p>${t('Meet the target by getting three different MCQs right on the first try in a row, including two at Standard or above, with no review due. FRQs are self-checked and excluded from accuracy.','连续 3 道不同的选择题首次作答正确，其中至少 2 道为标准或综合，且没有到期错题，即为练习达标。FRQ 自评不计入正确率。')}</p>
   <p>${t('In FRQ filters, choose the skill you want to train. Each prompt has one main focus assigned here, including older questions with several types of tasks.','选中 FRQ 后，可在筛选中指定训练重点。每题按主要任务归入一类，旧题可能涉及多项能力。')}</p>
   <p>${sourceNote()}</p></details>`
 }
 function suggest(p){
  return p.next({seed:upcoming,filters:{src:browse.src}})
 }
 function focus(){const q=suggest(plan());return q?T.indexOf(topics.get(q.ref)):-1}
 function nextStep(i){
  if(active())return `<h2>${t('Continue your round','继续上次练习')} · ${banks[browse.src]}</h2>${btn('practice/round',t('Resume','继续练习'),'Play')}`;
  if(i<0)return `<h2>${t('No reviews due','暂无到期复习')}</h2>${btn('practice',nav.practice)}`;
  const x=T[i];
  return `<b>${t('Up next','下一步')} · ${x.ref} · ${banks[browse.src]}</b><h2>${topicName(x)}</h2>${btn('practice/auto',t('Start a round','开始练习'),'Play')}`;
 }
 function recommendation(p){
  const q=active()?{ref:refOf(run.current)}:suggest(p),first=![...p.latest.keys()].some(key=>inBank(byId.get(key))),due=activeDue(p);
  const s=q?p.status(q.ref):null;
  let title,sub,action;
  if(active()){
   title=t('Continue','继续练习')+' · '+topicName(topics.get(q.ref));
   sub=t('Saved at question ','上次练到第 ')+(run.index+1)+t(' of ',' 题，共 ')+run.items.length+t('',' 题');
   action=btn('practice/round',t('Resume','继续练习'),'Play');
  }else if(browse.src==='graphs'){
   title='Graph practice';
   sub='One question from each unit. Submit the full set to see the solutions.';
   action=cta('graphs','Practice all '+bank.filter(q=>inBank(q,'graphs')).length+ic('ChevronRight',19));
  }else if(!q){
   title=t('All caught up','暂时没有待练考点');
   sub=t('Choose a topic below to practice it again or try a free response.','可以从下方自选考点进阶，或试试自由回答题。');
   action=browse.src&&browse.src!=='wb'?cta('allSources','Show all practice'):cta('frqs',t('Find FRQs','查看 FRQ'));
  }else if(first){
   title=t('Start with a 5-question check','先用 5 题，找到薄弱点');
   sub=t('Answer the full set, then submit to see feedback.','跨单元抽题，答错后换一道同考点的题巩固。');
   action=cta('auto',t('Start check','开始诊断')+ic('ChevronRight',19));
  }else{
   title=(due?t('Review','优先复习'):s.weak?t('Focus on','重点巩固'):t('Try next','建议练习'))+' · '+q.ref+' '+topicName(topics.get(q.ref));
   sub=due? (inReader()?amount(due)+' due. Correct them, then review after 1, 3 and 7 days.':due+' 道题待复习，订正后间隔 1、3、7 天再练。'):
     t('Up to 5 questions across the course. Topics you know are skipped.','全科选题，每轮最多 5 题，自动跳过已掌握的考点。');
   action=cta('auto',t('Start round','开始练习')+ic('ChevronRight',19));
  }
  return `<section class="pt-next">
   <div><h2>${title}</h2><p>${sub}</p></div>
   <img src="${img('1.webp')}" alt="">${action}
  </section>`
 }
 const stateText=(s,x)=>s.due.some(k=>inBank(byId.get(k)))?['due',t('Review due','待复习')]:s.ready?['ok',t('Proficient','已达标')]:
  s.weak?['due',t('Needs work','需巩固')]:done(x)?['ok',t('Marked known','已标掌握')]:
  s.seen.size?['on',t('In progress','练习中')]:['',t('New','未练习')];
 function topicRow(x,p,filters={}){
  const matches=byTopic.get(x.ref).filter(q=>p.matches(q,filters)),mc=matches.filter(q=>q.kind==='MCQ').length,fr=matches.length-mc;
  if(!matches.length)return !filters.src&&!byTopic.get(x.ref).length&&!filters.kind&&!filters.level?original(x):'';
  const s=p.status(x.ref),[status,txt]=stateText(s,x);
  const counts=[mc?'MCQ '+mc:'',fr?'FRQ '+fr:''].filter(Boolean).join('　');
  const available=matches.some(q=>p.available(q,'topic',x.ref));
  const text=available?t('Practice','练习'):t('Redo','重练');
  const tag=`<span class="pt-code">${x.ref}</span><span class="pt-topic-title"><strong>${topicName(x)}</strong><span>${counts}</span></span>
  <span class="pt-status ${status}">${txt}</span><span class="pt-go">${text} ${ic('ChevronRight',17)}</span>`;
  return `<button class="pt-topic" type="button" data-choose="${x.id}" data-mode="${available?'topic':'repeat'}">${tag}</button>`
 }
 function unitLinks(u){
  const p=plan();
  const rows=u.topics.map(x=>topicRow(x,p,{src:browse.src})).join('');
  const items=[...new Set(u.topics.flatMap(x=>byTopic.get(x.ref)))];
  return bankPicker(items)+`<div class="pt-list">${rows||noSourceItems()}</div>`
 }
 const clean=s=>norm(s).replace(/['’·，、]/g,'');
 function searchTopics(q){
  const val=clean(q);
  if(!val)return U[browse.unit-1].topics;
  const short={'牛一':'2.4','牛二':'2.5','牛三':'2.3','转动牛二':'5.6'};
  if(Object.hasOwn(short,val))return [topics.get(short[val])];
  const unitNumber=/^(?:unit|u|第)?([1-8])(?:单元)?$/.exec(val);
  if(unitNumber)return U[Number(unitNumber[1])-1].topics;
  const matches=T.map(x=>{
   const direct=clean(TOPIC_NAMES[x.ref]);
   const extra=clean(searchTerms(x.ref));
   const u=unit(x);
   const score=x.ref===val?5:x.ref.startsWith(val)?4:direct.includes(val)?3:extra.includes(val)?2:
    clean(u.name+' '+titles[u.n-1]+' unit '+u.n).includes(val)?1:0;
   return {x,score}
  });
  return matches.filter(o=>o.score).sort((a,b)=>b.score-a.score).map(o=>o.x)
 }
 const inputs=()=>({level:browse.level,src:browse.src,kind:browse.kind,focus:browse.kind==='FRQ'?browse.focus:''});
 function listBody(){
  const p=plan(),term=browse.term.trim(),u=U[browse.unit-1],filters=inputs();
  const candidates=searchTopics(term);
  const matches=candidates.map(x=>topicRow(x,p,filters)).filter(Boolean);
  const elsewhere=!matches.length&&browse.src&&candidates.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,{...filters,src:''})));
  const other=!term&&!matches.length&&U.find(unit=>unit.topics.some(x=>byTopic.get(x.ref).some(q=>p.matches(q,filters))));
  return `<div class="pt-browse">
   <div class="pt-units" aria-label="${t('Units','单元')}">${U.map(a=>`<button data-unit="${a.n}" aria-pressed="${!term&&u===a}"><span>${String(a.n).padStart(2,'0')}</span>${titles[a.n-1]}</button>`).join('')}</div>
   <section class="pt-topics"><div class="pt-title"><h2>${term?t('Matching topics','匹配考点'):titles[u.n-1]}</h2>
   <span role="status">${matches.length}${t(' topics',' 个考点')}</span></div>
   ${matches.length?`<div class="pt-list">${matches.join('')}</div>`:
     elsewhere?`<div class="pt-none"><strong>${banks[browse.src]}${t(' has no matches',' 暂无匹配题目')}</strong>
       <p>${t('Keep the topic and filters to see questions in the other bank.','保留考点和筛选条件，可查看另一题库的匹配题目。')}</p>
       ${cta('allSources',t('Show all banks','查看全部题库'))}</div>`:
     other?`<div class="pt-none"><strong>${t('No matches in this unit','本单元没有匹配题目')}</strong><p>${t('Try another unit or adjust the filters.','可切换单元或调整筛选条件。')}</p>
       <button type="button" class="btn blue" data-switch="${other.n}">${other.n} · ${titles[other.n-1]} ${ic('ChevronRight',17)}</button></div>`:
     `<div class="pt-none"><strong>${t('No topics match those filters','没有符合条件的题目')}</strong><p>${t('Try another keyword, source or difficulty.','试试更短的关键词，或放宽难度和来源限制。')}</p>${cta('clear',t('Reset filters','重置筛选'),'quiet')}</div>`}
   </section></div>`
 }
 const select=(key,title,items)=>`<label>${title}<select data-filter="${key}">${items.map(([val,txt])=>`<option value="${val}" ${key==='level'&&val&&browse.kind&&!levelsByKind[browse.kind]?.has(val)?'disabled':''} ${String(browse[key])===val?'selected':''}>${txt}</option>`).join('')}</select></label>`;
 function filtersBar(){
  const count=Number(!!browse.level)+Number(!!inputs().focus);
  return `<div class="pt-toolbar"><label class="pt-search">${ic('Search',22)}
   <input id="ptQuery" type="search" autocomplete="off" placeholder="${t('Find a topic, e.g. friction or 2.7','搜索考点，如「摩擦力」「牛二」或 2.7')}" aria-label="${t('Search all topics','搜索全部考点')}" value="${esc(browse.term)}"></label>
   <div class="pt-kinds" role="group" aria-label="${t('Format','题型')}">${(browse.src&&browse.src!=='wb'?['','MCQ']:['','MCQ','FRQ']).map(v=>`<button type="button" aria-pressed="${v===browse.kind}" data-kind="${v}">${v||t('All','全部')}</button>`).join('')}</div>
   <button class="pt-toggle" aria-expanded="${!!browse.advanced}" aria-controls="ptOptions" data-act="filters">${ic('SlidersHorizontal',19)}${t('Filters','筛选')}${count?' · '+count:''}</button></div>
   <div class="pt-options" id="ptOptions" ${browse.advanced?'':'hidden'}>
   ${select('level',t('Difficulty','难度'),[['',t('All','全部')],...labels.slice(1).map((l,i)=>[String(i+1),l])])}
   ${browse.kind==='FRQ'?select('focus',t('FRQ focus','训练重点'),[['',t('All','全部')],...Object.entries(groups).map(([code,labels])=>[code,code+' · '+labels[1]])]):''}
   ${cta('clear',t('Reset','重置'),'quiet')}</div>`
 }
 function totals(){
  const p=plan(),filters=inputs(),items=bank.filter(q=>p.matches(q,filters));
  const refs=new Set(items.flatMap(q=>[q.ref,...Object.keys(q.parts||{})]));
  return refs.size+t(' topics',' 个考点')+' · '+amount(items.length)
 }
 function resumeSingles(){
  const drafts=bank.filter(q=>resumeDraft(load('single-'+q.id,null)));
  return drafts.length?`<details class="pt-recent"><summary>Saved individual questions (${drafts.length})</summary>
   ${drafts.map(q=>itemRow(q,'Resume',load('single-'+q.id,null)?.items?.[0]?.ref)).join('')}</details>`:''
 }
 function directory(){
  const p=plan(),due=activeDue(p);
  requestAnimationFrame(showUnit);
  return `<div class="pt-hub"><div class="pt-heading">
   <h1>AP Physics 1 Practice</h1>${bankPicker()}<a href="#practice/wrong">${ic('History',20)}${t('Review','错题本')}${due?`<b>${due}</b>`:''}</a>
   </div>${recommendation(p)}${attemptHistory()}${resumeSingles()}
   <div class="pt-by-topic"><h2>${t('Choose a topic','按考点练习')}</h2><span id="ptTotals" aria-live="polite">${totals()}</span></div>
   <div id="ptFilter">${filtersBar()}</div>
   <div id="ptBody">${listBody()}</div>
   ${levelHelp()}</div>`
 }
 function updateList(all=false){
  if(!$('#ptBody'))return;
  saveBrowse();
  if(all){
   $('#ptFilter').innerHTML=filtersBar();
   $('#ptTotals').textContent=totals()
  }
  $('#ptBody').innerHTML=listBody();
  showUnit()
 }
 function showUnit(){
  const rail=$('.pt-units'),selected=$('.pt-units [aria-pressed="true"]');
  if(!selected||rail.scrollWidth<=rail.clientWidth)return;
  const a=rail.getBoundingClientRect(),b=selected.getBoundingClientRect();
  if(b.right>a.right-6)rail.scrollLeft+=b.right-a.right+6;
  if(b.left<a.left+6)rail.scrollLeft+=b.left-a.left-6
 }

 function itemRow(q,note='',ref=q.ref){
  const x=topics.get(practiceRef(q,ref)),url=itemPath(q,x.ref);
  return `<div class="pt-item"><a href="#${url}"><span><strong>${x.ref}　${topicName(x)}</strong>${citation(q)}</span>
  <span>${q.kind} · ${labels[q.level]}</span><b>${note||t('Practice','练习')} ${ic('ChevronRight',17)}</b></a>${star(q,x.ref)}</div>`
 }
 function noSourceItems(){
  return `<div class="pt-none"><p>${t('No questions from this bank here.','当前题库在这里没有题目。')}</p>${cta('allSources',t('Show all banks','查看全部题库'),'quiet')}</div>`
 }
 function saved(){
  if(!stars.size)return '';
  const items=[...stars].reverse().map(k=>byId.get(k));
  const rows=items.filter(q=>inBank(q)).map(q=>itemRow(q,'',starRefs[q.id])).join('');
  return bankPicker(items)+`<div class="pt-list pt-bookmarks">${rows||noSourceItems()}</div>`
 }
 const back=()=>`<a class="pt-back" href="#practice">${ic('ChevronRight',18)}${t('All topics','返回专项练习')}</a>`;
 function wrong(){
  const queue=study.mistakes(),items=[...new Set(queue.map(m=>byId.get(m.key)))];
  const all=queue.filter(m=>inBank(byId.get(m.key))),due=all.filter(m=>m.due<=Date.now());
  const soon=all.filter(m=>m.due>Date.now());
  const dueItems=new Set(due.map(m=>m.key)).size;
  const date=at=>new Date(at).toLocaleDateString('en-US',{month:'short',day:'numeric'});
  const show=items=>`<div class="pt-list">${items.map(m=>itemRow(byId.get(m.key),m.due>Date.now()?date(m.due):t('Retry','重做'),m.ref)).join('')}</div>`;
  return `<div class="pt-hub">${back()}<div class="pt-heading"><h1>${t('Review','错题本')}</h1>${bankPicker(items)}
    ${due.length?cta('review',t('Practice due items','复习到期题')+' · '+Math.min(5,dueItems)):''}</div>
   ${all.length?`<p class="pt-explain">${t('After a correction, retry at intervals of 1, 3 and 7 days. Early retries do not advance the schedule.','订正后依次间隔 1、3、7 天再练。提前答对不会跳过下一次复习。')}</p>
    ${dueItems<due.length?`<p class="pt-explain">${t('Different topics on the same FRQ are reviewed separately. Each question appears once per round.','同一道 FRQ 的不同考点分开复习，本轮每道题只出现一次。')}</p>`:''}
    <h2 class="pt-section">${t('Due now','现在复习')} · ${due.length}</h2>
    ${due.length?show(due):`<p>${t('Nothing due today.','今天没有到期的错题。')}</p>`}
    ${soon.length?`<h2 class="pt-section">${t('Coming up','等待复习')} · ${soon.length}</h2>${show(soon)}`:''}`:
    queue.length?noSourceItems():empty(t('No mistakes yet','暂无错题'),t('Missed choices and free responses marked for review will appear here.','答错的选择题和自评需复习的 FRQ 会出现在这里。'),'practice',t('Choose a topic','选择考点'))}</div>`
 }
 function choose(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||current().stage!=='answer'||step.graded||!q.choices.includes(letter))return;
  const selected=new Set(step.answer||'');
  if(q.key.length===1)step.answer=letter;
  else{
   if(selected.has(letter))selected.delete(letter);
   else if(selected.size<q.key.length)selected.add(letter);
   else{flash(t('Deselect a choice first.','请先取消一个选项。'));return}
   step.answer=[...selected].sort().join('')
  }
  step.removed=step.removed?.filter(ch=>ch!==letter);
  saveCurrent();
  refreshChoices(step,'[data-option="'+letter+'"]')
 }
 function partControls(q,step,answer=false){
  if(!q.positions)return '';
  const focus=q.parts?.[refOf(step)];
  const selected=step.part||focus?.[0]?.toLowerCase();
  const highlighted=new Set((focus||'').toLowerCase().split(',').flatMap(label=>{
   const [first,last]=label.split('–');
   return Object.keys(q.positions).filter(k=>k>=first&&k<=(last||first))
  }));
  if(!focus&&q[answer?'a':'q'].length===1)return '';
  const title=answer?t('Scoring','评分定位'):focus?t('Focus on','重点做'):t('Jump to part','小问定位');
  const parts=Object.keys(q.positions).filter(k=>!focus||highlighted.has(k));
  return `<div class="pt-focus-part"><strong>${title}</strong>
   ${parts.map(k=>`<button type="button" data-part="${k}" aria-pressed="${selected===k}" data-side="${answer?'a':'q'}">${answer?'('+k+')':'Part '+k.toUpperCase()}</button>`).join('')}
   ${focus&&!answer?`<span>${t('Click to jump to the selected part.','点击小问，跳到对应位置')}</span>`:''}
  </div>`
 }
 function jumpPart(key,answer=false){
  const step=current()?.current,q=byId.get(step?.id);
  if(!q||answer&&!current().finished)return;
  const side=answer?'#ptSolution':'.pt-sheet';
  const letter=(key||step.part||q.parts?.[refOf(step)]?.[0])?.toLowerCase();
  const pos=letter&&q.positions?.[letter]?.[answer?1:0];
  if(key&&pos){
   step.part=letter;
   saveCurrent();
   for(const b of $$('[data-part]'))b.setAttribute('aria-pressed',String(b.dataset.part===letter));
  }
  if(!answer){
   $$('.pt-current-part').forEach(n=>n.classList.remove('pt-current-part'));
   const target=letter&&$('.pt-sheet [data-question-part="'+letter+'"]');
   if(!target)return jumpTo(side);
   target.classList.add('pt-current-part');
   target.scrollIntoView({block:'start',behavior:'instant'});
   return
  }
  const image=pos&&$$(side+' .pt-slices img')[pos[0]];
  if(!image)return jumpTo(side);
  const target=image.getBoundingClientRect();
  const y=target.top+target.height*pos[1];
  const sheet=$(side+' .pt-slices');
  $$('.pt-target').forEach(n=>n.remove());
  const marker=document.createElement('span');
  marker.className='pt-target';
  marker.setAttribute('aria-hidden','true');
  marker.style.top=(y-sheet.getBoundingClientRect().top)+'px';
  sheet.append(marker);
  marker.scrollIntoView({block:'start',behavior:'instant'})
 }
 // Preserve the original workbook corrections in the enlarged scan view.
 const relabelled=new Set(['WK-45','WE-3','WG-18']);
 const given={
  'WK-7':'The trajectory is missing from the page. Assume an upward launch at an acute angle, positive y upward and negligible air resistance.',
  'WD-31':'Figure A and figure B are missing from the page. In A the plate is horizontal, in B it is tilted. The pull is parallel to the plate in both cases.'
 };
 function workbookNote(q,original=false){
  if(q.src!=='wb')return '';
  if(original&&q.id==='WP-15')return '<p class="pt-repaired">Retired wording. This scan asks for two true statements. The revised question asks for one false statement.</p>';
  const hint=given[q.id];
  const lang='en';
  if(relabelled.has(q.id))return `<div class="pt-repaired">
   ${original?`<ol type="A">${[...q.choices].map(k=>`<li>${reading(q,k,false)}</li>`).join('')}</ol>`:''}
   <p lang="${lang}">${t('Choice labels follow the workbook’s corrected order.','选项按站内勘误的顺序排列。')}</p></div>`;
  if(hint)return `<div class="pt-repaired" lang="${lang}"><p><b>Site clarification</b> ${hint}</p></div>`;
  if(!/^ABCDE?$/.test(q.choices)&&q.kind==='MCQ')return `<div class="pt-repaired" lang="${lang}"><p>${t('The source skips a letter. Use the labels as printed.','原页选项字母跳号，按题面所印字母选择。')}</p></div>`;
  return ''
 }
 function region(q,answer=false){
  const items=answer?q.a:q.q;
  const desc=answer?t('Scoring guide','评分说明'):t('Question','题目');
  // These page regions meet inside a figure shared with the next column.
  const joined=!answer&&['WT-7','WT-8','WD-32'].includes(q.id);
  return `<div class="pt-slices${joined?' pt-joined':''}" lang="en">${items.map(([key,w,h],i)=>
   `<span class="pt-scan" data-slice="${i}"><img width="${w}" height="${h}" ${i>1?'loading="lazy"':''} src="local-practice/slices/${key}.webp" alt="${desc} · ${q.id} · ${i+1}/${items.length}">${answer?'':paintMarks(q.id,i)}</span>`).join('')}${answer?'':workbookNote(q,true)}</div>`
 }
 const hasSolution=q=>!!(q.a.length||LOCAL_EXPLANATIONS[q.id]);
 // The offline build supplies self-contained artwork shared by practice, review and print.
 const pictureUrl=file=>'local-practice/figures/'+file;
 // Load the current diagrams first, then decode two images at a time.
 // Never request a scoring guide until the round has been submitted.
 let owner=null, preloadQueue=[];
 const warmed=new Map();
 let pending=0;
 function clearPreloads(){
  owner=null;preloadQueue=[];warmed.clear()
 }
 function warmNext(){
  while(pending<2&&preloadQueue.length){
   const url=preloadQueue.shift();
   if(warmed.has(url))continue;
   const img=new Image();
   pending++;
   warmed.set(url,img);
   img.fetchPriority='low';img.decoding='async';
   const finish=ok=>{
    pending--;
    if(!ok&&warmed.get(url)===img)warmed.delete(url);
    warmNext()
   };
   img.onerror=()=>finish(false);
   img.onload=()=>{
    if(img.decode)img.decode().then(()=>finish(true),()=>finish(false));
    else finish(true)
   };
   img.src=url
  }
 }
 function preloadRound(a){
  if(typeof Image==='undefined'||globalThis.navigator?.connection?.saveData)return;
  if(owner!==a){clearPreloads();owner=a}
  const upcoming=new Set(),visible=new Set();
  for(let j=0;j<a.items.length;j++){
   const id=a.items[(a.index+j)%a.items.length].id,row=PRACTICE_TEXT[id];
   const urls=j===0?visible:upcoming;
   for(const block of [...row.context,...row.stem,...Object.values(row.choices).flat()]){
    if(block.file)urls.add(pictureUrl(block.file))
   }
   if(a.finished)for(const [key] of byId.get(id).a)urls.add('local-practice/slices/'+key+'.webp')
  }
  preloadQueue=[...upcoming].filter(url=>!visible.has(url)&&!warmed.has(url));
  warmNext()
 }
 function drawing(q,{slice:i,file,width,height,alt}){
  return `<span class="pt-crop" style="--original-width:${width}px;aspect-ratio:${width}/${height}">
   <span class="pt-scan" data-slice="${i}">
    <img draggable="false" loading="eager" fetchpriority="high" width="${width}" height="${height}" src="${pictureUrl(file)}" alt="${esc(alt)}">
    ${page==='mock'?'':paintMarks(q.id,i)}</span></span>`
 }
 function reading(q,field,interactive=true){
  const row=PRACTICE_TEXT[q.id],option=field.length===1;
  const blocks=option?row.choices[field]:row[field];
  if(!blocks.length)return '';
  let body='';
  for(const block of blocks){
   if(typeof block==='string'){
    body+=block;
    continue
   }
   const content=drawing(q,block),size=`--size:${block.width}px;--aspect:${block.width/block.height}`;
   if(option){body+=content;continue}
   const visual=interactive?figure(content,`style="${size}"`):
    `<div class="pt-static-figure" style="${size}">${content}</div>`;
   body+=block.caption?`<div class="pt-captioned" role="group" aria-label="${block.caption}">
    <div class="pt-caption">${block.caption}</div>${visual}</div>`:visual
  }
  const tag=option?'span':'div';
  return `<${tag} class="pt-reading" lang="en" data-reading="${field}">${body}</${tag}>`
 }
 function paper(q){
  const options=[...q.choices].map(letter=>
   `<div class="pt-static-choice"><b>(${letter})</b>${reading(q,letter,false)}</div>`).join('');
  return `<div class="pt-paper">${reading(q,'context',false)}${reading(q,'stem',false)}
   ${workbookNote(q)}${q.key.length===2?`<p>${t('Select two answers','选择两项')}</p>`:''}${options}</div>`
 }

 function magnify(sign){
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="8"/><path d="m16.5 16.5 5 5M6 10.5h9${sign>0?'M10.5 6v9':''}"/></svg>`
 }
 function figure(content,style=''){
  return `<figure class="pt-figure${style?' pt-diagram':''}" ${style}>
   <div class="pt-figure-tools">
    <button data-scale="25" aria-label="${t('Zoom in','放大')}">${magnify(1)}</button>
    <button data-scale="-25" aria-label="${t('Zoom out','缩小')}">${magnify(-1)}</button>
    <span aria-live="polite">100%</span>
    <button data-scale="0">${t('Reset','重置')}</button>
    <i></i>
    <button data-act="zoom" aria-label="${t('Enlarge figure','放大图形')}">
     <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9V3h6M3 3l7 7m5-7h6v6m0-6-7 7M3 15v6h6m-6 0 7-7m5 7h6v-6m0 6-7-7"/></svg>
    </button>
   </div>
   <div class="pt-viewport" tabindex="0"><div class="pt-zoomed">${content}</div></div>
  </figure>`
 }
 function changeScale(button){
  const fig=button.closest('.pt-figure'),body=fig.querySelector('.pt-zoomed');
  const delta=Number(button.dataset.scale),current=Number(fig.dataset.zoom)||100;
  const scale=delta?Math.min(200,Math.max(50,current+delta)):100;
  fig.dataset.zoom=String(scale);
  fig.style.setProperty('--scale',scale/100);
  fig.classList.toggle('pt-enlarged',scale>100);
  if(!delta)body.parentElement.scrollTo(0,0);
  fig.querySelector('.pt-figure-tools span').textContent=scale+'%';
  for(const b of fig.querySelectorAll('[data-scale]'))b.disabled=scale===200&&b.dataset.scale==='25'||scale===50&&b.dataset.scale==='-25'
 }
 function choices(q,step){
  const title=q.key.length===2?t('Select two answers','选择两项'):t('Select one answer','选择一项');
  return `<div class="pt-picks">
   ${q.key.length===2?'<h2>'+title+'</h2>':''}
   <div class="pt-options-row" role="${q.key.length===1?'radiogroup':'group'}" aria-label="${title}">${[...q.choices].map(letter=>{
    const chosen=step.answer?.includes(letter),css=step.graded?((step.key||q.key).includes(letter)?'right':chosen?'wrong':''):'';
    const removed=!step.graded&&step.removed?.includes(letter);
    return `<div class="pt-choice${removed?' pt-removed':''}">
     <button type="button" class="${css}" data-option="${letter}" role="${q.key.length===1?'radio':'checkbox'}" aria-checked="${!!chosen}" ${step.graded?'disabled':''}>
      <span class="pt-letter">${letter}</span>${reading(q,letter)}${css?ic(css==='wrong'?'CircleX':'CircleCheck',20):''}
     </button>
     ${step.elimination&&!step.graded?`<button type="button" data-strike="${letter}" aria-pressed="${!!removed}" aria-label="${removed?t('Restore option ','恢复 '):t('Eliminate option ','排除 ')}${letter}">${removed?t('Undo','撤销'):`<span>${letter}</span>`}</button>`:''}
    </div>`
   }).join('')}</div>
  </div>`
 }
 function refreshChoices(step,focus){
  const q=byId.get(step.id),picks=$('.pt-picks');
  if(picks){
   picks.outerHTML=choices(q,step);
   restoreTextMarks(q.id);
   if(focus)$(focus)?.focus({preventScroll:true})
  }

 }
 function strike(letter){
  const step=current()?.current,q=byId.get(step?.id);
  if(!step?.elimination||step.graded||!q.choices.includes(letter))return;
  const removed=new Set(step.removed);
  if(removed.has(letter))removed.delete(letter);
  else{
   removed.add(letter);
   step.answer=(step.answer||'').replace(letter,'')
  }
  step.removed=[...removed];
  saveCurrent();
  refreshChoices(step,'[data-strike="'+letter+'"]')
 }
 function credit(q){
  if(q.src==='graphs')return 'Original AP Physics 1 graph practice.';
  if(q.src==='apb')return 'Original AP Physics B–style practice.';
  const link='<a target="_blank" rel="noopener noreferrer" href="'+esc(q.sourceUrl)+'">'+esc(q.label)+'</a>';
  if(q.src==='bowl')return 'Original practice. Related problem in AAPT’s '+link+'.';
  return 'Adapted from © British Physics Olympiad, '+link+' (<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Wording and options revised. Data and figures may differ.'
 }
 function explanation(q,step,print=false){
  const note=LOCAL_EXPLANATIONS[q.id]?.en;
  if(!note)return region(q,true);
  if(q.src!=='wb')return '<div class="pt-derivation"><div class="pt-reading" lang="en">'+note+'</div><p class="pt-credit">'+credit(q)+'</p></div>';
  const label=q.id==='WP-15'?'Original workbook pages (retired question)':'Original scoring guide (incorrect answer label)';
  const warning=step.unscored?'<p>The original question asked for two true statements. If “smaller” means less massive, A, C and D are all true. This item does not count toward your score. The revised question asks which statement is false.</p>':'';
  return `<div class="pt-derivation">${warning}<b>${q.id==='WP-15'?'Revised question':'Corrected answer'} · ${q.key}</b>
   ${note.split('\n').map(line=>'<p>'+line+'</p>').join('')}
   ${print?'':`<details><summary>${label}</summary>${q.id==='WP-15'&&!step.unscored?region(q):''}${region(q,true)}</details>`}
  </div>`
 }
 function solution(q,step){
  return `<section class="pt-solution" id="ptSolution">
   <div class="pt-sheet-heading"><h2>${q.kind==='MCQ'?t('Explanation','答案解析'):t('Scoring guide','评分参考')}</h2>
    ${q.src!=='wb'?citation(q):`<span class="pt-origin" title="${esc(q.guidePdf)}">${badge(q)}<span>${!q.a.length?t('Answer key','答案出处'):t('Scoring guide','评分参考')} · p. ${q.answerPage}</span></span>`}</div>
    ${partControls(q,step,true)}
    ${explanation(q,step)}
   </section>`
 }
 // Session-only scratch work. Parse a fixed math grammar so typed input never runs as code.
 const calcState={entry:'',degrees:true,answer:0,previous:''};
 function calcValue(expression,degrees,answer,xValue){
  const clean=expression.toLowerCase().replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('√','sqrt');
  const tokens=clean.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|\S/g)||[];
  let i=0;
  const take=ch=>tokens[i]===ch&&(i++,true);
  function valid(n){if(!Number.isFinite(n))throw Error('Invalid calculation');return n}
  function group(){
   if(!take('('))throw Error('Expected (');
   const n=sum();
   if(!take(')'))throw Error('Expected )');
   return n
  }
  function atom(){
   if(tokens[i]==='(')return group();
   const name=tokens[i++];
   if(name==='π'||name==='pi')return Math.PI;
   if(name==='e')return Math.E;
   if(name==='ans')return answer;
   if(name==='x'&&Number.isFinite(xValue))return xValue;
   if(/^(sin|cos|tan|sqrt|log|ln)$/.test(name)){
    const x=group();
    if(name==='sqrt')return valid(Math.sqrt(x));
    if(name==='log')return valid(Math.log10(x));
    if(name==='ln')return valid(Math.log(x));
    const angle=degrees?(x%360)*Math.PI/180:x;
    if(name==='tan'&&Math.abs(Math.cos(angle))<1e-15)throw Error('Undefined tangent');
    if(name==='cos'&&Math.abs(angle%Math.PI)===Math.PI/2)return 0;
    if(name!=='cos'&&angle%Math.PI===0)return 0;
    return valid(Math[name](angle))
   }
   return valid(Number(name))
  }
  function power(){
   if(take('-'))return -power();
   if(take('+'))return power();
   const n=atom();
   return take('^')?valid(n**power()):n
  }
  function product(){
   let n=power();
   while(i<tokens.length){
    if(take('/'))n=valid(n/power());
    else if(take('*')||/^[a-zπ(]/.test(tokens[i]))n=valid(n*power());
    else break
   }
   return n
  }
  function sum(){
   let n=product();
   while(i<tokens.length){
    if(take('+'))n=valid(n+product());
    else if(take('-'))n=valid(n-product());
    else break
   }
   return n
  }
  const result=sum();
  if(i!==tokens.length)throw Error('Unexpected symbol');
  return result
 }
 function calculatorPanel(container){
  const state=calcState;
  const keys=['sin','cos','tan','√','^','(',')','π','ln','log','7','8','9','÷','⌫','4','5','6','×','AC','1','2','3','−','Ans','0','.','×10ˣ','+','='];
  const labels={'√':t('Square root','平方根'),'^':t('Power','乘方'),'⌫':t('Backspace','退格'),AC:t('Clear','清除'),Ans:t('Previous answer','上次结果'),'×10ˣ':t('Multiply by ten to a power','乘以十的幂'),'log':t('Base ten logarithm','常用对数'),'ln':t('Natural logarithm','自然对数')};
  container.innerHTML=`<div class="pt-calc">
   <div class="pt-calc-top"><div role="group" aria-label="${t('Angle unit','角度单位')}">
    <button type="button" data-calc-unit="deg" aria-label="${t('Degrees','角度')}">DEG</button>
    <button type="button" data-calc-unit="rad" aria-label="${t('Radians','弧度')}">RAD</button>
   </div><span role="status"></span></div>
   <input type="text" inputmode="none" maxlength="128" spellcheck="false" autocomplete="off" aria-label="${t('Calculation','计算式')}">
   <div class="pt-calc-keys">${keys.map(k=>`<button type="button" data-calc-key="${k}" ${/^[0-9.]$/.test(k)?'class="pt-digit"':''} ${labels[k]?`aria-label="${labels[k]}"`:''}>${k}</button>`).join('')}</div>
  </div>`;
  const panel=container.querySelector('.pt-calc'),input=panel.querySelector('input'),status=panel.querySelector('[role=status]');
  function units(){
   for(const b of panel.querySelectorAll('[data-calc-unit]'))b.setAttribute('aria-pressed',String(state.degrees===(b.dataset.calcUnit==='deg')))
  }
  function changed(){
   state.entry=input.value;
   state.previous=status.textContent='';
   input.removeAttribute('aria-invalid')
  }
  function press(key){
   if(key==='='){
    if(!input.value.trim())return;
    try{
     state.answer=calcValue(input.value,state.degrees,state.answer);
     status.textContent=state.previous=input.value+' =';
     input.value=state.entry=String(Number(state.answer.toPrecision(12)));
     input.removeAttribute('aria-invalid');
     input.select()
    }catch{
     status.textContent=t('Check the expression','请检查计算式');
     input.setAttribute('aria-invalid','true')
    }
    return
   }
   if(key==='AC')input.value='';
   else{
    let start=input.selectionStart,end=input.selectionEnd;
    if(key==='⌫'&&start===end)start=Math.max(0,start-1);
    if(state.previous&&/^[+−×÷^*/-]/.test(key))start=end=input.value.length;
    const value=key==='⌫'?'':key==='×10ˣ'?'×10^':/^(sin|cos|tan|√|log|ln)$/.test(key)?key+'(':key;
    if(input.value.length+value.length-(end-start)>input.maxLength)return;
    input.setRangeText(value,start,end,'end')
   }
   changed()
  }
  units();
  status.textContent=state.previous;
  input.value=state.entry;
  input.addEventListener('input',changed);
  input.addEventListener('keydown',e=>{
   if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Enter'||e.key==='='){e.preventDefault();press('=')}
   else if(state.previous&&/^[+\-*/^]$/.test(e.key))input.setSelectionRange(input.value.length,input.value.length)
  });
  panel.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.calcUnit){state.degrees=b.dataset.calcUnit==='deg';units()}
   else press(b.dataset.calcKey);
   input.focus({preventScroll:true})
  })
 }

 // Keep Reference independent of modal tools and the answer editor. Moving
 // between items reattaches the same sheet, including expanded sections.
 let sheet;
 function referencePanel(){
  return `<div class="pt-ref-head">
   <h2>Reference</h2>
   <button type="button" data-act="expandRef" aria-label="Increase Reference size" aria-pressed="false">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">
     <path d="M1.5 9.5v5h5m-5 0L7 9m2-7.5h5v5m0-5L9 7"/>
     <path d="M7 14V9H2m5 0-5.5 5.5M9 2v5h5M9 7l5.5-5.5"/>
    </svg></button>
   <button type="button" data-act="closeRef" aria-label="Close Reference">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="m2.3 2.3 11.4 11.4M13.7 2.3 2.3 13.7"/></svg></button>
  </div>
  <div class="pt-ref-scroll" role="region" aria-label="Equations and tables" tabindex="0">
   <div class="pt-ref-actions"><button data-act="expandAll">Expand All</button><button data-act="collapseAll">Collapse All</button></div>
   ${PRACTICE_REFERENCE}
  </div>`
 }
 function mountReference(a,focus=false){
  const opener=$('.pt-tools [data-tool="reference"]');
  if(!opener||sheet?.uid!==a.uid||!sheet.open||a.finished)return;
  const {panel,scroll,top}=sheet;
  opener.setAttribute('aria-expanded','true');
  opener.setAttribute('aria-controls',panel.id);
  $('.pt-bottom').before(panel);
  scroll.scrollTop=top;
  if(focus)scroll.focus({preventScroll:true})
 }
 function toggleReference(){
  const a=current();
  if(!a||a.finished)return;
  if(sheet?.uid!==a.uid){
   const panel=document.createElement('section');
   panel.id='ptReference';panel.className='pt-reference';
   panel.setAttribute('aria-label','Reference');
   panel.innerHTML=referencePanel();
   const scroll=panel.querySelector('.pt-ref-scroll');
   sheet={uid:a.uid,panel,scroll,open:false,top:0};
   scroll.addEventListener('scroll',()=>{
    if(sheet?.scroll===scroll&&scroll.isConnected)sheet.top=scroll.scrollTop
   },{passive:true})
  }
  sheet.open=!sheet.open;
  if(sheet.open)return mountReference(a,true);
  sheet.top=sheet.scroll.scrollTop;
  sheet.panel.remove();
  const opener=$('.pt-tools [data-tool="reference"]');
  opener?.setAttribute('aria-expanded','false');
  opener?.removeAttribute('aria-controls');
  opener?.focus({preventScroll:true})
 }
 function resizeReference(button){
  const {panel,scroll}=sheet;
  const y=scroll.getBoundingClientRect().top;
  const anchor=Array.from(scroll.querySelectorAll('summary,details[open] :is(.pt-ref-eq,.pt-ref-def,.pt-ref-entry,svg,tr,h3)'))
   .find(row=>row.getBoundingClientRect().bottom>y);
  const before=anchor?.getBoundingClientRect().top;
  const wide=panel.classList.toggle('pt-wide');
  button.setAttribute('aria-label',wide?'Reduce Reference size':'Increase Reference size');
  button.setAttribute('aria-pressed',String(wide));
  if(anchor&&scroll.scrollTop>0)scroll.scrollTop+=anchor.getBoundingClientRect().top-before;
  sheet.top=scroll.scrollTop
 }
 function calculatorTools(container){
  const graph=calcState.graph||={expr:'',range:10};
  container.innerHTML=`<div class="pt-modes" role="tablist"><button role="tab" data-mode="graph">Graphing</button><button role="tab" data-mode="scientific">Scientific</button></div>
   <div class="pt-graph" role="tabpanel"><label>y = <input aria-label="Function of x" placeholder="x^2 - 4" maxlength="100" value="${esc(graph.expr)}"></label>
   <canvas width="620" height="620" aria-label="Graph of the entered function"></canvas>
   <div><button data-factor="0.5" aria-label="Zoom in">+</button><button data-factor="2" aria-label="Zoom out">−</button><button data-factor="0">Reset</button></div>
   <p role="status"></p></div><div role="tabpanel" class="pt-scientific"></div>`;
  const field=container.querySelector('.pt-graph input'),canvas=container.querySelector('canvas');
  const ctx=canvas.getContext('2d'),status=container.querySelector('.pt-graph p');
  function draw(){
   graph.expr=field.value;ctx.clearRect(0,0,620,620);
   for(let i=-5;i<=5;i++){
    ctx.strokeStyle=i?'#ddd':'#222';ctx.lineWidth=i?1:2;
    const x=310+i*62;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,620);ctx.moveTo(0,x);ctx.lineTo(620,x);ctx.stroke()
   }
   let previous=null,valid=0;ctx.strokeStyle='#334bc8';ctx.lineWidth=3;ctx.beginPath();
   if(graph.expr.trim())for(let i=0;i<=620;i++){
    try{
     const y=310-310/graph.range*calcValue(graph.expr,calcState.degrees,calcState.answer,(i-310)*graph.range/310);
     if(!Number.isFinite(y))throw Error();
     if(previous===null||Math.abs(y-previous)>600)ctx.moveTo(i,y);else ctx.lineTo(i,y);
     previous=y;valid++
    }catch{previous=null}
   }
   ctx.stroke();status.textContent=graph.expr.trim()&&!valid?'Check the function or change the scale.':`Both axes from −${graph.range} to ${graph.range} · ${calcState.degrees?'Degrees':'Radians'}`
  }
  function mode(value){
   calcState.mode=value;
   for(const b of container.querySelectorAll('[data-mode]'))b.setAttribute('aria-selected',String(value===b.dataset.mode));
   container.querySelector('.pt-graph').hidden=value!=='graph';
   container.querySelector('.pt-scientific').hidden=value==='graph';
   if(value==='graph')draw()
  }
  field.addEventListener('input',draw);
  container.addEventListener('click',e=>{
   const d=e.target.dataset;
   if(d.mode)mode(d.mode);
   if(d.factor){graph.range=Number(d.factor)?Math.min(1e5,Math.max(.01,graph.range*Number(d.factor))):10;draw()}
  });
  container.switchMode=mode;
  calculatorPanel(container.querySelector('.pt-scientific'));mode(calcState.mode||'graph')
 }

 const utilityIcons={
  "help": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-question-mark\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"></path><path d=\"M12 17h.01\"></path></svg>",
  "shortcuts": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-keyboard\" aria-hidden=\"true\"><path d=\"M10 8h.01\"></path><path d=\"M12 12h.01\"></path><path d=\"M14 8h.01\"></path><path d=\"M16 12h.01\"></path><path d=\"M18 8h.01\"></path><path d=\"M6 8h.01\"></path><path d=\"M7 16h10\"></path><path d=\"M8 12h.01\"></path><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect></svg>",
  "accessibility": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-accessibility\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"4\" r=\"1\"></circle><path d=\"m18 19 1-7-6 1\"></path><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"></path><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"></path><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"></path></svg>",
  "reader": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-text-align-center\" aria-hidden=\"true\"><path d=\"M21 5H3\"></path><path d=\"M17 12H7\"></path><path d=\"M19 19H5\"></path></svg>",
  "pause": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-door-open\" aria-hidden=\"true\"><path d=\"M11 20H2\"></path><path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"></path><path d=\"M11 4H8a2 2 0 0 0-2 2v14\"></path><path d=\"M14 12h.01\"></path><path d=\"M22 20h-3\"></path></svg>",
  "exit": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert\" aria-hidden=\"true\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg>",
  "grip": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-grip-horizontal\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"1\"></circle><circle cx=\"19\" cy=\"9\" r=\"1\"></circle><circle cx=\"5\" cy=\"9\" r=\"1\"></circle><circle cx=\"12\" cy=\"15\" r=\"1\"></circle><circle cx=\"19\" cy=\"15\" r=\"1\"></circle><circle cx=\"5\" cy=\"15\" r=\"1\"></circle></svg>",
  "graph": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chart-spline\" aria-hidden=\"true\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"></path><path d=\"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7\"></path></svg>",
  "scientific": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-calculator\" aria-hidden=\"true\"><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"></rect><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"></line><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"></line><path d=\"M16 10h.01\"></path><path d=\"M12 10h.01\"></path><path d=\"M8 10h.01\"></path><path d=\"M12 14h.01\"></path><path d=\"M8 14h.01\"></path><path d=\"M12 18h.01\"></path><path d=\"M8 18h.01\"></path></svg>",
  "left": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal2 lucide-move-diagonal-2\" aria-hidden=\"true\"><path d=\"M19 13v6h-6\"></path><path d=\"M5 11V5h6\"></path><path d=\"m5 5 14 14\"></path></svg>",
  "right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-move-diagonal\" aria-hidden=\"true\"><path d=\"M11 19H5v-6\"></path><path d=\"M13 5h6v6\"></path><path d=\"M19 5 5 19\"></path></svg>"
};
 const utilityNames={help:'Help',shortcuts:'Shortcuts',accessibility:'Assistive Technology',reader:'Line Reader',pause:'Unscheduled Break',exit:'Exit the Exam'};
 let readerTop=null,calculator=null;
 function closeMore(focus=false){
  const menu=$('.pt-tools .bb-more-menu');if(!menu)return;
  const trigger=menu.previousElementSibling;
  trigger.setAttribute('aria-expanded','false');menu.remove();
  if(focus)trigger.focus({preventScroll:true})
 }
 function moreOptions(){
  if($('.pt-tools .bb-more-menu'))return closeMore(true);
  closePanels();
  const button=$('.pt-tools [data-tool=more]');
  button.setAttribute('aria-expanded','true');
  button.insertAdjacentHTML('afterend',`<div class="bb-more-menu" role="menu" aria-label="More options">
   ${Object.entries(utilityNames).map(([key,name])=>`<button type="button" data-utility="${key}" ${key==='reader'?`role="menuitemcheckbox" aria-checked="${readerTop!==null}"`:'role="menuitem"'}>${utilityIcons[key]}${name}</button>`).join('')}</div>`);
  button.nextElementSibling.querySelector('button').focus({preventScroll:true})
 }
 function lineReader(){
  const old=$('.bb-csa-line-reader');
  if(readerTop===null){old?.remove();$('.pt-tools [data-tool=more]')?.focus({preventScroll:true});return}
  if(old)return;
  const guide=document.createElement('div');guide.className='bb-csa-line-reader';
  guide.setAttribute('role','region');guide.setAttribute('aria-label','Line Reader. Use up and down arrows to move the guide.');guide.tabIndex=0;
  guide.innerHTML=`<div class="bb-csa-line-controls">${utilityIcons.grip}<button aria-label="Close Line Reader" type="button">${ic('X',16)}</button></div>`;
  const move=y=>{readerTop=Math.max(21,Math.min(innerHeight-52,y));guide.style.top=readerTop+'px'};
  const close=()=>{readerTop=null;lineReader()};
  guide.querySelector('button').addEventListener('click',close);
  guide.addEventListener('keydown',e=>{
   if(e.key==='Escape')close();
   else if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(readerTop+(e.key==='ArrowUp'?-12:12))}
   e.stopPropagation()
  });
  guide.addEventListener('pointerdown',e=>{
   if(e.target.closest('button'))return;
   guide.focus({preventScroll:true});const dy=e.clientY-readerTop;
   drag(e,guide,ev=>move(ev.clientY-dy))
  });
  $('.pt-work').append(guide);move(readerTop);guide.focus({preventScroll:true})
 }
 function utility(key){
  closeMore(true);
  if(key==='reader'){readerTop=readerTop===null?Math.round(innerHeight/2):null;return lineReader()}
  const a=current(),q=byId.get(a.current.id);
  const name=esc(load('studentName','')||'Student');
  const title=key==='pause'?'Take a Break':utilityNames[key];
  const body={
   help:`<p>Use the question menu to revisit answers and flags. Select text to add highlights, underlines, or notes. Complete every question before submitting.</p>
    <div class="pt-menu">${a.stage==='answer'?`${q.kind==='FRQ'?partControls(q,a.current):''}
     <button data-act="highlight">Highlight a diagram</button><button data-act="undoHighlight" ${highlights(q.id).some(h=>!h.ranges)?'':'disabled'}>Undo diagram highlight</button><button data-act="printQuestion">Print question</button>`:''}
     <label>Display name <input id="ptName" maxlength="40" placeholder="Student" value="${name}"></label></div>`,
   shortcuts:`<dl class="bb-csa-shortcuts">${[['Tab / Shift+Tab','Move to the next or previous control.'],['A–E','Choose an answer.'],['Enter','Activate a control or move to the next question.'],['Ctrl+H','Open Highlights &amp; Notes.'],['Left / Right','Adjust the divider or move between toolbar choices.'],['Escape','Close the current tool.']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
   accessibility:'<p>Use Tab to move through controls and Enter or Space to activate them. Browser zoom enlarges text and equations. Choose Line Reader from More for a movable reading guide.</p>',
   pause:'<p>You may return to this assessment when you are ready.</p><p>The stopwatch continues during this break.</p><p>Do not close this tab or your device.</p>',
   exit:'<p>Exit this assessment and return to your course?</p><p>The stopwatch pauses and resumes with your draft in this browser.</p>'
  };
  const dialog=practiceDialog('bb-csa-utility-dialog'+(key==='pause'?' is-break':''),title,
   `<div class="bb-csa-utility-content"><h2>${title}</h2>${body[key]}<div class="bb-csa-utility-actions">
    ${key==='exit'?'<button class="utility-outline" data-do="close">Keep Testing</button><button data-act="exit" class="utility-primary">Save and Exit</button>':`<button class="utility-primary" data-do="close">${key==='pause'?'Resume Testing':'Close'}</button>`}</div>
    ${key==='pause'?`<span class="bb-csa-break-name">${name}</span>`:''}</div>`);
  dialog.querySelector('[data-do=close]').focus()
 }
 function practiceDialog(cls,title,html){
  const opener=document.activeElement;
  const classes=cls.split(' ');
  dlg.classList.add(...classes);dlg.setAttribute('aria-label',title);
  dlg.innerHTML=html;
  dlg.addEventListener('close',()=>{
   dlg.classList.remove(...classes);dlg.removeAttribute('style');
   if(!dlg.open){dlg.innerHTML='';dlg.setAttribute('aria-label','Practice tools')}
   if(opener?.isConnected)opener.focus({preventScroll:true})
  },{once:true});
  dlg.showModal();return dlg
 }
 function directions(body){
  const button=$('.pt-section-info [data-tool=directions]'),header=button.closest('.pt-top');
  button.setAttribute('aria-expanded','true');
  const dialog=practiceDialog('csa-directions-dialog','Directions',`<div class="csa-directions-frame"><div class="csa-directions-copy"><h2>AP Physics 1</h2>${body}</div><div class="csa-directions-actions"><button data-do="close">Close</button></div></div>`);
  const observer=new ResizeObserver(()=>dialog.style.setProperty('--csa-directions-top',Math.round(header.getBoundingClientRect().bottom+3)+'px'));
  observer.observe(header);dialog.addEventListener('close',()=>{observer.disconnect();button.setAttribute('aria-expanded','false')},{once:true})
 }
 function confirmPractice(){
  const a=current();
  if(a?.stage!=='check')return;
  if(!a.items.every(answered)){
   const message=$('.bb-review-message');
   message.innerHTML='<p role="alert">Answer all questions before submitting.</p>';
   message.scrollIntoView({block:'nearest'});
   return
  }
  const dialog=practiceDialog('csa-dialog','Submit your practice?',`<button class="csa-dialog-close" data-do="close" aria-label="Close confirmation">${ic('X',24)}</button>
   <h2>Submit your practice?</h2><div class="csa-dialog-description"><p>You won’t be able to change your answers after you submit.</p></div>
   <div class="csa-dialog-actions"><button data-do="close" class="csa-dialog-cancel">Cancel</button><button class="csa-dialog-confirm" data-act="submit">Submit</button></div>`);
  dialog.querySelector('.csa-dialog-cancel').focus()
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-tools .bb-more-menu')&&!e.target.closest('.bb-more'))closeMore()
 });
 document.addEventListener('keydown',e=>{
  if(dlg.open||!inReader())return;
  const menu=$('.pt-tools .bb-more-menu');
  if(!menu&&e.key==='ArrowDown'&&e.target.closest?.('[data-tool=more]')){
   e.preventDefault();moreOptions();return
  }
  if(menu){
   if(e.key==='Escape'){e.preventDefault();closeMore(true)}
   if(e.key==='Tab')closeMore();
   if(['Home','End','ArrowUp','ArrowDown'].includes(e.key)){
    const items=[...menu.querySelectorAll('button')],delta=e.key==='ArrowDown'?1:-1;
    e.preventDefault();items[e.key==='Home'?0:e.key==='End'?items.length-1:(items.indexOf(e.target)+delta+items.length)%items.length].focus()
   }
  }else if(calculator?.open&&e.key==='Escape'){e.preventDefault();closeCalc(true)}
 });
 function closeCalc(focus=false){
  if(!calculator?.open)return;
  calculator.open=false;calculator.panel.hidden=true;
  const button=$('.pt-tools [data-tool=calc]');
  button?.setAttribute('aria-expanded','false');
  if(focus)button?.focus({preventScroll:true})
 }
 function closePanels(){
  annotations.hideTools();annotations.hideNotes();closeCalc();
  if(sheet?.open)toggleReference()
 }
 function destroyCalc(){
  if(!calculator)return;
  calculator.controller.abort();calculator.host.remove();calculator=null
 }
 function toggleCalc(){
  if(calculator?.open)return closeCalc(true);
  closePanels();
  if(!calculator)calculator=createCalculator();
  calculator.open=true;calculator.panel.hidden=false;calculator.fit();
  $('.pt-tools [data-tool=calc]').setAttribute('aria-expanded','true');
  calculator.panel.querySelector('[aria-selected=true]').focus({preventScroll:true})
 }
 function createCalculator(){
  const host=document.createElement('div'),controller=new AbortController();
  host.className='shared-calculator';
  const online=location.protocol!=='file:'&&navigator.onLine;
  const labels={graph:'Graphing',scientific:'Scientific'};
  host.innerHTML=`<section class="work-panel calculator-panel" role="dialog" aria-label="Calculator">
   <div class="work-panel-header"><div class="calculator-modes" role="tablist" aria-label="Calculator mode">
   ${Object.entries(labels).map(([id,label])=>`<button type="button" role="tab" id="ptMode-${id}" aria-controls="ptFrame-${id}" data-tab="${id}">${utilityIcons[id]}<span>${label}</span></button>`).join('')}</div>
   <button class="calculator-move" data-move="move" title="Drag to move" aria-label="Move calculator with the arrow keys">${utilityIcons.grip}</button>
   <button data-close-calc aria-label="Close calculator">${ic('X',23)}</button></div>
   <div class="pt-local-calc" hidden></div>
   ${['left','right'].map(side=>`<button class="calculator-resize resize-${side}" data-move="${side}" aria-label="Resize calculator from ${side} corner with the arrow keys" title="Drag to resize">${utilityIcons[side]}</button>`).join('')}</section>`;
  const panel=host.firstElementChild,local=panel.querySelector('.pt-local-calc');
  const tabs=[...panel.querySelectorAll('[data-tab]')];
  let mode=calcState.mode||'graph',offline=!online;
  function useLocal(){
   offline=true;
   if(!local.childElementCount){
    calculatorTools(local);
    local.querySelector('.pt-modes').remove();
    for(const [key,selector] of [['graph','.pt-graph'],['scientific','.pt-scientific']]){
     const node=local.querySelector(selector);node.id='ptFrame-'+key;node.setAttribute('aria-labelledby','ptMode-'+key)
    }
   }
   panel.querySelectorAll('.calculator-frame').forEach(f=>f.remove());
   local.hidden=false;select(mode)
  }
  function select(key){
   mode=calcState.mode=key;
   for(const tab of tabs){
    const id=tab.dataset.tab,active=id===key;
    tab.tabIndex=active?0:-1;tab.setAttribute('aria-selected',String(active));
    if(offline)continue;
    let frame=panel.querySelector('#ptFrame-'+id);
    if(!frame){
     frame=document.createElement('div');frame.className='calculator-frame calculator-frame-'+id;
     frame.id='ptFrame-'+id;frame.setAttribute('role','tabpanel');frame.setAttribute('aria-labelledby','ptMode-'+id);
     local.before(frame)
    }
    frame.hidden=!active;
    if(active&&!frame.childElementCount){
     const embed=document.createElement('iframe');
     embed.referrerPolicy='no-referrer';embed.title='Desmos '+labels[id]+' Calculator';
     embed.src=id==='graph'?'https://www.desmos.com/testing/collegeboard/graphing?lang=en':'https://www.desmos.com/scientific?embed&lang=en';
     embed.addEventListener('error',useLocal,{once:true});
     frame.append(embed)
    }
   }
   if(offline)local.switchMode(key)
  }
  if(offline)useLocal();else select(mode);
  window.addEventListener('offline',useLocal,{signal:controller.signal});
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.tab);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    next.focus();select(next.dataset.tab)
   }
  }
  panel.querySelector('[data-close-calc]').onclick=()=>closeCalc(true);
  function adjust(kind,b,dx,dy){
   const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
   const w=innerWidth-16,h=innerHeight-16;
   const width=clamp(b.width+(kind==='move'?0:kind==='left'?-dx:dx),280,kind==='left'?b.right-8:kind==='right'?innerWidth-b.left-8:w);
   const height=clamp(b.height+(kind==='move'?0:dy),250,kind==='move'?h:innerHeight-b.top-8);
   const left=clamp(kind==='move'?b.left+dx:kind==='left'?b.right-width:b.left,8,innerWidth-width-8);
   const top=clamp(b.top+(kind==='move'?dy:0),8,innerHeight-height-8);
   panel.classList.add('is-positioned');
   for(const [key,value] of Object.entries({width,height,left,top}))panel.style[key]=value+'px'
  }
  function fit(){if(panel.classList.contains('is-positioned')&&!panel.hidden)adjust('move',panel.getBoundingClientRect(),0,0)}
  for(const control of panel.querySelectorAll('[data-move]')){
   control.onpointerdown=e=>{
    if(e.button!==0)return;
    const b=panel.getBoundingClientRect();panel.classList.add('is-adjusting');
    drag(e,control,ev=>adjust(control.dataset.move,b,ev.clientX-e.clientX,ev.clientY-e.clientY),()=>panel.classList.remove('is-adjusting'))
   };
   control.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();const delta=e.shiftKey?40:10;
    adjust(control.dataset.move,panel.getBoundingClientRect(),e.key==='ArrowRight'?delta:e.key==='ArrowLeft'?-delta:0,e.key==='ArrowDown'?delta:e.key==='ArrowUp'?-delta:0)
   }
  }
  window.addEventListener('resize',fit,{signal:controller.signal});
  document.body.append(host);
  return {uid:current().uid,host,panel,controller,fit,open:false}
 }
 function openTool(tool){
  const a=current(),step=a?.current;
  if(!step||a.finished&&!['navigator','revoke'].includes(tool))return;
  const q=byId.get(step.id);
  let body='',title=toolNames[tool];
  switch(tool){
   case 'directions':
    body=`<p>This untimed set has ${amount(a.items.length)}. The clock counts elapsed time.</p>
     <p>Choose the requested number of answers for each multiple-choice question. Type your free responses or attach a photo of your work.</p>
     <p>Use the question menu to revisit any answer. Complete the entire set, then submit from Check Your Work to unlock feedback.</p>`;return directions(body);
   case 'calc':return toggleCalc();
   case 'reference':closeCalc();annotations.hideNotes();return toggleReference();
   case 'notes':closeCalc();return annotations.toggle();
   case 'more':return moreOptions();
   case 'navigator':return toggleNav(a);
   case 'revoke':
    if(!a.finished||a.revoked)return;
    body=`<p>${when(a)} · ${summary(a)}</p><p>This submission will stop counting toward your accuracy, topic progress, and scheduled reviews. Your responses will remain in history.</p>
     <div class="pt-dialog-actions"><button class="btn quiet" data-do="close">Cancel</button>${cta('confirmRevoke','Revoke attempt')}</div>`;break;
   default:return
  }
  if(!dlg.open){
   const opener=document.activeElement;
   dlg.classList.add('pt-dialog');
   dlg.addEventListener('close',()=>{
    if(dlg.open)return;
    dlg.classList.remove('pt-dialog');
    delete dlg.dataset.panel;dlg.setAttribute('aria-label','Practice tools');dlg.innerHTML='';
    if(opener?.isConnected)opener.focus({preventScroll:true})
   },{once:true})
  }
  dlg.dataset.panel=tool;dlg.setAttribute('aria-label',title);
  dlg.innerHTML=`<div class="pt-dialog-body"><div class="pt-dialog-title"><h2>${title}</h2>
   <button data-do="close" aria-label="Close">${ic('X',22)}</button></div>
   <div class="pt-content">${body}</div></div>`;
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  (dlg.querySelector('input,textarea,[aria-current]')||dlg.querySelector('button[data-do=close]'))?.focus({preventScroll:true})
 }
 // Keep older image marks in source coordinates. Text highlights are saved
 // as offsets within a paragraph, so a change in font or viewport is harmless.
 function highlights(id){
  const step=current()?.current;
  return step?.id===id&&Array.isArray(step.marks)?step.marks:[]
 }
 function setMarks(list){
  if(current()?.finished)return;
  current().current.marks=list;saveCurrent()
 }
 const annotations=createPracticeAnnotations({current,highlights,setMarks,saveCurrent,esc,finishHighlight,
  closeReference:()=>{closeCalc();if(sheet?.open)toggleReference()}
 });
 const restoreTextMarks=annotations.restore;
 function paintMarks(id,i){
  return highlights(id).filter(h=>h.i===i).map(h=>
   `<span aria-hidden="true" class="pt-ink" style="left:${100*h.x}%;top:${100*h.y}%;width:${100*h.w}%;height:${100*h.h}%"></span>`).join('')
 }
 function finishHighlight(){
  $('.pt-work')?.classList.remove('pt-marking');
  $('.pt-mark-hint')?.remove()
 }
 function startHighlight(){
  dlg.close();
  const work=$('.pt-work');
  finishHighlight();
  work.classList.add('pt-marking');
  work.querySelector('.pt-sheet').insertAdjacentHTML('afterbegin',`<div class="pt-mark-hint">
   <span>${t('Select text or drag on a figure','选中文字或在图上拖动')}</span>
   <button data-act="applyHighlight">${t('Apply','应用')}</button>
   <button data-act="cancelHighlight">${t('Cancel','取消')}</button></div>`);
  jumpTo('.pt-sheet')
 }
 function markSlice(e,slice){
  const id=current().current.id,box=slice.getBoundingClientRect();
  const clamp=x=>Math.max(0,Math.min(1,x));
  const x=clamp((e.clientX-box.left)/box.width),y=clamp((e.clientY-box.top)/box.height);
  const ink=document.createElement('span');ink.className='pt-ink';
  slice.append(ink);
  function rect(ev){
   const u=clamp((ev.clientX-box.left)/box.width),v=clamp((ev.clientY-box.top)/box.height);
   const h={i:Number(slice.dataset.slice),x:Math.min(u,x),y:Math.min(v,y),w:Math.abs(x-u),h:Math.abs(y-v)};
   Object.assign(ink.style,{left:h.x*100+'%',top:h.y*100+'%',width:h.w*100+'%',height:h.h*100+'%'});
   return h
  }
  drag(e,slice,rect,ev=>{
   const h=rect(ev);
   if(ev.type!=='pointerup'||!slice.closest('.pt-marking')||h.w*box.width<3||h.h*box.height<3){ink.remove();return}
   setMarks([...highlights(id),h]);
   finishHighlight()
  })
 }
 function drag(e,node,move,done){
  e.preventDefault();
  node.setPointerCapture(e.pointerId);
  const onMove=ev=>{if(ev.pointerId===e.pointerId)move(ev)};
  function end(ev){
   if(ev.pointerId!==e.pointerId)return;
   node.removeEventListener('pointermove',onMove);
   node.removeEventListener('lostpointercapture',end);
   node.removeEventListener('pointerup',end);
   done?.(ev)
  }
  node.addEventListener('pointermove',onMove);
  node.addEventListener('pointerup',end);
  node.addEventListener('lostpointercapture',end)
 }
 function divide(handle,n){
  const v=Math.min(70,Math.max(30,Math.round(n)));
  handle.parentNode.style.setProperty('--pt-share',v+'%');
  handle.setAttribute('aria-valuenow',v)
 }
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  if(e.target.closest('[data-act=applyHighlight]')){e.preventDefault();return}
  const slice=e.target.closest('.pt-marking .pt-grid [data-slice]');
  if(slice)return markSlice(e,slice);
  const handle=e.target.closest('.pt-separator');
  if(!handle)return;
  const r=handle.parentNode.getBoundingClientRect();
  const notes=handle.parentNode.querySelector(".ap-annotation-drawer.is-split");
  const shift=notes?notes.offsetWidth+20:0;
  drag(e,handle,ev=>divide(handle,100*(ev.clientX-r.left-shift)/r.width))
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')finishHighlight();
  if(!e.target.matches?.('.pt-separator')||!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
  e.preventDefault();
  divide(e.target,e.key==='Home'?50:Number(e.target.getAttribute('aria-valuenow'))+(e.key==='ArrowLeft'?-1:1))
 });

 // Keep the adaptive round and grading model as the source of truth.
 // The chrome is local to the two question routes, including feedback.
 const toolNames={
  directions:'Directions',calc:'Calculator',
  notes:'Highlights & Notes',more:'More',
  navigator:'Question navigator',reference:'Reference',revoke:'Revoke attempt'
 };
 const icons={
  notes:'<svg aria-hidden="true" width="32" height="14" viewBox="0 0 34 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3536 0.646443L10.0139 0.306747L9.66086 0.632594L3.16086 6.63259L3 6.78108V7V11.5L0 14H3.5L4.7 12H8H8.26759L8.41603 11.7773L13.416 4.27735L13.6434 3.93629L13.3536 3.64644L10.3536 0.646443ZM6.79289 11L4 8.2071V11H6.79289ZM4.22153 7.01442L7.92229 10.7152L12.3566 4.06371L9.98614 1.69324L4.22153 7.01442ZM20.5 0.999996H20V1.5V14V14.5H20.5H29.5H29.7071L29.8536 14.3535L33.3536 10.8535L33.5 10.7071V10.5V1.5V0.999996H33H20.5ZM21 13.5V2H32.5V10H29.5H29V10.5V13.5H21ZM30 11H31.7929L30 12.7929V11ZM22.5 5H31V4H22.5V5ZM22.5 7.5H31V6.5H22.5V7.5ZM5 14H13V13H5V14Z" fill="#151515"/> </svg>',
  calculator:'<svg aria-hidden="true" width="11" height="14" viewBox="0 0 11 14" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 13.385h10.952V.5H0v12.885zm.967-.966h9.02V1.467H.966v10.952z" fill="#1E1E1E" /> <path fill-rule="evenodd" clip-rule="evenodd" d="M1.932 5.497h7.087v-2.9H1.932v2.9zm.967-.962h5.154v-.967H2.899v.967zM1.932 7.431h1.61v-.966h-1.61v.966zM4.67 7.431H6.28v-.966H4.67v.966zM9.022 6.414H7.41V7.43h1.61V6.414zM1.932 9.357h1.61v-.966h-1.61v.966zM4.67 9.357H6.28v-.966H4.67v.966zM9.022 8.39H7.41v.967h1.61v-.966zM1.934 11.293h1.61v-.967h-1.61v.967zM4.67 11.293H6.28v-.967H4.67v.967zM7.408 11.293h1.61v-.967h-1.61v.967z" fill="#1E1E1E" /> </svg>',
  reference:'<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M15.644 3.718c.099-.074.2-.145.304-.21l.29-.18c.185-.111.346-.214.484-.302.137-.091.265-.188.382-.291.17-.154.31-.324.423-.511.11-.187.165-.41.165-.665a.996.996 0 0 0-.409-.846A1.381 1.381 0 0 0 16.827.5a2.193 2.193 0 0 0-.568-.07c-.18 0-.347.017-.501.05a3.264 3.264 0 0 0-.42.122 2.32 2.32 0 0 0-.333.155 3.55 3.55 0 0 0-.24.152l-.183.98c.257-.202.5-.355.727-.456.228-.101.463-.152.706-.152.198 0 .337.043.416.129a.422.422 0 0 1 .118.297.582.582 0 0 1-.158.409 2.398 2.398 0 0 1-.416.348c-.243.162-.48.317-.71.463a5.134 5.134 0 0 0-.635.477 3.088 3.088 0 0 0-.561.67c-.157.256-.273.58-.344.972h3.358l.25-1.284a.85.85 0 0 0-.22-.081.936.936 0 0 0-.22-.027c-.062 0-.136.006-.222.02a1.01 1.01 0 0 0-.25.074l-.094.466h-1.204c.068-.094.147-.182.237-.263.09-.081.184-.16.284-.233M12.783.848H8.487a1.186 1.186 0 0 0-.31.447c-.07.173-.105.342-.105.508 0 .056.004.125.011.208.007.083.038.2.094.353h1.12L7.118 4.356 5.519.848H2.572c-.276.264-.414.616-.414 1.059 0 .07.003.142.01.218.008.076.031.218.073.425h1.432l1.618 3.549-4.005 3.819H.414C.137 10.18 0 10.533 0 10.976c0 .069.003.143.01.218.006.076.031.218.073.425h4.565c.139-.125.241-.272.312-.445a1.39 1.39 0 0 0 .103-.51c0-.054-.004-.124-.009-.207-.007-.083-.04-.2-.094-.352H3.652l2.449-2.221 1.681 3.735h2.926c.291-.262.436-.615.436-1.058 0-.07-.004-.142-.01-.218a3.156 3.156 0 0 0-.093-.425H9.63L7.928 6.14l3.755-3.59h.769c.29-.262.435-.616.435-1.057 0-.071-.003-.143-.009-.22a3.383 3.383 0 0 0-.095-.425" fill="#1E1E1E" /> </svg>',
  more:'<svg class="bb-more-icon" aria-hidden="true" width="4" height="14" viewBox="0 0 4 14" fill="currentColor"><circle cx="2" cy="3" r="1.15"/><circle cx="2" cy="7" r="1.15"/><circle cx="2" cy="11" r="1.15"/></svg>'
 };
 const caret='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"/></svg>';
 const reviewMark=(q,ref)=>`<button class="pt-star" data-star="${q.id}" data-focus="${ref}" aria-pressed="${!!current().current.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>${t('Mark for Review','标记待复习')}</span></button>`;
 const toolButton=(what,icon)=>`<button type="button" data-tool="${what}" ${what==='notes'?'aria-keyshortcuts="Control+H" aria-expanded="false"':what==='calc'?`aria-expanded="${!!calculator?.open}"`:what==='reference'?'aria-expanded="false"':'aria-haspopup="dialog"'}>${icon}<span>${toolNames[what]}</span></button>`;
 let battery;
 function showBattery(){
  if(typeof navigator==='undefined'||!navigator.getBattery)return;
  battery??=navigator.getBattery().catch(()=>null);
  battery.then(b=>{
   if(!b)return;
   function update(){
    const el=$('.pt-battery');
    if(!el||!Number.isFinite(b.level))return;
    const level=Math.round(b.level*100);
    el.innerHTML=`${level}%<i><span style="width:${level}%"></span></i>`
   }
   update();
   if(!b.onlevelchange)b.onlevelchange=update
  })
 }
 function section(q){return q.kind==='MCQ'?'Section I':'Section II'}
 function status(e){
  if(e.unscored)return 'Not scored';
  if(!e.graded)return answered(e)?'Answered':e.answer?'Incomplete':'Unanswered';
  if(byId.get(e.id).kind==='FRQ')return e.ok===undefined?'Self-check pending':e.ok?'Understood':'Needs review';
  return e.ok?'Correct':'Incorrect'
 }

 // The footer owns the non-modal navigator. Both grids derive from the same
 // ordered responses, including incomplete select-two and pending self-checks.
 const pin=size=>`<svg class="${size===18?'bb-current-pin ':''}lucide lucide-map-pin" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`;
 function navTitle(a){
  return new Set(a.items.map(e=>byId.get(e.id).kind)).size>1?'All questions':section(byId.get(a.items[0].id))+' Questions'
 }
 function legend(a,popup){
  const states=a.finished?['correct','incorrect',...(a.items.some(e=>e.unscored)?['unscored']:[]),...(a.items.some(e=>!e.unscored&&e.ok===undefined)?['pending']:[])].map(s=>
   `<span><i class="bb-legend-result is-${s}" aria-hidden="true"></i>${s==='unscored'?'Not scored':s==='pending'?'Self-check pending':s==='correct'?'Correct':'Incorrect'}</span>`).join(''):
   '<span><i class="bb-legend-unanswered" aria-hidden="true"></i>Unanswered</span><span><i class="bb-legend-flag" aria-hidden="true"></i>For Review</span>';
  return `<div class="bb-legend${a.finished?' bb-feedback-legend':''}">${popup?`<span>${pin(19)}Current</span>`:''}${states}</div>`
 }
 function tiles(a,popup=false){
  const byKind=new Map();
  a.items.forEach((e,i)=>{
   const kind=byId.get(e.id).kind,here=popup&&i===a.index;
   const result=a.finished?' is-'+(e.unscored?'unscored':e.ok===undefined?'pending':e.ok?'correct':'incorrect'):'';
   const cls=(here?' is-current':'')+(e.flag?' is-marked':'')+(answered(e)?' is-answered':' is-unanswered')+result;
   const tile=`<button type="button" data-goto="${i}" class="bb-square${cls}" ${here?'aria-current="step"':''}
    aria-label="Question ${i+1}, ${status(e).toLowerCase()}${e.flag?', marked for review':''}">${here?pin(18):''}<span class="bb-square-number${i>=99?' is-compact-label':''}">${i+1}</span>${e.flag?'<span class="bb-corner-flag" aria-hidden="true"></span>':''}</button>`;
   byKind.set(kind,(byKind.get(kind)||'')+tile)
  });
  const lists=[...byKind].map(([kind,squares])=>{
   const title=kind==='MCQ'?'Section I: Multiple Choice':'Section II: Free Response';
   const grid=`<div class="bb-question-grid">${squares}</div>`;
   const list=popup?grid:`<div class="bb-review-grid">${grid}</div>`;
   if(byKind.size===1)return list;
   return popup?`<section class="bb-nav-section" aria-label="${title}"><h2 class="bb-nav-section-title">${title}</h2>${list}</section>`:
    `<section class="bb-review-group" aria-label="${title}"><h3>${title}</h3>${list}</section>`
  }).join('');
  return popup&&byKind.size>1?`<div class="bb-nav-sections">${lists}</div>`:lists
 }
 function navPanel(a){
  return `<section class="bb-nav-popover" role="dialog" aria-label="Question navigation">
   <div class="bb-nav-heading"><strong>${navTitle(a)}</strong><button type="button" data-act="closeNav" aria-label="Close question navigation"><svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
   ${legend(a,true)}${tiles(a,true)}
   <button type="button" class="bb-go-review" data-act="${a.finished?'record':'check'}">${a.finished?'View results':'Go to Review Page'}</button></section>`
 }
 function navButton(a){
  const position=`${a.index+1} of ${a.items.length}`;
  return `<div class="pt-nav-anchor"><button type="button" class="pt-navigator bb-nav-toggle${byId.get(a.current.id).kind==='FRQ'?' is-free-response':''}" data-tool="navigator"
   aria-expanded="false" aria-haspopup="dialog" aria-label="Question ${position}">
   <svg class="bb-nav-toggle-arrow" viewBox="5 5 14 14" width="16" height="16" aria-hidden="true"><path d="M11.29 8.70998L6.7 13.3C6.31 13.69 6.31 14.32 6.7 14.71C7.09 15.1 7.72 15.1 8.11 14.71L12 10.83L15.88 14.71C16.27 15.1 16.9 15.1 17.29 14.71C17.68 14.32 17.68 13.69 17.29 13.3L12.7 8.70998C12.32 8.31998 11.68 8.31998 11.29 8.70998Z"/></svg>
   <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${position}</span></span></span></button></div>`
 }
 function closeNav(focus=false){
  const panel=$('.pt-nav-anchor .bb-nav-popover');
  if(!panel)return;
  const button=panel.previousElementSibling;
  panel.remove();button.setAttribute('aria-expanded','false');
  button.querySelector('svg').classList.remove('is-open');
  if(focus)button.focus({preventScroll:true})
 }
 function toggleNav(a){
  const button=$('.pt-navigator');
  if(!button)return;
  if(button.getAttribute('aria-expanded')==='true')return closeNav(true);
  annotations.hideTools();window.getSelection()?.removeAllRanges();
  button.setAttribute('aria-expanded','true');
  button.querySelector('svg').classList.add('is-open');
  button.insertAdjacentHTML('afterend',navPanel(a));
  const active=button.nextElementSibling.querySelector('[aria-current=step]');
  active?.focus({preventScroll:true});active?.scrollIntoView({block:'nearest'})
 }
 document.addEventListener('pointerdown',e=>{
  if($('.pt-nav-anchor .bb-nav-popover')&&!e.target.closest('.pt-nav-anchor'))closeNav()
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('.pt-nav-anchor .bb-nav-popover')){
   e.preventDefault();e.stopImmediatePropagation();closeNav(true)
  }
 },true);
 function chrome(a,title){
  if(calculator&&(calculator.uid!==a.uid||a.finished))destroyCalc();
  if(readerTop!==null&&!a.finished)requestAnimationFrame(()=>{if($('.pt-work'))lineReader()});
  if(sheet?.uid!==a.uid||a.finished)sheet=null;
  if(sheet?.open)requestAnimationFrame(()=>mountReference(a));
  if(a.finished)return `<div class="pt-top pt-review-bar"><div class="pt-section-info"><h1>AP Physics 1</h1>Answer review</div>
   <button class="btn quiet" data-act="record">Exit review</button></div>`;
  return `<div class="pt-top" role="region" aria-label="Practice tools">
   <div class="pt-section-info"><h1>${title}</h1><button type="button" class="csa-directions-trigger" data-tool="directions" aria-expanded="false" aria-haspopup="dialog">Directions${caret}</button></div>
   <div class="pt-clock"><span role="timer" aria-label="${clockHidden?'Stopwatch hidden':'Elapsed practice time'}">${timerText()}</span>
    <button data-act="clock" aria-pressed="${clockHidden}">${clockHidden?'Show':'Hide'}</button></div>
   <div class="pt-battery" aria-hidden="true"></div>
   <div class="pt-tools">${toolButton('notes',icons.notes)}${toolButton('calc',icons.calculator)}${toolButton('reference',icons.reference)}<div class="bb-more bb-more-csa"><button type="button" class="bb-more-trigger" data-tool="more" aria-label="More" aria-expanded="false" aria-haspopup="menu">${icons.more}<span>More</span></button></div></div>
  </div>`
 }
 function bottom(a,check=false){
  const name=esc(load('studentName','')||'Student');
  const backButton=cta(a.index===0&&!check?(a.finished?'record':'exit'):'back','Back','quiet');
  const actions=check?`<button class="btn blue" data-act="requestSubmit">Submit assessment</button>`:
    cta('forward',a.finished&&a.index===a.items.length-1?'Done':'Next');
  return `<div class="pt-bottom${check?' pt-check-footer':''}">
   <span class="pt-exit" title="${name}">${name}</span>
   ${check?'':navButton(a)}
   <div class="pt-actions">${check||a.index>0||a.finished?backButton:''}${actions}</div></div>`
 }
 function checkWork(a){
  requestAnimationFrame(()=>$('.bb-review-intro h1')?.focus({preventScroll:true}));
  return `<div class="pt-work" lang="en">${chrome(a,section(byId.get(a.current.id)))}
   <section class="bb-section-review" aria-labelledby="ptReviewHeading">
    <div class="bb-review-intro"><h1 id="ptReviewHeading" tabindex="-1">Check Your Work</h1>
     <p>Select a question number to review your work.</p></div>
    <section class="bb-review-card" aria-labelledby="ptReviewQuestions">
     <div class="bb-review-card-header"><h2 id="ptReviewQuestions">${navTitle(a)}</h2>${legend(a,false)}</div>
     ${tiles(a)}
    </section>
    <div class="bb-review-message"></div>
   </section>${bottom(a,true)}</div>`
 }
 function summary(a){
  const scored=a.items.filter(e=>!e.unscored),excluded=a.items.length-scored.length;
  const mc=scored.filter(e=>byId.get(e.id).kind==='MCQ');
  const pending=scored.filter(e=>e.ok===undefined).length;
  const frq=scored.length-mc.length;
  return [mc.length?`${mc.filter(e=>e.ok).length} of ${mc.length} MCQs correct`:'',
   frq?`${frq-pending} of ${frq} FRQs self-checked`:'',excluded?`${excluded} not scored`:'',duration(a.elapsed)].filter(Boolean).join(' · ')
 }
 const when=a=>new Date(a.at).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
 function attemptHistory(){
  const list=study.history();
  return list.length?`<details class="pt-recent"><summary>Attempt history (${list.length})</summary>
    ${list.map(a=>`<a href="#practice/record/${a.uid}"><strong>${when(a)}</strong><span>${a.revoked?'Revoked':summary(a)}</span>${ic('ChevronRight',16)}</a>`).join('')}</details>`:''
 }
 function results(a){
  const pending=a.items.findIndex(e=>!e.unscored&&e.ok===undefined);
  return `<div class="pt-work" lang="en"><div class="pt-top pt-review-bar"><h1>AP Physics 1</h1>${btn('practice','All practice','','quiet')}</div>
   <div class="pt-overview"><h1>${a.revoked?'Attempt revoked':'Practice complete'}</h1>
   <p>${when(a)} · ${duration(a.elapsed)} elapsed</p>
   <div class="pt-review-card">
    <h2>${a.revoked?'Excluded from your progress':summary(a)}</h2>
    ${!a.revoked&&pending!==-1?'<p>Review your free responses against the scoring guides. Only multiple-choice answers count toward accuracy.</p>':''}
    ${legend(a,false)}${tiles(a)}
    <div class="pt-dialog-actions">${cta('retry','Start new attempt','quiet')}${cta('responses','Review responses')}</div>
   </div>
   ${!a.revoked?'<button class="pt-link" data-tool="revoke">Revoke attempt</button>':''}
   ${study.isTemporary()||temporary?'<p role="alert">Storage unavailable. Keep this tab open to retain your work.</p>':''}
   </div></div>`
 }
 function question(a){
  if(!a.finished)startClock(a);
  if(a.stage==='check')return checkWork(a);
  if(a.stage==='score')return results(a);
  const step=a.current,q=byId.get(step.id),x=topics.get(refOf(step)),mc=q.kind==='MCQ';
  const single=!PRACTICE_TEXT[q.id].context.length;
  const review=a.finished;
  requestAnimationFrame(()=>{
   if($('.pt-work')?.dataset.question!==q.id)return;
   restoreTextMarks(q.id);
   if(!mc){
    if(review)frqEditor.restoreImages($('.pt-grid'));
    else frqEditor.mount($('.pt-frq'))
   }
   preloadRound(a)
  });
  const guide=review&&hasSolution(q)?solution(q,step):'';
  const regraded=step.originalOk!==undefined?'<p>The workbook answer key was corrected. Your score now reflects the corrected key.</p>':'';
  const mark=review?`<span class="pt-outcome">${status(step)} · ${duration(step.ms||0)}</span>`:reviewMark(q,x.ref);
  const feedback=!review?'':step.unscored?`<p>Your original answer <strong>${esc(step.answer)}</strong> · Not scored. Start a new attempt to answer the revised question.</p>`:mc?`<p>Your answer <strong>${esc(step.answer)}</strong> · Correct answer <strong>${esc(step.key)}</strong></p>`:
   `<h2>Your response</h2><div class="pt-past-draft">${frqEditor.format(step.draft)}</div>
   ${!a.revoked&&step.ok===undefined?`<p>Compare your work with the scoring guide.</p><div class="pt-dialog-actions">${cta('miss','Needs review','quiet')}${cta('pass','Understood')}</div>`:''}`;
  if(!review)showBattery();
  return `<div class="pt-work" lang="en" data-question="${q.id}" data-kind="${q.kind}">
   ${chrome(a,section(q))}
   <div class="pt-grid${mc?'':' pt-frq'}${single?' pt-single':''}">
    ${single?'':`<div class="pt-doc" tabindex="0" role="region" aria-label="Question">
     <article class="pt-sheet">${reading(q,'context')}</article>${guide}
    </div><div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`}
    <div class="pt-controls" tabindex="0" role="region" aria-label="Response">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}
       ${mc&&!review?`<button class="pt-eliminate" data-act="elimination" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${!!step.elimination}"><span>ABC</span></button>`:''}
      </div>
      ${step.unscored?region(q):mc?`<div class="pt-prompt${single?' pt-sheet':''}">${step.previousDraft&&!review?'<p class="pt-repaired">This question has changed. Please select an answer to the revised question.</p>':''}${reading(q,'stem')}${workbookNote(q)}</div>${choices(q,step)}`:
       `<article class="pt-sheet">${reading(q,'stem')}</article>${review?'':frqEditor.view(step.draft||'')}`}
      ${review?`<div class="pt-response">${feedback}${regraded}${!mc?`<button type="button" class="btn quiet" data-ai-grade data-ai-id="${esc(q.id)}">AI review of your work</button>`:''}${guide?cta('solution',mc?'View explanation':'View scoring guide','quiet'):''}
        ${step.note?`<p>Notes · ${esc(step.note)}</p>`:''}</div>`:''}
      ${single?guide:''}
     </div>
    </div>
   </div>
   ${bottom(a)}
   <div class="pt-print">${step.unscored?region(q):paper(q)}${guide?explanation(q,step,true):''}</div>
  </div>`
 }
 function view(){
  annotations.reset();
  const [,tab,k]=route;
  if(!['round','item'].includes(tab)||calculator&&calculator.uid!==current()?.uid){destroyCalc();readerTop=null}
  if(!['round','item','record'].includes(tab))clearPreloads();
  if(tab!=='record')recordView=null;
  if(run&&study.attempt(run.uid))run=null;
  if(tab!=='item'&&tab!=='round')saveClock(true);
  if(tab!=='item')solo=null;
  if(tab==='record'){
   const saved=study.attempt(k);
   if(saved){
    if(recordView?.uid!==k||recordView.revoked!==saved.revoked)
     recordView=bind({...JSON.parse(JSON.stringify(saved)),stage:'score',index:0});
    return question(recordView)
   }
  }
  if(tab==='round'&&active())return question(run);
  if(tab==='wrong')return wrong();
  if(tab==='bank'&&(k==='all'||sources.includes(k))){
   browse={...fresh(),src:browse.src};
   setSource(k==='all'?'':k);
   history.replaceState(null,'','#practice');route=['practice'];
   return directory()
  }
  if(tab==='item'&&byId.has(k)){
   const ref=practiceRef(byId.get(k),id(route[3])?.ref);
   if(solo?.current?.id!==k||solo.current.ref!==ref){
    const saved=resumeDraft(load('single-'+k,null));
    const legacy=load('solo',null,'sessionStorage')?.current;
    const step={id:k,ref};
    if(!study.history().some(a=>a.items.some(e=>e.id===k))){
     step.draft=load('draft-'+k,'');step.note=load('note-'+k,'');step.marks=load('highlights-'+k,[]);
     if(legacy?.id===k&&!legacy.graded)step.answer=legacy.answer
    }
    solo=saved&&saved.current.ref===ref?saved:create({mode:'single',filters:{}},[step])
   }
   return question(solo)
  }
  if(tab==='topic'&&id(k)?.ref&&!byTopic.get(id(k).ref)?.length)return '<div class="paper pathBox">'+original(id(k))+'</div>';
  if(tab==='topic'&&/^t\d+$/.test(k)&&id(k))return start('topic',{ref:id(k).ref},true);
  if(tab==='auto')return start('smart',{},true);
  if(tab==='find'&&/^t\d+$/.test(k)&&id(k)){
   browse={...fresh(),src:browse.src,term:id(k).ref,unit:Number(id(k).ref[0])};
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  if(/^u[1-8]$/.test(tab||'')||tab==='frq'||tab==='mcq'){
   browse={...fresh(),src:browse.src};
   if(tab[0]==='u')browse.unit=+tab[1];
   else browse.kind=tab.toUpperCase();
   if(tab==='frq'&&Object.hasOwn(groups,k)){browse.focus=k;browse.advanced=true}
   saveBrowse();history.replaceState(null,'','#practice');route=['practice'];
  }
  return directory()
 }
 function zoom(fig){
  const q=byId.get(current().current.id);
  dlg.classList.add('pt-viewer');
  const title=fig?.closest('.pt-captioned')?.getAttribute('aria-label')||t('Figure','图形');
  dlg.setAttribute('aria-label',fig?title:t('Enlarged question','放大原题'));
  dlg.innerHTML=`<div class="pt-viewer-bar"><strong>${fig?title:sourceTag(q)}</strong><button data-do="close" aria-label="${t('Close','关闭')}">${ic('X',24)}</button></div>
   <div class="pt-viewer-page">${fig?fig.outerHTML:region(q)}</div>`;
  if(fig)dlg.querySelector('[data-act="zoom"]').remove();
  dlg.addEventListener('close',()=>{
   dlg.classList.remove('pt-viewer');dlg.setAttribute('aria-label',t('Site search','全站搜索'))
  },{once:true});
  dlg.showModal()
 }
 document.addEventListener('input',e=>{
  if(e.target.id==='ptNote'&&current()?.current){current().current.note=e.target.value;saveCurrent()}
  if(e.target.id==='ptName'){saveLocal('studentName',e.target.value);$('.pt-exit').textContent=e.target.value||'Student'}
  if(e.target.id==='ptQuery'){browse.term=e.target.value;updateList()}
  if(e.target.id==='ptDraft'&&current()?.current){
   saveDraft(byId.get(current().current.id),frqEditor.read(e.target))
  }
 });
 document.addEventListener('change',e=>{
  const f=e.target.dataset.filter;
  if(f==='src')return switchBank(e.target.value);
  if(f==='level'||f==='focus'){browse[f]=e.target.value;updateList(true);$('[data-filter="'+f+'"]')?.focus({preventScroll:true})}
 });
 document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button||button.disabled)return;
  const d=button.dataset;
  if(d.star&&button.closest('.pt-strip')&&current()?.current){
   const step=current().current;
   step.flag=!step.flag;button.setAttribute('aria-pressed',String(step.flag));saveCurrent();return
  }
  if(d.star&&byId.has(d.star)){
   if(stars.has(d.star)){stars.delete(d.star);delete starRefs[d.star]}
   else{stars.add(d.star);starRefs[d.star]=practiceRef(byId.get(d.star),d.focus)}
   saveLocal('starRefs',starRefs);
   saveLocal('stars',[...stars]);flash(stars.has(d.star)?t('Bookmarked','已添加到我的收藏'):t('Bookmark removed','已取消收藏'));
   if(page==='saved')render(true);
   else if(button.closest('.pt-strip')){
    button.setAttribute('aria-pressed',String(stars.has(d.star)))
   }else button.outerHTML=star(byId.get(d.star),d.focus);
   return
  }
  if(Object.hasOwn(d,'bank'))return switchBank(d.bank);
  if(d.act==='allSources')return switchBank('');
  if(d.choose&&id(d.choose))return start(d.mode,{...(page==='practice'?inputs():{}),ref:id(d.choose).ref});
  if(page!=='practice')return;
  if(d.scale!==undefined)return changeScale(button);
  if(d.utility)return utility(d.utility);
  if(d.tool)return openTool(d.tool);
  if(d.strike)return strike(d.strike);
  if(d.goto!==undefined)return navigate(Number(d.goto));
  if(d.part){if(dlg.open)dlg.close();return jumpPart(d.part,d.side==='a')}
  if(d.option){
   if(e.target.closest?.("[data-ink]"))return;
   const selection=window.getSelection?.();
   if($('.pt-marking')||e.detail&&selection&&!selection.isCollapsed&&button.contains(selection.anchorNode))return;
   return choose(d.option)
  }
  if(d.unit||d.switch){browse.unit=+(d.unit||d.switch);browse.term='';updateList(true);return}
  if(Object.hasOwn(d,'kind')){
   browse.kind=d.kind;
   if(d.kind!=='FRQ')browse.focus='';
   if(d.kind&&browse.level&&!levelsByKind[d.kind].has(browse.level))browse.level='';
   updateList(true);return
  }
  switch(d.act){
   case 'clock':
    clockHidden=!clockHidden;
    button.setAttribute('aria-pressed',String(clockHidden));
    $('.pt-clock [role=timer]').setAttribute('aria-label',clockHidden?'Stopwatch hidden':'Elapsed practice time');
    $('.pt-clock [role=timer]').textContent=timerText();
    button.textContent=clockHidden?t('Show','显示'):t('Hide','隐藏');break;
   case 'printQuestion':dlg.close();window.print();break;
   case 'highlight':startHighlight();break
   case 'closeNav':closeNav(true);break;
   case 'applyHighlight':annotations.highlightSelection();break;
   case 'cancelHighlight':finishHighlight();break;
   case 'undoHighlight':{
    const id=current().current.id,marks=highlights(id);
    const index=marks.findLastIndex(h=>!h.ranges);
    if(index>=0)setMarks(marks.filter((h,i)=>i!==index));
    dlg.close();repaint();break
   }
   case 'elimination':{
    const step=current().current;
    step.elimination=!step.elimination;saveCurrent();
    button.setAttribute('aria-pressed',String(step.elimination));
    refreshChoices(step);break
   }
   case 'filters':browse.advanced=!browse.advanced;updateList(true);break;
   case 'clear':browse={...fresh(),src:browse.src,unit:browse.unit};updateList(true);break;
   case 'frqs':browse={...fresh(),src:browse.src,kind:'FRQ'};updateList(true);jumpTo('.pt-by-topic');break;
   case 'graphs':start('repeat',{kind:'MCQ'});break;
   case 'auto':start('smart');break;
   case 'review':start('review');break;
   case 'forward':{
    const a=current();if(!a)break;
    if(a.index+1<a.items.length)navigate(a.index+1);
    else navigate(a.index,a.finished?'score':'check');
    break
   }
   case 'back':{const a=current();navigate(a.stage==='check'?a.index:a.index-1);break}
   case 'check':navigate(current().index,'check');break;
   case 'requestSubmit':confirmPractice();break;
   case 'submit':submitRound();break;
   case 'responses':navigate(0,'feedback');break;
   case 'record':navigate(current().index,'score');break;
   case 'pass':markFRQ(true);break;
   case 'miss':markFRQ(false);break;
   case 'retry':retryAttempt();break;
   case 'confirmRevoke':{
    const a=recordView;
    if(a?.finished&&!a.revoked&&dlg.open&&dlg.dataset.panel==='revoke'){
     study.revoke(a.uid);dlg.close();recordView=null;render()
    }
    break
   }
   case 'exit':
    if(frqEditor.busy())break;
    if(dlg.open)dlg.close();
    saveClock(true);saveCurrent();goto('practice');break;
   case 'expandAll':
   case 'collapseAll':
    for(const section of sheet.panel.querySelectorAll('details'))section.open=d.act==='expandAll';
    break;
   case 'expandRef':resizeReference(button);break;
   case 'closeRef':toggleReference();break;
   case 'zoom':zoom(button.closest('.pt-figure'));break;
   case 'solution':jumpPart(null,true);break;
   case 'prompt':jumpPart();break;

  }
 });
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.target.closest?.('.bb-selection-tools,.ap-annotation-drawer,.bb-nav-popover,.bb-more-menu,.shared-calculator')||$('.pt-nav-anchor .bb-nav-popover'))return;
  if(dlg.open||page!=='practice'||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.repeat)return;
  if($('.pt-reference')){
   if(e.key==='Escape'){e.preventDefault();toggleReference();return}
   if(e.target.closest('.pt-reference')||!$('.pt-grid')?.getClientRects().length||getComputedStyle($('.pt-grid')).visibility==='hidden')return
  }
  if(e.target.id==='ptQuery'&&e.key==='Enter'){
   const choices=$$('[data-choose]');
   if(choices.length===1){e.preventDefault();choices[0].click()}
   return
  }
  if(!$('.pt-grid')||current()?.finished||e.target.closest('input,textarea,select,summary,[contenteditable]'))return;
  if(e.target.matches?.('[role=radio]')&&['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)){
   e.preventDefault();
   const items=$$('[data-option]'),delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   choose(items[(items.indexOf(e.target)+delta+items.length)%items.length].dataset.option);
   return
  }
  const opt=e.key.toUpperCase();
  if(/^[A-E]$/.test(opt)&&$('[data-option="'+opt+'"]')){e.preventDefault();choose(opt)}
  if(e.key==='Enter'&&!e.target.closest('button:not([data-option]),a')){
   const b=$('[data-act="forward"]');
   if(b){e.preventDefault();b.click()}
  }
 });
 window.addEventListener('storage',e=>{
  if(e.key===prefix+'starRefs')starRefs=load('starRefs',{});
  if(e.key===prefix+'stars')stars=new Set(load('stars',[]).filter(k=>byId.has(k)))
 });
 return {view,inReader,calculatorTools,saveClock,sourceNote,citation,sourceName,topicLink,unitLinks,saved,capacity,savedCount:()=>stars.size,mastered:x=>mastery(x.ref),masteredCount,
  nextStep,focus,leave,
  exam:{reading,workbookNote,choices,explanation,figure,icons,caret,changeScale,showBattery,pin}}
})();

// These diagrams belong to the adjustable trial, not to the fixed worked example.
// Use the unrounded slider input x and output y, in the units of relationships.json.
function trialDrawing(ref,x,y){
 const value=(symbol,f)=>symbol+' = '+num(f,3)+' N';
 const point=(x,y)=>dot(x,y,2.4,I);
 function vertical(scale,top,up,bottom,down){
   const force=forceScale(scale);
   return point(180,72)+force('up',180,72,0,-up,B)+force('down',180,72,0,down,R)
     +tx(162,39,value(top,up),B,16,'end')+tx(198,117,value(bottom,down),R,16,'start');
 }
 function radial(magnitude,label,scale){
   return dot(40,54,21,'#adcafa')+line(61,54,316,54,L,1.5,'4 4')+dot(324,54,8,O)
     +forceScale(scale)('gravity',316,54,-magnitude,0,R)+tx(180,25,label,R);
 }
 function horizontal(f,label,scale){
   return line(36,58,324,58,L,1.5,'4 4')+point(180,58)
     +forceScale(scale)('net',180,58,f,0,O)+tx(180,25,label,O);
 }
 switch(ref){
  case '2.2': {
   const force=forceScale(.9),weight=x*10,tension=weight*.5,c=Math.sqrt(3)/2;
   return line(98,132,253,132-155/Math.sqrt(3),L,3)
     +`<g transform="translate(180 60) rotate(-30)">${box(-24,-21,48,42,'#c4ece2')}</g>`
     +force('mg',180,60,0,weight,R)+force('N',180,60,-y*.5,-y*c,B)
     +force('T',180,60,tension*c,-tension*.5,O)+point(180,60)
     +tx(129,26,value('N',y),B,15,'end')+tx(227,28,value('T',tension),O,15,'start')
     +tx(194,127,value('mg',weight),R,15,'start');
  }
  case '2.3': {
   const force=forceScale(4.6);
   return box(139,40,40,36,'#cfe0ff')+box(181,40,40,36,'#ffdfc4')+tx(159,64,'A')+tx(201,64,'B')
     +force('B-A',139,58,-x,0,B)+force('A-B',221,58,x,0,O)
     +tx(85,29,num(-x)+' N',B,16)+tx(275,29,'+'+num(x)+' N',O,16);
  }
  case '2.5': {
   const force=forceScale(3.5);
   return line(67,58,181,58,L,2)+box(27,40,40,36,'#cfe0ff')+box(181,40,52,36,'#ffdfc4')
     +tx(47,64,'A')+tx(207,64,'B')+force('TA',67,58,y,0,B)+force('TB',181,58,-y,0,B)
     +force('pull',233,58,x,0,O)+tx(124,29,value('T',y),B,16)+tx(285,29,value('F',x),O,16);
  }
  case '2.6': return radial(4*y,value('F',4*y),6.6);
  case '2.7': {
   const force=forceScale(4.7);
   return line(23,76,337,76,L,2)+box(160,40,40,35,'#a8dfcc')
     +force('friction',160,58,-y,0,B)+force('pull',200,58,x,0,O)
     +tx(91,29,value(x<=20?'fₛ':'fₖ',y),B)+tx(269,29,value('F',x),O);
  }
  case '2.8': return vertical(10,'Fₛ',y,'mg',2);
  case '2.9': return vertical(.012,'N',y,'mg',5000);
  case '3.2': return horizontal(8-2*x,value('ΣF',8-2*x),17);
  case '3.3': return horizontal(-100*x,value('Fₛ',-100*x),4.6);
  case '5.3': {
   const at=32+340*x;
   return line(32,34,255,34,A,6)+point(32,34)+tx(32,19,'O')
     +forceScale(3.8)('pull',at,34,10*Math.sqrt(3),10,O)+tx(at+75,81,'20 N',O,15,'start');
  }
  case '5.5': {
   const at=170+68*x,force=forceScale(.05);
   return line(20,78,340,78,L,7)+force('support',170,78,0,-(400+y),B)
     +force('left',34,78,0,300,R)+force('board',170,78,0,100,R)+force('right',at,78,0,y,O)
     +tx(183,37,value('N',400+y),B,15,'start')+tx(39,117,'300 N',R,15)
     +tx(160,106,'100 N',R,15)+tx(at,137,num(y,1)+' N',O,15);
  }
  case '5.6': return vertical(3,'T',2*(10-y),'mg',20);
  case '6.6': {
   const ratio=(relationships[ref].x0/x)**2;
   return radial(ratio,'F = '+num(ratio,3)+' F₀   (r₀ = 4000 km)',148);
  }
  case '7.1': return vertical(6.8,'Fₛ',5-.5*y,'mg',5);
  case '7.3': {
   const ratio=-Math.cos(Math.PI*x/2);
   return horizontal(ratio,'F = '+num(ratio,3)+' Fₘₐₓ',138);
  }
  case '7.4': return horizontal(-50*x,value('Fₛ',-50*x),13.8);
  case '8.2': return box(112,39,136,9,A)+forceScale(.072)('net',180,48,0,y,B)+tx(180,26,value('ΣF',y),B);
  case '8.3': return vertical(3,trLevel('Buoyancy','浮力'),y,'mg',15);
  default: return '';
 }
}
function trialVisual(ref,x,y){
 const shape=trialDrawing(ref,x,y);
 if(!shape)return '';
 const height=['2.2','2.8','2.9','5.5','5.6','7.1','8.2','8.3'].includes(ref)?144:90;
 return `<svg class="trial-forces" viewBox="0 0 360 ${height}" role="img" aria-label="${trLevel('Forces at this setting','当前参数下的力')}">${shape}</svg>`;
}
function scaleLab(x){
 const ref=x.ref, trial=relationships[ref], [low,high,step]=trial.range;
 const tick=Math.round((1-low)/step), max=Math.round((high-low)/step);
 const [input,ratio,output,u,v]=trialReadings(ref,tick);
 const words=isEnglish?trial.en:trial.zh;
 return `<section class="scaler">
  <h2>${trLevel('Change one quantity','改一个量试试')}</h2>
  <p>${words.given}</p>
  <div class="trial-law">${trial.law}</div>
  ${trialVisual(ref,u,v)}
  <label for="trialControl"><span>${words.input}</span><output for="trialControl"><strong>${input}</strong> <span>${ratio}</span></output></label>
  <input type="range" id="trialControl" data-scale="${ref}" min="0" max="${max}" step="1" value="${tick}" aria-label="${words.input}" aria-valuetext="${input}">
  <div class="trial-out"><span>${words.output}</span><output for="trialControl">${output}</output></div>
 </section>`;
}
document.addEventListener('input',e=>{
 const r=e.target;if(!r.matches('[data-scale]'))return;
 const box=r.closest('.scaler'), [input,ratio,output,u,v]=trialReadings(r.dataset.scale,Number(r.value));
 const diagram=box.querySelector('.trial-forces');
 if(diagram)diagram.innerHTML=trialDrawing(r.dataset.scale,u,v);
 const display=box.querySelector('label output');
 r.setAttribute('aria-valuetext',input);
 display.querySelector('strong').textContent=input;
 display.querySelector('span').textContent=ratio;
 box.querySelector('.trial-out output').textContent=output;
});

// Lessons use the same topic ids and browser storage as practice. Quick checks are
// deliberately unscored. They must not affect what the scheduler thinks a student knows.
const lessons = (() => {
 const tr = trLevel;
 const isModel = x => x.id.startsWith('m');
 const models = u => per(M,u).sort((a,b) => a.id==='m25' ? -1 : b.id==='m25' ? 1 : 0);
 // Use one set of links for discovery in both directions. A model can use multiple topics.
 const modelTopics=new Map(M.map(m=>[m.id,T.filter(t=>relationships[t.ref].models.includes(m.id))]));
 function keywords(x){
   const linked=isModel(x)?modelTopics.get(x.id):x.ref?[x]:[];
   const tags=linked.map(t=>`${t.ref} ${t.name} ${t.ref} ${TOPIC_NAMES[t.ref]}`);
   if(x.id==='m25')tags.push('铰链 墙 斜绳 横梁 拉力 torque cable beam hinge tension equilibrium');
   return tags.join(' ');
 }
 const picture = (x,i) => DIAGRAMS[x.id][i];
 const magnify = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';
 const plain = value => value.replace(/<[^>]*>/g,'').replace(/"/g,'&quot;');
 const listLabel = (isM,n) => isEnglish
    ? n+(isM?(n===1?' model':' models'):(n===1?' topic':' topics'))
    : n+(isM?' 个模型':' 个考点');

 function row(x){
   const lesson = LESSONS[x.id], model=isModel(x);
   return `<div class="book-row${model?' model-row':''}">
    <a href="#${x.id}">
     ${model?`<img src="${picture(x,0)}" width="156" height="90" loading="lazy" alt="">`:`<span class="book-code">${x.ref}</span>`}
     <div><strong>${model?`<span class="book-ref">${x.ref}</span>`:''}${x.name}</strong>
     <span class="book-prompt">${lesson.hook}</span></div>
     ${done(x)?`<span class="book-done" aria-label="${tr('Mastered','已掌握')}">${ic('CircleCheck',21)}</span>`:''}
     ${model&&demo(x)?`<span class="book-lab">${ic('SlidersHorizontal',17)}${tr('Interactive','互动演示')}</span>`:''}
    </a>${mark(x)}</div>`;
 }
 function listing(input=''){
   const model=page==='models', lab=model&&route[2]==='lab', q=norm(input);
   const unitFilter=U.find(u=>u.id===route[1]);
   const shown=U.filter(u=>!unitFilter||unitFilter===u||q);
   const html=shown.map(u=>{
      const matches=(model?models(u):u.topics).filter(x=>{
        if(lab&&!demo(x))return false;
        if(!q)return true;
        const words=[x.name,x.en,x.ref,LESSONS[x.id].hook,TOPIC_NAMES[x.ref],u.name,titles[u.n-1],
                     'Unit '+u.n,aliases[x.ref],searchTerms(x.ref),keywords(x)];
        return words.some(w=>w&&norm(w).includes(q));
      });
      if(!matches.length)return '';
      return `<section class="book-section">
        <div class="book-section-head"><h2><span>Unit ${u.n}</span>${u.name}</h2><span>${listLabel(model,matches.length)}</span></div>
        <div class="book-list">${matches.map(row).join('')}</div>
       </section>`;
   }).join('');
   return html||`<p class="book-none">${tr('No match. Try a topic number or a shorter keyword.','没有匹配结果。试试考点编号或更短的关键词。')}</p>`;
 }
 function index(){
   const model=page==='models', lab=model&&route[2]==='lab';
   const unitFilter=U.find(u=>u.id===route[1])?.id||'all';
   const placeholder=model?tr('Find a model or topic','搜索模型或考点，如「横梁」'):tr('Find a concept or topic number','搜索概念或编号，如「力矩」或 5.3');
   const anchor=(value,text)=>`<a href="#${page}/${value}${lab?'/lab':''}" data-chapter="${value}" ${unitFilter===value?'aria-current="page"':''}>${text}</a>`;
   const title=nav[page];
   return `<div class="book-directory">
     <div class="book-top">
      <h1>${title}</h1>
      <div class="book-tools">
       <label>${ic('Search',20)}<input type="search" id="bookSearch" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off"></label>
       ${model?`<a class="btn ${lab?'blue':'quiet'}" href="#models/${unitFilter}${lab?'':'/lab'}">${ic('SlidersHorizontal')}${lab?tr('All models','全部模型'):tr('Interactive only','只看互动演示')}</a>`:''}
      </div>
     </div>
     <div class="book-layout">
      <div class="book-chapters" role="navigation" aria-label="${tr('Select a unit','选择单元')}">
       ${anchor('all',tr('All units','全部单元'))}
       ${U.map(u=>anchor(u.id,`<span>${String(u.n).padStart(2,'0')}</span><b>${u.name}</b>`)).join('')}
      </div>
      <select class="book-select" id="bookUnit" aria-label="${tr('Select a unit','选择单元')}">
       <option value="all">${tr('All units','全部单元')}</option>
       ${U.map(u=>`<option value="${u.id}" ${unitFilter===u.id?'selected':''}>Unit ${u.n}　${u.name}</option>`).join('')}
      </select>
      <div id="bookResults" aria-live="polite">${listing()}</div>
     </div>
   </div>`;
 }
 const figure=(x,i)=>{
    const l=LESSONS[x.id],alt=plain(i?l.analysis:l.alt);
    return `<button type="button" class="book-figure" data-illustration="${i}" aria-label="${tr('Enlarge diagram','放大图示')} · ${alt}">
      <img src="${picture(x,i)}" alt="${alt}" width="520" height="300"><span>${magnify}</span>
     </button>`;
 };
 function enlarge(x,i){
   const l=LESSONS[x.id],title=i?l.caption:x.name;
   dlg.innerHTML=`<div class="book-zoom"><div><b>${title}</b><button data-do="close" aria-label="${tr('Close','关闭')}">${ic('X',22)}</button></div>
    <div class="book-zoom-image"><img src="${picture(x,i)}" alt="${plain(i?l.analysis:l.alt)}"></div></div>`;
   dlg.setAttribute('aria-label',plain(title));
   dlg.addEventListener('close',()=>dlg.setAttribute('aria-label',tr('Site search','全站搜索')),{once:true});
   dlg.showModal();
 }
 function system(rows){
   return `<div class="book-system" role="group" aria-label="${tr('Governing equations','关键方程组')}">
     <svg aria-hidden="true" width="17" viewBox="0 0 18 120" preserveAspectRatio="none">
       <path d="M17 1 Q7 1 7 14 V48 Q7 59 1 60 Q7 61 7 72 V106 Q7 119 17 119" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     </svg>
     <div>${rows.map(e=>`<div class="book-relation"><div>${e.math}</div><span>${e.label}</span></div>`).join('')}</div>
    </div>`;
 }
 const equations=rows=>rows.length?`<div class="book-math">${rows.map(line=>`<div>${line}</div>`).join('')}</div>`:'';
 function working(l){
   return `<ol class="book-steps">${l.steps.map(({title,why,math,result},i)=>
    `<li><h3><span aria-hidden="true">${i+1}</span>${title}</h3><p>${why}</p>${equations(math)}
      ${result?`<p class="book-result">${result}</p>`:''}</li>`).join('')}</ol>`;
 }
 function question(x){
    const c=LESSONS[x.id].check;
    return `<div class="book-quiz" role="group" aria-labelledby="reviewTitle">
      <h2>${tr('Check your understanding','换个条件，你会判断吗？')}</h2><p id="reviewTitle">${c.ask}</p>
      <div class="book-answers">${c.options.map((s,i)=>`<button type="button" data-check-option="${i}" aria-pressed="false">
        <b>${String.fromCharCode(i+65)}</b><span>${s}</span></button>`).join('')}</div>
      <div id="checkFeedback" role="status" aria-live="polite"></div>
      <div class="book-print-key">${String.fromCharCode(65+c.correct)}　${c.feedback[c.correct]}</div>
     </div>`;
 }
 function grade(x,i){
    const c=LESSONS[x.id].check, right=i===c.correct;
    for (const b of $$('[data-check-option]')){
       const selected=Number(b.dataset.checkOption)===i;
       b.setAttribute('aria-pressed',String(selected));
       b.classList.toggle('correct',selected&&right);
       b.classList.toggle('retry',selected&&!right);
    }
    $('#checkFeedback').innerHTML=`<div class="${right?'correct':'retry'}">
      <b>${right?ic('CircleCheck')+tr('Correct','答对了'):ic('RotateCcw')+tr('Try again','再试一次')}</b><p>${c.feedback[i]}</p></div>`;
 }
 function mastery(x){
    const yes=done(x);
    return `<button class="btn ${yes?'good':'quiet'}" data-done="${x.id}" aria-pressed="${yes}">${ic(yes?'CheckCheck':'CircleCheck')}${yes?tr('Mastered','已掌握'):tr('Mark as mastered','标记为已掌握')}</button>`;
 }
 function pathways(x){
    const m=isModel(x), index=T.indexOf(x), next=T[index+1];
    const targets=m?modelTopics.get(x.id):relationships[x.ref].models.map(id);
    return `<div class="book-end">
      <div class="actions">${practiceUI.topicLink(topic(x))}${m?btn('models/'+unit(x).id,tr('Unit models','本单元模型'),'Layers','quiet'):mastery(x)}
      ${!m&&next?btn(next.id,tr('Next topic ','下一考点 ')+next.ref,'ChevronRight','quiet'):''}</div>
      <div class="book-more"><b>${m?tr('Review','回顾考点'):tr('Apply it','相关模型')}</b>
        ${targets.map(y=>`<a href="#${y.id}">${m?y.ref+' ':''}${y.name}${ic('ChevronRight',16)}</a>`).join('')}
      </div>
    </div>`;
 }
 function lessonPage(x){
    const l=LESSONS[x.id],u=unit(x),m=isModel(x),key=m?'models':'concepts';
    if(!m){state.last=x.id;save()}
    const trail=`<div class="book-trail"><div><a href="#${key}">${nav[key]}</a>${ic('ChevronRight',15)}
      <a href="#${key}/${u.id}">Unit ${u.n}　${u.name}</a></div>
      <div class="actions">${mark(x,true)}${print}</div></div>`;
    const lead=`<div class="book-lead">
      <h1><span>${x.ref}</span>${x.name}</h1>
      <h2>${l.hook}</h2>
      ${m?`<p>${l.example}</p>`:`<p>${l.idea}</p><p class="book-when">${l.when}</p>`}
     </div>`;
    const body=m?`<div class="book-intro">${lead}${figure(x,0)}</div>
        <div class="book-walk">
         <div class="book-panel"><h2>${l.caption}</h2>${figure(x,1)}${system(l.system)}</div>
         ${working(l)}
        </div>
        <details class="book-transfer"><summary><span>${l.ask}</span></summary><p>${l.predict}</p></details>
        ${demo(x)?'<div id="lab"></div>':''}`:
       `<div class="book-core">
         ${lead}
         <div class="book-panel">
          ${figure(x,0)}
          <h2>${tr('Worked example','用一道题弄懂')}</h2><p>${l.example}</p>
         </div>
         <div class="book-explain">
          ${working(l)}
          <div class="book-trap"><b>${tr('Watch for','易错点')}</b><p>${l.trap}</p></div>
         </div>
        </div>
        <div class="book-apply">${question(x)}${scaleLab(x)}</div>`;
    return `<article class="book-lesson ${m?'is-model':'is-concept'}">
       ${trail}
       <div class="book-paper">${body}</div>
       ${pathways(x)}
      </article>`;
 }

 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-illustration],[data-check-option]');
   if(!b)return;
   if(b.hasAttribute('data-illustration'))enlarge(id(page),Number(b.dataset.illustration));
   else grade(id(page),Number(b.dataset.checkOption));
 });
 document.addEventListener('change',e=>{
   if(e.target.id==='bookUnit')location.hash=page+'/'+e.target.value+(route[2]==='lab'?'/lab':'');
 });
 document.addEventListener('input',e=>{
   if(e.target.id!=='bookSearch')return;
   const query=e.target.value;
   $('#bookResults').innerHTML=listing(query);
   const selected=norm(query)?'all':U.find(u=>u.id===route[1])?.id||'all';
   $('#bookUnit').value=selected;
   for (const a of $$('[data-chapter]')){
      if(a.dataset.chapter===selected)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
   }
 });
 return {index,row,models,page:lessonPage,mastery,keywords};
})();

// The endpoint and public Turnstile site key are filled in only after service setup.
const aiStudy=(()=>{
 const config={endpoint:'',siteKey:''}, esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let image='',tutorImage='',context='',selected='',questionId='',reviewed=false,busy=false,token='',widget=null;
 const ready=()=>/^https:\/\//.test(config.endpoint)&&!!config.siteKey;
 const lang=(en,zh)=>isEnglish?en:zh;
 function view(){widget=null;token='';if(ready())setTimeout(setup,0);return `<section class="paper ai-page"><div class="ai-heading"><h1>${lang('AI study assistant','AI 物理学习助手')}</h1><p>${lang('Ask a physics question or review handwritten work. Check the transcription before grading.','提问物理问题，或检查手写作答。评分前请核对识别内容。')}</p></div>
 ${ready()?'':`<p class="ai-notice" role="status">${lang('AI service is not connected yet.','AI 服务尚未连接。')}</p>`}
 <div class="ai-tabs" role="group"><button type="button" data-ai-tab="tutor">${lang('Ask a question','提问')}</button><button type="button" data-ai-tab="grade">${lang('Review my work','检查作答')}</button></div>
 <section id="ai-tutor"><label>${lang('Physics question or selected text','物理问题或选中文字')}<textarea id="ai-question" rows="5">${esc(selected||context)}</textarea></label><label>${lang('Screenshot (optional)','截图（选填）')}<input type="file" id="ai-tutor-image" accept="image/jpeg,image/png,image/webp"></label><label>${lang('Explanation detail','解释详略')}<select id="ai-depth"><option>Concise</option><option>Detailed</option><option>Hints first</option><option>Follow-up practice</option></select></label><label><input id="ai-history" type="checkbox"> ${lang('Use my recent mistakes from this browser to personalize the answer','使用此浏览器的近期错题来个性化解答')}</label><button class="btn blue" type="button" data-ai-action="tutor" ${ready()?'':'disabled'}>${lang('Ask AI','向 AI 提问')}</button></section>
 <section id="ai-grade" hidden><p>${lang('1. Upload a photo. 2. Check and edit the transcription. 3. Confirm it and submit for feedback.','1. 上传照片。2. 检查并修改识别内容。3. 确认后提交评分。')}</p><label>${lang('Physics question and relevant details','物理题目和相关条件')}<textarea id="ai-prompt" rows="5">${esc(context)}</textarea></label><label>${lang('Photo of your work','作答照片')}<input type="file" id="ai-image" accept="image/jpeg,image/png,image/webp"></label><button type="button" class="btn quiet" data-ai-action="transcribe" ${ready()?'':'disabled'}>${lang('Scan handwriting','识别手写内容')}</button><label>${lang('Review and edit the transcription (LaTeX supported as text)','核对并修改识别内容（支持 LaTeX 文本）')}<textarea id="ai-answer" rows="8" placeholder="Your transcription"></textarea></label><label>${lang('Scoring guide, if available (optional)','评分标准（如有，可选）')}<textarea id="ai-guide" rows="4"></textarea></label><label><input type="checkbox" id="ai-confirm"> ${lang('I have checked that this transcription matches my work.','我已核对识别内容与我的作答一致。')}</label><button type="button" class="btn blue" data-ai-action="grade" ${ready()?'':'disabled'}>${lang('Submit for feedback','提交并获取反馈')}</button></section>
 <p class="ai-privacy">${lang('Your submitted text, images, and available workbook scoring guide are sent to the AI service. Avoid names and grades. Review the feedback: AI can make mistakes.','提交的文本与图片会发送至 AI 服务。请勿包含姓名或成绩。AI 可能出错，请核对反馈。')}</p><div id="ai-turnstile"></div><div id="ai-status" role="status" aria-live="polite"></div><pre id="ai-result" tabindex="0"></pre></section>`}
 function showTab(name){const a=document.getElementById('ai-tutor'),b=document.getElementById('ai-grade');if(a&&b){a.hidden=name!=='tutor';b.hidden=name!=='grade'}}
 function setup(){if(!ready()||!document.getElementById('ai-turnstile'))return;if(!window.turnstile){let s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=setup;document.head.append(s);return}widget=window.turnstile.render('#ai-turnstile',{sitekey:config.siteKey,callback:t=>token=t,'expired-callback':()=>token=''});}
 function history(){try{return JSON.stringify(study.mistakes().slice(0,12).map(x=>({question:x.key,topic:x.ref})));}catch{return ''}}
 async function request(mode){const status=document.getElementById('ai-status'),result=document.getElementById('ai-result');if(busy)return;if(!ready()){status.textContent='AI service is not connected.';return}if(!token){status.textContent='Complete verification before continuing.';return}
 const val=id=>document.getElementById(id)?.value.trim()||'';const body={mode,token,depth:val('ai-depth'),prompt:val(mode==='tutor'?'ai-question':'ai-prompt'),answer:val('ai-answer'),guide:val('ai-guide'),history:document.getElementById('ai-history')?.checked?history():'',confirmed:!!document.getElementById('ai-confirm')?.checked};
 if(mode==='grade'&&questionId){const q=PRACTICE.find(q=>q.id===questionId);if(q&&q.a?.length){try{body.guideImages=await Promise.all(q.a.slice(0,2).map(async ([key])=>{const response=await fetch('local-practice/slices/'+key+'.webp');if(!response.ok)throw Error('missing scoring guide');const blob=await response.blob();return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob)})}));body.guide='Workbook scoring guide images attached. '+body.guide}catch{status.textContent='Could not load the scoring guide. Check your connection or paste it below.';return}}}
 if(mode==='tutor'&&tutorImage)body.image=tutorImage;
 if(mode==='transcribe'){if(!image){status.textContent='Choose an image first.';return}body.image=image}
 if(mode==='grade'&&(!body.confirmed||!body.answer||!body.prompt)){status.textContent='Provide the question, check your transcription, and confirm it before submitting.';return}if(mode==='tutor'&&!body.prompt){status.textContent='Enter a physics question first.';return}
 busy=true;status.textContent='Working…';try{const res=await fetch(config.endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');if(mode==='transcribe'){document.getElementById('ai-answer').value=data.text;document.getElementById('ai-confirm').checked=false;reviewed=false;status.textContent='Check and correct the transcription before you submit.'}else{result.textContent=data.text;status.textContent='';result.focus()}}catch(e){status.textContent=e.message||'Request failed.'}finally{busy=false;token='';if(widget!==null&&window.turnstile)window.turnstile.reset(widget)}}
 document.addEventListener('change',e=>{if(e.target.id==='ai-image'||e.target.id==='ai-tutor-image'){const isTutor=e.target.id==='ai-tutor-image';const f=e.target.files?.[0];if(isTutor)tutorImage='';else image='';if(!f)return;const status=document.getElementById('ai-status');if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>4500000){status.textContent='Choose a PNG, JPEG, or WebP under 4.5 MB.';return}const reader=new FileReader();reader.onload=()=>{if(isTutor)tutorImage=String(reader.result);else image=String(reader.result);status.textContent='Image ready.'};reader.readAsDataURL(f)}if(e.target.id==='ai-confirm')reviewed=e.target.checked});
 document.addEventListener('input',e=>{if(e.target.id==='ai-answer'&&reviewed){reviewed=false;document.getElementById('ai-confirm').checked=false}});
 document.addEventListener('click',e=>{const grade=e.target.closest('[data-ai-grade]');if(grade){questionId=grade.dataset.aiId||'';const work=grade.closest('.pt-work');context=Array.from(work?.querySelectorAll('.pt-doc .pt-sheet,.pt-prompt,.pt-controls article.pt-sheet')||[]).map(x=>x.innerText).join('\n').slice(0,10000);selected='';location.hash='#ai';setTimeout(()=>showTab('grade'),0);return}const tab=e.target.closest('[data-ai-tab]');if(tab){showTab(tab.dataset.aiTab);return}const action=e.target.closest('[data-ai-action]');if(action)request(action.dataset.aiAction);const ask=e.target.closest('[data-ai-selection]');if(ask){selected=window.getSelection()?.toString().slice(0,5000)||selected;context='';location.hash='#ai'}});
 document.addEventListener('mouseup',()=>{const old=document.getElementById('ai-selection');old?.remove();const selection=window.getSelection();if(page==='ai'||!selection||selection.isCollapsed||!root.contains(selection.anchorNode)||page==='practice')return;const text=selection.toString().trim();if(!text)return;selected=text.slice(0,5000);const range=selection.getRangeAt(0).getBoundingClientRect(),button=document.createElement('button');button.id='ai-selection';button.type='button';button.dataset.aiSelection='1';button.textContent='Ask AI';button.style.cssText=`position:fixed;z-index:90;left:${Math.max(8,Math.min(innerWidth-95,range.left))}px;top:${Math.max(8,range.top-42)}px`;document.body.append(button)});
 window.addEventListener('hashchange',()=>document.getElementById('ai-selection')?.remove());
 return {view};
})();

// SI units. Coordinates are right/up, with counterclockwise rotation positive.
const hoopPhysics = (() => {
  const dt = 1 / 480, g = 9.8, m = 0.62, r = 0.12, inertia = 2 * m * r * r / 3;
  const bounds = Object.freeze({left: -1.05, right: 5.65, top: 7.3});
  const rim = Object.freeze({x: 4, y: 3.05, radius: 0.238, tube: 0.0095});
  const glass = Object.freeze({x: 4.38, bottom: 2.9, top: 3.95});
  // Solid silhouette of the foot, padding, shaft and cap in hoops-art.js.
  const post = [
    {left: 4.716, right: 5.040, bottom: 0, top: 0.044},
    {left: 4.778, right: 5.027, bottom: 0.044, top: 2.113},
    {left: 4.849, right: 4.995, bottom: 2.113, top: 2.958},
    {left: 4.790, right: 4.995, bottom: 2.958, top: 3.083}
  ];
  const left = rim.x - rim.radius, right = rim.x + rim.radius;
  const clearance = r + rim.tube, exit = rim.y - 0.45 - r;
  const settleSpeed = Math.sqrt(2 * g * 0.003);
  const dragK = 0.5 * 1.2 * 0.5 * Math.PI * r * r;
  const limit = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const eps = 1e-10;
  // Normal restitution and Coulomb friction are model parameters.
  const material = {
    floor: [0.79, 0.68], glass: [0.76, 0.42], rim: [0.69, 0.5],
    post: [0.43, 0.71], wall: [0.45, 0.45], ceiling: [0.45, 0.45]
  };

  // Project an initial position supplied by the caller out of solid surfaces.
  // A ball cannot fit between the rear rim and the front face of the glass.
  function place(s) {
    s.x = limit(s.x, bounds.left + r, bounds.right - r);
    s.y = limit(s.y, r, bounds.top - r);
    function separate(x, y, radius) {
      const dx = s.x - x, dy = s.y - y, dist = Math.hypot(dx, dy);
      if (dist >= radius) return;
      s.x = x + (dist ? dx / dist : 0) * radius;
      s.y = y + (dist ? dy / dist : 1) * radius;
    }
    if (s.y >= glass.bottom && s.y <= glass.top && Math.abs(s.x - glass.x) < r) {
      s.x = glass.x + (s.x < glass.x ? -r : r);
    } else {
      separate(glass.x, limit(s.y, glass.bottom, glass.top), r);
    }
    // Find the nearest exit from the union, including the rounded corners
    // traced by the ball center. Keep a ball behind the post on that side.
    let lo = Infinity, hi = -Infinity, top = 0;
    for (const box of post) {
      const dx = s.x - limit(s.x, box.left, box.right);
      const dy = s.y - limit(s.y, box.bottom, box.top);
      if (Math.abs(dx) < r) top = Math.max(top, box.top + Math.sqrt(r * r - dx * dx));
      if (Math.abs(dy) < r) {
        const side = Math.sqrt(r * r - dy * dy);
        lo = Math.min(lo, box.left - side);
        hi = Math.max(hi, box.right + side);
      }
    }
    if (s.x > lo && s.x < hi) {
      if (top - s.y < Math.min(s.x - lo, hi - s.x)) s.y = top;
      else s.x = s.x - lo < hi - s.x ? lo : hi;
    }
    separate(left, rim.y, clearance);
    if (s.x >= right && s.x <= glass.x - r + eps && Math.hypot(s.x - right, s.y - rim.y) < clearance) {
      s.y = rim.y + (s.y < rim.y ? -1 : 1) * Math.sqrt(clearance ** 2 - (s.x - right) ** 2);
    } else {
      separate(right, rim.y, clearance);
    }
  }

  function create(x, y, vx = 0, vy = 0, omega = 0) {
    const forces = {};
    for (const key of ['gravity', 'drag', 'normal', 'friction', 'hand', 'net']) {
      forces[key] = {x: 0, y: 0};
    }
    const s = {
      x, y, vx, vy, omega, angle: 0, ax: 0, ay: 0, forces,
      scored: 0, impact: null, inNet: false
    };
    place(s);
    applied(s, null);
    return s;
  }

  function applied(s, grip) {
    const f = s.forces;
    f.normal.x = f.normal.y = f.friction.x = f.friction.y = 0;
    f.gravity.y = -m * g;
    const k = dragK * Math.hypot(s.vx, s.vy);
    f.drag.x = -k * s.vx;
    f.drag.y = -k * s.vy;
    f.hand.x = f.hand.y = 0;
    if (grip) {
      // Damped spring tracking a moving hand. Limit the target speed when a
      // pointer jumps, retaining the tracking velocity on ordinary throws.
      let u = (grip.vx || 0) + 29 * (grip.x - s.x);
      let v = (grip.vy || 0) + 29 * (grip.y - s.y);
      const scale = Math.min(1, 16 / (Math.hypot(u, v) || 1));
      const ax = 116 * (scale * u - s.vx), ay = 116 * (scale * v - s.vy);
      const gain = m * Math.min(1, 400 / (Math.hypot(ax, ay) || 1));
      f.hand.x = gain * ax;
      f.hand.y = gain * ay + m * g;
    }
    f.net.x = f.net.y = 0;
    if (s.inNet) {
      // Tapered, compliant strands. Their spring force points inward and
      // upward. The moving mesh damps lateral motion and slows the descent.
      const depth = rim.y - s.y;
      const load = limit(depth / 0.08, 0, 1) * limit((s.y - exit) / r, 0, 1);
      const offset = s.x - rim.x;
      const slope = (rim.radius - rim.tube - 0.115) / 0.45;
      const gap = rim.radius - clearance - slope * Math.min(0.45, depth);
      const pull = 145 * Math.max(0, Math.abs(offset) - gap);
      f.net.x = load * (-Math.sign(offset) * pull - 7.2 * s.vx);
      f.net.y = load * (slope * pull - 2.3 * s.vy);
    } else if (s.y < rim.y && s.y > rim.y - .46) {
      // A missed shot can brush the outside of the hanging mesh.
      const depth = rim.y - s.y, offset = s.x - rim.x;
      const gap = Math.abs(offset) - (.228 - .25 * depth);
      if (offset * s.vx < 0 && gap > 0 && gap < r) {
        const contact = Math.sin(Math.PI * gap / r);
        f.net.x = -1.9 * contact * s.vx;
        f.net.y = -.45 * contact * s.vy;
      }
    }
    s.ax = (f.hand.x + f.drag.x + f.net.x) / m;
    s.ay = (f.hand.y + f.drag.y + f.net.y + f.gravity.y) / m;
  }

  // Sweep the ball center against expanded shapes. The first intersection
  // wins even if the whole obstacle would be crossed within one time step.
  function hit(s, vx, vy, remaining) {
    let best = null;
    function offer(t, nx, ny, type) {
      if (t < -eps || t > remaining || (best && t >= best.t) || nx * vx + ny * vy >= -eps) return;
      best = {t: Math.max(0, t), nx, ny, type};
    }
    if (vy < 0) offer((r - s.y) / vy, 0, 1, 'floor');
    if (vy > 0) offer((bounds.top - r - s.y) / vy, 0, -1, 'ceiling');
    if (vx < 0) offer((bounds.left + r - s.x) / vx, 1, 0, 'wall');
    if (vx > 0) offer((bounds.right - r - s.x) / vx, -1, 0, 'wall');
    const minX = s.x + Math.min(0, vx * remaining), maxX = s.x + Math.max(0, vx * remaining);
    const minY = s.y + Math.min(0, vy * remaining), maxY = s.y + Math.max(0, vy * remaining);
    if (maxX >= post[0].left - r && minX <= post[0].right + r) {
      for (const box of post) {
        if (minY > box.top + r || maxY < box.bottom - r) continue;
        if (vx) {
          const t = ((vx > 0 ? box.left - r : box.right + r) - s.x) / vx;
          const y = s.y + vy * t;
          if (y >= box.bottom && y <= box.top) offer(t, vx > 0 ? -1 : 1, 0, 'post');
        }
        if (vy) {
          const t = ((vy > 0 ? box.bottom - r : box.top + r) - s.y) / vy;
          const x = s.x + vx * t;
          if (x >= box.left && x <= box.right) offer(t, 0, vy > 0 ? -1 : 1, 'post');
        }
        circle(box.left, box.top, r, 'post');
        circle(box.right, box.top, r, 'post');
        circle(box.left, box.bottom, r, 'post');
        circle(box.right, box.bottom, r, 'post');
      }
    }
    if (maxY < glass.bottom - r || minY > glass.top + r ||
        maxX < left - clearance || minX > glass.x + r) return best;

    function circle(x, y, radius, type) {
      const dx = s.x - x, dy = s.y - y;
      const dot = dx * vx + dy * vy;
      if (dot >= 0) return;
      const vv = vx * vx + vy * vy;
      const disc = dot * dot - vv * (dx * dx + dy * dy - radius * radius);
      if (disc <= 0) return;
      const time = Math.max(0, (-dot - Math.sqrt(disc)) / vv);
      if (time > remaining) return;
      const a = dx + time * vx, b = dy + time * vy, d = Math.hypot(a, b);
      if (d > eps) offer(time, a / d, b / d, type);
    }
    circle(left, rim.y, clearance, 'rim');
    circle(right, rim.y, clearance, 'rim');
    circle(glass.x, glass.bottom, r, 'glass');
    circle(glass.x, glass.top, r, 'glass');
    if (vx) {
      const nx = vx > 0 ? -1 : 1;
      const time = (glass.x + nx * r - s.x) / vx;
      const y = s.y + time * vy;
      if (y >= glass.bottom && y <= glass.top) offer(time, nx, 0, 'glass');
    }
    return best;
  }

  function impulse(s, {nx, ny, type}, held) {
    const approaching = -(s.vx * nx + s.vy * ny);
    if (approaching <= 0) return;
    const [bounce, mu] = material[type];
    let e = held ? 0 : bounce * limit((approaching - 0.15) / 0.65, 0, 1);
    // Settle rebounds below 3 mm into continuous rolling contact. Otherwise
    // a barely visible hop switches the displayed support force on and off.
    if (type === 'floor' && e * approaching < settleSpeed) e = 0;
    const jn = (1 + e) * m * approaching;
    // Contact arm is -r n. In the tangent direction t = (-ny,nx) the
    // surface velocity is v·t - r omega. Limit the sticking impulse to μJn.
    const tx = -ny, ty = nx;
    const slip = s.vx * tx + s.vy * ty - r * s.omega;
    const stick = -slip / (1 / m + r * r / inertia);
    let jt = limit(stick, -mu * jn, mu * jn);
    // At a floor/wall corner, a second contact can kick the ball off the
    // floor again from residual spin. Allow the wall to slip for tiny lifts.
    if (ny === 0 && s.y <= r + eps && s.vy === 0 && ty * jt > 0 && ty * jt < m * settleSpeed) jt = 0;
    s.omega -= r * jt / inertia;
    if (type === 'floor' && !e && stick === jt) {
      // Rolling resistance torque 0.035 r N acts against spin. Solve for
      // the matching change in center speed that preserves no-slip rolling.
      const dv = 0.035 * jn / (m + inertia / (r * r));
      const extra = limit(m * limit(-s.omega * r, -dv, dv), -mu * jn - jt, mu * jn - jt);
      jt += extra;
      s.omega += extra / (m * r);
    }
    s.vx += (jn * nx + jt * tx) / m;
    s.vy += (jn * ny + jt * ty) / m;
    if (type === 'floor' && !e) { s.y = r; s.vy = 0; }
    s.forces.normal.x += jn * nx / dt;
    s.forces.normal.y += jn * ny / dt;
    s.forces.friction.x += jt * tx / dt;
    s.forces.friction.y += jt * ty / dt;
    if (approaching > (s.impact?.strength || 0.15)) {
      s.impact = {type, x: s.x - nx * r, y: s.y - ny * r, strength: approaching};
    }
  }

  function advance(s, vx, vy, elapsed, held) {
    const x = s.x + vx * elapsed, y = s.y + vy * elapsed;
    if (!held && !s.inNet && s.y >= rim.y && y < rim.y) {
      const crossing = s.x + vx * (rim.y - s.y) / vy;
      if (Math.abs(crossing - rim.x) < rim.radius - clearance) {
        s.scored++;
        s.inNet = true;
      }
    }
    if (y <= exit || y > rim.y + r || Math.abs(x - rim.x) > 0.36) s.inNet = false;
    s.x = x;
    s.y = y;
    s.angle += s.omega * elapsed;
  }

  function step(s, grip = null) {
    s.impact = null;
    applied(s, grip);
    // Midpoint displacement for free flight and impulse response at each
    // swept contact. Retain the unused time for secondary hits in the step.
    let vx = s.vx + 0.5 * dt * s.ax, vy = s.vy + 0.5 * dt * s.ay;
    s.vx += dt * s.ax;
    s.vy += dt * s.ay;
    let remaining = dt;
    for (let i = 0; i < 8 && remaining > eps; i++) {
      const collision = hit(s, vx, vy, remaining);
      advance(s, vx, vy, collision ? collision.t : remaining, !!grip);
      if (!collision) break;
      remaining -= collision.t;
      impulse(s, collision, !!grip);
      vx = s.vx;
      vy = s.vy;
    }
    const {normal, friction} = s.forces;
    s.ax += (normal.x + friction.x) / m;
    s.ay += (normal.y + friction.y) / m;
    return s;
  }

  return {dt, g, m, r, inertia, bounds, rim, glass, create, step};
})();

// Pointer velocity stays independent of the camera, a blocked grip and the
// render loop. Coordinates are CSS pixels, positive y points up.
const hoopGesture=(()=>{
 const {hypot,min,max}=Math;
 function create(x,y,time,scale){
  return {scale,x,y,moved:false,points:[{x,y,time}],vx:0,vy:0,stroke:null,restart:null}
 }
 function sample(g,x,y,time){
  const points=g.points,prev=points[points.length-1];
  if(time<prev.time||hypot(x-prev.x,y-prev.y)<.7)return;
  if(hypot(x-g.x,y-g.y)>3)g.moved=true;
  if(!g.moved)return;
  // Following a long hold the old timestamp is not a measure of how long
  // the new flick took. Keep one frame of stationary history at its start.
  // A new stroke after a hold is independent of the pickup motion.
  if(g.stroke&&!g.restart&&time-prev.time>120)g.restart=prev;
  if(time-prev.time>72){
   points.splice(0,points.length,{x:prev.x,y:prev.y,time:time-32});
  }
  if(time===prev.time&&points.length>1)points.pop();
  points.push({x,y,time});
  while(points.length>2&&time-points[0].time>88)points.shift();
  const start=points[0];
  let sum=0,at=0,ax=0,ay=0,tt=0,tx=0,ty=0;
  for(const p of points){
   const age=(time-p.time)/1000,w=Math.exp(-age*17);
   sum+=w;at+=age*w;ax+=(p.x-x)*w;ay+=(p.y-y)*w;
   tt+=age*age*w;tx+=age*(p.x-x)*w;ty+=age*(p.y-y)*w
  }
  const den=tt*sum-at*at;
  const seconds=max(12,time-start.time)/1000;
  const vx=(den>1e-9&&time-start.time>=12?(at*ax-tx*sum)/den:(x-start.x)/seconds)/g.scale;
  const vy=(den>1e-9&&time-start.time>=12?(at*ay-ty*sum)/den:(y-start.y)/seconds)/g.scale;
  const speed=hypot(vx,vy),cap=min(1,12/(speed||1));
  g.vx=vx*cap;g.vy=vy*cap;
  // A stationary hand and a remembered throw are different quantities.
  // Spatial checkpoints keep a short wrist recoil from replacing the last
  // clear stroke, even when the pointer pauses before lift-off.
  const last=g.stroke;
  const anchor=g.restart||last||g;
  const dx=x-anchor.x,dy=y-anchor.y,d=hypot(dx,dy);
  // A flick can end between two checkpoints. Count its last forward
  // sample without refreshing the throw on a stationary finger or recoil.
  if(last&&time-last.time<70&&speed>.65&&speed*g.scale>55&&
     (x-prev.x)*last.ux+(y-prev.y)*last.uy>0)last.activeAt=time;
  if(d<(g.restart?14:7))return;
  const ux=dx/d,uy=dy/d;
  const aligned=last&&ux*last.ux+uy*last.uy>.72;
  if(last&&!aligned&&d<19)return;

  // Blend small course corrections. On a real turn use only the new
  // movement, since the velocity fit may still include the old direction.
  const continuing=aligned&&!g.restart;
  const mix=continuing ? .45 : 0;
  const sx=ux*(1-mix)+(last?.ux||0)*mix,sy=uy*(1-mix)+(last?.uy||0)*mix;
  const length=hypot(sx,sy);
  const along=vx*ux+vy*uy;
  const segmentTime=max(16,time-max(start.time,last?.time??start.time));
  const measured=along>.7*speed?along:d*1000/(segmentTime*g.scale);
  // Slow placement must not generate a minimum launch impulse. Ignore
  // hand tremor without refreshing the time of the previous flick.
  if(measured<.65||measured*g.scale<55)return;
  // Roll off fast flicks gradually instead of clipping all of them at 12 m/s.
  const raw=1.24*measured,extra=max(0,raw-5);
  const speedOut=min(raw,5)+7*extra/(7+extra);
  const strength=continuing&&time-last.time<90?max(speedOut,last.speed*.95):speedOut;
  g.restart=null;
  g.stroke={x,y,time,activeAt:time,ux:sx/length,uy:sy/length,speed:strength}
 }
 // Allow time for finger lift and a little recoil. Once the hand has
 // stopped, release from rest even if the browser sent no more moves.
 const grace=160,stop=240;
 function canThrow(g,now){
  return !!g.stroke&&now-g.stroke.activeAt<stop
 }
 function launch(g,now){
  if(!canThrow(g,now))return {vx:0,vy:0};
  const s=g.stroke,u=max(0,(now-s.activeAt-grace)/(stop-grace));
  const speed=s.speed*(1-u*u*(3-2*u));
  return {vx:speed*s.ux,vy:speed*s.uy}
 }
 return {create,sample,canThrow,launch}
})();

// Coordinates inside the hoop artwork are millimetres, measured from the rim.
const hoopArt=(()=>{
 const ink='#122951',steel='#477bb2',ice='#c6e1f9',white='#f9fdff',tau=Math.PI*2;
 const surface=(w,h)=>{
  if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas
 };
 // Keep a few exact half-size copies. Single-pass downscaling can leave
 // holes in fine outlines and make the grain shimmer during a long shot.
 function sizes(image,count){
  const copies=[image];
  while(--count){
   const next=surface(image.width/2,image.height/2);
   next.getContext('2d').drawImage(image,0,0,next.width,next.height);
   copies.push(next);image=next
  }
  return copies
 }
 function pick(copies,width){
  const pixels=width*(globalThis.devicePixelRatio||1);
  let i=0;
  while(i+1<copies.length&&copies[i].width>pixels*1.65)i++;
  return copies[i]
 }
 function stops(gradient,colors){
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
  return gradient
 }
 const tint=(c,x,y,u,v,...colors)=>stops(c.createLinearGradient(x,y,u,v),colors);
 function path(c,pts,fill,edge,size=9){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(edge){c.lineWidth=size;c.strokeStyle=edge;c.stroke()}
 }
 const line=(c,pts,color,size)=>path(c,pts,null,color,size);
 function bolt(c,x,y,r=12){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=ink;c.fill();
  c.beginPath();c.arc(x-r*.11,y-r*.17,r*.63,0,tau);c.fillStyle=ice;c.fill();
 }
 function beam(c,x,y,u,v,w){
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const d=Math.hypot(v-y,u-x),b=w/2;
  path(c,[0,-b,d,-b,d,b,0,b],tint(c,0,-b,0,b,white,ice,'#88b4e6'),ink,10);
  line(c,[2,b*.65,d-2,b*.65],steel,w*.22);
  c.restore()
 }
 function frame(c){
  // Box-section truss with paired gussets and pivot hardware.
  path(c,[405,-692,545,-645,545,74,405,35],steel,ink);
  beam(c,514,-612,922,57,64);
  beam(c,506,70,915,626,72);
  beam(c,500,26,930,44,105);
  beam(c,525,-558,779,2,42);
  path(c,[790,-33,922,-33,965,13,966,223,928,223,816,81],
   tint(c,785,40,971,40,ice,'#6b9ed6'),ink);
  line(c,[790,-19,911,-19,951,20],white,8);
  bolt(c,828,32,16);bolt(c,924,76,16);
  path(c,[854,92,964,94,995,112,995,3004,849,3004],
   tint(c,850,90,996,90,'#5786bd','#294f89','#183562'),ink,12);
  path(c,[964,94,995,112,995,2940,964,2940],'#0b2249');
  line(c,[868,123,863,2856],'#88b9e7',9);
  path(c,[837,462,951,464,950,748,844,747,796,656],tint(c,800,500,956,500,ice,'#74a5d9'),ink);
  line(c,[837,484,845,720],white,7);
  bolt(c,893,519,17);bolt(c,893,680,17);
  // Padded upright and the steel foot. No cast shadow on the playing surface.
  path(c,[775,2978,995,2978,1040,3006,1040,3044,716,3044,716,3008],steel,ink,11);
  path(c,[716,3008,1040,3006,1040,3044,716,3044],ink);
  line(c,[734,3005,1009,3005],ice,8);
  path(c,[794,968,823,937,982,937,1027,965,1027,2971,1002,2994,802,2994,778,2975,778,988],
   tint(c,778,0,1027,0,'#3466a3','#1a4183','#15316f','#0d244f'),ink,13);
  path(c,[963,962,996,947,1026,966,1026,2971,998,2988,963,2975],'#0c2047');
  path(c,[794,969,824,942,979,942,1007,959,960,974],'#6594c4');
  line(c,[798,2971,798,1007,813,982,945,982],'#6998cb',7);
  line(c,[963,980,963,2967],'#31528a',6);
  for(const y of [1074,2848]){
   path(c,[785,y,962,y+48,1021,y+37,1021,y+79,962,y+89,785,y+41],'#0e2855');
   line(c,[785,y,962,y+48,1018,y+38],'#527db7',6)
  }
  // Sewn chevrons wrap onto the narrow return of the padding.
  for(let i=0;i<2;i++){
   const y=1260+i*107;
   path(c,[783,y+64,885,y,962,y+53,962,y+103,885,y+54,783,y+117],i?'#5d9bd8':'#d4e8fb');
   path(c,[962,y+53,1020,y+38,1020,y+88,962,y+103],i?'#2b548e':'#7096be')
  }
 }
 function glass(c){
  // A shallow return gives the laminated glass a visible edge. The board's
  // centreline meets the mounting plate at x = 380, y = 0.
  const xy=(x,y)=>[x,y+(x-380)*.49];
  const quad=(l,t,r,b)=>[...xy(l,t),...xy(r,t),...xy(r,b),...xy(l,b)];
  path(c,[...xy(200,-900),226,-998,585,-821,...xy(560,-900)],ice,ink,10);
  path(c,[...xy(560,-900),585,-821,585,229,...xy(560,150)],
   tint(c,558,0,585,0,'#9dc5e9','#4773ac'),ink,10);
  path(c,quad(200,-900,560,150),
   tint(c,200,-920,560,115,'#d5f3ffcf','#99c8ee94','#83bde99c','#5996d7a8'),ink,12);
  c.save();c.clip();
  path(c,[202,-993,460,-870,206,-140],'#ffffff64');
  path(c,[477,-877,522,-857,203,48,203,-99],'#ffffff51');
  path(c,[552,-510,552,-336,351,141,290,88],'#ffffff33');
  path(c,[549,-263,549,-241,392,170,375,165],'#ffffff68');
  c.restore();
  path(c,quad(216,-858,544,100),'#ffffff06','#ffffffec',12);
  path(c,quad(322,-455,438,-3),'#a2d2ff20','#325d915e',24);
  path(c,quad(322,-455,438,-3),'#ffffff13',white,15);
  line(c,[...xy(205,-889),...xy(205,119)],'#295588',8);
  line(c,[...xy(207,-897),...xy(551,-897)],white,5);
  for(const x of [232,528])for(const y of [-815,60])bolt(c,...xy(x,y),10);
  path(c,[...xy(195,100),...xy(564,100),...xy(564,154),...xy(195,154)],
   tint(c,196,40,561,160,'#416eab','#173e78','#10285a'),ink,8);
  line(c,[...xy(202,110),...xy(555,110)],'#87b9ee',8);
  path(c,[...xy(564,100),590,174,590,227,...xy(564,154)],ink,ink,5)
 }
 function mount(c){
  path(c,[355,-96,426,-62,426,87,355,54],tint(c,350,-33,424,-31,'#739dc3','#416d9b'),ink,8);
  for(const y of [-60,35])bolt(c,404,y+15,9);
  path(c,[341,-78,373,-64,373,77,341,61],'#ad341d',ink,9);
  path(c,[239,0,346,-19,347,66,310,59],tint(c,268,-5,317,60,'#ff7925','#cd3717','#852121'),ink,8);
  path(c,[228,-14,328,-30,371,-9,348,7,235,6],'#ff7c21',ink,7);
  line(c,[247,-10,324,-21,355,-9],'#ffc56c',6);
  line(c,[250,4,343,4],'#dc3d10',9);
  bolt(c,328,28,11)
 }
 let panel;
 function board(ctx,x,y,S){
  // The camera zooms continuously. Rasterise just once, above the largest
  // normal display density, and composite in CSS pixels on each frame.
  if(!panel){
   const image=surface(452,2052),c=image.getContext('2d');
   c.scale(.5,.5);c.translate(-168,1022);c.lineJoin='round';c.lineCap='round';
   frame(c);glass(c);mount(c);
   panel=sizes(image,3)
  }
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(pick(panel,.904*S),x+.168*S,y-1.022*S,.904*S,4.104*S);ctx.restore()
 }
 function rim(ctx,x,y,S,front){
  ctx.save();ctx.translate(x,y);ctx.scale(S/1000,S/1000);ctx.lineCap='round';
  function arc(dy,w,stroke){
   ctx.beginPath();ctx.ellipse(0,dy,238,48,0,0,Math.PI,!front);
   ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()
  }
  arc(0,19+Math.max(6,940/S),ink);
  arc(0,19,tint(ctx,-238,0,238,0,'#c6401d','#ff7824','#f15211','#ce3414','#f7691b'));
  arc(4,7,front?'#bd3110':'#a52b14');
  arc(-4,5,tint(ctx,-238,0,238,0,'#ff8c31','#ffe0a1','#ff9633','#ff7130','#ffc55d'));
  ctx.restore()
 }
 let hide;
 function leather(){
  // The grain follows the sphere. A jittered, latitude-dependent count keeps
  // the pebbles foreshortened along the silhouette without per-frame noise.
  const texture=surface(320,320),c=texture.getContext('2d');
  c.translate(160,160);c.scale(1.6,1.6);
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.fillStyle='#f77821';c.fillRect(-100,-100,200,200);
  let seed=37;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let ring=0;ring<32;ring++){
   const phi=ring*.049,n=Math.max(1,Math.round(tau*Math.sin(phi)/.052));
   for(let i=0;i<n;i++){
    const a=tau*(i+.5*(ring%2)+.26*rand())/n;
    const r=100*Math.sin(phi+.014*rand()),x=r*Math.cos(a),y=r*Math.sin(a);
    const b=1.4+rand()*.65,d=b*Math.cos(phi);
    c.beginPath();c.ellipse(x+.4,y+.75,d,b,a,0,tau);c.fillStyle='#9d260454';c.fill();
    c.beginPath();c.ellipse(x-.35,y-.45,d,b,a,0,tau);c.fillStyle='#ffc26080';c.fill()
   }
  }
  return sizes(texture,4)
 }
 function ball(ctx,x,y,radiusPx,angle=0){
  if(!(radiusPx>0))return;
  if(!hide)hide=leather();
  const c=ctx,r=radiusPx,channel=5.9+22/r,edge=3.7+52/r;
  c.save();c.translate(x,y);c.scale(r/100,r/100);c.imageSmoothingEnabled=true;
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.save();c.rotate(-angle-.39);
  c.drawImage(pick(hide,r*2),-100,-100,200,200);
  c.beginPath();
  c.moveTo(-100,7);c.bezierCurveTo(-60,-15,39,-27,100,-6);
  c.moveTo(2,-100);c.bezierCurveTo(30,-73,34,57,-1,100);
  c.moveTo(-38,-94);c.bezierCurveTo(-87,-62,-79,45,-48,90);
  c.moveTo(38,-94);c.bezierCurveTo(83,-70,91,54,43,92);
  for(const [w,color] of [[channel+4,'#ffad57'],[channel+2,'#ac380c'],[channel,'#231e28']]){
   c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  c.restore();
  // The seams turn with the ball while the key light stays in world space.
  const light=c.createRadialGradient(-43,-53,2,-18,-18,123);
  for(const [offset,color] of [[0,'#fff8c5a8'],[.21,'#ffcb513f'],[.46,'#fc581000'],
   [.70,'#92240348'],[.88,'#4d120990'],[.96,'#65201978'],[1,'#ff9d4a88']])light.addColorStop(offset,color);
  c.fillStyle=light;c.fillRect(-100,-100,200,200);
  c.beginPath();c.arc(0,0,100-edge*.5,0,tau);c.lineWidth=edge;c.strokeStyle='#251f2b';c.stroke();
  c.restore()
 }
 return {board,rim,ball}
})();

// Coordinates relative to the rim, in metres. Y points down, Z toward the viewer.
const hoopNet = (() => {
  const count = 12, projection = .048 / .238;
  const radii = [.238, .213, .182, .155, .136, .121, .112, .109, .113];
  const depths = [0, .045, .101, .159, .219, .279, .339, .398, .455];
  const last = radii.length - 1;

  function create() {
    const nodes = [], links = [];
    const layers = [0, 1].map(() => ({cords: [], knots: [], hem: []}));
    const point = (row, j) => nodes[row * count + (j + count) % count];
    for (let row = 0; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        // Half a pitch between rows forms the opposing diagonals of each knot.
        const angle = (j + .25 + .5 * (row % 2)) * 2 * Math.PI / count;
        const x = radii[row] * Math.cos(angle), y = depths[row], z = radii[row] * Math.sin(angle);
        const p = {x, y, z, px: x, py: y, pz: z, x0: x, y0: y, z0: z, fixed: !row};
        nodes.push(p);
        if (row) layers[+(z > 0)].knots.push(p);
      }
    }
    function tie(a, b, stiffness, visible) {
      const length = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      links.push({a, b, length, stiffness});
      if (visible) layers[+(a.z + b.z >= 0)][visible].push({a, b});
    }
    for (let row = 1; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        const p = point(row, j);
        tie(p, point(row - 1, j), .75, 'cords');
        tie(p, point(row - 1, j + (row % 2 ? 1 : -1)), .75, 'cords');
        // Soft, invisible cross-links resist folding without locking the weave.
        tie(p, point(row, j + 1), row === last ? .55 : .2, row === last && 'hem');
        if (row > 1) tie(p, point(row - 2, j), .13);
        if (j < count / 2) tie(p, point(row, j + count / 2), .08);
      }
    }
    return {nodes, links, layers, awake: 0};
  }

  function step(net, s, dt) {
    const bx = s.x - 4, by = 3.05 - s.y;
    const near = Math.abs(bx) < .52 && by > -.13 && by < .78;
    if (near) net.awake = 2.8;
    else if (net.awake <= 0) return;
    else net.awake -= dt;
    const {nodes, links} = net;
    const damping = Math.exp(-4.8 * dt), h2 = dt * dt;
    const load = s.inNet && s.forces.net;
    for (let i = count; i < nodes.length; i++) {
      const p = nodes[i];
      if (net.awake <= 0) {
        p.px = p.x = p.x0;
        p.py = p.y = p.y0;
        p.pz = p.z = p.z0;
        continue;
      }
      // Damped Verlet integration. Bound the inherited velocity when a pointer
      // moves the ball through several diamonds between consecutive frames.
      const dx = p.x - p.px, dy = p.y - p.py, dz = p.z - p.pz;
      const decay = damping * Math.min(1, 5 * dt / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-8));
      p.px = p.x; p.py = p.y; p.pz = p.z;
      const contact = load ? Math.max(0, 1 - Math.abs(p.y - by) / .19) : 0;
      p.x += dx * decay + h2 * (32 * (p.x0 - p.x) - (load ? load.x * contact * 1.7 : 0));
      p.y += dy * decay + h2 * (50 * (p.y0 - p.y) + (load ? load.y * contact * 2.4 : 0));
      p.z += dz * decay + h2 * 68 * (p.z0 - p.z);
    }
    if (net.awake <= 0) return;

    // Transmit a lateral pull through the hanging skirt, even before the ball
    // reaches it. Move each ring as a unit, leaving individual knots free to stretch.
    if (s.inNet) {
      const gain = .31 * Math.max(0, Math.min(1, by / .095, (.575 - by) / .12));
      for (let row = 1; row <= last; row++) {
        const start = row * count;
        let center = 0;
        for (let i = start; i < start + count; i++) center += nodes[i].x;
        const pull = bx * Math.min(1, depths[row] / Math.max(.11, by + .04));
        const shift = gain * (pull - center / count);
        for (let i = start; i < start + count; i++) {
          nodes[i].x += shift;
          nodes[i].px += .78 * shift;
        }
      }
    }

    // Project cord lengths, then keep each mobile knot outside the ball.
    // The ball solver owns the reaction force and scoring.
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < links.length; i++) {
        const {a, b, length, stiffness} = links[pass === 1 ? links.length - 1 - i : i];
        const x = a.x - b.x, y = a.y - b.y, z = a.z - b.z;
        const distance = Math.sqrt(x * x + y * y + z * z);
        const k = stiffness * (1 - length / (distance || 1e-8)) * (b.fixed ? 1 : .5);
        a.x -= x * k; a.y -= y * k; a.z -= z * k;
        if (!b.fixed) {
          b.x += x * k; b.y += y * k; b.z += z * k;
        }
        if (a.y0 > b.y0 && a.y - b.y < .58 * (a.y0 - b.y0)) {
          const gap = (.58 * (a.y0 - b.y0) - (a.y - b.y)) * (b.fixed ? .65 : .32);
          a.y += gap;
          if (!b.fixed) b.y -= gap;
        }
      }
      if (!near) continue;
      const radius = s.inNet ? .129 : .123;
      for (let i = count; i < nodes.length; i++) {
        const p = nodes[i], x = p.x - bx, y = p.y - by, z = p.z;
        const d2 = x * x + y * y + z * z;
        if (d2 >= radius * radius) continue;
        const push = .92 * (radius / (Math.sqrt(d2) || 1e-8) - 1);
        p.x += x * push; p.y += y * push; p.z += z * push;
      }
    }
  }

  function draw(net, ctx, x, y, S, front) {
    const {cords, knots, hem} = net.layers[front ? 1 : 0];
    const thread = Math.max(.68, .0063 * S), border = Math.max(.92, .0068 * S);
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    for (const {a, b} of cords) {
      ctx.moveTo(a.x * S, (a.y + a.z * projection) * S);
      ctx.lineTo(b.x * S, (b.y + b.z * projection) * S);
    }
    for (const {a, b} of hem) {
      const ax = a.x * S, ay = (a.y + a.z * projection) * S;
      const bx = b.x * S, by = (b.y + b.z * projection) * S;
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + .011 * S, bx, by);
    }
    ctx.lineWidth = thread + border;
    ctx.strokeStyle = front ? '#143f73dc' : '#38659591';
    ctx.stroke();
    ctx.lineWidth = thread;
    ctx.strokeStyle = front ? '#fff' : '#d4ecff';
    ctx.stroke();
    ctx.beginPath();
    const r = .9 * thread;
    for (const p of knots) {
      const u = p.x * S, v = (p.y + p.z * projection) * S;
      ctx.moveTo(u + r, v);
      ctx.arc(u, v, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = front ? '#fff' : '#d0e7fc';
    ctx.fill();
    ctx.restore();
  }
  return {create, step, draw};
})();

// Court coordinates are SI units. The camera alone converts to screen space.
const hoops=(()=>{
 const t=trLevel, P=hoopPhysics, bounds=P.bounds, dt=P.dt, {hypot,abs,min,max,sin,cos,PI}=Math;
 const clamp=(n,l,h)=>min(h,max(l,n));
 const forceInfo=[
  ['gravity','mg',t('Gravity','重力'),'#c84a17'],
  ['drag','Fᴅ',t('Drag','空气阻力'),'#00766e'],
  ['normal','N',t('Normal','支持力'),'#ae4018'],
  ['friction','f',t('Friction','摩擦力'),'#c12558'],
  ['net','T',t('Net','球网作用力'),'#037693'],
  ['hand','Fʜ',t('Hand','手的作用力'),'#165eac']
 ];
 const glyph={
  play:'M6 4l13 8-13 8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  reset:'M3 12a9 9 0 1 0 2.7-6.4L3 8M3 3v5h5',
  expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  shrink:'M10 4v6H4M14 4v6h6M14 20v-6h6M10 20v-6H4',
  step:'M5 5l10 7-10 7ZM19 5v14',
  grab:'M8.5 12V4a1.6 1.6 0 0 1 3.2 0v6-7a1.6 1.6 0 0 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v6c0 5-3.6 8-7 8-3.2 0-5.4-1.2-7.2-4l-4.3-6a1.9 1.9 0 0 1 3-2z'
 };
 const icon=k=>`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="${k==='play'||k==='pause'?'currentColor':'none'}" stroke-width="${k==='play'||k==='pause'?1:1.8}"><path d="${glyph[k]}"/></svg>`;
 const button=(k,label,content=icon(k),extra='')=>`<button type="button" data-court="${k}" aria-label="${label}" title="${label}" ${extra}>${content}</button>`;
 const hint=()=>icon('grab')+'<span>'+t('Drag & throw','拖动投篮')+'</span>';
 function html(){
  return `<div class="hoop-slot"><div class="hoop" role="group" aria-label="${t('Basketball physics','篮球运动与受力')}">
    <canvas aria-hidden="true"></canvas>
    <div class="hoop-tools">
     <div class="hoop-indicators"><div class="hoop-status" aria-live="polite">${hint()}</div><span>g = 9.8 m/s²</span></div>
     <div class="hoop-buttons">
      ${button('play',t('Drop ball','松开篮球'))}
      ${button('step',t('Step 1/60 s','前进 1/60 秒'),icon('step'),'hidden')}
      ${button('speed',t('Playback speed','播放速度'),'1×')}
      ${button('reset',t('Reset shot','复位'))}<i></i>
      ${button('expand',t('Expand court','展开球场'))}
     </div>
    </div>
    <div class="hoop-court">
     <button type="button" class="hoop-grab" aria-label="${t('Basketball. Drag and release, or press Enter to drop.','篮球。拖动后松手投篮，或按回车松开。')}"></button>
    </div>
    <div class="hoop-metrics">
     ${[['v','m/s',t('Speed','速率')],['a','m/s²',t('Acceleration magnitude','加速度大小')],['ΣF','N',t('Net force magnitude','合力大小')]].map(([symbol,unit,label])=>`<span title="${label}"><em>${symbol}</em><output aria-live="off" aria-label="${label}"></output><small>${unit}</small></span>`).join('')}
    </div>
    <div class="hoop-forces">${forceInfo.map(([,symbol,label,color])=>`<span title="${symbol}"><b style="--force:${color}">${label}</b><output aria-live="off" aria-label="${label}"></output><small>N</small></span>`).join('')}</div>
   </div></div>`
 }
 let dispose;
 function mount(slot){
  dispose?.();dispose=null;
  if(!slot)return;
  const scene=slot.querySelector('.hoop'),find=s=>scene.querySelector(s);
  const canvas=find('canvas'),frontBuffer=canvas.getContext('2d'),grab=find('.hoop-grab');
  const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d');
  if(!ctx||!frontBuffer)return;
  const values=scene.querySelectorAll('output'),status=find('.hoop-status'),buttonFor=k=>find('[data-court="'+k+'"]');
  const events=new AbortController(),on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const popup=document.createElement('dialog');
  popup.className='hoop-big';popup.setAttribute('aria-label',scene.getAttribute('aria-label'));
  const zoomed=()=>popup.open;
  let ball,net,grip,impacts=[],swish=-1,phase='',steps=0,rate=1;
  let pointer=null,hover=false,visible=true,frame=0,last=0,debt=0,settled=0;
  let width=0,height=0,top=0,bottom=0,scale=1,ox=0,oy=0,hit=64;
  let baseY=0,lowY=0,ratio=0,followFloor=false;
  const labels=new Map();
  const toX=x=>ox+x*scale, toY=y=>oy-y*scale;
  const iconOf=(k,symbol,label)=>{
   const b=buttonFor(k);
   b.innerHTML=icon(symbol);b.title=label;b.setAttribute('aria-label',label)
  };
  function mode(next){
   if(phase===next)return;
   phase=next;scene.dataset.phase=next;
   const moving=phase==='live'||phase==='held';
   iconOf('play',moving?'pause':'play',moving?t('Pause','暂停'):phase==='paused'?t('Resume','继续'):t('Drop ball','松开篮球'));
   if(next==='ready'||next==='rest')status.innerHTML=hint();
   else if(next==='held')status.textContent=t('Release to drop','松手下落');
   else if(next==='paused')status.textContent=t('Paused','已暂停');
   else status.textContent='';
   debt=0;last=performance.now()
  }
  function size(){
   const w=scene.clientWidth,h=scene.clientHeight,court=find('.hoop-court');
   if(!w||!h)return;
   const dpr=clamp(devicePixelRatio||1,1,3),inset=court.offsetTop,end=inset+court.clientHeight;
   if(w===width&&h===height&&top===inset&&bottom===end&&dpr===ratio)return;
   width=w;height=h;top=inset;bottom=end;ratio=dpr;
   const W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(canvas.width!==W||buffer.width!==W)canvas.width=buffer.width=W;
   if(canvas.height!==H||buffer.height!==H)canvas.height=buffer.height=H;
   frontBuffer.globalCompositeOperation='copy';
   ctx.setTransform(W/w,0,0,H/h,0,0);
   const margin=zoomed()?16:7;
   scale=min((width-2*margin)/(bounds.right-bounds.left),(bottom-top-2*margin)/(zoomed()?4.72:4.28));
   ox=(width-scale*(bounds.left+bounds.right))/2;
   lowY=bottom-margin-.22*scale;
   baseY=max((top+bottom)/2+2.10*scale,top+margin+4.46*scale);
   lowY=min(baseY,lowY);
   hit=max(66,Math.round(2*P.r*scale+28));
   grab.style.setProperty('--hit',hit+'px');
   scene.style.setProperty('--grid',clamp(Math.round(scale*.42),22,38)+'px');
   labels.clear();camera(0,true);paint()
  }
  function camera(elapsed,snap=false){
   // A fixed projection keeps the ball the same size from pickup to landing.
   // Follow vertically only when necessary, with room for the next rebound.
   if(!width)return;
   const head=top+5+P.r*scale,foot=bottom-5-P.r*scale;
   const lo=head+ball.y*scale,hi=foot+ball.y*scale;
   if(pointer&&!snap){
    oy=clamp(oy,lo,hi);
    return
   }
   if(ball.y<.45)followFloor=true;
   const rest=followFloor?lowY:baseY;
   const lead=clamp(ball.vy*.13,-1.1,1.1)*scale;
   const target=clamp(rest,lo+max(0,lead)+.13*scale,hi+min(0,lead)-.22*scale);
   const desired=clamp(target,lowY,max(baseY,lo+max(0,lead)+.13*scale));
   const mix=snap?1:1-Math.exp(-elapsed*12);
   oy=clamp(oy+(desired-oy)*mix,lo,hi);
   if(abs(oy-desired)<.06)oy=desired
  }
  function reset(){
   dropPointer();
   followFloor=false;labels.clear();net=hoopNet.create();
   ball=P.create(1.15,2.05);
   // Hold the ball at rest at hand height until a drag or a free drop.
   P.step(ball,{x:ball.x,y:ball.y});
   steps=0;settled=0;swish=-1;impacts=[];
   instant();mode('ready');camera(0,true);paint();wake()
  }
  function tick(count){
   // Integrate contact impulses over the displayed frame. A 2 ms collision
   // must still be visible on a 60 Hz display. Sum accelerations exactly.
   if(!count)return;
   const sums=forceInfo.map(()=>[0,0]);
   let scored=ball.scored,contact=false;
   // Move the spring target continuously across all solver substeps. A slower
   // screen must not produce a stronger series of jerks at the player's hand.
   const hand=grip&&{...grip};
   for(let n=0;n<count;n++){
    if(hand){
     const u=n/count;
     hand.x=grip.px+u*(grip.x-grip.px);
     hand.y=grip.py+u*(grip.y-grip.py)
    }
    P.step(ball,hand);steps++;
    if(steps%4===0)hoopNet.step(net,ball,dt*4);
    if(!grip&&ball.scored>scored){
     swish=steps;scored=ball.scored;
     status.innerHTML='<span class="hoop-makes">✓ '+t('Basket','命中')+'</span>'
    }
    if(ball.impact)contact=true;
    if(ball.impact&&ball.impact.strength>.58){
     const impact=ball.impact;
     impacts.push({...impact,t:steps,axis:Math.atan2(impact.y-ball.y,ball.x-impact.x)});
     if(impacts.length>7)impacts.shift();
    }
    for(let i=0;i<forceInfo.length;i++){
     const f=ball.forces[forceInfo[i][0]];if(!f)continue;
     sums[i][0]+=f.x;sums[i][1]+=f.y
    }
   }
   if(contact||grip){
    let fx=0,fy=0;
    displayed=sums.map(([x,y])=>{fx+=x/count;fy+=y/count;return {x:x/count,y:y/count}});
    accel={x:fx/P.m,y:fy/P.m};
   }else instant();
   if(swish>=0&&steps-swish>800){swish=-1;if(phase==='live')status.textContent=''}
   if(grip){grip.px=grip.x;grip.py=grip.y;return}
   settled=ball.y<P.r+.004&&hypot(ball.vx,ball.vy)<.012&&abs(ball.omega)<.12?settled+count:0;
   if(settled>380&&phase==='live')mode('rest')
  }
  let displayed=null,accel=null;
  function instant(){
   displayed=forceInfo.map(([name])=>ball.forces[name]||{x:0,y:0});
   accel={x:ball.ax,y:ball.ay}
  }
  function advance(now){
   const elapsed=clamp((now-last)*.001,0,.08);
   last=now;
   if(phase==='live'||phase==='held'){
    debt+=elapsed*(pointer?1:rate);
    const count=Math.floor(debt/dt);debt-=count*dt;
    tick(count);camera(elapsed);
   }
  }
  function animate(){
   frame=0;
   if(!active())return;
   const now=performance.now();
   if(pointer)target(now);
   advance(now);
   paint();
   if(phase==='live'||phase==='held')wake()
  }
  const active=()=>!document.hidden&&(visible||zoomed())&&scene.isConnected;
  function wake(){if(!frame&&active())frame=requestAnimationFrame(animate)}
  function resume(){last=performance.now();wake()}
  function play(){
   if(pointer)return;
   if(phase==='live')mode('paused');
   else{
    if(phase==='rest')reset();
    mode('live');wake()
   }
  }
  function expand(){
   dropPointer();
   if(zoomed()){popup.close();return}
   document.body.append(popup);popup.append(scene);
   buttonFor('step').hidden=false;
   iconOf('expand','shrink',t('Close court','收起球场'));
   popup.showModal();buttonFor('expand').focus({preventScroll:true});size();resume()
  }
  on(popup,'close',()=>{
   dropPointer();slot.append(scene);
   buttonFor('step').hidden=true;
   iconOf('expand','expand',t('Expand court','展开球场'));
   popup.remove();buttonFor('expand').focus({preventScroll:true});size();resume()
  });
  on(scene,'click',e=>{
   const key=e.target.closest('[data-court]')?.dataset.court;
   if(!key||pointer)return;
   if(key==='play')play();
   if(key==='reset')reset();
   if(key==='speed'){
    rate=rate===1?.5:rate===.5?.25:1;
    buttonFor('speed').textContent=rate+'×';
   }
   if(key==='step'){
    if(phase==='rest')reset();
    mode('paused');tick(8);camera(1/60);paint()
   }
   if(key==='expand')expand()
  });
  on(grab,'click',e=>{if(e.detail===0)play()});
  function eventTime(e){
   const now=performance.now();
   return abs(e.timeStamp-now)<5000?e.timeStamp:now
  }
  function addSample(e){
   // Raw deltas still carry upward momentum after the visible ball reaches
   // the top of the canvas. Only the spring anchor is clipped to the court.
   hoopGesture.sample(pointer.motion,e.clientX,-e.clientY,eventTime(e))
  }
  function target(now){
   const motion=pointer.motion,last=motion.points[motion.points.length-1];
   const throwing=hoopGesture.canThrow(motion,now);
   if(grip.throwing!==throwing){
    grip.throwing=throwing;
    status.textContent=throwing?t('Release to throw','松手投篮'):t('Release to drop','松手下落')
   }
   const decay=clamp((75-(now-last.time))/45,0,1);
   grip.x=clamp(pointer.originX+(last.x-motion.x)/motion.scale,bounds.left+P.r,bounds.right-P.r);
   grip.y=clamp(pointer.originY+(last.y-motion.y)/motion.scale,P.r,bounds.top-P.r);
   grip.vx=motion.vx*decay;grip.vy=motion.vy*decay;
   if(grip.y<=P.r&&grip.vy<0||grip.y>=bounds.top-P.r&&grip.vy>0)grip.vy=0;
   if(grip.x<=bounds.left+P.r&&grip.vx<0||grip.x>=bounds.right-P.r&&grip.vx>0)grip.vx=0;
  }
  function dropPointer(){
   const id=pointer?.id;
   pointer=null;grip=null;
   if(id!=null&&grab.hasPointerCapture(id))grab.releasePointerCapture(id);
   if(phase==='held')mode('live')
  }
  on(grab,'pointerdown',e=>{
   if(pointer||e.button!==0||!e.isPrimary)return;
   e.preventDefault();
   const rect=canvas.getBoundingClientRect();
   pointer={id:e.pointerId,originX:ball.x,originY:ball.y,
    motion:hoopGesture.create(e.clientX,-e.clientY,eventTime(e),scale),
    dx:ball.x-(e.clientX-rect.left-ox)/scale,dy:ball.y-(oy-e.clientY+rect.top)/scale};
   grab.setPointerCapture(e.pointerId);
   grip={x:ball.x,y:ball.y,px:ball.x,py:ball.y,vx:0,vy:0,throwing:false};
   settled=0;swish=-1;ball.omega=0;
   mode('held');wake()
  });
  on(window,'pointermove',e=>{
   if(pointer?.id!==e.pointerId)return;
   if(e.pointerType==='mouse'&&!(e.buttons&1)){release(e);return}
   for(const p of e.getCoalescedEvents?.()||[])addSample(p);
   addSample(e)
  });
  function release(e,cancel=false){
   if(pointer?.id!==e.pointerId)return;
   // A lift event can report a different fingertip centroid or no useful
   // coordinates. Use the last deliberate movement before release.
   if(e.type==='pointerup'&&!pointer.motion.moved)addSample(e);
   const now=eventTime(e);
   target(now);advance(max(now,last));
   if(!cancel&&hoopGesture.canThrow(pointer.motion,now)){
    const {vx,vy}=hoopGesture.launch(pointer.motion,now);
    ball.vx=vx;ball.vy=vy;
    const spin=(pointer.dy*vx-pointer.dx*vy)/(P.r*P.r);
    ball.omega=clamp(spin*.32,-28,28)
   }else ball.vx=ball.vy=ball.omega=0;
   followFloor=ball.y<1.2;dropPointer();wake()
  }
  on(window,'pointerup',release);
  on(window,'pointercancel',e=>release(e,true));
  on(grab,'lostpointercapture',e=>{
   if(pointer?.id!==e.pointerId)return;
   // Losing capture is not a lift if the button is still pressed. Window
   // listeners continue to track the gesture until capture is restored.
   if(!(e.buttons&1)){release(e);return}
   try{grab.setPointerCapture(e.pointerId)}catch{/* The pointer left the window. */}
  });
  on(grab,'pointerenter',()=>{hover=true;wake()});
  on(grab,'pointerleave',()=>{hover=false;wake()});
  on(window,'blur',()=>{if(pointer){dropPointer();wake()}});
  on(document,'visibilitychange',()=>{if(document.hidden)dropPointer();resume()});
  on(window,'resize',size);

  // Draw the moving parts above a stationary CSS grid.
  function path(points,style,w){
   ctx.beginPath();for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
   ctx.strokeStyle=style;ctx.lineWidth=w;ctx.stroke()
  }
  function dot(x,y,r,fill,line,w=1){
   ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=fill;ctx.fill();
   if(line){ctx.lineWidth=w;ctx.strokeStyle=line;ctx.stroke()}
  }
  function ground(){
   const s=scale,fy=toY(0);
   if(fy<bottom){
    ctx.fillStyle='#d6e6fa';ctx.fillRect(0,fy,width,bottom-fy);
    for(let x=-s;x<width+s;x+=s*.75)path([x,fy,x+(x-width/2)*.14,bottom],'#b8cfee',.9);
    path([0,fy,width,fy],'#6b8cbd',1.6);
    const lift=ball.y-P.r;
    ctx.save();ctx.translate(toX(ball.x),fy);ctx.scale(1,.14);
    const r=(P.r+.07+lift*.13)*s;
    const shade=ctx.createRadialGradient(0,0,0,0,0,r);
    shade.addColorStop(0,'#1633706b');shade.addColorStop(1,'#1c407200');
    ctx.globalAlpha=1/(1+lift*3);dot(0,0,r,shade);ctx.restore()
   }
   for(const x of [toX(bounds.left),toX(bounds.right)])path([x,top,x,min(bottom,fy)],'#83a2ce66',1)
  }
  function feedback(){
   if(reduced)return;
   ctx.save();
   for(const p of impacts){
    const u=(steps-p.t)/99;if(u>=1)continue;
    const x=toX(p.x),y=toY(p.y),r=scale*(.04+u*.14);
    ctx.globalAlpha=(1-u)*.72;
    dot(x,y,r,'transparent','#2c68c1',1.6);
    for(let j=0;j<5;j++){
     const a=2*PI*(j/5+.08);
     path([x+cos(a)*r*1.2,y+sin(a)*r*1.2,x+cos(a)*r*1.48,y+sin(a)*r*1.48],'#335da1',1.3)
    }
   }
   if(swish>=0&&steps-swish<200){
    const u=(steps-swish)/200;
    ctx.globalAlpha=(1-u)*.85;
    ctx.strokeStyle='#158b86';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(toX(4),toY(3.05),scale*(.24+.23*u),scale*(.049+.085*u),0,0,2*PI);ctx.stroke()
   }
   ctx.restore()
  }
  function vectors(x,y,r){
   const big=zoomed(),mult=width<385?.79:big?1.24:1;
   const arrows=[], boxes=[];
   function arrow(vx,vy,length,symbol,color,weight){
    const mag=hypot(vx,vy);if(mag<.02)return;
    const u=vx/mag,v=-vy/mag;
    // Keep gravity on the same side as the ball passes the apex. Taper
    // separation smoothly rather than flipping sides at almost equal angles.
    let offset=0;
    for(const a of arrows){
     const overlap=clamp((u*a.u+v*a.v-.84)/.14,0,1);
     const sign=symbol==='mg'||symbol==='N'||symbol==='T'?1:-1;
     offset+=sign*overlap*max(11,r*.88)
    }
    const start=Math.sqrt(max(0,(r+1)**2-offset**2));
    const X=x-offset*v+start*u,Y=y+offset*u+start*v;
    let len=length*mult;
    if(u>0)len=min(len,(width-5-X)/u);else if(u<0)len=min(len,(4-X)/u);
    if(v>0)len=min(len,(bottom-3-Y)/v);else if(v<0)len=min(len,(8-Y)/v);
    // Near a wall the vector is shifted inward without reversing its direction.
    const endX=X+u*len,endY=Y+v*len;
    const span=max(13*mult,len);
    const baseX=endX-u*span,baseY=endY-v*span;
    arrows.push({u,v,endX,endY,symbol,color});
    const q=min(7.5*mult,span*.41),bx=endX-u*q,by=endY-v*q;
    path([baseX,baseY,bx,by],color,weight*mult);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(endX,endY);
    ctx.lineTo(bx+v*q*.43,by-u*q*.43);ctx.lineTo(bx-v*q*.43,by+u*q*.43);ctx.closePath();ctx.fill()
   }
   ctx.save();ctx.lineCap='round';
   arrow(ball.vx,ball.vy,min(87,16+11*hypot(ball.vx,ball.vy)),'v','#1558cc',2.35);
   arrow(accel.x,accel.y,min(68,12+4.3*hypot(accel.x,accel.y)),'a','#7943bf',2.05);
   for(let i=0;i<forceInfo.length;i++){
    const {x:fx,y:fy}=displayed[i],F=hypot(fx,fy);
    if(F<.006)continue;
    const [,symbol,,color]=forceInfo[i];
    arrow(fx,fy,min(74,13+10*Math.sqrt(F)),symbol,color,1.85)
   }
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round';
   ctx.font='italic 600 '+(big?17:width<390?12:14)+'px Georgia,serif';
   for(const a of arrows){
    const {endX:ex,endY:ey,u,v,symbol,color}=a;
    const radius=ctx.measureText(symbol).width*.5+2;
    let tx,ty;
    const positions=symbol==='mg'?[[4,14],[4,-14],[11,0],[-7,16],[-7,-16]]:[[12,0],[2,13],[2,-13],[-10,14],[-10,-14],[12,14],[12,-14]];
    // Prefer a label's previous slot until it really overlaps another.
    const prior=labels.get(symbol);
    let best=Infinity;
    for(let i=0;i<positions.length;i++){
     const [f,l]=positions[i];
     const px=clamp(ex+f*u-l*v,radius+1,width-radius-1),py=clamp(ey+f*v+l*u,top+5,bottom-10);
     let cost=i*2+max(0,r+radius+2-hypot(px-x,py-y))*8;
     for(const b of boxes)cost+=max(0,min(b.radius+radius-abs(px-b.x),15-abs(py-b.y)))*5;
     for(const b of arrows)if(b!==a)cost+=max(0,min(radius+4-abs(px-b.endX),10-abs(py-b.endY)))*2;
     if(prior)cost+=.53*hypot(px-x-prior.x,py-y-prior.y);
     if(cost<best){best=cost;tx=px;ty=py}
    }
    if(prior&&steps-prior.t<=24&&steps>prior.t){
     const k=1-Math.exp(-(steps-prior.t)*dt*48);
     tx=x+prior.x+(tx-x-prior.x)*k;
     ty=y+prior.y+(ty-y-prior.y)*k
    }
    labels.set(symbol,{x:tx-x,y:ty-y,t:steps});
    boxes.push({x:tx,y:ty,radius});
    ctx.strokeStyle='#ecf5ff';ctx.lineWidth=3;ctx.strokeText(symbol,tx,ty);ctx.fillStyle=color;ctx.fillText(symbol,tx,ty)
   }
   ctx.restore()
  }
  function metrics(){
   const speed=hypot(ball.vx,ball.vy),a=hypot(accel.x,accel.y);
   function set(i,n){
    const val=n<.005?'0.00':n>=100?n.toFixed(0):n.toFixed(2);
    if(values[i].textContent!==val)values[i].textContent=val
   }
   set(0,speed);set(1,a);set(2,P.m*a);
   if(zoomed())displayed.forEach((f,i)=>set(i+3,hypot(f.x,f.y)))
  }
  function paint(){
   if(!width||!height||!ball)return;
   metrics();
   const x=toX(ball.x),y=toY(ball.y),r=scale*P.r;
   const bx=toX(P.rim.x),mountY=toY(P.rim.y);
   // A small damped oscillation is visual only. Impulses use the steel rim.
   let by=mountY;
   if(!reduced)for(const p of impacts){
    if(p.type!=='rim')continue;
    const t=(steps-p.t)*dt;
    by+=scale*min(.014,.0025*p.strength)*Math.exp(-14*t)*sin(69*t)
   }
   grab.style.transform='translate3d('+(x-hit/2)+'px,'+(y-top-hit/2)+'px,0)';
   ctx.clearRect(0,0,width,height);
   ctx.save();ctx.beginPath();ctx.rect(0,0,width,bottom);ctx.clip();
   ground();
   const inside=ball.inNet||abs(ball.x-4)<.23&&ball.y>2.53;
   hoopArt.board(ctx,bx,mountY,scale);
   hoopArt.rim(ctx,bx,by,scale,false);
   hoopNet.draw(net,ctx,bx,by,scale,false);
   function front(){
    hoopNet.draw(net,ctx,bx,by,scale,true);
    hoopArt.rim(ctx,bx,by,scale,true)
   }
   if(!inside)front();
   if(phase==='ready'||phase==='rest'||hover||pointer){
    const activeGrip=pointer||hover;
    dot(x,y,max(14,r+5),activeGrip?'#3873c91f':'#ffffff5c',activeGrip?'#2c64bbaf':'#467bb870',1.3);
    if(pointer){
     const a=toX(grip.x),b=toY(grip.y);
     if(hypot(a-x,b-y)>r+3){path([x,y,a,b],'#2b4c8e99',1.5);dot(a,b,3,'white','#2b4c8e')}
    }
   }
   vectors(x,y,r);
   const p=impacts[impacts.length-1];
   const age=p?(steps-p.t)*dt:1;
   if(!reduced&&age<.062){
    const compression=min(.085,p.strength*.012)*sin(PI*age/.062);
    ctx.save();ctx.translate(x,y);ctx.rotate(p.axis);
    ctx.scale(1-compression,1+compression*.54);ctx.rotate(-p.axis);
    hoopArt.ball(ctx,0,0,r,ball.angle);ctx.restore()
   }else hoopArt.ball(ctx,x,y,r,ball.angle);
   if(inside)front();
   feedback();ctx.restore();
   // Only present complete frames. Never clear the on-screen canvas first.
   frontBuffer.drawImage(buffer,0,0)
  }

  reset();size();
  const resize=new ResizeObserver(size);
  resize.observe(scene);
  const view=new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting;if(visible)resume()
  });
  view.observe(slot);
  dispose=()=>{
   events.abort();cancelAnimationFrame(frame);
   resize.disconnect();view.disconnect();popup.remove();
  }
 }
 return {html,mount}
})();

// Course navigation, learning shortcuts and interactive illustrations.
const campus=(()=>{
 const tr=trLevel;
 const glyph=(paths,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
 const arrow=glyph('<path d="M4 12h16m-6-6 6 6-6 6"/>',17);
 const logo=`<svg width="35" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g transform="rotate(-36 20 20)" stroke="var(--wlsa)" stroke-width="2.1"><ellipse cx="20" cy="20" rx="20" ry="9.4"/><ellipse cx="20" cy="20" rx="9.4" ry="19.6"/></g><circle cx="20" cy="20" r="4" fill="var(--wlsa)"/><circle cx="33.4" cy="9.2" r="3.7" fill="var(--accent)" stroke="white" stroke-width="1.2"/></svg>`;
 const symbols={
  home:glyph('<rect x="3" y="3" width="7" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/>'),
  models:glyph('<path d="M12 3 3 8v9l9 5 9-5V8l-9-5Zm0 19V12M3 8l9 4 9-4M7 5.8l9 4.3"/>'),
  dashboard:glyph('<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>'),
  mock:glyph('<circle cx="12" cy="14" r="8.25"/><path d="M12 10v4l3 2M9 2h6m-3 0v3m7 3 1.6-1.7"/>'),
  guide:ic('CalendarDays',19), practice:ic('NotebookPen',19), formulas:ic('Sigma',20), concepts:ic('BookOpen',19),saved:ic('Bookmark',19),'practice/wrong':ic('History',19)
 };
 const brand=`<a class="course-brand" href="#home">${logo}<span>AP Physics 1</span></a>`;
 const lang=()=>`<button data-do="language" aria-label="${tr('Switch to Chinese','切换至英文')}" class="switch-locale">${glyph('<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.1" ry="9.5"/><path d="M3 9h18M3 15h18"/>',17)}${tr('中文','EN')}</button>`;
 function navigation(active){
  const here=active==='practice'&&route[1]==='wrong'?'practice/wrong':active;
  const labels={...nav,home:tr('Overview','复习总览'),practice:tr('Practice','专项练习'),mock:tr('Mock exam','模拟考试'),guide:tr('Exam guide','考试指南'),saved:tr('Bookmarks','我的收藏'),dashboard:tr('Progress','学习记录'),'practice/wrong':tr('Review','错题本')};
  const link=k=>`<a href="#${k}" ${here===k?'aria-current="page"':''}>${symbols[k]}<span>${labels[k]}</span></a>`;
  const menu=`<button class="course-menu" data-do="menu" aria-label="${tr('Menu','菜单')}" aria-expanded="false" aria-controls="courseNav">${ic('Menu',22)}</button>`;
  return `<div class="mobile-head">${menu}${brand}<a href="#mock" class="mob-mock">${tr('Mock','模考')}</a><button data-do="search" aria-label="${tr('Search','搜索')}">${ic('Search',20)}</button>${lang()}</div>
   <button class="rail-shade" tabindex="-1" data-do="menu" aria-label="${tr('Close','关闭')}"></button>
   <div class="course-rail" id="courseNav">
    <div class="rail-name">${brand}<button data-do="menu" aria-label="${tr('Close','关闭')}">${ic('X')}</button></div>
    <button class="course-search" data-do="search">${ic('Search',17)}${tr('Search topics','搜索考点')}<kbd>⌘ K</kbd></button>
    <nav class="course-nav" aria-label="${tr('Course','课程')}">
     ${['home','concepts','models','formulas'].map(link).join('')}
     <div>${tr('Practice','训练')}</div>${['practice','mock','practice/wrong'].map(link).join('')}
     <div>${tr('My study','学习')}</div>${['dashboard','saved','guide'].map(link).join('')}
    </nav>
    <div class="rail-bottom"><img src="${img('wlsa.webp')}" alt="WLSA Shanghai Academy" width="92">${lang()}</div>
   </div>`
 }
 function menu(){
  const open=$('.course-rail').classList.toggle('open');
  $('.course-menu').setAttribute('aria-expanded',String(open));
  $(open?'.rail-name button':'.course-menu').focus({preventScroll:true});
 }
 // Small chapter plates share an ink line and two spot colours.
 const plates=[
  '<path d="M6 62q35-36 45-18t-21 9Q22 42 73 30" stroke-dasharray="4 5"/><g class="motion"><path fill="white" d="M53 24 134 6 93 64 80 40 55 56 63 34Z"/><path fill="var(--spot)" d="m134 6-71 28-8 22 25-16Z"/><path fill="var(--wash)" d="M55 56 78 39 88 53Z"/></g>',
  '<path fill="var(--wash)" d="M14 64h115V17Z"/><path d="m108 64 1-9 9-3v12M7 64h133"/><g transform="rotate(-22 73 42)"><rect x="53" y="10" width="39" height="32" rx="2" fill="white"/><path fill="var(--spot)" d="M83 10h9v32h-9Z"/><path stroke="var(--spot)" stroke-width="3" d="M72 26h57m-7-5 7 5-7 5"/><circle cx="72" cy="26" r="3" fill="currentColor"/></g>',
  '<path d="M18 29v35m14-35v35m38-18v18m14-21v21m15-37v37m16-52v52m17-51v51M7 64h133M18 33l14 31M99 27l16 37 17-46" opacity=".65"/><path d="M8 34C43 5 52 86 96 31q19-24 43-14" stroke-width="5" stroke="var(--spot)"/><path d="M8 30C43 1 52 82 96 27q19-24 43-14"/><g transform="translate(67 40) rotate(-10)"><path d="M-18-15h36l-5 14h-26Z" fill="var(--spot)"/><circle cx="-9" r="4" fill="white"/><circle cx="9" r="4" fill="white"/><path d="M-12-15v-7h7v7m11 0v-7h7v7"/></g>',
  '<path d="M14 48h22M6 40h30m47-17 17-13m-10 0h10v9M97 54l26 10m-9 3 9-3-4-8" stroke="var(--spot)" stroke-width="2.6"/><circle cx="60" cy="44" r="20" fill="white"/><circle cx="96" cy="33" r="18" fill="var(--spot)"/><path d="M47 40q4-9 11-9m26-1q4-8 10-8" stroke-width="3"/><path d="M35 66h66" opacity=".5"/>',
  '<path d="M54 62h38L73 34Z" fill="var(--spot)"/><path d="M28 63h90"/><g transform="rotate(-10 73 35)"><rect x="10" y="30" width="126" height="9" fill="white"/><circle cx="73" cy="35" r="3" fill="var(--spot)"/><path d="M19 8h23v22H19Z" fill="var(--wash)"/><path d="M106 14h16v16h-16Z" fill="var(--spot)"/><path d="M56 30v4m8-4v4m18-4v4m8-4v4"/></g>',
  '<g transform="rotate(-19 72 37)"><ellipse cx="72" cy="37" rx="63" ry="20" stroke-dasharray="4 6"/><circle cx="72" cy="37" r="25" fill="var(--wash)"/><path fill="var(--spot)" d="M48 32q18 5 22-5t18-8q-21-18-39 9Zm1 16q18 1 18 9l3 5a25 25 0 0 1-21-14Zm31-9q-9 2 1 13l6 5q8-6 10-22Z"/><path d="M10 40q14 24 91 15"/><circle cx="123" cy="25" r="8" fill="white"/></g>',
  '<path d="M40 6h66M73 6v49M34 38q37 39 78 0" stroke-dasharray="4 4" opacity=".56"/><path d="M48 6h50M73 6 34 38" stroke-width="2.6"/><circle cx="34" cy="38" r="11" fill="var(--spot)"/><circle cx="73" cy="55" r="11" fill="white"/><path d="M73 6 112 38"/><circle cx="112" cy="38" r="11" fill="var(--wash)"/><path d="M56 20q15 13 33 0" stroke="var(--spot)"/>',
  '<path fill="white" d="M36 9h76l-9 10v45H46V19Z"/><path d="M46 34q9-7 20 0t19 0q10-6 18 0v30H46Z" fill="var(--wash)"/><g transform="rotate(15 72 31)"><path d="M61 17h23v24H61Z" fill="var(--spot)"/></g><path d="M46 34q9-7 20 0t19 0q10-6 18 0M94 23h9m-6 8h6m-9 12h9m-6 9h6M32 65h86"/>'
 ];
 const plate=n=>`<svg aria-hidden="true" class="chapter-art" viewBox="0 0 146 74" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linejoin="round" stroke-linecap="round">${plates[n-1]}</svg>`;
 const pad=n=>String(n).padStart(2,'0');
 function chapter(u){
  const mastered=count(u),total=u.topics.length;
  return `<a class="chapter chapter-${u.n}" href="#${u.id}">
   <span class="unit-code">UNIT ${pad(u.n)}</span>
   ${plate(u.n)}
   <div class="chapter-name">${u.name}</div>
   <small>${mastered?'✓ '+mastered+' / ':''}${total}${tr(' topics',' 个考点')}<i></i>${u.weight}</small>${ic('ChevronRight',16)}
  </a>`
 }
 function home(){
  const last=T.find(x=>x.id===state.last&&!done(x)), next=last||T.find(x=>!done(x))||T[0], u=unit(next);
  const progress=T.filter(done).length;
  return `<div class="overview" data-edition="V3.0">
   <div class="course-title"><h1>${tr('Overview','复习总览')}</h1>
    <a href="#dashboard">${tr('Mastered','已掌握')} <b>${progress} / ${T.length}</b><progress aria-label="${tr('Progress','学习进度')}" value="${progress}" max="${T.length}"></progress>${ic('ChevronRight',15)}</a>
   </div>
   <section class="resume-card">
    <div class="resume-copy">
     <div><span>UNIT ${pad(u.n)}</span> <i></i> ${u.name}</div>
     <h2>${next.name}</h2>
     <p>${tr('Topic','考点')} ${next.ref} <i></i> ${tr('Chapter progress','单元进度')} ${count(u)}/${u.topics.length}</p>
     <div class="resume-actions"><a href="#${next.id}">${last||progress?tr('Continue','继续复习'):tr('Start learning','开始复习')}${arrow}</a>
      <a href="#practice/topic/${next.id}">${ic('NotebookPen',16)}${tr('Practice','专项练习')}</a></div>
    </div>${hoops.html()}
   </section>
   <div class="chapter-heading"><h2>${tr('Units','课程单元')}</h2><div class="chapter-switch">${['grid','list'].map((k,j)=>`<button data-view="${k}" aria-label="${j?tr('List','列表视图'):tr('Grid','网格视图')}" aria-pressed="${state.view===k}">${ic(j?'List':'LayoutGrid',17)}</button>`).join('')}</div></div>
   <div class="chapters ${state.view==='list'?'list':'grid'}">${U.map(chapter).join('')}</div>
   <div class="study-resources">
    <a href="#mock">${symbols.mock}<span>${tr('Mock exam','模拟考试')}</span>${ic('ChevronRight',16)}</a>
    <a href="AP_Physics_1_Bilingual_Reference.pdf" target="_blank" rel="noopener">${ic('FileText')}<span>${tr('Bilingual reference','双语复习手册')}</span>${ic('SquareArrowOutUpRight',15)}</a>
    <a href="#guide">${symbols.guide}<span>${tr('Exam guide','考试指南')} · 2027</span>${ic('ChevronRight',16)}</a>
   </div>
   <details class="classic-links"><summary>${tr('Classic edition','原版资料')} </summary>${classicMenu()}</details>
  </div>`
 }
 function layout(k){
  const grid=$('.chapters');
  const bounds=[...grid.children].map(el=>el.getBoundingClientRect());
  grid.className='chapters '+k;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  [...grid.children].forEach((el,i)=>{
   const box=el.getBoundingClientRect(),prev=bounds[i];
   el.animate([{transform:`translate(${prev.x-box.x}px,${prev.y-box.y}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:335,easing:'cubic-bezier(.2,.8,.32,1)'});
  });
 }
 function mount(stay){
  if(!document.body)return;
  document.body.dataset.screen=page;
  const reader=!!root.querySelector('.pt-work');
  document.body.classList.toggle('full-reader',reader);
  hoops.mount(page==='home'?root.querySelector('.hoop-slot'):null);
  if(stay||reader||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  root.animate?.([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
  if(page==='home'){
   $$('.chapter').forEach((node,i)=>node.animate?.([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:335,delay:30+i*32,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}));
  }
 }
 return {home,navigation,layout,mount,menu,arrow,glyph};
})();

// Practice forms assembled for the 2027 format. These are mixed-source sets.
// https://apcentral.collegeboard.org/courses/ap-physics-1/exam
// https://apcentral.collegeboard.org/courses/ap-physics-1
// At 42 items the eight minimum whole-question counts already sum to 42.
// Both forms use 5, 8, 8, 5, 5, 3, 3, 5. Four fluid items recur across forms
// because six distinct items cover that unit in the current practice bank.
// Keep item order stable for saved exams. FRQs follow MR, TBR, ED, QQT.
const mockForms = [
  {
    id: 'A',
    mcq: [
      'WD-30', 'WP-1', 'BP-06', 'WT-3', 'WE-8', 'WS-6', 'APB-08',
      'WP-38', 'WP-21', 'WK-73', 'APB-07', 'GR-08', 'WD-9', 'APB-12',
      'APB-09', 'WS-17', 'WK-79', 'WP-42', 'WD-49', 'WE-37', 'WK-19',
      'BP-04', 'WE-3', 'WT-7', 'WD-29', 'WG-22', 'WK-32', 'WE-30',
      'APB-15', 'WP-33', 'WE-20', 'WC-29', 'WS-9', 'WT-13', 'WP-5',
      'WG-16', 'GR-05', 'WE-2', 'WK-17', 'APB-16', 'WD-42', 'WE-4'
    ],
    frq: ['WFP-11', 'WFE-7', 'WFS-4', 'WFE-25']
  },
  {
    id: 'B',
    mcq: [
      'WK-11', 'WK-12', 'WE-15', 'GR-06', 'WD-17', 'APB-06', 'APB-10',
      'WK-6', 'APB-15', 'WC-6', 'APB-13', 'WS-16', 'WE-7', 'WT-8',
      'BP-04', 'WP-41', 'WK-14', 'WC-16', 'WD-25', 'WE-18', 'WE-19',
      'WE-14', 'PB-08', 'GR-02', 'BP-06', 'WP-40', 'WE-39', 'WD-53',
      'APB-16', 'WT-15', 'WE-29', 'WP-36', 'APB-01', 'WS-24', 'GR-03',
      'WK-36', 'WD-51', 'BP-08', 'WP-34', 'BP-03', 'WT-16', 'WG-3'
    ],
    frq: ['WFP-9', 'WFT-1', 'WFC-4', 'WFS-1']
  }
];

// Independent review notes, shown only after the exam. Keep source transcripts
// and scans unchanged. Point allocations by part are for self-assessment.
const mockReviewNotes = {
  // Form A
  'WD-30': 'The tractor pulls forward on the trailer, and the trailer pulls back on the tractor. Newton’s third law gives these two forces equal magnitudes even when the masses differ.',
  'WP-1': 'The impulse needed to stop the first car has magnitude Ft = mv. At the same speed the heavier car starts with twice the momentum, so the same braking force must act for 2t.',
  'WT-3': 'The torque magnitude is rF sin θ. At the free end, r is greatest. Pushing perpendicular to the door also makes sin θ = 1, giving the largest torque.',
  'WE-8': 'Friction removes the car’s kinetic energy on dry pavement, so μmgd = ½mv². Doubling the speed quadruples the energy and the stopping distance to 4d.',
  'WS-6': 'The pendulum period 2π√(L/g) is independent of mass and stays T. The spring period 2π√(m/k) increases to √2 times T when the mass doubles.',
  'WP-38': 'The tension acts through the hole, so it exerts zero torque about that point. Angular momentum stays constant as the radius shrinks and the tangential speed rises.',
  'WP-21': 'The two momenta cancel both before and after the collision. Doubling each speed quadruples the total kinetic energy. A release of stored potential energy could supply the increase.',
  'WK-73': 'The velocity points up at P and down at Q. Subtracting the initial velocity from the final velocity gives a downward change. Average acceleration points in that same direction.',
  'WD-9': 'The hanging weight mg must accelerate both blocks. Adding the equations along the cord cancels tension and gives mg = (m + 3m)a, so a = g/4.',
  'WS-17': 'The particle moves fastest through equilibrium at 0, T/2 and T. It stops momentarily at T/4 and 3T/4. Kinetic energy peaks three times on the displayed interval and never goes negative.',
  'WK-79': 'The cars close the gap at 60 + 40 = 100 km/h. They meet after 150 km ÷ (100 km/h) = 1.5 h.',
  'WP-42': 'The velocity component parallel to the wall stays the same. The normal component reverses from v cos θ to −v cos θ. The ball and wall receive opposite impulses of magnitude 2mv cos θ.',
  'WD-49': 'At either terminal velocity the acceleration is zero. The total upward force balances the same weight in both cases.',
  'WE-37': 'The block starts and ends at rest. Friction must remove all the initial spring energy over distance x. Setting μMgx = ½kx² gives μ = kx/(2Mg).',
  'WK-19': 'As a light ball gains speed, upward air resistance increases. Its downward acceleration decreases, so the fall takes longer than a constant-g calculation predicts.',
  'WE-3': 'The ball’s speed stays constant as its velocity changes direction. Its kinetic energy stays constant too, so the net work equals ΔK = 0.',
  'WT-7': 'At tipping, the roof edge is the pivot. The plank’s center lies 2.5 − 2.0 = 0.50 m inside that edge. Balancing torques gives 100g(0.50 m) = 50gx, so x = 1.0 m.',
  'WD-29': 'Take upward as positive. The scale reads the normal force N. The downward acceleration gives N − mg = −m(1.0 m/s²), so N = 50(9.8 − 1.0) N = 440 N. The nearest choice is 450 N.',
  'WG-22': 'The spacecraft is still at P immediately after the brief forward thrust. Its tangential speed now exceeds the circular speed at that radius. It moves outward into an ellipse whose closest point to Earth is P.',
  'WK-32': 'From rest, distance fallen is proportional to elapsed time squared. At 2 s the total distance is 4h. Subtract the first second’s h to obtain 3h during the next second.',
  'WE-30': 'The area under the force–displacement graph equals the change in kinetic energy. The first three graphs each cover half the grid. The curved graph lies above the diagonal and encloses more area.',
  'WP-33': 'The vertical momenta cancel. The horizontal momenta add to 2m₀v₀ cos 60°. Dividing by the combined mass 2m₀ gives a final speed of v₀/2.',
  'WE-20': 'The block moves past the bottom, so it rises some distance. Friction converts part of the initial energy mgh into thermal energy. The turning height lies between zero and h and depends on the energy lost.',
  'WC-29': 'The radius is 4.0 m and f = 45/60 = 0.75 Hz. The wall provides the inward force N = m(2πf)²r. At the threshold of slipping, μₛN = mg, so μₛ = g/[(2πf)²r] ≈ 0.11.',
  'WS-9': 'In simple harmonic motion a = −ω²y. The most positive acceleration occurs at the most negative displacement, y = −5 cm at t = 1 s.',
  'WT-13': 'Balance torques about O. The rope acts at twice the distance of the weight, so its upward component is W/2. The pivot supplies the remaining W/2 upward and balances the rope’s leftward pull by pushing right.',
  'WP-5': 'Choose the 75 kg player’s direction as positive. The total momentum is 75(6) − 100(8) = −350 kg·m/s. Dividing by 175 kg gives a velocity of −2 m/s and a speed of 2 m/s.',
  'WG-16': 'Surface gravity is GM/R². Doubling the mass while keeping gravity fixed requires doubling the radius squared. The new radius is √2 times Earth’s radius.',
  'WE-2': 'At constant velocity the horizontal forces balance, so friction has magnitude F cos θ. Friction points opposite the displacement and does work −Fd cos θ.',
  'WK-17': 'The ball starts with zero vertical velocity. Falling 10 m takes √(2h/g) ≈ √2 s. The horizontal speed needed to cover 3 m in that time is about 3/√2 m/s.',
  'WD-42': 'Both surfaces oppose the lower block’s motion. The top interface supports W and can supply μW of friction. The floor supports 2W and can supply 2μW. Together they resist a pull of up to 3μW.',
  'WE-4': 'The bob’s vertical distance below the pivot decreases from L to L cos θ. Its height increases by L(1 − cos θ), so the gain in gravitational potential energy is mgL(1 − cos θ).',

  // Form B
  'WK-11': 'At 20 s the cars have the same speed. Compare the areas under their speed curves up to that instant. Y’s triangle has half the area of X’s rectangle, so Y is still behind X.',
  'WK-12': 'The cars start side by side and travel in the same direction. Equal areas under the curves mean they are side by side again at 40 s. Y is moving faster at that instant, so Y is passing X.',
  'WE-15': 'The horizontal velocity stays v₀ while the downward speed grows to gt. Adding the squared components gives K = ½m(v₀² + g²t²). The graph starts above zero with a horizontal tangent and curves upward.',
  'WD-17': 'Consider just the left half of the rope. The person pulls it outward with 100 N. To balance that force, the right half must pull it inward with 100 N. This internal force is the tension.',
  'WK-6': 'The same height and initial vertical velocity give the same time in the air. Horizontal distance is speed times flight time, so doubling the horizontal speed gives 2d.',
  'WC-6': 'At the lowest point the velocity is tangent to the road and points right. The car’s speed stays constant, so the acceleration points toward the center of curvature, directly upward.',
  'WS-16': 'The fall takes √(2h/g) ≈ 1.4 s. An elastic bounce returns the ball to its original height in another 1.4 s. This 2.8 s cycle is periodic. Between impacts the acceleration stays constant, unlike the restoring acceleration in simple harmonic motion.',
  'WE-7': 'During the skid μmgd = ½mv². Solving gives d = v²/(2μg). Doubling the mass doubles both the braking force and the initial energy, leaving the distance unchanged.',
  'WT-8': 'The uniform pole’s weight acts at the pivot. The fish’s lever arm is L/4, half the lever arm of either end mass. After canceling gL/2, torque balance gives 3.5 + m/2 = 5.0 with masses in kilograms. The fish has mass 3.0 kg.',
  'WP-41': 'The area under the force–time graph is the impulse. Each triangle contributes 1 N·s and the rectangle contributes 4 N·s. Divide the total 6 N·s by 2 kg to get a speed increase of 3 m/s.',
  'WK-14': 'Draw both velocity vectors with their tails together. The arrow from the tip of V₁ to the tip of V₂ points west and slightly north. This change in velocity sets the direction of the average acceleration.',
  'WC-16': 'The wheel center moves at constant velocity. The stone rotates about that center at constant angular speed, so its acceleration points toward the hub. At the bottom of the tire that direction is straight up.',
  'WD-25': 'Horizontal balance gives f = P cos θ, which is smaller than P. The upward component of the pull also supports part of the weight, so N = W − P sin θ is smaller than W.',
  'WE-18': 'At IV the ball is at rest 1 m above II. When half the total energy is potential energy, the ball is at half that height, 0.5 m above II. This is point III.',
  'WE-19': 'From a turning point to II the ball descends 1 m. Gravitational potential energy becomes kinetic energy, giving v = √(2gh) ≈ 4.43 m/s. The nearest choice is 4.5 m/s.',
  'WE-14': 'At each turning point the energy of oscillation is entirely potential. At equilibrium it is entirely kinetic. Both maxima equal the conserved energy and occur a quarter period apart.',
  'WP-40': 'With negligible external impulse, the total momentum stays Mv. The collision is elastic, so the total kinetic energy also keeps its initial value of ½Mv².',
  'WE-39': 'The object starts with kinetic energy mgH. By H/2 it has gained mgH/2 in potential energy, leaving half the initial kinetic energy.',
  'WD-53': 'All three blocks share acceleration a = F/(3m). Only static friction accelerates block 1 horizontally. Its required magnitude is ma = F/3. Setting the limiting force μₛmg equal to F/3 gives μₛ = F/(3mg).',
  'WT-15': 'The two torque balances give mℓ₁ = M₁ℓ₂ and M₂ℓ₁ = mℓ₂. Dividing the first equation by the second cancels both lever arms, leaving m/M₂ = M₁/m. Thus m = √(M₁M₂).',
  'WE-29': 'As m₂ drops by h it loses m₂gh of potential energy. The cord lifts m₁ by h, adding m₁gh. The net decrease is (m₂ − m₁)gh.',
  'WP-36': 'Both discs move right. Their momenta add to mv + 2m(v/2) = 2mv. The joined mass 3m moves at 2v/3, so its kinetic energy is ½(3m)(2v/3)² = 2mv²/3.',
  'WS-24': 'For a fixed length, T = 2π√(L/g) makes T² inversely proportional to g. Doubling the period reduces the gravitational acceleration to g/4.',
  'WK-36': 'With uniform acceleration the average speed is (0 + 20.0)/2 = 10.0 m/s. Over 15.0 s the car travels 150 m.',
  'WD-51': 'The acceleration is a = (6 − 4)g/(6 + 4) = 0.2g. The 4 kg cube accelerates upward, so T = 4(g + a) ≈ 47 N. The light string and ideal pulley give the same tension on both sides.',
  'WP-34': 'The masses are equal. Subtract X’s final velocity from the initial velocity to get Y’s velocity, (10 − 6 cos 53°, −6 sin 53°) ≈ (6.4, −4.8) m/s. That is 8 m/s at 37° below the original direction.',
  'WT-16': 'Take counterclockwise as positive. The downward force on the left gives 3FR. The two bottom forces add 2FR and 3FR. The top force gives −6FR. Their sum is 2FR.',
  'WG-3': 'Weight scales as GMm/R². Doubling both the planet’s mass and its radius multiplies weight by 2/2² = 1/2. The new weight is 400 N.',

  // Written responses
  'WFP-11': [
    '(a) 2 pts · Taking right as positive, the initial momentum is M(3v₀) + Mv₀ = 4Mv₀ to the right.',
    '(b) 2 pts · If the objects stick, 2M v = 4Mv₀, so both move right at 2v₀.',
    '(c) 3 pts · For the observed collision, M vₐ + M(2.5v₀) = 4Mv₀. Object A moves right at 1.5v₀.',
    '(d) 3 pts · Initial kinetic energy is 5Mv₀². Final kinetic energy is ½M[(1.5v₀)² + (2.5v₀)²] = 4.25Mv₀². The change is −0.75Mv₀², so the amount dissipated is positive 0.75Mv₀².'
  ].join('\n'),
  'WFE-7': [
    '(a) 3 pts · With zero potential energy at the bottom, U = mgh = 320 J, K = ½mv² = 180 J and E = 500 J.',
    '(b) 4 pts · Use distance fallen d in meters. Draw straight lines U = 320 − 4d and K = 180 + 4d in joules, with total energy horizontal at 500 J. Label all three. At d = 80 m, U = 0 and K = 500 J.',
    '(c) 5 pts · Substitute d = 5t². In joules, U = 320 − 20t² curves down and K = 180 + 20t² curves up. Both have zero slope initially. Label the curves and stop at impact, t = 4 s.'
  ].join('\n'),
  'WFS-4': [
    '(a) 4 pts · Use a ruler and known masses. Measure the unloaded length, then record the equilibrium extension Δx and weight mg for several loads. The slope of weight versus extension is k. A single ideal measurement also gives k = mg/Δx.',
    '(b) 2 pts · The frequency is f = √(k/m)/(2π) = √(500/2.0)/(2π) ≈ 2.5 Hz.',
    '(c) 4 pts · One valid design uses a balanced meterstick pivoted at its center. Draw the load hanging close to the pivot on one side and the scale pulling down farther out on the other. Begin with the load supported, then transfer its weight gradually. Keep the scale reading F below 25 N by shortening the load arm. Measure both arms with the stick level. Torque balance gives weight = F × (scale arm)/(load arm). Other safe, justified designs earn credit.'
  ].join('\n'),
  'WFE-25': [
    '(a) 2 pts · Use 55 = 25(3.0) + ½a(3.0)². The acceleration points left and has magnitude 4.44 m/s².',
    '(b) 1 pt · Draw the upward normal force, downward weight and leftward static friction on the crate.',
    '(c) 2 pts · The crate stays fixed relative to the bed. The largest static friction is μₛmg, so the minimum coefficient is 4.44/9.8 ≈ 0.45.',
    '(d) 2 pts · For the new setup, a = 25/10 = 2.5 m/s². The spring alone accelerates the crate. Its extension is ma/k = 900(2.5)/9200 ≈ 0.245 m.',
    '(e) 1 pt · Less. At constant velocity in equilibrium, the net horizontal force is zero. With no friction the spring must be relaxed.'
  ].join('\n'),
  'WFP-9': [
    '(a) 2 pts · With no friction along the arc, MgR = ½Mv². The incoming speed is √(2gR).',
    '(b) 3 pts · During the brief collision, horizontal momentum is conserved. Mv = 2Mu gives a shared speed u = √(2gR)/2.',
    '(c) 3 pts · Kinetic energy falls from MgR to ½(2M)u² = MgR/2. The internal energy of the blocks increases by MgR/2.',
    '(d) 2 pts · On the level track, the sliding friction has magnitude μ(2Mg). Over distance L the additional thermal energy is 2μMgL.'
  ].join('\n'),
  'WFT-1': [
    '(a) 4 pts · Draw four forces on the box. Weight acts down at its center, the floor pushes up at the base, kinetic friction acts left at the floor, and the rope pulls right at its attachment.',
    '(b) 3 pts · Vertical balance gives N = 100 N. At constant speed, the rope balances kinetic friction, so F = 0.4(100 N) = 40 N.',
    '(c) 5 pts · At impending tip the ground forces act through P. Weight gives a counterclockwise torque of 100 N × 0.50 m. For the horizontal pull, the moment arm is 5/3 m. Balance the opposing torques to obtain F′ = 50 N·m ÷ (5/3 m) = 30 N.'
  ].join('\n'),
  'WFC-4': [
    '(a) 2 pts · Time N complete revolutions. Divide the total distance 2πrN by the elapsed time. Multiple turns reduce the effect of reaction time.',
    '(b) 2 pts · The horizontal-cord model gives T = mv²/r = 0.200(3.7)²/0.500 = 5.476 N, or about 5.5 N.',
    '(c) 2 pts · State your denominator. Using the mean of the two values gives 100 × |5.8 − 5.476| ÷ 5.638 ≈ 5.7%. The scan uses a signed comparison with the measured value and rounds the prediction first.',
    '(d) 4 pts · Show weight downward and tension toward the tube, above horizontal. The vertical component balances weight. The inward component gives the centripetal force. Hence tan θ = gr/v², giving about 20° above horizontal. Using the measured tension instead with sin θ = mg/T gives a similar angle.'
  ].join('\n'),
  'WFS-1': [
    '(a) 2 pts · Draw weight straight down, cord tension up toward the pivot and the horizontal string force to the right.',
    '(b) 2 pts · Vertical equilibrium gives T cos 60° = mg, hence T = 2mg.',
    '(c) 3 pts · The bob falls L(1 − cos 60°) = L/2. Energy conservation gives v² = gL. At the bottom T − mg = mv²/L, so T = 2mg, the same load the cord already supported.',
    '(d) 1 pt · The motion is periodic. Its tangential restoring force is −mg sin θ, which is not proportional to the angular displacement over a 60° swing. Simple harmonic motion is a small-angle approximation here.'
  ].join('\n'),
};

// Exam tools are mounted only while a question is visible. The calculator
// lives outside the reader so that changing questions preserves its work.
const examTools=(()=>{
 const titles={calculator:'Calculator',reference:'Reference',notes:'Highlights & Notes',line:'Line Reader'};
 const paths={
  move:'M8 5h.1M12 5h.1M16 5h.1M8 10h.1M12 10h.1M16 10h.1M8 15h.1M12 15h.1M16 15h.1M8 20h.1M12 20h.1M16 20h.1',
  close:'M5 5l14 14M5 19L19 5',min:'M4 16h16',restore:'M4 5h16v14H4zM4 9h16',
  expand:'M4 14v6h6M20 10V4h-6M4 20l6-6M20 4l-6 6',
  shrink:'M10 20v-6H4M14 4v6h6M10 14l-6 6M14 10l6-6',
  left:'M3 9l12 12M4 16l4 4',right:'M21 9L9 21M20 16l-4 4',
  graph:'M3 3v18h18M6 14c5-12 8 10 15-9',
  science:'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 6h8M8 11h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2m3.8 0v3M8 18h.2m3.8 0h.2',
  note:'M4 3h16v12l-6 6H4zM14 21v-6h6M12 6v6M9 9h6',
  trash:'M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7M14 10v7',
  draw:'M4 14V4h10m-5 5H4M9 4v5m5 11H4v-3M17 4h3v3m0 4v3m0 3v3h-3',
  up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
 };
 const icon=(name,size=19)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="'+(name==='move'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
 const button=(id,title,symbol=id)=>'<button type="button" data-et="'+id+'" title="'+title+'" aria-label="'+title+'">'+icon(symbol)+'</button>';
 const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
 const focus=el=>el?.focus({preventScroll:true});
 const el=(name,cls)=>{const item=document.createElement(name);item.className=cls;return item};
 const cache=new Map();
 let context,session,portal,active='',line,palette,selection,highlightMode=false,panels={},guideY=0;
 const isOpen=name=>!!context&&(name==='line'?!!line:active===name);
 function mount(params){
  unmount();
  if(!params.content?.querySelector||!params.host?.append)return;
  if(session!==params.session){
   session=params.session;portal?.remove();portal=null;panels={};active='';guideY=0;cache.clear();
  }
  if(!portal){
   portal=el('div','et-portal');portal.lang='en';
   portal.addEventListener('keydown',e=>e.stopPropagation());
   portal.addEventListener('click',e=>e.stopPropagation());
  }
  if(!portal.isConnected)document.body.append(portal);
  portal.hidden=false;
  const controller=new AbortController(),{signal}=controller;
  context={...params,controller,signal};
  const {host,content,key}=context;
  host.classList.add('et-tools');
  context.storageKey='wlsa-ap1-exam-notes:'+key;
  let saved=cache.get(key);
  if(!saved)try{saved=JSON.parse(localStorage.getItem(context.storageKey))}catch{}
  context.notes=Array.isArray(saved?.marks)?saved:{marks:[],note:''};
  cache.set(key,context.notes);
  setupAnnotations();
  if(guideY)showLine();
  if(active){
   const panel=panels[active];
   if(active==='notes')renderNotes();
   panel.hidden=false;fit(panel);
  }
  window.addEventListener('resize',resized,{signal});
  window.visualViewport?.addEventListener('resize',resized,{signal});
  document.addEventListener('keydown',shortcut,{signal,capture:true});
  window.addEventListener('offline',()=>panels.calculator?.local(),{signal});
  window.addEventListener('online',()=>panels.calculator?.refresh(),{signal});
  context.onChange?.();
 }
 function unmount(){
  if(!context)return;
  context.controller.abort();
  context.observer?.disconnect();
  context.host.classList.remove('et-tools');
  dismissSelection();
  finishDrawing();
  line?.remove();line=null;
  portal.hidden=true;
  context=null;
  // Navigating to the next item remounts synchronously. Outside the exam
  // the practice reader must never match a hidden exam sheet or calculator.
  queueMicrotask(()=>{if(!context)portal?.remove()})
 }
 function shortcut(e){
  if(e.defaultPrevented||e.isComposing||e.repeat||document.querySelector('dialog[open],.mx-pop,[aria-modal="true"]:not([hidden])'))return;
  const k=e.key.toLowerCase();
  const cmd=e.ctrlKey&&!e.shiftKey&&!e.metaKey?(e.altKey?{c:'calculator',r:'reference'}:{h:'notes',l:'line'})[k]:null;
  if(cmd){
   e.preventDefault();e.stopImmediatePropagation();
   if(cmd==='notes'&&selection){focus(palette?.querySelector('button'));return}
   toggle(cmd);
  }else if(k==='escape'&&(selection||highlightMode||active||line)){
   e.preventDefault();e.stopImmediatePropagation();
   if(selection){dismissSelection();window.getSelection()?.removeAllRanges()}
   else if(highlightMode)finishDrawing();
   else if(active)toggle(active);
   else toggle('line')
  }
 }
 function toggle(name){
  if(!context||!Object.hasOwn(titles,name))return;
  if(name==='line'){
   if(line){line.remove();line=null;guideY=0}
   else{guideY=innerHeight/2;showLine();focus(line.querySelector('[data-et=move]'))}
   context.onChange?.();return;
  }
  if(name==='notes'&&selection){saveMark({edit:true});return}
  if(isOpen(name))closePanel();else openPanel(name);
 }
 function closePanel(){
  if(!active)return;
  const name=active;
  panels[name].hidden=true;active='';
  focus(document.querySelector('[data-exam-tool="'+name+'"]'));
  context.onChange?.();
 }
 function openPanel(name,autoFocus=true){
  finishDrawing();dismissSelection();
  if(active&&active!==name)panels[active].hidden=true;
  const panel=panels[name]??=makePanel(name);
  if(name==='notes')renderNotes();
  panel.hidden=false;active=name;
  minimize(panel,false);
  if(name==='calculator'&&!navigator.onLine)panel.local();
  if(autoFocus)focus(panel.querySelector('[role="tab"][aria-selected="true"],.pt-ref-scroll,.et-question-note'));
  context.onChange?.();
  return panel
 }
 function resized(){
  if(active)fit(panels[active]);
  if(line)positionLine(guideY);
  positionPalette()
 }
 function makePanel(name){
  const title=titles[name];
  const panel=el('section','et-panel et-'+name+(name==='reference'?' pt-reference':''));
  panel.setAttribute('role','dialog');panel.setAttribute('aria-label',title);
  panel.innerHTML='<div class="et-cap">'+button('move','Move '+title+' with arrow keys or drag')+
   (name==='calculator'?'<div class="et-modes" role="tablist" aria-label="Calculator mode">'+
    '<button role="tab" data-type="graph">'+icon('graph',16)+'Graphing</button>'+
    '<button role="tab" data-type="scientific">'+icon('science',16)+'Scientific</button></div>':'<h2>'+title+'</h2>')+
   '<span class="et-grab"></span>'+button('min','Minimize '+title)+button('expand','Expand '+title)+button('close','Close '+title)+'</div>'+
   '<div class="et-body"></div>'+button('left','Resize from left corner')+button('right','Resize from right corner');
  portal.append(panel);
  const body=panel.querySelector('.et-body');
  if(name==='calculator')calculator(panel,body);
  if(name==='reference'){
   body.classList.add('pt-ref-scroll');body.tabIndex=0;
   body.setAttribute('aria-label','Equations and tables');body.setAttribute('role','region');
   body.innerHTML='<div class="pt-ref-actions"><button data-refs="open">Expand All</button><button data-refs="close">Collapse All</button></div>'+PRACTICE_REFERENCE;
   body.addEventListener('click',e=>{
    if(e.target.dataset.refs)for(const group of body.querySelectorAll('details'))group.open=e.target.dataset.refs==='open'
   })
  }
  const cap=panel.querySelector('.et-cap');
  const control=id=>panel.querySelector('[data-et="'+id+'"]');
  control('close').onclick=closePanel;
  control('min').onclick=()=>minimize(panel,!panel.classList.contains('et-mini'));
  control('expand').onclick=()=>{
   minimize(panel,false);
   const big=panel.classList.toggle('et-expanded');
   control('expand').innerHTML=icon(big?'shrink':'expand');
   control('expand').title=big?'Restore size':'Expand '+title;
   control('expand').setAttribute('aria-label',control('expand').title);
   fit(panel)
  };
  for(const node of [cap,control('left'),control('right')]){
   const kind=node.dataset.et||'move',handle=control(kind);
   const adjust=(rect,dx,dy)=>{
    if(panel.classList.contains('et-expanded'))control('expand').click();
    fit(panel,rect,kind,dx,dy)
   };
   node.onpointerdown=e=>{
    if(e.button!==0||(e.target.closest('button')&&e.target.closest('button')!==handle))return;
    const rect=panel.getBoundingClientRect();
    panel.classList.add('et-drag');
    drag(e,node,(x,y)=>adjust(rect,x-e.clientX,y-e.clientY),()=>panel.classList.remove('et-drag'))
   };
   arrowKeys(handle,(x,y)=>adjust(panel.getBoundingClientRect(),x,y))
  }
  return panel
 }
 function arrowKeys(handle,adjust){
  handle.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const delta=e.shiftKey?36:8;
   adjust(e.key==='ArrowLeft'?-delta:e.key==='ArrowRight'?delta:0,e.key==='ArrowUp'?-delta:e.key==='ArrowDown'?delta:0)
  }
 }
 function drag(e,handle,update,finish=()=>{}){
  e.preventDefault();e.stopPropagation();handle.setPointerCapture(e.pointerId);
  const controller=new AbortController(),{signal}=controller;
  const stop=()=>{if(signal.aborted)return;controller.abort();finish()};
  context.signal.addEventListener('abort',stop,{signal,once:true});
  handle.addEventListener('pointermove',evt=>{if(evt.pointerId===e.pointerId)update(evt.clientX,evt.clientY)},{signal});
  handle.addEventListener('lostpointercapture',stop,{signal,once:true})
 }
 function minimize(panel,value){
  panel.classList.toggle('et-mini',value);
  const btn=panel.querySelector('[data-et=min]');
  btn.innerHTML=icon(value?'restore':'min');
  btn.title=(value?'Restore ':'Minimize ')+panel.getAttribute('aria-label');
  btn.setAttribute('aria-label',btn.title);
  fit(panel)
 }
 function fit(panel,rect=panel.getBoundingClientRect(),kind='move',dx=0,dy=0){
  if(panel.hidden||panel.classList.contains('et-expanded'))return;
  const vw=innerWidth,vh=window.visualViewport?.height||innerHeight,margin=8;
  const width=clamp(rect.width+(kind==='left'?-dx:kind==='right'?dx:0),Math.min(328,vw-16),
   (kind==='left'?rect.right:kind==='right'?vw-rect.left:vw-margin)-margin);
  const height=panel.classList.contains('et-mini')?rect.height:
    clamp(rect.height+(kind==='move'?0:dy),Math.min(220,vh-16),vh-(kind==='move'?margin:rect.top)-margin);
  const left=clamp(kind==='left'?rect.right-width:rect.left+(kind==='move'?dx:0),margin,vw-width-margin);
  const top=clamp(rect.top+(kind==='move'?dy:0),margin,vh-height-margin);
  panel.style.left=left+'px';panel.style.top=top+'px';
  panel.style.width=width+'px';
  if(!panel.classList.contains('et-mini'))panel.style.height=height+'px'
 }
 function calculator(panel,body){
  // No question or page URL is sent with a calculator request.
  const tabs=Array.from(panel.querySelectorAll('[data-type]'));
  body.innerHTML='<div class="et-screen"><div class="pt-local-calc" hidden></div></div>'+
    '<div class="et-engine"><span role="status"></span><button type="button"></button></div>';
  const screen=body.firstElementChild,local=screen.firstElementChild,status=body.querySelector('[role=status]'),swap=body.querySelector('.et-engine button');
  let mode='graph',online=location.protocol!=='file:'&&navigator.onLine;
  function select(type){
   mode=type;
   for(const tab of tabs){
    const shown=tab.dataset.type===type;
    tab.setAttribute('aria-selected',String(shown));tab.tabIndex=shown?0:-1
   }
   local.hidden=online;
   for(const frame of screen.querySelectorAll('iframe'))frame.hidden=!online||frame.dataset.mode!==type;
   status.textContent=online?'Desmos':'Built-in calculator';
   swap.textContent=online?'Use built-in instead':'Use Desmos';
   swap.hidden=location.protocol==='file:'||!navigator.onLine;
   if(!online){
    if(!local.childElementCount){
     practiceUI.calculatorTools(local);
     local.querySelector('.pt-modes').remove()
    }
    local.switchMode(type);
    return
   }
   if(screen.querySelector('iframe[data-mode="'+type+'"]'))return;
   const frame=document.createElement('iframe');
   frame.dataset.mode=type;frame.referrerPolicy='no-referrer';
   frame.title='Desmos '+(type==='graph'?'Graphing':'Scientific')+' Calculator';
   frame.src='https://www.desmos.com/testing/collegeboard/'+(type==='graph'?'graphing':'scientific')+'?lang=en';
   frame.addEventListener('error',()=>{if(type===mode)panel.local()},{once:true});
   screen.append(frame)
  }
  panel.local=()=>{online=false;select(mode)};
  panel.refresh=()=>select(mode);
  swap.onclick=()=>{online=!online;select(mode)};
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.type);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const target=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    focus(target);target.click()
   }
  }
  select(mode)
 }
 function showLine(){
  line=el('div','et-line');
  line.innerHTML='<span>'+button('move','Move line reader')+button('up','Move up')+button('down','Move down')+button('close','Close line reader')+'</span>';
  portal.append(line);positionLine(guideY);
  const move=line.querySelector('[data-et=move]');
  arrowKeys(move,(_,dy)=>positionLine(guideY+dy));
  line.onpointerdown=e=>{
   if(e.button!==0||e.target.closest('button')!==move&&e.target.closest('button'))return;
   const shift=e.clientY-guideY;drag(e,line,(_,y)=>positionLine(y-shift))
  };
  line.onclick=e=>{
   const cmd=e.target.closest('button')?.dataset.et;
   if(cmd==='up'||cmd==='down')positionLine(guideY+(cmd==='up'?-24:24));
   if(cmd==='close')toggle('line')
  }
 }
 function positionLine(y){
  guideY=clamp(y,38,innerHeight-36);line.style.top=guideY+'px'
 }

 // Address text by paragraph and character offset so reflow, zoom and
 // resizing a pane never invalidate a saved highlight. Keep MathML intact.
 const lineSelector='.pt-reading .pt-line,.pt-reading td,.pt-reading th,[data-exam-text]';
 const pictureSelector='.pt-scan,.et-annotatable';
 const colors=['yellow','blue','pink'];
 const lines=()=>[...context.content.querySelectorAll(lineSelector)].filter(x=>!x.querySelector(lineSelector));
 const pictures=()=>[...context.content.querySelectorAll(pictureSelector)];
 function parts(line){
  let position=0;
  const list=[];
  function visit(n){
   if(n.nodeType===3||n.localName==='math'){
    const start=position;position+=n.textContent.length;
    if(start!==position)list.push({node:n,start,end:position})
   }else for(const child of n.childNodes)visit(child)
  }
  visit(line);return list
 }
 function save(){
  try{localStorage.setItem(context.storageKey,JSON.stringify(context.notes))}
  catch{
   if(!context.warned){
    context.warned=true;
    const message=el('div','et-message');
    message.setAttribute('role','status');
    message.textContent='Storage unavailable. Keep this tab open to retain notes.';
    portal.append(message);setTimeout(()=>message.remove(),5000)
   }
  }
 }
 function textSelection(){
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed||!context.content.contains(sel.anchorNode)||!context.content.contains(sel.focusNode))return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  lines().forEach((line,i)=>{
   if(!range.intersectsNode(line))return;
   function offset(node,n,fallback){
    if(!line.contains(node))return fallback;
    const before=document.createRange();before.selectNodeContents(line);
    before.setEnd(node,n);return before.toString().length
   }
   const source=line.textContent;
   let a=offset(range.startContainer,range.startOffset,0),b=offset(range.endContainer,range.endOffset,source.length);
   for(const {node,start,end} of parts(line))if(node.localName==='math'&&start<b&&end>a){a=Math.min(a,start);b=Math.max(b,end)}
   const text=source.slice(a,b);
   if(text.trim())ranges.push({i,a,b,text})
  });
  if(!ranges.length)return;
  const index=context.notes.marks.findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>r.i===h.ranges[i].i&&r.a===h.ranges[i].a&&r.b===h.ranges[i].b));
  return {index,ranges,range}
 }
 function styleInk(node,h,index){
  node.className='et-ink';node.dataset.etMark=index;
  node.dataset.color=h.color;node.dataset.line=h.line;
  node.title=h.note||'Edit annotation'
 }
 function positionBox(node,{x,y,w,h}){
  node.style.left=x*100+'%';node.style.top=y*100+'%';
  node.style.width=w*100+'%';node.style.height=h*100+'%'
 }
 function restore(){
  const nodes=lines(),imgs=pictures(),groups=new Map();
  const parents=new Set();
  for(const mark of context.content.querySelectorAll('.et-ink')){
   if(mark.tagName==='MARK'){parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)}
   else mark.remove()
  }
  for(const p of parents)p.normalize();
  context.notes.marks.forEach((h,index)=>{
   if(h.box){
    const img=imgs[h.box.i];if(!img)return;
    const node=el('span','');styleInk(node,h,index);
    positionBox(node,h.box);img.append(node);return
   }
   for(const r of h.ranges){
    if(!groups.has(r.i))groups.set(r.i,[]);
    groups.get(r.i).push({...r,h,index})
   }
  });
  for(const [i,ranges] of groups){
   const line=nodes[i];if(!line)continue;
   const pieces=parts(line),source=line.textContent;
   for(const {a,b,text,h,index} of ranges.sort((r,s)=>s.a-r.a)){
    if(source.slice(a,b)!==text)continue;
    for(const {node,start,end} of pieces){
     if(a>=end||b<=start)continue;
     const mark=el('mark','');styleInk(mark,h,index);
     if(node.localName==='math'){node.before(mark);mark.append(node);continue}
     const lo=Math.max(0,a-start),hi=Math.min(b-start,node.length);
     if(lo>=hi)continue;
     const piece=node.splitText(lo);
     if(hi-lo<piece.length)piece.splitText(hi-lo);
     piece.before(mark);mark.append(piece)
    }
   }
  }
 }
 function dismissSelection(){
  palette?.remove();palette=null;selection=null
 }
 function positionPalette(){
  if(!selection||!palette)return;
  const anchor=selection.range||context.content.querySelector('[data-et-mark="'+selection.index+'"]');
  if(!anchor)return dismissSelection();
  const bounds=context.content.getBoundingClientRect();
  const rect=Array.from(anchor.getClientRects()).find(r=>r.bottom>bounds.top&&r.top<bounds.bottom&&r.width>0);
  palette.style.visibility=rect?'visible':'hidden';if(!rect)return;
  palette.style.left=clamp((rect.left+rect.right-palette.offsetWidth)/2,8,innerWidth-palette.offsetWidth-8)+'px';
  const top=rect.top-palette.offsetHeight-7;
  palette.style.top=clamp(top>8?top:rect.bottom+7,8,innerHeight-palette.offsetHeight-8)+'px'
 }
 function showPalette(target){
  dismissSelection();selection=target;
  const h=context.notes.marks[target.index];
  palette=el('div','et-palette');
  palette.setAttribute('role','toolbar');palette.setAttribute('aria-label','Highlights & Notes');
  palette.innerHTML=colors.map(c=>'<button type="button" data-color="'+c+'" aria-label="Highlight '+c+'" aria-pressed="'+(h?.color===c)+'" title="Highlight '+c+'"><span></span></button>').join('')+
   (h?.box?'':'<button type="button" data-et="underline" title="Underline" aria-label="Underline" aria-pressed="'+!!h?.line+'"><u>U</u></button>')+
   button('trash','Remove annotation')+button('note','Add or edit note');
  palette.querySelector('[data-et=trash]').disabled=!h;
  palette.onpointerdown=e=>e.preventDefault();
  palette.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const {color,et}=b.dataset;
   if(color)saveMark({color:h?.color===color&&!h.box?'none':color});
   else if(et==='note')saveMark({edit:true});
   else if(et==='underline')saveMark({line:!h?.line});
   else if(et==='trash')saveMark({remove:true})
  };
  portal.append(palette);positionPalette()
 }
 // When highlights overlap, keep the unselected parts of older marks.
 function subtract(ranges,cuts){
  for(const cut of cuts)ranges=ranges.flatMap(r=>{
   if(r.i!==cut.i||cut.b<=r.a||r.b<=cut.a)return [r];
   const keep=[];
   if(cut.a>r.a)keep.push({...r,b:cut.a,text:r.text.slice(0,cut.a-r.a)});
   if(cut.b<r.b)keep.push({...r,a:cut.b,text:r.text.slice(cut.b-r.a)});
   return keep
  });
  return ranges
 }
 function saveMark({color,line,edit,remove}){
  let {index,ranges}=selection;
  const marks=context.notes.marks;
  window.getSelection()?.removeAllRanges();dismissSelection();
  if(index===-1){
   for(const previous of marks)if(previous.ranges&&previous.note)ranges=subtract(ranges,previous.ranges);
   if(!ranges.length)return openPanel('notes');
   for(let i=marks.length-1;i>=0;i--){
    if(!marks[i].ranges)continue;
    marks[i].ranges=subtract(marks[i].ranges,ranges);
    if(!marks[i].ranges.length)marks.splice(i,1)
   }
   index=marks.push({ranges,color:line?'none':'yellow',line:false,note:''})-1
  }
  const h=marks[index];if(!h)return;
  if(color)h.color=color;
  if(line!==undefined)h.line=line;
  if(remove||!edit&&h.color==='none'&&!h.line&&!h.note)marks.splice(index,1);
  save();restore();
  if(edit){
   const panel=openPanel('notes',false);
   focus(panel.querySelector('[data-index="'+index+'"] textarea'));
   panel.querySelector('[data-index="'+index+'"]')?.scrollIntoView({block:'nearest'})
  }else if(active==='notes')renderNotes()
 }
 function renderNotes(){
  const body=panels.notes.querySelector('.et-body');
  body.innerHTML='<label>Question notes<textarea class="et-question-note" maxlength="4000" rows="3" placeholder="Write a note for this question."></textarea></label>'+
   '<p>Select words in the question to highlight, underline or annotate them.</p>';
  const note=body.querySelector('textarea');
  note.value=context.notes.note;
  note.oninput=()=>{context.notes.note=note.value;save()};
  if(pictures().length){
   const draw=el('button','et-draw');draw.type='button';
   draw.innerHTML=icon('draw')+'Highlight an image';
   draw.onclick=beginDrawing;body.append(draw)
  }
  context.notes.marks.forEach((h,index)=>{
   const card=el('article','et-card');
   card.dataset.index=index;
   card.innerHTML='<div><button class="et-quote" title="Go to highlight"><span></span></button>'+button('trash','Remove annotation')+'</div>'+
     '<textarea aria-label="Note on highlight" rows="2" maxlength="4000" placeholder="Add a note"></textarea>';
   const quote=card.querySelector('.et-quote'),span=quote.querySelector('span');
   span.dataset.color=h.color;span.dataset.line=h.line;
   span.textContent=h.box?'Image '+(h.box.i+1):h.ranges.map(r=>r.text).join(' ').slice(0,320);
   quote.onclick=()=>{
    const mark=context.content.querySelector('[data-et-mark="'+index+'"]');
    if(!mark)return;
    closePanel();mark.scrollIntoView({block:'center',inline:'nearest'});
    showPalette({index})
   };
   const textarea=card.querySelector('textarea');
   textarea.value=h.note;
   textarea.oninput=()=>{
    h.note=textarea.value;save();
    for(const m of context.content.querySelectorAll('[data-et-mark="'+index+'"]'))m.title=h.note||'Edit annotation'
   };
   const trash=card.querySelector('[data-et=trash]');
   trash.onclick=()=>{
    if(h.note&&!card.querySelector('.et-confirm')){
     const confirm=el('div','et-confirm');confirm.innerHTML='Delete note and highlight?<button>Cancel</button><button>Delete</button>';
     card.append(confirm);confirm.firstElementChild.onclick=()=>{confirm.remove();focus(trash)};
     confirm.lastElementChild.onclick=()=>{selection={index};saveMark({remove:true})};
     focus(confirm.firstElementChild)
    }else if(!h.note){selection={index};saveMark({remove:true})}
   };
   body.append(card)
  });
  const status=el('p','');status.textContent=context.warned?'Storage unavailable. Keep this tab open.':'Notes save automatically in this browser.';
  body.append(status)
 }
 function finishDrawing(){
  if(!highlightMode)return;
  context.content.classList.remove('et-drawing');highlightMode.remove();highlightMode=false
 }
 function beginDrawing(){
  closePanel();dismissSelection();
  highlightMode=el('div','et-message');
  highlightMode.innerHTML='Drag across part of an image to highlight it. <button type="button">Cancel</button>';
  highlightMode.querySelector('button').onclick=finishDrawing;
  context.content.classList.add('et-drawing');portal.append(highlightMode)
 }
 function drawBox(e,figure){
  const rect=figure.getBoundingClientRect();
  const startX=clamp((e.clientX-rect.left)/rect.width,0,1),startY=clamp((e.clientY-rect.top)/rect.height,0,1);
  const box={i:pictures().indexOf(figure),x:startX,y:startY,w:0,h:0};
  const ghost=el('span','et-ink');ghost.dataset.color='yellow';figure.append(ghost);
  const mounted=context;
  drag(e,figure,(x,y)=>{
   const endX=clamp((x-rect.left)/rect.width,0,1),endY=clamp((y-rect.top)/rect.height,0,1);
   box.x=Math.min(startX,endX);box.y=Math.min(startY,endY);
   box.w=Math.abs(endX-startX);box.h=Math.abs(endY-startY);positionBox(ghost,box)
  },()=>{
   ghost.remove();if(mounted.signal.aborted||!highlightMode)return;
   if(box.w*rect.width<5||box.h*rect.height<5)return;
   const index=context.notes.marks.push({box,color:'yellow',note:''})-1;
   finishDrawing();save();restore();showPalette({index})
  })
 }
 function setupAnnotations(){
  const {content,signal}=context;
  // Some local imports supply one or more image regions instead of text.
  for(const img of content.querySelectorAll('img.mx-scan')){
   if(img.closest(pictureSelector))continue;
   const box=el('span','et-annotatable');
   img.before(box);box.append(img)
  }
  restore();
  // Reapply answer highlights when the eliminator refreshes just the choices.
  context.observer=new MutationObserver(records=>{
   if(records.some(record=>Array.from(record.addedNodes).some(n=>n.nodeType===1&&
    (n.matches('.pt-reading,.pt-picks')||n.querySelector('.pt-reading')))))restore()
  });
  context.observer.observe(content,{childList:true,subtree:true});
  let held=false,annotationGesture=false,firstClick;
  function check(){
   if(held||highlightMode||signal.aborted||palette?.contains(document.activeElement))return;
   const target=textSelection();
   if(target)showPalette(target);else if(selection?.range)dismissSelection()
  }
  document.addEventListener('selectionchange',check,{signal});
  document.addEventListener('pointerdown',e=>{
   annotationGesture=false;
   if(e.target.closest('.et-palette,[data-exam-tool=notes]'))return;
   dismissSelection();held=content.contains(e.target);
   const figure=e.target.closest(pictureSelector);
   if(held&&highlightMode&&figure&&e.button===0){
    annotationGesture=true;
    drawBox(e,figure)
   }
  },{signal,capture:true});
  document.addEventListener('pointerup',()=>{
   if(!held)return;
   const sel=window.getSelection();
   if(sel&&!sel.isCollapsed&&content.contains(sel.anchorNode))annotationGesture=true;
   held=false;requestAnimationFrame(check)
  },{capture:true,signal});
  document.addEventListener('pointercancel',()=>{held=false},{signal});
  content.addEventListener('click',e=>{
   const option=e.target.closest('[data-option]');
   // Keyboard activation and restoring an earlier answer do not select text.
   if(!e.detail&&!highlightMode&&e.target.matches('[data-option],[data-strike]'))return;
   // A drag can generate a click on the answer button after pointer capture
   // ends and drawing mode closes. Never turn that gesture into an answer.
   const target=e.target.closest('[data-et-mark]');
   if(annotationGesture||highlightMode||target||textSelection()){
    e.preventDefault();e.stopImmediatePropagation();
    // On a double-click the browser selects the word only after the first
    // click already changed the answer. Restore it through the exam controls.
    if(e.detail===2&&option&&option===firstClick?.option&&textSelection()){
     (firstClick.answer||option).click();
     firstClick.strike?.click()
    }
    firstClick=null;
    if(target&&!annotationGesture&&!highlightMode&&window.getSelection()?.isCollapsed)showPalette({index:Number(target.dataset.etMark)})
   }else{
    firstClick=e.detail===1&&option?{
     option,answer:content.querySelector('[data-option][aria-checked=true]'),
     strike:option.parentNode.querySelector('[data-strike][aria-pressed=true]')
    }:null
   }
  },{capture:true,signal});
  document.addEventListener('scroll',positionPalette,{capture:true,signal,passive:true})
 }
 return {mount,unmount,isOpen,toggle}
})();

// Timed, hybrid AP Physics 1 simulation. A section's deadline, not a ticking
// counter, is authoritative even across reloads and background tab throttling.
const mockExam=(()=>{
 const tr=trLevel, P=practiceUI.exam, bank=new Map(PRACTICE.map(q=>[q.id,q]));
 const liveKey='wlsa-physics.mock.active.v1', historyKey='wlsa-physics.mock.results.v1';
 const labels=['Section I: Multiple Choice','Section II: Free Response'];
 const types=['Mathematical Routines','Translation Between Representations','Experimental Design and Analysis','Qualitative/Quantitative Translation'];
 const durations=[85,95], weights=[10,12,10,8], gap=10*60*1000;
 const sections=['mcq','frq'];
 const formatDate=ts=>new Date(ts).toLocaleString(isEnglish?'en-US':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clock=ms=>{const n=Math.max(0,Math.ceil(ms/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
 let forms=[...mockForms], storageOK=true, interval, mounted=false, review=null;
 let demo=null, stored=null, initialHelp=false;
 let selected='A', mode='both',strict=true, a, log, inTest=false, navOpen=false;
 function read(k,fallback){
  try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}
 }
 function write(k,val){
  try{localStorage.setItem(k,JSON.stringify(val))}
  catch{if(storageOK){storageOK=false;flash(tr('Storage unavailable. Keep this page open.','浏览器无法保存，请保持页面打开。'))}}
 }
 a=read(liveKey,null);log=read(historyKey,[]);
 const persist=()=>{if(!a?.preview)write(liveKey,a)};
 const grading=()=>!!review;
 const testing=()=>inTest;
 const title=f=>f.id==='Mix'?tr('Unit bank · Random','单元题库 · 随机组卷'):f.local?tr('Unit bank','分单元题库')+' '+f.id:tr('Form ','模拟卷 ')+f.id;
 const uses=(s,i)=>s.mode==='both'||s.mode===sections[i];
 const local=q=>q?.local===true;
 function addLibrary(){
  // The optional unit index is provided only by a library-enabled server or
  // a packaged deployment. The standalone edition works without this script.
  const library=window.AP1_UNIT_BANK||window.AP1_LOCAL;
  if(!Array.isArray(library?.items))return;
  for(const q of library.items){
   if(!/^[\w-]+$/.test(q.id)||bank.has(q.id))continue;
   bank.set(q.id,{...q,local:true,choices:q.kind==='MCQ'?'ABCD':'',ref:String(q.unit)});
  }
  for(const form of library.forms||[]){
   if(!/^[A-Z]\d?$/.test(form.id)||form.mcq.length!==42||form.frq.length!==4)continue;
   if(form.mcq.every(k=>bank.get(k)?.kind==='MCQ')&&form.frq.every(k=>bank.get(k)?.kind==='FRQ'))forms.push({...form,local:true})
  }
 }
 addLibrary();
 // Keep the IDs in an attempt, so even a random paper survives a reload.
 function mixedForm(){
  const pool=[...bank.values()].filter(local), used=new Set(),units=new Set();
  const draw=(list,n)=>{
   const picked=[];
   while(list.length&&picked.length<n){
    const [q]=list.splice(Math.floor(Math.random()*list.length),1);
    if(used.has(q.fingerprint))continue;
    used.add(q.fingerprint);picked.push(q.id)
   }
   return picked
  };
  const mcq=[5,8,8,5,5,3,3,5].flatMap((n,i)=>draw(pool.filter(q=>q.kind==='MCQ'&&q.unit===i+1),n));
  for(let i=mcq.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[mcq[i],mcq[j]]=[mcq[j],mcq[i]]
  }
  const frq=['MR','TBR','ED','QQT'].map((type,i)=>{
   const [id]=draw(pool.filter(q=>q.kind==='FRQ'&&q.type===type&&q.points===weights[i]&&!units.has(q.unit)),1);
   units.add(bank.get(id)?.unit);return id
  });
  return {id:'Mix',mcq,frq,local:true}
 }
 if(forms.some(f=>f.local))forms.push({id:'Mix',local:true});

 const ready=s=>[...s.mcq,...s.frq].every(e=>bank.has(e.id));
 const items=()=>a[sections[a.section]];
 const current=()=>items()[a.index];
 const left=()=>a.preview?0:a.paused??Math.max(0,a.until-Date.now());
 function jump(hash){
  history.replaceState(null,'','#mock'+hash);render()
 }
 function initSection(section){
  a.section=section;a.stage='question';a.index=0;a.hidden=false;a.alerted=false;
  a.until=Date.now()+durations[section]*60000;delete a.paused;
  persist()
 }
 function preview(){
  if(!demo){
   const make=id=>({id,answer:'',flag:false,removed:[],elimination:true});
   demo={id:'Sample',preview:true,name:guest.trim()||'Student',uid:'preview',section:0,index:0,mode:'both',stage:'question',
    mcq:['WE-18','WP-1','GR-06','WD-30','WK-11','WS-6','APB-08','WP-38','WP-21','WK-73','APB-07','GR-08','WD-9','APB-12','APB-09'].map(make),
    frq:mockForms[0].frq.map(make),strict:false,until:Infinity};
  }
  if(!a?.preview)stored=a;
  a=demo;
 }
 function start(){
  const f=selected==='Mix'?mixedForm():forms.find(x=>x.id===selected);if(!f||a)return;
  if(f.mcq.length!==42||f.frq.some(k=>!k))return flash(tr('Choose a fixed form.','请改选固定试卷。'));
  const entries=ids=>ids.map(id=>({id,answer:'',flag:false,removed:[],elimination:true}));
  a={id:f.id,uid:Date.now().toString(36),local:!!f.local,at:Date.now(),mode,strict,mcq:entries(f.mcq),frq:entries(f.frq),name:($('#exam-name')?.value.trim()||'Student').slice(0,42)};
  initSection(mode==='frq'?1:0);initialHelp=true;
  if(location.hash==='#mock/exam')redraw();else location.hash='mock/exam'
 }
 function finish(at){
  a.finished=at;a.stage='results';
  for(const e of a.mcq)e.correct=e.answer===bank.get(e.id)?.key;
  const id=a.uid;
  log=[a,...log.filter(x=>x.uid!==id)].slice(0,30);
  write(historyKey,log);a=null;persist();
  return id
 }
 function endSection(at=Date.now()){
  if(a.section===0&&a.mode==='both'){
   a.stage='break';a.until=at+gap;a.hidden=false;delete a.paused;persist();return ''
  }
  return finish(at)
 }
 // Breaking out of a tab never buys extra time. Section II waits until
 // "Resume Testing", as it does after the scheduled break on test day.
 function reconcile(){
  if(!a||a.preview||!ready(a)||a.paused!=null||a.until>Date.now())return '';
  if(a.stage==='break'||a.stage==='ready'){
   if(a.stage!=='ready'){a.stage='ready';persist()}
   return ''
  }
  const id=endSection(a.until);if(!id&&a.until<=Date.now()){a.stage='ready';persist()}
  return id
 }
 const score=s=>s.mcq.filter(x=>x.correct).length;
 const total=s=>{
  if(!uses(s,1))return score(s)+' / 42';
  if(s.frq.some(e=>e.points==null))return tr('FRQ self-check','FRQ 待自评');
  const earned=s.frq.reduce((sum,e)=>sum+e.points,0);
  return s.mode==='both'?Math.round(50*(score(s)/42+earned/40)*10)/10+'%':earned+' / 40'
 };
 function historyList(){
  if(!log.length)return '';
  return `<h2 class="mock-sub">${tr('Past attempts','模考记录')}</h2><div class="mx-history">${log.map(s=>`<a href="#mock/results/${escape(s.uid)}"><strong>${escape(title(s))}</strong><span>${s.mode==='both'?tr('Full exam','全卷'):s.mode.toUpperCase()}</span><time>${formatDate(s.finished)}</time><b>${total(s)}</b>${ic('ChevronRight',16)}</a>`).join('')}</div>`
 }
 function hub(){
  const f=forms.find(x=>x.id===selected)||forms[0];
  const modes=[['both',tr('Full exam','完整模考')],['mcq',tr('Multiple choice','只做选择题')],['frq',tr('Free response','只做简答题')]];
  const minutes=mode==='both'?180:mode==='mcq'?85:95;
  const resume=a&&ready(a);
  const status=a&&(a.stage==='break'||a.stage==='ready'?tr('Break','中场休息'):labels[a.section]+' · '+(a.index+1)+' / '+items().length);
  return `<div class="mock-hub">
    <div class="course-title"><h1>${tr('Mock exam','模拟考试')}</h1><a href="#guide">${tr('Exam guide','考试指南')+' 2027'}${ic('ChevronRight',17)}</a></div>
    ${a?`<section class="mx-config"><h2>${escape(title(a))}</h2><p>${status}</p><p>${!resume?tr('Reopen the version with the same question bank to continue.','请在含有这套题库的版本中继续。'):a.paused!=null?tr('Paused','已暂停'):a.stage==='ready'?tr('Ready for Section II','可以开始第二部分'):tr('Time remaining','剩余时间')+' <b data-mx-time>'+clock(left())+'</b>'}</p><div class="mx-launch">${resume?`<a class="course-btn" href="#mock/exam">${tr('Resume','继续考试')}${campus.arrow}</a>`:''}<button class="mx-plain" data-mx="discard">${tr('Discard attempt','放弃本次')}</button></div></section>`:`<section class="mx-config">
     <div class="mx-pick"><div class="mx-modes">${modes.map(([k,v])=>`<button data-mx="mode" data-value="${k}" aria-pressed="${mode===k}">${v}</button>`).join('')}</div>
      <label class="mx-select">${tr('Test','试卷')}<select id="exam-form">${forms.map(x=>`<option value="${x.id}" ${x===f?'selected':''}>${title(x)}</option>`).join('')}</select></label></div>
     <div class="mx-config-body">
      <div class="mx-schedule">
       <h2>AP Physics 1 <span>${minutes} ${tr('min','分钟')}</span></h2>
       ${mode!=='frq'?`<div class="mx-part"><b>I</b><div><strong>${tr('Multiple choice','选择题')}</strong><small>${tr('42 questions · Answer on screen','42 道单选题 · 屏幕作答')}</small></div><span>85 min</span></div>`:''}
       ${mode==='both'?`<div class="mx-gap"><i></i>${tr('Break','中场休息')}<span>10 min</span></div>`:''}
       ${mode!=='mcq'?`<div class="mx-part"><b>II</b><div><strong>${tr('Free response','简答题')}</strong><small>${tr('4 questions · Write on paper','4 道大题 · 屏幕读题，纸笔作答')}</small></div><span>95 min</span></div>`:''}
       ${mode!=='mcq'?`<button class="mx-print" data-mx="booklet">${ic('Printer',16)}${tr('Print answer booklet','打印答题纸')}</button>`:''}
      </div>
      <div class="mx-settings">
       <label>${tr('Name on screen','屏幕显示名')}<input id="exam-name" maxlength="42" placeholder="Student" autocomplete="off" value="${escape(guest)}"></label>
       <label class="mx-toggle"><input type="checkbox" id="exam-strict" ${strict?'checked':''}>${tr('Exam timing','正式计时')}</label>
       <small id="timing-hint">${timingHint()}</small>
       <button data-mx="start" class="course-btn">${tr('Start exam','开始考试')}${campus.arrow}</button>
       <a class="mx-try" href="#mock/preview">${ic('Play',14)}${tr('Test preview · 15 questions','界面预览 · 15 题不限时')}</a>
      </div></div>
    </section>
    <p class="mx-source">${f.local?tr('Unit bank · Unofficial practice.','单元题库组卷，非官方整卷。'):tr('Workbook questions and supplemental items · Unofficial practice.','历年题与补充题混编，非官方整卷。')} ${tr('Saved in this browser.','记录仅保存在当前浏览器。')}</p>`}
    ${historyList()}
   </div>`
 }
 let guest='';
 function timingHint(){
  return strict?tr('Auto-submit when time ends. No pause or early finish.','到时自动交卷，不能暂停或提前交卷。'):tr('You can pause, skip the break and finish early.','可暂停、提前交卷和跳过休息。')
 }
 function top(){
  const tool=(name,label)=>`<button type="button" data-exam-tool="${name}" aria-expanded="false" aria-label="${label}">${P.icons[name]}<span>${label}</span></button>`;
  return `<div class="pt-top">
    <div class="pt-section-info"><h1>Section ${a.section?'II':'I'}</h1>
     <button data-mx="directions" class="csa-directions-trigger" aria-expanded="false">Directions${P.caret}</button></div>
    <div class="pt-clock"><span role="timer" data-mx-time>${clock(left())}</span><button data-mx="hide">Hide</button></div>
    <div class="pt-battery" aria-hidden="true"></div>
    <div class="pt-tools">${tool('notes','Highlights & Notes')}${tool('calculator','Calculator')}${tool('reference','Reference')}
     <div class="bb-more"><button class="bb-more-trigger" data-mx="more" aria-label="More" aria-expanded="false">${P.icons.more}<span>More</span></button></div>
    </div>
   </div>`
 }
 function legend(popup){
  return `<div class="bb-legend">${popup?'<span>'+P.pin(19)+'Current</span>':''}<span><i class="bb-legend-unanswered"></i>${a.section?'Not viewed':'Unanswered'}</span><span><i class="bb-legend-flag"></i>For Review</span></div>`
 }
 function grid(popup=false){
  const html=items().map((e,i)=>{
   const here=popup&&i===a.index,answered=a.section?e.seen:!!e.answer;
   const caption=a.section?answered?'viewed':'not viewed':answered?'answered':'unanswered';
   return `<button class="bb-square ${answered?'is-answered':'is-unanswered'}${here?' is-current':''}${e.flag?' is-marked':''}" data-mx="go" data-value="${i}" aria-label="Question ${i+1}, ${caption}${e.flag?', marked for review':''}" ${here?'aria-current="step"':''}>${here?P.pin(18):''}<span class="bb-square-number">${i+1}</span>${e.flag?'<span class="bb-corner-flag"></span>':''}</button>`
  }).join('');
  return '<div class="bb-question-grid">'+html+'</div>'
 }
 function bottom(check=false){
  const p=a.index+1+' of '+items().length;
  return `<div class="pt-bottom ${check?'pt-check-footer':''}"><span class="pt-exit">${escape(a.name)}</span>
   ${check?'':`<div class="pt-nav-anchor"><button class="pt-navigator bb-nav-toggle" aria-haspopup="dialog" aria-expanded="false" data-mx="nav">
    <svg viewBox="5 5 14 14" class="bb-nav-toggle-arrow" width="16" height="16" aria-hidden="true"><path d="m6 14 6-6 6 6-1.5 1.5-4.5-4.4-4.5 4.4z"/></svg>
    <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${p}</span></span></span></button></div>`}
   <div class="pt-actions">${a.index||check?'<button class="btn blue" data-mx="back">Back</button>':''}
    ${check?a.preview?'<button class="btn blue" data-mx="advance">'+(a.section?'End Preview':'Next')+'</button>':a.strict?'<button class="btn blue" data-mx="go" data-value="0">Review</button>':'<button class="btn blue" data-mx="submit">Submit</button>':'<button class="btn blue" data-mx="next">Next</button>'}
   </div></div>`
 }
 function check(){
  return `<section class="bb-section-review">
   <div class="bb-review-intro"><h1>Check Your Work</h1><p>Select a question number to review your work.${a.strict?' This section ends when time runs out.':''}</p></div>
   <div class="bb-review-card"><div class="bb-review-card-header"><h2>Section ${a.section?"II":"I"} Questions</h2>${legend(false)}</div><div class="bb-review-grid">${grid()}</div></div>
  </section>`
 }
 function scans(paths,desc){
  return (paths||[]).map((src,i)=>`<img class="mx-scan" src="/local-exam-library/${src.split('/').map(encodeURIComponent).join('/')}" alt="${desc} · ${i+1}">`).join('')
 }
 function contextOf(q){
  if(!local(q))return P.reading(q,'context');
  if(!q.sharedCount)return '';
  const material=scans(q.stem.slice(0,q.sharedCount),'Source material');
  const width=Math.max(205,Number(q.diagramWidth)||640);
  return '<div class="pt-reading">'+P.figure(material,q.diagram?'style="--size:'+width+'px;--aspect:1"':'')+'</div>'
 }
 function stem(q){
  return local(q)?'<div class="pt-reading mx-scans">'+scans(q.stem.slice(q.sharedCount||0),'Question')+'</div>':P.reading(q,'stem')+P.workbookNote(q)
 }
 function choices(q,e,graded){
  if(!local(q))return P.choices(q,{...e,graded});
  return `<div class="pt-picks"><div class="pt-options-row" role="radiogroup" aria-label="Select one answer">${[...q.choices].map(k=>{
   const out=e.removed.includes(k)&&!graded;
   return `<div class="pt-choice ${out?'pt-removed':''}"><button data-option="${k}" role="radio" aria-checked="${e.answer===k}" ${graded?'disabled':''} class="${graded?(q.key===k?'right':e.answer===k?'wrong':''):''}"><span class="pt-letter">${k}</span><span class="pt-reading">${scans(q.options[k],k)}</span></button>
    ${e.elimination&&!graded?`<button data-strike="${k}" aria-pressed="${out}" aria-label="${out?'Restore':'Eliminate'} option ${k}">${out?'Undo':'<span>'+k+'</span>'}</button>`:''}</div>`
  }).join('')}</div></div>`
 }

 function question(){
  const e=current(),q=bank.get(e.id),free=a.section===1;
  if(!e.seen){e.seen=true;persist()}
  const context=contextOf(q);
  const zoomScan=local(q)?'<button data-mx="scan" class="mx-zoom-scan" aria-label="Enlarge question" title="Enlarge question">'+ic('Search',17)+'</button>':'';
  const mark=`<button data-mx="flag" class="pt-star" aria-pressed="${e.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>Mark for Review</span></button>`;
  return `<div class="pt-grid ${context?'':'pt-single'} ${free?'mx-free':''}">
    ${context?`<div class="pt-doc" role="region" tabindex="0" aria-label="Question information"><article class="pt-sheet">${context}</article></div>
     <div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`:''}
    <div class="pt-controls" role="region" tabindex="0" aria-label="Question ${a.index+1}">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}${zoomScan}
       ${free?'':`<button class="pt-eliminate" data-mx="eliminate" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${e.elimination}"><span>ABC</span></button>`}
      </div>
      ${free?'<p class="mx-paper">Write your response to question '+(a.index+1)+' in your free-response booklet.</p>':''}
      <div class="pt-prompt pt-sheet">${stem(q)}</div>${free?'':choices(q,e,false)}
     </div>
    </div>
   </div>`
 }
 function exam(){
  if(a.stage==='break'||a.stage==='ready')return `<div class="pt-work mx-break" lang="en"><section><h1>Take a Break</h1>
    <p>Remaining Break Time</p><b data-mx-time>${clock(left())}</b>
    <p>Section I is complete. Have your free-response booklet and calculator ready for Section II.</p>
    <button class="btn" data-mx="resume" ${a.stage==='break'&&a.strict?'disabled':''}>${a.stage==='break'&&!a.strict?'Skip Break':'Resume Testing'}</button>
    </section><div>${escape(a.name)}</div></div>`;
  if(a.paused!=null)return `<div class="pt-work mx-break" lang="en"><section><h1>Test Paused</h1><p>${labels[a.section]}</p><b>${clock(left())}</b><button class="btn" data-mx="resume">Resume Testing</button></section></div>`;
  return `<div class="pt-work mx-work" lang="en">${top()}<div class="mx-preview">${a.preview?'THIS IS A TEST PREVIEW':'THIS IS A MOCK EXAM'}</div>${a.stage==='check'?check():question()}${bottom(a.stage==='check')}<div id="exam-tool-host"></div></div>`
 }
 function results(s){
  if(!ready(s))return `<div class="mock-hub"><a href="#mock">← ${tr('Mock exam','模拟考试')}</a><p>${tr('Reopen the version with the same bank to review.','请在含有这套题库的版本中复盘。')}</p></div>`;
  const mc=uses(s,0),fr=uses(s,1),earned=s.frq.reduce((sum,e)=>sum+(e.points||0),0);
  return `<div class="mock-hub">
   <div class="course-title"><h1>${tr('Exam results','模考结果')}</h1><a href="#mock">${tr('All exams','全部模考')+' →'}</a></div>
   <section class="mx-outcome"><div><h2>${escape(title(s))}</h2><small>${formatDate(s.finished)}</small></div>
    ${mc?`<div>MCQ <b>${score(s)} / 42</b></div>`:''}
    ${fr?`<div>FRQ <b>${s.frq.some(e=>e.points==null)?s.frq.filter(e=>e.points!=null).length+' / 4 '+tr('checked','已自评'):earned+' / 40'}</b></div>`:''}
    ${mc&&fr?`<div>${tr('Weighted score','加权成绩')}<b>${total(s)}</b></div>`:''}
   </section>
   ${sections.map((k,i)=>!uses(s,i)?'':`<section class="mx-out-grid"><h2>${labels[i]}</h2>
    <div class="mx-stats">${i?tr('Compare your paper with the guide and record your points.','请对照评分说明，给纸上答案打分。'):tr('Correct','答对')+' '+score(s)+'　'+tr('Incorrect','答错')+' '+s.mcq.filter(e=>!e.correct&&e.answer).length+'　'+tr('Skipped','未答')+' '+s.mcq.filter(e=>!e.answer).length}</div>
    <div class="mx-tiles ${k}">${s[k].map((e,j)=>`<a href="#mock/review/${s.uid}/${i}/${j}" class="${i?'mx-fr-tile':e.correct?'good':e.answer?'miss':''}" aria-label="${i?types[j]:'Question '+(j+1)+(!e.answer?', skipped':e.correct?', correct':', incorrect')}">${j+1}${i?`<span>${types[j]}</span><strong>${e.points??'—'} / ${weights[j]}</strong>`:''}${e.flag?'<i class="bb-corner-flag"></i>':''}</a>`).join('')}</div></section>`).join('')}
   <div class="mx-launch">${mc&&score(s)<42?`<a class="course-btn" href="#mock/review/${s.uid}/0/${s.mcq.findIndex(e=>!e.correct)}">${tr('Review mistakes','查看错题')}${campus.arrow}</a>`:''}
   <a class="course-btn secondary" href="#mock">${tr('Another exam','再做一套')}</a></div>
   ${mc&&fr?`<p class="mx-source">${tr('Practice score only. MCQ and FRQ each count for 50%.','选择题和简答题各占 50%，仅供练习参考。')}</p>`:''}
   </div>`
 }
 function source(q){
  if(local(q))return escape(q.source)+' · Q'+Number(q.number)+' · p. '+Number(q.page);
  if(q.src==='wb')return 'Practice Book · '+escape(q.label||'p. '+q.page)+' · '+q.id;
  return escape(practiceUI.sourceName(q))+' · '+q.id
 }
 function reviewItem(s,i,j){
  review={s,i,j};
  const e=s[sections[i]][j],q=bank.get(e.id),note=mockReviewNotes[q.id];
  const link=n=>'#mock/review/'+s.uid+'/'+i+'/'+n;
  const guide=local(q)?scans(q.guide,'Scoring guide'):P.explanation(q,e);
  return `<div class="mx-review" lang="en">
   <div class="mx-crumb"><a href="#mock/results/${s.uid}">← Results</a> / ${labels[i]} / Question ${j+1}</div>
   <div class="mx-reading">
    <article class="pt-sheet">${contextOf(q)}${stem(q)}${i?'':choices(q,e,true)}</article>
    <section class="mx-guidance">
     ${i?`<h2>${types[j]}</h2><label>Your points <select id="mx-marks"><option value="">—</option>${Array.from({length:weights[j]+1},(_,n)=>`<option ${e.points===n?'selected':''}>${n}</option>`).join('')}</select> / ${weights[j]}</label>`:`<h2>${e.answer?e.correct?'Correct':'Incorrect':'Unanswered'}</h2><p>Your answer <b>${escape(e.answer||'—')}</b>　 Correct answer <b>${q.key}</b></p>`}
     <div class="mx-meta">${source(q)}</div>${local(q)?'<button class="course-btn secondary" data-mx="scan">Enlarge scan</button>':''}
     ${note?`<p class="mx-explanation">${escape(note)}</p><details><summary>${i?'Original scoring guide':'Workbook solution · option labels may differ'}</summary>${guide}</details>`:guide}
     ${i?'<small>Use the mock point scale. The source guide may use different totals.</small>':''}
    </section>
   </div><div class="mx-launch">${j?`<a class="course-btn secondary" href="${link(j-1)}">Back</a>`:''}<a class="course-btn" href="${j<s[sections[i]].length-1?link(j+1):'#mock/results/'+s.uid}">${j<s[sections[i]].length-1?'Next':'Results'}${campus.arrow}</a></div></div>`
 }
 function view(){
  const ended=reconcile();
  if(route[1]==='preview')preview();
  if(ended&&route[1]==='exam'){route=['mock','results',ended];history.replaceState(null,'','#'+route.join('/'))}
  inTest=['exam','preview'].includes(route[1])&&!!a&&ready(a);
  if(inTest)return exam();
  const s=log.find(x=>x.uid===route[2]);
  if(s&&route[1]==='results')return results(s);
  if(s&&route[1]==='review'){
   const i=+route[3],j=+route[4];
   if(ready(s)&&sections[i]&&uses(s,i)&&s[sections[i]][j]&&Number.isInteger(j))return reviewItem(s,i,j);
   return results(s)
  }
  return hub()
 }
 function redraw(){render(true)}
 function toolStatus(){
  $$('[data-exam-tool]').forEach(node=>node.setAttribute('aria-expanded',String(examTools.isOpen(node.dataset.examTool))))
 }
 function mount(){
  if(!document.body||!a||!ready(a))return;
  if(inTest&&$('.mx-work')){
   const host=$('#exam-tool-host');
   P.showBattery();
   examTools.mount({key:a.uid+'-'+a.section+'-'+a.index,session:a.uid,content:$('.mx-work .pt-grid')||$('.bb-section-review'),host,onChange:toolStatus});
   mounted=true;toolStatus();
   if(initialHelp){initialHelp=false;togglePop('directions')}
  }
  if(!review&&$('[data-mx-time]')){
   updateClock();interval=window.setInterval(tick,300)
  }
 }
 function unmount(){
  if(interval){window.clearInterval(interval);interval=null}
  if(mounted){examTools.unmount();mounted=false}
  if(a?.preview&&(page!=='mock'||route[1]!=='preview')){a=stored;stored=null}
  inTest=false;review=null;navOpen=false
 }
 function updateClock(){
  const node=$('[data-mx-time]');if(!node||!a)return;
  const ms=left(),urgent=!a.preview&&ms<=300000&&a.stage!=='break',hide=a.hidden&&!urgent&&inTest;
  const text=hide?'—:——':clock(ms);
  if(node.textContent!==text)node.textContent=text;
  const b=$('[data-mx="hide"]');
  if(b){
   node.classList.toggle('mx-warn',urgent);
   b.disabled=urgent;b.hidden=urgent;b.textContent=hide?'Show':'Hide';b.setAttribute('aria-pressed',String(hide));
   if(urgent&&!a.alerted){a.alerted=true;persist();flash('5 minutes remaining')}
  }
 }
 function tick(){
  if(!a)return;
  const before=a.stage,ended=reconcile();
  if(ended||before!==a.stage){
   if(ended)jump('/results/'+ended);else redraw();
   return
  }
  updateClock()
 }
 function setQuestion(i){
  if(!Number.isInteger(i)||i<0||i>=items().length)return;
  a.index=i;a.stage='question';persist();redraw();root.focus({preventScroll:true})
 }
 function goCheck(){a.stage='check';persist();redraw();$('.bb-review-intro h1')?.setAttribute('tabindex','-1');$('.bb-review-intro h1')?.focus()}
 function forward(){if(a.stage==='check'){if(a.preview)commands.advance();else if(!a.strict)ask('submit');return}if(a.index===items().length-1)goCheck();else setQuestion(a.index+1)}
 function back(){setQuestion(a.stage==='check'?a.index:a.index-1)}
 function closeMenus(){
  $$('.mx-pop').forEach(el=>el.remove());
  $$('[data-mx][aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
  navOpen=false
 }
 function togglePop(key){
  const b=$('[data-mx="'+key+'"]');if(!b)return;
  const opened=b.getAttribute('aria-expanded')==='true';closeMenus();if(opened)return;
  b.setAttribute('aria-expanded','true');
  let html;
  if(key==='nav'){
   navOpen=true;
   html=`<section class="mx-pop bb-nav-popover" role="dialog" aria-label="Question navigation"><div class="bb-nav-heading"><strong>Section ${a.section?"II":"I"} Questions</strong><button data-mx="closepop" aria-label="Close">${ic('X',22)}</button></div>
    ${legend(true)}${grid(true)}<button class="bb-go-review" data-mx="check">Go to Review Page</button></section>`
  }else if(key==='more'){
   html=`<div class="mx-pop mx-more" role="menu">
    <button data-exam-tool="line" role="menuitem">${examTools.isOpen('line')?'Hide ':''}Line Reader</button>
    <button data-mx="keys" role="menuitem">Keyboard Shortcuts</button>
    <button data-mx="full" role="menuitem">${document.fullscreenElement?'Exit Full Screen':'Full Screen'}</button>
    ${a.preview?'<button data-mx="endPreview" role="menuitem">Exit Preview</button>':(!a.strict?'<button data-mx="pause" role="menuitem">Pause Test</button>':'')+'<button data-mx="exit" role="menuitem">Save and Exit</button>'}</div>`
  }else{
   html=`<div class="mx-pop mx-directions" role="dialog" aria-label="Directions">
    <div><strong>${a.preview?'This untimed preview lets you explore the controls. It contains fewer questions than a full exam.':'This is a timed AP Physics 1 practice exam. Your responses are saved on this device.'}</strong>
    <h2>Physics 1</h2><p>${a.section?'Section II contains four free-response questions. Write all answers in your paper booklet. Show your reasoning and include units when appropriate.':'In the 2027 format, Section I has 42 multiple-choice questions and lasts 85 minutes. Choose the best of four answers for each question.'}</p>
    <p>Unless stated otherwise, you may use <i>g</i> = 10 m/s² in your calculations.</p>
    <p>You may use a calculator, a ruler and a straightedge. Select Reference to open the physics equations.</p>
    <p>You can revisit any question in this section.${a.preview?'':' At five minutes remaining, the clock will turn red. When the timer reaches zero, this section will close automatically.'}</p></div>
    <button class="btn" data-mx="closepop">Close</button></div>`
  }
  b.insertAdjacentHTML('afterend',html);
  const pop=b.nextElementSibling;pop.querySelector('[aria-current=step],button[role=menuitem],.btn')?.focus({preventScroll:true});
  if(navOpen)pop.querySelector('[aria-current=step]')?.scrollIntoView({block:'nearest'})
 }
 function modal(body){
  if(dlg.open)dlg.close();
  dlg.classList.add('exam-modal');
  dlg.setAttribute('aria-label','Mock exam');
  dlg.innerHTML=body;
  dlg.addEventListener('close',()=>{dlg.classList.remove('exam-modal');dlg.setAttribute('aria-label',searchLabel)},{once:true});
  dlg.showModal()
 }
 function ask(action){
  closeMenus();
  const miss=items().filter(x=>!x.answer).length;
  const [headline,desc,yes]={
   discard:[tr('Discard this attempt?','放弃本次考试？'),tr('Your answers for this attempt will be removed.','本次作答将清除，历史记录不受影响。'),tr('Discard','放弃本次')],
   exit:['Save and Exit?',a.strict?'The timer will keep running while you are away.':'The timer will pause until you resume.','Save and Exit'],
   submit:[a.section||a.mode!=='both'?'Submit your exam?':'Finish Section I?',(!a.section&&miss?'You have '+miss+' unanswered question'+(miss===1?'':'s')+'. ':'')+'You won’t be able to change your answers in this section.','Submit']
  }[action];
  modal(`<h2>${headline}</h2><p>${desc}</p><div><button class="btn quiet" data-mx="close">${action==='discard'?tr('Cancel','取消'):'Cancel'}</button><button class="btn blue" data-mx="confirm-${action}">${yes}</button></div>`)
 }
 function booklet(){
  const sheet=document.createElement('div');sheet.id='mx-book';
  sheet.innerHTML=types.map((type,i)=>`<section><h2>AP Physics 1 · ${escape(selected)}</h2><h3>Question ${i+1}　${type}　/ ${weights[i]} pt</h3><div></div></section>`).join('');
  document.body.append(sheet);
  window.addEventListener('afterprint',()=>sheet.remove(),{once:true});window.print()
 }
 function changeOption(letter,strike){
  if(a.stage!=='question'||a.section)return;
  const e=current(),q=bank.get(e.id);
  if(!q.choices.includes(letter))return;
  const removed=new Set(e.removed);
  if(strike){
   if(!e.elimination)return;
   if(removed.has(letter))removed.delete(letter);else{removed.add(letter);if(e.answer===letter)e.answer=''}
  }else{
   removed.delete(letter);e.answer=e.answer===letter?'':letter
  }
  e.removed=[...removed];persist();
  // Don't replace the reading nodes. They can contain highlights and selections.
  for(const option of $$('.mx-work [data-option]')){
   const k=option.dataset.option,off=removed.has(k);
   option.setAttribute('aria-checked',String(e.answer===k));option.parentNode.classList.toggle('pt-removed',off);
   const b=option.parentNode.querySelector('[data-strike]');
   if(b&&b.getAttribute('aria-pressed')!==String(off)){
    b.setAttribute('aria-pressed',String(off));b.setAttribute('aria-label',(off?'Restore':'Eliminate')+' option '+k);
    b.innerHTML=off?'Undo':'<span>'+k+'</span>'
   }
  }
 }
 function elimination(){
  if(a.section||a.stage!=='question')return;
  const e=current();e.elimination=!e.elimination;persist();
  const btn=$('[data-mx="eliminate"]');btn.setAttribute('aria-pressed',String(e.elimination));
  const template=document.createElement('template');
  template.innerHTML=choices(bank.get(e.id),e,false);
  for(const option of $$('.mx-work [data-option]')){
   option.parentNode.querySelector('[data-strike]')?.remove();
   if(e.elimination)option.after(template.content.querySelector('[data-strike="'+option.dataset.option+'"]'))
  }
 }
 function flag(){
  if(a.stage!=='question')return;
  const e=current();e.flag=!e.flag;persist();
  $('[data-mx="flag"]').setAttribute('aria-pressed',String(e.flag))
 }
 function hide(){if(a.preview||left()>300000){a.hidden=!a.hidden;persist();updateClock()}}
 function pause(){a.paused=left();persist()}
 function keys(){
  closeMenus();
  modal(`<h2>Keyboard Shortcuts</h2><dl>${Object.entries({'A – D':'Select answer','Ctrl + Alt + B / X':'Back / Next','Ctrl + Alt + G':'Question menu','Ctrl + Alt + V':'Mark for review','Ctrl + Alt + T':'Show / hide timer','Ctrl + Alt + O':'Answer elimination','Ctrl + Alt + 1–4':'Eliminate choice','Ctrl + Alt + C / R':'Calculator / Reference','Ctrl + H / L':'Notes / Line reader'}).map(([k,v])=>'<dt>'+v+'</dt><dd>'+k+'</dd>').join('')}</dl><div><button class="btn blue" data-mx="close">Close</button></div>`)
 }
 function scanView(){
  const entry=review?review.s[sections[review.i]][review.j]:current(),q=bank.get(entry.id);
  const choices=Object.entries(q.options).map(([letter,imgs])=>'<div class="scan-line"><b>'+letter+'</b><div>'+scans(imgs,letter)+'</div></div>').join('');
  modal('<div class="scan-view"><div>'+scans(q.stem,'Question')+choices+(review?scans(q.guide,'Scoring guide'):'')+'</div></div>'+
    '<div class="scan-actions"><button class="btn quiet" data-mx="smaller" aria-label="Zoom out">−</button><button class="btn quiet" data-mx="bigger" aria-label="Zoom in">+</button><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function resizeScan(factor){
  const inner=$('.scan-view>div');
  inner.style.width=Math.min(1500,Math.max(300,inner.offsetWidth*factor))+'px'
 }
 function zoom(button){
  const fig=button.closest('figure');if(!fig)return;
  const copy=fig.cloneNode(true);copy.querySelector('[data-act=zoom]')?.remove();
  modal('<div class="mx-large pt-sheet">'+copy.outerHTML+'</div><div><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function syncDeadline(){
  if(!a||a.preview||a.paused!=null||a.stage==='ready'||left()>0||!ready(a))return false;
  tick();return true
 }
 const commands={
  endPreview:()=>{demo=null;jump('')},
  advance:()=>{if(!a.preview)return;if(a.section)return commands.endPreview();a.section=1;a.index=0;a.stage='question';redraw()},
  scan:scanView,smaller:()=>resizeScan(.8),bigger:()=>resizeScan(1.25),
  mode:v=>{mode=v;redraw()},start,booklet,hide,flag,eliminate:elimination,go:v=>setQuestion(Number(v)),
  check:goCheck,next:forward,back,nav:()=>togglePop('nav'),more:()=>togglePop('more'),directions:()=>togglePop('directions'),
  closepop:()=>{const trigger=$('[data-mx][aria-expanded=true]');closeMenus();trigger?.focus()},
  close:()=>dlg.close(),discard:()=>ask('discard'),exit:()=>ask('exit'),submit:()=>ask('submit'),keys,
  'confirm-discard':()=>{a=null;persist();jump('')},
  'confirm-exit':()=>{if(!a.strict)pause();jump('')},
  'confirm-submit':()=>{const id=endSection();if(id)jump('/results/'+id);else redraw()},
  pause:()=>{if(!a.strict){pause();redraw()}},
  resume:()=>{
   if(a.paused!=null){a.until=Date.now()+a.paused;delete a.paused;persist()}
   else if(a.stage==='ready'||a.stage==='break'&&!a.strict)initSection(1);
   redraw()
  },
  full:async()=>{
   closeMenus();
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch{flash('Full screen is unavailable in this browser.')}
  }
 };
 document.addEventListener('input',e=>{
  if(e.target.id==='exam-name')guest=e.target.value;
 });
 document.addEventListener('change',e=>{
  const f=e.target;
  if(f.id==='exam-strict'){strict=f.checked;$('#timing-hint').textContent=timingHint()}
  if(f.id==='exam-form'){selected=f.value;redraw()}
  if(f.id==='mx-marks'&&review){
   const e=review.s.frq[review.j];
   e.points=f.value!==''?+f.value:null;write(historyKey,log)
  }
 });
 document.addEventListener('pointerdown',e=>{
  if(inTest&&!e.target.closest('.mx-pop,[data-mx="nav"],[data-mx="more"],[data-mx="directions"]'))closeMenus()
 });
 document.addEventListener('click',e=>{
  if(page!=='mock')return;
  const b=e.target.closest?.('button');if(!b||b.disabled||syncDeadline())return;
  const d=b.dataset;
  if(d.scale!==undefined)return P.changeScale(b);
  if(d.act==='zoom')return zoom(b);
  if(d.mx&&Object.hasOwn(commands,d.mx))return commands[d.mx](d.value);
  if(!mounted)return;
  if(d.examTool){closeMenus();examTools.toggle(d.examTool);toolStatus();return}
  if(d.option||d.strike)changeOption(d.option||d.strike,!!d.strike)
 });
 document.addEventListener('keydown',e=>{
  if(!mounted||dlg.open||e.defaultPrevented||e.isComposing||e.repeat||e.target.closest?.('input,select,textarea,[contenteditable],.et-tools,.et-portal'))return;
  if(syncDeadline())return;
  if(e.key==='Escape'&&$('.mx-pop')){commands.closepop();return}
  const k=e.key.toLowerCase();
  if(e.ctrlKey&&e.altKey){
   const fn=({b:back,x:forward,g:commands.nav,v:flag,t:hide,o:elimination})[k];
   if(fn){e.preventDefault();fn()}
   else if(/^[1-4]$/.test(k)){e.preventDefault();changeOption('ABCD'[+k-1],true)}
   return
  }
  if(e.ctrlKey||e.altKey||e.metaKey||$('.mx-pop'))return;
  if(/^[abcd]$/.test(k)){e.preventDefault();changeOption(k.toUpperCase(),false)}
  if(e.target.hasAttribute?.('data-option')&&k.startsWith('arrow')){
   const os=$$('.mx-work [data-option]'),i=os.indexOf(e.target);
   const o=os[(i+(['arrowright','arrowdown'].includes(k)?1:-1)+os.length)%os.length];
   e.preventDefault();o.focus();if(o.getAttribute('aria-checked')!=='true')changeOption(o.dataset.option,false)
  }
 });
 document.addEventListener('visibilitychange',()=>{if(inTest&&!document.hidden)tick()});
 window.addEventListener('storage',e=>{
  if(e.key===historyKey)log=read(historyKey,[]);
  if(e.key===liveKey){if(a?.preview){stored=read(liveKey,null);return}a=read(liveKey,null);if(page==='mock'&&!review)redraw()}
 });
 return {view,mount,unmount,testing}
})();

const idx=DB.map(x=>({x,key:norm(name(x)+' '+(x.en||'')+' '+(x.ref||'')+' unit '+unit(x).n),body:norm([kind[x.id[0]],x.idea,x.use,x.ask,x.note,x.math,x.id,LESSONS[x.id]?.hook,lessons.keywords(x),TOPIC_NAMES[x.ref],aliases[x.ref],searchTerms(x.ref)].filter(Boolean).join(' '))}));
function search(term){
 let s=norm(term),hits=idx.filter(i=>i.key.includes(s)||i.body.includes(s)).sort((a,b)=>Number(b.key.includes(s))-Number(a.key.includes(s)));
 $('#results').innerHTML=s?`<small>${hits.length?'找到 '+hits.length+' 项':'没有找到相关内容，试试“单摆”或“能量”。'}</small>${hits.map(({x})=>`<a href="#${x.id}" class="result">${tag(unit(x))}<strong>${name(x)}</strong><small>${kind[x.id[0]]} ${x.ref||''}</small></a>`).join('')}`:`<small>常用搜索</small><div class="actions">${['抛体运动','受力图','机械能','冲量','转动惯量','简谐运动','浮力','牛顿第二定律'].map(t=>`<button class="btn quiet" data-term="${t}">${t}</button>`).join('')}</div>`
}
function openSearch(){
 dlg.innerHTML=`<div class="searchline">${ic('Search',21)}<input type="search" aria-label="搜索关键词" id="term" placeholder="搜索知识点、模型或考点编号" autocomplete="off"><button data-do="close" aria-label="关闭搜索">${ic('X',20)}</button></div><div id="results"></div>`;dlg.showModal();$('#term').focus();search('')
}
document.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 let b=e.target.closest('a,button');if(!b)return;
 if(b.tagName==='A'){if(dlg.open)dlg.close();if(b.hash&&b.hash===location.hash){e.preventDefault();render()}return}
 let d=b.dataset;
 if(d.do==='menu')campus.menu()
 if(d.do==='search')openSearch();
 if(d.do==='print')window.print();
 if(d.do==='close')dlg.close();
 if(d.do==='language')switchLanguage();
 if(d.term){$('#term').value=d.term;search(d.term);$('#term').focus()}
 if(d.view){state.view=d.view;save();campus.layout(d.view);$$('[data-view]').forEach(a=>a.setAttribute('aria-pressed',a===b))}
 if(d.save){
  let yes=toggle('saved',d.save);if(page==='saved')render(true);else b.outerHTML=mark(id(d.save),b.classList.contains('btn'));flash(yes?'已添加到我的收藏':'已取消收藏')
 }
 if(d.done){let yes=toggle('done',d.done);b.outerHTML=lessons.mastery(id(d.done));document.querySelector('[data-done]').focus({preventScroll:true});flash(yes?'已掌握该考点':'已恢复为待复习')}
});
document.addEventListener('input',e=>{if(e.target.id==='term')search(e.target.value)});
document.addEventListener('keydown',e=>{
 if(!mockExam.testing()&&!$('.pt-work')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)openSearch();else $('#term')?.focus()}
 if(dlg.open&&e.key==='Enter'&&e.target.id==='term'&&$('.result')){e.preventDefault();$('.result').click()}
 if(e.key==='Escape'&&$('.course-rail.open'))campus.menu()
});
let notOpen=[];
window.addEventListener('beforeprint',()=>{notOpen=$$('details:not([open])');notOpen.forEach(t=>t.open=true)});
window.addEventListener('afterprint',()=>notOpen.forEach(t=>t.open=false));
window.addEventListener('hashchange',()=>render());
render();

})();}