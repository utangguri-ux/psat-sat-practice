// 로그인 아이디·비밀번호 설정 + 사진 암호화: node tools/set-login.js <아이디> <비밀번호>
// - index.html 의 AUTH 에 새 salt 와 PBKDF2-SHA256 해시만 넣습니다(아이디·비밀번호 자체는 저장하지 않음).
// - 원본 사진(저장소 밖 ../PSATSAT-photos/pNN.jpg)을 같은 아이디·비밀번호에서 만든 다른 열쇠로
//   AES-256-GCM 암호화해 photos/pNN.bin(앞 12바이트 iv + 암호문 + 태그)으로 씁니다. 원본 사진은 저장소에 넣지 마세요.
const fs=require('fs'),crypto=require('crypto'),path=require('path');
const [id,pw]=process.argv.slice(2);if(!id||!pw){console.error('usage: node tools/set-login.js <id> <pw>');process.exit(1)}
const ROOT=path.join(__dirname,'..'),f=path.join(ROOT,'index.html'),SRC=path.join(ROOT,'..','PSATSAT-photos'),it=200000;
const secret=id.trim().toLowerCase()+'\n'+pw,derive=salt=>crypto.pbkdf2Sync(secret,salt,it,32,'sha256');
let s=fs.readFileSync(f,'utf8');
const ra=/const AUTH=\{salt:'[^']*',it:\d+,h:'[^']*'\};/,rp=/const PHOTO=\{salt:'[^']*',n:(\d+)\};/;
if(!ra.test(s)||!rp.test(s)){console.error('AUTH/PHOTO line not found');process.exit(1)}
const salt=crypto.randomBytes(16).toString('hex'),psalt=crypto.randomBytes(16).toString('hex');
s=s.replace(ra,`const AUTH={salt:'${salt}',it:${it},h:'${derive(salt).toString('hex')}'};`);
const n=+s.match(rp)[1],key=derive(psalt),out=path.join(ROOT,'photos');
fs.mkdirSync(out,{recursive:true});
for(let i=1;i<=n;i++){const nm='p'+String(i).padStart(2,'0'),src=path.join(SRC,nm+'.jpg');
  if(!fs.existsSync(src)){console.error('missing original photo: '+src);process.exit(1)}
  const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv),ct=Buffer.concat([c.update(fs.readFileSync(src)),c.final()]);
  fs.writeFileSync(path.join(out,nm+'.bin'),Buffer.concat([iv,ct,c.getAuthTag()]));}
s=s.replace(rp,`const PHOTO={salt:'${psalt}',n:${n}};`);
fs.writeFileSync(f,s);console.log('ok: login hash set, '+n+' photos encrypted');
