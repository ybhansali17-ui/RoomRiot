const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
run(`
assert.equal(arcade.length,46);assert.equal(games.length,51);
for(let retired of [11,13,14,15]){
 assert(!arcade.includes(retired));
 assert(!riotCategories.flatMap(x=>x[1]).includes(retired));
 for(let count=2;count<=20;count++)assert(!gameSupportsPlayers(retired,count));
 for(let pack of Object.keys(riotPresets))assert(!presetGames(pack).includes(retired));
 for(let count of [2,3,10,20])assert(!effectivePartyLineup(count,'mix',[retired,2,24,6]).ids.includes(retired));
}
assert.equal(new Set(RIOT_ODD_EMOJI).size,21);
let all=new Set(),positions=new Set(),checked=0;
for(let level=0;level<3;level++)for(let j=0;j<400;j++){
 const c=oddVisualQuestion(level),base=c.options.find((v,k)=>k!==c.key);
 assert.equal(c.cols,[6,7,8][level]);assert.equal(c.options.length,c.cols*c.cols);
 assert(c.emojiOnly);assert(!('flips' in c));assert.notEqual(c.options[c.key],base);
 assert.equal(c.options.filter(x=>x!==base).length,1);
 assert(c.options.every(x=>RIOT_ODD_EMOJI.includes(x)));
 c.options.forEach(x=>all.add(x));positions.add(c.key);checked++;
 state={q:{i:2,arc:{challenge:c}}};miniLocal={c,watch:false};
 const html=miniButtons(c.options,'odd-grid cols-'+c.cols);
 assert.equal((html.match(/class=odd-emoji/g)||[]).length,c.options.length);
 assert.equal((html.match(/onclick="miniPick/g)||[]).length,c.options.length);
 assert(!html.includes('art-flipped'));
 let safe=publicQuestion({i:2,arc:{challenge:c}},'play');
 assert(!('key' in safe.arc.challenge));assert.equal(safe.arc.challenge.options.length,c.options.length);
}
assert.equal(all.size,RIOT_ODD_EMOJI.length);assert.equal(positions.size,64);
libraryQuery='';libraryCategory='All';renderLibrary();let lib=$('libraryResults').innerHTML;
assert(!lib.includes('Meme masala'));assert(!lib.includes('Gully cricket'));assert(lib.includes('Odd squad'));
deck=[[24],[11],[2],[13],[19]];round=1;n=5;role='solo';adaptRemainingForDuel();
assert.equal(deck.map(x=>x[0]).join(','),'24,2,19');assert.equal(n,3);
console.log('V18: 1,200 dense emoji grids verified, all 21 provided emoji used, all 64 positions possible; all four retired games excluded in all presets, library, practice, shuffle and 2–20 player lineups, with stable completed-round IDs and answer-key privacy.');
`)
