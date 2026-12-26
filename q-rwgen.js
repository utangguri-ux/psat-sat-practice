/* Reading & Writing — 템플릿 문제. 직접 쓴 문장 쌍·문장 은행에서 규칙이 분명한 유형만 만듭니다.
   ID는 고정(g-유형-번호)이라 기록이 유지됩니다. d: I=Information & Ideas, S=Standard English Conventions, E=Expression of Ideas */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(20261226);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const out=[];const add=(id,o)=>out.push(Object.assign({id,s:'rw'},o));

/* ---------- 두 독립절 쌍: [앞 절, 뒤 절, 관계] ---------- */
const P=[
['Many people assume that sharks are dangerous to humans','most species of sharks pose little or no threat to people','c'],
['The first prototype of the robot was slow and clumsy','the final version could sort packages faster than a human worker','c'],
['Critics predicted that the musical would close within a month','it ran for more than five years','c'],
['Most metals are solid at room temperature','mercury is a liquid','c'],
['The town\'s population grew steadily for decades','it began to decline after the factory closed in 2005','c'],
['Desert days can be extremely hot','temperatures often drop below freezing at night','c'],
['The novel sold poorly when it was first published','it is now considered a classic','c'],
['The team was favored to win the championship','it lost in the first round of the playoffs','c'],
['Electric cars produce no tailpipe emissions','the electricity used to charge them may come from power plants that burn coal','c'],
['Many birds migrate south for the winter','the black-capped chickadee remains in its northern range all year','c'],
['The museum expected only a few hundred visitors on opening day','more than five thousand people arrived','c'],
['The recipe looks complicated','it requires only five ingredients and twenty minutes of preparation','c'],
['Early critics dismissed photography as a mechanical trick','many artists soon embraced it as a creative medium','c'],
['Most cacti need very little water','the Christmas cactus must be watered regularly','c'],
['The company\'s sales rose last year','its profits fell because of higher costs','c'],
['Scientists once believed that the adult brain could not produce new neurons','studies now show that some regions continue to form new neurons throughout life','c'],
['The old stadium held 20,000 fans','the new one seats fewer than 15,000','c'],
['The forecast called for clear skies all weekend','a thunderstorm forced the outdoor concert to end early on Saturday','c'],
['Most of the author\'s books are set in large cities','her latest novel takes place on a remote farm','c'],
['The trail looks short on the map','it climbs more than 900 meters in just a few kilometers','c'],
['Heavy rain fell for three straight days','the river overflowed its banks and flooded several roads','r'],
['The bakery\'s only oven broke early Saturday morning','it was unable to sell fresh bread that weekend','r'],
['The new subway line connects the suburbs directly to downtown','many commuters have stopped driving to work','r'],
['Honeybees pollinate many of the crops that people eat','a decline in bee populations could threaten food supplies','r'],
['The factory replaced its old machines with more efficient ones','its energy costs fell by nearly a third','r'],
['The bridge was closed for repairs','drivers had to take a detour that added twenty minutes to their trip','r'],
['The town received almost no rain all summer','officials asked residents to stop watering their lawns','r'],
['The concert sold out within minutes','the band added a second show for the following night','r'],
['Ice is less dense than liquid water','it floats on the surface of lakes and oceans','r'],
['The software update contained a serious error','the company temporarily removed it from its website','r'],
['The museum\'s roof leaked during the storm','several paintings had to be moved to a dry storage room','r'],
['The price of fresh fruit rose sharply this winter','many families bought more canned and frozen fruit','r'],
['The volcano began releasing huge clouds of ash','airlines canceled dozens of flights in the region','r'],
['The school added a second bus route','students in the northern neighborhoods no longer have to walk two miles to school','r'],
['The park banned cars on its main road','the road has become popular with cyclists and joggers','r'],
['The ship\'s engine failed far from shore','the crew had to radio the coast guard for help','r'],
['The store offered a 50 percent discount on winter coats','its entire supply sold out in a single day','r'],
['The lead actor fell ill on the morning of the premiere','his understudy performed the role that evening','r'],
['The city planted thousands of trees along its streets','many neighborhoods now stay noticeably cooler in summer','r'],
['The company moved its customer service online','phone wait times dropped from twenty minutes to two','r'],
['The new library has a large collection of rare books','it offers free classes in coding and photography','a'],
['Octopuses can change the color of their skin in an instant','they can squeeze their bodies through openings smaller than their eyes','a'],
['The city\'s new park includes several miles of walking trails','it features a playground and an outdoor amphitheater','a'],
['Spinach is rich in iron','it contains large amounts of vitamin K','a'],
['The volunteers removed trash from the beach','they planted native grasses along the dunes','a'],
['The museum displays ancient pottery from across the region','it houses a large collection of medieval armor','a'],
['The phone\'s camera takes sharp photos in low light','its battery lasts for two full days','a'],
['The author wrote more than twenty novels','she published several collections of poetry','a'],
['The festival features live music from local bands','it offers food from more than forty vendors','a'],
['Cheetahs are the fastest land animals','they have excellent eyesight for spotting prey from far away','a'],
['The program provides students with free tutoring','it lends them laptops that they can take home','a'],
['The hotel has a rooftop swimming pool','it offers guests free bicycles for exploring the city','a'],
['The scientist discovered a new species of beetle in the rainforest','she identified two previously unknown species of moth','a'],
['The train is faster than the bus','it is more comfortable for long trips','a'],
['The old factory building now contains forty apartments','its ground floor holds several shops and a café','a'],
['Solar panels can lower a household\'s electricity bills','they can increase the value of a home','a'],
['The coach taught the players new defensive strategies','she introduced a stricter conditioning program','a'],
['The island is known for its white-sand beaches','it has several mountain trails that attract hikers','a'],
['The recipe uses fresh tomatoes from a local farm','it calls for basil grown in the chef\'s own garden','a'],
['The new bus fleet runs entirely on electricity','each bus has free wireless internet for riders','a'],
['Many animals use camouflage to avoid predators','the snowshoe hare\'s fur turns white in winter to match the snow','e'],
['Some plants can survive with very little water','certain cacti can go months without rain','e'],
['Several famous inventions were discovered by accident','the microwave oven was developed after an engineer noticed that a radar device had melted a candy bar in his pocket','e'],
['Some birds are remarkable mimics','the lyrebird can imitate the sounds of camera shutters and car alarms','e'],
['The city offers many free activities in the summer','outdoor movies are shown in the central park every Friday night','e'],
['Several planets in our solar system have rings','Saturn is surrounded by rings made mostly of ice','e'],
['Many common foods were first grown in the Americas','potatoes were first cultivated in the Andes Mountains','e'],
['Some metals conduct electricity very well','copper is widely used in electrical wiring','e'],
['Many cultures celebrate the new year with special foods','in Spain, some people eat twelve grapes at midnight','e'],
['Some animals use tools to find food','sea otters use rocks to crack open shellfish','e'],
['Several U.S. state names come from Indigenous languages','the name "Massachusetts" comes from an Algonquian word','e'],
['Many famous composers began performing at a very young age','Mozart was performing for audiences by the time he was six','e'],
['Some insects live in highly organized colonies','leafcutter ants divide their work among workers of different sizes','e'],
['Many everyday products contain recycled materials','some park benches are made from recycled plastic bottles','e'],
['Some deserts are extremely cold','winter temperatures in the Gobi Desert can fall below −40°C','e'],
['Some trees can live for thousands of years','a bristlecone pine in California is estimated to be more than 4,800 years old','e'],
['Several well-known writers first published their work under false names','Mary Ann Evans published her novels under the name George Eliot','e'],
['Some fish can survive out of water for long periods','the African lungfish can live in dried mud for months by breathing air','e'],
['Many cities have turned abandoned railway lines into parks','New York City\'s High Line was built on an old elevated freight line','e'],
['Some animals sleep in unusual positions','sea otters often hold hands while sleeping so that they do not drift apart','e'],
['The first version of the app was difficult to use','the updated version is simple enough for young children','c'],
['Most spiders spin webs to catch their prey','jumping spiders hunt by leaping onto insects','c'],
['The ancient city was once home to tens of thousands of people','only a few stone walls remain today','c'],
['Tomatoes are often treated as vegetables in cooking','botanists classify them as fruits','c'],
['The test was expected to be extremely difficult','most students finished it with time to spare','c'],
['Penguins are birds','they cannot fly','c'],
['The river is calm near the town','it becomes fast and dangerous a few miles downstream','c'],
['The author usually writes long novels','her newest book is a collection of very short stories','c'],
['Online sales grew rapidly during the holiday season','sales in the company\'s physical stores declined','c'],
['The bakery\'s bread is made entirely by hand','its cookies are produced by machine','c'],
['The power went out across the city','traffic lights stopped working at many intersections','r'],
['The bakery received a five-star review in a national magazine','lines began forming outside its door every morning','r'],
['The roads were covered in ice','the school district canceled classes for the day','r'],
['The team practiced every day for months','it played with remarkable confidence in the final game','r'],
['The factory released chemicals into the river','many of the fish downstream died','r'],
['The movie received glowing reviews from critics','theaters added extra showings to meet demand','r'],
['The library extended its hours until midnight','more students began studying there in the evening','r'],
['The old pipes in the building were made of lead','the city required the owners to replace them','r'],
['The comet passed unusually close to Earth','it was visible to the naked eye for several nights','r'],
['The museum began offering free admission on Sundays','attendance on those days nearly tripled','r'],
['The new phone is lighter than the previous model','it has a larger screen','a'],
['The national park protects rare species of birds','it preserves several ancient rock carvings','a'],
['The community center offers free language classes','it provides job training for adults','a'],
['Walking regularly improves heart health','it can reduce stress','a'],
['The restaurant grows its own herbs on the roof','it buys its vegetables from nearby farms','a'],
['The bridge carries thousands of cars each day','it has a separate lane for bicycles','a'],
['The scientist published dozens of research papers','she mentored many young researchers','a'],
['The city repaved its main roads','it added new crosswalks near every school','a'],
['The museum\'s new exhibit features ancient jewelry','it includes interactive displays for children','a'],
['The car runs entirely on electricity','its seats are made from recycled materials','a'],
['Some animals change color with the seasons','the arctic fox\'s coat turns from brown in summer to white in winter','e'],
['Many musical instruments are made from wood','violins are typically made from spruce and maple','e'],
['Some birds appear to recognize themselves in a mirror','magpies have passed mirror tests in laboratory studies','e'],
['Many English words come from Arabic','the word "algebra" comes from an Arabic term','e'],
['Some plants trap and digest insects','the Venus flytrap snaps its leaves shut when an insect touches them','e'],
['Several ancient wonders no longer exist','the Lighthouse of Alexandria was destroyed by earthquakes centuries ago','e'],
['Some metals are extremely rare','platinum is far rarer than gold in Earth\'s crust','e'],
['Many sports have changed their rules over time','early basketball games were played with peach baskets instead of hoops with open nets','e'],
['Some insects travel remarkable distances','desert locusts can fly more than 100 kilometers in a single day','e'],
['Some foods can last for an extremely long time','honey found in ancient Egyptian tombs was still edible thousands of years later','e']
];
const TR={c:['However,'],r:['As a result,','Consequently,','Therefore,'],a:['Additionally,','Moreover,','In addition,'],e:['For example,','For instance,']};
const KO={c:'대조(앞 내용과 반대되는 사실)',r:'인과(앞 내용의 결과)',a:'첨가(같은 방향의 사실을 하나 더)',e:'예시(앞 일반 진술의 구체적 사례)'};

