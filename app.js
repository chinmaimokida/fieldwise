const levelQuery=typeof location==='undefined'?'':new URLSearchParams(location.search).get('degree')
let degree=['bsc','msc'].includes(levelQuery)?levelQuery:'all'
const masters=[11,31,67,68,69,70,99],prior=[9,22,23,26,27,28,29,30,31,33,35,37,41,100]
const earlier=i=>i===1||(i>=42&&i<=63)
function routeOK(i){return degree==='all'||(degree==='bsc'?!masters.includes(i):!earlier(i))}
function levelLabel(i){
 if(masters.includes(i))return i===31?'MSc + experience':'Relevant MSc required'
 if(prior.includes(i))return 'Experience or training'
 if(earlier(i))return 'BSc → MSc'
 if(D[i][3]==='Study')return 'Graduate study option'
 if(D[i][3]==='Self-employed')return 'Check training & capital'
 if(i>=82||[25,32,36,39,40].includes(i))return 'Check training & entry rules'
 return 'Graduate route'
}
function levelPanel(){
 return '<div class=degreeBox><div class=degrees role=group aria-label="Degree stage">'+[['all','All paths'],['bsc','After BSc'],['msc','After MSc']].map(([value,name])=>`<button aria-pressed="${degree===value}" onclick="pickDegree('${value}')">${name}</button>`).join('')+'</div><p class=degreeNote>'+({all:'Choose a degree or explore every direction.',bsc:'Start with a BSc in Agriculture. Some jobs need experience or training.',msc:'For agriculture graduates with a relevant MSc. Check your specialisation and original degree.'})[degree]+'</p></div>'
}
function pickDegree(d){
 degree=d
 if(typeof location!=='undefined'&&location.protocol.startsWith('http')){
 let u=new URL(location.href);if(d==='all')u.searchParams.delete('degree');else u.searchParams.set('degree',d)
 history.replaceState(null,'',u)
 }
 if($('explore').hidden)start()
 render()
}
function levelSort(a,b){return degree==='msc'?Number(masters.includes(b))-Number(masters.includes(a)):degree==='bsc'?Number(prior.includes(a))-Number(prior.includes(b)):0}
function activeGroups(i){
 if(degree==='bsc'&&i===3)return {'Plant science → research':[42,45,51,57,58,59],'Field trials → research':[1,46,47,50],'Extension → teaching':[48,43],'Data → research':[44,56,61]}
 let groups=Object.entries(tracks[i][2]).map(([a,b])=>[a,b.filter(routeOK)]).filter(x=>x[1].length)
 if(degree==='msc'&&i===2)groups.unshift(['Doctoral study',[67]])
 if(degree==='msc'&&i===0)groups.unshift(['Specialist posts after MSc',[11,68,69,70]])
 return Object.fromEntries(groups)
}
function levelHint(i){
 if(degree==='bsc'&&i===3)return '<p>For these research routes, start with an MSc. Then check the exact subject requirements for a PhD, ASRB recruitment or NET.</p>'
 if(degree==='msc'&&[0,3].includes(i))return '<p>Check your MSc subject against the notice. Most graduate posts still assess your undergraduate qualifications.</p>'
 return ''
}
const $=id=>document.getElementById(id), D=JSON.parse($('data').textContent), modal=$('modal'),panel=$('panel'),fields=['q','pay','security','exam','sort'].map($),[q,pay,security,exam,sort]=fields
const paths={search:'M17 17l5 5 M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0',spark:'M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q11 12 10 3M19 2v6m-3-3h6',saved:'M5 3h14v19l-7-5-7 5Z',compare:'M4 4h6v16H4zM14 4h6v16h-6z',Banking:'M2 8l10-6 10 6zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20','Higher studies':'M1 9l11-6 11 6-11 6zM6 12v6q6 4 12 0v-6M22 10v8',Industry:'M2 7h20v14H2zM8 7V3h8v4M2 12q10 5 20 0M12 13v3',Research:'M8 2h8m-6 0v7L3 21h18L14 9V2M7 15h10',Business:'M3 10v11h18V10M2 10l3-7h14l3 7q-2 5-5 0-2 5-5 0-2 5-5 0-3 5-5 0M9 21v-6h6v6','Agri-tech':'M12 22V10M12 15Q1 16 2 6Q12 6 12 15M12 11Q12 2 22 2Q22 12 12 11','All paths':'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',shield:'M12 2l9 4q0 13-9 16Q3 19 3 6zM8 12l3 3 5-6',test:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'}
function icon(n,on=false){return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="'+(on?'currentColor':'none')+'"><path d="'+(paths[n]||paths.Banking)+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const cats=['All paths','Public service','Banking','Industry','Higher studies','Research','Agri-tech','Business'],colors=['','e0ecff 315987','e0f0df 246342','ffedd5 955317','eee7fc 6545a0','fce6e9 953456','daf3f3 1a6268','faedbc 795a14'],sec=['Regular','Variable','Contract','Self-employed','Study'],none='No standard exam'
function options(el,arr){arr.forEach(a=>el.add(new Option(a,a)))}
options(pay,['Salary','Range listed','Under ₹3L','₹3–5L','₹5L and up','No range'])
options(security,['Job security',...sec])
options(exam,['Exams','Exam or other route',none,...[...new Set(D.map(x=>x[2]))].filter(x=>x!==none).sort()])
let cat=0,match=null,lists={saved:[],compare:[]},mode=''
try{lists=JSON.parse(localStorage.fieldwiseV1)||lists}catch{}
function money(x){return x[13]}
function action(k,i){let on=lists[k].includes(D[i][11]);return '<button aria-label="'+(on?'Remove from ':'Add to ')+k+'" aria-pressed="'+on+'" class="'+(on?'chosen':'')+'" onclick="event.stopPropagation();toggle(\''+k+'\','+i+')">'+(k==='saved'?icon(k,on):on?'✓ Comparing':'+ Compare')+'</button>'}
function toggle(k,i){let a=lists[k],v=D[i][11];if(a.includes(v))a.splice(a.indexOf(v),1);else if(k==='compare'&&a.length>=4)return alert('Compare up to four paths. Remove one first.');else a.push(v)
try{localStorage.fieldwiseV1=JSON.stringify(lists)}catch{}
render();if(modal.open){if(mode==="detail")show(i);else if(mode==="plan")plan(i);else collection(mode)}}
function render(){ $('stage').innerHTML=levelPanel()
for(let k of Object.keys(lists))$(k+'Btn').innerHTML=icon(k)+(k==='saved'?'Saved':'Compare')+' '+lists[k].length
$('tabs').innerHTML=cats.map((a,i)=>'<button class="'+(cat===i?'on':'')+'" onclick="cat='+i+';match=null;render()">'+icon(a)+a+'</button>').join('')
let A=D.filter((x,i)=>routeOK(i)&&(!match||match.includes(x))&&(!cat||x[1]===cats[cat])&&q.value.trim().toLowerCase().split(/\s+/).every(w=>[...x.slice(0,4),...x.slice(7,11)].join(' ').toLowerCase().includes(w))&&[true,x[4],x[4]&&x[4]<3,x[4]>=3&&x[4]<5,x[4]>=5,!x[4]][pay.selectedIndex]&&(!security.selectedIndex||security.value===x[3])&&(!exam.selectedIndex||(exam.selectedIndex===1?x[2]!==none:x[2]===exam.value)))
let n=sort.selectedIndex
if(!n)A.sort((a,b)=>levelSort(D.indexOf(a),D.indexOf(b)))
if(n)A.sort((a,b)=>n<3?(!a[4]-!b[4]||(n===1?-1:1)*(a[4]-b[4])):n===3?sec.indexOf(a[3])-sec.indexOf(b[3]):a[n===4?2:0].localeCompare(b[n===4?2:0]))
$('count').textContent=A.length
$('reset').hidden=false;$('reset').style.display=match||cat||q.value||fields.slice(1).some(x=>x.selectedIndex)?'flex':'none';$('reset').textContent=match?'Clear quiz & filters':'Reset'
$('grid').innerHTML=A.map(x=>{let i=D.indexOf(x),[bg,fg]=colors[cats.indexOf(x[1])].split(' ');return `<section class=card onclick="show(${i})"><div class=cardtop><div class=label style="--tint:#${bg};--ink:#${fg}"><span>${icon(x[1])}</span>${x[1]}</div>${action('saved',i)}</div><h3><a href="${x[11]}.html" onclick="event.preventDefault()">${x[0]}</a></h3><span class=degreeTag>${levelLabel(i)}</span><p>${x[8]}</p><strong>${money(x)}</strong><div class=stat>${icon('shield')}${x[3]}</div><div class=stat>${icon('test')}${x[2]}</div><div class=bottom>${action('compare',i)}<button>View roadmap →</button></div></section>`}).join('')||'<p>No matching paths at this degree stage. <button onclick="resetAll()">Clear filters →</button></p>'
}
function clearFields(){cat=0;match=null;q.value='';fields.slice(1).forEach(x=>x.selectedIndex=0)}
function resetAll(){clearFields();render()}
function pop(html,m=''){mode=m;panel.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function show(i){let x=D[i];pop('<span class=degreeTag>'+levelLabel(i)+'</span>'+prepLink(i)+x[12]+daily(i)+life.bio(i)+'<details><summary>Understanding pay</summary>'+$('method').innerHTML+'</details><div class=row>'+action('saved',i)+action('compare',i)+'<a href="'+x[11]+'.html">Full page ↗</a></div>','detail')}
function collection(k){let A=lists[k].map(v=>D.find(x=>x[11]===v)).filter(Boolean)
pop('<h2>'+(k==='saved'?'Saved careers':'Compare careers')+'</h2>'+(A.length?'<div class=scroll><table>'+['Career','Pay','Entry','Security','Eligibility','Work','Next steps','Source','Setting','Workload','Transfers','Progression','Remove'].map((t,n)=>'<tr><th>'+t+'</th>'+A.map(x=>{let i=D.indexOf(x);return '<td data-name="'+(n?x[0]:'')+'">'+['<button onclick="show('+i+')">'+x[0]+' ↗</button>',money(x),x[2],x[3],x[7],x[8],x[9],'<a target=_blank rel=noopener href="'+x[5]+'">'+x[6]+'</a>',...life.lifestyle(i),action(k,i)][n]+'</td>'}).join('')+'</tr>').join('')+'</table></div><p>'+$('method').innerText+'</p>':'<p>Use '+(k==='saved'?'the bookmark icon to save careers on this device.':'“+ Compare” on up to four cards to see them side by side.')+'</p>')+'<a href="#explore" onclick="modal.close();browse()">Explore careers →</a>',k)}
function exams(){pop('<h2>Exam guide</h2><div class=line><button class=btn onclick="examHub()">Dates, overlap & cutoffs</button><button class=btn onclick="life.practice()">Timed mock</button></div><br><a class="primary" style="color:white" href="preparation.html">Government exam materials & practice →</a><p>Choose an entry route to see eligible paths and preparation steps. Check the linked bulletin for dates and degree requirements.</p><div class=choices>'+Array.from(exam.options).slice(2).map((o,i)=>'<button class=outline onclick="clearFields();exam.selectedIndex='+(i+2)+';go()">'+o.text+' ('+D.filter(x=>x[2]===o.text).length+')</button>').join('')+'</div>')}
function go(){degree="all";modal.close();browse(false);render();$('explore').scrollIntoView()}
const questions=[['What would you like to do?','Explore everything','Join public service or banking','Work in industry or tech','Study or research','Start a business'],['How do you feel about exams?','Open to either','Prefer a named exam','No standard exam'],['Which work interests you?','Any setting','Crops and fieldwork','Finance and management','Labs and science','Technology and data']]
let ans=[]
function quiz(n=0){if(!n)ans=[];if(n===3){
let A=D.filter(x=>(!ans[0]||[[],[1,2],[3,6],[4,5],[7]][ans[0]].includes(cats.indexOf(x[1])))&&(!ans[1]||(ans[1]===2)===(x[2]===none))&&[/.*/,/field|crop|farm|soil|plant/i,/credit|bank|business|manage|finance|market/i,/lab|research|genetic|test|scient/i,/data|digital|drone|gis\b|software|sensor/i][ans[2]].test([x[0],x[8],x[10]].join(' ')))
window.matches=A;return pop('<h2>'+A.length+' matching paths</h2><p>'+ans.map((v,i)=>questions[i][v+1]).join(' · ')+'</p><p>Matches use sector, exam type and work keywords. Check eligibility separately.</p>'+(A.length?'<button class=primary onclick="clearFields();match=matches;go()">Explore matches →</button>':'Try opening up your exam or sector preference.')+'<br><button onclick="quiz()">Start again</button>')}
pop('<small>CAREER QUIZ · '+(n+1)+' OF 3</small><h2>'+questions[n][0]+'</h2><div class=choices>'+questions[n].slice(1).map((v,i)=>'<button class=outline onclick="ans['+n+']='+i+';quiz('+(n+1)+')">'+v+'</button>').join('')+'</div>'+(n?'<button onclick="quiz('+(n-1)+')">← Back</button>':''))}
fields.forEach(x=>x.oninput=render);render()

const prepSlugs=new Set(["agricultural-field-officer", "nabard-assistant-manager", "bank-probationary-officer", "bank-customer-service-associate", "regional-rural-bank-officer", "regional-rural-bank-office-assistant", "rrb-agricultural-officer", "tamil-nadu-agricultural-officer", "assistant-director-of-agriculture", "kerala-agricultural-officer", "junior-technical-assistant", "fci-assistant-grade-iii-technical", "fci-assistant-grade-iii-depot", "fci-assistant-grade-iii-general", "indian-forest-service-officer", "indian-administrative-service-officer", "central-food-safety-officer", "icar-agricultural-research-scientist", "kvk-subject-matter-specialist", "icar-senior-technical-officer", "assistant-section-officer-css", "agricultural-university-lecturer"])
function prepLink(i){let slug=D[i][11];return prepSlugs.has(slug)?`<a class="primary" style="color:white;margin:14px 0" href="${slug}.html#prepare">Study materials & practice →</a>`:""}
