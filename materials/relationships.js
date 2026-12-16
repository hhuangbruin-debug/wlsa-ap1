const trLevel=(en,zh)=>isEnglish?en:zh;
// A trial always starts from the lesson's stated conditions. Arguments and
// readings use the two displayed units in relationships.json, including cm and ms.
const scaleTrials={
 '1.1':d=>6-d,
 '1.2':dt=>5+(10+2)*dt/2,
 '1.3':t=>4-t,
 '1.4':v=>60/v,
 '1.5':vx=>3*vx,
 '2.1':x=>3*x/(1+3),
 '2.2':m=>m*10*Math.cos(Math.PI/6),
 '2.3':f=>-f/2,
 '2.4':t=>1+3*t,
 '2.5':f=>2*f/(2+3),
 '2.6':r=>9/(r*r),
 '2.7':f=>f<=20?f:.30*40,
 '2.8':cm=>50*(cm/100),
 '2.9':v=>Math.max(0,500*(10-v*v/10)),
 '3.1':v=>v*v/2,
 '3.2':x=>4+(8+(8-2*x))*x/2,
 '3.3':x=>100*x*x/2,
 '3.4':h=>10*h-3*4,
 '3.5':v=>20*v*Math.cos(Math.PI/3),
 '4.1':v=>(3*v-4)/(3+1),
 '4.2':ms=>5-160*(ms/1000)/2/.2,
 '4.3':m=>2*3/m,
 '4.4':u=>(6+u)/2,
 '5.1':t=>-4+2*t,
 '5.2':r=>3*r,
 '5.3':r=>-r*20*Math.sin(Math.PI/6),
 '5.4':d=>1.44+4*d*d,
 '5.5':d=>300*2/d,
 '5.6':inertia=>20/(2+inertia/.20**2),
 '6.1':w=>9+.5*.25*w*w,
 '6.2':theta=>theta<=2?5+4*theta-theta**2:9-(theta-2)**2/2,
 '6.3':t=>-.6+.60*t,
 '6.4':r=>6/(1+2*r*r),
 '6.5':w=>3-.50*w,
 '6.6':km=>Math.sqrt(6.4e13/(km*1000))/1000,
 '7.1':cm=>-100*(cm/100)/.50,
 '7.2':length=>1.26*Math.sqrt(length/.40),
 '7.3':t=>-.20*(Math.PI/2)*Math.sin(Math.PI*t/2),
 '7.4':x=>.5*50*(.20**2-x*x),
 '8.1':grams=>grams/1000,
 '8.2':h=>1000*10*h*.030,
 '8.3':liters=>1000*10*(liters/1000),
 '8.4':h=>120+10*h-(4**2-1)/2
};
const scaleNumber=n=>String(Number(n.toFixed(3))).replace('-','−');
function trialReadings(ref,tick){
 const trial=relationships[ref], [low,,step]=trial.range;
 const ratio=low+tick*step, x=trial.x0*ratio, y=scaleTrials[ref](x);
 const input=scaleNumber(x)+' '+trial.unit;
 const output=scaleNumber(y)+' '+trial.outUnit;
 return [input,ratio.toFixed(2)+' ×',output];
}
function scaleLab(x){
 const ref=x.ref, trial=relationships[ref], [low,high,step]=trial.range;
 const tick=Math.round((1-low)/step), max=Math.round((high-low)/step);
 const [input,ratio,output]=trialReadings(ref,tick);
 const words=isEnglish?trial.en:trial.zh;
 return `<section class="scaler">
  <h2>${trLevel('Change one quantity','改一个量试试')}</h2>
  <p>${words.given}</p>
  <div class="trial-law">${trial.law}</div>
  <label for="trialControl"><span>${words.input}</span><output for="trialControl"><strong>${input}</strong> <span>${ratio}</span></output></label>
  <input type="range" id="trialControl" data-scale="${ref}" min="0" max="${max}" step="1" value="${tick}" aria-label="${words.input}" aria-valuetext="${input}">
  <div class="trial-out"><span>${words.output}</span><output for="trialControl">${output}</output></div>
 </section>`;
}
document.addEventListener('input',e=>{
 const r=e.target;if(!r.matches('[data-scale]'))return;
 const box=r.closest('.scaler'), [input,ratio,output]=trialReadings(r.dataset.scale,Number(r.value));
 const display=box.querySelector('label output');
 r.setAttribute('aria-valuetext',input);
 display.querySelector('strong').textContent=input;
 display.querySelector('span').textContent=ratio;
 box.querySelector('.trial-out output').textContent=output;
});
