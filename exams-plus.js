(() => {
const upsc='https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526_0.pdf',bank='https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf'
const events=[
['2026-12-20','RRB XV · Scale I mains and Scale II/III single exam',bank],
['2027-01-13','UPSC CSE and IFoS · notification expected',upsc],
['2027-01-30','RRB XV · Office Assistant mains',bank],
['2027-02-02','UPSC CSE and IFoS · application deadline',upsc],
['2027-05-23','UPSC CSE and IFoS · prelims',upsc],
['2027-08-20','UPSC CSE · mains begin',upsc]]
const iso=d=>d.toISOString().slice(0,10),today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date())
const link=(url,t)=>'<a href="'+url+'" target="_blank" rel="noopener">'+t+' ↗</a>'
const fixed=[
['UPSC Civil Services · 2025','92.66 89.34 92.00 84.00 82.66','https://www.upsc.gov.in/uploads/2026/05/CSE_2025_Cut-OffMks_Eng_09032026.pdf','GS I, out of 200. GS II qualifying rules also apply.'],
['UPSC Forest Service · 2025','105.34 102.66 104.66 97.34 96.00','https://upsc.gov.in/uploads/2026/05/Cut-off-Marks-IFS.pdf','GS I, out of 200. Check the qualifying paper rule separately.'],
['NABARD Grade A General · 2024','47.00 38.00 44.25 39.25 37.50','https://www.nabard.org/auth/writereaddata/CareerNotices/1104253106PRELIMS%20CUT-OFF%20-%20GRADE%20A%202024%20RECRUITMENT.pdf','Prelims merit section, out of 100. Separate test cutoffs also apply.']]
const subjects=['Quantitative aptitude','Reasoning','English','Agriculture','Rural development','Economic issues','Current affairs','Computer knowledge','Decision making','General studies','Tamil','Storage and grain quality','Food science','Biology','Descriptive writing']
const exams=[
['IBPS AFO','agricultural-field-officer',[0,1,2,3],'Practise farm cases after timed aptitude sets.'],
['NABARD Grade A General','nabard-assistant-manager',[0,1,2,3,4,5,6,7,8,14],'Alternate agriculture revision with descriptive economic answers.'],
['TNPSC AO','tamil-nadu-agricultural-officer',[0,1,3,6,9,10],'Reserve a language block alongside the degree-level paper.'],
['CWC JTA','junior-technical-assistant',[0,1,2,3,6,11,13],'Revise botany, chemistry and zoology as well as agriculture.'],
['FCI AG III Technical','fci-assistant-grade-iii-technical',[0,1,2,3,6,9,11,12,13],'Use the technical syllabus for the specialist paper.'],
['UPSC CSE + Agriculture optional','indian-administrative-service-officer',[0,1,2,3,5,6,9,14],'Add answer writing and full-length papers.'],
['SSC CGL','assistant-section-officer-css',[0,1,2,6,7,9],'Check skill-test requirements for the target post.'],
['IBPS PO','bank-probationary-officer',[0,1,2,5,6,14],'Include banking awareness and descriptive practice.']]
const by=id=>document.getElementById('fh'+id)
const options=items=>items.map(([s],i)=>'<option value="'+i+'">'+s+'</option>').join('')
function overlap(){
 const a=exams[by('a').value],b=exams[by('b').value]
 if(a===b){by('shared').innerHTML='Pick two different exams.';return}
 const common=a[2].filter(t=>b[2].includes(t)),all=new Set([...a[2],...b[2]])
 const show=list=>list.map(t=>subjects[t]).join(' · ')||'No additional topic tags'
 by('shared').innerHTML='<h3>'+common.length+' shared topics out of '+all.size+'</h3><progress aria-label="Shared topic count" value="'+common.length+'" max="'+all.size+'"></progress><p>'+show(common)+'</p>'+[a,b].map(([title,slug,tags,tip])=>'<section class="box"><a href="'+slug+'.html#prepare">'+title+' →</a><p>'+show(tags.filter(t=>!common.includes(t)))+'</p>'+tip+'</section>').join('')
}
function dates(){
 const view=by('dates').value
 const items=events.map(([date,name,source],i)=>{
 if(view==='upcoming'&&date<today||view==='upsc'&&source!==upsc||view==='bank'&&source!==bank)return ''
 const n=Math.round((Date.parse(date)-Date.parse(today))/86400000)
 return '<div class="box"><small>'+new Date(date).toLocaleDateString('en-IN',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})+' · '+(n<0?'Past':n===0?'Today':n+(n===1?' day away':' days away'))+'</small><p><strong>'+name+'</strong></p><div class="line">'+link(source,'Calendar PDF')+(n>=0?'<button class="btn" data-examdate="'+i+'">Save .ics ↓</button>':'')+'</div></div>'
 }).join('')
 by('events').innerHTML=items||'No upcoming entries in this snapshot. Check the official calendars below.'
}
function save(i){
 const [date,name,source]=events[i]
 const day=date.replaceAll('-',''),end=iso(new Date(Date.parse(date)+86400000)).replaceAll('-','')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Fieldwise//Exam reminders//EN','BEGIN:VEVENT','UID:'+day+'-'+i+'@fieldwise.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+day,'DTEND;VALUE=DATE:'+end,'SUMMARY:'+name,'URL:'+source,'DESCRIPTION:Provisional. Verify dates with the exam body.','BEGIN:VALARM','TRIGGER:-P2D','ACTION:DISPLAY','DESCRIPTION:Verify exam date and deadlines','END:VALARM','END:VEVENT','END:VCALENDAR','']
 const url=URL.createObjectURL(new Blob([lines.map(x=>x.replace(/(.{68})(?=.)/g,'$1\r\n ')).join('\r\n')],{type:'text/calendar;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='fieldwise-'+day+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function cut(){
 const [name,marks,url,note]=fixed[by('cut').value]
 by('marks').innerHTML='<p>'+note+'</p><div class="line">'+['General / UR','EWS','OBC','SC','ST'].map((k,i)=>'<div class="box">'+k+'<br><strong>'+marks.split(' ')[i]+'</strong></div>').join('')+'</div><p>'+link(url,'Official marks including disability categories')+'</p>'
}
const panels=[
['Dates','<h3>Exam and application calendar</h3><p>Published plans as of December 2026. Dates may change. Countdowns use Indian dates. Calendar downloads are one-time all-day reminders with a two-day alert, subject to your calendar settings.</p><label>Show <select id="fhdates"><option value="upcoming">Upcoming</option><option value="upsc">UPSC</option><option value="bank">IBPS</option><option value="all">Include past dates</option></select></label><div id="fhevents" class="tiles"></div><div class="line">'+link('https://cms.upsc.gov.in/examination-calendar/','UPSC updates')+link('https://www.ibps.in/','IBPS notices')+link('https://ssc.gov.in/','SSC notices')+link('https://www.nabard.org/careers-notices1.aspx?cid=693&id=26','NABARD careers')+'</div>'],
['Overlap','<h3>What can I study once?</h3><p>Compare broad revision themes across stages. The count uses selected topics, not official weightings or a prediction of marks. Follow each link to check exact syllabi.</p><label>First exam <select id="fha">'+options(exams)+'</select></label><label>Second exam <select id="fhb">'+options(exams)+'</select></label><div class="stack" id="fhshared"></div>'],
['Cutoffs','<h3>Historical prelims cutoffs</h3><label>Exam and year <select id="fhcut">'+options(fixed)+'</select></label><div id="fhmarks"></div><p>Scales and stages differ. Past cutoffs cannot predict the next cycle.</p><h3>How competitive was UPSC CSE 2025?</h3><p>5,76,793 candidates appeared at prelims. 14,161 qualified for mains (about 2.46%). The initial final list recommended 958 across services. This measures cohort progression, not question difficulty or individual odds.</p>'+link('https://www.pib.gov.in/PressReleasePage.aspx?PRID=2235933&lang=2&reg=48','PIB result highlights')+'<p>For a personal difficulty check, try a timed past paper. Record how many mistakes came from concepts, time pressure and careless reading, then revise the largest group.</p>'],
['Reading','<h3>Past papers and reading desk</h3><h3>UPSC · Agriculture Paper I</h3><p>Time one answer, then mark the subject and command word you missed. Choose the correct examination before practising.</p><div class="line"><strong>2025</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-1-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/09/QP-IFSM-25-AGRICULTURE-PAPER-I-241125.pdf">Forest Service ↗</a></div><div class="line"><strong>2024</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-3-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-2-1.pdf">Forest Service ↗</a></div><div class="line"><strong>2023</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agricultural-paper-i-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-4-1.pdf">Forest Service ↗</a></div><div class="line"><strong>2022</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-6-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-5-1.pdf">Forest Service ↗</a></div><div class="line"><strong>2021</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-8-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-7-1.pdf">Forest Service ↗</a></div><div class="line"><strong>2020</strong><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-10-1.pdf">Civil Services ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.upsc.gov.in/uploads/2026/07/agriculture-paper-i-9-1.pdf">Forest Service ↗</a></div><a href="preparation.html">22 role-specific study plans and practice sets →</a><div class="tiles">'+[
['Past papers','Search by exam and year. Start with the latest format, then use older papers for recurring concepts.','https://www.upsc.gov.in/archived-exam-documents/question-papers/','UPSC archive'],
['Kerala PSC','Try the Agriculture Officer 78/2025 OMR paper and check for a final key.','https://www.keralapsc.gov.in/index.php/agricultural-officer-agriculture-development-and-farmers','Paper and provisional key'],
['Agriculture','Consult the ICAR Handbook of Agriculture through your library. The official page describes the reference book.','https://icar.org.in/node/2811','ICAR book information'],
['Economics','Choose Class XII Introductory Macroeconomics. Start with national income and money.','https://ncert.nic.in/textbook.php','NCERT textbooks'],
['Aptitude','Use NCERT mathematics exemplar problems for ratios, percentages and data handling.','https://ncert.nic.in/exemplar-problems.php?ln=en','NCERT exercises'],
['Banking','Review the RBI Financial Awareness Messages booklet before writing a customer case.','https://www.rbi.org.in/financialeducation/fame.aspx','RBI resources'],
['Crop storage','Build flashcards linking grain damage symptoms to insect identification.','https://agritech.tnau.ac.in/crop_protection/crop_prot_crop_insect%20_storage_gra%20pro.html','TNAU crop protection']
].map(([heading,note,url,t])=>'<div class="box"><strong>'+heading+'</strong><p>'+note+'</p>'+link(url,t)+'</div>').join('')+'</div>'],
['Daily affairs','<h3>Daily agriculture briefing · '+today+'</h3><p>Open the official release list and choose Agriculture & Farmers Welfare. Read one recent update. Capture a policy objective, a verified number and a possible exam question.</p>'+link('https://www.pib.gov.in/AllRelease.aspx?MenuId=22&PMO=1&lang=1&reg=1','PIB daily releases')+'<div id="pibNews"></div><label>Today’s note<textarea id="fhnote" rows="5" style="display:block;width:100%;font:inherit" maxlength="5000"></textarea></label><button class="btn" id="fhsave">Save on this device</button><span id="fhstatus" role="status"></span><details><summary>Previous seven days</summary><div id="fhpast"></div></details>']]
function openTab(i){
 window.lifePage('Exam planner','<div class="line">'+panels.map(([name],k)=>'<button class="btn" aria-pressed="'+(i===k)+'" data-examtab="'+k+'">'+name+'</button>').join('')+'</div><section class="box stack" id="fhpanel">'+panels[i][1]+'</section>')
 const panel=by('panel')
 panel.querySelectorAll('select').forEach(s=>{s.style.maxWidth='100%';s.style.width='100%'})
 document.querySelectorAll('[data-examtab]').forEach(b=>b.onclick=()=>openTab(+b.dataset.examtab))
 if(i===0){by('dates').onchange=dates;by('events').onclick=e=>{if(e.target.hasAttribute('data-examdate'))save(+e.target.dataset.examdate)};dates()}
 if(i===1){by('b').selectedIndex=1;by('a').onchange=by('b').onchange=overlap;overlap()}
 if(i===2){by('cut').onchange=cut;cut()}
 if(i===4){window.fwHeadlines?.();
 const key='fieldwise-daily-'
 try{by('note').value=localStorage.getItem(key+today)||''
 for(let n=1;n<=7;n++){const date=iso(new Date(Date.parse(today)-n*86400000)),value=localStorage.getItem(key+date);if(value){const p=document.createElement('p');p.textContent=date+' · '+value;by('past').appendChild(p)}}
 }catch{}
 if(!by('past').textContent)by('past').textContent='No notes available on this device.'
 by('save').onclick=()=>{try{localStorage.setItem(key+today,by('note').value);by('status').textContent='Saved'}catch{by('status').textContent='Storage unavailable. Copy your note before leaving.'}}
 }
}
window.examHub=(tab=0)=>openTab(tab)
})()
