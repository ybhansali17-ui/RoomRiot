/* RoomRiot: one canonical plain-language guide for each game. */
const RIOT_GUIDES=[
 ['Chase the lightning.','Tap only the glowing ⚡ tile.','The tile moves after every tap; keep finding it quickly.','Misses break your combo.','Reach the goal for 100 points; combos help you get there.','⚡ → tap → ⚡'],
 ['Read the ink, not the word.','Look at the colour of the big word.','Ignore what the word actually says.','Tap the matching colour before time ends.','Correct answers earn up to 100; faster is better.','If “RED” is blue, choose Blue.'],
 ['Find the one different emoji.','Scan the rows carefully; every tile except one is identical.','Spot the tiny difference in expression, shape or colour.','Tap the odd emoji once before time runs out.','Correct, faster finds score more.','😃 😃 😄 😃 → tap 😄.'],
 ['Be the quickest on green.','Wait while the button says WAIT or NOT YET.','Start only when it turns green and says GO.','Tap immediately after GO.','Fast reaction earns more; an early tap earns zero.','🔴 WAIT → 🟡 NOT YET → 🟢 GO'],
 ['Count the target picture.','Look at the object to count before scanning the grid.','Count only matching pictures during WATCH.','When ANSWER NOW appears, type the total.','An exact answer scores up to 100.','Two cherries among other fruit → enter 2.'],
 ['Remember the sequence.','Memorise the digits or letters during WATCH.','The sequence disappears before you answer.','Type every character in the original order, without spaces.','An exact sequence scores up to 100.','3 7 2 9 → type 3729'],
 ['Beat the clock.','Check if you need minutes, seconds or a count.','Enter your best estimate as a number.','Lock it before time runs out.','Closest earns 100 in a group. Solo scores depend on accuracy.','11:55 pm to 12:10 am → 15 minutes.'],
 ['Decide if the statement is true.','Read the whole statement carefully.','Choose True or False.','Answer quickly, but don’t rush past tricky wording.','Correct answers score up to 100.','₹120 less 25% is ₹90 → True'],
 ['Decode the emoji clue.','Look at the emoji combination.','Look for an English or Hindi phrase, or a compound word.','Choose the closest matching answer.','Correct answers earn up to 100.','⏰ 🪰 → Time flies'],
 ['Estimate a hidden stopwatch.','Read the target (for example, 8 seconds).','Wait for 3–2–1 and the green GO; count silently from GO.','Tap STOP when you think the target time has elapsed.','Closer to the target earns more; either early or late costs points.','8s target → GO → count eight seconds → STOP'],
 ['Choose what others won’t pick.','Read the category and choices.','Pick the answer you think nobody else will choose.','Lock your choice.','A unique pick earns 100; matching players split 100.','2 people pick Mango → 50 each.'],
 ['Spot the matching reaction description.','Look closely at the illustrated face and clothing.','Read the four descriptions and compare their visible details.','Pick the description that uniquely matches the picture.','Correct selections score up to 100.','A person holding a long receipt → the worried bill reaction.'],
 ['Guess the Hindi movie from emojis.','Read the emojis as clues to characters, objects or plot.','Think of a Bollywood film that fits.','Select its title.','A correct, faster answer scores more.','🏏 🌾 🇬🇧 → Lagaan'],
 ['Think like a cricketer.','Read the match situation or cricket question.','Assume a standard six-legal-ball over.','Pick the correct rule, calculation or cricket term.','Correct answers earn up to 100.','Two fours and a six = 14 runs.'],
 ['Identify the Indian food.','Read the dish, ingredient or cooking clue.','Pick the dish or ingredient that matches.','Lock your choice within the time.','Correct answers earn up to 100.','Fried potato patty inside pav → Vada pav'],
 ['Recognise the Bollywood plot.','Read the brief movie description.','Think of the movie that tells that story.','Tap the film title.','Correct answers earn up to 100.','Three engineering students → 3 Idiots'],
 ['Predict the most popular pick.','Read the question and all choices.','Choose what you think most people in THIS room will pick.','Lock it; there is no fixed correct answer.','Top choices earn 100; less popular picks score proportionally.','If four pick Chai and two pick Coffee: 100 vs 50.'],
 ['Tap the numbers in order.','Find 1 on the shuffled number grid.','Tap 2, then 3, and keep going in ascending order.','Wrong taps cost points; try to finish the entire grid.','Finish the full grid for up to 100; incorrect taps reduce your score.','1 → 2 → 3 → 4…'],
 ['Catch mangoes, avoid chillies.','Tap the moving 🥭 mango tile.','A golden ✨ mango gives a bigger bonus.','Avoid 🌶️ chillies and other decoys.','Mango +10, golden +20, miss −8; reach the goal for 100.','🥭 +10 ✨ +20 🌶️ −8'],
 ['Beat the players at your table.','You are paired automatically; an odd room may have a trio.','Secretly pick Rock, Paper or Scissors.','Rock beats scissors; scissors beats paper; paper beats rock.','Win 100, draw 50, loss 0; trios average both matchups.','🪨 beats ✂️'],
 ['Solve the sum quickly.','Read the operation: addition, subtraction, multiplication or division.','Calculate the result.','Tap the correct number.','Correct answers earn up to 100; speed matters.','12 × 4 → 48'],
 ['Find the missing object.','Memorise all the objects during WATCH.','After they disappear, one object is removed.','Choose which object is missing from the new display.','A correct answer scores up to 100.','🎸 🧁 🌵 → 🎸 🌵 → 🧁'],
 ['Write the funniest reply.','Read the prompt and write a short original reply.','When voting opens, read everyone’s submitted replies.','Vote for your favourite; in rooms of 3+ you cannot vote for yourself.','Most votes earn 100; others scale by vote count.','Prompt → funny answer → anonymous vote.'],
 ['Draw, then vote.','Draw the word assigned to your table on the canvas.','Use the colours, brush, undo and eraser; submit your picture.','During voting, choose your favourite entry per table (no self-vote in rooms of 3+).','Votes determine points; the top vote count earns 100.','Word: Dancing mango → quick sketch.'],
 ['Be the last player with a chair.','While the music plays, wait as the chairs rotate.','When the music stops and SIT appears, tap one chair.','First to claim each chair advances; early taps, late claims or a taken chair eliminate you.','One fewer chair than active players each stage; last player standing earns 100.','5 players → 4 chairs → 3 chairs → 2 → 1'],
 ['Find the disguised player.','Read your private word. Most players receive one word; the undercover gets a related word.','Write a clue without revealing the word itself.','Read the clues and vote for the most suspicious player.','Catch the undercover for points; an uncaught undercover scores 100. At least three real players are required.','Words: Chai / Coffee. Clue: “Hot drink”.'],
 ['Remember the room’s details.','Study the scene during WATCH. On a grid, remember neighbours too.','The image disappears, and three detail questions follow.','Answer each question using only your memory.','Points reflect the number of details remembered correctly.','What colour was the bag?'],
 ['Recognise the same person in two poses.','Study the realistic portrait grid.','Look for two pictures of the same person with different expressions or angles.','Tap both. The second selection locks your answer.','Only a correct pair earns points; faster matches score more.','The same person smiling and winking → tap both.'],
 ['Decide whether to risk your points.','Check the topic, then bank 50 or play.','If you risk it, solve the question that appears.','Lock your answer before the timer ends.','Safe = 50; risky correct = 100; risky incorrect = 0.','Bank 50 or gamble on a puzzle.'],
 ['Think like your table.','You get a partner, or a trio if the player count is odd.','Choose what you think your tablemates will choose.','Lock your own choice without discussing it.','Matching choices earn 100; trios average both matches.','You and your partner choose the same snack.'],
 ['Put the cards in the correct order.','Read whether the question asks for chronological, ascending or another order.','Tap each card in the correct order.','Undo a selection if needed, then lock the order.','Each card in the right position contributes to your score.','7, 24, 53, 91 → smallest to largest'],
 ['Read, buzz, then answer.','Read the question in the initial reading window.','When BUZZ opens, be the first to tap it.','Only the first player to buzz gets a short window to choose the answer.','Correct answer = 100; anyone else or an incorrect answer = 0.','READ FIRST → BUZZ! → answer'],
 ['Recreate a colour-symbol sequence.','Watch the coloured symbols in order.','When the sequence disappears, tap the same symbols in the same order.','Repeats are allowed. Use Undo before locking the sequence.','Each symbol in the correct position contributes to your score.','🔴 🟦 🔴 → 🔴 🟦 🔴'],
 ['Remember it, then reverse it.','Study the sequence of coloured symbols.','When ANSWER NOW appears, begin with the last symbol you saw.','Tap in reverse order, then lock the sequence.','Each symbol in the correct reversed position contributes to your score.','🔴 🟦 🔶 → 🔶 🟦 🔴'],
 ['Unscramble the letters.','Read all the mixed-up letters.','Find the word using every letter exactly once.','Tap the matching word from the options.','Correct answers earn up to 100.','G O M A N → MANGO'],
 ['Compare two values.','Read whether you need the higher OR lower value.','Convert the units if necessary.','Choose the correct option.','Correct answers earn up to 100.','Which is longer? 60 minutes or 70 minutes → 70'],
 ['Find the choice that breaks a rule.','Read the rule carefully.','Check all four choices using the rule, rather than just looking for a different category.','Tap the one exception.','Correct answers score up to 100.','Divisible by 6 but not 4: 18, 30, 42, 24 → 24.'],
 ['Solve a quick logic puzzle.','Read the puzzle carefully.','Work out the pattern, calculation or reasoning.','Select the answer.','Correct answers earn up to 100; faster is better.','3rd from both ends → 5 people'],
 ['Travel the world through clues.','Read the city, country, landmark or geography question.','Think of the place that matches.','Tap the correct option.','Correct answers earn up to 100.','Backwaters of Alappuzha → Kerala'],
 ['Find the one false statement.','Read all three statements.','Two are true; one is false.','Tap ONLY the false statement.','Choosing the lie earns up to 100.','A stands ahead of B. “B is first” is the lie.'],
 ['One estimate. Closest to the room median wins.','Read the everyday question and the unit.','Enter your one best numerical estimate, without discussing it.','After everyone locks in, all estimates are sorted and the middle value is revealed.','Closest estimates get 100; ties share first place. At least three answers are needed.','Answers 10, 15, 20, 24 → median 17.5; 15 and 20 tie.']
]
RIOT_GUIDES.push(...RIOT_NEW_GUIDES);function useRelayGuide(){
 if(state?.q?.i===23)return !!state.q.relay
 if(state?.phase==='lobby')return !!state.settings?.liveSketch
 return role!=='solo'&&!!$('shuffleRiot')&&!!riotSettings.liveSketch
}
function guideFor(i){
 if(i===23&&useRelayGuide())return ['Draw or guess the secret word.','Everyone draws once. Use pictures only, without letters or numbers.','Guess as often as you like. Two letters appear as time runs out.','The turn ends when everyone solves or time expires.','Faster guesses earn 50–100. Artists earn 50 plus up to 50 for the share who solve, or zero if nobody does. Your turn scores are averaged.','Draw a kite → K _ T _ → Kite']
 return RIOT_GUIDES[i]||['Read the challenge.','Read the prompt.','Choose an answer.','Lock it.','Scores are shown after the game.','']}
