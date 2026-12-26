/* Reading & Writing — 템플릿 5 (대량, 새 유형): 직함+이름 구두점, 삽입구 닫기, who/which, either·neither 수 일치,
   현수 수식어, 복합 목록 세미콜론, 동사 형태, 시간 순서 연결어, 원인·결과 연결어, 묶음 막대그래프, 가설 지지·약화, 생물 노트 종합.
   문장 재료는 직접 쓴 것이고 정답은 규칙으로 정해집니다. 각 유형은 자체 시드를 써서 유형을 추가해도 기존 ID가 바뀌지 않습니다. */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(1);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1),f0=v=>v.toLocaleString('en-US');
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const out=[],seenK=new Set();
/* 유형마다 시드를 새로 정하고, 같은 문제(지문·질문·보기)가 나오면 건너뜁니다. */
function gen(pre,want,seed,fn){window.RMK=window.RMK||{};window.RMK[pre]={run:(sd,i)=>{rnd=mk(sd);let o=null;try{o=fn(i)}catch(e){}return o}};rnd=mk(seed);let n=0;for(let t=0;t<want*40&&n<want;t++){const o=fn(n);if(!o)continue;const k=o.p+'|'+o.q+'|'+o.c.join('|');if(seenK.has(k))continue;
 if(new Set(o.c).size<4)continue;seenK.add(k);n++;out.push(Object.assign({id:`g-${pre}-${n}`,s:'rw',a:0},o))}}

const FN=['Ana','Leo','Mira','Tomas','Priya','Kenji','Sofia','Daniel','Amara','Yusuf','Elena','Marcus','Ines','Hana','Omar','Clara','Ravi','Nadia','Felix','Lucia','Jonah','Aiko','Mateo','Zara','Samuel','Leila','Victor','Rosa','Theo','Noor'];
const LN=['Ruiz','Park','Okafor','Lindqvist','Haddad','Moreau','Tanaka','Silva','Novak','Mensah','Costa','Varga','Reyes','Kowalski','Nakamura','Osei','Duarte','Petrov','Abara','Holm','Castillo','Bauer','Iyer','Quinn','Sato','Weller','Achebe','Larsen','Morales','Chen'];
const NM=()=>pick(FN)+' '+pick(LN);
const PR=[['novelist',['published a novel about a fishing village','won a major literary prize','wrote a series of books about migration']],
 ['chemist',['developed a cheaper way to purify water','found a new method for making plastics from plants','won an award for research on batteries']],
 ['architect',['designed the city\'s new public library','won a competition to redesign the harbor','built a school almost entirely from recycled materials']],
 ['astronomer',['discovered a comet in 1998','mapped hundreds of distant galaxies','identified a new type of variable star']],
 ['composer',['wrote music for a dozen films','premiered a symphony inspired by ocean sounds','won an award for a piece for solo piano']],
 ['photographer',['documented life in remote mountain villages','won a prize for images of wildfires','published a book of portraits of farmers']],
 ['engineer',['designed a bridge that can withstand strong earthquakes','developed a low-cost water pump','helped build the country\'s first high-speed rail line']],
 ['historian',['wrote a history of the region\'s textile mills','uncovered letters written by the town\'s founders','published a study of ancient trade routes']],
 ['marine biologist',['studied coral reefs for three decades','discovered a new species of deep-sea fish','tracked the migration of humpback whales']],
 ['painter',['painted a series of large murals downtown','exhibited work in more than twenty countries','became known for bright landscapes of the desert']],
 ['economist',['studied the effects of minimum-wage laws','wrote an influential book on trade','won an award for research on poverty']],
 ['sculptor',['created a bronze statue for the city square','carved a series of figures from driftwood','won a prize for an outdoor installation']],
 ['geologist',['mapped the faults beneath the valley','studied volcanoes on three continents','found evidence of an ancient lake']],
 ['poet',['published five collections of poems','won a national prize for poetry','translated ancient poems into modern language']],
 ['physician',['opened a free clinic in the city','developed a new treatment for burns','led a campaign to vaccinate children']],
 ['filmmaker',['directed a documentary about honeybees','won an award for a short film','made a series of films about city life']]];
const CT=[['Brazil','Brazilian'],['Ghana','Ghanaian'],['Norway','Norwegian'],['India','Indian'],['Japan','Japanese'],['Mexico','Mexican'],['Kenya','Kenyan'],['Poland','Polish'],['Chile','Chilean'],['Egypt','Egyptian'],
 ['Canada','Canadian'],['Peru','Peruvian'],['Vietnam','Vietnamese'],['Portugal','Portuguese'],['Turkey','Turkish'],['Ireland','Irish'],['Nigeria','Nigerian'],['Argentina','Argentine'],['Sweden','Swedish'],['Morocco','Moroccan']];

/* ---------- 직함 + 이름: 구두점 없음 (S) ---------- */
gen('ttl',2500,510001,i=>{const [pr,acts]=pick(PR),[,dem]=pick(CT),nm=NM(),act=pick(acts);
 return{d:'S',lv:i%3?'both':'sat',p:`${dem} ${pr==='marine biologist'?'marine ______':'______'} ${nm} ${act}.`,q:'SE',
  c:pr==='marine biologist'?['biologist','biologist,','biologist:','biologist;']:[pr,pr+',',pr+':',pr+';'],
  e:`"${dem} ${pr}"는 이름 앞에 붙은 직함(제한적 수식어)입니다. 직함과 이름 사이, 그리고 주어(${nm})와 동사(${act.split(' ')[0]}) 사이에는 구두점을 넣지 않습니다.`}});

