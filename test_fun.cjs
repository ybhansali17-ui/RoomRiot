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
assert.equal(FUN_VIBES.length,4)
const stats=partyFunStats()
assert(Object.values(stats).reduce((a,b)=>a+b,0)>=250)
for(const [kind,rows] of Object.entries(FUN_PROMPTS.common)){
 const entire=themedFunRows(kind,'mixed')
 const ids=entire.map(row=>promptFingerprint(kind,row))
 assert.equal(ids.length,new Set(ids).size,'Duplicate '+kind)
 for(const row of entire){
  if(Array.isArray(row)){
   assert.equal(row.length,kind==='spy'?2:kind==='rare'?7:5,'Invalid row '+row.join('|'))
   assert(row.every(x=>x.trim()&&x.length<=145))
   assert.equal(new Set(row.slice(1)).size,row.length-1)
  }else assert(row.trim()&&row.length<=145)
 }
 for(const vibe of FUN_VIBES.slice(1)){
  const own=themedFunRows(kind,vibe)
  assert.equal(own.length,rows.length+FUN_PROMPTS[vibe][kind].length)
  assert(FUN_PROMPTS[vibe][kind].every(x=>own.includes(x)))
  for(const other of FUN_VIBES.slice(1).filter(x=>x!==vibe))assert(FUN_PROMPTS[other][kind].every(x=>!own.includes(x)))
 }
}
assert(riotMemes.every(x=>x.length===8))
assert.equal(new Set(riotMemes.flat()).size,96)
for(const vibe of FUN_VIBES){
 riotSettings={...riotDefaults,vibe};riotRecent=[];resetRiotPrompts();
 q={arc:{entry:null}};players=[{name:'A',score:0},{name:'B',score:0},{name:'C',score:0},{name:'D',score:0}]
 for(const [i,kind] of [[10,'rare'],[16,'vote'],[29,'mind']]){
  let seen=new Set()
  const allowed=themedFunRows(kind,vibe).map(x=>Array.isArray(x)?x[0]:x)
  for(let j=0;j<5;j++){
   let c=makeMini(i,2,1);assert(allowed.includes(c.prompt));assert(!seen.has(c.prompt));seen.add(c.prompt);assert(c.sec>=14)
   if(c.options)assert(c.options.every(x=>typeof x==='string'&&x.trim()))
  }
 }
 q={};more(22);assert(themedFunRows('punchline',vibe).includes(q.prompt))
 q={};more(23);assert(q.groups.every(g=>themedFunRows('drawing',vibe).includes(g.word)))
 q={};initSpy();assert(themedFunRows('spy',vibe).some(pair=>pair.includes(q.spy.word)&&pair.includes(q.spy.other)))
 let planned=funRareLineup(10,[...rare,...riotRare]);assert.equal(new Set(planned.map(row=>row[0])).size,10)
 assert(planned.every(row=>themedFunRows('rare',vibe).includes(row)))
}
assert(riotPresets.party.every(i=>Number.isInteger(i)&&i>=0&&i<games.length))
console.log('New original party library:',JSON.stringify(stats),'total:',Object.values(stats).reduce((a,b)=>a+b,0))
`)
console.log('All four vibes, seven question banks, 96 meme captions, prompt rotation, voting, drawing, punchline, undercover and new playlist verified.')
