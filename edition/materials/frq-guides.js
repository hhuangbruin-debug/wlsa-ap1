// Point rows and individual checkboxes are two ways to self-score the same part.
// A partial score alone does not identify which criteria the response satisfied.
const frqGuides=(()=>{
 const points=n=>n===1?'1 point':n+' points';
 const name=key=>key==='single'?'Response':'Part '+key.toUpperCase();
 function total(parts,marks){
  let earned=0,maximum=0,count=0;
  for(const [key,part] of Object.entries(parts)){
   const score=marks?.[key]?.score;
   maximum+=part.criteria.length;
   if(Number.isInteger(score)&&score>=0&&score<=part.criteria.length){
    earned+=score;count++
   }
  }
  const length=Object.keys(parts).length;
  return count?`${earned} / ${maximum} points${count<length?' · '+count+' of '+length+' scored':''}`:points(maximum)
 }
 function selection(max,score,checks){
  if(!Number.isInteger(score)||score<0||score>max)return null;
  if(score===max)checks=Array.from({length:max},(_,i)=>i);
  if(!Array.isArray(checks)||checks.length!==score||new Set(checks).size!==score||
     checks.some(i=>!Number.isInteger(i)||i<0||i>=max))checks=[];
  return {score,checks}
 }
 function partMarkup(key,part,mark,readOnly,print){
  const max=part.criteria.length,label=name(key);
  const saved=selection(max,mark?.score,mark?.checks);
  const disabled=readOnly?' disabled':'';
  const cells=Array.from({length:max+1},(_,n)=>print?`<span>${n}</span>`:`<button type="button" data-score="${n}"
   aria-pressed="${n===saved?.score}" aria-label="${label}, ${points(n)}"${disabled}>${n}</button>`).join('');
  const criteria=part.criteria.map((text,i)=>{
   const control=print?'<span class="sg-box"></span>':
    `<input type="checkbox" data-criterion="${i}"${saved?.checks.includes(i)?' checked':''}${disabled}>`;
   return `<label>${control}<span>1 point is earned for ${text}.</span></label>`
  }).join('');
  return `<section class="sg-part" data-guide-part="${key}" aria-label="${label}">
   <h3 tabindex="-1">${label}<span>${points(max)}</span></h3>
   <div class="sg-scores" role="group" aria-label="${label} score">${cells}</div>
   <div class="sg-criteria">${criteria}</div>
   ${part.note?`<p class="sg-note"><strong>Scoring Note</strong> ${part.note}</p>`:''}
   <div class="sg-example"><h4>Example Response</h4>${part.example}</div>
  </section>`
 }
 function render(q,step,readOnly,print=false,links=''){
  const parts=FRQ_GUIDES[q.id];
  return `<div class="sg-guide" lang="en">
   <div class="sg-heading"><span>AP Physics 1</span><span>Scoring Guide</span></div>
   <div class="sg-title"><h2>${q.id} · ${q.label}</h2><output aria-live="polite">${total(parts,print?null:step.rubric)}</output></div>
   <div class="sg-source">Practice Book · p. ${q.answerPage} · Unofficial practice rubric</div>
   ${print?'':`<div class="sg-tools">${links}<button type="button" data-act="printGuide">Print scoring guide</button></div>`}
   ${print||readOnly?'':'<p class="sg-help">Select a score for each part or check the criteria your response meets. Select a score again to clear it.</p>'}
   <div class="sg-body">${Object.entries(parts).map(([key,part])=>partMarkup(key,part,step.rubric?.[key],readOnly,print)).join('')}</div>
  </div>`
 }
 function update(a,control){
  if(!a?.finished||a.stage!=='feedback'||a.revoked)return;
  const step=a.current,parts=FRQ_GUIDES[step.id];
  const section=control.closest('[data-guide-part]'),key=section.dataset.guidePart;
  const inputs=[...section.querySelectorAll('[data-criterion]')];
  const checked=inputs.flatMap((input,i)=>input.checked?[i]:[]);
  const score=control.dataset.score===undefined?checked.length:Number(control.dataset.score);
  const clear=control.getAttribute('aria-pressed')==='true';
  const mark=clear?null:selection(parts[key].criteria.length,score,checked);
  if(!study.saveRubric(a.uid,step.id,key,mark))return;
  step.rubric=study.attempt(a.uid).items.find(e=>e.id===step.id).rubric;
  for(const button of section.querySelectorAll('[data-score]')){
   button.setAttribute('aria-pressed',String(Number(button.dataset.score)===mark?.score))
  }
  inputs.forEach((input,i)=>{input.checked=!!mark?.checks.includes(i)});
  section.closest('.sg-guide').querySelector('output').textContent=total(parts,step.rubric)
 }
 function printGuide(){
  const sheet=document.querySelector('.pt-print:has(.sg-guide)');
  if(!sheet)return;
  sheet.classList.add('sg-only');
  window.addEventListener('afterprint',()=>sheet.classList.remove('sg-only'),{once:true});
  window.print()
 }
 return {render,update,printGuide}
})();
