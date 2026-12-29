const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)

const run=s=>vm.runInContext(s,ctx)
run(String.raw`
assert.equal(homeNormalizeCode(' abc-12\nZ'),'ABC12');
assert.equal(homeNormalizeCode('xY3'),'XY3');
const markup=roomHomeMarkup();
assert(markup.includes('Create a room'));
assert(markup.includes('Join room'));
assert(markup.includes('name="roomCode"'));
assert(markup.includes('required oninput="homeCodeInput(this)"'));
assert(markup.includes('how-to-play'));
assert(markup.includes('48 games'));
assert.equal((markup.match(/class="rr-game-card /g)||[]).length,4);
assert.equal((markup.match(/class="rr-mode"/g)||[]).length,6);
assert(markup.includes('art-prop')&&markup.includes('art-pair')&&markup.includes('art-object'));
assert(roomJoinMarkup('xZ987').includes('value="XZ987"'));
assert(roomJoinMarkup('xz').includes('value=""'));
assert(roomJoinMarkup('ABC12').includes('id="nick"'));
let testInput={value:'ab#C1z'};homeCodeInput(testInput);assert.equal(testInput.value,'ABC1Z');assert.equal($('homeCodeStatus').textContent,'Code ready. Tap Join.');
let received='';joinForm=c=>received=c;homeJoinAdvance({elements:{roomCode:{value:'AbC12',focus(){}}}});assert.equal(received,'ABC12');
received='';let focused=false;homeJoinAdvance({elements:{roomCode:{value:'ABC',focus(){focused=true}}}});assert.equal(received,'');assert(focused);
`)
console.log('V16: all entry points, game previews, quick modes, room-code normalisation, valid/invalid join handoffs and prefill passed.')
