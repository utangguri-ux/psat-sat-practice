/* Reading & Writing — 템플릿 4 (대량): 수 일치 조합, 대명사, 목록 쉼표, 콜론, 시제, 문장 경계 변형, 등위접속사,
   연결어(세미콜론형), 데이터 연결어, 인물 노트 종합, 두 계열 선 그래프. 문장 재료는 직접 쓴 것이고 정답은 규칙으로 정해집니다. */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(44001);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1),f0=v=>v.toLocaleString('en-US');
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const out=[];const add=(id,o)=>out.push(Object.assign({id,s:'rw'},o));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- 수 일치 조합 (S) ---------- */
const VC={b:[['is','are','were','have been'],['are','is','was','has been']],p:[['was','were','are','have been'],['were','was','is','has been']],h:[['has','have','are','were'],['have','has','is','was']]};
const AG=[
 {sg:['The old library','The stone bridge','The town\'s oldest church','The abandoned factory','The new science center'],sgm:['near the two rivers','beside the old railroad tracks','with tall arched windows','on the hills above the harbor','across from the city\'s parks'],
  pl:['The old warehouses','The stone bridges','The historic houses','The two lighthouses','The brick schools'],plm:['near the river','beside the railroad station','on the hill above the harbor','at the edge of town','across from the city park'],
  pr:{b:['scheduled for renovation next year.','listed on the national register of historic places.','open to visitors on weekends.'],p:['damaged during the storm last winter.','designed by the same architect.','built more than a century ago.'],h:['attracted thousands of visitors this year.','stood for more than a century.','undergone several renovations.']}},
 {sg:['The leader','The spokesperson','The manager','The founder','The chair'],sgm:['of the volunteer groups','of the two companies','of the local farmers\' markets','of the neighborhood associations','of the student clubs'],
  pl:['The members','The leaders','The volunteers','The organizers','The founders'],plm:['of the committee','of the neighborhood association','of the city\'s food bank','of the student council','of the hiking club'],
  pr:{b:['expected to speak at the meeting tonight.','responsible for planning the annual fundraiser.','hopeful that the proposal will be approved.'],p:['interviewed by a local reporter last week.','surprised by the size of the crowd.','invited to the mayor\'s office in March.'],h:['announced a new schedule for the spring.','received an award for community service.','worked to expand the program.']}},
 {sg:['The collection','The box','The stack','The set','The bundle'],sgm:['of old letters','of rare coins','of handwritten recipes','of black-and-white photographs','of maps from the 1800s'],
  pl:['The letters','The coins','The photographs','The recipes','The maps'],plm:['in the wooden chest','from the family\'s attic','in the museum\'s new exhibit','in the town archive','from the private collection'],
  pr:{b:['on display in the main hall.','stored in a climate-controlled room.','part of the museum\'s permanent collection.'],p:['discovered during the renovation.','donated to the museum in 1998.','found in excellent condition.'],h:['been studied by historians for years.','drawn many visitors to the archive.','remained in the family for generations.']}},
 {sg:['The population','The number','The group','The largest group','The total number'],sgm:['of gray wolves','of sea turtles','of honeybees','of migrating geese','of wild horses'],
  pl:['The wolves','The sea turtles','The honeybees','The geese','The wild horses'],plm:['in the national park','on the island','near the lake','in the northern valley','along the coast'],
  pr:{b:['the focus of a new research project.','monitored closely by park scientists.','a sign that the ecosystem is recovering.'],p:['studied by researchers for more than a decade.','first recorded in the region in the 1990s.','counted by volunteers last spring.'],h:['attracted the attention of scientists.','been the subject of several studies.','drawn visitors to the area.']}},
 {sg:['The report','The study','The article','The proposal','The survey'],sgm:['on the city\'s parks','about rising sea levels','on local schools','about the new bus routes','of 500 residents'],
  pl:['The reports','The studies','The articles','The proposals','The surveys'],plm:['on the city\'s budget','about the new stadium','on air quality','about the river cleanup','of the downtown area'],
  pr:{b:['available on the city\'s website.','expected to influence next year\'s budget.','based on data collected over five years.'],p:['released to the public in June.','discussed at length during the meeting.','reviewed by an independent panel.'],h:['drawn criticism from several council members.','received wide attention.','prompted a public debate.']}}];
{const all=[];AG.forEach((g,gi)=>['b','p','h'].forEach(t=>g.pr[t].forEach(pr=>[0,1].forEach(pl=>(pl?g.pl:g.sg).forEach((h,hi)=>(pl?g.plm:g.sgm).forEach(m=>all.push([h,m,pr,t,pl])))))));
 shuf(all).slice(0,2400).forEach(([h,m,pr,t,pl],i)=>add(`g-sva-${i+1}`,{d:'S',lv:i%3?'both':'sat',p:`${h} ${m} ______ ${pr}`,q:'SE',c:VC[t][pl],a:0,
  e:`주어의 핵심은 "${h}"(${pl?'복수':'단수'})입니다. 바로 앞의 "${m}"는 수식어이므로 동사의 수에 영향을 주지 않습니다. ${t==='p'?'과거':t==='h'?'현재완료':'현재'} → ${VC[t][pl][0]}.`}));}

