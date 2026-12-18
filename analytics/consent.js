(()=>{
 const endpoint=document.currentScript?.dataset.visit
 if(!endpoint||location.origin!=='https://hhuangbruin-debug.github.io'||!location.pathname.startsWith('/wlsa-ap1/')||navigator.globalPrivacyControl)return
 const key='wlsa-visits-v1',last=key+'-day'
 const en=document.documentElement.lang.startsWith('en'),t=(zh,eng)=>en?eng:zh
 const box=document.createElement('details')
 box.style.cssText='margin:24px auto;padding:12px;max-width:680px;font:14px/1.6 system-ui;background:white;color:#153657'
 box.innerHTML='<summary style="cursor:pointer">'+t('可选访问统计与删除','Optional analytics and deletion')+'</summary><p></p><button type="button"></button>'
 const btn=box.querySelector('button'),msg=box.querySelector('p')
 const send=async body=>(await fetch(endpoint,{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})).ok
 let busy=false
 function render(){
 const id=localStorage.getItem(key)
 msg.textContent=t('自愿参与。仅发送本网站随机浏览器编号，按北京时间记录交互日期，用于统计日活与回访，最多保留 90 天。不上传答案。退出会请求删除历史。','Optional. Only a random browser ID is sent. We record active dates in Shanghai time for up to 90 days to measure visits and returns. No answers. Opt out to request deletion.')
 btn.textContent=!id?t('同意参与','Opt in'):id.startsWith('!')?t('已停用，重试删除','Off · Retry deletion'):t('已参与，退出并删除','Opt out and delete')
 }
 btn.onclick=async()=>{
 try{
 const current=localStorage.getItem(key)
 if(!current){localStorage.setItem(key,Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join(''));render();return}
 const id=current.replace(/^!/,'')
 localStorage.setItem(key,'!'+id);localStorage.removeItem(last);render()
 btn.disabled=true
 if(await send('erase:'+id)){localStorage.removeItem(key);render()}
 }catch{msg.textContent=t('操作未完成，请重试。','Operation incomplete. Please retry.')}finally{btn.disabled=false}
 }
 async function active(e){
 if(!e.isTrusted||document.hidden||busy||box.contains(e.target))return
 try{
 const id=localStorage.getItem(key),d=new Date(Date.now()+28800000).toISOString().slice(0,10)
 if(!id||id.startsWith('!')||localStorage.getItem(last)===d)return
 busy=true
 if(await send('add:'+id)){
 if(localStorage.getItem(key)===id)localStorage.setItem(last,d)
 else await send('erase:'+id)
 }
 }catch{}finally{busy=false}
 }
 try{render();document.body.append(box);for(const name of ['pointerdown','keydown'])document.addEventListener(name,active,true)}catch{}
})()
