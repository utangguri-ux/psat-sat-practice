/* Reading & Writing — 새 유형 템플릿 3: 복합 주어 수 일치, 표 내용으로 문장 완성, 노트 종합(공통점 강조). */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(66071);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1),f0=v=>v.toLocaleString('en-US');
const out=[];const add=(id,o)=>out.push(Object.assign({id,s:'rw'},o));

/* ---------- 복합 주어 수 일치 (S) ---------- */
// [A(단수), B(단수), 시제(b=be현재, p=be과거, h=have), 나머지]
const CS=[
['the mayor','the city council','b','expected to announce a decision on Friday.'],
['the principal','the head teacher','p','present at the award ceremony.'],
['the novel','its film adaptation','b','popular with teenage readers.'],
['a map','a compass','b','essential for hikers on the unmarked trail.'],
['the bakery','the bookstore next door','h','been open on that corner for decades.'],
['the captain','the first officer','p','responsible for the ship\'s safety.'],
['the violin','the cello','b','made from carefully selected wood.'],
['the museum','the public library','h','received new funding from the state.'],
['my brother','my cousin','p','waiting at the train station when we arrived.'],
['the coach','the team doctor','b','traveling with the players to the tournament.'],
['the report','its summary','b','available on the agency\'s website.'],
['the bridge','the tunnel','p','closed for repairs last spring.'],
['the director','the lead actor','h','agreed to attend the premiere.'],
['the river','the lake','b','home to several rare species of fish.'],
['the poem','the short story','p','written by the same author in 1925.'],
['the founder','her business partner','h','spoken publicly about the company\'s early struggles.'],
['the kitchen','the dining room','b','being renovated this month.'],
['the telescope','the camera attached to it','p','damaged during the storm.'],
['the senator','her chief adviser','b','scheduled to speak at the conference.'],
['the hospital','the medical school','h','expanded its research programs.'],
['the farmer','his daughter','p','at the market before sunrise.'],
['the oak tree','the maple beside it','b','more than two hundred years old.'],
['the textbook','the workbook','b','required for the course.'],
['the chef','the restaurant manager','h','worked there since it opened.'],
['the painting','the sculpture','p','sold at auction for record prices.'],
['the mountain trail','the river path','b','popular with visitors in the fall.'],
['the theater','the concert hall','h','been fully restored.'],
['the pilot','the copilot','p','trained to handle emergency landings.'],
['the keyboard','the mouse','b','included with the computer.'],
['the gardener','the groundskeeper','h','planted new flowers along the walkway.']];
const VB={b:['are','is'],p:['were','was'],h:['have','has']};
CS.forEach(([A,B,t,rest],i)=>{const [pl,sg]=VB[t],h=t==='h'&&/^(been|agreed|received|expanded|spoken|worked|planted)/.test(rest);
 add(`g-csub-${2*i+1}`,{d:'S',lv:'both',p:`${cap(A)} and ${B} ______ ${rest}`,q:'SE',c:[pl,sg,t==='b'?'was':t==='p'?'is':'is',t==='h'?'having':'being'],a:0,
  e:`"A and B"로 연결된 주어는 복수입니다 → 복수 동사 ${pl}.`});
 add(`g-csub-${2*i+2}`,{d:'S',lv:'sat',p:`Either ${A} or ${B} ______ ${rest}`,q:'SE',c:[sg,pl,t==='h'?'were':t==='p'?'are':'were',t==='h'?'having':'being'],a:0,
  e:`"either A or B / neither A nor B"는 동사와 가까운 B(${B}, 단수)에 수를 맞춥니다 → 단수 동사 ${sg}.`});});

