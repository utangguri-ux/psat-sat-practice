// 리아의 한마디 게시판 열쇠 설정: node tools/set-notes-token.js
// - 아이디·비밀번호·GitHub 토큰을 화면에 보이지 않게 입력받습니다(터미널 기록에도 남지 않음).
// - 아이디·비밀번호가 사이트 로그인(AUTH)과 맞는지 확인한 뒤, 사진과 같은 열쇠(PHOTO.salt로 만든 AES-GCM)로
//   토큰을 암호화해 index.html 의 NOTE.t 에만 넣습니다. 토큰 원문은 어디에도 저장하지 않습니다.
// - 토큰은 leah-notes 저장소 하나에 Contents 읽기·쓰기 권한만 준 fine-grained 토큰을 쓰세요.
const fs=require('fs'),crypto=require('crypto'),path=require('path'),readline=require('readline');
const f=path.join(__dirname,'..','index.html');let s=fs.readFileSync(f,'utf8');
const A=s.match(/const AUTH=\{salt:'([^']*)',it:(\d+),h:'([^']*)'\};/),P=s.match(/const PHOTO=\{salt:'([^']*)',n:\d+\};/),rn=/const NOTE=\{repo:'([^']*)',t:'[^']*'\};/;
if(!A||!P||!rn.test(s)){console.error('AUTH/PHOTO/NOTE line not found in index.html');process.exit(1)}
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout,terminal:true});
  rl._writeToOutput=c=>{if(c.includes(q))rl.output.write(c);else if(c==='\r\n'||c==='\n')rl.output.write(c)};
  rl.question(q,a=>{rl.close();process.stdout.write('\n');res(a)})})}
(async()=>{
  const id=await ask('사이트 아이디: '),pw=await ask('사이트 비밀번호: ');
  const secret=id.trim().toLowerCase()+'\n'+pw,it=+A[2];
  if(crypto.pbkdf2Sync(secret,A[1],it,32,'sha256').toString('hex')!==A[3]){console.error('아이디 또는 비밀번호가 사이트 로그인과 다릅니다.');process.exit(1)}
  const tok=(await ask('GitHub 토큰(github_pat_...): ')).trim();
  if(!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(tok)){console.error('토큰 형식이 아닙니다.');process.exit(1)}
  const repo=s.match(rn)[1];
  const r=await fetch(`https://api.github.com/repos/${repo}/contents/notes.json`,{headers:{Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'}});
  if(!r.ok){console.error(`토큰으로 ${repo} 를 읽지 못했습니다 (HTTP ${r.status}). 저장소 선택과 Contents 권한을 확인하세요.`);process.exit(1)}
  const key=crypto.pbkdf2Sync(secret,P[1],it,32,'sha256'),iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);
  const blob=Buffer.concat([iv,c.update(tok,'utf8'),c.final(),c.getAuthTag()]).toString('hex');
  s=s.replace(rn,`const NOTE={repo:'${repo}',t:'${blob}'};`);fs.writeFileSync(f,s);
  console.log('완료: 암호화한 토큰을 index.html 에 넣었습니다. 이제 Claude에게 배포해 달라고 하세요.');
})();
