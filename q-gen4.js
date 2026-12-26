/* Math — 새 유형 템플릿 4. 정답은 코드가 계산합니다. ID는 고정(g-템플릿-번호). */
(function(){
const X='<i>x</i>',Y='<i>y</i>';
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const f=n=>n<0?'−'+Math.abs(n):String(n),g=n=>String(n);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{if(b<0){a=-a;b=-b}const k=gcd(a,b)||1;return b/k===1?String(a/k):`${a/k}/${b/k}`};
const ga=(n,d)=>{const s=fr(n,d),v=n/d,a=[s];if(String(v).length<=6&&s!==String(v))a.push(String(v));return a};
const sx=(c,v,first)=>{/* 계수 c와 변수 v로 항 쓰기 */if(c===0)return '';const s=c<0?(first?'−':' − '):(first?'':' + '),a=Math.abs(c);return s+(v?(a===1?'':a)+v:a)};
const poly=(cs,vs)=>{let s='',first=true;cs.forEach((c,i)=>{if(c){s+=sx(c,vs[i],first);first=false}});return s||'0'};
const sq=v=>v+'<sup>2</sup>';
function mc(right,wrong){const all=[...new Set([right,...wrong])];if(all.length<4)return null;const c=all.slice(0,4);for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return{c,a:c.indexOf(right)}}
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]];

