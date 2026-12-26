// Use a local server. Hold or fail the startup request without changing network settings.
const {chromium,webkit}=require('playwright-core');
const assert=require('node:assert/strict');
const base=process.env.PRACTICE_URL||'http://127.0.0.1:8818/';
async function check(browser,lang){
 const p=await browser.newPage({viewport:{width:lang==='zh'?390:1280,height:800}});
 const requests=[];
 p.on('request',r=>requests.push(r.url()));
 const guide=p.locator('.overview'),panel=p.locator('#ap-loading');
 let unblock;
 const hold=new Promise(resolve=>{unblock=resolve});
 await p.route(lang==='en'?'**/startup-en.js?*':'**/startup.js?*',async route=>{await hold;await route.abort()},{times:1});
 const start=Date.now();
 await p.goto(base+'?lang='+lang,{waitUntil:'commit'});
 await panel.waitFor();
 const visible=Date.now()-start;
 const reload=panel.locator('button');
 await reload.waitFor({timeout:12000});
 assert.match(await panel.innerText(),lang==='zh'?/仍在加载/:/Still loading/);
 unblock();
 // The language bundle is loaded dynamically. DOMContentLoaded can precede
 // its error event, particularly in WebKit. Wait for the visible error itself.
 const failure=lang==='zh'?/失败/:/could not start/;
 await panel.locator('[role=status]').filter({hasText:failure}).waitFor({timeout:4000});
 assert.match(await panel.innerText(),failure);
 await reload.click();
 await guide.waitFor();
 assert.equal(await panel.count(),0);
 assert(!requests.some(url=>url.includes('/mathlive.js')));
 await p.locator('.pg-done').click();
 await p.locator('.resume-actions a').first().click();
 await p.waitForFunction(()=>document.body.dataset.screen!=='home');
 console.log('PASS',lang,'loading visible in',visible,'ms, slow network, error, retry, home, first lesson');
 await p.close();
}
(async()=>{
 const useWebKit=!!process.env.WEBKIT_PATH;
 const browser=await (useWebKit?webkit:chromium).launch(useWebKit?{executablePath:process.env.WEBKIT_PATH}:{channel:'chrome'});
 try{await Promise.all(['zh','en'].map(lang=>check(browser,lang)))}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