/* ---------- 대명사 (S) ---------- */
const PS=[['The company','The companies'],['The city council','The council members'],['The museum','The museums'],['The school','The schools'],['The orchestra','The musicians'],['The university','The universities'],['The team','The players'],['The committee','The committee members'],['The library','The libraries'],['The hospital','The hospitals'],['The club','The club members'],['The bakery','The bakers']];
const PF=['announced that ______ new schedule would begin in January.','updated ______ website with information for visitors.','received an award for ______ work with local families.','will present ______ plans at a public meeting next week.','asked residents for feedback on ______ proposal.','thanked volunteers for supporting ______ programs.'];
{let k=0;PS.forEach(([s,p])=>PF.forEach(fr=>[0,1].forEach(pl=>add(`g-pron2-${++k}`,{d:'S',lv:'both',p:`${pl?p:s} ${fr}`,q:'SE',c:pl?['their','its','they\'re','there']:['its','their','it\'s','its\''],a:0,
 e:pl?`대명사가 가리키는 것은 "${p}"(복수) → their. they're = they are, there = 장소.`:`대명사가 가리키는 것은 "${s}"(단수 집단) → its. it's = it is, its'는 없는 형태.`}))));}

/* ---------- 목록 쉼표 / 콜론 (S) ---------- */
const LS=[['The farm stand sells','products',['tomatoes','sweet corn','fresh peaches','zucchini','green beans','honey','strawberries','pumpkins']],
 ['The art kit includes','supplies',['colored pencils','watercolor paints','three brushes','a sketchbook','charcoal sticks','an eraser','a ruler']],
 ['The hiking club recommends bringing','items',['a map','extra water','a rain jacket','sunscreen','a flashlight','trail snacks','a first-aid kit']],
 ['The museum\'s new exhibit features','kinds of objects',['ancient coins','medieval armor','handwritten letters','early photographs','carved masks','woven baskets']],
 ['The recipe calls for','ingredients',['flour','brown sugar','two eggs','melted butter','a pinch of salt','vanilla extract','baking soda']],
 ['The summer camp offers','activities',['swimming lessons','rock climbing','pottery classes','nature hikes','archery','theater workshops']],
 ['The science fair projects examined','topics',['plant growth','water quality','solar power','bird migration','soil erosion','sound waves']],
 ['The festival will include','attractions',['live music','a parade','food trucks','a fireworks show','craft booths','dance performances']],
 ['The new park has','features',['a splash pad','walking trails','a dog run','picnic tables','a skate park','a community garden']],
 ['The course covers','subjects',['ancient history','world geography','basic economics','public speaking','media literacy','research methods']]];
