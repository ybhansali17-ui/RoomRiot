const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const clock={dataset:{},animate(){pulses++}},ctx={me:'Player',window:{matchMedia:()=>({matches:reduce})},$:id=>id==='clock'?clock:null,document:{querySelector(){return null}},MutationObserver:class{constructor(fn){signal=fn}observe(){}disconnect(){drops++}}}
let reduce=false,pulses=0,signal,drops=0
vm.createContext(ctx)
vm.runInContext(fs.readFileSync('riot-studio.js','utf8'),ctx)
for(const [points,bonus,total] of [[0,0,40],[50,0,100],[160,80,215],[-10,0,45],[200,100,200]]){
 const player=Object.freeze({name:ctx.me,score:total}),row=Object.freeze({name:ctx.me,points,finaleBonus:bonus})
 const out=ctx.studioScore({players:[player]},row)
 assert(out.includes('data-from="'+(total-points)+'">'+total+'</b>'))
 if(bonus)assert(out.includes('+'+bonus+' × 2'))
 assert(!ctx.studioScore({players:[player]},{...row,name:'Other'}))
}
clock.textContent='10s'
ctx.studioPhase({phase:'play'})
for(const [text,level] of [['10.0s','steady'],['5.0s','soon'],['3s','rush'],['2.9s','rush'],['2s','rush'],['1s','rush'],['0.0s','rush'],['TIMER HIDDEN','label'],['WATCH','steady'],['WAIT','steady']]){
 clock.textContent=text;signal();assert.equal(clock.dataset.pace,level)
}
assert.equal(pulses,3)
reduce=true;clock.textContent='2s';ctx.studioPhase({phase:'play'})
assert.equal(pulses,3);assert.equal(drops,1)
const page=fs.readFileSync('index.html','utf8')
for(const name of ['outfit','bricolage-grotesque']){
 assert(page.includes('riot-assets/'+name+'.woff2'))
 assert.equal(fs.readFileSync('riot-assets/'+name+'.woff2').toString('ascii',0,4),'wOF2')
 assert(fs.readFileSync('riot-assets/'+name+'-OFL.txt','utf8').includes('SIL OPEN FONT LICENSE'))
}
console.log('Round totals, finales, urgency signals, reduced motion and local fonts passed')
