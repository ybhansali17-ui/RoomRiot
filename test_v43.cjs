const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js','riot-festival.js','riot-log.js','depth-party.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
assert.equal(rdPrompts.length,444)
assert.equal(new Set(rdPrompts.map(p=>p.prompt)).size,444)
let total=0
for(let i=399;i<444;i++){
 const bank=rdBank(i)
 assert(bank.items.length>=20)
 total+=bank.items.length
 for(const item of bank.items){
  assert.equal(rdMatch(i,item.name)?.item,item)
  assert(Number.isFinite(rdPoints[item.tier]))
 }
 for(const [key,item] of bank.exact)assert.equal(rdMatch(i,key)?.item,item)
 assert.equal(diveTop(i,[]).top.tier,Math.max(...bank.items.map(x=>x.tier)))
}
for(const [id,word] of [[400,'dholak'],[401,'sitar'],[402,'bansuri'],[405,'arrow'],[406,'surfboard'],[409,'jamun'],[408,'mosambi'],[411,'haldi'],[414,'kati roll'],[416,'nieuwjaarsrolletje'],[419,'papal ring'],[420,'yawp'],[420,'peep']])assert(rdMatch(id,word),word)
assert(!rdMatch(402,'tabla',true))
assert(!rdMatch(420,'goat'))
assert(!rdMatch(408,'grapes'))
const sc=rdScore({id:407},[{name:'A'},{name:'B'}],new Map([['A',{v:'grapes'}],['B',{v:'grape'}]]))
assert(sc.rows.every(r=>!r.unique&&r.word==='Grape'))
for(let n=0;n<100;n++){
 const h=Array.from({length:0})
 for(let j=0;j<10;j++)h.push(rdMixDraw(h))
 assert.equal(new Set(h.map(x=>x.kind)).size,10)
 assert(rdPartyKinds.includes(h[0].kind)&&rdPartyKinds.includes(h[5].kind))
}
console.log('New question-answer pairs',total)
`)
