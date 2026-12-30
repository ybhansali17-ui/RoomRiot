const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
riotSettings={...riotDefaults,difficulty:'normal'}
assert.equal(addaLogic.length,40)
assert.equal(addaFacts.length,20)
assert.equal(addaLies.length,16)
assert.equal(new Set(addaLogic.map(r=>r[0])).size,40)
assert.deepEqual(addaLogic.map(r=>r[2]).join('|'),'4|18|36 s|16|Second|8|1|12|4|Gold|24|3|12|6|6|13|Idli|Pia|Friday|EPTB|Solo|Cannot tell|One quarter|4|12|6:30 pm|The same|120 m|Son|The one marked Both|3|21|A|B|7:57 pm|Red with rice|5|D|₹5|56')
assert.equal(addaFacts.map(r=>r[1][0]).join(''),'FTTFFTFTTFTFTFTFTFTF')
for(const [rows,len,start] of [[addaLogic,7,2],[addaLies,5,1],[addaFacts,3,1]])for(const row of rows){
 assert.equal(row.length,len);assert(row.every(Boolean))
 assert.equal(new Set(row.slice(start,-1)).size,len-start-1)
}
const pool=games.map((_,i)=>i).filter(isPlayableGame)
assert.equal(pool.length,new Set(shuffleFamilies.flat()).size)
for(let j=0;j<150;j++){
 const deck=sprintShuffle(pool,6)
 assert.equal(new Set(deck.map(shuffleFamily)).size,6);assert(deck.includes(51))
 const full=sprintShuffle(pool,50)
 assert.equal(new Set(full).size,pool.length)
 for(const i of [6,7,28,30,34,35,37,39,42,48]){
  const c=miniChallengeFor(i,1+j%4,['easy','normal','hard'][j%3])
  assert(c.prompt&&c.sec>0)
  const pub=fastRedactedChallenge(c)
  assert(!('key'in pub||'explain'in pub))
  if(i===28)assert(pub.topic)
  if(c.options){
   assert.equal(new Set(c.options).size,c.options.length)
   if(i===30){assert.notEqual(c.options.join('|'),c.key.join('|'));assert(c.key.every(x=>c.options.includes(x)))}
   else assert(c.options.includes(c.key))
  }else assert(Number.isInteger(c.key)&&c.key>0)
  if(i===42)assert.equal(c.key,c.menu.reduce((s,r)=>s+r.qty*r.price,0))
 }
}
for(const i of [6,7,28,30,35,37,39,48]){
 resetRiotPrompts()
 const rounds=Array.from({length:5},()=>makeMini(i,1,1))
 assert.equal(new Set(rounds.map(c=>c.topic||c.prompt)).size,5)
}
const guesses=(...ns)=>miniStageScores({type:'near',key:100},ns.map((_,j)=>({name:String(j)})),new Map(ns.map((v,j)=>[String(j),{v,ms:300}]))).rows.map(r=>r.points).join(',')
assert.equal(guesses(0),'0')
assert.equal(guesses(100),'100')
assert.equal(guesses(90,110),'100,100')
assert.equal(guesses(95,140),'100,60')
const replay={i:37,arc:{history:[[{attempt:1,correct:0}]],stageDetails:[{prompt:'Question',answer:'A',explain:'Reason'}]}}
assert(roomStumper(replay).includes('Reason'))
replay.arc.history[0][0].correct=1;assert.equal(roomStumper(replay),'')
console.log('Verified new banks, replay, shuffle families and 1,500 live challenge builds.')
`)
