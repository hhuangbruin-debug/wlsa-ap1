// Local teacher tool only. Use the signed-in Vercel CLI, never browser credentials.
const {list,get}=require('@vercel/blob');
const {writeFileSync}=require('node:fs');
const {join}=require('node:path');
const {homedir}=require('node:os');
const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
async function exportScores(){
 const rows=[['Full name','MCQ /40',...[1,2,3,4].map(i=>'FRQ '+i+' self-assessed /15'),'Total /100','Submission','Received (UTC)','Updated (UTC)']];
 let cursor;
 do{
  const batch=await list({prefix:'final-scores/',cursor,limit:100});
  for(let i=0;i<batch.blobs.length;i+=5){
   await Promise.all(batch.blobs.slice(i,i+5).map(async({pathname})=>{
    const blob=await get(pathname,{access:'private',useCache:false});
    if(!blob)return;
    const s=await new Response(blob.stream).json();
    rows.push([s.fullName,s.mcq,...s.frqSelfAssessed,s.total??'Pending',s.timedOut?'Automatic':'Manual',s.firstReceived,s.updated]);
   }));
  }
  cursor=batch.cursor;
 }while(cursor);
 const filename=join(homedir(),'Downloads','Olive-Final-'+new Date().toISOString().replaceAll(':','-')+'.csv');
 writeFileSync(filename,'\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n',{flag:'wx',mode:0o600});
 console.log('Exported',rows.length-1,'records to',filename);
}
exportScores().catch(()=>{console.error('Export failed. Check your Vercel project access and network.');process.exitCode=1});
