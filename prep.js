const study=document.querySelector('.study'),form=study.querySelector('form'),weeks=[...study.querySelectorAll('.weeks input')],key='fieldwise-revision:'+location.pathname.split('/').pop()
function progress(){let done=weeks.map(input=>input.checked);study.querySelector('progress').value=done.filter(Boolean).length;try{localStorage.setItem(key,JSON.stringify(done))}catch{}}
try{const stored=JSON.parse(localStorage.getItem(key));weeks.forEach((e,i)=>e.checked=!!stored?.[i])}catch{}
weeks.forEach(e=>e.onchange=progress);progress()
const statusBox=form.querySelector('[role=status]')
function clearScore(){form.querySelectorAll('.feedback').forEach(e=>e.hidden=true);statusBox.textContent=''}
form.onchange=clearScore
form.onreset=()=>{clearScore();form.querySelector('input').focus()}
form.onsubmit=e=>{
 e.preventDefault()
 let score=0
 form.querySelectorAll('fieldset').forEach(group=>{
 const correct=group.querySelector(':checked').value==='1',msg=group.querySelector('.feedback')
 score+=Number(correct);msg.hidden=false;msg.querySelector('b').textContent=correct?'Correct.':'Review this one. Answer —';msg.classList.toggle('correct',correct)
 })
 statusBox.textContent=score+' / 3 correct. '+(score===3?'Next, try a timed set.':'Review the explanations above and try again.')
 statusBox.scrollIntoView({block:'nearest'})
}