/* 문장 경계 */
P.forEach(([a,b],i)=>{const w=a.split(' '),lw=w.pop(),head=w.join(' '),bw=b.split(' '),b1=bw.shift(),rest=bw.join(' ');
 if(i%2===0){add(`g-bound-${i+1}`,{d:'S',lv:'both',p:`${head} ______ ${b}.`,q:'SE',c:[lw+';',lw+',',lw,lw+', and,'],a:0,e:'앞(…'+lw+')과 뒤 모두 주어와 동사를 갖춘 독립절입니다. 두 독립절은 세미콜론으로 잇습니다. 쉼표만 쓰면 comma splice, 아무것도 없으면 run-on, and 뒤의 쉼표는 불필요한 문장부호 오류입니다.'})}
 else add(`g-bound-${i+1}`,{d:'S',lv:'both',p:`${head} ______ ${rest}.`,q:'SE',c:[`${lw}. ${cap(b1)}`,`${lw}, ${b1}`,`${lw} ${b1}`,`${lw}, and, ${b1}`],a:0,e:'앞뒤 모두 독립절이므로 마침표로 두 문장을 나눕니다. 쉼표만 쓰면 comma splice, 아무것도 없으면 run-on, and 뒤의 쉼표는 오류입니다.'})});

/* 연결어 */
let _kP;P.forEach(([a,b,r],i)=>{if(i===80){_kP=rnd;rnd=mk(880101)}const right=pick(TR[r]),wrong=Object.keys(TR).filter(k=>k!==r).map(k=>pick(TR[k]));
 add(`g-trans-${i+1}`,{d:'E',lv:'both',p:`${a}. ______ ${b}.`,q:'T',c:[right,...wrong],a:0,e:`두 문장의 관계는 ${KO[r]}입니다. 따라서 ${right.replace(',','')}가 알맞습니다.`})});