/* ---------- 삽입구 닫기 (S) ---------- */
gen('apc',2500,510002,i=>{const [pr,acts]=pick(PR),[ct]=pick(CT),nm=NM(),act=pick(acts);
 return{d:'S',lv:i%3?'both':'sat',p:`${nm}, ${an(pr)} ${pr} from ______ ${act}.`,q:'SE',c:[ct+',',ct,ct+';',ct+':'],
  e:`"${an(pr)} ${pr} from ${ct}"는 이름을 설명하는 삽입구(동격)입니다. 앞에서 쉼표로 열었으므로 뒤에서도 쉼표로 닫아야 합니다. 쉼표가 없으면 삽입구가 닫히지 않고, 세미콜론·콜론은 주어와 동사를 갈라 놓습니다.`}});

/* ---------- who / which (S) ---------- */
const PPRED=['will speak at the city library next month.','was honored at a ceremony last spring.','is the subject of a new documentary.','grew up in a small town near the coast.','now teaches at a university in the capital.','plans to retire next year.'];
const TH=[['bridge','the {N} Bridge'],['library','the {N} Library'],['museum','the {N} Museum'],['dam','the {N} Dam'],['tower','the {N} Tower'],['theater','the {N} Theater'],['lighthouse','the {N} Lighthouse'],['train station','{N} Station']];
const TN=['Halden','Morrow','Vesta','Corran','Lindell','Ashby','Pellam','Tarrow','Quillon','Brenna','Delmar','Fenwick','Garrow','Hollis','Kestrel','Marlow'];
const TCL=['was completed in {Y}','was designed by a team of local engineers','took more than ten years to build','was renovated in {Y}','was damaged in a storm in {Y}','opened to the public in {Y}'];
const TPRED=['attracts thousands of visitors each year.','is one of the oldest structures in the region.','appears on the town\'s official seal.','will close for repairs next spring.','was added to the national register of historic places.','is featured in a new book about local history.'];
gen('rel',2400,510003,i=>{if(i%2===0){const [pr,acts]=pick(PR),nm=NM();
  return{d:'S',lv:'both',p:`${nm}, ______ ${pick(acts)}, ${pick(PPRED)}`,q:'SE',c:['who','which','whom','whose'],
   e:`빈칸은 사람(${nm})을 가리키며 뒤따르는 동사의 주어 역할을 합니다 → who. which는 사물에, whom은 목적어 자리에, whose는 소유를 나타낼 때 씁니다.`}}
 const [k,pat]=pick(TH),nm=pat.replace('{N}',pick(TN)),cl=pick(TCL).replace('{Y}',ri(1890,2015));
 return{d:'S',lv:i%4===1?'sat':'both',p:`${cap(nm)}, ______ ${cl}, ${pick(TPRED)}`,q:'SE',c:['which','who','whom','where'],
  e:`빈칸은 사물(${k})을 가리키며 뒤따르는 동사(${cl.split(' ')[0]})의 주어 역할을 합니다 → which. who·whom은 사람에 쓰고, where 뒤에는 주어와 동사를 갖춘 절이 와야 합니다.`}});

/* ---------- either / neither: 가까운 주어에 일치 (S) ---------- */
const VC={b:[['is','are','were','have been'],['are','is','was','has been']],p:[['was','were','are','have been'],['were','was','is','has been']],h:[['has','have','are','were'],['have','has','is','was']]};
const EP=[['coach','players'],['teacher','students'],['manager','employees'],['captain','crew members'],['director','actors'],['principal','teachers'],['head chef','line cooks'],['mayor','council members'],
 ['author','editors'],['pilot','flight attendants'],['landlord','tenants'],['judge','lawyers'],['conductor','musicians'],['doctor','nurses'],['supervisor','workers'],['professor','teaching assistants'],['president','board members'],['librarian','volunteers']];
const EPR={b:['expected to attend the meeting on Friday.','aware of the change to the schedule.','responsible for the final decision.'],p:['informed about the delay in advance.','present at the opening ceremony.','consulted before the plan was announced.'],h:['agreed to review the proposal.','signed the updated contract.','commented on the new policy.']};
gen('eor',648,510004,i=>{const [s,p]=pick(EP),pf=rnd()<.5,t=pick(['b','p','h']),ne=rnd()<.5,first=pf?p:s,near=pf?s:p,pl=pf?0:1;
 return{d:'S',lv:i%2?'sat':'both',p:`${ne?'Neither':'Either'} the ${first} ${ne?'nor':'or'} the ${near} ______ ${pick(EPR[t])}`,q:'SE',c:VC[t][pl],
  e:`"${ne?'neither A nor B':'either A or B'}"가 주어일 때 동사는 더 가까운 주어(B)에 맞춥니다. B = "the ${near}"(${pl?'복수':'단수'}) → ${VC[t][pl][0]}.`}});

