/* V14: original party experiences, optional chaos rules, finale and recovery. */
const RIOT_NEW_GAMES=[
 ['Detect the Liar','Tell a harmless true or invented story. Guess whether a player is bluffing.',20,'#ffbb72','🕶️'],
 ['Kitne Ka Hai?','Estimate the total from a fictional Indian menu or price board.',12,'#f6d56a','💸'],
 ['Majority vs Minority','Each challenge tells you whether to join the majority or stand alone.',13,'#bc94ff','⚖️'],
 ['Wrong Answers Only','Give the funniest intentionally wrong answer, then vote anonymously.',25,'#ff80bc','🤪'],
 ['Telepathy','Type the same word as your partner. No choices, no talking.',18,'#8ce5ff','🔮'],
 ['Blame Game','Vote for the player who best fits a playful scenario. No right answer!',14,'#ffadce','👉'],
 ['Blind Drawing','Draw without seeing the ink. Reveal the pictures only when voting starts.',35,'#64f3cf','🙈'],
 ['Closest Wins','Split bills and spot deals. Enter your best guess in rupees.',12,'#ffd454','🎯'],
 ['Who Said That?','Submit a harmless confession anonymously, then identify its author.',20,'#c7a7ff','🗣️'],
 ['Five Second Panic','Race through codes, words and quick calculations. Five seconds per rule.',5,'#ff995f','⏱️'],
 ['Tap Sprint','Tap the button as fast as you can until time runs out. Most taps wins.',6,'#caff60','🔥']
]
const RIOT_NEW_GUIDES=[
 ['Spot the bluff.','Write a short story and mark whether it is true or invented.','Read a selected player’s story; decide true or invented.','The author reveals the answer after voting.','Correct guesses score 100; the author is not scored on their own story.','“I once wore two different shoes” → True or Invented.'],
 ['Work out the fictional bill.','Read the displayed menu and quantities.','Enter the total rupees, excluding any unstated charges.','Closest estimate wins; exact is best.','Closest earns 100 in a group. Solo scores depend on accuracy.','2 chai at ₹20 and a samosa at ₹30 = ₹70.'],
 ['Follow the crowd—or escape it.','Check the rule at the top: MAJORITY or MINORITY.','Pick one of the choices without discussing.','See what the room chose.','Majority: most popular scores 100. Minority: unique answer scores 100.','Two people pick Chai during MINORITY → 50 each.'],
 ['Invent the funniest wrong answer.','Read the question.','Type a clearly silly, deliberately wrong answer.','Vote anonymously for the funniest entry, not your own.','The top vote count earns 100; others scale by votes.','What is a cloud made of? → Rejected cotton candy.'],
 ['Type the same answer.','Read the prompt and check your partner.','Type a short answer without talking. Spaces, case and common variants like chai and tea are accepted.','Answers appear together when the timer ends or everyone locks in.','Matches earn 75–100 based on speed. Trios average both matches. A miss earns zero.','Vada pav + wadapav → Match'], 
 ['Choose who fits the situation.','Read the friendly scenario.','Pick a real participant, including yourself if appropriate.','Reveal the anonymous room vote.','Matching the most popular nomination earns 100; others earn proportionally.','Who would pack for Goa two weeks early?'],
 ['Draw without seeing your ink.','Read your drawing prompt.','Draw on a covered canvas; your strokes are saved but hidden.','Vote for your favourite revealed drawing.','Votes determine points; the top vote count earns 100.','Draw a dancing mango… then see the masterpiece!'],
 ['Find the real cost.','Check the discount, extras or split.','Estimate or calculate the number.','Enter your best whole-number guess.','Closest earns 100 in a group. Solo scores depend on accuracy.','₹360 split three ways, ₹50 already paid → ₹70 due.'],
 ['Identify the anonymous author.','Write a harmless answer to the prompt, without naming yourself.','Read an anonymous selected response.','Guess who submitted it.','Correct guesses earn 100; authors are not scored on their own response.','“I always pack snacks first” → choose a player.'],
 ['Beat the five-second clock.','Read one short playful rule.','Choose the only matching option.','Lock before five seconds expire.','Correct choices earn up to 100; speed matters.','Reverse 042 → 240.'],
 ['Rack up the most taps.','Wait for GO before touching the button.','Tap repeatedly with one finger. Holding does not count.','Your total locks automatically when time runs out.','The leader earns 100 points. Everyone else scores in proportion to the top count.','If the best score is 40 taps, 30 taps earns 75 points.']
]
const RIOT_NAMES_PROMPTS={
 common:['Who would turn a five-minute story into a TED Talk?','Who would arrive at the wrong restaurant with full confidence?','Who is most likely to start dancing before the music?','Who would become the unofficial snack manager?','Who would lose a phone while holding it?','Who would plan a trip using a spreadsheet?','Who is most likely to laugh before finishing a joke?','Who would say “one last game” five times?','Who would make the best dramatic award speech?','Who would ask for a discount on a free sample?','Who would order dessert before the main course?','Who would accidentally join the wrong group photo?','Who would turn a small competition into the Olympics?','Who would pack three outfits for a one-day trip?','Who would adopt the party mascot?','Who is most likely to remember everybody’s birthday?','Who would send the longest voice note about dinner?','Who would be the fastest at organising an impromptu party?'],
 friends:['Who would cancel a Goa plan at the last minute?','Who would send a meme instead of replying properly?','Who would insist they know a shortcut and get lost?','Who would volunteer everyone else for karaoke?','Who would show up with snacks but no invitation?','Who would start a debate over the bill?'],
 family:['Who would insist everyone has one more helping?','Who would be the first to take a family photo?','Who would keep a secret snack stash?','Who would bring enough food for twice the guests?','Who would be the most patient game referee?','Who would organise the entire family picnic?'],
 cousins:['Who would start a wedding dance practice at midnight?','Who would take one hundred pictures before choosing one?','Who would sneak the last gulab jamun?','Who would launch a family antakshari competition?','Who would wear sunglasses indoors for the group photo?','Who would turn a family gathering into a mini tournament?']
}
const RIOT_STORIES=['A silly thing I once forgot to pack','A funny moment on a trip','My most unexpected food combination','A harmless childhood misunderstanding','A time I accidentally made everyone laugh','Something unusual I have tried','My strangest group-chat moment','My funniest harmless shopping mistake','An unexpected talent I have','A goofy excuse I once used for being late','My funniest kitchen mishap','A small thing I used to believe as a child','What I would do first on a surprise holiday','A harmless habit my friends might recognise','A funny thing that happened at a family function']
const RIOT_WRONG=['Why do auto rickshaws have three wheels?','What is the real purpose of a wedding buffet?','Why do people say “just five minutes”?','What is the Moon made of?','Why does the group chat never agree on a plan?','What is the purpose of a TV remote?','Why are there speed bumps?','Why does a phone need charging?','What is the secret ingredient in chai?','Why do pigeons walk like that?','What is an elevator actually thinking?','Why do people take holiday selfies?','What happens inside a washing machine?','Why do alarms ring in the morning?','What is a samosa’s greatest ambition?','What do traffic signals do after midnight?','Why are movie tickets rectangular?','What is the actual job of a suitcase?','Why is a cricket ball round?','What is a group project?','What is the first rule of a dance competition?','Why do we wear shoes?','What is the real reason people go to the gym?','Why do people check a menu before ordering?']
const RIOT_PANIC=lines(`
Which cannot be served in a teacup?|Umbrella|Chai|Coffee|Hot chocolate
Which one is NOT something you wear?|Sofa|Socks|Shirt|Shoes
Which would you NEVER find on a standard chessboard?|Joker card|King|Bishop|Knight
Which is NOT a month?|Saturday|June|March|August
Which has no wheels?|Pillow|Bus|Scooter|Bicycle
Which is NOT a musical instrument?|Samosa|Tabla|Flute|Guitar
Which of these can normally be folded by hand without tools?|Napkin|Brick|Glass marble|Steel rod
Which does not belong in a fruit bowl?|Remote control|Mango|Apple|Banana
Which is not a colour?|Sandwich|Purple|Blue|Green
Which can normally fly?|Pigeon|Elephant|Penguin|Crocodile
Which item has a screen?|Phone|Fork|Shoe|Pillow
Which is normally eaten with a spoon?|Kheer|Umbrella|Wallet|Headphones
Which would you use to unlock a door?|Key|Banana|Scarf|Plate
Which is NOT a sport?|Popcorn|Badminton|Tennis|Cricket
Which is usually topped with birthday candles?|Cake|Speed breaker|Passport control|Office printer
Which is a shape?|Triangle|January|Chutney|Guitar
Which item is designed to tell time?|Clock|Cushion|Kettle|Toaster
Which can you inflate?|Balloon|Pencil|Spoon|Book
Which is NOT a vegetable?|Chocolate|Carrot|Peas|Potato
Which has pages?|Notebook|Pani puri|Chair|Football
Which would you take in the rain?|Umbrella|TV remote|Dining table|Cake tin
Which is NOT part of a face?|Elbow|Nose|Eye|Mouth
Which has a handle and holds liquid?|Mug|Pillow|Sock|Coin
Which dessert is normally served frozen?|Ice cream|Chai|Toast|Samosa
`)
const RIOT_PRICE_MENUS=[
 [['Cutting chai',17],['Bun maska',48],['Khari',23],['Poha',42]],
 [['Kathi roll',97],['Chaap',125],['Chaas',32],['Kulfi',58]],
 [['Misal pav',89],['Extra pav',12],['Kanda bhaji',46],['Sol kadhi',39]],
 [['Momos',78],['Chow mein',119],['Lime soda',49],['Corn chaat',67]],
 [['Jalebi',64],['Fafda',82],['Khandvi',73],['Masala chaas',29]],
 [['Chai',20],['Samosa',35],['Vada pav',25],['Cold coffee',90]],
 [['Pani puri plate',40],['Sev puri plate',60],['Dabeli',30],['Nimbu pani',25]],
 [['Dosa',110],['Idli plate',70],['Filter coffee',45],['Upma',55]],
 [['Movie ticket',250],['Popcorn',140],['Juice',65],['Nachos',120]],
 [['Mango lassi',85],['Pav bhaji',130],['Gulab jamun',40],['Bhel',55]]
]
function newMini(i,stage,diff){
 if(i===41||i===49)return {type:i===41?'liar-entry':'confess',prompt:uniquePrompt('room-story',RIOT_STORIES),sec:20}
 if(i===42){let level=Math.min(2,diff+Math.floor((stage-1)/2)),menu=shuffle(uniquePrompt("counter",RIOT_PRICE_MENUS)).slice(0,level===2?3:2).map(([name,price])=>({name,price,qty:1+Math.floor(Math.random()*(level===0?3:5))})),key=menu.reduce((n,x)=>n+x.qty*x.price,0);return {type:'near',prompt:'Fictional café: '+menu.map(x=>x.qty+' × '+x.name+' at ₹'+x.price+' each').join(', ')+'. What is the total in rupees?',menu,key,explain:menu.map(x=>x.qty+' × ₹'+x.price).join(' + ')+' = ₹'+key,sec:level===2?18:14}}

 if(i===43){let minority=stage%2===0,row=minority?funPrompt('twistRare','rare',[...rare,...riotRare]):funPrompt('twistCrowd','vote',riotBank(16));return {type:minority?'rare':'crowd',prompt:(minority?'MINORITY · ':'MAJORITY · ')+row[0],options:shuffle(row.slice(1)),sec:14}}
 if(i===45)return {type:'mind',freeThought:true,prompt:uniquePrompt('thought',firstThought)[0],sec:18}
 if(i===46){let vibe=selectedFunVibe(),pool=[...RIOT_NAMES_PROMPTS.common,...(vibe==='mixed'?Object.keys(RIOT_NAMES_PROMPTS).filter(k=>k!=='common').flatMap(k=>RIOT_NAMES_PROMPTS[k]):RIOT_NAMES_PROMPTS[vibe]||[])];return {type:'crowd',prompt:uniquePrompt('blame',pool),options:shuffle(players.filter(p=>p.online!==false).map(p=>p.name)),sec:15}}
 if(i===48)return addaNumber(i,Math.min(2,diff+Math.floor((stage-1)/2)))

 if(i===50)return panicQuestion(Math.min(2,diff+Math.floor((stage-1)/2)))
 return null
}
function isStoryEntry(c){return ['liar-entry','confess'].includes(c?.type)}
function cleanStory(v){return String(v||'').replace(/[<>&]/g,'').trim().slice(0,100)}
function storyValue(c,v){return c.type==='liar-entry'?v&&typeof v==='object'&&typeof v.story==='string'&&cleanStory(v.story).length>=4&&['True','Invented'].includes(v.truth):typeof v==='string'&&cleanStory(v).length>=4}
function storyEntryMarkup(c,watch){return '<p class=mini-note>Keep it light, anonymous and appropriate for everyone. Don’t share sensitive details.</p><form class=mini-form onsubmit="event.preventDefault();submitStory(this)"><textarea name=story required minlength=4 maxlength=100 placeholder="Your short answer…" '+(watch?'disabled':'')+'></textarea>'+(c.type==='liar-entry'?'<label>Is your story true or invented?<select name=truth><option>True</option><option>Invented</option></select></label>':'')+'<button class=hot '+(watch?'disabled':'')+'>Submit secretly →</button></form>'}
function submitStory(form){let c=state.q.arc.challenge,story=cleanStory(form.story.value);if(story.length<4)return say('Write at least four characters.');miniSubmit(c.type==='liar-entry'?{story,truth:form.truth.value}:story)}
function launchStoryGuess(){
 const a=q.arc,c=a.challenge,eligible=[...answers].filter(([name,x])=>players.some(p=>p.name===name&&p.online!==false)&&storyValue(c,x.v));
 if(!eligible.length){a.stageRows=players.map(p=>({name:p.name,points:0,label:'No entry',eligible:false,correct:0,attempt:0,reaction:null}));a.history.push(a.stageRows);a.stageDetails.push({type:c.type,prompt:c.prompt,answer:'No stories submitted'});return a.stage>=a.total?finishMiniGame():storyBreak()}
 a.storyAuthors??=[];let available=eligible.filter(([name])=>!a.storyAuthors.includes(name));if(!available.length)available=eligible;
 let [author,entry]=pick(available),isLiar=c.type==='liar-entry';a.storyAuthors.push(author);let story=isLiar?cleanStory(entry.v.story):cleanStory(entry.v);
 a.challenge={type:'story-guess',prompt:(isLiar?author+' says: ':'Someone said: ')+story,options:isLiar?['True','Invented']:shuffle(players.filter(p=>p.online!==false).map(p=>p.name)),key:isLiar?entry.v.truth:author,author,sec:12,explain:isLiar?'The author marked this story as '+entry.v.truth+'.':'The author was '+author+'.'};q.sec=12;answers.clear();serial++;phase='mini-ready';startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='mini-ready')launchMiniStage()},MINI_READY_MS)
}
function storyBreak(){phase='mini-break';q.arc.breakMs=qualityBreakDuration(q.arc.challenge);startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='mini-break')startMiniStage()},q.arc.breakMs)}
/* Power-ups are committed before play, never after the result is known. */
const CHAOS_POWERS={double:['⚡','Double Points','Double this game’s points. Use it once when you feel confident.'],shield:['🛡️','Suraksha Kavach','A minimum of 25 points for this game, even after a poor performance.'],risk:['🎲','All or Nothing','Stake 20 existing points; score 70+ to gain 40 bonus, otherwise lose 20.'],duel:['⚔️','Challenge Accepted','Challenge a player. If accepted, answer a separate quick bonus question for +20.']}
function resetChaos(){for(let p of players){p.powers={used:[],armed:null,duel:null};delete p.powerResult}}
function playerPower(p){return p.powers||(p.powers={used:[],armed:null,duel:null})}
function recordPower(name,power,target){
 if(!riotSettings.chaos||phase!=='ready'||q.ready?.includes(name)||!Object.hasOwn(CHAOS_POWERS,power))return false;
 let p=players.find(x=>x.name===name&&x.online!==false);if(!p)return false;let bag=playerPower(p);
 if(bag.armed||bag.used.includes(power)||power==='risk'&&p.score<20)return false;
 if(power==='duel'){let other=players.find(x=>x.name===target&&x.name!==name&&x.online!==false);if(!other||playerPower(other).armed||q.ready?.includes(target))return false;bag.armed={power,target,round,accepted:false};}
 else bag.armed={power,round};refresh();return true
}
function recordDuelAccept(name,challenger){
 if(!riotSettings.chaos||phase!=='ready'||q.ready?.includes(name))return false;
 let p=players.find(x=>x.name===name),a=players.find(x=>x.name===challenger),offer=a?.powers?.armed;if(!p||!offer||offer.power!=='duel'||offer.target!==name||offer.round!==round||offer.accepted||playerPower(p).armed)return false;
 offer.accepted=true;playerPower(p).armed={power:'duel',target:challenger,round,accepted:true,guest:true};refresh();return true
}
function choosePower(power){let target=$('chaosTarget')?.value;if(role==='player')conn?.send({type:'power',id:state.id,power,target});else recordPower(me,power,target)}
function acceptPower(challenger){if(role==='player')conn?.send({type:'duel-accept',id:state.id,challenger});else recordDuelAccept(me,challenger)}
function chaosControls(s){if(!s.settings?.chaos||!me||s.q?.ready?.includes(me))return '';let p=s.players.find(x=>x.name===me);if(!p)return '';let bag=p.powers||{used:[]},offer=s.players.find(x=>x.powers?.armed?.power==='duel'&&x.powers.armed.target===me&&!x.powers.armed.accepted);if(bag.armed)return '<div class=chaos-box><b>'+safeText(CHAOS_POWERS[bag.armed.power][0]+' '+CHAOS_POWERS[bag.armed.power][1])+' armed</b><small>'+(bag.armed.power==='duel'&&!bag.armed.accepted?'Waiting for '+safeText(bag.armed.target)+' to accept.':'Locked for this game.')+'</small></div>';
 return '<details class=chaos-box><summary>⚡ Power-ups · '+(4-bag.used.length)+' remaining</summary><div class=chaos-grid>'+Object.entries(CHAOS_POWERS).map(([id,[emoji,title,desc]])=>'<button class=quiet '+(bag.used.includes(id)||id==='risk'&&p.score<20?'disabled':'')+' onclick="choosePower(\''+id+'\')"><b>'+emoji+' '+safeText(title)+'</b><small>'+safeText(desc)+'</small></button>').join('')+'</div><label>Rival for Challenge Accepted<select id=chaosTarget>'+s.players.filter(x=>x.name!==me&&x.online!==false).map(x=>'<option>'+safeText(x.name)+'</option>').join('')+'</select></label>'+(offer?'<button class=hot onclick="acceptPower(decodeURIComponent(\''+encodeURIComponent(offer.name)+'\'))">Accept '+safeText(offer.name)+'’s challenge →</button>':'')+'</details>'
}
function applyChaosResults(){
 if(!riotSettings.chaos||q?.skipped||q?.chaosApplied)return;
 q.chaosApplied=true;let base=new Map(results.map(r=>[r.name,r.points]));for(let p of players){let bag=playerPower(p),a=bag.armed,r=results.find(x=>x.name===p.name);if(!a||a.round!==round||!r)continue;bag.armed=null;if(a.power==='duel'&&(!a.accepted||!q.chaosDuel?.completed))continue;
 let b=base.get(p.name)||0,delta=a.power==='double'?b:a.power==='shield'?Math.max(0,25-b):a.power==='risk'?(b>=70?40:-Math.min(20,p.score)):a.power==='duel'&&q.chaosDuel?.completed&&q.chaosDuel.winners.includes(p.name)?20:0;
 if(a.power!=='duel'||!a.guest)bag.used.push(a.power);p.score=Math.max(0,p.score+delta);r.basePoints=b;r.power=a.power;r.powerDelta=delta;r.points=b+delta;r.label+=(delta>=0?' · +':' · ')+delta+' power-up pts';
 }results.sort((a,b)=>b.points-a.points)
}
function clearUnusedChaos(){for(let p of players)if(p.powers?.armed)p.powers.armed=null}
function chaosPlayerStats(s){return s.settings?.chaos?'<p class=mini-note>⚡ Chaos Mode · scores include optional power-up bonuses or stakes.</p>':''}
function rivalComment(s){let rows=rankedPlayers(s.players),ledger=(s.ledger||[]).filter(r=>!r.skipped),a=ledger.at(-1),b=ledger.at(-2);if(!a||!rows.length)return '';let messages=[],gap=rows[0].score-(rows[1]?.score||0);
 for(let p of rows){let streak=0;for(let r of [...ledger].reverse()){let x=r.scores.find(x=>x.name===p.name),top=Math.max(0,...r.scores.map(x=>x.points));if(top>0&&x?.points===top&&r.scores.filter(x=>x.points===top).length===1)streak++;else break}streak=p.stats?.soloStreak??streak;if(streak>=2)messages.push('🔥 '+p.name+' has won '+streak+' games in a row!')}
 if(b&&a.scores.find(x=>x.rank===1)?.name!==b.scores.find(x=>x.rank===1)?.name&&rows[0].rank===1&&gap>0)messages.push('👑 '+rows[0].name+' has taken the lead!');
 let jump=a.scores.filter(x=>x.prev-x.rank>=2).sort((x,y)=>(y.prev-y.rank)-(x.prev-x.rank))[0];if(jump)messages.push('📈 '+jump.name+' climbed '+(jump.prev-jump.rank)+' places!');
 if(rows[1])messages.push(gap===0?'⚔️ '+rows[0].name+' and '+rows[1].name+' are tied at the top!':gap<=30?'⚔️ '+rows[0].name+' vs '+rows[1].name+' · only '+gap+' pts apart!':'🏁 '+rows[0].name+' leads by '+gap+' points.');
 return '<div class=live-commentary>'+messages.slice(0,2).map(x=>'<p>'+safeText(x)+'</p>').join('')+'</div>'
}
/* Award selection is deterministic and avoids co-winner or missed-answer insults. */
function wrappedAwards(s){
 let ledger=(s.ledger||[]).filter(r=>!r.skipped),ps=rankedPlayers(s.players,s.tie),out=[];if(!ledger.length||!ps.length)return out
 let stats=ps.map(p=>{let rec=ledger.map(r=>r.scores.find(x=>x.name===p.name)).filter(Boolean),wins=ledger.filter(r=>{let top=Math.max(0,...r.scores.map(x=>x.points));return top>0&&r.scores.find(x=>x.name===p.name)?.points===top&&r.scores.filter(x=>x.points===top).length===1}).length;return {...p,rec,wins,climb:Math.max(0,...rec.map(x=>x.prev-x.rank)),drop:Math.max(0,...rec.map(x=>x.rank-x.prev)),lost:rec.filter(x=>x.prev===1&&x.rank>1).length,accuracy:(p.stats?.triviaAttempt??p.stats?.attempt)?Math.round(100*(p.stats.triviaCorrect??p.stats.correct)/(p.stats.triviaAttempt??p.stats.attempt)):0}})
 const add=(emoji,title,metric,clip,eligible=x=>true,render=x=>String(metric(x)))=>{let candidates=stats.filter(eligible).sort((a,b)=>metric(b)-metric(a)||a.name.localeCompare(b.name)),top=candidates[0];if(!top||!(metric(top)>0))return;let winners=candidates.filter(p=>metric(p)===metric(top));out.push({emoji,title,names:winners.map(x=>x.name),value:render(top),clip})}
 add('👑','The Main Character',x=>x.wins,'baburao',x=>x.wins>0,x=>x.wins+' outright game win'+(x.wins===1?'':'s'))
 const earned=x=>x.basePoints??x.points
 const wonGame=(x,ids)=>ledger.filter(r=>ids.includes(r.i)&&(r.i===24?r.chairWinner===x.name:r.scores.some(y=>y.name===x.name&&earned(y)>0&&r.scores.every(z=>z===y||earned(z)<earned(y))))).length
 const seatWins=x=>wonGame(x,[24]),artWins=x=>wonGame(x,[23,47]),tapWins=x=>wonGame(x,[51])
 add('🪑','Kursi Ka Khiladi',seatWins,'cha-maila',x=>seatWins(x)>0,()=> 'Last one seated in Musical Chairs')
 add('✏️','Gully Picasso',artWins,'beautiful',x=>artWins(x)>0,x=>artWins(x)+' drawing win'+(artWins(x)===1?'':'s'))
 add('⚡','Bijli Fingers',tapWins,'wah',x=>tapWins(x)>0,()=> 'Won Tap Sprint outright')
 const solos=x=>x.rec.reduce((sum,r)=>sum+(r.soloPicks||0),0)
 add('🎲','Most Unpredictable',solos,'wah',x=>solos(x)>=2,x=>solos(x)+' solo Rare Dare picks')
 add('🥷','Silent Assassin',x=>x.score,'cha-maila',x=>ledger.length>=3&&x.rank===1&&x.rec.length===ledger.length&&x.rec.slice(0,-1).every(r=>r.rank>1),()=> 'First took the lead in the finale')
 add('🧠','Sharma Ji Ka Beta',x=>x.accuracy,'wah',x=>(x.stats?.triviaAttempt??x.stats?.attempt??0)>=3,x=>x.accuracy+'% trivia accuracy')
 add('🔥','The Comeback Kid',x=>x.climb,'cha-maila',x=>x.climb>=2,x=>'Up '+x.climb+' positions in one game')
 add('😅',s.settings?.vibe==='friends'||s.settings?.vibe==='cousins'?'Professional Choker':'Plot Twist',x=>x.lost,'hey-ma',x=>x.lost>=1&&x.stats?.rounds>=2,x=>'Lost the lead '+x.lost+' time'+(x.lost===1?'':'s'))
 add('⚡','Lightning Reflexes',x=>x.stats?.reaction==null?0:1000000-x.stats.reaction,'wah',x=>Number.isFinite(x.stats?.reaction),x=>x.stats.reaction+' ms fastest reaction')
 add('🎨','Creative Genius',x=>x.stats?.creative||0,'beautiful',x=>x.stats?.creative>0&&!artWins(x),x=>x.stats.creative+' creative game points')
 add('📉','Market Crash',x=>x.drop,'damage',x=>x.drop>=3&&x.stats?.rounds>=2,x=>'Down '+x.drop+' positions in one game')
 add('🍀','Bhagwan Bharose',x=>x.stats?.risks||0,'paisa',x=>x.stats?.risks>0,x=>x.stats.risks+' successful risks')
 if(!out.length)out.push({emoji:'✨',title:'Party Legends',names:ps.map(x=>x.name),value:ledger.length+' scored game'+(ledger.length===1?'':'s'),clip:'wah'})
 return out
}
function wrappedMarkup(s){let awards=wrappedAwards(s);return awards.length?'<section class=wrapped><div class=wrapped-title><small>THE AFTERPARTY</small><h2>RoomRiot Wrapped</h2><p>The moments that made this room unforgettable.</p></div><div id=wrappedCards class=wrapped-grid>'+awards.map((a,i)=>'<article class=wrapped-card style="--award:'+i+'"><span>'+a.emoji+'</span><h3>'+safeText(a.title)+'</h3><strong>'+safeText(a.names.join(' & '))+'</strong><small>'+safeText(a.value)+'</small>'+(memePartyMode(s.settings)!=='off'?'<button class="quiet award-play" onclick="previewAward(\''+a.clip+'\')">▶ '+safeText(RIOT_MEME_CLIPS[a.clip]?.name||'Reaction')+'</button>':'')+'</article>').join('')+'</div><div id=wrappedVoice class=wrapped-voice aria-live=polite></div></section>':''}
let finaleTimers=[],finaleSession=''
function stopFinale(){finaleTimers.forEach(clearTimeout);finaleTimers=[]}
function initFinale(s){
 if(noScoredParty(s))return;if(finaleSession===s.session){$('finalReveal')?.classList.add('revealed');if($('finalCeremony'))$('finalCeremony').hidden=true;return}finaleSession=s.session;stopFinale();let ranked=rankedPlayers(s.players,s.tie),awards=wrappedAwards(s),skip=$('skipFinale');let ageMs=Math.max(0,s.elapsed||0),delay=finaleDelay(s),show=()=>{if(state?.phase!=='final'||state.session!==s.session)return;let root=$('finalReveal');if(root)root.classList.add('revealed');if($('finalCeremony'))$('finalCeremony').hidden=true;if(skip)skip.hidden=true;if(ageMs<delay+400){riotFx('win');celebrate();winnerBurst()}};
 skip && (skip.onclick=()=>{stopFinale();show();});
 const descending=[...ranked].reverse(),reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 if(ageMs>=delay||reduce||s.settings?.finalExperience===false)show()
 else{
  const first=Math.max(0,descending.filter((_,i)=>spotlightAt(i,descending.length)<=ageMs).length-1)
  descending.forEach((p,i)=>{
   if(i<first)return
   finaleTimers.push(setTimeout(()=>{
    if(state?.phase!=='final'||state.session!==s.session)return
    const focus=$('ceremonyFocus'),list=$('ceremonyRows')
    if(focus)focus.className='ceremony-focus'+(p.rank<=3?' spotlight-'+p.rank:'')
    if(p.rank<=3&&ageMs<=spotlightAt(i,descending.length)+80&&typeof fxTone==='function')fxTone([0,784,659,523][p.rank],1046,.21,.065,'triangle')
    if(focus)focus.innerHTML='<b>#'+p.rank+'</b> <strong>'+riotBuddy(p.name)+safeText(p.name)+'</strong> <span>'+p.score+' pts</span>'
    const current=list?.children?.[i]
    if(current)list.scrollTop=Math.max(0,current.offsetTop+current.offsetHeight-list.clientHeight)
   },Math.max(0,spotlightAt(i,descending.length)-ageMs)))
  })
  finaleTimers.push(setTimeout(show,delay-ageMs))
 }
 // One extra award voice, not a clip per card. Everyone derives the same award.
 let selected=awards.find(a=>a.names.length===1&&a.title==='The Comeback Kid')||awards.find(a=>a.names.length===1&&a.title==='Creative Genius')||awards.find(a=>a.names.length===1&&a.title==='The Main Character');
 if(selected&&memePartyMode(s.settings)!=='off'){if(s.meme?.clip===selected.clip)selected={...selected,clip:'cha-maila'===selected.clip?'wah':'cha-maila'};let cueAt=Math.max(delay+4000,s.meme?s.meme.delay+(RIOT_MEME_CLIPS[s.meme.clip]?.gameplaySeconds||RIOT_MEME_CLIPS[s.meme.clip]?.seconds||0)*1000+1200:0),age=s.elapsed||0;
  if(age<cueAt+800){if(memeAudioAllowed(s))prepareMemeClip(selected.clip,true);finaleTimers.push(setTimeout(()=>{if(state?.phase!=='final'||state.session!==s.session)return;let el=$('wrappedVoice');if(el){el.classList.add('award-toast');finaleTimers.push(setTimeout(()=>el.classList.remove('award-toast'),4000))}if(el)el.innerHTML='<span>'+selected.emoji+'</span><strong>'+safeText(selected.names[0])+' <em>be like…</em></strong><small>'+safeText(selected.title)+' · '+safeText(RIOT_MEME_CLIPS[selected.clip].name)+'</small>';if(memeAudioAllowed(state))playMemeClip(selected.clip,0,false);},Math.max(0,cueAt-age)))}
 }
}
function finalCeremony(s){let ps=rankedPlayers(s.players,s.tie);return '<div class=final-ceremony id=finalCeremony><small>THE FINAL COUNTDOWN</small><h2>And the winners are…</h2><div id=ceremonyFocus class=ceremony-focus aria-live=polite>Revealing the leaderboard…</div><div id=ceremonyRows class=ceremony-rows>'+[...ps].reverse().map((p,i)=>'<div class=ceremony-row style="--reveal:'+(spotlightAt(i,ps.length)-Math.max(0,s.elapsed||0))+'ms"><b>#'+p.rank+'</b><strong>'+safeText(p.name)+'</strong><span>'+p.score+' pts</span></div>').join('')+'</div><button class=quiet id=skipFinale>Show final results now →</button></div>'}
function isWritingGame(i){return i===22||i===44}
function isDrawingGame(i){return i===23||i===47}
function isCreativeGame(i){return isWritingGame(i)||isDrawingGame(i)}
const RIOT_MODES=[
 {id:'friends',emoji:'😂',name:'Friends Night',desc:'Comedy, rivalries and playful votes',vibe:'friends',pack:'party',count:7,pace:'normal'},
 {id:'family',emoji:'👨‍👩‍👧‍👦',name:'Family Fiesta',desc:'All-ages questions and creative games',vibe:'family',pack:'family',count:7,pace:'normal'},
 {id:'cousins',emoji:'🤪',name:'Cousins Chaos',desc:'Desi humour, memes and playful chaos',vibe:'cousins',pack:'party',count:7,pace:'normal'},
 {id:'duo',emoji:'⚔️',name:'1v1 Showdown',desc:'Only games suited to two players',vibe:'mixed',pack:'all',count:5,pace:'quick'},
 {id:'brain',emoji:'🧠',name:'Brain Battle',desc:'Trivia, logic and memory',vibe:'mixed',pack:'brain',count:7,pace:'normal'},
 {id:'quick',emoji:'⚡',name:'Quick Party',desc:'Five fast games for a short session',vibe:'mixed',pack:'quick',count:5,pace:'quick'}
]
function partyModeMarkup(){return '<div class=mode-grid>'+RIOT_MODES.map(m=>'<button class=mode-tile onclick="choosePartyMode(\''+m.id+'\')"><span>'+m.emoji+'</span><strong>'+m.name+'</strong><small>'+m.desc+'</small></button>').join('')+'</div>'}
function choosePartyMode(id){let m=RIOT_MODES.find(x=>x.id===id);if(!m)return;partySetup('mix');riotSettings.vibe=m.vibe;riotSettings.pace=m.pace;riotSettings.playerCountHint=m.id==='duo'?'2':'auto';$('partyVibe').value=m.vibe;$('partyPace').value=m.pace;$('partyPlayerCount').value=riotSettings.playerCountHint;partyChoosePack(m.pack);if([...$('num').options].some(o=>+o.value===m.count))$('num').value=String(m.count);partyRoll()}
function syncChaos(s){let box=$('chaosControls');if(!box)return;let html=chaosControls(s);if(box._riot!==html){let open=box.querySelector?.('details')?.open,old=$('chaosTarget')?.value;box._riot=html;box.innerHTML=html;if(open&&box.querySelector('details'))box.querySelector('details').open=true;if(old&&$('chaosTarget'))$('chaosTarget').value=old}}
function finaleDelay(s){return Math.min(6500,1800+s.players.length*225)}
function questionExplanation(row){
 let q=String(row[0]),ans=String(row[1]);let m=q.match(/rectangle is (\d+) cm wide and (\d+) cm long/i);if(m)return 'Perimeter = 2 × (length + width) = 2 × ('+m[1]+' + '+m[2]+') = '+2*(+m[1]+ +m[2])+' cm.'
 m=q.match(/square has (?:a )?perimeter(?: of)? (\d+)/i);if(m)return 'Side = '+m[1]+' ÷ 4 = '+(+m[1]/4)+' cm; area = '+(+m[1]/4)+' × '+(+m[1]/4)+' = '+(+m[1]/4)**2+' cm².'
 m=q.match(/square has side (\d+) cm/i);if(m)return 'Area = side × side = '+m[1]+' × '+m[1]+' = '+(+m[1])**2+' cm².'
 m=q.match(/rectangle has two dimensions of (\d+) cm and (\d+) cm/i);if(m)return 'Area = length × width = '+m[1]+' × '+m[2]+' = '+(+m[1]*+m[2])+' cm².'
 if(q.startsWith('Which duration is')||q.startsWith('Which mass is')||q.startsWith('Which length is'))return 'Convert both values to the same unit before comparing. Correct choice: '+ans+'.'
 return ''
}
/* Connection status & deliberately bounded handoff: voluntary switch in a safe phase,
   plus designated backup at a completed-game checkpoint. */
