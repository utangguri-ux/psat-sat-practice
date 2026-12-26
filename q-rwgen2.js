/* Reading & Writing — 새 유형 템플릿 2: 막대·선 그래프 근거, 연구 노트 종합, 시제, 수식어 위치, 동격 구두점, 소유격, 문맥 어휘.
   문장 은행은 직접 쓴 것이고, 정답은 규칙으로 정해집니다. ID는 고정입니다. */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(77031);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const out=[];const add=(id,o)=>out.push(Object.assign({id,s:'rw'},o));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- SVG 그래프 ---------- */
function bars(cats,vals,ymax,step,ylab,sfx){const W=380,H=250,L=48,B=34,T=14,R=8,pw=W-L-R,ph=H-T-B,y=v=>T+ph*(1-v/ymax),bw=pw/cats.length;let s='';
 for(let v=0;v<=ymax;v+=step)s+=`<line class="gr" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}${sfx||''}</text>`;
 cats.forEach((c,i)=>{const x=L+i*bw+bw*.2,w=bw*.6;s+=`<rect class="bar" x="${x}" y="${y(vals[i])}" width="${w}" height="${ph-(y(vals[i])-T)}"/><text x="${x+w/2}" y="${y(vals[i])-4}" text-anchor="middle" class="vl">${vals[i]}${sfx||''}</text><text x="${x+w/2}" y="${H-B+16}" text-anchor="middle">${esc(c)}</text>`});
 s+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}"/><text x="12" y="${T+ph/2}" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">${esc(ylab)}</text>`;
 return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar graph: ${esc(cats.map((c,i)=>c+' '+vals[i]+(sfx||'')).join(', '))}">${s}</svg>`}
function lines(xs,vals,ymax,step,ylab){const W=380,H=250,L=48,B=34,T=14,R=16,pw=W-L-R,ph=H-T-B,y=v=>T+ph*(1-v/ymax),x=i=>L+pw*(i+.5)/xs.length;let s='';
 for(let v=0;v<=ymax;v+=step)s+=`<line class="gr" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 s+=`<polyline class="ln2" points="${vals.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>`;
 vals.forEach((v,i)=>s+=`<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="4"/><text x="${x(i)}" y="${y(v)-9}" text-anchor="middle" class="vl">${v}</text><text x="${x(i)}" y="${H-B+16}" text-anchor="middle">${xs[i]}</text>`);
 s+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}"/><text x="12" y="${T+ph/2}" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">${esc(ylab)}</text>`;
 return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line graph: ${esc(xs.map((c,i)=>c+' '+vals[i]).join(', '))}">${s}</svg>`}

/* ---------- 막대그래프 근거 (I) ---------- */
const BC=[
 {intro:'A student surveyed students at a high school about their favorite free-time activity.',cats:['Reading','Sports','Music','Gaming','Art'],who:'students'},
 {intro:'A city surveyed commuters about the main way they travel to work.',cats:['Car','Bus','Train','Bicycle','Walking'],who:'commuters'},
 {intro:'A library asked patrons to name their favorite book genre.',cats:['Mystery','Fantasy','History','Science','Poetry'],who:'patrons'},
 {intro:'A grocery store asked shoppers to name their favorite fruit.',cats:['Apples','Bananas','Grapes','Oranges','Mangoes'],who:'shoppers'},
 {intro:'A town survey asked households which kind of pet they own most.',cats:['Dogs','Cats','Fish','Birds','Rabbits'],who:'households'},
 {intro:'A museum asked visitors which exhibit they enjoyed most.',cats:['Dinosaurs','Space','Oceans','Ancient Egypt','Robots'],who:'visitors'}];
let _kB;for(let i=0;i<1500;i++){if(i===48){_kB=rnd;rnd=mk(770404)}if(i===96)rnd=mk(770414);if(i===144)rnd=mk(770424);if(i===400)rnd=mk(770434);const b=BC[i%BC.length],cats=shuf(b.cats).slice(0,4);let v;
 do{v=[0,0,0].map(()=>2*ri(3,20));v.push(100-v[0]-v[1]-v[2])}while(new Set(v).size<4||v[3]<6||v[3]>50);
 const fig=bars(cats,v,Math.ceil(Math.max(...v)/10)*10,10,'Percent','%'),pc=j=>`${v[j]}%`;
 const top=v.indexOf(Math.max(...v)),low=v.indexOf(Math.min(...v)),oth=[0,1,2,3].filter(j=>j!==top);
 if(i%2===0){const [a,c]=oth;const hi=v[a]>v[c]?[a,c]:[c,a];
  add(`g-bar-${i+1}`,{d:'I',lv:'both',p:`${b.intro}${fig}A researcher claims that ${cats[top]} was the most common response among the ${b.who} surveyed.`,q:'Which choice most effectively uses data from the graph to support the claim?',
   c:[`${cats[top]} accounted for ${pc(top)} of responses, more than ${list(oth.map(j=>`${cats[j]} (${pc(j)})`))}.`,`${cats[low]} was the least common response, at ${pc(low)}.`,`${cats[a]} accounted for ${pc(a)} of responses.`,`${cats[hi[0]]} received a larger share of responses than ${cats[hi[1]]} did.`],a:0,
   e:`"가장 많다"를 뒷받침하려면 ${cats[top]}의 값을 나머지 모든 항목과 비교해야 합니다. 나머지 보기는 그래프와 맞는 사실이지만 ${cats[top]}가 1위라는 것을 보여 주지 못합니다.`});
 }else{let x=-1,y=-1;for(const p of shuf([0,1,2,3]))for(const q of [0,1,2,3])if(p!==q&&x<0&&v[p]>2*v[q]){x=p;y=q}
  if(x<0)continue;const rest=[0,1,2,3].filter(j=>j!==x&&j!==y);
  add(`g-bar-${i+1}`,{d:'I',lv:'sat',p:`${b.intro}${fig}A researcher claims that ${cats[x]} was chosen more than twice as often as ${cats[y]}.`,q:'Which choice most effectively uses data from the graph to support the claim?',
   c:[`${cats[x]} accounted for ${pc(x)} of responses, while ${cats[y]} accounted for only ${pc(y)}.`,`${cats[x]} accounted for ${pc(x)} of responses.`,`${cats[rest[0]]} and ${cats[rest[1]]} together accounted for ${v[rest[0]]+v[rest[1]]}% of responses.`,`${cats[y]} accounted for a smaller share of responses than ${cats[x]} did.`],a:0,
   e:`"두 배 이상"을 보이려면 두 값이 모두 필요합니다: ${pc(x)} > 2 × ${pc(y)} = ${2*v[y]}%. 한쪽 값만 있거나 "더 적다"만 말하는 보기는 두 배 이상이라는 것을 입증하지 못합니다.`});
 }}

if(_kB)rnd=_kB;
/* ---------- 선 그래프 추세 (I) ---------- */
const LC=[
 {intro:'A park service tracked the number of visitors to a state park.',ylab:'Visitors (thousands)',what:'the number of visitors (in thousands)'},
 {intro:'A city tracked the number of electric buses in its fleet.',ylab:'Electric buses',what:'the number of electric buses'},
 {intro:'Researchers counted the nesting pairs of a seabird species on an island.',ylab:'Nesting pairs',what:'the number of nesting pairs'},
 {intro:'A school recorded the number of students enrolled in its robotics club.',ylab:'Club members',what:'the number of club members'},
 {intro:'A farm recorded its annual honey production.',ylab:'Honey (kilograms)',what:'honey production (in kilograms)'},
 {intro:'A town tracked the number of local businesses offering online ordering.',ylab:'Businesses',what:'the number of businesses'}];
