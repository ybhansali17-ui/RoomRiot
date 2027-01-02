/* Game-show pacing, fair score ledger, result presentation and optional tie-break. */
const SHOW_RESULTS_MS=14000, READY_SECONDS=18
let showDeadline=0;let riotLedger=[],riotTie=null,riotSession='',showRevealTimer,showBeat,showAutoChoice=false,showTab='round',historyKey='roomriot-party-history-v1'
const paceFactors={quick:.8,normal:1,extended:1.5}
function paceTime(i,base,min=3,max=120,stage='play'){
 let scale=({quick:.8,normal:1,extended:1.5}[riotSettings.pace]||1),override=Number(riotSettings.durations?.[i]||0)
 let v=override>0&&stage==='play'?override:base*scale
 return Math.max(min,Math.min(max,Math.round(v*10)/10))
}
function effectiveChallenge(i,c){
 if(i===51){c.sec=paceTime(i,6,3,90);return c}
 let min=3,words=String(c.prompt||'').trim().split(/\s+/).length,optionWords=(c.options||[]).reduce((n,x)=>n+String(x).trim().split(/\s+/).length,0),level=c.level??difficultyRank(),scale=[1.12,1,.94][level]||1
 if(c.reveal)min=c.reveal/1000+5
 if(c.type==='scene')min=c.reveal/1000+12
 if(c.type==='pattern')min=c.reveal/1000+7
 if(c.type==='reaction')min=c.wait/1000+1.8
 if(c.type==='target')min=c.target/1000+2.5
 if(['quiz','near','risk','meme','meter','rare','crowd','mind','story-guess'].includes(c.type)){
  // Read at a comfortable mobile pace, allow choice time and never reward a
  // rapid tap merely because a long prompt was impossible to read.
  const read=Math.ceil((words+optionWords*.55)/4.5)+3
  min=Math.max(min,Math.min(22,read)+(c.type==='risk'?2:0))
 }
 if(['rare','crowd','mind'].includes(c.type))min=Math.max(min,10)
 if(isStoryEntry(c))min=14;if(i===50){c.sec=5;return c}
 if(c.type==='meter')min=Math.max(min,12);if(c.type==='double')min=11;if(i===36)min=Math.max(min,10)
 if(c.type==='buzzer'){c.buzzReadMs=Math.min(5000,Math.max(2000,Math.ceil(words/4)*1000));c.buzzSec=paceTime(i,7.5,c.buzzReadMs/1000+3,17);c.answerSec=paceTime(i,5.3,Math.max(3.5,Math.min(8,Math.ceil(optionWords/4)+2)),12,'vote');c.sec=c.buzzSec+c.answerSec;return c}
 c.sec=paceTime(i,c.sec*scale,min,90)
 return c
}
function timingTitle(i){if(i===23&&riotSettings.liveSketch)return 'Seconds per artist';if(i===24)return 'Music per elimination stage (randomized)';if(i===25)return 'Clue writing time';if(i===31)return 'Buzz window';if(isCreativeGame(i))return 'Submission time';return 'Seconds per challenge'}
function timingSelect(i){return '<label class=duration-label title="'+timingTitle(i)+'"><select aria-label="'+safeText(games[i][0])+' duration" onchange="setRoundDuration('+i+',this.value)">'+[['0','Auto'],['5','5s'],['8','8s'],['10','10s'],['15','15s'],['20','20s'],['30','30s'],['45','45s'],['60','60s'],['90','90s']].map(([v,l])=>'<option value="'+v+'"'+(Number(riotSettings.durations?.[i]||0)===+v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'}
function setRoundDuration(i,val){riotSettings.durations??={};if(+val)riotSettings.durations[i]=+val;else delete riotSettings.durations[i];partyRenderLineup()}
function estimateGame(i){if(i===52)return miniCount(52)*(paceTime(52,22,3,90)+5.4)+5;if(i===23&&riotSettings.liveSketch)return 5*(paceTime(i,30,12,75)+2.6)+5;if(i===51)return 5+paceTime(i,6,3,90);if(i===24)return 5*(paceTime(i,8,4,40)+4)+5;if(i===25)return paceTime(i,30,12,90)+paceTime(i,18,8,60,'vote')+10;if(isCreativeGame(i))return paceTime(i,games[i][2],10,120)+paceTime(i,30,14,90,'vote')+8;return (i===26?2:riotSettings.difficulty==='hard'?4:3)*(paceTime(i,games[i][2]||10,3,90)+(isFastMini(i)?0:[3,9,31].includes(i)?4:2))+5}
function resetShow(){riotLedger=[];riotTie=null;riotSession=Date.now()+'-'+Math.random().toString(36).slice(2,9);players.forEach(p=>{p.score=0;delete p.stats;delete p.tieWinner})}
function readyPeople(){return players.filter(p=>p.online!==false).map(p=>p.name)}
function beginPreflight(){
 q.ready=role==='solo'?players.filter(p=>p.name!==me).map(p=>p.name):[];q.introSec=5
 if(role!=='solo'&&!riotSettings.readyCheck&&!riotSettings.chaos)return startCountdown()
 phase='ready';startAt=Date.now();serial++;broadcast();const id=serial;timer=setTimeout(()=>{if(phase==='ready'&&id===serial)startCountdown()},READY_SECONDS*1000)
}
function readyTap(){if(state?.phase!=='ready'||!me)return;riotFx('ready');if(role==='player'){const id=state.id,b=$('readyBtn');if(b){b.disabled=true;b.textContent='Sending…'}conn?.send({type:'ready',id});setTimeout(()=>{if(state?.id===id&&state.phase==='ready'&&!state.q.ready?.includes(me))conn?.send({type:'ready',id})},600);setTimeout(()=>{if(state?.id===id&&state.phase==='ready'&&!state.q.ready?.includes(me)&&$('readyBtn')){$('readyBtn').disabled=false;$('readyBtn').textContent='I’m ready ✓'}},1400)}else recordReady(me)}
function recordReady(name){if(phase!=='ready'||!players.some(p=>p.name===name)||q.ready.includes(name))return;q.ready.push(name);if(role==='solo'||readyPeople().every(p=>q.ready.includes(p)))startCountdown();else queueRoomUpdate('full',180)}
function startCountdown(){clearTimeout(timer);if(phase==='ready'&&beginChaosDuel())return;phase='intro';serial++;startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(phase==='intro'&&serial===id)startGamePlay(q.i)},(q.introSec||5)*1000)}
function readyMarkup(s){if(s.q.i===52)return rdReady(s);let g=guideFor(s.q.i);return roundFlags(s.q)+'<div class="ready-card studio-ready"><div class=ready-header><span class=ready-game-art>'+deckArt(s.q.i)+gameArtText(icons[s.q.i],{prop:true})+'</span><div><small>UP NEXT · GAME '+s.round+' OF '+s.n+'</small><h2>'+safeText(s.q.title)+'</h2></div></div><p class=ready-goal>'+safeText(g[0])+'</p>'+qualityDemo(s.q.i)+'<div class=ready-score><strong>How to score</strong><span>'+safeText(g[4])+'</span>'+(s.q.arc?.total>1?'<span class="avg-rule">Game score = rounded average of scored challenges.</span>':'')+'</div><div id=chaosControls>'+chaosControls(s)+'</div><div class=ready-actions>'+(me?'<button class=hot id=readyBtn onclick="readyTap()">I’m ready ✓</button>':'')+(role==='host'?'<button class=quiet onclick="startCountdown()">Start countdown now →</button>':'')+'<div class=ready-timer><span>Starts when everyone is ready</span><strong><b id=readyClock>'+READY_SECONDS+'</b>s max</strong></div></div><div id=readyCount class=ready-count></div><div id=readyRoster class=ready-roster></div><details class=ready-full-rules><summary>Full rules</summary>'+guideMarkup(s.q.i,{compact:true,example:false})+'</details></div>'}
function syncReady(s){if($('readyCount'))$('readyCount').textContent=s.players.filter(p=>p.online!==false&&s.q.ready?.includes(p.name)).length+' / '+s.players.filter(p=>p.online!==false).length+' ready';if($('readyRoster')){let e=$('readyRoster'),html=s.players.map(p=>'<span class="'+(s.q.ready?.includes(p.name)?'is-ready':'')+'">'+(s.q.ready?.includes(p.name)?'✓ ':'○ ')+safeText(p.name)+'</span>').join('');if(e._riotRoster!==html){e._riotRoster=html;e.innerHTML=html}}if($('readyBtn')){$('readyBtn').disabled=s.q.ready?.includes(me);$('readyBtn').textContent=s.q.ready?.includes(me)?'Ready ✓':s.q.i===52?'Ready to dive ↓':'I’m ready ✓'}}
function startReadyUI(s){syncReady(s);const origin=performance.now()-(s.elapsed||0);beat=setInterval(()=>{if($('readyClock'))$('readyClock').textContent=Math.max(0,Math.ceil(READY_SECONDS-(performance.now()-origin)/1000))},100)}
function countdownMarkup(s){if(s.q.i===52)return rdIntro(s);let g=s.q,remain=Math.max(1,Math.ceil((g.introSec||5)-(s.elapsed||0)/1000));return '<div class="flash stack show-countdown studio-countdown" data-entry="'+introStyle(g.i)+'"><small>'+(g.doubleFinal?'2× POINTS · FINAL GAME':s.round===s.n?'FINAL GAME':'GAME '+s.round+' / '+s.n)+'</small><div class=count-game-art>'+deckArt(g.i)+gameArtText(icons[g.i],{prop:true})+'</div><h2>'+safeText(g.title)+'</h2><p>'+safeText(guideFor(g.i)[0])+'</p>'+(me?vs(g):'')+(s.settings?.readyCheck===false&&!s.settings?.chaos?qualityDemo(g.i,true):'')+'<div class=count-orbit><div class=big id=count>'+remain+'</div></div><div class=count-pips>'+[5,4,3,2,1].map(x=>'<i data-count="'+x+'" class="'+(x<=remain?'pending':'')+'"></i>').join('')+'</div><small>GET READY · Game starts at GO</small></div>'}
function startCountdownUI(s){let origin=performance.now()-(s.elapsed||0),last=-1;function tick(){if(!$('count'))return;let left=Math.max(0,Math.ceil((s.q.introSec||5)-(performance.now()-origin)/1000));if(left===last)return;let c=$('count');c.textContent=left||'…';if(s.q.i!==52)document.body.style.setProperty('--splash',['#afff85','#72ffc3','#ffdb4c','#ff95c1','#89e8ff','#ffda67'][Math.min(5,left)]);c.classList.remove('count-burst');void c.offsetWidth;c.classList.add('count-burst');document.querySelectorAll('.count-pips i').forEach(x=>x.classList.toggle('pending',+x.dataset.count<=left));if(left>0){riotFx('count',left);if(on&&typeof audioCtx!=='undefined')fxTone(92+(5-left)*7,48,.19,.055+(5-left)*.009,'sine')}last=left}tick();beat=setInterval(tick,45)}
function rankedPlayers(ps,tie=null){let list=[...ps].sort((a,b)=>b.score-a.score||(tie?.winner===a.name?-1:tie?.winner===b.name?1:0)||a.name.localeCompare(b.name));return list.map((p,i)=>({...p,rank:tie?.winner===p.name?1:tie?.winner&&p.score===list[0]?.score?2:1+list.filter(x=>x.score>p.score).length}))}
function ledgerRound(){
 if(phase!=='results'||!q||q.tie||riotLedger.some(x=>x.round===round))return
 startAt=Date.now()
 const prev=riotLedger.at(-1),ranked=rankedPlayers(players)
 const scores=ranked.map(p=>{let r=results.find(x=>x.name===p.name);return {name:p.name,points:r?.points||0,basePoints:r?.basePoints,...(q.i===10?{soloPicks:r?.correct||0}:{}),score:p.score,rank:p.rank,prev:prev?.scores.find(x=>x.name===p.name)?.rank??p.rank}})
 if(!q.skipped&&typeof rememberGame==='function')rememberGame(q.i)
 riotLedger.push({round,i:q.i,roomLevel:nextRoomLevel(q,results),title:q.title,chairWinner:q.chair?.winner,skipped:q.skipped||null,scores})
}
function roundSnapshot(s){return s.ledger?.find(x=>x.round===s.round)||{scores:rankedPlayers(s.players).map(p=>({...p,points:s.results?.find(x=>x.name===p.name)?.points||0,prev:p.rank}))}}
function podiumShow(rows,final=false,tie=null){let list=[...rows].sort((a,b)=>b.points-a.points||(tie?.winner===a.name?-1:tie?.winner===b.name?1:0)||a.name.localeCompare(b.name)),top=list.slice(0,3),order=top.length===3?[1,0,2]:top.map((_,i)=>i)
 return '<div class=show-podium>'+order.map((idx)=>{let p=top[idx],rank=p.rank??(1+list.filter(r=>r.points>p.points).length);return '<div class="show-podium-player medal-'+rank+' place-'+(idx+1)+'"'+memePlayerAttr(p.name)+' style="--reveal:'+(top.length-idx-1)*320+'ms"><div class=podium-medal>'+riotBuddy(p.name)+'<span>'+(rank===1?'👑':rank===2?'🥈':'🥉')+'</span></div><strong>'+safeText(p.name)+'</strong><b>'+p.points+'</b><div class=podium-base><span>'+rank+'</span></div></div>'}).join('')+'</div>'+(list.length>3&&list[3].points===list[0].points?'<p class=mini-note>More tied leaders in the full standings.</p>':'')}
function fullRoundRows(s){let rows=s.results||[],max=rows[0]?.points||1;return '<div class=show-rank-list>'+rows.map((r,i)=>{let rank=1+rows.filter(x=>x.points>r.points).length;return '<div class="show-rank '+(r.name===me?'show-self':'')+'"'+memePlayerAttr(r.name)+' style="--delay:'+Math.min(i,14)*45+'ms;--pct:'+Math.max(0,Math.round(100*r.points/Math.max(1,max)))+'%"><span class=rank-number>'+rank+'</span><div><strong>'+riotBuddy(r.name)+safeText(r.name)+(r.name===me&&me!=='You'?' · You':'')+'</strong><small>'+safeText(r.label||'No answer')+(r.finaleBonus?' · 2× final (+'+r.finaleBonus+')':'')+'</small>'+(r.entry?(artwork(r.entry)?'<img class=show-drawing src="'+r.entry+'" alt="Submitted drawing">':'<p class=show-punch>'+safeText(r.entry)+'</p>'):'')+'</div><b>'+(r.points>=0?'+':'')+r.points+'</b></div>'}).join('')+'</div>'}
function overallTable(s,final=false){let snap=roundSnapshot(s),ps=rankedPlayers(s.players,final?s.tie:null),first=ps[0]?.score||0,max=Math.max(1,first);return '<div class=show-table role=table><div class=show-table-head><span>Rank</span><span>Player</span><span>Last game</span><span>Total</span></div>'+ps.map((p,i)=>{let rec=snap.scores.find(x=>x.name===p.name),change=rec?rec.prev-p.rank:0;return '<div role=row class="show-table-row '+(p.name===me?'show-self':'')+'"'+memePlayerAttr(p.name)+' style="--delay:'+Math.min(i,16)*50+'ms;--pct:'+100*p.score/max+'%"><span class=rank-number>'+(p.rank===1?'👑':p.rank)+'</span><div><strong>'+riotBuddy(p.name)+safeText(p.name)+(p.name===me&&me!=='You'?' · You':'')+'</strong>'+scoreStreak(s,p.name)+teamTag(p)+(change?'<small class="rank-move '+(change>0?'up':'down')+'">'+(change>0?'↑':'↓')+Math.abs(change)+' place'+(Math.abs(change)===1?'':'s')+'</small>':'')+(p.rank>1?'<small>'+(final&&p.score===first&&s.tie?.winner?'Title decided by sudden death':Math.max(0,first-p.score)+' behind leader')+'</small>':'')+'</div><span class=last-points>' + ((rec?.points||0)>=0?'+':'')+(rec?.points||0)+'</span><b>'+p.score+'</b></div>'}).join('')+'</div>'}
function personalScore(s){if(!me)return '';let ps=rankedPlayers(s.players,s.phase==='final'?s.tie:null),p=ps.find(x=>x.name===me);if(!p)return '';let above=ps.filter(x=>x.score>p.score).at(-1),gap=above?above.score-p.score:0,rec=roundSnapshot(s).scores.find(x=>x.name===me);return '<div class=personal-score><div><small>Your position</small><b>#'+p.rank+' <em>of '+ps.length+'</em></b></div><div><small>Total points</small><b>'+p.score+'</b></div><div><small>'+(above?'To next place':'Round gain')+'</small><b>'+(above?gap+' pts':((rec?.points||0)>=0?'+':'')+(rec?.points||0))+'</b></div></div>'}
function raceCallout(s){let ranked=rankedPlayers(s.players),last=roundSnapshot(s),best=ranked[0],runner=ranked[1],move=[...last.scores].sort((a,b)=>(b.prev-b.rank)-(a.prev-a.rank))[0];if(!best)return '';let gap=best.score-(runner?.score||0),prev=s.ledger?.at(-2),win=prev?.scores.filter(x=>x.rank===1).map(x=>x.name)||[],streak=0;for(let r of [...(s.ledger||[])].reverse()){let pts=Math.max(0,...r.scores.map(x=>x.points));if(pts>0&&r.scores.some(x=>x.name===best.name&&x.points===pts))streak++;else break}streak=best.stats?.streak??streak;let msg=streak>=3?'🔥 '+best.name+' has a '+streak+'-game winning streak!':prev&&win.length&&!win.includes(best.name)?'👑 New leader: '+best.name+'!':move&&move.prev-move.rank>=2?'📈 '+move.name+' climbed '+(move.prev-move.rank)+' places!':runner&&gap===0?'⚔️ The lead is tied!':runner?'⚡ '+gap+' points separate the top two!':'🏆 '+best.name+' leads';return chaosDuelResults(s)+(rivalComment(s)||'<div class=race-callout>'+safeText(msg)+'</div>')}
function roomStumper(g){
 if(![6,7,8,28,30,35,37,38,39,42,48,50].includes(g.i))return ''
 const a=g.arc
 let best=null
 for(const [j,d] of (a.stageDetails||[]).entries()){
  if(!d?.answer||!d.explain)continue
  const rows=a.history[j].filter(r=>r.label!=='Played safe')
  const misses=rows.filter(r=>r.correct<r.attempt).length
  if(misses&&(!best||misses>best.misses))best={d,misses}
 }
 if(!best)return ''
 const {d}=best
 return '<div class="show-details"><small>ROUND REPLAY</small><p>'+gameArtText(d.prompt)+'</p><strong>'+safeText(d.answer)+'</strong>'+(d.explain===d.answer?'':'<p class="answer-explain">'+safeText(d.explain)+'</p>')+'</div>'
}
function stageDetail(g,s){
 if(g.skipped)return '<div class=skip-notice><strong>No points awarded</strong><p>'+safeText(g.skipped)+'</p></div>';let a=g.arc;if(g.i===25)return spyReveal(g)+'<details class=show-details><summary>Voting breakdown</summary>'+showDistribution(g.spy.votes.map(x=>[x.name,x.count]))+'</details>'
 if(g.i===24){let c=g.chair,fast=(c.claimHistory||[]).filter(x=>x.status==='safe').sort((x,y)=>x.reaction-y.reaction)[0];return '<details class=show-details open><summary>Chair survival & fastest claim</summary><div class=detail-line>Stages played: <b>'+c.stage+'</b></div>'+(fast?'<div class=detail-line>Fastest recorded claim: <b>'+safeText(fast.name)+' · '+fast.reaction+' ms</b></div>':'')+s.results.map(r=>'<div class=detail-line>'+safeText(r.name)+' <b>'+safeText(r.label)+'</b></div>').join('')+'</details>'}
 if(!a?.history?.length)return isCreativeGame(g.i)?'<p class=mini-note>Winning entries and vote totals are shown below.</p>':''
 let all=a.stageDetails||[],rows=a.history,html=rows.map((rs,j)=>{let d=all[j]||{},own=rs.find(x=>x.name===me),best=rs[0];return '<details class=stage-detail><summary>Challenge '+(j+1)+' · '+gameArtText(d.prompt||'Scores')+'</summary>'+(typeof stageSpotlight==='function'?stageSpotlight({challenge:d,stageRows:rs}):'')+(d.answer?'<p>Answer: <em>'+gameArtText(d.answer)+'</em></p>':'')+(d.pair?.length===2?pairReveal(d.pair):'')+(d.explain?'<p class=answer-explain>'+safeText(d.explain)+'</p>':'')+(d.distribution?.length?showDistribution(d.distribution):'')+(d.buzzer?'<p>First buzz: <em>'+safeText(d.buzzer)+'</em> · '+d.buzzAt+' ms (host arrival)</p>':'')+rs.map(r=>'<div class=detail-line><span>'+safeText(r.name)+(r.name===me&&me!=='You'?' · You':'')+'</span><b>'+safeText(r.detail||r.label)+' · '+r.points+' pts</b></div>').join('')+'</details>'}).join('')
 return voteMoment(a.challenge,a.distribution)+(a.challenge?.freeThought?thoughtPair(g,a.history.at(-1)):'')+roomStumper(g)+(a.challenge?.type==='meter'?medianReveal(a,a.challenge):a.challenge?.type==='double'&&a.challenge.key?pairReveal(a.challenge.key.map(j=>a.challenge.display[j])):'')+'<details class=show-details><summary>'+a.total+' challenge breakdowns</summary>'+html+'</details>'
}
function showDistribution(dist){let total=dist.reduce((n,x)=>n+x[1],0)||1;return '<div class=vote-distribution>'+dist.map(([label,count])=>'<div><span>'+safeText(label)+'</span><i><b style="width:'+100*count/total+'%"></b></i><strong>'+Math.round(100*count/total)+'%</strong></div>').join('')+'</div>'}
function clearShowUI(){clearTimeout(showRevealTimer);clearInterval(showBeat)}
function scoreSwitcher(){return '<div class=score-switch><button id=roundTab class=hot onclick="showScoreTab(\'round\',true)">🏅 This game</button><button id=overallTab class=quiet onclick="showScoreTab(\'overall\',true)">📊 Overall</button></div><div id=memeSlot class=meme-slot hidden></div><div id=showScoreBody class=stack></div>'}
function showScoreTab(tab,manual=false){if(!state||state.phase!=='results'||!$('showScoreBody'))return;showTab=tab;if(manual){showAutoChoice=true;clearTimeout(showRevealTimer)}$('roundTab').className=tab==='round'?'hot':'quiet';$('overallTab').className=tab==='overall'?'hot':'quiet';$('showScoreBody').innerHTML=tab==='round'?(state.q.skipped?'':podiumShow(state.results))+(typeof victoryCard==='function'?victoryCard(state):'')+closeRace(state,me)+fullRoundRows(state)+stageDetail(state.q,state):raceCallout(state)+personalScore(state)+teamBoard(state) +overallTable(state);markMemeLeaderboard(state);if(tab==='overall')animateStandings(state);if(tab==='overall'&&!manual&&!(typeof memeAudio!=='undefined'&&memeAudio))riotFx('reveal')}
function initRoundShow(s){showDeadline=performance.now()+(s.autoLeft??SHOW_RESULTS_MS);showAutoChoice=false;const startTab=s.meme?.context?.focus==='overall'?'overall':'round';showScoreTab(startTab);const clip=RIOT_MEME_CLIPS[s.meme?.clip];let ms=s.meme&&clip?Math.max(3800, s.meme.delay+(clip.gameplaySeconds||clip.seconds)*1000+300)-(s.memeAge||0):Math.max(0,3800-(s.elapsed||0));if(startTab==='round')showRevealTimer=setTimeout(()=>{if(!showAutoChoice&&state?.id===s.id)showScoreTab('overall')},Math.max(0,ms));let start=performance.now()-(s.elapsed||0);showBeat=setInterval(()=>{let e=$('resultClock');if(e)e.textContent=state.settings?.autoAdvance?'Next in '+Math.max(0,Math.ceil((showDeadline-performance.now())/1000))+'s':'Host controls next game'},200);riotFx('drum');setTimeout(()=>{if(state?.id===s.id&&state.phase==='results')riotFx('win')},950)}
function finalGameTable(s){let ledger=s.ledger||[],names=rankedPlayers(s.players,s.tie).map(p=>p.name);if(!ledger.length)return '';return '<details class=show-details><summary>Full game-by-game scorecard</summary><div class=matrix-wrap><table class=matrix><thead><tr><th>Player</th>'+ledger.map(x=>'<th title="'+safeText(x.title)+'">'+x.round+' · '+icons[x.i]+'</th>').join('')+'<th>Total</th></tr></thead><tbody>'+names.map(name=>'<tr><th>'+safeText(name)+'</th>'+ledger.map(r=>'<td>'+(r.scores.find(x=>x.name===name)?.points??'—')+'</td>').join('')+'<td><b>'+s.players.find(p=>p.name===name).score+'</b></td></tr>').join('')+'</tbody></table></div><div class=matrix-key>'+ledger.map(r=>'<span>'+r.round+'. '+safeText(r.title)+(r.skipped?' (skipped)':'')+'</span>').join('')+'</div></details>'}
function racePlot(s){let ledger=s.ledger||[],ps=rankedPlayers(s.players,s.tie).slice(0,5);if(ledger.length<2||!ps.length)return '';let max=Math.max(100,...ledger.flatMap(r=>r.scores.map(p=>p.score))),w=620,h=200,colors=['#f8d66d','#79f4de','#ff7cc6','#9eb5ff','#ff9562'];let paths=ps.map((p,i)=>{let data=ledger.map((r,j)=>[40+j*(w-60)/(ledger.length-1),h-25-((r.scores.find(x=>x.name===p.name)?.score||0)/max)*(h-48)]);return '<polyline points="'+data.map(d=>d.join(',')).join(' ')+'" fill="none" stroke="'+colors[i]+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'+data.map(d=>'<circle cx="'+d[0]+'" cy="'+d[1]+'" r="2.8" fill="'+colors[i]+'"/>').join('')}).join('');return '<details class=show-details><summary>Score progression · Top '+ps.length+'</summary><svg class=race-chart viewBox="0 0 620 200" role=img aria-label="Cumulative score progression">'+[0,.25,.5,.75,1].map(f=>'<line x1="40" x2="600" y1="'+(h-25-f*(h-48))+'" y2="'+(h-25-f*(h-48))+'" stroke="#ffffff22"/><text x="1" y="'+(h-21-f*(h-48))+'" font-size="12" fill="#d9d4eb">'+Math.round(max*f)+'</text>').join('')+paths+'<text x="40" y="197" fill="#ccc" font-size="12">Game 1</text><text x="560" y="197" fill="#ccc" font-size="12">Game '+ledger.length+'</text></svg><div class=chart-legend>'+ps.map((p,i)=>'<span style="--legend:'+colors[i]+'">'+safeText(p.name)+'</span>').join('')+'</div></details>'}
function noScoredParty(s){return !!s.ledger?.length&&s.ledger.every(r=>r.skipped)}
function finalShow(s){if(noScoredParty(s))return '<div class=final-hero><small>PARTY COMPLETE</small><div class=champion-trophy>⏭️</div><h1>No scored games</h1><p>Every game was skipped, so no champion was crowned.</p></div>'+fullRoundRows({...s,results:s.players.map(p=>({name:p.name,points:0,label:'No scored games'}))})+finalGameTable(s);let ps=rankedPlayers(s.players,s.tie),winner=s.tie?.winner||ps[0]?.name,leaders=ps.filter(x=>x.rank===1),title=leaders.length>1?'Joint champions':winner||'Champions';return finalCeremony(s)+'<div id=finalReveal class=final-reveal><div class=final-hero><small>ROOMRIOT CHAMPION'+(leaders.length>1?'S':'')+'</small><div class=champion-pack>'+leaders.map(p=>'<span>'+riotBuddy(p.name)+'</span>').join('')+'</div><h1>'+safeText(title)+'</h1><div class=champion-score>'+Number(ps[0]?.score||0)+' <span>PTS</span></div><p>'+(leaders.length>1?safeText(leaders.map(x=>x.name).join(' & ')):s.tie?.winner?'Won the sudden-death finale':(ps[0]?.stats?.wins||0)+' game win'+((ps[0]?.stats?.wins||0)===1?'':'s')+' · '+s.n+' game'+(s.n===1?'':'s'))+'</p></div><div id=memeSlot class=meme-slot hidden></div>'+podiumShow(ps.map(p=>({...p,points:p.score})),true,s.tie)+personalMedal(s)+personalScore(s)+teamBoard(s)+overallTable(s,true)+wrappedMarkup(s)+chaosPlayerStats(s)+racePlot(s)+finalGameTable(s)+'</div>'}
function storedParties(){try{return JSON.parse(localStorage.getItem(historyKey)||'[]')}catch{return []}}
function rememberParty(s){if(!s.session||!s.players?.length)return;try{let history=storedParties();if(history.some(r=>r.session===s.session))return;let ps=rankedPlayers(s.players,s.tie);history.unshift({session:s.session,date:Date.now(),code:s.code,n:s.n,players:ps.map(p=>({name:p.name,score:p.score,rank:p.rank})),champion:noScoredParty(s)?'No scored games':s.tie?.winner||ps.filter(p=>p.rank===1).map(p=>p.name).join(' & ')});localStorage.setItem(historyKey,JSON.stringify(history.slice(0,20)))}catch{}}
function clearPartyHistory(){if(confirm('Clear party history on this device?')){try{localStorage.removeItem(historyKey)}catch{}partyHistory()}}
function partyHistory(){let list=storedParties();wash();app.innerHTML='<section class="narrow stack"><h2>Party history</h2><p>Stored only on this device.</p>'+ (list.length?list.map(r=>'<details class=show-details><summary>🏆 '+safeText(r.champion)+' · '+new Date(r.date).toLocaleDateString()+'</summary><p>'+r.n+' games · '+r.players.length+' players</p>'+r.players.map(p=>'<div class=detail-line>#'+p.rank+' '+safeText(p.name)+' <b>'+p.score+'</b></div>').join('')+'</details>').join(''):'<p>No completed parties yet.</p>')+(list.length?'<button class=quiet onclick="clearPartyHistory()">Clear local history</button>':'')+'<button class=quiet onclick="landing()">Back</button></section>'}
function finalScoreText(s){let ps=rankedPlayers(s.players,s.tie);return '🏆 RoomRiot · '+s.n+' games\n'+ps.map(p=>'#'+p.rank+' '+p.name+' — '+p.score+' pts').join('\n')+'\nPlay: '+location.href.split(/[?#]/)[0]}
async function sharePartyText(){let text=finalScoreText(state);try{if(navigator.share)await navigator.share({title:'RoomRiot results',text});else{await navigator.clipboard.writeText(text);say('Results copied!')}}catch(e){if(e.name!=='AbortError')say('Sharing is unavailable on this browser.')}}
function downloadPartyCard(){let s=state,ps=rankedPlayers(s.players,s.tie),c=document.createElement('canvas');c.width=1080;c.height=1080;let x=c.getContext('2d'),grad=x.createLinearGradient(0,0,1080,1080);grad.addColorStop(0,'#17112b');grad.addColorStop(1,'#45234f');x.fillStyle=grad;x.fillRect(0,0,1080,1080);x.textAlign='center';x.fillStyle='#d7ff47';x.font='bold 50px sans-serif';x.fillText('ROOM RIOT ✷',540,100);x.font='bold 36px sans-serif';x.fillStyle='#ff89ba';x.fillText('PARTY RESULTS',540,165);x.font='bold 66px sans-serif';x.fillStyle='#fff5d2';let champs=ps.filter(p=>p.rank===1).map(p=>p.name).join(' & ');x.fillText(champs.length>24?champs.slice(0,23)+'…':champs,540,255);x.font='bold 48px sans-serif';x.fillStyle='#ffd568';x.fillText((ps[0]?.score||0)+' PTS',540,325);x.font='26px sans-serif';x.fillStyle='#e1d7f3';x.fillText(s.n+' games · '+ps.length+' players',540,380);let cols=ps.length>10?2:1,per=Math.ceil(ps.length/cols),row=Math.min(53,540/per);x.textAlign='left';for(let i=0;i<ps.length;i++){let p=ps[i],col=Math.floor(i/per),j=i%per,left=cols===1?210:70+col*500,y=440+j*row;x.fillStyle=i===0?'#d7ff47':'#fff';x.font='bold '+(cols===1?30:26)+'px sans-serif';x.fillText('#'+p.rank+'  '+p.name,left,y);x.textAlign='right';x.fillText(p.score,cols===1?870:left+430,y);x.textAlign='left'}x.fillStyle='#e6d4ed';x.font='24px sans-serif';x.textAlign='center';x.fillText('Play again · RoomRiot',540,1030);let link=document.createElement('a');link.download='RoomRiot-results.png';link.href=c.toDataURL('image/png');link.click()}
function rematchRiot(){if(role!=='host'&&role!=='solo')return;lobby()}
/* A single correct response, received first by the host, settles the individual title.
   All ordinary competition points remain unchanged. */
function finalizeShow(){clearTimeout(timer);clearAuto();q=null;phase='final';serial++;startAt=Date.now();broadcast()}
function maybeTie(){
 if(riotTie?.completed||noScoredParty({ledger:riotLedger}))return finalizeShow()
 let ps=rankedPlayers(players),eligible=ps.filter(p=>p.score===ps[0]?.score&&p.online!==false).map(p=>p.name)
 if(!riotSettings.suddenDeath||eligible.length<2)return finalizeShow()
 riotTie={eligible,attempt:0,winner:null,completed:false};startTieIntro()
}
function startTieIntro(){clearTimeout(timer);answers.clear();riotTie.attempt++;q={i:31,title:'Sudden death',hint:'First correct answer received by the host wins the title. Wrong answers lock you out for this attempt.',sec:10,color:'#ff785b',tie:{eligible:riotTie.eligible,attempt:riotTie.attempt}};phase='tie-intro';serial++;startAt=Date.now();broadcast();let id=serial;timer=setTimeout(()=>{if(phase==='tie-intro'&&serial===id)startTiePlay()},5000)}
function startTiePlay(){
 clearTimeout(timer);answers.clear();let pool=[...riotFacts.map(r=>[r[0],r[1],r[1]==='True'?'False':'True']),...riotEmoji,...riotBank(13),...riotBank(14),...globeRows,...logicRows];let r=uniquePrompt('sudden-death',pool);q.tie.prompt=r[0];q.tie.key=r[1];q.tie.options=shuffle(r.slice(1));q.sec=10;phase='tie-play';serial++;startAt=Date.now();broadcast();let id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='tie-play')finishTieAttempt()},10200)
 if(role==='solo')for(const name of riotTie.eligible.filter(n=>n!==me))setTimeout(()=>{if(phase==='tie-play'&&serial===id)recordTie(name,pick(q.tie.options))},1500+Math.random()*4500)
}
function recordTie(name,v){if(phase!=='tie-play'||!q.tie.eligible.includes(name)||answers.has(name)||!q.tie.options.includes(v)||Date.now()-startAt>q.sec*1000+250)return;answers.set(name,v);if(v===q.tie.key){riotTie.winner=name;riotTie.completed=true;return finalizeShow()}if(q.tie.eligible.every(p=>answers.has(p)||!players.some(x=>x.name===p)))finishTieAttempt();else answerProgress()}
function finishTieAttempt(){clearTimeout(timer);if(!riotTie||riotTie.completed)return finalizeShow();riotTie.eligible=riotTie.eligible.filter(name=>players.some(p=>p.name===name&&p.online!==false));if(riotTie.eligible.length===1){riotTie.winner=riotTie.eligible[0];riotTie.completed=true;return finalizeShow()}if(riotTie.attempt>=3||riotTie.eligible.length<2){riotTie.completed=true;return finalizeShow()}startTieIntro()}
function skipTie(){if(role==='host'||role==='solo'){riotTie.completed=true;finalizeShow()}}
function tieMarkup(s){let g=s.q,a=g.tie,eligible=a.eligible.includes(me),done=s.done.includes(me);if(s.phase==='tie-intro')return '<div class="ready-card tie-card"><div class=show-icon>⚔️</div><small>SUDDEN DEATH · ATTEMPT '+a.attempt+'</small><h2>One last challenge</h2><p>'+safeText(a.eligible.join(' vs '))+'</p><p>'+safeText(g.hint)+'</p><div class=count-orbit><div class=big id=count>5</div></div></div>'+(role!=='player'?'<button class=quiet onclick="skipTie()">Keep joint champions</button>':'')
 return '<div class="ready-card tie-card"><small>⚔️ FINAL SHOWDOWN</small><h2>'+gameArtText(a.prompt)+'</h2><div class=bar id=bar></div><strong id=clock>10s</strong>'+(eligible&&!done?'<div class=mini-options>'+a.options.map((v,j)=>'<button onclick="tieAnswer('+j+')">'+gameArtText(v)+'</button>').join('')+'</div>':'<p>'+(done?'Answer locked. Waiting for the showdown.':'Watch the tied leaders compete.')+'</p>')+'<div class=ready-roster>'+a.eligible.map(n=>'<span class="'+(s.done.includes(n)?'is-ready':'')+'">'+safeText(n)+'</span>').join('')+'</div></div>'+(role!=='player'?'<button class=quiet onclick="skipTie()">Keep joint champions</button>':'')}
function tieAnswer(j){if(state?.phase!=='tie-play'||locked||!state.q.tie.eligible.includes(me))return;locked=true;riotFx('lock');let v=state.q.tie.options[j],id=state.id;if(role==='player'){conn.send({type:'answer',id,value:v});setTimeout(()=>{if(state?.id===id&&!state.done.includes(me))conn.send({type:'answer',id,value:v})},450);document.querySelectorAll('.tie-card .mini-options button').forEach(b=>b.disabled=true)}else recordTie(me,v)}
function startTieUI(s){locked=s.done.includes(me);let origin=performance.now()-(s.elapsed||0),last=-1;if(s.phase==='tie-play')riotFx('buzzer');function tick(){let left=Math.max(0,(s.phase==='tie-intro'?5:s.q.sec)-(performance.now()-origin)/1000);if($('count')){let v=Math.ceil(left);$('count').textContent=v||'GO!';if(v>0&&last!==v){riotFx('count',v);last=v}}if($('clock'))$('clock').textContent=left.toFixed(1)+'s';if($('bar'))$('bar').style.transform='scaleX('+left/s.q.sec+')'}tick();beat=setInterval(tick,80)}

// Use the actual previous order and measured row heights, including ties.
function animateStandings(s){
 const prev=s.ledger?.at(-2)?.scores,table=$('showScoreBody')?.querySelector?.('.show-table')
 if(!prev||!table||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const rows=[...table.querySelectorAll('.show-table-row')],ps=rankedPlayers(s.players)
 if(rows.length!==ps.length||!rows[0]?.animate)return
 const slots=rows.map((row,i)=>({row,top:row.offsetTop,h:row.offsetHeight,old:prev.findIndex(x=>x.name===ps[i].name),player:ps[i]}))
 const gap=slots.length>1?slots[1].top-slots[0].top-slots[0].h:0
 let y=slots[0].top
 for(const item of slots.sort((a,b)=>(a.old<0?100:a.old)-(b.old<0?100:b.old))){
  const dy=y-item.top;y+=item.h+gap
  const prior=prev[item.old]
  if(prior&&item.row.querySelector){
   const total=item.row.querySelector(':scope > b')
   if(total&&Number.isFinite(prior.score)&&prior.score!==item.player.score)rollTotal(total,prior.score,item.player.score)
   if(dy>0)item.row.classList.add('race-up')
  }
  if(!dy||!prior)continue
  item.row.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY('+dy*.43+'px) scale('+(dy>0?'1.025':'.97')+')',offset:.52},{transform:'translateY(0)'}],{duration:740,easing:'cubic-bezier(.23,.85,.25,1)'})
 }
}
function scoreStreak(s,name){
 let n=0
 for(const game of [...(s.ledger||[])].reverse()){
  if(game.skipped)continue
  const best=Math.max(0,...game.scores.map(p=>p.points))
  if(!best||!game.scores.some(p=>p.name===name&&p.points===best))break
  n++
 }
 n=s.players.find(p=>p.name===name)?.stats?.streak??n
 return n>=2?'<small class=streak>'+n+' wins in a row</small>':''
}
function rollTotal(el,from,to){
 if(!window.requestAnimationFrame)return
 const start=performance.now()
 el.setAttribute('aria-label',String(to))
 function frame(t){
  if(!el.isConnected)return
  const f=Math.max(0,Math.min(1,(t-start)/780))
  el.textContent=String(Math.round(from+(to-from)*(1-(1-f)**3)))
  if(f<1)window.requestAnimationFrame(frame)
 }
 frame(start)
}
function personalMedal(s){
 if(!me)return ''
 const runs=(s.ledger||[]).filter(r=>!r.skipped).map(r=>({title:r.title,row:r.scores.find(x=>x.name===me)})).filter(x=>x.row)
 if(!runs.length)return ''
 const best=runs.sort((a,b)=>b.row.points-a.row.points)[0]
 const award=wrappedAwards(s).find(x=>x.names.includes(me)&&x.title!=='Party Legends')
 const title=award?.title||(best.row.points>0?'Your best game':'Party regular')
 const caption=award?.value||(best.row.points>0?best.title+' · '+best.row.points+' pts':runs.length+' games played')
 return '<section class=personal-medal>'+riotBuddy(me)+'<div><small>'+safeText(me)+' · YOUR AWARD</small><h3>'+safeText(title)+'</h3><span>'+safeText(caption)+'</span></div></section>'
}

// Each participant sees their own closest race. The shared screen tracks the lead.
function closeRace(s,viewer){
 if(s.q?.skipped)return ''
 const rounds=(s.ledger||[]).filter(r=>!r.skipped)
 const current=rounds.at(-1),previous=rounds.at(-2)
 if(!current||!previous)return ''
 const active=new Set(s.players.filter(p=>p.online!==false).map(p=>p.name))
 const rows=current.scores.filter(p=>active.has(p.name)&&Number.isFinite(p.score))
 const meRow=rows.find(p=>p.name===viewer)||rows[0]
 if(!meRow||rows.length<2)return ''
 const before=p=>previous.scores.find(x=>x.name===p.name)?.score
 const pairs=rows.filter(p=>p!==meRow&&Number.isFinite(before(p))).map(p=>{
  const was=before(meRow)-before(p),now=meRow.score-p.score
  return {p,was,now,passed:was*now<0}
 })
 if(!Number.isFinite(before(meRow)))return ''
 const rival=pairs.filter(x=>x.passed||Math.abs(x.now)<=10).sort((a,b)=>Math.abs(a.now)-Math.abs(b.now))[0]
 if(!rival)return ''
 const {p,was,now,passed}=rival
 const first=now>=0?meRow:p,second=now>=0?p:meRow
 if(!first.score)return ''
 const gap=Math.abs(now),status=!gap?'Level on points':passed?'Overtake':!was?'Tie broken':'Neck and neck'
 const detail=passed?'From '+Math.abs(was)+' behind to '+gap+' ahead':gap?gap+' point'+(gap===1?'':'s')+' apart':'Tied at #'+first.rank
 const side=x=>'<span><strong>'+safeText(x.name)+'</strong><b>'+x.score+'</b></span>'
 return '<div class="close-race"><small>'+status+'</small><div>'+side(first)+'<em>VS</em>'+side(second)+'</div><small>'+detail+'</small></div>'
}