let riotClient=null,healthPingAt=0,healthRTT=null,healthLast=0,healthTick=null,riotDeputy=null,riotCheckpoint=null,riotControlTerm=0,riotHostUid=null,riotHandoffBusy=false,riotHealthTimer=null
function roomHealthMarkup(s){let peers=s.players.filter(p=>p.online!==false).length;return '<div class=room-health><span id=roomNet class="net-dot">● '+(typeof online!=='undefined'&&online?'Connected':'Connecting…')+'</span><small id=roomLatency>'+(role==='host'?'Room link active':healthRTT==null?'Checking connection…':Math.round(healthRTT)+' ms · '+(healthRTT<250?'Good':healthRTT<800?'Fair':'Slow'))+'</small><small>'+peers+' online</small></div>'+(role==='host'&&s.players.some(p=>p.name!==me)?'<details class=backup-controls><summary>Host continuity</summary><p>Choose a backup host. They can restore the last completed game if you disconnect, or take over in the lobby/results.</p><select id=backupHost><option value="">Choose a player</option>'+s.players.filter(p=>p.name!==me&&p.online!==false).map(p=>'<option '+(riotDeputy===p.name?'selected':'')+'>'+safeText(p.name)+'</option>').join('')+'</select><div class=pair><button class=quiet onclick="chooseDeputy()">Set backup</button><button class=quiet onclick="handOverHost()">Transfer now</button></div></details>':'')+'<div id=roomRecovery></div>'}
function refreshRoomHealth(){let text=$('roomNet'),label=$('roomLatency');if(text){text.textContent=online?'● Connected':'● Reconnecting…';text.className='net-dot '+(online?'':'net-off')}if(label)label.textContent=role==='host'?'Room link active':healthRTT==null?'Checking connection…':Math.round(healthRTT)+' ms · '+(healthRTT<250?'Good':healthRTT<800?'Fair':'Slow');const el=$('roomRecovery');if(el&&role==='player'&&riotCheckpoint&&Date.now()-last>35000)el.innerHTML='<button class=hot onclick="recoverHost()">Restore room as backup host →</button>'}
function healthProbe(){if(role!=='player'||!online)return;healthPingAt=Date.now();conn?.send({type:'health-ping',sent:healthPingAt})}
function receiveHealth(name,d){if(d.type==='health-ping'&&Number.isFinite(d.sent))emit('health',{uid:d.uid,sent:d.sent})}
function readHealth(payload){if(payload.uid!==uid||payload.sent!==healthPingAt)return;healthRTT=Math.max(0,Date.now()-payload.sent);healthLast=Date.now();refreshRoomHealth()}
function chooseDeputy(){if(role!=='host'||!['lobby','results'].includes(phase))return;let name=$('backupHost')?.value;if(!name||!players.some(p=>p.name===name&&p.online!==false))return say('Choose an online player.');riotDeputy=name;sendCheckpoint(true);say(name+' is the backup host.')}
let recoverySeatHashes=new Map();async function seatDigest(id){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')}
async function matchRecoverySeat(id,name){const wanted=recoverySeatHashes.get(name);if(!wanted)return false;try{if(await seatDigest(id)!==wanted)return false;recoverySeatHashes.delete(name);return true}catch{return false}}
async function checkpointData(){
 if(!['lobby','results'].includes(phase))throw Error('Not a safe checkpoint')
 const current=JSON.parse(JSON.stringify({code,mode,partySourceMode,pack,lineup,deck,n,round,serial,riotRevision,phase,q:phase==='lobby'?null:publicQuestion(q,'results'),results:results.map(({entry,...r})=>r),players,settings:{...riotSettings,autoAdvance:false},ledger:riotLedger,tie:riotTie,session:riotSession,memes:riotMemeState,used:[...riotUsed].map(([k,v])=>[k,[...v]]),term:riotControlTerm,hostName:me,deputy:riotDeputy}));
 const proof=new Map(recoverySeatHashes),entries=[...seats];if(me)entries.push([uid,{name:me}]);for(const [id,p] of entries)proof.set(p.name,await seatDigest(id));current.seatHashes=[...proof];return current
}
let lastCheckpointKey=''
async function sendCheckpoint(force=false){if(role!=='host'||!riotDeputy||!['lobby','results'].includes(phase)||!bus)return;let seat=[...seats].find(([id,x])=>x.name===riotDeputy);if(!seat)return;let key=phase+':'+serial+':'+riotDeputy+':'+players.map(p=>p.name+':'+(p.online!==false)).join(',');if(!force&&lastCheckpointKey===key)return;lastCheckpointKey=key;try{let checkpoint=await checkpointData();if(role==='host'&&checkpoint.deputy===riotDeputy)emit('checkpoint',{recipient:checkpoint.deputy,checkpoint})}catch{lastCheckpointKey=''}}
function readCheckpoint(payload){if(role!=='player'||payload.recipient!==me||payload.checkpoint?.deputy!==me||payload.checkpoint.code!==code)return;const c=payload.checkpoint,prev=riotCheckpoint;if((c.term||0)<riotControlTerm||prev&&((c.term||0)<(prev.term||0)||c.term===prev.term&&c.riotRevision<prev.riotRevision))return;riotCheckpoint=c;try{sessionStorage.setItem('riot-deputy-'+code,JSON.stringify(riotCheckpoint))}catch{}}
async function handOverHost(){if(role!=='host'||!['lobby','results'].includes(phase))return;let name=$('backupHost')?.value||riotDeputy,seat=[...seats].find(([id,x])=>x.name===name);if(!seat)return say('Choose an online player.');if(!confirm('Transfer host controls to '+name+'? You will stay as a player if you are playing.'))return;riotDeputy=name;clearAuto();sendCheckpoint(true);let x=await checkpointData();await emit('handoff',{recipient:name,checkpoint:x});demoteHost('transferred',riotControlTerm+1)}
function demoteHost(newUid,term){if(role!=='host'||riotHandoffBusy)return;riotHandoffBusy=true;clearTimeout(timer);clearAuto();clearTimeout(batch);clearTimeout(resyncTimer);stopChairMusic();stopInterlude();riotControlTerm=term;riotHostUid=newUid;const old=inbox;role=me?'player':'';if(!me){riotForget();setTimeout(()=>location.assign(location.href.split('?')[0]),100);return}riotStore({role:'player',code,me,uid});try{old?.unsubscribe()}catch{};reconnectRoom()}
function readHandoff(payload){if(role==='player'&&payload.recipient===me&&payload.checkpoint?.deputy===me){riotCheckpoint=payload.checkpoint;restoreAsHost(payload.checkpoint)}}
function recoverHost(){if(role!=='player'||Date.now()-last<=35000)return say('Host is still connected.');let c=riotCheckpoint;try{c??=JSON.parse(sessionStorage.getItem('riot-deputy-'+code)||'null')}catch{}if(!c||c.deputy!==me)return say('No backup checkpoint is available.');if(confirm('Restore the last completed game? An unfinished game may be replayed.'))restoreAsHost(c)}
function restoreAsHost(x){if(riotHandoffBusy||!x||x.deputy!==me)return;riotHandoffBusy=true;const newHost=me,myUid=uid;({code,mode,partySourceMode,pack,lineup,deck,n,round,serial,phase,q,results,players}=x);me=newHost;uid=myUid;role='host';riotControlTerm=(x.term||0)+1;riotHostUid=crypto.randomUUID();riotSettings={...riotDefaults,...x.settings,autoAdvance:false};riotRevision=(x.riotRevision||0)+1000;riotLedger=x.ledger||[];riotTie=x.tie||null;riotSession=x.session;riotMemeState=x.memes||{session:riotSession,events:[],event:null};seats.clear();recoverySeatHashes=new Map(x.seatHashes||[]);recoverySeatHashes.delete(me);answers.clear();originals.clear();results=results||[];startAt=Date.now();serial+=1000;riotDeputy=null;riotCheckpoint=null;riotUsed=new Map((x.used||[]).map(([k,v])=>[k,new Set(v)]));if(q&&phase==='results'){q.chaosApplied=true;riotMemeState.event=null;riotMemeState.checked='results:'+serial}backupRiot();reconnectRoom()}
function readControl(payload){if(!Number.isInteger(payload.term)||payload.term<=riotControlTerm||typeof payload.hostUid!=='string')return;const prior=riotHostUid;riotControlTerm=payload.term;riotHostUid=payload.hostUid;if(role==='host'&&prior!==payload.hostUid)demoteHost(payload.hostUid,payload.term);else if(role==='player')setTimeout(()=>{conn?.send({type:'join',name:me});requestRoomSync()},550)}
function reconnectRoom(){try{riotClient?.removeAllChannels?.()}catch{};online=false;state=null;clearTimeout(delay);clearInterval(riotHealthTimer);clearInterval(healthTick);riotHandoffBusy=false;connect()}
/* Distinct, directly observable portraits rather than subjective caption scoring. */
const RIOT_REACTION_CLUES=[
 ['Both palms on cheeks, mouth open','Pink shirt against a yellow background','Wide eyes and both hands pressed to cheeks'],
 ['Dancing with both hands raised and eyes closed','Yellow outfit against a bright pink background','Smiling dancer with gold bangles'],
 ['Eyes rolled upward, arms crossed','Green polo against a blue background','Unimpressed man with folded arms'],
 ['One palm held out in confusion','Teal outfit against an orange background','Raised eyebrows and one questioning palm'],
 ['Celebrating with both fists high','Patterned shirt against a purple background','Curly-haired man cheering with raised fists'],
 ['Yawning while holding a glass of chai','Lavender scarf against a teal background','Eyes closed, one hand covering a yawn'],
 ['One hand under the chin, looking sideways','Purple jacket against a lime-green background','Thinking pose with hand on chin'],
 ['Smiling at a purple phone','Pink patterned outfit against a red background','One fist raised while reading a phone'],
 ['Holding a long receipt, looking worried','Blue checked shirt against an orange background','Glasses and one hand on head while reading a bill'],
 ['Laughing with head thrown back','Red jacket against a blue background','Laughing woman with sunglasses on her head'],
 ['Wearing dark sunglasses and a confident grin','Cream leaf-print shirt against a purple background','Head tilted back, sunglasses over eyes'],
 ['Covering her face with one hand','Red outfit against a pink background','Facepalm, one hand across forehead']
]
function reactionQuestion(){let [id,v]=uniquePrompt('portraitClues',Array.from({length:36},(_,j)=>[j%12,Math.floor(j/12)]));let key=RIOT_REACTION_CLUES[id][v],others=shuffle(RIOT_REACTION_CLUES.map((x,j)=>({x,j})).filter(x=>x.j!==id)).slice(0,3).map(x=>x.x[v]);return{type:'meme',prompt:'Which description matches this picture?',portrait:id,options:shuffle([key,...others]),key,sec:10}}
const RIOT_FILM_HINTS={
 'Mission Mangal':'India’s Mars mission','Swades':'a scientist and an Indian village','3 Idiots':'three engineering students','Taare Zameen Par':'a child who struggles with reading','Hichki':'a teacher overcoming a speech condition','Student of the Year':'a school competition','Chef':'a cook and a food truck','The Lunchbox':'a misdelivered lunch','Piku':'an unusual father-daughter road trip','Chak De! India':'a women’s hockey team','Mary Kom':'a champion boxer','Rockstar':'a singer’s rise and heartbreak','Andhadhun':'a pianist and a murder mystery','Raazi':'an undercover bride','Drishyam':'a family’s carefully planned alibi','Krrish':'an Indian superhero','Ek Tha Tiger':'an agent nicknamed Tiger','Bhaag Milkha Bhaag':'the Flying Sikh','Stree':'a small-town spirit who targets men','Bajrangi Bhaijaan':'a lost girl returning home','English Vinglish':'an English class abroad','Om Shanti Om':'a film star’s reincarnation','Tamasha':'a meeting in Corsica','Singham':'a police officer in Goa','Veere Di Wedding':'four friends and a wedding','83':'the 1983 Cricket World Cup','Dilwale Dulhania Le Jayenge':'Raj and Simran','Lagaan':'cricket against British officers','PK':'an alien looking for a device','Chennai Express':'a journey towards southern India','Munna Bhai M.B.B.S.':'an unlikely medical student','Jolly LLB':'a struggling lawyer','Main Hoon Na':'an army officer at college','Namastey London':'a British Indian bride','Queen':'a solo honeymoon','Rock On!!':'a band reunites','Jab We Met':'Geet and Aditya','Hera Pheri':'three flatmates and a wrong number','Chhichhore':'old college friends and a son','Gold':'independent India’s Olympic hockey gold','Pink':'a courtroom drama about consent','Badhaai Ho':'an unexpected pregnancy in the family','Bhool Bhulaiyaa':'a haunted palace and a psychiatrist','Koi Mil Gaya':'a friendship with an alien'
}
function filmiQuestion(){let row=uniquePrompt('bank12',riotBank(12)),hint=RIOT_FILM_HINTS[row[1]];return miniChoices(hint?[row[0]+' · Clue: '+hint,...row.slice(1)]:row,'quiz',11)}
/* Independent, simultaneous bonus questions for accepted rival match-ups. */
function beginChaosDuel(){
 if(!riotSettings.chaos||q.chaosDuelRun)return false;
 const pairs=players.filter(p=>p.powers?.armed?.power==='duel'&&p.powers.armed.accepted&&!p.powers.armed.guest&&p.powers.armed.round===round).flatMap(p=>players.some(x=>x.name===p.powers.armed.target&&x.online!==false)?[[p.name,p.powers.armed.target]]:[]);
 if(!pairs.length)return false
 const row=uniquePrompt('rival-bonus',RIOT_PANIC);
 q.chaosDuelRun=true;q.chaosDuel={pairs,prompt:row[0],options:shuffle(row.slice(1)),key:row[1],sec:8,winners:[],completed:false};phase='chaos-duel';serial++;answers.clear();startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(phase==='chaos-duel'&&serial===id)finishChaosDuel()},8300);return true
}
function recordChaosDuel(name,value){let a=q?.chaosDuel;if(phase!=='chaos-duel'||!a||!a.pairs.flat().includes(name)||answers.has(name)||!a.options.includes(value)||Date.now()-startAt>8300)return false;answers.set(name,{value,ms:Date.now()-startAt});if(a.pairs.flat().every(n=>answers.has(n)||!players.some(p=>p.name===n&&p.online!==false)))finishChaosDuel();else answerProgress();return true}
function finishChaosDuel(){if(phase!=='chaos-duel'||!q?.chaosDuel)return;clearTimeout(timer);let a=q.chaosDuel;a.winners=[];for(let pair of a.pairs){let correct=pair.filter(n=>answers.get(n)?.value===a.key).sort((x,y)=>answers.get(x).ms-answers.get(y).ms);if(correct.length===1)a.winners.push(correct[0]);else if(correct.length===2){if(Math.abs(answers.get(correct[0]).ms-answers.get(correct[1]).ms)<60)a.winners.push(...correct);else a.winners.push(correct[0])}}a.completed=true;answers.clear();startCountdown()}
function chaosDuelMarkup(s){let a=s.q.chaosDuel,eligible=a.pairs.flat().includes(me),done=s.done.includes(me);return '<div class=chaos-duel><small>⚔️ CHALLENGE ACCEPTED · BONUS DUEL</small><h2>'+gameArtText(a.prompt)+'</h2><div class=duel-pairs>'+a.pairs.map(p=>'<span>'+safeText(p.join(' vs '))+'</span>').join('')+'</div><div id=duelClock class=big>8</div>'+(eligible?'<div class=mini-options>'+a.options.map((v,i)=>'<button '+(done?'disabled':'')+' onclick="chaosDuelAnswer('+i+')">'+gameArtText(v)+'</button>').join('')+'</div>':'<p>Watch the rival bonus duel. Your next game starts immediately afterwards.</p>')+'<p id=duelStatus>'+ (done?'Answer locked ✓':'Correct answer first wins +20 bonus points for this game.')+'</p></div>'}
function chaosDuelAnswer(i){if(state?.phase!=='chaos-duel'||state.done.includes(me))return;let a=state.q.chaosDuel;if(!a.pairs.flat().includes(me)||!a.options[i])return;const value=a.options[i],id=state.id;if(role==='player'){conn?.send({type:'duel-answer',id,value});setTimeout(()=>{if(state?.id===id&&!state.done.includes(me))conn?.send({type:'duel-answer',id,value})},500)}else recordChaosDuel(me,value);document.querySelectorAll('.chaos-duel .mini-options button').forEach(b=>b.disabled=true);if($('duelStatus'))$('duelStatus').textContent='Answer locked ✓'}
function startChaosDuelUI(s){let origin=performance.now()-(s.elapsed||0);const tick=()=>{if($('duelClock'))$('duelClock').textContent=Math.max(0,Math.ceil(8-(performance.now()-origin)/1000))};tick();beat=setInterval(tick,100)}
function chaosDuelResults(s){let a=s.q?.chaosDuel;if(!a?.completed)return '';return '<div class=live-commentary><p>⚔️ Rival bonus · '+(a.winners.length?safeText(a.winners.join(' & '))+' +20 pts':'Nobody solved it in time')+'</p><small>Answer: '+safeText(a.key)+'</small></div>'}

