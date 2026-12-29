/* RoomRiot: one canonical plain-language guide for each game. */
const RIOT_GUIDES=[
 ['Chase the lightning.','Tap only the glowing ⚡ tile.','The tile moves after every tap; keep finding it quickly.','Misses break your combo.','Reach the goal for 100 points; combos help you get there.','⚡ → tap → ⚡'],
 ['Read the ink, not the word.','Look at the colour of the big word.','Ignore what the word actually says.','Tap the matching colour before time ends.','Correct answers earn up to 100; faster is better.','If “RED” is blue, choose Blue.'],
 ['Spot the different picture.','Scan the grid of similar objects.','Find the one picture that looks different or faces the opposite way.','Tap that tile once.','Correct, faster finds score more.','Red apples and one green apple → tap the green apple.'],
 ['Be the quickest on green.','Wait while the button says WAIT or NOT YET.','Start only when it turns green and says GO.','Tap immediately after GO.','Fast reaction earns more; an early tap earns zero.','🔴 WAIT → 🟡 NOT YET → 🟢 GO'],
 ['Count the target picture.','Look at the object to count before scanning the grid.','Count only matching pictures during WATCH.','When ANSWER NOW appears, type the total.','An exact answer scores up to 100.','Two cherries among other fruit → enter 2.'],
 ['Remember the sequence.','Memorise the digits or letters during WATCH.','The sequence disappears before you answer.','Type every character in the original order, without spaces.','An exact sequence scores up to 100.','3 7 2 9 → type 3729'],
 ['Make the closest numerical guess.','Read the question and note its units.','Enter your best estimate as a number.','Lock it before time runs out.','The closest guess earns 100; other guesses score by accuracy.','Guess 58 when the answer is 60.'],
 ['Decide if the statement is true.','Read the whole statement carefully.','Choose True or False.','Answer quickly, but don’t rush past tricky wording.','Correct answers score up to 100.','A week has seven days → True'],
 ['Decode the emoji clue.','Look at the emoji combination.','Think of the familiar phrase represented by it.','Choose the closest matching answer.','Correct answers earn up to 100.','⏰ 🪰 → Time flies'],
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
 ['Remember the room’s details.','Study the illustrated scene or object board during WATCH.','The image disappears, and three detail questions follow.','Answer each question using only your memory.','Points reflect the number of details remembered correctly.','What colour was the bag?'],
 ['Recognise the same person in two poses.','Study the realistic portrait grid.','Look for two pictures of the same person with different expressions or angles.','Tap both. The second selection locks your answer.','Only a correct pair earns points; faster matches score more.','The same person smiling and winking → tap both.'],
 ['Decide whether to risk your points.','Choose guaranteed points or take the risk.','If you risk it, solve the question that appears.','Lock your answer before the timer ends.','Safe = 50; risky correct = 100; risky incorrect = 0.','Bank 50 or gamble on a puzzle.'],
 ['Think like your table.','You get a partner, or a trio if the player count is odd.','Choose what you think your tablemates will choose.','Lock your own choice without discussing it.','Matching choices earn 100; trios average both matches.','You and your partner choose the same snack.'],
 ['Put the cards in the correct order.','Read whether the question asks for chronological, ascending or another order.','Tap each card in the correct order.','Undo a selection if needed, then lock the order.','Each card in the right position contributes to your score.','7, 24, 53, 91 → smallest to largest'],
 ['Read, buzz, then answer.','Read the question in the initial reading window.','When BUZZ opens, be the first to tap it.','Only the first player to buzz gets a short window to choose the answer.','Correct answer = 100; anyone else or an incorrect answer = 0.','READ FIRST → BUZZ! → answer'],
 ['Recreate a colour-symbol sequence.','Watch the coloured symbols in order.','When the sequence disappears, tap the same symbols in the same order.','Repeats are allowed. Use Undo before locking the sequence.','Each symbol in the correct position contributes to your score.','🔴 🟦 🔴 → 🔴 🟦 🔴'],
 ['Remember it, then reverse it.','Study the sequence of coloured symbols.','When ANSWER NOW appears, begin with the last symbol you saw.','Tap in reverse order, then lock the sequence.','Each symbol in the correct reversed position contributes to your score.','🔴 🟦 🔶 → 🔶 🟦 🔴'],
 ['Unscramble the letters.','Read all the mixed-up letters.','Find the word using every letter exactly once.','Tap the matching word from the options.','Correct answers earn up to 100.','G O M A N → MANGO'],
 ['Compare two values.','Read whether you need the higher OR lower value.','Convert the units if necessary.','Choose the correct option.','Correct answers earn up to 100.','Which is longer? 60 minutes or 70 minutes → 70'],
 ['Find the choice that breaks a rule.','Read the rule carefully.','Check all four choices using the rule, rather than just looking for a different category.','Tap the one exception.','Correct answers score up to 100.','Divisible by 6 but not 4: 18, 30, 42, 24 → 24.'],
 ['Solve a quick logic puzzle.','Read the puzzle carefully.','Work out the pattern, calculation or reasoning.','Select the answer.','Correct answers earn up to 100; faster is better.','2, 4, 6, ? → 8'],
 ['Travel the world through clues.','Read the city, country, landmark or geography question.','Think of the place that matches.','Tap the correct option.','Correct answers earn up to 100.','Eiffel Tower → France'],
 ['Find the one false statement.','Read all three statements.','Two are true; one is false.','Tap ONLY the false statement.','Choosing the lie earns up to 100.','The Sun is a planet → false.'],
 ['One estimate. Closest to the room median wins.','Read the everyday question and the unit.','Enter your one best numerical estimate, without discussing it.','After everyone locks in, all estimates are sorted and the middle value is revealed.','Closest estimates get 100; ties share first place. At least three answers are needed.','Answers 10, 15, 20, 24 → median 17.5; 15 and 20 tie.']
]
RIOT_GUIDES.push(...RIOT_NEW_GUIDES);function guideFor(i){return RIOT_GUIDES[i]||['Read the challenge.','Read the prompt.','Choose an answer.','Lock it.','Scores are shown after the game.','']}
function guideMarkup(i,{compact=false,example=true}={}){
 const g=guideFor(i);return '<div class="rules-card '+(compact?'compact-rules':'')+'"><strong class=rules-goal>'+safeText(g[0])+'</strong><ol class=rules-steps>'+g.slice(1,4).map((x,j)=>'<li><b>'+ (j+1)+'</b><span>'+safeText(x)+'</span></li>').join('')+'</ol><div class=rules-score><span>🏆</span><div><strong>How to score</strong><p>'+safeText(g[4])+'</p></div></div>'+(example&&g[5]?'<div class=rules-example><strong>Example</strong><span>'+safeText(g[5])+'</span></div>':'')+'</div>'
}
function guideStageCount(i){if(i===24)return 'Elimination stages';if(i===25)return 'Clue + vote';if(isCreativeGame(i))return 'Create + vote';return 'Multiple challenges'}
let libraryQuery='',libraryCategory='All',guideDialog=null
function gameLibrary(){
 if(role==='solo'&&state?.phase==='final')role=''
 clearInterval(beat);clearShowUI();stopInterlude();stopChairMusic();wash();document.body.removeAttribute('data-phase');document.body.style.setProperty('--a','#dcff42')
 app.innerHTML='<section class="library-page stack"><div class=library-head><div><button class="quiet library-back" onclick="landing()">← Back</button><h1>Game library</h1><p>Explore every game, read the rules and try a solo round before hosting.</p></div><div class=library-count><b>'+arcade.length+'</b><span>arcade games</span></div></div><label class=library-search><span>⌕</span><input id=librarySearch type=search autocomplete=off placeholder="Search games or skills" aria-label="Search games" oninput="libraryQuery=this.value;renderLibrary()"></label><div id=libraryFilters class=library-filters></div><div id=libraryResults class=library-grid></div></section>'
 $('librarySearch').value=libraryQuery;renderLibrary()
}
function renderLibrary(){
 if(!$('libraryResults'))return
 const cats=['All',...riotCategories.map(x=>x[0])],query=libraryQuery.trim().toLowerCase()
 $('libraryFilters').innerHTML=cats.map(cat=>'<button class="'+(libraryCategory===cat?'hot':'quiet')+'" aria-pressed="'+(libraryCategory===cat)+'" onclick="libraryCategory=\''+cat+'\';renderLibrary()">'+cat+'</button>').join('')
 const ids=games.map((_,i)=>i).filter(i=>(libraryCategory==='All'||categoryOf(i)===libraryCategory)&&(!query||[games[i][0],categoryOf(i),...guideFor(i)].join(' ').toLowerCase().includes(query)))
 $('libraryResults').innerHTML=ids.length?ids.map(i=>'<article class=library-game style="--game-colour:'+games[i][3]+'"><div class=library-card-head><span class=library-icon>'+icons[i]+'</span><div><small>'+categoryOf(i)+' · '+minPlayersForGame(i)+'+ players · '+guideStageCount(i)+'</small><h3>'+safeText(games[i][0])+'</h3></div></div><p>'+safeText(guideFor(i)[0])+'</p><div class=pair><button class=quiet onclick="openGameGuide('+i+',\'library\')">How to play</button><button class=hot onclick="openGameGuide('+i+',\'practice\')">Try solo →</button></div></article>').join(''):'<p class=empty-library>No matching games. Try another search.</p>'
}
function closeGameGuide(){if(guideDialog){try{guideDialog.close()}catch{}guideDialog.remove();guideDialog=null}}
function openGameGuide(i,context='library'){
 closeGameGuide();const g=games[i];if(!g)return
 const dialog=document.createElement('dialog');guideDialog=dialog;dialog.className='game-guide-dialog';dialog.setAttribute('aria-labelledby','guideTitle')
 let active=context==='active';dialog.innerHTML='<div class=guide-modal-head><div class=guide-modal-title><span class=library-icon style="--game-colour:'+g[3]+'">'+icons[i]+'</span><div><small>'+categoryOf(i)+' · '+minPlayersForGame(i)+'+ players · '+guideStageCount(i)+'</small><h2 id=guideTitle>'+safeText(g[0])+'</h2></div></div><button class=quiet aria-label="Close rules" onclick="closeGameGuide()">×</button></div>'+(active?'<p class=guide-running>⏱️ The round timer continues while rules are open.</p>':'')+guideMarkup(i)+(context==='practice'?'<button class=hot onclick="closeGameGuide();solo('+i+')">Start solo practice →</button>':context==='library'?'<button class=hot onclick="closeGameGuide();openGameGuide('+i+',\'practice\')">Try this game →</button>':'<button class=hot onclick="closeGameGuide()">Got it</button>')
 document.body.append(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();closeGameGuide()});dialog.addEventListener('click',e=>{if(e.target===dialog)closeGameGuide()})
 if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','')
}
function playRule(s){
 const i=s.q.i,c=s.q.arc?.challenge,t=c?.type,g=guideFor(i)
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
function inGameGuide(s){return '<div class=play-rule><span>'+safeText(playRule(s))+'</span><button class=quiet onclick="openGameGuide('+s.q.i+',\'active\')" aria-label="How to play '+safeText(s.q.title)+'">? Rules</button></div>'}
function lobbyLineup(s){
 let gamesList=s.lineupPreview||[];if(!gamesList.length)return ''
 const adjust=s.lineupAdjustment,note=adjust?.restricted?'<div class=duel-plan-note><strong>⚔️ Two-player lineup</strong>'+ (adjust.switched?'<span>Rare Dare needs 3+. Arcade duels are ready instead.</span>':adjust.replaced?'<span>Group-only games swapped for head-to-head games.</span>':'<span>All selected games work with two players.</span>')+'</div>':''
 return note+'<details class=lobby-lineup'+(role==='host'?' open':'')+'><summary>Party lineup · '+gamesList.length+' game'+(gamesList.length===1?'':'s')+'</summary><div>'+gamesList.map((i,j)=>'<div class=lobby-game><b>'+ (j+1)+'</b><span>'+icons[i]+'</span><div><strong>'+safeText(games[i][0])+'</strong><small>'+safeText(guideFor(i)[0])+'</small></div><button class=quiet onclick="openGameGuide('+i+',\'lobby\')" aria-label="Rules for '+safeText(games[i][0])+'">Rules</button></div>').join('')+'</div></details>'
}
async function copyInvite(){let link=location.href.split(/[?#]/)[0]+'?join='+code;try{await navigator.clipboard.writeText(link);say('Invite link copied!')}catch{let e=$('invite');if(e){e.focus();e.select()}say('Select and copy the invite link. Room code: '+code)}}
