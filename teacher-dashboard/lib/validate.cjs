const {idPattern,keyPattern}=require('./store.cjs');
const validName=s=>typeof s==='string'&&s.length<=32&&/^\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:[ ’'-]\p{Script=Latin}[\p{Script=Latin}\p{M}]*)*$/u.test(s);
function valid(data,key){
 if(!data||!idPattern.test(data.id||'')||!keyPattern.test(key||'')||!validName(data.nickname)||!validName(data.surname))return false;
 if(!Number.isSafeInteger(data.revision)||data.revision<0||data.revision>1000000||!Number.isSafeInteger(data.submitted)||data.submitted<1)return false;
 if(!Number.isSafeInteger(data.paperVersion)||data.paperVersion<2||data.paperVersion>5||typeof data.timedOut!=='boolean')return false;
 if(!Array.isArray(data.answers)||data.answers.length!==24||!data.answers.slice(0,20).every(x=>typeof x==='string'&&/^[A-D]?$/.test(x))||!data.answers.slice(20).every(x=>typeof x==='string'&&x.length<=100000))return false;
 if(!Number.isInteger(data.correct)||data.correct<0||data.correct>20||!Array.isArray(data.frq)||data.frq.length!==4||!data.frq.every(x=>x===null||(typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=15)))return false;
 if(!Array.isArray(data.photos)||data.photos.length>50)return false;
 return data.photos.every(p=>p&&Number.isInteger(p.question)&&p.question>=1&&p.question<=4&&idPattern.test(p.id||''));
}
module.exports=valid;
