const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
riotSettings={...riotDefaults,difficulty:'normal'}
for(const row of decoder28)for(const tile of row[0].split(' '))assert(photoArt(tile),tile)
for(const [name,pool] of roomSets28){assert.equal(pool.length,new Set(pool).size);for(const item of pool)assert(photoArt(item),name+item)}
for(const rows of [decoder28,globe28]){
 assert.equal(rows.length,new Set(rows.map(x=>x[0])).size)
 for(const row of rows){assert.equal(row.length,6);assert.equal(new Set(row.slice(1,5)).size,4);assert(row.every(Boolean))}
}
for(let level=0;level<3;level++){
 for(const i of [8,26,38,50]){
  const seen=new Set()
  for(let stage=1;stage<=5;stage++){
   const c=miniChallengeFor(i,stage,['easy','normal','hard'][level])
   assert(!seen.has(c.prompt),c.prompt);seen.add(c.prompt)
   if(i===50)assert.equal(c.sec,5)
   const pub=fastRedactedChallenge(c)
   assert(!pub.key&&!pub.explain&&(!pub.questions||pub.questions.every(x=>!x.key&&!x.explain)))
   if(i===8)assert(qualityQuestion(pub,8).includes('rebus-strip'))
  }
 }
}
for(let j=0;j<600;j++){
 const c=recallBoard(j%3),b=c.board
 assert.equal(b.length,9)
 const [absent,pos,rel]=c.questions
 assert.equal(absent.options.filter(x=>!b.includes(x)).join(''),absent.key)
 const positions=['top left','top centre','top right','middle left','centre','middle right','bottom left','bottom centre','bottom right']
 assert(pos.prompt.includes('the '+positions[b.indexOf(pos.key)]+' tile'))
 const origin=b.find(x=>rel.prompt.endsWith(x+'?')),index=b.indexOf(origin)
 const delta=rel.prompt.includes('above')?-3:rel.prompt.includes('below')?3:rel.prompt.includes('left')?-1:1
 if(Math.abs(delta)===1)assert.equal(Math.floor(index/3),Math.floor((index+delta)/3))
 assert.equal(rel.key,b[index+delta])
 for(const q of [...c.questions,panic28(j%3),decoderQuestion(j%3),globeQuestion(j%3)]){
  assert.equal(new Set(q.options).size,4,q.prompt);assert(q.options.includes(q.key))
 }
}
const intro=countdownMarkup({q:{title:'Tap Sprint',i:51},elapsed:4100,round:3,n:3})
assert(intro.includes('FINAL GAME')&&intro.includes('id=count>1<')&&intro.includes('deck-toy'))
console.log('v28 • artwork, 600 memory boards and question sets, countdown, redaction and five-second timing passed')
`)
