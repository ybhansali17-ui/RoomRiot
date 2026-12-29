const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
const run=s=>vm.runInContext(s,ctx)
run(`
assert.equal(roomMedian([12,2,8]),8);
assert.equal(roomMedian([12,2,20,8]),10);
assert.equal(roomMedian([0,1,2,3]),1.5);
assert.equal(roomMedian([]),null);
const names=Array.from({length:5},(_,i)=>({name:'P'+i}));
let ch={type:'meter',unit:'cm',max:100,typical:20,sec:18};
const answerMap=nums=>new Map(nums.map((v,i)=>['P'+i,{v,ms:1000}]));
let r=miniStageScores(ch,names,answerMap([2,8,12,20]));
assert.equal(r.median,10);
assert.equal(r.rows.filter(x=>x.points===100).map(x=>x.name).sort().join(','),'P1,P2');
assert.equal(r.rows.find(x=>x.name==='P4').points,0);
assert.equal(miniStageScores(ch,names,answerMap([2,8])).median,null);
assert(miniStageScores(ch,names,answerMap([2,8])).rows.every(x=>x.points===0));
let odd=miniStageScores(ch,names,answerMap([2,4,6,8,100]));assert.equal(odd.median,6);assert.equal(odd.rows[0].name,'P2');
assert(!miniValid(ch,{own:5,guess:8}));assert(miniValid(ch,0));assert(miniValid(ch,100));assert(!miniValid(ch,101));assert(!miniValid(ch,1.5));
assert.equal(minPlayersForGame(40),3);assert(!setupGamePool().filter(i=>gameSupportsPlayers(i,2)).includes(40));
let html=medianInput(ch,false);assert.equal((html.match(/<input /g)||[]).length,1);assert(!html.includes('guess'));assert(html.includes('max=100'));
q={arc:{challenge:ch}};assert(!('typical' in publicQuestion(q,'play').arc.challenge));
assert.equal(RIOT_ESTIMATES.length,60);assert.equal(new Set(RIOT_ESTIMATES.map(x=>x[0])).size,60);
for(let i=0;i<1000;i++){
 let level=i%3,c=outlierQuestion(level);assert.equal(c.options.length,4);assert.equal(new Set(c.options).size,4);assert(c.options.includes(c.key));
 if(c.rule){let rule=ODD_RULES.find(x=>x.rule===c.rule);assert.equal(c.options.filter(v=>!rule.test(Number(v))).length,1);assert(!rule.test(+c.key));assert(c.options.filter(x=>x!==c.key).every(v=>rule.test(+v)))}
 let d=doublePortraitQuestion(level);assert.equal(d.key.length,2);assert.equal(new Set(d.display).size,d.display.length);assert(d.display[d.key[0]]!==d.display[d.key[1]]);assert.equal(Math.floor(d.display[d.key[0]]/2),Math.floor(d.display[d.key[1]]/2));assert.equal(d.display.filter(v=>Math.floor(v/2)===Math.floor(d.display[d.key[0]]/2)).length,2);
 assert(miniValid(d,d.key));assert(!miniValid(d,[d.key[0]]));assert(!miniValid(d,[d.key[0],d.key[0]]));
 let p=miniStageScores(d,names,new Map([['P0',{v:d.key,ms:1000}],['P1',{v:[d.key[0],d.display.findIndex((_,j)=>!d.key.includes(j))],ms:900}]]));assert(p.rows[0].points>0);assert.equal(p.rows.find(x=>x.name==='P1').points,0);
 let o=oddVisualQuestion(level);if(o.flips)assert.equal(o.flips.filter(x=>x===o.flips[o.key]).length,1);else assert.equal(o.options.filter(x=>x===o.options[o.key]).length,1);
}
assert(gameArtText('🍎 🍏').includes('art-object'));assert(gameArtText('🧑‍⚕️').includes('art-glyph'));assert(photoArt('🪑',{prop:true}).includes('art-prop'));assert(pairedPortrait(23).includes('art-pair'));assert.equal(gameArtText('<script>'),'&lt;script&gt;');
assert.equal(RIOT_PANIC_SMART.length,24);
console.log('V15: 1,000 rule-outlier checks, 1,000 different-pose portrait matches, 1,000 visual odd grids; median even/odd/ties/missing answers, inputs, duel filtering, public state, and art mapping verified.')
`)