/* ---------- 표 내용으로 문장 완성 (I) ---------- */
const TC=[
 {grp:'two islands',names:['Isla Verde','Corran Island','Port Mira','Ostrow Island'],a:['Area (square km)','area','larger area','smaller area',20,900],b:['Population','population','larger population','smaller population',800,90000]},
 {grp:'two electric cars',names:['the Volta S','the Brio E','the Kestrel 4','the Nimbus GT'],a:['Range (miles)','range','longer range','shorter range',150,400],b:['Price (dollars)','price','higher price','lower price',25000,70000]},
 {grp:'two smartphones',names:['the Arc 7','the Pixelo X','the Nova 3','the Tern Plus'],a:['Battery life (hours)','battery life','longer battery life','shorter battery life',12,40],b:['Weight (grams)','weight','greater weight','lower weight',140,240]},
 {grp:'two rivers',names:['the Halden River','the Marlow River','the Kesh River','the Aldren River'],a:['Length (km)','length','greater length','shorter length',120,2400],b:['Average flow (cubic meters per second)','average flow','greater average flow','smaller average flow',40,3000]},
 {grp:'two telescopes',names:['the Vesta Telescope','the Brenna Telescope','the Pellam Telescope','the Ashby Telescope'],a:['Mirror diameter (meters)','mirror diameter','larger mirror','smaller mirror',2,12],b:['Elevation (meters)','elevation','higher elevation','lower elevation',200,4800]},
 {grp:'two bridges',names:['the Lindell Bridge','the Tarrow Bridge','the Quillon Bridge','the Fenwick Bridge'],a:['Length (meters)','length','greater length','shorter length',200,3000],b:['Year completed','year','','',1890,2020]}];
let _kC;for(let i=0;i<2000;i++){if(i===120){_kC=rnd;rnd=mk(660202)}if(i===200)rnd=mk(660212);if(i===700)rnd=mk(660222);const t=TC[i%TC.length],[X,Y]=shuf(t.names).slice(0,2);let a1=ri(t.a[4],t.a[5]),a2=ri(t.a[4],t.a[5]),b1=ri(t.b[4],t.b[5]),b2=ri(t.b[4],t.b[5]);
 if(t.b[0].startsWith('Year')){if(Math.abs(b1-b2)<3||Math.abs(a1-a2)<10)continue}else if(Math.abs(a1-a2)<Math.max(2,(t.a[5]-t.a[4])/20)||Math.abs(b1-b2)<Math.max(2,(t.b[5]-t.b[4])/20))continue;
 if(t.b[3]==='lower price'||t.b[0].startsWith('Price')){b1=Math.round(b1/100)*100;b2=Math.round(b2/100)*100}
 const fa=v=>f0(v),fb=v=>t.b[0].startsWith('Year')?String(v):f0(v);
 const tbl=`<table><tr><th></th><th>${t.a[0]}</th><th>${t.b[0]}</th></tr><tr><td>${cap(X)}</td><td>${fa(a1)}</td><td>${fb(b1)}</td></tr><tr><td>${cap(Y)}</td><td>${fa(a2)}</td><td>${fb(b2)}</td></tr></table>`;
 const A=a1>a2,yr=t.b[0].startsWith('Year');let opts,right;
 if(yr){const B=b1<b2;const s=(x,y)=>`${x?'is longer than':'is shorter than'} ${Y} and was completed ${y?'earlier':'later'}`;
  opts=[[A,B],[A,!B],[!A,B],[!A,!B]].map(([x,y])=>`${s(x,y)}.`);right=opts[0];}
 else{const B=b1>b2;const s=(x,y)=>`has a ${x?t.a[2]:t.a[3]} and a ${y?t.b[2]:t.b[3]}`;opts=[[A,B],[A,!B],[!A,B],[!A,!B]].map(([x,y])=>`${s(x,y)} than ${Y}.`);right=opts[0]}
 add(`g-tcomp-${i+1}`,{d:'I',lv:i%3===0?'sat':'both',p:`A student is comparing ${t.grp}.${tbl}According to the table, ${X} ______`,q:'Which choice most effectively uses data from the table to complete the statement?',c:opts,a:0,
  e:`표를 두 항목 모두 비교합니다. ${t.a[1]}: ${cap(X)} ${fa(a1)} vs ${cap(Y)} ${fa(a2)} → ${A?'더 큼':'더 작음'}. ${yr?'완공 연도':t.b[1]}: ${fb(b1)} vs ${fb(b2)} → ${yr?(b1<b2?'더 이름':'더 늦음'):(b1>b2?'더 큼':'더 작음')}. 두 비교가 모두 맞는 보기는 하나뿐입니다.`});}