let _kLi;for(let i=0;i<1500;i++){if(i===500){_kLi=rnd;rnd=mk(44101)}const [intro,cat,items]=LS[i%LS.length],[a,b,c,d]=shuf(items).slice(0,4),v=i%2;
 if(v)add(`g-list-${i+1}`,{d:'S',lv:'both',p:`${intro} ${a}, ${b}, ______ and ${d}.`,q:'SE',c:[c+',',c,c+';',c+':'],a:0,e:'셋 이상을 나열할 때는 각 항목 뒤에 쉼표를 찍습니다: "A, B, C, and D." 세미콜론·콜론은 목록 항목 사이에 쓰지 않습니다.'});
 else add(`g-list-${i+1}`,{d:'S',lv:'both',p:`${intro} ${a}, ______ ${c}, and ${d}.`,q:'SE',c:[b+',',b,b+';',b+':'],a:0,e:'목록의 항목은 쉼표로 구분합니다: "A, B, C, and D." 빈칸 뒤에도 다음 항목이 이어지므로 쉼표가 필요합니다.'});}
if(_kLi)rnd=_kLi;let _kCo;for(let i=0;i<1200;i++){if(i===400){_kCo=rnd;rnd=mk(44102)}const [intro,cat,items]=LS[i%LS.length],[a,b,c]=shuf(items).slice(0,3),w=cat.split(' '),last=w.pop(),head=w.join(' ');
 add(`g-colon-${i+1}`,{d:'S',lv:i%2?'sat':'both',p:`${intro} three ${head?head+' ':''}______ ${a}, ${b}, and ${c}.`,q:'SE',c:[last+':',last+';',last+',',last],a:0,
  e:`앞부분("${intro} three ${cat}")은 완전한 독립절이고, 뒤에서 그 세 가지를 구체적으로 나열합니다 → 콜론. 세미콜론 뒤에는 독립절이 와야 하고, 쉼표나 무부호는 목록을 제대로 소개하지 못합니다.`});}

if(_kCo)rnd=_kCo;
/* ---------- 시제 조합 (S) ---------- */
const TS=['the Halden Museum','the city of Morrow','the Vesta Orchestra','the Corran Library','the Lindell Science Center','the town of Ashby','the Pellam Theater Company','Tarrow Hospital','the Quillon Botanical Garden','the Brenna Historical Society'];
const TV=[['open','opens','opened','opened','a new wing'],['launch','launches','launched','launched','a free tutoring program'],['host','hosts','hosted','hosted','an international conference'],['build','builds','built','built','a community garden'],['add','adds','added','added','evening hours'],['begin','begins','began','begun','a series of public lectures'],['hire','hires','hired','hired','a new director'],['win','wins','won','won','a national award'],['receive','receives','received','received','a large grant'],['publish','publishes','published','published','a history of its first century']];
const MON=['January','March','April','June','September','October','November'];
{const all=[];TS.forEach(s=>TV.forEach(v=>[0,1,2,3,4].forEach(k=>all.push([s,v,k]))));
 shuf(all).forEach(([s,[b,p3,pa,pp,o],k],i)=>{let p,c,e;
  if(k===0){const y=ri(1950,2019);p=`In ${y}, ${s} ______ ${o}.`;c=[pa,p3,'has '+pp,'will '+b];e=`"In ${y}"라는 과거 시점 → 단순과거 ${pa}.`}
  else if(k===1){p=`So far this year, ${s} ______ ${o}.`;c=['has '+pp,p3,'will '+b,'had '+pp];e='"So far this year"(올해 지금까지) → 현재완료 has '+pp+'.'}
  else if(k===2){p=`Next ${pick(MON)}, ${s} ______ ${o}.`;c=['will '+b,pa,'has '+pp,'had '+pp];e='"Next ~"(미래) → will '+b+'.'}
  else if(k===3){const y=ri(1960,2018);p=`By the time a new mayor took office in ${y}, ${s} ______ ${o}.`;c=['had '+pp,p3,'will '+b,'has '+pp];e=`새 시장이 취임한(과거) 시점보다 먼저 끝난 일 → 과거완료 had ${pp}.`}
  else{const y=ri(2031,2045);p=`By the end of ${y}, ${s} ______ ${o}.`;c=['will have '+pp,pa,'has '+pp,'had '+pp];e=`"By the end of ${y}"(미래 시점까지 완료) → 미래완료 will have ${pp}.`}
  add(`g-tense2-${i+1}`,{d:'S',lv:k>=3?'sat':'both',p,q:'SE',c,a:0,e})});}

