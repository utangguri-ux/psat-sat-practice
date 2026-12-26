/* Math — 템플릿으로 만드는 문제. 시드가 고정되어 있어 매번 같은 문제가 같은 ID(g-템플릿-번호)로 만들어집니다.
   정답은 코드가 계산합니다. d: A=Algebra, V=Advanced Math, P=Problem Solving & Data, G=Geometry & Trigonometry */
(function(){
const X='<i>x</i>',Y='<i>y</i>',X2='<i>x</i><sup>2</sup>',Y2='<i>y</i><sup>2</sup>';
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(rnd()*a.length)];
const nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const f=n=>n<0?'−'+Math.abs(n):String(n);              // 화면 표시용 음수
const g=n=>String(n);                                  // 입력형 정답
const ex=ts=>{let s='';for(const[n,v]of ts){if(!n)continue;const a=Math.abs(n),b=(a===1&&v?'':a)+v;s+=s?(n<0?' − ':' + ')+b:(n<0?'−':'')+b}return s||'0'};
const pm=(v,h)=>h>0?`${v} − ${h}`:`${v} + ${-h}`;      // (x − h)
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{const k=gcd(a,b);return b/k===1?String(a/k):`${a/k}/${b/k}`};
const pi=n=>n===1?'π':n+'π';
const money=n=>'$'+n.toFixed(2);
function mc(right,wrong){const all=[right,...wrong];if(new Set(all).size<4||all.length<4)return null;const c=all.slice(0,4);for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return{c,a:c.indexOf(right)}}

const T=[
/* ---------- Algebra ---------- */
{id:'lin',d:'A',lv:'both',n:7,make(){const a=ri(2,9),x=ri(-6,12),b=nz(-15,20),c=a*x+b;
 return{q:`If ${ex([[a,X],[b,'']])} = ${f(c)}, what is the value of ${X}?`,a:[g(x)],e:`양변에서 ${f(b)}을(를) 빼면 ${a}x = ${f(c-b)} → x = ${f(c-b)} ÷ ${a} = ${f(x)}.`}}},
{id:'expr',d:'A',lv:'both',n:7,make(){const a=ri(2,6),x=ri(1,9),b=ri(1,12),c=a*x+b,k=ri(2,4),d=nz(-10,10),v=k*a*x+d;
 const o=mc(f(v),[f(x),f(k*c+d),f(v+a),f(v-k)]);if(!o)return null;
 return{q:`If ${ex([[a,X],[b,'']])} = ${c}, what is the value of ${ex([[k*a,X],[d,'']])}?`,...o,e:`${a}x = ${c-b} → x = ${x}. 따라서 ${k*a}x ${d<0?'−':'+'} ${Math.abs(d)} = ${k*a*x} ${d<0?'−':'+'} ${Math.abs(d)} = ${f(v)}. (요령: ${k*a}x = ${k}·${a}x = ${k*(c-b)})`}}},
{id:'slope',d:'A',lv:'both',n:7,make(){const x1=ri(-5,5),y1=ri(-5,8),m=pick([-3,-2,-1,1,2,3,4,5]),dx=ri(1,5),x2=x1+dx,y2=y1+m*dx;
 return{q:`A line in the ${X}${Y}-plane passes through the points (${f(x1)}, ${f(y1)}) and (${f(x2)}, ${f(y2)}). What is the slope of the line?`,a:[g(m)],e:`기울기 = (${f(y2)} − ${y1<0?'('+f(y1)+')':y1}) / (${f(x2)} − ${x1<0?'('+f(x1)+')':x1}) = ${f(y2-y1)} / ${dx} = ${f(m)}.`}}},
{id:'sys',d:'A',lv:'both',n:7,make(){const x=ri(2,14),y=ri(1,10);if(x===y)return null;const s=x+y,d=x-y,ask=pick(['x','y']),v=ask==='x'?x:y,w=ask==='x'?y:x;
 const o=mc(f(v),[f(w),f(s),f(Math.abs(d)||s+1),f(v+1)].filter((t,i,a)=>a.indexOf(t)===i&&t!==f(v)).slice(0,3));if(!o)return null;
 return{q:`${X} + ${Y} = ${s}<br>${X} − ${Y} = ${f(d)}<br>What is the value of <i>${ask}</i> in the solution to the system of equations above?`,...o,e:`두 식을 더하면 2x = ${s+d} → x = ${x}. 첫 식에 대입하면 y = ${s} − ${x} = ${y}. 따라서 ${ask} = ${v}.`}}},
{id:'fee',d:'A',lv:'both',n:7,make(){const F=pick([25,30,40,50,60,75,90]),r=pick([12,15,18,20,25,35,45,55]),n=ri(2,9),T=F+r*n;
 const ctx=pick([['A plumber charges','service fee','per hour of work','hours did the plumber work'],['A gym charges','one-time sign-up fee','per month','months did the membership last'],['A bike rental shop charges','base fee','per day','days was the bike rented']]);
 return{q:`${ctx[0]} a $${F} ${ctx[1]} plus $${r} ${ctx[2]}. If a customer\'s total bill was $${T}, for how many ${ctx[3]}?`,a:[g(n)],e:`${F} + ${r}n = ${T} → ${r}n = ${T-F} → n = ${n}.`}}},
{id:'lineq',d:'A',lv:'both',n:7,make(){const m=pick([-4,-3,-2,2,3,4,5]),b=nz(-9,9);if(Math.abs(b)===Math.abs(m)||Math.abs(b)===1)return null;
 const E=(p,q)=>`${Y} = ${ex([[p,X],[q,'']])}`;const o=mc(E(m,b),[E(b,m),E(m,-b),E(-m,b)]);if(!o)return null;
 return{q:`Which equation represents a line in the ${X}${Y}-plane that has a slope of ${f(m)} and passes through the point (0, ${f(b)})?`,...o,e:`기울기 ${f(m)}, y절편 ${f(b)} → y = mx + b에 대입하면 ${E(m,b).replace(/<[^>]+>/g,'')}.`}}},
{id:'ineq',d:'A',lv:'both',n:7,make(){const a=ri(2,7),b=ri(1,15),k=ri(-3,10),c=a*k-b+ri(0,a-1),lim=(c+b)/a,ans=Math.floor(lim)+1;
 return{q:`What is the smallest integer value of ${X} that satisfies the inequality ${ex([[a,X],[-b,'']])} &gt; ${f(c)}?`,a:[g(ans)],e:`${a}x &gt; ${f(c+b)} → x &gt; ${Number.isInteger(lim)?f(lim):f(c+b)+'/'+a+' ≈ '+lim.toFixed(2)}. 이보다 큰 가장 작은 정수는 ${f(ans)}.`}}},
{id:'nosol',d:'A',lv:'sat',n:7,make(){const a=ri(1,5),b=ri(1,6),c=ri(2,15),m=ri(2,4),d=m*c+ri(1,5),k=m*b;
 return{q:`${ex([[a,X],[b,Y]])} = ${c}<br>${ex([[m*a,X]])} + <i>k</i>${Y} = ${d}<br>In the system of equations above, <i>k</i> is a constant. For what value of <i>k</i> does the system have no solution?`,a:[g(k)],e:`해가 없으려면 두 직선이 평행해야 합니다(계수 비는 같고 상수항 비는 다름). x 계수가 ${m}배이므로 k = ${m} × ${b} = ${k}. 상수항은 ${d} ≠ ${m*c}이므로 두 직선은 겹치지 않고 평행합니다.`}}},
/* ---------- Advanced Math ---------- */
{id:'quadv',d:'V',lv:'both',n:7,make(){const a=pick([1,2,3,-1,-2]),b=ri(-6,6),c=ri(-9,9),n=nz(-4,4),v=a*n*n+b*n+c;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${ex([[a,X2],[b,X],[c,'']])}. What is the value of <i>f</i>(${f(n)})?`,a:[g(v)],e:`x = ${f(n)}을 대입: ${a}·(${f(n)})² ${b<0?'−':'+'} ${Math.abs(b)}·(${f(n)}) ${c<0?'−':'+'} ${Math.abs(c)} = ${f(a*n*n)} ${b*n<0?'−':'+'} ${Math.abs(b*n)} ${c<0?'−':'+'} ${Math.abs(c)} = ${f(v)}.`}}},
{id:'roots',d:'V',lv:'both',n:7,make(){const p=nz(-6,8),q=nz(-6,8);if(p===q)return null;const B=-(p+q),C=p*q,ask=pick(['sum','greater','product']);const v=ask==='sum'?p+q:ask==='greater'?Math.max(p,q):C;
 const w={sum:'the sum of the solutions',greater:'the greater of the two solutions',product:'the product of the solutions'}[ask];
 return{q:`What is ${w} to the equation ${ex([[1,X2],[B,X],[C,'']])} = 0?`,a:[g(v)],e:`인수분해: (x ${p>0?'−':'+'} ${Math.abs(p)})(x ${q>0?'−':'+'} ${Math.abs(q)}) = 0 → x = ${f(p)}, ${f(q)}. 따라서 답은 ${f(v)}.`}}},
{id:'expo',d:'V',lv:'both',n:7,make(){const P=pick([500,800,1200,2500,4000,15000]),r=pick([2,3,4,5,6,8,10,12,15,20]),up=rnd()<.5;const fac=(up?100+r:100-r)/100,opp=(up?100-r:100+r)/100;
 const ctx=up?pick([['A town has a population of','that increases by','population <i>P</i>'],['An investment account has a balance of $','that grows by','balance <i>P</i>, in dollars,']]):pick([['A car has a value of $','that decreases by','value <i>P</i>, in dollars,'],['A lake contains','fish, and the number decreases by','number of fish <i>P</i>']]);
 const E=s=>`<i>P</i>(<i>t</i>) = ${P.toLocaleString('en-US')}${s}`;const o=mc(E(`(${fac})<sup><i>t</i></sup>`),[E(`(${r/100})<sup><i>t</i></sup>`),E(`(${opp})<sup><i>t</i></sup>`),`<i>P</i>(<i>t</i>) = ${P.toLocaleString('en-US')} ${up?'+':'−'} ${r}<i>t</i>`]);if(!o)return null;
 const lead=ctx[0].endsWith('$')?ctx[0]+P.toLocaleString('en-US'):ctx[0]+' '+P.toLocaleString('en-US');
 return{q:`${lead} ${ctx[1].startsWith('fish')?ctx[1]:ctx[1]} ${r}% each year. Which function gives the ${ctx[2]} after <i>t</i> years?`.replace('that increases','that increases').replace(' fish, and',' fish, and'),...o,e:`매년 ${r}% ${up?'증가':'감소'} → 매년 1 ${up?'+':'−'} ${r/100} = ${fac}배. 지수 모델 P = ${P.toLocaleString('en-US')}(${fac})^t. 일정한 비율로 변하므로 일차식(+ rt)이 아닙니다.`}}},
{id:'vertex',d:'V',lv:'both',n:7,make(){const a=pick([1,2,3,-1,-2]),h=nz(-6,6),k=nz(-9,9);if(Math.abs(h)===Math.abs(k))return null;const P=(p,q)=>`(${f(p)}, ${f(q)})`;
 const o=mc(P(h,k),[P(-h,k),P(h,-k),P(k,h)]);if(!o)return null;
 return{q:`What is the vertex of the graph of ${Y} = ${a===1?'':a===-1?'−':a}(${pm(X,h)})<sup>2</sup> ${k<0?'−':'+'} ${Math.abs(k)} in the ${X}${Y}-plane?`,...o,e:`y = a(x − h)² + k의 꼭짓점은 (h, k). 괄호 안이 (${pm('x',h)})이므로 h = ${f(h)}, k = ${f(k)} → ${P(h,k)}.`}}},
{id:'expeq',d:'V',lv:'both',n:7,make(){const b=pick([2,3,5]),n=b===2?ri(3,7):b===3?ri(2,5):ri(2,4),k=ri(-2,3),V=b**n,x=n-k;
 const e=k===0?X:k>0?`${X} + ${k}`:`${X} − ${-k}`;
 return{q:`If ${b}<sup>${e}</sup> = ${V}, what is the value of ${X}?`,a:[g(x)],e:`${V} = ${b}<sup>${n}</sup>이므로 지수를 비교하면 ${e.replace(/<[^>]+>/g,'')} = ${n} → x = ${f(x)}.`}}},
{id:'disc',d:'V',lv:'sat',n:7,make(){const h=ri(2,9),b=2*h,s=rnd()<.5?-1:1,k=h*h;
 return{q:`In the equation ${ex([[1,X2],[s*b,X]])} + <i>k</i> = 0, <i>k</i> is a constant. If the equation has exactly one real solution, what is the value of <i>k</i>?`,a:[g(k)],e:`실근이 하나 → 판별식 = 0: (${f(s*b)})² − 4·1·k = ${b*b} − 4k = 0 → k = ${k}. 즉 (x ${s<0?'−':'+'} ${h})² = 0.`}}},
{id:'sq',d:'V',lv:'both',n:7,make(){const p=ri(1,4),q=nz(-7,7);const E=(a,b,c)=>ex([[a,X2],[b,X],[c,'']]);
 const o=mc(E(p*p,2*p*q,q*q),[E(p*p,0,q*q),E(p*p,p*q,q*q),E(p*p,-2*p*q,q*q)]);if(!o)return null;
 return{q:`Which expression is equivalent to (${ex([[p,X],[q,'']])})<sup>2</sup>?`,...o,e:`(a + b)² = a² + 2ab + b² → (${p===1?'':p}x)² + 2·(${p===1?'':p}x)·(${f(q)}) + (${f(q)})² = ${E(p*p,2*p*q,q*q).replace(/<sup>2<\/sup>/g,'²').replace(/<[^>]+>/g,'')}. 가운데 항(2ab)을 빠뜨리지 않도록 주의.`}}},
{id:'comp',d:'V',lv:'both',n:7,make(){const a=ri(2,5),b=nz(-8,8),n=nz(-4,4),v=a*n*n+b;
 return{q:`The functions <i>f</i> and <i>g</i> are defined by <i>f</i>(${X}) = ${ex([[a,X],[b,'']])} and <i>g</i>(${X}) = ${X2}. What is the value of <i>f</i>(<i>g</i>(${f(n)}))?`,a:[g(v)],e:`안쪽부터: g(${f(n)}) = (${f(n)})² = ${n*n}. 그다음 f(${n*n}) = ${a}·${n*n} ${b<0?'−':'+'} ${Math.abs(b)} = ${f(v)}.`}}},
/* ---------- Problem Solving & Data ---------- */
{id:'pct',d:'P',lv:'both',n:7,make(){const p=pick([5,10,15,20,25,30,40,45,60,75,80]),N=20*ri(2,40);if(p*N%100)return null;const V=p*N/100,rev=rnd()<.5;
 return rev?{q:`${p}% of what number is ${V}?`,a:[g(N)],e:`${p/100}·n = ${V} → n = ${V} ÷ ${p/100} = ${N}.`}:{q:`What is ${p}% of ${N}?`,a:[g(V)],e:`${N} × ${p/100} = ${V}.`}}},
{id:'chg',d:'P',lv:'both',n:7,make(){const o0=pick([20,25,40,50,80,120,200,250]),p=pick([10,20,25,40,50,75]),up=rnd()<.6,nw=o0*(up?100+p:100-p)/100;if(!Number.isInteger(nw))return null;
 const alt=Math.round(Math.abs(nw-o0)/nw*100);const o=mc(p+'%',[alt+'%',(p+10)+'%',(p>5?p-5:p+15)+'%']);if(!o)return null;
 return{q:`The price of an item changed from $${o0} to $${nw}. By what percent did the price ${up?'increase':'decrease'}?`,...o,e:`변화율 = |${nw} − ${o0}| ÷ 원래 가격 ${o0} = ${Math.abs(nw-o0)}/${o0} = ${p}%. (새 가격 ${nw}으로 나누면 ${alt}%가 되는 함정)`}}},
{id:'mean',d:'P',lv:'both',n:7,make(){const n=pick([4,5,6]),vals=[...Array(n-1)].map(()=>ri(62,98)),s=vals.reduce((a,b)=>a+b,0),M=ri(70,92),miss=M*n-s;if(miss<50||miss>100)return null;
 return{q:`A student\'s mean score on ${n} tests was ${M}. The scores on the first ${n-1} tests were ${vals.join(', ')}. What was the score on the last test?`,a:[g(miss)],e:`${n}회 합계 = ${M} × ${n} = ${M*n}. 앞 ${n-1}회 합 = ${s}. 마지막 점수 = ${M*n} − ${s} = ${miss}.`}}},
{id:'ratio',d:'P',lv:'both',n:7,make(){const a=ri(1,7),b=ri(1,9);if(a===b||gcd(a,b)>1)return null;const k=ri(2,9),T=(a+b)*k,ask=rnd()<.5;
 const it=pick([['red marbles','blue marbles','A bag contains only red and blue marbles','marbles in the bag'],['boys','girls','A club is made up of boys and girls','members in the club'],['fiction books','nonfiction books','A shelf holds only fiction and nonfiction books','books on the shelf']]);
 const ko={'red marbles':'빨간 구슬','blue marbles':'파란 구슬','boys':'남학생','girls':'여학생','fiction books':'소설','nonfiction books':'비소설'};
 return{q:`${it[2]}. The ratio of ${it[0]} to ${it[1]} is ${a} to ${b}. If there are ${T} ${it[3]}, how many are ${ask?it[0]:it[1]}?`,a:[g((ask?a:b)*k)],e:`비율의 합 ${a} + ${b} = ${a+b} → 1단위 = ${T} ÷ ${a+b} = ${k}. ${ko[ask?it[0]:it[1]]} = ${ask?a:b} × ${k} = ${(ask?a:b)*k}.`}}},
{id:'rate',d:'P',lv:'both',n:7,make(){const r=ri(12,65),t=ri(2,8),T2=ri(3,12);if(T2===t)return null;
 const it=pick([['A car travels','miles','hours'],['A printer prints','pages','minutes'],['A machine fills','bottles','minutes']]);
 return{q:`${it[0]} ${r*t} ${it[1]} in ${t} ${it[2]}. At this rate, how many ${it[2]} will it take to reach ${r*T2} ${it[1]}?`,a:[g(T2)],e:`단위 비율 = ${r*t} ÷ ${t} = ${r} ${it[1]}/${it[2].replace(/s$/,'')}. 필요한 시간 = ${r*T2} ÷ ${r} = ${T2}.`}}},
{id:'disc2',d:'P',lv:'both',n:7,make(){const P=pick([40,60,80,120,150,200]),d=pick([10,20,25,30,40,50]),t=pick([5,8,10]);if(d===t)return null;const fin=P*(100-d)/100*(100+t)/100;
 const o=mc(money(fin),[money(P*(100-d+t)/100),money(P*(100-d)/100),money(P*(100-d)/100+t)]);if(!o)return null;
 return{q:`A jacket originally costs $${P}. It is discounted by ${d}%, and then a ${t}% sales tax is applied to the discounted price. What is the final price?`,...o,e:`할인가 = ${P} × ${(100-d)/100} = ${money(P*(100-d)/100)}. 세금 포함 = ${money(P*(100-d)/100)} × ${(100+t)/100} = ${money(fin)}. (${d}% 할인 후 ${t}% 세금은 ${d-t}% 할인과 다릅니다)`}}},
{id:'prob',d:'P',lv:'both',n:7,make(){const r=ri(2,9),b=ri(2,9),gr=ri(1,8),T=r+b+gr;const cols=[['red',r],['blue',b],['green',gr]],i=ri(0,2),not=rnd()<.4,[nm,c]=cols[i],num=not?T-c:c;
 const o=mc(fr(num,T),[fr(not?c:T-c,T),fr(c,T-c),fr(cols[(i+1)%3][1],T)].filter(x=>x!==fr(num,T)));if(!o)return null;
 return{q:`A bag contains ${r} red marbles, ${b} blue marbles, and ${gr} green marbles. If one marble is selected at random, what is the probability that it is ${not?'<b>not</b> '+nm:nm}?`,...o,e:`전체 ${T}개 중 ${({red:'빨간',blue:'파란',green:'초록'})[nm]}색${not?'이 아닌':''} 구슬은 ${num}개 → ${num}/${T}${fr(num,T)!==num+'/'+T?' = '+fr(num,T):''}.`}}},
{id:'med',d:'P',lv:'both',n:7,make(){const n=pick([5,6,7]),v=[...Array(n)].map(()=>ri(1,40)),s=v.slice().sort((a,b)=>a-b),m=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
 return{q:`What is the median of the data set ${v.join(', ')}?`,a:[g(m)],e:`크기순 정렬: ${s.join(', ')}. ${n}개${n%2?'(홀수) → 가운데 값 '+m:'(짝수) → 가운데 두 값 '+s[n/2-1]+'과 '+s[n/2]+'의 평균 = '+m}.`}}},
/* ---------- Geometry & Trigonometry ---------- */
{id:'pyth',d:'G',lv:'both',n:5,make(){const t=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]),k=ri(1,3),[a,b,c]=t.map(x=>x*k),hyp=rnd()<.5;
 return hyp?{q:`A right triangle has legs of length ${a} and ${b}. What is the length of the hypotenuse?`,a:[g(c)],e:`√(${a}² + ${b}²) = √(${a*a} + ${b*b}) = √${c*c} = ${c}.`}:{q:`A right triangle has a hypotenuse of length ${c} and one leg of length ${a}. What is the length of the other leg?`,a:[g(b)],e:`√(${c}² − ${a}²) = √(${c*c} − ${a*a}) = √${b*b} = ${b}.`}}},
{id:'circ',d:'G',lv:'both',n:5,make(){const r=ri(2,12),giveA=rnd()<.5;
 const o=giveA?mc(pi(2*r),[pi(r),pi(4*r),pi(r*r*2)]):mc(pi(r*r),[pi(2*r*r),pi(4*r*r),pi(r)]);if(!o)return null;
 return giveA?{q:`A circle has an area of ${pi(r*r)} square units. What is the circumference of the circle?`,...o,e:`πr² = ${pi(r*r)} → r = ${r}. 둘레 = 2πr = ${pi(2*r)}.`}:{q:`A circle has a circumference of ${pi(2*r)} units. What is the area of the circle?`,...o,e:`2πr = ${pi(2*r)} → r = ${r}. 넓이 = πr² = ${pi(r*r)}.`}}},
{id:'tri',d:'G',lv:'both',n:5,make(){if(rnd()<.5){const a=ri(20,80),b=ri(20,80);if(a+b>=170)return null;return{q:`Two angles of a triangle measure ${a}° and ${b}°. What is the measure, in degrees, of the third angle?`,a:[g(180-a-b)],e:`삼각형 내각의 합 180° → 180 − ${a} − ${b} = ${180-a-b}.`}}
 const v=2*ri(10,70);return{q:`In isosceles triangle <i>ABC</i>, the vertex angle <i>A</i> measures ${v}°. What is the measure, in degrees, of angle <i>B</i>?`,a:[g((180-v)/2)],e:`이등변삼각형의 두 밑각은 같습니다: (180 − ${v}) ÷ 2 = ${(180-v)/2}.`}}},
{id:'rect',d:'G',lv:'both',n:5,make(){const L=ri(5,20),W=ri(2,L-1),area=rnd()<.5;
 return area?{q:`A rectangle has an area of ${L*W} square units and a length of ${L} units. What is the width of the rectangle, in units?`,a:[g(W)],e:`넓이 = 가로 × 세로 → ${L*W} ÷ ${L} = ${W}.`}:{q:`A rectangle has a perimeter of ${2*(L+W)} units and a length of ${L} units. What is the width of the rectangle, in units?`,a:[g(W)],e:`2(${L} + w) = ${2*(L+W)} → ${L} + w = ${L+W} → w = ${W}.`}}},
{id:'cyl',d:'G',lv:'both',n:5,make(){const r=ri(2,6),h=ri(2,10);if(r===h)return null;const o=mc(pi(r*r*h),[pi(2*r*h),pi(r*h*h),pi(2*r*r*h)]);if(!o)return null;
 return{q:`A right circular cylinder has a radius of ${r} and a height of ${h}. What is the volume of the cylinder?`,...o,e:`V = πr²h = π × ${r*r} × ${h} = ${pi(r*r*h)}.`}}},
{id:'arc',d:'G',lv:'sat',n:5,make(){const r=pick([3,4,6,9,12]),ang=pick([30,45,60,90,120,180]);const L=r*ang/180;if(!Number.isInteger(L))return null;
 const w=[2*L,L+1,r*ang/90].filter(x=>x!==L&&x>0);if(L%2===0)w.push(L/2);const o=mc(pi(L),[...new Set(w.map(pi))].slice(0,3));if(!o)return null;
 return{q:`A circle has a radius of ${r}. What is the length of an arc of the circle intercepted by a central angle of ${ang}°?`,...o,e:`호의 길이 = (${ang}/360) × 2π × ${r} = ${pi(L)}.`}}},
{id:'dist',d:'G',lv:'both',n:5,make(){const t=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17]]),x1=ri(-5,5),y1=ri(-5,5),sx=pick([1,-1]),sy=pick([1,-1]),x2=x1+sx*t[0],y2=y1+sy*t[1];
 return{q:`What is the distance between the points (${f(x1)}, ${f(y1)}) and (${f(x2)}, ${f(y2)}) in the ${X}${Y}-plane?`,a:[g(t[2])],e:`√((Δx)² + (Δy)²) = √(${t[0]}² + ${t[1]}²) = √${t[2]**2} = ${t[2]}.`}}},
{id:'sim',d:'G',lv:'both',n:5,make(){const s=[ri(2,9),ri(2,9),ri(2,9)].sort((a,b)=>a-b);if(s[0]+s[1]<=s[2]||s[0]===s[2])return null;const k=ri(2,5);
 return{q:`Triangle <i>PQR</i> has side lengths ${s.join(', ')}. Triangle <i>STU</i> is similar to triangle <i>PQR</i>, and its shortest side has length ${s[0]*k}. What is the length of the longest side of triangle <i>STU</i>?`,a:[g(s[2]*k)],e:`닮음비 = ${s[0]*k} ÷ ${s[0]} = ${k}. 가장 긴 변 = ${s[2]} × ${k} = ${s[2]*k}.`}}},
{id:'circeq',d:'G',lv:'sat',n:5,make(){const h=nz(-6,6),k=nz(-6,6),r=ri(2,9),D=-2*h,E=-2*k,F=r*r-h*h-k*k;
 const o=mc(g(r),[g(r*r),g(2*r),g(Math.abs(F)||r+1)].filter(x=>x!==g(r)));if(!o)return null;
 return{q:`The equation of a circle in the ${X}${Y}-plane is ${ex([[1,X2],[1,Y2],[D,X],[E,Y]])} = ${f(F)}. What is the radius of the circle?`,...o,e:`완전제곱식으로 바꾸면 (${pm('x',h)})² + (${pm('y',k)})² = ${f(F)} + ${h*h} + ${k*k} = ${r*r} → r = ${r}.`}}},
{id:'trig',d:'G',lv:'both',n:5,make(){const t=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),[a,b,c]=t,fn=pick(['sin','cos','tan']);const v={sin:fr(a,c),cos:fr(b,c),tan:fr(a,b)}[fn];
 const o=mc(v,[fr(a,c),fr(b,c),fr(a,b),fr(b,a)].filter(x=>x!==v));if(!o)return null;
 return{q:`In right triangle <i>ABC</i>, angle <i>C</i> is the right angle, <i>BC</i> = ${a}, <i>AC</i> = ${b}, and <i>AB</i> = ${c}. What is the value of ${fn} <i>A</i>?`,...o,e:`각 A의 대변 BC = ${a}, 인접변 AC = ${b}, 빗변 AB = ${c}. ${fn} A = ${fn==='sin'?'대변/빗변':fn==='cos'?'인접변/빗변':'대변/인접변'} = ${v}.`}}},
{id:'par',d:'G',lv:'both',n:5,make(){const a=ri(35,145);if(a===90)return null;const kind=pick(['same','alt','corr']);const v=kind==='same'?180-a:a;
 const nm={same:'a same-side interior angle',alt:'an alternate interior angle',corr:'a corresponding angle'}[kind];
 return{q:`Two parallel lines are cut by a transversal. One of the interior angles formed measures ${a}°. What is the measure, in degrees, of ${nm} to it?`,a:[g(v)],e:kind==='same'?`동측내각의 합은 180° → 180 − ${a} = ${v}.`:`평행선에서 ${kind==='alt'?'엇각':'동위각'}은 크기가 같습니다 → ${v}.`}}}
];

const out=[];
T.forEach((t,ti)=>{const seenQ=new Set();let n=0;for(let s=0;s<400&&n<t.n;s++){rnd=mk(1000*(ti+1)+s*7919);let r=null;try{r=t.make()}catch(e){r=null}if(!r||seenQ.has(r.q))continue;seenQ.add(r.q);n++;
 out.push(Object.assign({id:`g-${t.id}-${n}`,s:'m',d:t.d,lv:t.lv},r))}});
window.QX=(window.QX||[]).concat(out);
})();
