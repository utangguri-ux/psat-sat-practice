// 로그인 아이디·비밀번호 설정: node tools/set-login.js <아이디> <비밀번호>
// index.html 의 AUTH 에 새 salt 와 PBKDF2-SHA256 해시만 넣습니다(아이디·비밀번호 자체는 저장하지 않음).
const fs=require('fs'),crypto=require('crypto'),path=require('path');
const [id,pw]=process.argv.slice(2);if(!id||!pw){console.error('usage: node tools/set-login.js <id> <pw>');process.exit(1)}
const f=path.join(__dirname,'..','index.html'),salt=crypto.randomBytes(16).toString('hex'),it=200000;
const h=crypto.pbkdf2Sync(id.trim().toLowerCase()+'\n'+pw,salt,it,32,'sha256').toString('hex');
let s=fs.readFileSync(f,'utf8');const re=/const AUTH=\{salt:'[^']*',it:\d+,h:'[^']*'\};/;
if(!re.test(s)){console.error('AUTH line not found');process.exit(1)}
fs.writeFileSync(f,s.replace(re,`const AUTH={salt:'${salt}',it:${it},h:'${h}'};`));console.log('ok');
