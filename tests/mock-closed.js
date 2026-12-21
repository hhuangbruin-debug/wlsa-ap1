// MOCK_BASE accepts an HTTP(S) URL, a file URL or the path to the offline HTML.
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright-core');
const base=process.env.MOCK_BASE||'http://localhost:8000/';
const soon=/coming\s+soon/i;
const examControls=[
 '.fe-reader','[data-fe]','#exam-form','[data-mx=start]','[data-mx=resume]','[data-mx-time]',
 '[data-option]','[data-strike]','[data-exam-tool]','a[href^="#mock"]'
].join(',');

(async()=>{
 const proxy=process.env.MOCK_PROXY?{server:process.env.MOCK_PROXY}:undefined;
 const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',proxy,headless:true,args:proxy?['--disable-http2']:[]});
 async function run(lang,mobile){
  const url=/^(https?|file):/i.test(base)?new URL(base):pathToFileURL(base);
  url.searchParams.set('lang',lang);
  url.hash='mock/exam';
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},
   isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1});
  page.setDefaultTimeout(6000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/local-exam-library|final-paper\.js|api\/final-score/.test(r.url()))errors.push(r.url())});
  // Start on a saved exam URL, then exercise the same-document router.
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:150000});
  const navigate=hash=>page.evaluate(next=>new Promise(done=>{
   if(location.hash===next)return done();
   window.addEventListener('hashchange',()=>done(),{once:true});
   location.hash=next
  }),hash);
  for(const hash of ['#mock/exam','#mock','#mock/preview','#mock/final','#mock/final/exam','#mock/final/results','#mock/review/previous/0/3','#mock/results/previous']){
   await navigate(hash);
   const closed=page.locator('main .mock-closed');
   await closed.waitFor();
   assert.match(await closed.innerText(),soon,lang+' '+hash);
   assert.equal(await page.locator(examControls).count(),0,'Exam controls at '+hash)
  }
  await navigate('#home');
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'en':'zh-CN');
  const notice=parent=>parent.locator('[aria-disabled=true]').filter({hasText:soon}).waitFor();
  await notice(page.locator('main'));
  assert.equal(await page.locator(examControls).count(),0,'Exam controls on home');
  if(mobile)await page.locator('button[aria-controls="courseNav"]').tap();
  const nav=page.locator('header nav');
  await notice(nav);
  const practice=nav.locator('a[href="#practice"]');
  if(mobile)await practice.tap();else await practice.click();
  await page.getByRole('heading',{name:'AP Physics 1 Practice',exact:true}).waitFor();
  await page.locator('main a[href="#practice/wrong"]').waitFor();
  assert.equal(await page.locator('.mock-closed').count(),0);
  assert.deepEqual(errors,[]);
  await page.close()
 }
 try{
  await run('zh',false);await run('en',true);
  console.log('Passed closed mock links, home and navigation notices, practice and no exam library requests.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