if(_kC)rnd=_kC;
/* ---------- 노트 종합: 공통점 강조 (E) ---------- */
const SM=[
 {k:'bird',sg:'species',names:['the Arvel warbler','the Senna finch','the Doral swift','the Imra thrush','the Calto wren','the Ludra lark'],
  shared:[['migrates to South America each winter','migrate to South America each winter'],['nests in tall grass','nest in tall grass'],['feeds mainly on insects','feed mainly on insects']],
  diff:[['has a wingspan of about NUM centimeters',12,40]]},
 {k:'painting',sg:'paintings',names:['<i>Morning Harbor</i>','<i>The Blue Orchard</i>','<i>Winter Market</i>','<i>River at Dusk</i>','<i>The Red Field</i>','<i>Quiet Street</i>'],
  shared:[['was painted with watercolors','were painted with watercolors'],['depicts a scene from the artist\'s hometown','depict scenes from the artist\'s hometown'],['was completed in 1921','were completed in 1921']],
  diff:[['measures NUM centimeters wide',40,180]]},
 {k:'building',sg:'buildings',names:['the Halden Library','the Morrow Theater','the Vesta Hall','the Corran Museum','the Lindell Station','the Ashby Tower'],
  shared:[['was designed by architect Lena Fiori','were designed by architect Lena Fiori'],['is made mostly of local limestone','are made mostly of local limestone'],['opened to the public in 1908','opened to the public in 1908']],
  diff:[['is NUM meters tall',12,90]]},
 {k:'festival',sg:'festivals',names:['the Lantern Festival of Pellam','the Harvest Fair of Tarrow','the Kite Festival of Quillon','the River Festival of Brenna','the Spring Fair of Ostrow','the Music Festival of Kesh'],
  shared:[['takes place every October','take place every October'],['is organized entirely by volunteers','are organized entirely by volunteers'],['began in the 1950s','began in the 1950s']],
  diff:[['attracts about NUM visitors each year',2000,90000]]},
 {k:'plant',sg:'plants',names:['the dune lily','the cliff fern','the marsh aster','the salt grass','the rock rose','the sand verbena'],
  shared:[['is pollinated mainly by moths','are pollinated mainly by moths'],['grows only on coastal islands','grow only on coastal islands'],['blooms at night','bloom at night']],
  diff:[['reaches a height of about NUM centimeters',5,120]]}];
for(let i=0;i<1500;i++){if(i===96)rnd=mk(660303);if(i===160)rnd=mk(660313);if(i===500)rnd=mk(660323);const s=SM[i%SM.length],[n1,n2]=shuf(s.names).slice(0,2),sh=pick(s.shared),df=s.diff[0],v1=ri(df[1],df[2]),v2=ri(df[1],df[2]);if(v1===v2)continue;
 const D=(n,v)=>`${cap(n)} ${df[0].replace('NUM',f0(v))}.`;
 const notes=`<ul><li>${cap(n1)} ${sh[0]}.</li><li>${D(n1,v1).replace(/^./,c=>c)}</li><li>${cap(n2)} ${sh[0]}.</li><li>${D(n2,v2)}</li></ul>`.replace(`<li>${D(n1,v1)}</li>`,`<li>${D(n1,v1)}</li>`);
 const big=v1>v2?[n1,v1,n2,v2]:[n2,v2,n1,v1];
 add(`g-simil-${i+1}`,{d:'E',lv:i%2?'sat':'both',p:`While researching a topic, a student has taken the following notes:${notes}`,q:`The student wants to emphasize a similarity between the two ${s.sg}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[`Both ${n1} and ${n2} ${sh[1]}.`,`${D(big[0],big[1]).slice(0,-1)}, while ${big[2]} ${df[0].replace('NUM',f0(big[3])).replace(/^(has|measures|is|attracts|reaches)/,m=>m)}.`,D(n1,v1),`Unlike ${n2}, ${n1} ${df[0].replace('NUM',f0(v1))}.`],a:0,
  e:`목표는 "공통점"입니다. 두 대상 모두에 해당하는 특징("${sh[1]}")을 Both로 묶은 보기가 정답입니다. 나머지는 차이점이거나 한쪽만의 정보입니다.`});}

window.QX=(window.QX||[]).concat(out);
})();
