const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const src=fs.readFileSync('chairs.js','utf8')
const main=fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0]
new Function(main)
let now=0,scheduled=[],snapshot
const context={console,Math,Map,Number,Date:{now:()=>now},setTimeout:(f,ms)=>{scheduled.push({f,ms});return scheduled.length},clearTimeout:()=>{},broadcast:()=>{},pick:a=>a[0],role:'test',q:{i:24},players:[],answers:new Map(),timer:null,phase:'lobby',serial:0,startAt:0,results:[],me:'',assert}
vm.createContext(context);vm.runInContext(src,context)
function run(code){return vm.runInContext(code,context)}
function start(n){scheduled=[];now=0;run(`q={i:24};players=Array.from({length:${n}},(_,i)=>({name:'P'+i,score:0}));serial=0;answers.clear();initChairs();startChairStage(q.chair.original)`)}
function stop(){now=context.startAt+context.q.wait+50}
function claim(p,j,early=false){context.v={seat:j,at:early?0:context.q.wait+50};run(`recordChair(${JSON.stringify(p)},v)`)}
function next(){now+=3500;scheduled.at(-1).f()}
let rounds=0
for(let n=2;n<=20;n++)for(let iter=0;iter<8;iter++){
 start(n)
 for(let remaining=n;remaining>=2;remaining--){
  assert.equal(context.q.chair.claims.length,remaining-1)
  assert.equal(context.q.chair.active.length,remaining)
  stop()
  const active=[...context.q.chair.active]
  active.slice(0,-1).forEach((p,i)=>claim(p,i))
  claim(active.at(-1),0)
  assert.equal(context.q.chair.outcomes.at(-1).status,'taken');rounds++
  if(remaining>2){assert.equal(context.phase,'chair-break');next()}
  else {assert.equal(context.phase,'results');assert.equal(context.results[0].name,'P0');assert.equal(context.results[0].points,100);assert.equal(context.players.filter(p=>p.score===100).length,1)}
 }
}
start(5);claim('P0',0,true);stop();claim('P1',0);claim('P1',1);claim('P2',0);claim('P3',1);claim('P4',2)
assert.equal(context.q.chair.outcomes.length,5)
assert.deepEqual(Array.from(context.q.chair.nextActive),['P1','P3','P4'])
assert.equal(context.phase,'chair-break');next();assert.equal(context.q.chair.claims.length,2)
start(3);stop();run('finishChairStage()');assert.equal(context.q.chair.replaying,true);next();assert.equal(context.q.chair.retry,1);stop();run('finishChairStage()');assert.equal(context.q.chair.winner,null);assert.equal(context.phase,'results')
start(4);stop();claim('P0',0);run("players=players.filter(p=>p.name!=='P1');chairLeave('P1')");claim('P2',1);claim('P3',1);assert.equal(context.phase,'chair-break');assert.deepEqual(Array.from(context.q.chair.nextActive),['P0','P2'])
start(2);stop();claim('P1',0);claim('P0',0);assert.equal(context.q.chair.winner,'P1');assert.equal(context.results[0].points,100)
console.log('Passed '+rounds+' elimination stages across 2–20 players plus duplicate taps, early taps, collisions, disconnects, no-claim replay and finals.')
