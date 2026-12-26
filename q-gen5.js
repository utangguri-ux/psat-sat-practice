/* Math — 새 유형 템플릿 5 (필요할 때만 만드는 문제 은행 전용). 정답은 코드가 계산합니다. ID: x-템플릿-번호 */
(function(){
const X='<i>x</i>',Y='<i>y</i>';
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const f=n=>n<0?'−'+Math.abs(n):String(n),g=n=>String(n);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{if(b<0){a=-a;b=-b}const k=gcd(a,b)||1;return b/k===1?String(a/k):`${a/k}/${b/k}`};
const frh=(a,b)=>fr(a,b).replace(/^-/,'−');
const ga=(n,d)=>{const s=fr(n,d),v=n/d,a=[s];if(String(v).length<=6&&s!==String(v))a.push(String(v));return a};
const sx=(c,v,first)=>{if(c===0)return '';const s=c<0?(first?'−':' − '):(first?'':' + '),a=Math.abs(c);return s+(v?(a===1?'':a)+v:a)};
const poly=(cs,vs)=>{let s='',first=true;cs.forEach((c,i)=>{if(c){s+=sx(c,vs[i],first);first=false}});return s||'0'};
const sq=v=>v+'<sup>2</sup>';
const money=c=>{/* c: 센트 */const d=c/100,a=[];if(c%100===0)a.push(String(d));a.push(d.toFixed(2));if(c%10===0&&c%100)a.push(d.toFixed(1));return [...new Set(a)]};
const usd=c=>'$'+(c%100?(c/100).toFixed(2):String(c/100)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const com=n=>n.toLocaleString('en-US');
function mc(right,wrong){const all=[...new Set([right,...wrong])];if(all.length<4)return null;const c=all.slice(0,4);for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return{c,a:c.indexOf(right)}}
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37],[11,60,61]];
const LT=['ABC','DEF','PQR','JKL','RST','XYZ','LMN','GHI','UVW','KLM'];

const SV=[['plumber','hour','hours'],['tutor','session','sessions'],['dog walker','walk','walks'],['moving company','mile','miles'],['photographer','hour','hours'],['bike rental shop','hour','hours'],['electrician','hour','hours'],['catering company','guest','guests'],['cleaning service','room','rooms'],['print shop','poster','posters'],['landscaper','hour','hours'],['music teacher','lesson','lessons']];
const VH=[['train','miles per hour','miles'],['bus','miles per hour','miles'],['cyclist','miles per hour','miles'],['ferry','kilometers per hour','kilometers'],['truck','kilometers per hour','kilometers'],['drone','kilometers per hour','kilometers']];
const ITM=['jacket','bicycle','lamp','backpack','printer','guitar','camera','desk','rug','tablet','pair of boots','coffee maker','tent','monitor'];
const ORG=[['bacteria','hour'],['rabbits','year'],['fish','year'],['users','month'],['trees','year'],['subscribers','month'],['cells','day'],['visitors','week']];
const MAT=['aluminum','oak','granite','plastic','copper','glass','rubber','ice','clay','steel'];
const PEO=[['students','teachers','school'],['adults','children','museum audience'],['cats','dogs','animal shelter'],['red tiles','blue tiles','mosaic'],['sedans','trucks','parking lot'],['novels','biographies','library display'],['tulips','daisies','garden'],['juniors','seniors','club']];

const SALE=[['florist','tulips','roses'],['bakery','muffins','loaves of bread'],['bookstore','paperbacks','hardcovers'],['farm stand','jars of honey','baskets of berries'],['museum shop','postcards','posters'],['school store','pencils','notebooks'],['café','cups of tea','sandwiches'],['garden center','seed packets','potted herbs']];
const T=[
/* ---------- Algebra ---------- */
{id:'lsolve',d:'A',lv:'both',make(){const a=nz(-9,12),c=nz(-9,12);if(a===c)return null;const x=ri(-15,15),b=ri(-40,40),d=a*x+b-c*x,ask=ri(0,2),m=nz(-5,5),n=ri(-12,12);
 const want=ask===0?x:m*x+n,lab=ask===0?X:poly([m,n],[X,'']);
 return{q:`${poly([a,b],[X,''])} = ${poly([c,d],[X,''])}<br>What value of ${X} is the solution to the equation above?`.replace('What value of '+X+' is the solution to the equation above?',ask===0?`What value of ${X} is the solution to the equation above?`:`If ${X} is the solution to the equation above, what is the value of ${lab}?`),a:[g(want)],
  e:`${X}항을 한쪽으로 모으면 ${f(a-c)}${X} = ${f(d-b)} → ${X} = ${f(x)}.${ask?` 따라서 ${lab} = ${f(want)}.`:''}`}}},
{id:'cost',d:'A',lv:'both',make(){const [w,u,us]=pick(SV),F=ri(2,30)*5,R=ri(3,60),n=ri(2,40),T=F+R*n;
 return{q:`A ${w} charges a one-time fee of $${F} plus $${R} per ${u}. A customer's total charge was $${com(T)}. For how many ${us} was the customer charged?`,a:[g(n)],
  e:`${F} + ${R}n = ${T} → ${R}n = ${T-F} → n = ${n}.`}}},
{id:'lmodel',d:'A',lv:'both',make(){const [w,u,us]=pick(SV),F=ri(2,30)*5,R=ri(3,60);if(F===R)return null;
 const r=mc(`${Y} = ${R}${X} + ${F}`,[`${Y} = ${F}${X} + ${R}`,`${Y} = ${R+F}${X}`,`${Y} = ${R}${X} − ${F}`]);if(!r)return null;
 return{q:`A ${w} charges a one-time fee of $${F} plus $${R} per ${u}. Which equation gives the total charge ${Y}, in dollars, for ${X} ${us}?`,...r,
  e:`${u}마다 ${R}달러씩 늘어나므로 기울기는 ${R}, 처음 한 번 내는 ${F}달러는 상수항입니다: ${Y} = ${R}${X} + ${F}.`}}},
{id:'linz',d:'A',lv:'both',make(){const a=nz(-9,9),b=ri(-30,30),k=ri(-20,20),v=a*k+b;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${poly([a,b],[X,''])}. For what value of ${X} does <i>f</i>(${X}) = ${f(v)}?`,a:[g(k)],
  e:`${poly([a,b],[X,''])} = ${f(v)} → ${f(a)}${X} = ${f(v-b)} → ${X} = ${f(k)}.`}}},
{id:'cap',d:'A',lv:'both',make(){const W=ri(30,120)*50,B=ri(15,90),P=ri(5,W/50-5)*25;if(P>=W)return null;const n=Math.floor((W-P)/B);if(n<2)return null;const v=pick(['delivery truck','elevator','cargo van','small boat','freight lift']);
 return{q:`A ${v} can safely carry at most ${com(W)} pounds. It already holds ${com(P)} pounds of equipment. What is the greatest number of ${B}-pound boxes that can be added without exceeding the limit?`,a:[g(n)],
  e:`${P} + ${B}b ≤ ${W} → b ≤ ${fr(W-P,B)}${(W-P)%B?` ≈ ${((W-P)/B).toFixed(2)}`:''}. 가장 큰 정수 b = ${n}.`}}},
{id:'absol',d:'A',lv:'sat',make(){const a=nz(-6,6),b=ri(-20,20),c=ri(1,30),s1n=c-b,s2n=-c-b;
 return{q:`What is the sum of the solutions to the equation |${poly([a,b],[X,''])}| = ${c}?`,a:ga(s1n+s2n,a),
  e:`${poly([a,b],[X,''])} = ${c} 또는 ${poly([a,b],[X,''])} = −${c}. ${X} = ${frh(s1n,a)} 또는 ${X} = ${frh(s2n,a)}. 합 = ${frh(-2*b,a)}.`}}},
{id:'xint',d:'A',lv:'both',make(){const a=nz(-12,12),b=nz(-12,12),c=nz(-60,60),ask=rnd()<.5;
 return{q:`In the ${X}${Y}-plane, the graph of ${poly([a,b],[X,Y])} = ${f(c)} is a line. What is the ${ask?X:Y}-coordinate of the line's ${ask?X:Y}-intercept?`,a:ga(c,ask?a:b),
  e:`${ask?`${Y} = 0을 넣으면 ${f(a)}${X} = ${f(c)} → ${X} = ${frh(c,a)}`:`${X} = 0을 넣으면 ${f(b)}${Y} = ${f(c)} → ${Y} = ${frh(c,b)}`}.`}}},
{id:'twosv',d:'A',lv:'sat',make(){const p=ri(2,15),q=ri(2,15);if(p===q)return null;const x=ri(2,40),y=ri(2,40),T=p*x+q*y,N=x+y;const [sh,A,B]=pick(SALE);
 return{q:`A ${sh} sold ${N} items in one day: ${A} for $${p} each and ${B} for $${q} each. The total from these sales was $${com(T)}. How many ${A} did the ${sh} sell?`,a:[g(x)],
  e:`a + b = ${N}, ${p}a + ${q}b = ${T}. b = ${N} − a를 대입: ${p}a + ${q}(${N} − a) = ${T} → ${f(p-q)}a = ${f(T-q*N)} → a = ${x}.`}}},
/* ---------- Advanced Math ---------- */
{id:'comp2',d:'V',lv:'both',make(){const a=nz(-6,6),b=ri(-12,12),c=ri(-9,9),k=ri(-6,6),sw=rnd()<.5;
 const gq=sw?k*k+c:a*k+b,res=sw?a*gq+b:gq*gq+c;
 const fs=poly([a,b],[X,'']),gs=poly([1,c],[sq(X),'']);
 return{q:`The functions <i>f</i> and <i>g</i> are defined by <i>f</i>(${X}) = ${sw?fs:gs} and <i>g</i>(${X}) = ${sw?gs:fs}. What is the value of <i>f</i>(<i>g</i>(${f(k)}))?`,a:[g(res)],
  e:`<i>g</i>(${f(k)}) = ${f(gq)}. <i>f</i>(${f(gq)}) = ${f(res)}.`}}},
{id:'expmod',d:'V',lv:'both',make(){const [o,per]=pick(ORG),P=ri(2,90)*(pick([10,100,1000])),r=ri(2,45),up=rnd()<.6;const b=up?(100+r)/100:(100-r)/100,bs=String(b),ws=String(r/100);
 const w=[`<i>P</i>(<i>t</i>) = ${com(P)}(${ws})<sup><i>t</i></sup>`,`<i>P</i>(<i>t</i>) = ${com(P)}(${String(up?(100-r)/100:(100+r)/100)})<sup><i>t</i></sup>`,`<i>P</i>(<i>t</i>) = ${com(P)}(1 + ${r})<sup><i>t</i></sup>`];
 const r2=mc(`<i>P</i>(<i>t</i>) = ${com(P)}(${bs})<sup><i>t</i></sup>`,w);if(!r2)return null;
 return{q:`A population of ${o} was ${com(P)} at the start of a study and ${up?'increased':'decreased'} by ${r}% each ${per}. Which function gives the population <i>P</i>(<i>t</i>) after <i>t</i> ${per}s?`,...r2,
  e:`매 ${per} ${r}% ${up?'증가':'감소'} → 직전 값의 ${up?100+r:100-r}% = ${bs}배. 따라서 <i>P</i>(<i>t</i>) = ${com(P)}(${bs})<sup><i>t</i></sup>.`}}},
{id:'radeq2',d:'V',lv:'both',make(){const a=nz(1,9),c=ri(1,15),x=ri(-20,40),b=c*c-a*x;if(Math.abs(b)>200)return null;
 return{q:`What is the solution to the equation √(${poly([a,b],[X,''])}) = ${c}?`,a:[g(x)],
  e:`양변을 제곱: ${poly([a,b],[X,''])} = ${c*c} → ${a===1?'':a}${X} = ${f(c*c-b)} → ${X} = ${f(x)}. 대입하면 √${c*c} = ${c}로 성립합니다.`}}},
{id:'expd',d:'V',lv:'both',make(){const a=nz(-7,7),b=nz(-12,12),c=nz(-7,7),d=nz(-12,12),p=a*c,q=a*d+b*c,r=b*d,ask=ri(0,2);if(q===0&&ask===1)return null;
 const want=[p,q,r][ask],nm=['<i>p</i>','<i>q</i>','<i>r</i>'][ask];
 return{q:`The expression (${poly([a,b],[X,''])})(${poly([c,d],[X,''])}) is equivalent to <i>p</i>${sq(X)} + <i>q</i>${X} + <i>r</i>, where <i>p</i>, <i>q</i>, and <i>r</i> are constants. What is the value of ${nm}?`,a:[g(want)],
  e:`전개: ${f(a)}·${f(c)}${sq(X)} + (${f(a)}·${f(d)} + ${f(b)}·${f(c)})${X} + ${f(b)}·${f(d)} = ${poly([p,q,r],[sq(X),X,''])}. ${nm} = ${f(want)}.`}}},
{id:'zerof',d:'V',lv:'both',make(){const a=nz(-5,5),p=ri(-15,15),q=ri(-15,15);if(p===-q)return null;const ask=rnd()<.5,want=ask?p-q:-p*q;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${a===1?'':a===-1?'−':f(a)}(${poly([1,-p],[X,''])})(${poly([1,q],[X,''])}). What is the ${ask?'sum':'product'} of the ${X}-coordinates of the ${X}-intercepts of the graph of <i>f</i>?`,a:[g(want)],
  e:`<i>f</i>(${X}) = 0 → ${X} = ${f(p)} 또는 ${X} = ${f(-q)}. ${ask?'합':'곱'} = ${f(want)}.`}}},
{id:'expeq2',d:'V',lv:'both',make(){const B=pick([2,3,5,7]),m=nz(-4,5),x=ri(-8,10),n=ri(-10,10),P=m*x+n;if(P<1)return null;const V=B**P;if(V>2e6)return null;
 return{q:`If ${B}<sup>${poly([m,n],[X,''])}</sup> = ${com(V)}, what is the value of ${X}?`,a:[g(x)],
  e:`${com(V)} = ${B}<sup>${P}</sup>이므로 ${poly([m,n],[X,''])} = ${P} → ${X} = ${f(x)}.`}}},
{id:'ratsim',d:'V',lv:'both',make(){const a=nz(-12,12),b=nz(-12,12);if(a===b)return null;const s=a+b,pr=a*b;
 const right=poly([1,b],[X,'']),r=mc(right,[poly([1,-b],[X,'']),poly([1,a],[X,'']),poly([1,s],[X,''])]);if(!r)return null;
 return{q:`Which expression is equivalent to (${poly([1,s,pr],[sq(X),X,''])}) / (${poly([1,a],[X,''])}), for ${X} ≠ ${f(-a)}?`,...r,
  e:`분자를 인수분해: (${poly([1,a],[X,''])})(${poly([1,b],[X,''])}). 공통인수를 약분하면 ${right}.`}}},
{id:'hfun',d:'V',lv:'both',make(){const a=nz(-9,9),b=pick([2,3,4,5]),c=ri(-30,30),k=ri(0,5),v=a*b**k+c;
 return{q:`The function <i>h</i> is defined by <i>h</i>(${X}) = ${a===1?'':a===-1?'−':f(a)}(${b})<sup>${X}</sup>${c?(c<0?' − '+(-c):' + '+c):''}. What is the value of <i>h</i>(${k})?`,a:[g(v)],
  e:`${b}<sup>${k}</sup> = ${b**k}. ${f(a)}·${b**k}${c?(c<0?' − '+(-c):' + '+c):''} = ${f(v)}.`}}},
{id:'vtx2',d:'V',lv:'sat',make(){const a=nz(-4,4),h=ri(-12,12),k=ri(-40,40),b=-2*a*h,c=a*h*h+k,ask=rnd()<.5;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${poly([a,b,c],[sq(X),X,''])}. The graph of <i>y</i> = <i>f</i>(${X}) has its vertex at (<i>h</i>, <i>k</i>). What is the value of ${ask?'<i>h</i>':'<i>k</i>'}?`,a:[g(ask?h:k)],
  e:`꼭짓점의 x좌표 h = −b/(2a) = ${f(-b)}/${f(2*a)} = ${f(h)}. k = <i>f</i>(${f(h)}) = ${f(k)}.`}}},