function previewAward(clip){if(!on)return say('Turn sound on to listen.');if(state?.phase!=='final'||!RIOT_MEME_CLIPS[clip])return;playMemeClip(clip,0,true)}
function winnerBurst(){
 const hero=$('finalReveal')?.querySelector?.('.final-hero')
 if(!hero||!hero.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<20;i++){
  const star=document.createElement('i'),angle=i*Math.PI/10
  star.className='winner-star';star.setAttribute('aria-hidden','true');star.textContent='✦'
  hero.append(star)
  const x=Math.cos(angle)*(hero.clientWidth*.47),y=Math.sin(angle)*hero.clientHeight*.51
  const motion=star.animate([{transform:'scale(0)',opacity:0},{opacity:1,offset:.18},{transform:'translate('+x+'px,'+y+'px) rotate(150deg) scale(.65)',opacity:0}],{duration:920+i%4*150,easing:'ease-out'})
  motion.onfinish=()=>star.remove()
 }
}

// Leave the three highest spots more time, within the existing ceremony window.
function spotlightAt(index,count){
 if(count===2)return index*450
 const regular=Math.max(0,count-3)
 return Math.min(index,regular)*170+Math.max(0,index-regular)*620
}

// Only practice bots sample these examples. Players supply their own answers.
const firstThought=lines(`
Rain starts during a road trip. Name the first snack you want.|Pakora|Bhutta|Maggi
One thing Mum saves in an empty ice cream tub?|Dhaniya|Dal|Peas
The train is leaving. What are you running back to buy?|Water|Chai|Chips
You see a queue outside a chaat stall. Name the dish.|Pani puri|Bhel|Sev puri
Name the first sweet to disappear from a Diwali box.|Kaju katli|Ladoo|Barfi
You get one extra topping on a dosa. What is it?|Cheese|Butter|Paneer
Name a food that tastes better on a hill station holiday.|Maggi|Corn|Momos
A cousin has the wedding mic. Name a dance move.|Bhangra|Garba|Naagin
One thing a Mumbai auto driver might say before you sit down?|Nahi|Kidhar|Baitho
Name something that always gets lost between the sofa cushions.|Remote|Coins|Phone
Your family starts a WhatsApp group. What word is in the title?|Family|Parivar|Rockstars
Name a fruit that starts a fight over the last piece.|Mango|Litchi|Strawberry
Someone brought a steel flask on a picnic. What’s inside?|Chai|Coffee|Water
A late friend texts “almost there”. Where are they?|Home|Bed|Bathroom
What’s the first item rescued from a rained-out picnic?|Food|Phone|Speaker
Name one thing nobody remembers to bring to the turf.|Ball|Water|Shoes
One game you can play on a long train journey?|Antakshari|Cards|Uno
Name something you would borrow from a neighbour at 9 pm.|Sugar|Milk|Curd
Name a snack sold at a traffic signal.|Peanuts|Chana|Popcorn
There’s a power cut. Name the first thing you switch on.|Torch|Phone|Inverter
Name one thing always found on top of the fridge.|Dabba|Newspaper|Keys
The family trip is finally booked. Which Indian city is on the ticket?|Jaipur|Udaipur|Manali
You’re sneaking food into a cinema. What fits in your pocket?|Chocolate|Chips|Candy
Name a common excuse for leaving a video call early.|Network|Battery|Dinner
Name a dish that requires an extra napkin on a first date.|Pani puri|Burger|Dosa
What colour is the suitcase you keep mistaking for yours?|Black|Blue|Red
Name the first ingredient you add to make instant noodles fancy.|Cheese|Butter|Onion
You find a single slipper outside the door. Name the suspect animal.|Dog|Monkey|Cat
Name the first thing Dad checks before a long drive.|Petrol|Tyres|Route
One word the wedding photographer keeps shouting?|Smile|Ready|Look
A cousin returns from abroad. What did they bring for everyone?|Chocolate|Perfume|Gifts
Name something a kid draws next to a mountain.|Sun|River|House
Name a street food that comes wrapped in paper.|Vada pav|Roll|Samosa
The lift opens on the wrong floor. What’s your first word?|Sorry|Oops|Arre
One thing that mysteriously vanishes at every house party?|Charger|Glasses|Chips
Name a dish that makes you ask for extra chutney.|Samosa|Dosa|Idli
Name a brand people use as a word for instant noodles.|Maggi|Yippee|Top Ramen
Your cab driver has one dashboard decoration. What is it?|Idol|Flowers|Flag
Name the one piece of clothing everyone packs for Manali.|Jacket|Sweater|Gloves
The entire family is watching a match. Name the loudest appeal.|Howzat|Out|LBW
`)
const thoughtAliases=new Map([
 ['panipuri','golgappa','golgappe','puchka','phuchka','paanipuri'],['chai','tea','chaai'],
 ['vadapav','wadapav','vadapao','wadapao'],['pakora','pakoda','pakode','pakore','bhajiya'],
 ['ladoo','laddu','laddoo'],['mango','aam'],['dhaniya','dhania','coriander'],
 ['mummy','mum','mom','maa','mumma'],['dad','papa','pappa'],['corn','bhutta'],
 ['curd','dahi'],['water','pani','paani'],['bhel','bhelpuri'],['phone','mobile','cellphone'],
 ['maggi','maggie'],['mithai','sweets'],['color','colour'],['momo','momos'],['idli','idly']
].flatMap(group=>group.map(v=>[v,group[0]])))
function thoughtKey(v){
 const text=String(v??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,'')
 return thoughtAliases.get(text)||text
}
function validThought(v){return typeof v==='string'&&v.length<=32&&/^[\p{L}\p{M}\p{N} .’'!?-]+$/u.test(v)&&/[\p{L}\p{N}]/u.test(v)}
function sendThought(v){
 if(!validThought(v))return say('Enter a short word or phrase.')
 miniSubmit(v.trim())
}
function thoughtPair(g,rows){
 const team=mine(g,me)||g.groups?.[0]
 const visible=team?rows.filter(r=>team.members.includes(r.name)):rows.slice(0,4)
 return '<div class=thought-pair>'+visible.map(r=>'<div><small>'+safeText(r.name)+'</small><strong>'+safeText(r.thought||'No answer')+'</strong></div>').join('')+'</div>'
}

RIOT_NAMES_PROMPTS.common.push(...funText(`
Who would say “don’t make a fuss” and then send a birthday countdown?
Who would clap for the wrong couple at a wedding?
Who would ask the pani puri guy for “one last sukha puri” three times?
Who would spend ₹300 on petrol to save ₹50 on delivery?
Who could turn a UPI payment note into a full comedy routine?
Who would insist the hotel is walking distance while dragging two suitcases uphill?
Who would pack a badminton racket for a one-night wedding trip?
Who would befriend the DJ just to skip the song queue?
Who would show up to a potluck with spoons and a great attitude?
Who would negotiate at a fixed-price shop and somehow succeed?
Who would wave at a stranger because they drive the same white car as Dad?
Who would bring a power bank with exactly 1% charge?
Who would come home from a walk carrying six samosas?
Who would ask for a parcel before the starters arrive?
Who could get a whole train compartment to play antakshari?
Who would mute a group and then complain nobody told them the plan?
Who would join a society committee purely to improve the snacks?
Who would arrive early to help and immediately need supervising?
Who would turn a casual game of carrom into a televised final?
Who would save the good crockery for guests and serve the guests on paper plates?
Who would remember the restaurant’s Wi-Fi password from three years ago?
Who would ask to take a candid picture and then direct every pose?
Who would spot a relative across six lanes of traffic?
Who would open the fridge four times hoping new food appeared?
`))
RIOT_WRONG.push(...funText(`
Why do Indian homes have a plastic bag full of other plastic bags?
What secret training do pigeons receive before entering a Mumbai balcony?
What does the third whistle of a pressure cooker mean?
Why does every wedding photographer need a drone?
What is the society watchman writing in that enormous register?
Why do tailors always promise delivery on Thursday?
What does the person holding the lift door actually want?
Where do single socks go during the monsoon?
Why is the best piece of paneer always on someone else’s plate?
What makes the auto meter run faster after midnight?
What is the backup plan if the baraat reaches on time?
What does the DJ do when someone requests the same song for the sixth time?
Who really decides the price of popcorn at the cinema?
What is the official use of the tiny pocket in your jeans?
What does “light snacks will be served” legally guarantee?
What happens to the last ₹1 when you split a bill three ways?
`))
RIOT_STORIES.push(...funText(`
An excuse I used to skip dance practice
A snack I once tried to hide from everyone else
Something I believed about adults when I was seven
A ridiculous thing I packed for a short trip
The weirdest rule we had during gully cricket
Something I accidentally called my teacher
The time I waved at completely the wrong person
A silly word my family uses for an ordinary object
Something I did to look busy during Diwali cleaning
My most ambitious midnight cooking experiment
A song I once performed with full confidence and the wrong lyrics
A childhood punishment that secretly sounded fun
A wedding moment that should have been caught on video
Something I once ordered because I liked the name
A game I invented during a power cut
Something I was convinced would make me famous as a kid
A small household repair I made considerably worse
My most creative use for an empty mithai box
A very strange place I found a missing object
What I did when I realised I was on the wrong bus
`))
