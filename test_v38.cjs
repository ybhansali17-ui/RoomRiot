const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
role='host';me='A';players=['A','B','C'].map(name=>({name,score:0,online:true}))
q={i:4,sec:11,arc:{}}
const count38={type:'count',key:'7',sec:11}
const result38=(c,values)=>miniStageScores(c,players,new Map(values.map((v,i)=>[players[i].name,{v,ms:6000}]))).rows
assert(!miniValid(count38,'7a'))
assert(miniValid(count38,'07'))
const scored=result38(count38,['07','7','8'])
assert.equal(scored.find(p=>p.name==='A').points,scored.find(p=>p.name==='B').points)
assert(scored.find(p=>p.name==='A').points>0)
assert.equal(scored.find(p=>p.name==='C').points,0)
assert.equal(result38({type:'echo',key:'007',sec:14},['7'])[0].correct,0)
const depth38={type:'depth',id:0}
const picks=result38(depth38,['DDLJ','Dilwale Dulhania Le Jayenge','Swades'])
assert.equal(picks.filter(p=>p.unique).length,1)
assert.equal(picks.find(p=>p.unique).name,'C')
assert(!miniValid(depth38,'Made up title'))
assert.equal(rdMatch(0,'Dilwale Dulhania Le Jayegne',true).confirm,true)
assert(!miniValid(depth38,'Dilwale Dulhania Le Jayegne'))
`)
assert(!fs.readFileSync('index.html','utf8').split('const joinCode=').pop().includes('openGameGuide('))