/* ---------- 현수 수식어 (S) ---------- */
const DG=[['After observing the frogs for two seasons','biologist','frogs in the region call more often after heavy rain'],
 ['After analyzing soil samples from the valley','geologist','the valley was once covered by a shallow lake'],
 ['Having compared hundreds of old maps','historian','the town\'s main road was moved in the 1850s'],
 ['After testing the new battery for six months','engineer','it lost less than 2 percent of its capacity'],
 ['While studying the ancient letters','historian','the town was founded several decades earlier than records suggested'],
 ['Having tracked the whales across the Pacific','marine biologist','the whales travel farther each year than scientists had estimated'],
 ['After surveying more than 500 shoppers','economist','most customers compared prices online before visiting the store'],
 ['After examining the painting under ultraviolet light','art historian','the artist had painted over an earlier portrait'],
 ['While measuring the glacier each summer','geologist','the glacier had retreated nearly a kilometer in twenty years'],
 ['Having interviewed dozens of former workers','historian','the factory had employed many more children than official reports showed'],
 ['After counting the birds at the feeders','ecologist','the number of finches had doubled since the previous winter'],
 ['After reviewing ten years of hospital records','physician','the new treatment shortened patients\' recovery times'],
 ['Having studied the bridge\'s original plans','engineer','the bridge was designed to carry far heavier loads than it does today'],
 ['After growing the plants under different colors of light','botanist','the plants flowered sooner under red light'],
 ['While excavating the site','archaeologist','the village had been occupied for at least three centuries'],
 ['Having listened to recordings of the songs','linguist','the songs preserved words no longer used in everyday speech'],
 ['After observing the comet for several weeks','astronomer','the comet\'s tail pointed away from the Sun'],
 ['After comparing the two versions of the manuscript','literary scholar','the author had rewritten the ending at least twice'],
 ['Having tested water from every well in the county','chemist','only three wells contained unsafe levels of iron'],
 ['After studying traffic patterns downtown','urban planner','most congestion occurred within two blocks of the stadium'],
 ['While cataloging the museum\'s collection','curator','several of the coins had been minted in a distant city'],
 ['After measuring the trees in the old forest','ecologist','the largest trees were more than 400 years old'],
 ['Having analyzed decades of rainfall data','climatologist','droughts in the region had become longer since 1980'],
 ['After observing the chimpanzees for months','primatologist','the young chimpanzees learned to crack nuts by watching adults']];
const DV=[['found','finding'],['concluded','conclusion'],['determined','determination'],['discovered','discovery']];
gen('dang',2500,510005,i=>{const [intro,role,S]=pick(DG),nm=NM(),[v,nn]=pick(DV);
 return{d:'S',lv:i%3?'both':'sat',p:`${intro}, ______`,q:'SE',
  c:[`${role} ${nm} ${v} that ${S}.`,`${nm}'s ${nn} was that ${S}.`,`it was ${v} by ${role} ${nm} that ${S}.`,`there was ${an(nn)} ${nn} by ${role} ${nm} that ${S}.`],
  e:`문장 앞의 수식어("${intro}")는 그 행동을 한 사람을 수식해야 하므로, 쉼표 바로 뒤에 그 사람(${role} ${nm})이 주어로 와야 합니다. 다른 보기에서는 ${nn}이나 it·there가 주어가 되어 현수 수식어(dangling modifier)가 됩니다.`}});

/* ---------- 복합 목록의 세미콜론 (S) ---------- */
const CI=[['Lyon','France'],['Porto','Portugal'],['Turin','Italy'],['Ghent','Belgium'],['Kraków','Poland'],['Seville','Spain'],['Bergen','Norway'],['Osaka','Japan'],['Cusco','Peru'],['Mombasa','Kenya'],
 ['Halifax','Canada'],['Perth','Australia'],['Cork','Ireland'],['Salzburg','Austria'],['Busan','South Korea'],['Accra','Ghana'],['Hanoi','Vietnam'],['Fez','Morocco'],['Valparaíso','Chile'],['Izmir','Turkey']];
const CIN=['The orchestra\'s summer tour includes stops in','The conference will rotate among','The airline recently added direct flights to','The study compared air quality in','The photographer\'s exhibit features images from','The company opened new offices in','The festival will screen films made in','The exchange program sends students to'];
gen('semi',2500,510006,i=>{const v=i%3;
 if(v<2){const [[c1,k1],[c2,k2],[c3,k3]]=shuf(CI).slice(0,3),intro=pick(CIN);
  if(v===0)return{d:'S',lv:'sat',p:`${intro} ${c1}, ${k1}; ${c2}, ______ and ${c3}, ${k3}.`,q:'SE',c:[k2+';',k2+',',k2,k2+':'],
   e:'목록의 각 항목 안에 이미 쉼표(도시, 나라)가 있으므로 항목과 항목 사이는 세미콜론으로 구분합니다: "A, a; B, b; and C, c." 앞 항목 뒤에도 세미콜론이 쓰였습니다.'};
  return{d:'S',lv:'sat',p:`${intro} ${c1}, ______ ${c2}, ${k2}; and ${c3}, ${k3}.`,q:'SE',c:[k1+';',k1+',',k1,k1+':'],
   e:'항목 안에 쉼표(도시, 나라)가 들어 있는 목록은 항목 사이를 세미콜론으로 나눕니다. 뒤의 "; and"와 짝을 이루도록 빈칸에도 세미콜론이 필요합니다.'}}
 const ps=shuf(PR).slice(0,3).map(x=>x[0]),ns=[NM(),NM(),NM()];if(new Set(ns).size<3)return null;
 return{d:'S',lv:'sat',p:`The panel at this year's science festival includes ${ns[0]}, ${an(ps[0])} ${ps[0]}; ${ns[1]}, ${an(ps[1])} ______ and ${ns[2]}, ${an(ps[2])} ${ps[2]}.`,q:'SE',c:[ps[1]+';',ps[1]+',',ps[1],ps[1]+':'],
  e:'각 항목이 "이름, 직업"으로 쉼표를 포함하므로 항목 사이는 세미콜론으로 구분합니다. 첫 항목 뒤의 세미콜론과 일관되게 빈칸에도 세미콜론을 씁니다.'}});

