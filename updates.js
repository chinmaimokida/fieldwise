(()=>{
const jump=new URLSearchParams(location.search).get('tool')
const routes={tools:life.tools,exam:examHub,study:studyHub,map:stateHub,match:life.match,mock:life.practice,quiz:life.practice,resume:life.cv}
if(Object.hasOwn(routes,jump))routes[jump]()
window.fwHeadlines=async()=>{
const container=document.getElementById('pibNews')
if(!container)return
try{
 const r=await fetch(location.hostname==='chinmaimokida.github.io'? 'https://raw.githubusercontent.com/chinmaimokida/fieldwise/main/briefing.json':'briefing.json',{cache:'no-store'})
 if(!r.ok)return
 const news=await r.json()
 if(!news.entries.length)return
 const note=document.createElement('p');note.textContent='PIB agriculture headlines · feed checked '+news.checked;container.appendChild(note)
 for(const entry of news.entries){
 const u=new URL(entry.url);if(u.protocol!=='https:'||!['pib.gov.in','www.pib.gov.in'].includes(u.hostname))continue
 const a=document.createElement('a');a.href=u.href;a.textContent=entry.title;a.target='_blank';a.rel='noopener'
 const p=document.createElement('p');p.append(a);container.append(p)
 }
}catch{}
}
})()
