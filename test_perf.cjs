/* Deterministic load/transport and audio queue regressions. Optional V11 snapshot
 * in perf-baseline/ provides before/after comparison. No live room is modified. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{performance}=require('node:perf_hooks')
const read=(file,base='')=>fs.readFileSync(base&&fs.existsSync(base+file)?base+file:file,'utf8')
const modules=['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js']
function engine(base=''){
 let now=100000,timers=new Map(),timerId=0,storage=new Map(),objects=new Map(),writes=0
 function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},remove(){},prepend(){},disabled:false});return objects.get(id)}
 const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){const id=++timerId;timers.set(id,{fn,at:now+ms});return id},clearTimeout(id){timers.delete(id)},setInterval(){return 1},clearInterval(){},location:{search:''},performance:{now:()=>now},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},sessionStorage:{getItem:k=>storage.get(k)||null,setItem(k,v){writes++;storage.set(k,v)}}}
 vm.createContext(ctx);for(const f of modules)vm.runInContext(read(f,base),ctx)
 vm.runInContext(read('index.html',base).split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
 const run=s=>vm.runInContext(s,ctx)
 run(`view=s=>{state=s};riotFx=()=>{};say=()=>{};on=false;role='host';code='BENCH';me='P0';riotSettings={...riotDefaults,autoAdvance:false,readyCheck:false,memes:'off',music:false};players=Array.from({length:20},(_,i)=>({name:'P'+i,score:0,online:true}));round=1;n=5;riotSession='perf';riotLedger=[];results=[];phase='lobby';serial=100;resetMemeSession(riotSession);let packets=[];bus={send(m){packets.push({event:m.event,bytes:JSON.stringify(m.payload).length,at:Date.now()});return Promise.resolve('ok')}};const packetStats=()=>({messages:packets.length,bytes:packets.reduce((s,x)=>s+x.bytes,0),events:packets.map(p=>p.event)});`)
 function advance(ms){const target=now+ms;while(true){let due=[...timers].filter(([,v])=>v.at<=target).sort((a,b)=>a[1].at-b[1].at)[0];if(!due)break;timers.delete(due[0]);now=due[1].at;due[1].fn()}now=target}
 return {run,advance,clear:()=>timers.clear(),writes:()=>writes,element}
}
function compare(base=''){
 const e=engine(base),r=e.run
 r(`q={i:24,title:'Musical Chairs',color:'#aabcef'};initChairs();startChairStage(q.chair.original);clearTimeout(timer);packets=[]`)
 e.advance(r('q.wait')+200);const w0=e.writes()
 r(`for(let i=1;i<=18;i++)recordChair('P'+i,{seat:i-1,at:q.wait+200});assert.equal(q.chair.claims.filter(Boolean).length,18)`)
 e.advance(200)
 const chairs=r('packetStats()');chairs.backups=e.writes()-w0
 r(`recordChair('P19',{seat:0,at:q.wait+210});recordChair('P0',{seat:18,at:q.wait+220});assert.equal(q.chair.outcomes.find(x=>x.name==='P19').status,'taken');assert.equal(q.chair.nextActive.length,19)`);e.clear()
 // 20 players voting / answering at roughly the same instant.
 r(`q={i:16,title:'Janta Vote',color:'#aabcef',sec:14};initMini(16,null);q.arc.stage=1;q.arc.challenge=makeMini(16,1,1);phase='play';serial++;answers.clear();startAt=Date.now();broadcast();packets=[];for(let i=1;i<=18;i++)recordMini('P'+i,{v:q.arc.challenge.options[0],ms:500});`)
 e.advance(200);const early=r('packetStats()');e.advance(500);const answers=r('packetStats()');assert.equal(r('answers.size'),18);e.clear()
 // 20 simultaneous ready signals, excluding the final player so the batch is measurable.
 r(`phase='ready';serial++;q={i:16,title:'Janta Vote',ready:[],introSec:5};answers.clear();startAt=Date.now();broadcast();packets=[];for(let i=1;i<=18;i++)recordReady('P'+i)`)
 e.advance(200);const ready=r('packetStats()');r(`recordReady('P19');recordReady('P0');assert.equal(phase,'intro')`);e.clear()
 // Undercover secrets are sent once initially and retried only for the correct UID.
 r(`phase='play';serial++;q={i:25,title:'Undercover'};initSpy();seats.clear();for(let i=1;i<20;i++)seats.set('uid'+i,{name:'P'+i});packets=[];broadcast();broadcast();broadcast()`)
 const spy=r("packets.filter(x=>x.event==='private').length")
 if(!base){r(`packets=[];emitSpyWords('uid4');assert.equal(packets.filter(x=>x.event==='private').length,1)`)}
 e.clear()
 // 40-game scoreboard remains, but old drawings are no longer retransmitted.
 r(`let art='data:image/webp;base64,'+'A'.repeat(9800);results=players.map(p=>({name:p.name,points:10,entry:art}));phase='final';q=null;serial++;packets=[];broadcast()`)
 const final=r('packetStats()')
 if(!base){
  r(`assert.equal(publicQuestion({i:16,arc:{history:[[{points:100}]],stageDetails:[{prompt:'Old'}],challenge:{type:'crowd',options:['A','B'],key:'A'}}},'play').arc.history,undefined);assert.equal(publicQuestion({i:16,arc:{history:[[{points:100}]],stageDetails:[{prompt:'Old'}],challenge:{type:'crowd',key:'A'}}},'results').arc.history.length,1);assert.equal(publicQuestion({i:25,spy:{assigned:{P0:'secret'},undercover:'P0',word:'A',other:'B'}},'play').spy.assigned,undefined)`)
 }
 return {chairs,answerWithin200ms:early,answers,ready,spyPrivateMessages:spy,final}
}
const previous=fs.existsSync('perf-baseline/index.html')?compare('perf-baseline/'):null,updated=compare()
if(previous)console.log('V11 baseline',JSON.stringify(previous));console.log('V13 optimized',JSON.stringify(updated))
assert.equal(updated.chairs.messages,1);assert(updated.chairs.backups<=1);assert.equal(updated.answerWithin200ms.events[0],'progress');assert(updated.answers.bytes<1500);assert.equal(updated.ready.messages,1);assert.equal(updated.spyPrivateMessages,19);assert(updated.final.bytes<30000)
if(previous){assert(updated.chairs.bytes<previous.chairs.bytes/5);assert.equal(previous.chairs.messages,18);assert.equal(previous.answerWithin200ms.messages,0);assert(updated.final.bytes<previous.final.bytes/10)}
function audioContext(loadDelay){
 let inFlight=0,peak=0,requests=[],starts=[],card=null
 const gain=()=>({gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){}},connect(){return this},disconnect(){}})
 const audioCtx={state:'running',currentTime:0,decodeAudioData:async()=>({duration:12.04}),createBufferSource(){return{connect(){return gain()},disconnect(){},start(...args){starts.push({at:performance.now(),args})},stop(){}}},createGain:gain}
 const section={prepend(d){card=d}}
 const ctx={console,assert,Math,Map,Set,Array,Number,Date,AbortController,performance,setTimeout,clearTimeout,fetch:async(url)=>{requests.push(url);inFlight++;peak=Math.max(peak,inFlight);await new Promise(r=>setTimeout(r,loadDelay));inFlight--;return {ok:true,arrayBuffer:async()=>new ArrayBuffer(32)}},audioCtx,on:true,role:'host',riotSettings:{memes:'host'},state:{phase:'lobby',settings:{memes:'host'}},stateLog:[],stopInterlude(){},stopRiotFx(){},$:id=>id==='memeMoment'?card:null,app:{querySelector:()=>section,prepend:d=>card=d},document:{createElement:()=>({dataset:{},setAttribute(){},remove(){card=null}})},safeText:s=>String(s)}
 vm.createContext(ctx);vm.runInContext(read('riot-memes.js'),ctx)
 return {run:s=>vm.runInContext(s,ctx),requests,starts,peak:()=>peak,card:()=>card}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function testAudio(){
 let warm=audioContext(35);warm.run("prepareMemeClips();assert.equal(memeLoading,2);state.phase='play'");await wait(130);assert.equal(warm.requests.length,2);assert.equal(warm.run('memeBuffers.size'),2);assert.equal(warm.run('memeQueue.length'),18)
 warm.run("state.phase='results';pumpMemeQueue()");for(let i=0;i<50&&warm.run('memeBuffers.size')<20;i++)await wait(30)
 assert.equal(warm.run('memeBuffers.size'),20);assert.equal(warm.peak(),2);warm.run('prepareMemeClips()');assert.equal(warm.requests.length,20)
 console.log('Audio preload: 20 assets, two concurrent requests, no new background loads during play.')
 const guestWarm=audioContext(35);guestWarm.run("role='player';state.settings.memes='all';prepareMemeClips();assert.equal(memeLoading,1);state.phase='play'");await wait(100);assert.equal(guestWarm.requests.length,1);assert.equal(guestWarm.run('memeBuffers.size'),1)
 const sharedEvent="state={id:11,phase:'results',settings:{memes:'all'},meme:{clip:'khatam',name:'P2',kind:'tease',id:11,phase:'results',round:1,key:'shared:11',delay:200,context:{type:'chair',game:'Musical Chairs',winner:'P1'}},memeAge:0};syncMemeMoment(state)"
 const host=audioContext(50),guest=audioContext(90);host.run(sharedEvent);guest.run("role='player';"+sharedEvent);await wait(370)
 assert.equal(host.starts.length,1);assert.equal(guest.starts.length,1);assert(Math.abs(host.starts[0].at-guest.starts[0].at)<70);assert.equal(host.card().dataset.audio,'playing');assert.equal(guest.card().dataset.audio,'playing');assert(host.card().innerHTML.includes('P2'));assert.equal(host.card().innerHTML,guest.card().innerHTML);host.run('clearMemeMoment()');guest.run('clearMemeMoment()')
 console.log('V13 shared cue: independent host and guest contexts start the same audio, name, and moment; guest preload limited to one background request.')
 for(let [delay,expected,cancel] of [[100,1,false],[1300,0,false],[500,0,true]]){
  const a=audioContext(delay),zero=performance.now()
  a.run(`role='player';state={id:9,phase:'results',settings:{memes:'all'},meme:{clip:'totla',name:null,title:'A funny moment',detail:'The room agreed',kind:'hype',id:9,phase:'results',round:4,key:'test:9:totla',delay:200},memeAge:0};syncMemeMoment(state)`)
  await wait(250);assert(a.card());if(cancel)a.run("state.phase='play';clearMemeMoment()");await wait(Math.max(500,delay+120))
  assert.equal(a.starts.length,expected);assert.equal(a.requests.length,1)
  if(expected){const elapsed=a.starts[0].at-zero;assert(elapsed>=190&&elapsed<450)}
  console.log('Audio',delay+'ms simulated delay',cancel?'phase changed':'results',a.starts.length?'played on cue':'late/stale voice suppressed')
  a.run('clearMemeMoment()')
 }
}
testAudio().catch(e=>{console.error(e);process.exitCode=1})
