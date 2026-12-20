// Allow HTTP caching while preventing synthetic scores from reaching Olive.
async function isolateScores(ctx){
 await ctx.addInitScript(()=>{
  const original=window.fetch.bind(window);
  window.fetch=(url,...args)=>(url==='/api/final-score'||url==='https://wlsa-ap1-olive.vercel.app/api/final-score')?Promise.resolve(new Response(null,{status:204})):original(url,...args);
 });
}
async function enterName(page){
 await page.fill('#fe-nickname','  Alex  ');
 await page.fill('#fe-surname','Chen');
}
module.exports={isolateScores,enterName};
