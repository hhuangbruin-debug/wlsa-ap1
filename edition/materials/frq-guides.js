// Checked criteria are the source of earned marks. The number row previews
// the reference guide and never changes a student's self-assessment.
const frqGuides=(()=>{
 const points=n=>n===1?'1 point':n+' points';
 const name=key=>key==='single'?'Response':'Part '+key.toUpperCase();
 function selection(max,score,checks){
  if(!Number.isInteger(score)||score<0||score>max)return null;
  // Older full-credit selections explicitly represented every criterion.
  if(checks===undefined&&score===max)checks=Array.from({length:max},(_,i)=>i);
  if(!Array.isArray(checks)||checks.length!==score||new Set(checks).size!==score||
     checks.some(i=>!Number.isInteger(i)||i<0||i>=max))return null;
  return {score:checks.length,checks:[...checks]}
 }
 function score(step){
  const parts=FRQ_GUIDES[step.id];
  let earned=0,maximum=0,reviewed=0;
  for(const [key,part] of Object.entries(parts||{})){
   const max=part.criteria.length,mark=selection(max,step.rubric?.[key]?.score,step.rubric?.[key]?.checks);
   maximum+=max;
   if(mark){earned+=mark.checks.length;reviewed++}
  }
  const count=Object.keys(parts||{}).length;
  const complete=!!count&&(!!step.selfCheckedAt||reviewed===count);
  return {earned,maximum,reviewed,parts:count,started:reviewed>0,complete}
 }
 function total(step){
  const s=score(step);
  return `${s.earned} / ${s.maximum} points${s.complete?' · Self-checked':s.started?' · In progress':' · Not self-checked'}`
 }
 function description(score,max){
  if(max===1)return 'The response '+(score?'accurately includes':'does not include')+' the following criterion.';
  if(score===0)return 'The response does not meet any of the following criteria.';
  const count=score===max?(max===2?'both':'all'):['','one','two'][score]??score;
  return `The response accurately includes <strong>${count}</strong> of the following criteria.`
 }
 function partMarkup(key,part,mark,readOnly,print){
  const max=part.criteria.length,label=part.label||name(key);
  const saved=print?null:selection(max,mark?.score,mark?.checks);
  const shown=saved?.score??mark?.previousScore??max;
  const disabled=readOnly?' disabled':'';
  const cells=Array.from({length:max+1},(_,n)=>{
   const highlight=n===shown?' class="sg-highlight"':'';
   return print?`<span${highlight}>${n}</span>`:`<button type="button" data-view-score="${n}"${highlight}
    aria-pressed="${n===shown}" aria-label="Preview ${label}, ${points(n)}"${disabled}>${n}</button>`
  }).join('');
  const criteria=part.criteria.map((text,i)=>{
   const control=print?'<span class="sg-box"></span>':
    `<input type="checkbox" data-criterion="${i}" aria-label="${label}, criterion ${i+1}"${saved?.checks.includes(i)?' checked':''}${disabled}>`;
   return `<label>${control}<span>${part.fullSentences?'':'1 point is earned for '}${text}</span></label>`
  }).join('');
  return `<section class="sg-part" data-guide-part="${key}" aria-label="${label}">
   <div class="sg-rubric">
    <h3 tabindex="-1">${label}</h3>
    <p class="sg-instruction">${print?'Select a point value to view scoring criteria, solutions, and/or examples and to score the response.':'Check the criteria your response meets to earn points. Select a point value below to preview the guide.'}</p>
    <div class="sg-scores" role="group" aria-label="${label} score preview">${cells}</div>
    <p class="sg-description">${description(shown,max)}</p>
    <div class="sg-criteria">${criteria}</div>
    ${part.note?`<p class="sg-note"><strong>Scoring Note:</strong> ${part.note}</p>`:''}
   </div>
   <div class="sg-example"><h4>Example Response</h4>${part.example}</div>
  </section>`
 }
 function header(q){
  return `<div class="sg-header">
   <div class="sg-heading"><span class="sg-brand"><b>WLSA</b>AP Physics 1</span><span>Scoring Guide</span></div>
   <div class="sg-title"><h2>${q.id} · ${q.label}</h2>
    <span class="sg-source">Practice Book · p. ${q.answerPage} · Unofficial practice rubric</span></div>
  </div>`
 }
 function question(q,paper){
  const directions=q.positions?'Show all your work for each part of the question. The parts within the question may not have equal weight.':'Show all your work.';
  return `<div class="sg-question" lang="en">${header(q)}
   <div class="sg-directions"><b>1.</b>${directions}</div>${paper}
  </div>`
 }
 function render(q,step,readOnly,print=false,links=''){
  const parts=FRQ_GUIDES[q.id];
  return `<div class="sg-guide" lang="en">
   ${print?'':`<div class="sg-tools">${links}<output aria-live="polite">${total(step)}</output>
    <button type="button" data-act="printGuide">Print scoring guide</button>
    <button type="button" data-act="printWithQuestion">Print with question</button>
    ${readOnly?'':'<p>Check each criterion your response meets. Every checked box earns 1 point and saves automatically. The green number row previews the guide.</p>'}</div>`}
   ${header(q)}
   <div class="sg-body">${Object.entries(parts).map(([key,part])=>partMarkup(key,part,step.rubric?.[key],readOnly,print)).join('')}</div>
   ${print||readOnly?'':`<div class="sg-finish"><output aria-live="polite">${total(step)}</output>
    <button type="button" class="btn blue" data-act="finishRubric" ${score(step).complete?'disabled':''}>${score(step).complete?'Self-check saved':'Finish self-check'}</button></div>`}
  </div>`
 }
 function preview(section,shown){
  for(const button of section.querySelectorAll('[data-view-score]')){
   button.classList.toggle('sg-highlight',Number(button.dataset.viewScore)===shown);
   button.setAttribute('aria-pressed',String(Number(button.dataset.viewScore)===shown))
  }
  section.querySelector('.sg-description').innerHTML=description(shown,section.querySelectorAll('[data-criterion]').length)
 }
 function update(a,control){
  if(!a?.finished||a.stage!=='feedback'||a.revoked)return;
  const step=a.current,parts=FRQ_GUIDES[step.id];
  const section=control.closest('[data-guide-part]'),key=section.dataset.guidePart;
  if(control.dataset.viewScore!==undefined)return preview(section,Number(control.dataset.viewScore));
  const inputs=[...section.querySelectorAll('[data-criterion]')];
  const checks=inputs.flatMap((input,i)=>input.checked?[i]:[]);
  if(!study.saveRubric(a.uid,step.id,key,{score:checks.length,checks}))return;
  step.rubric=study.attempt(a.uid).items.find(e=>e.id===step.id).rubric;
  const saved=study.attempt(a.uid).items.find(e=>e.id===step.id);
  step.selfCheckedAt=saved.selfCheckedAt;step.ok=saved.ok;
  preview(section,checks.length);
  practiceUI.refreshFRQScore()
 }
 function printGuide(){
  const sheet=document.querySelector('.pt-print:has(.sg-guide)');
  if(!sheet)return;
  sheet.classList.add('sg-only');
  window.addEventListener('afterprint',()=>sheet.classList.remove('sg-only'),{once:true});
  window.print()
 }
 return {render,update,partMarkup,preview,printGuide,question,score,total,selection}
})();
