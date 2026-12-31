const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
role='host';me='A';players=['A','B','C'].map(name=>({name,score:0}))
assert.equal(games[52][0],'Riot Depths')
assert(arcade.includes(52)&&isMini(52)&&gameSupportsPlayers(52,2))
assert.equal(rdBank(0).items.length,98)
assert.equal(rdBank(1).items.length,195)
const dd='Dilwale Dulhania Le Jayenge'
for(const s of ['DDLJ','D.D.L.J.','ddlj',dd])assert.equal(rdMatch(0,s).item.name,dd)
for(const s of ['Dilwale Dulhnia Le Jayenge','Dilwale Dulhania Le Jaygne','Dilwale Dulhnia Le Jayeng']){
 const r=rdMatch(0,s,true)
 assert(r.confirm&&r.item.name===dd)
 assert(!rdMatch(0,s))
}
assert.equal(rdMatch(0,'Dilwale',true).item.name,'Dilwale')
assert.equal(rdMatch(0,'K3G').item.name,'Kabhi Khushi Kabhie Gham')
assert.equal(rdMatch(1,'U.S.A.').item.name,'United States')
for(const s of ['DDL','Dilwa','K3','Don 3','Jab','random','<script>'])assert(!rdMatch(0,s,true),s)
assert(!rdMatch(1,'Congo',true))
assert(!rdMatch(1,'Nigeri',true))
assert(!rdMatch(2,'Peru'))
assert(!rdMatch(0,'USA'))
let lowest=Infinity
for(const [id,p] of rdPrompts.entries()){
 const values=rdBank(id).items
 lowest=Math.min(lowest,values.length)
 assert(values.length>5,p.prompt)
 assert(values.every(x=>rdMatch(id,x.name)?.item===x),p.prompt)
}
console.log(rdPrompts.length,'prompts, minimum',lowest)
q={i:52};initMini(52)
const c={type:'depth',id:0,sec:22,prompt:rdPrompts[0].prompt}
const sc=miniStageScores(c,players,new Map([['A',{v:'ddlj'}],['B',{v:dd}],['C',{v:'K3G'}]]))
assert.equal(sc.rows[0].name,'C')
assert.deepEqual(sc.rows.map(x=>x.points).join(','),'20,10,10')
assert(!miniValid(c,'Film'))
assert(miniValid(c,botMiniValue(c)))
for(let k=0;k<25;k++){
 q.arc.stageDetails=[]
 const kinds=new Set()
 for(let j=1;j<=3;j++){
  const x=miniChallengeFor(52,j,'normal');kinds.add(rdPrompts[x.id].kind)
  assert(miniValid(x,botMiniValue(x)))
  q.arc.stageDetails.push({prompt:x.prompt})
 }
 assert.equal(kinds.size,3)
}
console.log('Riot Depths validation passed')
`)