let _kL;for(let i=0;i<1500;i++){if(i===48){_kL=rnd;rnd=mk(770505)}if(i===96)rnd=mk(770515);if(i===144)rnd=mk(770525);if(i===400)rnd=mk(770535);const l=LC[i%LC.length],y0=pick([2015,2016,2017,2018]),xs=[0,1,2,3,4].map(k=>y0+k),st=pick([5,10]);let v=[ri(2,6)*st];
 const kind=i%2?'peak':'rise',pk=ri(2,3);
 for(let k=1;k<5;k++)v.push(kind==='rise'||k<=pk?v[k-1]+ri(1,3)*st:v[k-1]-ri(1,3)*st);if(Math.min(...v)<st)continue;
 const mx=Math.max(...v)+st,gs=mx/(st*2)<=8?st*2:st*4,ymax=Math.ceil(mx/gs)*gs,fig=lines(xs,v,ymax,gs,l.ylab),Y=k=>xs[k];
 if(kind==='rise'){add(`g-trend-${i+1}`,{d:'I',lv:'both',p:`${l.intro}${fig}A student claims that ${l.what} increased every year from ${Y(0)} to ${Y(4)}.`,q:'Which choice most effectively uses data from the graph to support the student\'s claim?',
   c:[`It rose each year, from ${v[0]} in ${Y(0)} to ${v[1]}, ${v[2]}, ${v[3]}, and finally ${v[4]} in ${Y(4)}.`,`It was ${v[0]} in ${Y(0)} and ${v[4]} in ${Y(4)}.`,`It was higher in ${Y(3)} than in ${Y(2)}.`,`It reached its highest value, ${v[4]}, in ${Y(4)}.`],a:0,
   e:'"매년 증가"를 보이려면 모든 해의 값이 이전 해보다 커졌음을 보여야 합니다. 처음과 끝 값만 있으면 중간에 줄었을 가능성을 배제하지 못하고, 한 구간만 말하는 보기도 부족합니다.'});
 }else{add(`g-trend-${i+1}`,{d:'I',lv:'sat',p:`${l.intro}${fig}A student claims that ${l.what} rose until ${Y(pk)} and then declined through ${Y(4)}.`,q:'Which choice most effectively uses data from the graph to support the student\'s claim?',
   c:[`It climbed from ${v[0]} in ${Y(0)} to a high of ${v[pk]} in ${Y(pk)}, then fell each year to ${v[4]} in ${Y(4)}.`,`It reached its highest value, ${v[pk]}, in ${Y(pk)}.`,`It fell from ${v[pk]} in ${Y(pk)} to ${v[4]} in ${Y(4)}.`,`It was ${v[0]} in ${Y(0)} and ${v[4]} in ${Y(4)}.`],a:0,
   e:'주장은 두 부분입니다: ① ' + Y(pk) + '까지 증가 ② 그 뒤 감소. 두 부분을 모두 보여 주는 보기만 주장을 뒷받침합니다. 최고점만, 또는 감소만 말하는 보기는 절반만 보여 줍니다.'});
 }}

