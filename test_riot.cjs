const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const ctx={console,assert,Math,Date,Map,Set,Array,Number,crypto:require('node:crypto').webcrypto,document:{getElementById:()=>({}),body:{style:{setProperty(){}},dataset:{}},createElement:()=>({})},window:{},addEventListener(){},setTimeout(){return 1},clearTimeout(){},clearInterval(){},location:{search:''},performance:{now:()=>0}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
const main=fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0]
vm.runInContext(main,ctx)
let run=s=>vm.runInContext(s,ctx)
run(`broadcast=()=>{};refresh=()=>{};role='test';players=Array.from({length:7},(_,j)=>({name:'P'+j,score:0}));`)
let checks=run(`let checks=0;for(let i of MINI_GAMES)for(let diff=0;diff<3;diff++)for(let j=1;j<=5;j++){
 q={i,arc:{entry:null}};if([19,29].includes(i))q.groups=groups(players.map(p=>p.name));
 let c=makeMini(i,j,diff);assert(c.sec>0);assert(c.type);if(c.options&&typeof c.key==='string')assert(c.options.includes(c.key),i+' '+c.key);
 let a=new Map();for(let p of players){let v=botMiniValue(c);assert(miniValid(c,v),i+' '+JSON.stringify(v));a.set(p.name,{v,ms:1000})}
 let sc=miniStageScores(c,players,a);assert(sc.rows.length===players.length);
 for(let r of sc.rows)assert(Number.isFinite(r.points)&&r.points>=0&&r.points<=100,i+' '+JSON.stringify(r))
 let pub=publicQuestion({...q,arc:{challenge:c,entry:'secret'}},'play');assert(!('key' in pub.arc.challenge));assert(!('entry' in pub.arc));if(pub.arc.challenge.questions)assert(pub.arc.challenge.questions.every(x=>!('key'in x)));checks++
}checks`)
console.log('Validated',checks,'challenge generations, bot answers, scores and public payloads.')
run(`for(let n=2;n<=20;n++){players=Array.from({length:n},(_,i)=>({name:'P'+i,score:0}));q={i:25};phase='play';answers.clear();initSpy();assert(q.spy.names.length>=3);assert(q.spy.names.filter(n=>q.spy.assigned[n]===q.spy.other).length===1);let pub=publicQuestion(q,'play');assert(!('undercover'in pub.spy));assert(!('assigned'in pub.spy));startAt=Date.now();players.forEach(p=>recordSpy(p.name,'Interesting clue'));assert(phase==='spy-vote');players.forEach(p=>recordSpy(p.name,q.spy.undercover===p.name?q.spy.names.find(n=>n!==p.name):q.spy.undercover));assert(phase==='results');assert(results.length===n);assert(results.every(x=>x.points>=0&&x.points<=100))}`)
console.log('Undercover clue/vote/result flow tested for 2–20 players.')
run(`players=Array.from({length:20},(_,j)=>({name:'P'+j,score:0}));riotSettings.teamCount=4;players.forEach(assignTeam);assert([0,1,2,3].every(i=>players.filter(p=>p.team===i).length===5));phase='results';round=1;q={i:5};results=players.map(p=>({name:p.name,points:100,correct:1,attempt:1}));updateRiotStats();updateRiotStats();assert(players.every(p=>p.stats.rounds===1&&p.stats.wins===1));`)
console.log('Balanced teams and idempotent stats verified.')
