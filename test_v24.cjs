const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
me='P0'
for(let n of [2,3,10,15,20]){
 const ps=Array.from({length:n},(_,i)=>({name:'P'+i,score:10*i}))
 let x={phase:'play',round:2,q:{i:19,groups:[{members:['P0','P1']}],arc:{challenge:{type:'duel',key:'Secret'}}},players:ps,done:['P1']}
 assert.match(duelStage(x),/✓ Locked/)
 assert.match(duelStage(x),/10 pts/)
 assert(!duelStage(x).includes('Secret'))
 assert.equal((roomPulse(x,true).match(/pulse-player/g)||[]).length,n-1)
 x.q.arc.flowLive={players:ps.map((p,i)=>({name:p.name,stage:i+1}))}
 x.q.arc.total=3
 assert.equal((roomPulse(x,true).match(/pulse-player/g)||[]).length,Math.min(n,3))
 x.results=[{name:'P0',points:45},{name:'P1',points:45}]
 assert.match(spotlight(x),/Sharing/)
 x.results[1].points=50
 assert.match(spotlight(x),/5 pts behind/)
 x.q.skipped=true;assert.equal(spotlight(x),'')
}
assert(!roomPulse({players:[{name:'<img>'}],q:{},done:[]}).includes('<img>'))
console.log('Room progress, duels and result cards passed')
`)
