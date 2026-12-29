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
for(const count of [2,5,10,20])for(const difficulty of ['easy','normal','hard'])for(let i=41;i<51;i++){
 if(!run(`gameSupportsPlayers(${i},${count})`))continue;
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
  if(i===44||i===47){
   if(f==='play')run(`for(const p of players)record(p.name,q.i===44?'A funny reply '+p.name:'data:image/webp;base64,AAAA');assert(phase==='vote');assert(!validVote(players[0].name,[]));`)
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
role='host';riotSettings={...riotDefaults,chaos:true};players=[{name:'A',score:100},{name:'B',score:100},{name:'C',score:100},{name:'D',score:100}];resetChaos();phase='ready';round=2;q={ready:[]};assert(recordPower('A','double'));assert(!recordPower('A','risk'));assert(recordPower('B','risk'));assert(recordPower('C','duel','D'));assert(recordDuelAccept('D','C'));assert(!recordDuelAccept('D','C'));assert(beginChaosDuel());assert(phase==='chaos-duel');assert(!('key' in publicQuestion(q,phase).chaosDuel));assert(recordChaosDuel('C',q.chaosDuel.key));assert(recordChaosDuel('D',q.chaosDuel.options.find(x=>x!==q.chaosDuel.key)));assert.equal(phase,'intro');assert.deepEqual(q.chaosDuel.winners,['C']);phase='results';results=[{name:'A',points:40,label:'40'},{name:'B',points:50,label:'50'},{name:'C',points:80,label:'80'},{name:'D',points:70,label:'70'}];applyChaosResults();assert.equal(players[0].score,140);assert.equal(players[1].score,80);assert.equal(players[2].score,120);assert.equal(players[3].score,100);let prior=JSON.stringify(players);applyChaosResults();assert.equal(JSON.stringify(players),prior);assert(!players[3].powers.used.length);
phase='ready';round=3;q={ready:['A']};assert(!recordPower('A','shield'));assert(recordPower('B','shield'));phase='results';results=[{name:'B',points:0,label:'Miss'}];applyChaosResults();assert.equal(players[1].score,105);assert(players[1].powers.used.includes('shield'));
riotSettings.chaos=false;assert(!recordPower('A','double'));
const a={players:[{name:'A',score:150,stats:{attempt:3,correct:3,rounds:2}},{name:'B',score:100,stats:{attempt:3,correct:2,rounds:2}}],ledger:[{round:1,scores:[{name:'A',points:100,rank:1,prev:1},{name:'B',points:60,rank:2,prev:2}]},{round:2,scores:[{name:'A',points:50,rank:1,prev:1},{name:'B',points:40,rank:2,prev:2}]}],n:2,settings:{memes:'all'},session:'wrapped-test'};assert(wrappedAwards(a).find(x=>x.title==='The Main Character').names[0]==='A');assert(wrappedMarkup(a).includes('Sharma Ji Ka Beta'));assert(finalShow(a).includes('RoomRiot Wrapped'));assert(!finalShow(a).includes('Results card'));assert(finalShow(a).includes('THE FINAL COUNTDOWN'));
assert(rivalComment(a).includes('2 games in a row'));assert.equal(RIOT_MODES.length,6);assert.equal(games.length,51);assert.equal(arcade.length,48);assert.equal(minPlayersForGame(45),2);assert.equal(minPlayersForGame(46),3);
q={i:49,arc:{challenge:{type:'story-guess',key:'A',author:'A',prompt:'Someone said: a sentence',options:['A','B','C'],explain:'The author was A.'},storyAuthors:['A']}};let safe=publicQuestion(q,'play');assert(!('key' in safe.arc.challenge)&&!('author' in safe.arc.challenge)&&!('explain' in safe.arc.challenge)&&!('storyAuthors' in safe.arc));
console.log('Power-ups, consent, no duplicate application, awards, no share card, six party modes, private story keys, and duo filtering passed.')
`)
