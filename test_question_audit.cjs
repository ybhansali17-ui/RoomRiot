/* Independent semantic and arithmetic audit for RoomRiot's active objective content. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const ctx={assert,console,Math,Map,Set,Array,Number,Date,crypto:require('node:crypto').webcrypto,TextEncoder,document:{getElementById:()=>({}),body:{style:{}}},window:{},addEventListener(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},location:{search:''},localStorage:{getItem:()=>null,setItem(){}}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
const run=s=>vm.runInContext(s,ctx)
const data=JSON.parse(run('JSON.stringify({generatedCricket,generatedNear,generatedFacts,generatedLogic,generatedCompare,generatedOrders,logicRows,compareRows,curatedNear:riotNear,curatedCricket:riotBank(13),facts:riotFacts,food:riotBank(14),filmi:riotBank(12),plots:riotBank(15),emoji:riotEmoji,globe:globeRows,lies:lieRows,scenes:riotScenes,panic:RIOT_PANIC,clues:RIOT_REACTION_CLUES,rare:riotBank(10),crowd:riotBank(16),mind:riotSocial})'))
let count=0
function eq(v,k,q){assert.equal(String(v),String(k),q);count++}
for(const [q,k] of data.generatedCricket){const nums=[...q.matchAll(/\d+/g)].map(x=>+x[0]);if(q.includes('legal balls remain'))eq(nums[0]*6-nums[1]*6-nums[2],k,q);else if(q.includes('fours'))eq(nums[0]*4+nums[1]*6,k,q);else eq(nums[0]/nums[1],k,q)}
for(const [q,k] of data.generatedNear){const n=[...q.matchAll(/\d+/g)].map(x=>+x[0]);if(q.includes('friends pay'))eq(n[0]*n[1],k,q);else if(q.includes('seconds'))eq(n[0]*60*60,k,q);else if(q.includes('minutes'))eq(n[0]*60,k,q);else if(q.includes('days'))eq(n[0]*24,k,q);else if(q.includes('grams'))eq(n[0]*1000,k,q);else eq(n[0]*52,k,q)}
for(const [q,k] of data.generatedFacts){const [a,b,c]=q.match(/\d+/g).map(Number);eq(a*b===c?'True':'False',k,q)}
for(const [q,k] of data.generatedLogic){const ns=q.match(/\d+/g).map(Number);if(q.includes('next')){let d=ns[1]-ns[0];eq(ns[2]-ns[1]===d&&ns[3]-ns[2]===d?ns[3]+d:ns[3]*ns[1]/ns[0],k,q)}else if(q.includes('square'))eq(ns[0]**2,k,q);else eq(ns[0]*ns[1],k,q)}
const val=s=>{let m=s.match(/^(\d+)\s*×\s*(\d+)$/);if(m)return +m[1]*+m[2];m=s.match(/^(\d+)\/(\d+)$/);if(m)return +m[1]/+m[2];m=s.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);if(!m)throw Error('No value: '+s);let f=({minutes:60,hour:3600,hours:3600,grams:1,kg:1000,'':1})[m[2]];assert(f!==undefined,s);return +m[1]*f}
for(const [q,a,b] of data.generatedCompare){assert(val(a)>val(b),[q,a,b].join('|'));count++}
for(const [q,...units] of data.generatedOrders){let nums=units.map(x=>x.includes(':')?Number(x.split(':')[0])*60+Number(x.split(':')[1]):Number(x));assert(nums.every((x,i)=>i===0||x>nums[i-1]),q+' '+units.join(','));count++}
const independentLogic=['Second','Every square is a rectangle','2/5','40','Thursday','20','180°','27','12','I','6','30','9','28 cm','12','₹300','3/4','14','17','19','9','4','₹150','30 km/h','35 sq cm','25','0','₹100','0.75','45']
data.logicRows.forEach(([q,k],i)=>eq(independentLogic[i],k,q));
const independentCompare=['75%','1 tonne','25 hours','One crore','Octagon','1 mile','2.5 litres','45 minutes','0.04','3/5','7 cricket overs','5000 grams','85 centimetres','A fortnight','Three dozen','96','Three ₹200 notes','25°C','1 metre']
data.compareRows.forEach(([q,k],i)=>eq(independentCompare[i],k,q));
const near=[1440,900,365,42,120,20160,64,2500,3000,26,300,7200,4320,208,46,130,91,270,1150,150];data.curatedNear.forEach(([q,k],i)=>eq(near[i],k,q));
const cricket=['3','8','9.6','36','Mumbai','30','18','200','7','24','Duck','Maiden','Hat trick','24','3','38','15','4','8','125','4','11','Century','Total runs','2','3','17','1',"A batter's feet",'6'];data.curatedCricket.forEach(([q,k],i)=>eq(cricket[i],k,q));
const factualBanks=['facts','food','filmi','plots','emoji','globe','lies','panic'];let curatedCount=0;
for(const key of factualBanks)for(const row of data[key]){assert(row.length>=2,key);assert(row.every(x=>typeof x==='string'&&x.trim()),key);assert.equal(new Set(row.slice(1)).size,row.length-1,row.join('|'));curatedCount++}
for(const scene of data.scenes)for(const q of scene.questions){assert.equal(new Set(q.slice(1)).size,q.length-1);curatedCount++}
for(const [ix,clue] of data.clues.entries()){assert.equal(clue.length,3);assert.equal(new Set(clue).size,3);curatedCount+=3}
run(`
players=[{name:'P0',score:0},{name:'P1',score:0},{name:'P2',score:0}];q={arc:{},groups:[{members:['P0','P1','P2']}]};
let checks=0;for(let i of [0,1,2,3,4,5,6,7,8,9,11,12,13,14,15,17,18,19,20,21,26,27,28,30,31,32,33,34,35,36,37,38,39,42,48,50])for(let j=0;j<100;j++){let c=makeMini(i,1+j%3,j%3);if(c.key!==undefined&&c.options&&typeof c.key==='string')assert(c.options.includes(c.key),'Correct answer absent: '+c.prompt);if(c.type==='count')assert.equal(c.display.filter(x=>x===c.prompt.split(' ')[1]).length,+c.key);if(c.type==='echo')assert.equal(c.display.join(''),c.key);if(c.type==='missing')assert(c.display.includes(c.key)&&!c.remaining.includes(c.key));if(c.type==='double')assert.deepEqual(c.key,c.display.flatMap((v,k)=>Math.floor(v/2)===Math.floor(c.display[c.key[0]]/2)?[k]:[]));if(c.type==='pattern')assert.deepEqual(c.key,c.reverse?[...c.display].reverse():c.display);if(c.type==='timeline')assert.equal(new Set(c.key).size,c.key.length);if(c.type==='near')assert(Number.isFinite(c.key));if(c.type==='scene')assert(c.questions.every((x,k)=>x.options.includes(c.key[k])));if(c.type==='quiz'&&i===20){let [x,op,y]=c.prompt.split(' ');let n=op==='+'?+x+ +y:op==='−'?+x- +y:op==='×'?+x*+y:+x/+y;assert.equal(String(n),c.key)}checks++}console.log(checks+' generated active challenge and option-key checks.');
assert(questionExplanation(logicRows[13]).includes('28 cm'));assert(questionExplanation(['A square has a perimeter of 36 cm. What is its area?','81 cm²']).includes('81 cm²'));
`)
console.log(count+' independently verified arithmetic/ordering rows; '+curatedCount+' curated factual/visual rows structurally validated (visual and language review separately); all playable mechanics exercised by regression suites.')
