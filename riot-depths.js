// RoomRiot · Riot Depths. Only a prompt ID and canonical answers cross the wire.
RIOT_NEW_GAMES.push(['Riot Depths','Dive deeper with a rare answer. Type one word or title.',22,'#55eced','🌊'])
RIOT_GUIDES.push(['Rarer answers dive deeper.','Each dive brings a new topic. Type one answer and try again if it’s missing.','Tap Dive to lock it. Confirm a spelling fix only if it matches your idea.','Everyone descends together. Your distance adds up over the dives.','10–90 points for rarity plus 10 if nobody else picked it. Each point adds 10 m. Your game score averages the dives.','UK → United Kingdom'])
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
 const {kind,accept,rows,aliases}=rdPrompts[id],exact=new Map(),items=[]
 const alt=aliases||(['country','film'].includes(kind)?rdAliases:{})
 function insert(name,tier){
  const key=kind==='word'||kind==='tiles'?name:rdKey(name)
  if(!accept(key,name))return
  const item={name,tier,key}
  items.push(item);exact.set(key,item)
  if(Object.hasOwn(alt,name))
   for(const alias of alt[name].split('|'))exact.set(rdKey(alias),item)
 }
 if(kind==='word'||kind==='tiles'){
  if(RDwords.length!==4)return {items:[],exact}
  for(const chunk of RDwords)chunk.forEach((row,t)=>{for(const word of row.split(' '))if(word)insert(word,t)})
 }else (rows||RDdata[kind]).forEach((row,t)=>row.split('|').filter(Boolean).forEach(w=>insert(w,t)))
 if(rdCache.size>=8)rdCache.delete(rdCache.keys().next().value)
 const bank={items,exact};rdCache.set(id,bank);return bank
}
function rdChallenge(stage){
 const last=q?.arc?.stageDetails||[]
 if(typeof rdMixDraw==='function'){
  const {prompt}=rdMixDraw(last),id=rdPrompts.findIndex(p=>p.prompt===prompt)
  rdBank(id)
  return {type:'depth',prompt,id,sec:22,...(rdPrompts[id].pictures?{reveal:6000}:{})}
 }
 const recentKinds=last.map(d=>rdPrompts.find(x=>x.prompt===d.prompt)?.kind)
 const kinds=Object.keys(rdThemes).filter(k=>k!=='word'||RDwords.length===4)
 let choices=kinds.filter(k=>!recentKinds.includes(k))
 if(!choices.length)choices=kinds.filter(k=>k!==recentKinds.at(-1))
 const kind=uniquePrompt('depth-theme',choices)
 const prompt=uniquePrompt('depth-'+kind,rdPrompts.filter(p=>p.kind===kind).map(p=>p.prompt))
 const id=rdPrompts.findIndex(p=>p.prompt===prompt)
 rdBank(id)
 return {type:'depth',prompt,id,sec:22,...(rdPrompts[id].pictures?{reveal:6000}:{})}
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
 if(!(kind==='word'||kind==='tiles'||kind==='animal'?/^[a-z]+$/i:/^[\p{L}\p{M}0-9 .,’'":!?&–()-]+$/u).test(v))return null
 const key=rdKey(v),{exact,items}=rdBank(id)
 if(exact.has(key))return {item:exact.get(key),confirm:false}
 if(kind==='tiles'||!suggest||key.length<5||kind==='country'&&key==='congo')return null
 // Never expand a prefix, autocorrect an acronym or offer a list of answers.
 if(items.some(x=>x.key.startsWith(key)))return null
 // A real title outside the release window must never turn into a different film.
 if(kind==='film'&&!rdPrompts[id].rows&&id!==0&&rdBank(0).exact.has(key))return null
 const root=rdPrompts[id].root
 if(root!=null&&root!==id&&rdBank(root).exact.has(key))return null
 if(kind==='country'&&id!==1&&rdBank(1).exact.has(key))return null
 if(kind==='animal'&&id!==15&&rdBank(15).exact.has(key))return null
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
 if(['word','tiles'].includes(rdPrompts[miniLocal.c.id].kind)&&RDwords.length!==4){hint.textContent='Word list unavailable. Reload to reconnect.';return}
 if(!r){riotFx("miss");hint.textContent=rdWrongPrompt(miniLocal.c.id,v);return}
 if(r.confirm)rdOffer(hint,r,v)
 else miniSubmit(r.item.name)
}
function rdOffer(hint,r,v){
  hint.innerHTML='<button type=button>Use “'+safeText(r.item.name)+'”?</button>'
  hint.firstChild.onclick=()=>{if($('rdInput')?.value===v)miniSubmit(r.item.name)}
}
let rdHintTimer
function rdHint(input){
 clearTimeout(rdHintTimer)
 const id=miniLocal.c.id,p=rdPrompts[id],v=input.value,r=rdMatch(id,v),hint=$('rdHint')
 if(p.phrase){hint.textContent=rdTileHint(p,v.trim())||(r?'Ready to dive':'');return}
 hint.textContent=r&&r.item.name.toLowerCase()!==v.trim().toLowerCase()?r.item.name:''
 if(!r&&v.trim().length>=5&&p.kind!=='word'){
  rdHintTimer=setTimeout(()=>{
   if(!input.isConnected||input.value!==v||locked||miniLocal?.c.id!==id)return
   const fix=rdMatch(id,v,true)
   if(fix?.confirm)rdOffer(hint,fix,v)
  },360)
 }
}
function rdPosition(a,rows,r){
 const before=p=>a.depths?.find(d=>d.name===p.name)?.m||0
 const after=p=>before(p)+10*p.points
 const rank=f=>1+rows.filter(p=>f(p)>f(r)).length
 const place=rank(after),move=rank(before)-place
 const tied=rows.some(p=>p!==r&&after(p)===after(r))
 return '<div class=rdPosition>'+ (rows.length>1?(tied?'Tied ':'')+'#'+place+' of '+rows.length+' · ':'')+after(r)+' m total'+(a.stage>1&&move?' · '+(move>0?'↑':'↓')+Math.abs(move):'')+'</div>'
}
function rdUnpicked(c,rows){
 if(typeof diveRevealLink==='function')return diveRevealLink(c,rows)
 const p=rdPrompts[c?.id]
 if(!p||['word','tiles'].includes(p.kind))return ''
 const picks=new Set(rows.map(r=>r.word))
 const items=rdBank(c.id).items.filter(x=>x.tier>=3&&x.name.length<=20&&!picks.has(x.name))
 if(!items.length)return ''
 const item=items[(c.id+rows.reduce((n,r)=>n+r.points,0))%items.length]
 return '<div class=rdUnpicked>Unclaimed · '+safeText(item.name)+' · '+rdTiers[item.tier]+'</div>'
}
function rdShared(rows,r){
 if(!r.word)return 'Missed dive'
 if(r.unique)return 'Solo bonus +10'
 const mates=rows.filter(p=>p!==r&&p.word===r.word)
 return mates.length?'Same as '+safeText(mates[0].name)+(mates.length>1?' +'+(mates.length-1):''):'Solo practice'
}
function rdRace(rows){
 return '<div aria-hidden=true class=rdRace>'+rows.map((r,i)=>'<i style="--x:'+((i+.5)*100/rows.length)+'%;--y:'+(r.points*.8)+'%;--d:'+(r.points?750+10*r.points:550)+'ms;--c:'+(rdColors[r.tier]||'#94a5bc')+'">'+safeText(r.name.slice(0,1))+'</i>').join('')+'</div>'
}
function rdFrame(s,body,scene){
 const a=s.q.arc
 return '<div class="rd '+scene+'"><canvas id=rdSea aria-hidden=true></canvas><div class=rdGauge aria-hidden=true><span></span><b>YOU</b><span></span></div><div class=rdTop><b id=rdMeters>0 m</b><span>RIOT DEPTHS</span><b>DIVE '+Math.max(1,a.stage)+' / '+a.total+'</b></div>'+body+'</div>'
}
function rdIntro(s){
 return rdFrame(s,'<div class=rdTitle><small>THE MIDNIGHT EXPEDITION</small><h2>Riot<br>Depths</h2></div><div class=rdCall><p>Type a rare answer to dive deeper.</p><strong id=count>5</strong>DIVING IN</div>','rdIntro')
}
function rdPlay(s,watch=false,waiting=''){
 const c=s.q.arc.challenge,k=rdPrompts[c.id].kind
 const p=rdPrompts[c.id]
 if(p.pictures&&!waiting&&!miniLocal?.revealed)return rdWatch(s,p)
 const sub=rdPrompts[c.id].hint||{country:'UN members + Palestine & Vatican City. Use common English names.',film:'Cameos and voice roles count. Initials welcome.',animal:'One English name, no spaces. Birds and fish count.',word:'One word, A–Z only. No proper names.'}[k]
 let form=waiting?'<div class=rdWait><strong>'+waiting+'</strong><div id=waitingPlayers></div><div id=waitingClock></div></div>':watch?'<div class=rdWait>Waiting for the divers…</div>':'<form class=rdForm onsubmit="event.preventDefault();rdSubmit()"><div id=rdHint aria-live=polite></div><input id=rdInput oninput="rdHint(this)" aria-label="Your dive answer" maxlength=72 autocomplete=off autocorrect=off autocapitalize=off spellcheck=false placeholder="Your answer"><button type=submit>Dive ↓</button></form>'
 return rdFrame(s,'<div class=rdAsk><small>'+safeText(rdPrompts[c.id].topic||rdThemes[k])+'</small><h2>'+safeText(p.pictures?'What did you see?':p.phrase?p.phrase:c.prompt)+'</h2><p>'+safeText(sub)+'</p>'+(p.phrase&&!watch&&!waiting?rdTilePad(p):'')+'</div><div class=rdFoot><div class=rdTime><span>Rarer goes deeper</span><b id=clock>'+c.sec+'s</b></div><div class=rdLine><i id=bar></i></div>'+form+'</div>','rdPlay')
}
function rdReveal(s){
 const a=s.q.arc,rows=a.stageRows,own=rows.find(r=>r.name===me),r=own||rows[0],best=rows[0]
 if(!r)return 'No dives'
 const show=rows.filter(p=>p.name!==r.name)
 return rdFrame(s,rdRace(rows)+'<div class=rdPrize style="--tint:'+(rdColors[r.tier]||'#ffffff')+'"><div class=rdWord>'+safeText(r.word||'No answer')+'</div><div class=rdBadge><small>'+safeText(r.name)+' · '+rdShared(rows,r)+'</small><h2>'+(rdTiers[r.tier]||'Surfaced')+'</h2><strong>+'+r.points+' pts · '+r.points*10+' m</strong>'+rdPosition(a,rows,r)+(typeof depthFind==='function'?depthFind(r):'')+'</div></div><div class=rdPodium><small>'+(best.points?(rows.filter(p=>p.points===best.points).length>1?'Tied at '+best.points*10+' m':'Deepest dive · '+safeText(best.name)):'No valid answers')+'</small><div class=rdRanks>'+show.map(p=>'<div><span>'+safeText(p.name)+'</span><b>'+safeText(p.word||'—')+'</b><em>'+p.points*10+'m</em></div>').join('')+'</div>'+rdUnpicked(a.challenge,rows)+'<footer>'+(a.stage===a.total?'Results':'Next dive')+' in <b id=miniBreakClock>5</b></footer></div>','rdReveal')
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
 if(reveal&&offset<400&&on&&!(typeof tideSound==='function'&&tideSound('dive',row.tier??-1,(dur-offset)/1000))){
  fxTone(470,54,dur/1000,.12,'sine')
  if(delta)[1,1.25,1.5,2].slice(0,2+Math.floor(row.tier/2)).forEach((k,j)=>fxTone(320*k,330*k,.4,.07,'triangle',dur/1000+j*.082))
 }
 const marks=canvas.parentElement.querySelectorAll('.rdGauge span')
 const h=220,w=Math.max(110,Math.round(h*canvas.clientWidth/Math.max(1,canvas.clientHeight)))
 canvas.width=w;canvas.height=h
 let prev=-100
 const box=(x,y,b,d,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),b,d)}
 function draw(now){
  if(!canvas.isConnected)return
  if(now-prev<40){requestAnimationFrame(draw);return}
  prev=now
  const ms=now-start,t=reduce?0:ms/1000,f=reveal?(reduce?1:Math.min(1,ms/dur)):0
  const travel=delta*(1-Math.cos(f*Math.PI))/2,depth=base+Math.round(travel)
  setRoomText($('rdMeters'),depth+' m')
  for(let i=0;i<2;i++){
   const mark=Math.floor(depth/100)*100+(i?100:-100)
   setRoomText(marks[i],mark<0?'':mark+'m')
   if(reveal||!marks[i].style.top)marks[i].style.top=(50+(mark-depth)*.27/2.2)+'%'
  }
  const surface=intro?85:base===0?19:0,top=surface-travel*.48
  const dark=Math.min(1,depth/1450),deep=depth>1100,midnight=Math.min(1,Math.max(0,(depth-1800)/1300))
  const g=ctx.createLinearGradient(0,Math.max(0,top),0,h)
  g.addColorStop(0,'#12cfd1');g.addColorStop(.23,'#076a9a');g.addColorStop(.6,'#082344');g.addColorStop(1,'#030d21')
  box(0,0,w,h,g)
  ctx.globalAlpha=dark
  const abyss=ctx.createLinearGradient(0,0,0,h)
  abyss.addColorStop(0,'#7041be');abyss.addColorStop(.5,'#221753');abyss.addColorStop(1,'#070622')
  box(0,0,w,h,abyss);ctx.globalAlpha=1
  if(midnight){
   ctx.globalAlpha=midnight
   const trench=ctx.createLinearGradient(0,0,0,h)
   trench.addColorStop(0,'#184a76');trench.addColorStop(.37,'#041531');trench.addColorStop(.85,'#211039');trench.addColorStop(1,'#5c1544')
   box(0,0,w,h,trench);ctx.globalAlpha=1
  }
  const sky=Math.max(0,top)
  rdDistanceReef(box,w,h,sky,depth,deep)
  if(!intro)rdWhale(ctx,box,w,(reveal?77:142)+Math.sin(depth*.005)*5,t,deep)
  rdLight(ctx,w*.21,sky+15,72,deep?'#884dfd':'#13d7ee')
  // Shafts of surface light move independently of the deeper reef.
  ctx.globalAlpha=(1-dark*.69)*.16
  for(let i=0;i<7;i++){
   const x=i*w/6+Math.sin(i+t*.4)*6
   ctx.beginPath();ctx.moveTo(x,sky);ctx.lineTo(x+3+i%4,sky)
   ctx.lineTo(x-35,sky+126);ctx.lineTo(x-50,sky+126);ctx.closePath()
   const ray=ctx.createLinearGradient(0,sky,0,sky+125)
   ray.addColorStop(0,'#bafaff');ray.addColorStop(1,'#bafaff00')
   ctx.fillStyle=ray;ctx.fill()
  }
  ctx.globalAlpha=1
  if(top>0){
   const air=ctx.createLinearGradient(0,0,0,top)
   air.addColorStop(0,'#151746');air.addColorStop(.41,'#7040a3');air.addColorStop(.74,'#ff7982');air.addColorStop(1,'#ffda86')
   box(0,0,w,top,air)
   if(intro){
    rdStars(ctx,box,w,t)
    for(let j=-11;j<=11;j++){const r=Math.round(Math.sqrt(128-j*j));box(w*.79-r,top-19+j,r*2,1,'#fff6ad')}
    for(let i=0;i<6;i++){
     const x=((i*73+t*1.3)%(w+52))-46,y=top-14-(i*19)%58
     box(x,y,36,2,'#e67598');box(x+4,y-2,27,2,'#ffb395');box(x+10,y-4,16,2,'#ffb395')
     box(x+13,y-6,9,2,'#ffb395');box(x+7,y+2,19,1,'#f7ffffa0')
    }
    for(let side=0;side<2;side++)for(let i=0;i<w*.32;i+=2){
     const height=Math.max(0,Math.round(13-i*.36+2*Math.sin(i*.48+side)))
     box(side?w-2-i:i,top-height,2,height,'#663767')
     if(i<18)box(side?w-2-i:i,top-8+Math.floor(i/3),2,9-Math.floor(i/3),'#251e4e')
    }
    const l=Math.floor(w*.09)
    box(l,top-22,5,17,'#ffe6b9');box(l,top-16,5,4,'#ed6655')
    box(l-1,top-24,7,3,'#223457');box(l,top-23,5,2,'#fff269');box(l+1,top-26,3,2,'#ec6260')
    box(l-1,top-9,7,4,'#243962')
    for(let i=0;i<4;i++){
     const bx=w*.68+i*7+Math.sin(t*.6+i)*4,by=top-33+4*Math.sin(i)
     box(bx,by,1,1,'#284264');box(bx-2,by-1,2,1,'#284264');box(bx+1,by-1,2,1,'#284264')
    }
   }
   for(let x=0;x<w;x+=2){
    let crest=Math.round(Math.sin(x*.16+t*1.6)+Math.sin(x*.062-t*.9))
    box(x,top-3,2,3+crest,'#ffe0a5')
    box(x,top+crest,2,1,'#eeffff');box(x,top+crest+1,2,2,'#54ece0')
    if(Math.sin(x*.36+t*2)>.2)box(x,top+crest+4,2,1,'#85fff3aa')
   }
  }
  for(let i=0;i<74;i++){
   const x=(i*47+Math.sin(t+i)*3+w)%w,y=(i*71-t*(2+i%5)-travel*.55+11000)%h
   if(y>top)box(x,y,1,1+Math.round(Math.sin(f*Math.PI)*(i%7)*delta/1000),i%4?'#b8e4ff50':'#6bf6f9c0')
  }
  for(let i=0;i<17;i++){
   const dir=i%2?1:-1
   const x=((w+40)*100+i*53+dir*t*(3+i%4))%(w+40)-18,y=(i*31+550-travel*.31)%h+Math.sin(i+t)*2
   if(y<top+7)continue
   const color=i%4?'#031934aa':'#56e1ef99'
   box(x,y,6,2,color);box(x+2,y-1,3,4,color);box(x+(dir>0?-2:6),y-1,2,4,color)
   if(i%4===0)box(x+(dir>0?4:1),y,1,1,'#eefede')
  }
  // Scrolling canyon shelves, branching coral and bioluminescent polyps.
  for(let side=0;side<2;side++){
   const edge=x=>side?w-x-1:x
   for(let i=0;i<4;i++){
    const y=(((i*85+116+side*27-depth*.29)%340)+340)%340
    if(y<sky+22||y>h)continue
    for(let j=0;j<12;j++){
     const x=edge(j),dy=Math.floor(j*.55+Math.sin(j*1.4))
     box(x,y+dy,1,32-j*2,'#041128');box(x,y+dy,1,2,'#0c4160')
    }
    for(let k=0;k<3;k++){
     let x=edge(k*3+2),height=9+(i*7+k*9+side*4)%12
     const c=k===1?(deep?'#ff52bb':'#fc647e'):(deep?'#915bf4':'#25cfad')
     for(let j=0;j<height;j++){
      if(j%4===2)x+=side?-1:1
      box(x,y+k*2-j,1,2,c)
      if(j%6===3){box(x-2,y+k*2-j,5,1,c);box(x-2,y+k*2-j-2,1,2,c);box(x+2,y+k*2-j-2,1,2,c)}
     }
     rdLight(ctx,x,y+k*2-height,6,c)
     box(x,y+k*2-height,2,2,k===1?'#ffd28f':'#84fff5')
    }
   }
  }
  // Lantern jellies drift upwards as the camera tracks the answer.
  for(let i=0;i<3;i++){
   const x=w*(i===1?.80:.18)+Math.sin(i+t*.55)*4,y=sky+((i*88+39+2200-t*3-depth*.21)%220)
   if(y>h+15||y<sky+10)continue
   const c=i===1?'#ab9aff':'#3cddd9'
   const glow=ctx.createRadialGradient(x,y,0,x,y,14)
   glow.addColorStop(0,c+'66');glow.addColorStop(1,c+'00');box(x-14,y-14,28,28,glow)
   box(x-4,y,9,2,c);box(x-3,y-2,7,2,c);box(x-2,y-3,5,1,'#daffff')
   for(let j=0;j<4;j++)for(let m=0;m<6+(j%2)*3;m++)box(x+j*2-3+Math.sin(m*.8+t*2),y+2+m,1,1,c+'a0')
  }
  const X=w*.5-19+Math.sin(t*.8)*5,Y=intro?top-7:reveal?22+f*3:103
  if(reveal&&delta){
   const cx=Math.round(w/2),cy=34+Math.round(2*Math.sin(2*t)),color=rdColors[row.tier]
   const glow=ctx.createRadialGradient(cx,cy,1,cx,cy,28)
   glow.addColorStop(0,color+'88');glow.addColorStop(1,color+'00')
   rdBurst(ctx,box,cx,cy,t-dur/1000,color,row.tier)
   ctx.globalAlpha=f;box(cx-28,cy-28,56,56,glow)
   const jewel=['    +++++++    ','   +wwwwwwc+   ','  +wwc+ccccb+  ',' +wc++w++ccbb+ ','+++++++++++++++',' +cc+wwwcc+bb+ ','  +cb+wwc+bb+  ','   +b+wwc+b+   ','    +b+w+b+    ','     ++c++     ','      +c+      ','       +       ']
   if(row.tier>=3){
    const glint=Math.sin(t*3.7)
    for(const sign of [-1,1]){
     for(let i=0;i<6;i++){
      box(cx+sign*(9+i),cy+1-i,1,4-(i>>1),color)
      box(cx+sign*(9+i),cy+5-i,1,2,color+'ab')
     }
     if(row.tier>=4){
      const sy=cy-8+Math.round(glint*sign)
      box(cx+sign*11,sy-2,1,5,'#fff8c4')
      box(cx+sign*11-2,sy,5,1,'#fff8c4')
     }
    }
   }
   const inks={'+':color,w:'#fffde3',c:color+'cc',b:'#211844'}
   for(let j=0;j<jewel.length;j++)for(let i=0;i<15;i++){
    const ink=inks[jewel[j][i]]
    if(ink)box(cx+i-7,cy+j-6,1,1,ink)
   }
   for(let i=0;i<4+row.tier*3;i++){
    const angle=i*2.4+t*.4,d=11+((t*7+i*5)%12)
    box(cx+Math.sin(angle)*d,cy+Math.cos(angle)*d,1,1,color)
   }
   ctx.globalAlpha=1
  }else{
   rdPilot(ctx,box,X,Y,t)
  }
  if(!intro){
   const origin=110,anchor=Math.max(20,origin-depth*.27)
   box(w-4,anchor,1,h-anchor,'#a6e8ff5c')
   for(let n=Math.max(0,Math.floor(depth/20)-17);n<=depth/20+20;n++){
    const y=origin+(n*20-depth)*.27
    if(y<20||y>h)continue
    box(w-(n%5?6:10),y,n%5?2:6,1,'#b7f7fb88')
   }
   box(w-12,origin,12,1,'#ffbe79');box(w-13,origin-1,3,3,'#ffbe79')
  }
  if(!reduce)requestAnimationFrame(draw)
 }
 draw(performance.now())
}
function rdReady(s){
 return rdFrame(s,'<div class=rdTitle><small>THE MIDNIGHT EXPEDITION</small><h2>Riot<br>Depths</h2></div><div class=rdCall><p>'+s.q.arc.total+' questions. One answer per dive.<br>+10 if nobody else picks yours.</p>'+(me?'<button id=readyBtn onclick="readyTap()">Ready to dive ↓</button>':'')+(role==='host'?'<button onclick="startCountdown()">Start now</button>':'')+'<div id=readyCount></div><div>Auto-start in <b id=readyClock>'+READY_SECONDS+'</b>s</div><button onclick="openGameGuide(52,\'active\')">How to play</button></div>','rdIntro')
}
