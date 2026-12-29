const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
assert.equal(games[51][0],'Tap Sprint')
assert.equal(guideFor(51).length,6)
assert.equal(miniCount(51),1)
assert(arcade.includes(51)&&gameSupportsPlayers(51,2))
const calls=[]
on=true;audioCtx={state:'running'};prepareRiotFx=()=>{};fxSample=(...args)=>{calls.push(args);return true}
for(let n=5;n>0;n--)riotFx('count',n)
riotFx('go')
for(let n=3;n>0;n--)riotFx('last',n)
assert.equal(calls.map(a=>a[0]).join(','),'chime1,chime1,chime1,chime2,chime3,launch,chime1,chime2,chime3')
assert(calls[6][2]<calls[0][2])
on=false;riotFx('count',1);assert.equal(calls.length,9)
role='host';mode='mix';ping=()=>{};partyRenderLineup=()=>{}
for(const hint of ['auto','2'])for(const preset of Object.keys(riotPresets)){
 riotSettings.playerCountHint=hint;pack=preset;if(pack==='chairs')continue
 const pool=partyPool()
 for(let j=0;j<100;j++){
  $('num').value=Math.min(pool.length,1+j%10);partyRoll()
  assert(lineup.includes(51))
  assert.equal(new Set(lineup).size,lineup.length)
  assert.equal(lineup.length,Number($('num').value))
  if(hint==='2')assert(lineup.every(i=>gameSupportsPlayers(i,2)))
 }
}
pack='custom';lineup=[4,9];partyRoll();partyRoll();assert.equal(lineup.length,3);assert(lineup.includes(51))
pack='chairs';partyRoll();assert.equal(lineup.join(','),'24')
const race=miniChallengeFor(51,1,'normal')
assert.equal(race.sec,6);assert.equal(race.type,'sprint')
players=['A','B','C'].map(name=>({name,score:0}))
const scores=values=>miniStageScores(race,players,new Map(values.map((v,i)=>[players[i].name,{v,ms:6000}]))).rows
assert.equal(scores([200,199,200]).map(x=>x.points).join(','),'100,100,99')
assert.equal(scores([0,0,0])[0].points,0)
assert(!miniValid(race,-1)&&!miniValid(race,1.5))
q={i:51,sec:6};initMini(51);q.arc.stage=1;q.arc.challenge=race;phase='play';startAt=Date.now()
broadcast=()=>{};answerProgress=()=>{};answers.clear()
recordMini('A',{v:99,ms:6000});assert.equal(answers.size,0)
state={id:42,phase,q};locked=false;epoch=performance.now();miniLocal={id:42,watch:false,hits:0,c:race}
miniRenderBody();assert($('play').innerHTML.includes('sprintPad'))
const tapEvent={type:'pointerdown',isPrimary:true,button:0}
sprintTap({...tapEvent,isPrimary:false})
for(let i=0;i<44;i++)sprintTap(tapEvent)
assert.equal(miniLocal.hits,44);assert.equal(answers.size,0)
let submitted;send=v=>submitted=v
`)
perf+=6000;now+=6000
run(`
assert.equal(riotBuddy('Yash'),riotBuddy('Yash'))
assert(!riotBuddy('<b>evil</b>').includes('<b>'))
const people=['Yash','Pip','Bea'].map((name,i)=>({name,score:100-i*20,online:true}))
players=people;me='Pip';role='host';serial=201;phase='lobby'
state={phase,id:serial,players,settings:{},lineupPreview:[51,19,24]}
assert.equal((loungePlayers(state).match(/arrive/g)||[]).length,3)
loungeSeen=new Set(['Pip','Yash'])
assert.equal((loungePlayers(state).match(/arrive/g)||[]).length,1)
assert.equal((lobbyLineup(state).match(/class=lobby-game/g)||[]).length,3)
let eventsSent=[],bubble
$('loungeBubbles').appendChild=x=>bubble=x
emit=(kind,d)=>eventsSent.push([kind,d])
sendCheer(0);sendCheer(1);relayCheer('Fake',2);relayCheer('Yash',55)
assert.equal(eventsSent.length,1);assert(bubble.innerHTML.includes('Pip'))
phase='play';relayCheer('Yash',1);assert.equal(eventsSent.length,1)
const ledger=[{round:1,scores:[{name:'Bea',points:35},{name:'Pip',points:35},{name:'Yash',points:35}]},{round:2,scores:players.map((p,i)=>({...p,rank:i+1,prev:3-i,points:65-i*20}))}]
state={phase:'results',id:211,players,round:2,settings:{},ledger,results:ledger[1].scores}
assert(scoreStreak(state,'Yash').includes('2 wins'))
assert.equal(scoreStreak(state,'Bea'),'')
assert(overallTable(state).includes('↑2 places'))
let moves=[]
const rows=players.map((_,i)=>({offsetHeight:60,offsetTop:65*i,animate:k=>moves.push(k[0].transform)}))
$('showScoreBody').querySelector=()=>({querySelectorAll:()=>rows})
window.matchMedia=()=>({matches:true})
animateStandings(state);assert.equal(moves.length,0)
window.matchMedia=()=>({matches:false})
animateStandings(state);assert.equal(moves.join(','),'translateY(-130px),translateY(130px)')
assert(podiumShow(state.results).includes('buddy'))
assert(roomHomeMarkup().includes('Try Tap Sprint'))
`)
console.log('Passed reactions, avatars, real rank movement, reduced motion, streaks, lobby and home')
