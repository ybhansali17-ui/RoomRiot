/* Musical Chairs: a complete elimination game within one arcade round. */
const CHAIR_CLAIM_MS=3800
let chairBufferPromise,chairMusicSource,chairMusicEpoch=0,chairPending=-1,chairFxDone=false
function prepareChairMusic(){
 if(!audioCtx)return Promise.resolve(null)
 if(!chairBufferPromise)chairBufferPromise=fetch('riot-assets/baraat-beat.mp3?v=41').then(r=>{if(!r.ok)throw Error();return r}).catch(()=>fetch('chair-party.mp3?v=1')).then(r=>{if(!r.ok)throw Error('Track unavailable');return r.arrayBuffer()}).then(b=>audioCtx.decodeAudioData(b)).catch(()=>{chairBufferPromise=null;return null})
 return chairBufferPromise
}
function stopChairMusic(){
 chairMusicEpoch++
 if(chairMusicSource){try{chairMusicSource.stop()}catch{}chairMusicSource=null}
}
function chairTempo(c){
 return c.active.length===2?1.14:1+Math.min(.09,Math.max(0,c.stage-1)*.025)
}
async function startChairMusic(g){
 stopChairMusic()
 const token=chairMusicEpoch,id=state?.id
 if(!on||!audioCtx||elapsed()>=g.wait)return
 const buffer=await prepareChairMusic()
 if(!buffer||!on||token!==chairMusicEpoch||state?.id!==id||state?.phase!=='play'||state?.q?.i!==24||elapsed()>=g.wait)return
 try{
  const src=audioCtx.createBufferSource(),gain=audioCtx.createGain()
  const rate=chairTempo(g.chair)
  src.buffer=buffer;src.loop=true;src.playbackRate.value=rate
  gain.gain.value=.58
  if(audioCtx.createBiquadFilter){
   const bass=audioCtx.createBiquadFilter()
   bass.type='lowshelf';bass.frequency.value=155;bass.gain.value=g.chair.active.length===2?2.4:1.5
   src.connect(bass).connect(gain)
  }else src.connect(gain)
  gain.connect(audioCtx.destination)
  const time=audioCtx.currentTime,progress=Math.max(0,elapsed())
  src.start(time,(g.chair.musicOffset+rate*progress/1000)%buffer.duration)
  src.stop(time+Math.max(.01,(g.wait-progress)/1000));chairMusicSource=src
  if($('chairArena'))$('chairArena').dataset.music='playing'
 }catch{}
}
function initChairs(){
 q.chair={original:players.map(p=>p.name),active:[],stage:0,retry:0,claims:[],outcomes:[],history:[],claimHistory:[],winner:null,musicOffset:0}
}
function startChairStage(names,retry=0){
 clearTimeout(timer);stopChairMusic()
 const c=q.chair
 const active=names.filter(name=>players.some(p=>p.name===name))
 if(active.length<=1){c.winner=active[0]||null;return finishChairGame()}
 c.active=active
 if(!retry)c.stage++
 c.retry=retry;c.claims=Array(active.length-1).fill(null);c.outcomes=[];c.nextActive=[]
 c.musicOffset=Math.floor(Math.random()*8)*240/126;c.angle=Math.random()*360;c.direction=Math.random()<.5?-1:1
 q.wait=5200+Math.floor(Math.random()*4900);if(typeof paceTime==='function'){let centre=paceTime(24,7.65,4,45)*1000;q.wait=Math.round(Math.max(3000,centre*(.58+Math.random()*.84)))}q.sec=(q.wait+CHAIR_CLAIM_MS)/1000
 serial++;answers.clear();phase='play';startAt=Date.now();broadcast()
 const id=serial
 timer=setTimeout(()=>{if(serial===id&&phase==='play')finishChairStage()},q.sec*1000+150)
 if(role==='solo')for(const name of active.filter(p=>p!==me)){
  const delay=q.wait+Math.round(300+Math.random()*1250)
  setTimeout(()=>{
   if(serial!==id||phase!=='play'||q.i!==24)return
   const free=c.claims.flatMap((p,j)=>p===null?[j]:[])
   const chosen=Math.random()<.70&&free.length?pick(free):Math.floor(Math.random()*c.claims.length)
   recordChair(name,{seat:chosen,at:Math.round(Date.now()-startAt)})
  },delay)
 }
}
function recordChair(name,v){
 if(phase!=='play'||q?.i!==24)return
 const c=q.chair
 if(!c.active.includes(name)||answers.has(name)||!players.some(p=>p.name===name))return
 if(!v||typeof v!=='object'||!Number.isInteger(v.seat)||v.seat<0||v.seat>=c.claims.length||!Number.isFinite(v.at)||v.at<0||v.at>q.sec*1000+250)return
 let status,owner=null
 const hostElapsed=Date.now()-startAt
 if(hostElapsed>q.sec*1000+150)return
 if(v.at<q.wait||hostElapsed<q.wait-100)status='early'
 else if(c.claims[v.seat]!==null){status='taken';owner=c.claims[v.seat]}
 else {status='safe';c.claims[v.seat]=name}
 const outcome={name,seat:v.seat,status,owner,reaction:status==='safe'?Math.max(0,Math.round(hostElapsed-q.wait)):null,stage:c.stage};c.claimHistory??=[];c.claimHistory.push(outcome)
 answers.set(name,outcome);c.outcomes.push(outcome)
 if(c.active.every(p=>answers.has(p)))finishChairStage()
 else if(typeof queueRoomUpdate==='function'){
  if(name===me&&typeof state!=='undefined'&&state?.phase==='play')syncChairView({...state,q,done:[...answers.keys()]})
  queueRoomUpdate('full',150)
 }else broadcast()
}
function chairLeave(name){
 if(q?.i!==24||phase!=='play')return false
 const c=q.chair
 if(c.active.includes(name)){
  c.claims=c.claims.map(p=>p===name?null:p)
  c.outcomes=c.outcomes.filter(p=>p.name!==name)
  const outcome={name,status:'left',seat:-1}
  answers.set(name,outcome);c.outcomes.push(outcome)
 }
 if(c.active.every(p=>answers.has(p)||!players.some(x=>x.name===p)))finishChairStage()
 else broadcast()
 return true
}
function finishChairStage(){
 if(phase!=='play'||q?.i!==24)return
 clearTimeout(timer);stopChairMusic()
 const c=q.chair,connected=c.active.filter(name=>players.some(p=>p.name===name))
 for(const name of c.active)if(!answers.has(name)){
  const outcome={name,status:'missed',seat:-1}
  answers.set(name,outcome);c.outcomes.push(outcome)
 }
 const safe=c.claims.filter(name=>name!==null&&connected.includes(name))
 if(safe.length===0&&connected.length>1&&!c.retry){
  c.nextActive=connected;c.replaying=true
  phase='chair-break';startAt=Date.now();broadcast()
  const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='chair-break')startChairStage(connected,1)},3200)
  return
 }
 c.replaying=false;c.nextActive=safe
 for(const outcome of c.outcomes)if(outcome.status!=='safe'&&!c.history.some(p=>p.name===outcome.name)){
  const points=Math.round(80*(c.original.length-c.active.length)/Math.max(1,c.original.length-2))
  c.history.push({...outcome,stage:c.stage,points})
 }
 if(safe.length<=1){c.winner=safe[0]||null;return finishChairGame()}
 phase='chair-break';startAt=Date.now();broadcast()
 const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='chair-break')startChairStage(safe)},3400)
}
function chairReason(o){
 if(!o)return 'No seat'
 switch(o.status){
  case 'safe':return 'Chair '+(o.seat+1)+' secured'
  case 'taken':return 'Chair '+(o.seat+1)+' taken by '+o.owner
  case 'early':return 'Tapped before the music stopped'
  case 'left':return 'Left the room'
  default:return 'No chair claimed'
 }
}
function finishChairGame(){
 clearTimeout(timer);stopChairMusic();phase='results'
 const c=q.chair
 results=players.map(p=>{
  const o=c.history.find(x=>x.name===p.name)
  const points=p.name===c.winner?100:Math.max(0,o?.points||0)
  p.score+=points
  return {name:p.name,points,label:p.name===c.winner?'🏆 Last player standing':o?'Stage '+o.stage+' · '+chairReason(o):'No chair claimed'}
 }).sort((a,b)=>b.points-a.points)
 broadcast()
}
function chairStageIntro(g){
 const c=g.chair
 const title=c.replaying?'Nobody sat!':c.nextActive.length===2?'Final showdown':c.nextActive.length+' advance'
 const lastPair=!c.replaying&&c.nextActive.length===2
 return '<div class="chair-break"><div class="chair-hero">'+(c.replaying?'🔁':'🪑')+'</div><small>Stage '+c.stage+' complete</small><h2>'+title+'</h2><p>'+(c.replaying?'One replay. The same players have another chance.':lastPair?safeText(c.nextActive.join(' vs '))+' · One chair':'Next stage · '+(c.nextActive.length-1)+' chairs for '+c.nextActive.length+' players')+'</p><div class="chair-outcomes">'+c.outcomes.map(o=>'<div class="chair-outcome '+(o.status==='safe'?'safe':'out')+'"><span>'+(o.status==='safe'?'✓':c.replaying?'↻':'×')+'</span><div><b>'+safeText(o.name)+'</b><small>'+safeText(chairReason(o))+'</small></div></div>').join('')+'</div><p class="chair-next">Next stage starts in <strong id=chairBreakClock>3</strong></p></div>'
}
function renderChairs(g,host){
 const c=g.chair,n=c.claims.length,canPlay=!host&&c.active.includes(me)
 chairPending=-1;locked=!canPlay;chairFxDone=false
 $('play').innerHTML=(n===1?'<div class="last-seat"><small>ONE SEAT · FINAL SHOWDOWN</small><strong>'+safeText(c.active.join(' vs '))+'</strong></div>':'')+'<div class="chair-meta"><span>🪑 '+n+' '+(n===1?'chair':'chairs')+'</span><span>👥 '+c.active.length+' still in</span></div><div id="chairArena" class="chair-arena" data-cue="dance"><div class="chair-lights"></div><div id="chairRing" class="chair-ring">'+c.claims.map((owner,j)=>{
  const a=j*2*Math.PI/n
  return '<button class="chair-seat" id="seat'+j+'" type="button" aria-label="Chair '+(j+1)+'" '+(!canPlay?'disabled':'')+' style="left:'+(50+39.5*Math.sin(a))+'%;top:'+(50-39.5*Math.cos(a))+'%;--seat-size:'+Math.min(19,224/n)+'cqi" onpointerdown="if(event.isPrimary&amp;&amp;event.button===0)chairTap('+j+')" onclick="chairTap('+j+')"><span class="chair-emoji">'+photoArt('🪑',{prop:true})+'</span><small>'+(j+1)+'</small></button>'
 }).join('')+'</div><div class="chair-center"><div class="chair-dancer">'+photoArt('💃',{prop:true})+'</div><strong id="chairCue">DANCE</strong><small id="chairCueSub">Music is playing</small></div></div><div id="chairMessage" class="chair-message">'+(canPlay?'Wait for SIT! Then choose one chair.':'Watching the dance floor')+'</div><div class="chair-roster" id="chairRoster"></div>'
 syncChairView(state)
 startChairMusic(g);chairTick(g);beat=setInterval(()=>chairTick(g),25)
}
function chairTap(seat){
 if(locked||state?.phase!=='play'||state.q.i!==24||!state.q.chair.active.includes(me))return
 const g=state.q,arena=$('chairArena')
 if(!arena||elapsed()>g.sec*1000)return
 // Catch the local cue up if the timer callback was briefly delayed.
 if(elapsed()>=g.wait&&arena.dataset.cue==='dance')chairTick(g)
 const at=arena.dataset.cue==='sit'?Math.max(g.wait,elapsed()):0
 locked=true;chairPending=seat
 if($('chairMessage'))$('chairMessage').textContent=at===0?'Early tap — checking…':'Claiming chair '+(seat+1)+'…'
 if($('seat'+seat))$('seat'+seat).classList.add('mine')
 if(role==='host'||role==='solo')recordChair(me,{seat,at})
 else{
  const id=state.id,data={type:'answer',id,value:{seat,at}}
  conn.send(data)
  setTimeout(()=>{if(state?.id===id&&state?.phase==='play'&&!state.done.includes(me))conn.send(data)},350)
 }
}
function syncChairView(s){
 if(!$('chairArena')||s?.q?.i!==24)return
 const c=s.q.chair,own=c.outcomes.find(o=>o.name===me)
 c.claims.forEach((owner,j)=>{
  const b=$('seat'+j);if(!b)return
  b.classList.toggle('claimed',owner!==null)
  b.classList.toggle('mine',owner===me||chairPending===j)
  b.classList.toggle('own',owner===me)
  b.querySelector('small').textContent=owner===null?String(j+1):owner===me?'✓':'🔒'
  b.setAttribute('aria-label','Chair '+(j+1)+(owner?' claimed':''))
  if(owner&&b.dataset.owner!==owner){
   const art=b.querySelector('.chair-emoji')
   if(art&&typeof riotBuddy==='function')art.innerHTML=riotBuddy(owner)
   b.dataset.owner=owner
  }
  b.title=owner?'Claimed by '+owner:'Chair '+(j+1)
 })
 if(own){
  if(!chairFxDone){chairFxDone=true;riotFx(own.status==='safe'?'coin':'miss')}
  locked=true
  $('chairArena').dataset.result=own.status==='safe'?'safe':'out'
  const msg=$('chairMessage')
  msg.classList.toggle('safe',own.status==='safe');msg.classList.toggle('out',own.status!=='safe')
  msg.textContent=own.status==='safe'?'✓ Chair '+(own.seat+1)+' is yours!':own.status==='taken'?'× '+own.owner+' got that chair first.':own.status==='early'?'× Too early! You tapped during the music.':'× '+chairReason(own)
 }
 if($('chairRoster'))$('chairRoster').innerHTML=c.active.map(name=>{
  const outcome=c.outcomes.find(o=>o.name===name)
  return '<span class="'+(outcome?outcome.status==='safe'?'safe':'out':'')+'">'+(outcome?(outcome.status==='safe'?'✓ ':'× '):'• ')+safeText(name)+'</span>'
 }).join('')
 if($('status'))$('status').textContent=c.claims.filter(Boolean).length+' / '+c.claims.length+' chairs claimed'
}
function chairTick(g){
 const arena=$('chairArena'),ring=$('chairRing')
 if(!arena||!ring)return
 const t=Math.max(0,elapsed()),moving=Math.min(t,g.wait)
 const angle=g.chair.angle+g.chair.direction*moving*.065*chairTempo(g.chair)
 if(ring._riotAngle!==angle){ring._riotAngle=angle;ring.style.transform='rotate('+angle+'deg)';ring.style.setProperty('--counter',-angle+'deg')}
 if(t>=g.wait&&arena.dataset.cue==='dance'){
  arena.dataset.cue='sit';arena.dataset.music='stopped';stopChairMusic();$('chairCue').textContent='SIT!';$('chairCueSub').textContent='Tap a chair'
  if(!locked)$('chairMessage').textContent=g.chair.active.includes(me)?'Music stopped! Tap a free chair.':'Music stopped!'
  riotFx('buzzer');if(navigator.vibrate)navigator.vibrate(45)
 }
 setRoomText($('clock'),t<g.wait?'♫ LIVE':Math.max(0,(g.sec*1000-t)/1000).toFixed(1)+'s')
 if(t>=g.sec*1000){
  clearInterval(beat);stopChairMusic()
  if(!locked){locked=true;$('chairMessage').textContent='Time! Waiting for results…'}
 }
}

function startChairBreakUI(s){let origin=performance.now()-(s.elapsed||0),last=-1,duration=s.q.chair.replaying?3200:3400;function tick(){let e=$('chairBreakClock');if(!e)return;let n=Math.max(0,Math.ceil((duration-(performance.now()-origin))/1000));e.textContent=n>0?n:'Starting…';if(n!==last&&n>0&&n<=3)riotFx('count',n);last=n}tick();beat=setInterval(tick,80)}