if(_kP)rnd=_kP;
/* ---------- 주어-동사 수 일치 ---------- */
const A=[
['The collection of antique maps',0,'displayed in the library\'s main hall.','b'],['The paintings in the museum\'s west wing',1,'on loan from a private collector.','b'],
['The list of finalists for the award',0,'posted on the school\'s website.','b'],['The students in the advanced chemistry class',1,'required to wear safety goggles.','b'],
['A bouquet of yellow roses',0,'placed on each table at the reception.','b'],['The results of the latest survey',1,'expected to be released next week.','b'],
['The trees along the river',1,'home to dozens of species of birds.','b'],['Each of the volunteers',0,'responsible for one section of the trail.','b'],
['The bridges in the old part of the city',1,'more than three hundred years old.','b'],['The cost of the new uniforms',0,'higher than the team had expected.','b'],
['The keys to the storage room',1,'kept in the main office.','b'],['The quality of the photographs',0,'remarkable given the age of the camera.','b'],
['The instructions for assembling the desk',1,'printed in five languages.','b'],['One of the town\'s oldest buildings',0,'a stone church built in the 1700s.','b'],
['The fossils discovered at the site',1,'believed to be about 70 million years old.','b'],['The team of engineers',0,'confident that the bridge will open on schedule.','b'],
['The members of the choir',1,'rehearsing for their spring concert.','b'],['The number of electric cars on the road',0,'growing every year.','b'],
['The windows in the old classroom',1,'too high for most students to reach.','b'],['The basket of fresh peaches',0,'a gift from the farmers next door.','b'],
['The flock of geese',0,'spotted near the lake last week.','p'],['The letters found in the attic',1,'written by the author\'s grandmother in the 1920s.','p'],
['The herd of elephants',0,'seen crossing the river early yesterday morning.','p'],['The artifacts uncovered at the dig site',1,'sent to the national museum last spring.','p'],
['The report on the city\'s water supply',0,'completed in 2019.','p'],['The violins used in last night\'s concert',1,'made by a famous Italian craftsman.','p'],
['The stack of unopened letters',0,'discovered behind the bookshelf last month.','p'],['The players on the winning team',1,'honored at a ceremony on Friday.','p'],
['The committee',0,'approved the new budget after months of debate.','h'],['The scientists at the research station',1,'collected ice samples for over a decade.','h'],
['The city\'s public library',0,'offered free classes for adults since 2015.','h'],['The workers at the factory',1,'voted to accept the new contract.','h'],
['The price of concert tickets',0,'risen sharply over the past five years.','h'],['The researchers studying the coral reef',1,'noticed signs of recovery in recent years.','h'],
['Neither of the proposals',0,'received enough votes to pass.','h'],['The houses on Maple Street',1,'stood for more than a century.','h'],
['The author of the popular mystery series',0,'written fifteen novels so far.','h'],['The tomatoes in the community garden',1,'grown larger than expected this summer.','h'],
['Everyone on the hiking trip',0,'agreed to leave at dawn.','h'],['The leaders of the two countries',1,'met three times this year.','h'],
['The list of ingredients',0,'printed on the back of the box.','b'],['The flowers in the window box',1,'blooming earlier than usual this spring.','b'],
['The sound of the waves',0,'soothing to many visitors.','b'],['The paintings by the young artist',1,'now worth thousands of dollars.','b'],
['A set of wooden blocks',0,'the most popular toy in the classroom.','b'],['The doors of the old church',1,'made of carved oak.','b'],
['The history of the region\'s rivers',0,'the subject of a new documentary.','b'],['The cars parked along the street',1,'required to move by 8:00 a.m.','b'],
['The supply of fresh water',0,'running low after the drought.','b'],['The coaches of the team',1,'meeting with parents tonight.','b'],
['The box of old photographs',0,'found in the attic last winter.','p'],['The windows in the classroom',1,'replaced over the summer.','p'],
['The crew of the ship',0,'praised for its quick response to the storm.','p'],['The songs on the band\'s first album',1,'recorded in a single week.','p'],
['The cost of textbooks',0,'increased steadily for a decade.','h'],['The members of the city council',1,'debated the proposal for months.','h'],
['A group of volunteers',0,'cleaned the beach every weekend this year.','h'],['The students in the robotics club',1,'built three robots this year.','h'],
['The flock of geese',0,'returned to the same lake every spring for years.','h'],['The paintings in the hallway',1,'hung there since the school opened.','h']
];
const VC={b:[['is','are','were','have been'],['are','is','was','has been']],p:[['was','were','are','have been'],['were','was','is','has been']],h:[['has','have','are','were'],['have','has','is','was']]};
A.forEach(([s,pl,rest,t],i)=>{const head=s.replace(/^(The|A|Each|One|Neither|Everyone)\b/,'$1');
 add(`g-agree-${i+1}`,{d:'S',lv:/^(Neither|Each|One|The number|Everyone)/.test(s)?'sat':'both',p:`${s} ______ ${rest}`,q:'SE',c:VC[t][pl],a:0,
 e:`주어의 핵심은 "${head.split(/ (of|in|on|along|to|for|at|from|by|parked|used|found|uncovered|discovered|studying)\b/)[0]}"(${pl?'복수':'단수'})입니다. 뒤에 붙은 수식어의 명사에 속지 마세요. ${t==='p'?'과거를 나타내므로':t==='h'?'현재완료이므로':'현재 시제이므로'} ${VC[t][pl][0]}가 정답입니다.`})});

