"""Full bilingual study-route sweep on isolated profiles, including the real offline ZIP."""

import json
import os

from local_practice import BASE, check_zip
from playwright.sync_api import sync_playwright

# Exercise the actual DOM handlers. Leave user progress and browser history alone.
SWEEP = r"""async ({english,full})=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const errors=[];
 let here='',stats={diagrams:0,choices:0,rows:0,steps:0,checks:0,labs:0,math:0,models:0,topics:0};
 function check(ok,label){
  if(!ok) errors.push(here+' '+label);
 }
 function text(el){return el.textContent.trim().replace(/\s+/g,' ')}
 function go(key){
  here=key;
  history.replaceState(null,'','#'+key);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  check($('main h1')&&text($('main h1')),'no title');
  check(!/\b(undefined|NaN|Infinity|null)\b|\\(?:frac|sin|mathrm)|\$/.test(text($('main'))),'bad text');
  if(english)check(!/[\u3400-\u9fff]/.test(text($('main'))),'Chinese in English content');
 }
 function fill(elem,val){
  elem.value=val;
  elem.dispatchEvent(new Event('input',{bubbles:true}));
 }
 function fits(){
  const root=document.documentElement;
  check(root.scrollWidth<=innerWidth+1,'document width '+root.scrollWidth);
  for(const el of all('.book-row a, .book-prompt,.book-lesson p,.book-lesson h1,.book-lesson h2,.book-lesson h3, .book-math>div,.book-relation>div,.book-answers button,.book-transfer summary, .trial-law,.scaler,.book-trail,.book-end a,#lab .readings>div')){
   if(el.clientWidth<1)continue;
   const delta=el.scrollWidth-el.clientWidth;
   if(delta>2)check(false,'overflow +'+delta+' '+(el.className||el.parentElement.className)+' '+text(el).slice(0,38));
  }
 }
 check(BANK.topics.length===43&&BANK.models.length===28,'book inventory');
 check(Object.keys(LESSONS).length===71 && Object.keys(DIAGRAMS).length===71,'missing entry');
 // Keep algebraic quotients stacked, even within a denominator or prose.
 // Unit symbols such as m/s and kg/m³ retain their conventional form.
 const scratch=document.createElement('div');
 for(const section of [BANK,LESSONS,relationships,LOCAL_EXPLANATIONS]){
  scratch.innerHTML=JSON.stringify(section);
  const content=scratch.textContent.replace(/(?:m[23²³]?|rad|N|J|g|L|s[2²])\/(?:kg|cm[3³]|m[3³]?|s[2²]?)/g,'');
  const stray=content.match(/.{0,15}[\/÷⁄∕½¼¾⅓⅔].{0,15}/);
  check(!stray,'unstacked fraction '+stray?.[0]);
 }
 const langs=document.documentElement.lang;
 check((english?langs==='en':langs.startsWith('zh')),'locale');
 await document.fonts.ready;
 for(const [route,items] of [['concepts',BANK.topics],['models',BANK.models]]){
  go(route);
  check(all('.book-row').length===items.length,'row count');
  check(all('.book-section').length===8,'units');fits();
  for(let j=1;j<=8;j++){
   go(route+'/u'+j);
   check(all('.book-row').length===items.filter(x=>x.ref.startsWith(j+'.')).length,'rows for unit');
   check($('#bookUnit').value==='u'+j,'mobile selection');
   check($('[data-chapter][aria-current]').dataset.chapter==='u'+j,'current unit');
   if(innerWidth>900)check($('.book-chapters').offsetHeight>0,'desktop chapters');
   else check($('#bookUnit').offsetHeight>0,'missing select');
   fits();
  }
  fill($('#bookSearch'),route==='models'?(english?'beam':'横梁'):'5.3');
  check(!!$('.book-row a[href="#'+(route==='models'?'m25':'t26')+'"]'),'search across chapters');
  check($('#bookUnit').value==='all','search scope');
  for(const t of BANK.topics){
   const expected=route==='models'?relationships[t.ref].models:[t.id];
   fill($('#bookSearch'),t.ref+' '+t.name);
   for(const target of expected)check(!!$('.book-row a[href="#'+target+'"]'),'search '+t.ref+' to '+target);
  }
  fill($('#bookSearch'),'----000000');
  check(!!$('.book-none'),'no match');
  fill($('#bookSearch'),'');
  check($('#bookUnit').value==='u8','restore chapter');
 }
 go('models/all/lab');
 check(all('.book-row').length===9,'interactive filter');
 for(const x of [...BANK.topics,...BANK.models]){
  const key=x.id,m=key[0]==='m',entry=LESSONS[key];
  go(key);
  check(text($('main h1')).includes(x.name),'topic heading');
  const topic=BANK.topics.find(t=>t.ref===x.ref);
  check(!!$('a[href="#practice/topic/'+topic.id+'"]'),'practice target');
  const related=m?BANK.topics.filter(t=>relationships[t.ref].models.includes(key)).map(t=>t.id):relationships[x.ref].models;
  check(related.length&&related.length===all('.book-more a').length,'related lessons');
  for(const target of related)check(!!$('.book-more a[href="#'+target+'"]'),'missing link to '+target);
  check(all('.book-steps li').length===entry.steps.length && entry.steps.length>=3,'step count');
  check(all('.book-figure').length===(m?2:1),'figure count');
  check(!document.querySelector('merror,parsererror'),'math rendering');
  for(const node of all('math :is(mfrac,msub,msup,mroot,munder,mover)'))check(node.children.length===2,'invalid '+node.tagName);
  for(const node of all('math :is(msubsup,munderover)'))check(node.children.length===3,'invalid '+node.tagName);
  stats.math+=all('main math').length;
  stats.steps+=entry.steps.length;
  for(const fig of all('.book-figure')){
   const img=fig.querySelector('img');
   await img.decode();
   check(img.complete && img.naturalWidth && img.alt.length>=8,'image or alt text');
   check(Math.abs(img.width/img.height-520/300)<.025,'distorted image');
   if(full){
    fig.click();
    const zoom=$('dialog[open] .book-zoom img');
    check(zoom && img.src===zoom.src,'enlarged image');
    if(zoom)await zoom.decode();
    $('dialog [data-do="close"]').click();
    check(!$('dialog[open]'),'zoom close');
   }
   stats.diagrams++;
  }
  if(key==='m14'){
   check($('.book-steps li:last-child .book-math mfrac mfrac'),'nested inertia term');
   check($('.book-steps li:last-child .book-result mfrac'),'inline inertia term');
  }
  if(m){
   stats.models++;
   check($('.book-system path') && all('.book-relation').length===entry.system.length,'unlabeled system');
   stats.rows+=all('.book-relation').length;
   for(const row of all('.book-relation'))check(row.querySelector('math')&&row.querySelector('span')?.textContent,'equation row');
   const box=$('.book-transfer');
   check(!box.open,'transfer revealed early');
   box.querySelector('summary').click();
   check(box.open&&text(box.querySelector('p')).length>12,'transfer answer');
   if($('#lab')){
    stats.labs++;
    const sliders=all('#lab input[type=range]');
    const initial=text($('#lab .readings'));
    check(sliders.length>0&&all('#lab .readings strong').length===3,'lab controls');
    for(const val of ['min','max']){
      sliders.forEach(s=>fill(s,s[val]));
      check($('#lab .diagram svg') && !/NaN|undefined|Infinity/.test($('#lab').innerHTML),'lab extremes');
      fits();
    }
    $('#reset').click();
    check(text($('#lab .readings'))===initial,'reset');
    if(key==='m4'){
     const size=name=>$('#lab [data-force="'+name+'"] path')?.getBBox().width || 0;
     fill(sliders[0],44);
     fill(sliders[1],.15);
     const f=size('fk'),n=size('N'),w=size('mg');
     check(w>0&&Math.abs(n/w-Math.cos(44*Math.PI/180))<.0001&&Math.abs(f/n-.15)<.0001,'force scale');
     fill(sliders[1],.30);
     check(Math.abs(size('fk')-2*f)<.001&&size('N')===n&&size('mg')===w,'friction doubles');
     fill(sliders[1],0);
     check(!$('#lab [data-force="fk"]'),'zero friction hidden');
     $('#reset').click();
    }
    if(key==='m25'){
     for(const [x,T,X,Y] of [[0,'100','80','140'],[3,'200','160','80'],[4,'233.3','186.7','60']]){
      fill(sliders[0],x);
      check(all('#lab strong').map(text).join('|')===[T,X,Y].map(v=>v+' N').join('|'),'tension at d='+x);
     }
    }
   }
  }else{
   stats.topics++;
   const quiz=entry.check;
   const opts=all('[data-check-option]');
   check(opts.length===3,'answer count');
   const attempts=new Set();
   for(const [i,b] of opts.entries()){
    b.click();
    const ok=i===quiz.correct;
    check(b.getAttribute('aria-pressed')==='true' && all('[data-check-option][aria-pressed=true]').length===1,'selection');
    check(!!$('#checkFeedback .'+(ok?'correct':'retry')),'feedback '+i);
    attempts.add(text($('#checkFeedback p')));
    check($('[data-done]').getAttribute('aria-pressed')==='false','automatic mastery');
    stats.choices++;
   }
   check(attempts.size===3,'undifferentiated feedback');
   stats.checks++;
   const slider=$('[data-scale]');
   check(slider.dataset.scale===x.ref,'trial mapping');
   check($('.scaler .trial-law math') && $('.scaler input').getAttribute('aria-valuetext'),'equation and units');
   for(const val of [slider.min,slider.max]){
     fill(slider,val);
     if(x.ref==='2.7')check(all('.trial-forces [data-force]').length===(val===slider.min?0:2),'friction trial');
     check(!/NaN|Infinity|undefined/.test(text($('.scaler'))),'trial edges');
   }
   if(full){
    const done=$('[data-done]');
    done.click();
    check($('[data-done]').getAttribute('aria-pressed')==='true' && $('#checkFeedback p'),'mark without disturbing review');
    $('[data-done]').click();
   }
  }
  if(full){
   const sel='[data-save="'+key+'"]';
   $(sel).click();
   check($(sel).getAttribute('aria-pressed')==='true','favorite');
   $(sel).click();
  }
  fits();
 }
 go('u5');
 check(all('.model-row').length===4&&$('.model-row a').hash==='#m25','Unit 5 beam');
 go('t26');check(!!$('a[href="#m25"]'),'5.3 to beam');
 go('t28');check(!!$('a[href="#m25"]'),'5.5 to beam');
 go('m25');check(!!$('a[href="#t28"]'),'beam to concept');
 check(stats.diagrams===99&&stats.checks===43&&stats.choices===129&&stats.labs===9,'missing content');
 return {errors:[...new Set(errors)],stats};
}"""


