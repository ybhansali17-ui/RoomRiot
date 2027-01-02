const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js','depth-data.js','depth-words0.js','depth-words1.js','depth-words2.js','depth-words3.js','riot-depths.js','depth-mix.js','depth-remix.js','riot-festival.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
assert(rdPrompts.length>=371&&relayWords.length>=114)
for(let i=346;i<371;i++)assert(rdBank(i).items.length>=16,'bank '+i)
assert.equal(rdBank(346).items.length,36)
assert.equal(rdBank(350).items.length,50)
for(let i=0;i<150;i++){
 const pack=sprintShuffle(arcade,10)
 assert([51,52,23,24].every(x=>pack.includes(x)))
 assert.equal(new Set(pack).size,10)
 assert.equal(pack[0],51)
 pack.forEach(rememberGame)
}
role='host';me='P0';on=false;answerProgress=()=>{}
broadcast=()=>{applyFinalBonus();ledgerRound()}
for(const size of [10,15,20]){
 players=Array.from({length:size},(_,i)=>({name:'P'+i,score:10,online:true}))
 q={i:51,title:'Tap Sprint',doubleFinal:size===20,sec:6,arc:{stage:1,total:1,history:[],stageDetails:[],challenge:{type:'sprint',sec:6}}}
 phase='play';serial++;startAt=Date.now()-6100;answers.clear();state={id:serial,phase,session:'sample',players,q};riotLedger=[];round=1
 sprintReport('P1',{hits:300,id:serial-1})
 assert.equal(sprintRoom().counts.size,0)
 for(const p of players){
   for(const hits of [5,10,7,-1,Infinity])sprintReport(p.name,{hits,id:serial})
   assert.equal(sprintRoom().counts.get(p.name),10)
 }
 sprintReceive({id:serial-1,counts:[['P1',200]]})
 assert.equal(sprintRoom().counts.get('P1'),10)
 for(const [i,p] of players.entries()){
   recordMini(p.name,{v:i+1,ms:6000})
   recordMini(p.name,{v:400,ms:6000})
 }
 assert.equal(phase,'results')
 broadcast()
 assert.equal(riotLedger.length,1)
 for(const [i,p] of players.entries()){
  const points=Math.round((i+1)*100/size)*(size===20?2:1)
  assert.equal(p.score,10+points)
  assert.equal(riotLedger[0].scores.find(r=>r.name===p.name).points,points)
 }
}
for(let i=0;i<300;i++)sketchFrame(12,'data:image/webp;base64,AAAA')
assert(sketchFilm.frames.length>=2&&sketchFilm.frames.length<=14)
console.log('Festival banks, shuffle, live counts, duplicate submissions, final bonuses, replay bounds passed')
`)