function guideMarkup(i,{compact=false,example=true}={}){
 const g=guideFor(i);return '<div class="rules-card '+(compact?'compact-rules':'')+'"><strong class=rules-goal>'+safeText(g[0])+'</strong><ol class=rules-steps>'+g.slice(1,4).map((x,j)=>'<li><b>'+ (j+1)+'</b><span>'+safeText(x)+'</span></li>').join('')+'</ol><div class=rules-score><span>🏆</span><div><strong>How to score</strong><p>'+safeText(g[4])+'</p></div></div>'+(example&&g[5]?qualityDemo(i):'')+'</div>'
}
function guideStageCount(i){if(i===23&&useRelayGuide())return 'Everyone draws once';if(i===51)return 'One timed sprint';if(i===24)return 'Elimination stages';if(i===25)return 'Clue + vote';if(isCreativeGame(i))return 'Create + vote';return 'Multiple challenges'}
let libraryQuery='',libraryCategory='All',guideDialog=null
function gameLibrary(){
 if(role==='solo'&&state?.phase==='final')role=''
 clearInterval(beat);clearShowUI();stopInterlude();stopChairMusic();wash();document.body.removeAttribute('data-phase');document.body.style.setProperty('--a','#dcff42')
 app.innerHTML='<section class="library-page stack"><div class=library-head><div><button class="quiet library-back" onclick="landing()">← Back</button><h1>Pick your <em>games.</em></h1><p>Tap + to build a lineup, or try a game solo.</p></div><label class=duo-filter><input id=onlyTwo type=checkbox onchange="shelfDuo=this.checked;renderLibrary()"><span></span>Works for two</label></div><label class=library-search><span>⌕</span><input id=librarySearch type=search autocomplete=off placeholder="Search games or skills" aria-label="Search games" oninput="libraryQuery=this.value;renderLibrary()"></label><div id=libraryFilters class=library-filters></div><div id=shelfCount aria-live=polite></div><div id=libraryResults class=library-grid></div><div id=shelfTray hidden></div></section>'
 $('librarySearch').value=libraryQuery;renderLibrary()
}
let shelfIds=[],shelfDuo=false,shelfSelected=false
function shelfReset(){
 libraryQuery='';libraryCategory='All';shelfSelected=false;shelfDuo=false
 $('librarySearch').value='';renderLibrary()
}
function shelfToggle(i){
 if(!isPlayableGame(i)||shelfDuo&&!gameSupportsPlayers(i,2))return
 if(shelfIds.includes(i))shelfIds=shelfIds.filter(x=>x!==i)
 else shelfIds.push(i)
 if(shelfSelected){
  if(!shelfIds.length)shelfSelected=false
  renderLibrary()
 }else{
  const button=$('pick-'+i),picked=shelfIds.includes(i)
  button?.setAttribute?.('aria-pressed',String(picked))
  if(button)button.textContent=picked?'✓':'+'
  shelfTrayUpdate(shelfPicks())
 }
 $('pick-'+i)?.focus?.({preventScroll:true})
}
function shelfPicks(){return shelfIds.filter(i=>isPlayableGame(i)&&(!shelfDuo||gameSupportsPlayers(i,2)))}
function shelfHost(){
 const picks=shelfPicks()
 if(!picks.length)return
 partySetup('mix');pack='custom';lineup=picks.slice()
 if(shelfDuo){$('partyPlayerCount').value='2';riotSettings.playerCountHint='2'}
 partyRenderLineup();homeTop()
}
const covers22=new Map()
function gameCover(i){
 if(covers22.has(i))return covers22.get(i)
 const symbol=x=>gameArtText(x,{prop:true,hide:true})
 const specials={
  2:()=>'<i class=spot-demo>😃😃😄😃</i>',
  4:()=>symbol('🍓')+symbol('🍒')+symbol('🍓'),
  5:()=>'<i class=digits-demo>7 2 9 5</i>',
  19:()=>symbol('🪨')+symbol('📄')+symbol('✂️'),
  24:()=>symbol('🪑')+symbol('🪑')+symbol('🪑'),
  27:()=>pairedPortrait(0)+pairedPortrait(1),
  40:()=>'<i class=digits-demo>12 16 20</i>',
  51:()=>'<i class=pad-demo>TAP</i>'
 }
 const html='<div aria-hidden=true class="cover cover-'+i+'">'+deckArt(i)+'<div>'+(specials[i]?.()||symbol(icons[i]))+'</div></div>'
 covers22.set(i,html);return html
}
function shelfCard(i){
 const active=shelfIds.includes(i)
 return '<article class=library-game style="--game-colour:'+games[i][3]+'">'+gameCover(i)+'<button id="pick-'+i+'" class=pick-game aria-label="Select '+safeText(games[i][0])+'" aria-pressed="'+active+'" onclick="shelfToggle('+i+')">'+(active?'✓':'+')+'</button><div class=game-info><small>'+categoryOf(i)+' · '+minPlayersForGame(i)+'+ players</small><h3>'+safeText(games[i][0])+'</h3><p>'+safeText(guideFor(i)[0])+'</p></div><div class=pair><button class=quiet onclick="openGameGuide('+i+',\'library\')">How to play</button><button class=hot onclick="openGameGuide('+i+',\'practice\')">Try solo →</button></div></article>'
}
function renderLibrary(){
 if(!$('libraryResults'))return
 const cats=['All',...riotCategories.map(x=>x[0])],query=libraryQuery.trim().toLowerCase(),picks=shelfPicks()
 const bar=$('libraryFilters'),pos=bar.scrollLeft
 bar.innerHTML=cats.map(cat=>'<button class="'+(libraryCategory===cat&&!shelfSelected?'hot':'quiet')+'" aria-pressed="'+(libraryCategory===cat&&!shelfSelected)+'" onclick="libraryCategory=\''+cat+'\';shelfSelected=false;renderLibrary()">'+cat+'</button>').join('')
 bar.scrollLeft=pos
 const ids=(shelfSelected?picks:games.map((_,i)=>i)).filter(i=>isPlayableGame(i)&&(!shelfDuo||gameSupportsPlayers(i,2))&&(shelfSelected||libraryCategory==='All'||categoryOf(i)===libraryCategory)&&(!query||[games[i][0],categoryOf(i),...guideFor(i)].join(' ').toLowerCase().includes(query)))
 $('libraryResults').innerHTML=ids.length?ids.map(shelfCard).join(''):'<div class=empty-library><h3>No games found</h3><button class=quiet onclick="shelfReset()">Clear filters</button></div>'
 $('shelfCount').textContent=ids.length+' game'+(ids.length===1?'':'s')
 $('onlyTwo').checked=shelfDuo
 shelfTrayUpdate(picks)
}
function shelfTrayUpdate(picks){
 const hidden=shelfIds.length-picks.length
 $('shelfTray').innerHTML=shelfIds.length?'<button class=tray-count aria-pressed="'+shelfSelected+'" onclick="shelfSelected=!shelfSelected;libraryQuery=document.getElementById(\'librarySearch\').value=\'\';renderLibrary();homeTop()"><strong>'+(shelfSelected?'Browse all':picks.length+' selected')+'</strong><small>'+(hidden?hidden+' need 3+ players':shelfSelected?'Back to the library':'Review your picks')+'</small></button><button class=hot '+(!picks.length?'disabled':'')+' onclick="shelfHost()">Set up party →</button>':''
 $('shelfTray').hidden=!shelfIds.length
}
function closeGameGuide(){if(guideDialog){try{guideDialog.close()}catch{}guideDialog.remove();guideDialog=null}}
function startGuideSolo(i){
 if(i===52&&typeof rdCount==='function')riotSettings.depthRounds=rdCount($('rdSoloLength')?.value)
 closeGameGuide();solo(i)
}
function openGameGuide(i,context='library'){
 closeGameGuide();const g=games[i];if(!g||!isPlayableGame(i))return
 const dialog=document.createElement('dialog');guideDialog=dialog;dialog.className='game-guide-dialog';dialog.setAttribute('aria-labelledby','guideTitle')
 let active=context==='active';dialog.innerHTML='<div class=guide-modal-head><div class=guide-modal-title><span class=library-icon style="--game-colour:'+g[3]+'">'+gameArtText(icons[i],{prop:true})+'</span><div><small>'+categoryOf(i)+' · '+minPlayersForGame(i)+'+ players · '+guideStageCount(i)+'</small><h2 id=guideTitle>'+safeText(i===23&&useRelayGuide()?'Sketch Relay':g[0])+'</h2></div></div><button class=quiet aria-label="Close rules" onclick="closeGameGuide()">×</button></div>'+(active?'<p class=guide-running>⏱️ The round timer continues while rules are open.</p>':'')+guideMarkup(i)+(i===52&&['library','practice'].includes(context)&&typeof rdLengthPicker==='function'?rdLengthPicker(true):'')+(context==='practice'?'<button class=hot onclick="startGuideSolo('+i+')">Start solo practice →</button>':context==='library'?'<button class=hot onclick="startGuideSolo('+i+')">Start solo practice →</button>':'<button class=hot onclick="closeGameGuide()">Got it</button>')
 document.body.append(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();closeGameGuide()});dialog.addEventListener('click',e=>{if(e.target===dialog)closeGameGuide()})
 if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','')
}
function playRule(s){
 const i=s.q.i,c=s.q.arc?.challenge,t=c?.type,g=guideFor(i)
 if(s.q.relay)return s.q.relay.reveal?'Turn complete':s.q.relay.artist===me?'Pictures only. Your strokes go live automatically.':'Guess as often as you like. Faster solves earn more.'
 if(s.phase==='vote'||s.phase==='spy-vote')return i===25?'Read the clues, then vote for the undercover.':isDrawingGame(i)?'Pick one favourite drawing per table, then lock votes.':'Vote for the funniest reply, then lock your vote.'
 if(i===24)return 'Wait for SIT, then claim one chair. Early or taken-chair taps eliminate you.'
 if(i===25)return 'Read your private word. Write a clue without revealing it.'
 if(t==='target')return 'Count from the green GO cue. Tap STOP at the target.'
 if(t==='reaction')return 'Tap only when the button turns green and says GO.'
 if(t==='pattern')return c.reverse?'Watch, then tap the symbols in reverse.':'Watch, then recreate the sequence in order.'
 if(t==='buzzer')return 'Read first. Buzz when the button opens, then answer.'
 if(c?.reveal)return g[1]+' '+g[2]
 return g[0]
}
function inGameGuide(s){return '<div class=play-rule><span id=liveRuleText>'+safeText(playRule(s))+'</span><button class=quiet onclick="openGameGuide('+s.q.i+',\'active\')" aria-label="How to play '+safeText(s.q.title)+'">? Rules</button></div>'}
function lobbyLineup(s){
 let gamesList=s.lineupPreview||[];if(!gamesList.length)return ''
 const adjust=s.lineupAdjustment,note=adjust?.restricted?'<div class=duel-plan-note><strong>⚔️ Two-player lineup</strong>'+ (adjust.switched?'<span>Rare Dare needs 3+. Arcade duels are ready instead.</span>':adjust.replaced?'<span>Group-only games swapped for head-to-head games.</span>':'<span>All selected games work with two players.</span>')+'</div>':''
 return note+'<details class=lobby-lineup open><summary>Party lineup · '+gamesList.length+' game'+(gamesList.length===1?'':'s')+'</summary><div>'+gamesList.map((i,j)=>'<div class=lobby-game style="--ticket:'+games[i][3]+'"><b>'+ (j+1)+'</b><span>'+gameArtText(icons[i],{prop:true})+'</span><div><strong>'+safeText(i===23&&s.settings?.liveSketch?'Sketch Relay':games[i][0])+'</strong><small>'+safeText(guideFor(i)[0])+'</small></div><button class=quiet onclick="openGameGuide('+i+',\'lobby\')" aria-label="Rules for '+safeText(games[i][0])+'">Rules</button></div>').join('')+'</div></details>'
}
async function copyInvite(){let link=location.href.split(/[?#]/)[0]+'?join='+code;try{await navigator.clipboard.writeText(link);say('Invite link copied!')}catch{let e=$('invite');if(e){e.focus();e.select()}say('Select and copy the invite link. Room code: '+code)}}

/* V17: a compact, authored visual example and action identity for every game.
   The examples are fixed teaching examples, never the upcoming challenge. */
const RIOT_GAME_STUDIO=[
 ['arcade','CHASE THE TARGET','Tap only the lit tile', ['Find','⚡ · ·'],['Tap','· ⚡ ·'],['Repeat','· · ⚡']],
 ['ink','COLOUR LAB','Ignore the written word', ['Read','RED'],['Look at ink','Blue'],['Choose','BLUE ✓']],
 ['tiles','SPOT THE DIFFERENCE','Find the one different emoji', ['Scan','😃 😃 😄'],['Find','😄'],['Choose','Tile 3 ✓']],
 ['signal','REACTION TRACK','Wait for the GO signal', ['Wait','WAIT'],['Signal','GO!'],['React','TAP ✓']],
 ['count','COUNT LAB','Watch the target objects', ['Target','🍓'],['Count','🍓 🍒 🍓'],['Answer','2']],
 ['memory','MEMORY VAULT','Remember the exact sequence', ['Watch','3 7 2 9'],['Hide','• • • •'],['Enter','3729']],
 ['estimate','TIME TRIAL','Work out the time or count', ['Start','11:55 pm'],['End','12:10 am'],['Minutes','15']],
 ['fact','TRUTH CHECK','Decide whether the statement is true', ['Read','7 days in a week'],['Decide','True / False'],['Choose','TRUE ✓']],
 ['rebus','PICTURE PUZZLE','Decode the picture clues', ['Clue','⏰ 🪰'],['Think','Time + flies'],['Answer','Time flies']],
 ['stopwatch','HIDDEN STOPWATCH','Count silently from GO', ['Ready','3 · 2 · 1'],['Start','GO!'],['After 8s','STOP']],
 ['social','UNIQUE PICK','Pick what nobody else will choose', ['Room','🥭 🍎 🍌'],['Others','🥭 🥭'],['You','🍎 ✓']],
 ['portrait','REACTION STUDIO','Match the visible details', ['Observe','🤔'],['Notice','Hand on chin'],['Choose','Thinking ✓']],
 ['cinema','BOLLYWOOD PICTURE CLUE','Decode a Hindi film', ['Clue','🏏 🌾 🇬🇧'],['Think','Cricket + village'],['Film','Lagaan']],
 ['cricket','GULLY CRICKET','Solve the cricket situation', ['Need','13 runs'],['Hit','6 + 4'],['Remain','3 runs']],
 ['food','DESI FOOD QUIZ','Match the food clue', ['Clue','Potato + pav'],['Think','Street snack'],['Dish','Vada pav']],
 ['cinema','BOLLYWOOD PLOT','Identify the film', ['Clue','3 engineering students'],['Think','College story'],['Film','3 Idiots']],
 ['social','ROOM POLL','Predict the room’s popular pick', ['Pick','Chai / Coffee'],['Room result','3 vs 1'],['Winner','Chai']],
 ['arcade','NUMBER RUN','Tap in ascending order', ['Find','4 1 3 2'],['Start','1 → 2'],['Finish','3 → 4']],
 ['arcade','MANGO MAYHEM','Catch mangoes, avoid chillies', ['Catch','🥭 +10'],['Bonus','✨ +20'],['Avoid','🌶️ −8']],
 ['duel','HEAD TO HEAD','Pick secretly; reveal together', ['You','🪨'],['Rival','✂️'],['Reveal','Rock wins']],
 ['math','SPEED CALCULATOR','Solve the expression', ['Read','12 × 4'],['Calculate','12 + 12 + 12 + 12'],['Choose','48']],
 ['memory','MISSING OBJECT','Watch what disappears', ['Watch','🎸 🧁 🌵'],['After','🎸 🌵'],['Missing','🧁']],
 ['write','COMEDY MIC','Write a funny reply, then vote', ['Prompt','Why are you late?'],['Reply','My socks held a meeting'],['Vote','Funniest wins']],
 ['draw','SKETCH STUDIO','Draw your prompt, then vote', ['Prompt','Dancing mango'],['Draw','✏️ 🥭'],['Vote','Favourite sketch']],
 ['chairs','DANCE FLOOR','Wait for SIT; claim a chair', ['Music on','💃 🪑 🪑'],['Music stops','SIT!'],['Claim','🪑 ✓']],
 ['spy','SECRET WORDS','Give a clue, then find the spy', ['Private word','Chai'],['Clue','Hot drink'],['Vote','Find the spy']],
 ['memory','MEMORY ROOM','Remember details and positions', ['Study','🎧 📚 🎈'],['Hidden','• • •'],['Detail','Books in middle']],
 ['portrait','FACE MATCH','Find the same person twice', ['Scan','portraits'],['Match','portraitpair'],['Choose','Two poses ✓']],
 ['risk','RISK TABLE','Bank 50 or risk for 100', ['Safe','50 points'],['Risk','100 or 0'],['Result','Correct = 100']],
 ['duel','MIND MATCH','Think like your tablemate', ['You','🍿'],['Partner','🍿'],['Match','100 pts']],
 ['order','ORDER THE CARDS','Tap cards in the correct order', ['Mixed','24 7 53'],['First','7'],['Lock','7 → 24 → 53']],
 ['buzzer','QUIZ SHOW','Read, buzz, then answer', ['Read','12 + 8'],['Race','BUZZ!'],['Answer','20']],
 ['memory','COLOUR CODE','Repeat the sequence', ['Watch','🔴 🟦 🔴'],['Hide','• • •'],['Repeat','🔴 🟦 🔴']],
 ['memory','REVERSE RELAY','Recreate the sequence backwards', ['Watch','🔴 🟦 🔶'],['Reverse','🔶 🟦 🔴'],['Lock','🔶 🟦 🔴 ✓']],
 ['word','WORD LAB','Use every letter once', ['Scramble','G O M A N'],['Reorder','M A N G O'],['Answer','MANGO']],
 ['compare','COMPARE VALUES','Check which value the question asks for', ['Compare','60 min | 70 min'],['Higher','70 min'],['Choose','70 ✓']],
 ['logic','RULE BREAKER','Find the single exception', ['Rule','Divisible by 6, not 4'],['Choices','18 · 30 · 42 · 24'],['Exception','24']],
 ['logic','LOGIC LAB','Work out the pattern', ['Sequence','2 · 4 · 8'],['Rule','× 2'],['Next','16']],
 ['world','WORLD QUIZ','Recognise the place', ['Clue','Backwaters'],['Town','Alappuzha'],['State','Kerala']],
 ['fact','TWO TRUTHS, ONE LIE','Select only the false statement', ['Read','2 truths'],['Spot','“Sun is a planet”'],['Choose','The lie ✓']],
 ['estimate','ROOM MEDIAN','One estimate; closest to the middle wins', ['Estimates','10 · 15 · 20 · 24'],['Median','17.5'],['Closest','15 & 20']],
 ['spy','BLUFF DETECTOR','Submit a story, then guess', ['Story','Wore odd shoes'],['Guess','True / Invented'],['Reveal','Author confirms']],
 ['receipt','INDIAN CAFÉ','Work out the fictional bill', ['Menu','Chai ₹20 · Samosa ₹30'],['Order','2 chai + 1 samosa'],['Total','₹70']],
 ['social','ROOM TWIST','Check majority or minority first', ['Rule','MINORITY'],['Room','🥭 🥭 🍎'],['Unique','🍎 wins']],
 ['write','WRONG ANSWERS ONLY','Invent a silly wrong answer', ['Question','What are clouds?'],['Reply','Rejected cotton candy'],['Vote','Funniest wins']],
 ['duel','TELEPATHY','Type a matching answer', ['You','Maggi'],['Partner','Maggi'],['Match','100 pts']],
 ['social','FRIENDLY NOMINATIONS','Vote for the player who fits', ['Prompt','Who packs first?'],['Pick','A friend'],['Reveal','Room favourite']],
 ['draw','BLIND ART STUDIO','Draw without seeing your ink', ['Prompt','Mango'],['Draw blind','✏️ • •'],['Reveal','🥭']],
 ['estimate','BILL SPLIT','Enter your answer in rupees', ['Fare','₹360 ÷ 3'],['Paid','₹50 each'],['Still due','₹70 each']],
 ['spy','ANONYMOUS STORIES','Identify the author', ['Confession','I pack snacks first'],['Guess','A participant'],['Reveal','Author']],
 ['panic','FIVE SECOND PANIC','Read the rule, pick quickly', ['Rule','Reverse 042'],['Read','Right to left'],['Choose','240']],
 ['sprint','TAP SPRINT','Most taps wins',['Wait','GO!'],['Tap','+1 +1 +1'],['Win','42 taps']]
]
function qualityProfile(i){if(i===23&&useRelayGuide())return ['draw','SKETCH RELAY','Draw or guess',['Artist','Kite'],['Hint','K _ T _'],['Guess','Kite']];return RIOT_GAME_STUDIO[i]||['quiz','QUICK QUIZ','Choose one answer',['Read','Question'],['Think','Options'],['Choose','Answer']]}
function qualityArt(text,i,j){
 if(i===2)return '<div class="demo-value odd-demo">'+safeText(text)+'</div>';
 if(text==='portraits')return '<div class=demo-faces>'+[0,6,14].map(p=>pairedPortrait(p)).join('')+'</div>';
 if(text==='portraitpair')return '<div class=demo-faces>'+[0,1].map(p=>pairedPortrait(p)).join('')+'</div>';
 const special=i===1&&j===0?' demo-ink':i===3&&j===1||i===9&&j===1||i===24&&j===1||i===31&&j===1?' demo-go':i===9&&j===2?' demo-stop':''
 return '<div class="demo-value'+special+'">'+gameArtText(text,{prop:true})+'</div>'
}
function qualityDemo(i,compact=false){
 let p=qualityProfile(i);return '<section class="game-demo demo-'+p[0]+(compact?' demo-compact':'')+'" aria-label="Practice example, not scored"><div class=demo-title><strong>See how it works</strong><span>Example · not scored</span></div><div class=demo-track>'+p.slice(3).map(([label,value],j)=>'<div class=demo-frame style="--demo-delay:'+j*350+'ms"><span>'+safeText(label)+'</span>'+qualityArt(value,i,j)+'</div>').join('')+'</div></section>'
}
function qualityGameIdentity(i){const p=qualityProfile(i);return '<div class="game-identity"><span class=game-identity-icon>'+gameArtText(icons[i]||'⭐',{prop:true})+'</span><div><small>'+safeText(categoryOf(i))+'</small><strong>'+safeText(games[i]?.[0]||'Party game')+'</strong></div><span class=game-identity-action>'+safeText(p[2])+'</span></div>'}
function qualityStateTheme(s){let p=qualityProfile(s.q?.i);document.body.dataset.game=s.q?.i??'';document.body.dataset.gameTheme=p[0]}
function qualityGameHud(s){
 const g=s.q,challenge=g.arc,chair=g.chair,watch=s.phase==='vote'||s.phase==='spy-vote',current=chair?.stage||challenge?.stage,total=chair?null:challenge?.total
 let gameLabel='Game '+s.round+' / '+s.n,stageLabel=watch?'VOTE':current?'Challenge '+current+(total?' / '+total:''):(s.phase==='play'?'LIVE':'VOTE')
 if(chair)stageLabel='Stage '+chair.stage
 if(challenge?.fastView)stageLabel=challenge.fastView.spectator?'LIVE':challenge.fastView.finished?'COMPLETE':'Question '+current+' / '+total
 const dots=current&&total>1&&total<=12?'<span class=stage-dots aria-hidden=true>'+Array.from({length:total},(_,i)=>'<i class="'+(i+1<current||challenge?.fastView?.finished?'past':i+1===current?'now':'')+'"></i>').join('')+'</span>':''
 return '<div class=game-hud><div class=game-hud-top><span class=game-hud-game>'+safeText(gameLabel)+'</span><span class=game-hud-stage>'+safeText(stageLabel)+dots+'</span><span class=game-hud-clock id=clock aria-label="Game timer"></span></div><div class=game-progress><i style="width:'+Math.max(0,Math.min(100,100*(s.round-1)/Math.max(1,s.n)))+'%"></i></div><div class="bar game-clock-bar" id=bar '+(chair?'hidden':'')+'></div></div>'
}
function qualityGameStatus(s){
 if(s.q?.relay)return s.q.relay.reveal?'':'One turn per player · scores averaged'
 const active=s.players.filter(p=>p.online!==false),done=active.filter(p=>s.done.includes(p.name)).length
 return done+' / '+active.length+(s.q?.arc?.fastView?' finished this game':' locked in')
}
function qualityCue(t,c,m,elapsedMs){
 if(t==='target')return 'Count silently from GO. Tap STOP at the target.'
 if(t==='reaction')return elapsedMs>=c.wait?'GO! Tap now.':'Wait for GREEN. Do not tap on yellow.'
 if(t==='buzzer')return elapsedMs<c.buzzReadMs?'Read the question first.':'Buzz when the button opens; the first player answers.'
 if(c.reveal&&!m.revealed)return t==='count'?'Count only the matching picture.':t==='pattern'&&c.reverse?'Remember the sequence. You will enter it backwards.':'Watch carefully. The answer area will appear next.'
 if(c.reveal&&m.revealed)return t==='missing'?'Pick the object that disappeared.':t==='scene'?'Answer using what you remember.':t==='pattern'?(c.reverse?'Recreate the sequence backwards.':'Recreate the sequence in the same order.'):t==='count'?'Enter how many matching pictures you counted.':'Enter the exact sequence you remember.'
 return null
}
function qualitySyncCue(c,m,time){let e=$('liveRuleText'),copy=qualityCue(c.type,c,m,time);if(e&&copy)setRoomText(e,copy)}
function qualityOptionClass(i,c){let t=c.type,theme=qualityProfile(i)[0];return ' studio-options studio-'+theme+(i===7||i===41&&t==='story-guess'?' studio-binary':'')+(i===35?' studio-compare':'')+(t==='duel'?' studio-duel':'')+(t==='crowd'||t==='rare'||t==='mind'?' studio-polls':'')+(i===34?' studio-words':'')+(t==='scene'?' studio-detail':'')}
function qualityQuestion(c,i){
 if(i===8&&c.tiles)return '<small class="mini-note">Read the pictures together</small><div class="rebus-strip">'+c.tiles.map(x=>'<span>'+gameArtText(x)+'</span>').join('')+'</div>' 
 if(i===42&&c.menu)return '<h2 class=mini-question>What is the total for this order?</h2>'+qualityReceipt(c)
 if(i===43){let v=c.type==='rare'?'MINORITY':'MAJORITY';return '<div class="crowd-rule '+(c.type==='rare'?'minority':'majority')+'"><strong>'+v+'</strong><span>'+(c.type==='rare'?'Choose what nobody else will pick.':'Choose what most people will pick.')+'</span></div><h2 class=mini-question>'+gameArtText(c.prompt.replace(/^(MAJORITY|MINORITY) · /,''))+'</h2>'}
 if(i===34&&c.prompt.startsWith('Unscramble: '))return '<h2 class=mini-question>Unscramble the word</h2><div class=letter-tray>'+c.prompt.slice(12).trim().split(/\s+/).map(x=>'<b>'+safeText(x)+'</b>').join('')+'</div>'
 if(i===20)return '<div class=math-board><h2 class=mini-question>'+safeText(c.prompt)+'</h2></div>'
 if(i===35&&c.options?.length===2)return '<h2 class=mini-question>'+gameArtText(c.prompt)+'</h2><div class=compare-divider><span>Pick one value</span></div>'
 return '<h2 class="mini-question">'+gameArtText(c.prompt,{prop:c.type==='mango'||c.type==='tap'})+'</h2>'
}
function qualityReceipt(c){
 return '<div class=menu-receipt><div class=receipt-heading><strong>ROOMRIOT CAFÉ</strong><span>Fictional prices · no extra charges</span></div><div class=receipt-cols><span>Item</span><span>Qty</span><span>Each</span></div>'+c.menu.map(x=>'<div class=receipt-line><span>'+safeText(x.name)+'</span><b>×'+x.qty+'</b><strong>₹'+x.price+'</strong></div>').join('')+'<div class=receipt-total><strong>Total</strong><b>₹ ?</b></div></div>'
}
function qualityBreakDuration(c){
 if(!c)return 1500
 if(c.freeThought)return 2600
 if(['meter','rare','crowd','mind','duel','story-guess'].includes(c.type))return 2000
 if(['target','reaction','buzzer'].includes(c.type))return 1100
 return 1300
}
function qualityBreakOutcome(own,c){
 if(!own)return {label:'Room results',tone:'neutral'}
 if(own.eligible===false)return {label:c.type==='meter'?'Not enough estimates':'Your story · not scored',tone:'neutral'}
 if(!own.attempt)return {label:own.label.startsWith('No answer')?'Time expired':'Not scored',tone:'neutral'}
 if(c.type==='odd')return own.correct?{label:own.points>=90?'Eagle eyes!':'Spotted it!',tone:'win'}:{label:'The grid got you!',tone:'miss'}
 if(own.points===100)return {label:'Perfect!',tone:'win'}
 if(own.points>=75)return {label:'Great round!',tone:'win'}
 if(own.points>0)return {label:'Points on the board',tone:'partial'}
 return {label:c.type==='reaction'&&own.label==='Too early'?'Too early!':'Next chance is coming',tone:'miss'}
}
function qualityBreakClock(s){const started=performance.now()-(s.elapsed||0),duration=s.q.arc.breakMs||qualityBreakDuration(s.q.arc.challenge);function draw(){let e=$('miniBreakClock');if(e)setRoomText(e,Math.max(0,Math.ceil((duration-(performance.now()-started))/1000))||'Starting…')}draw();beat=setInterval(draw,200)}

/* Feedback is local; no extra realtime messages on each touch. */
function qualityPadFeedback(j,good){
 const b=$('miniPads')?.children?.[j];if(!b||!b.animate)return
 if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches)return
 b.animate(good?[{filter:'brightness(1.55)',transform:'scale(.88)'},{filter:'brightness(1)',transform:'scale(1)'}]:[{backgroundColor:'#ff536780',transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:good?170:190,easing:'ease-out'})
}
/* The host remains authoritative. Waiting feedback never creates a second
   answer or reveals a hidden target clock. */
let qualityWaitBeat=null,qualityWaitId=null,qualityWaitMode=''
function stopQualityWaiting(){clearInterval(qualityWaitBeat);qualityWaitBeat=null;qualityWaitId=null;qualityWaitMode=''}
function qualityWaitMarkup(mode){
 const title=mode==='confirmed'?'Locked in!':mode==='expired'?'Time is up':'Sending answer…';
 const copy=mode==='confirmed'?'Your answer reached the host.':mode==='expired'?'Waiting for the host to reveal this challenge.':'Checking that your answer reached the host.';
 return '<div class="answer-receipt studio-receipt state-'+mode+'" role=status><div class=receipt-symbol aria-hidden=true>'+(mode==='confirmed'?'✓':mode==='expired'?'⌛':'⋯')+'</div><h2>'+title+'</h2><p>'+copy+'</p><div class=wait-progress><i id=waitingFill></i></div><strong id=waitingPlayers>Checking room…</strong><div id=waitingClock class=waiting-clock></div></div>'+waitPanel(state)
}
function updateQualityWaiting(s){
 if(!s||qualityWaitId!==s.id||!$('waitingPlayers'))return
 const active=s.players.filter(p=>p.online!==false),done=active.filter(p=>s.done.includes(p.name)).length,bar=$('waitingFill');
 setRoomText($('waitingPlayers'),done+' / '+active.length+' players locked in')
 if(bar&&bar.style)bar.style.width=Math.round(100*done/Math.max(1,active.length))+'%'
 const t=s.q?.arc?.challenge?.type,hidden=['target','reaction'].includes(t)||s.q?.i===24,remaining=Math.max(0,Math.ceil((s.q.sec*1000-elapsed())/1000))
 if(!hidden&&$('clock'))setRoomText($('clock'),remaining+'s');if(!hidden&&$('bar')?.style)$('bar').style.transform='scaleX('+Math.max(0,Math.min(1,(s.q.sec*1000-elapsed())/Math.max(1,s.q.sec*1000)))+')';
 if(qualityWaitMode==='sending'&&remaining===0)setRoomText($('waitingClock'),'Checking with the host…')
 else if(remaining===0)setRoomText($('waitingClock'),'Waiting for the reveal…')
 else if(hidden)setRoomText($('waitingClock'),'Next: challenge results')
 else setRoomText($('waitingClock'),remaining+'s maximum until the challenge closes')
}
function startQualityWaiting(s,mode){
 if(!s)return
 stopQualityWaiting();qualityWaitId=s.id;qualityWaitMode=mode;updateQualityWaiting(s);qualityWaitBeat=setInterval(()=>{if(state?.id!==qualityWaitId||!['play','vote','spy-vote'].includes(state.phase)||!$('waitingPlayers'))return stopQualityWaiting();updateQualityWaiting(state)},250)
}

// Fixed atlas positions keep the artwork stable when a game is retired.
const deckOrder=[0,1,2,3,4,5,6,7,8,9,10,12,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51]
const deckLoads=new Map()
function deckArt(i){
 const n=deckOrder.indexOf(i)
 if(n<0)return ''
 const sheet=1+Math.floor(n/24),x=20*(n%6),y=Math.floor((n%24)/6)*100/3
 if(typeof Image!=='undefined'&&!deckLoads.has(sheet)){
  const img=new Image()
  deckLoads.set(sheet,img)
  img.onload=()=>document.body.classList.add('deck-loaded-'+sheet)
  img.onerror=()=>deckLoads.delete(sheet)
  img.src='riot-assets/deck-'+sheet+'.webp'
 }
 return '<span aria-hidden=true class="deck-toy sheet-'+sheet+'" style="background-position:'+x+'% '+y+'%"></span>'
}
function introStyle(i){
 const styles=['launch','spin','bounce','zoom']
 if([0,3,17,18,31,50,51].includes(i))return 'launch'
 if([9,24,30,32,33,38].includes(i))return 'spin'
 if([2,8,25,26,27,36,41].includes(i))return 'zoom'
 return styles[i%4]||'bounce'
}
