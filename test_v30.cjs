const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
const before30=[{name:'Nia',score:70,points:70,rank:1},{name:'Dev',score:69,points:69,rank:2}]
const after30=[{name:'Dev',score:169,points:100,rank:1},{name:'Nia',score:168,points:98,rank:2}]
const sprint30=miniStageScores({type:'sprint'},after30,new Map([['Dev',{v:50}],['Nia',{v:49}]]))
const s30={session:'r30',phase:'results',players:after30,round:2,n:5,settings:{memes:'all'},results:sprint30.rows,q:{i:51,title:'Tap Sprint',arc:{history:[sprint30.rows]}},ledger:[{round:1,i:23,scores:before30},{round:2,i:51,scores:after30}]}
for(const viewer of ['','Nia','Dev'])assert(closeRace(s30,viewer).includes('From 1 behind to 1 ahead'))
assert.equal(closeRace({...s30,q:{skipped:true}},'Dev'),'')
const ev30=chooseMeme(s30,{events:[]})
assert.equal(ev30.title,'Photo finish')
const detail30=memeContext(s30,ev30)
assert.equal(detail30.second,49)
for(const r of ['host','player']){
 role=r
 const html=memeMarkup({...ev30,context:detail30},s30)
 assert(html.includes('Nia')&&html.includes('Dev')&&html.includes('winning margin'))
}
assert.equal(chooseMeme({...s30,settings:{memes:'off'}},{events:[]}),null)
assert.equal(chooseMeme(s30,{events:[{round:1,at:Date.now()}]}),null)
sprint30.rows[1].label='50 taps'
assert.equal(tapFinish(s30),null)
assert(wrappedAwards(s30).some(x=>x.title==='Gully Picasso'&&x.names[0]==='Nia'))
assert(wrappedAwards(s30).some(x=>x.title==='Bijli Fingers'&&x.names[0]==='Dev'))
assert(!wrappedAwards({...s30,ledger:[{i:51,scores:after30.map(x=>({...x,points:100}))}]}).some(x=>x.title==='Bijli Fingers'))
for(let k=2;k<=20;k++)assert(spotlightAt(k-1,k)<finaleDelay({players:Array(k)}))
assert.equal(chairTempo({active:['A','B'],stage:1}),1.14)
assert(chairStageIntro({chair:{stage:3,nextActive:['Nia','Dev'],outcomes:[]}}).includes('Nia vs Dev'))
assert.equal(recentGames().length,0)
sprintShuffle([16,25,23,24,51,2],5)
assert.equal(recentGames().length,0)
rememberGame(16);rememberGame(2)
for(let j=0;j<30;j++){
 const ids=sprintShuffle([16,25,23,24,51,2,4],5)
 assert(ids.includes(25)&&ids.includes(4)&&!ids.includes(2))
}
assert.equal(sketchScenes.length,24)
console.log('Rivalries, host and player reactions, podium, chairs, drawing prompts and played-game memory passed.')
`)
ctx.requestAnimationFrame=()=>1
ctx.cancelAnimationFrame=()=>{}
run(`
me='Nia'
let marks=0
const mockInk={fillRect(){marks=0},getImageData(){return marks},putImageData(v){marks=v},stroke(){marks++},beginPath(){},moveTo(){},lineTo(){}}
Object.assign($('paper'),{getContext:()=>mockInk,setPointerCapture(){},getBoundingClientRect:()=>({width:720,height:480,left:0,top:0})})
document.createElement=()=>({style:{},setAttribute(){}})
$('inks').append=()=>{}
$('oval').setAttribute=$('rub').setAttribute=$('ruler').setAttribute=()=>{}
draw({querySelectorAll:()=>[]},{i:23,groups:[{word:'Auto',members:['Nia']}]})
const stylus={pointerId:1,clientX:10,clientY:10}
const drag30=()=>{let canvas=$('paper');canvas.onpointerdown(stylus);canvas.onpointerup({...stylus,clientX:80});canvas.onlostpointercapture(stylus)}
$('ruler').onclick();drag30();assert.equal(marks,1)
$('undo').onclick();assert.equal(marks,0)
$('redo').onclick();assert.equal(marks,1)
$('wipe').onclick();assert.equal(marks,0)
$('undo').onclick();assert.equal(marks,1)
drag30();assert($('redo').disabled)
assert.equal(marks,2)
assert(wrappedAwards({...s30,ledger:[{i:24,chairWinner:'Nia',scores:after30}]}).some(a=>a.title==='Kursi Ka Khiladi'&&a.names[0]==='Nia'))
`)
run(`(async()=>{
 let offset,deadline,source={playbackRate:{},connect(){return this},stop(t){deadline=t},start(t,v){offset=v}}
 on=true;epoch=1500;state={id:123,phase:'play',q:{i:24}}
 chairBufferPromise=Promise.resolve({duration:24})
 audioCtx={currentTime:12,createBufferSource:()=>source,createGain:()=>({gain:{},connect(){}})}
 await startChairMusic({wait:5000,chair:{stage:3,active:['Dev','Nia'],musicOffset:1}})
 assert.equal(source.playbackRate.value,1.14)
 assert(Math.abs(offset-2.14)<.0001)
 assert.equal(deadline,16)
 console.log('Canvas line, undo, redo, clear and late audio start with scheduled stop passed.')
})()`).catch(err=>{console.error(err);process.exitCode=1})
