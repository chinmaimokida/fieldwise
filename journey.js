const J=$('journey'), X=$('explore')
const tracks=[
['Government jobs','Banking & public service',{'Banking & rural credit':[0,3,5,6,7,8,9],'State agriculture departments':[10,11,12],'Warehousing & food safety':[13,14,15,16,19],'Civil & forest services':[17,18]}],
['Private jobs','Industry & agri-tech',{'Farms & crop production':[22,23,26,33,38,41],'Seeds, labs & quality':[30,31,32,35],'Drones, GIS & media':[27,28,34],'Supply chains & markets':[20,21,25,29,36],'Sales & rural outreach':[2,24,37,39,40]}],
['Higher studies','MSc, MBA & PGDM',{'Management & economics':[43,64,65,66],'Crops, soil & extension':[1,46,48,49,63],'Seeds & plant science':[42,51,57,59],'Horticulture':[52,53,54,55],'Pests & microbiology':[45,47,58,62],'Data, climate & physics':[44,50,56,60,61]}],
['Research','PhD & scientific roles',{'Doctoral study':[67],'Scientific research':[68],'Farmer education':[69],'Technical research support':[70]}],
['Start a business','Farming & enterprise',{'Crops & nurseries':[4,71,75,77],'Livestock & poultry':[78,79,80],'Equipment & inputs':[72,73,81],'Tourism & local markets':[74,76]}],
['Help me choose','Play a day at work',{'I like working outdoors':[17,22,23,26,38,1,71],'I enjoy solving data problems':[28,36,44,50,56],'I want to help farmers':[0,10,12,24,37,48,69],'I enjoy experiments':[32,42,45,51,58,68,77],'I like managing people or money':[3,5,29,39,64,65,76],'I want to build something':[4,27,34,72,73,74,81]}]]
const marks=['Banking','Industry','Higher studies','Research','Business','spark']
const art=i=>`<span class=art style="background-position:${i%3*50}% ${i>2?100:0}%"></span>`
let branch=-1,sub=-1,selection=[],filter=0
function page(html){X.hidden=true;J.hidden=false;J.innerHTML=html;scrollTo(0,0)}
function start(){document.title="BSc & MSc Agriculture Career Roadmap India | Fieldwise";branch=sub=-1;page(`<div class=intro><div class=eyebrow>Agriculture careers · India</div><h1>Where do you want to <em>grow?</em></h1>${levelPanel()}</div><div class=deck>${(degree==="msc"?[3,0,1,2,4,5]:[0,1,2,3,4,5]).map(i=>{let [name,cap]=tracks[i];if(degree==="bsc"&&i===3){name="Research";cap="Start with an MSc"}if(degree==="msc"&&i===2)cap="PhD, MBA & PGDM";return `<button class=tile onclick="choose(${i})" style="--n:${i}">${art(i)}<strong>${name}</strong><span>${cap}</span><i>→</i></button>`}).join('')}</div><button class=all onclick="browse()">${icon('All paths')} Browse ${D.filter((_,i)=>routeOK(i)).length} paths</button><a class="creator badge" href="https://chinmaimokida.github.io/portfolio/" target="_blank" rel=noopener>Created by Chinmai Mokida ↗</a>`)}
function browse(reset=true){J.hidden=true;X.hidden=false;if(reset)resetAll();scrollTo(0,0)}
function steps(n){return '<div class=steps>'+['Direction',tracks[branch][0],sub<0?'Your matches':Object.keys(activeGroups(branch))[sub]].map((v,i)=>`<button onclick="${i===0?'start()':i===1?'choose(branch)':'results()'}" ${i>n?'disabled':''}><b>${i<n?'✓':i+1}</b>${v}</button>`).join('<span></span>')+'</div>'}
function choose(i,direct=false){if(i===5&&!direct){branch=5;return play()}branch=i;sub=-1;let t=tracks[i];page(`<div class=sheet>${steps(1)}${art(i)}<h1>${i===5?'What sounds like you?':'Which area interests you?'}</h1>${i===0||i===3?'<a class="primary" style="margin:20px auto;width:fit-content" href="preparation.html">Exam preparation library →</a>':""}${levelHint(i)}<div class="line shortcuts">${[["Exam planner","examHub()"],["Internships","internHub()"],["Compare colleges","studyHub(1)"],["Research directory","studyHub(5)"],["Business simulator","life.venture()"],["Build my future","life.match()"]].map(([label,fn],idx)=>idx===i?'<button class="btn ghost" onclick="'+fn+'">'+label+' →</button>':"").join("")}</div><div class=branches>${Object.entries(activeGroups(i)).map(([a,b],k)=>`<button onclick="selectGroup(${k})">${icon(marks[i])}<span>${a}</span><b>${b.length}</b> →</button>`).join('')}</div><div class=foot><button onclick="start()">← Back</button><button onclick="selectGroup(-1)">Show all ${i===5?'matches':'in this direction'} →</button></div></div>`)}
function selectGroup(k){sub=k;filter=0;let groups=Object.values(activeGroups(branch));selection=k<0?[...new Set(groups.flat())]:groups[k];results()}
function results(){
let list=selection.filter(routeOK).sort(levelSort),m=Math.max(...list.map(i=>D[i][4]||0))
if(filter===1)list.sort((a,b)=>D[b][4]-D[a][4])
if(filter===2)list.sort((a,b)=>sec.indexOf(D[a][3])-sec.indexOf(D[b][3]))
if(filter===3)list=list.filter(i=>D[i][2]===none)
page(`<div class="sheet results">${steps(2)}<h1>${list.length} career ${list.length===1?'path':'paths'}</h1><div class=options>${['All matches','Sort by minimum ↓','Job security','No standard exam'].map((v,i)=>i===1&&!m||i===3&&!selection.some(j=>D[j][2]===none)||i===2&&new Set(selection.map(j=>D[j][3])).size===1?'':`<button class="${filter===i?'picked':''}" onclick="filter=${i};results()">${v}</button>`).join('')}</div><p class=paynote>${m?'Pay varies by year, market, location and experience. Public scales include later increments. Private ranges are examples. Bars show the lower end.':''}</p><div class=trail>${list.map(i=>{let x=D[i],j=tracks.findIndex(t=>Object.values(t[2]).flat().includes(i));return `<div class=destination><button onclick="plan(${i})">${art(j)}<span><strong>${x[0]}</strong><span>${x[2]} · ${x[3]}</span><span class=degreeTag>${levelLabel(i)}</span></span><span class=bar>${money(x)}${x[4]?`<u style="--size:${100*x[4]/m}%"></u>`:''}</span><i>→</i></button>${action('compare',i)}</div>`}).join('')}</div><div class=foot><button onclick="choose(branch,true)">← Change area</button><button onclick="pop($('method').outerHTML)">How pay & security work</button></div></div>`)
}
function plan(i){let x=D[i],id='steps-'+x[11],done=[];try{done=JSON.parse(localStorage.getItem(id))||[]}catch{}
pop(`<small>${x[1]} · YOUR ROADMAP</small><h2>${x[0]}</h2><span class=degreeTag>${levelLabel(i)}</span><p>${x[8]}</p>${prepLink(i)}${daily(i)}${life.bio(i)}<div class=progress><progress max=3 value="${done.length}"></progress> ${done.length}/3 done</div><div class=tasks>${[['Check eligibility',x[7]],['Prepare · '+x[2],x[9]],['Verify the latest terms',money(x)+' · '+x[6]+'. Pay varies by year and market. Check dates and terms before applying.']].map(([a,b],k)=>`<label><input type=checkbox onchange="checkStep(${i})" ${done.includes(k)?'checked':''}><span><strong>${a}</strong>${b}</span></label>`).join('')}</div><a href="${x[5]}" target=_blank rel=noopener>Check source ↗</a><div class=row>${action('saved',i)}${action('compare',i)}<a href="${x[11]}.html">Full guide ↗</a></div>`,'plan')}
function checkStep(i){let a=[...panel.querySelectorAll('input')].flatMap((e,j)=>e.checked?[j]:[]);try{localStorage.setItem('steps-'+D[i][11],JSON.stringify(a))}catch{}panel.querySelector('.progress').innerHTML='<progress max=3 value="'+a.length+'"></progress> '+a.length+'/3 done'}
const originalToggle=toggle
toggle=function(k,i){originalToggle(k,i);if(J.querySelector(".life"))J.querySelectorAll("button[onclick]").forEach(b=>{if(b.getAttribute("onclick").includes("toggle('"+k+"',"+i+")"))b.outerHTML=action(k,i)});if(!J.hidden&&J.querySelector('.results')){let y=scrollY;results();window.scrollTo({top:y,behavior:'instant'})}}
Object.assign(tracks[0][2],{'Central administration':[94]})
Object.assign(tracks[1][2],{'Equipment & irrigation':[87,102],'Plantations & protected crops':[82,89,90],'Aquaculture & dairy':[85,92],'Storage & packing':[84,103],'Extension services':[83]})
Object.assign(tracks[2][2],{'Forestry & sustainable development':[95,96,97,98],'Extension for working professionals':[100]})
tracks[3][2]['University teaching']=[99]
Object.assign(tracks[4][2],{'Speciality crops & flowers':[86,88,93],'Bees & silk':[91,101],'Food processing':[104,105]})
const days=[
['Banking','Visit a farm before deciding on a loan','Check crop costs with a farmer','Test whether repayments fit the harvest calendar','Make finance work for a family','You may need to decline a loan or follow up on missed payments.',[0,3,5,6,7,8,9,39,98]],
['Public service','Take a village problem to the district office','Talk to residents about a stalled scheme','Trace the file and draft a recommendation','See a public project reach a village','Decisions often depend on paperwork and other departments.',[10,11,12,17,18,19,37,94,97]],
['Fieldwork','Walk crop rows looking for clues','Compare healthy and wilting plants','Test your explanation against field records','Watch a struggling crop recover','Weather can change your plans and the work starts early.',[1,2,22,23,26,30,38,41,45,46,47,52,53,55,62,82,89,90]],
['Research','Investigate why two seed lots differ','Label samples and set up a comparison','Repeat a test that gave unexpected results','Find a pattern nobody noticed','Many trials need repeating before a result is useful.',[31,32,42,51,57,58,59,67,68,70,77]],
['Agri-tech','Explore crop stress on a satellite map','Check drone images against observations','Build a map that highlights the worst patches','See your data guide a field visit','Poor data and long stretches at a screen are part of the job.',[27,28,40,44,50,56,60,61,96]],
['Teaching','Explain a tricky idea to a new grower','Listen to questions from the field','Design a short demonstration or video','See someone use a skill you taught','Expect repeated questions and advice that needs local translation.',[24,34,48,69,83,99,100]],
['Enterprise','Turn farm produce into a product','Ask buyers what they would pay for','Price a trial batch including waste','Get your first repeat customer','Sales can be uneven and stock may spoil.',[4,29,54,71,73,74,75,76,86,88,93,104,105]],
['Supply chains','Follow a harvest from farm to store','Inspect lots before dispatch','Solve a delay without losing the shipment','Get a fragile harvest to market on time','Deadlines are tight and rejected loads need explaining.',[13,14,15,16,20,21,25,35,36,43,49,64,65,66,84,103]],
['Living systems','Care for animals or pollinators','Check feeding, activity and unusual behaviour','Review production records with a mentor','See a healthy colony or herd thrive','Living systems need attention on weekends too.',[33,63,78,79,80,85,91,92,101]],
['Engineering','Fix a machine before sowing begins','Inspect a system with a technician','Track a fault and test the repair under supervision','See the equipment running again','Breakdowns cluster around busy seasons and travel is common.',[72,81,87,102]],
['Conservation','Explore a forest with a local community','Map how people use land and water','Weigh a livelihood proposal against habitat loss','Protect a landscape people depend on','Reconciling conflicting needs can take months.',[17,60,95,96,97,98]]]
const timeTitles=['What would get you out of bed?','Which challenge would you take on?','What would make the day worthwhile?']
let votes=[],round=0
function play(n=0){
 if(!n)votes=[]
 round=n;votes=votes.slice(0,n)
 const view=n===0?[0,2,3,4,6,8]:n===1?[1,5,7,9,10,3]:[2,4,5,6,7,0,8,10,9,3,1]
 page(`<div class="sheet game"><div class=clock><span class=orb style="--angle:${n*55-55}deg"></span></div><small>${['8 AM · MORNING','1 PM · AFTERNOON','6 PM · EVENING'][n]} · ${n+1} / 3</small><h1>${timeTitles[n]}</h1><p>Imagine a day at work. Pick the moment you’d most enjoy.</p><div class=branches>${view.map(i=>`<button onclick="vote(${i})">${icon(['Banking','shield','Agri-tech','Research','All paths','Higher studies','Business','Industry','Agri-tech','test','Agri-tech'][i])}<span>${days[i][[1,3,4][n]]}</span>→</button>`).join('')}</div><div class=foot><button onclick="${n?'play('+(n-1)+')':'start()'}">← Back</button><button onclick="choose(5,true)">Browse interests →</button></div></div>`)
}
function vote(i){
 votes.push(i)
 if(votes.length<3)return play(votes.length)
 const topics=[...new Set(votes)].sort((a,b)=>votes.filter(i=>i===b).length-votes.filter(i=>i===a).length)
 page(`<div class="sheet game"><small>YOUR WORKDAY · INTEREST MATCHES</small><h1>Try these directions</h1><p>Based on your choices. These are sample days, not employee accounts or a test of aptitude.</p>${topics.map(i=>dayCard(i,true)).join('')}<div class=foot><button onclick="play(2)">← Change answer</button><button onclick="play()">Play again ↻</button></div></div>`)
}
function dayCard(i,button=false){
 const a=days[i]
 return `<section class=sample><h3>${a[0]}</h3><div class=schedule>${[2,3,4].map((k,j)=>`<div><small>${['8 AM','1 PM','6 PM'][j]}</small>${a[k]}</div>`).join('')}</div><p><strong>Trade-off</strong> · ${a[5]}</p>${button?`<button class=primary onclick="matchDay(${i})">Explore ${a[6].filter(routeOK).length} related paths →</button>`:''}</section>`
}
function matchDay(i){branch=5;sub=-1;selection=days[i][6].filter(routeOK);filter=0;results()}
function daily(i){const k=days.findIndex(a=>a[6].includes(i));return k<0?'':'<details open><summary>Imagine a day in this field</summary><p>Illustrative workday for the wider field. Duties and hours vary by role.</p>'+dayCard(k)+'</details>'}

start()