/* ---------- 문장 경계 변형 / 등위접속사 / 세미콜론 연결어 (S, E) ---------- */
const B=window.RWBANK||{},P=B.P||[],TR=B.TR||{},KO=B.KO||{};
P.forEach(([a,b,r],i)=>{const w=a.split(' '),lw=w.pop(),head=w.join(' '),bw=b.split(' '),b1=bw.shift(),rest=bw.join(' ');
 if(i%2===1)add(`g-bound2-${i+1}`,{d:'S',lv:'both',p:`${head} ______ ${b}.`,q:'SE',c:[lw+';',lw+',',lw,lw+', and,'],a:0,e:'앞뒤 모두 독립절입니다. 두 독립절은 세미콜론으로 이을 수 있습니다. 쉼표만 쓰면 comma splice, 아무것도 없으면 run-on입니다.'});
 else add(`g-bound2-${i+1}`,{d:'S',lv:'both',p:`${head} ______ ${rest}.`,q:'SE',c:[`${lw}. ${cap(b1)}`,`${lw}, ${b1}`,`${lw} ${b1}`,`${lw}, and, ${b1}`],a:0,e:'앞뒤 모두 독립절이므로 마침표로 두 문장을 나눕니다. 쉼표만 쓰면 comma splice, 아무것도 없으면 run-on입니다.'});
 const cj={c:'but',r:'so',a:'and'}[r];
 if(cj)add(`g-conj-${i+1}`,{d:'S',lv:'sat',p:`${head} ______ ${b}.`,q:'SE',c:[`${lw}, ${cj}`,`${lw} ${cj}`,`${lw}; ${cj},`,`${lw}, ${cj},`],a:0,e:`두 독립절을 등위접속사(${cj})로 이을 때는 접속사 앞에 쉼표를 찍습니다: "…${lw}, ${cj} …". 접속사 뒤에는 쉼표를 찍지 않습니다.`});
 const right=pick(TR[r]),wrong=Object.keys(TR).filter(k=>k!==r).map(k=>pick(TR[k]));
 add(`g-trans2-${i+1}`,{d:'E',lv:'both',p:`${a}; ______ ${b}.`,q:'T',c:[right,...wrong],a:0,e:`두 절의 관계는 ${KO[r]}입니다 → ${right.replace(',','')}.`});});

/* ---------- 데이터 연결어 (E) ---------- */
const DT=[['Town','population','of'],['Company','annual revenue','of'],['School','enrollment','at'],['Park','number of visitors','to'],['Museum','attendance','at'],['Farm','apple harvest','at'],['Library','number of books borrowed','from'],['Airport','number of passengers','at']];
const DN=['Halden','Morrow','Vesta','Corran','Lindell','Ashby','Pellam','Tarrow','Quillon','Brenna','Ostrow','Kesh','Marlow','Aldren','Fenwick','Rosk'];
let _kDt;for(let i=0;i<3000;i++){if(i===900){_kDt=rnd;rnd=mk(44103)}const [T,m,pp]=DT[i%DT.length],[n1,n2]=shuf(DN).slice(0,2),A=`${n1} ${T}`,Bn=`${n2} ${T}`,p=ri(3,45),q=ri(3,45),y1=ri(2010,2016),y2=y1+ri(3,7),same=i%2===0,up1=rnd()<.5,up2=same?up1:!up1;
 const v=u=>u?'rose':'fell';
 const right=same?'Similarly,':'In contrast,',o=[right,same?'In contrast,':'Similarly,','For example,','As a result,'];
 add(`g-dtr-${i+1}`,{d:'E',lv:i%3===0?'sat':'both',p:`Between ${y1} and ${y2}, the ${m} ${pp} ${A} ${v(up1)} by ${p} percent. ______ the ${m} ${pp} ${Bn} ${v(up2)} by ${q} percent over the same period.`,q:'T',c:o,a:0,
  e:same?`두 대상이 같은 방향으로(${v(up1)}) 변했으므로 유사함을 나타내는 Similarly. 한쪽이 다른 쪽의 예나 결과가 아닙니다.`:`한쪽은 ${v(up1)}, 다른 쪽은 ${v(up2)} → 반대 방향이므로 대조의 In contrast.`});}

