const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
role='host';me='A';players=['A','B','C'].map(name=>({name,score:0}))
q={i:45,groups:[{members:['A','B','C']}],arc:{}}
const c32=makeMini(45,1,1)
assert(c32.freeThought&&!c32.options)
assert(miniValid(c32,'पानी पूरी'))
assert(!miniValid(c32,'<script>'))
assert(!miniValid(c32,'  '))
assert.equal(thoughtKey('Chai!'),thoughtKey('Tea'))
assert.equal(thoughtKey('Pani puri'),thoughtKey('Golgappa'))
const score32=miniStageScores(c32,players,new Map([['A',{v:'Vada pav',ms:0}],['B',{v:'Wadapav',ms:0}],['C',{v:'Dosa',ms:0}]]))
assert.equal(score32.rows[0].points,50)
assert.equal(score32.rows[2].points,0)
assert(thoughtPair(q,score32.rows).includes('Vada pav'))
assert.equal(new Set([c32.prompt,...Array.from({length:39},()=>makeMini(45,1,1).prompt)]).size,40)
assert.equal(socialMenus.length,28)
for(const [kind,p,...options] of socialMenus){
 const count=kind==='rare'?6:4
 assert(options.length>count)
 assert.equal(new Set(options).size,options.length,p)
 const row=remixSocial([p,...options.slice(0,count)])
 assert.equal(row.length,count+1)
 assert.equal(new Set(row).size,row.length)
}
assert.equal(roomEstimates32.length,20)
assert(voteMoment({type:'rare',prompt:'Test'},[['x',0],['y',1],['z',2]]).includes('<strong>y</strong>'))
assert(voteMoment({type:'crowd',prompt:'Test'},[['x',2],['y',2]]).includes('Tied'))
for(const size of [5,7,10,15]){
 const drawn=new Set()
 for(let n=0;n<500;n++){
  const ids=sprintShuffle(arcade,size)
  assert.equal(new Set(ids).size,size)
  assert([23,24,51].every(i=>ids.includes(i)))
  assert(ids.every(i=>replayTier(i)===0))
  assert(!ids.some((id,j)=>similarRound(id,ids.slice(j+1))))
  ids.forEach(id=>{drawn.add(id);rememberGame(id)})
 }
 assert(drawn.size>=12,'variety '+size+' '+drawn.size)
}
riotSettings.playerCountHint='2'
for(let n=0;n<250;n++){
 const direct=sprintShuffle(setupGamePool('all'),10)
 const auto=duelReplacements(sprintShuffle(arcade,10))
 for(const set of [direct,auto]){
  assert.equal(new Set(set).size,10)
  assert(set.every(i=>gameSupportsPlayers(i,2)&&replayTier(i)===0))
 }
}
console.log('Replay, social options, partner scoring and vote reveals passed')
`)
