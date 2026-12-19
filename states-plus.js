(()=>{
const gov='www.india.gov.in/directory/contact-directory/state-uts', directory='www.upsc.gov.in/external-links/state-public-service-commissions', icar='icar.gov.in/sites/default/files/Circulars/ICAR-Telephone-Directory-2026.pdf#page=208'
const links={NE:['CAU Imphal · regional admissions','cau.ac.in/how-to-get-admitted-in-cau-imphal/'],IN:['ICAR · university directory',icar]}
const areas=`JK|Jammu and Kashmir|jkpsc.nic.in|orchard management|SKUAST Kashmir|skuastkashmir.ac.in
LA|Ladakh|ladakh.gov.in/recruitment-corner/|protected cultivation|IN
HP|Himachal Pradesh|hppsc.hp.gov.in|horticulture|Dr YS Parmar University|www.yspuniversity.ac.in
PB|Punjab|www.ppsc.gov.in|farm machinery|Punjab Agricultural University|pau.edu
CH|Chandigarh|www.chandigarh.gov.in/public-notices/vacancies|landscaping|IN
HR|Haryana|hpsc.gov.in|crop insurance|CCS Haryana Agricultural University|www.hau.ac.in
UK|Uttarakhand|psc.uk.gov.in|hill agriculture|Pantnagar admissions|www.gbpuat.ac.in/academics/admissions/index.html
RJ|Rajasthan|rpsc.rajasthan.gov.in|dryland farming|SKNAU Jobner|www.sknau.ac.in
DL|Delhi|dsssb.delhi.gov.in/dsssb/recruitment|agricultural research|ICAR-IARI admissions|www.iari.res.in/en/admission.php
UP|Uttar Pradesh|uppsc.up.nic.in|sugarcane extension|ANDUAT|www.nduat.org
BR|Bihar|bpsc.bihar.gov.in|maize production|Dr Rajendra Prasad Central Agricultural University|rpcau.ac.in
SK|Sikkim|spsc.sikkim.gov.in|organic farming|NE
AR|Arunachal Pradesh|appsc.gov.in|fruit production|NE
AS|Assam|apsc.nic.in|tea production|Assam Agricultural University|aau.ac.in/admission
NL|Nagaland|npsc.nagaland.gov.in|agroforestry|Nagaland University admissions|admission.nagalanduniversity.ac.in
ML|Meghalaya|mpsc.meghalaya.gov.in|spice crops|NE
MN|Manipur|mpscmanipur.gov.in|horticulture|NE
MZ|Mizoram|mpsc.mizoram.gov.in|bamboo cultivation|NE
TR|Tripura|tpsc.tripura.gov.in|plantation crops|NE
GJ|Gujarat|gpsc.gujarat.gov.in|dairy operations|Anand Agricultural University|www.aau.in
MP|Madhya Pradesh|mppsc.mp.gov.in|soybean production|JNKVV|www.jnkvv.org
JH|Jharkhand|www.jpsc.gov.in|rural livelihoods|Birsa Agricultural University|new.bauranchi.org
WB|West Bengal|psc.wb.gov.in|rice research|BCKV|bckv.edu.in
CG|Chhattisgarh|psc.cg.gov.in|paddy procurement|IGKV|igkv.ac.in
OD|Odisha|www.opsc.gov.in|aquaculture|OUAT|ouat.ac.in
DH|Dadra and Nagar Haveli and Daman and Diu|ddd.gov.in/ojas/|nursery management|IN
MH|Maharashtra|mpsc.gov.in|grape export|MPKV Rahuri|www.mpkv.ac.in
TG|Telangana|www.tgpsc.gov.in|seed production|PJTAU · postgraduate admissions|pjtau.edu.in/pg/
AP|Andhra Pradesh|portal-psc.ap.gov.in/HomePages/RecruitmentNotifications|aquaculture|ANGRAU · admissions and notices|angrau.ac.in
GA|Goa|www.goa.gov.in/citizen/recruitment/|agritourism|IN
KA|Karnataka|kpsc.kar.nic.in|coffee production|UAS Bangalore|www.uasbangalore.edu.in
TN|Tamil Nadu|www.tnpsc.gov.in|micro irrigation|Tamil Nadu Agricultural University|tnau.ac.in
KL|Kerala|www.keralapsc.gov.in|spice processing|Kerala Agricultural University|admissions.kau.in
PY|Puducherry|www.py.gov.in|coastal farming|IN
LD|Lakshadweep|lakshadweep.gov.in/recruitment/|coconut processing|IN
AN|Andaman and Nicobar Islands|www.andaman.gov.in|island agriculture|IN`.split('\n').map(t=>t.split('|')).sort((a,b)=>a[1].localeCompare(b[1]))
const rows=['. JK LA','. PB HP UK','. CH HR DL UP . SK . AR','RJ . . . BR . AS NL','GJ MP . JH WB ML . MN','DH MH CG OD . TR MZ','. GA TG AP','. KA TN PY','LD KL . . . . AN']
let region='TG',interest=0,stage=0
const el=id=>document.getElementById('fwMap'+id),link=(path,title)=>'<a href="https://'+path+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>'
const fields=['Local focus','Agriculture','Rural development','Agribusiness','Plant breeding','GIS','Food processing']
function cards(){
 const [code,name,portal,focus,school,url]=areas.find(x=>x[0]===region),edu=links[school]||[school,url],term=interest?fields[interest]:focus
 el('Area').value=code
 document.querySelectorAll('#fwMapGrid button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.value===region)))
 el('Info').innerHTML=`<small>SELECTED REGION</small><h2>${name}</h2><p>Try the keyword <strong>${focus}</strong> alongside “agriculture” when searching vacancies.</p>${link(portal,({AP:'APPSC · recruitment notices',TG:'TGPSC · recruitment portal',PY:'Territory website',AN:'Territory website'})[code]||'Recruitment portal')}${link(edu[1],edu[0])}${['TG','AP'].includes(code)?'<p>'+ (code==='TG'?'Look for Agriculture Officer notices. Check local cadre rules, degree wording and the current PJTAU intake.':'Search APPSC for Agriculture Officer or Horticulture Officer. Check the eligible degree for each post and the admission bulletin at ANGRAU.')+'</p>':''}`
 el('Matches').innerHTML=`<div class="box"><strong>${term} · ${name}</strong><p>On the AICTE portal select ${name} under State / UT. If the search is empty, broaden the keyword to “agriculture” or try remote roles.</p>${link('internship.aicte-india.org/internships?q='+encodeURIComponent(term),'Search AICTE for '+term)}${link('internship.aicte-india.org/internships/rural','Rural development listings')}</div>`+
 (stage!==2?`<div class="box"><strong>Student research training</strong><p>Ask your department about a supervisor, project dates and institute approval. Check whether the host accepts your degree.</p>${link('icar.org.in/en/node/8105','ICAR trainee guidelines')}${link(edu[1],edu[0])}</div>`:'')+
 (stage!==1?`<div class="box"><strong>Graduate apprenticeships</strong><p>On NATS, check whether the advertisement includes your discipline and graduation year. Apprenticeships are distinct from student internships.</p>${link('nats.education.gov.in','National Apprenticeship Training Scheme')}</div>`:'')+
 `<div class="box"><strong>Research and crop science · India</strong><p>ICRISAT lists short internships and research programmes. Check the host location, current fees and duration before applying.</p>${link('www.icrisat.org/learning','ICRISAT learning programmes')}</div>`
}
window.stateHub=function(){
 const names=Object.fromEntries(areas)
 window.lifePage('Explore India',`<style>#fwMapWrap{text-align:left;overflow-wrap:anywhere}#fwMapWrap select{display:block;width:100%;max-width:100%;padding:10px 4px;font-size:16px;margin:6px 0 12px;min-height:46px}#fwMapWrap a{display:block;padding:12px 0;text-decoration:underline}#fwMapGrid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin:10px 0}#fwMapGrid button{display:grid;place-items:center;background:#deefe5;color:#174530;border:1px solid #bcdbca;border-radius:9px;font-size:clamp(11px,2.2vw,15px);padding:0;min-width:0;min-height:41px}#fwMapGrid button[aria-pressed=true],#fwMapGrid button:hover{background:#17553c;color:white}#fwMapGrid button:focus-visible{outline:3px solid #e29328}.fwMapPair{display:grid;grid-template-columns:1.2fr 1fr;gap:18px;align-items:center}#fwMapWrap h2{font-size:26px;margin:10px 0}#fwMapWrap label{font-weight:bold}#fwMapWrap p{font-size:15px;line-height:1.5}@media(max-width:680px){.fwMapPair{grid-template-columns:100%}#fwMapGrid{gap:2px}#fwMapGrid button{border-radius:5px}}</style>
 <div id="fwMapWrap"><div class="line"><button class="btn" onclick="document.getElementById('fwMapFinder').scrollIntoView()">Find internships ↓</button></div>
 <p>Choose a state or union territory. These links open official directories and study options. Check the latest notices for dates, language and eligibility.</p>
 <label for="fwMapArea">State or union territory</label><select id="fwMapArea">${areas.map(([c,n])=>'<option value="'+c+'">'+n+'</option>').join('')}</select>
 <div class="fwMapPair"><div><div id="fwMapGrid" role="group" aria-label="India tile map">${rows.map((r,y)=>r.split(' ').map((c,x)=>c==='.'?'':`<button style="grid-column:${x+1};grid-row:${y+1}" title="${names[c]}" aria-label="${names[c]}" value="${c}">${c}</button>`).join('')).join('')}</div><p>Tile map with approximate positions. Select by full name above.</p></div><div id="fwMapInfo" class="box" aria-live="polite"></div></div>
 <h2 id="fwMapFinder" tabindex="-1">Internship finder</h2><p>Filter the suggested search routes. These are portals, not confirmed openings.</p><div class="fwMapPair"><label>Interest<select id="fwMapField">${fields.map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Stage<select id="fwMapStage"><option>Any stage</option><option>Current student</option><option>Graduate</option></select></label></div>
 <div class="tiles" id="fwMapMatches" aria-live="polite"></div><details><summary>Official directories and alternative links</summary>${link(directory,'UPSC · state commissions')}${link(gov,'National Portal · states and UTs')}${link(icar,'ICAR · agricultural university index')}</details></div>`)
 el('Grid').onclick=e=>{if(e.target.tagName==='BUTTON'){region=e.target.value;cards()}}
 el('Area').onchange=e=>{region=e.target.value;cards()}
 el('Field').selectedIndex=interest;el('Stage').selectedIndex=stage
 el('Field').onchange=e=>{interest=e.target.selectedIndex;cards()}
 el('Stage').onchange=e=>{stage=e.target.selectedIndex;cards()}
 cards()
}
window.internHub=function(){window.stateHub();el('Finder').focus();el('Finder').scrollIntoView()}
})()
