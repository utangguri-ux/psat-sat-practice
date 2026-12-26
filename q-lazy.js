/* 추가 문제 은행 (필요할 때 생성). 페이지를 열 때 모든 문제를 미리 만들지 않고, 출제될 때 번호(i)로 문제를 만듭니다.
   같은 번호는 항상 같은 문제가 됩니다. 다른 문제와 겹치거나 만들 수 없는 번호는 q-lazy-cfg.js에 빼 둡니다
   (템플릿을 바꾸면 이 목록을 다시 계산해야 합니다). ID: x-템플릿-번호 */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hs=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h|0};
const M=window.QMK||{},R=window.RMK||{};
/* [템플릿, 문제 수] */
const MF=window.QLZ_M||[];
const RF=window.QLZ_R||[];
const fam=[];
const ok=r=>r&&!r._bad&&r._ok!==false&&r.q&&(!r.c||(r.c.length===4&&new Set(r.c).size===4));
for(const [k,n] of MF){const t=M[k];if(!t)continue;const h=hs('m:'+k);
 fam.push({key:k,s:'m',d:t.d,n,lv:()=>t.lv,get(i){for(let a=0;a<60;a++){const r=t.run(h+i*7919+a*104729);if(ok(r)){delete r._ok;return Object.assign({id:`x-${k}-${i+1}`,s:'m',d:t.d,lv:t.lv},r)}}return null}})}
for(const [k,d,n] of RF){const t=R[k];if(!t)continue;const h=hs('r:'+k),lv=i=>i%3===0?'sat':'both';
 fam.push({key:k,s:'rw',d,n,lv,get(i){for(let a=0;a<60;a++){const o=t.run(h+i*7919+a*104729,i+a);if(ok(o))return Object.assign({},o,{id:`x-${k}-${i+1}`,s:'rw',a:0,d,lv:lv(i)})}return null}})}
const SK=window.QLZ_SKIP||{};
/* skip 목록: 배열, 또는 앞 번호와의 차이−1을 36진수로 쓴 문자열 */
const dec=v=>{if(Array.isArray(v))return v;const o=[];let x=-1;for(const t of v.split(',')){x+=parseInt(t,36)+1;o.push(x)}return o};
fam.forEach(f=>{f.skip=new Set(dec(SK[f.key]||[]))});
window.QLAZY=fam;
})();
