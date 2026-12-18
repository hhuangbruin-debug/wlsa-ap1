export function dashboard(rows,demo=false){
 const title=demo?'模拟数据 · 未连接网站':'已同意统计的活跃浏览器 · 北京时间';
 const latest=rows.at(-1), peak=Math.max(1,...rows.map(r=>r.dau||0))
 const pct=r=>r.dau&&r.ret!=null?(100*r.ret/r.dau).toFixed(1)+'%':'—'
 const val=x=>x??'—'
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WLSA · 日活与回访</title><style>
*{box-sizing:border-box}body{background:#f2f6fa;color:#143253;font:16px/1.6 system-ui;margin:0}main{max-width:940px;margin:auto;padding:4vw}header{font-weight:700;color:#176964;letter-spacing:.08em}h1{margin:14px 0 0;font-size:clamp(26px,4vw,42px)}p{color:#52647b}section{background:#fff;border-radius:16px;padding:20px;margin:22px 0}article{display:flex;justify-content:space-between;background:#143253;color:white;border-radius:16px;padding:24px}strong{display:block;font-size:clamp(23px,4vw,38px)}b{color:#09786c}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:right;border-bottom:1px solid #e5edf3;padding:10px 3px}td:first-child,th:first-child{text-align:left}i{display:inline-block;background:#a4d9da;height:12px;border-radius:3px}u{display:block;height:100%;background:#0b786f;border-radius:3px}summary{cursor:pointer;font-weight:bold}small{color:#506883}@media(max-width:560px){article,section{padding:14px}body{font-size:13px}.bar{display:none}}</style>
<main><header>WLSA　 /　 AP PHYSICS 1</header><h1>日活与回访</h1><p>${title}　·　${latest.day} 当日累计</p>
<article>${[['日活 DAU',latest.dau],['新访',latest.fresh],['回访',latest.ret],['回访占比',pct(latest)]].map(([k,v])=>'<div>'+k+'<strong>'+val(v)+'</strong></div>').join('')}</article>
<section><b>近 7 天　 /　 深色为回访，浅色为新访</b><table><tr><th>日期</th><th class="bar"></th><th>日活</th><th>新访</th><th>回访</th><th>回访占比</th></tr>
${rows.slice(-7).reverse().map(r=>`<tr><td>${r.day.slice(5)}</td><td class="bar" style="width:35%;text-align:left">${r.ret!=null?'<i style="width:'+r.dau/peak*100+'%"><u style="width:'+pct(r)+'"></u></i>':''}</td><td>${val(r.dau)}</td><td>${val(r.fresh)}</td><td>${val(r.ret)}</td><td>${pct(r)}</td></tr>`).join('')}</table></section>
<section><b>首次观察后，哪一天回来？</b><p>按首次活跃日期分组，仅展示已结束的观察日。D7 表示恰好第 7 天回来。</p>
<table><tr><th>首次活跃</th><th>新访</th><th>次日 D1</th><th>第 7 天</th><th>第 30 天</th></tr>${rows.filter(r=>r.fresh).slice(-31).reverse().map(r=>'<tr><td>'+r.day.slice(5)+'</td><td>'+r.fresh+'</td>'+[1,7,30].map(n=>'<td>'+(r['d'+n]==null?'—':(100*r['d'+n]/r.fresh).toFixed(1)+'%')+'</td>').join('')+'</tr>').join('')}</table></section>
<details open><summary>统计口径与限制</summary><p>页面可见时点击、触摸或按键才算活跃。同一浏览器每天只计一次。前 30 个自然日内曾活跃即为回访，否则归为新访。清除数据或更换设备可能重复计数，共用设备可能少计。这里无法识别个人，也不代表实际答题人数。</p><p>— 表示尚未到观察日、无记录或分组过小。少于 10 个浏览器的组及可反推的小组不显示。离线、拒绝参与或网络失败的访问不计入。</p></details></main></html>`
}
