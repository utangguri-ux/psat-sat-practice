/* 사용법: 프로젝트 폴더에서 node tools/lazy-build.js — q-lazy-cfg.js를 다시 만듭니다 */
/* q-lazy-cfg.js 만들기: 템플릿별 문제 수 + 겹치는 번호(skip) 목록 */
const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);
const L=['q-rw.js','q-m.js','q-rw2.js','q-rw3.js','q-rw4.js','q-rw5.js','q-rw6.js','q-rw7.js','q-rw8.js','q-rwgen.js','q-rwgen2.js','q-gen.js','q-gen2.js','q-rwgen3.js','q-rwgen4.js','q-rwgen5.js','q-gen4.js','q-gen3.js'];
for(const f of L)vm.runInContext(fs.readFileSync(f,'utf8'),c);
const key=q=>(q.p||'')+'|'+q.q+'|'+JSON.stringify(q.c||q.a);
const have=new Set(c.window.QX.map(key));
const M1='med scat twoway sysxy mcsys range mean tix nsol expr shiftp fmed drain midp fint ltab model mbar prob dist2 arith unitr parl qsum polyev circeq2 budget lin2p samp circeq vertex mixr rem mnew rate zsum sumr quadv extang meanrm indep ratx'.split(' ');
const M2='interp boxv trap sys expo slope nosol probc expo2 fpts factor grow ineq wmean lin'.split(' ');
const QM=[...M1.map(k=>[k,1000]),...M2.map(k=>[k,750])];
const QR=[['gbar','I',8000],['spc','E',8000],['tseq','E',8000],['apc','S',8000],['ttl','S',8000],['semi','S',6000],['dang','S',3000],['rel','S',5000]];
c.window.QLZ_M=QM;c.window.QLZ_R=QR;
vm.runInContext(fs.readFileSync('q-lazy.js','utf8'),c);
const skip={},st={};let tot={rw:0,m:0};
for(const f of c.window.QLAZY){const sk=[];for(let i=0;i<f.n;i++){const q=f.get(i);if(!q){sk.push(i);continue}const k=key(q);if(have.has(k)){sk.push(i);continue}have.add(k)}
 if(sk.length)skip[f.key]=sk;tot[f.s]+=f.n-sk.length;st[f.s+'|'+f.d]=(st[f.s+'|'+f.d]||0)+f.n-sk.length}
const out=`/* 자동 생성 파일 (템플릿을 바꾸면 다시 계산): 필요할 때 만드는 문제의 템플릿별 개수와, 다른 문제와 겹쳐서 빼는 번호 */\nwindow.QLZ_M=${JSON.stringify(QM)};\nwindow.QLZ_R=${JSON.stringify(QR)};\nwindow.QLZ_SKIP=${JSON.stringify(skip)};\n`;
fs.writeFileSync('q-lazy-cfg.js',out);console.log(tot,st,'skip total',Object.values(skip).reduce((a,b)=>a+b.length,0),'bytes',out.length);
