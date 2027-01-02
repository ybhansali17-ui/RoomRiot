const riotDefaults={depthRounds:7,liveSketch:true,personalised:true,adaptive:true,doubleFinal:true,difficulty:'normal',vibe:'mixed',playerCountHint:'auto',teamCount:0,autoAdvance:true,music:true,memes:'all',memeModeChosen:false,chaos:false,finalExperience:true,pace:'normal',durations:{},readyCheck:true,suddenDeath:true}
let riotSettings={...riotDefaults},partySourceMode=null,riotRestoring=false,autoTimer,autoUntil=0,interlude=null,interludeBuffer=null,interludePromise=null,interludeToken=0
const TEAM_NAMES=['Lime','Coral','Violet','Ice'],TEAM_COLORS=['#d9ff50','#ff809a','#ba9aff','#68e7ef']
const RIOT_RETIRED_GAMES=new Set([11,13,14,15]);
function isPlayableGame(i){return Number.isInteger(i)&&i>=0&&i<games.length&&!RIOT_RETIRED_GAMES.has(i)}
const riotCategories=[['Reflex',[0,1,2,3,9,17,18,24,31,50,51]],['Brain',[4,5,6,7,8,20,21,26,27,30,32,33,34,35,36,37,39,48]],['Desi',[12,16,42]],['World',[38]],['Social',[10,19,22,23,25,28,29,40,41,43,44,45,46,47,49]]]
const categoryOf=i=>riotCategories.find(([_,a])=>a.includes(i))?.[0]||'Party'
const riotPresets={all:null,family:[6,7,8,12,16,21,22,23,24,26,34,38,40,42,43,44,45,46,47,48,50],quick:[0,1,2,4,7,8,17,19,20,34,35,36,42,48,50],party:[16,19,22,23,24,25,29,40,10,28,41,42,43,44,45,46,47,48,49,50],desi:[12,16,42,46],social:[19,22,23,25,29,10,16,40,41,43,44,45,46,47,49],brain:[4,5,6,7,8,20,21,26,27,30,32,33,34,35,36,37,38,39,48],reflex:[0,1,2,3,9,17,18,24,31,50],chairs:[24]}
/* Social matching/majority and anonymous voting need at least three real people.
   Room Median needs three estimates to avoid a guaranteed two-player tie. */
const RIOT_GROUP_ONLY=new Set([10,16,22,23,25,29,40,41,43,44,46,47,49])
function minPlayersForGame(i){return RIOT_GROUP_ONLY.has(i)?3:2}
function gameSupportsPlayers(i,count){return isPlayableGame(i)&&count>=minPlayersForGame(i)}
function activePartyCount(ps=players){return ps.filter(p=>p.online!==false).length}
function presetGames(v=pack){return (riotPresets[v]||arcade).filter(isPlayableGame)}
function setupGamePool(v=pack){return presetGames(v).filter(i=>riotSettings.playerCountHint!=='2'||gameSupportsPlayers(i,2))}
function duelReplacements(ids,preferred=presetGames(),seed=code,already=[]){
 const original=new Set(ids.filter(i=>gameSupportsPlayers(i,2))),used=new Set([...original,...already])
 const order=pool=>[...new Set(pool)].filter(i=>gameSupportsPlayers(i,2)&&!used.has(i)).sort((a,b)=>replayTier(a)-replayTier(b)||Number(partyFavourites.has(b))-Number(partyFavourites.has(a))||hash(a)-hash(b)||a-b)
 function hash(i){let v=2166136261;for(let c of String(seed)+':'+i)v=Math.imul(v^c.charCodeAt(0),16777619);return v>>>0}
 const options=[...new Set([...order(preferred),...order(arcade)])],out=[]
 for(let id of ids){if(gameSupportsPlayers(id,2)){out.push(id);continue}let replacement=options.find(i=>!used.has(i)&&!similarRound(i,[...used])&&replayTier(i)===0)??options.find(i=>!used.has(i));if(replacement!==undefined){used.add(replacement);out.push(replacement)}}
 return out
}
function effectivePartyLineup(count=activePartyCount(),sourceMode=partySourceMode||mode,source=lineup){
 source=sourceMode==='rare'?source:source.filter(isPlayableGame)
 const ids=sourceMode==='rare'?source.map(()=>10):source
 if(count!==2)return {mode:sourceMode,entries:[...source],ids:[...ids],replaced:0,restricted:false}
 const replacementCount=ids.filter(i=>!gameSupportsPlayers(i,2)).length
 const preferred=sourceMode==='rare'?riotPresets.party:presetGames(pack)
 const adapted=duelReplacements(ids,preferred,code)
 return {mode:'mix',entries:adapted,ids:adapted,replaced:replacementCount,restricted:true,switched:sourceMode==='rare'}
}
function adaptRemainingForDuel(){
 if(round>=n)return
 // Preserve completed rounds and stable IDs; never start a retired game.
 deck=[...deck.slice(0,round),...deck.slice(round).filter(x=>isPlayableGame(x[0]))];n=deck.length
 if(role!=='host'||activePartyCount()!==2||round>=n)return
 const remaining=deck.slice(round),ids=remaining.map(x=>x[0]);if(ids.every(i=>gameSupportsPlayers(i,2)))return
 const eligible=duelReplacements(ids,presetGames(),code+':'+round,deck.slice(0,round).map(x=>x[0]))
 deck=[...deck.slice(0,round),...eligible.map(i=>[i])];n=deck.length;mode='mix'
}
function setExpectedPlayers(v){
 riotSettings.playerCountHint=v==='2'?'2':'auto'
 if(pack==='custom'){lineup=lineup.filter(i=>riotSettings.playerCountHint!=='2'||gameSupportsPlayers(i,2));partyRenderLineup()}
 else partyChoosePack(pack)
}
function riotStore(v){try{sessionStorage.setItem('roomriot-v10',JSON.stringify(v))}catch{}}
function riotStored(){try{return JSON.parse(sessionStorage.getItem('roomriot-v10')||'null')}catch{return null}}
function riotForget(){try{sessionStorage.removeItem('roomriot-v10')}catch{}}
function resumeButton(){let x=riotStored();return x?'<button class=quiet onclick="resumeRiot()">↻ Resume room '+safeText(x.code)+'</button>':''}
function partySetup(m){
 wash();mode=m;partySourceMode=m;pack='all';participate=true;riotSettings={...riotDefaults,durations:{}};ping();prepareInterlude();prepareRiotFx()
 app.innerHTML='<div class="setup riot-setup"><section class="panel stack"><h2>Your room</h2><div class=pair><button class=hot id=both onclick="seat(true)">🎮 Host & play</button><button id=screen onclick="seat(false)">📺 Host only</button></div><div class=host-identity><div id=hostNamePreview>'+riotBuddy('Host')+'</div><input oninput="previewBuddy(this)" id=hostName placeholder="Your nickname" maxlength=14 aria-label="Your nickname"></div><p id=tip>Play on this device and control rounds. Friends join on their phones.</p>'+(m==='mix'?'<label class=setting>Expected players <select id=partyPlayerCount onchange="setExpectedPlayers(this.value)"><option value=auto>Auto · 2–20</option><option value=2>2 players</option><option value=group>3–20 players</option></select></label>':'<p class=party-count-note>Rare Dare works best with 3 or more players.</p>')+'<details class=rr-advanced><summary>Game rules, difficulty & teams</summary><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.liveSketch=this.checked;partyRenderLineup()"> Sketch Battle · live drawing and guessing</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.personalised=this.checked"> Punchline Club · use player names</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.adaptive=this.checked"> Adapt difficulty between skill games</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.doubleFinal=this.checked"> Double points for the final game</label><label class=setting>Difficulty <select id=partyDifficulty onchange="riotSettings.difficulty=this.value;partyRenderLineup()"><option value=easy>Chill</option><option value=normal selected>Party</option><option value=hard>Chaos</option></select></label><label class=setting>Question vibe <select id=partyVibe onchange="setPartyVibe(this.value)"><option value=mixed>Everyone</option><option value=friends>Friends</option><option value=family>Family</option><option value=cousins>Cousins</option></select></label><label class=setting>Play style <select onchange="riotSettings.teamCount=Number(this.value)"><option value=0>Everyone solo</option><option value=2>2 teams</option><option value=3>3 teams</option><option value=4>4 teams</option></select></label><label class=setting>Round pace <select id=partyPace onchange="riotSettings.pace=this.value;partyRenderLineup()"><option value=quick>Quick</option><option value=normal selected>Standard</option><option value=extended>Extended</option></select></label></details><details class=rr-advanced><summary>Sound & game rules</summary><label class=toggle-setting><input id=chaosSetting type=checkbox onchange="riotSettings.chaos=this.checked"> ⚡ Chaos Mode · optional power-ups</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.readyCheck=this.checked"> Ready-up before games</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.suddenDeath=this.checked"> Sudden death if champions tie</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.autoAdvance=this.checked"> Auto-next after results</label><label class=toggle-setting><input type=checkbox checked onchange="riotSettings.music=this.checked"> Host party soundtrack</label><label class=setting>😂 Meme reactions <select onchange="riotSettings.memes=this.value;riotSettings.memeModeChosen=true"><option value=all selected>Everyone’s phones</option><option value=host>Host only (same-room option)</option><option value=off>Off</option></select></label><p class=meme-mode-note>Memes play on every player’s phone, including remote players. Each person can mute their own sound.</p></details><button class=hot id=openRiot onclick="host()">Open lobby →</button><button class=link onclick="landing()">← Back</button></section><section class="stack preview"><h2>Your lineup</h2>'+ (m==='mix'?'<div class=preset-strip>'+[['all','All games'],['party','🎉 Party Laughs'],['desi','🇮🇳 Desi'],['social','Social'],['family','Family'],['quick','Quick'],['brain','Brain'],['reflex','Reflex'],['chairs','💃 Chairs'],['custom','Custom']].map(([v,label])=>'<button id="preset-'+v+'" class=quiet onclick="partyChoosePack(\''+v+'\')">'+label+'</button>').join('')+'</div>':'<p>Try to choose the least popular answer.</p>')+'<div class=setting><label for=num>Rounds</label><select id=num onchange="partyRoll()"></select><button class=quiet id=shuffleRiot onclick="partyRoll()">↻ Shuffle</button></div><p id=partyEstimate></p><div id=rdSettings></div><small id=shuffleNote></small><div id=setActions></div><div id=list></div><div id=partyPicker></div></section></div>'
 partyChoosePack('all')
}
function setPartyVibe(v){if(!FUN_VIBES.includes(v))return;riotSettings.vibe=v;if(mode==='rare')partyChoosePack('all')}
function partyPool(){return mode==='rare'?funPool('rare',[...rare,...riotRare]):setupGamePool(pack)}
function partyChoosePack(v){pack=v;let num=$('num'),old=Number(num.value)||5,pool=partyPool();if(v==='custom'){lineup=[...lineup];partyRenderLineup();return}num.disabled=false;num.innerHTML=[1,3,5,7,10,15,20,25,30,35,pool.length].filter((x,i,a)=>x<=pool.length&&a.indexOf(x)===i).sort((a,b)=>a-b).map(x=>'<option>'+x+'</option>').join('');num.value=[...num.options].some(o=>+o.value===old)?old:pool.length<5?pool.length:5;partyRoll()}
// Group by the action at the table, independent of the library categories.
const shuffleFamilies=[
 [0,1,3,17,18,51],[19,24,31],[2,4,5,21,26,27,32,33],
 [10,16,43,46],[23,47],[9,40,6,42,48],[22,44],[25,41,49],[29,45],
 [20,28,30,35,36,37,50],[7,8,12,34,38,39]]