/* ---------- 대명사 its / their ---------- */
const N=[
['The company announced that ______ new headquarters will open next year.',0],['The city council released ______ annual budget on Monday.',0],
['The museum is celebrating ______ hundredth anniversary this year.',0],['The school band won first place for ______ performance at the state festival.',0],
['The committee published ______ final report last week.',0],['The orchestra will begin ______ summer tour in June.',0],
['The bakery changed ______ hours so that it opens earlier on weekends.',0],['The university updated ______ admissions requirements this fall.',0],
['The team lost ______ first game of the season but won the next five.',0],['The hospital expanded ______ emergency room to serve more patients.',0],
['Each of the hotels offers free breakfast to ______ guests.',0],['The old oak tree lost most of ______ leaves in the storm.',0],
['The two companies merged, and ______ combined workforce now exceeds 5,000 people.',1],['The students presented ______ research at the science fair.',1],
['The volunteers were thanked for ______ hard work after the flood.',1],['Both museums waived ______ entrance fees during the holiday.',1],
['The players celebrated ______ victory with a parade through town.',1],['The neighbors worked together to repair ______ fences after the storm.',1],
['The researchers published ______ findings in a medical journal.',1],['Many birds build ______ nests high in tall trees.',1],
['The twins celebrated ______ birthday at the beach.',1],['The farmers sold ______ vegetables at the weekend market.',1],
['The scientists shared ______ data with labs around the world.',1],['The hikers refilled ______ water bottles at a mountain stream.',1],
['The bakery donated ______ leftover bread to a local shelter.',0],['The government announced ______ new energy policy on Tuesday.',0],
['The jury reached ______ verdict after two days of discussion.',0],['The bridge is famous for ______ bright red color.',0],
['The club elected ______ new president last week.',0],['The species is known for ______ unusual mating dance.',0],
['The sisters opened ______ first restaurant in 2010.',1],['The engineers tested ______ design in a wind tunnel.',1],
['Both companies reported ______ earnings on the same day.',1],['The visitors left ______ coats in the front hall.',1],
['The puppies chased ______ tails around the yard.',1],['The two authors signed copies of ______ book after the talk.',1]
];
N.forEach(([s,pl],i)=>add(`g-pron-${i+1}`,{d:'S',lv:'both',p:s,q:'SE',c:pl?['their','its','they\'re','there']:['its','their','it\'s','its\''],a:0,
 e:pl?'가리키는 대상이 복수이므로 복수 소유격 their를 씁니다. they\'re는 they are, there는 장소를 나타냅니다.':'가리키는 대상이 단수(하나의 단체·사물)이므로 단수 소유격 its를 씁니다. it\'s는 it is의 줄임말이고, its\'는 없는 형태입니다.'}));

