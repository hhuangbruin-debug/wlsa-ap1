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
