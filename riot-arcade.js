/* Host-authoritative short challenge series. Every game contributes up to 100 points. */
const MINI_GAMES=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,26,27,28,29,30,31])
const MINI_OBJECTS=['🎸','🧁','🌵','🏀','🚀','💎','🎩','🎈','🌻','⚽','🍉','🦋','🎧','🧸','🧊','🪁','🍩','🎒','🦄','🏆','🧩','🛵','🪴','🪩','🦊','🐳','🍒','🌙','🎯','🧃']
const MINI_THEMES=[['🍓','🍒','🍉','🍑'],['🐯','🦊','🦁','🐱'],['🏀','⚽','🏐','🏈'],['🦋','🐝','🐞','🌸'],['🍕','🍔','🍟','🌮'],['💎','🔮','💫','🪩'],['🚕','🚙','🚌','🚗'],['🎧','🎵','🎸','🎺'],['🧁','🍰','🍩','🍪'],['🦜','🦚','🦩','🐦']]
const MINI_COLOURS=['Red','Blue','Yellow','Green','Pink','Purple']
const MINI_INKS=['#ff5468','#68adff','#ffde57','#69fba5','#ff7fbd','#c3a0ff']
let miniLocal=null
function isMini(i){return MINI_GAMES.has(i)}
function difficultyRank(){return {easy:0,normal:1,hard:2}[riotSettings.difficulty]??1}
function miniCount(i){
 if(i===10&&mode==='rare'&&role==='host')return 1
 if(i===19)return 3
 if(i===26)return difficultyRank()===2?3:2
 if([0,3,9,17,18,25,28,31].includes(i))return difficultyRank()===2?4:3
 return difficultyRank()===0?3:difficultyRank()===2?5:3
}
function initMini(i,entry){
 q.arc={stage:0,total:miniCount(i),history:[],stageDetails:[],stageRows:[],challenge:null,buzzer:null,entry:entry||null,settings:riotSettings.difficulty}
 if(i===19||i===29)q.groups=groups(players.map(p=>p.name))
}
function miniChoices(item,type='quiz',sec=8){
 return {type,prompt:item[0],options:shuffle(item.slice(1)),key:item[1],sec}
}
function makeMini(i,stage,diff){
 const level=Math.min(2,diff+Math.floor((stage-1)/2))
 if(i===0)return {type:'tap',prompt:'Tap the glowing lightning tile. Keep the combo alive!',size:9,goal:12+level*4,sec:5+level}
 if(i===1){const cols=MINI_COLOURS.slice(0,level===2?6:4),ink=Math.floor(Math.random()*cols.length);return {type:'ink',prompt:pick(cols.filter(x=>x!==cols[ink])).toUpperCase(),options:shuffle(cols),key:cols[ink],ink:MINI_INKS[ink],sec:5.5}}
 if(i===2){let pairs=[['😃','😄'],['😜','😝'],['😶','😐'],['🌝','🌞'],['🙃','🙂'],['🍋','🍊'],['🐈','🐈‍⬛'],['🦊','🐱'],['📗','📘'],['🕚','🕙']];let [x,y]=uniquePrompt('odd',pairs);let size=[16,25,36][level],key=Math.floor(Math.random()*size),options=Array(size).fill(x);options[key]=y;return {type:'odd',prompt:'Find the one different tile',options,key,cols:Math.sqrt(size),sec:6.5}}
 if(i===3){let wait=1900+Math.floor(Math.random()*3500);return {type:'reaction',prompt:'Only tap on GREEN',wait,fake:Math.floor(wait*.45),sec:(wait+2500)/1000}}
 if(i===4){let [target,...other]=uniquePrompt('count',MINI_THEMES),size=[18,24,30][level],key=4+Math.floor(Math.random()*(Math.floor(size/2)-2)),display=shuffle(Array.from({length:size},(_,j)=>j<key?target:pick(other)));return {type:'count',prompt:'Count '+target,display,key:String(key),reveal:[3400,3100,2700][level],moving:level===2,sec:9}}
 if(i===5){let len=[8,8,10][level],symbols=stage%2===0&&level>0?'23456789ABCDEFGHJKLMNPQRSTUVWXYZ':'0123456789',display=Array.from({length:len},()=>symbols[Math.floor(Math.random()*symbols.length)]);if(display[0]==='0')display[0]='8';return {type:'echo',prompt:'Memorise the exact sequence',display,key:display.join(''),reveal:[5200,5000,4500][level],sec:13}}
 if(i===6){let item=uniquePrompt('near',riotNear);return {type:'near',prompt:item[0],key:Number(item[1]),sec:9}}
 if(i===7){let item=uniquePrompt('facts',riotFacts);return {type:'quiz',prompt:item[0],options:shuffle(['True','False']),key:item[1],sec:5.8}}
 if(i===8)return miniChoices(uniquePrompt('emoji',riotEmoji),'quiz',8)
 if(i===9){let target=pick([3000,4000,5000,6000,7000,8000]);return {type:'target',prompt:'Tap after exactly '+(target/1000)+' seconds',target,sec:target/1000+4}}
 if(i===10){let row=stage===1&&q.arc.entry?q.arc.entry:uniquePrompt('rare',[...rare,...riotRare]);return {type:'rare',prompt:row[0],options:shuffle(row.slice(1)),sec:9}}
 if(i===11){let [id,variant]=uniquePrompt('memes',Array.from({length:24},(_,j)=>[j%12,Math.floor(j/12)]));let key=riotMemes[id][variant],other=shuffle(riotMemes.map((v,j)=>({v,j})).filter(x=>x.j!==id)).slice(0,3).map(x=>x.v[variant]);return {type:'meme',prompt:'Which moment matches this reaction?',portrait:id,options:shuffle([key,...other]),key,sec:11}}
 if([12,13,14,15].includes(i))return miniChoices(uniquePrompt('bank'+i,riotBank(i)),'quiz',i===13?11:10)
 if(i===16){let row=uniquePrompt('crowd',riotBank(i));return {type:'crowd',prompt:row[0],options:shuffle(row.slice(1)),sec:9}}
 if(i===17){let size=[9,12,16][level];return {type:'number',prompt:'Tap the numbers in order',display:shuffle(Array.from({length:size},(_,j)=>j+1)),size,sec:9+level*2}}
 if(i===18)return {type:'mango',prompt:'🥭 +10 · ✨ Golden mango +20 · 🌶️ −8',size:9,goal:60+level*20,sec:7+level}
 if(i===19)return {type:'duel',prompt:'Rock, paper or scissors?',options:['🪨 Rock','📄 Paper','✂️ Scissors'],sec:6}
 if(i===31&&stage%3===2)return miniChoices(uniquePrompt('buzzer-facts',riotFacts.map(r=>[r[0],r[1],r[1]==='True'?'False':'True'])),'buzzer',12)
 if(i===31&&stage%3===0)return miniChoices(uniquePrompt('buzzer-emoji',riotEmoji),'buzzer',12)
 if(i===20||i===31){
  let x=Math.floor(Math.random()*[18,42,75][level])+8,y=Math.floor(Math.random()*[8,16,25][level])+3,op=pick(level===0?['+','−']:['+','−','×','÷']),v
  if(op==='−'){if(y>x)[x,y]=[y,x];v=x-y}else if(op==='×'){x=x%12+2;y=y%10+2;v=x*y}else if(op==='÷'){y=y%9+2;v=x%13+2;x=v*y}else v=x+y
  const opts=shuffle([v,...shuffle([-10,-4,-2,1,3,5,8,12]).map(z=>v+z).filter(z=>z>=0).slice(0,3)]).map(String)
  return {type:i===31?'buzzer':'quiz',prompt:x+' '+op+' '+y+' = ?',options:opts,key:String(v),sec:i===31?12:7}
 }
 if(i===21){let size=[7,9,11][level],all=shuffle(MINI_OBJECTS),display=all.slice(0,size),key=pick(display);return {type:'missing',prompt:'Which object disappeared?',display,remaining:shuffle(display.filter(x=>x!==key)),options:shuffle([key,...all.slice(size,size+3)]),key,reveal:3500+level*300,sec:10}}
 if(i===26){let scene=uniquePrompt('scene',riotScenes.map((_,i)=>i)),questions=shuffle(riotScenes[scene].questions).slice(0,3).map(row=>miniChoices(row));return {type:'scene',prompt:'Study '+riotScenes[scene].name,scene,sceneName:riotScenes[scene].name,questions,key:questions.map(x=>x.key),reveal:9000,sec:25}}
 if(i===27){let size=[6,9,12][level],pool=shuffle(Array.from({length:12},(_,j)=>j)),duplicate=pool[0],display=shuffle(pool.slice(0,size-1).concat(duplicate)),key=display.flatMap((v,j)=>v===duplicate?[j]:[]);return {type:'double',prompt:'Tap BOTH portraits of the same person',display,key,cols:size===6?3:3,sec:9}}
 if(i===28){let item=uniquePrompt('risk',[
  ['Which number comes next? 2, 6, 18, 54, …','162','108','216','81'],['If 5 friends split ₹850 equally, each pays…','170','150','175','185'],['What number comes next? 1, 4, 9, 16, …','25','20','24','32'],['Which has the most seconds?','2 hours','100 minutes','5000 seconds','1.5 hours'],['Three 20% discounts on three separate ₹100 items save…','₹60','₹20','₹30','₹80'],['A box has 4 red and 6 blue balls. Red fraction?','2/5','3/5','1/4','1/6'],['A clock shows 3:00. Angle between hands?','90°','60°','120°','180°'],['What is 15% of 240?','36','24','48','30'],['Sequence: 3, 5, 9, 17, …','33','25','27','31'],['A train covers 90 km in 90 minutes. Average speed?','60 km/h','90 km/h','45 km/h','30 km/h'],['What is 12 × 13?','156','144','146','166'],['A square has perimeter 36. Area?','81','72','36','18'],['3.5 hours is how many minutes?','210','180','230','350']]);return {...miniChoices(item,'risk',12),prompt:item[0]}
 }
 if(i===29){let item=uniquePrompt('mind',riotSocial);return {type:'mind',prompt:item[0],options:shuffle(item.slice(1)),sec:9}}
 if(i===30){let item=uniquePrompt('timeline',riotTimeline);return {type:'timeline',prompt:item[0],options:shuffle(item.slice(1)),key:item.slice(1),sec:12}}
 throw Error('Unknown arcade game '+i)
}
function startMiniStage(){
 clearTimeout(timer);stopChairMusic()
 const a=q.arc
 if(a.stage>=a.total)return finishMiniGame()
 a.stage++;a.buzzer=null;a.buzzAt=null;a.challenge=effectiveChallenge(q.i,makeMini(q.i,a.stage,{easy:0,normal:1,hard:2}[a.settings]??1));a.stageRows=[];a.distribution=[]
 q.sec=a.challenge.type==='buzzer'?a.challenge.buzzSec:a.challenge.sec;serial++;answers.clear();phase='play';startAt=Date.now();broadcast()
 const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='play')finishMiniStage()},q.sec*1000+200)
 if(role==='solo')for(const p of players.filter(x=>x.name!==me)){
  const c=a.challenge,delay=c.type==='buzzer'?500+Math.random()*1800:c.type==='reaction'?c.wait+250+Math.random()*800:c.reveal?c.reveal+600+Math.random()*1200:Math.min(c.sec*1000-400,700+Math.random()*2100)
  setTimeout(()=>{if(serial!==id||phase!=='play')return;if(c.type==='buzzer'){recordMini(p.name,{kind:'buzz',ms:Math.round(delay)});if(a.buzzer===p.name)setTimeout(()=>{if(serial===id&&phase==='play')recordMini(p.name,{v:Math.random()<.78?c.key:pick(c.options),ms:Math.round(Date.now()-startAt)})},900+Math.random()*900)}else recordMini(p.name,{v:botMiniValue(c),ms:Math.round(delay)})},delay)
 }
}
function botMiniValue(c){
 const correct=Math.random()<.72
 if(['tap','number','mango'].includes(c.type))return 35+Math.floor(Math.random()*66)
 if(c.type==='reaction')return Math.random()<.13?c.wait-100:c.wait+220+Math.floor(Math.random()*700)
 if(c.type==='target')return Math.round(c.target+(Math.random()-.5)*2500)
 if(c.type==='near')return Math.round(c.key*(.75+Math.random()*.5))
 if(c.type==='scene')return c.questions.map(x=>Math.random()<.65?x.key:pick(x.options))
 if(c.type==='double')return correct?c.key:shuffle(c.display.map((_,j)=>j)).slice(0,2)
 if(c.type==='timeline')return correct?c.key:shuffle(c.options)
 if(c.type==='risk')return Math.random()<.3?{safe:true}:{answer:correct?c.key:pick(c.options)}
 if(['rare','crowd','duel','mind'].includes(c.type))return pick(c.options)
 if(c.type==='echo')return correct?c.key:c.key.slice(0,-1)+'X'
 if(c.type==='count')return correct?c.key:String(Math.max(0,Number(c.key)+pick([-2,-1,1,2])))
 if(c.type==='odd')return correct?c.key:Math.floor(Math.random()*c.options.length)
 return correct?c.key:pick(c.options)
}
function miniValid(c,v){
 const t=c.type
 if(['tap','number','mango'].includes(t))return Number.isInteger(v)&&v>=0&&v<=100
 if(['reaction','target','near'].includes(t))return Number.isInteger(v)&&v>=0&&v<=99999999
 if(['echo','count'].includes(t))return typeof v==='string'&&/^[A-Z0-9]{1,14}$/i.test(v)
 if(t==='odd')return Number.isInteger(v)&&v>=0&&v<c.options.length
 if(t==='scene')return Array.isArray(v)&&v.length<=c.questions.length&&v.every((x,j)=>c.questions[j].options.includes(x))
 if(t==='double')return Array.isArray(v)&&v.length<=2&&new Set(v).size===v.length&&v.every(x=>Number.isInteger(x)&&x>=0&&x<c.display.length)
 if(t==='timeline')return Array.isArray(v)&&v.length<=c.options.length&&new Set(v).size===v.length&&v.every(x=>c.options.includes(x))
 if(t==='risk')return v&&typeof v==='object'&&(v.safe===true||c.options.includes(v.answer))
 return c.options?.includes(v)
}
function recordMini(name,data){
 if(phase!=='play'||!q?.arc||!players.some(p=>p.name===name)||answers.has(name)||!data||typeof data!=='object')return
 const a=q.arc,c=a.challenge,now=Date.now()-startAt
 if(!Number.isFinite(data.ms)||data.ms<0||data.ms>q.sec*1000+500||now>q.sec*1000+350)return
 if(c.type==='buzzer'&&data.kind==='buzz'){
  if(a.buzzer||now>c.buzzSec*1000)return
  a.buzzer=name;a.buzzAt=Math.round(now);q.sec=(now+c.answerSec*1000)/1000;broadcast();clearTimeout(timer);const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='play')finishMiniStage()},c.answerSec*1000);return
 }
 if(c.type==='buzzer'&&name!==a.buzzer)return
 if(!miniValid(c,data.v))return
 let meta=data.meta&&typeof data.meta==='object'?Object.fromEntries(['hits','combo','misses','step','raw'].filter(k=>Number.isFinite(data.meta[k])).map(k=>[k,Math.max(0,Math.min(1000,Math.round(data.meta[k])))])):null;answers.set(name,{v:data.v,ms:Math.round(data.ms),meta})
 if(c.type==='buzzer'||players.every(p=>answers.has(p.name)))finishMiniStage();else refresh()
}
function miniStageScores(c,people=players,ans=answers){
 const vals=[...ans.values()].map(x=>x.v),t=c.type
 const dist={}
 if(['rare','crowd'].includes(t))for(const opt of c.options)dist[opt]=vals.filter(v=>v===opt).length
 const nearBest=t==='near'&&vals.length?Math.min(...vals.map(x=>Math.abs(x-c.key))):Infinity
 return {distribution:Object.entries(dist),rows:people.map(p=>{
  const entry=ans.get(p.name);let pts=0,label='No answer',correct=0,attempt=0,reaction=null
  if(entry){const v=entry.v,ms=entry.ms;attempt=1;const speed=()=>Math.round(75+25*Math.max(0,1-Math.max(0,ms-(c.reveal||0))/Math.max(1500,c.sec*1000-(c.reveal||0))))
   if(['tap','number','mango'].includes(t)){pts=v;label=v+' / 100';correct=v>=70?1:0}
   else if(t==='reaction'){reaction=v-c.wait;pts=reaction<0?0:Math.max(0,100-Math.round(reaction/13));label=reaction<0?'Too early':reaction+' ms';if(reaction<0)reaction=null;correct=pts>0?1:0}
   else if(t==='target'){pts=Math.max(0,100-Math.round(Math.abs(v-c.target)/18));label=(v/1000).toFixed(2)+'s';correct=pts>=70?1:0}
   else if(t==='near'){let error=Math.abs(v-c.key);pts=error===nearBest?100:Math.max(0,Math.min(90,Math.round(100-100*error/Math.max(1,c.key))));label=String(v)+' · answer '+c.key;correct=error===0?1:0}
   else if(t==='rare'){pts=Math.round(100/Math.max(1,dist[v]));label=v+' · '+dist[v]+' picked';correct=dist[v]===1?1:0}
   else if(t==='crowd'){pts=Math.round(100*dist[v]/Math.max(1,...Object.values(dist)));label=v+' · '+dist[v]+' picked';correct=pts===100?1:0}
   else if(t==='duel'||t==='mind'){const others=mine(q,p.name)?.members.filter(x=>x!==p.name&&people.some(y=>y.name===x))||[];pts=others.length?Math.round(others.reduce((sum,name)=>{const other=ans.get(name)?.v;if(t==='mind')return sum+(other===v?100:0);if(other===undefined)return sum+100;return sum+[50,100,0][(c.options.indexOf(v)-c.options.indexOf(other)+3)%3]},0)/others.length):0;label=v+(t==='mind'?' · '+pts+'% match':' · '+pts+' pts');correct=pts===100?1:0}
   else if(t==='risk'){pts=v.safe?50:v.answer===c.key?100:0;label=v.safe?'Played safe':v.answer+' · '+(pts?'risk paid off':'miss');correct=pts===100?1:0}
   else if(t==='scene'){attempt=c.questions.length;correct=c.key.filter((x,j)=>x===v[j]).length;pts=Math.round(100*correct/attempt);label=correct+'/'+attempt+' details'}
   else if(t==='timeline'){attempt=c.key.length;correct=c.key.filter((x,j)=>x===v[j]).length;pts=Math.round(100*correct/attempt);label=correct+'/'+attempt+' in position'}
   else if(t==='double'){attempt=2;correct=v.filter(x=>c.key.includes(x)).length;pts=correct===2?speed():correct===1?35:0;label=correct+'/2 matched'}
   else {correct=String(v).toUpperCase()===String(c.key).toUpperCase()?1:0;pts=correct?(t==='buzzer'?100:speed()):0;label=t==='odd'?(correct?'Found it!':'Miss') : String(v)}
  }let detail=label;if(entry&&t==='tap'&&entry.meta)detail=(entry.meta.hits||0)+' hits · best combo '+(entry.meta.combo||0);if(entry&&t==='mango'&&entry.meta)detail=(entry.meta.hits||0)+' mangoes · '+(entry.meta.raw||0)+' raw points';if(entry&&t==='number'&&entry.meta)detail=Math.min(c.size,Math.max(0,(entry.meta.step||1)-1))+'/'+c.size+' correct taps';if(t==='near'&&entry)detail=entry.v+' · error '+Math.abs(entry.v-c.key);if(t==='echo'&&entry){let position=String(c.key).split('').filter((x,j)=>x.toUpperCase()===String(entry.v[j]||'').toUpperCase()).length;detail=position+'/'+String(c.key).length+' positions · '+entry.v} if(t==='duel'&&entry){let others=mine(q,p.name)?.members.filter(x=>x!==p.name&&people.some(y=>y.name===x))||[],w=0,l=0,d=0;for(let name of others){let v=ans.get(name)?.v;if(v===undefined){w++;continue}let result=[50,100,0][(c.options.indexOf(entry.v)-c.options.indexOf(v)+3)%3];if(result===100)w++;else if(result===50)d++;else l++}detail=entry.v+' · '+w+'W / '+l+'L / '+d+'D'}if(t==='buzzer'&&entry)detail=label+' · '+Math.round(entry.ms)+' ms from start';return {name:p.name,points:Math.max(0,Math.min(100,pts)),label,detail,correct,attempt,reaction}
 }).sort((a,b)=>b.points-a.points)}
}
function finishMiniStage(){
 if(phase!=='play'||!q?.arc)return
 clearTimeout(timer)
 const a=q.arc,c=a.challenge,sc=miniStageScores(c)
 a.stageRows=sc.rows;a.distribution=sc.distribution;a.history.push(sc.rows);a.stageDetails??=[];let key=c.key,answer=c.type==='scene'?c.questions.map((x,i)=>(i+1)+'. '+x.key).join(' · '):c.type==='odd'?'Tile '+(key+1):c.type==='double'?'Portraits '+key.map(x=>x+1).join(' & '):Array.isArray(key)?key.join(' → '):key==null?(c.type==='target'?c.target/1000+'s':''):String(key);a.stageDetails.push({type:c.type,prompt:c.prompt,answer,distribution:sc.distribution,buzzer:a.buzzer,buzzAt:a.buzzAt})
 if(a.stage>=a.total)return finishMiniGame()
 phase='mini-break';startAt=Date.now();broadcast();const id=serial;timer=setTimeout(()=>{if(serial===id&&phase==='mini-break')startMiniStage()},1800)
}
function finishMiniGame(){
 clearTimeout(timer);phase='results'
 const a=q.arc
 results=players.map(p=>{
  const records=a.history.map(rows=>rows.find(r=>r.name===p.name)).filter(Boolean),pts=Math.round(records.reduce((n,r)=>n+r.points,0)/Math.max(1,a.total)),correct=records.reduce((n,r)=>n+r.correct,0),attempt=records.reduce((n,r)=>n+r.attempt,0),react=records.map(r=>r.reaction).filter(v=>v!==null)
  p.score+=pts;return {name:p.name,points:pts,label:records.map(r=>r.points).join(' · ')+' pts',correct,attempt,reaction:react.length?Math.min(...react):null}
 }).sort((a,b)=>b.points-a.points)
 broadcast()
}
function miniBreak(g){
 const a=g.arc,own=a.stageRows.find(x=>x.name===me),best=a.stageRows[0],dist=a.distribution||[],c=a.challenge
 return '<div class="mini-reveal"><div class="mini-stars">✷</div><small>Challenge '+a.stage+' / '+a.total+' complete</small><h2>'+safeText(own?own.label:(best?.name||'No answer'))+'</h2><div class="mini-points">'+(own?own.points:best?.points||0)+'<small> / 100</small></div>'+(dist.length?'<div class="vote-distribution">'+dist.map(([label,count])=>'<div><span>'+safeText(label)+'</span><i><b style="width:'+100*count/Math.max(1,...dist.map(x=>x[1]))+'%"></b></i><strong>'+count+'</strong></div>').join('')+'</div>':'')+(c.key!==undefined&&!['odd','double','scene','timeline'].includes(c.type)?'<p>Answer: <em>'+safeText(c.key)+'</em></p>':'')+'<p>Next challenge in a moment…</p></div>'
}
function miniSubmit(v){
 if(locked||miniLocal?.watch)return
 const m=miniLocal;send({v,ms:Math.max(0,elapsed()),meta:m&&['tap','number','mango'].includes(m.c.type)?{hits:m.hits,combo:m.bestCombo,misses:m.misses,step:m.step,raw:m.raw}:null})
}
function miniRaw(data){
 if(role!=='player')recordMini(me,data)
 else {const id=state.id,p={type:'answer',id,value:data};conn.send(p);setTimeout(()=>{if(state?.id===id&&state.phase==='play'&&!state.done.includes(me))conn.send(p)},400)}
}
function portraitTile(id,extra=''){return '<span class="riot-portrait '+extra+'" style="--px:'+(id%4*100/3)+'%;--py:'+(Math.floor(id/4)*50)+'%" aria-hidden=true></span>'}
function sceneTile(id){return '<div class="riot-scene" role=img aria-label="Study the illustrated room" style="--sx:'+(id%2*100)+'%;--sy:'+(Math.floor(id/2)*100)+'%"></div>'}
function miniButtons(opts,cls=''){
 return '<div class="mini-options '+cls+'">'+opts.map((v,j)=>'<button '+(miniLocal.watch?'disabled':'')+' onclick="miniPick('+j+')">'+safeText(v)+'</button>').join('')+'</div>'
}
function miniPick(j){
 if(locked||miniLocal.watch)return
 const c=state.q.arc.challenge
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
 return '<form class="mini-form" onsubmit="event.preventDefault();miniText(this.answer.value)"><input name=answer id=miniInput autocomplete=off required '+(miniLocal.c.type==='echo'?'maxlength=14 pattern="[A-Za-z0-9]+"':'inputmode=numeric pattern="[0-9]{1,8}" maxlength=8')+' placeholder="Your answer" '+(miniLocal.watch?'disabled':'')+'><button class=hot '+(miniLocal.watch?'disabled':'')+'>Lock in →</button></form>'
}
function miniText(v){let c=miniLocal.c;if(c.type==='near')miniSubmit(Number(v));else miniSubmit(v.trim().toUpperCase())}
function miniMemory(items,cls=''){return '<div class="memory '+cls+'">'+items.map((x,j)=>'<b style="--delay:'+j*18+'ms">'+safeText(x)+'</b>').join('')+'</div>'}
function miniRenderBody(){
 const g=state.q,a=g.arc,c=a.challenge,m=miniLocal,t=c.type,el=$('play')
 if(!el)return
 let prompt='<h2 class="mini-question">'+safeText(c.prompt)+'</h2>',body=''
 if(t==='tap'||t==='mango'||t==='number'){el.innerHTML='<div class="mini-action-header"><strong id=miniScore>0</strong><small>'+(t==='number'?'NEXT NUMBER':'SCORE')+'</small><span id=miniCombo></span></div>'+prompt+'<div id=miniPads class="mini-pads"></div>';miniDrawPads();return}
 if(t==='ink')body='<div class="ink-word" style="color:'+c.ink+'">'+safeText(c.prompt)+'</div>'+miniButtons(c.options),prompt='<h2 class="mini-question">Choose the INK colour</h2>'
 else if(t==='odd')body=miniButtons(c.options,'odd-grid cols-'+c.cols)
 else if(t==='reaction')body='<button id=miniSignal class="reaction-pad" '+(m.watch?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniSignalTap()" onclick="miniSignalTap()">WAIT…</button>'
 else if(t==='target')body='<div class="target-dial"><span>'+c.target/1000+'s</span><small>Estimate silently</small></div><button id=miniSignal class="target-stop" '+(m.watch?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniSignalTap()" onclick="miniSignalTap()">STOP</button>'
 else if(t==='count'||t==='echo'||t==='missing'||t==='scene'){
  if(!m.revealed){body=t==='scene'?sceneTile(c.scene):miniMemory(c.display,t==='echo'?'digits':''+(c.moving?' moving-memory':''));prompt='<h2 class="mini-question">'+safeText(c.prompt)+'</h2><p class="mini-note">Memorise before it disappears</p>'}
  else if(t==='missing')body=miniMemory(c.remaining,'missing-grid')+miniButtons(c.options)
  else if(t==='scene'){let j=m.sceneAnswers.length,q=c.questions[j];if(q){prompt='<small class="mini-note">Detail '+(j+1)+' / '+c.questions.length+'</small><h2 class="mini-question">'+safeText(q.prompt)+'</h2>';body=miniButtons(q.options)}else body='<h2>Details submitted</h2>'}
  else{body=miniAnswerForm();prompt='<h2 class="mini-question">'+(t==='echo'?'Type the sequence':safeText(c.prompt))+'</h2>'}
 }
 else if(t==='near')body=miniAnswerForm()
 else if(t==='meme')body='<div class="meme-card">'+portraitTile(c.portrait)+'</div>'+miniButtons(c.options)
 else if(t==='double')body='<div class="portrait-grid cols-'+c.cols+'">'+c.display.map((x,j)=>'<button '+(m.watch?'disabled':'')+' aria-label="Portrait '+(j+1)+'" class="'+(m.selected.includes(j)?'selected':'')+'" onclick="miniSelect('+j+')">'+portraitTile(x)+'<span>'+(j+1)+'</span></button>').join('')+'</div><button class="hot" '+(m.watch||m.selected.length!==2?'disabled':'')+' onclick="miniSubmit(miniLocal.selected)">Lock pair →</button>'
 else if(t==='risk'){if(!m.risky){prompt='<h2 class="mini-question">Play safe or take the risk?</h2>';body='<div class="risk-choices"><button '+(m.watch?'disabled':'')+' onclick="miniSubmit({safe:true})"><strong>50</strong><span>Guaranteed points</span></button><button '+(m.watch?'disabled':'')+' onclick="miniLocal.risky=true;miniRenderBody()"><strong>100</strong><span>Correct or zero</span></button></div>'}else body=miniButtons(c.options)}
 else if(t==='timeline'){body='<div class="timeline-picked">'+(m.selected.length?m.selected.map((v,j)=>'<div><b>'+(j+1)+'</b>'+safeText(v)+'</div>').join(''):'<p>Tap cards in the correct order</p>')+'</div><div class="mini-options">'+c.options.map((v,j)=>'<button '+(m.watch||m.selected.includes(v)?'disabled':'')+' onclick="miniOrder('+j+')">'+safeText(v)+'</button>').join('')+'</div><div class=pair><button class=quiet '+(m.watch?'disabled':'')+' onclick="miniLocal.selected.pop();miniRenderBody()">Undo</button><button class=hot '+(m.watch||m.selected.length!==c.options.length?'disabled':'')+' onclick="miniSubmit(miniLocal.selected)">Lock order</button></div>'}
 else if(t==='buzzer'){
  prompt='<h2 class="mini-question">'+safeText(c.prompt)+'</h2>'
  if(!a.buzzer)body='<button class=buzzer-pad '+(m.watch||m.buzzed?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniBuzz()" onclick="miniBuzz()">BUZZ!</button><p class=mini-note>First to buzz gets the answer box.</p>'
  else if(a.buzzer===me&&!m.watch)body='<p class=mini-note>⚡ You won the buzzer. Answer now!</p>'+miniButtons(c.options)
  else body='<div class="mini-locked"><span>⚡</span><h2>'+safeText(a.buzzer)+' has the buzzer!</h2></div>'
 }
 else body=(t==='duel'||t==='mind'?vs(g):'')+miniButtons(c.options)
 el.innerHTML=prompt+body
}
function miniSelect(j){if(locked||miniLocal.watch)return;let a=miniLocal.selected,i=a.indexOf(j);if(i>=0)a.splice(i,1);else if(a.length<2)a.push(j);miniRenderBody();ping(630,7)}
function miniOrder(j){if(locked||miniLocal.watch)return;let v=miniLocal.c.options[j];if(!miniLocal.selected.includes(v))miniLocal.selected.push(v);miniRenderBody();ping(640,6)}
function miniBuzz(){if(locked||miniLocal.watch||miniLocal.buzzed||state.q.arc.buzzer)return;miniLocal.buzzed=true;riotFx('buzzer');miniRaw({kind:'buzz',ms:Math.max(0,elapsed())});miniRenderBody()}
function miniSignalTap(){if(locked||miniLocal.watch)return;miniSubmit(Math.max(0,Math.round(elapsed())))}
function miniDrawPads(){
 const m=miniLocal,c=m.c,el=$('miniPads')
 if(!el)return
 let items=c.type==='number'?c.display:Array.from({length:c.size},(_,j)=>c.type==='tap'?(j===m.target?'⚡':'·'):(j===m.target?(m.gold?'✨':'🥭'):j%3===0?'🍋':'🌶️'))
 el.className='mini-pads cols-'+(c.size===16?4:c.size===12?4:3)
 el.innerHTML=items.map((x,j)=>'<button class="'+(c.type==='number'&&x<m.step?'done':j===m.target&&c.type!=='number'?'active':'')+'" '+(m.watch||c.type==='number'&&x<m.step?'disabled':'')+' onpointerdown="if(event.isPrimary&&event.button===0)miniPad('+j+')" onclick="if(!event.detail)miniPad('+j+')">'+safeText(x)+'</button>').join('')
 if($('miniScore'))$('miniScore').textContent=c.type==='number'?Math.min(m.step,c.size)+' / '+c.size:Math.round(m.raw)
 if($('miniCombo'))$('miniCombo').textContent=m.combo>=3?'🔥 '+m.combo+' combo':''
}
function miniPad(j){
 const m=miniLocal,c=m.c;if(locked||m.watch||elapsed()>=c.sec*1000)return
 if(c.type==='number'){if(c.display[j]!==m.step){m.misses++;riotFx('miss');return}m.step++;m.combo++;m.hits++;m.bestCombo=Math.max(m.bestCombo,m.combo);riotFx('tap',m.combo);if(m.step>c.size)return miniSubmit(Math.max(70,100-Math.round(elapsed()/(c.sec*1000)*20)-m.misses*2));miniDrawPads();return}
 if(j===m.target){m.combo++;m.hits++;m.bestCombo=Math.max(m.bestCombo,m.combo);m.raw+=c.type==='tap'?1+(m.combo%4===0?1:0):m.gold?20:10;riotFx('tap',m.combo)}else{m.combo=0;m.misses++;m.raw=Math.max(0,m.raw-(c.type==='mango'?8:1));riotFx('miss')}
 m.target=pick(Array.from({length:c.size},(_,x)=>x).filter(x=>x!==m.target));m.gold=Math.random()<.19;miniDrawPads()
 if(m.raw>=c.goal)miniSubmit(100)
}
function renderMini(g,watch){
 const c=g.arc.challenge
 miniLocal={id:state.id,c,watch,revealed:!c.reveal||elapsed()>=c.reveal,selected:[],sceneAnswers:[],risky:false,buzzed:false,lastBuzz:g.arc.buzzer,raw:0,step:1,misses:0,combo:0,hits:0,bestCombo:0,lastTick:4,target:Math.floor(Math.random()*9),gold:false,lastMove:elapsed()}
 if(g.arc.buzzer&&g.arc.buzzer!==me)miniLocal.buzzed=true
 miniRenderBody();miniTick();beat=setInterval(miniTick,40)
}
function syncMini(s){
 if(!miniLocal||miniLocal.id!==s.id||s.q?.arc?.challenge?.type!=='buzzer')return
 if(miniLocal.lastBuzz!==s.q.arc.buzzer){miniLocal.lastBuzz=s.q.arc.buzzer;riotFx('buzzer');miniRenderBody()}
}
function miniTick(){
 const m=miniLocal;if(!m||!state?.q?.arc||state.id!==m.id)return
 const c=m.c,a=state.q.arc,t=elapsed(),left=Math.max(0,state.q.sec*1000-t)
 if($('clock'))$('clock').textContent=c.type==='target'?'…':c.type==='reaction'&&t<c.wait?'WAIT':c.type==='buzzer'&&!a.buzzer?'BUZZ':(left/1000).toFixed(1)+'s'
 if($('bar')){$('bar').hidden=c.type==='target'||c.type==='reaction'&&t<c.wait||c.type==='buzzer'&&!a.buzzer;$('bar').style.transform='scaleX('+left/(state.q.sec*1000)+')'}
 if(c.type==='reaction'&&$('miniSignal')){let sig=$('miniSignal'),cue=t>=c.wait?'GO':t>=c.fake&&t<c.fake+320?'FAKE':'WAIT';if(sig.dataset.cue!==cue){sig.dataset.cue=cue;sig.textContent=cue==='GO'?'GO!':cue==='FAKE'?'NOT YET!':'WAIT…';if(cue==='GO')riotFx('go');else if(cue==='FAKE')riotFx('miss')}}
 if(c.reveal&&!m.revealed&&t>=c.reveal){m.revealed=true;riotFx('memory');miniRenderBody()}if(left>0&&Math.ceil(left/1000)<m.lastTick&&c.type!=='target'&&c.type!=='reaction'){m.lastTick=Math.ceil(left/1000);riotFx('last',m.lastTick)}
 if(c.type==='mango'&&t-m.lastMove>650&&!locked){m.lastMove=t;m.target=pick(Array.from({length:c.size},(_,j)=>j).filter(x=>x!==m.target));m.gold=Math.random()<.19;miniDrawPads()}
 if(left<=0){clearInterval(beat);riotFx('miss');if(m.watch||locked)return
  if(['tap','mango'].includes(c.type))miniSubmit(Math.min(100,Math.round(100*m.raw/c.goal)))
  else if(c.type==='number')miniSubmit(Math.max(0,Math.round(80*(m.step-1)/c.size-m.misses*2)))
  else if(c.type==='scene'&&m.sceneAnswers.length)miniSubmit(m.sceneAnswers)
  else if(c.type==='timeline'&&m.selected.length)miniSubmit(m.selected)
  else if(c.type==='double'&&m.selected.length)miniSubmit(m.selected)
  else {locked=true;$('play').innerHTML='<div class="mini-locked"><span>⏳</span><h2>Time!</h2><p>Waiting for the room…</p></div>'}
 }
}
