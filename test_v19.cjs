const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
run(`
say=()=>{};riotFx=()=>{};role='host';me='P0';on=false;riotSettings={...riotDefaults,autoAdvance:false,music:false,memes:'off'};
let broadcasts=0,lastPacket=null,maxPacket=0;
broadcast=()=>{broadcasts++;lastPacket=publicQuestion(q,phase);maxPacket=Math.max(maxPacket,JSON.stringify(lastPacket).length)};
queueRoomUpdate=(kind,delay)=>{assert.equal(kind,'full');assert(delay<=35);broadcast()};
function setGame(id,count=3,difficulty='normal'){
 players=Array.from({length:count},(_,i)=>({name:'P'+i,score:0,online:true}));riotSettings.difficulty=difficulty;
 phase='intro';q={i:id,title:games[id][0],hint:games[id][1],color:games[id][3],sec:games[id][2]};initMini(id);startMiniStage();
}
function submitCorrect(name,ms){let e=fastFind(name),c=fastChallenge(e);return recordMini(name,{stage:e.stage,v:['tap','number','mango'].includes(c.type)?100:c.type==='risk'?{answer:c.key}:c.key,ms})}
function project(name){let original=me;me=name;const out=personalFastView({q:lastPacket,phase,players,done:[...answers.keys()],id:serial,round:1,n:1});me=original;return out}
setGame(2,3,'normal');
assert.equal(phase,'play');assert.equal(q.arc.stage,1);assert.equal(lastPacket.arc.flowLive.challenges.length,1);assert(!lastPacket.arc.flow);assert(!lastPacket.arc.challenge);assert(!('key' in lastPacket.arc.flowLive.challenges[0].challenge));
const oldSerial=serial,total=q.arc.total;const oldKey=fastChallenge(fastFind('P0')).key;
assert(recordMini('P0',{stage:1,v:oldKey,ms:0}));assert.equal(fastFind('P0').stage,2);assert.equal(fastFind('P1').stage,1);assert.equal(serial,oldSerial);
assert.equal(project('P0').q.arc.fastView.stage,2);assert.equal(project('P1').q.arc.fastView.stage,1);
assert.equal(project('').q.arc.fastView.spectator,true);
assert(!recordMini('P0',{stage:1,v:oldKey,ms:0}),'stale/repeated submission must not advance another question');
assert.equal(fastFind('P0').stage,2);
assert(!recordMini('P1',{stage:2,v:0,ms:0}),'future submission must not advance');
while(fastFind('P0').stage<=total)assert(submitCorrect('P0',0));
assert.equal(project('P0').q.arc.fastView.finished,true);assert.equal(project('P1').q.arc.fastView.stage,1);assert.equal(phase,'play');
assert(!recordMini('P0',{stage:total+1,v:0,ms:0}));
assert(answers.has('P0'));assert(!answers.has('P1'));
for(const name of ['P1','P2'])while(phase==='play'&&fastFind(name).stage<=total)assert(submitCorrect(name,0));
assert.equal(phase,'results');assert.equal(results.length,3);assert.equal(q.arc.history.length,total);assert(results.every(r=>r.points===100));assert.equal(q.arc.stageDetails.length,total);assert(!q.arc.flow);
console.log('Independent stage progression, no premature room transition, stage tokens, spectator/finished views, key isolation and final scoring passed.');
`)
now+=1000
run(`
setGame(1,2);let previous=fastFind('P0'),value=fastChallenge(previous).key;assert(recordMini('P0',{stage:1,v:value,ms:0}));let beforeRetry=broadcasts;
`)
now+=350
run(`
assert(!recordMini('P0',{stage:1,v:value,ms:0}));assert.equal(broadcasts,beforeRetry+1);assert.equal(fastFind('P0').stage,2);console.log('Lost-ack retry resends the latest state without scoring the earlier answer twice.');
`)
now+=1000
run(`
setGame(5,2,'normal');
let e=fastFind('P0'),first=fastChallenge(e),oldStart=e.startedAt;
assert(!recordMini('P0',{stage:1,v:first.key,ms:0}),'must preserve memory watch period');
assert(!('key' in lastPacket.arc.flowLive.challenges[0].challenge));
`)
now+=6000
run(`
assert(submitCorrect('P0',6000));assert.equal(fastFind('P0').stage,2);assert.equal(fastFind('P1').stage,1);
const fromBackup=JSON.parse(JSON.stringify(q));q=fromBackup;riotRestoring=true;resumeTimer();assert.equal(fastFind('P0').stage,2);assert.equal(fastFind('P1').stage,1);assert.equal(phase,'play');
`)
now+=200000
run(`
fastMiniTick();assert.equal(phase,'results');assert(results.find(r=>r.name==='P0').points>0);assert.equal(results.find(r=>r.name==='P1').points,0);
assert.equal(q.arc.history.length,q.arc.total);assert.equal(q.arc.stageDetails.length,q.arc.total);
console.log('Memory watch gate, timed-out players, resume of independent stages and score preservation passed.');
`)
let sims=0,steps=0;
for(const count of [2,5,10,20])for(const difficulty of ['easy','normal','hard'])for(const id of [0,1,2,4,5,6,7,8,12,17,18,20,21,26,27,28,30,32,33,34,35,36,37,38,39,42,48,50]){
 now+=1000;
 run(`setGame(${id},${count},'${difficulty}');assert(q.arc.flow);assert.equal(lastPacket.arc.flowLive.challenges.length,1);`);
 const stages=run('q.arc.total')
 for(let stage=1;stage<=stages;stage++){
  const wait=run('Math.max(100,...q.arc.flow.questions.map(x=>0),q.arc.flow.questions['+(stage-1)+'].reveal||0)+200');now+=wait;
  run(`{let c=q.arc.flow.questions[${stage-1}];let pub=lastPacket.arc.flowLive.challenges.find(x=>x.stage===${stage});assert(pub);assert(!('key' in pub.challenge));if(pub.challenge.questions)assert(pub.challenge.questions.every(x=>!('key' in x)&&!('explain' in x)));for(const p of players){assert.equal(fastFind(p.name).stage,${stage});assert(submitCorrect(p.name,${wait}), 'game '+q.i+' stage '+${stage})}}`);
  steps+=count;
 }
 run("assert.equal(phase,'results');assert.equal(results.length,players.length);assert(results.every(r=>r.points>0&&r.points<=100));assert.equal(q.arc.history.length,q.arc.total);assert.equal(q.arc.stageDetails.length,q.arc.total)")
 sims++
}
run(`
setGame(40,3);assert(!q.arc.flow);assert.equal(phase,'play');assert.equal(q.arc.challenge.type,'meter');
setGame(9,3);assert(!q.arc.flow);assert.equal(phase,'mini-ready');
for(const id of [11,13,14,15]){assert(!isPlayableGame(id));assert(!arcade.includes(id));assert(!isFastMini(id));for(const pack of Object.keys(riotPresets))assert(!presetGames(pack).includes(id))}
assert.equal(arcade.length,46);assert(qualityBreakDuration({type:'meter'})<=2000);assert(qualityBreakDuration({type:'target'})<=1500);
console.log('Shared room median and timer remain synchronized; four retired games excluded. Maximum public question snapshot in this test: '+maxPacket+' bytes.')
`)
console.log('V19: '+sims+' complete individually paced sessions across 2–20 players, all levels; '+steps+' individually validated answers.')
