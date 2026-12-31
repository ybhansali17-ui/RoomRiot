const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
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
assert.equal(Object.keys(rdThemes).length,16)
assert.equal(rdPrompts.length,346)
assert.equal(miniCount(52),7)
for(const n of rdLengths){riotSettings.depthRounds=n;assert.equal(miniCount(52),n)}
const sample35=(k,v)=>rdMatch(rdRoot[k],v)?.item.name
assert.equal(sample35('element','Au'),'Gold')
assert.equal(sample35('usa','CA'),'California')
assert.equal(sample35('local','BVI'),'Borivali')
assert.equal(sample35('language','Oriya'),'Odia')
assert.equal(sample35('state','UP'),'Uttar Pradesh')
assert.equal(sample35('city','Bangalore'),'Bengaluru')
assert.equal(sample35('city','Darjeeling'),'Darjeeling')
assert.equal(sample35('city','Bombay'),'Mumbai')
assert.equal(sample35('capital','Delhi'),'New Delhi')
assert.equal(sample35('food','brinjal'),'eggplant')
assert.equal(sample35('city','Goa'),undefined)
assert.equal(sample35('state','Goa'),'Goa')
assert.equal(rdMatch(rdPrompts.findIndex(p=>p.prompt.includes('Deepika Padukone')),'YJHD').item.name,'Yeh Jawaani Hai Deewani')
assert(!rdMatch(rdPrompts.findIndex(p=>p.prompt.includes('Alia Bhatt')),'YJHD',true))
for(const [kind,n] of Object.entries({city:3923,element:118,language:22,state:36,local:29,usa:50,pixar:28,olympics:23,food:128}))assert.equal(rdBank(rdRoot[kind]).items.length,n)
let checks=0,aliasChecks=0
for(const [id,p] of rdPrompts.entries()){
 const bank=rdBank(id)
 assert(bank.items.length>=10,p.prompt)
 for(const item of bank.items){
  checks++
  const alt=p.aliases||(['country','film'].includes(p.kind)?rdAliases:{})
  for(const alias of (alt[item.name]||'').split('|').filter(Boolean)){
   aliasChecks++;assert.equal(rdMatch(id,alias)?.item,item)
  }
 }
}
const types=new Set()
for(let j=0;j<200;j++){
 resetRiotPrompts()
 const history=[],seen=new Set()
 const len=rdLengths[j%4]
 for(let t=1;t<=len;t++){
  const {prompt,kind}=rdMixDraw(history)
  assert(!seen.has(kind));seen.add(kind);types.add(kind)
  history.push({prompt})
 }
 assert.equal(seen.size,len)
 if(len>=5)assert(seen.has('memory')||seen.has('tiles'))
}
assert.equal(types.size,16)
const boards=rdPrompts.filter(p=>p.pictures);assert.equal(new Set(boards.map(p=>p.pictures.slice().sort().join())).size,48);for(const p of boards)assert.equal(new Set(p.pictures).size,12)
for(const p of boards){assert(!(p.pictures.includes("🍎")&&p.pictures.includes("🍏")));assert.deepEqual(rdBoard((boards.indexOf(p)+1)*7919).pictures,p.pictures)}
const tile=rdPrompts.findIndex(p=>p.phrase);assert(rdMatch(tile,"party"));assert(!rdMatch(tile,"purrry",true));assert(!rdMatch(tile,"pan"));assert.equal(rdShared([{name:"B",word:"a"}],{word:"a"}),"Same as B")
console.log("Tile banks",rdPrompts.map((p,i)=>p.phrase?rdBank(i).items.length:null).filter(Boolean))
console.log('Validated',checks,'answer placements and',aliasChecks,'aliases across all questions. 200 sets passed.')
`)
