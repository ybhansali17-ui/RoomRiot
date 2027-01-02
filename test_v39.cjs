const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
role='host';me='A';players=Array.from('ABCD',name=>({name,score:0,online:true}))
const check39=(c,vs)=>miniStageScores(c,players,new Map(vs.map((v,i)=>[players[i].name,{v,ms:1000}]))).rows
const by39=rows=>players.map(p=>rows.find(r=>r.name===p.name).points).join(',')
const m39={type:'meter',max:100,unit:'cm'},r39={type:'rare',options:['a','b','c','d']}
assert.equal(by39(check39(r39,['a','a','b','c'])),'50,50,100,100')
assert.equal(by39(check39(r39,['a','a','a','c'])),'33,33,33,100')
assert.equal(by39(check39({...r39,type:'crowd'},['a','a','b','c'])),'100,100,50,50')
assert.equal(by39(check39({type:'sprint'},[1,2,2,0])),'50,100,100,0')
assert.equal(by39(check39({type:'target',target:8000},[8000,8180,7820])),'100,90,90,0')
assert.equal(by39(check39({type:'near',key:50},[49,51,25])),'100,100,50,0')
assert.equal(by39(check39({type:'risk',key:'a'},[{answer:'a'},{safe:true},{answer:'b'}])),'100,50,0,0')
const void39=check39(m39,[1,2])
assert(void39.every(r=>r.eligible===false))
riotSettings.chaos=false;riotLedger=[];phase='play';round=1
broadcast=()=>{applyChaosResults();applyFinalBonus();ledgerRound()}
q={i:40,title:'Median',arc:{challenge:m39,history:[check39(m39,[10,10,10,10]),void39]}}
finishMiniGame();finishMiniGame();broadcast()
assert.equal(by39(results),'100,100,100,100')
assert.equal(riotLedger.length,1)
phase='play';round=2
q={i:10,title:'Rare',doubleFinal:true,arc:{challenge:r39,history:[check39(r39,['a','a','a','b']),check39(r39,['a','b','c','d']),check39(r39,['a','b','a','c'])]}}
finishMiniGame();broadcast();broadcast()
assert.equal(by39(results),'122,156,122,200')
assert.equal(riotLedger.length,2)
for(const p of players)assert.equal(p.score,riotLedger.reduce((v,g)=>v+g.scores.find(r=>r.name===p.name).points,0))
assert.equal(rankedPlayers(players).map(x=>x.rank).join(','),'1,2,3,3')
phase='play';round=3
q={i:40,title:'Median',doubleFinal:true,arc:{challenge:m39,history:[void39,void39]}}
finishMiniGame();assert(q.skipped);assert.equal(by39(results),'0,0,0,0')
console.log('Verified scoring, voids, rounding, bonus idempotence and standings.')
`)
