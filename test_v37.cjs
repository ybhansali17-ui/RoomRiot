const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const starts=[],ctx={assert,starts,window:{},navigator:{},on:true,state:{q:{i:52}},
 audioCtx:{state:'running',currentTime:30,createBuffer(_,len){const a=new Float32Array(len);return {getChannelData(){return a}}},
 createBufferSource(){return {playbackRate:{},connect(){},disconnect(){},start(t){starts.push(t)},stop(){this.onended()}}}}}
vm.createContext(ctx)
for(const f of ['riot-tide.js','riot-fx.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(`
prepareRiotFx=()=>{}
for(let i=5;i>0;i--)riotFx('count',i)
riotFx('go')
assert.equal(starts.length,6)
stopRiotFx()
for(let tier=-1;tier<=5;tier++){
 const length=.75+(tier+1)*.14
 assert(tideSound('dive',tier,length))
 assert.equal(starts.at(-1),30+length)
 assert.equal(tideVoices.size,2)
 stopRiotFx()
 assert.equal(tideVoices.size,0)
}
for(const type of ['last','tile','lock','game','watch','answer','undo','miss']){
 for(let n=type==='last'?1:0;n<=(type==='tile'?7:type==='last'?3:0);n++)assert(tideSound(type,n))
}
assert.equal(tideBuffers.size,31)
for(const [key,b] of tideBuffers){
 const a=b.getChannelData(0)
 assert(a.every(v=>Number.isFinite(v)&&Math.abs(v)<.86),key)
 assert(a.some(v=>Math.abs(v)>.05),key)
 assert(Math.abs(a.at(-1))<.001,key)
}
on=false;stopRiotFx();assert(!tideSound('go'));assert.equal(tideVoices.size,0)
on=true;audioCtx.state='suspended';assert(!tideSound('watch'))
const box=()=>{}
const gradient={addColorStop(){}}
const c={createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,fillRect(){}}
rdStars(c,box,126,1);rdPilot(c,box,3,2,1);rdWhale(c,box,126,140,0,true);rdDistanceReef(box,126,220,0,1,true);rdBurst(c,box,60,40,.1,'#aabbcc',3)
`,ctx)
console.log('31 cues, scheduled landings, mute, peak checks and pixel scene helpers passed')
