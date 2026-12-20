// Exercise textbook questions outside the chapter-end review pages.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage({viewport:{width:390,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const site=process.env.PRACTICE_OFFLINE?require('node:url').pathToFileURL(process.env.PRACTICE_OFFLINE).href:(process.env.PRACTICE_URL||'http://127.0.0.1:8877/');
  await page.goto(site+'?lang='+(process.env.PRACTICE_LANG||'zh')+'#revision');
  await page.locator('.rev-paper').waitFor();
  const sections=await page.evaluate(()=>window.REVISION_CHAPTERS.flatMap(c=>
   c.sections.filter(s=>s.id!=='Review').flatMap(s=>{
    const pages=c.pages.filter(p=>p.section===s.id);
    const total=pages.reduce((n,p)=>n+(p.html.match(/class="(?:worked|understanding-check)"/g)||[]).length,0);
    return total?[{hash:'#revision/'+c.id+'/'+s.id,total,first:c.pages.indexOf(pages[0])+1}]:[];
   })));
  let questions=0,choices=0,examples=0,parts=0;
  for(const section of sections){
   await page.evaluate(hash=>{location.hash=hash},section.hash);
   await page.waitForFunction(s=>document.querySelector('.rev-part')?.id==='rev-source-'+s.first&&
    document.querySelector('.rev-contents a[aria-current]')?.getAttribute('href')===s.hash,section);
   const counts=await page.evaluate(()=>{
    const cards=[...document.querySelectorAll('.rev-task')];
    let mcqs=0,examples=0,parts=0;
    if(cards.some(card=>!card.classList.contains('is-current')||card.querySelector('.rev-task-body').hidden||card.querySelector('.rev-task-head').getAttribute('aria-expanded')!=='true'))throw Error('Question not open by default');
    if(cards.length>1){
     const first=cards[0],second=cards[1];
     first.querySelector('.rev-task-head').click();
     if(!first.querySelector('.rev-task-body').hidden||second.querySelector('.rev-task-body').hidden)throw Error('Questions do not close independently');
     first.querySelector('.rev-task-head').click();
     if(first.querySelector('.rev-task-body').hidden||second.querySelector('.rev-task-body').hidden)throw Error('Question did not reopen independently');
    }
    for(const card of cards){
     if(!card.classList.contains('is-current'))card.querySelector('button').click();
     const example=card.querySelector('.rev-example[id^="example-"]');
     const blocks=[...card.querySelectorAll('.rev-working')];
     const quiz=card.querySelector('.mcq');
     if(quiz&&blocks.length)throw Error('Unexpected MCQ working '+example?.id);
     if(example){
      examples++;
      const qualitative=['2-1','2-2','2-4','2-6','3-7','4-5','5-6','7-2'].includes(example.id.slice(8));
      if(Boolean(blocks.length)!==(!quiz&&!qualitative))throw Error('Unexpected working selection '+example.id);
      if(!blocks.every(b=>b.closest('details.solution:not([open])')))throw Error('Reveal failed '+example.id);
     }else if(blocks.length)throw Error('Unexpected working outside numbered example');
     if(example?.id==='example-4-5'){
      const letters=[...example.querySelectorAll('.example-question strong')].map(e=>e.textContent);
      if(quiz||letters.join('')!=='A.B.C.D.')throw Error('Expected four written prompts in 4.5');
     }
     if(example?.id==='example-4-13'){
      const choices=[...quiz.querySelectorAll('label span')].map(e=>e.textContent.trim());
      if(quiz.dataset.answer!=='0'||choices.join('|')!=='Interval I only|Interval II only|Both intervals|Neither interval')throw Error('Wrong interval choices in 4.13');
      quiz.querySelector('input[value="1"]').click();
      quiz.querySelector('button.check').click();
      if(!quiz.querySelector('.rev-wrong')||quiz.querySelector('.reason').hidden)throw Error('Missing feedback for Interval II');
     }
     if(quiz){
      mcqs++;
      if(quiz.querySelectorAll('label').length!==4)throw Error('Missing options');
      quiz.querySelector('input[value="'+quiz.dataset.answer+'"]').click();
      quiz.querySelector('button.check').click();
      if(!quiz.querySelector('.rev-right input:checked')||quiz.querySelector('.reason').hidden)throw Error('Missing feedback');
      const reason=quiz.querySelector('.reason');
      if(!reason.textContent.trim()||card.querySelector('.rev-working'))throw Error('Wrong MCQ explanation '+example?.id);
      const toggle=quiz.querySelector('.rev-reveal');
      toggle.click();
      if(!reason.hidden)throw Error('MCQ explanation did not close');
      toggle.click();
      if(reason.hidden||card.querySelector('.rev-working'))throw Error('MCQ explanation did not reopen correctly');
      if(card.querySelector('#example-2-18')&&quiz.dataset.answer!=='3')throw Error('Wrong period ratio');
     }else{
      card.querySelector('details.solution summary').click();
      const solution=card.querySelector('details.solution[open]');
      if(!solution||!solution.textContent.trim())throw Error('Missing solution');
      if(example&&!blocks.length&&solution.textContent.includes('5-step working'))throw Error('Qualitative working '+example.id);
     }
     for(const block of blocks){
      parts++;
      if(!block.offsetWidth||block.closest('details:not([open]),.reason[hidden]'))throw Error('Working not shown '+example.id);
      if(block.querySelectorAll(':scope > div').length!==5||!block.lastElementChild.matches('p'))throw Error('Incomplete working '+example.id);
      for(const math of block.querySelectorAll('.katex-html')){
       if(math.getBoundingClientRect().width>block.clientWidth+1)throw Error('Wide formula '+example.id);
      }
     }
     if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow '+location.hash+' '+card.querySelector('h3').textContent);
    }
    return {questions:cards.length,mcqs,examples,parts};
   });
   assert.equal(counts.questions,section.total,section.hash);
   questions+=counts.questions;
   choices+=counts.mcqs;
   examples+=counts.examples;
   parts+=counts.parts;
  }
  await page.evaluate(()=>{location.hash='#revision/9/Review'});
  const lab=page.locator('#example-9-1');
  await lab.waitFor();
  await lab.locator('details.solution > summary').click();
  await lab.locator('.rev-working > p:last-child').waitFor();
  assert.equal(examples+1,103);
  assert.equal(parts+await lab.locator('.rev-working').count(),64);
  console.log({sections:sections.length,questions,choices,errors});
  assert.equal(questions,158);
  assert.equal(choices,41);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