/* ---------- Problem Solving & Data ---------- */
{id:'pctch',d:'P',lv:'both',make(){const A=ri(4,120)*5,p=ri(2,80),up=rnd()<.55;if(!up&&p>=90)return null;const Bc=A*(100+(up?p:-p));if(Bc%100)return null;const B=Bc/100,it=pick(ITM);
 return{q:`The price of a ${it} ${up?'increased':'decreased'} from $${A} to $${B}. By what percent did the price ${up?'increase':'decrease'}?`,a:[g(p)],
  e:`변화량 ${Math.abs(B-A)} ÷ 원래 가격 ${A} = ${(Math.abs(B-A)/A).toFixed(2)} → ${p}%.`}}},
{id:'ratiop',d:'P',lv:'both',make(){const a=ri(1,12),b=ri(1,12);if(a===b||gcd(a,b)>1)return null;const k=ri(3,60),T=(a+b)*k,[A,B,C]=pick(PEO),ask=rnd()<.5;
 return{q:`In a ${C}, the ratio of ${A} to ${B} is ${a} to ${b}. If there are ${T} ${A} and ${B} in all, how many ${ask?A:B} are there?`,a:[g((ask?a:b)*k)],
  e:`전체 ${a+b}묶음 중 ${ask?a:b}묶음. 한 묶음 = ${T} ÷ ${a+b} = ${k}. 따라서 ${ask?a:b}·${k} = ${(ask?a:b)*k}.`}}},
{id:'unitc',d:'P',lv:'both',make(){const [v,un,dn]=pick(VH),S=ri(6,90),M=pick([10,12,15,20,24,30,36,40,45,48,50,54,72,75,80,84,90,96,105,120,135,150]);if(S*M%60)return null;const D=S*M/60;
 return{q:`A ${v} travels at a constant speed of ${S} ${un}. At this speed, how many ${dn} will the ${v} travel in ${M} minutes?`,a:[g(D)],
  e:`${M}분 = ${fr(M,60)}시간. ${S} × ${fr(M,60)} = ${D}.`}}},
{id:'meanadd',d:'P',lv:'both',make(){const n=ri(3,25),m=ri(10,95),m2=m+nz(-6,8),x=m2*(n+1)-n*m;if(x<0)return null;
 return{q:`The mean of a data set of ${n} numbers is ${m}. When one more number is added to the data set, the mean of the ${n+1} numbers is ${m2}. What number was added?`,a:[g(x)],
  e:`원래 합 = ${n}·${m} = ${n*m}. 새 합 = ${n+1}·${m2} = ${(n+1)*m2}. 추가한 수 = ${(n+1)*m2} − ${n*m} = ${x}.`}}},
{id:'succ',d:'P',lv:'sat',make(){const A=ri(2,200)*10,p=pick([5,10,15,20,25,30,40,50]),q=pick([5,10,15,20,25,30,40,50]),c=A*(100+p)*(100-q)/100;if(c%1)return null;const it=pick(ITM);
 return{q:`A store raised the price of a ${it} by ${p}% and later reduced the new price by ${q}%. The original price was $${com(A)}. What is the final price, in dollars?`,a:money(c),
  e:`${A} × ${(100+p)/100} × ${(100-q)/100} = ${(c/100).toFixed(2).replace(/\.00$/,'')}.`}}},
{id:'densty',d:'P',lv:'both',make(){const m=pick(MAT),d10=ri(5,120),V=ri(2,60),ask=rnd()<.5,M10=d10*V;
 const dS=String(d10/10),MS=String(M10/10);
 return{q:ask?`A block of ${m} has a volume of ${V} cubic centimeters and a mass of ${MS} grams. What is the density of the block, in grams per cubic centimeter?`:`A sample of ${m} has a density of ${dS} grams per cubic centimeter. What is the mass, in grams, of ${V} cubic centimeters of this sample?`,
  a:[ask?dS:MS],e:ask?`밀도 = 질량 ÷ 부피 = ${MS} ÷ ${V} = ${dS}.`:`질량 = 밀도 × 부피 = ${dS} × ${V} = ${MS}.`}}},
{id:'meet',d:'P',lv:'both',make(){const [v,un,dn]=pick(VH),mx=v==='cyclist'?25:80,r1=ri(5,mx),r2=ri(5,mx),t2=ri(1,16),D=(r1+r2)*t2/2;if(D%1)return null;
 return{q:`Two ${({bus:'buses',ferry:'ferries'})[v]||v+'s'} start ${com(D)} ${dn} apart and travel toward each other on the same route. One travels at ${r1} ${un} and the other at ${r2} ${un}. How many hours after they start will they meet?`,a:ga(t2,2),
  e:`두 속력의 합 = ${r1+r2}. 시간 = ${D} ÷ ${r1+r2} = ${fr(t2,2)}.`}}},
{id:'work',d:'P',lv:'sat',make(){const a=ri(2,15),b=ri(2,15);if(a===b)return null;const it=pick([['pump','drain a pool'],['printer','print a batch of flyers'],['machine','fill an order'],['crew','paint a fence'],['robot','sort a shipment']]);
 return{q:`Working alone, ${it[0]} A can ${it[1]} in ${a} hours, and ${it[0]} B can do the same job in ${b} hours. Working together at these rates, how many hours will it take the two ${it[0]}s to ${it[1]}?`,a:ga(a*b,a+b),
  e:`1시간에 1/${a} + 1/${b} = ${fr(a+b,a*b)}만큼. 걸리는 시간 = ${fr(a*b,a+b)}시간.`}}},
{id:'proj2',d:'P',lv:'both',make(){const n=pick([40,50,60,75,80,100,120,125,150,200,250,300,400,500]),k=ri(1,n-1),N=ri(2,90)*pick([100,1000]);if(N*k%n)return null;const [w,o]=pick([['students','school'],['residents','town'],['employees','company'],['members','club'],['customers','store'],['voters','county']]),act=pick(['prefer a later start time','use public transit','own a pet','read the newsletter','want a new park','exercise daily']);
 return{q:`In a random sample of ${n} ${w} of a ${o}, ${k} said they ${act}. The ${o} has ${com(N)} ${w}. Based on the sample, about how many ${w} of the ${o} would be expected to say they ${act}?`,a:[g(N*k/n)],
  e:`표본 비율 ${k}/${n}을 전체에 적용: ${com(N)} × ${k}/${n} = ${com(N*k/n)}.`}}},
