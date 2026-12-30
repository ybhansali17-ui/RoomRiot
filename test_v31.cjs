const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
role='host';me='A';riotSettings={...riotDefaults,durations:{}}
const sent31=[]
emit=(type,data)=>sent31.push({type,data})
broadcast=()=>{state={phase,q,id:serial,players,done:[]};emitSpyWords()}
queueRoomUpdate=()=>{}
for(const count of [3,5,10,15,20]){
 players=Array.from({length:count},(_,i)=>({name:'P'+i,online:true,score:0}))
 seats.clear();players.forEach((p,i)=>seats.set('u'+i,{name:p.name}))
 q={i:23};initRelay()
 assert.equal(new Set(q.relay.order).size,count)
 for(let j=0;j<count;j++){
  nextArtist()
  const r=q.relay,id=serial
  assert.equal(r.turn,j+1)
  assert.equal(sent31.at(-1).type,'private')
  assert.equal(seats.get(sent31.at(-1).data.uid).name,r.artist)
  const view31=publicQuestion(q,'play')
  assert(!view31.relay.key&&!view31.relay.guessTimes)
  const wrong=players.find(p=>p.name!==r.artist).name
  const ink={type:'ink',pic:'data:image/webp;base64,AAAA',seq:1,id}
  relayInput(wrong,ink);assert(!r.art)
  relayInput(r.artist,ink);assert.equal(r.art,ink.pic)
  relayInput(r.artist,{...ink,seq:0,pic:'data:image/webp;base64,BBBB'});assert.equal(r.art,ink.pic)
  const word=r.key.split('|')[0]
  for(let i=0;i<3;i++)assert(relayMask(word,i).includes('_'))
  const guess={type:'guess',value:word.toUpperCase(),id}
  relayInput(r.artist,guess);assert.equal(r.hits.length,0)
  relayInput(wrong,{...guess,id:id-1});assert.equal(r.hits.length,0)
  for(const p of players)if(p.name!==r.artist){relayInput(p.name,guess);relayInput(p.name,guess)}
  assert(r.reveal);assert.equal(r.hits.length,count-1);assert.equal(r.mask,word)
  assert(!r.feed.some(x=>x.text===guess.value))
 }
 nextArtist()
 assert.equal(phase,'results');assert.equal(results.length,count)
 assert(players.every(p=>p.score===100))
 q.doubleFinal=true;applyFinalBonus();applyFinalBonus()
 assert(players.every(p=>p.score===200))
}
q={i:22};more(22);assert(players.some(p=>q.prompt.includes(p.name)))
const anon=publicQuestion({i:22,receipts:[{name:'A',token:'abc'}],entries:[{name:'A',j:0,v:'reply'}]},'vote')
assert.equal(anon.entries[0].receipt,'abc');assert(!anon.entries[0].name&&!anon.receipts)
q={i:37,arc:{settings:'normal'}}
const scores31=players.map(p=>({name:p.name,attempt:3,points:95}))
assert.equal(nextRoomLevel(q,scores31),'hard')
assert.equal(nextRoomLevel(q,scores31.map(p=>({...p,points:20}))),'easy')
assert.equal(nextRoomLevel(q,scores31.map(p=>({...p,points:120,basePoints:60}))),'normal')
riotLedger=[{roomLevel:'hard'}];tuneChallenge(37);assert.equal(q.arc.settings,'hard')
q={i:37,doubleFinal:true,skipped:true};applyFinalBonus();assert(!q.doubled)
q={i:31,doubleFinal:true,tie:{}};applyFinalBonus();assert(!q.doubled)
console.log('Relay, masks, stale events, private views, anonymous votes, adaptive level and final score checks passed.')
`)
run(`
role='host';players=[{name:'Nia'},{name:'Dev'},{name:'Pia'}];me='Nia'
q={i:23};initRelay();q.relay.order=['Nia','Dev','Pia'];nextArtist()
const canvas31=$('paper'),el31=$('play')
el31.querySelector=()=>$('title31')
el31.insertAdjacentHTML=(where,html)=>{el31.innerHTML+=html}
canvas31.getContext=()=>({fillRect(){}})
document.createElement=()=>({style:{},setAttribute(){}})
$('inks').append=()=>{}
$('ruler').setAttribute=$('rub').setAttribute=()=>{}
$('relayPic').getAttribute=()=>null
renderRelay(state)
assert(el31.innerHTML.includes('id=paper'))
assert.equal($('relaySecret').textContent,q.relay.key.split('|')[0])
assert(readyMarkup({...state,round:1,n:3,settings:riotSettings}).includes('Draw or guess'))
role='player';me='Dev';state={...state,q:publicQuestion(q,'play')}
renderRelay(state)
assert(el31.innerHTML.includes('relayGuess'))
assert(!el31.innerHTML.includes('id=paper'))
assert(!$('relayMask').textContent.match(/[A-Z]/))
assert(!JSON.stringify(state.q).includes(q.relay.key.split('|')[0]))
receiveInk({id:state.id,seq:1,pic:'data:image/webp;base64,AAAA'})
assert.equal($('relayPic').src,'data:image/webp;base64,AAAA')
role='host';me='';renderRelay(state)
assert(!el31.innerHTML.includes('id=relayGuess'))
console.log('Artist, remote guesser and screen-only host layouts passed.')
`)