/* ---------- 표 근거 고르기 ---------- */
const f0=v=>v.toLocaleString('en-US');
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const TB=[
 {one:'library',many:'libraries',names:['Oak Street Library','Central Library','Riverside Library','Hillcrest Library'],m:'monthly visits',lo:800,hi:4000,
  say:v=>`${f0(v)} monthly visits`,sh:f0,more:'more monthly visits',most:'the most monthly visits',least:'the fewest monthly visits',du:v=>`${f0(v)} visits`},
 {one:'town',many:'towns',names:['Town A','Town B','Town C','Town D'],m:'recycling rate',lo:12,hi:60,
  say:v=>`a recycling rate of ${v}%`,sh:v=>v+'%',more:'a higher recycling rate',most:'the highest recycling rate',least:'the lowest recycling rate',du:v=>`${v} percentage points`},
 {one:'farm',many:'farms',names:['Farm P','Farm Q','Farm R','Farm S'],m:'apple harvest',lo:40,hi:300,
  say:v=>`an apple harvest of ${f0(v)} tons`,sh:v=>f0(v)+' tons',more:'a larger apple harvest',most:'the largest apple harvest',least:'the smallest apple harvest',du:v=>`${f0(v)} tons`},
 {one:'school',many:'schools',names:['North School','South School','East School','West School'],m:'average reading score',lo:60,hi:95,
  say:v=>`an average reading score of ${v}`,sh:String,more:'a higher average reading score',most:'the highest average reading score',least:'the lowest average reading score',du:v=>`${v} points`},
 {one:'park',many:'parks',names:['Elm Park','Lakeside Park','Pine Park','Meadow Park'],m:'average weekend visitors',lo:150,hi:2000,
  say:v=>`an average of ${f0(v)} weekend visitors`,sh:f0,more:'more weekend visitors',most:'the most weekend visitors',least:'the fewest weekend visitors',du:v=>`${f0(v)} visitors`},
 {one:'store',many:'stores',names:['Store 1','Store 2','Store 3','Store 4'],m:'weekly online orders',lo:90,hi:900,
  say:v=>`${f0(v)} weekly online orders`,sh:f0,more:'more weekly online orders',most:'the most weekly online orders',least:'the fewest weekly online orders',du:v=>`${f0(v)} orders`}];
