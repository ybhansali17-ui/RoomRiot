const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
const variants=new Set()
for(const hint of ['auto','2']){
 riotSettings.playerCountHint=hint
 for(const packName of Object.keys(riotPresets)){
  if(packName==='chairs')continue
  const choices=setupGamePool(packName)
  for(const len of [1,3,5,6,7,10,15,choices.length])for(let rep=0;rep<25;rep++){
   const deck=sprintShuffle(choices,len)
   assert.equal(deck.length,Math.min(len,new Set([...choices,51]).size))
   assert.equal(deck.length,new Set(deck).size)
   assert(deck.includes(51))
   assert(deck.every(i=>i===51||choices.includes(i)))
   if(hint==='2')assert(deck.every(i=>gameSupportsPlayers(i,2)))
   if(len>=3&&choices.includes(23))assert(deck.includes(23))
   if(len>=5&&choices.includes(24))assert(deck.includes(24))
   if(packName==='all'&&len===5&&hint==='auto'){
    assert(deck.some(i=>[16,25,43,46].includes(i)))
    variants.add([...deck].sort().join(','))
    const duo=effectivePartyLineup(2,'mix',deck).ids
    assert(duo.every(i=>gameSupportsPlayers(i,2)))
    assert(duo.includes(51)&&duo.includes(24))
   }
  }
 }
}
assert(variants.size>4)
assert.equal(sprintShuffle([4,9,4],3).sort().join(','),'4,51,9')
console.log('Favourite rounds, shuffle variety, pack restrictions, and two-player changes passed.')
`)
