// Append-only prompt IDs. Each challenge uses the very same bank for play and review.
for(const n of [4,5,6,7]){
 const add=(rule,test)=>rdPrompt('word','Find a '+n+'-letter English word '+rule+'.',w=>w.length===n&&test(w))
 add('with a double letter side by side',w=>/(.)\1/.test(w))
 add('that starts and ends with a vowel (A E I O U)',w=>/^[aeiou].*[aeiou]$/.test(w))
 add('with exactly two different vowels and no repeated vowel (A E I O U)',w=>{const v=w.match(/[aeiou]/g)||[];return v.length===2&&v[0]!==v[1]})
 add('with no A, E or I',w=>!/[aei]/.test(w))
}
for(const [kind,label] of [['city','an Indian city or town'],['capital','a national capital'],['element','a chemical element']]){
 const add=(rule,test)=>rdAdd(kind,'Name '+label+' '+rule+'.',test,rdExtra[kind],rdAlt[kind],'Use the spelling on the game list. Ignore spaces and punctuation.')
 add('with two neighbouring vowels (A E I O U)',w=>/[aeiou]{2}/.test(w))
 add('with at least three different vowels (A E I O U)',w=>new Set(w.match(/[aeiou]/g)||[]).size>=3)
 add('with no repeated letters',w=>new Set(w).size===w.length)
 if(kind==='element')add('containing the letters U and M',w=>w.includes('u')&&w.includes('m'))
 else add('ending in a vowel other than A (E I O U)',w=>/[eiou]$/.test(w))
}
const diveKey='roomriot.dives.v1'
let divePast=[],diveDialog=null
try{divePast=JSON.parse(localStorage.getItem(diveKey)||'[]').filter(d=>rdPrompts[d.id]?.prompt===d.prompt&&Array.isArray(d.words)&&typeof d.key==='string').slice(0,100)}catch{}
function diveTrack(s){
 if(diveDialog?.open&&!['results','final','mini-break'].includes(s.phase))diveDialog.close()
 if(s.q?.i!==52||!['mini-break','results'].includes(s.phase))return
 const a=s.q.arc
 if(!a)return
 const save=(id,stage,rows)=>{
  if(!rdPrompts[id]||!rows?.length)return
  const key=[s.session,s.round,stage,id].join('/')
  if(divePast.some(d=>d.key===key))return
  const mine=rows.find(r=>r.name===me)
  divePast.unshift({key,id,stage,prompt:rdPrompts[id].prompt,at:Date.now(),mine:mine?.word||'',points:mine?.points,words:rows.map(r=>r.word).filter(Boolean)})
  divePast.length=Math.min(100,divePast.length)
 }
 if(s.phase==='mini-break')save(a.challenge?.id,a.stage,a.stageRows)
 else a.history?.forEach((rows,i)=>save(rdPrompts.findIndex(p=>p.prompt===a.stageDetails?.[i]?.prompt),i+1,rows))
 try{localStorage.setItem(diveKey,JSON.stringify(divePast))}catch{}
}
function diveTop(id,words){
 const items=rdBank(id).items
 let top=null,count=0
 const used=new Set(words)
 for(const x of items){
  if(!top||x.tier>top.tier){top=x;count=1}
  else if(x.tier===top.tier){count++;if(used.has(top.name)&&!used.has(x.name))top=x}
 }
 return {top,count}
}
function diveRevealLink(c,rows){
 const {top,count}=diveTop(c.id,rows.map(r=>r.word))
 return top?'<button class=dive-link onclick="diveOpen('+c.id+')"><span>'+(count>1?'One of '+count+' best':'Best answer')+' · '+rdPoints[top.tier]+' base pts</span><b>'+safeText(top.name)+'</b><span>All '+rdBank(c.id).items.length+' answers ›</span></button>':''
}
function diveLink(label){return '<button class=dive-launch onclick="diveOpen()">'+label+' ↗</button>'}
function diveOpen(id){
 if(role&&['play','intro','ready','mini-ready'].includes(state?.phase))return
 if(!diveDialog){
  const el=diveDialog=document.createElement('dialog')
  el.id='diveLog';el.setAttribute('aria-label','Riot Depths answer book')
  document.body.appendChild(el)
  el.innerHTML='<header><button id=dBack>‹ Dives</button><strong>RIOT DEPTHS</strong><button id=dClose aria-label="Close answer book">×</button></header><section id=dBody></section>'
  $('dClose').onclick=()=>el.close()
  $('dBack').onclick=()=>diveOpen()
 }
 const el=diveDialog,body=$('dBody')
 if(!el.open)el.showModal()
 $('dBack').hidden=id==null
 const current=role&&state?.q?.i===52&&['mini-break','results'].includes(state.phase)
 const pool=current?divePast.filter(d=>d.key.startsWith(state.session+'/'+state.round+'/')):divePast
 const entry=typeof id==='object'?id:pool.find(d=>d.id===id)
 const index=entry?.id??id
 const page=(items,render)=>{
  const list=$('dList'),more=$('dMore')
  list.replaceChildren();let offset=0
  const next=()=>{
   list.insertAdjacentHTML('beforeend',items.slice(offset,offset+40).map(render).join(''))
   offset+=40;more.hidden=offset>=items.length
  }
  next();more.onclick=next
  if(!items.length)list.textContent='No matches. Try another spelling.'
  body.scrollTop=0
 }
 const controls='<input type=search id=dSearch autocomplete=off><select id=dFilter aria-label="Filter list"></select><p id=dCount></p><div id=dList></div><button id=dMore>Show 40 more ↓</button>'
 if(index==null){
  body.innerHTML='<h2>Answer book</h2><p>'+(current?'Completed dives in this round': 'Your last 100 dives on this device')+'</p>'+controls
  const search=$('dSearch'),filter=$('dFilter')
  search.placeholder='Find a question or topic';search.setAttribute('aria-label',search.placeholder)
  filter.innerHTML='<option value=past>Played dives ('+pool.length+')</option>'+(current?'':'<option value=all>All questions ('+rdPrompts.length+')</option>')
  if(!pool.length&&!current)filter.value='all'
  const show=()=>{
   const past=filter.value==='past',data=past?pool:rdPrompts.map((p,id)=>({id,prompt:p.prompt}))
   const matches=data.filter(d=>rdKey(d.prompt+rdThemes[rdPrompts[d.id].kind]).includes(rdKey(search.value)))
   $('dCount').textContent=matches.length+' questions'
   page(matches,d=>'<button class=dQuestion data-index="'+data.indexOf(d)+'"><span>'+safeText(rdThemes[rdPrompts[d.id].kind])+(past?' · '+new Date(d.at).toLocaleDateString('en-IN')+' · Dive '+Number(d.stage):'')+'</span>'+safeText(d.prompt)+(past&&d.points!=null?'<b>'+safeText(d.mine||'No answer')+' · '+Number(d.points)+' pts</b>':'')+'</button>')
   $('dList').onclick=e=>{const b=e.target.closest('button');if(b)diveOpen(data[b.dataset.index])}
  }
  search.oninput=filter.onchange=show;show();return
 }
 const bank=rdBank(index),words=entry?.words||[],{top,count}=diveTop(index,words)
 if(!top){body.textContent='The dictionary is still loading. Reopen the book in a moment.';return}
 const picks=new Map()
 for(const word of words)picks.set(word,(picks.get(word)||0)+1)
 const items=bank.items.slice().sort((a,b)=>b.tier-a.tier||a.name.localeCompare(b.name))
 body.innerHTML='<h2>'+safeText(rdPrompts[index].prompt)+'</h2><div class=dBest><span>'+(count>1?'One of '+count+' top answers':'Top answer')+' · '+rdTiers[top.tier]+'</span><strong>'+safeText(top.name)+'</strong>'+rdPoints[top.tier]+' base pts</div><p>'+(entry?.points!=null?'You · '+safeText(entry.mine||'No answer')+' · '+Number(entry.points)+' pts<br>':'')+'A unique pick earns 10 extra points in multiplayer.</p>'+controls
 const search=$('dSearch'),filter=$('dFilter')
 search.placeholder='Search answers or abbreviations';search.setAttribute('aria-label',search.placeholder)
 filter.innerHTML='<option value=all>All answers</option>'+(words.length?'<option value=room>Room picks</option><option value=miss>Missed by everyone</option>':'')+rdTiers.map((t,i)=>items.some(x=>x.tier===i)?'<option value="'+i+'">'+t+' · '+rdPoints[i]+' pts</option>':'').reverse().join('')
 const show=()=>{
  const k=rdKey(search.value),f=filter.value,alias=bank.exact.get(k)
  const matches=items.filter(x=>(!k||x.key.includes(k)||x===alias)&&(f==='all'||(f==='room'?picks.has(x.name):f==='miss'?!picks.has(x.name):x.tier===+f)))
  $('dCount').textContent=matches.length+' of '+items.length+' accepted answers · base points'
  page(matches,x=>'<div class=dRow><div>'+safeText(x.name)+'<span style="color:'+rdColors[x.tier]+'">'+rdTiers[x.tier]+(entry?.mine===x.name?' · You':'')+(picks.has(x.name)?' · '+picks.get(x.name)+' picked':'')+'</span></div><b>'+rdPoints[x.tier]+'</b></div>')
 }
 search.oninput=filter.onchange=show;show()
}
