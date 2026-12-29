const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
const run=s=>vm.runInContext(s,ctx)
run("say=()=>{};broadcast=()=>{ledgerRound();updateRiotStats()};refresh=()=>{};riotFx=()=>{};role='test';me='P0';")
run(`
assert(RIOT_GUIDES.length===games.length);
for(let i=0;i<games.length;i++){assert(RIOT_GUIDES[i].length===6);assert(RIOT_GUIDES[i].every(x=>x.length>5));assert(guideMarkup(i).includes('How to score'));assert(guideMarkup(i).includes('Example'))}
`)
let total=0,stages=0
for(const count of [2,5,10,20])for(const difficulty of ['easy','normal','hard'])for(let i=0;i<41;i++){if([11,13,14,15].includes(i))continue;
 const begin=run(`players=Array.from({length:${count}},(_,j)=>({name:'P'+j,score:0}));riotSettings={...riotDefaults,autoAdvance:false,difficulty:'${difficulty}',durations:{}};resetShow();round=0;serial++;phase='lobby';n=1;mode='mix';deck=[[${i}]];next();assert(phase==='ready');assert(readyMarkup({q,round,n,players}).includes('How to score'));for(const p of players)recordReady(p.name);assert(phase==='intro');assert(countdownMarkup({q,round,n}).includes(guideFor(q.i)[0]));startGamePlay(q.i);phase`)
 let loops=0
 while(run('phase')!=='results'){
  assert(++loops<80,`Loop: game ${i}, ${count} players, ${difficulty}`)
  const f=run('phase')
  if(f==='mini-ready'){run("assert(!('key' in publicQuestion(q,phase).arc.challenge));launchMiniStage()");continue}
  if(f==='mini-break'){run('startMiniStage()');continue}
  if(f==='chair-break'){run('startChairStage(q.chair.nextActive,q.chair.replaying?1:0)');continue}
  if(i===24){now+=run('q.wait+150');run(`{let claims=q.chair.claims.length;for(let j=0;j<q.chair.active.length;j++){if(phase!=='play')break;recordChair(q.chair.active[j],{seat:j%claims,at:q.wait+150})}if(phase==='play')finishChairStage()}`);stages++;continue}
  if(i===25){if(f==='play')run(`for(const p of players)recordSpy(p.name,'A familiar experience') ;if(phase==='play')startSpyVote()`);else run(`for(const p of players){if(phase!=='spy-vote')break;recordSpy(p.name,q.spy.names.find(x=>x!==p.name))}if(phase==='spy-vote')finishSpy()`);continue}
  if(i===22||i===23){
   if(f==='play')run(`for(const p of players)record(p.name,q.i===22?'A funny reply '+p.name:'data:image/webp;base64,AAAA');assert(phase==='vote');assert(!validVote(players[0].name,[]));`)
   else run(`for(const p of players){if(phase!=='vote')break;let v=q.tables.flatMap((t,j)=>{let k=q.entries.findIndex(e=>e.j===j&&(players.length===2||e.name!==p.name));return k>=0?[k]:[]});if(v.length){assert(validVote(p.name,v));record(p.name,v)}}if(phase==='vote')finish()`)
   continue
  }
  assert(f==='play')
  const info=run('JSON.stringify(q.arc.challenge)');let c=JSON.parse(info)
  if(c.type==='buzzer'){now+=c.buzzReadMs+200;run(`recordMini(players[0].name,{kind:'buzz',ms:${c.buzzReadMs+200}});assert(q.arc.buzzer===players[0].name)`);now+=600;run(`recordMini(players[0].name,{v:q.arc.challenge.key,ms:${c.buzzReadMs+800}})`)}
  else{
   const offset=c.type==='target'?c.target+400:c.type==='reaction'?c.wait+400:c.reveal?c.reveal+500:Math.min(1500,c.sec*1000-100)
   now+=offset
   run(`for(const p of players){if(phase!=='play')break;let c=q.arc.challenge,v=c.type==='target'?c.target:c.type==='reaction'?c.wait+100:c.type==='missing'?c.key:botMiniValue(c);assert(miniValid(c,v),'Invalid bot value '+c.type);recordMini(p.name,{v,ms:${offset}});if(phase==='play'){let initial=answers.size;recordMini(p.name,{v,ms:${offset}});assert(answers.size===initial)}}if(phase==='play')finishMiniStage()`)
  }
  stages++
 }
 run(`assert(results.length===players.length);assert(results.every(r=>Number.isFinite(r.points)&&r.points>=0&&r.points<=100));assert(players.every(p=>p.score===results.find(x=>x.name===p.name).points));assert(riotLedger.length===1);broadcast();assert(riotLedger.length===1);assert(typeof stageDetail(q,{results})==='string');if(q.arc)assert(q.arc.history.length===q.arc.total);next();if(phase==='tie-intro'){startTiePlay();recordTie(riotTie.eligible[0],q.tie.key)}assert(phase==='final');assert(finalGameTable({players,ledger:riotLedger,tie:riotTie}).includes('Full game-by-game scorecard'))`)
 total++
}
console.log(total+' complete game sessions at 2, 5, 10 and 20 players on all difficulties; '+stages+' timed challenge/elimination stages; ledger, scoring, ready gate, vote and final verified.')
run(`
players=[{name:'A',score:33},{name:'B',score:45}];riotLedger=[];round=1;n=2;phase='mini-break';q={i:5,title:'Echo',arc:{history:[],stage:1,total:3}};skipActiveRound('Test skip');assert(phase==='results');assert(results.every(x=>x.points===0));assert(players[0].score===33&&players[1].score===45);assert(riotLedger.length===1&&riotLedger[0].skipped==='Test skip');assert(stageDetail(q,{results}).includes('Test skip'));skipActiveRound();assert(riotLedger.length===1);
role='host';players=[{name:'A',score:33}];deck=[[5],[6]];next();assert(phase==='final'&&n===1);role='test';
players=[{name:'Mystery guest',score:0},{name:'B',score:0}];q={i:25};initSpy();assert(new Set(q.spy.names).size===3&&q.spy.guest!=='Mystery guest');
let seen=[];view=s=>{seen.push(s.rev);state=s};state={id:50,rev:20,done:['A']};progress({id:50,rev:19,done:[]});assert(seen.length===0);progress({id:50,rev:21,done:['A','B']});assert(seen.length===1&&state.done.length===2);progress({id:50,rev:20,done:[]});assert(seen.length===1);
`)
console.log('Skip round, no-score preservation, early end, unique undercover guest, and out-of-order progress tested.')

run(`role='test';players=[{name:'A',score:0},{name:'B',score:0}];riotSettings.suddenDeath=true;riotLedger=[{round:1,i:5,title:'Echo',skipped:'Skipped by host',scores:players.map(p=>({...p,points:0,rank:1}))}];riotTie=null;phase='results';maybeTie();assert(phase==='final'&&!riotTie);assert(finalShow({players,ledger:riotLedger,n:1}).includes('No scored games'));assert(!finalShow({players,ledger:riotLedger,n:1}).includes('Joint champions'))`)
console.log('Fully skipped party: no false champion and no sudden death.')
