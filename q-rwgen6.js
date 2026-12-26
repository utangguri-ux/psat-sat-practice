/* Reading & Writing — 템플릿 6 (필요할 때만 만드는 문제 은행 전용): 소유격, 주어·동사 수 일치, 대명사 일치, 시제, 문장 경계,
   비교·대조 연결어, 인물 노트 종합, 두 장소 비교 노트, 표 자료 근거, 논리적 추론.
   문장 재료는 직접 쓴 것이고 정답은 규칙으로 정해집니다. 정답은 항상 c[0]이며 보기는 출제할 때 섞입니다. ID: x-템플릿-번호 */
(function(){
const mk=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mk(1);
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1),com=v=>v.toLocaleString('en-US');
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
const R=window.RMK=window.RMK||{};
const reg=(k,fn)=>{R[k]={run:(sd,i)=>{rnd=mk(sd);let o=null;try{o=fn(i)}catch(e){o=null}return o}}};

const FN=['Ana','Leo','Mira','Tomas','Priya','Kenji','Sofia','Daniel','Amara','Yusuf','Elena','Marcus','Ines','Hana','Omar','Clara','Ravi','Nadia','Felix','Lucia','Jonah','Aiko','Mateo','Zara','Samuel','Leila','Victor','Rosa','Theo','Noor','Bianca','Kofi','Freya','Arjun','Mei','Pablo','Selin','Tariq','Greta','Jun'];
const LN=['Ruiz','Park','Okafor','Lindqvist','Haddad','Moreau','Tanaka','Silva','Novak','Mensah','Costa','Varga','Reyes','Kowalski','Nakamura','Osei','Duarte','Petrov','Abara','Holm','Castillo','Bauer','Iyer','Quinn','Sato','Weller','Achebe','Larsen','Morales','Chen','Dubois','Yilmaz','Ferreira','Kaur','Olsen','Rossi','Banda','Kim','Ortega','Hughes'];
const NM=()=>[pick(FN),pick(LN)];
const PA=['Ash','Mill','Cedar','Stone','River','Oak','Fair','Green','Clear','North','Elm','Red','Pine','Bright','Silver','West','Maple','Hollow','Lake','Copper','Willow','Fern'];
const PB=['ford','brook','field','ton','dale','haven','ville','port','ridge','wood','bury','mouth','stead','gate'];
const PL=()=>pick(PA)+pick(PB);
const two=()=>{const a=PL();let b=PL();while(b===a)b=PL();return [a,b]};
const PR=[['novelist',['published a novel about a fishing village','won a major literary prize','wrote a series of books about migration']],
 ['chemist',['developed a cheaper way to purify water','found a new method for making plastics from plants','won an award for research on batteries']],
 ['architect',['designed a new public library','won a competition to redesign a harbor','built a school almost entirely from recycled materials']],
 ['astronomer',['discovered a comet','mapped hundreds of distant galaxies','identified a new type of variable star']],
 ['composer',['wrote music for a dozen films','premiered a symphony inspired by ocean sounds','won an award for a piece for solo piano']],
 ['photographer',['documented life in remote mountain villages','won a prize for images of wildfires','published a book of portraits of farmers']],
 ['engineer',['designed a bridge that can withstand strong earthquakes','developed a low-cost water pump','helped build a high-speed rail line']],
 ['historian',['wrote a history of the region\'s textile mills','uncovered letters written by a city\'s founders','published a study of ancient trade routes']],
 ['marine biologist',['completed a ten-year study of coral reefs','described a new species of deep-sea fish','tracked the migration of humpback whales']],
 ['painter',['painted a series of large murals','exhibited work in more than twenty countries','completed a series of desert landscapes']],
 ['economist',['studied the effects of minimum-wage laws','wrote an influential book on trade','won an award for research on poverty']],
 ['sculptor',['created a bronze statue for a city square','carved a series of figures from driftwood','won a prize for an outdoor installation']],
 ['geologist',['mapped the faults beneath a valley','studied volcanoes on three continents','found evidence of an ancient lake']],
 ['poet',['published a collection of poems about rivers','won a national prize for poetry','translated ancient poems into modern language']],
 ['physician',['opened a free clinic','developed a new treatment for burns','led a campaign to vaccinate children']],
 ['filmmaker',['directed a documentary about honeybees','won an award for a short film','made a series of films about city life']]];
const CT=['Brazilian','Ghanaian','Norwegian','Indian','Japanese','Mexican','Kenyan','Polish','Chilean','Egyptian','Canadian','Peruvian','Vietnamese','Portuguese','Turkish','Irish','Nigerian','Argentine','Swedish','Moroccan'];

/* ---------- 소유격: 단수 's vs 복수 s' (S) ---------- */
const PN=[['satellite','satellites','images'],['weather station','weather stations','readings'],['sensor','sensors','measurements'],['telescope','telescopes','observations'],['research team','research teams','field notes'],['laboratory','laboratories','test results'],['newspaper','newspapers','reports'],['camera','cameras','footage'],['radio station','radio stations','broadcasts'],['observatory','observatories','records'],['drone','drones','photographs'],['survey crew','survey crews','maps']];
const NUMW=['Two','Three','Four','Five','Several','Six','Seven','Eight'];
reg('poss',i=>{const [sg,pl,obj]=pick(PN),plural=rnd()<.5,[fn,ln]=NM(),v=plural?'compared':pick(['analyzed','reviewed','studied','summarized']),ev=pick(['the storm','the drought','the flood','the heat wave','the wildfire','the eclipse','the hurricane','the blizzard','the dust storm','the volcanic eruption']);
 const pos=plural?pl+"'":sg+"'s";
 const first=plural?`${pick(NUMW)} ${pl} documented ${ev}.`:`Only one ${sg} documented ${ev}.`;
 const c=plural?[pos,sg+"'s",pl,pl+"'s"]:[pos,pl+"'",pl,pl+"'s"];if(new Set(c).size<4)return null;
 return{p:`${first} ${fn} ${ln} later ${v} the ______ ${obj} to understand how ${ev} unfolded.`,q:'SE',c,
  e:plural?`앞 문장에서 ${pl}(복수)가 기록했다고 했으므로 복수 소유격 "${pos}"가 필요합니다. "${pl}"는 소유격이 아니어서 뒤의 명사 ${obj}를 꾸밀 수 없고, "${pl}'s"는 틀린 형태입니다.`:`앞 문장에서 ${sg} 하나만 기록했다고 했으므로 단수 소유격 "${pos}"가 필요합니다. 복수 소유격 "${pl}'"이나 소유격이 아닌 "${pl}"는 맞지 않습니다.`}});

/* ---------- 주어·동사 수 일치 (사이에 낀 수식어) (S) ---------- */
const HD=[['collection',0],['set',0],['box',0],['archive',0],['crate',0],['assortment',0],['boxes',1],['crates',1],['cartons',1],['chests',1],['sets',1],['collections',1]];
const THG=[['handwritten','letters'],['rare','coins'],['faded','photographs'],['hand-drawn','maps'],['heirloom','seeds'],['illustrated','manuscripts'],['woven','textiles'],['vintage','postcards'],['delicate','seashells'],['early','recordings'],['antique','buttons'],['pressed','flowers']];
const CMPL=[['on display in the museum\'s main hall','be'],['part of the university\'s permanent collection','be'],['available to researchers by appointment','be'],['stored in a climate-controlled room','be'],['the focus of a new exhibition','be'],['several items that historians had never seen','contain'],['objects from at least four different centuries','contain'],['in excellent condition','remain'],['popular with visiting students','remain'],['the attention of scholars from many countries','attract']];
const VF={be:[['is','are'],['has been','have been'],['was','were']],contain:[['contains','contain'],['has contained','have contained'],['is containing','are containing']],remain:[['remains','remain'],['has remained','have remained'],['is remaining','are remaining']],attract:[['attracts','attract'],['has attracted','have attracted'],['is attracting','are attracting']]};
reg('sva',i=>{const [h,pl]=pick(HD),[m,th]=pick(THG),[cm,vb]=pick(CMPL),[fn,ln]=NM(),F=VF[vb],o=1-pl;
 const right=F[0][pl],c=[right,F[0][o],F[1][o],F[2][o]];if(new Set(c).size<4)return null;
 const intro=pick(['Today,','Currently,','At present,',`According to curator ${fn} ${ln}, at present`]);
 return{p:`${intro} the ${h} of ${m} ${th} donated by the ${pick(LN)} family ______ ${cm}.`,q:'SE',c,
  e:`동사의 주어는 바로 앞의 "${th}"가 아니라 "${h}"입니다. "${h}"는 ${pl?'복수':'단수'}이므로 ${pl?'복수':'단수'} 동사 "${right}"이 맞습니다. 나머지 보기는 모두 ${pl?'단수':'복수'} 주어에 쓰는 형태입니다.`}});

/* ---------- 대명사·지시어 일치 (S) ---------- */
const OS=[['the city council','the city councils of the region',['budget','zoning rules','meeting schedule']],['the museum','the two museums',['admission policy','hours','loan program']],['the company','the three companies',['hiring plan','safety guidelines','annual report']],['the orchestra','the orchestras in the festival',['concert season','rehearsal schedule','ticket prices']],['the school board','the neighboring school boards',['calendar','dress code','reading program']],['the research institute','the two research institutes',['data-sharing policy','funding priorities','training program']],['the library','the town\'s libraries',['late-fee policy','opening hours','e-book collection']],['the airline','the largest airlines',['baggage rules','flight schedule','loyalty program']]];
reg('pron',i=>{const [sg,pl,objs]=pick(OS),plural=rnd()<.5,o=pick(objs),yr=ri(2005,2024),vb=pick(['revised','updated','announced changes to','published','simplified']);
 const S=plural?pl:sg;
 return{p:`In ${yr}, ${S} ${vb} ______ ${o} after a series of public meetings.`,q:'SE',c:plural?['their',"its","it's","they're"]:['its','their',"it's","they're"],
  e:plural?`가리키는 대상 "${pl}"는 복수이므로 복수 소유 대명사 "their"가 맞습니다. "it's"는 "it is", "they're"는 "they are"의 줄임말입니다.`:`가리키는 대상 "${sg}"는 하나의 기관(단수)이므로 단수 소유 대명사 "its"가 맞습니다. "it's"는 "it is"의 줄임말이고 "their"는 복수를 가리킵니다.`}});

/* ---------- 동사 시제 (S) ---------- */
/* [원형, 과거, 과거분사, 3인칭 현재, 목적어, 장소(1)/주제(0)] */
const VB=[['write','wrote','written','writes','a report on',0],['begin','began','begun','begins','a study of',0],['give','gave','given','gives','a lecture about',0],['teach','taught','taught','teaches','a course on',0],['lead','led','led','leads','a workshop on',0],
 ['lead','led','led','leads','an expedition to',1],['draw','drew','drawn','draws','a map of',1],['take','took','taken','takes','photographs of',1],['build','built','built','builds','a scale model of',1]];
const TOP=[['glacier retreat','urban gardens','the region\'s bird population','desert plants','ancient pottery','local dialects','the harbor\'s history','river pollution'],['the river delta','the coastal wetlands','an old mining town','the northern islands','a remote valley','the city harbor','a mountain village','the salt flats']];
reg('tense',i=>{const [b,pa,pp,s3,obj,pl]=pick(VB),[fn,ln]=NM(),[pr]=pick(PR),tp=pick(TOP[pl]),mode=ri(0,2),y=ri(1950,2019);
 if(mode===0)return{p:`In ${y}, ${pr} ${fn} ${ln} ______ ${obj} ${tp}, a project that shaped much of ${ln}'s later work.`,q:'SE',c:[pa,'has '+pp,'will '+b,s3],
  e:`"In ${y}"는 이미 끝난 과거의 특정 시점이므로 단순 과거 "${pa}"가 맞습니다. 현재완료(has ${pp})는 특정 과거 연도와 함께 쓰지 않습니다.`};
 if(mode===1)return{p:`Since ${y}, ${pr} ${fn} ${ln} ______ ${obj} ${tp} nearly every year, and ${ln} plans to continue.`,q:'SE',c:['has '+pp,pa,'had '+pp,'will '+b],
  e:`"Since ${y}"는 과거부터 지금까지 이어지는 기간을 나타내므로 현재완료 "has ${pp}"가 맞습니다.`};
 return{p:`By the time ${pr} ${fn} ${ln} retired in ${y+ri(5,30)}, ${ln} ______ ${obj} ${tp} more than a dozen times.`,q:'SE',c:['had '+pp,'has '+pp,s3,'will have '+pp],
  e:`은퇴한 과거 시점보다 더 먼저 일어난 일을 말하므로 과거완료 "had ${pp}"가 맞습니다.`}});

/* ---------- 문장 경계: 쉼표 연결 오류 피하기 (S) ---------- */
const BD=[['took','years to complete','the','book','is now taught in many schools'],['took','decades to finish','the','bridge','now carries thousands of cars each day'],['required','careful planning','the','festival','drew more visitors than ever'],['received','little attention at first','the','study','is now widely cited'],['faced','many delays','the','museum','finally opened to the public'],['used','only recycled materials','the','building','won a design award'],['involved','hundreds of volunteers','the','survey','covered every county in the state'],['relied on','new satellite data','the','map','is the most detailed ever made']];
reg('bound',i=>{const [v,rest,art,nn,cl]=pick(BD),[fn,ln]=NM(),[pr]=pick(PR),lastw=rest.split(' ').pop(),pre=rest.split(' ').slice(0,-1).join(' '),per=rnd()<.5;
 const right=per?`${lastw}. The`:`${lastw}; the`;
 return{p:`${fn} ${ln}'s ${nn} project ${v} ${pre} ______ ${nn} ${cl}.`,q:'SE',c:[right,`${lastw}, the`,`${lastw} the`,`${lastw}, thus the`],
  e:`빈칸 앞(“…${v} ${rest}”)과 뒤(“the ${nn} ${cl}”)는 각각 완전한 문장입니다. 두 문장은 ${per?'마침표로':'세미콜론으로'} 나눠야 합니다. 쉼표만 쓰거나(쉼표 연결 오류), 아무것도 쓰지 않거나, 쉼표 + thus는 모두 틀립니다.`}});

/* ---------- 비교·대조·예시 연결어 (E) ---------- */
const MT=[['average yearly rainfall','millimeters',400,1600],['number of public libraries','',4,60],['share of residents who bike to work','percent',2,40],['average commute time','minutes',12,70],['number of farmers markets','',3,45],['number of honeybee colonies','',200,5000],['number of hotel rooms','',300,9000],['average summer temperature','degrees Celsius',18,36]];
reg('trans2',i=>{const [m,u0,lo,hi]=pick(MT),u=u0?' '+u0:'',[A,B]=two(),y=ri(2010,2023),k=ri(0,2);const v1=ri(lo,hi);
 if(k===0){const v2=Math.max(lo>10?Math.round(lo/2):1,Math.round(v1*(ri(15,45)/100)));if(v2>=v1)return null;
  return{p:`In ${y}, the ${m} in ${A} was ${com(v1)}${u}. ______ the ${m} in nearby ${B} was only ${com(v2)}${u}.`,q:'T',c:['In contrast,','Similarly,','For example,','As a result,'],
   e:`${A}(${com(v1)})와 ${B}(${com(v2)})의 차이를 보여 주므로 대조의 "In contrast"가 맞습니다.`}}
 if(k===1){const v2=v1+Math.round(v1*ri(-3,3)/100);
  return{p:`In ${y}, the ${m} in ${A} was ${com(v1)}${u}. ______ the ${m} in nearby ${B} was ${v2===v1?'also':'nearly the same,'} ${com(v2)}${u}.`,q:'T',c:['Similarly,','In contrast,','For instance,','Consequently,'],
   e:`두 곳의 값(${com(v1)}, ${com(v2)})이 거의 같다는 유사점을 잇는 문장이므로 "Similarly"가 맞습니다.`}}
 const v0=Math.max(1,Math.round(v1*ri(40,80)/100));if(v0>=v1)return null;
 return{p:`Across the region, the ${m} rose sharply between ${y-8} and ${y}. ______ in ${A}, it increased from ${com(v0)} to ${com(v1)}${u}.`,q:'T',c:['For example,','In contrast,','Nevertheless,','Instead,'],
  e:`앞 문장의 일반적인 경향(지역 전체 증가)에 대한 구체적인 사례(${A})를 드는 문장이므로 "For example"이 맞습니다.`}});

/* ---------- 인물 노트 종합 (E) ---------- */
reg('syn2',i=>{const [pr,acts]=pick(PR),act=pick(acts),nat=pick(CT),[fn,ln]=NM(),N=fn+' '+ln,y=ri(1975,2022),by=y-ri(24,60),city=PL(),goal=ri(0,2);
 const notes=`While researching a topic, a student has taken the following notes:<ul><li>${N} is ${an(nat)} ${nat} ${pr}.</li><li>${ln} was born in ${by} in ${city}.</li><li>In ${y}, ${ln} ${act}.</li></ul>`;
 const S1=`${nat} ${pr} ${N} ${act} in ${y}.`,S2=`In ${y}, ${ln} ${act}.`,S3=`${N} was born in ${by} and is ${an(pr)} ${pr}.`,S4=`${ln} ${act}.`,S5=`${N} is ${an(nat)} ${nat} ${pr} who was born in ${city}.`;
 const G=[[`introduce ${N} to an audience unfamiliar with ${ln} and describe one of ${ln}'s accomplishments`,S1,[S2,S4,S5],`누구인지(국적·직업·이름)와 업적을 모두 담은 문장은 이것뿐입니다.`],
  [`emphasize the year in which ${ln} ${act}`,S2,[S3,S4,S5],`업적을 이룬 연도(${y})를 문장 앞에 두어 강조합니다. ${by}는 태어난 해일 뿐입니다.`],
  [`specify ${ln}'s nationality`,S5,[S2,S3,S4],`국적(${nat})을 밝히는 문장은 이것뿐입니다.`]][goal];
 return{p:notes,q:`The student wants to ${G[0]}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,c:[G[1],...G[2]],e:G[3]}});

/* ---------- 두 장소 비교 노트 (E) ---------- */
const FAC=[['population','',[20,900],100],['area','square kilometers',[12,900],1],['average annual rainfall','millimeters',[300,2400],1],['average elevation','meters',[40,2900],1]];
const REG=['the northern highlands','the coastal plain','the river valley','the eastern foothills','the central plateau','the southern lake district'];
reg('cmp2',i=>{const [A,B]=two(),rg=pick(REG),[m,u,[l,h],mul]=pick(FAC),a=ri(l,h)*mul,b=Math.round(a*ri(12,45)/100),yr=ri(1790,1950),yr2=yr+ri(5,60),goal=ri(0,2);if(b<1||b===a)return null;
 const U=u?' '+u:'';const notes=`A student has taken the following notes:<ul><li>${A} and ${B} are towns in ${rg}.</li><li>${A} has ${an(m)} ${m} of ${com(a)}${U}.</li><li>${B} has ${an(m)} ${m} of ${com(b)}${U}.</li><li>${A} was founded in ${yr}; ${B} was founded in ${yr2}.</li></ul>`;
 const D=`${A}'s ${m} (${com(a)}${U}) is much greater than ${B}'s (${com(b)}${U}).`,Sm=`${A} and ${B} are both located in ${rg}.`,O=`${A} was founded in ${yr}, ${yr2-yr} years before ${B} was.`,Ao=`${A} has ${an(m)} ${m} of ${com(a)}${U}.`,Bo=`${B}, founded in ${yr2}, is a town in ${rg}.`;
 const G=[[`emphasize a difference in ${m} between the two towns`,D,[Sm,Ao,Bo],`두 도시의 ${m} 값을 함께 비교한 문장만 차이를 강조합니다. 한 도시의 값만 말하면 비교가 되지 않습니다.`],
  [`emphasize a similarity between the two towns`,Sm,[D,O,Ao],`두 도시의 공통점(같은 지역)을 말하는 문장입니다. 나머지는 차이점이거나 한 도시만 다룹니다.`],
  [`indicate which town is older`,O,[Sm,D,Bo],`설립 연도를 비교해 어느 도시가 더 오래되었는지 알려 주는 문장입니다.`]][goal];
 return{p:notes,q:`The student wants to ${G[0]}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,c:[G[1],...G[2]],e:G[3]}});

/* ---------- 표 자료로 주장 뒷받침 (I) ---------- */
const TM=[['recycling rate','%',8,60],['share of households with solar panels','%',2,35],['tree canopy coverage','%',10,55],['share of residents who commute by bus','%',3,40],['share of adults with a library card','%',20,85],['voter turnout in local elections','%',15,70]];
reg('tbl2',i=>{const [m,u,lo,hi]=pick(TM),ts=[];while(ts.length<4){const t=PL();if(!ts.includes(t))ts.push(t)}const y1=ri(2008,2016),y2=y1+ri(3,8);
 const v=ts.map(()=>[ri(lo,hi),ri(lo,hi)]),sfx=u;const V=x=>x+sfx;
 const s2=v.map(r=>r[1]),mx=Math.max(...s2);if(s2.filter(x=>x===mx).length>1)return null;const top=s2.indexOf(mx);
 const tab=`<table><tr><th>Town</th><th>${y1}</th><th>${y2}</th></tr>${ts.map((t,j)=>`<tr><td>${t}</td><td>${V(v[j][0])}</td><td>${V(v[j][1])}</td></tr>`).join('')}</table>`;
 const k=ri(0,1);
 if(k===0){const T=ts[top],o=ts[(top+1+ri(0,2))%4],oi=ts.indexOf(o);
  const c=[`In ${y2}, ${T} had a ${m} of ${V(mx)}, higher than that of any other town in the table.`,`In ${y1}, ${T} had a ${m} of ${V(v[top][0])}.`,`${o}'s ${m} was ${V(v[oi][0])} in ${y1} and ${V(v[oi][1])} in ${y2}.`,`${T}'s ${m} in ${y2} was ${v[top][1]>v[top][0]?'higher':v[top][1]<v[top][0]?'lower':'the same as'} than it was in ${y1}.`.replace('the same as than','the same as')];
  if(new Set(c).size<4)return null;
  return{p:`A student is comparing four towns.${tab}The student claims that in ${y2}, ${T} had the highest ${m} of the four towns.`,q:'Which choice most effectively uses data from the table to support the student\'s claim?',c,
   e:`주장은 ${y2}년에 네 도시 중 ${T}가 가장 높다는 것입니다. ${y2}년 값 ${V(mx)}가 다른 모든 도시보다 높다고 직접 비교한 문장만 주장을 뒷받침합니다.`}}
 const d=v.map(r=>r[1]-r[0]);const [a,b]=shuf([0,1,2,3]);if(d[a]===d[b])return null;const [P,Q]=d[a]>d[b]?[a,b]:[b,a];if(d[P]<=0)return null;
 const c=[`${ts[P]}'s ${m} rose by ${d[P]}${u==='%'?' percentage points':''}, while ${ts[Q]}'s ${d[Q]>0?'rose by only '+d[Q]+(u==='%'?' percentage points':''):d[Q]<0?'fell by '+(-d[Q])+(u==='%'?' percentage points':''):'did not change'}.`,
  `In ${y1}, ${ts[P]}'s ${m} was ${V(v[P][0])} and ${ts[Q]}'s was ${V(v[Q][0])}.`,`In ${y2}, ${ts[Q]} had a ${m} of ${V(v[Q][1])}.`,`Both ${ts[P]} and ${ts[Q]} are included in the table for ${y1} and ${y2}.`];
 return{p:`A student is comparing four towns.${tab}The student claims that ${ts[P]}'s ${m} increased more than ${ts[Q]}'s did between ${y1} and ${y2}.`,q:'Which choice most effectively uses data from the table to support the student\'s claim?',c,
  e:`주장은 "증가폭" 비교입니다. ${ts[P]}: ${V(v[P][0])}→${V(v[P][1])} (${d[P]>0?'+':''}${d[P]}), ${ts[Q]}: ${V(v[Q][0])}→${V(v[Q][1])} (${d[Q]>0?'+':''}${d[Q]}). 두 변화량을 직접 비교한 문장만 뒷받침합니다.`}});

/* ---------- 논리적 추론: 조건문 (I) ---------- */
const SPA=['Vel','Mor','Tal','Quen','Ar','Sel','Bry','Cor','Lun','Oss','Pra','Tir','Zan','Hel','Dra','Fen'];
const SPB=['ora','ix','ana','ella','opsis','ia','um','ina','ax','ea','ola','isca'];
const DED=[['plant',[['was grown in shade','had not been grown in shade','grew in shade','produced purple flowers','did not produce purple flowers'],['received extra nitrogen','had not received extra nitrogen','received extra nitrogen','grew taller than 40 centimeters','did not grow taller than 40 centimeters'],['experienced a late frost','had not experienced a late frost','experienced a late frost','produced fewer seeds','did not produce fewer seeds than usual']]],
 ['frog',[['lived in a pond with fish','had not lived in a pond with fish','lived in a pond with fish','developed darker skin','did not develop darker skin'],['hatched in cold water','had not hatched in cold water','hatched in cold water','grew larger back legs','did not grow larger back legs']]],
 ['beetle',[['fed on oak leaves','had not fed on oak leaves','fed on oak leaves','had a red shell','did not have a red shell'],['was raised in total darkness','had not been raised in total darkness','was raised in total darkness','lost the ability to fly','did not lose the ability to fly']]],
 ['bird',[['nested near a river','had not nested near a river','nested near a river','laid four or more eggs','laid fewer than four eggs'],['migrated before October','had not migrated before October','migrated before October','molted early','did not molt early']]]];
reg('ded',i=>{const [kind,cs]=pick(DED),[cond,notcond,condp,res,notres]=pick(cs),sp=pick(SPA)+pick(SPB)+' '+kind,[fn,ln]=NM(),pl=PL();
 return{p:`In a study of ${sp}s near ${pl}, researchers found that every ${sp} that ${cond} ${res}. Later, ecologist ${fn} ${ln} examined one ${sp} from the same area and found that it ${notres}. Based on the study's findings, ${ln} concluded that this ${sp} most likely ______`,q:'L',
  c:[`${notcond}.`,`${condp}.`,`came from a population that had never been studied before.`,`was the only ${sp} near ${pl} that ${condp}.`],
  e:`연구 결과: "${cond}"인 개체는 모두 "${res}". 이 개체는 그렇지 않았으므로(${notres}) 조건 "${cond}"도 성립하지 않았다고 추론할 수 있습니다(대우). 다른 보기는 지문 내용과 모순되거나 근거가 없습니다.`}});
})();
