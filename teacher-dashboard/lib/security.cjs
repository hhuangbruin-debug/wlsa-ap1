const {OAuth2Client} = require('google-auth-library');
const google = new OAuth2Client();
const studentOrigins = ['https://hhuangbruin-debug.github.io','https://wlsa-ap1.vercel.app'];
function allowedOrigin(req) {
  const allowed=[...studentOrigins,process.env.TEACHER_DASHBOARD_ORIGIN].filter(Boolean);
  return allowed.includes(req.headers.origin) || (!req.headers.origin && process.env.NODE_ENV==='test');
}
function headers(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Vary','Origin');
  if(req.headers.origin && allowedOrigin(req)) {
    res.setHeader('Access-Control-Allow-Origin',req.headers.origin);
    res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, X-Share-Code');
  }
}
async function teacher(req) {
  const clientId=process.env.GOOGLE_CLIENT_ID, subject=process.env.TEACHER_GOOGLE_SUB, email=process.env.TEACHER_GOOGLE_EMAIL;
  if(!clientId || (!subject && !email)) return false;
  const m=/^Bearer (\S+)$/.exec(req.headers.authorization||'');
  if(!m) return false;
  try {
    const ticket=await google.verifyIdToken({idToken:m[1],audience:clientId});
    const p=ticket.getPayload();
    if(!p || p.email_verified!==true)return false;
    if(subject)return p.sub===subject;
    // Google is authoritative for Gmail and accounts in a managed Workspace.
    const authoritative=p.email?.endsWith('@gmail.com') || (p.hd && p.email?.endsWith('@'+p.hd));
    return !!(authoritative && p.email===email);
  } catch {return false;}
}
const configured=()=>!!(process.env.GOOGLE_CLIENT_ID&&(process.env.TEACHER_GOOGLE_SUB||process.env.TEACHER_GOOGLE_EMAIL));
module.exports={headers,allowedOrigin,teacher,configured};
