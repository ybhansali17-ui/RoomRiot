/* Original user-supplied voice clips. Host-authoritative, event-driven comedy:
   never interfere with an active challenge or use a meme as a score penalty. */
const RIOT_MEME_CLIPS={
 'abhi-maja':{name:'Abhi Maja Ayega Na Bhidu',emoji:'🔥',seconds:3.45},
 'khatam':{name:'Khatam, Goodbye',emoji:'👋',seconds:6.22},
 'damage':{name:'Emotional Damage',emoji:'💥',seconds:3.22},
 'hey-ma':{name:'Hey Ma Mataji',emoji:'😱',seconds:2.83},
 'nonsense':{name:'Jetha Nonsense',emoji:'🤦',seconds:1.96},
 'padhaai':{name:'Padhaai Likhaai Me Dhyan Do',emoji:'📚',seconds:4.47},
 'cha-maila':{name:'Cha Maila',emoji:'🤯',seconds:1.71},
 'laugh':{name:'Laugh',emoji:'😂',seconds:2.59},
 'eww':{name:'Eww Brother Eww',emoji:'😬',seconds:5.22},
 'fbi':{name:'FBI Open Up!',emoji:'🚨',seconds:3.4},
 "baburao":{"name":"Ye Baburao Ka Style Hai","emoji":"😎","seconds":1.8,"info":"Flawless game or champion"},
 "beautiful":{"name":"So Beautiful","emoji":"✨","seconds":5.22,"info":"Winning drawing"},
 "aloo-sona":{"name":"Aloo Sona Machine","emoji":"🥔","seconds":6.35,"info":"Exceptional comeback"},
 "totla":{"name":"Totla Seth","emoji":"🎙️","seconds":12.04,"gameplaySeconds":7.5,"info":"Room-wide mind-match chaos or unanimous Rare Dare"},
 "paisa":{"name":"Paisa Hi Paisa","emoji":"💰","seconds":2.66,"info":"Perfect Risk It score"},
 "baigan":{"name":"Ai Baigan","emoji":"🍆","seconds":2.59,"info":"Unexpected slump after a great game"},
 "wah":{"name":"Wah Sab Ji Wah","emoji":"👏","seconds":1.52,"info":"Outstanding performance"},
 "bulati":{"name":"Woh Bulati Hai Magar","emoji":"🛡️","seconds":7.73,"info":"Winning by playing safe"},
 "uthale":{"name":"Uthale Re Deva","emoji":"🙈","seconds":3.42,"info":"Early chair claim or dramatic setback"},
 "prabhu":{"name":"He Prabhu","emoji":"😱","seconds":5.54,"info":"Major leaderboard upset"}
}
const MEME_COOLDOWN=45000, MEME_DELAY=2700
let riotMemeState={session:'',events:[],event:null},memeSeen=new Set(),memeTimer,memeHide,memeAudio,memeToken=0,memeAudioPreview=false,memeVisibleKey=null
const memeBuffers=new Map(),memeLoads=new Map(),memeQueue=[],memeRetryAt=new Map()
let memeLoading=0,memeWarmRequested=false
const MEME_LOAD_LIMIT=2,MEME_LATE_MS=800
function memeWarmIdle(){return !state||!['play','vote','spy-vote','tie-play','intro','mini-ready','tie-intro','chaos-duel'].includes(state.phase)}
function pumpMemeQueue(){
 if(!audioCtx||!on)return
 while(memeLoading<MEME_LOAD_LIMIT&&memeQueue.length){
  let pos=memeQueue.findIndex(j=>j.urgent)
  // Remote players warm one background file at a time; an actual event can jump ahead.
  if(pos<0){if(!memeWarmIdle()||role==='player'&&memeLoading>=1)return;pos=0}
  const job=memeQueue.splice(pos,1)[0];memeLoading++
  // Fire-and-forget; an unavailable asset must never delay a game or a result.
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000)
  fetch('riot-assets/memes/'+job.clip+'.mp3?v=10.1',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('Meme unavailable');return r.arrayBuffer()}).then(b=>audioCtx.decodeAudioData(b)).then(b=>{memeBuffers.set(job.clip,b);job.resolve(b)}).catch(()=>{memeRetryAt.set(job.clip,Date.now()+30000);job.resolve(null)}).finally(()=>{clearTimeout(timeout);memeLoading--;memeLoads.delete(job.clip);pumpMemeQueue()})
 }
}
function prepareMemeClip(clip,urgent=true){
 if(!audioCtx||!on||!RIOT_MEME_CLIPS[clip])return Promise.resolve(null)
 if(memeBuffers.has(clip))return Promise.resolve(memeBuffers.get(clip))
 if(memeLoads.has(clip)){const job=memeLoads.get(clip);if(urgent)job.urgent=true;pumpMemeQueue();return job.promise}
 if((memeRetryAt.get(clip)||0)>Date.now())return Promise.resolve(null)
 const job={clip,urgent};job.promise=new Promise(resolve=>job.resolve=resolve);memeLoads.set(clip,job);memeQueue.push(job);pumpMemeQueue();return job.promise
}
function prepareMemeClips(){if(!audioCtx||!on||memeWarmRequested)return;memeWarmRequested=true;for(const clip of Object.keys(RIOT_MEME_CLIPS))prepareMemeClip(clip,false)}
function resumeMemeWarm(){if(on&&memeAudioAllowed(state||{settings:riotSettings}))prepareMemeClips();pumpMemeQueue()}
function resetMemeSession(session){riotMemeState={session,events:[],event:null}}
function memePartyMode(settings){return settings?.memes==='off'?'off':settings?.memes==='host'?'host':'all'}
function memeChoice(clip,name,title,detail,kind='celebrate'){return {clip,name,title,detail,kind}}
function chooseMeme(s,m=riotMemeState,at=Date.now()){
 if(memePartyMode(s.settings)==='off'||!s.session||!['results','final'].includes(s.phase)||s.q?.skipped)return null
 const events=m.events||[],last=events.at(-1),max=Math.max(2,Math.min(7,Math.ceil(s.n/3)+1))
 // Never repeat a sample, never double up on a game, and never spam roasts.
 if(events.length>=max||last&&(at-last.at<MEME_COOLDOWN||last.round===s.round))return null
 const used=new Set(events.map(e=>e.clip)),roasts=events.filter(e=>e.kind==='tease'),roasted=new Set(roasts.map(e=>e.name))
 const regularCap=Math.max(1,max-1), candidates=[]
 const active=name=>s.players.some(p=>p.name===name&&p.online!==false)
 const add=(clip,name,title,detail,kind='celebrate')=>{
  if(!RIOT_MEME_CLIPS[clip]||RIOT_MEME_CLIPS[clip].previewOnly||used.has(clip)||name&&!active(name)||kind==='tease'&&(roasts.length>=2||roasted.has(name)))return
  candidates.push(memeChoice(clip,name,title,detail,kind))
 }
 if(s.phase==='final'){
  if(s.ledger?.length&&s.ledger.every(r=>r.skipped)||s.players.length<2)return null
  const rows=[...s.players].sort((a,b)=>b.score-a.score),winner=s.tie?.winner||((rows[0]?.score>rows[1]?.score&&rows[0]?.score>0)?rows[0].name:null)
  if(winner&&active(winner)){for(const c of ['baburao','cha-maila','wah','abhi-maja','laugh'])add(c,winner,s.tie?.winner?'Sudden-death champion':'Party champion',s.tie?.winner?'Won the final showdown!':rows.find(p=>p.name===winner).score+' total points')}
  return candidates[0]||null
 }
 if(events.length>=regularCap||last&&s.round-last.round<2)return null
 const g=s.q,rows=[...(s.results||[])].filter(r=>active(r.name)).sort((a,b)=>b.points-a.points)
 if(!g||rows.length<2)return null
 const top=rows[0],bottom=rows.at(-1),runner=rows[1],secondBottom=rows.at(-2),uniqueTop=top.points>runner.points,uniqueBottom=bottom.points<secondBottom.points
 const snap=s.ledger?.find(x=>x.round===s.round),prev=s.ledger?.filter(x=>x.round<s.round&&!x.skipped).at(-1)
 const old=name=>prev?.scores.find(x=>x.name===name),now=name=>snap?.scores.find(x=>x.name===name)
 const standings=snap?.scores||[],tieLead=standings.filter(x=>x.rank===1&&active(x.name))
 const streak=s.ledger?.filter(l=>!l.skipped).slice(-3)
 if(s.round===s.n&&prev&&tieLead.length===1&&prev.scores.filter(x=>x.rank===1).length===1){
  const lost=prev.scores.find(x=>x.rank===1)
  if(lost.name!==tieLead[0].name&&active(lost.name))add('damage',lost.name,'Last-game plot twist',tieLead[0].name+' stole the lead in the finale!','tease')
 }
 if(rows.length>=4&&uniqueBottom&&streak?.length===3&&streak.every(l=>l.scores.length>=4&&l.scores.some(p=>p.name===bottom.name&&p.points<=35&&l.scores.every(o=>p===o||p.points<o.points))))add('laugh',bottom.name,'Just here for the vibes','Three last places. Still in the party!','tease')
 // Finale hype fits the results screen BEFORE the real countdown, not during it.
 if(s.n>=3&&s.round===s.n-1)add('abhi-maja',null,'One game left','The final game is coming up!','hype')
 if(s.round===s.n&&s.settings?.suddenDeath&&tieLead.length>1&&s.n>=2)add('abhi-maja',null,'Sudden death incoming',tieLead.map(p=>p.name).join(' vs '),'hype')
 // Reserve the last ordinary results screen for the champion reveal.
 if(s.n>=3&&s.round===s.n&&tieLead.length<2)return null
 // The whole room gets the comedic reaction; never a named player.
 if([10,29].includes(g.i)&&rows.length>=4&&g.arc?.history?.length>=(g.i===10?1:3)){
  const lastStage=g.arc.history.at(-1).filter(r=>active(r.name))
  if(lastStage.length===rows.length&&rows.length===s.players.filter(p=>p.online!==false).length&&lastStage.every(r=>r.attempt===1)){
   if(g.i===29&&lastStage.every(r=>r.points===0))add('totla',null,'Zero mind-meld!','Every group disagreed on the final challenge.','hype')
   if(g.i===10&&new Set(lastStage.map(r=>r.label)).size===1)add('totla',null,'One brain cell!','Everyone picked the same answer in Rare Dare.','hype')
  }
 }
 if(g.i===25&&g.spy?.caught)add('fbi',g.spy.undercover,'Undercover exposed','The room figured it out!','tease')
 if(g.i===24&&g.chair?.winner){
  const eliminated=(g.chair.history||[]).filter(x=>x.stage===g.chair.stage&&['taken','early','missed'].includes(x.status)&&active(x.name))
  if(eliminated.length===1){const e=eliminated[0],clips=e.status==='early'?['uthale','khatam']:['khatam','uthale'];for(const clip of clips)add(clip,e.name,'Final chair eliminated','The last seat went to '+g.chair.winner,'tease')}
 }
 if(isWritingGame(g.i)&&uniqueTop&&top.votes>=2&&top.entry)add('laugh',top.name,'Comedy crown',top.votes+' votes for the winning reply!')
 if(isDrawingGame(g.i)&&uniqueTop&&top.votes>=2&&top.entry)add('beautiful',top.name,'Drawing masterpiece',top.votes+' votes for the winning sketch!')
 // A photo finish uses real tap counts, independent of rounded scores.
 if(g.i===51&&uniqueTop){
  const finish=tapFinish(s)
  if(finish&&finish.name===top.name)add('cha-maila',top.name,'Photo finish',finish.taps+' to '+finish.second+' taps')
 }
 // A perfect Risk It round requires risking and winning every challenge.
 if(g.i===28&&uniqueTop&&g.arc?.total>=3){
  const history=(g.arc.history||[]).map(stage=>stage.find(p=>p.name===top.name))
  if(history.length===g.arc.total&&history.every(r=>r?.points===100&&r.correct===1&&r.attempt===1))add('paisa',top.name,'Paisa hi paisa!',g.arc.total+' successful risks · 100 points')
  const safe=history.filter(r=>r?.label==='Played safe').length
  if(history.length===g.arc.total&&safe>=2&&top.points>=50)add('bulati',top.name,'Temptation resisted','Played safe '+safe+' times and still won!')
 }
 // Use a creative reaction only on a clear outcome with several actual entries.
 const entries=rows.filter(r=>r.entry)
 if(isCreativeGame(g.i)&&entries.length>=4&&uniqueBottom&&bottom.entry&&bottom.votes===0&&top.votes>=3)add('eww',bottom.name,'The room was not convinced','A tough creative vote!','tease')
 // True rank movement, not arbitrary last place. No missed/away-player roasts.
 if(prev&&uniqueTop&&old(top.name)&&now(top.name)&&old(top.name).rank-now(top.name).rank>=3){
  const jump=old(top.name).rank-now(top.name).rank
  for(const clip of jump>=4?['aloo-sona','cha-maila']:['cha-maila','aloo-sona'])add(clip,top.name,'What a comeback!','Up '+jump+' places')
 }
 if(prev){const leaders=prev.scores.filter(p=>p.rank===1&&active(p.name));if(leaders.length===1){let leader=leaders[0],cur=now(leader.name),r=rows.find(x=>x.name===leader.name);if(cur&&r?.attempt>0&&cur.rank>=3&&leader.score>Math.max(0,...prev.scores.filter(p=>p.name!==leader.name).map(p=>p.score))){for(const clip of cur.rank>=4?['prabhu','hey-ma']:['hey-ma','prabhu'])add(clip,leader.name,'Lead lost!','From first to #'+cur.rank,'tease')}}}
 if(rows.length>=3&&uniqueBottom&&bottom.attempt>=2&&bottom.points<=25&&old(bottom.name)?.points>=90)add('baigan',bottom.name,'What a plot twist!',old(bottom.name).points+' last game → '+bottom.points+' this game','tease')
 if(rows.length>=3&&uniqueBottom&&top.points>=80&&bottom.points<=15&&bottom.attempt>=2&&old(bottom.name)&&now(bottom.name)&&now(bottom.name).rank-old(bottom.name).rank>=2){for(const clip of ['damage','uthale'])add(clip,bottom.name,'A brutal round','Down '+(now(bottom.name).rank-old(bottom.name).rank)+' places','tease')}
 // Distinguish a genuinely exceptional performance from an ordinary winner.
 if(uniqueTop&&top.attempt>=3&&top.correct===top.attempt&&top.points>=92&&top.points-runner.points>=10){
  for(const clip of top.points===100?['baburao','wah']:['wah','baburao'])add(clip,top.name,top.points===100?'Absolutely flawless!':'Outstanding performance',top.correct+'/'+top.attempt+' correct · '+top.points+' points')
 }
 const knowledge=new Set([7,8,12,13,14,15,20,34,35,36,37,38,39])
 if(uniqueBottom&&rows.length>=2&&top.points>=65&&bottom.attempt>=3&&bottom.correct===0&&bottom.points===0){
  add(knowledge.has(g.i)?'padhaai':'nonsense',bottom.name,knowledge.has(g.i)?'Back to the classroom':'Tough challenge!',bottom.attempt+' attempts without a correct answer','tease')
 }
 // Meaningful head-to-head / small-room swings and repeated last-place performances.
 if(uniqueBottom&&top.points>=75&&bottom.points<=30&&bottom.attempt>=2&&old(bottom.name)&&now(bottom.name)){
  const previousPoints=old(bottom.name).points
  const losses=s.ledger?.filter(x=>!x.skipped&&x.round<=s.round).slice(-2)
  const consecutive=losses?.length===2&&losses.every(l=>{const sorted=[...l.scores].sort((a,b)=>a.points-b.points);return sorted[0]?.name===bottom.name&&sorted[0].points<sorted[1]?.points&&sorted[0].points<=35})
  if(previousPoints>=75||consecutive)add('damage',bottom.name,'Last place shock',bottom.points+' points this game','tease')
 }
 if(uniqueTop&&top.points>=85&&top.points-runner.points>=45&&top.attempt>=2&&top.correct>0)add('wah',top.name,'Dominant win',top.points+' points this game')
 // No arbitrary reaction for a normal round. Even eligible moments may be
 // suppressed by the session budget/cooldown.
 return candidates[0]||null
}
function tapFinish(s){
 const active=new Set(s.players.filter(p=>p.online!==false).map(p=>p.name))
 const rows=(s.q?.arc?.history?.at(-1)||[]).filter(r=>active.has(r.name)&&/^\d+ taps?$/.test(r.label)).map(r=>({name:r.name,taps:parseInt(r.label,10)})).sort((a,b)=>b.taps-a.taps)
 const [a,b]=rows
 if(!b||b.taps<10||a.taps-b.taps!==1)return null
 return {...a,second:b.taps,opponent:b.name}
}
function memeContext(s,c){
 const rows=[...(s.results||[])],row=rows.find(r=>r.name===c.name),snap=s.ledger?.find(x=>x.round===s.round),prev=s.ledger?.filter(x=>x.round<s.round&&!x.skipped).at(-1),current=snap?.scores.find(x=>x.name===c.name),old=prev?.scores.find(x=>x.name===c.name),player=s.players.find(p=>p.name===c.name)
 const ctx={game:s.q?.title||'',focus:'round',points:row?.points,rank:row?1+rows.filter(x=>x.points>row.points).length:undefined,total:player?.score,overallRank:current?.rank,previousRank:old?.rank,previousPoints:old?.points,attempt:row?.attempt,correct:row?.correct,votes:row?.votes}
 if(s.phase==='final'){ctx.type='champion';ctx.focus='overall';ctx.rank=1;ctx.total=player?.score;return ctx}
 if(!c.name){
  ctx.type='group'
  if(c.clip==='totla'){
   const last=s.q?.arc?.history?.at(-1)||[];ctx.groupCount=last.length
   if(s.q?.i===10){ctx.groupPick=String(last[0]?.label||'').split(' · ')[0];ctx.groupStatus='same pick'}
   else ctx.groupStatus='0% match'
  }else if(c.clip==='abhi-maja'){ctx.type='finale';ctx.game='';ctx.next=c.title==='Sudden death incoming'?'Sudden death':'Final game';ctx.tied=c.title==='Sudden death incoming'?snap?.scores.filter(r=>r.rank===1).map(r=>r.name):undefined}
  return ctx
 }
 if(c.title==='Photo finish'){const finish=tapFinish(s);if(finish)return {...ctx,...finish,type:'sprint'}}
 if(s.q?.i===24&&['khatam','uthale'].includes(c.clip)){ctx.type='chair';ctx.status='OUT';ctx.game='Musical Chairs';ctx.winner=s.q.chair?.winner;return ctx}
 if(s.q?.i===25&&c.clip==='fbi'){ctx.type='undercover';ctx.status='CAUGHT';ctx.game='Undercover';ctx.votes=s.q.spy?.votes?.find(x=>x.name===c.name)?.count;return ctx}
 if(['laugh','beautiful','eww'].includes(c.clip)&&isCreativeGame(s.q?.i)){ctx.type='creative';return ctx}
 if(c.title==='What a comeback!'||c.title==='Lead lost!'||c.title==='A brutal round'){ctx.type='rank';ctx.focus='overall';return ctx}
 if(c.clip==='baigan'){ctx.type='swing';return ctx}
 ctx.type='round'
 if(c.clip==='bulati'){ctx.status='SAFE PLAY';ctx.correct=undefined;ctx.attempt=undefined}
 if(c.clip==='paisa')ctx.status='RISK PAID OFF'
 return ctx
}
function scheduleMemeEvent(s,at=Date.now()){
 if(riotMemeState.session!==s.session)resetMemeSession(s.session)
 const m=riotMemeState
 if(m.event&&(m.event.id!==s.id||m.event.phase!==s.phase))m.event=null
 if(!['results','final'].includes(s.phase)||memePartyMode(s.settings)==='off')return null
 if(m.event)return m.event
 const check=s.phase+':'+s.id;if(m.checked===check||m.events.some(e=>e.id===s.id&&e.phase===s.phase))return null;m.checked=check
 const c=chooseMeme(s,m,at);if(!c)return null
 const ev={...c,context:memeContext(s,c),id:s.id,phase:s.phase,round:s.round,key:s.session+':'+s.id+':'+c.clip,at,delay:s.phase==='final'&&s.settings?.finalExperience?finaleDelay(s)+450:MEME_DELAY}
 m.events.push(ev);m.event=ev;return ev
}
function stopMemeAudio(){memeToken++;try{memeAudio?.stop()}catch{}memeAudio=null;memeAudioPreview=false}
function clearMemeMoment(){clearTimeout(memeTimer);clearTimeout(memeHide);memeVisibleKey=null;stopMemeAudio();$('memeMoment')?.remove?.();const slot=$('memeSlot');if(slot)slot.hidden=true;clearMemeHighlights()}
function memeAudioAllowed(s){return on&&['host','solo','player'].includes(role)&&memePartyMode(s.settings)!=='off'&&(role==='host'||role==='solo'||memePartyMode(s.settings)==='all')}
async function playMemeClip(clip,offset=0,preview=false,scheduledAt=null){
 if(!on||!RIOT_MEME_CLIPS[clip])return false
 stopMemeAudio();const token=memeToken
 try{audioCtx??=new AudioContext();if(audioCtx.state!=='running')audioCtx.resume().catch(()=>{});const b=memeBuffers.get(clip)||await prepareMemeClip(clip);if(!b||token!==memeToken||!on||audioCtx.state!=='running')return false
 if(!preview&&scheduledAt!==null){let late=Math.max(0,performance.now()-scheduledAt);if(late>MEME_LATE_MS)return false;offset=late/1000}if(offset>=b.duration)return false
 // Cancel incidental music for the voice. Counts and gameplay cues are untouched.
 if(!preview){stopInterlude();stopRiotFx()}
 const a=audioCtx.createBufferSource(),gain=audioCtx.createGain();a.buffer=b;gain.gain.value=.86;a.connect(gain).connect(audioCtx.destination);memeAudio=a;memeAudioPreview=preview
 const duration=Math.min(b.duration,preview?b.duration:RIOT_MEME_CLIPS[clip].gameplaySeconds||b.duration)-offset
 if(duration<=0){stopMemeAudio();return false}
 if(!preview&&RIOT_MEME_CLIPS[clip].gameplaySeconds&&duration>.15){const end=audioCtx.currentTime+duration;gain.gain.setValueAtTime(.86,end-.15);gain.gain.linearRampToValueAtTime(0,end)}
 a.onended=()=>{a.disconnect?.();gain.disconnect?.();if(token===memeToken){memeAudio=null;memeAudioPreview=false;if(!preview)setMemePlaybackStatus('played')}};a.start(0,offset,duration);return true
 }catch{return false}
}
function memePlayerAttr(name){return ' data-riot-player="'+encodeURIComponent(name)+'"'}
function clearMemeHighlights(){if(!document.querySelectorAll)return;document.querySelectorAll('.meme-row-active').forEach(el=>{el.classList.remove('meme-row-active','meme-row-tease','meme-row-celebrate')})}
function markMemeLeaderboard(s=state){
 if(!document.querySelectorAll||!s?.meme?.name||s.meme.key!==memeVisibleKey)return
 const target=encodeURIComponent(s.meme.name),kind=s.meme.kind==='tease'?'meme-row-tease':'meme-row-celebrate'
 document.querySelectorAll('[data-riot-player]').forEach(el=>{const selected=el.dataset.riotPlayer===target;el.classList.toggle('meme-row-active',selected);el.classList.toggle(kind,selected)})
}
function memePlaybackLabel(status){return {playing:'Playing on this device',played:'Played on this device',muted:'Sound muted',host:'Host audio',unavailable:'Audio unavailable',pending:'Getting audio ready…',ready:'Sound on · next meme'}[status]||''}
function setMemePlaybackStatus(status){let card=$('memeMoment'),label=$('memeAudioStatus');if(card)card.dataset.audio=status;if(label)label.textContent=memePlaybackLabel(status)}
function memeLobbyAudio(s){const mode=memePartyMode(s.settings);if(mode==='off')return '';if(mode==='host'&&role==='player')return '<div class=meme-lobby-audio><span>🔊 Meme audio on host</span></div>';return '<div class=meme-lobby-audio><span id=memeLobbyStatus>'+(!on?'🔇 Meme sound muted':'🔊 Meme sound on this phone')+'</span><button class=quiet onclick="testRoomAudio()">Test sound</button></div>'}
function testRoomAudio(){if(!on){on=true;$('sound').textContent='Sound on'};if(typeof unlockRoomAudio==='function')unlockRoomAudio();ping(660,0);resumeMemeWarm();const status=$('memeLobbyStatus');if(status)status.textContent='🔊 Testing meme sound…';playMemeClip('wah',0,true).then(ok=>{const current=$('memeLobbyStatus');if(current)current.textContent=ok?'🔊 Meme audio ready':'🔊 Tap Test sound again'})}
function memeMarkup(ev,s=state){
 const clip=RIOT_MEME_CLIPS[ev?.clip];if(!clip)return ''
 const x=ev.context||((s?.meme?.key===ev.key&&s?.players)?memeContext(s,ev):{}),chips=[]
 const chip=(v,label,cls='')=>{if(v===undefined||v===null||v==='')return;chips.push('<div class="meme-stat '+cls+'"><strong>'+safeText(v)+'</strong>'+(label?'<small>'+safeText(label)+'</small>':'')+'</div>')}
 const pts=()=>chip(Number.isFinite(x.points)?'+'+x.points:undefined,'round pts')
 const rank=()=>chip(Number.isFinite(x.rank)?'#'+x.rank:undefined,'this game')
 const game=x.game||'Round '+ev.round
 if(x.type==='champion'){chip('#1','champion','gold');chip(x.total,'total pts')}
 else if(x.type==='rank'){if(Number.isFinite(x.previousRank)&&Number.isFinite(x.overallRank))chip('#'+x.previousRank+' → #'+x.overallRank,'overall rank',x.overallRank<x.previousRank?'gold':'pink');chip(x.total,'total pts')}
 else if(x.type==='swing'){chip(x.previousPoints+' → '+x.points,'game pts','pink');rank()}
 else if(x.type==='sprint'){chip(x.taps,'taps','gold');chip(x.second,x.opponent+' · taps');chip('+1','winning margin')}
 else if(x.type==='chair'){chip('OUT','final chair','pink');chip(x.winner,'last standing')}
 else if(x.type==='undercover'){chip('CAUGHT','undercover','pink');chip(x.votes,'votes')}
 else if(x.type==='creative'){chip(x.votes,'votes',ev.kind==='celebrate'?'gold':'pink');rank();pts()}
 else if(x.type==='group'){chip(x.groupStatus==='same pick'?x.groupCount+'/'+x.groupCount:'0%','match');if(x.groupPick)chip(x.groupPick,'room pick');else chip(x.groupCount,'players')}
 else if(x.type==='finale'){chip(x.next,'up next','gold');if(x.tied?.length)chip(x.tied.join(' vs '),'tied leaders')}
 else{rank();pts();if(x.status)chip(x.status,'',ev.kind==='celebrate'?'gold':'pink');else if(Number.isFinite(x.attempt)&&x.attempt>0&&Number.isFinite(x.correct))chip(x.correct+'/'+x.attempt,'correct')}
 const who=ev.name|| (x.type==='finale'?'The room':'Everyone')
 const audioStatus=!on?'muted':memeAudioAllowed(s||{settings:{memes:'all'}})?'pending':'host'
 return '<div class=meme-ribbon><span class=meme-emblem aria-hidden=true>'+clip.emoji+'</span><div class=meme-identity><small>'+safeText(x.type==='champion'?'FINAL STANDINGS':game)+'</small><div class=meme-name>'+safeText(who)+' <em>be like…</em></div><div class=meme-stats>'+chips.join('')+'</div></div></div><div class=meme-voice><span class=meme-wave aria-hidden=true><i></i><i></i><i></i><i></i></span><strong>'+safeText(clip.name)+'</strong><small id=memeAudioStatus>'+memePlaybackLabel(audioStatus)+'</small></div>'
}
function syncMemeMoment(s){
 const ev=s.meme,clip=RIOT_MEME_CLIPS[ev?.clip]
 if(!ev||!clip||!['results','final'].includes(s.phase)||s.id!==ev.id||memePartyMode(s.settings)==='off'||memeSeen.has(ev.key))return
 const age=Number.isFinite(s.memeAge)?s.memeAge:0,delay=Math.max(0,ev.delay-age),elapsedSinceStart=Math.max(0,age-ev.delay)
 if(elapsedSinceStart>MEME_LATE_MS||age>ev.delay+(clip.gameplaySeconds||clip.seconds)*1000)return
 const scheduledAt=performance.now()+ev.delay-age
 // Priority-load the chosen clip if idle warmup has not reached it yet.
 if(memeAudioAllowed(s))prepareMemeClip(ev.clip,true)
 memeSeen.add(ev.key);if(memeSeen.size>80)memeSeen=new Set([...memeSeen].slice(-50))
 clearTimeout(memeTimer)
 memeTimer=setTimeout(()=>{
  if(state?.id!==ev.id||state.phase!==ev.phase||memePartyMode(state.settings)==='off')return
  $('memeMoment')?.remove?.()
  const d=document.createElement('div');d.id='memeMoment';d.className='meme-moment '+ev.kind;d.setAttribute('role','status');d.setAttribute('aria-live','polite');d.innerHTML=memeMarkup(ev,state)
  const slot=$('memeSlot'),section=app.querySelector('section.stack')
  if(slot){slot.hidden=false;slot.append(d)}else if(section)section.prepend(d);else app.prepend(d)
  memeVisibleKey=ev.key;markMemeLeaderboard(state)
  if(memeAudioAllowed(state)){setMemePlaybackStatus('pending');playMemeClip(ev.clip,elapsedSinceStart/1000,false,scheduledAt).then(ok=>{if(state?.id===ev.id&&memeVisibleKey===ev.key)setMemePlaybackStatus(ok?'playing':on?'unavailable':'muted')})}
  else setMemePlaybackStatus(on?'host':'muted')
  // Keep the reaction visible until the next screen; no disappearing content or shifting buttons.
 },delay)
}
function previewMeme(clip){
 if(!on){say('Turn Sound on to preview a meme.');return}
 if(!RIOT_MEME_CLIPS[clip])return
 playMemeClip(clip,0,true);say(RIOT_MEME_CLIPS[clip].name)
}
function memePreviewPage(){
 clearMemeMoment();wash();document.body.removeAttribute('data-phase');document.body.style.setProperty('--a','#dcff42')
 const info={'abhi-maja':'Final game or sudden death','khatam':'Final Musical Chairs elimination','damage':'Major rank drop','hey-ma':'Lost lead','nonsense':'A really tough challenge','padhaai':'Trivia or maths miss','cha-maila':'Comeback or champion','laugh':'Comedy winner','eww':'Creative vote surprise','fbi':'Undercover exposed'}
 app.innerHTML='<section class="stack meme-preview-page"><button class=quiet onclick="stopMemeAudio();landing()">← Back</button><h2>Meme moments</h2><p>20 voices, timed to the scoreboard. Everyone hears the same reaction unless they mute their phone.</p><div class=meme-preview-grid>'+Object.entries(RIOT_MEME_CLIPS).map(([id,c])=>'<button class=meme-preview-button onclick="previewMeme(\''+id+'\')"><span>'+c.emoji+'</span><div><strong>'+safeText(c.name)+'</strong><small>'+safeText(c.info||info[id]||'Reaction clip')+'</small></div><b>▶</b></button>').join('')+'</div><button class=quiet onclick="stopMemeAudio()">Stop preview</button></section>'
}