/* ---------- 동사 형태 (S) ---------- */
const VB=[['renovate','renovates','renovated','renovated','renovating','the old train station'],['expand','expands','expanded','expanded','expanding','its after-school programs'],
 ['build','builds','built','built','building','a new community center'],['reduce','reduces','reduced','reduced','reducing','its use of plastic packaging'],
 ['publish','publishes','published','published','publishing','an annual report on water quality'],['hire','hires','hired','hired','hiring','twenty new staff members'],
 ['replace','replaces','replaced','replaced','replacing','its aging computers'],['raise','raises','raised','raised','raising','money for a new playground'],
 ['open','opens','opened','opened','opening','a second location downtown'],['launch','launches','launched','launched','launching','a program for young readers'],
 ['repair','repairs','repaired','repaired','repairing','the damaged roof'],['plant','plants','planted','planted','planting','500 trees along the river'],
 ['offer','offers','offered','offered','offering','free classes for adults'],['choose','chooses','chose','chosen','choosing','a new director'],
 ['begin','begins','began','begun','beginning','work on a new website'],['write','writes','wrote','written','writing','new safety guidelines'],
 ['give','gives','gave','given','giving','awards to its volunteers'],['take','takes','took','taken','taking','steps to cut its energy use'],
 ['update','updates','updated','updated','updating','its hours of operation'],['host','hosts','hosted','hosted','hosting','a public forum on transportation']];
const VS=['The city council','The museum','The school board','The company','The hospital','The university','The library','The town'];
const VF=[[0,'plans to ______ {O} next year.','to 부정사(to + 동사원형)'],[0,'voted to ______ {O}.','to 부정사(to + 동사원형)'],[0,'hopes to ______ {O} by the end of the decade.','to 부정사(to + 동사원형)'],
 [0,'will ______ {O} next spring.','조동사 will 뒤에는 동사원형'],[0,'may ______ {O} if funding is approved.','조동사 may 뒤에는 동사원형'],
 [4,'responded to residents\' requests by ______ {O}.','전치사 by 뒤에는 동명사(-ing)'],[4,'is considering ______ {O}.','consider 뒤에는 동명사(-ing)'],[4,'announced a plan for ______ {O}.','전치사 for 뒤에는 동명사(-ing)'],
 [3,'has already ______ {O}.','현재완료 has 뒤에는 과거분사'],[3,'had ______ {O} before the new mayor took office.','과거완료 had 뒤에는 과거분사'],
 [2,'______ {O} last year.','"last year"라는 과거 시점이므로 단순과거']];
gen('vf',2000,510007,i=>{const vb=pick(VB),[k,fr,why]=pick(VF),S=pick(VS);const right=vb[k];
 const pool={0:[vb[4],vb[2],vb[1]],4:[vb[0],vb[2],vb[1]],3:[vb[0],vb[4],vb[1]],2:[vb[0],vb[4],vb[1]]}[k];if(k===3&&vb[2]!==vb[3])pool[1]=vb[2];
 return{d:'S',lv:i%3?'both':'sat',p:`${S} ${fr.replace('{O}',vb[5])}`,q:'SE',c:[right,...pool],e:`${why} → ${right}.`}});

/* ---------- 시간 순서 연결어 (E) ---------- */
const TQ=[['company',['opened its first store','had opened its first store'],'opened its hundredth store'],['company',['sold its products in only one city','had sold its products in only one city'],'began shipping its products worldwide'],
 ['company',['employed just three people','had employed just three people'],'employed more than a thousand people'],['museum',['occupied a single room in the town hall','had occupied a single room in the town hall'],'moved into a large new building'],
 ['museum',['displayed only local artifacts','had displayed only local artifacts'],'began hosting international exhibitions'],['orchestra',['performed only in its home city','had performed only in its home city'],'completed its first international tour'],
 ['orchestra',['gave its first concert in a school gym','had given its first concert in a school gym'],'performed at the national concert hall'],['library',['lent out only printed books','had lent out only printed books'],'began lending e-books and laptops'],
 ['newspaper',['was printed by hand','had been printed by hand'],'launched a daily online edition'],['team',['played its games in a high school stadium','had played its games in a high school stadium'],'moved into a new arena'],
 ['school',['enrolled fewer than fifty students','had enrolled fewer than fifty students'],'enrolled more than two thousand students'],['theater company',['performed in a borrowed church hall','had performed in a borrowed church hall'],'opened its own theater'],
 ['farm',['grew only wheat','had grown only wheat'],'began growing a dozen kinds of vegetables'],['bakery',['sold bread from a single cart','had sold bread from a single cart'],'opened five shops across the city']];