const distinct=a=>new Set(a).size===a.length;
let _kT;for(let i=0;i<1500;i++){if(i===72){_kT=rnd;rnd=mk(880202)}if(i===144)rnd=mk(880212);if(i===216)rnd=mk(880222);if(i===500)rnd=mk(880232);const t=TB[i%TB.length],ents=shuf(t.names).slice(0,i%3===2?4:3);
 if(i%2===0){
  let v;do{v=ents.map(()=>ri(t.lo,t.hi))}while(!distinct(v));
  const k=v.indexOf(Math.max(...v)),lo=v.indexOf(Math.min(...v)),X=ents[k],oth=ents.map((e,j)=>j).filter(j=>j!==k),[a,b]=oth;
  const tbl=`<table><tr><th>${cap(t.one)}</th><th>${cap(t.m)}</th></tr>${ents.map((e,j)=>`<tr><td>${e}</td><td>${t.sh(v[j])}</td></tr>`).join('')}</table>`;
  const hiab=v[a]>v[b]?[a,b]:[b,a];
  add(`g-tbl-${i+1}`,{d:'I',lv:'both',p:`A student is comparing ${ents.length} ${t.many}.${tbl}The student claims that ${X} had ${t.most} of the ${t.many} shown.`,q:'Which choice most effectively uses data from the table to support the student\'s claim?',
   c:[`${X} had ${t.say(v[k])}, compared with ${list(oth.map(j=>`${t.sh(v[j])} for ${ents[j]}`))}.`,`${ents[lo]} had ${t.least} of the ${t.many} shown.`,`${ents[a]} had ${t.say(v[a])}.`,`${ents[hiab[0]]} had ${t.more} than ${ents[hiab[1]]} did.`],a:0,
   e:`"가장 많다/높다"를 보이려면 ${X}의 값을 다른 모든 항목과 비교해야 합니다. 나머지 보기는 표의 내용과 맞지만 ${X}가 1위라는 주장을 입증하지 못합니다.`});
 }else{
  const y1=pick([2012,2014,2015,2016]),y2=y1+pick([5,6,8]),span=Math.round((t.hi-t.lo)/2);let base,inc;
  do{base=ents.map(()=>ri(t.lo,t.lo+span));inc=ents.map(()=>ri(2,Math.max(8,Math.round(span/3))))}while(!distinct(inc)||!distinct(base));
  const k=inc.indexOf(Math.max(...inc)),X=ents[k],v2=base.map((b,j)=>b+inc[j]),hi1=base.indexOf(Math.max(...base)),oth=ents.map((e,j)=>j).filter(j=>j!==k),j2=oth[oth.length-1];
  const tbl=`<table><tr><th>${cap(t.one)}</th><th>${y1}</th><th>${y2}</th></tr>${ents.map((e,j)=>`<tr><td>${e}</td><td>${t.sh(base[j])}</td><td>${t.sh(v2[j])}</td></tr>`).join('')}</table>`;
  add(`g-tbl-${i+1}`,{d:'I',lv:i%4===1?'sat':'both',p:`A student is comparing the ${t.m} of ${ents.length} ${t.many} in ${y1} and ${y2}.${tbl}The student claims that, of the ${t.many} shown, ${X} had the largest increase in ${t.m} from ${y1} to ${y2}.`,q:'Which choice most effectively uses data from the table to support the student\'s claim?',
   c:[`From ${y1} to ${y2}, ${X}'s ${t.m} rose by ${t.du(inc[k])}, compared with ${list(oth.map(j=>`${t.du(inc[j])} for ${ents[j]}`))}.`,`${ents[hi1]} had ${t.most} in ${y1}.`,`${ents[j2]} had ${t.say(v2[j2])} in ${y2}.`,`Every ${t.one} shown had ${t.more} in ${y2} than in ${y1}.`],a:0,
   e:`주장은 "증가폭이 가장 크다"입니다. ${y2} − ${y1} 차이를 비교해야 합니다: ${ents.map((e,j)=>`${e} +${t.sh(inc[j])}`).join(', ')}. 특정 해의 수준이나 "모두 늘었다"는 증가폭 비교가 아닙니다.`});
 }}

