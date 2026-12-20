// Exercise textbook questions outside the chapter-end review pages.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage({viewport:{width:390,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto((process.env.PRACTICE_URL||'http://127.0.0.1:8877/')+'?lang=zh#revision');
  await page.locator('.rev-paper').waitFor();
  const sections=await page.evaluate(()=>window.REVISION_CHAPTERS.flatMap(c=>
   c.sections.filter(s=>s.id!=='Review').flatMap(s=>{
    const pages=c.pages.filter(p=>p.section===s.id);
    const total=pages.reduce((n,p)=>n+(p.html.match(/class="(?:worked|understanding-check)"/g)||[]).length,0);
    return total?[{hash:'#revision/'+c.id+'/'+s.id,total,first:c.pages.indexOf(pages[0])+1}]:[];
   })));
  let questions=0,choices=0;
  for(const section of sections){
   await page.evaluate(hash=>{location.hash=hash},section.hash);
   await page.waitForFunction(s=>document.querySelector('.rev-part')?.id==='rev-source-'+s.first&&
    document.querySelector('.rev-contents a[aria-current]')?.getAttribute('href')===s.hash,section);
   const counts=await page.evaluate(()=>{
    const cards=[...document.querySelectorAll('.rev-task')];
    let mcqs=0;
    for(const card of cards){
     if(!card.classList.contains('is-current'))card.querySelector('button').click();
     const quiz=card.querySelector('.mcq');
     if(quiz){
      mcqs++;
      if(quiz.querySelectorAll('label').length!==4)throw Error('Missing options');
      quiz.querySelector('input[value="'+quiz.dataset.answer+'"]').click();
      quiz.querySelector('button.check').click();
      if(!quiz.querySelector('.rev-right input:checked')||quiz.querySelector('.reason').hidden)throw Error('Missing feedback');
      if(card.querySelector('#example-2-18')&&quiz.dataset.answer!=='3')throw Error('Wrong period ratio');
     }else{
      card.querySelector('details.solution summary').click();
      if(!card.querySelector('details.solution[open]'))throw Error('Missing solution');
     }
     if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow '+location.hash+' '+card.querySelector('h3').textContent);
    }
    return {questions:cards.length,mcqs};
   });
   assert.equal(counts.questions,section.total,section.hash);
   questions+=counts.questions;
   choices+=counts.mcqs;
  }
  console.log({sections:sections.length,questions,choices,errors});
  assert.equal(questions,158);
  assert.equal(choices,41);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
