/* 사용법: 프로젝트 폴더에서 node --max-old-space-size=6000 tools/lazy-build.js — q-lazy-cfg.js를 다시 만듭니다.
   1) 템플릿마다 서로 다른 문제를 몇 번까지 만들 수 있는지 잽니다 (뒤로 갈수록 겹침이 늘어나므로, 겹침 3% 이하인 최대 번호).
   2) 과목별 합계가 목표(TARGET)를 넘도록 템플릿마다 개수 n을 정합니다. 이미 쓰던 번호(기존 n)는 줄이지 않습니다.
   3) 기존 번호를 먼저(예전 순서대로), 새 번호를 나중에 확인해 다른 문제와 겹치는 번호를 skip 목록에 넣습니다. 그래서 예전 ID는 그대로입니다. */
const fs=require('fs'),vm=require('vm'),cr=require('crypto');
const TARGET=1000000,MAX=200000,TH=0.03;
/* 늘리지 않는 템플릿: expr는 숫자 보기를 크기순으로 놓으면 정답이 대부분 B 자리여서 기존 개수만 둡니다 */
const HOLD=new Set(['expr']);
const L=['q-rw.js','q-m.js','q-rw2.js','q-rw3.js','q-rw4.js','q-rw5.js','q-rw6.js','q-rw7.js','q-rw8.js','q-rw9.js','q-rw10.js','q-rw11.js','q-rwgen.js','q-rwgen2.js','q-gen.js','q-gen2.js','q-rwgen3.js','q-rwgen4.js','q-rwgen5.js','q-gen4.js','q-gen3.js','q-gen5.js','q-rwgen6.js'];
const ctx=()=>{const c={window:{}};vm.createContext(c);for(const f of L)vm.runInContext(fs.readFileSync(f,'utf8'),c);return c};
const c=ctx();
const prev={window:{}};vm.createContext(prev);vm.runInContext(fs.readFileSync('q-lazy-cfg.js','utf8'),prev);
const decode=v=>{if(Array.isArray(v))return v;const o=[];let x=-1;for(const t of v.split(',')){x+=parseInt(t,36)+1;o.push(x)}return o};
const encode=a=>{let x=-1;return a.map(i=>{const d=(i-x-1).toString(36);x=i;return d}).join(',')};
const oldM=prev.window.QLZ_M,oldR=prev.window.QLZ_R,oldSkip=Object.fromEntries(Object.entries(prev.window.QLZ_SKIP||{}).map(([k,v])=>[k,new Set(decode(v))]));
const RD={ttl:'S',apc:'S',rel:'S',dang:'S',semi:'S',tseq:'E',gbar:'I',spc:'E',poss:'S',sva:'S',pron:'S',tense:'S',bound:'S',trans2:'E',syn2:'E',cmp2:'E',tbl2:'I',ded:'I'};
const famM=[...oldM.map(([k,n])=>[k,n]),...Object.keys(c.window.QMK).filter(k=>!oldM.some(([o])=>o===k)).map(k=>[k,0])];
const famR=[...oldR.map(([k,d,n])=>[k,d,n]),...Object.keys(RD).filter(k=>!oldR.some(([o])=>o===k)&&c.window.RMK[k]).map(k=>[k,RD[k],0])];
const key=q=>cr.createHash('md5').update((q.p||'')+'|'+q.q+'|'+JSON.stringify(q.c||q.a)).digest('base64').slice(0,16);
const eager=c.window.QX,eagerN={rw:eager.filter(q=>q.s==='rw').length+20,m:eager.filter(q=>q.s==='m').length+25};/* +내장 문제(QS0) */
function fams(n){c.window.QLZ_M=famM.map(([k,o])=>[k,n?n[k]:MAX]);c.window.QLZ_R=famR.map(([k,d,o])=>[k,d,n?n[k]:MAX]);c.window.QLZ_SKIP={};vm.runInContext(fs.readFileSync('q-lazy.js','utf8'),c);return c.window.QLAZY}
/* 1) 용량 측정 */
const base=new Set(eager.map(key)),best={},old={};famM.forEach(([k,o])=>old[k]=o);famR.forEach(([k,d,o])=>old[k]=o);
for(const f of fams(null)){const loc=new Set();let sk=0,b=old[f.key],win=0,ring=new Uint8Array(4000),ri=0,seen=0;
 for(let i=0;i<MAX;i++){const q=f.get(i);let bad=!q;if(q){const k=key(q);if(base.has(k)||loc.has(k))bad=true;else loc.add(k)}
  if(i<old[f.key])continue;const v=bad?1:0;win+=v-ring[ri];ring[ri]=v;ri=(ri+1)%4000;seen++;if(bad)sk++;if(sk/seen<=TH)b=i+1;if(seen>=4000&&win>800)break}
 if(HOLD.has(f.key))b=old[f.key];best[f.key]=b;process.stderr.write(`${f.s} ${f.key} ${old[f.key]}→${b}\n`)}
