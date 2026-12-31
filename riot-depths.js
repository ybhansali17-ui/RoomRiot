// RoomRiot · Riot Depths. Only a prompt ID and canonical answers cross the wire.
RIOT_NEW_GAMES.push(['Riot Depths','Dive deeper with a rare answer. Type one word or title.',22,'#55eced','🌊'])
RIOT_GUIDES.push(['Rarer answers dive deeper.','Type one valid answer. Take another shot if it is missing.','Tap Dive to lock it. Confirm a spelling fix only if it matches your idea.','Everyone descends together. Your distance adds up over the dives.','10–90 points for rarity plus 10 if nobody else picked it. Each point adds 10 m. Your game score averages the dives.','UK → United Kingdom'])
RIOT_GAME_STUDIO.push(['depths','RIOT DEPTHS','Rare answers travel further',['Read','Country'],['Enter','UK'],['Dive','United Kingdom']])
MINI_GAMES.add(52)
riotCategories.find(x=>x[0]==='Brain')[1].push(52)
for(const k of ['family','party','brain'])riotPresets[k].push(52)
shuffleFamilies.push([52]);roomLed.add(52);partyFavourites.add(52)
const rdTiers=['Common','Uncommon','Rare','Deep Cut','Legendary','Abyssal']
const rdColors=['#c3eafc','#80ffbd','#54eaff','#e0abff','#ffce60','#ff91c3']
const rdPoints=[10,25,40,60,75,90]
const rdAliases={
 'United States':'US|USA|United States of America|America','United Kingdom':'UK|Great Britain|Britain','United Arab Emirates':'UAE','DR Congo':'DRC|Democratic Republic of the Congo|Democratic Republic of Congo|Congo Kinshasa','Republic of the Congo':'Congo Brazzaville|Republic of Congo','Czechia':'Czech Republic','Turkey':'Turkiye','Ivory Coast':"Cote d'Ivoire",'Myanmar':'Burma','Eswatini':'Swaziland','Cape Verde':'Cabo Verde','Timor-Leste':'East Timor','Vatican City':'Vatican|Holy See','Netherlands':'Holland','South Korea':'Republic of Korea','North Korea':'DPRK','Palestine':'State of Palestine','Bahamas':'The Bahamas','Gambia':'The Gambia','Russia':'Russian Federation','Central African Republic':'CAR','Bosnia and Herzegovina':'Bosnia|Bosnia Herzegovina','Trinidad and Tobago':'Trinidad Tobago','Saint Kitts and Nevis':'St Kitts and Nevis','Saint Vincent and the Grenadines':'St Vincent and the Grenadines','Saint Lucia':'St Lucia',
 'Dilwale Dulhania Le Jayenge':'DDLJ|Dilwale Dulhaniya Le Jayenge','Kabhi Khushi Kabhie Gham':'K3G|KKKG|Kabhi Khushi Kabhi Gham','Kuch Kuch Hota Hai':'KKHH','Kal Ho Naa Ho':'KHNH|Kal Ho Na Ho','Om Shanti Om':'OSO','Dil To Pagal Hai':'DTPH|Dil Toh Pagal Hai','Kabhi Alvida Naa Kehna':'KANK','My Name Is Khan':'MNIK','Rab Ne Bana Di Jodi':'RNBDJ','Main Hoon Na':'MHN','Chak De! India':'Chak De|CDI','Jab Tak Hai Jaan':'JTHJ','Jab Harry Met Sejal':'JHMS','Don: The Chase Begins Again':'Don|Don 1','Brahmāstra: Part One – Shiva':'Brahmastra|Brahmastra Part 1 Shiva','Rocketry: The Nambi Effect':'Rocketry','Kabhi Haan Kabhi Naa':'KHKN','Phir Bhi Dil Hai Hindustani':'PBDHH','Happy New Year':'HNY','Aśoka':'Ashoka','Ae Dil Hai Mushkil':'ADHM','Pathaan':'Pathan','Baadshah':'Badshah','Baazigar':'Bazigar','One 2 Ka 4':'One Two Ka Four|1 2 Ka 4','Ra.One':'Ra 1','Shakti: The Power':'Shakti','Don 2':'Don Two','Chennai Express':'CE','Hum Tumhare Hain Sanam':'HTHS','Raju Ban Gaya Gentleman':'RBGG'
}
function rdKey(v){return v.normalize('NFKD').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')}
const rdThemes={country:'World map',film:'SRK cinema',animal:'Wildlife',word:'Wordplay'}
const rdPrompts=[]
function rdPrompt(kind,prompt,accept=()=>true){rdPrompts.push({kind,prompt,accept})}
rdPrompt('film','Name a Shah Rukh Khan film from 1992–2023.')
rdPrompt('country','Name a country.')
for(const letter of 'aeinosrt')rdPrompt('country','Name a country containing '+letter.toUpperCase()+'.',w=>w.includes(letter))
for(const n of [4,5,6,7])rdPrompt('country','Name a country with '+n+' letters.',w=>w.length===n)
rdPrompt('country','Name a country ending in A.',w=>w.endsWith('a'))
rdPrompt('animal','Name an animal in one word.')
for(const letter of 'abcdflmprst')rdPrompt('animal','Name a one-word animal starting with '+letter.toUpperCase()+'.',w=>w.startsWith(letter))
for(const n of [3,4,5,6,7,8])rdPrompt('animal','Name an animal with '+n+' letters in one word.',w=>w.length===n)
for(const n of [4,5,6,7]){
 for(const l of 'abcfhmprst')rdPrompt('word','Type a '+n+'-letter English word starting with '+l.toUpperCase()+'.',w=>w.length===n&&w.startsWith(l))
 for(const l of 'denrst')rdPrompt('word','Type a '+n+'-letter English word ending in '+l.toUpperCase()+'.',w=>w.length===n&&w.endsWith(l))
 rdPrompt('word','Type a '+n+'-letter word with a double letter.',w=>w.length===n&&/(.)\1/.test(w))
}
// Release windows change which titles qualify on a replay.
const rdEras=['Deewana|Chamatkar|Raju Ban Gaya Gentleman|Dil Aashna Hai|Kabhi Haan Kabhi Naa|King Uncle|Maya Memsaab|Pehla Nasha|Baazigar|Darr|Anjaam|Karan Arjun|Zamaana Deewana|Guddu|Oh Darling! Yeh Hai India!|Dilwale Dulhania Le Jayenge|Ram Jaane|Trimurti|English Babu Desi Mem|Chaahat|Army|Dushman Duniya Ka|Gudgudee|Koyla|Yes Boss|Pardes|Dil To Pagal Hai|Duplicate|Achanak|Dil Se..|Kuch Kuch Hota Hai|Baadshah', 'Phir Bhi Dil Hai Hindustani|Hey Ram|Josh|Har Dil Jo Pyar Karega|Mohabbatein|Gaja Gamini|One 2 Ka 4|Aśoka|Kabhi Khushi Kabhie Gham|Hum Tumhare Hain Sanam|Devdas|Shakti: The Power|Saathiya|Chalte Chalte|Kal Ho Naa Ho|Yeh Lamhe Judaai Ke|Main Hoon Na|Veer-Zaara|Swades|Kuchh Meetha Ho Jaye|Kaal|Silsiilay|Paheli|Alag|Kabhi Alvida Naa Kehna|Don: The Chase Begins Again|I See You|Chak De! India|Heyy Babyy|Om Shanti Om|Rab Ne Bana Di Jodi|Bhoothnath|Krazzy 4|Shaurya|Kismat Konnection|Luck by Chance|Billu', 'My Name Is Khan|Dulha Mil Gaya|Shahrukh Bola "Khoobsurat Hai Tu"|Ra.One|Don 2|Love Breakups Zindagi|Always Kabhi Kabhi|Jab Tak Hai Jaan|Bombay Talkies|Chennai Express|Bhoothnath Returns|Happy New Year|Dilwale|Bhaag Jeetu Bhaag|Fan|Ae Dil Hai Mushkil|Dear Zindagi|Raees|Tubelight|Jab Harry Met Sejal|Zero|The Zoya Factor|Rocketry: The Nambi Effect|Laal Singh Chaddha|Brahmāstra: Part One – Shiva|Pathaan|Jawan|Tiger 3|Dunki'].map(s=>new Set(s.split('|')))
for(const [i,years] of ['1992–1999','2000–2009','2010–2023'].entries())
 rdPrompt('film','Name a Shah Rukh Khan film from '+years+'.',(_,name)=>rdEras[i].has(name))
const rdCache=new Map()
function rdBank(id){
 if(rdCache.has(id))return rdCache.get(id)
 const {kind,accept}=rdPrompts[id],exact=new Map(),items=[]
 function insert(name,tier){
  const key=kind==='word'?name:rdKey(name)
  if(!accept(key,name))return
  const item={name,tier,key}
  items.push(item);exact.set(key,item)
  if(['country','film'].includes(kind)&&Object.hasOwn(rdAliases,name))
   for(const alias of rdAliases[name].split('|'))exact.set(rdKey(alias),item)
 }
 if(kind==='word'){
  if(RDwords.length!==4)return {items:[],exact}
  for(const chunk of RDwords)chunk.forEach((row,t)=>{for(const word of row.split(' '))if(word)insert(word,t)})
 }else RDdata[kind].forEach((row,t)=>row.split('|').filter(Boolean).forEach(w=>insert(w,t)))
 if(rdCache.size>=8)rdCache.delete(rdCache.keys().next().value)
 const bank={items,exact};rdCache.set(id,bank);return bank
}
function rdChallenge(stage){
 const last=q?.arc?.stageDetails||[]
 const recentKinds=last.map(d=>rdPrompts.find(x=>x.prompt===d.prompt)?.kind)
 const kinds=Object.keys(rdThemes).filter(k=>k!=='word'||RDwords.length===4)
 let choices=kinds.filter(k=>!recentKinds.includes(k))
 if(!choices.length)choices=kinds.filter(k=>k!==recentKinds.at(-1))
 const kind=uniquePrompt('depth-theme',choices)
 const prompt=uniquePrompt('depth-'+kind,rdPrompts.filter(p=>p.kind===kind).map(p=>p.prompt))
 const id=rdPrompts.findIndex(p=>p.prompt===prompt)
 rdBank(id)
 return {type:'depth',prompt,id,sec:22}
}
// Bounded Damerau-Levenshtein, including adjacent transpositions.
function rdDistance(a,b,limit){
 if(Math.abs(a.length-b.length)>limit)return limit+1
 let prev=Array.from({length:b.length+1},(_,j)=>j),older
 for(let i=1;i<=a.length;i++){
  const row=[i];let low=i
  for(let j=1;j<=b.length;j++){
   row[j]=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]))
   if(i>1&&j>1&&a[i-2]===b[j-1]&&a[i-1]===b[j-2])row[j]=Math.min(row[j],older[j-2]+1)
   low=Math.min(low,row[j])
  }
  if(low>limit)return limit+1
  older=prev;prev=row
 }
 return prev[b.length]
}
function rdMatch(id,raw,suggest=false){
 if(typeof raw!=='string'||!raw.trim()||raw.length>72)return null
 const kind=rdPrompts[id].kind,v=raw.trim()
 if(!(kind==='word'||kind==='animal'?/^[a-z]+$/i:/^[\p{L}\p{M}0-9 .’'":!&–()-]+$/u).test(v))return null
 const key=rdKey(v),{exact,items}=rdBank(id)
 if(exact.has(key))return {item:exact.get(key),confirm:false}
 if(!suggest||key.length<5||kind==='country'&&key==='congo')return null
 // Never expand a prefix, autocorrect an acronym or offer a list of answers.
 if(items.some(x=>x.key.startsWith(key)))return null
 // A real title outside the release window must never turn into a different film.
 if(kind==='film'&&id!==0&&rdBank(0).exact.has(key))return null
 if(kind==='country'&&id!==1&&rdBank(1).exact.has(key))return null
 const max=key.length>=17?3:key.length>=10?2:1
 let best=max+1,winner=null
 for(const x of items){
  if(x.key.length<5||Math.abs(x.key.length-key.length)>max)continue
  const d=rdDistance(key,x.key,max)
  if(d<best){winner=x;best=d}else if(d===best)winner=null
 }
 return winner&&best<=max?{item:winner,confirm:true}:null
}
function rdScore(c,people,ans){
 const entries=people.map(p=>rdMatch(c.id,ans.get(p.name)?.v)?.item)
 const rows=people.map((p,i)=>{
  const x=entries[i],unique=!!x&&entries.filter(y=>x===y).length===1&&people.length>1
  const points=x?rdPoints[x.tier]+(unique?10:0):0
  const label=x?x.name+' · '+rdTiers[x.tier]+(unique?' · solo +10':''):'No answer'
  return {name:p.name,points,label,detail:label,correct:+!!x,attempt:1,reaction:null,word:x?.name,tier:x?.tier,unique}
 }).sort((a,b)=>b.points-a.points)
 return {rows,distribution:[]}
}
function rdSubmit(){
 if(locked||!$('rdInput')||state.phase!=='play')return
 const v=$('rdInput').value,r=rdMatch(miniLocal.c.id,v,true),hint=$('rdHint')
 if(rdPrompts[miniLocal.c.id].kind==='word'&&RDwords.length!==4){hint.textContent='Word list unavailable. Reload to reconnect.';return}
 if(!r){hint.textContent='No match in this list. Try again.';return}
 if(r.confirm){
  hint.innerHTML='<button type=button>Use “'+safeText(r.item.name)+'”?</button>'
  hint.firstChild.onclick=()=>{if($('rdInput')?.value===v)miniSubmit(r.item.name)}
 }else miniSubmit(r.item.name)
}
function rdHint(input){
 const r=rdMatch(miniLocal.c.id,input.value)
 $('rdHint').textContent=r&&r.item.name.toLowerCase()!==input.value.trim().toLowerCase()?r.item.name:''
}

function rdRace(rows){
 return '<div aria-hidden=true class=rdRace>'+rows.map((r,i)=>'<i style="--x:'+((i+.5)*100/rows.length)+'%;--y:'+(r.points*.8)+'%;--d:'+(r.points?750+10*r.points:550)+'ms;--c:'+(rdColors[r.tier]||'#94a5bc')+'">'+safeText(r.name.slice(0,1))+'</i>').join('')+'</div>'
}
function rdFrame(s,body,scene){
 const a=s.q.arc
 return '<div class="rd '+scene+'"><canvas id=rdSea aria-hidden=true></canvas><div class=rdTop><b id=rdMeters>0 m</b><span>RIOT DEPTHS</span><b>DIVE '+Math.max(1,a.stage)+' / '+a.total+'</b></div>'+body+'</div>'
}
function rdIntro(s){
 return rdFrame(s,'<div class=rdTitle><small>THE MIDNIGHT EXPEDITION</small><h2>Riot<br>Depths</h2></div><div class=rdCall><p>Type a rare answer to dive deeper.</p><strong id=count>5</strong>DIVING IN</div>','rdIntro')
}
function rdPlay(s,watch=false,waiting=''){
 const c=s.q.arc.challenge,k=rdPrompts[c.id].kind
 const sub={country:'UN members + Palestine & Vatican City. Use common English names.',film:'Cameos and voice roles count. Initials welcome.',animal:'One English name, no spaces. Birds and fish count.',word:'One word, A–Z only. No proper names.'}[k]
 let form=waiting?'<div class=rdWait><strong>'+waiting+'</strong><div id=waitingPlayers></div><div id=waitingClock></div></div>':watch?'<div class=rdWait>Waiting for the divers…</div>':'<form class=rdForm onsubmit="event.preventDefault();rdSubmit()"><div id=rdHint aria-live=polite></div><input id=rdInput oninput="rdHint(this)" aria-label="Your dive answer" maxlength=72 autocomplete=off autocorrect=off autocapitalize=off spellcheck=false placeholder="Your answer"><button type=submit>Dive ↓</button></form>'
 return rdFrame(s,'<div class=rdAsk><small>'+rdThemes[k]+'</small><h2>'+safeText(c.prompt)+'</h2><p>'+sub+'</p></div><div class=rdFoot><div class=rdTime><span>Rarer goes deeper</span><b id=clock>'+c.sec+'s</b></div><div class=rdLine><i id=bar></i></div>'+form+'</div>','rdPlay')
}
function rdReveal(s){
 const a=s.q.arc,rows=a.stageRows,own=rows.find(r=>r.name===me),r=own||rows[0],best=rows[0]
 if(!r)return 'No dives'
 const show=rows.filter(p=>p.name!==r.name)
 return rdFrame(s,rdRace(rows)+'<div class=rdPrize style="--tint:'+(rdColors[r.tier]||'#ffffff')+'"><div class=rdWord>'+safeText(r.word||'No answer')+'</div><div class=rdBadge><small>'+safeText(r.name)+' · '+(r.unique?'Solo bonus +10':r.word?'Shared answer':'Missed dive')+'</small><h2>'+(rdTiers[r.tier]||'Surfaced')+'</h2><strong>+'+r.points+' pts · '+r.points*10+' m</strong></div></div><div class=rdPodium><small>'+(best.points?(rows.filter(p=>p.points===best.points).length>1?'Tied at '+best.points*10+' m':'Deepest dive · '+safeText(best.name)):'No valid answers')+'</small><div class=rdRanks>'+show.map(p=>'<div><span>'+safeText(p.name)+'</span><b>'+safeText(p.word||'—')+'</b><em>'+p.points*10+'m</em></div>').join('')+'</div><footer>'+(a.stage===a.total?'Results':'Next dive')+' in <b id=miniBreakClock>5</b></footer></div>','rdReveal')
}
// A low-resolution ocean rendered at native pixel boundaries. Keep the HUD in the DOM.
function rdOcean(s){
 const canvas=$('rdSea')
 if(!canvas?.getContext||canvas.dataset.started)return
 canvas.dataset.started='yes'
 const ctx=canvas.getContext('2d'),a=s.q.arc,reveal=s.phase==='mini-break',intro=['intro','ready'].includes(s.phase)
 const row=reveal&&(a.stageRows.find(r=>r.name===me)||a.stageRows[0])
 const base=a.depths?.find(d=>d.name===(me||row?.name))?.m||0,delta=row?row.points*10:0
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const offset=s.elapsed||0,start=performance.now()-offset
 const dur=reveal?750+10*(a.stageRows[0]?.points||0):550
 canvas.parentElement.style.setProperty('--rdtime',dur+'ms')
 canvas.parentElement.style.setProperty('--rdlag',-offset+'ms')
 if(reveal&&offset<400&&on){
  fxTone(470,54,dur/1000,.12,'sine')
  if(delta)[1,1.25,1.5,2].slice(0,2+Math.floor(row.tier/2)).forEach((k,j)=>fxTone(320*k,330*k,.4,.07,'triangle',dur/1000+j*.082))
 }
 const h=220,w=Math.max(110,Math.round(h*canvas.clientWidth/Math.max(1,canvas.clientHeight)))
 canvas.width=w;canvas.height=h
 let prev=-100
 const box=(x,y,b,d,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),b,d)}
 const sub=['       oo         ','       bo         ','       b          ','     bbbbb        ','   bbooooobb      ','  booyyyyyoob   bb',' booyybbbbbyob bcb',' byyybccwwbyybbccb',' byyybwcctbyybbccb',' booyybtbtbyob bcb','  brooyyyyrob   bb','   bbrrrrrbb      ','     bbbbb        ']
 const palette={b:'#10213d',o:'#ff8a47',y:'#ffd373',r:'#ce4255',c:'#5df4ff',w:'#fffde4',t:'#0d89ae'}
 function draw(now){
  if(!canvas.isConnected)return
  if(now-prev<40){requestAnimationFrame(draw);return}
  prev=now
  const ms=now-start,t=reduce?0:ms/1000,f=reveal?(reduce?1:Math.min(1,ms/dur)):0
  const travel=delta*(1-Math.cos(f*Math.PI))/2,depth=base+Math.round(travel)
  setRoomText($('rdMeters'),depth+' m')
  const surface=intro?78:base===0?18:0,top=surface-travel*.28
  const dark=Math.min(1,depth/1700)
  const g=ctx.createLinearGradient(0,0,0,h)
  g.addColorStop(0,dark>.55?'#342763':'#127eac');g.addColorStop(.48,dark>.55?'#1a1447':'#074767');g.addColorStop(1,'#050d24')
  box(0,0,w,h,g)
  if(top>0){
   box(0,0,w,top,'#67c5e2')
   for(let j=0;j<5;j++)box(0,top-7*j-7,w,7,['#ffba85','#ffd19c','#ffe5b2','#aae4e6','#89d8e7'][j])
   for(let j=-13;j<=13;j++){let r=Math.floor(Math.sqrt(180-j*j));box(w*.77-r,top-22+j,r*2,1,'#fff1b7')}
   for(let i=0;i<5;i++){let x=(i*59+t*1.4)%(w+35)-30,y=top-32-(i*13)%37;box(x,y,28,3,'#ffffec');box(x+6,y-3,12,4,'#ffffec')}
   for(let x=0;x<w;x+=2){
    let cliff=Math.max(0,20-Math.min(x,w-x)*.7+Math.sin(x)*2)
    box(x,top-cliff,2,cliff+2,'#1b4060')
    box(x,top+Math.sin(x*.15+t*2),2,2,'#acfff2')
   }
  }
  for(let i=0;i<80;i++){
   let x=(i*47+Math.sin(t+i)*3)%w,y=(i*71-t*(2+i%5)-travel*.55+1100)%h
   if(y>top)box(x,y,i%5?1:2,1,i%3?'#a9f7ff55':'#67e9ffc0')
  }
  for(let i=0;i<11;i++){
   let x=((w+40)*3+i*53+(i%2?1:-1)*t*(3+i%4))%(w+40)-18,y=(i*31+550-travel*.31)%h
   if(y<top+5)continue
   let color=i%3?'#04213e99':'#30ddde99'
   box(x,y,7,3,color);box(x+2,y-1,3,5,color);box(x+(i%2?-2:7),y-1,2,5,color)
  }
  for(let side of [0,1])for(let i=0;i<8;i++){
   let x=side?w-i*3:i*3,y=h-38+i*4+Math.sin(i*8)*7
   box(x,y,4,65,'#06132c')
   if(i%2){box(x,y-8,2,9,'#2e7387');box(x-2,y-6,6,2,'#2e7387');box(x-2,y-9,1,5,'#62e2c2')}
  }
  const X=intro?w*.5-18:w*.49-17+Math.sin(t)*5,Y=intro?top-8:reveal?24+f*5:104
  for(let j=0;j<sub.length;j++)for(let i=0;i<sub[j].length;i++){const color=palette[sub[j][i]];if(color)box(X+i*2,Y+j*2+Math.sin(t*2)*2,2,2,color)}
  for(let i=0;i<5;i++)box(X+36+(t*11+i*4)%21,Y+13-((t*11+i*4)%21)*.6,2,2,'#b6faff')
  if(!reduce)requestAnimationFrame(draw)
 }
 draw(performance.now())
}
function rdReady(s){
 return rdFrame(s,'<div class=rdTitle><small>THE MIDNIGHT EXPEDITION</small><h2>Riot<br>Depths</h2></div><div class=rdCall><p>Type a rare answer. Dive together.<br>+10 if nobody else picks yours.</p>'+(me?'<button id=readyBtn onclick="readyTap()">Ready to dive ↓</button>':'')+(role==='host'?'<button onclick="startCountdown()">Start now</button>':'')+'<div id=readyCount></div><div>Auto-start in <b id=readyClock>'+READY_SECONDS+'</b>s</div><button onclick="openGameGuide(52,\'active\')">How to play</button></div>','rdIntro')
}