if(_kL)rnd=_kL;
/* ---------- 연구 노트 종합 (E) ---------- */
const RS=[
['Lina Haddad','an ecologist','city parks with more native plants attract more bird species','counted bird species in 40 city parks over two years','parks with more native plants hosted significantly more bird species'],
['Tomás Rivera','a psychologist','short breaks help students stay focused during long study sessions','had 120 students complete a two-hour reading task, with or without five-minute breaks','students who took breaks answered more comprehension questions correctly'],
['Aisha Bello','a marine biologist','coral recovers faster when nearby fish populations are protected','compared reefs inside and outside a protected marine area for six years','reefs inside the protected area regained coral cover about twice as fast'],
['Kenji Mori','an economist','free public transit increases downtown shopping','compared store sales before and after a city made its buses free','downtown sales rose about 8 percent in the year after buses became free'],
['Priya Nair','a linguist','children who grow up speaking two languages switch between tasks more easily','gave a task-switching test to 300 children, half of whom spoke two languages at home','bilingual children switched tasks slightly faster on average'],
['Samuel Osei','an agricultural scientist','planting clover between rows of corn reduces the need for fertilizer','grew corn with and without clover on 60 test plots','plots with clover produced similar harvests with 30 percent less fertilizer'],
['Elena Petrova','an astronomer','a distant star\'s brightness changes on a regular cycle','measured the star\'s brightness every clear night for three years','the star dims and brightens on a cycle of about 41 days'],
['Marcus Lee','a sociologist','people who volunteer regularly report greater life satisfaction','surveyed 2,000 adults about their volunteering and well-being','regular volunteers reported higher life satisfaction scores'],
['Hana Kim','a materials engineer','a coating made from seaweed can keep fruit fresh longer','stored coated strawberries alongside uncoated ones','coated strawberries stayed fresh about four days longer'],
['Diego Fernández','an archaeologist','an ancient settlement traded with distant coastal communities','analyzed the chemical makeup of shells found at the settlement','many of the shells came from coastlines more than 300 kilometers away'],
['Grace Adeyemi','a neuroscientist','sleep helps people remember new vocabulary','taught 80 adults new words and tested them after either a night of sleep or a day awake','participants who slept remembered more of the words'],
['Owen Clarke','a zoologist','foxes living in cities are bolder than foxes living in rural areas','placed unfamiliar objects near food in city and rural areas and timed how quickly foxes approached','city foxes approached the objects much more quickly'],
['Mei Lin','a climate scientist','white roofs lower indoor temperatures','measured indoor temperatures in 50 homes, half of which had white-painted roofs','homes with white roofs were about 2°C cooler on hot afternoons'],
['Rafael Costa','a historian','a nineteenth-century newspaper was read mostly by working-class people','studied the newspaper\'s subscription records and letters to the editor','most subscribers listed occupations such as factory worker or dockhand'],
['Sara Lindqvist','a nutrition scientist','eating breakfast affects students\' scores on morning quizzes','tracked the breakfast habits and morning quiz scores of 400 students','students who ate breakfast scored slightly higher on morning quizzes'],
['Ahmed Karimi','a botanist','bean plants grow differently when exposed to recorded music','grew bean plants in two identical rooms, one with music and one silent','there was no meaningful difference in the plants\' growth'],
['Julia Santos','an urban planner','wider sidewalks increase the number of pedestrians on a street','counted pedestrians on several streets before and after their sidewalks were widened','pedestrian counts rose by about 25 percent on the widened streets'],
['Noah Becker','a chemist','a new catalyst could make hydrogen fuel more cheaply','tested the catalyst in hundreds of laboratory reactions','the catalyst cut the energy needed to produce hydrogen by about one-fifth'],
['Fatima Zahra','an education researcher','reading aloud to classmates improves reading fluency','had 90 fourth graders read aloud to classmates every week for a semester','the students\' reading speed and accuracy improved more than those of a comparison group'],
['Liam O\'Brien','a geologist','swelling of the ground near a volcano can signal an upcoming eruption','measured the ground\'s height near the volcano with GPS for ten years','the ground swelled noticeably in the months before each of the volcano\'s three eruptions'],
['Yuki Tanabe','an entomologist','streetlights reduce the number of moths that visit flowers at night','compared flowers growing near lit and unlit roads','flowers near streetlights received far fewer visits from moths'],
['Chloé Dubois','an art historian','a well-known painter reused old canvases','examined dozens of the painter\'s works with X-ray imaging','several of the paintings had earlier images hidden beneath them'],
['Isaac Mensah','a computer scientist','a phone app could detect potholes from the vibrations of moving cars','collected vibration data from phones in 200 cars','the app identified about 90 percent of the potholes later confirmed by city workers'],
['Ana Morales','a psychologist','people are more generous after spending time in nature','had participants walk either through a park or along a busy street and then offered them a chance to donate to charity','participants who walked through the park donated more on average'],
['Rosa Delgado','a marine ecologist','sea otters help kelp forests grow','compared kelp forests with and without sea otters along the coast','kelp forests with otters had far fewer sea urchins and much denser kelp'],
['Daniel Cho','an acoustics engineer','sound-absorbing wall panels can reduce noise in school cafeterias','installed the panels in six cafeterias and measured sound levels before and after','average noise levels dropped by about 30 percent'],
['Nadia Popescu','a sleep researcher','screen use before bed delays sleep in teenagers','asked 250 teenagers to record their screen use and bedtimes for a month','teenagers who used screens in the hour before bed fell asleep about 30 minutes later on average'],
['Kwame Asante','an ornithologist','birds in cities sing at a higher pitch than birds in quiet forests','recorded the songs of one bird species in cities and in forests','city birds sang at noticeably higher pitches'],
['Laura Bianchi','a food scientist','adding mushrooms to ground beef can reduce salt without affecting taste','served burgers with and without mushrooms to 100 taste testers','testers rated the lower-salt mushroom burgers just as highly'],
['Tariq Hassan','a civil engineer','a new type of concrete can repair its own cracks','added limestone-producing bacteria to concrete samples and then cracked them','many of the cracks sealed themselves within a few weeks'],
['Emily Novak','an anthropologist','people in a fishing village share food more often during poor fishing seasons','recorded food sharing in the village for two years','food sharing increased sharply during seasons with small catches'],
['Hiro Sato','a physicist','a thin coating can keep solar panels cleaner','tested coated and uncoated panels outdoors for a year','coated panels collected less dust and produced about 6 percent more electricity'],
['Amara Obi','a public health researcher','text-message reminders help patients take their medicine on time','sent daily reminders to half of a group of 500 patients','patients who received reminders missed fewer doses'],
['Lucas Moreau','a historian','a medieval town\'s wealth came mainly from wool','examined the town\'s tax and trade records','wool made up most of the goods that the town exported'],
['Sofia Ruiz','a primatologist','young chimpanzees learn to use tools by watching their mothers','filmed young chimpanzees in the wild for five years','young chimpanzees whose mothers used tools often began using tools earlier'],
['Ben Carter','a transportation researcher','lower speed limits reduce serious crashes in neighborhoods','compared crash records before and after a city lowered its speed limits','serious crashes fell by about a quarter'],
['Ingrid Larsen','a glaciologist','a glacier in Norway is melting faster than in the past','compared satellite images of the glacier taken over 40 years','the glacier lost ice more than twice as fast in the most recent decade as in earlier decades'],
['Javier Ortega','a music educator','taking music lessons is linked to higher math scores','compared the math scores of students who did and did not take music lessons','students who took music lessons scored slightly higher, though the difference was small'],
['Mina Rahimi','a plant biologist','plants can warn nearby plants of insect attacks','exposed tomato plants to air from plants being eaten by caterpillars','the exposed plants began producing their own insect-repelling chemicals'],
['Peter Walsh','an economist','a four-day workweek affects employee productivity','tracked productivity at 30 companies that switched to a four-day workweek','most of the companies reported that productivity stayed the same or improved']
];
const RG=[['aim','present the aim of the study','연구의 목적(무엇을 알아내려 했는가)'],['method','describe how the study was conducted','연구 방법(어떻게 했는가)'],['find','present the study\'s results','연구 결과(무엇을 발견했는가)']];
RS.forEach(([n,f,qq,m,r],i)=>{const S={aim:`${n}, ${f}, set out to learn whether ${qq}.`,method:`To answer the research question, ${n} ${m}.`,find:`${n}'s study showed that ${r}.`,intro:`${n} is ${f}.`};
 const notes=`<ul><li>${n} is ${f}.</li><li>${n} wanted to know whether ${qq}.</li><li>To find out, ${n} ${m}.</li><li>${n} found that ${r}.</li></ul>`;
 RG.forEach(([k,goal,ko],j)=>add(`g-study-${i*3+j+1}`,{d:'E',lv:j===1?'sat':'both',p:`While researching a topic, a student has taken the following notes:${notes}`,q:`The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[S[k],...['aim','method','find','intro'].filter(x=>x!==k).map(x=>S[x])],a:0,e:`목표는 ${ko}를 밝히는 것입니다. 정답만 그 내용을 담고 있고, 나머지 보기는 연구자 소개·방법·결과 중 다른 정보를 전합니다.`}))});

/* ---------- 시제 (S) ---------- */
const VT=[
['In 1969, astronauts ______ on the Moon for the first time.','landed','land','have landed','will land','"In 1969"라는 과거 시점이 있으므로 단순과거 landed.'],
['Since 2015, the city ______ more than 10,000 trees.','has planted','plants','will plant','had planted','"Since 2015"(과거부터 지금까지) → 현재완료 has planted.'],
['By the time the firefighters arrived, the fire ______ to the second floor.','had spread','spreads','has spread','will spread','소방관이 도착한(과거) 시점 이전에 이미 끝난 일 → 과거완료 had spread.'],
['The festival is one of the region\'s biggest events. Every summer, it ______ thousands of visitors to the small town.','attracts','attracted','had attracted','will have attracted','현재 시제 문맥(is) + "Every summer" 반복되는 일 → 현재 attracts.'],
['Next spring, the museum ______ a new exhibit on ancient Egypt.','will open','opened','has opened','had opened','"Next spring" 미래 → will open.'],
['When the bell finally rang, the students ______ their tests for nearly an hour.','had been working on','are working on','work on','will work on','종이 울린(과거) 시점까지 계속된 일 → 과거완료진행 had been working on.'],
['Last year, the team ______ the championship for the third time in a row.','won','wins','will win','has been winning','"Last year" 과거 → won.'],
['The author ______ five novels so far, and she is working on a sixth.','has written','wrote','had written','will write','"so far"(지금까지) → 현재완료 has written.'],
['Right now, the orchestra ______ for its spring concert.','is rehearsing','rehearsed','had rehearsed','will have rehearsed','"Right now" → 현재진행 is rehearsing.'],
['In the 1800s, most people in the region ______ as farmers.','worked','work','have worked','will work','"In the 1800s" 과거 → worked.'],
['By 2035, the company ______ all of its gas-powered vehicles with electric ones.','will have replaced','replaced','has replaced','had replaced','"By 2035"(미래 시점까지 완료) → 미래완료 will have replaced.'],
['Ever since the new bridge opened, traffic downtown ______ much lighter.','has been','was','had been','will be','"Ever since"(그때부터 지금까지) → 현재완료 has been.'],
['Yesterday, while I ______ dinner, the power suddenly went out.','was cooking','am cooking','will cook','have cooked','과거(went out)에 진행 중이던 동작 → 과거진행 was cooking.'],
['The ancient Romans ______ roads that are still used today.','built','build','will build','are building','고대 로마인의 행동은 과거 → built.'],
['The bakery opens at 7:00 a.m. Each morning, the baker ______ at 4:00 a.m. to prepare the day\'s bread.','wakes up','woke up','had woken up','will have woken up','현재 시제 문맥(opens) + 매일 반복 → 현재 wakes up.'],
['Over the past decade, the number of electric cars on the road ______ dramatically.','has increased','increases','will increase','had increased','"Over the past decade"(지금까지의 기간) → 현재완료 has increased.'],
['Archaeologists discovered the tomb in 1922; it ______ hidden for more than 3,000 years.','had remained','remains','will remain','is remaining','발견(1922년, 과거) 이전까지 계속된 상태 → 과거완료 had remained.'],
['If it rains tomorrow, the game ______ until Sunday.','will be postponed','was postponed','had been postponed','has been postponed','"tomorrow" 조건 → 주절은 미래 will be postponed.'],
['The library ______ closed since the flood damaged its basement last month.','has been','is','was','will be','"since + 과거 사건" → 현재완료 has been.'],
['Two years ago, the town ______ a new recycling program.','launched','launches','has launched','will launch','"Two years ago" 과거 → launched. (ago는 현재완료와 함께 쓰지 않습니다)'],
['By the end of next week, the workers ______ the new roof.','will have finished','finished','have finished','had finished','"By the end of next week"(미래 시점까지 완료) → will have finished.'],
['At this moment, scientists at the research station ______ samples of Antarctic ice.','are analyzing','analyzed','had analyzed','will have analyzed','"At this moment" → 현재진행 are analyzing.'],
['When the climbers finally reached the summit, they ______ for eleven hours.','had been climbing','are climbing','climb','will climb','정상에 도착한(과거) 시점까지 계속된 동작 → had been climbing.'],
['Since its founding in 1891, the university ______ more than 200,000 students.','has educated','educates','educated','will educate','"Since its founding" → 현재완료 has educated.'],
['The comet last passed near Earth in 1986, and astronomers expect that it ______ again in 2061.','will return','returned','has returned','had returned','"expect" + 2061(미래) → will return.'],
['Before the invention of the telephone, people ______ mainly on letters to communicate over long distances.','relied','rely','will rely','are relying','전화 발명 이전(과거) → relied.'],
['Scientists ______ the new species last month after years of searching.','identified','identify','have been identifying','will identify','"last month" 과거 → identified.'],
['Currently, the factory ______ about 500 cars per day.','produces','produced','had produced','will have produced','"Currently" → 현재 produces.'],
['In 1492, Columbus ______ across the Atlantic Ocean.','sailed','sails','has sailed','will sail','"In 1492" 과거 → sailed.'],
['Since the new manager arrived, the store\'s sales ______ steadily.','have risen','rose','had risen','will rise','"Since + 과거 사건"(그때부터 지금까지) → 현재완료 have risen.'],
['By the time the concert began, the crowd ______ for three hours.','had been waiting','is waiting','waits','will wait','공연이 시작된(과거) 시점까지 계속된 동작 → had been waiting.'],
['Tomorrow, the students ______ their science projects to the judges.','will present','presented','have presented','had presented','"Tomorrow" → 미래 will present.'],
['When the earthquake struck, most residents ______ asleep.','were','are','will be','have been','지진이 일어난(과거) 때의 상태 → were.'],
['By next June, the bridge ______ for exactly one hundred years.','will have stood','stood','has stood','had stood','"By next June"(미래 시점까지 지속) → 미래완료 will have stood.'],
['For the past three years, the club ______ a charity race every spring.','has organized','organizes','will organize','had organized','"For the past three years"(지금까지) → 현재완료 has organized.'],
['Dinosaurs ______ out about 66 million years ago.','died','die','have died','will die','"about 66 million years ago" 과거 → died.'],
['The researchers expect that the results ______ next month.','will be published','were published','had been published','have been published','"next month" → 미래 will be published.'],
['Every year since 2010, the school ______ a science fair in May.','has held','holds','held','will hold','"Every year since 2010"(지금까지 반복) → 현재완료 has held.']
];
VT.forEach(([s,r,w1,w2,w3,e],i)=>add(`g-tense-${i+1}`,{d:'S',lv:'both',p:s,q:'SE',c:[r,w1,w2,w3],a:0,e}));

/* ---------- 수식어 위치(dangling modifier) (S) ---------- */
const DM=[
['Hoping to catch the early train,','Mateo left his apartment before sunrise.','the apartment was left by Mateo before sunrise.','the early train was what Mateo hoped to catch.','sunrise had not yet come when Mateo left.','Mateo'],
['Built in the twelfth century,','the cathedral attracts thousands of visitors each year.','thousands of visitors are attracted to the cathedral each year.','visitors come to see the cathedral by the thousands each year.','many tourists visit the cathedral each year.','the cathedral'],
['After studying the data for months,','the researchers concluded that the treatment was effective.','the treatment was found to be effective by the researchers.','the conclusion was that the treatment was effective.','it was clear to the researchers that the treatment worked.','the researchers'],
['Known for its sweet flavor,','the mango is one of the most popular fruits in the world.','many people around the world enjoy the mango.','people consider the mango one of the most popular fruits.','the world enjoys mangoes more than most fruits.','the mango'],
['Exhausted from the long hike,','the campers fell asleep as soon as they reached their tents.','sleep came quickly to the campers.','the tents were a welcome sight to the campers.','the campsite was quiet by nine o\'clock.','the campers'],
['Using a powerful telescope,','the astronomer spotted a faint new comet.','a faint new comet was spotted by the astronomer.','the faint new comet appeared to the astronomer.','a discovery of a faint new comet was made.','the astronomer'],
['Founded in 1851,','the newspaper is one of the oldest in the country.','many readers consider the newspaper one of the oldest.','the country has few newspapers older than this one.','readers have enjoyed the newspaper for generations.','the newspaper'],
['Raised on a farm in Iowa,','the novelist often writes about rural life.','rural life is a frequent subject in the novelist\'s books.','farm life appears often in the novelist\'s writing.','readers often notice the rural settings of the novelist\'s books.','the novelist'],
['Determined to finish the race,','the runner kept going despite an injured ankle.','an injured ankle did not stop the runner.','the race was finished by the runner despite an injury.','the finish line seemed far away to the runner.','the runner'],
['Covered in thick fur,','the arctic fox can survive temperatures far below freezing.','temperatures far below freezing can be survived by the arctic fox.','extreme cold does not harm the arctic fox.','the tundra is home to the arctic fox.','the arctic fox'],
['Having won the election,','the new mayor thanked the volunteers who had worked on the campaign.','the volunteers who had worked on the campaign were thanked by the new mayor.','a speech was given by the new mayor.','the campaign volunteers cheered for the new mayor.','the new mayor'],
['Written in just six weeks,','the short novel became an instant bestseller.','readers made the short novel an instant bestseller.','the author was surprised by the novel\'s success.','sales of the short novel were enormous.','the short novel'],
['Walking through the old neighborhood,','Priya noticed that many of the shops had closed.','many of the shops had closed, as Priya noticed.','the closed shops surprised Priya.','it was clear to Priya that many shops had closed.','Priya'],
['Made from recycled plastic,','the jacket is both warm and lightweight.','customers find the jacket warm and lightweight.','warmth and light weight are the jacket\'s main features.','the company sells a warm, lightweight jacket.','the jacket'],
['Trained to detect certain smells,','the dogs helped researchers identify samples from sick patients.','researchers used the dogs to identify samples from sick patients.','samples from sick patients were identified by the dogs.','the identification of samples was done by the dogs.','the dogs'],
['Painted in bright colors,','the houses along the harbor are a favorite subject for photographers.','photographers love to take pictures of the houses along the harbor.','the harbor is lined with houses that photographers love.','many photographs show the houses along the harbor.','the houses'],
['While researching family history,','Lena discovered that her great-grandfather had been a sailor.','a surprising fact about Lena\'s great-grandfather was discovered.','Lena\'s great-grandfather turned out to have been a sailor.','it turned out that Lena\'s great-grandfather had been a sailor.','Lena'],
['Originally designed as a train station,','the building now houses an art museum.','an art museum now occupies the building.','visitors now come to the building to see art.','the city converted the building into an art museum.','the building'],
['Unable to find the key,','the twins climbed in through an open window.','an open window let the twins inside.','the house was entered through an open window.','the open window was the twins\' only way in.','the twins'],
['Rising more than 8,000 meters above sea level,','Mount Everest attracts climbers from around the world.','climbers from around the world are drawn to Mount Everest.','many climbers dream of reaching the top of Mount Everest.','the Himalayas include Mount Everest and several other giant peaks.','Mount Everest'],
['Eager to start the experiment,','the students arrived at the lab an hour early.','the lab was opened an hour early for the students.','an hour early was when the students arrived at the lab.','the experiment began an hour early.','the students'],
['Grown in the cool highlands,','the coffee has a bright, fruity flavor.','farmers produce coffee with a bright, fruity flavor.','many people praise the coffee\'s bright, fruity flavor.','a bright, fruity flavor is what makes the coffee famous.','the coffee'],
['Hidden beneath the floorboards,','the letters had remained unread for nearly a century.','nobody had read the letters for nearly a century.','a century passed before anyone read the letters.','the family never knew about the letters.','the letters'],
['Determined to improve her score,','Keisha studied for an hour every evening.','an hour every evening was spent studying by Keisha.','studying every evening helped Keisha.','Keisha\'s score improved after an hour of study each evening.','Keisha'],
['Carved from a single block of marble,','the statue weighs more than six tons.','sculptors needed years to finish the statue.','more than six tons is the weight of the statue.','visitors are amazed by the statue\'s size.','the statue'],
['Having practiced for months,','the choir gave a flawless performance.','the performance by the choir was flawless.','a flawless performance was given by the choir.','the audience enjoyed the choir\'s flawless performance.','the choir'],
['Native to the rainforests of South America,','the poison dart frog has brightly colored skin.','brightly colored skin covers the poison dart frog.','many visitors are surprised by the poison dart frog\'s colors.','scientists study the poison dart frog\'s bright colors.','the poison dart frog'],
['Looking out the airplane window,','Omar could see the coastline far below.','the coastline could be seen far below by Omar.','the coastline appeared far below.','the view of the coastline amazed Omar.','Omar'],
['First performed in 1913,','the ballet shocked many members of its original audience.','many members of the original audience were shocked by the ballet.','the original audience was shocked by the ballet.','critics wrote harshly about the ballet.','the ballet'],
['Worried about the approaching storm,','the farmers moved their animals into the barn.','the animals were moved into the barn by the farmers.','the barn was where the farmers moved their animals.','the storm caused the farmers to move their animals.','the farmers']
];
DM.forEach(([lead,r,w1,w2,w3,who],i)=>add(`g-mod-${i+1}`,{d:'S',lv:i%2?'sat':'both',p:`${lead} ______`,q:'SE',c:[r,w1,w2,w3],a:0,
 e:`앞의 수식어구 "${lead.slice(0,-1)}"의 행위자/대상은 ${who}입니다. 쉼표 바로 뒤에 수식받는 대상(${who})이 주어로 와야 합니다. 나머지 보기는 다른 말이 주어 자리에 와서 수식어가 엉뚱한 대상을 꾸미게 됩니다.`}));

/* ---------- 동격 삽입구 구두점 (S) ---------- */
const AP=[
['Marie Curie','a Polish-born physicist and chemist','was the first person to win Nobel Prizes in two different sciences.'],
['The axolotl','a salamander native to Mexico','can regrow lost limbs.'],
['Jupiter','the largest planet in our solar system','has dozens of known moons.'],
['The Great Barrier Reef','the world\'s largest coral reef system','lies off the northeastern coast of Australia.'],
['Frida Kahlo','a Mexican painter','is known for her vivid self-portraits.'],
['The platypus','an egg-laying mammal from Australia','has a bill that resembles a duck\'s.'],
['Ada Lovelace','a nineteenth-century English mathematician','is often described as one of the first computer programmers.'],
['The Sahara','the largest hot desert in the world','covers much of northern Africa.'],
['Venus','the second planet from the Sun','has a thick atmosphere made mostly of carbon dioxide.'],
['The cheetah','the fastest land animal','can briefly reach speeds of more than 100 kilometers per hour.'],
['Chinua Achebe','a Nigerian novelist','wrote <i>Things Fall Apart</i>.'],
['Wangari Maathai','a Kenyan environmental activist','founded the Green Belt Movement.'],
['The giant sequoia','one of the most massive trees on Earth','grows naturally in California\'s Sierra Nevada.'],
['Mars','the fourth planet from the Sun','appears reddish because of iron oxide on its surface.'],
['Langston Hughes','a poet of the Harlem Renaissance','often drew on the rhythms of jazz and blues.'],
['The octopus','a soft-bodied animal with eight arms','can squeeze through remarkably small openings.'],
['Antarctica','the coldest continent','is covered almost entirely by ice.'],
['Rosalind Franklin','a British chemist','produced X-ray images that helped reveal the structure of DNA.'],
['Johannes Gutenberg','a German craftsman','introduced movable-type printing to Europe in the fifteenth century.'],
['The hummingbird','one of the smallest birds','can hover in place by beating its wings very rapidly.'],
['Saturn','the sixth planet from the Sun','is surrounded by a wide system of rings.'],
['Maya Angelou','an American poet and memoirist','wrote <i>I Know Why the Caged Bird Sings</i>.'],
['The Pacific Ocean','the largest and deepest of Earth\'s oceans','covers about a third of the planet\'s surface.'],
['Galileo Galilei','an Italian astronomer','observed four large moons orbiting Jupiter in 1610.'],
['The monarch butterfly','an insect known for its long migrations','can travel thousands of kilometers each year.'],
['Tokyo','the capital of Japan','is one of the most populous metropolitan areas in the world.'],
['Gabriel García Márquez','a Colombian novelist','won the Nobel Prize in Literature in 1982.'],
['Mercury','the closest planet to the Sun','completes an orbit in about 88 days.'],
['Toni Morrison','an American novelist','won the Nobel Prize in Literature in 1993.'],
['The blue whale','the largest animal known to have ever lived','feeds mainly on tiny shrimplike animals called krill.'],
['Neptune','the eighth planet from the Sun','has the fastest winds measured in the solar system.'],
['The kiwi','a flightless bird native to New Zealand','lays very large eggs relative to its body size.'],
['Nelson Mandela','a South African leader','became the country\'s first Black president in 1994.'],
['The Mississippi River','one of the longest rivers in North America','flows into the Gulf of Mexico.'],
['Isaac Newton','an English mathematician and physicist','described the laws of motion and universal gravitation.'],
['The Colosseum','an ancient amphitheater in Rome','could hold tens of thousands of spectators.'],
['Jane Austen','an English novelist','wrote <i>Pride and Prejudice</i>.'],
['The emperor penguin','the largest of all penguin species','breeds during the harsh Antarctic winter.'],
['Ludwig van Beethoven','a German composer','continued to compose music after losing his hearing.'],
['Charles Darwin','an English naturalist','proposed the theory of evolution by natural selection.'],
['The Taj Mahal','a white marble mausoleum in India','was built in the seventeenth century.'],
['Katherine Johnson','a NASA mathematician','calculated flight paths for early American space missions.'],
['Pablo Picasso','a Spanish artist','helped develop the style known as Cubism.'],
['Iceland','an island nation in the North Atlantic','gets much of its energy from geothermal sources.'],
['The giraffe','the tallest living land animal','can reach leaves high in acacia trees.'],
['William Shakespeare','an English playwright','wrote <i>Romeo and Juliet</i>.'],
['The Amazon River','the largest river in the world by volume of water','empties into the Atlantic Ocean.'],
['Harriet Tubman','an abolitionist born in Maryland','guided many enslaved people to freedom.'],
['The koala','a tree-dwelling marsupial from Australia','feeds almost entirely on eucalyptus leaves.'],
['Leonardo da Vinci','an Italian Renaissance artist','painted the <i>Mona Lisa</i>.']
];
AP.forEach(([S,ap,pr],i)=>{const w=ap.split(' '),last=w.pop(),head=w.join(' '),sw=S.split(' '),sl=sw.pop(),sh=sw.join(' ');
 add(`g-appos-${3*i+1}`,{d:'S',lv:'both',p:`${S}, ${head}${head?' ':''}______ ${pr}`,q:'SE',c:[last+',',last,last+';',last+'—'],a:0,e:`"${ap}"는 ${S}를 설명하는 삽입구(동격)입니다. 쉼표로 열었으므로 쉼표로 닫아야 합니다. 세미콜론이나 대시를 쓰거나 아무것도 없으면 짝이 맞지 않습니다.`});
 add(`g-appos-${3*i+2}`,{d:'S',lv:'sat',p:`${S}—${head}${head?' ':''}______ ${pr}`,q:'SE',c:[last+'—',last+',',last,last+';'],a:0,e:`삽입구 "${ap}"를 대시로 열었으므로 대시로 닫아야 합니다. 여는 부호와 닫는 부호는 같은 종류여야 합니다.`});
 add(`g-appos-${3*i+3}`,{d:'S',lv:'both',p:`${sh}${sh?' ':''}______ ${ap}, ${pr}`,q:'SE',c:[sl+',',sl,sl+';',sl+':'],a:0,e:`"${ap}"는 ${S}를 설명하는 삽입구이고 뒤에서 쉼표로 닫혀 있습니다. 따라서 앞에서도 쉼표로 열어야 합니다. 세미콜론·콜론은 주어와 동사를 갈라놓습니다.`});});

/* ---------- 소유격 (S) ---------- */
const PO=[
['farmer','farmers','Several ______ fields were flooded after the river overflowed its banks.',1],
['farmer','farmers','The ______ only tractor broke down in the middle of the harvest.',0],
['student','students','All twenty ______ projects will be displayed in the front hall this week.',1],
['student','students','Each ______ project must include a written summary of the research.',0],
['bird','birds','Both ______ nests were built on the same branch of the oak tree.',1],
['bird','birds','Each ______ nest is built from twigs, grass, and mud.',0],
['player','players','The coach praised all of the ______ efforts during the difficult game.',1],
['player','players','One ______ jersey was accidentally left on the team bus.',0],
['scientist','scientists','The two ______ findings contradicted each other.',1],
['scientist','scientists','The lead ______ notebook contained years of careful observations.',0],
['country','countries','Many ______ flags were displayed at the opening ceremony.',1],
['country','countries','The ______ national anthem was played before the medal ceremony.',0],
['painter','painters','The exhibit brings together several ______ portraits of the same model.',1],
['painter','painters','The ______ final painting was left unfinished at her death.',0],
['company','companies','Both ______ profits rose sharply last year.',1],
['company','companies','The ______ founder still works in its original office.',0],
['volunteer','volunteers','The mayor thanked all of the ______ families for their support.',1],
['volunteer','volunteers','A single ______ idea led to the creation of the community garden.',0],
['river','rivers','The three ______ waters meet at a point just north of the city.',1],
['river','rivers','The ______ source lies high in the mountains, more than 500 kilometers away.',0],
['city','cities','Several ______ mayors met to discuss regional transportation.',1],
['city','cities','The ______ oldest bridge was built in 1824.',0],
['author','authors','The anthology collects many ______ essays about growing up.',1],
['author','authors','The ______ first novel was rejected by eleven publishers.',0],
['teacher','teachers','All of the ______ classrooms were repainted over the summer.',1],
['teacher','teachers','Each ______ classroom has its own small library.',0],
['dog','dogs','Both ______ leashes were hanging by the door.',1],
['dog','dogs','The ______ only toy was a worn-out tennis ball.',0],
['musician','musicians','The four ______ instruments were tuned before the concert.',1],
['musician','musicians','One ______ violin was damaged during the flight.',0],
['planet','planets','Several ______ moons are larger than the planet Mercury.',1],
['planet','planets','Each ______ orbit around the Sun takes a different amount of time.',0],
['nurse','nurses','The hospital honored all of the ______ hard work during the crisis.',1],
['nurse','nurses','The head ______ schedule was posted on the wall.',0],
['family','families','Many ______ homes were damaged by the flood.',1],
['family','families','Each ______ home received a new smoke detector.',0]
];
PO.forEach(([s,p,fr,pl],i)=>add(`g-poss-${i+1}`,{d:'S',lv:'both',p:fr,q:'SE',c:pl?[p+'\'',s+'\'s',p,p+'\'s']:[s+'\'s',p+'\'',p,s],a:0,
 e:pl?`앞의 단어(Several/All/Both/two 등)로 보아 소유자는 여럿입니다. -s로 끝나는 복수 명사의 소유격은 아포스트로피만 붙인 ${p}'입니다.`:`앞의 단어(Each/One/The 등)로 보아 소유자는 하나입니다. 단수 명사의 소유격은 ${s}'s입니다. 뒤에 명사가 오므로 소유격이 필요합니다.`}));

/* ---------- 문맥 어휘 (C) ---------- */
const VC=[
['The scientist\'s claims were initially met with ______; few colleagues believed that her results could be repeated.','skepticism','enthusiasm','approval','admiration','동료들이 믿지 않았다 → 회의적 반응. skepticism.'],
['The once-bustling port town had become nearly ______ after the shipping industry moved elsewhere; only a few residents remained.','deserted','crowded','prosperous','noisy','주민이 몇 명만 남았다 → 텅 빈. deserted.'],
['Rather than offering a single ______ explanation, the historian presents several competing theories and weighs the evidence for each.','definitive','competing','popular','recent','여러 이론을 함께 따져 본다는 것과 대조 → 하나의 확정적인 설명. definitive.'],
['The committee\'s decision was ______: all twelve members voted in favor of the proposal.','unanimous','divided','delayed','secret','열두 명 전원 찬성 → 만장일치. unanimous.'],
['The new evidence ______ the long-held belief that the bridge collapsed because of poor design; investigators now think an earthquake was responsible.','challenges','confirms','repeats','celebrates','이제는 지진 때문이라고 본다 → 기존 믿음에 이의를 제기한다. challenges.'],
['Because the instructions were ______, many users assembled the shelf incorrectly.','ambiguous','precise','illustrated','thorough','많은 사람이 잘못 조립했다 → 지시가 모호했다. ambiguous.'],
['The chef is known for an ______ approach to cooking, combining ingredients that few others would think to pair.','inventive','traditional','cautious','ordinary','남들이 생각 못 한 조합 → 창의적인. inventive.'],
['Though the hike was ______, the views from the summit made the effort worthwhile.','grueling','effortless','short','pleasant','Though + "노력할 가치가 있었다" → 힘든. grueling.'],
['The speech was so ______ that it lasted three hours and wandered across dozens of unrelated topics.','rambling','concise','focused','brief','세 시간, 관련 없는 주제를 오감 → 두서없는. rambling.'],
['Bats are ______ animals, sleeping during the day and hunting for insects at night.','nocturnal','aquatic','solitary','migratory','낮에 자고 밤에 사냥 → 야행성. nocturnal.'],
['The museum\'s new wing is a ______ to the city\'s artistic history, featuring works by local painters from the past three centuries.','tribute','threat','barrier','contradiction','지역 화가들의 작품을 모아 기림 → 헌사. tribute.'],
['Despite the team\'s ______ start to the season, losing its first five games, it went on to reach the playoffs.','dismal','promising','impressive','steady','첫 다섯 경기 패배 → 참담한. dismal.'],
['Coral reefs are ______ ecosystems; even small changes in water temperature can cause serious damage.','fragile','sturdy','ancient','isolated','작은 변화에도 큰 피해 → 취약한. fragile.'],
['The author ______ the novel several times before publishing it, changing the ending and cutting entire chapters.','revised','abandoned','memorized','translated','결말을 바꾸고 장을 삭제 → 수정했다. revised.'],
['The diplomat\'s ______ remarks calmed the tense meeting and helped both sides reach an agreement.','conciliatory','provocative','hostile','rambling','긴장을 가라앉히고 합의를 도움 → 회유적인. conciliatory.'],
['Initially ______ about the new software, the employees soon found that it saved them hours each week.','reluctant','eager','confident','grateful','Initially ~ + soon found(오히려 도움이 됨) → 처음엔 꺼렸다. reluctant.'],
['The two theories are not ______; it is possible for both to be correct at the same time.','incompatible','convincing','recent','detailed','둘 다 동시에 맞을 수 있다 → 양립 불가능하지 않다. incompatible.'],
['The region\'s ______ rainfall makes it ideal for growing rice, which needs large amounts of water.','abundant','scarce','unpredictable','light','많은 물이 필요한 쌀에 이상적 → 풍부한. abundant.'],
['The witness gave a ______ account of the accident, describing every detail from the color of the cars to the exact time of the crash.','meticulous','vague','hurried','partial','모든 세부 사항을 묘사 → 꼼꼼한. meticulous.'],
['Many ancient manuscripts have ______ over the centuries; only fragments of them survive today.','deteriorated','flourished','multiplied','improved','조각만 남았다 → 훼손되었다. deteriorated.'],
['The professor encouraged students to ______ the assumptions behind each argument rather than simply accepting them.','scrutinize','ignore','memorize','praise','그냥 받아들이지 말고 → 면밀히 검토하다. scrutinize.'],
['The village is so ______ that it can be reached only by a narrow mountain path.','remote','crowded','modern','central','좁은 산길로만 갈 수 있다 → 외딴. remote.'],
['The young musician\'s performance was ______; the audience rose to its feet before the final note had faded.','captivating','forgettable','tedious','hesitant','기립 박수 → 매혹적인. captivating.'],
['To ______ the effects of the drought, the city offered rebates to residents who installed water-saving appliances.','mitigate','worsen','celebrate','ignore','절수 기기 보조금 → 가뭄 피해를 완화하다. mitigate.'],
['Unlike her ______ older brother, who rarely spoke at family gatherings, Ana was outgoing and talkative.','reserved','boisterous','friendly','famous','Unlike + 거의 말하지 않음 → 내성적인. reserved.'],
['The study\'s sample was too small to be ______; researchers cautioned against applying its results to the general population.','representative','expensive','original','complicated','일반 인구에 적용하지 말라 → 대표성이 없다. representative.'],
['The new law was ______ in its effects, reducing pollution in some neighborhoods while leaving others unchanged.','uneven','uniform','harmless','universal','일부 지역만 효과 → 고르지 않은. uneven.'],
['The explorer\'s journal offers a ______ record of daily life on the expedition, noting everything from the weather to the crew\'s meals.','comprehensive','fragmentary','fictional','misleading','날씨부터 식사까지 모두 기록 → 포괄적인. comprehensive.'],
['The company\'s profits have been ______ for years, rising and falling unpredictably from one quarter to the next.','volatile','stable','modest','declining','예측할 수 없게 오르내림 → 변동이 심한. volatile.'],
['Because the bridge was considered ______, officials closed it until engineers could repair its supports.','unsafe','sturdy','historic','scenic','수리 전까지 폐쇄 → 안전하지 않은. unsafe.'],
['The artist\'s early sketches ______ the themes she would explore more fully in her later paintings.','foreshadow','contradict','erase','imitate','나중에 더 깊이 다룰 주제를 미리 보여 줌 → foreshadow.'],
['The negotiators reached a ______: each side gave up some of its demands in exchange for others.','compromise','stalemate','victory','dispute','서로 일부를 양보 → 타협. compromise.'],
['Some desert plants can remain ______ for years, then bloom quickly after a heavy rain.','dormant','vibrant','tall','fragrant','몇 년간 있다가 비 온 뒤 빠르게 꽃핌 → 휴면 상태의. dormant.'],
['The speaker\'s argument was ______, supported by careful reasoning and extensive evidence.','compelling','flimsy','irrelevant','unclear','신중한 추론과 풍부한 증거 → 설득력 있는. compelling.'],
['The old textbook\'s claims about the planet are now ______, since newer observations have shown them to be inaccurate.','outdated','current','popular','confirmed','새 관측으로 부정확함이 드러남 → 시대에 뒤떨어진. outdated.'],
['Honeybees ______ information about food sources to one another through a series of movements known as the waggle dance.','communicate','conceal','forget','invent','춤으로 서로에게 정보를 → 전달하다. communicate.'],
['The city\'s population has grown ______ over the past century, rising from 50,000 to more than two million.','dramatically','slightly','barely','temporarily','5만 → 200만 이상 → 극적으로. dramatically.'],
['The editor praised the essay for its ______ prose, which conveyed complex ideas in simple, direct sentences.','lucid','convoluted','ornate','careless','단순하고 직접적인 문장 → 명료한. lucid.'],
['The hikers ______ their supplies carefully, since the next village was three days away.','rationed','wasted','discarded','sold','다음 마을까지 사흘 → 아껴 나눠 썼다. rationed.'],
['The documentary offers a ______ portrait of the inventor, showing both her brilliant successes and her costly mistakes.','balanced','flattering','hostile','superficial','성공과 실수를 모두 보여 줌 → 균형 잡힌. balanced.'],
['The novel\'s plot is so ______ that readers often need to reread chapters to keep track of its many characters and timelines.','intricate','simple','predictable','brief','등장인물과 시간대가 많아 다시 읽어야 한다 → 복잡한. intricate.'],
['The mayor\'s plan received ______ support: nearly every resident who attended the meeting spoke in favor of it.','widespread','limited','reluctant','hidden','거의 모든 주민이 찬성 → 폭넓은. widespread.'],
['The hikers were ______ by the sudden storm and had to wait in a cave until it passed.','stranded','encouraged','guided','refreshed','동굴에서 지나가길 기다려야 했다 → 발이 묶인. stranded.'],
['Although the company\'s first product failed, its founders remained ______ and launched a second product the following year.','resilient','discouraged','indifferent','careless','실패에도 다음 해 새 제품을 출시 → 회복력 있는. resilient.'],
['The scientist\'s hypothesis was ______ by the experiment: the results matched her predictions exactly.','confirmed','disproven','ignored','abandoned','결과가 예측과 정확히 일치 → 확인되었다. confirmed.'],
['The river\'s water was so ______ that the stones on the bottom were clearly visible.','transparent','murky','polluted','muddy','바닥의 돌이 선명히 보임 → 투명한. transparent.'],
['The speaker paused ______ before answering, carefully considering each word.','deliberately','hastily','angrily','accidentally','각 단어를 신중히 고려 → 의도적으로, 신중하게. deliberately.'],
['The small town\'s economy is heavily ______ on tourism; when visitors stopped coming, many businesses closed.','dependent','independent','generous','demanding','관광객이 끊기자 가게들이 문을 닫음 → 의존적인. dependent.'],
['The ancient bowl was ______ well preserved; even its painted designs looked almost new.','remarkably','poorly','barely','recently','그림까지 거의 새것 같다 → 놀랍도록. remarkably.'],
['Critics praised the film\'s ______ portrayal of village life, noting that every detail felt true to the period.','authentic','exaggerated','careless','modern','모든 디테일이 시대에 충실 → 진정성 있는. authentic.'],
['The two scientists ______ on the project for years, sharing data and co-writing several papers.','collaborated','competed','argued','failed','데이터 공유, 공동 논문 → 협력했다. collaborated.'],
['The guard asked visitors to keep their distance from the ______ sculpture, which could crack if touched.','delicate','massive','sturdy','famous','만지면 금이 갈 수 있다 → 연약한. delicate.'],
['The teacher\'s explanation ______ the students\' confusion, and they were finally able to solve the problem.','dispelled','increased','created','ignored','마침내 문제를 풀 수 있었다 → 혼란을 없앴다. dispelled.'],
['The region\'s soil is extremely ______, producing large harvests of wheat and corn every year.','fertile','barren','rocky','dry','매년 큰 수확 → 비옥한. fertile.'],
['The witness\'s account was ______ with the security footage, which showed exactly what she had described.','consistent','inconsistent','unrelated','confused','묘사한 그대로 영상에 나옴 → 일치하는. consistent.'],
['The athlete\'s ______ training schedule included two practices a day, six days a week.','rigorous','relaxed','occasional','flexible','하루 두 번, 주 6일 → 혹독한. rigorous.'],
['The author\'s memoir is ______, revealing private struggles that she had never discussed publicly.','candid','guarded','fictional','vague','공개적으로 말한 적 없는 어려움을 드러냄 → 솔직한. candid.'],
['Because the evidence was ______, the jury could not reach a confident decision.','inconclusive','overwhelming','clear','decisive','확신 있는 결정을 내리지 못함 → 결정적이지 않은. inconclusive.'],
['The festival ______ people from many different cultures, who gather each year to share food and music.','unites','divides','excludes','confuses','여러 문화의 사람들이 모여 나눔 → 하나로 모은다. unites.'],
['The doctor\'s ______ diagnosis allowed the patient to begin treatment before the illness became serious.','prompt','delayed','incorrect','expensive','심각해지기 전에 치료 시작 → 신속한. prompt.'],
['The city\'s skyline has been ______ by dozens of new towers built over the past decade.','transformed','preserved','ignored','hidden','수십 개의 새 고층 건물 → 완전히 바뀌었다. transformed.'],
['Early maps of the region were often ______, showing rivers and mountains in the wrong places.','inaccurate','detailed','beautiful','reliable','강과 산이 엉뚱한 곳에 → 부정확한. inaccurate.'],
['The student\'s essay was ______: it was less than a page long but made its point clearly.','succinct','rambling','incomplete','repetitive','한 쪽도 안 되지만 요점이 분명 → 간결한. succinct.'],
['After years of ______, the two neighboring towns finally agreed to share a single fire department.','negotiation','celebration','silence','construction','마침내 합의 → 협상. negotiation.'],
['The magician\'s tricks ______ the audience, who could not figure out how any of them were done.','baffled','bored','informed','annoyed','어떻게 했는지 알 수 없었다 → 어리둥절하게 했다. baffled.'],
['The new policy is meant to ______ waste by encouraging residents to recycle and compost.','reduce','increase','display','measure','재활용·퇴비화 장려 → 줄이다. reduce.'],
['The village\'s customs have ______ for centuries, passed down from parents to children.','endured','vanished','disappeared','weakened','대대로 전해짐 → 지속되었다. endured.'],
['The architect\'s design is both ______ and practical, combining graceful curves with efficient use of space.','elegant','clumsy','dull','fragile','우아한 곡선 → 세련된. elegant.'],
['The report ______ several problems with the city\'s water system, including leaking pipes and outdated filters.','identified','concealed','solved','invented','새는 파이프·낡은 필터 등을 지적 → 밝혀냈다. identified.'],
['The professor\'s lectures were so ______ that students often stayed after class to keep discussing the ideas.','engaging','monotonous','confusing','brief','수업 뒤에도 남아 토론 → 흥미를 끄는. engaging.']
];
VC.forEach(([s,r,w1,w2,w3,e],i)=>add(`g-vocab-${i+1}`,{d:'C',lv:i%3===2?'sat':'both',p:s,q:'W',c:[r,w1,w2,w3],a:0,e}));

window.QX=(window.QX||[]).concat(out);
})();
