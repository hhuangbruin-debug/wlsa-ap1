const assert=require('node:assert/strict');
module.exports=function annotationControls(page){
 const l=s=>page.locator(s),width=page.viewportSize().width;
 const toolbar='.bb-selection-tools,.et-palette,#ai-selection';
 // Drag across a word like a student so pointer, selection and mouseup listeners all run.
 async function select(line){
  await line.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const {x,y,width:wordWidth}=await line.evaluate(node=>{
   const iterator=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
   let text;
   while((text=iterator.nextNode())){
    if(text.parentElement.closest('math,.math-root'))continue;
    const word=/[A-Za-z]{4,}/.exec(text.data);
    if(!word)continue;
    const range=new Range();
    range.setStart(text,word.index);range.setEnd(text,word.index+word[0].length);
    const {left,top,width,height}=range.getBoundingClientRect();
    return {x:left,y:top+height/2,width};
   }
   throw Error('No selectable word in '+node.innerText.slice(0,90));
  });
  await page.mouse.move(x+1,y);await page.mouse.down();
  await page.mouse.move(x+wordWidth-1,y,{steps:6});await page.mouse.up();
  await l(toolbar).first().waitFor();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const bars=await l(toolbar).evaluateAll(nodes=>nodes.map(n=>n.className));
  assert.deepEqual(bars,['bb-selection-tools']);
  assert.equal(await l('.bb-selection-row [data-highlight]').count(),3);
  for(const name of ['underline','remove','note'])assert.equal(await l('.bb-'+name+'-command').count(),1);
  const bounds=await l('.bb-selection-tools').boundingBox();
  assert(bounds.x>=0&&bounds.x+bounds.width<=width);
 }
 return {select,toolbar};
};
