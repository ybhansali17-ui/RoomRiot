const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js','riot-landing.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)


const run=s=>vm.runInContext(s,ctx)
ctx.navigator={};run(`
state={phase:'play',id:1,q:{i:6,arc:{stage:2,total:5}}};locked=false
let hud23=qualityGameHud({...state,round:1,n:5})
assert.equal((hud23.match(/class="now"/g)||[]).length,1)
assert.equal((hud23.match(/class="past"/g)||[]).length,1)
let challenge23={type:'meter',unit:'snacks',max:100}
assert.equal((numberDeck(challenge23,false).match(/<button /g)||[]).length,12)
assert.equal((numberDeck(challenge23,true).match(/disabled/g)||[]).length,13)
let field23={value:'',dataset:{limit:100},maxLength:3,setAttribute(){}}, submit23={},form23={elements:{answer:field23},querySelector:()=>submit23}
let answers23=[];miniLocal={c:challenge23};miniSubmit=v=>answers23.push(v)
sendDigits(form23); assert.equal(answers23.length,0)
for(let k of '101')pressDigit(form23,k)
assert.equal(submit23.disabled,true)
pressDigit(form23,'back');pressDigit(form23,'0')
sendDigits(form23);assert.equal(answers23[0],100)
field23.value='0';sendDigits(form23);assert.equal(answers23[1],0)
miniLocal.c={type:'count'};sendDigits(form23);assert.equal(answers23[2],'0')
field23.disabled=true;sendDigits(form23);assert.equal(answers23.length,3)
console.log('Digit deck and progress tests passed')
`)