def run(browser, engine, base, lang, width, height, full=False):
    ctx = browser.new_context(viewport={"width": width, "height": height})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "response", lambda r: errors.append([r.url[:140], r.status]) if r.status >= 400 else None
    )
    page.on(
        "request",
        lambda r: errors.append("network " + r.url[:140])
        if r.url.startswith("http") and not r.url.startswith(BASE)
        else None,
    )
    offline = base.startswith("file:")
    if offline:
        ctx.route("http*://**/*", lambda route: route.abort())
    page.goto(base + "?lang=" + lang + "#t26")
    page.locator(".book-lesson").wait_for(timeout=6000)
    sweep = page.evaluate(SWEEP, dict(english=lang == "en", full=full))
    errors += sweep["errors"]
    print(
        engine,
        lang,
        width,
        ("ZIP" if offline else "HTTP"),
        sweep["stats"],
        "FAIL" if errors else "PASS",
        json.dumps(errors, ensure_ascii=False)[:2400],
        flush=True,
    )
    ctx.close()
    return errors


def main():
    fails = []
    with sync_playwright() as pw, check_zip() as offline:
        for engine in ["chrome", "webkit"]:
            if engine == "chrome":
                browser = pw.chromium.launch(channel="chrome")
            else:
                custom = os.getenv("WEBKIT_PATH")
                browser = pw.webkit.launch(**({"executable_path": custom} if custom else {}))
            with browser:
                for lang in ["zh", "en"]:
                    for width, height in [(1440, 900), (1024, 768), (390, 852), (320, 640)]:
                        fails += run(
                            browser, engine, BASE, lang, width, height, width in (1440, 390)
                        )
                    fails += run(browser, engine, offline, lang, 1220, 850, True)
    assert not fails, (len(fails), fails[:10])
    print("PASS all study routes, interactions, graphics and offline pages")


if __name__ == "__main__":
    main()
