function revisionChoiceFormula(source){
 // One imported fraction includes its answer inside the \mathrm group.
 const wrapped=source.match(/^\\(?:mathrm|mathbf)\{([A-D])\.(\{.+\})\}$/s);
 const prefix=source.match(/^(?:\\(?:mathrm|mathbf|text|textbf|mathit)\{([A-D])\.\}|\\(?:mathrm|mathbf|text|textbf|mathit)\{([A-D])\}(?:\.|\{\\cdot\}|\\cdot)|\{\\bf\s+([A-D])\}\.|([A-D])\.)/);
 if(!wrapped&&!prefix)return null;
 const letter=wrapped?.[1]||prefix.slice(1).find(Boolean);
 const tex=(wrapped?.[2]||source.slice(prefix[0].length))
  .replace(/^(?:\s|\\[,;:!]|\\ |\\quad\b|\\qquad\b)+/,'');
 if(!tex)return null;
 return {letter,tex};
}
// Adapt the textbook's different source formats in a detached document.
// Move rich nodes intact so math, linked figures and screen-reader text survive.
function revisionQuestions(label,prepareQuiz){
 const motion=['Position, Velocity and Acceleration','Distance and Displacement','Velocity–Time Graphs','Average Acceleration','Relative Velocity','Time of Flight','At the Highest Point','Vector Magnitude'];
 const readiness=['Displacement and Units','Acceleration and Speed','Rearranging a Formula','Kinetic Energy Scaling','Solving an Equation','Simplifying Expressions','Quadratic Roots','Simultaneous Equations','Velocity Graphs','Calculator Entry'];
 function el(tag,cls,text){
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text)node.textContent=text;
  return node;
 }
 function disclosure(title,...nodes){
  const details=el('details');
  details.append(el('summary','',title),...nodes);
  return details;
 }
 // Keep the concise working separate from the textbook's full explanation.
 function compactWorking({part,rows,answer}){
  const block=el('div','rev-working');
  block.append(el('h4','',(part?'Part '+part+' · ':'')+'5-step working:'));
  for(const line of rows){
   const row=el('div');
   if(typeof line==='string'){
    row.textContent=line;
   }else{
    for(const [i,tex] of line.entries()){
     const cell=el('span');
     katex.render(String.raw`\displaystyle `+tex+(i<line.length-1?',':''),cell);
     row.append(cell);
    }
   }
   block.append(row);
  }
  block.append(el('p','',answer));
  return block;
 }
 // Split only markers in plain text, never KaTeX internals.
 function segments(source,marker){
  const items=[];
  for(const node of source.childNodes){
   if(node.nodeName==='BR')continue;
   if(node.nodeType!==3){items.at(-1)?.append(node.cloneNode(true));continue}
   let start=0;
   for(const match of node.data.matchAll(marker)){
    items.at(-1)?.append(node.data.slice(start,match.index));
    items.push(el('li'));
    start=match.index+match[0].length;
   }
   items.at(-1)?.append(node.data.slice(start));
  }
  return items;
 }
 function conceptQuiz(heading,reason){
  const stem=heading.nextElementSibling,options=stem?.nextElementSibling;
  const key=reason?.querySelector('strong')?.textContent.match(/([A-D])\./)?.[1];
  if(!key||!options)return;
  const choices=options.matches('ol')?[...options.cloneNode(true).children]:segments(options,/^\s*[A-D]\.\s*/g);
  if(choices.length!==4)return;
  reason.querySelector('strong').remove();
  return makeQuiz(key,stem.cloneNode(true),choices,reason);
 }
 function makeQuiz(key,stem,choices,reason){
  const quiz=el('fieldset','mcq');
  quiz.dataset.answer='ABCD'.indexOf(key);
  const legend=el('legend');
  legend.append(...stem.childNodes);
  quiz.append(legend);
  choices.forEach((item,i)=>{
   const row=el('label'),radio=el('input'),text=el('span');
   radio.type='radio';
   radio.value=i;
   text.append(...item.childNodes);
   row.append(radio,el('b','','ABCD'[i]),text);
   quiz.append(row);
  });
  const check=el('button','check'),feedback=el('p','feedback'),why=el('div','reason');
  check.type='button';
  feedback.setAttribute('role','status');
  feedback.hidden=why.hidden=true;
  why.append(...reason.childNodes);
  quiz.append(check,feedback,why);
  return quiz;
 }
 // Recognize text and formula choice rows together. The archived notes use
 // several LaTeX spellings of A–D; render only the expression inside the
 // ordinary selectable row, with one shared letter and no duplicate selector.
 function choiceRow(node){
  if(node.matches('p')){
   const copy=node.cloneNode(true),first=copy.firstChild;
   const marker=first?.nodeType===3?first.data.match(/^\s*([A-D])\.\s*/):
    first?.matches?.('strong,b')?first.textContent.match(/^\s*([A-D])\.\s*$/):null;
   if(!marker)return null;
   if(first.nodeType===3)first.data=first.data.slice(marker[0].length);
   else first.remove();
   return {letter:marker[1],node,item:copy};
  }
  if(!window.katex||!node.matches('.katex-display,.formula'))return null;
  const annotations=node.querySelectorAll('annotation[encoding="application/x-tex"]');
  if(annotations.length!==1)return null;
  const source=annotations[0].textContent;
  const parsed=revisionChoiceFormula(source);
  if(!parsed)return null;
  const {letter,tex}=parsed;
  const item=el('span');
  try{katex.render('\\displaystyle '+tex,item,{throwOnError:true});}
  catch{return null;}
  return {letter,node,item};
 }
 // Diagram-embedded choices retain the original art and letter selector.
 function workedQuiz(example,answer){
  const question=example.querySelector('.example-question');
  const listed=question.querySelector('ol.mcq-options');
  // Example 2.18 gives the period ratio as a formula, the fourth choice.
  const key=answer.textContent.match(/The correct answer is\s*([A-D])/)?.[1]||
   (example.id==='example-2-18'&&listed?.children.length===4?'D':null);
  if(!key)return false;
  const options=listed?[]:[...question.children].map(choiceRow).filter(Boolean);
  const rows=options.map(option=>option.letter).join('')==='ABCD';
  const letters=!listed&&!rows;
  const choices=listed?[...listed.children]:rows?options.map(option=>option.item):Array.from('ABCD',()=>el('span'));
  if(rows)for(const option of options)option.node.remove();
  listed?.remove();
  const stem=el('span','',label('Choose one answer','请选择一个选项'));
  const quiz=makeQuiz(key,stem,choices,answer);
  quiz.classList.add('rev-example-quiz');
  if(letters)quiz.classList.add('rev-letter-options');
  answer.replaceWith(quiz);
  return true;
 }
 function render(entries,chapter,focus,cleaned){
  const root=el('div'),cards=[];
  const counts={};
  const review=entries[0].p.section==='Review';
  function card(part,kind,title,nodes,customId){
   const number=counts[kind]=(counts[kind]||0)+1;
   const id=part.id+'-task-'+cards.length;
   const shell=el('section','rev-task'),heading=el('h3'),head=el('button','rev-task-head'),body=el('div','rev-task-body');
   shell.dataset.kind=kind;
   head.type='button';
   head.setAttribute('aria-controls',id);
   const tag=customId||({Check:label('Check','自测'),Example:label('Example','例题')}[kind]||kind)+' '+number;
   head.append(el('span','rev-task-id',tag),el('span','rev-task-title',title),el('span','rev-task-state'));
   heading.append(head);
   body.id=id;
   nodes[0].before(shell);
   body.append(...nodes);
   shell.append(heading,body);
   cards.push(shell);
   const quiz=body.querySelector('.mcq');
   if(quiz)prepareQuiz(quiz,id);
   const answer=body.querySelector('details.solution');
   if(answer){
    answer.open=false;
    answer.querySelector('summary').textContent=kind==='FRQ'?label('Model solution','参考答案'):label('Answer and explanation','答案与解析');
   }
   return body;
  }
  for(const {p,i} of entries){
   const part=el('div','rev-part');
   part.id='rev-source-'+(i+1);
   root.append(part);
   part.append(cleaned(p.html,chapter,i+1));
   if(review&&part.querySelector('fieldset.mcq')){
    part.querySelector(':scope > p')?.remove();
    for(const quiz of part.querySelectorAll('fieldset.mcq')){
     const first=quiz.querySelector('legend').firstChild;
     first.data=first.data.replace(/^\d+\.\s*/,'');
     card(part,'MCQ',motion[quiz.dataset.q],[quiz]);
    }
   }else if(review&&p.html.includes('frq-photo-entry')){
    // Two chapters put both problems on a single source page.
    const groups=[];
    for(const node of [...part.children]){
     if(node.matches('h3')||!groups.length)groups.push([]);
     groups.at(-1).push(node);
    }
    for(const group of groups){
     const heading=group[0].matches('h3')?group[0]:null;
     const title=(heading?.textContent||p.title).replace(/^.*?(?: · |: )/,'');
     const body=card(part,'FRQ',title,group);
     heading?.remove();
     for(const para of body.querySelectorAll(':scope > p')){
      if(!/^\s*\(a\)/.test(para.textContent))continue;
      const list=el('ol');
      list.append(...segments(para,/\([a-h]\)\s+/g));
      para.replaceWith(list);
     }
     const parts=body.querySelector(':scope > ol');
     if(parts){
      parts.classList.add('rev-subparts');
      const hint=parts.nextElementSibling;
      if(hint?.matches('p')&&hint.nextElementSibling?.matches('.solution')){
       const box=disclosure(label('Hint','提示'));
       hint.before(box);
       box.append(hint);
      }
     }
     const solution=body.querySelector('details.solution');
     while(solution?.nextElementSibling)solution.append(solution.nextElementSibling);
    }
   }else if(review&&chapter==='P'){
    [...part.querySelectorAll('.prompt')].forEach((prompt,j)=>{
     prompt.querySelector('strong')?.remove();
     prompt.classList.remove('prompt');
     card(part,'Check',readiness[j],[prompt,prompt.nextElementSibling]);
    });
   }else if(review&&chapter==='1'){
    const box=disclosure(p.title,...part.childNodes);
    box.open=focus===i+1;
    part.append(box);
   }else if(review&&chapter==='9'){
    for(const heading of part.querySelectorAll(':scope > h3')){
     const prompt=heading.nextElementSibling;
     card(part,'FRQ',heading.textContent,[heading,prompt,prompt.nextElementSibling]);
     heading.remove();
    }
   }else if(review){
    const headings=[...part.querySelectorAll(':scope > h3')];
    const reasons=part.querySelectorAll('details.solution > p');
    // Chapter 2 has a shared answer key. Convert only complete sets.
    const quizzes=headings.map((h,j)=>conceptQuiz(h,reasons[j]?.cloneNode(true)));
    if(quizzes.length&&quizzes.every(Boolean)){
     for(const solution of part.querySelectorAll('details.solution'))solution.remove();
     part.firstElementChild.classList.add('rev-directions');
     headings.forEach((h,j)=>{
      h.nextElementSibling.remove();
      h.nextElementSibling.remove();
      h.replaceWith(quizzes[j]);
      card(part,'MCQ',h.textContent.replace(/^\d+\s*·\s*/,''),[quizzes[j]]);
     });
    }
   }
   for(const example of part.querySelectorAll('.worked,.understanding-check')){
    const h=example.querySelector('h3'),num=h.querySelector('.example-number');
    const badge=num?.textContent;
    num?.remove();
    const answer=example.querySelector('.example-answer');

    const title=answer&&h.textContent.trim()||p.title;
    h.remove();
    example.querySelectorAll('.example-label').forEach(n=>n.remove());
    const quiz=answer&&!review&&workedQuiz(example,answer);
    const kind=review?'FRQ':quiz?'MCQ':answer?'Example':'Check';
    if(answer&&!quiz){
     const solution=disclosure('',...answer.childNodes);
     solution.className='solution';
     const steps=p.working?.[example.id];
     if(steps&&window.katex)solution.append(...steps.map(compactWorking));
     answer.replaceWith(solution);
    }
    example.className='rev-example';
    card(part,kind,title,[example],review?null:quiz?badge.replace('Example','MCQ'):badge);
   }
  }
  cards.forEach((item,j)=>{
   setOpen(item,true);
   if(cards.length<2)return;
   const footer=el('div','rev-task-nav');
   for(const step of [-1,1]){
    if(!cards[j+step])continue;
    const button=el('button','',step<0?label('‹ Previous','‹ 上一题'):label('Next ›','下一题 ›'));
    button.type='button';
    button.dataset.step=step;
    footer.append(button);
   }
   item.lastElementChild.append(footer);
  });
  if(review&&cards.length){
   const overview=el('div','rev-counts');
   for(const [type,n] of Object.entries(counts)){
    overview.append(el('span','',type==='Check'?label(n+' checks',n+' 道自测'):label(n+' '+type+'s',n+' 道 '+type)));
   }
   root.prepend(overview);
  }
  return root.innerHTML;
 }
 function setOpen(card,open){
  card.classList.toggle('is-current',open);
  card.querySelector('.rev-task-head').setAttribute('aria-expanded',String(open));
  card.querySelector('.rev-task-body').hidden=!open;
 }
 document.addEventListener('click',event=>{
  const control=event.target.closest('.rev-task-head,.rev-task-nav button');
  if(!control)return;
  const body=control.closest('.rev-body'),item=control.closest('.rev-task');
  const cards=[...body.querySelectorAll('.rev-task')];
  const target=cards[cards.indexOf(item)+Number(control.dataset.step||0)];
  if(!target)return;
  // Toggling a visible question must not reposition the whole page.
  if(target===item){setOpen(item,!item.classList.contains('is-current'));return}
  setOpen(target,true);
  const head=target.querySelector('.rev-task-head');
  head.focus({preventScroll:true});
  const box=target.getBoundingClientRect();
  const top=parseFloat(getComputedStyle(target).scrollMarginTop);
  if(box.top>=top&&box.bottom<=innerHeight-12)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});
 });
 document.addEventListener('toggle',event=>{
  if(!event.target.matches?.('.rev-task details.solution[open]'))return;
  event.target.closest('.rev-task').querySelector('.rev-task-state').textContent=label('Solution viewed','已看解析');
 },true);
 return {render,setOpen};
}
