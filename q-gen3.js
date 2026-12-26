/* Math — 새 유형 템플릿 3. 정답은 코드가 계산합니다. ID는 고정(g-템플릿-번호). */
(function(){
const X='<i>x</i>',Y='<i>y</i>';
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const f=n=>n<0?'−'+Math.abs(n):String(n),g=n=>String(n);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{if(b<0){a=-a;b=-b}const k=gcd(a,b)||1;return b/k===1?String(a/k):`${a/k}/${b/k}`};
const frd=(a,b)=>fr(a,b).replace('-','−');
const ga=(n,d)=>{const s=fr(n,d),v=n/d,a=[s];if(String(v).length<=6&&s!==String(v))a.push(String(v));return a};
const pm=(v,h)=>h>0?`${v} − ${h}`:h<0?`${v} + ${-h}`:v;
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
function mc(right,wrong){const all=[...new Set([right,...wrong])];if(all.length<4)return null;const c=all.slice(0,4);for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return{c,a:c.indexOf(right)}}

const T=[
/* ---------- Algebra ---------- */
{id:'tix',d:'A',lv:'both',make(){const a=ri(6,20),s=ri(3,a-1),x=ri(10,120),y=ri(10,120),n=x+y,T=a*x+s*y,ask=rnd()<.5;
 const ev=pick([['a school play','adult','student'],['a museum','adult','child'],['a concert','general admission','student'],['a basketball game','adult','youth']]);
 return{q:`Tickets to ${ev[0]} cost $${a} for each ${ev[1]} ticket and $${s} for each ${ev[2]} ticket. A total of ${n} tickets were sold for $${T.toLocaleString('en-US')}. How many ${ask?ev[1]:ev[2]} tickets were sold?`,a:[g(ask?x:y)],
  e:`${ev[1]} 표를 a장, ${ev[2]} 표를 s장이라 하면 a + s = ${n}, ${a}a + ${s}s = ${T}. 첫 식 × ${s}를 빼면 ${a-s}a = ${T-s*n} → a = ${x}, s = ${y}.`}}},
{id:'budget',d:'A',lv:'both',make(){const p=pick([2.5,3,3.5,4,4.25,5,6,7.5,8,12]),fee=pick([5,6,8,10,12,15]),B=ri(40,200),k=Math.floor((B-fee)/p+1e-9);if(k<2||Math.abs((B-fee)/p-k)<1e-9)return null;
 const it=pick(['notebooks','paint brushes','plants','candles','packs of batteries']);
 return{q:`An online store sells ${it} for ${money(p)} each and charges a one-time shipping fee of ${money(fee)} per order. What is the maximum number of ${it} that can be bought in one order for a total of at most ${money(B)}?`,a:[g(k)],
  e:`${p}n + ${fee} ≤ ${B} → n ≤ ${((B-fee)/p).toFixed(2)}. n은 정수이므로 최대 ${k}.`}}},
{id:'drain',d:'A',lv:'both',make(){const r=ri(3,25),t=ri(4,40),left=ri(20,300),start=left+r*t,up=rnd()<.4;
 if(up){const s=ri(20,200),T2=s+r*t;return{q:`A tank contains ${s} liters of water. Water is added at a constant rate of ${r} liters per minute. After how many minutes will the tank contain ${T2} liters?`,a:[g(t)],e:`${s} + ${r}m = ${T2} → ${r}m = ${T2-s} → m = ${t}.`}}
 return{q:`A tank contains ${start} liters of water. Water drains from the tank at a constant rate of ${r} liters per minute. After how many minutes will the tank contain ${left} liters?`,a:[g(t)],e:`${start} − ${r}m = ${left} → ${r}m = ${start-left} → m = ${t}.`}}},
{id:'nsol',d:'A',lv:'sat',make(){const a=nz(-5,6),b=nz(-6,6),c=ri(-9,9),k=nz(-3,4),kind=ri(0,2);if(k===1&&kind<2)return null;let a2,b2,c2;
 if(kind===0){a2=k*a;b2=k*b;c2=k*c+nz(-5,5)}else if(kind===1){a2=k*a;b2=k*b;c2=k*c}else{a2=a+nz(-3,3);b2=b;c2=ri(-9,9);if(!a2||a2*b===a*b2)return null}
 const E=(p,q,r)=>`${p===1?'':p===-1?'−':f(p)}${X} ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)}${Y} = ${f(r)}`;
 const ans=['zero','infinitely many','exactly one'][kind];const o=mc(ans,['zero','exactly one','infinitely many','exactly two']);
 return{q:`${E(a,b,c)}<br>${E(a2,b2,c2)}<br>How many solutions does the system of equations above have?`,...o,
  e:kind===0?`둘째 식의 x, y 계수가 첫째 식의 ${f(k)}배인데 상수항은 ${f(k)}배(${f(k*c)})가 아님 → 평행한 두 직선 → 해 없음.`:kind===1?`둘째 식이 첫째 식 전체의 ${f(k)}배 → 같은 직선 → 해가 무수히 많음.`:'두 직선의 기울기가 다름(계수비가 다름) → 한 점에서 만남 → 해 1개.'}}},
{id:'pctof',d:'A',lv:'both',make(){const p=pick([5,10,12,15,20,25,30,40,45,60,75,120,150]),y=ri(4,80)*pick([5,10]),x=p*y/100;if(!Number.isInteger(x))return null;const kind=ri(0,1);
 if(kind)return{q:`${x} is ${p}% of what number?`,a:[g(y)],e:`${x} = ${p/100}·n → n = ${x} ÷ ${p/100} = ${y}.`};
 return{q:`If ${p}% of a number is ${x}, what is ${pick([2,3])===2?'twice':'three times'} the number?`.replace(/(twice|three times)/,m=>m),a:null,_k:true,p,x,y}}},
/* ---------- Advanced Math ---------- */
{id:'proj',d:'V',lv:'sat',make(){const v=pick([32,48,64,80,96,112,128]),h0=ri(0,120),tm=v/32,mx=h0+v*v/64;if(!Number.isInteger(mx)||!Number.isInteger(tm*2))return null;const ask=rnd()<.5;
 return{q:`A ball is launched upward from a height of ${h0} feet. Its height, in feet, <i>t</i> seconds after launch is modeled by <i>h</i>(<i>t</i>) = −16<i>t</i><sup>2</sup> + ${v}<i>t</i>${h0?' + '+h0:''}. ${ask?'What is the maximum height, in feet, that the ball reaches?':'How many seconds after launch does the ball reach its maximum height?'}`,a:ask?[g(mx)]:ga(v,32),
  e:`꼭짓점의 t = −b/(2a) = ${v}/32 = ${tm}. ${ask?`h(${tm}) = −16(${tm})² + ${v}(${tm}) + ${h0} = ${mx}.`:''}`}}},
{id:'radsimp',d:'V',lv:'both',make(){const k=ri(2,9),m=pick([2,3,5,6,7,10,11]),n=k*k*m;const R=(a,b)=>`${a}√${b}`;
 const o=mc(R(k,m),[R(m,k),R(k*k,m),R(k,m*2),R(k+1,m)]);if(!o)return null;
 return{q:`Which of the following is equivalent to √${n}?`,...o,e:`${n} = ${k*k} × ${m}이고 ${k*k}는 완전제곱수 → √${n} = √${k*k}·√${m} = ${k}√${m}.`}}},
{id:'zsum',d:'V',lv:'both',make(){const a=ri(-9,9),b=ri(-9,9),c=ri(-9,9);if(new Set([a,b,c]).size<3)return null;const prod=rnd()<.4;
 const fa=r=>r===0?X:`(${pm(X,r)})`;
 return{q:`The function <i>p</i> is defined by <i>p</i>(${X}) = ${fa(a)}${fa(b)}${fa(c)}. What is the ${prod?'product':'sum'} of the zeros of <i>p</i>?`,a:[g(prod?a*b*c:a+b+c)],
  e:`(x − r) 꼴의 인수에서 영점은 r → 영점 ${f(a)}, ${f(b)}, ${f(c)}. ${prod?'곱':'합'} = ${prod?a*b*c:a+b+c}. 부호에 주의: (x + 3)이면 영점은 −3입니다.`}}},
{id:'shiftp',d:'V',lv:'sat',make(){const p=ri(-6,6),q=ri(-6,6),h=nz(-5,5),k=nz(-5,5),P=(a,b)=>`(${f(a)}, ${f(b)})`;
 const o=mc(P(p+h,q+k),[P(p-h,q+k),P(p+h,q-k),P(p-h,q-k),P(p+k,q+h)]);if(!o)return null;
 return{q:`The graph of <i>y</i> = <i>f</i>(${X}) in the ${X}${Y}-plane passes through the point ${P(p,q)}. Which point must lie on the graph of <i>y</i> = <i>f</i>(${pm(X,h)})${k<0?' − '+(-k):' + '+k}?`,...o,
  e:`f(x − h)는 그래프를 오른쪽으로 h만큼, + k는 위로 k만큼 이동합니다. 여기서 h = ${f(h)}, k = ${f(k)} → ${P(p,q)} → ${P(p+h,q+k)}. (x + 2는 왼쪽 이동임에 주의)`}}},
{id:'ratx',d:'V',lv:'both',make(){const a=nz(-9,9),b=nz(-9,9);if(a===b)return null;const s=a+b,pr=a*b;
 const num=`${X}<sup>2</sup> ${s<0?'−':'+'} ${Math.abs(s)===1?'':Math.abs(s)}${X} ${pr<0?'−':'+'} ${Math.abs(pr)}`.replace(' + 0'+X,'').replace(' − 0'+X,'');if(s===0)return null;
 const o=mc(pm(X,-b),[pm(X,b),pm(X,-a),pm(X,a)]);if(!o)return null;
 return{q:`For ${X} ≠ ${f(-a)}, which expression is equivalent to (${num}) / (${pm(X,-a)})?`,...o,e:`분자를 인수분해: (x ${a<0?'−':'+'} ${Math.abs(a)})(x ${b<0?'−':'+'} ${Math.abs(b)}). 분모 (x ${a<0?'−':'+'} ${Math.abs(a)})와 약분 → ${pm('x',-b)}.`}}},
/* ---------- Problem Solving & Data ---------- */
{id:'netpct',d:'P',lv:'sat',make(){const a=pick([10,20,25,30,40,50,60,80,100]),b=pick([10,20,25,30,40,50]),r=(100+a)*(100-b)/100;if(!Number.isInteger(r))return null;
 const it=pick(['the price of a jacket','the price of a stock','the number of visitors to a website','the value of a painting']);
 return{q:`Last year, ${it} increased by ${a}%. This year, it decreased by ${b}%. The value at the end of this year is what percent of the value at the beginning of last year?`,a:[g(r)],
  e:`원래 값 × ${(100+a)/100} × ${(100-b)/100} = 원래 값 × ${r/100} → ${r}%. (${a} − ${b} = ${a-b}처럼 단순히 빼면 틀립니다)`}}},
{id:'dens',d:'P',lv:'both',make(){const d=pick([0.5,0.8,1.2,1.5,2,2.5,2.7,3,4,7.8,8.9,11.3]),v=ri(2,60),m=Math.round(d*v*100)/100;if(!Number.isInteger(m*10))return null;const kind=ri(0,2);
 if(kind===0)return{q:`An object has a mass of ${m} grams and a volume of ${v} cubic centimeters. What is the density of the object, in grams per cubic centimeter? (Density is mass divided by volume.)`,a:[g(d)],e:`밀도 = 질량 ÷ 부피 = ${m} ÷ ${v} = ${d}.`};
 if(kind===1)return{q:`A material has a density of ${d} grams per cubic centimeter. What is the mass, in grams, of a ${v}-cubic-centimeter sample of the material?`,a:[g(m)],e:`질량 = 밀도 × 부피 = ${d} × ${v} = ${m}.`};
 return{q:`A material has a density of ${d} grams per cubic centimeter. What is the volume, in cubic centimeters, of a sample with a mass of ${m} grams?`,a:[g(v)],e:`부피 = 질량 ÷ 밀도 = ${m} ÷ ${d} = ${v}.`}}},
{id:'indep',d:'P',lv:'both',make(){const n1=ri(4,12),r1=ri(1,n1-1),n2=ri(4,12),r2=ri(1,n2-1),c=pick([['red','blue'],['green','white'],['striped','plain']]);
 return{q:`Bag A contains ${r1} ${c[0]} marble${r1>1?'s':''} and ${n1-r1} ${c[1]} marble${n1-r1>1?'s':''}. Bag B contains ${r2} ${c[0]} marble${r2>1?'s':''} and ${n2-r2} ${c[1]} marble${n2-r2>1?'s':''}. One marble is selected at random from each bag. What is the probability that both marbles are ${c[0]}?`,a:ga(r1*r2,n1*n2),
  e:`독립 사건이므로 확률을 곱합니다: (${r1}/${n1}) × (${r2}/${n2}) = ${r1*r2}/${n1*n2} = ${frd(r1*r2,n1*n2)}.`}}},
{id:'range',d:'P',lv:'both',make(){const n=ri(6,9),v=Array.from({length:n},()=>ri(10,99)).sort((a,b)=>a-b);if(new Set(v).size<n)return null;const kind=rnd()<.5;const sh=[...v].sort(()=>rnd()-.5);
 if(kind)return{q:`What is the range of the data set ${sh.join(', ')}?`,a:[g(v[n-1]-v[0])],e:`범위 = 최댓값 − 최솟값 = ${v[n-1]} − ${v[0]} = ${v[n-1]-v[0]}.`};
 const nr=v[n-2]-v[0];return{q:`The data set ${sh.join(', ')} has ${n} values. If the greatest value is removed, by how much does the range of the data set decrease?`,a:[g(v[n-1]-v[0]-nr)],e:`원래 범위 ${v[n-1]} − ${v[0]} = ${v[n-1]-v[0]}. 최댓값 제거 후 ${v[n-2]} − ${v[0]} = ${nr}. 감소량 = ${v[n-1]-v[0]-nr}.`}}},
/* ---------- Geometry & Trigonometry ---------- */
{id:'inscr',d:'G',lv:'sat',make(){const c=2*ri(15,85),rev=rnd()<.5;
 if(rev)return{q:`Points <i>A</i>, <i>B</i>, and <i>C</i> lie on a circle with center <i>O</i>. Inscribed angle <i>ACB</i> measures ${c/2}°, and central angle <i>AOB</i> intercepts the same arc. What is the measure, in degrees, of angle <i>AOB</i>?`,a:[g(c)],e:`같은 호에 대한 중심각은 원주각의 2배 → ${c/2} × 2 = ${c}°.`};
 return{q:`Points <i>A</i>, <i>B</i>, and <i>C</i> lie on a circle with center <i>O</i>. Central angle <i>AOB</i> measures ${c}°. What is the measure, in degrees, of inscribed angle <i>ACB</i>, which intercepts the same arc?`,a:[g(c/2)],e:`같은 호에 대한 원주각은 중심각의 절반 → ${c} ÷ 2 = ${c/2}°.`}}},
{id:'trap',d:'G',lv:'both',make(){const b1=ri(3,20),b2=ri(3,24),h=ri(2,15);if(b1===b2||((b1+b2)*h)%2)return null;const A=(b1+b2)*h/2,rev=rnd()<.4;
 if(rev)return{q:`A trapezoid has an area of ${A} square units and parallel sides of lengths ${b1} and ${b2} units. What is the height of the trapezoid, in units?`,a:[g(h)],e:`A = ½(b₁ + b₂)h → ${A} = ½(${b1+b2})h → h = ${2*A} ÷ ${b1+b2} = ${h}.`};
 return{q:`A trapezoid has parallel sides of lengths ${b1} and ${b2} units and a height of ${h} units. What is the area of the trapezoid, in square units?`,a:[g(A)],e:`A = ½(b₁ + b₂)h = ½(${b1} + ${b2})(${h}) = ${A}.`}}},
{id:'simar',d:'G',lv:'sat',make(){const k=pick([2,3,4,5,1.5,2.5]),A=ri(2,40)*4,B=A*k*k;if(!Number.isInteger(B))return null;const s1=ri(2,9),rev=rnd()<.4;
 if(rev)return{q:`Triangles <i>P</i> and <i>Q</i> are similar. The area of triangle <i>P</i> is ${A} square units, and the area of triangle <i>Q</i> is ${B} square units. If a side of triangle <i>P</i> has length ${s1}, what is the length of the corresponding side of triangle <i>Q</i>?`,a:[g(s1*k)],e:`넓이의 비 = ${B}/${A} = ${k*k} = (닮음비)² → 닮음비 = ${k}. 대응변 = ${s1} × ${k} = ${s1*k}.`};
 return{q:`Triangles <i>P</i> and <i>Q</i> are similar, and each side of triangle <i>Q</i> is ${k} times as long as the corresponding side of triangle <i>P</i>. If the area of triangle <i>P</i> is ${A} square units, what is the area of triangle <i>Q</i>, in square units?`,a:[g(B)],e:`넓이는 닮음비의 제곱배 → ${A} × ${k}² = ${A} × ${k*k} = ${B}. (${k}배만 하면 틀립니다)`}}},
{id:'arcr',d:'G',lv:'sat',make(){const r=ri(2,15),s=ri(1,40);if(s===r)return null;const rev=rnd()<.5;
 if(rev){const th=ri(1,6)/pick([1,2]);const L=r*th;if(!Number.isInteger(L*2))return null;return{q:`A circle has a radius of ${r} centimeters. What is the length, in centimeters, of an arc of the circle intercepted by a central angle of ${th} radians?`,a:[g(L)],e:`호의 길이 s = rθ = ${r} × ${th} = ${L}.`}}
 return{q:`In a circle with a radius of ${r} inches, an arc has a length of ${s} inches. What is the measure, in radians, of the central angle that intercepts this arc?`,a:ga(s,r),e:`θ = s/r = ${s}/${r} = ${frd(s,r)} 라디안.`}}},
{id:'cofn',d:'G',lv:'sat',make(){const kind=ri(0,1);
 if(kind){const k=ri(5,85);return{q:`In the triangle shown, angle <i>C</i> is a right angle. If 0 &lt; ${X} &lt; 90 and sin(${X}°) = cos(${k}°), what is the value of ${X}?`.replace('In the triangle shown, angle <i>C</i> is a right angle. ',''),a:[g(90-k)],e:`sin x° = cos(90° − x°)이므로 cos(${k}°) = sin(${90-k}°) → x = 90 − ${k} = ${90-k}. (직각삼각형의 두 예각은 서로 여각)`}}
 const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),[a,b,c]=rnd()<.5?tr:[tr[1],tr[0],tr[2]];
 return{q:`In right triangle <i>ABC</i>, angle <i>C</i> is the right angle and sin <i>A</i> = ${a}/${c}. What is the value of cos <i>B</i>?`,a:ga(a,c),e:`A + B = 90°이므로 cos B = sin A = ${a}/${c}. (B의 인접변은 A의 대변입니다)`}}},
{id:'circeq2',d:'G',lv:'both',make(){const h=nz(-8,8),k=nz(-8,8),r=ri(2,9),E=(a,b,c)=>`(${pm(X,a)})<sup>2</sup> + (${pm(Y,b)})<sup>2</sup> = ${c}`;
 const o=mc(E(h,k,r*r),[E(-h,-k,r*r),E(h,k,r),E(h,-k,r*r),E(-h,k,r*r)]);if(!o)return null;
 return{q:`A circle in the ${X}${Y}-plane has its center at (${f(h)}, ${f(k)}) and a radius of ${r}. Which equation represents the circle?`,...o,e:`원의 방정식 (x − h)² + (y − k)² = r² → (x ${h<0?'+':'−'} ${Math.abs(h)})² + (y ${k<0?'+':'−'} ${Math.abs(k)})² = ${r*r}. 우변은 r이 아니라 r² = ${r*r}입니다.`}}},
{id:'vscale',d:'G',lv:'both',make(){const k=ri(2,6),sh=pick([['cube','edge length'],['sphere','radius'],['right circular cylinder','radius and height'],['rectangular box','length, width, and height']]),ask=ri(0,1);
 if(ask)return{q:`Each dimension of a ${sh[0]}—its ${sh[1]}—is multiplied by ${k}. The volume of the new ${sh[0]} is how many times the volume of the original?`,a:[g(k**3)],e:`모든 길이가 ${k}배 → 부피는 ${k}³ = ${k**3}배.`};
 return{q:`The ${sh[1]} of a ${sh[0]} ${sh[1].includes(' and ')?'are':'is'} each multiplied by ${k}. The surface area of the new ${sh[0]} is how many times the surface area of the original?`,a:[g(k*k)],e:`모든 길이가 ${k}배 → 넓이는 ${k}² = ${k*k}배.`}}}
];
/* pctof 두 번째 형태 보정 */
const pc=T.find(t=>t.id==='pctof'),mk0=pc.make;pc.make=function(){const r=mk0.call(this);if(!r)return null;if(!r._k)return r;const m=rnd()<.5?2:3;
 return{q:`If ${r.p}% of a number is ${r.x}, what is ${m===2?'twice':'three times'} the number?`,a:[g(m*r.y)],e:`${r.p/100}·n = ${r.x} → n = ${r.y}. ${m===2?'2배':'3배'} = ${m*r.y}.`}};

const out=[];
/* 나중에 필요할 때 문제를 만들 수 있도록 템플릿을 공개합니다 (q-lazy.js) */
window.QMK=Object.assign(window.QMK||{},Object.fromEntries(T.map(t=>[t.id,{d:t.d,lv:t.lv,run:seed=>{rnd=mk(seed);let r=null;try{r=t.make()}catch(e){}return r}}])));
T.forEach((t,ti)=>{const seen=new Set();let n=0;let last=0;for(let s=0;s<60000&&n<560&&s-last<3000;s++){rnd=mk(91000+1000*(ti+1)+s*7919);let r=null;try{r=t.make()}catch(e){r=null}
 if(!r)continue;const key=(r.p||'')+r.q;if(seen.has(key))continue;seen.add(key);n++;last=s;out.push(Object.assign({id:`g-${t.id}-${n}`,s:'m',d:t.d,lv:t.lv},r))}});
window.QX=(window.QX||[]).concat(out);
/* 마지막 정리: 템플릿끼리 완전히 같은 문제(지문·질문·보기 동일)는 하나만 남깁니다 */
{const seen=new Set(),keep=[];for(const q of window.QX){const k=(q.p||'')+q.q+JSON.stringify(q.c||q.a);if(q.id.startsWith('g-')&&seen.has(k))continue;seen.add(k);keep.push(q)}window.QX=keep}
})();
