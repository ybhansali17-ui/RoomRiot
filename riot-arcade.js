/* Host-authoritative short challenge series. Every game contributes up to 100 points. */
const MINI_GAMES=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,45,46,48,49,50,51])
const MINI_OBJECTS=['🎸','🧁','🌵','🏀','🚀','💎','🎩','🎈','🌻','⚽','🍉','🦋','🎧','🧸','🧊','🪁','🍩','🎒','🦄','🏆','🧩','🛵','🪴','🪩','🦊','🐳','🍒','🌙','🎯','🧃','🛴','📷','🔑','🍿','🌺','🥝','🦚','🦉','🍪','🪘','🥁','🧭','🧤','🔔','📚','🚕','🥨','🍎','🤖','🎮','🕶️','🧳']
const MINI_THEMES=[['🍓','🍒','🍉','🍑'],['🐯','🦊','🦁','🐱'],['🏀','⚽','🏐','🏈'],['🦋','🐝','🐞','🌸'],['🍕','🍔','🍟','🌮'],['💎','🔮','💫','🪩'],['🚕','🚙','🚌','🚗'],['🎧','🎵','🎸','🎺'],['🧁','🍰','🍩','🍪'],['🦜','🦚','🦩','🐦'],['🥭','🍋','🍑','🍍'],['🍎','🍏','🍐','🍊'],['🐶','🐱','🐭','🐹'],['🦕','🦖','🐊','🦎'],['🚀','🛸','🛰️','🌍'],['🪁','🎈','🎉','🎁'],['📕','📘','📗','📙'],['🎳','🎯','🎲','🧩'],['🍄','🌵','🌻','🌷'],['🌞','🌝','⭐','🌈']]
const MINI_COLOURS=['Red','Blue','Yellow','Green','Pink','Purple']
const MINI_INKS=['#ff5468','#68adff','#ffde57','#69fba5','#ff7fbd','#c3a0ff']
const MINI_READY_MS=3000,MINI_BREAK_MS=2100
let miniLocal=null
function isMini(i){return MINI_GAMES.has(i)}
function difficultyRank(){return {easy:0,normal:1,hard:2}[riotSettings.difficulty]??1}
function miniCount(i){
 if(i===52)return typeof rdCount==='function'?rdCount(riotSettings.depthRounds):7
 if(i===51)return 1
 if(i===10&&mode==='rare'&&role==='host')return 1
 if(i===19)return 3
 if(i===26)return difficultyRank()===2?4:3
 if([0,3,9,17,18,25,28,31].includes(i))return difficultyRank()===2?4:3
 return difficultyRank()===0?3:difficultyRank()===2?5:3
}
function initMini(i,entry){
 q.arc={stage:0,total:miniCount(i),history:[],stageDetails:[],stageRows:[],challenge:null,buzzer:null,entry:entry||null,settings:riotSettings.difficulty}
 if(i===19||i===29||i===45)q.groups=groups(players.map(p=>p.name))
}
function miniChoices(item,type='quiz',sec=8){
 return {type,prompt:item[0],options:shuffle(item.slice(1)),key:item[1],explain:questionExplanation(item),sec}
}
function makeMini(i,stage,diff){
 if(i===52)return rdChallenge(stage)
 if(i===51)return {type:'sprint',prompt:'Tap as fast as you can!',sec:6}
 const level=Math.min(2,diff+Math.floor((stage-1)/2));if(i>=41){let c=newMini(i,stage,diff);if(c)return c}
 if(i===0)return {type:'tap',prompt:'Tap the glowing lightning tile. Keep the combo alive!',size:9,goal:12+level*4,sec:5+level}
 if(i===1){const cols=MINI_COLOURS.slice(0,level===2?6:4),ink=Math.floor(Math.random()*cols.length);return {type:'ink',prompt:pick(cols.filter(x=>x!==cols[ink])).toUpperCase(),options:shuffle(cols),key:cols[ink],ink:MINI_INKS[ink],sec:5.5}}
 if(i===2)return oddVisualQuestion(Math.min(2,Math.max(0,diff-1)+stage-1))
 if(i===3){let wait=1900+Math.floor(Math.random()*3500);return {type:'reaction',prompt:'Only tap on GREEN',wait,fake:Math.floor(wait*.45),sec:(wait+2500)/1000}}
 if(i===4){let [target,...other]=uniquePrompt('count',RIOT_VISUAL_THEMES),size=[20,25,30][level],key=4+Math.floor(Math.random()*(Math.floor(size/2)-2)),display=shuffle(Array.from({length:size},(_,j)=>j<key?target:pick(other)));return {type:'count',prompt:'Count '+target,target,display,key:String(key),reveal:[4100,3600,3300][level],moving:level===2,sec:11}}
 if(i===5){let len=[8,9,11][level],symbols=stage%2===0&&level>0?'23456789ABCDEFGHJKLMNPQRSTUVWXYZ':'0123456789',display=Array.from({length:len},()=>symbols[Math.floor(Math.random()*symbols.length)]);if(display[0]==='0')display[0]='8';return {type:'echo',prompt:'Memorise the exact sequence',display,key:display.join(''),reveal:[5200,5000,4500][level],sec:13}}
 if(i===6)return addaNumber(i,level)
 if(i===7)return addaPuzzle(i,level)
 if(i===8)return decoderQuestion(level)
 if(i===9){let target=uniquePrompt('target-time',[3000,4000,5000,6000,7000,8000]);return {type:'target',prompt:'Tap after exactly '+(target/1000)+' seconds',target,sec:target/1000+4}}
 if(i===10){let row=stage===1&&q.arc.entry?remixSocial(rememberPrompt('rare',q.arc.entry)):funPrompt('rare','rare',[...rare,...riotRare]);return {type:'rare',prompt:row[0],options:shuffle(row.slice(1)),sec:14}}
 if(i===11)return reactionQuestion()
 if(i===13)return miniChoices(mixedContent('bank13',riotBank(13),generatedCricket),'quiz',12)
 if(i===12)return filmiQuestion();if([14,15].includes(i))return miniChoices(uniquePrompt('bank'+i,riotBank(i)),'quiz',11)
 if(i===16){let row=funPrompt('crowd','vote',riotBank(i));return {type:'crowd',prompt:row[0],options:shuffle(row.slice(1)),sec:14}}
 if(i===17){let size=[9,12,16][level];return {type:'number',prompt:'Tap the numbers in order',display:shuffle(Array.from({length:size},(_,j)=>j+1)),size,sec:9+level*2}}
 if(i===18)return {type:'mango',prompt:'🥭 +10 · ✨ +20 · 🌶️ / 🍋 −8',size:9,goal:60+level*20,sec:7+level}
 if(i===19)return {type:'duel',prompt:'Rock, paper or scissors?',options:['🪨 Rock','📄 Paper','✂️ Scissors'],sec:6}
 if(i===31&&stage%3===2)return addaPuzzle(i,level)
 if(i===31&&stage%3===0)return miniChoices(uniquePrompt('buzzer-emoji',riotEmoji),'buzzer',12)
 if(i===20||i===31){
  let x=Math.floor(Math.random()*[18,42,75][level])+8,y=Math.floor(Math.random()*[8,16,25][level])+3,op=pick(level===0?['+','−']:['+','−','×','÷']),v
  if(op==='−'){if(y>x)[x,y]=[y,x];v=x-y}else if(op==='×'){x=x%12+2;y=y%10+2;v=x*y}else if(op==='÷'){y=y%9+2;v=x%13+2;x=v*y}else v=x+y
  const opts=shuffle([v,...shuffle([-10,-4,-2,1,3,5,8,12]).map(z=>v+z).filter(z=>z>=0).slice(0,3)]).map(String)
  return {type:i===31?'buzzer':'quiz',prompt:x+' '+op+' '+y+' = ?',options:opts,key:String(v),explain:x+' '+op+' '+y+' = '+v,sec:i===31?12:7}
 }
 if(i===21){let size=[7,9,11][level],all=shuffle(RIOT_OBJECT_ATLAS),display=all.slice(0,size),key=pick(display);return {type:'missing',prompt:'Which object disappeared?',display,remaining:display.filter(x=>x!==key),options:shuffle([key,...similarMissingOptions(key,all.slice(size),3)]),key,reveal:3500+level*300,sec:10}}
 if(i===26){if(stage>1||level===2)return recallBoard(level);let scene=uniquePrompt('scene',riotScenes.map((_,i)=>i)),questions=shuffle(riotScenes[scene].questions).slice(0,3).map(row=>miniChoices(row));return {type:'scene',prompt:'Study '+riotScenes[scene].name,scene,sceneName:riotScenes[scene].name,questions,key:questions.map(x=>x.key),reveal:9000,sec:25}}
 if(i===27)return doublePortraitQuestion(level)
 if(i===28)return addaPuzzle(i,level)
 if(i===29){let item=funPrompt('mind','mind',riotSocial);return {type:'mind',prompt:item[0],options:shuffle(item.slice(1)),sec:14}}
 if(i===30)return addaOrder(level)
 if(i===32||i===33){let opts=['🔴','🟦','🟡','🟩','🟣','🔶'],size=[5,6,8][level],display=Array.from({length:size},()=>pick(opts));return {type:'pattern',prompt:i===33?'Remember, then reverse the sequence':'Memorise the colour sequence',display,options:opts,key:i===33?[...display].reverse():display.slice(),reverse:i===33,reveal:[4400,5000,5800][level],sec:17}}
 if(i===34){let words='JALEBI DHOKLA KULFI MATKA LADOO DOSAI LASSI KATORI KACHORI PAKORA RANGOLI SANGEET BARAAT MEHENDI KHICHDI VADAPAV PARATHA MISAL PANIPURI CHUTNEY CHIKKI MASALA PANEER KULCHA FALOODA GARBA DUPATTA SHERWANI ANARKALI RASGULLA VINDALOO CHAPATI KHAKHRA TANDOOR NAUTANKI TAMBOLA BIRYANI KABADDI DANDIYA DIWALI KIRANA'.split(' '),word=uniquePrompt('scramble',words.filter(w=>w.length>=5+level)),mixed=shuffle(word.split('')).join('');if(mixed===word)mixed=word.slice(1)+word[0];let possible=shuffle(words.filter(w=>w!==word&&w.split('').sort().join('')!==word.split('').sort().join(''))),similar=w=>20*(w.length===word.length)+[...w].filter(ch=>word.includes(ch)).length;let distract=possible.sort((a,b)=>similar(b)-similar(a)).slice(0,3);return {type:'quiz',prompt:'Unscramble: '+mixed.split('').join(' '),key:word,options:shuffle([word,...distract]),sec:11}}
 if(i===35)return addaCompare(level)
 if(i===36)return outlierQuestion(level)
 if(i===37)return addaPuzzle(i,level)
 if(i===38)return globeQuestion(level)
 if(i===39){const [prompt,key,a,b,explain]=uniquePrompt('adda-lie',addaLies);return {type:'quiz',prompt,key,options:shuffle([key,a,b]),explain,sec:16}}
 if(i===40)return roomMedianQuestion()
 throw Error('Unknown arcade game '+i)
}
function miniChallengeFor(i,stage,settings){const rank={easy:0,normal:1,hard:2}[settings]??1;let challenge=makeMini(i,stage,rank);challenge.level=Math.min(2,rank+Math.floor((stage-1)/2));return effectiveChallenge(i,challenge)}
function startMiniStage(){
 clearTimeout(timer);stopChairMusic()
 const a=q.arc
 if(a.stage===0&&isFastMini(q.i)&&['host','solo'].includes(role))return startFastMini()
 if(a.stage>=a.total)return finishMiniGame()
 if(q.i===52&&a.stage)a.depths=players.map(p=>({name:p.name,m:10*a.history.reduce((n,rs)=>n+(rs.find(r=>r.name===p.name)?.points||0),0)}))
 a.stage++;a.buzzer=null;a.buzzAt=null;a.breakMs=null;a.challenge=miniChallengeFor(q.i,a.stage,a.settings);a.stageRows=[];a.distribution=[];a.median=null
 q.sec=a.challenge.type==='buzzer'?a.challenge.buzzSec:a.challenge.sec;serial++;answers.clear()
 // Standard questions advance without another countdown. Timing games retain a deliberate cue.
 if(a.challenge.type==='target'||a.stage>1&&['reaction','buzzer'].includes(a.challenge.type)){
  phase='mini-ready';startAt=Date.now();broadcast();const id=serial
  timer=setTimeout(()=>{if(serial===id&&phase==='mini-ready')launchMiniStage()},MINI_READY_MS);return
 }
 launchMiniStage()
}
function launchMiniStage(){
 clearTimeout(timer);const a=q.arc;serial++;answers.clear();phase='play';startAt=Date.now();broadcast()
 const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='play')finishMiniStage()},q.sec*1000+(q.i===51?1450:650))
 if(role==='solo')for(const p of players.filter(x=>x.name!==me)){
  const c=a.challenge,delay=c.type==='sprint'?c.sec*1000:c.type==='buzzer'?c.buzzReadMs+250+Math.random()*1800:c.type==='reaction'?c.wait+250+Math.random()*800:c.type==='target'?c.target+300+Math.random()*650:c.reveal?c.reveal+600+Math.random()*1200:Math.min(c.sec*1000-400,700+Math.random()*2100)
  const raceTaps=c.type==="sprint"?botMiniValue(c):null;if(raceTaps!==null&&typeof sprintRoom==="function"){const room=sprintRoom();(room.botTotals??=new Map()).set(p.name,raceTaps)}
  setTimeout(()=>{if(serial!==id||phase!=='play')return;if(c.type==='buzzer'){recordMini(p.name,{kind:'buzz',ms:Math.round(delay)});if(a.buzzer===p.name)setTimeout(()=>{if(serial===id&&phase==='play')recordMini(p.name,{v:Math.random()<.78?c.key:pick(c.options),ms:Math.round(Date.now()-startAt)})},900+Math.random()*900)}else recordMini(p.name,{v:c.type==='target'?Math.round(delay):(raceTaps??botMiniValue(c)),ms:Math.round(delay)})},delay)
 }
}
function botMiniValue(c){
 if(c.type==='depth'){
  const all=rdBank(c.id).items
  return pick(all.filter(x=>x.tier<=2).length?all.filter(x=>x.tier<=2):all).name
 }
 if(c.type==='sprint')return Math.round(c.sec*(3+difficultyRank()+Math.random()*3))
 const correct=Math.random()<.72;if(c.type==='liar-entry')return {story:'A funny story about missing the bus.',truth:pick(['True','Invented'])};if(c.type==='confess')return 'I always pack extra snacks.';
 if(['tap','number','mango'].includes(c.type))return 35+Math.floor(Math.random()*66)
 if(c.type==='reaction')return Math.random()<.13?c.wait-100:c.wait+220+Math.floor(Math.random()*700)
 if(c.type==='target')return Math.round(c.target+(Math.random()-.5)*2500)
 if(c.type==='near')return Math.round(c.key*(.75+Math.random()*.5))
 if(c.type==='meter')return Math.max(0,Math.min(c.max,Math.round(c.typical*(.5+Math.random()))))
 if(c.type==='pattern')return correct?c.key:c.key.map((x,j)=>j===0?pick(c.options.filter(v=>v!==x)):x)
 if(c.type==='scene')return c.questions.map(x=>Math.random()<.65?x.key:pick(x.options))
 if(c.type==='double')return correct?c.key:shuffle(c.display.map((_,j)=>j)).slice(0,2)
 if(c.type==='timeline')return correct?c.key:shuffle(c.options)
 if(c.type==='risk')return Math.random()<.3?{safe:true}:{answer:correct?c.key:pick(c.options)}
 if(c.freeThought)return pick(firstThought.find(row=>row[0]===c.prompt).slice(1))
 if(['rare','crowd','duel','mind'].includes(c.type))return pick(c.options)
 if(c.type==='echo')return correct?c.key:c.key.slice(0,-1)+'X'
 if(c.type==='count')return correct?c.key:String(Math.max(0,Number(c.key)+pick([-2,-1,1,2])))
 if(c.type==='odd')return correct?c.key:Math.floor(Math.random()*c.options.length)
 return correct?c.key:pick(c.options)
}
function miniValid(c,v){
 if(c.type==='depth')return !!rdMatch(c.id,v)
 if(c.freeThought)return validThought(v)
 const t=c.type
 if(t==='sprint')return Number.isSafeInteger(v)&&v>=0
 if(isStoryEntry(c))return storyValue(c,v)
 if(['tap','number','mango'].includes(t))return Number.isInteger(v)&&v>=0&&v<=100
 if(['reaction','target','near'].includes(t))return Number.isInteger(v)&&v>=0&&v<=99999999
 if(t==='count')return typeof v==='string'&&/^[0-9]{1,8}$/.test(v)
 if(t==='echo')return typeof v==='string'&&/^[A-Z0-9]{1,14}$/i.test(v)
 if(t==='odd')return Number.isInteger(v)&&v>=0&&v<c.options.length
 if(t==='meter')return Number.isInteger(v)&&v>=0&&v<=c.max
 if(t==='pattern')return Array.isArray(v)&&v.length<=c.display.length&&v.every(x=>c.options.includes(x))
 if(t==='scene')return Array.isArray(v)&&v.length<=c.questions.length&&v.every((x,j)=>c.questions[j].options.includes(x))
 if(t==='double')return Array.isArray(v)&&v.length===2&&new Set(v).size===v.length&&v.every(x=>Number.isInteger(x)&&x>=0&&x<c.display.length)
 if(t==='timeline')return Array.isArray(v)&&v.length<=c.options.length&&new Set(v).size===v.length&&v.every(x=>c.options.includes(x))
 if(t==='risk')return v&&typeof v==='object'&&(v.safe===true||c.options.includes(v.answer))
 return c.options?.includes(v)
}
function recordMini(name,data){
 if(q?.arc?.flow&&phase==='play')return recordFastMini(name,data)
 if(phase!=='play'||!q?.arc||!players.some(p=>p.name===name&&p.online!==false)||answers.has(name)||!data||typeof data!=='object')return
 const a=q.arc,c=a.challenge,now=Date.now()-startAt
 if(!Number.isFinite(data.ms)||data.ms<0||data.ms>q.sec*1000+500||now>q.sec*1000+(c.type==='sprint'?1450:650))return
 if(c.type==='sprint'&&(data.ms<c.sec*1000-80||now<c.sec*1000-150))return
 if(c.type==='buzzer'&&data.kind==='buzz'){
  if(a.buzzer||now>c.buzzSec*1000||now<c.buzzReadMs-100||data.ms<c.buzzReadMs)return
  a.buzzer=name;a.buzzAt=Math.round(now);q.sec=(now+c.answerSec*1000)/1000;broadcast();clearTimeout(timer);const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='play')finishMiniStage()},c.answerSec*1000);return
 }
 if(c.type==='buzzer'&&name!==a.buzzer)return
 if(c.type==='depth'&&c.reveal&&(data.ms<c.reveal||now<c.reveal-150))return
 if(!miniValid(c,data.v))return
 if(c.type==='target'&&(data.v>c.sec*1000+400||data.v>data.ms+250))return
 if(isStoryEntry(c))data.v=c.type==='liar-entry'?{story:cleanStory(data.v.story),truth:data.v.truth}:cleanStory(data.v);let meta=data.meta&&typeof data.meta==='object'?Object.fromEntries(['hits','combo','misses','step','raw'].filter(k=>Number.isFinite(data.meta[k])).map(k=>[k,Math.max(0,Math.min(1000,Math.round(data.meta[k])))])):null;answers.set(name,{v:data.v,ms:Math.round(data.ms),meta})
 if(c.type==='buzzer'||players.filter(p=>p.online!==false).every(p=>answers.has(p.name)))finishMiniStage();else answerProgress()
}
function miniStageScores(c,people=players,ans=answers){
 if(c.type==='depth')return rdScore(c,people,ans)
 const vals=[...ans.values()].map(x=>x.v),t=c.type
 const dist=Object.create(null)
 if(['rare','crowd'].includes(t))for(const opt of c.options)dist[opt]=vals.filter(v=>v===opt).length
 const median=t==='meter'&&vals.length>=3?roomMedian(vals):null;if(t==='meter')for(const v of vals.slice().sort((a,b)=>a-b))dist[v]=(dist[v]||0)+1
 const nearBest=t==='near'&&vals.length?Math.min(...vals.map(x=>Math.abs(x-c.key))):Infinity
 const meterBest=median!==null?Math.min(...vals.map(v=>Math.abs(v-median))):Infinity
 return {median,distribution:Object.entries(dist),rows:people.map(p=>{
  const entry=ans.get(p.name);let pts=0,label='No answer',correct=0,attempt=0,reaction=null
  if(t==='meter'&&median===null)return {name:p.name,points:0,label:'Not enough answers (need 3)',detail:'Not scored · fewer than 3 estimates',correct:0,attempt:0,reaction:null,eligible:false}
  if(t==='story-guess'&&p.name===c.author)return {name:p.name,points:0,label:'Your story · not scored',detail:'Your story · not scored',correct:0,attempt:0,reaction:null,eligible:false};if(entry){const v=entry.v,ms=entry.ms;attempt=1;const speed=()=>Math.round(75+25*Math.max(0,1-Math.max(0,ms-(c.reveal||0))/Math.max(1500,c.sec*1000-(c.reveal||0))))
   if(t==='sprint'){
    const best=Math.max(0,...vals)
    correct=best>0&&v===best?1:0
    pts=correct?100:best?Math.min(99,Math.round(100*v/best)):0
    label=v+(v===1?' tap':' taps')
   }else if(['tap','number','mango'].includes(t)){pts=v;label=v+' / 100';correct=v>=70?1:0}
   else if(t==='reaction'){reaction=v-c.wait;pts=reaction<0?0:Math.max(0,100-Math.round(reaction/13));label=reaction<0?'Too early':reaction+' ms';if(reaction<0)reaction=null;correct=pts>0?1:0}
   else if(t==='target'){pts=Math.max(0,100-Math.round(Math.abs(v-c.target)/18));label=(v/1000).toFixed(2)+'s';correct=pts>=70?1:0}
   else if(t==='near'){let error=Math.abs(v-c.key);pts=error===0||(people.length>1&&error===nearBest)?100:Math.max(0,Math.min(90,Math.round(100-100*error/Math.max(1,c.key))));label=String(v)+' · answer '+c.key;correct=error===0?1:0}
   else if(t==='meter'){let error=Math.abs(v-median);pts=medianPoints(v,median,meterBest,c.max);label=v+' '+c.unit+' · '+error+' from median';correct=error===meterBest?1:0}
   else if(t==='pattern'){attempt=c.display.length;correct=c.key.filter((x,j)=>x===v[j]).length;pts=Math.round(100*correct/attempt);label=correct+'/'+attempt+' in position'}
   else if(t==='rare'){pts=Math.round(100/Math.max(1,dist[v]));label=v+' · '+dist[v]+' picked';correct=dist[v]===1?1:0}
   else if(t==='crowd'){pts=Math.round(100*dist[v]/Math.max(1,...Object.values(dist)));label=v+' · '+dist[v]+' picked';correct=pts===100?1:0}
   else if(t==='duel'||t==='mind'){const others=mine(q,p.name)?.members.filter(x=>x!==p.name&&people.some(y=>y.name===x))||[];pts=others.length?Math.round(others.reduce((sum,name)=>{const other=ans.get(name)?.v;if(c.freeThought)return sum+(thoughtKey(v)===thoughtKey(other)?speed():0);if(t==='mind')return sum+(other===v?100:0);if(other===undefined)return sum+100;return sum+[50,100,0][(c.options.indexOf(v)-c.options.indexOf(other)+3)%3]},0)/others.length):0;if(c.freeThought){
    const hits=others.filter(n=>thoughtKey(v)===thoughtKey(ans.get(n)?.v)).length
    label=v+' · '+hits+'/'+others.length+' matched';correct=hits&&hits===others.length?1:0
   }else{label=v+(t==='mind'?' · '+pts+'% match':' · '+pts+' pts');correct=pts===100?1:0}}
   else if(t==='risk'){pts=v.safe?50:v.answer===c.key?100:0;label=v.safe?'Played safe':v.answer+' · '+(pts?'risk paid off':'miss');correct=pts===100?1:0}
   else if(t==='scene'){attempt=c.questions.length;correct=c.key.filter((x,j)=>x===v[j]).length;pts=Math.round(100*correct/attempt);label=correct+'/'+attempt+' details'}
   else if(t==='timeline'){attempt=c.key.length;correct=c.key.filter((x,j)=>x===v[j]).length;pts=Math.round(100*correct/attempt);label=correct+'/'+attempt+' in position'}
   else if(t==='double'){attempt=2;correct=v.filter(x=>c.key.includes(x)).length;pts=correct===2?speed():0;label=correct===2?'Same person found!':'Different people selected'}
   else {correct=Number(t==='count'?Number(v)===Number(c.key):String(v).toUpperCase()===String(c.key).toUpperCase());pts=correct?(t==='buzzer'?100:speed()):0;label=t==='odd'?(correct?'Found it!':'Miss') : String(v)}
  }let detail=label;if(entry&&t==='tap'&&entry.meta)detail=(entry.meta.hits||0)+' hits · best combo '+(entry.meta.combo||0);if(entry&&t==='mango'&&entry.meta)detail=(entry.meta.hits||0)+' mangoes · '+(entry.meta.raw||0)+' raw points';if(entry&&t==='number'&&entry.meta)detail=Math.min(c.size,Math.max(0,(entry.meta.step||1)-1))+'/'+c.size+' correct taps';if(t==='near'&&entry)detail=entry.v+' · error '+Math.abs(entry.v-c.key);if(t==='echo'&&entry){let position=String(c.key).split('').filter((x,j)=>x.toUpperCase()===String(entry.v[j]||'').toUpperCase()).length;detail=position+'/'+String(c.key).length+' positions · '+entry.v} if(t==='duel'&&entry){let others=mine(q,p.name)?.members.filter(x=>x!==p.name&&people.some(y=>y.name===x))||[],w=0,l=0,d=0;for(let name of others){let v=ans.get(name)?.v;if(v===undefined){w++;continue}let result=[50,100,0][(c.options.indexOf(entry.v)-c.options.indexOf(v)+3)%3];if(result===100)w++;else if(result===50)d++;else l++}detail=entry.v+' · '+w+'W / '+l+'L / '+d+'D'}if(t==='buzzer'&&entry)detail=label+' · '+Math.round(entry.ms)+' ms from start';return {name:p.name,points:Math.max(0,Math.min(100,pts)),label,detail,correct,attempt,reaction,...(t==='rare'&&entry?{pick:entry.v}:{}),...(t==='target'&&entry?{offsetMs:entry.v-c.target}:{}),...(c.freeThought?{thought:entry?.v}:{})}
 }).sort((a,b)=>b.points-a.points)}
}
function miniStageDetail(c,sc,a={}){let key=c.key,answer=c.type==='scene'?c.questions.map((x,i)=>(i+1)+'. '+x.key).join(' · '):c.type==='odd'?'Tile '+(key+1):c.type==='double'?'Portraits '+key.map(x=>x+1).join(' & '):Array.isArray(key)?key.join(' → '):key==null?(c.type==='target'?c.target/1000+'s':c.type==='meter'?(sc.median!=null?'Room median: '+sc.median+' '+c.unit:'No median scored (need 3 estimates)'):''):String(key);return {type:c.type,prompt:c.prompt,answer,explain:c.type==='meter'?'The room’s middle estimate, not an official real-world fact.':c.explain||'',pair:c.type==='double'?c.key.map(j=>c.display[j]):undefined,distribution:sc.distribution,buzzer:a.buzzer,buzzAt:a.buzzAt}}
function finishMiniStage(){
 if(phase!=='play'||!q?.arc)return
 if(q.arc.flow)return fastMiniTick()
 clearTimeout(timer)
 const a=q.arc,c=a.challenge;if(isStoryEntry(c))return launchStoryGuess();const sc=miniStageScores(c)
 a.stageRows=sc.rows;a.distribution=sc.distribution;a.median=sc.median;a.history.push(sc.rows);a.stageDetails??=[];a.stageDetails.push(miniStageDetail(c,sc,a))
 if(c.type==='depth'){
  a.depths=players.map(p=>({name:p.name,m:10*a.history.slice(0,-1).reduce((n,rs)=>n+(rs.find(r=>r.name===p.name)?.points||0),0)}))
 }else if(a.stage>=a.total)return finishMiniGame()
 phase='mini-break';a.breakMs=c.type==='depth'?5400:['rare','target'].includes(c.type)?Math.min(4100,2400+players.length*110):qualityBreakDuration(c);startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='mini-break')startMiniStage()},a.breakMs)
}
function finishMiniGame(){
 if(phase==='results'||!q?.arc)return
 clearTimeout(timer);phase='results'
 const a=q.arc
 if(a.history.length&&a.history.every(rows=>rows.every(r=>r.eligible===false))&&a.challenge?.type==='meter')q.skipped='No challenge received three estimates.'
 results=players.map(p=>{
  const all=a.history.map(rows=>rows.find(r=>r.name===p.name)).filter(Boolean)
  const records=all.filter(r=>r.eligible!==false)
  const pts=Math.round(records.reduce((n,r)=>n+r.points,0)/Math.max(1,records.length)),correct=records.reduce((n,r)=>n+r.correct,0),attempt=records.reduce((n,r)=>n+r.attempt,0),react=records.map(r=>r.reaction).filter(v=>v!==null)
  p.score+=pts;return {name:p.name,points:pts,label:q.i===51?records[0]?.label:q.skipped||(!records.length?'No eligible challenges':all.length===1?records[0].label:all.map(r=>r.eligible===false?'—':r.points).join(' · ')+' → Avg '+pts),correct,attempt,reaction:react.length?Math.min(...react):null}
 }).sort((a,b)=>b.points-a.points)
 broadcast()
}
function voteMoment(c,dist){
 if(!['crowd','rare'].includes(c?.type)||!dist?.length)return ''
 const votes=dist.filter(([,n])=>n>0)
 if(!votes.length)return ''
 const rare=c.type==='rare'
 const count=(rare?Math.min:Math.max)(...votes.map(([,n])=>n))
 const picks=votes.filter(([,n])=>n===count).map(([label])=>label)
 const headline=picks.length>1?'Tied for '+(rare?'fewest':'most')+' votes':rare?'Rarest pick':'Room favourite'
 const title=picks.length>3?picks.length+' answers tied':picks.join(' · ')
 return '<div class=vote-moment><small>'+headline+' · '+count+(count===1?' vote':' votes')+(picks.length>1?' each':'')+'</small><strong>'+safeText(title)+'</strong><span>'+safeText(c.prompt)+'</span></div>'
}
function miniBreak(g){
 const a=g.arc,own=a.stageRows.find(x=>x.name===me),best=a.stageRows[0],dist=a.distribution||[],c=a.challenge,feedback=qualityBreakOutcome(own,c),shown=own||best
 const spotlight=typeof stageSpotlight==='function'?stageSpotlight(a):''
 const visual=spotlight||voteMoment(c,dist)||(c.freeThought?thoughtPair(g,a.stageRows):c.type==='meter'?medianReveal(a,c):c.type==='double'&&c.key?pairReveal(c.key.map(j=>c.display[j])):c.type==='odd'?'<div class=outlier-reveal>'+(c.emojiOnly?'<span class=odd-emoji>'+safeText(c.options[c.key])+'</span>':photoArt(c.options[c.key]))+'<strong>Tile '+(c.key+1)+'</strong></div>':'')
 const detail=c.type==='target'?'<div class=answer-reveal><span>Target time</span><strong>'+c.target/1000+'s</strong></div>':c.type==='scene'&&Array.isArray(c.key)?'<div class=answer-reveal><span>Correct details</span><strong>'+c.key.map(x=>gameArtText(x)).join(' · ')+'</strong></div>':c.type==='timeline'&&Array.isArray(c.key)?'<div class=answer-reveal><span>Correct order</span><strong>'+c.key.map(x=>gameArtText(x)).join(' → ')+'</strong></div>':c.key!==undefined&&!['odd','double','scene','timeline'].includes(c.type)?'<div class=answer-reveal><span>'+(['pattern','echo'].includes(c.type)?'Sequence':'Correct answer')+'</span><strong>'+gameArtText(Array.isArray(c.key)?c.key.join(' '):String(c.key))+'</strong></div>':''
 return '<div class="mini-reveal quality-reveal tone-'+feedback.tone+'"><small>Challenge '+a.stage+' / '+a.total+' complete</small><h2>'+safeText(feedback.label)+'</h2><div class="mini-points">'+(shown?.points||0)+'<small> / 100</small></div><p class=own-result>'+safeText(own?own.label:best?best.name+' leads this challenge':'No answers')+'</p>'+visual+detail+(c.explain?'<p class=answer-explain>'+safeText(c.explain)+'</p>':'')+(!spotlight&&dist.length&&c.type!=='meter'?'<div class="vote-distribution">'+dist.map(([label,count])=>'<div><span>'+safeText(label)+'</span><i><b style="width:'+100*count/Math.max(1,...dist.map(x=>x[1]))+'%"></b></i><strong>'+count+'</strong></div>').join('')+'</div>':'')+'<div class=break-next>Next challenge <strong id=miniBreakClock>'+Math.ceil((a.breakMs||qualityBreakDuration(c))/1000)+'</strong></div></div>'
}
function miniSubmit(v){
 if(locked||miniLocal?.watch||state?.phase!=='play')return
 const m=miniLocal;send({v,stage:state.q.arc.fastView?.stage,ms:Math.max(0,elapsed()),meta:m&&['tap','number','mango'].includes(m.c.type)?{hits:m.hits,combo:m.bestCombo,misses:m.misses,step:m.step,raw:m.raw}:null})
}
function miniRaw(data){
 if(role!=='player')recordMini(me,data)
 else {const id=state.id,p={type:'answer',id,value:data};conn?.send(p);const retry=()=>{if(state?.id===id&&state.phase==='play'&&!state.done.includes(me)&&!state.q.arc.buzzer&&elapsed()<state.q.sec*1000)conn?.send(p)};setTimeout(retry,350);setTimeout(retry,800);setTimeout(()=>{if(state?.id===id&&state.phase==='play'&&!state.q.arc.buzzer)requestRoomSync()},1250)}
}
function portraitTile(id,extra=''){return '<span class="riot-portrait '+extra+'" style="--px:'+(id%4*100/3)+'%;--py:'+(Math.floor(id/4)*50)+'%" aria-hidden=true></span>'}
function sceneTile(id){return '<div class="riot-scene" role=img aria-label="Study the illustrated room" style="--sx:'+(id%2*100)+'%;--sy:'+(Math.floor(id/2)*100)+'%"></div>'}
function miniButtons(opts,cls=''){
 const odd=cls.includes('odd-grid'),emoji=odd&&miniLocal.c.emojiOnly;
 if(emoji)return '<div class="mini-options '+cls+' emoji-odd'+qualityOptionClass(state.q.i,miniLocal.c)+'" style="--odd-cols:'+miniLocal.c.cols+'">'+opts.map((v,j)=>'<button '+(miniLocal.watch?'disabled':'')+' aria-label="Tile '+(j+1)+': '+safeText(v)+'" onclick="miniPick('+j+')"><span class=odd-emoji aria-hidden=true>'+safeText(v)+'</span></button>').join('')+'</div>';
 return '<div class="mini-options '+cls+qualityOptionClass(state.q.i,miniLocal.c)+'">'+opts.map((v,j)=>'<button '+(miniLocal.watch?'disabled':'')+' '+(odd?'aria-label="Tile '+(j+1)+'" class="'+(miniLocal.c.flips?.[j]?'art-flipped':'')+'"':'')+' data-choice="'+(v==='True'?'true':v==='False'?'false':v==='Invented'?'invented':'option')+'" onclick="miniPick('+j+')">'+gameArtText(v,{hide:odd,prop:miniLocal.c.type==='duel'})+'</button>').join('')+'</div>' 
}
function miniPick(j){
 if(locked||miniLocal.watch)return
 const c=state.q.arc.challenge
 if(c.type==='odd'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
  const tile=$('play')?.querySelectorAll?.('.odd-grid button')?.[j]
  if(tile){
   const rect=tile.getBoundingClientRect(),ring=document.createElement('div')
   ring.className='odd-pulse'
   ring.style.cssText='top:'+rect.top+'px;left:'+rect.left+'px;width:'+rect.width+'px;height:'+rect.height+'px'
   document.body.appendChild(ring);setTimeout(()=>ring.remove(),260)
  }
 }
 if(c.type==='pattern'){let m=miniLocal;if(m.selected.length>=c.display.length)return;m.selected.push(c.options[j]);riotFx('tap',m.selected.length);miniRenderBody();return}
 if(c.type==='scene'){
  const question=c.questions[miniLocal.sceneAnswers.length]
  if(!question)return
  miniLocal.sceneAnswers.push(question.options[j])
  if(miniLocal.sceneAnswers.length===c.questions.length)return miniSubmit(miniLocal.sceneAnswers)
  miniRenderBody()
 }else if(c.type==='risk'){miniSubmit({answer:c.options[j]})}
 else miniSubmit(c.type==='odd'?j:c.options[j])
}
function miniAnswerForm(){
 const t=miniLocal.c.type,echo=t==='echo',count=t==='count',label=echo?'Your sequence':count?'Number of matching pictures':state.q.i===42?'Total bill (₹)':'Your best estimate'
 return '<form class="mini-form studio-answer-form" onsubmit="event.preventDefault();miniText(this.answer.value)"><label for=miniInput>'+label+'</label><input name=answer id=miniInput autocomplete=off spellcheck=false required '+(echo?'maxlength=14 pattern="[A-Za-z0-9]+" autocapitalize=characters':'inputmode=numeric pattern="[0-9]{1,8}" maxlength=8')+' placeholder="'+(echo?'Enter sequence':count?'0':'Enter a number')+'" '+(miniLocal.watch?'disabled':'')+'><button class=hot '+(miniLocal.watch?'disabled':'')+'>Lock in →</button></form>'
}
function miniText(v){let c=miniLocal.c;if(c.type==='near'||c.type==='meter')miniSubmit(Number(v));else miniSubmit(v.trim().toUpperCase())}
function miniMemory(items,cls=''){return '<div class="memory '+cls+'">'+items.map((x,j)=>'<b style="--delay:'+j*18+'ms">'+gameArtText(x)+'</b>').join('')+'</div>'}
function sprintTap(event){
 const m=miniLocal
 if(!m||m.c.type!=='sprint'||m.watch||locked||state?.phase!=='play'||state.id!==m.id||elapsed()>=m.c.sec*1000)return
 if(event.type==='pointerdown'&&(!event.isPrimary||event.button!==0))return
 m.hits++
 setRoomText($('sprintTaps'),String(m.hits))
 const pad=$('sprintPad'),bar=$('sprintEnergy')
 if(bar?.style)bar.style.transform='scaleX('+((m.hits-1)%10+1)/10+')'
 if(m.hits%5===0&&pad?.parentElement?.animate&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
  pad.parentElement.animate([{outline:'5px solid #ffb994'},{outline:'24px solid transparent'}],{duration:300})
 }
 if(m.hits===1||m.hits%5===0)riotFx('tap')
}
function miniRenderBody(){
 const g=state.q,a=g.arc,c=a.challenge,m=miniLocal,t=c.type,el=$('play')
 if(!el)return
 if(t==='depth'){el.innerHTML=rdPlay(state,m.watch);rdOcean(state);return}
 el.dataset.mechanic=t;el.dataset.themed=qualityProfile(g.i)[0];
 let prompt=qualityQuestion(c,g.i),body=''
 if(t==='sprint'){
  el.innerHTML=prompt+'<div class=sprint-rim><button id=sprintPad aria-label="Tap to score" onpointerdown="sprintTap(event)" onkeydown="if(event.repeat)event.preventDefault()" onclick="if(!event.detail)sprintTap(event)" oncontextmenu="event.preventDefault()" '+(m.watch?'disabled':'')+'><strong id=sprintTaps>0</strong><span>TAPS</span></button></div><div class=sprint-energy aria-hidden=true><i id=sprintEnergy></i></div><div id=sprintRace></div><p class=sprint-note>'+(m.watch?'Highest tap count wins':'Keep tapping until the clock hits zero')+'</p>'
  return
 }
 if(isStoryEntry(c)){el.innerHTML=prompt+storyEntryMarkup(c,m.watch);return}if(t==='tap'||t==='mango'||t==='number'){el.innerHTML='<div class="mini-action-header"><strong id=miniScore>0</strong><small>'+(t==='number'?'NEXT NUMBER':'POINTS · GOAL '+c.goal)+'</small><span id=miniCombo></span></div>'+prompt+'<div id=miniPads class="mini-pads"></div>';miniDrawPads();return}
 if(t==='ink')body='<div class="ink-word" style="color:'+c.ink+'">'+safeText(c.prompt)+'</div>'+miniButtons(c.options),prompt='<h2 class="mini-question">Choose the INK colour</h2>'
 else if(t==='odd')body=miniButtons(c.options,'odd-grid cols-'+c.cols)
 else if(t==='reaction')body='<button id=miniSignal class="reaction-pad" '+(m.watch?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniSignalTap()" onclick="miniSignalTap()">WAIT…</button>'
 else if(t==='target'){prompt='<div id=targetCue class="target-cue" role=status>GO! Start counting now</div>';body='<div class="target-dial" aria-label="Target '+c.target/1000+' seconds"><span>'+c.target/1000+'s</span><small>TARGET TIME</small></div><p class=target-instruction>Count silently from GO. Tap STOP when you think '+c.target/1000+' seconds have passed.</p><button id=miniSignal class="target-stop" '+(m.watch?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniSignalTap()" onclick="miniSignalTap()">STOP</button>'}
 else if(t==='count'||t==='echo'||t==='missing'||t==='scene'||t==='pattern'){
  if(!m.revealed){body=t==='scene'?(c.board?miniMemory(c.board,'room-grid'):sceneTile(c.scene)):miniMemory(c.display,t==='echo'?'digits':t==='pattern'?'pattern-grid':(c.moving?'moving-memory':''));prompt='<div class=challenge-mode id=memoryCue>👀 WATCH · <span id=memoryClock></span></div><h2 class="mini-question">'+gameArtText(c.prompt)+'</h2><p class="mini-note">'+(t==='count'?'Count only matching pictures before they disappear.':t==='pattern'&&c.reverse?'Remember the order; you will enter it backwards.':c.board?'Remember what’s here, where it is and its neighbours.':'Memorise before it disappears.')+'</p>'}
  else if(t==='pattern'){prompt='<div class=challenge-mode>✍️ ANSWER NOW</div><h2 class=mini-question>'+(c.reverse?'Enter the sequence backwards':'Recreate the sequence')+'</h2>';body='<div class=pattern-answer>'+Array.from({length:c.display.length},(_,i)=>'<span>'+(m.selected[i]?gameArtText(m.selected[i]):'·')+'</span>').join('')+'</div>'+miniButtons(c.options,'pattern-picks')+'<div class=pair><button class=quiet '+(m.watch?'disabled':'')+' onclick="miniLocal.selected.pop();miniRenderBody()">Undo</button><button class=hot '+(m.watch||m.selected.length!==c.display.length?'disabled':'')+' onclick="miniSubmit(miniLocal.selected)">Lock sequence</button></div>'}
  else if(t==='missing')body='<p class=mini-note>One object is gone. Pick the one you remember.</p>'+miniMemory(c.remaining,'missing-grid')+miniButtons(c.options,'missing-picks')
  else if(t==='scene'){let j=m.sceneAnswers.length,q=c.questions[j];if(q){prompt='<small class="mini-note">Detail '+(j+1)+' / '+c.questions.length+'</small><h2 class="mini-question">'+gameArtText(q.prompt)+'</h2>';body=miniButtons(q.options)}else body='<h2>Details submitted</h2>'}
  else{body=t==='count'?numberDeck(c,m.watch):miniAnswerForm();prompt='<h2 class="mini-question">'+(t==='echo'?'Type the sequence':gameArtText(c.prompt))+'</h2>'}
 }
 else if(t==='near')body=numberDeck(c,m.watch)
 else if(t==='meter')body=numberDeck(c,m.watch)
 else if(t==='meme')body='<div class="meme-card">'+portraitTile(c.portrait)+'</div>'+miniButtons(c.options)
 else if(t==='double')body='<div class="pair-intro"><span>'+m.selected.length+' / 2 picked</span><small>Same face, different pose. Tap two portraits to lock.</small></div><div class="portrait-grid portrait-v15 cols-'+c.cols+(c.display.length>=12?' pair-hard':'')+'">'+c.display.map((x,j)=>'<button '+(m.watch?'disabled':'')+' aria-label="Portrait '+(j+1)+'" aria-pressed="'+m.selected.includes(j)+'" class="'+(m.selected.includes(j)?'selected':'')+'" onclick="miniSelect('+j+')">'+pairedPortrait(x)+'<span>'+(j+1)+'</span></button>').join('')+'</div><p class=mini-note>Tap the first portrait again if you want to change it.</p>'
 else if(t==='risk'){if(!m.risky){prompt='<h2 class="mini-question">'+safeText(c.topic||'Mystery question')+' · Bank 50 or risk it?</h2>';body='<div class="risk-choices"><button '+(m.watch?'disabled':'')+' onclick="miniSubmit({safe:true})"><strong>50</strong><span>Guaranteed points</span></button><button '+(m.watch?'disabled':'')+' onclick="miniLocal.risky=true;miniRenderBody()"><strong>100</strong><span>Correct or zero</span></button></div>'}else body=miniButtons(c.options)}
 else if(t==='timeline'){body='<div class="timeline-picked">'+(m.selected.length?m.selected.map((v,j)=>'<div><b>'+(j+1)+'</b>'+safeText(v)+'</div>').join(''):'<p>Tap cards in the correct order</p>')+'</div><div class="mini-options">'+c.options.map((v,j)=>'<button '+(m.watch||m.selected.includes(v)?'disabled':'')+' onclick="miniOrder('+j+')">'+safeText(v)+'</button>').join('')+'</div><div class=pair><button class=quiet '+(m.watch?'disabled':'')+' onclick="miniLocal.selected.pop();miniRenderBody()">Undo</button><button class=hot '+(m.watch||m.selected.length!==c.options.length?'disabled':'')+' onclick="miniSubmit(miniLocal.selected)">Lock order</button></div>'}
 else if(t==='buzzer'){
  prompt='<h2 class="mini-question">'+gameArtText(c.prompt)+'</h2>'
  if(!a.buzzer){let reading=elapsed()<c.buzzReadMs;body='<button id=buzzerButton class=buzzer-pad '+(m.watch||m.buzzed||reading?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniBuzz()" onclick="miniBuzz()">'+(m.buzzed?'BUZZING…':reading?'READ FIRST':'BUZZ!')+'</button><p class=mini-note id=buzzerNote>'+(m.buzzed?'Checking who buzzed first…':reading?'Read the question. Buzz opens in a moment.':'First to buzz gets the answer box.')+'</p>'}
  else if(a.buzzer===me&&!m.watch)body='<p class=mini-note>⚡ You won the buzzer. Answer now!</p>'+miniButtons(c.options)
  else body='<div class="mini-locked"><span>⚡</span><h2>'+safeText(a.buzzer)+' has the buzzer!</h2></div>'
 }
 else if(c.freeThought)body='<div id=liveDuel>'+duelStage(state)+'</div>'+(m.watch?'<p>Waiting for the answers…</p>':'<form class="mini-form thought-form" onsubmit="event.preventDefault();sendThought(this.thought.value)"><input name=thought id=thoughtInput maxlength=32 required autocomplete=off aria-label="Your answer" placeholder="First thing that comes to mind"><button class=hot>Lock answer</button></form>')
 else body=(t==='duel'||t==='mind'?'<div id=liveDuel>'+duelStage(state)+'</div>':'')+miniButtons(c.options)
 el.innerHTML=(c.reveal&&m.revealed&&t!=='pattern'?'<div class=challenge-mode>✍️ ANSWER NOW</div>':'')+prompt+body
}
function miniSelect(j){if(locked||miniLocal.watch)return;let a=miniLocal.selected,i=a.indexOf(j);if(i>=0)a.splice(i,1);else if(a.length<2)a.push(j);if(a.length===2){riotFx('tap',2);miniSubmit(a.slice());return}miniRenderBody();ping(630,7)}
function miniOrder(j){if(locked||miniLocal.watch)return;let v=miniLocal.c.options[j];if(!miniLocal.selected.includes(v))miniLocal.selected.push(v);miniRenderBody();ping(640,6)}
function miniBuzz(){if(locked||miniLocal.watch||miniLocal.buzzed||state.q.arc.buzzer||elapsed()<miniLocal.c.buzzReadMs)return;miniLocal.buzzed=true;riotFx('buzzer');miniRaw({kind:'buzz',ms:Math.max(0,elapsed())});miniRenderBody()}
function miniSignalTap(){if(locked||miniLocal.watch||state?.phase!=='play')return;let c=miniLocal.c;if(c.type==='target'){if(!Number.isFinite(miniLocal.targetStart))return;miniSubmit(Math.max(0,Math.round(performance.now()-miniLocal.targetStart)));return}miniSubmit(Math.max(0,Math.round(elapsed())))}
function miniDrawPads(){
 const m=miniLocal,c=m.c,el=$('miniPads')
 if(!el)return
 let items=c.type==='number'?c.display:Array.from({length:c.size},(_,j)=>c.type==='tap'?(j===m.target?'⚡':'·'):(j===m.target?(m.gold?'✨':'🥭'):j%3===0?'🍋':'🌶️'))
 const cls='mini-pads cols-'+(c.size===16?4:c.size===12?4:3)
 if(el.className!==cls)el.className=cls
 // Keep target buttons mounted during rapid play. Only changed cells repaint.
 if(!el.children||el.children.length!==items.length)el.innerHTML=items.map((x,j)=>'<button onpointerdown="if(event.isPrimary&&event.button===0)miniPad('+j+')" onclick="if(!event.detail)miniPad('+j+')">'+gameArtText(x,{prop:true})+'</button>').join('')
 items.forEach((x,j)=>{const b=el.children?.[j];if(!b)return;const k=c.type==='number'&&x<m.step?'done':j===m.target&&c.type!=='number'?'active':'',disabled=m.watch||c.type==='number'&&x<m.step;if(b.className!==k)b.className=k;if(b.disabled!==disabled)b.disabled=disabled;if(b.dataset.art!==String(x)){b.dataset.art=String(x);b.innerHTML=gameArtText(x,{prop:true});b.setAttribute?.('aria-label',RIOT_ART_NAMES[x]||String(x))}})
 setRoomText($('miniScore'),c.type==='number'?Math.min(m.step,c.size)+' / '+c.size:Math.round(m.raw))
 setRoomText($('miniCombo'),m.combo>=3?'🔥 '+m.combo+' combo':'')
}
function miniPad(j){
 const m=miniLocal,c=m.c;if(locked||m.watch||elapsed()>=c.sec*1000)return
 if(c.type==='number'){qualityPadFeedback(j,c.display[j]===m.step);if(c.display[j]!==m.step){m.misses++;riotFx('miss');return}m.step++;m.combo++;m.hits++;m.bestCombo=Math.max(m.bestCombo,m.combo);riotFx('tap',m.combo);if(m.step>c.size)return miniSubmit(Math.max(70,100-Math.round(elapsed()/(c.sec*1000)*20)-m.misses*2));miniDrawPads();return}
 qualityPadFeedback(j,j===m.target);if(j===m.target){m.combo++;m.hits++;m.bestCombo=Math.max(m.bestCombo,m.combo);m.raw+=c.type==='tap'?1+(m.combo%4===0?1:0):m.gold?20:10;riotFx('tap',m.combo)}else{m.combo=0;m.misses++;m.raw=Math.max(0,m.raw-(c.type==='mango'?8:1));riotFx('miss')}
 m.target=pick(Array.from({length:c.size},(_,x)=>x).filter(x=>x!==m.target));m.gold=Math.random()<.19;miniDrawPads()
 if(m.raw>=c.goal)miniSubmit(100)
}
function renderMini(g,watch,previousPhase){
 const c=g.arc.challenge
 miniLocal={id:state.id,c,watch,revealed:!c.reveal||elapsed()>=c.reveal,selected:[],sceneAnswers:[],risky:false,buzzed:false,lastBuzz:g.arc.buzzer,raw:0,step:1,misses:0,combo:0,hits:0,bestCombo:0,lastTick:4,target:Math.floor(Math.random()*9),gold:false,lastMove:elapsed()}
 if(g.arc.buzzer&&g.arc.buzzer!==me)miniLocal.buzzed=true
 miniRenderBody()
 if(c.type==='depth'){if(c.reveal&&!miniLocal.revealed&&elapsed()<900)riotFx('watch');miniTick();beat=setInterval(miniTick,80);return}
 if(c.type==='target'){
  // Time from the actual local GO render, not from when the host sent the packet.
  const fresh=previousPhase==='mini-ready'||previousPhase==='intro',lag=Math.max(0,elapsed())
  miniLocal.targetStart=performance.now()-(fresh?0:lag)
  if(!fresh&&lag>1500&&$('targetCue')){$('targetCue').textContent='You rejoined after GO · watch this challenge';miniLocal.watch=true;let b=$('miniSignal');if(b)b.disabled=true}
  if(fresh||lag<1200){riotFx('go');$('targetCue')?.classList.add('go-flash')}
 }else if(c.reveal&&!miniLocal.revealed&&elapsed()<1200){riotFx('watch')}else if(c.type!=='reaction'&&!c.reveal&&elapsed()<1200&&(!g.arc.fastView||g.arc.stage===1)){const el=$('play');let cue=document.createElement('div');cue.className='live-cue';cue.textContent='GO!';el.prepend(cue);setTimeout(()=>{if(cue.isConnected)cue.textContent='IN PLAY'},850)}
 miniTick();beat=setInterval(miniTick,40)
}
function syncMini(s){
 if(!miniLocal||miniLocal.id!==s.id||s.q?.arc?.challenge?.type!=='buzzer')return
 if(miniLocal.lastBuzz!==s.q.arc.buzzer){miniLocal.lastBuzz=s.q.arc.buzzer;riotFx('buzzer');miniRenderBody()}
}
function miniTick(){
 const m=miniLocal;if(!m||!state?.q?.arc||state.id!==m.id)return
 const c=m.c,a=state.q.arc,t=elapsed(),left=Math.max(0,state.q.sec*1000-t)
 if(c.type==='sprint'&&typeof sprintPulse==='function')sprintPulse(m,t,left)
 setRoomText($('clock'),c.type==='target'?'TIMER HIDDEN':c.reveal&&!m.revealed?'WATCH':c.type==='reaction'&&t<c.wait?'WAIT':c.type==='buzzer'&&!a.buzzer?(t<c.buzzReadMs?'READ':'BUZZ'):(left/1000).toFixed(1)+'s')
 if($('bar')){$('bar').hidden=c.type==='target'||c.type==='reaction'&&t<c.wait||c.type==='buzzer'&&!a.buzzer;let fraction=c.reveal&&!m.revealed?Math.max(0,(c.reveal-t)/c.reveal):left/(state.q.sec*1000);$('bar').style.transform='scaleX('+fraction+')'}
 setRoomText($('memoryClock'),Math.max(0,Math.ceil((c.reveal-t)/1000))+'s');if(c.type==='target'&&$('targetCue')&&performance.now()-m.targetStart>1300&&$('targetCue').classList.contains('go-flash')){$('targetCue').classList.remove('go-flash');$('targetCue').textContent='TIMER RUNNING · Tap STOP at the target'}
 if(c.type==='buzzer'&&!a.buzzer&&t<c.buzzReadMs&&$('buzzerNote'))setRoomText($('buzzerNote'),'Read first · buzz opens in '+Math.ceil((c.buzzReadMs-t)/1000)+'s');if(c.type==='buzzer'&&!a.buzzer&&$('buzzerButton')&&t>=c.buzzReadMs&&!m.buzzed&&!m.buzzOpened){m.buzzOpened=true;$('buzzerButton').textContent='BUZZ!';$('buzzerButton').disabled=m.watch;if($('buzzerNote'))$('buzzerNote').textContent='BUZZ NOW · First to buzz gets the answer box';riotFx('buzzer')}
 if(c.type==='reaction'&&$('miniSignal')){let sig=$('miniSignal'),cue=t>=c.wait?'GO':t>=c.fake&&t<c.fake+320?'FAKE':'WAIT';if(sig.dataset.cue!==cue){sig.dataset.cue=cue;sig.textContent=cue==='GO'?'GO!':cue==='FAKE'?'NOT YET!':'WAIT…';if(cue==='GO')riotFx('go');else if(cue==='FAKE')riotFx('miss')}}
 if(c.reveal&&!m.revealed&&t>=c.reveal){m.revealed=true;riotFx('answer');miniRenderBody()}qualitySyncCue(c,m,t);if(left>0&&Math.ceil(left/1000)<m.lastTick&&c.type!=='target'&&c.type!=='reaction'){m.lastTick=Math.ceil(left/1000);riotFx('last',m.lastTick)}
 if(c.type==='mango'&&t-m.lastMove>650&&!locked){m.lastMove=t;m.target=pick(Array.from({length:c.size},(_,j)=>j).filter(x=>x!==m.target));m.gold=Math.random()<.19;miniDrawPads()}
 if(left<=0){clearInterval(beat);if(m.watch||locked)return;if(c.type==='sprint')return miniSubmit(m.hits);if(c.type==='depth'){let match=rdMatch(c.id,$('rdInput')?.value);if(match)return miniSubmit(match.item.name);if($('play'))$('play').innerHTML=rdPlay(state,false,'Time’s up');return}if(c.freeThought&&validThought($('thoughtInput')?.value))return sendThought($('thoughtInput').value);riotFx('miss')
  if(['tap','mango'].includes(c.type))miniSubmit(Math.min(100,Math.round(100*m.raw/c.goal)))
  else if(c.type==='number')miniSubmit(Math.max(0,Math.round(80*(m.step-1)/c.size-m.misses*2)))
  else if(c.type==='scene'&&m.sceneAnswers.length)miniSubmit(m.sceneAnswers)
  else if(c.type==='pattern'&&m.selected.length)miniSubmit(m.selected)
  else if(c.type==='timeline'&&m.selected.length)miniSubmit(m.selected)
  else if(c.type==='double'&&m.selected.length===2)miniSubmit(m.selected)
  else {locked=true;if(state.q.arc.fastView){$('play').innerHTML=fastPendingMarkup('expired');requestRoomSync()}else{$('play').innerHTML=qualityWaitMarkup('expired');startQualityWaiting(state,'expired')}}
 }
}
function miniReadyMarkup(s){
 const a=s.q.arc,c=a.challenge,t=c.type
 let hint=t==='story-guess'?'Read the anonymous response. Choose your answer when the challenge opens.':t==='target'?'Start counting only at GO. Tap STOP after the target time.':t==='reaction'?'Wait for the green signal. A yellow flash is not GO.':c.reveal?'Study the display first. Enter your answer when it changes.':t==='buzzer'?'Read the question, then buzz first for the right to answer.':s.q.hint
 return '<div class=mini-ready-card><small>'+safeText(s.q.title)+' · CHALLENGE '+a.stage+' / '+a.total+'</small><h2>'+ (t==='target'?'Get ready to count':'Next challenge')+'</h2>'+(t==='target'?'<div class=target-preview>'+c.target/1000+'s</div><small>TARGET TIME</small>':'<span class=show-icon>'+gameArtText(icons[s.q.i],{prop:true})+'</span>')+'<p>'+safeText(hint)+'</p><div class=count-orbit><div id=miniReadyCount class=big>3</div></div><div class=count-pips>'+[3,2,1].map(x=>'<i data-count="'+x+'" class=pending></i>').join('')+'</div><small>Wait for the start signal</small></div>'
}
function startMiniReadyUI(s){
 const origin=performance.now()-(s.elapsed||0);let last=-1
 function tick(){let el=$('miniReadyCount');if(!el)return;let n=Math.max(0,Math.ceil((MINI_READY_MS-(performance.now()-origin))/1000));if(n===last)return;last=n;el.textContent=n||'STARTING…';el.classList.toggle('is-starting',!n);el.classList.remove('count-burst');void el.offsetWidth;el.classList.add('count-burst');document.querySelectorAll('.count-pips i').forEach(x=>x.classList.toggle('pending',+x.dataset.count<=n));if(n>0)riotFx('count',n)}
 tick();beat=setInterval(tick,45)
}


/* V19: host-authoritative, individually paced challenges.
   Each participant gets the next question immediately after a valid answer.
   The host retains exact per-player clocks and answers; points/keys are
   revealed only when the whole game finishes. Shared/social and timing
   games keep their synchronized mechanics. */
const FAST_MINI_GAMES=new Set([0,1,2,4,5,6,7,8,12,17,18,20,21,26,27,28,30,32,33,34,35,36,37,38,39,42,48,50])
const FAST_GRACE_MS=650
function isFastMini(i){return FAST_MINI_GAMES.has(i)&&!RIOT_RETIRED_GAMES.has(i)}
function startFastMini(){
 clearTimeout(timer);stopChairMusic()
 const a=q.arc
 const questions=Array.from({length:a.total},(_,j)=>miniChallengeFor(q.i,j+1,a.settings)),now=Date.now()
 a.flow={questions,entries:players.map(p=>({name:p.name,stage:1,startedAt:now,records:[]}))}
 a.stage=1;a.challenge=questions[0];a.stageRows=[];a.distribution=[];a.median=null;a.buzzer=null;a.breakMs=null
 q.sec=questions[0].sec;serial++;answers.clear();phase='play';startAt=now
 broadcast();for(const e of a.flow.entries)scheduleFastBot(e)
 armFastTimer()
}
function fastChallenge(e,a=q.arc){return a.flow?.questions[e.stage-1]}
function fastDeadline(e,a=q.arc){const c=fastChallenge(e,a);return c?e.startedAt+c.sec*1000+FAST_GRACE_MS:Infinity}
function fastFind(name,a=q.arc){return a.flow?.entries.find(x=>x.name===name)}
function armFastTimer(){
 clearTimeout(timer)
 if(phase!=='play'||!q?.arc?.flow)return
 let a=q.arc,deadline=Math.min(...a.flow.entries.filter(e=>players.some(p=>p.name===e.name&&p.online!==false)).map(e=>fastDeadline(e,a)))
 if(!Number.isFinite(deadline))return
 const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='play'&&q?.arc?.flow)fastMiniTick()},Math.max(10,deadline-Date.now()))
}
function scheduleFastBot(e){
 if(role!=='solo'||e.name===me||phase!=='play')return
 const a=q.arc,c=fastChallenge(e,a);if(!c)return
 const id=serial,stage=e.stage,delay=Math.min(c.sec*1000-100,c.reveal?c.reveal+600+Math.random()*1000:600+Math.random()*1800)
 setTimeout(()=>{if(serial!==id||phase!=='play'||q?.arc?.flow!==a.flow||e.stage!==stage)return;recordFastMini(e.name,{stage,v:botMiniValue(c),ms:Math.round(delay)})},Math.max(0,delay))
}
function advanceFastEntry(e,record,at=Date.now()){
 const a=q.arc;if(e.stage>a.total)return
 e.records.push(record);e.stage++;e.startedAt=at
 if(e.stage>a.total)answers.set(e.name,true)
 else scheduleFastBot(e)
}
function fastMeta(meta){return meta&&typeof meta==='object'?Object.fromEntries(['hits','combo','misses','step','raw'].filter(k=>Number.isFinite(meta[k])).map(k=>[k,Math.max(0,Math.min(1000,Math.round(meta[k])))])):null}
function recordFastMini(name,data){
 if(phase!=='play'||!q?.arc?.flow||!data||typeof data!=='object'||!players.some(p=>p.name===name&&p.online!==false))return false
 const a=q.arc,e=fastFind(name,a),c=e&&fastChallenge(e,a)
 // The stage token prevents a delayed retry/double-tap from answering the next question.
 if(!e||!Number.isInteger(data.stage))return false
 // A guest may retry when the acknowledgement packet was lost. Resend the
 // latest room state (bounded) instead of ever applying that old answer twice.
 if(data.stage!==e.stage){if(data.stage<e.stage&&Date.now()-(e.lastAckAt||0)>=300){e.lastAckAt=Date.now();queueRoomUpdate('full',35)}return false}
 if(!c)return false
 const now=Date.now(),elapsed=now-e.startedAt
 if(!Number.isFinite(data.ms)||data.ms<0||data.ms>c.sec*1000+500||now>fastDeadline(e,a)||data.ms>elapsed+400)return false
 // Keep memorisation and watch phases intact; never permit an early answer.
 if(c.reveal&&(elapsed<c.reveal-100||data.ms<c.reveal-100))return false
 if(!miniValid(c,data.v))return false
 advanceFastEntry(e,{v:data.v,ms:Math.round(data.ms),meta:fastMeta(data.meta)},now);e.lastAckAt=now
 if(fastAllDone())finishFastMini();else{if(name===me||role==='solo')broadcast();else queueRoomUpdate('full',35);armFastTimer()}
 return true
}
function fastAllDone(){
 const a=q?.arc;if(!a?.flow)return false
 return players.filter(p=>p.online!==false).every(p=>{const e=fastFind(p.name,a);return !e||e.stage>a.total})
}
function fastMiniTick(forceBroadcast=false){
 if(phase!=='play'||!q?.arc?.flow)return
 const a=q.arc,now=Date.now();let changed=false
 // Advance only expired players, not the whole room. Missing answers count zero.
 for(const e of a.flow.entries){
  if(!players.some(p=>p.name===e.name&&p.online!==false))continue
  while(e.stage<=a.total&&fastDeadline(e,a)<=now){const nextAt=fastDeadline(e,a);advanceFastEntry(e,null,nextAt);changed=true}
 }
 if(fastAllDone())return finishFastMini()
 if(changed||forceBroadcast)broadcast()
 armFastTimer()
}
function finishFastMini(){
 if(phase!=='play'||!q?.arc?.flow)return
 clearTimeout(timer)
 const a=q.arc,flow=a.flow
 a.history=[];a.stageDetails=[]
 for(let j=0;j<a.total;j++){
  const c=flow.questions[j],entries=new Map()
  for(const e of flow.entries){if(e.records[j]&&players.some(p=>p.name===e.name))entries.set(e.name,e.records[j])}
  const sc=miniStageScores(c,players,entries)
  a.history.push(sc.rows);a.stageDetails.push(miniStageDetail(c,sc));a.stageRows=sc.rows;a.distribution=sc.distribution;a.median=sc.median
 }
 a.stage=a.total;a.challenge=flow.questions[a.total-1];q.sec=a.challenge.sec
 delete a.flow;delete a.flowLive
 finishMiniGame()
}
function fastRedactedChallenge(c){
 const out=JSON.parse(JSON.stringify(c))
 for(const k of ['key','author','explain','typical'])delete out[k]
 out.questions?.forEach(x=>{delete x.key;delete x.explain;delete x.author;delete x.typical})
 return out
}
function publicFastFlow(a){
 const now=Date.now(),flow=a.flow,entries=flow.entries.filter(e=>players.some(p=>p.name===e.name))
 // One copy per currently reached stage. No unopened questions, score keys,
 // private answers, session deadlines or future question banks in the payload.
 const stages=[...new Set(entries.filter(e=>e.stage<=a.total).map(e=>e.stage))]
 return {players:entries.map(e=>({name:e.name,stage:e.stage,elapsed:Math.max(0,now-e.startedAt)})),challenges:stages.map(stage=>({stage,challenge:fastRedactedChallenge(flow.questions[stage-1])}))}
}
function personalFastView(s){
 const a=s?.q?.arc;if(s?.phase!=='play'||!a||(!a.flow&&!a.flowLive))return s
 const live=a.flow?publicFastFlow(a):a.flowLive,entry=live.players.find(e=>e.name===me),spectator=!entry,finished=!!entry&&entry.stage>a.total
 const stage=spectator?0:entry.stage,c=live.challenges.find(x=>x.stage===stage)?.challenge||null
 return {...s,elapsed:entry?.elapsed||0,q:{...s.q,sec:c?.sec||1,arc:{...a,flow:undefined,flowLive:live,stage:stage||1,challenge:c,fastView:{stage,total:a.total,finished,spectator}}}}
}
function fastPendingMarkup(mode){
 return '<div class="fast-pending" role=status><span aria-hidden=true>'+(mode==='expired'?'⌛':'✓')+'</span><strong>'+(mode==='expired'?'Time’s up':'Locking your answer…')+'</strong><small>Loading your next question</small></div>'
}
function renderFastProgress(s){
 const el=$('play');if(!el)return
 const own=s.q.arc.fastView.finished
 el.dataset.mechanic='flow-progress';el.innerHTML='<div class=fast-finished><span class=fast-finished-icon aria-hidden=true>'+(own?'✓':'◉')+'</span><h2>'+(own?'You’re finished!':'Game in progress')+'</h2><p>'+(own?'All your answers are locked. The final scores will appear when the room finishes.':'Players are moving through their own questions.')+'</p>'+waitPanel(s)+'</div>'
 setRoomText($('clock'),own?'DONE':'LIVE');if($('bar'))$('bar').hidden=true
}
// Use one form for touch, hardware keyboards and assistive technology.
function numberDeck(c,watch){
 const meter=c.type==='meter',max=meter?Number(c.max):99999999
 const hint=meter?'Closest to the median wins · 0–'+max+' '+c.unit:c.type==='count'?'Matching pictures':state.q.i===42?'Bill total in ₹':'Closest answer wins'
 const keys=['1','2','3','4','5','6','7','8','9','back','0']
 return '<form class="digit-deck" onsubmit="event.preventDefault();sendDigits(this)"><label for=miniInput>'+safeText(hint)+'</label><input id=miniInput name=answer autocomplete=off type=text inputmode=none pattern="[0-9]+" required maxlength="'+String(max).length+'" data-limit="'+max+'" placeholder="?" oninput="checkDigits(this.form)" '+(watch?'disabled':'')+'><div class=digit-keys>'+keys.map(k=>'<button type=button value="'+k+'" '+(watch?'disabled':'')+' onclick="pressDigit(this.form,this.value)" '+(k==='back'?'aria-label="Delete last digit"':'')+'>'+(k==='back'?'⌫':k)+'</button>').join('')+'<button type=submit disabled>Send</button></div></form>'
}
function checkDigits(form){
 const input=form.elements.answer,v=input.value
 const valid=/^[0-9]+$/.test(v)&&v.length<=input.maxLength&&Number(v)<=Number(input.dataset.limit)
 form.querySelector('[type=submit]').disabled=!valid||input.disabled
 input.setAttribute('aria-invalid',String(!valid&&v.length>0))
 return valid&&!input.disabled
}
function pressDigit(form,key){
 const input=form.elements.answer
 if(input.disabled||locked)return
 if(key==='back')input.value=input.value.slice(0,-1)
 else if(input.value.length<input.maxLength)input.value+=key
 checkDigits(form)
}
function sendDigits(form){
 if(checkDigits(form))miniText(form.elements.answer.value)
}

// Indian party rounds. All information needed to solve a puzzle is on the card.
// topic | question | correct | three distractors | reveal
const addaRows=s=>s.trim().split('\n').map(line=>line.split('|'))
const addaLogic=addaRows(`
Local train|Imagine a local that skips every second stop after Dadar. It stops at the first one. How many of the next 9 does it skip?|4|5|3|6|It skips stops 2, 4, 6 and 8.
Shaadi photos|You are 8th from the left and 11th from the right in a single row. How many people are in the photo?|18|19|20|17|You appear in both counts, so subtract one.
Lift logic|The society lift takes 12 seconds from floor 1 to 4. At the same speed, no stops, floor 1 to 10 takes…|36 s|30 s|40 s|48 s|Three gaps take 12 seconds. Nine gaps take 36.
Chai run|The chai stall gives a free cup for every 4 paid cups. What is the fewest paid cups needed to serve 19 people one each?|16|15|14|18|15 paid gets only 18 cups. 16 paid gets 20.
Auto queue|Neha overtakes the person in second place in the race to the last auto. What place is she in now?|Second|First|Third|Fourth|She takes the place of the person she passes.
Last laddoo|A box has 5 besan and 7 motichoor laddoos. Picking blind, how many guarantee at least one of each?|8|6|7|9|You could pick all 7 motichoor before the first besan.
Tiffin mix-up|Three dabbas have different owners. Exactly two went to the wrong people. How many people got their own lunch?|1|0|2|3|Two swapped lunches. The third stayed put.
Movie seats|Seats 14 through 26 are booked for the cousins. Seat 20 is empty. How many cousins are sitting there if all others are full?|12|11|13|14|There are 13 seats including both ends, minus the empty one.
Gully cricket|A batter gets 48 runs from just fours and sixes. Exactly 6 fours. How many sixes?|4|6|3|5|Six fours make 24. Four sixes supply the other 24.
Festival lights|A garland repeats red, gold, blue, blue. If bulb 1 is red, what colour is bulb 46?|Gold|Red|Blue|Cannot tell|44 bulbs make 11 full blocks. Bulb 46 is second in the next block.
Tambola night|Prizes on multiples of 6 and multiples of 8. Which tambola call first wins both?|24|14|36|48|24 is the first positive multiple of both 6 and 8.
Cousin maths|Asha has twice as many cousins at the table as siblings. There are 10 people including Asha, all others are her cousins or siblings. How many siblings?|3|4|5|6|Nine relatives split into three equal parts. One part is siblings.
Wedding gifts|Four cousins each give every other cousin one envelope. How many envelopes change hands?|12|6|16|8|Each of four gives three. Giving in both directions counts twice.
Dosa counter|Two tawas cook two dosas in 3 minutes. Six identical tawas cook 12 dosas in how many minutes?|6|9|12|18|Six dosas per batch, two batches.
Kitty party|Everyone at a kitty party shakes hands once with everyone else. There are 15 handshakes. How many people?|6|5|8|7|Six people have five partners each. Divide by two to avoid double counting.
Luggage tags|From bag numbers 1 to 30, how many times do you write the digit 2?|13|12|11|10|Ten times in the twenties, plus the units digit in 2, 12 and 22.
Buffet detective|Ravi ate neither idli nor poha. Mira ate poha. The third dish was upma. Each of three friends ate a different dish. What did Dev eat?|Idli|Upma|Poha|Cannot tell|Ravi had upma, Mira had poha, leaving idli.
Bus seats|Nia sits immediately left of Jay. Jay is immediately left of Pia. All face forward. Who is two seats right of Nia?|Pia|Jay|Nia|Cannot tell|From left to right: Nia, Jay, Pia.
Missed call|It is Thursday. Your aunt called the day before yesterday and will call 10 days after that call. Which day will she call?|Friday|Sunday|Tuesday|Saturday|The first call was Tuesday. Ten days later is Friday.
Chai code|In a family code CHAI becomes DIBJ. Each letter moves forward one. How do you write DOSA?|EPTB|EPUB|ENRB|DPTB|D to E, O to P, S to T, A to B.
Sangeet slots|A duet must go after the solo but before the finale. The cousins open. With just these four acts, what comes second?|Solo|Duet|Finale|Cousins|The remaining three are fixed: solo, duet, finale.
Parcel puzzle|If the courier comes, the bell always rings. The bell rang. Did the courier definitely come?|Cannot tell|Definitely yes|Definitely no|Only if twice|Someone else might have rung the bell.
Last slice|A pizza is cut into 8 equal slices. You eat half, then Jay eats half of what remains. What fraction is left?|One quarter|One half|One eighth|None|After four slices go, Jay takes two of the remaining four.
Society election|Three candidates got 45, 39 and 16 votes. Fewest votes that must switch from first to second for second to win outright?|4|3|6|7|Three switches tie it. Four make it 41 to 43.
Wedding tables|A straight row of 5 identical square tables is pushed together edge to edge. One guest per exposed side. How many guests fit?|12|10|14|16|Each of four joins hides two of the original 20 sides.
The late friend|At 7 pm, Jay says “Give me half the time I have already kept you waiting.” He arrives at 7:15. When were you meant to meet?|6:30 pm|6:45 pm|6:15 pm|6:00 pm|The extra 15 minutes is half of 30 minutes.
Diwali sale|A kurta goes up 25% before a 20% discount. Compared with the original price, you pay…|The same|5% more|5% less|10% less|Start at ₹100. It becomes ₹125, then ₹100.
Platform puzzle|A train passes a pole in 12 seconds and a 180 m platform in 30 seconds at constant speed. Train length?|120 m|108 m|150 m|180 m|The extra 18 seconds cover 180 m. At 10 m per second the train is 120 m long.
Family selfie|Mira points at a boy. “His mother is my mother’s only daughter.” Mira is a woman. Who is he to Mira?|Son|Brother|Nephew|Cousin|Mira is her mother’s only daughter, so she is the boy’s mother.
Snack tins|Three tins hold only mathri, only khakhra, or both. All labels are wrong. Which tin should you sample once to identify all three?|The one marked Both|The one marked Mathri|The one marked Khakhra|Any tin works|The Both label must hide a single snack. Knowing which one forces the other two labels.
Cricket chase|A team needs 13 off 3 legal balls. Only 1, 4 or 6 can be scored on each. How many different orders total exactly 13?|3|2|4|6|Only 6, 6, 1 works. The single can come first, second or third.
Family group|A message goes to 3 cousins. Each forwards it to 2 new people, who each forward it to 2 more new people. How many recipients in all?|21|12|18|22|There are 3 + 6 + 12 recipients. The original sender is excluded.
Shagun mystery|One envelope has cash. A says “In B”, B says “Not in B”, C says “Not in A”. Exactly one label is true. Where is the cash?|A|B|C|Cannot tell|A and B contradict each other, so C must be false.
Train seats|Four friends line up. A is before B, C is after B and D is before A. Who is second from the back?|B|A|C|D|Front to back: D, A, B, C.
Halwai puzzle|A tray doubles its sweet count every minute by magic. Full at 8:00 pm, when was it one eighth full?|7:57 pm|7:52 pm|7:56 pm|7:58 pm|Go back three doublings: half, quarter, eighth.
Dabba code|Every dabba marked red has parathas. No box with parathas has rice. Which is impossible?|Red with rice|Blue with rice|Blue with parathas|Red without rice|Red guarantees parathas, which rule out rice.
Society parking|Bikes and cars occupy 12 spots, one each. They have 34 wheels total, 2 or 4 each. How many cars?|5|6|7|4|All bikes would have 24 wheels. Ten extra wheels mean five cars.
Shaadi seating|Four cousins sit at a round table, one per side. A is opposite C. Who must sit opposite B?|D|A|C|Cannot tell|A and C fill one opposite pair. B and D fill the other.
The return gift|A pen and a diary cost ₹110 together. The diary costs ₹100 more than the pen. Pen price?|₹5|₹10|₹15|₹1|Remove the extra ₹100 and split ₹10 equally.
Ticket trap|A ticket queue halves after each bus. After 3 buses, 7 people remain. Nobody joins. How many started?|56|42|49|28|Working backwards, 7 doubles to 14, 28, then 56.
`)
const addaFacts=addaRows(`
A ₹1,000 kurta with two successive 10% discounts costs ₹800.|False|The second discount is ₹90. You pay ₹810.
Six friends split ₹999 equally. Each owes ₹166.50.|True|₹166.50 × 6 = ₹999.
A local leaves at 11:48 pm and arrives at 12:17 am the next day. The ride takes 29 minutes.|True|12 minutes to midnight plus 17 more.
The 12th person in a queue has 12 people ahead of them.|False|There are only 11 people ahead.
Six teams each play every other team once. That makes 30 gully cricket matches.|False|Six teams have five opponents each. Divide by two for 15 matches.
Three friends each bring two guests to garba. They need nine tickets if everyone is different.|True|Three friends plus six guests makes nine.
A 250 g mithai box at ₹180 is cheaper per kilo than a 1 kg box at ₹700.|False|Four small boxes cost ₹720.
A shop can give exactly ₹90 change using five notes, each worth ₹10 or ₹20.|True|Four twenties and a ten make ₹90.
If Rakhi falls on Sunday, exactly 100 days later is Tuesday.|True|98 days is 14 weeks. Two more days gives Tuesday.
You can split 42 modaks equally among 8 cousins without cutting any or leaving any over.|False|Five each leaves two.
A 2.5 litre jug fills exactly ten 250 ml glasses.|True|2,500 ml divided by 250 ml is 10.
A pair of shoes marked ₹2,000 is cheaper at 30% off than at ₹650 off.|False|30% saves ₹600. The flat offer saves ₹50 more.
A square rangoli with a 36 cm perimeter covers 81 square cm.|True|Each side is 9 cm, so its area is 9 × 9.
A car doing 60 km/h out and 40 km/h back over the same distance averages 50 km/h.|False|For 120 km each way it takes 2 + 3 hours. 240 ÷ 5 = 48 km/h.
If 40% of a wedding party are kids and there are 36 adults, the party has 60 people.|True|Adults are 60% of the party. 36 ÷ 0.6 = 60.
Doubling the diameter of a round roti doubles its area.|False|The radius doubles, so the area quadruples.
A ₹100 item with 5% added, then 5% taken off the new price, ends below ₹100.|True|₹105 × 0.95 = ₹99.75.
A 90-minute movie starting at 9:40 pm with a separate 15-minute interval ends at 11:15 pm.|False|105 minutes after 9:40 pm is 11:25 pm.
A ₹500 voucher bought for ₹400 gives 25% more spending power than the cash you paid.|True|The extra ₹100 is a quarter of ₹400.
A taxi covering 18 km in 24 minutes averages 40 km/h.|False|24 minutes is 0.4 hours. 18 ÷ 0.4 = 45 km/h.
`)

// Keep each family in rotation before reusing it with new figures.
function addaNumber(i,level){
 const n=3+level+Math.floor(Math.random()*4),p=pick([12,15,18,24])+level*2,r=pick([5,10,15,20])
 const models=i===6?[
  ['midnight','The sleeper leaves at 11:'+ (60-p)+' pm. You get off at 12:'+ (10+n)+' am the next day. Minutes aboard?',p+10+n,p+' to midnight plus '+(10+n)+' after.'],
  ['metro','A metro runs every '+n+' minutes from 8 am. How many departures from 8 to 9 am inclusive?',1+Math.floor(60/n),'Count the first train, then each full '+n+'-minute gap.'],
  ['queue','You are number '+(n*3+2)+' at the dosa stall. They serve 3 at once every '+r+' minutes, first batch after '+r+'. Minutes until your batch?',(n+1)*r,'You are in batch '+(n+1)+'. Multiply by '+r+'.'],
  ['sangeet','At the sangeet, '+n+' acts last '+r+' minutes each. Allow 2 minutes between acts. Total minutes?',n*r+2*(n-1),n+' acts with '+(n-1)+' gaps.'],
  ['cab','The cab takes '+p+' minutes. You leave '+n+' minutes late and stop for '+r+' minutes. Minutes from planned departure to arrival?',p+n+r,'Add the delay, drive and stop.'],
  ['lift','The lift starts on floor 1 and takes '+n+' seconds per floor. It pauses once for '+r+' seconds. Seconds to floor '+p+'?',(p-1)*n+r,(p-1)+' floor gaps plus one pause.']
 ]:[
  ['thali','Buy 2 thalis, get 1 free. For '+(3*n+1)+' people at ₹'+(p*5)+' per thali, what is the bill in rupees?',(2*n+1)*p*5,n+' free. Pay for '+(2*n+1)+' thalis.'],
  ['upi',n+' friends split ₹'+(n*p*10)+' equally. You already paid ₹'+(r*3)+'. How many more rupees do you owe?',p*10-r*3,'Your share is ₹'+p*10+'. Subtract the advance.'],
  ['coupon','20% off a ₹'+(p*50)+' order, capped at ₹'+(n*25)+'. Delivery adds ₹'+r+' after discount. Final rupees?',p*50-Math.min(p*10,n*25)+r,'Discount is the smaller of ₹'+p*10+' and ₹'+n*25+'. Then add delivery.'],
  ['auto','An auto charges ₹'+(r+20)+' for the first 2 km and ₹'+p+' per extra km. Rupees for '+(n+2)+' km?',r+20+p*n,'Only '+n+' km cost extra.'],
  ['mithai','Kaju katli is ₹'+(p*40)+' per kg. Add ₹'+r+' for the box. Total rupees for 750 g including the box?',p*30+r,'Three quarters of the kilo price, plus the box.'],
  ['turf','Turf costs ₹'+(n*200)+' for the slot. Of '+(n+2)+' players, 2 play free. The rest split turf plus ₹'+(n*r)+' for water. Rupees each?',200+r,n+' payers each cover ₹200 plus ₹'+r+'.']
 ]
 const [,prompt,key,why]=uniquePrompt('adda-number-'+i,models)
 return {type:'near',prompt,key,explain:why,sec:16}
}
function addaCompare(level){
 const n=pick([4,5,6,8]),p=pick([15,20,25,30,35]),gap=pick([-1,1])*(3-level),b=p+gap
 const rows=[
 ['chai','Which stall has the cheaper chai per cup?',n+' for ₹'+n*p,(n+1)+' for ₹'+(n+1)*b,p,b,'₹ per cup'],
 ['deal','Which offer saves more on ₹'+p*50+'?', '20% off','₹'+b*10+' off',p*10,b*10,'₹ saved'],
 ['train','Which trip takes longer?','11:'+ (60-p)+' pm to 12:10 am',b+10+' minutes',p+10,b+10,'minutes'],
 ['lassi','Which gives more lassi?',n+' × '+p*10+' ml',(n*p+gap)/100+' litres',n*p*10,(n*p+gap)*10,'ml'],
 ['snacks','Which pack costs less per kilo?','250 g for ₹'+p*2,'500 g for ₹'+b*4,p*8,b*8,'₹ per kg'],
 ['fare','Which is cheaper per person?',n+' splitting ₹'+n*p*2,(n-1)+' splitting ₹'+(n-1)*b*2,p*2,b*2,'₹ each']]
 const [,prompt,a,d,x,y,unit]=uniquePrompt('adda-compare',rows)
 const key=(/cheaper|less/.test(prompt)?x<y:x>y)?a:d
 return {type:'quiz',prompt,options:shuffle([a,d]),key,explain:a+' = '+x+' '+unit+'. '+d+' = '+y+' '+unit+'.',sec:12}
}
function addaOrder(level){
 const [prompt,...items]=uniquePrompt('timeline',[
 ['Shortest to longest ride','48 min','0.9 hours','56 min','3,600 sec','1 h 5 min','4,200 sec','1.25 hours'],
 ['Smallest to largest shagun','₹9,900','₹0.1 lakh','₹10,101','₹11 thousand','₹0.12 lakh','₹12,501','₹0.15 lakh'],
 ['Cheapest to priciest per plate','4 for ₹180','3 for ₹144','5 for ₹250','2 for ₹106','6 for ₹330','4 for ₹240','3 for ₹195'],
 ['Least to most juice','3 × 150 ml','0.5 L','2 × 260 ml','0.55 L','4 × 150 ml','0.65 L','3 × 225 ml'],
 ['Smallest to biggest saving on ₹800','₹75 off','10% off','₹100 off','15% off','₹150 off','20% off','₹175 off'],
 ['Earliest to latest finish, all starting at 7 pm','+45 min','7:55 pm','+1 hour','8:05 pm','+75 min','8:25 pm','+1.5 hours']])
 const key=shuffle(items).slice(0,4).sort((a,b)=>items.indexOf(a)-items.indexOf(b))
 const options=shuffle(key)
 if(options.every((x,j)=>x===key[j]))options.push(options.shift())
 return {type:'timeline',prompt,key,options,explain:key.join(' → '),sec:18-level}
}
function addaPuzzle(i,level){
 if(i===7||i===31){
  const [prompt,key,explain]=uniquePrompt('adda-facts',addaFacts)
  return {type:i===7?'quiz':'buzzer',prompt,key,explain,options:shuffle(['True','False']),sec:11}
 }
 const [topic,prompt,key,a,b,c,explain]=uniquePrompt('adda-logic-'+level,addaLogic.slice([0,8,24][level],[8,24,40][level]))
 return {type:i===28?'risk':'quiz',topic,prompt,key,options:shuffle([key,a,b,c]),explain,sec:i===28?20:17}
}

const addaLies=addaRows(`
In the auto queue, Dev is behind Pia but ahead of Alia. Spot the lie.|Alia is ahead of Pia|Pia is ahead of Dev|Alia is behind Dev|Front to back: Pia, Dev, Alia.
Only Asha, Noor and Jai danced. Jai went before Asha but did not open. Spot the lie.|Asha opened|Noor opened|Jai went second|Noor must open, then Jai, then Asha.
Meera is Ria’s sister. Ria is Kabir’s mother. Spot the lie.|Kabir is Meera’s cousin|Meera is Kabir’s aunt|Kabir is Ria’s child|A mother’s sister is an aunt.
A coupon works on weekdays before 6 pm and never otherwise. Spot the lie.|Friday at 6 pm qualifies|Monday at noon qualifies|Sunday at 3 pm fails|Exactly 6 pm misses the cutoff.
A train skips even stops except multiples of 6. It serves all others. Spot the lie.|It skips stop 18|It skips stop 16|It serves stop 15|18 is a multiple of six.
Buy two, get one free. A kurta is ₹600. Spot the lie.|5 cost ₹1,800|3 cost ₹1,200|6 cost ₹2,400|For five you pay for four. That costs ₹2,400.
A mithai box has only 4 red and 3 yellow sweets. Draw blind without replacement. Spot the lie.|4 guarantee both colours|5 guarantee both colours|3 guarantee a matching pair|The first four could all be red.
A 9:45 pm film runs for 110 minutes plus a 15-minute break. Spot the lie.|It ends at 11:45 pm|It lasts 125 min in all|It ends before midnight|Two hours and five minutes brings you to 11:50 pm.
The society plays housie every 4 days starting on a Monday. Spot the lie.|Game 4 is on Sunday|Game 2 is on Friday|Game 3 is on Tuesday|Monday, Friday, Tuesday, Saturday.
Three cousins split ₹960 equally. Dev paid ₹600, Tara ₹360, Noor nothing. Spot the lie.|Tara owes ₹40|Noor owes ₹320|Dev gets ₹280 back|Each owes ₹320. Tara should get ₹40 back.
Raj lives on floor 3. Tia lives exactly one floor above him. Spot the lie.|Tia is on 2|Raj is below Tia|Tia is on 4|One level above 3 is 4.
A dabbawala delivers to A before C, and B after C. Spot the lie.|B is before A|C is between A and B|A is before B|Delivery order: A, C, B.
A group buys 4 tickets at ₹250 each with 15% off the total. Spot the lie.|Each saves ₹35|Total saving is ₹150|They pay ₹850|₹150 divided by four is ₹37.50.
A lift serves floors 1 to 12 except 4 and 8. Spot the lie.|It serves 5 even floors|It serves 10 floors|It serves 6 odd floors|Only 2, 6, 10 and 12 are even and served.
A 12-seat tempo has 3 rows of 4. Seven seats are taken. Spot the lie.|Every row must have a rider|5 seats are empty|One row has at least 3|Four plus three can fill only two rows.
A tea stall shuts only on Tuesdays. Today is Sunday. Spot the lie.|It closes in 10 days|It closes in 2 days|It closes in 9 days|The next Tuesdays are 2 and 9 days away.
`)

// Literal image clues with related distractors. All use the bundled artwork.
const decoder28=addaRows(`
🐂 👁️|Bull’s eye|Red flag|Seeing red|Eye of the storm|Bull + eye
🪨 ❤️|Patthar dil|Dil toot gaya|Dil ka bojh|Dil garden garden|Stone + heart
🔥 💧|Aag aur paani|Aag baboola hona|Paani pherna|Angaaron par chalna|Fire and water
👁️ ⭐|Aankhon ka taara|Taare ginna|Nazar lagna|Aankh dikhana|A star in someone’s eyes
👅 🔒|Zubaan par taala|Zubaan phisalna|Bolti band|Dil ki baat|A lock on the tongue
🧂 🤏|A pinch of salt|Salt in the wound|Worth your salt|Spill the beans|Salt + a pinching hand
🐊 😢|Crocodile tears|Cry wolf|A river of tears|Fish out of water|Crocodile + tears
☕ 🌪️|Storm in a teacup|Wake up and smell the coffee|Spill the tea|Calm before the storm|Cup + storm
🕯️ ↔️ 🔥|Burn the candle at both ends|Hold a candle to someone|Light at the end of the tunnel|Play with fire|Candle + both directions + fire
🎵 🪑|Musical chairs|Face the music|Play it by ear|Strike a chord|Music + chair
🐈 👜 ➡️|Let the cat out of the bag|Raining cats and dogs|A bag of tricks|Curiosity killed the cat|The cat is leaving the bag
🧊 🦶|Get cold feet|Break the ice|Put your foot down|On thin ice|Ice + foot
🐟 🚫 💧|Fish out of water|Plenty of fish in the sea|A drop in the ocean|Test the waters|A fish without water
2️⃣ 🐦 🪨|Two birds with one stone|Birds of a feather|A bird in the hand|Leave no stone unturned|Birds + a stone + two
🪙 ↔️ 🪙|Two sides of the same coin|A penny for your thoughts|Money talks|Heads will roll|Two sides facing opposite ways
👄 💧|Muh mein paani aana|Paani paani hona|Muh banana|Paani pherna|Water in the mouth
💰 🌳 🚫|Money doesn’t grow on trees|Money talks|Barking up the wrong tree|A cash cow|Money + tree + no
👁️ ↔️ 👁️|See eye to eye|Keep an eye out|Turn a blind eye|More than meets the eye|Two eyes facing each other
❤️ ➡️ ❤️|Dil se dil tak|Dil toot gaya|Dil ka bojh|Dil garden garden|One heart reaching another
👁️ 👄|Aankhon se baat karna|Aankh dikhana|Muh banana|Zubaan phisalna|Speaking with your eyes
🏠 🐔|Ghar ki murgi daal barabar|Chor ki daadhi mein tinka|Naach na jaane aangan tedha|Daal mein kuch kaala|A home and its chicken open this saying about undervaluing familiar things.
1️⃣ ➡️ 2️⃣|Ek se bhale do|Nau do gyarah|Chaar chaand lagana|Sau sunaar ki ek lohaar ki|Two are better than one.
👁️ 🚫 🙈|Aankhen band kar lena|Nazar lagna|Aankhon ka taara|Aankh dikhana|Eyes covered to ignore something
✊ 💰|Mutthi mein paisa|Haath khaali|Paani ki tarah bahana|Paise ped par ugna|Money held in a fist
🌙 ⭐|Chaand taare|Chaand ka tukda|Din mein taare|Chaar chaand|Moon and star
🐍 🪜|Saanp seedhi|Ludo|Chor police|Kho kho|Snake and ladder
💡 🏠|Lighthouse|Powerhouse|Housewarming|Light show|Light + house
🌙 🪨|Moon rock|Moonwalk|Space station|Rock star|Moon + rock
⭐ 🐟|Starfish|Jellyfish|Goldfish|Shooting star|Star + fish
💧 ⬇️|Waterfall|Dewdrop|Rainbow|Waterslide|Water + fall
🔥 🪰|Firefly|Butterfly|Housefly|Wildfire|Fire + fly
🌞 🌻|Sunflower|Sunshine|Sunrise|Daylight|Sun + flower
🌙 💡|Moonlight|Moonwalk|Spotlight|Midnight sun|Moon + light
🐝 🏠|Beehive|Birdhouse|Honeycomb|Farmhouse|A bee’s home
📚 🪱|Bookworm|Bookkeeper|Page turner|Night owl|Books + worm
🌧️ ⬇️|Downpour|Rain check|Waterfall|Drizzle|Rain pouring down
`)
function decoderQuestion(level){
 const rows=level===0?decoder28.slice(-8):level===1?decoder28.slice(0,-8):decoder28.slice(0,23)
 const [pictures,key,a,b,c,explain]=uniquePrompt('rebus28',rows)
 return {type:'quiz',prompt:pictures,tiles:pictures.split(' '),options:shuffle([key,a,b,c]),key,explain,sec:12}
}

const globe28=addaRows(`
A traveller leaves Jaipur for the blue lanes below Mehrangarh Fort. Which city?|Jodhpur|Udaipur|Bikaner|Jaisalmer|Mehrangarh overlooks Jodhpur.
A trip pairs the Golden Temple with the Attari border ceremony. Which city makes the closest base?|Amritsar|Chandigarh|Ludhiana|Jalandhar|Both stops are in Amritsar district.
You cross the Brahmaputra by ferry to Majuli. Which state are you in?|Assam|Meghalaya|Tripura|Manipur|Majuli is a river island in Assam.
A sunrise at Tiger Hill followed by a toy train through Batasia Loop. Where are you?|Darjeeling|Shimla|Ooty|Matheran|Batasia Loop is on the Darjeeling Himalayan Railway.
You visit the Shore Temple at Mamallapuram. Which body of water is in front of you?|Bay of Bengal|Arabian Sea|Gulf of Kutch|Palk Strait|Mamallapuram is on India’s east coast, south of Chennai.
You leave Mumbai for the white salt desert of Kutch. In which state do you unpack?|Gujarat|Rajasthan|Maharashtra|Haryana|The White Rann is in Gujarat.
A road trip from Bengaluru to Mysuru stays in which state?|Karnataka|Kerala|Tamil Nadu|Telangana|Both cities are in Karnataka.
From Pune, which city is farthest south?|Kochi|Panaji|Mangaluru|Mumbai|Kochi lies south of Mangaluru on the west coast.
Start at Mumbai and follow the coast south. Which city comes first?|Panaji|Kochi|Mangaluru|Kozhikode|Goa comes before coastal Karnataka and Kerala.
You leave the ghats of Varanasi following the Ganga downstream. Which city lies ahead?|Patna|Prayagraj|Kanpur|Haridwar|Patna is downstream in Bihar.
Which pair is in the same Indian state?|Hampi and Mysuru|Ooty and Munnar|Surat and Nashik|Kochi and Coimbatore|Hampi and Mysuru are both in Karnataka.
In which Indian state can you see both the Konark Sun Temple and Chilika Lake?|Odisha|West Bengal|Andhra Pradesh|Tamil Nadu|Both are on the Odisha coast.
Which city is closest to Chennai in a straight line?|Colombo|Kathmandu|Dhaka|Bangkok|Sri Lanka lies just south of India.
A trip from India to Bhutan by road crosses which Indian state at Jaigaon?|West Bengal|Assam|Sikkim|Arunachal Pradesh|Jaigaon faces Phuentsholing on the West Bengal border.
From Delhi, which neighbouring capital lies to the west?|Islamabad|Kathmandu|Dhaka|Thimphu|Islamabad is northwest of Delhi.
Which country shares land borders with both India and Thailand?|Myanmar|Bangladesh|Laos|Cambodia|Myanmar links India’s northeast to Thailand.
Which country would you enter by crossing the Palk Strait from India?|Sri Lanka|Maldives|Indonesia|Myanmar|The strait separates Tamil Nadu and Sri Lanka.
You visit Petra and then float in the Dead Sea without crossing a border. Which country?|Jordan|Egypt|Türkiye|Oman|Petra is in Jordan, on the eastern side of the Dead Sea region.
Which city spans Europe and Asia across the Bosphorus?|Istanbul|Athens|Cairo|Dubai|The Bosphorus separates Istanbul’s European and Asian sides.
You fly from Mumbai to Bali. Which country’s currency will you use there?|Indonesia|Malaysia|Philippines|Thailand|Bali is an Indonesian island.
Which pair of destinations is in the same country?|Phuket and Chiang Mai|Bali and Phuket|Langkawi and Bali|Krabi and Hanoi|Phuket and Chiang Mai are both in Thailand.
Which country has a coastline on both the Mediterranean Sea and the Red Sea?|Egypt|Oman|Greece|Morocco|Egypt faces the Mediterranean to the north and the Red Sea to the east.
Which city is farther east than Singapore?|Tokyo|Mumbai|Dubai|Bangkok|Japan lies east of Singapore, beyond the South China Sea.
A holiday includes both the Louvre and the Palace of Versailles. Which river runs through the city of the Louvre?|Seine|Rhine|Danube|Thames|The Louvre is next to the Seine in Paris.
`)
function globeQuestion(level){
 const easier=[0,5,6,7,10,11,16,19,20,22]
 const rows=globe28.filter((_,i)=>level===1||easier.includes(i)===(level===0))
 const [prompt,key,a,b,c,explain]=uniquePrompt('globe28',rows)
 return {type:'quiz',prompt,key,options:shuffle([key,a,b,c]),explain,sec:14-level}
}

const roomSets28=[
 ['sangeet stage',['🎤','🎸','🎧','🥁','🪘','🎺','🎹','🎵','💃','🕺','🪩','🎈','🎊','📷','🎁']],
 ['chai break',['☕','🍵','🍪','🍋','🥛','🍫','🫖','🍩','🍱','🥪','🍰','🥐','🧁','🧃','🍓']],
 ['station platform',['🧳','🚂','🚆','🚌','🛺','🚕','🎒','🗺️','🕰️','☕','📕','👟','🍱','🧢','🎧']],
 ['society sports day',['🏏','🎾','🏸','🏅','🏆','🥇','🥈','🥉','🎽','👟','🧢','🎤','🎯','🏀','⚽']],
 ...roomThemes
]
function recallBoard(level){
 const [name,pool]=uniquePrompt('room28',roomSets28)
 const items=shuffle(pool),board=items.slice(0,9)
 const places=['top left','top centre','top right','middle left','centre','middle right','bottom left','bottom centre','bottom right']
 const steps=[[-3,'above'],[3,'below'],[-1,'left of'],[1,'right of']]
 const [delta,word]=pick(steps)
 const valid=board.map((_,i)=>i).filter(i=>board[i+delta]&&(Math.abs(delta)===3||Math.floor(i/3)===Math.floor((i+delta)/3)))
 const from=pick(valid),target=from+delta,spot=pick(places.map((_,i)=>i).filter(i=>i!==target&&i!==from))
 function detail(prompt,key,others){
  return {type:'quiz',prompt,key,options:shuffle([key,...shuffle(others.filter(x=>x!==key)).slice(0,3)])}
 }
 const questions=[
  detail('Which item was NOT on the board?',items[9],board),
  detail('What was in the '+places[spot]+' tile?',board[spot],level?board:items.slice(10)),
  detail('What was immediately '+word+' '+board[from]+'?',board[target],board.filter(x=>x!==board[from]))
 ]
 return {type:'scene',prompt:'Study the '+name,sceneName:name,board,questions,key:questions.map(x=>x.key),reveal:[9200,8000,6900][level],sec:26}
}