/* 2) 배분: 과목별로 상한 C를 찾아 Σ max(old, min(best, C)) ≥ 필요한 수 */
const N={};for(const s of ['m','rw']){const ks=(s==='m'?famM:famR).map(x=>x[0]),need=(TARGET-eagerN[s])*1.03;let lo=0,hi=MAX;
 const tot=C=>ks.reduce((t,k)=>t+Math.max(old[k],Math.min(best[k],C)),0);while(lo<hi){const m=(lo+hi)>>1;if(tot(m)>=need)hi=m;else lo=m+1}ks.forEach(k=>N[k]=Math.max(old[k],Math.min(best[k],lo)));console.error(s,'cap',lo,'sum n',tot(lo))}
/* 3) 최종 겹침 확인: 기존 번호 먼저, 새 번호 나중 */
const have=new Set(eager.map(key)),skip={},F=fams(N);const S=F.map(()=>[]);const tot={rw:0,m:0},st={};
F.forEach((f,j)=>{const o=old[f.key];for(let i=0;i<o;i++){if(oldSkip[f.key]&&oldSkip[f.key].has(i)){S[j].push(i);continue}const q=f.get(i);const k=q&&key(q);if(!q||have.has(k)){S[j].push(i);continue}have.add(k)}});
F.forEach((f,j)=>{for(let i=old[f.key];i<f.n;i++){const q=f.get(i);const k=q&&key(q);if(!q||have.has(k)){S[j].push(i);continue}have.add(k)}});
F.forEach((f,j)=>{if(S[j].length)skip[f.key]=encode(S[j]);const v=f.n-S[j].length;tot[f.s]+=v;st[f.s+'|'+f.d]=(st[f.s+'|'+f.d]||0)+v});
const QM=famM.filter(([k])=>N[k]>0).map(([k])=>[k,N[k]]),QR=famR.filter(([k])=>N[k]>0).map(([k,d])=>[k,d,N[k]]);
if(new Set([...QM,...QR].map(x=>x[0])).size!==QM.length+QR.length)throw new Error('같은 이름의 템플릿이 두 과목에 있습니다');
const out=`/* 자동 생성 파일 (tools/lazy-build.js, 템플릿을 바꾸면 다시 계산): 필요할 때 만드는 문제의 템플릿별 개수와, 다른 문제와 겹쳐서 빼는 번호(차이를 36진수로 쓴 목록) */\nwindow.QLZ_M=${JSON.stringify(QM)};\nwindow.QLZ_R=${JSON.stringify(QR)};\nwindow.QLZ_SKIP=${JSON.stringify(skip)};\n`;
fs.writeFileSync('q-lazy-cfg.js',out);console.log('lazy',tot,'eager',eagerN,'total',{rw:tot.rw+eagerN.rw,m:tot.m+eagerN.m},st,'bytes',out.length);