const roomLed=new Set([10,16,19,22,23,24,25,29,40,41,43,44,45,46,47,49])
const generatedPlay=new Set([0,1,2,3,4,5,9,17,18,21,26,27,32,33,51])
// Generated numerical puzzles can fill long sets before any memorisable quiz.
const changingPuzzles=new Set([6,20,30,34,35,36,42,48,50])
const replayTier=i=>roomLed.has(i)||generatedPlay.has(i)?0:changingPuzzles.has(i)?1:2
const overlaps=[[10,16,43],[23,47],[29,45],[41,49],[32,33],[22,44],[6,42,48],[0,51]]
function similarRound(i,ids){return overlaps.some(group=>group.includes(i)&&ids.some(other=>group.includes(other)))}
function shuffleFamily(i){return shuffleFamilies.findIndex(group=>group.includes(i))}
// Favourites stay inside the host's pack. Only Tap Sprint is universal.
const partyFavourites=new Set([2,3,9,12,16,18,19,22,24,25,26,27,31,43,44,46,50])
const playedKey='roomriot-played-v30'
function recentGames(){
 try{
  const ids=JSON.parse(localStorage.getItem(playedKey)||'[]')
  return Array.isArray(ids)?ids.filter(isPlayableGame).slice(0,15):[]
 }catch{return []}
}
function rememberGame(i){
 if(!isPlayableGame(i))return
 try{localStorage.setItem(playedKey,JSON.stringify([i,...recentGames().filter(x=>x!==i)].slice(0,15)))}catch{}
}
function sprintShuffle(pool,count){
 const recent=recentGames()
 const remaining=new Set(pool.filter(isPlayableGame))
 remaining.add(51)
 const length=Math.min(remaining.size,Math.max(1,count))
 const selected=[],turns=new Map()
 function add(i){
  remaining.delete(i);selected.push(i)
  const family=shuffleFamily(i)
  turns.set(family,(turns.get(family)||0)+1)
 }
 add(51)
 if(length>=3&&remaining.has(23))add(23)
 if(length>=5&&remaining.has(24))add(24)
 function choose(options,preferRoom){
  // Score once per candidate. A new prompt cannot make a repeated mechanic feel different.
  const scores=options.map(i=>{
   const played=recent.indexOf(i),visits=turns.get(shuffleFamily(i))||0
   const cost=replayTier(i)*1000+(similarRound(i,selected)?300:0)+visits*80+
    (played<0?0:22-played)+(preferRoom&&!roomLed.has(i)?40:0)+
    (partyFavourites.has(i)?0:2)+Math.random()*7
   return {i,cost}
  })
  return scores.sort((a,b)=>a.cost-b.cost)[0].i
 }
 if(length>=8&&remaining.has(52))add(52)
 if(length>=10){
  for(const family of [[2,27],[9,40],[29,45]]){
   const available=family.filter(i=>remaining.has(i))
   if(available.length&&selected.length<length)add(choose(available,true))
  }
 }
 const social=(length>=7?[10,16,25,43,46]:[16,25,43,46]).filter(i=>remaining.has(i))
 if(length>=5&&selected.length<length&&social.length)add(choose(social,true))
 while(selected.length<length){
  const roomCount=selected.filter(i=>roomLed.has(i)).length
  add(choose([...remaining],roomCount<Math.ceil((selected.length+1)*.60)))
 }
 // Spread typing, drawing and voting out. Keep one of the fast or social
 // rounds for the finale, even in a long set that needs the quiz library.
 const finalePool=selected.filter(i=>[51,24,19,25,27,2,9,18,45,43,46,16,22,44].includes(i))
 const end=pick(length>=7&&finalePool.length>1?finalePool.filter(i=>i!==51):finalePool)
 const rest=shuffle(selected.filter(i=>i!==end)),result=[end]
 const long=i=>[22,23,41,44,47,49].includes(i)
 while(rest.length){
  const penalty=i=>(long(i)&&long(result[0])?8:0)+(shuffleFamily(i)===shuffleFamily(result[0])?4:0)+
    (similarRound(i,result.slice(0,3))?3:0)+(roomLed.has(i)===roomLed.has(result[0])?1:0)
  rest.sort((a,b)=>penalty(a)-penalty(b))
  result.unshift(rest.shift())
 }
 if(length>=7&&end!==51&&result.includes(51)){result.splice(result.indexOf(51),1);result.unshift(51)}
 // Resolve adjacent mechanics without changing either end or pack membership.
 const clash=(a,b)=>shuffleFamily(a)===shuffleFamily(b)||similarRound(a,[b])
 const cost=arr=>arr.reduce((v,x,j)=>v+Number(j>0&&clash(arr[j-1],x)),0)
 let score=cost(result)
 for(let i=1;score&&i<length-2;i++)for(let j=i+1;j<length-1;j++){
  const alt=result.slice();[alt[i],alt[j]]=[alt[j],alt[i]]
  const n=cost(alt)
  if(n<score){score=n;result.splice(0,length,...alt)}
 }
 return result
}
function partyRoll(){
 const count=Number($('num').value)||5
 if(mode==='rare')lineup=funRareLineup(count,[...rare,...riotRare])
 else if(pack==='chairs')lineup=[24]
 else if(pack==='custom')lineup=sprintShuffle(lineup,lineup.length+(lineup.includes(51)?0:1))
 else lineup=sprintShuffle(partyPool(),count)
 partyRenderLineup();ping(630,6)
}
function partyEdit(i,dir){pack='custom';if(dir===0)lineup.splice(i,1);else if(i+dir>=0&&i+dir<lineup.length)[lineup[i],lineup[i+dir]]=[lineup[i+dir],lineup[i]];partyRenderLineup()}
function partyAdd(i){if(!isPlayableGame(i))return;if(riotSettings.playerCountHint==='2'&&!gameSupportsPlayers(i,2))return;if(!lineup.includes(i)){lineup.push(i);partyRenderLineup();ping()}}
function partyRenderLineup(){
 if(!$('list'))return
 const roll=$('shuffleRiot')
 const note=$('shuffleNote')
 if(note)note.textContent=mode==='mix'&&pack==='all'?'Shuffle favours live challenges and questions your group decides.':''
 if(roll){roll.hidden=mode==='mix'&&pack==='chairs';roll.textContent=mode==='rare'?'↻ Shuffle prompts':'↻ Shuffle'}
 if(mode==='mix')lineup=lineup.filter(isPlayableGame)
 document.querySelectorAll('[id^=preset-]').forEach(b=>b.className=b.id==='preset-'+pack?'hot':'quiet')
 $('num').disabled=pack==='custom';if(pack==='custom'){$('num').innerHTML='<option>'+lineup.length+'</option>'}
 $('openRiot').disabled=!lineup.length;$('openRiot').textContent='Open lobby · '+lineup.length+' game'+(lineup.length===1?'':'s')+' →'
 let secs=lineup.reduce((s,i)=>s+(mode==='rare'?paceTime(10,14,9,90)+19:estimateGame(i)+SHOW_RESULTS_MS/1000),0)
 $('partyEstimate').textContent=lineup.length+(lineup.length===1?' game':' games')+' · about '+(lineup.length?Math.max(1,Math.round(secs/60)):0)+' min'+(riotSettings.playerCountHint==='2'?' · for two':riotSettings.liveSketch&&lineup.includes(23)?' · estimated for 5 artists':'')
 const rdSettings=$('rdSettings')
 if(rdSettings)rdSettings.innerHTML=mode==='mix'&&lineup.includes(52)&&typeof rdLengthPicker==='function'?rdLengthPicker(false):''
 if($('setActions'))$('setActions').innerHTML=mode==='mix'?setActions():''
 $('list').innerHTML=lineup.map((i,j)=>'<div class=line style="--ticket:'+games[mode==='mix'?i:10][3]+'"><b>'+(j+1)+'</b><span>'+gameArtText(mode==='mix'?icons[i]:'🐑',{prop:true,hide:true})+'</span><div class=line-title>'+safeText(mode==='mix'?(i===23&&riotSettings.liveSketch?'Sketch Relay':games[i][0]):i[0])+'<p>'+safeText(guideFor(mode==='mix'?i:10)[0])+'</p><button class="quiet line-rules" onclick="openGameGuide('+(mode==='mix'?i:10)+',\'setup\')">How to play</button></div>'+timingSelect(mode==='mix'?i:10)+(mode==='mix'?'<div class=line-actions><button aria-label="Move up" onclick="partyEdit('+j+',-1)" '+(j===0?'disabled':'')+'>↑</button><button aria-label="Move down" onclick="partyEdit('+j+',1)" '+(j===lineup.length-1?'disabled':'')+'>↓</button><button aria-label="Remove game" onclick="partyEdit('+j+',0)">×</button></div>':'')+'</div>').join('')||'<p>Add games from the picker below.</p>'
 $('partyPicker').innerHTML=pack==='custom'&&mode==='mix'?riotCategories.map(([cat,ids])=>[cat,ids.filter(i=>riotSettings.playerCountHint!=='2'||gameSupportsPlayers(i,2))]).filter(([cat,ids])=>ids.length).map(([cat,ids])=>'<div class=picker-category><small>'+cat+'</small><div class=party-picker>'+ids.map(i=>'<div class=picker-game><button class=quiet onclick="openGameGuide('+i+',\'setup\')">'+icons[i]+' '+safeText(games[i][0])+' <small>Rules</small></button><button aria-label="Add '+safeText(games[i][0])+'" '+(lineup.includes(i)?'disabled':'')+' onclick="partyAdd('+i+')">'+(lineup.includes(i)?'✓':'+')+'</button></div>').join('')+'</div></div>').join(''):''
}
function assignTeam(p){if(!riotSettings.teamCount)return;p.team=Array.from({length:riotSettings.teamCount},(_,i)=>i).sort((a,b)=>players.filter(x=>x!==p&&x.team===a).length-players.filter(x=>x!==p&&x.team===b).length)[0]}
function partyTeamShuffle(){shuffle(players).forEach((p,i)=>p.team=i%riotSettings.teamCount);broadcast()}
function partyTeamSet(i,team){if(phase==='lobby'&&players[i]){players[i].team=+team;broadcast()}}
function teamTag(p){return Number.isInteger(p.team)?'<span class=team-tag style="--team:'+TEAM_COLORS[p.team]+'">'+TEAM_NAMES[p.team]+'</span>':''}
function partyTeamControls(s){if(!riotSettings.teamCount)return '';return '<div class=team-controls><div class=row><h3>Teams</h3><button class=quiet onclick="partyTeamShuffle()">↻ Balance teams</button></div>'+s.players.map((p,i)=>'<label class=setting>'+safeText(p.name)+'<select onchange="partyTeamSet('+i+',this.value)">'+TEAM_NAMES.slice(0,riotSettings.teamCount).map((v,j)=>'<option value='+j+(p.team===j?' selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')+'</div>'}
function teamBoard(s){let k=s.settings?.teamCount||0;if(!k)return '';let teams=TEAM_NAMES.slice(0,k).map((name,i)=>{let ps=s.players.filter(p=>p.team===i);return {name,i,ps,score:Math.round(ps.reduce((x,p)=>x+p.score,0)/Math.max(1,ps.length))}}).filter(t=>t.ps.length).sort((a,b)=>b.score-a.score);return '<div class=team-board>'+teams.map((t,i)=>'<div style="--team:'+TEAM_COLORS[t.i]+'"><span>'+((s.phase==='final'&&t.score===teams[0].score)?'🏆 ':'')+t.name+'</span><b>'+t.score+'</b><small>'+t.ps.length+' players · avg</small></div>').join('')+'</div>'}
function updateRiotStats(){if(phase!=='results'||q?.skipped)return;for(const p of players){let r=results.find(x=>x.name===p.name);if(!r)continue;p.stats??={rounds:0,wins:0,correct:0,attempt:0,reaction:null,memory:0,creative:0,last:0};let a=p.stats;if(a.last===round)continue; a.last=round;a.rounds++;a.soloStreak=r.points>0&&r.points===results[0]?.points&&results.filter(t=>t.points===r.points).length===1?(a.soloStreak||0)+1:0;if(r.points>0&&r.points===results[0]?.points){a.wins++;a.streak=(a.streak||0)+1}else a.streak=0;a.correct+=r.correct||0;a.attempt+=r.attempt||0;if([6,7,8,11,12,13,14,15,20,31,35,36,37,38,39,42,48,50].includes(q.i)){a.triviaCorrect=(a.triviaCorrect||0)+(r.correct||0);a.triviaAttempt=(a.triviaAttempt||0)+(r.attempt||0)}if(r.reaction!=null)a.reaction=a.reaction==null?r.reaction:Math.min(a.reaction,r.reaction);if([4,5,21,26,27,32,33].includes(q.i))a.memory+=r.points;if(isCreativeGame(q.i))a.creative+=r.points;if(q.i===28&&q.arc?.history)a.risks=(a.risks||0)+q.arc.history.filter(rows=>rows.some(x=>x.name===p.name&&x.label.includes('risk paid off'))).length}}
function partyAwards(s){let rows=[...s.players].filter(p=>p.stats),awards=[['👑','Round ruler',p=>p.stats.wins],['🎯','Sharp shooter',p=>Math.round(100*p.stats.correct/Math.max(1,p.stats.attempt)),'%'],['⚡','Fastest reflex',p=>p.stats.reaction==null?0:10000-p.stats.reaction,'ms'],['🧠','Memory master',p=>p.stats.memory],['🎨','Creative spark',p=>p.stats.creative],['📈','Comeback king',p=>Math.max(0,...(s.ledger||[]).map(r=>(r.scores.find(x=>x.name===p.name)?.rank||1)-(rankedPlayers(s.players,s.tie).find(x=>x.name===p.name)?.rank||1)))]];return '<div class=awards>'+awards.map(([emoji,title,fn,unit])=>{let sorted=[...rows].sort((a,b)=>fn(b)-fn(a));if(!sorted.length||fn(sorted[0])<=0)return '';let p=sorted[0],v=unit==='ms'?p.stats.reaction:fn(p);return '<div><span>'+emoji+'</span><small>'+title+'</small><strong>'+safeText(sorted.filter(x=>fn(x)===fn(p)).map(x=>x.name).join(' & '))+'</strong><p>'+v+(unit||'')+'</p></div>'}).join('')+'</div>'}
function clearAuto(){clearTimeout(autoTimer);autoUntil=0}
function scheduleAuto(){if(role==='player'||phase!=='results'||!riotSettings.autoAdvance||autoUntil)return;autoUntil=Date.now()+SHOW_RESULTS_MS;let id=serial;autoTimer=setTimeout(()=>{autoUntil=0;if(phase==='results'&&serial===id)next()},SHOW_RESULTS_MS)}
function toggleAuto(){riotSettings.autoAdvance=!riotSettings.autoAdvance;clearAuto();if(riotSettings.autoAdvance)scheduleAuto();broadcast();if($('autoLabel'))$('autoLabel').textContent=riotSettings.autoAdvance?'Pause auto-next':'Enable auto-next'}
function partyTV(){document.body.classList.toggle('riot-tv');if(document.body.classList.contains('riot-tv'))document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen?.()}
function prepareInterlude(){if(interludeBuffer)return;if(!interludePromise&&audioCtx)interludePromise=fetch('riot-assets/interlude.mp3').then(r=>{if(!r.ok)throw Error('Track unavailable');return r.arrayBuffer()}).then(b=>audioCtx.decodeAudioData(b)).then(b=>interludeBuffer=b).catch(()=>null).finally(()=>{interludePromise=null})}
function stopInterlude(){interludeToken++;try{interlude?.stop()}catch{}interlude=null}
async function playInterlude(f){stopInterlude();if(role==='player'||!on||!riotSettings.music||!audioCtx||!['lobby','ready','results','final'].includes(f))return;prepareInterlude();const token=interludeToken;let b=interludeBuffer||await interludePromise;if(!b||token!==interludeToken||!on)return;try{let a=audioCtx.createBufferSource(),g=audioCtx.createGain();a.buffer=b;a.loop=f==='lobby';g.gain.value=f==='lobby'?.14:.19;a.connect(g).connect(audioCtx.destination);a.start();interlude=a}catch{}}
function partyReactions(s){let r=s.q?.reactions||{};return '<div class=riot-reactions><small>Cheer the room</small><div>'+['🔥','😂','👏','🤯','💀'].map((x,i)=>'<button class=quiet onclick="partyReact('+i+')" '+(!me||r[i]?.includes(me)?'disabled':'')+'>'+x+' '+(r[i]?.length||0)+'</button>').join('')+'</div></div>'}
function partyReact(i){if(!me||state.phase!=='results')return;if(role==='player')conn.send({type:'react',id:state.id,emoji:i});else recordReaction(me,i)}
function recordReaction(name,i){if(phase!=='results'||!Number.isInteger(i)||i<0||i>4)return;q.reactions??={};q.reactions[i]??=[];if(!q.reactions[i].includes(name)){q.reactions[i].push(name);queueRoomUpdate('full',200)}}
function publicQuestion(g,f){
 if(!g)return null
 // Old stage histories are only displayed on the result screen, not during
 // live play. Strip before cloning so long games don't inflate every packet.
 let source={...g}
 if(source.i===22){
  if(f==='vote')source.entries=source.entries.map(({name,...entry})=>({...entry,receipt:source.receipts?.find(x=>x.name===name)?.token}))
  delete source.receipts
 }
 if(source.relay){source.relay={...source.relay};delete source.relay.key;delete source.relay.guessTimes}
 if(source.arc?.flow){source.arc={...source.arc};if(f==='play')source.arc.flowLive=publicFastFlow(source.arc);delete source.arc.flow;delete source.arc.challenge}
 if(f!=='results'){
  if(source.arc){source.arc={...source.arc};delete source.arc.history;delete source.arc.stageDetails;delete source.arc.entry;delete source.arc.storyAuthors}
  if(source.chair){source.chair={...source.chair};delete source.chair.claimHistory}
 }
 let out=JSON.parse(JSON.stringify(source))
 if(f!=='results'){
  delete out.key
  if(out.arc){if(out.arc.challenge&&f==='mini-ready'){const c=out.arc.challenge;out.arc.challenge={type:c.type,target:c.type==='target'?c.target:undefined,reverse:c.reverse,sec:c.sec,reveal:c.reveal}}else if(out.arc.challenge&&f!=='mini-break'){delete out.arc.challenge.key;delete out.arc.challenge.author;delete out.arc.challenge.explain;delete out.arc.challenge.typical;out.arc.challenge.questions?.forEach(x=>delete x.key)}}
  if(out.tie)delete out.tie.key;if(out.chaosDuel&&!out.chaosDuel.completed)delete out.chaosDuel.key
  if(out.spy){delete out.spy.assigned;delete out.spy.word;delete out.spy.other;delete out.spy.undercover}
 }
 return out
}
function publicRoomState(s){
 return {...s,results:s.phase==='final'?s.results.map(({entry,...row})=>row):s.results,
  ledger:s.phase==='final'?s.ledger:s.phase==='results'?s.ledger.slice(-8):[],q:publicQuestion(s.q,s.phase)}
}
let backupTimer=null,backupKey='',backupAt=0
function requestRiotBackup(){
 if(role!=='host')return
 const key=phase+':'+serial,now=Date.now()
 if(key!==backupKey||now-backupAt>=650){backupRiot();return}
 if(!backupTimer)backupTimer=setTimeout(backupRiot,Math.max(10,650-(now-backupAt)))
}
function backupRiot(){if(role!=='host')return;clearTimeout(backupTimer);backupTimer=null;backupKey=phase+':'+serial;backupAt=Date.now();riotStore({role,code,me,uid,controlTerm:riotControlTerm,deputy:riotDeputy,recoverySeats:[...recoverySeatHashes],mode,partySourceMode,pack,participate,lineup,deck,n,round,serial,riotRevision,phase,startAt,q,results,players,seats:[...seats],answers:[...answers],originals:[...originals],settings:riotSettings,ledger:riotLedger,tie:riotTie,session:riotSession,memes:riotMemeState,used:[...riotUsed].map(([k,v])=>[k,[...v]])})}
function resumeRiot(){let x=riotStored();if(!x)return;if(x.role==='player'){me=x.me;code=x.code;uid=x.uid;role='player';try{riotCheckpoint=JSON.parse(sessionStorage.getItem('riot-deputy-'+code)||'null')}catch{}connect();return}if(x.role!=='host')return;({code,me,uid,mode,pack,participate,lineup,deck,n,round,serial,phase,startAt,q,results,players}=x);partySourceMode=x.partySourceMode||mode;riotControlTerm=x.controlTerm||0;riotDeputy=x.deputy||null;recoverySeatHashes=new Map(x.recoverySeats||[]);riotRevision=(x.riotRevision||0)+100;riotSettings={...riotDefaults,...x.settings};if(!x.settings?.memeModeChosen&&riotSettings.memes==='host')riotSettings.memes='all';riotLedger=x.ledger||[];riotTie=x.tie||null;riotSession=x.session||'';riotMemeState=x.memes||{session:riotSession,events:[],event:null};seats.clear();(x.seats||[]).forEach(([k,v])=>seats.set(k,v));answers=new Map(x.answers||[]);originals=new Map(x.originals||[]);riotUsed=new Map((x.used||[]).map(([k,v])=>[k,new Set(v)]));role='host';riotRestoring=true;connect();load('qrcodejs@1.0.0/qrcode.min.js').then(qr).catch(()=>{})}
function resumeTimer(){if(!riotRestoring)return;riotRestoring=false;clearTimeout(timer);if(phase==='play'&&q?.relay)return armRelay();if(phase==='play'&&q?.arc?.flow){fastMiniTick();return}let elapsedMs=Date.now()-(startAt||Date.now()),fn,duration=0;if(phase==='ready'){duration=READY_SECONDS*1000;fn=startCountdown}else if(phase==='chaos-duel'){duration=8300;fn=finishChaosDuel}else if(phase==='tie-intro'){duration=5000;fn=startTiePlay}else if(phase==='tie-play'){duration=q.sec*1000+200;fn=finishTieAttempt}else if(phase==='intro'){duration=(q.introSec||5)*1000;fn=()=>startGamePlay(q.i)}else if(['play','vote','spy-vote'].includes(phase)){duration=(q.sec||15)*1000+(q.arc?650:250);fn=finish}else if(phase==='mini-ready'){duration=MINI_READY_MS;fn=launchMiniStage}else if(phase==='mini-break'){duration=q.arc?.breakMs||qualityBreakDuration(q.arc?.challenge);fn=startMiniStage}else if(phase==='chair-break'){duration=q.chair.replaying?3200:3400;fn=()=>startChairStage(q.chair.nextActive||q.chair.active,q.chair.replaying?1:0)}if(fn)timer=setTimeout(fn,Math.max(40,duration-elapsedMs))}

// Each client derives the same pocket monster from the nickname.
function riotBuddy(name){
 let h=17
 for(const ch of String(name))h=(Math.imul(h,31)+ch.codePointAt(0))>>>0
 const ink='#160e30',color=['#d5ff68','#ff8fbd','#70e5fb','#ffc663','#b69bff','#7bffcc'][h%6]
 const ears=['M6 22L4 4L20 12M28 12L44 4L42 22','M9 16Q2 0 14 4Q19 6 19 15M30 16Q30 0 40 5Q46 9 39 17','M20 14L14 3L25 8L33 1L31 16'][(h>>>4)%3]
 const eyes=['<circle cx="16" cy="22" r="6"/><circle cx="32" cy="22" r="6"/>','<rect x="8" y="16" width="32" height="13" rx="6"/>','<circle cx="24" cy="22" r="10"/>'][(h>>>9)%3]
 const pupils=(h>>>9)%3===2?'<circle cx="25" cy="21" r="5"/>':'<circle cx="17" cy="22" r="3.4"/><circle cx="33" cy="22" r="3.4"/>'
 return '<svg class="buddy" aria-hidden="true" viewBox="0 0 48 48" fill="'+color+'"><path d="'+ears+'"/><rect x="3" y="9" width="42" height="36" rx="'+(11+h%8)+'"/><g class=buddy-eyes><g fill="#fff">'+eyes+'</g><g fill="'+ink+'">'+pupils+'</g></g><path d="'+(h%2?'M18 34Q24 41 30 34':'M20 35Q25 38 29 33')+'" stroke="'+ink+'" stroke-width="3" stroke-linecap="round" fill="none"/></svg>'
}
const loungeIcons=['🔥','😂','👏','🤯','💜']
let loungeSeen=new Set(),loungeSent=new Map()
function loungePlayers(s){
 return '<div class=lounge-cast>'+s.players.map((p,j)=>'<div style="--seat-delay:'+Math.min(j*50,300)+'ms" class="lounge-player '+(p.online!==false&&!loungeSeen.has(p.name)?'arrive ':'')+(p.name===me?'mine':'')+'">'+riotBuddy(p.name)+'<strong>'+safeText(p.name)+'</strong><small>'+(p.online===false?'Away':p.name===me?'You':'Joined')+'</small></div>').join('')+'</div>'
}
function loungeTools(){
 return '<div class=lounge-tools><div class=lounge-bubbles id=loungeBubbles aria-live=polite></div>'+(me?'<div class=lounge-cheer><span>Say hi</span>'+loungeIcons.map((x,i)=>'<button aria-label="React with '+x+'" onclick="sendCheer('+i+')">'+gameArtText(x)+'</button>').join('')+'</div>':'')+'</div>'
}
function sendCheer(i){
 if(!me||state?.phase!=='lobby')return
 if(role==='player')conn?.send({type:'cheer',id:state.id,i})
 else relayCheer(me,i)
}
function relayCheer(name,i){
 if(phase!=='lobby'||!Number.isInteger(i)||!loungeIcons[i]||!players.some(p=>p.name===name&&p.online!==false))return
 const now=Date.now()
 if(now-(loungeSent.get(name)??-Infinity)<1100)return
 loungeSent.set(name,now)
 const data={name,i,id:serial}
 showCheer(data);emit('cheer',data)
}
function showCheer(d){
 const area=$('loungeBubbles')
 if(!area||!d||state?.phase!=='lobby'||state.id!==d.id||!Number.isInteger(d.i)||!loungeIcons[d.i]||!state.players.some(p=>p.name===d.name))return
 const chip=document.createElement('span')
 chip.innerHTML=gameArtText(loungeIcons[d.i])+' '+safeText(d.name)
 if(area.childElementCount>=4)area.firstElementChild.remove()
 area.appendChild(chip);setTimeout(()=>chip.remove(),2200)
}

// Explicit, device-only favourite. Never store people or room credentials.
function savedSet(){
 try{
  const data=JSON.parse(localStorage.getItem('roomriot-favourite-v1'))
  const ids=[...new Set(data.ids.filter(isPlayableGame))]
  if(!ids.length)return null
  const durations={}
  for(const i of ids)if([5,8,10,15,20,30,45,60,90].includes(+data.durations?.[i]))durations[i]=+data.durations[i]
  return {ids,durations,...(ids.includes(52)&&typeof rdCount==='function'?{depthRounds:rdCount(data.depthRounds)}:{})}
 }catch{return null}
}
function saveSet(){
 if(mode!=='mix'||!lineup.length)return
 try{
  localStorage.setItem('roomriot-favourite-v1',JSON.stringify({ids:lineup,durations:riotSettings.durations,depthRounds:riotSettings.depthRounds}))
  partyRenderLineup();say('Lineup saved on this device.')
 }catch{say('Your browser couldn’t save this lineup.')}
}
function restoreSet(fromHome=false){
 const set=savedSet();if(!set)return
 if(fromHome){partySetup('mix');homeTop()}
 const ids=set.ids.filter(i=>riotSettings.playerCountHint!=='2'||gameSupportsPlayers(i,2))
 if(!ids.length)return say('Your saved games need at least 3 players.')
 pack='custom';lineup=ids;riotSettings.durations=set.durations;riotSettings.depthRounds=set.depthRounds||7;partyRenderLineup()
 if(ids.length!==set.ids.length)say('Left out games that need 3 or more players.')
}
function setActions(){
 const set=savedSet()
 return '<button class=quiet '+(!lineup.length?'disabled':'')+' onclick="saveSet()">'+(set?'Update favourite':'☆ Save lineup')+'</button>'+(set?'<button class=quiet onclick="restoreSet()">Use favourite · '+set.ids.length+'</button>':'')
}
function previewBuddy(input){
 const name=input.value.trim()
 const box=$(input.id+'Preview')
 if(box)box.innerHTML=riotBuddy(name||(input.id==='hostName'?'Host':'You'))
}

// Sketch Relay uses a different artist on each turn. Host clock and scoring only.
const relayWords=[
 'auto rickshaw|rickshaw|auto|autorickshaw','pani puri|golgappa|golgappe|puchka|phuchka','pressure cooker|cooker','school bus','traffic jam','cricket bat|bat','vada pav|vada pao|wada pav','samosa','cutting chai|chai|tea','coconut water|nariyal pani','dosa','jalebi','tiffin box|tiffin|dabba|lunch box','local train|train','ceiling fan|fan','wedding cake','dhol|dholak|drum','sunglasses|shades','badminton','parachute','hot air balloon','ice cream','kite|patang','peacock|mor','elephant|hathi|haathi','bicycle|cycle','umbrella|chhatri','lighthouse','school bag|backpack','watermelon|tarbooz','popcorn','roller coaster','toothbrush','helicopter','washing machine','table tennis|ping pong','guitar','biryani','scooter|scooty','cactus','snowman','tiger','traffic light|traffic signal','windmill','butterfly','headphones','train station|railway station','zebra crossing','birthday cake','water bottle','pizza','ferris wheel|giant wheel','maggi|noodles','rainbow','air fryer','pav bhaji|pao bhaji','crown','high heels','football|soccer','alarm clock'
]
function relayNorm(v){return String(v).toLowerCase().replace(/[\s-]+/g,'')}
function relayMask(word,stage){
 const letters=Array.from(word),ids=letters.map((x,i)=>x===' '?-1:i).filter(i=>i>=0)
 const visible=[ids[0],ids[Math.floor(ids.length/2)]].slice(0,Math.min(stage,ids.length-2))
 return letters.map((ch,i)=>ch===' '?'  ':visible.includes(i)?ch.toUpperCase():'_').join(' ')
}
function initRelay(){
 q.title='Sketch Relay';q.hint='Take turns drawing. Everyone else guesses live.'
 q.relay={order:shuffle(players.filter(p=>p.online!==false).map(p=>p.name)),turn:0,history:[]}
}
function nextArtist(){
 clearTimeout(timer);const r=q.relay
 let artist
 while(r.turn<r.order.length&&!artist){
  const name=r.order[r.turn++]
  if(players.some(p=>p.name===name&&p.online!==false))artist=name
 }
 if(!artist)return finishRelay()
 const key=uniquePrompt('relay-word',relayWords),word=key.split('|')[0]
 Object.assign(r,{artist,key,mask:relayMask(word,0),hits:[],feed:[],art:null,seq:0,reveal:false,lastInk:-500,guessTimes:[],hint:0})
 q.sec=paceTime(23,r.order.length>8?22:30,12,75)
 answers.clear();serial++;phase='play';startAt=Date.now();broadcast();armRelay()
}
function armRelay(){
 clearTimeout(timer)
 const id=serial,r=q.relay
 const tick=()=>{
  if(phase!=='play'||serial!==id||q?.relay!==r)return
  const ms=Date.now()-startAt
  if(ms>=q.sec*1000){if(r.reveal)nextArtist();else revealRelay();return}
  if(!r.reveal){
   if(!players.some(p=>p.name===r.artist&&p.online!==false)){r.cancelled=true;return revealRelay()}
   const hint=ms>=q.sec*710?2:ms>=q.sec*400?1:0
   if(hint>r.hint){r.hint=hint;r.mask=relayMask(r.key.split('|')[0],hint);broadcast()}
  }
  timer=setTimeout(tick,Math.min(200,Math.max(1,q.sec*1000-ms)))
 }
 tick()
}
function revealRelay(){
 const r=q.relay
 if(r.reveal||phase!=='play')return
 clearTimeout(timer)
 const word=r.key.split('|')[0],others=players.filter(p=>p.name!==r.artist&&p.online!==false)
 const score=r.hits.length?Math.min(100,50+Math.round(50*r.hits.length/Math.max(1,others.length))):0
 if(!r.cancelled)r.history.push({artist:r.artist,word,score,hits:r.hits.slice()})
 r.reveal=true;r.mask=r.cancelled?'Artist left · turn skipped':word;r.cancelled=false;delete r.key
 serial++;q.sec=2.6;startAt=Date.now();broadcast();armRelay()
}
function finishRelay(){
 const r=q.relay
 if(!r.history.length)return skipActiveRound('No completed drawings')
 results=players.map(p=>{
  let total=0,solves=0
  for(const turn of r.history){
   const hit=turn.hits.find(x=>x.name===p.name)
   if(hit)solves++
   total+=p.name===turn.artist?turn.score:hit?.points||0
  }
  const points=Math.round(total/r.history.length)
  p.score+=points
  return {name:p.name,points,label:solves+' solved · '+r.history.length+' turns'}
 }).sort((a,b)=>b.points-a.points)
 delete r.art;delete r.key
 phase='results';serial++;startAt=Date.now();broadcast()
}
function relayInput(name,d){
 const r=q?.relay,ms=Date.now()-startAt
 if(!r||phase!=='play'||r.reveal||d.id!==serial||ms>=q.sec*1000||!players.some(p=>p.name===name&&p.online!==false))return
 if(name===r.artist){
  if(d.type!=='ink'||ms-r.lastInk<120||!artwork(d.pic)||!Number.isSafeInteger(d.seq)||d.seq<=r.seq)return
  if(typeof sketchFrame==='function')sketchFrame(serial,d.pic)
  r.lastInk=ms;r.art=d.pic;r.seq=d.seq
  if(role==='host')emit('ink',{id:serial,seq:r.seq,pic:r.art})
  if(me!==name)paintRelay(r.art)
  return
 }
 if(d.type!=='guess'||typeof d.value!=='string'||d.value.length>40||!d.value.trim()||r.hits.some(x=>x.name===name))return
 const prior=r.guessTimes.find(x=>x.name===name)
 if(prior&&ms-prior.ms<350)return
 if(prior)prior.ms=ms;else r.guessTimes.push({name,ms})
 const value=d.value.trim().replace(/[<>]/g,'').replace(/[!?.]+$/,'')
 const solved=r.key.split('|').some(w=>relayNorm(w)===relayNorm(value))
 if(solved)r.hits.push({name,points:Math.round(100-50*Math.max(0,ms)/(q.sec*1000))})
 r.feed.push({name,text:solved?'Solved it!':value,solved});r.feed=r.feed.slice(-3)
 if(players.every(p=>p.online===false||p.name===r.artist||r.hits.some(x=>x.name===p.name)))return revealRelay()
 queueRoomUpdate('full',160)
}
function relaySend(data){
 if(!state?.q?.relay||state.phase!=='play')return
 const msg={...data,id:state.id}
 if(role==='player')conn?.send(msg);else relayInput(me,msg)
}
function paintRelay(pic){
 const img=$('relayPic')
 if(img&&artwork(pic)){img.src=pic;img.hidden=false;if($('relayEmpty'))$('relayEmpty').hidden=true}
}
function receiveInk(d){
 const r=state?.q?.relay
 if(state?.phase!=='play'||!r||r.reveal||d?.id!==state.id||!Number.isSafeInteger(d.seq)||d.seq<=r.seq||!artwork(d.pic))return
 if(typeof sketchFrame==='function')sketchFrame(d.id,d.pic)
 r.seq=d.seq;r.art=d.pic;paintRelay(d.pic)
}
function relaySync(){
 const r=state?.q?.relay
 if(!r||r.reveal)return
 const artist=r.artist===me
 if(artist){
  const word=role==='player'?spyPrivate.get(state.id):r.key?.split('|')[0]
  setRoomText($('relaySecret'),word||'Receiving word…')
 }else{
  setRoomText($('relayMask'),r.mask)
  if(r.art&&$('relayPic')?.getAttribute('src')!==r.art)paintRelay(r.art)
  const hit=r.hits.find(x=>x.name===me)
  if(hit&&$('relayGuess')){$('relayGuess').outerHTML='<strong class=relay-hit>Correct · '+hit.points+' pts this turn</strong>';riotFx('lock')}
 }
 setRoomText($('relayCount'),r.hits.length+' solved')
 if($('relayFeed'))$('relayFeed').innerHTML=r.feed.map(x=>'<div class="'+(x.solved?'relay-hit':'')+'"><b>'+safeText(x.name)+'</b> '+safeText(x.text)+'</div>').join('')
}
function renderRelay(s){
 const r=s.q.relay,el=$('play'),id=s.id,artist=me===r.artist
 const title='<small>TURN '+r.turn+' / '+r.order.length+' · '+safeText(r.artist)+' draws</small>'
 if(r.reveal){
  el.innerHTML=title+'<h2>'+safeText(r.mask)+'</h2>'+(r.art?'<img id=replayPic class=relay-pic alt="Finished sketch" src="'+r.art+'">':'')+'<p>'+r.hits.length+' solved · '+(r.turn<r.order.length?'Up next · '+safeText(r.order[r.turn]):'Scores next')+'</p>'
  if(typeof sketchReplay==='function')sketchReplay(s)
  riotFx('reveal')
 }else{
  if(artist){
   draw(el,{i:23,relay:true,groups:[{members:[me],word:''}]})
   $('submitPic').remove()
   el.querySelector('h2').innerHTML='Draw <em id=relaySecret></em>'
   el.insertAdjacentHTML('afterbegin',title)
   const paper=$('paper')
   if(r.art){
    const prior=new Image()
    prior.onload=()=>{if(state?.id===id&&!paper.changed)paper.restoreRelay(prior)}
    prior.src=r.art
   }
  }else el.innerHTML=title+'<div id=relayMask></div><div class=relay-board><span id=relayEmpty>Waiting for the first stroke…</span><img id=relayPic class=relay-pic alt="Live drawing" hidden></div>'+(me?'<form id=relayGuess onsubmit="event.preventDefault();relaySend({type:&quot;guess&quot;,value:this.guess.value});this.guess.value=&quot;&quot;"><input name=guess placeholder="Guess the word" aria-label="Guess the word" maxlength=40 required autocomplete=off><button class=hot>Guess</button></form>':'')
  el.insertAdjacentHTML('beforeend','<div id=relayCount></div><div id=relayFeed aria-live=polite></div>')
  relaySync()
 }
 let seq=r.seq,lastRetry=-2000,lastPaint=-500
 function tick(){
  if(state?.id!==id||state.phase!=='play')return
  const t=elapsed()
  setRoomText($('clock'),Math.max(0,Math.ceil(s.q.sec-t/1000))+'s')
  if($('bar'))$('bar').style.transform='scaleX('+Math.max(0,1-t/(s.q.sec*1000))+')'
  if(!artist||r.reveal)return
  if(role==='player'&&!spyPrivate.has(id)&&t-lastRetry>1500){lastRetry=t;requestRoomSync()}
  const canvas=$('paper')
  if(canvas?.changed&&t-lastPaint>=350){
   lastPaint=t;canvas.changed=false
   const pic=exportPic(canvas)
   if(pic){if(role==='player'&&typeof sketchFrame==='function')sketchFrame(id,pic);relaySend({type:'ink',pic,seq:++seq})}
  }
 }
 tick();beat=setInterval(tick,90)
}

const personalisedLines=[
 'NAME has ₹10 lakh to spend before midnight. What arrives at the door?',
 'NAME walks onto Shark Tank with a steel dabba. What’s the pitch?',
 'NAME is made society secretary. What gets banned by breakfast?',
 'NAME books the Goa trip. What does the group discover at check-in?',
 'NAME takes over the wedding mic. Write the first five words.',
 'NAME starts a street food stall. Name the signature dish.',
 'NAME just won a lifetime supply of something useless. What is it?',
 'NAME has a secret side hustle on the local train. What is it?',
 'NAME is Prime Minister for a day. What ridiculous rule comes first?',
 'NAME accidentally sends a voice note to the family group. What does it say?',
 'NAME opens a gym above a mithai shop. Write the slogan.',
 'NAME has to get 50 relatives out of the house in two minutes. What do they shout?',
 'NAME invents a new UPI sound. What do you hear when money arrives?',
 'NAME is late to their own surprise party. What’s the excuse?',
 'NAME buys a billboard outside the colony. What does it say?',
 'NAME gets one request from the sangeet DJ. What clears the dance floor?',
 'NAME is hired to rename Mumbai’s traffic jams. What’s the new name?',
 'NAME has to win a reality show with one household object. What do they bring?',
 'NAME starts a travel agency for cousins. What is the one trip nobody survives without snacks?',
 'NAME gets an award at the family function. What’s engraved on it?'
]
function roomPunchline(){
 const people=players.filter(p=>p.online!==false).map(p=>p.name)
 if(role!=='host'||!riotSettings.personalised||people.length<3)return funPrompt('punchline','punchline',[...prompts,...riotPunchlines])
 const name=pick(people)
 return uniquePrompt('spotlight-lines',personalisedLines).replace('NAME',()=>name)
}
const adaptiveIds=new Set([0,1,2,4,5,17,18,20,21,26,27,28,32,33,34,35,36,37,38,42,48,50])
function tuneChallenge(i){
 if(!q.arc||!riotSettings.adaptive||!adaptiveIds.has(i))return
 const last=riotLedger.slice().reverse().find(x=>!x.skipped&&x.roomLevel)
 if(!last)return
 q.arc.settings=last.roomLevel
 if(q.arc.settings!==riotSettings.difficulty)q.adjusted=q.arc.settings==='hard'?'Challenge up · Chaos':q.arc.settings==='easy'?'Breather · Chill':'Back to Party'
}
function nextRoomLevel(g,rows){
 if(!g.arc||!adaptiveIds.has(g.i)||!riotSettings.adaptive||g.skipped)return
 const eligible=rows.filter(x=>x.attempt>0&&players.some(p=>p.name===x.name&&p.online!==false))
 if(eligible.length<2||eligible.length<activePartyCount()*.6)return
 const levels=['easy','normal','hard'],level=levels.indexOf(g.arc.settings)
 const rate=eligible.reduce((a,x)=>a+(x.basePoints??x.points),0)/eligible.length
 return levels[Math.min(2,Math.max(0,level+(rate>=85?1:rate<40?-1:0)))]
}
function applyFinalBonus(){
 if(phase!=='results'||!q?.doubleFinal||q.doubled||q.skipped||q.tie)return
 q.doubled=true
 for(const row of results){
  const p=players.find(x=>x.name===row.name)
  if(!p||row.points<=0)continue
  row.basePoints??=row.points
  row.finaleBonus=row.points
  p.score+=row.finaleBonus;row.points+=row.finaleBonus
 }
}
function roundFlags(g){
 return (g.doubleFinal?'<span class="round-flag">2× FINAL · DOUBLE POINTS</span>':'')+(g.adjusted?'<span class="round-flag level-flag">'+safeText(g.adjusted)+'</span>':'')
}

// Anonymous reply receipts allow a guest to recognise their own card without
// sending a public name-to-answer mapping during the vote.
function replyReceipt(create=false){
 const key='reply-'+state.session+'-'+state.round
 try{
  if(create)sessionStorage.setItem(key,crypto.randomUUID())
  return sessionStorage.getItem(key)
 }catch{
  if(create)replyReceipt.local=crypto.randomUUID()
  return replyReceipt.local
 }
}
function isOwnReply(e){return e.name===me||!!e.receipt&&e.receipt===replyReceipt()}

personalisedLines.push(...funText(`
NAME takes over the Mumbai local announcements. What’s the first warning?
NAME enters a wedding without an invitation. What’s the cover story?
NAME has invented a flavour of chips. What got it banned?
NAME is writing a guide to arriving late. Give it a title.
NAME has to impress the whole family with one WhatsApp status. Write it.
NAME opens a five-star dhaba. Name the ₹2,000 starter.
NAME walks into a fancy hotel carrying a pressure cooker. Explain.
NAME’s phone gains the ability to talk. What does it complain about first?
NAME gets a wild card entry into a dance show. Describe the signature step.
NAME starts a podcast with the building watchman. Title the first episode.
NAME has to advertise a broken umbrella during the monsoon. Write the ad.
NAME wins a reality show where the only judge is Nani. What was the talent?
NAME is allowed one new rule for gully cricket. What causes the walkout?
NAME writes a note for the delivery guy. Why does it go viral?
NAME becomes the official family photographer. What’s the new pose?
NAME is handed the aux cable at 6 am on a road trip. What happens next?
`))
relayWords.push(...funText(`
wedding horse|ghodi|ghodi wala
cricket stadium|stadium
pencil sharpener|sharpener
rickshaw meter|auto meter
school uniform|uniform
paper boat|kagaz ki kashti
train ticket|railway ticket
water tank|paani ki tanki
frying pan|pan|tawa
sugarcane juice|ganne ka juice
broom|jhadu|jhaadu
flower garland|mala|varmala
dandiya sticks|dandiya
lemon soda|nimbu soda
milk packet|milk pouch
diya|oil lamp
rangoli
cricket helmet|helmet
mosquito racket|mosquito bat
water gun|pichkari
street dog|stray dog
suitcase|luggage
merry go round|carousel
tandoor
`))