if(_kDt)rnd=_kDt;
/* ---------- 인물 노트 종합 (E) ---------- */
const BP=[['architect','designed the city\'s first public library','the library\'s open reading rooms became a model for libraries across the region'],
 ['engineer','built a bridge designed to withstand strong earthquakes','engineers still study the bridge\'s design today'],
 ['botanist','identified a drought-resistant variety of wheat','farmers in dry regions began planting the variety widely'],
 ['composer','wrote an opera based on local folk songs','the opera helped revive interest in the region\'s traditional music'],
 ['astronomer','discovered a previously unknown comet','the discovery improved scientists\' understanding of comet orbits'],
 ['physician','opened the region\'s first free health clinic','the clinic served more than 10,000 patients in its first decade'],
 ['photographer','documented daily life in remote mountain villages','the photographs are now held in the national archive'],
 ['inventor','patented an early solar-powered water pump','versions of the pump are still used on farms today'],
 ['novelist','published a novel about life in a fishing town','the novel was eventually translated into more than twenty languages'],
 ['mathematician','developed a new method for predicting tides','harbor officials relied on the method for decades'],
 ['chemist','created a dye that did not fade in sunlight','textile makers quickly adopted the dye'],
 ['marine biologist','mapped coral reefs in the Indian Ocean','the maps guided later efforts to protect the reefs']];