const T=[
/* ---------- Algebra ---------- */
{id:'lin2p',d:'A',lv:'both',make(){const m=nz(-6,6),b=ri(-15,15),x1=ri(-8,8),x2=x1+nz(1,6);const y1=m*x1+b,y2=m*x2+b;
 return{q:`A line in the ${X}${Y}-plane passes through the points (${f(x1)}, ${f(y1)}) and (${f(x2)}, ${f(y2)}). What is the ${Y}-coordinate of the ${Y}-intercept of the line?`,a:[g(b)],
  e:`기울기 = (${f(y2)} − ${f(y1)}) / (${f(x2)} − ${f(x1)}) = ${f(m)}. ${f(y1)} = ${f(m)}·${f(x1)} + b → b = ${f(b)}.`}}},
{id:'sysxy',d:'A',lv:'both',make(){const x=ri(-9,9),y=ri(-9,9),a1=nz(-6,6),b1=nz(-6,6),a2=nz(-6,6),b2=nz(-6,6);if(a1*b2===a2*b1)return null;const c1=a1*x+b1*y,c2=a2*x+b2*y,ask=ri(0,2);
 const want=ask===0?x+y:ask===1?x-y:x*y,lab=ask===0?`${X} + ${Y}`:ask===1?`${X} − ${Y}`:`${X}${Y}`;
 return{q:`${poly([a1,b1],[X,Y])} = ${f(c1)}<br>${poly([a2,b2],[X,Y])} = ${f(c2)}<br>If (${X}, ${Y}) is the solution to the system of equations above, what is the value of ${lab}?`,a:[g(want)],
  e:`두 식을 연립하면 ${X} = ${f(x)}, ${Y} = ${f(y)}. 따라서 ${lab} = ${f(want)}.`}}},
{id:'absint',d:'A',lv:'sat',make(){const h=ri(-12,12),k=ri(2,15),strict=rnd()<.5,n=strict?2*k-1:2*k+1;
 return{q:`How many integer values of ${X} satisfy the inequality |${X}${h===0?'':h<0?' + '+(-h):' − '+h}| ${strict?'&lt;':'≤'} ${k}?`.replace('− 0','− 0'),a:[g(n)],
  e:`${f(h-k)} ${strict?'&lt;':'≤'} ${X} ${strict?'&lt;':'≤'} ${f(h+k)}. 정수는 ${strict?`${f(h-k+1)}부터 ${f(h+k-1)}까지`:`${f(h-k)}부터 ${f(h+k)}까지`} → ${n}개.`}}},
{id:'fint',d:'A',lv:'both',make(){const m=nz(-5,7),b=ri(-20,20),p=ri(-6,6),r=p+nz(1,5),c=ri(-8,12);if(c===p||c===r)return null;const fp=m*p+b,frr=m*r+b,fc=m*c+b;
 return{q:`For the linear function <i>f</i>, <i>f</i>(${f(p)}) = ${f(fp)} and <i>f</i>(${f(r)}) = ${f(frr)}. What is the value of <i>f</i>(${f(c)})?`,a:[g(fc)],
  e:`기울기 = (${f(frr)} − ${f(fp)}) / (${f(r)} − ${f(p)}) = ${f(m)}. f(x) = ${poly([m,b],[X,''])}. f(${f(c)}) = ${f(fc)}.`}}},
{id:'mcsys',d:'A',lv:'both',make(){const m1=nz(-3,3),b1=ri(-5,5),m2=nz(-3,3),b2=ri(-5,5);if(m1===m2)return null;
 const ok=(x,y)=>y>m1*x+b1&&y<m2*x+b2;const pts=[];for(let t=0;t<200&&pts.length<40;t++){const x=ri(-6,6),y=ri(-12,12);pts.push([x,y])}
 const good=pts.filter(p=>ok(...p)),bad=pts.filter(p=>!ok(...p)&&p[1]!==m1*p[0]+b1&&p[1]!==m2*p[0]+b2);if(!good.length||bad.length<3)return null;
 const P=([x,y])=>`(${f(x)}, ${f(y)})`,rp=P(pick(good)),w=[...new Set(bad.map(P))];if(w.length<3)return null;const r=mc(rp,w.slice(0,3));if(!r)return null;
 return{q:`${Y} &gt; ${poly([m1,b1],[X,''])}<br>${Y} &lt; ${poly([m2,b2],[X,''])}<br>Which point (${X}, ${Y}) is a solution to the system of inequalities above?`,...r,
  e:`각 점을 두 부등식에 대입합니다. ${rp}만 두 부등식을 모두 만족합니다.`}}},
{id:'arith',d:'A',lv:'both',make(){const a1=ri(-20,30),d=nz(-9,12),n=ri(8,60),an=a1+(n-1)*d;
 return{q:`In an arithmetic sequence, the first term is ${f(a1)} and each term after the first is ${d>0?d+' more':(-d)+' less'} than the previous term. What is the ${n}th term of the sequence?`,a:[g(an)],
  e:`a<sub>n</sub> = a<sub>1</sub> + (n − 1)d = ${f(a1)} + ${n-1}·(${f(d)}) = ${f(an)}.`}}},
/* ---------- Advanced Math ---------- */
{id:'expo2',d:'V',lv:'both',make(){const a=ri(2,12),b=ri(1,10),c=ri(1,15),p=ri(1,4),k=p*(a+b)-c;
 return{q:`If (${X}<sup>${a}</sup> · ${X}<sup>${b}</sup>)<sup>${p}</sup> / ${X}<sup>${c}</sup> = ${X}<sup><i>k</i></sup> for all nonzero values of ${X}, what is the value of <i>k</i>?`.replace('<sup>1</sup> /',' /'),a:[g(k)],
  e:`밑이 같으면 곱은 지수를 더하고, 거듭제곱은 곱하고, 나눗셈은 뺍니다: ${p}(${a} + ${b}) − ${c} = ${k}.`}}},
{id:'qsum',d:'V',lv:'both',make(){const a=nz(-3,4),r=ri(-9,9),s=ri(-9,9),ask=rnd()<.5;if(r===s)return null;const b=-a*(r+s),c=a*r*s,v=ask?r+s:r*s;
 const R=mc(g(v),[g(ask?-(r+s):-r*s),g(ask?r*s:r+s),g(ask?r+s+1:r*s+1),g(ask?r+s-1:r*s-1)]);if(!R)return null;
 return{q:`What is the ${ask?'sum':'product'} of the solutions to the equation ${poly([a,b,c],[sq(X),X,''])} = 0?`,...R,c:R.c.map(t=>t.replace('-','−')),
  e:`인수분해하면 ${f(a)}(${X} − (${f(r)}))(${X} − (${f(s)})) = 0 → 해는 ${f(r)}, ${f(s)}. ${ask?`합 = −b/a = ${f(v)}`:`곱 = c/a = ${f(v)}`}.`}}},
{id:'fshift',d:'V',lv:'both',make(){const h=nz(-6,6),k=ri(-10,10),p=ri(-6,8),v=(p-h)**2+k;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${sq(X)}. The function <i>g</i> is defined by <i>g</i>(${X}) = <i>f</i>(${X} ${h>0?'− '+h:'+ '+(-h)})${k?(k>0?' + '+k:' − '+(-k)):''}. What is the value of <i>g</i>(${f(p)})?`,a:[g(v)],
  e:`g(${f(p)}) = f(${f(p)} ${h>0?'− '+h:'+ '+(-h)})${k?(k>0?' + '+k:' − '+(-k)):''} = (${f(p-h)})² ${k>=0?'+ '+k:'− '+(-k)} = ${f(v)}.`}}},
{id:'geom',d:'V',lv:'both',make(){const a1=pick([1,2,3,4,5,6,8,10,12,15,20]),r=pick([2,3,-2,4,5]),n=ri(4,7),an=a1*r**(n-1);if(Math.abs(an)>200000)return null;
 return{q:`The first term of a geometric sequence is ${a1}, and each term after the first is ${r} times the previous term. What is the ${n===1?'first':n+'th'} term of the sequence?`.replace(' -2 times',' −2 times'),a:[g(an)],
  e:`a<sub>n</sub> = ${a1}·(${f(r)})<sup>n−1</sup> = ${a1}·(${f(r)})<sup>${n-1}</sup> = ${f(an)}.`}}},
{id:'halfl',d:'V',lv:'both',make(){const h=pick([2,3,4,5,6,8,10,12,20,30]),k=ri(1,5),A0=pick([32,64,80,96,128,160,200,256,320,400,480,512,640,800,960,1024]),A=A0/2**k;if(!Number.isInteger(A))return null;
 const sub=pick([['A radioactive substance','grams','years'],['A medication in a patient\'s bloodstream','milligrams','hours'],['A sample of a chemical compound','grams','days']]);
 return{q:`${sub[0]} has a half-life of ${h} ${sub[2]}, meaning the amount remaining is halved every ${h} ${sub[2]}. If the initial amount is ${A0} ${sub[1]}, how many ${sub[1]} remain after ${h*k} ${sub[2]}?`,a:[g(A)],
  e:`${h*k} ÷ ${h} = ${k}번 반감 → ${A0}·(1/2)<sup>${k}</sup> = ${A}.`}}},
{id:'ratsol',d:'V',lv:'sat',make(){const x=ri(-12,15),a=ri(-9,9),b=ri(-9,9);if(a===b||x+b===0||x+a===0)return null;const n=x+a,d=x+b,k=gcd(n,d)||1;const c=n/k,e=d/k;if(Math.abs(e)>15||Math.abs(c)>15||c===e)return null;
 if(e<0)return null;
 return{q:`What value of ${X} satisfies the equation (${X} ${a<0?'− '+(-a):'+ '+a}) / (${X} ${b<0?'− '+(-b):'+ '+b}) = ${c<0?'−'+(-c):c}${e===1?'':'/'+e}?`.replace(/ \+ 0\)/g,')'),a:[g(x)],
  e:`교차해서 곱하면 ${e}(${X} ${a<0?'− '+(-a):'+ '+a}) = ${f(c)}(${X} ${b<0?'− '+(-b):'+ '+b}) → ${f(e-c)}${X} = ${f(c*b-e*a)} → ${X} = ${f(x)}.`}}},
{id:'polyev',d:'V',lv:'both',make(){const a=ri(-6,6),b=ri(-9,9),c=ri(-15,15),k=nz(-4,4),v=k**3+a*k*k+b*k+c;
 return{q:`The function <i>p</i> is defined by <i>p</i>(${X}) = ${poly([1,a,b,c],[X+'<sup>3</sup>',sq(X),X,''])}. What is the value of <i>p</i>(${f(k)})?`,a:[g(v)],
  e:`(${f(k)})³ ${a>=0?'+':'−'} ${Math.abs(a)}(${f(k)})² ${b>=0?'+':'−'} ${Math.abs(b)}(${f(k)}) ${c>=0?'+':'−'} ${Math.abs(c)} = ${k**3} ${a*k*k>=0?'+':'−'} ${Math.abs(a*k*k)} ${b*k>=0?'+':'−'} ${Math.abs(b*k)} ${c>=0?'+':'−'} ${Math.abs(c)} = ${f(v)}.`}}},
{id:'radeq',d:'V',lv:'both',make(){const b=ri(2,14),a=ri(-30,30),m=pick([1,1,2,3]),x=(b*b-a)/m;if(!Number.isInteger(x))return null;
 return{q:`What is the solution to the equation √(${m>1?m:''}${X} ${a<0?'− '+(-a):'+ '+a}) = ${b}?`.replace(' + 0)',')'),a:[g(x)],
  e:`양변을 제곱하면 ${m>1?m:''}${X} ${a<0?'− '+(-a):'+ '+a} = ${b*b} → ${X} = ${f(x)}. 대입하면 √${b*b} = ${b}로 성립합니다.`}}},
/* ---------- Problem Solving & Data ---------- */
{id:'pctud',d:'P',lv:'both',make(){const P0=pick([40,50,60,80,100,120,150,200,240,250,300,400,500,800]),p=pick([10,20,25,30,40,50]),q=pick([10,20,25,30,40,50]),v=P0*(1+p/100)*(1-q/100);if(Math.abs(v*100-Math.round(v*100))>1e-6)return null;const V=Math.round(v*100)/100;
 const it=pick(['jacket','bicycle','lamp','tablet','backpack','chair']);
 return{q:`The price of a ${it} was $${P0}. The price was increased by ${p}%, and then the new price was decreased by ${q}%. What was the final price, in dollars, of the ${it}?`,a:[g(V)],
  e:`${P0} × ${1+p/100} × ${1-q/100} = ${V}. 퍼센트 변화는 차례로 곱합니다(${p}%와 −${q}%를 단순히 더하면 안 됩니다).`}}},
{id:'unitr',d:'P',lv:'both',make(){const r=ri(2,25),m=pick([2,3,4,5,6,8,10,12]),n=r*m,t=ri(5,90),v=r*t;
 const mac=pick([['A machine fills','bottles'],['A printer prints','pages'],['A bakery oven bakes','loaves of bread'],['A factory robot assembles','parts']]);
 return{q:`${mac[0]} ${n} ${mac[1]} every ${m} minutes. At this rate, how many ${mac[1]} will it ${mac[0].split(' ').pop().replace(/s$/,'')} in ${t} minutes?`.replace(' assemble ',' assemble ').replace('it fill','it fill'),a:[g(v)],
  e:`분당 ${n} ÷ ${m} = ${r}. ${t}분 → ${r} × ${t} = ${v}.`}}},
{id:'meanrm',d:'P',lv:'both',make(){const n=ri(5,12),M=ri(20,90),v=ri(5,120),S=n*M-v,nm=S/(n-1);if(S<=0)return null;if(!Number.isInteger(nm*10)&&!Number.isInteger(nm))return null;if(!Number.isInteger(nm))return null;
 return{q:`The mean of ${n} numbers is ${M}. When one of the numbers, ${v}, is removed, what is the mean of the remaining numbers?`,a:[g(nm)],
  e:`합 = ${n} × ${M} = ${n*M}. ${v}를 빼면 ${S}, 남은 ${n-1}개의 평균 = ${S} ÷ ${n-1} = ${nm}.`}}},
{id:'probc',d:'P',lv:'both',make(){const r=ri(2,15),b=ri(2,15),gr=ri(1,12),T=r+b+gr,ask=ri(0,2);const col=['red','blue','green'],cnt=[r,b,gr];
 const num=ask===0?T-r:ask===1?r+b:gr,lab=ask===0?'not red':ask===1?'either red or blue':'green';
 return{q:`A bag contains ${r} red marbles, ${b} blue marbles, and ${gr} green ${gr===1?'marble':'marbles'}. If one marble is selected at random, what is the probability that it is ${lab}?`,a:ga(num,T),
  e:`전체 ${T}개 중 "${lab}"인 것은 ${num}개 → ${fr(num,T)}.`}}},
{id:'scalem',d:'P',lv:'both',make(){const k=pick([2,5,10,20,25,50]),d=ri(2,40)/2,v=k*d;
 return{q:`On a map, 1 centimeter represents ${k} kilometers. Two towns are ${d} centimeters apart on the map. What is the actual distance, in kilometers, between the two towns?`,a:[g(v)],
  e:`${d} × ${k} = ${v} km.`}}},
{id:'mixr',d:'P',lv:'both',make(){const a=ri(1,9),b=ri(1,9);if(a===b||gcd(a,b)!==1)return null;const u=ri(3,60),T=(a+b)*u,big=rnd()<.5;
 const ctx=pick([['A recipe uses flour and sugar','cups of flour','cups of sugar','cups'],['A club has members who are juniors and seniors','juniors','seniors','members'],['A garden has tomato plants and pepper plants','tomato plants','pepper plants','plants']]);
 return{q:`${ctx[0]} in a ratio of ${a} to ${b}. If there are ${T} ${ctx[3]} in total, how many ${big?ctx[1]:ctx[2]} are there?`,a:[g(big?a*u:b*u)],
  e:`한 몫 = ${T} ÷ (${a} + ${b}) = ${u}. ${big?ctx[1]:ctx[2]} = ${big?a:b} × ${u} = ${big?a*u:b*u}.`}}},
/* ---------- Geometry & Trigonometry ---------- */
{id:'polyang',d:'G',lv:'both',make(){const n=pick([5,6,8,9,10,12,15,18,20,24,30,36]),ask=ri(0,2);const S=(n-2)*180,each=S/n,ext=360/n;
 const q=ask===0?`What is the sum of the measures, in degrees, of the interior angles of a polygon with ${n} sides?`:ask===1?`What is the measure, in degrees, of each interior angle of a regular polygon with ${n} sides?`:`Each exterior angle of a regular polygon measures ${ext}°. How many sides does the polygon have?`;
 return{q,a:[g(ask===0?S:ask===1?each:n)],e:ask===0?`(n − 2) × 180 = ${n-2} × 180 = ${S}.`:ask===1?`내각의 합 ${S} ÷ ${n} = ${each}.`:`외각의 합은 항상 360° → 360 ÷ ${ext} = ${n}.`}}},
{id:'extang',d:'G',lv:'both',make(){const a=ri(20,100),b=ri(20,150-a),ask=rnd()<.5;
 return{q:ask?`In triangle <i>ABC</i>, the measure of angle <i>A</i> is ${a}° and the measure of angle <i>B</i> is ${b}°. Side <i>BC</i> is extended past point <i>C</i>. What is the measure, in degrees, of the exterior angle formed at vertex <i>C</i>?`
  :`In triangle <i>ABC</i>, side <i>BC</i> is extended past point <i>C</i>, forming an exterior angle at <i>C</i> that measures ${a+b}°. If the measure of angle <i>A</i> is ${a}°, what is the measure, in degrees, of angle <i>B</i>?`,a:[g(ask?a+b:b)],
  e:ask?`외각 = 이웃하지 않은 두 내각의 합 = ${a} + ${b} = ${a+b}.`:`외각 = ∠A + ∠B → ${a+b} = ${a} + ∠B → ∠B = ${b}.`}}},
{id:'parl',d:'G',lv:'both',make(){const x=ri(5,30),p=ri(2,7),q=ri(2,7);if(p===q)return null;const sup=rnd()<.5;let A=p*x,B;
 if(sup){B=180-A;if(B<=10)return null}else B=A;const c1=ri(-20,30),c2=sup?180-(p*x+c1)-q*x:p*x+c1-q*x;const a1=p*x+c1,a2=q*x+c2;if(a1<=0||a2<=0||a1>=180||a2>=180)return null;
 const t=(k,c)=>`(${k}${X}${c?(c>0?' + '+c:' − '+(-c)):''})°`;
 return{q:`Two parallel lines are cut by a transversal. One angle formed measures ${t(p,c1)} and ${sup?'a same-side interior angle':'its corresponding angle'} measures ${t(q,c2)}. What is the value of ${X}?`,a:[g(x)],
  e:sup?`평행선에서 같은 쪽 내각의 합은 180°: ${p}x ${c1>=0?'+':'−'} ${Math.abs(c1)} + ${q}x ${c2>=0?'+':'−'} ${Math.abs(c2)} = 180 → x = ${x}.`:`동위각은 크기가 같습니다: ${p}x ${c1>=0?'+':'−'} ${Math.abs(c1)} = ${q}x ${c2>=0?'+':'−'} ${Math.abs(c2)} → x = ${x}.`}}},
{id:'circa',d:'G',lv:'both',make(){const r=ri(2,30),ask=ri(0,2);
 if(ask===0)return{q:`A circle has a circumference of ${2*r}π centimeters. The area of the circle is <i>k</i>π square centimeters. What is the value of <i>k</i>?`,a:[g(r*r)],e:`2πr = ${2*r}π → r = ${r}. 넓이 = πr² = ${r*r}π.`};
 if(ask===1)return{q:`A circle has an area of ${r*r}π square inches. The circumference of the circle is <i>k</i>π inches. What is the value of <i>k</i>?`,a:[g(2*r)],e:`πr² = ${r*r}π → r = ${r}. 둘레 = 2πr = ${2*r}π.`};
 return{q:`A circle has a diameter of ${2*r} meters. The area of the circle is <i>k</i>π square meters. What is the value of <i>k</i>?`,a:[g(r*r)],e:`반지름 = ${r}. 넓이 = π·${r}² = ${r*r}π.`}}},
{id:'boxv',d:'G',lv:'both',make(){const l=ri(2,20),w=ri(2,15),h=ri(2,12),ask=ri(0,2);
 if(ask===0)return{q:`A rectangular box has a length of ${l} inches, a width of ${w} inches, and a height of ${h} inches. What is the volume, in cubic inches, of the box?`,a:[g(l*w*h)],e:`${l} × ${w} × ${h} = ${l*w*h}.`};
 if(ask===1)return{q:`A rectangular box has a length of ${l} centimeters, a width of ${w} centimeters, and a height of ${h} centimeters. What is the total surface area, in square centimeters, of the box?`,a:[g(2*(l*w+l*h+w*h))],e:`2(lw + lh + wh) = 2(${l*w} + ${l*h} + ${w*h}) = ${2*(l*w+l*h+w*h)}.`};
 return{q:`A rectangular tank has a volume of ${l*w*h} cubic feet. The base of the tank is ${l} feet long and ${w} feet wide. What is the height, in feet, of the tank?`,a:[g(h)],e:`${l*w*h} ÷ (${l} × ${w}) = ${h}.`}}},
{id:'trig2',d:'G',lv:'sat',make(){const [a,b,c]=pick(TR),k=ri(1,6),[p,q]=rnd()<.5?[a,b]:[b,a],ask=ri(0,2);
 const A=p*k,B=q*k,C=c*k;/* 각 A의 대변 p·k, 이웃변 q·k */
 const name=['sin','cos','tan'][ask],val=ask===0?[p,c]:ask===1?[q,c]:[p,q];
 return{q:`In right triangle <i>ABC</i>, angle <i>C</i> is the right angle, <i>BC</i> = ${A}, <i>AC</i> = ${B}, and <i>AB</i> = ${C}. What is the value of ${name}(<i>A</i>)?`,a:ga(val[0],val[1]),
  e:`각 A의 대변 BC = ${A}, 이웃변 AC = ${B}, 빗변 AB = ${C}. ${name}(A) = ${ask===0?'대변/빗변':ask===1?'이웃변/빗변':'대변/이웃변'} = ${fr(val[0]*k,val[1]*k)} = ${fr(val[0],val[1])}.`}}},
{id:'simv',d:'G',lv:'sat',make(){const a=ri(1,5),b=ri(2,6);if(a>=b||gcd(a,b)!==1)return null;const V=ri(1,12)*a**3,ask=rnd()<.5;
 const s=pick(['cubes','cylinders','cones','rectangular prisms']);
 if(ask)return{q:`Two similar ${s} have corresponding edge lengths in the ratio ${a} to ${b}. If the volume of the smaller solid is ${V} cubic units, what is the volume, in cubic units, of the larger solid?`.replace('edge lengths',s==='cubes'||s==='rectangular prisms'?'edge lengths':'heights'),a:[g(V/a**3*b**3)],
  e:`길이 비가 ${a}:${b}이면 부피 비는 ${a}³:${b}³ = ${a**3}:${b**3}. ${V} × ${b**3}/${a**3} = ${V/a**3*b**3}.`};
 return{q:`Two similar ${s} have corresponding ${s==='cubes'||s==='rectangular prisms'?'edge lengths':'heights'} in the ratio ${a} to ${b}. The surface area of the smaller solid is ${a*a*ri(2,9)} square units. What is the ratio of the surface area of the larger solid to that of the smaller solid?`,a:ga(b*b,a*a),
  e:`길이 비 ${a}:${b} → 넓이 비 ${a*a}:${b*b}. 큰 것 : 작은 것 = ${b*b}/${a*a}.`}}},
{id:'dist2',d:'G',lv:'both',make(){const [a,b,c]=pick(TR),k=ri(1,3),x1=ri(-10,10),y1=ri(-10,10),sx=pick([1,-1]),sy=pick([1,-1]),sw=rnd()<.5;const dx=(sw?b:a)*k*sx,dy=(sw?a:b)*k*sy;
 return{q:`In the ${X}${Y}-plane, what is the distance between the points (${f(x1)}, ${f(y1)}) and (${f(x1+dx)}, ${f(y1+dy)})?`,a:[g(c*k)],
  e:`√((${f(dx)})² + (${f(dy)})²) = √(${dx*dx} + ${dy*dy}) = √${c*c*k*k} = ${c*k}.`}}}
];

const out=[];
/* 나중에 필요할 때 문제를 만들 수 있도록 템플릿을 공개합니다 (q-lazy.js) */
window.QMK=Object.assign(window.QMK||{},Object.fromEntries(T.map(t=>[t.id,{d:t.d,lv:t.lv,run:seed=>{rnd=mk(seed);let r=null;try{r=t.make()}catch(e){}return r}}])));
T.forEach((t,ti)=>{const seen=new Set();let n=0;let last=0;for(let s=0;s<30000&&n<700&&s-last<3000;s++){rnd=mk(123000+1000*(ti+1)+s*7919);let r=null;try{r=t.make()}catch(e){r=null}
 if(!r)continue;const key=(r.p||'')+r.q+JSON.stringify(r.c||'');if(seen.has(key))continue;seen.add(key);n++;last=s;out.push(Object.assign({id:`g-${t.id}-${n}`,s:'m',d:t.d,lv:t.lv},r))}});
window.QX=(window.QX||[]).concat(out);
})();