if(_kT)rnd=_kT;
/* ---------- 노트 종합(두 대상 비교) ---------- */
const SY=[{t:'bridge',nm:n=>`the ${n} Bridge`,v:'spans',sfx:'',u:'meters',cmp:'longer',lo:200,hi:3000},
 {t:'tower',nm:n=>`the ${n} Tower`,v:'rises',sfx:'',u:'meters',cmp:'taller',lo:60,hi:600},
 {t:'lake',nm:n=>`Lake ${n}`,v:'reaches a depth of',sfx:'',u:'meters',cmp:'deeper',lo:20,hi:600},
 {t:'river',nm:n=>`the ${n} River`,v:'flows for',sfx:'',u:'kilometers',cmp:'longer',lo:120,hi:3200},
 {t:'tunnel',nm:n=>`the ${n} Tunnel`,v:'runs for',sfx:'',u:'meters',cmp:'longer',lo:500,hi:15000},
 {t:'dam',nm:n=>`the ${n} Dam`,v:'is',sfx:' tall',u:'meters',cmp:'taller',lo:40,hi:300}];
const NM=['Halden','Morrow','Vesta','Corran','Lindell','Ashby','Pellam','Tarrow','Quillon','Brenna','Ostrow','Kesh','Marlow','Aldren','Fenwick','Rosk'];
const RG=['the northern province of Arvel','the coastal region of Senna','the highlands of Doral','the valley of Imra','the eastern district of Calto','the river basin of Ludra'];
for(let i=0;i<1500;i++){if(i===72)rnd=mk(880303);if(i===144)rnd=mk(880313);if(i===216)rnd=mk(880323);if(i===500)rnd=mk(880333);const s=SY[i%SY.length],[n1,n2]=shuf(NM).slice(0,2),[r1,r2]=shuf(RG).slice(0,2);let v1=ri(s.lo,s.hi),v2=ri(s.lo,s.hi);if(Math.abs(v1-v2)<10)continue;
 const A1=s.nm(n1),A2=s.nm(n2),big=v1>v2?[A1,v1,r1]:[A2,v2,r2],sm=v1>v2?[A2,v2]:[A1,v1],d=big[1]-sm[1],m=v=>`${f0(v)} ${s.u}${s.sfx}`;
 const notes=`<ul><li>${cap(A1)} is located in ${r1}.</li><li>It ${s.v} ${m(v1)}.</li><li>${cap(A2)} is located in ${r2}.</li><li>It ${s.v} ${m(v2)}.</li></ul>`;
 const goal=i%2?`emphasize how much ${s.cmp} ${big[0]} is than ${sm[0]}`:`compare the two ${s.t}s`;
 add(`g-syn-${i+1}`,{d:'E',lv:i%3===0?'sat':'both',p:`While researching a topic, a student has taken the following notes:${notes}`,q:`The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
  c:[`At ${f0(big[1])} ${s.u}, ${big[0]} is ${f0(d)} ${s.u} ${s.cmp} than ${sm[0]}, which ${s.v} ${m(sm[1])}.`,`${cap(big[0])} is located in ${big[2]}.`,`${cap(sm[0])} ${s.v} ${m(sm[1])}.`,`Both ${A1} and ${A2} are ${s.t}s.`],a:0,
  e:`목표는 두 ${s.t}의 수치를 비교하는 것입니다. 두 값(${f0(big[1])}, ${f0(sm[1])})과 차이(${f0(d)})를 함께 제시한 보기만 목표를 달성합니다. 위치나 한쪽 수치만 말하면 비교가 되지 않습니다.`});
}

window.RWBANK=Object.assign(window.RWBANK||{},{P,TR,KO});
window.QX=(window.QX||[]).concat(out);
})();