const BN=['Elena Varga','Tomasz Brenner','Adaeze Nwosu','Kaito Ishii','Lucía Herrera','Pavel Dobrev','Nia Thompson','Arjun Mehta','Sigrid Holm','Omar Haddad','Mei-Ling Chou','Rafael Duarte','Ingrid Solberg','Kofi Mensah','Ana Lima','Yusuf Demir'];
const BL=['Portugal','Ghana','Norway','Brazil','Japan','Turkey','Canada','India','Poland','Kenya','Chile','Vietnam'];
let _kBi;{const an=s=>(/^[aeiou]/.test(s)?'an ':'a ')+s;let k=0;
 for(let i=0;i<3000;i++){if(i===900){_kBi=rnd;rnd=mk(44104)}const nm=pick(BN),[pf,ac,im]=pick(BP),pl=pick(BL),y=ri(1850,1990),goal=i%3;
  const S={intro:`In ${y}, ${nm}, ${an(pf)} from ${pl}, ${ac}.`,when:`In ${y}, ${nm} ${ac}.`,who:`${nm} was ${an(pf)} from ${pl}.`,impact:`After ${nm} ${ac} in ${y}, ${im}.`,imp2:`${cap(im)}.`};
  const notes=`<ul><li>${nm} was ${an(pf)} from ${pl}.</li><li>In ${y}, ${nm} ${ac}.</li><li>${cap(im)}.</li></ul>`;
  let g,c,e;
  if(goal===0){g=`introduce ${nm} to an audience unfamiliar with ${nm}'s work`;c=[S.intro,S.when,S.who,S.imp2];e='처음 소개하려면 누구인지(직업·출신)와 무엇으로 알려졌는지(업적)를 함께 밝혀야 합니다. 둘 다 담은 보기는 하나뿐입니다.'}
  else if(goal===1){g=`emphasize the lasting impact of ${nm}'s work`;c=[S.impact,S.intro,S.when,S.who];e='"지속적인 영향"을 강조하려면 업적 이후에 일어난 결과(영향)가 들어가야 합니다.'}
  else{g=`identify ${nm}'s profession and country of origin`;c=[S.who,S.when,S.imp2,`${nm} ${ac}.`];e='목표는 직업과 출신 국가입니다. 그 두 가지를 담은 보기만 목표를 달성합니다.'}
  add(`g-bio-${++k}`,{d:'E',lv:goal===1?'sat':'both',p:`While researching a topic, a student has taken the following notes:${notes}`,q:`The student wants to ${g}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,c,a:0,e})}}

if(_kBi)rnd=_kBi;
/* ---------- 두 계열 선 그래프 (I) ---------- */
function lines2(xs,A,Bv,nA,nB,ymax,step,ylab){const W=380,H=260,L=48,Bt=48,T=14,R=16,pw=W-L-R,ph=H-T-Bt,y=v=>T+ph*(1-v/ymax),x=i=>L+pw*(i+.5)/xs.length;let s='';
 for(let v=0;v<=ymax;v+=step)s+=`<line class="gr" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 s+=`<polyline class="ln2" points="${A.map((v,i)=>x(i)+','+y(v)).join(' ')}"/><polyline class="ln" stroke-dasharray="6 4" points="${Bv.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>`;
 A.forEach((v,i)=>s+=`<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="3.5"/>`);Bv.forEach((v,i)=>s+=`<rect x="${x(i)-3.5}" y="${y(v)-3.5}" width="7" height="7" fill="#e5542a"/>`);
 xs.forEach((t,i)=>s+=`<text x="${x(i)}" y="${H-Bt+16}" text-anchor="middle">${t}</text>`);
 s+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}"/><text x="12" y="${T+ph/2}" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">${esc(ylab)}</text>`;
 s+=`<circle class="pt" cx="${L+10}" cy="${H-10}" r="4"/><text x="${L+20}" y="${H-6}">${esc(nA)}</text><rect x="${L+150}" y="${H-14}" width="8" height="8" fill="#e5542a"/><text x="${L+164}" y="${H-6}">${esc(nB)}</text>`;
 return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line graph. ${esc(nA)}: ${A.join(', ')}. ${esc(nB)}: ${Bv.join(', ')}.">${s}</svg>`}
const L2=[['the number of students enrolled in two after-school programs','Students','Art Club','Coding Club'],['the number of visitors to two city museums (in thousands)','Visitors (thousands)','History Museum','Science Museum'],['the number of electric cars registered in two towns (in hundreds)','Cars (hundreds)','Town A','Town B'],['the number of nesting pairs of two seabird species on an island','Nesting pairs','Puffins','Terns'],['the amount of electricity generated by two power sources in a region (in gigawatt-hours)','Electricity (GWh)','Wind','Coal']];
for(let i=0;i<1500;i++){if(i===400)rnd=mk(44105);const [what,yl,nA,nB]=L2[i%L2.length],y0=ri(2014,2019),xs=[0,1,2,3,4].map(k=>y0+k),st=pick([5,10]);
 let A=[ri(6,10)*st],Bv=[ri(1,4)*st];for(let k=1;k<5;k++){A.push(Math.max(st,A[k-1]+pick([-1,0,0,1])*st));Bv.push(Bv[k-1]+ri(1,3)*st)}
 if(Bv[4]<=A[4]||Bv[0]>=A[0])continue;let cross=-1;for(let k=1;k<5;k++)if(Bv[k]>A[k]&&Bv[k-1]<=A[k-1]){cross=k;break}if(cross<0)continue;
 const mx=Math.max(...A,...Bv)+st,gs=mx/(st*2)<=8?st*2:st*4,ymax=Math.ceil(mx/gs)*gs,fig=lines2(xs,A,Bv,nA,nB,ymax,gs,yl),sw=rnd()<.5;
 add(`g-trend2-${i+1}`,{d:'I',lv:i%2?'sat':'both',p:`The graph shows ${what} from ${xs[0]} to ${xs[4]}.${fig}A student claims that although ${nA} had higher values than ${nB} in ${xs[0]}, ${nB} had higher values than ${nA} by ${xs[4]}.`,q:'Which choice most effectively uses data from the graph to support the student\'s claim?',
  c:[`In ${xs[0]}, ${nA} was at ${A[0]} and ${nB} at ${Bv[0]}, but in ${xs[4]}, ${nB} was at ${Bv[4]} while ${nA} was at ${A[4]}.`,`${nB} increased every year from ${xs[0]} to ${xs[4]}.`,`In ${xs[4]}, ${nB} was at ${Bv[4]}.`,`In ${xs[0]}, ${nA} was at ${A[0]}, higher than ${nB}'s ${Bv[0]}.`],a:0,
  e:`주장은 두 시점의 비교입니다: ① ${xs[0]}에는 ${nA} > ${nB}, ② ${xs[4]}에는 ${nB} > ${nA}. 두 시점의 두 값을 모두 제시한 보기만 주장을 뒷받침합니다.`});}

window.QX=(window.QX||[]).concat(out);
})();