/* ---------- Geometry & Trigonometry ---------- */
{id:'solv',d:'G',lv:'both',make(){const sh=ri(0,2),r=ri(1,20),h=ri(1,30);let k;if(sh===0)k=r*r*h;else if(sh===1){if(r*r*h%3)return null;k=r*r*h/3}else{if(4*r**3%3)return null;k=4*r**3/3}
 const nm=['right circular cylinder','right circular cone','sphere'][sh];
 return{q:`A ${nm} has a radius of ${r} centimeters${sh<2?` and a height of ${h} centimeters`:''}. The volume of the ${nm.split(' ').pop()} is <i>k</i>π cubic centimeters. What is the value of <i>k</i>?`.replace(/height of \d+ centimeters\. /,m=>m),a:[g(k)],
  e:sh===0?`V = πr²h = π·${r}²·${h} = ${k}π.`:sh===1?`V = (1/3)πr²h = (1/3)π·${r}²·${h} = ${k}π.`:`V = (4/3)πr³ = (4/3)π·${r}³ = ${k}π.`}}},
{id:'arc2',d:'G',lv:'sat',make(){const r=ri(2,30),t=ri(1,35)*10,ask=rnd()<.5;
 return{q:`A circle has a radius of ${r} units. A central angle of the circle measures ${t}°. The ${ask?'length of the arc':'area of the sector'} formed by this angle is <i>k</i>π ${ask?'units':'square units'}. What is the value of <i>k</i>?`,a:ask?ga(r*t,180):ga(r*r*t,360),
  e:ask?`호의 길이 = 2πr × (${t}/360) = ${frh(r*t,180)}π.`:`부채꼴 넓이 = πr² × (${t}/360) = ${frh(r*r*t,360)}π.`}}},
{id:'simtri',d:'G',lv:'both',make(){const L1=pick(LT);let L2=pick(LT);if(L1===L2)return null;const a=ri(2,30),d=ri(2,40),b=ri(2,40);if(a===d||b*d%a)return null;
 const s=(L,i,j)=>L[i]+L[j];
 return{q:`Triangle ${L1} is similar to triangle ${L2}, where ${L1[0]}, ${L1[1]}, and ${L1[2]} correspond to ${L2[0]}, ${L2[1]}, and ${L2[2]}, respectively. If ${s(L1,0,1)} = ${a}, ${s(L2,0,1)} = ${d}, and ${s(L1,1,2)} = ${b}, what is the length of ${s(L2,1,2)}?`,a:ga(b*d,a),
  e:`닮음비 ${s(L2,0,1)}/${s(L1,0,1)} = ${fr(d,a)}. ${s(L2,1,2)} = ${b} × ${fr(d,a)} = ${fr(b*d,a)}.`}}},
{id:'trigr',d:'G',lv:'both',make(){const [p,q,h]=pick(TR),k=ri(1,9),L=pick(LT),fn=ri(0,2),sw=rnd()<.5;const A=L[0],B=L[1],C=L[2];
 /* 직각은 C. 각 A의 대변 BC, 이웃변 AC */const BC=(sw?p:q)*k,AC=(sw?q:p)*k,AB=h*k;
 const nm=['sin','cos','tan'][fn],[n,d]=fn===0?[BC,AB]:fn===1?[AC,AB]:[BC,AC];
 return{q:`In right triangle ${L}, angle ${C} is a right angle, ${A}${B} = ${AB}, ${B}${C} = ${BC}, and ${A}${C} = ${AC}. What is the value of ${nm}(${A})?`,a:ga(n,d),
  e:`각 ${A}에서 대변 = ${B}${C} = ${BC}, 이웃변 = ${A}${C} = ${AC}, 빗변 = ${A}${B} = ${AB}. ${nm}(${A}) = ${fr(n,d)}.`}}},
{id:'recta',d:'G',lv:'both',make(){const L=ri(2,80),W=ri(1,L-1),ask=ri(0,2),u=pick(['meters','feet','inches','centimeters','yards']);
 if(ask===0)return{q:`A rectangle has a perimeter of ${2*(L+W)} ${u} and a length of ${L} ${u}. What is the area of the rectangle, in square ${u}?`,a:[g(L*W)],e:`2(${L} + w) = ${2*(L+W)} → w = ${W}. 넓이 = ${L} × ${W} = ${L*W}.`};
 if(ask===1)return{q:`A rectangle has an area of ${L*W} square ${u} and a length of ${L} ${u}. What is the perimeter of the rectangle, in ${u}?`,a:[g(2*(L+W))],e:`w = ${L*W} ÷ ${L} = ${W}. 둘레 = 2(${L} + ${W}) = ${2*(L+W)}.`};
 const [q,p,h]=pick(TR),k=ri(1,6);return{q:`A rectangle has a length of ${p*k} ${u} and a width of ${q*k} ${u}. What is the length, in ${u}, of a diagonal of the rectangle?`,a:[g(h*k)],e:`√(${p*k}² + ${q*k}²) = √${h*h*k*k} = ${h*k}.`}}},
{id:'triang',d:'G',lv:'both',make(){const x=ri(3,40),a=ri(1,5),c=ri(1,5),b=ri(-20,40),d=ri(-20,40),A1=a*x+b,A2=c*x+d,A3=180-A1-A2;if(A1<5||A2<5||A3<5)return null;
 return{q:`The measures of the three angles of a triangle are (${poly([a,b],[X,''])})°, (${poly([c,d],[X,''])})°, and ${A3}°. What is the value of ${X}?`,a:[g(x)],
  e:`세 각의 합은 180°: ${poly([a+c,b+d+A3],[X,''])} = 180 → ${a+c}${X} = ${180-b-d-A3} → ${X} = ${x}.`}}},
{id:'ladder',d:'G',lv:'both',make(){const [p,q,h]=pick(TR),k=ri(1,12),sw=rnd()<.5,ctx=ri(0,2),u=pick(['feet','meters']);const base=(sw?p:q)*k,ht=(sw?q:p)*k,L=h*k;
 const Q=[`A ${L}-${u==='feet'?'foot':'meter'} ladder leans against a vertical wall. The bottom of the ladder is ${base} ${u} from the base of the wall. How far up the wall, in ${u}, does the ladder reach?`,
  `A straight wire ${L} ${u} long runs from the top of a vertical pole to a point on level ground ${base} ${u} from the base of the pole. What is the height of the pole, in ${u}?`,
  `A ramp ${L} ${u} long rises from level ground to a platform. The ramp covers a horizontal distance of ${base} ${u}. What is the height of the platform, in ${u}?`][ctx];
 return{q:Q,a:[g(ht)],e:`피타고라스 정리: √(${L}² − ${base}²) = √${ht*ht} = ${ht}.`}}}
];
window.QMK=Object.assign(window.QMK||{},Object.fromEntries(T.map(t=>[t.id,{d:t.d,lv:t.lv,run:seed=>{rnd=mk(seed);let r=null;try{r=t.make()}catch(e){}return r}}])));
})();
