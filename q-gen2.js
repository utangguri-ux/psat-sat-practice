/* Math — 새 유형 템플릿 2: 그래프 읽기(직선·포물선·산점도·막대), 이원분류표, 표본 추정, 도수분포 중앙값,
   모델 해석, 성장 모델, 근의 합, 지수 법칙, 수직선 기울기, 원뿔·각뿔, 다각형 각, 중점, 부채꼴 넓이 등.
   정답은 코드가 계산합니다. ID는 고정(g-템플릿-번호). */
(function(){
const X='<i>x</i>',Y='<i>y</i>',T_='<i>t</i>';
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const f=n=>n<0?'−'+Math.abs(n):String(n),g=n=>String(n);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{if(b<0){a=-a;b=-b}const k=gcd(a,b)||1;return b/k===1?String(a/k):`${a/k}/${b/k}`};
const frd=(a,b)=>{const s=fr(a,b);return s.replace('-','−')};
const pi=s=>s==='1'?'π':s+'π';
function mc(right,wrong){const all=[...new Set([right,...wrong])];if(all.length<4)return null;const c=all.slice(0,4);for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return{c,a:c.indexOf(right)}}
const ga=(n,d)=>{const s=fr(n,d);const v=n/d;const a=[s];if(Number.isFinite(v)&&String(v).length<=6&&s!==String(v))a.push(String(v));return a};   // 입력형: 분수와 (짧은) 소수 모두 인정
const lin=(m,b)=>{const ms=m===1?'':m===-1?'−':typeof m==='string'?m:f(m);return `${Y} = ${ms}${X}${b?(b<0?' − ':' + ')+Math.abs(b):''}`};
const half=m=>({'0.5':'½','-0.5':'−½'})[String(m)];

/* ---------- 좌표평면 SVG ---------- */
function plane(x0,x1,y0,y1,draw,lab){const W=300,H=300,P=22,sx=(W-2*P)/(x1-x0),sy=(H-2*P)/(y1-y0),Xp=x=>P+(x-x0)*sx,Yp=y=>H-P-(y-y0)*sy;let s='';
 for(let x=x0;x<=x1;x++)s+=`<line class="gr" x1="${Xp(x)}" x2="${Xp(x)}" y1="${Yp(y0)}" y2="${Yp(y1)}"/>`;
 for(let y=y0;y<=y1;y++)s+=`<line class="gr" x1="${Xp(x0)}" x2="${Xp(x1)}" y1="${Yp(y)}" y2="${Yp(y)}"/>`;
 s+=`<line class="ax" x1="${Xp(x0)}" x2="${Xp(x1)}" y1="${Yp(0)}" y2="${Yp(0)}"/><line class="ax" x1="${Xp(0)}" x2="${Xp(0)}" y1="${Yp(y0)}" y2="${Yp(y1)}"/>`;
 for(let x=x0;x<=x1;x++)if(x&&x%2===0)s+=`<text x="${Xp(x)}" y="${Yp(0)+13}" text-anchor="middle">${f(x)}</text>`;
 for(let y=y0;y<=y1;y++)if(y&&y%2===0)s+=`<text x="${Xp(0)-5}" y="${Yp(y)+4}" text-anchor="end">${f(y)}</text>`;
 s+=`<text x="${Xp(x1)-4}" y="${Yp(0)-6}" text-anchor="end" font-style="italic">x</text><text x="${Xp(0)+6}" y="${Yp(y1)+10}" font-style="italic">y</text><text x="${Xp(0)-5}" y="${Yp(0)+13}" text-anchor="end">O</text>`;
 s+=draw(Xp,Yp);return `<svg class="fig sq" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">${s}</svg>`}
const curve=(fn,x0,x1,y0,y1)=>(Xp,Yp)=>{let segs=[],cur=[];for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=fn(x);if(y>=y0-1e-9&&y<=y1+1e-9)cur.push(Xp(x).toFixed(1)+','+Yp(y).toFixed(1));else if(cur.length){segs.push(cur);cur=[]}}if(cur.length)segs.push(cur);return segs.map(c=>`<polyline class="ln" points="${c.join(' ')}"/>`).join('')};
function chart(W,H,L,B,ymax,step,ylab,inner,xlab){const T=12,R=10,ph=H-T-B,y=v=>T+ph*(1-v/ymax);let s='';
 for(let v=0;v<=ymax+1e-9;v+=step)s+=`<line class="gr" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 s+=inner(y,W-L-R,ph,T);s+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}"/><line class="ax" x1="${L}" x2="${L}" y1="${T}" y2="${y(0)}"/>`;
 s+=`<text x="12" y="${T+ph/2}" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">${ylab}</text>`;if(xlab)s+=`<text x="${L+(W-L-R)/2}" y="${H-4}" text-anchor="middle">${xlab}</text>`;
 return s}

const CTX=[ // 선형 모델 해석
 {s:'A plumber charges a fixed fee plus an hourly rate. The total charge, in dollars, for <i>h</i> hours of work is given by <i>C</i> = B + M<i>h</i>.',m:['The plumber charges $M for each hour of work.','The plumber charges a fixed fee of $M.','The total charge for M hours of work is $B.','The plumber works M hours per job.'],b:['The plumber charges a fixed fee of $B.','The plumber charges $B for each hour of work.','The total charge for one hour of work is $B.','The plumber works B hours per job.'],up:1},
 {s:'A phone plan charges a monthly base fee plus a charge for each gigabyte of data used. The monthly cost, in dollars, for <i>g</i> gigabytes is <i>C</i> = B + M<i>g</i>.',m:['Each gigabyte of data costs $M.','The monthly base fee is $M.','The plan includes M gigabytes of data.','The total monthly cost is $M.'],b:['The monthly base fee is $B.','Each gigabyte of data costs $B.','The plan includes B gigabytes of data.','The maximum monthly cost is $B.'],up:1},
 {s:'A candle is burning at a constant rate. Its height, in centimeters, <i>t</i> hours after it was lit is <i>H</i> = B − M<i>t</i>.',m:['The candle\'s height decreases by M centimeters each hour.','The candle\'s height when it was lit was M centimeters.','The candle burns for M hours.','The candle\'s height increases by M centimeters each hour.'],b:['The candle\'s height when it was lit was B centimeters.','The candle\'s height decreases by B centimeters each hour.','The candle burns for B hours.','The candle\'s height after one hour is B centimeters.'],up:0},
 {s:'Water is draining from a tank at a constant rate. The amount of water in the tank, in liters, <i>t</i> minutes after it began draining is <i>W</i> = B − M<i>t</i>.',m:['The amount of water decreases by M liters each minute.','The tank initially held M liters of water.','The tank takes M minutes to empty.','The amount of water increases by M liters each minute.'],b:['The tank held B liters of water when it began draining.','The amount of water decreases by B liters each minute.','The tank takes B minutes to empty.','The tank holds B liters after one minute.'],up:0},
 {s:'A student had some money saved and then began depositing the same amount each week. The total savings, in dollars, after <i>w</i> weeks is <i>S</i> = B + M<i>w</i>.',m:['The student deposits $M each week.','The student had $M saved before making deposits.','The student saves for M weeks.','The total savings after one week is $M.'],b:['The student had $B saved before the weekly deposits began.','The student deposits $B each week.','The student saves for B weeks.','The total savings after B weeks is $M.'],up:1},
 {s:'A taxi ride costs a fixed amount plus a charge for each mile traveled. The cost, in dollars, of a ride of <i>d</i> miles is <i>F</i> = B + M<i>d</i>.',m:['Each mile traveled adds $M to the cost of the ride.','The fixed cost of a ride is $M.','A typical ride is M miles long.','The cost of a one-mile ride is $M.'],b:['The fixed cost of a ride, before any miles are traveled, is $B.','Each mile traveled adds $B to the cost.','A typical ride is B miles long.','The cost of a one-mile ride is $B.'],up:1},
 {s:'A young tree was planted and then grew at a constant rate. Its height, in centimeters, <i>y</i> years after planting is <i>H</i> = B + M<i>y</i>.',m:['The tree grows M centimeters each year.','The tree was M centimeters tall when it was planted.','The tree grows for M years.','The tree\'s height after B years is M centimeters.'],b:['The tree was B centimeters tall when it was planted.','The tree grows B centimeters each year.','The tree grows for B years.','The tree\'s height after one year is B centimeters.'],up:1},
 {s:'A gym charges a one-time sign-up fee plus a monthly fee. The total cost, in dollars, of a membership for <i>n</i> months is <i>C</i> = B + M<i>n</i>.',m:['The monthly fee is $M.','The one-time sign-up fee is $M.','A membership lasts M months.','The total cost for B months is $M.'],b:['The one-time sign-up fee is $B.','The monthly fee is $B.','A membership lasts B months.','The total cost for one month is $B.'],up:1}];

const SC=[ // 산점도 맥락
 {x:'Hours studied',y:'Test score',xs:'the number of hours studied',ys:'test score',um:'points',xr:[1,10],m:[3,4,5],b:[40,50]},
 {x:'Temperature (°C)',y:'Drinks sold',xs:'the daily high temperature (°C)',ys:'number of drinks sold',um:'drinks',xr:[10,30],m:[2,3,4],b:[0,10],scale:1},
 {x:'Age of car (years)',y:'Value ($1,000s)',xs:'the age of a car (years)',ys:'value of the car (thousands of dollars)',um:'thousand dollars',xr:[1,10],m:[-2,-3],b:[30,40]},
 {x:'Distance (km)',y:'Delivery time (min)',xs:'the delivery distance (km)',ys:'delivery time (minutes)',um:'minutes',xr:[1,10],m:[4,5,6],b:[5,15]}];

const T=[
/* ---------- Algebra ---------- */
{id:'gline',d:'A',lv:'both',make(){const m=pick([-3,-2,-1,-0.5,0.5,1,2,3]),b=ri(-4,4),h=half(m);if(m*b===0&&!h&&b===0)return null;
 const fig=plane(-6,6,-6,6,(Xp,Yp)=>curve(x=>m*x+b,-6,6,-6,6)(Xp,Yp)+`<circle class="pt" cx="${Xp(0)}" cy="${Yp(b)}" r="3.5"/><circle class="pt" cx="${Xp(2)}" cy="${Yp(b+2*m)}" r="3.5"/>`,'Line graph');
 if(Math.abs(b+2*m)>6)return null;const ms=h||m;
 const o=mc(lin(ms,b),[lin(h?f(-m).replace('0.5','½'):-m,b),b?lin(ms,-b):lin(ms,2),h?lin(m>0?2:'−2',b):lin(m>0?'½':'−½',b),b&&b!==m?lin(b,m):lin(ms,b+1)].map(String));if(!o)return null;
 return{p:fig,q:`The graph of a line in the ${X}${Y}-plane is shown. Which equation defines the line?`,...o,e:`y절편: 그래프가 y축과 만나는 점 (0, ${f(b)}) → b = ${f(b)}. 기울기: 점 (0, ${f(b)})에서 (2, ${f(b+2*m)})로 가면 x가 2 늘 때 y가 ${f(2*m)} 변함 → m = ${f(2*m)}/2 = ${h||f(m)}. 따라서 ${lin(ms,b)}.`}}},
{id:'perp',d:'A',lv:'sat',make(){const p=nz(-5,5),q=ri(1,5),c=ri(-9,9);if(gcd(p,q)!==1||Math.abs(p)===q&&q===1&&rnd()<.5)return null;const par=rnd()<.4;
 const form=rnd()<.5;let eq,msl;
 if(form){const co=q===1?(p===1?'':p===-1?'−':f(p)):(p<0?'−':'')+`(${Math.abs(p)}/${q})`;eq=`${Y} = ${co}${X}${c?(c<0?' − ':' + ')+Math.abs(c):''}`;msl=[p,q]}
 else{const A=p,B=-q;if(A<0)return null; eq=`${A===1?'':A}${X} ${'−'} ${q===1?'':q}${Y} = ${f(c)}`;msl=[p,q]}
 const ans=par?msl:[-msl[1],msl[0]];
 return{q:`Line ℓ is defined by ${eq}. Line <i>k</i> is ${par?'parallel':'perpendicular'} to line ℓ in the ${X}${Y}-plane. What is the slope of line <i>k</i>?`,a:ga(ans[0],ans[1]),
  e:`${form?`ℓ의 기울기는 ${frd(p,q)}.`:`${Y}에 대해 정리하면 ${Y} = ${frd(p,q)}${X} ${c?'+ …':''} → ℓ의 기울기 ${frd(p,q)}.`} ${par?'평행한 직선은 기울기가 같습니다':'수직인 직선의 기울기는 음의 역수입니다'} → ${frd(ans[0],ans[1])}.`}}},
{id:'ltab',d:'A',lv:'both',make(){const m=nz(-6,7),b=ri(-10,12),xs=[ri(-2,1)];for(let i=1;i<4;i++)xs.push(xs[i-1]+pick([1,2]));const k=xs[3]+ri(2,6);
 const tbl=`<table><tr><th>${X}</th>${xs.map(x=>`<td>${f(x)}</td>`).join('')}</tr><tr><th><i>f</i>(${X})</th>${xs.map(x=>`<td>${f(m*x+b)}</td>`).join('')}</tr></table>`;
 if(rnd()<.5)return{p:`The table shows several values of ${X} and their corresponding values of <i>f</i>(${X}), where <i>f</i> is a linear function.${tbl}`,q:`What is the value of <i>f</i>(${k})?`,a:[g(m*k+b)],
  e:`두 점으로 기울기: (${f(m*xs[1]+b)} − ${f(m*xs[0]+b)}) / (${f(xs[1])} − ${f(xs[0])}) = ${f(m)}. y절편: f(0) = ${f(b)}. 따라서 f(x) = ${m}x ${b<0?'−':'+'} ${Math.abs(b)}, f(${k}) = ${f(m*k+b)}.`};
 const o=mc(`<i>f</i>(${X}) = ${lin(m,b).split(' = ')[1]}`,[`<i>f</i>(${X}) = ${lin(b||1,m).split(' = ')[1]}`,`<i>f</i>(${X}) = ${lin(-m,b).split(' = ')[1]}`,`<i>f</i>(${X}) = ${lin(m,b+m).split(' = ')[1]}`,`<i>f</i>(${X}) = ${lin(m+1,b).split(' = ')[1]}`]);if(!o)return null;
 return{p:`The table shows several values of ${X} and their corresponding values of <i>f</i>(${X}), where <i>f</i> is a linear function.${tbl}`,q:`Which equation defines <i>f</i>?`,...o,
  e:`기울기 = (f값의 변화)/(x값의 변화) = ${f(m)}. 표의 한 점 (${f(xs[0])}, ${f(m*xs[0]+b)})을 대입하면 b = ${f(b)}. → f(x) = ${lin(m,b).split(' = ')[1]}.`}}},
{id:'model',d:'A',lv:'both',make(){const c=pick(CTX),M=c.up?ri(2,40):ri(2,9),B=c.up?ri(5,90):M*ri(6,20);if(M===B)return null;const ask=rnd()<.5?'m':'b';
 const sub=s=>s.replace(/\bM\b/g,M).replace(/\bB\b/g,B),eq=sub(c.s);
 const o=mc(sub(c[ask][0]),c[ask].slice(1).map(sub));if(!o)return null;
 return{q:`${eq} What is the best interpretation of ${ask==='m'?M:B} in this context?`,...o,e:ask==='m'?`변수(시간·개수 등)에 곱해진 ${M}은 변수가 1 늘 때마다 값이 변하는 양, 즉 변화율(기울기)입니다.`:`상수항 ${B}는 변수가 0일 때의 값, 즉 시작값(고정 금액·처음 양)입니다.`}}},
/* ---------- Advanced Math ---------- */
{id:'gpar',d:'V',lv:'both',make(){const a=pick([1,-1,0.5,-0.5,2,-2]),h=ri(-3,3),k=ri(-4,4);const fn=x=>a*(x-h)**2+k;if(Math.abs(fn(h+2))>6)return null;
 const fig=plane(-6,6,-6,6,(Xp,Yp)=>curve(fn,-6,6,-6,6)(Xp,Yp)+`<circle class="pt" cx="${Xp(h)}" cy="${Yp(k)}" r="3.5"/>`,'Parabola graph');
 const kind=ri(0,2),mn=a>0?'minimum':'maximum';
 if(kind===0)return{p:fig,q:`The graph of <i>y</i> = <i>f</i>(${X}) is shown, where <i>f</i> is a quadratic function. What is the ${mn} value of <i>f</i>(${X})?`,a:[g(k)],e:`포물선이 ${a>0?'위로':'아래로'} 열려 있으므로 꼭짓점에서 ${mn==='minimum'?'최솟값':'최댓값'}을 갖습니다. 꼭짓점 (${f(h)}, ${f(k)}) → ${f(k)}.`};
 if(kind===1)return{p:fig,q:`The graph of <i>y</i> = <i>f</i>(${X}) is shown, where <i>f</i> is a quadratic function. For what value of ${X} does <i>f</i>(${X}) reach its ${mn}?`,a:[g(h)],e:`꼭짓점의 x좌표에서 ${mn==='minimum'?'최솟값':'최댓값'}: 꼭짓점 (${f(h)}, ${f(k)}) → x = ${f(h)}.`};
 const as=a===1?'':a===-1?'−':half(a)||f(a),P=(hh,kk,aa)=>`<i>f</i>(${X}) = ${aa}(${X} ${hh>0?'−':'+'} ${Math.abs(hh)})<sup>2</sup>${kk?(kk<0?' − ':' + ')+Math.abs(kk):''}`.replace(`(${X} + 0)`,X).replace(`(${X} − 0)`,X);
 if(!h)return null;const o=mc(P(h,k,as),[P(-h,k,as),P(h,-k||k+2,as),P(h,k,a>0?'−'+(as||''):(as.replace('−','')))]);if(!o)return null;
 return{p:fig,q:'The graph of <i>y</i> = <i>f</i>(<i>x</i>) is shown. Which equation could define <i>f</i>?',...o,e:`꼭짓점이 (${f(h)}, ${f(k)})이므로 f(x) = a(x − ${f(h)})² + ${f(k)} 꼴입니다. 그래프가 ${a>0?'위로 열려 a > 0':'아래로 열려 a < 0'}. 부호에 주의: x − h에서 h = ${f(h)}.`}}},
{id:'sumr',d:'V',lv:'sat',make(){const a=ri(1,5),b=nz(-20,20),c=nz(-20,20);if(b*b-4*a*c<=0)return null;const prod=rnd()<.35;
 const eq=`${a===1?'':a}${X}<sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${X} ${c<0?'−':'+'} ${Math.abs(c)} = 0`;
 return{q:`What is the ${prod?'product':'sum'} of the solutions to ${eq}?`,a:prod?ga(c,a):ga(-b,a),e:prod?`근과 계수의 관계: 두 근의 곱 = c/a = ${f(c)}/${a} = ${frd(c,a)}. (판별식 ${b*b-4*a*c} > 0이므로 실근 2개)`:`근과 계수의 관계: 두 근의 합 = −b/a = ${f(-b)}/${a} = ${frd(-b,a)}. (판별식 ${b*b-4*a*c} > 0이므로 실근 2개)`}}},
{id:'expr2',d:'V',lv:'both',make(){const a=ri(2,6),b=ri(2,4),c=ri(1,9),d=ri(1,12),n=a*b+c-d;if(n<=0)return null;
 return{q:`If ${X} > 0, the expression (${X}<sup>${a}</sup>)<sup>${b}</sup> · ${X}<sup>${c}</sup> ÷ ${X}<sup>${d}</sup> is equivalent to ${X}<sup><i>n</i></sup>. What is the value of <i>n</i>?`,a:[g(n)],e:`거듭제곱의 거듭제곱은 지수끼리 곱하고(${a}×${b} = ${a*b}), 곱셈은 더하고, 나눗셈은 뺍니다: ${a*b} + ${c} − ${d} = ${n}.`}}},
{id:'grow',d:'V',lv:'both',make(){const P0=pick([50,100,200,250,400,500,800,1000]),k=ri(2,8),dbl=rnd()<.6,w=dbl?'doubles':'is cut in half',B=dbl?2:'½';
 const thing=pick([['The number of bacteria in a colony','bacteria','hours','시간'],['The mass of a radioactive substance','grams','years','년'],['The number of views of an online video','views','days','일']]);if((dbl?thing[1]==='grams':thing[1]!=='grams'))return null;
 const F=e=>`<i>P</i>(${T_}) = ${P0}(${B})<sup>${e}</sup>`;
 const o=mc(F(`${T_}/${k}`),[F(`${k}${T_}`),`<i>P</i>(${T_}) = ${P0} + ${dbl?2:'½'}${T_}/${k}`.replace('+ ½','− ½'),`<i>P</i>(${T_}) = ${dbl?2*P0:P0/2}(${T_}/${k})`]);if(!o)return null;
 return{q:`${thing[0]} is ${P0} ${thing[1]} at time ${T_} = 0 and ${w} every ${k} ${thing[2]}. Which function gives the amount <i>P</i>(${T_}) after ${T_} ${thing[2]}?`,...o,e:`${k}${thing[3]}마다 ${dbl?'2배가':'절반이'} 되므로 t${thing[3]} 동안 t/${k}번 ${dbl?'두 배가':'반으로 줄어듭니다'}${dbl?' 됩니다':''} → ${P0}(${B})^(t/${k}). 일정한 비율로 변하는 것은 지수함수이고, 일정한 양이 더해지는 선형식이 아닙니다.`}}},
{id:'pctm',d:'V',lv:'both',make(){const a=pick([500,800,1200,1500,2000,3000,5000]),r=pick([2,3,4,5,6,8,10,12,15,20,25,30]),up=rnd()<.5,b=up?(100+r)/100:(100-r)/100;
 const what=pick([['The value of an investment','increase','value'],['The population of a town','increase','population'],['The value of a machine','decrease','value'],['The number of members of a club','decrease','number of members']]);if((what[1]==='increase')!==up)return null;
 return{q:`${what[0]} <i>t</i> years from now is modeled by <i>V</i>(${T_}) = ${a}(${b})<sup>${T_}</sup>. By what percent does the ${what[2]} ${up?'increase':'decrease'} each year according to the model?`,a:[g(r)],e:`밑 ${b} = 1 ${up?'+':'−'} ${r/100} → 매년 ${r}% ${up?'증가':'감소'}. (밑이 1보다 크면 증가, 작으면 감소)`}}},
/* ---------- Problem Solving & Data ---------- */
{id:'scat',d:'P',lv:'both',make(){const c=pick(SC),m=pick(c.m),b=ri(c.b[0],c.b[1]),n=10,xs=[];while(xs.length<n){const x=ri(c.xr[0],c.xr[1]);if(!xs.includes(x)||c.xr[1]-c.xr[0]<n)xs.push(x)}
 const pts=xs.map(x=>[x,m*x+b+(rnd()<.5?-1:1)*ri(1,Math.max(2,Math.abs(m)+1))]);const ymax=Math.ceil((Math.max(...pts.map(p=>p[1]),m*c.xr[1]+b,b)+5)/10)*10;if(Math.min(...pts.map(p=>p[1]))<0||m*(c.xr[1]+1)+b<0)return null;
 const W=360,H=250,L=44,BB=36,x0=c.xr[0]-1,x1=c.xr[1]+1,step=ymax>60?20:10;
 const fig=`<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Scatterplot">${chart(W,H,L,BB,ymax,step,c.y,(y,pw)=>{const xp=x=>L+pw*(x-x0)/(x1-x0);let s='';
  for(let x=x0+1;x<=x1-1;x+=(x1-x0>14?5:1))s+=`<text x="${xp(x)}" y="${H-BB+14}" text-anchor="middle">${x}</text>`;
  s+=`<line class="ln" x1="${xp(x0)}" y1="${y(Math.max(0,m*x0+b))}" x2="${xp(x1)}" y2="${y(Math.max(0,m*x1+b))}"/>`;pts.forEach(p=>s+=`<circle class="pt" cx="${xp(p[0])}" cy="${y(p[1])}" r="3.5"/>`);return s},c.x)}</svg>`;
 if(rnd()<.55){const k=ri(c.xr[0],c.xr[1]),v=m*k+b;
  return{p:`The scatterplot shows the relationship between ${c.xs}, ${X}, and the ${c.ys}, ${Y}, for ${n} observations. The line of best fit is also shown, and its equation is ${Y} = ${f(m)}${X} + ${b}.${fig}`,q:`Based on the line of best fit, what is the predicted ${c.ys} when ${X} = ${k}?`,a:[g(v)],e:`최적선 식에 대입: ${f(m)}(${k}) + ${b} = ${f(v)}.`}}
 const o=mc(`Each 1-unit increase in ${X} is associated with ${m>0?'an increase':'a decrease'} of about ${Math.abs(m)} ${c.um} in ${c.ys}.`,[`Each 1-unit increase in ${X} is associated with ${m>0?'an increase':'a decrease'} of about ${b} ${c.um} in ${c.ys}.`,`When ${X} = 0, the predicted ${c.ys} is about ${Math.abs(m)} ${c.um}.`,`Each 1-unit increase in ${X} is associated with ${m>0?'a decrease':'an increase'} of about ${Math.abs(m)} ${c.um} in ${c.ys}.`]);if(!o)return null;
 return{p:`The scatterplot shows the relationship between ${c.xs}, ${X}, and the ${c.ys}, ${Y}, for ${n} observations. The line of best fit is also shown, and its equation is ${Y} = ${f(m)}${X} + ${b}.${fig}`,q:`Which of the following is the best interpretation of the slope of the line of best fit in this context?`,...o,e:`기울기 ${f(m)}는 x가 1 늘 때 예측값이 ${Math.abs(m)}만큼 ${m>0?'늘어남':'줄어듦'}을 뜻합니다. ${b}는 x = 0일 때의 예측값(y절편)입니다.`}}},
{id:'mbar',d:'P',lv:'both',make(){const ctx=pick([['Books sold','A','B','C','D','E','books sold last week at each of N bookstores','books sold','Bookstore '],['Tickets sold','Mon','Tue','Wed','Thu','Fri','tickets sold on each of N days','tickets sold',''],['Trees planted','Park 1','Park 2','Park 3','Park 4','Park 5','trees planted in each of N parks','trees planted',''],['Members','Chess','Drama','Robotics','Choir','Debate','members in each of N school clubs','members','']]);
 const n=ri(4,5),cats=ctx.slice(1,1+n),nm=c=>ctx[8]+c,desc=ctx[6].replace('N',n),noun=ctx[7],u=pick([5,10,20]),vals=cats.map(()=>u*ri(2,9));if(new Set(vals).size<n)return null;const ymax=u*10,W=360,H=240,L=44,B=32;
 const fig=`<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar graph: ${cats.map((c,i)=>c+' '+vals[i]).join(', ')}">${chart(W,H,L,B,ymax,u,ctx[0],(y,pw,ph,T)=>{const bw=pw/n;let s='';cats.forEach((c,i)=>{const x=L+i*bw+bw*.2,w=bw*.6;s+=`<rect class="bar" x="${x}" y="${y(vals[i])}" width="${w}" height="${y(0)-y(vals[i])}"/><text x="${x+w/2}" y="${H-B+14}" text-anchor="middle">${c}</text>`});return s},ctx[8]?'Bookstore':'')}</svg>`;
 const tot=vals.reduce((a,b)=>a+b),[i,j]=shuf([...Array(n).keys()]),kind=ri(0,2),P=`The bar graph shows the number of ${desc}.${fig}`,A=nm(cats[i]),Bn=nm(cats[j]);
 if(kind===0)return{p:P,q:`According to the graph, what is the difference between the number of ${noun} for ${A} and the number of ${noun} for ${Bn}?`,a:[g(vals[i]-vals[j])],e:`그래프에서 ${A} = ${vals[i]}, ${Bn} = ${vals[j]} → ${vals[i]} − ${vals[j]} = ${vals[i]-vals[j]}.`,_ok:vals[i]>vals[j]};
 if(kind===1)return{p:P,q:`What is the total number of ${noun} for all ${n} categories shown?`,a:[g(tot)],e:`${vals.join(' + ')} = ${tot}.`};
 if((vals[i]*100)%tot)return null;return{p:P,q:`The number of ${noun} for ${A} is what percent of the total number of ${noun} shown in the graph?`,a:[g(vals[i]*100/tot)],e:`전체 = ${vals.join(' + ')} = ${tot}. ${vals[i]} ÷ ${tot} × 100 = ${vals[i]*100/tot}%.`}}},
{id:'twoway',d:'P',lv:'both',make(){const c=pick([['Grade 9','Grade 10','Yes','No','students','said yes'],['Adults','Teenagers','Bus','Car','survey respondents','travel by bus'],['Morning','Evening','Fiction','Nonfiction','library visitors','borrowed fiction'],['Group A','Group B','Improved','Did not improve','patients','improved']]);
 const v=[[ri(10,60),ri(10,60)],[ri(10,60),ri(10,60)]],r=[v[0][0]+v[0][1],v[1][0]+v[1][1]],cl=[v[0][0]+v[1][0],v[0][1]+v[1][1]],N=r[0]+r[1];
 const tbl=`<table><tr><th></th><th>${c[2]}</th><th>${c[3]}</th><th>Total</th></tr><tr><th>${c[0]}</th><td>${v[0][0]}</td><td>${v[0][1]}</td><td>${r[0]}</td></tr><tr><th>${c[1]}</th><td>${v[1][0]}</td><td>${v[1][1]}</td><td>${r[1]}</td></tr><tr><th>Total</th><td>${cl[0]}</td><td>${cl[1]}</td><td>${N}</td></tr></table>`;
 const i=ri(0,1),j=ri(0,1),kind=ri(0,2);const intro=`The table summarizes data on ${N} ${c[4]}.${tbl}`;
 if(kind===0)return{p:intro,q:`If one of the ${c[4]} in the ${c[i]} row is selected at random, what is the probability that the person is in the ${c[2+j]} column?`,a:ga(v[i][j],r[i]),e:`조건부 확률: 분모는 ${c[i]} 전체(${r[i]}), 분자는 그중 ${c[2+j]}(${v[i][j]}) → ${frd(v[i][j],r[i])}.`};
 if(kind===1)return{p:intro,q:`If one of the ${c[4]} in the ${c[2+j]} column is selected at random, what is the probability that the person is in the ${c[i]} row?`,a:ga(v[i][j],cl[j]),e:`조건부 확률: 분모는 ${c[2+j]} 전체(${cl[j]}), 분자는 그중 ${c[i]}(${v[i][j]}) → ${frd(v[i][j],cl[j])}.`};
 return{p:intro,q:`If one of the ${N} ${c[4]} is selected at random, what is the probability that the person is in both the ${c[i]} row and the ${c[2+j]} column?`,a:ga(v[i][j],N),e:`분모는 전체 ${N}, 분자는 해당 칸 ${v[i][j]} → ${frd(v[i][j],N)}.`}}},
{id:'samp',d:'P',lv:'both',make(){const n=pick([40,50,80,100,120,150,200,250,400,500]),k=ri(Math.round(n*.1),Math.round(n*.8)),Np=pick([1200,2000,2500,3000,4000,5000,6000,8000,10000,12000,20000]);if((Np*k)%n)return null;
 const c=pick([['residents of a town','said they support building a new library','residents','support building a new library'],['students at a university','said they use the campus gym at least once a week','students','use the campus gym at least once a week'],['customers of a store','said they prefer shopping online','customers','prefer shopping online'],['trees in a forest','showed signs of a certain disease','trees','show signs of the disease']]);
 return{q:`A random sample of ${n} ${c[0]} was selected, and ${k} of them ${c[1]}. If there are ${Np.toLocaleString('en-US')} ${c[2]} in total, what is the best estimate of the number of ${c[2]} ${c[2]==='trees'?'that':'who'} ${c[3]}?`,a:[g(Np*k/n)],e:`표본 비율 ${k}/${n}을 전체에 적용: ${Np.toLocaleString('en-US')} × ${k}/${n} = ${(Np*k/n).toLocaleString('en-US')}.`}}},
{id:'fmed',d:'P',lv:'both',make(){const vals=[ri(0,2)];for(let i=1;i<5;i++)vals.push(vals[i-1]+1);const fq=vals.map(()=>ri(1,9)),N=fq.reduce((a,b)=>a+b);if(N%2===0)return null;let c=0,med;for(let i=0;i<5;i++){c+=fq[i];if(c>=(N+1)/2){med=vals[i];break}}
 const w=pick([['Number of pets','students'],['Number of siblings','students'],['Books read last month','club members'],['Goals scored','games']]);
 const tbl=`<table><tr><th>${w[0]}</th><th>Frequency</th></tr>${vals.map((v,i)=>`<tr><td>${v}</td><td>${fq[i]}</td></tr>`).join('')}</table>`;
 return{p:`The frequency table summarizes data collected from ${N} ${w[1]}.${tbl}`,q:`What is the median of the data?`,a:[g(med)],e:`자료가 ${N}개(홀수)이므로 중앙값은 ${(N+1)/2}번째 값입니다. 누적 도수: ${fq.map((x,i)=>fq.slice(0,i+1).reduce((a,b)=>a+b)).join(', ')} → ${(N+1)/2}번째 값은 ${med}.`}}},
{id:'mnew',d:'P',lv:'both',make(){const n=ri(4,12),m=ri(10,90),v=ri(0,150),s=n*m+v;if(s%(n+1)||v===m)return null;const M=s/(n+1);
 return{q:`The mean of a list of ${n} numbers is ${m}. When the number ${v} is added to the list, what is the mean of the new list of ${n+1} numbers?`,a:[g(M)],e:`원래 합 = ${n} × ${m} = ${n*m}. 새 합 = ${n*m} + ${v} = ${s}. ÷ ${n+1} = ${M}.`}}},
/* ---------- Geometry & Trigonometry ---------- */
{id:'cone',d:'G',lv:'both',make(){const r=ri(2,9),h=ri(3,15),cone=rnd()<.6;if(cone){if((r*r*h)%3)return null;const k=r*r*h/3;
 const o=mc(pi(g(k)),[pi(g(r*r*h)),pi(g(k*2)),pi(g(r*h))]);if(!o)return null;return{q:`A right circular cone has a radius of ${r} centimeters and a height of ${h} centimeters. What is the volume of the cone, in cubic centimeters?`,...o,e:`V = ⅓πr²h = ⅓ × π × ${r*r} × ${h} = ${k}π. (원기둥 부피 ${r*r*h}π의 ⅓)`}}
 const s=r+1;if((s*s*h)%3)return null;return{q:`A right pyramid has a square base with side length ${s} inches and a height of ${h} inches. What is the volume of the pyramid, in cubic inches?`,a:[g(s*s*h/3)],e:`V = ⅓ × (밑넓이) × 높이 = ⅓ × ${s*s} × ${h} = ${s*s*h/3}.`}}},
{id:'poly',d:'G',lv:'both',make(){const n=pick([5,6,8,9,10,12,15,18,20]),kind=ri(0,2);
 if(kind===0)return{q:`What is the measure, in degrees, of each interior angle of a regular polygon with ${n} sides?`,a:[g(180*(n-2)/n)],e:`내각의 합 = 180°(n − 2) = ${180*(n-2)}°. 정다각형은 모든 내각이 같으므로 ÷ ${n} = ${180*(n-2)/n}°.`};
 if(kind===1)return{q:`What is the sum of the measures, in degrees, of the interior angles of a polygon with ${n} sides?`,a:[g(180*(n-2))],e:`180°(n − 2) = 180 × ${n-2} = ${180*(n-2)}°.`};
 return{q:`Each exterior angle of a regular polygon measures ${360/n}°. How many sides does the polygon have?`,a:[g(n)],e:`정다각형의 외각의 합은 항상 360° → 360 ÷ ${360/n} = ${n}.`}}},
{id:'tang',d:'G',lv:'both',make(){const kind=ri(0,1);
 if(kind===0){const a=ri(25,80),b=ri(25,80);if(a+b>=170)return null;return{q:`In triangle <i>ABC</i>, the measure of angle <i>A</i> is ${a}° and the measure of angle <i>B</i> is ${b}°. What is the measure, in degrees, of the exterior angle at vertex <i>C</i>?`,a:[g(a+b)],e:`외각 = 이웃하지 않은 두 내각의 합 = ${a} + ${b} = ${a+b}°. (또는 C = ${180-a-b}°, 180 − ${180-a-b} = ${a+b})`}}
 if(kind===1){const v=2*ri(10,70);return{q:`In isosceles triangle <i>PQR</i>, <i>PQ</i> = <i>PR</i> and the measure of angle <i>P</i> is ${v}°. What is the measure, in degrees, of angle <i>Q</i>?`,a:[g((180-v)/2)],e:`PQ = PR이므로 밑각 Q와 R이 같습니다. (180 − ${v}) ÷ 2 = ${(180-v)/2}°.`}}
 return null}},
{id:'midp',d:'G',lv:'both',make(){const x1=ri(-9,9),y1=ri(-9,9),mx=ri(-6,8),my=ri(-6,8),x2=2*mx-x1,y2=2*my-y1;if(x1===x2)return null;const inv=rnd()<.5,ask=rnd()<.5?'x':'y';
 if(!inv)return{q:`In the ${X}${Y}-plane, the endpoints of a line segment are (${f(x1)}, ${f(y1)}) and (${f(x2)}, ${f(y2)}). What is the ${ask}-coordinate of the midpoint of the segment?`,a:[g(ask==='x'?mx:my)],e:`중점 = 좌표의 평균: (${f(x1)} + ${x2<0?'('+f(x2)+')':x2})/2 = ${f(mx)}, (${f(y1)} + ${y2<0?'('+f(y2)+')':y2})/2 = ${f(my)}.`};
 return{q:`In the ${X}${Y}-plane, point <i>M</i>(${f(mx)}, ${f(my)}) is the midpoint of segment <i>AB</i>. If <i>A</i> is at (${f(x1)}, ${f(y1)}), what is the ${ask}-coordinate of <i>B</i>?`,a:[g(ask==='x'?x2:y2)],e:`B = 2M − A: x = 2(${f(mx)}) − ${x1<0?'('+f(x1)+')':x1} = ${f(x2)}, y = 2(${f(my)}) − ${y1<0?'('+f(y1)+')':y1} = ${f(y2)}.`}}},
{id:'sect',d:'G',lv:'sat',make(){const ang=pick([30,40,45,60,72,90,120,135,150,180,240,270]),r=ri(2,12),num=ang*r*r;if(num%360)return null;const k=num/360;
 const o=mc(pi(g(k)),[pi(g(r*r)),pi(g(2*k)),pi(fr(ang*2*r,360))]);if(!o)return null;
 return{q:`A circle has a radius of ${r}. What is the area of a sector of the circle with a central angle of ${ang}°?`,...o,e:`부채꼴 넓이 = (중심각/360) × πr² = (${ang}/360) × ${r*r}π = ${k}π. (${pi(fr(ang*2*r,360))}는 호의 길이입니다)`}}},
{id:'box',d:'G',lv:'both',make(){const l=ri(2,12),w=ri(2,10),h=ri(2,9),sa=2*(l*w+l*h+w*h),kind=rnd()<.5;
 if(kind)return{q:`A rectangular box has a length of ${l} feet, a width of ${w} feet, and a height of ${h} feet. What is the total surface area of the box, in square feet?`,a:[g(sa)],e:`겉넓이 = 2(lw + lh + wh) = 2(${l*w} + ${l*h} + ${w*h}) = ${sa}.`};
 return{q:`A rectangular box has a volume of ${l*w*h} cubic feet. Its length is ${l} feet and its width is ${w} feet. What is its height, in feet?`,a:[g(h)],e:`V = lwh → ${l*w*h} = ${l} × ${w} × h → h = ${l*w*h} ÷ ${l*w} = ${h}.`}}}
];

const out=[];
/* 나중에 필요할 때 문제를 만들 수 있도록 템플릿을 공개합니다 (q-lazy.js) */
window.QMK=Object.assign(window.QMK||{},Object.fromEntries(T.map(t=>[t.id,{d:t.d,lv:t.lv,run:seed=>{rnd=mk(seed);let r=null;try{r=t.make()}catch(e){}return r}}])));
T.forEach((t,ti)=>{const seenQ=new Set();let n=0;let last=0;for(let s=0;s<60000&&n<560&&s-last<3000;s++){rnd=mk(55000+1000*(ti+1)+s*7919);let r=null;try{r=t.make()}catch(e){r=null}
 if(!r||r._bad||r._ok===false)continue;const key=(r.p||'')+r.q;if(seenQ.has(key))continue;seenQ.add(key);n++;last=s;delete r._ok;
 out.push(Object.assign({id:`g-${t.id}-${n}`,s:'m',d:t.d,lv:t.lv},r))}});
window.QX=(window.QX||[]).concat(out);
})();