const ORG=['Halden','Morrow','Vesta','Corran','Lindell','Ashby','Pellam','Tarrow','Quillon','Brenna','Delmar','Fenwick','Garrow','Hollis','Kestrel','Marlow','Orrin','Sable'];
gen('tseq',2500,510008,i=>{const [ty,[e1,e1pp],late]=pick(TQ),N=`the ${pick(ORG)} ${cap(ty).replace(/ ([a-z])/g,(m,c)=>' '+c.toUpperCase())}`,y1=ri(1900,1990),y2=y1+ri(6,30),fw=rnd()<.5;
 if(fw)return{d:'E',lv:'both',p:`In ${y1}, ${N} ${e1}. ______ in ${y2}, it ${late}.`,q:'T',c:['Later,','Earlier,','For example,','Therefore,'],
  e:`${y1}년 → ${y2}년으로 시간이 앞으로 흐릅니다 → Later. 두 번째 문장은 예시도 결과도 아닙니다.`};
 return{d:'E',lv:i%3?'both':'sat',p:`In ${y2}, ${N} ${late}. ______ in ${y1}, it ${e1pp}.`,q:'T',c:['Earlier,','Later,','For example,','Therefore,'],
  e:`두 번째 문장은 더 이른 시점(${y1}년, 과거완료 "had")의 일입니다 → Earlier. 예시나 결과를 나타내는 연결어는 맞지 않습니다.`}});

/* ---------- 원인·결과 / 예상 밖 (E) ---------- */
const CE=[['Heavy rain fell on {T} for nine straight days.','the river that runs through town overflowed its banks','the river that runs through town stayed well below flood level'],
 ['{T} doubled the number of buses on its busiest routes.','average wait times at bus stops fell sharply','average wait times at bus stops remained unchanged'],
 ['The bakery in {T} cut the price of its bread in half.','sales of bread rose dramatically','sales of bread barely changed'],
 ['{T} planted thousands of trees along its downtown streets.','summer temperatures downtown dropped by several degrees','summer temperatures downtown stayed just as high as before'],
 ['The only bridge into {T} was closed for repairs for three months.','traffic on the detour roads increased sharply','traffic on the detour roads was lighter than usual'],
 ['The library in {T} extended its hours to midnight.','the number of evening visitors grew quickly','the number of evening visitors stayed low'],
 ['{T} lowered the speed limit on its main road.','the number of crashes on the road declined','the number of crashes on the road did not decline'],
 ['A frost struck the orchards near {T} just as the trees were blooming.','the apple harvest that fall was unusually small','the apple harvest that fall was one of the largest on record'],
 ['{T} built a new stadium near its train station.','businesses near the station reported higher sales on game days','businesses near the station reported no change in sales'],
 ['The schools in {T} added an extra hour of reading each day.','students\' reading scores improved','students\' reading scores stayed about the same'],
 ['{T} offered residents free compost bins.','the amount of food waste sent to the landfill fell','the amount of food waste sent to the landfill stayed the same'],
 ['A long drought dried up the reservoir that supplies {T}.','officials limited how often residents could water their lawns','officials placed no limits on residents\' water use'],
 ['A new highway allowed drivers to bypass downtown {T}.','downtown traffic became much lighter','downtown traffic remained as heavy as ever'],
 ['{T} added bike lanes to its main streets.','the number of people biking to work increased','the number of people biking to work did not increase'],
 ['The factory that employed most residents of {T} closed.','many families moved away to find work','the town\'s population continued to grow'],
 ['The hospital in {T} hired dozens of new nurses.','patients\' waiting times dropped','patients\' waiting times grew even longer'],
 ['{T} banned cars from its central square.','the square filled with outdoor cafés and street performers','the square remained mostly empty'],
 ['An unusually warm winter kept the lake near {T} from freezing.','the town\'s ice-fishing contest was canceled','the town\'s ice-fishing contest went ahead as planned']];
const TW=['Brookfield','Ashby','Millbrook','Harlow','Easton','Wexford','Crestview','Linden','Fairmont','Oakridge','Riverton','Stanwick','Glenmore','Kingsley','Marston','Pinecrest','Westbury','Elmhurst'];
gen('cause',648,510009,i=>{const [c,ex,un]=pick(CE),T=pick(TW),u=rnd()<.5;
 return{d:'E',lv:i%3?'both':'sat',p:`${c.replace('{T}',T)} ______ ${u?un:ex}.`,q:'T',c:u?['Nevertheless,','As a result,','For instance,','Similarly,']:['As a result,','Nevertheless,','For instance,','Similarly,'],
  e:u?'두 번째 문장은 앞 문장에서 예상되는 결과와 반대입니다 → 예상 밖의 결과를 나타내는 Nevertheless.':'두 번째 문장은 앞 문장의 자연스러운 결과입니다 → As a result.'}});

