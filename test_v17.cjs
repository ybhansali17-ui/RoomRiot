const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
run(`
assert.equal(RIOT_GAME_STUDIO.length,games.length);
assert.equal(RIOT_GAME_PROFILES.length,games.length);
assert.equal(new Set(RIOT_GAME_STUDIO.map(p=>p[1])).size,games.length);
const freshCount=Object.values(RIOT_FRESH_FUN).flatMap(x=>Object.values(x)).reduce((n,x)=>n+x.length,0);
assert(freshCount>80);
for(let i=0;i<games.length;i++){
 const p=qualityProfile(i),d=qualityDemo(i);assert.equal(p.length,6);
 assert.equal((d.match(/class=demo-frame/g)||[]).length,3);
 assert(d.includes('Example · not scored'));assert(guideMarkup(i).includes('See how it works'));
 assert(qualityGameIdentity(i).includes(safeText(games[i][0])));
}
let menuChecks=0,logicChecks=0;
for(let d=0;d<3;d++)for(let k=0;k<250;k++){
 const c=newMini(42,1,d);assert.equal(c.key,c.menu.reduce((n,x)=>n+x.qty*x.price,0));
 assert(qualityReceipt(c).includes('Total'));assert(!qualityReceipt(c).includes('₹ '+c.key+'</b>'));menuChecks++;
 const p=qualityContextPuzzle(d);assert(p.options.includes(p.key));assert.equal(new Set(p.options).size,p.options.length);
 const nums=(p.prompt.match(/\\d+/g)||[]).map(Number),kind=p.qualityKind;
 let expected=kind===0?nums[0]*nums[1]+nums[2]:kind===1?(d===2?nums[0]*nums[1]:2*(nums[0]+nums[1])):kind===2?(d===2?Math.ceil(nums[0]/nums[1]):nums[0]*nums[1]-nums[2]):kind===3?(nums[0]+nums[1])*60:kind===4?nums[0]*nums[1]-nums[2]:nums[0]*(100-nums[1])/100;
 assert.equal(Number(p.key.replace('₹','')),expected,p.prompt);logicChecks++;
}
assert.equal(qualityCue('echo',{type:'echo',reveal:5000},{revealed:false},100),'Watch carefully. The answer area will appear next.');
assert.equal(qualityCue('echo',{type:'echo',reveal:5000},{revealed:true},5100),'Enter the exact sequence you remember.');
assert.equal(qualityCue('reaction',{wait:2000},{},2001),'GO! Tap now.');
assert(qualityBreakDuration({type:'quiz',explain:'abc'})<=1500);
assert(qualityBreakDuration({type:'target'})<=1500);
assert(qualityWaitMarkup('sending').includes('Sending answer'));
assert(qualityWaitMarkup('confirmed').includes('Your answer reached the host'));
assert(qualityWaitMarkup('expired').includes('Time is up'));
assert.equal(qualityGameStatus({players:[{name:'P1'},{name:'P2',online:false},{name:'P3'}],done:['P1','P2']}),'1 / 2 locked in');
let qc=effectiveChallenge(37,{type:'quiz',prompt:'A very long question with many words that needs enough time to read and calculate before you can give the correct answer',options:['Option one','Option two','Option three','Option four'],sec:5,level:0});assert(qc.sec>=9);
assert.equal(effectiveChallenge(50,{type:'quiz',prompt:'Which is true?',options:['A','B'],sec:5}).sec,5);
console.log('V17: '+RIOT_GAME_STUDIO.length+' distinct game identities and examples; '+freshCount+' original prompts; '+menuChecks+' café totals; '+logicChecks+' independently computed contextual questions; cues, timers, receipt states and active-player progress passed.')
`)
