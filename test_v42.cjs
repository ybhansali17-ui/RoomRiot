const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js','riot-festival.js','riot-log.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
assert.equal(rdPrompts.length,399)
assert.equal(new Set(rdPrompts.map(x=>x.prompt)).size,399)
for(const [id,p] of rdPrompts.entries()){
 const bank=rdBank(id)
 if(id>=371)assert(bank.items.length>=12,p.prompt)
 const {top,count}=diveTop(id,[])
 assert(top)
 assert.equal(count,bank.items.filter(x=>x.tier===top.tier).length)
 for(const x of bank.items){
  assert.equal(rdMatch(id,x.name)?.item,x,p.prompt+' / '+x.name)
  assert(rdPoints[x.tier]<=rdPoints[top.tier])
 }
}
me='One'
const rows=rdScore({id:0},[{name:me},{name:'Two'}],new Map([[me,{v:'DDLJ'}]])).rows
const current={session:'Party',round:2,phase:'play',q:{i:52,arc:{stage:1,challenge:{id:0},stageRows:rows}}}
diveTrack(current);assert.equal(divePast.length,0)
current.phase='mini-break';diveTrack(current);diveTrack(current)
assert.equal(divePast.length,1)
assert.equal(divePast[0].mine,'Dilwale Dulhania Le Jayenge')
assert(!localStorage.getItem(diveKey).includes('Two'))
current.phase='results';current.q.arc.history=[rows,[]];current.q.arc.stageDetails=[{prompt:rdPrompts[0].prompt}]
diveTrack(current);assert.equal(divePast.length,1)
console.log('All answers, top tiers, ties, archive and duplicates passed')
`)