/* ---------- 묶음 막대그래프 (I) ---------- */
function gbars(cats,A,B,y1,y2,ymax,step,ylab){const W=380,H=270,L=48,Bt=56,T=14,R=8,pw=W-L-R,ph=H-T-Bt,y=v=>Math.round((T+ph*(1-v/ymax))*10)/10,bw=pw/cats.length;let s='';
 for(let v=0;v<=ymax;v+=step)s+=`<line class="gr" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 cats.forEach((c,i)=>{const x=Math.round((L+i*bw+bw*.12)*10)/10,w=Math.round(bw*.36*10)/10;s+=`<rect class="bar" x="${x}" y="${y(A[i])}" width="${w}" height="${y(0)-y(A[i])}"/><rect fill="#e5542a" x="${x+w}" y="${y(B[i])}" width="${w}" height="${y(0)-y(B[i])}"/>`+
  `<text x="${x+w/2}" y="${y(A[i])-3}" text-anchor="middle" class="vl">${A[i]}</text><text x="${x+w*1.5}" y="${y(B[i])-3}" text-anchor="middle" class="vl">${B[i]}</text><text x="${x+w}" y="${H-Bt+16}" text-anchor="middle">${esc(c)}</text>`});
 s+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}"/><text x="12" y="${T+ph/2}" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">${esc(ylab)}</text>`;
 s+=`<rect class="bar" x="${L+40}" y="${H-20}" width="12" height="12"/><text x="${L+58}" y="${H-10}">${y1}</text><rect fill="#e5542a" x="${L+150}" y="${H-20}" width="12" height="12"/><text x="${L+168}" y="${H-10}">${y2}</text>`;
 return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grouped bar graph, ${y1} and ${y2}: ${esc(cats.map((c,i)=>`${c} ${A[i]} and ${B[i]}`).join('; '))}">${s}</svg>`}
const lfig=(k,args)=>`<span class="lfig" data-fig="${k}" data-a="${JSON.stringify(args).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}"></span>`;
window.FIGR=Object.assign(window.FIGR||{},{gbar:a=>gbars(...a)});
const GB=[{what:'the average number of daily visitors to four city parks',one:'park',many:'parks',cats:['North Park','River Park','Hill Park','Lake Park','Oak Park','Bay Park'],m:'average daily visitors',yl:'Visitors (hundreds)',u:'hundred visitors'},
 {what:'the number of books borrowed from four branch libraries (in thousands)',one:'branch',many:'branches',cats:['Central','East','West','South','Elm','Pine'],m:'number of books borrowed',yl:'Books (thousands)',u:'thousand books'},
 {what:'the number of students enrolled in four language courses',one:'course',many:'courses',cats:['Spanish','French','Korean','Arabic','German','Hindi'],m:'enrollment',yl:'Students',u:'students'},
 {what:'the amount of rainfall in four towns (in centimeters)',one:'town',many:'towns',cats:['Avon','Bly','Cole','Dunn','Eske','Ford'],m:'rainfall',yl:'Rainfall (cm)',u:'centimeters'},
 {what:'the number of nesting pairs of four seabird species on an island',one:'species',many:'species',cats:['Puffin','Tern','Gannet','Gull','Petrel','Auk'],m:'number of nesting pairs',yl:'Nesting pairs',u:'pairs'},
 {what:'the annual revenue of four small businesses (in thousands of dollars)',one:'business',many:'businesses',cats:['Café','Bakery','Florist','Bookshop','Gym','Salon'],m:'annual revenue',yl:'Revenue ($ thousands)',u:'thousand dollars'}];
gen('gbar',3000,510010,i=>{const g=pick(GB),cats=shuf(g.cats).slice(0,4),y1=ri(2012,2018),y2=y1+pick([2,3,4,5]),st=pick([10,20]),top=st*5;
 const A=cats.map(()=>ri(2,top/st*2-2)*st/2),kind=i%2;let B;
 if(kind===0){const k=ri(0,3);B=A.map((a,j)=>j===k?a-ri(1,Math.max(1,Math.floor(a/st)))*st/2:a+ri(1,3)*st/2);if(B[k]<=0)return null;
  if(B.some(b=>b>top))return null;const K=cats[k],oth=cats.filter((c,j)=>j!==k),hiB=B.indexOf(Math.max(...B)),o1=oth[0];
  return{d:'I',lv:i%4===2?'sat':'both',p:`The graph shows ${g.what} in ${y1} and ${y2}.${lfig('gbar',[cats,A,B,y1,y2,top,st,g.yl])}A student claims that ${K} was the only ${g.one} shown whose ${g.m} decreased from ${y1} to ${y2}.`,q:'Which choice most effectively uses data from the graph to support the student\'s claim?',
   c:[`From ${y1} to ${y2}, the ${g.m} fell for ${K} (from ${A[k]} to ${B[k]}) but rose for ${list(oth)}.`,`From ${y1} to ${y2}, the ${g.m} fell for ${K}, from ${A[k]} to ${B[k]}.`,`In ${y2}, ${cats[hiB]} had the highest ${g.m} of the ${g.many} shown.`,`From ${y1} to ${y2}, the ${g.m} rose for ${o1}, from ${A[cats.indexOf(o1)]} to ${B[cats.indexOf(o1)]}.`],
   e:`"${K}만 감소했다"를 보이려면 ① ${K}가 감소했고 ② 나머지 모두(${oth.join(', ')})는 증가했다는 두 가지가 필요합니다. ${K}의 감소만 말하는 보기는 "유일하다"를 입증하지 못합니다.`}}
 const inc=A.map(()=>ri(1,5)*st/2);if(new Set(inc).size<4)return null;B=A.map((a,j)=>a+inc[j]);if(B.some(b=>b>top))return null;
 const k=inc.indexOf(Math.max(...inc)),K=cats[k],hiA=A.indexOf(Math.max(...A)),hiB=B.indexOf(Math.max(...B));if(hiB===k)return null;const oth=cats.filter((c,j)=>j!==k);
 return{d:'I',lv:i%4===1?'sat':'both',p:`The graph shows ${g.what} in ${y1} and ${y2}.${lfig('gbar',[cats,A,B,y1,y2,top,st,g.yl])}A student claims that, of the ${g.many} shown, ${K} had the largest increase in ${g.m} from ${y1} to ${y2}.`,q:'Which choice most effectively uses data from the graph to support the student\'s claim?',
  c:[`${K}'s ${g.m} rose by ${inc[k]}, more than the increase for ${list(oth)}.`,`${cats[hiB]} had the highest ${g.m} in ${y2}.`,`${cats[hiA]} had the highest ${g.m} in ${y1}.`,`The ${g.m} rose for all four ${g.many} from ${y1} to ${y2}.`],
  e:`주장은 "증가폭이 가장 크다"입니다. 증가폭: ${cats.map((c,j)=>`${c} +${inc[j]}`).join(', ')}. 특정 해에 가장 높았다는 사실이나 "모두 늘었다"는 증가폭 비교가 아닙니다.`}});

/* ---------- 가설 지지·약화 (I) ---------- */
const HY=[['ecologist','urban noise causes songbirds to sing at a higher pitch','songbirds in noisy city parks sang at higher pitches than members of the same species in quiet forests','songbirds in noisy city parks and quiet forests sang at nearly identical pitches','songbirds in city parks were more likely to nest in trees than in shrubs','some forest songbirds sing more often in the morning than in the evening'],
 ['nutrition researcher','eating breakfast improves students\' concentration in morning classes','students who ate breakfast scored higher on morning attention tests than students who skipped it','students who ate breakfast and students who skipped it scored the same on morning attention tests','students who ate breakfast were more likely to bring lunch from home','students preferred cereal to eggs at breakfast'],
 ['economist','a lower bus fare increases the number of riders','ridership rose sharply in cities that lowered bus fares','ridership in cities that lowered bus fares stayed the same','cities with lower bus fares tended to have newer buses','bus drivers in most cities work eight-hour shifts'],
 ['botanist','the plant grows taller when it receives more sunlight','plants grown in full sun grew taller than identical plants grown in shade','plants grown in shade grew just as tall as identical plants grown in full sun','the plant\'s flowers are usually purple','the plant is found on several continents'],
 ['psychologist','background music reduces people\'s ability to memorize words','participants memorized fewer words while music played than in silence','participants memorized the same number of words with and without music','participants preferred classical music to pop music','some participants listened to music while commuting'],
 ['marine biologist','warmer water causes the coral to lose its color','the coral lost its color in tanks kept at higher temperatures but not in cooler tanks','the coral kept its color in tanks kept at higher temperatures','the coral grows in many shades of pink and orange','divers visit the reef most often in summer'],
 ['urban planner','adding trees to a street lowers its summer temperature','streets with newly planted trees were cooler in summer than nearby streets without trees','streets with newly planted trees were no cooler in summer than nearby streets without trees','streets with trees had higher property values','most trees in the city were planted in spring'],
 ['agricultural scientist','the new fertilizer increases wheat yields','fields treated with the new fertilizer produced more wheat than untreated fields','fields treated with the new fertilizer produced no more wheat than untreated fields','the new fertilizer costs more than older fertilizers','wheat is grown in many regions of the country'],
 ['sleep researcher','screen use before bed delays sleep','people who used screens before bed fell asleep later than people who did not','people who used screens before bed fell asleep at the same time as people who did not','people who used screens before bed reported reading more news','most people own more than one screen device'],
 ['zoologist','the lizards change color to regulate their body temperature','the lizards turned darker on cold mornings, when absorbing heat would help them warm up','the lizards changed color at the same rate regardless of temperature','the lizards eat mostly insects','the lizards live on rocky hillsides'],
 ['education researcher','smaller class sizes improve student test scores','students in smaller classes earned higher test scores than similar students in larger classes','students in smaller classes earned the same test scores as similar students in larger classes','teachers of smaller classes assigned more homework','most schools in the study had libraries'],
 ['public health researcher','handwashing campaigns reduce illness in schools','schools that ran handwashing campaigns reported fewer student sick days the following year','schools that ran handwashing campaigns reported the same number of sick days as other schools','schools that ran handwashing campaigns bought more soap','most students in the study walked to school'],
 ['archaeologist','the village was abandoned because of a long drought','layers of soil from the time the village was abandoned show signs of a long period with little rain','soil layers show that rainfall was normal when the village was abandoned','the village contained more than one hundred houses','pottery from the village was decorated with geometric patterns'],
 ['entomologist','the bees prefer blue flowers to yellow flowers','the bees visited blue flowers far more often than yellow flowers of the same size and scent','the bees visited blue and yellow flowers equally often','the bees build their nests underground','the bees are active from early spring to late fall'],
 ['sociologist','living near a park increases how often people exercise','residents who lived within a short walk of a park exercised more often than residents who lived far from one','residents near parks exercised no more often than residents far from parks','residents near parks were more likely to own dogs','most parks in the city have playgrounds'],
 ['astronomer','the star\'s brightness varies because a planet passes in front of it','the star dims briefly at regular intervals, as would happen if an orbiting planet blocked some of its light','the star\'s dimming occurs at random times with no regular pattern','the star is larger than the Sun','the star can be seen from the Southern Hemisphere']];
gen('hyp',2000,510011,i=>{const [role,h,sup,wk,x1,x2]=pick(HY),nm=NM(),w=rnd()<.5;
 return{d:'I',lv:i%3?'both':'sat',p:`${cap(role)} ${nm} hypothesized that ${h}.`,q:`Which finding, if true, would most directly ${w?'weaken':'support'} ${nm}'s hypothesis?`,
  c:w?[cap(wk)+'.',cap(sup)+'.',cap(x1)+'.',cap(x2)+'.']:[cap(sup)+'.',cap(wk)+'.',cap(x1)+'.',cap(x2)+'.'],
  e:w?`가설은 "${h}"입니다. 원인이 있어도 결과가 달라지지 않았다는 발견이 가설을 약화합니다. 반대 보기는 가설을 지지하고, 나머지 둘은 가설과 무관합니다.`
     :`가설은 "${h}"입니다. 원인이 있을 때 예측된 결과가 나타났다는 발견이 가설을 직접 지지합니다. 나머지 둘은 가설과 무관하고, 하나는 오히려 약화합니다.`}});

/* ---------- 생물 노트 종합 (E) ---------- */
/* 실제 종에 대한 사실처럼 보이지 않도록 가상의 이름을 씁니다 */
const SPN=['Halden','Morrow','Vesta','Corran','Lindell','Ashby','Pellam','Tarrow','Quillon','Brenna','Delmar','Fenwick','Garrow','Hollis','Kestrel','Marlow','Orrin','Sable','Teague','Wrenna'];
const SP=[['frog',['golden-striped','spotted','tiny emerald'],['the cloud forests of Ecuador','the rain forests of Madagascar','mountain streams in Costa Rica'],['can glide between trees using its webbed feet','produces a call that sounds like a whistle','lays its eggs on leaves above streams']],
 ['beetle',['long-horned','iridescent','desert'],['the dunes of the Namib Desert','pine forests in Spain','caves in southern Mexico'],['collects drinking water from fog on its back','can survive for months without food','glows faintly in the dark']],
 ['orchid',['night-blooming','dwarf','ghost'],['swamps in Florida','the highlands of Papua New Guinea','limestone cliffs in Vietnam'],['opens its flowers only after sunset','has no leaves for most of the year','is pollinated by a single species of moth']],
 ['lizard',['blue-tailed','crested','rock'],['volcanic islands in the Pacific','the deserts of Australia','rocky hillsides in Greece'],['can run across the surface of water','changes color as the temperature changes','stores fat in its thick tail']],
 ['bat',['tube-nosed','fruit','long-eared'],['the forests of the Philippines','caves in Brazil','the mountains of Morocco'],['plays an important role in spreading the seeds of fig trees','can locate insects in complete darkness','roosts alone rather than in colonies']],
 ['fish',['glass','lantern','striped'],['deep waters off the coast of Japan','rivers in the Amazon basin','coral reefs near Indonesia'],['has a nearly transparent body','produces its own light','can survive in water with very little oxygen']],
 ['moth',['giant silk','hawk','luna'],['the forests of India','meadows in Canada','the hills of northern Italy'],['has wings that span more than 20 centimeters','can hover in place like a hummingbird','does not eat at all as an adult']],
 ['shrub',['silver-leaved','coastal','fire-resistant'],['the hills of central Chile','sandy coastlines in South Africa','dry valleys in California'],['can resprout from its roots after a wildfire','has leaves covered in tiny reflective hairs','blooms only once every few years']]];
gen('spc',3500,510012,i=>{const [kind,adjs,places,feats]=pick(SP),N=`${pick(SPN)} ${kind}`,pl=pick(places),ft=pick(feats),nm=NM(),role=pick(['biologist','naturalist','scientist']),y=ri(1880,2015),goal=i%3;
 const S1=`The ${N} is a species of ${kind} found in ${pl}.`,S2=`The ${N} ${ft}.`,S3=`The ${N} was first described by ${role} ${nm} in ${y}.`;
 const notes=`While researching a topic, a student has taken the following notes:<ul><li>${S1}</li><li>It ${ft}.</li><li>It was first described by ${role} ${nm} in ${y}.</li></ul>`;
 if(goal===0)return{d:'E',lv:'both',p:notes,q:`The student wants to introduce the ${N} to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[`The ${N}, a ${kind} found in ${pl}, ${ft}.`,S3,`${nm} described the ${N} in ${y}.`,`The ${N} ${ft}.`],e:'처음 소개하려면 그 생물이 무엇인지(어떤 종류이며 어디에 사는지)를 밝혀야 합니다. 종류·서식지·특징을 함께 담은 보기가 가장 효과적입니다.'};
 if(goal===1)return{d:'E',lv:i%2?'both':'sat',p:notes,q:`The student wants to emphasize when and by whom the ${N} was first described. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[`In ${y}, ${role} ${nm} became the first to describe the ${N}.`,`The ${N}, a ${kind} found in ${pl}, ${ft}.`,S1,S2],e:`목표는 "언제, 누가" 처음 기록했는지입니다. 연도(${y})와 사람(${nm})을 모두 담은 보기만 목표를 달성합니다.`};
 return{d:'E',lv:i%2?'sat':'both',p:notes,q:`The student wants to emphasize a distinctive trait of the ${N}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[`Remarkably, the ${N} ${ft}.`,S1,S3,`Found in ${pl}, the ${N} was first described in ${y}.`],e:`목표는 "독특한 특징"입니다. 특징("${ft}")을 강조하는 보기만 목표에 맞습니다. 서식지나 발견 연도는 특징이 아닙니다.`}});

window.QX=(window.QX||[]).concat(out);
})();
