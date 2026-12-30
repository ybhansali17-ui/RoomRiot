const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
let ids=games.map((_,i)=>i).filter(i=>isPlayableGame(i))
assert.equal(ids.length,48)
assert.equal(new Set(ids.map(i=>deckArt(i))).size,48)
for(let i of ids){
 assert(gameCover(i).includes('deck-toy'))
 let view26={q:{i,title:games[i][0]},round:1,n:3,settings:{}}
 assert(countdownMarkup(view26).includes(deckArt(i)))
}
assert.equal(new Set(ids.map(i=>introStyle(i))).size,4)
me='Jo';let ps26=[{name:'Jo',score:35},{name:'Lee',score:35}]
let s26={phase:'final',session:'a26',elapsed:500,players:ps26,ledger:[{title:'Ink trick',scores:ps26.map(p=>({...p,rank:1,prev:1,points:35}))}],settings:{memes:'off'}}
assert(personalMedal(s26).includes('Ink trick'))
assert(finalCeremony(s26).includes('--reveal:-500ms'))
state=s26;initFinale(s26)
assert.equal(finaleTimers.length,2)
assert(!personalMedal({...s26,ledger:[]}))
console.log('48 covers, game intros, personal awards and rejoin timing passed')
`)
