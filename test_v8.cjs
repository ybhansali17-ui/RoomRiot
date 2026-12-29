const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
const run=s=>vm.runInContext(s,ctx)
run("broadcast=()=>{};refresh=()=>{};riotFx=()=>{};role='test';players=[{name:'A',score:0},{name:'B',score:0}];")
console.log('Library counts:',run('JSON.stringify({...riotContentStats(),arcadeGames:arcade.length,allGames:games.length,rareTotal:rare.length+riotRare.length,orders:riotTimeline.length+generatedOrders.length,generatedFacts:generatedFacts.length,roomPrompts:meterPrompts.length,memePrompts:riotMemes.length*riotMemes[0].length})'))
run(`
assert(games.length===51&&arcade.length===50&&icons.length===51);
assert(new Set(riotCategories.flatMap(([k,ids])=>ids)).size===51);
for(let i of arcade)assert(riotCategories.some(([k,ids])=>ids.includes(i)));
const allBanks=[...Object.values(riotQuestionBank),riotFacts,riotEmoji,riotNear,riotRare,riotSocial,globeRows,lieRows,logicRows,generatedLogic,compareRows,generatedCompare,generatedCricket,generatedNear,generatedFacts,riotTimeline,generatedOrders];
for(let bank of allBanks)for(let row of bank){assert(row.length>=2);assert(row.every(x=>typeof x==='string'&&x.trim()));assert(new Set(row.slice(1)).size===row.length-1,'Duplicate options: '+row.join('|'))}
resetRiotPrompts();riotRecent=[];let ids=[];for(let i=0;i<10;i++){let r=uniquePrompt('lie',lieRows);ids.push(promptFingerprint('lie',r))}assert(new Set(ids).size===10);
resetRiotPrompts();riotRecent=null;for(let i=0;i<10;i++){let r=uniquePrompt('lie',lieRows);assert(!ids.includes(promptFingerprint('lie',r)))}
let memeIds=[];for(let j=0;j<60;j++){let r=uniquePrompt('memes',Array.from({length:60},(_,k)=>[k%12,Math.floor(k/12)]));memeIds.push(r.join('|'))}assert(new Set(memeIds).size===60);
let shared=[['Example quiz?', 'Yes','No'],['Another example?', 'No','Yes']];riotRecent=[];resetRiotPrompts();let one=uniquePrompt('bank',shared);let two=uniquePrompt('tie',shared);assert(one[0]!==two[0])
`)
console.log('Bank integrity, 60 distinct meme variants, cross-game deduplication and persisted rematch history verified.')
run(`
riotSettings={...riotDefaults};q={i:9,arc:{stage:0,total:3,settings:'normal',history:[],stageDetails:[],stageRows:[]}};phase='intro';startMiniStage();assert(phase==='mini-ready');assert(q.arc.stage===1);let prep=publicQuestion(q,phase);assert(prep.arc.challenge.target===q.arc.challenge.target);assert(!('key' in prep.arc.challenge));assert(!('prompt' in prep.arc.challenge));recordMini('A',{v:1000,ms:1000});assert(answers.size===0);launchMiniStage();assert(phase==='play');assert(q.arc.challenge.type==='target')
`)
now+=2000
run(`
state={id:serial,phase:'play',q,done:[]};epoch=performance.now()-250;locked=false;renderMini(q,false,'mini-ready');assert(miniLocal.targetStart===performance.now());assert($('play').innerHTML.includes('GO! Start counting now'));assert($('play').innerHTML.includes('STOP'))
`)
perf+=8000
run(`
let captured;miniSubmit=v=>captured=v;miniSignalTap();assert(captured===8000);state.phase='mini-ready';captured=null;miniSignalTap();assert(captured===null)
`)
console.log('Target: host refuses pre-start answers, prep hides question, and STOP measures exactly from local GO (8 seconds despite 250ms delivery offset).')
run(`
phase='mini-break';q.arc.stage=1;startMiniStage();assert(phase==='mini-ready'&&q.arc.stage===2);launchMiniStage();assert(phase==='play');
q={i:31,arc:{stage:0,total:3,settings:'normal',history:[],stageDetails:[],stageRows:[]}};phase='intro';startMiniStage();assert(phase==='play'&&q.arc.challenge.buzzReadMs===2000);recordMini('A',{kind:'buzz',ms:100});assert(!q.arc.buzzer)
`)
now+=2300
run(`recordMini('A',{kind:'buzz',ms:2300});assert(q.arc.buzzer==='A');recordMini('B',{kind:'buzz',ms:2301});assert(q.arc.buzzer==='A');`)
console.log('Every subsequent challenge has its own countdown; Buzzer rejects early and second buzzes.')
let cases=run(`
let count=0;for(let n=2;n<=20;n++)for(let i=32;i<=40;i++)for(let d=0;d<3;d++){
 let ps=Array.from({length:n},(_,j)=>({name:'P'+j,score:0})),c=effectiveChallenge(i,makeMini(i,1,d));let answers=new Map(ps.map(p=>[p.name,{v:botMiniValue(c),ms:Math.floor(c.sec*500)}]));for(let a of answers.values())assert(miniValid(c,a.v));let result=miniStageScores(c,ps,answers);assert(result.rows.length===n&&result.rows.every(r=>r.points>=0&&r.points<=100&&Number.isFinite(r.points)));count++
}count
`)
run(`
let p=[{name:'A'},{name:'B'},{name:'C'},{name:'D'}],c={type:'meter',sec:12,max:100,unit:'cm'},a=new Map([['A',{v:12,ms:2000}],['B',{v:7,ms:2000}],['C',{v:2,ms:2000}],['D',{v:17,ms:2000}]]),r=miniStageScores(c,p,a);assert.equal(r.median,9.5);assert(r.rows.filter(x=>x.points===100).map(x=>x.name).sort().join(',')==='A,B');let pattern={type:'pattern',display:['🔴','🟢','🔴'],options:['🔴','🟢'],key:['🔴','🟢','🔴'],sec:10};assert(miniValid(pattern,['🔴','🟢','🔴']));assert(!miniValid(pattern,['🔵']));assert(miniStageScores(pattern,p,new Map([['A',{v:pattern.key,ms:3000}]])).rows[0].points===100);
`)
console.log(cases+' new-game scoring / player-count / difficulty simulations, shared median with four players and repeated-symbol memory scoring passed.')
