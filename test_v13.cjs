const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let now=10000,perf=2500,objects=new Map(),events=[],storage=new Map()
function element(id){if(!objects.has(id))objects.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{classes:new Set(),add(x){this.classes.add(x)},remove(x){this.classes.delete(x)},contains(x){return this.classes.has(x)},toggle(x,b){if(b)this.add(x);else this.remove(x)}},prepend(){},remove(){},disabled:false});return objects.get(id)}
const ctx={console,assert,Math,Map,Set,Array,Number,Date:class extends Date{static now(){return now}},crypto:require('node:crypto').webcrypto,document:{getElementById:element,body:{style:{setProperty(){}},dataset:{}},createElement:()=>element('created'),querySelectorAll:()=>[]},window:{},addEventListener(){},setTimeout(fn,ms){events.push({fn,ms});return events.length},clearTimeout(){},clearInterval(){},setInterval(){return 1},location:{search:''},performance:{now:()=>perf},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
vm.createContext(ctx)
for(const f of ['riot-glyph-map.js','riot-v15-content.js','chairs.js','riot-content.js','riot-expansion.js','riot-social-fun.js','riot-show.js','riot-fx.js','riot-arcade.js','riot-party.js','riot-spy.js','riot-upgrade.js','riot-guide.js','riot-memes.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0].split('const joinCode=')[0],ctx)
const run=s=>vm.runInContext(s,ctx)
run("say=()=>{};broadcast=()=>{ledgerRound();updateRiotStats()};refresh=()=>{};riotFx=()=>{};role='test';me='P0';")
run(`
assert.equal(riotDefaults.memes,'all');
role='player';on=true;assert(memeAudioAllowed({settings:riotDefaults}));assert(memeAudioAllowed({settings:{}}));assert(!memeAudioAllowed({settings:{memes:'host'}}));assert(!memeAudioAllowed({settings:{memes:'off'}}));on=false;assert(!memeAudioAllowed({settings:riotDefaults}));on=true;role='host';assert(memeAudioAllowed({settings:riotDefaults}));
mode='mix';partySourceMode='mix';pack='all';lineup=[10,16,22,23,25,29,40,24,19,9];code='DUEL1';players=[{name:'A'},{name:'B'}];
let planned=effectivePartyLineup();assert(planned.restricted);assert.equal(planned.replaced,7);assert.equal(planned.ids.length,lineup.length);assert(planned.ids.every(i=>gameSupportsPlayers(i,2)));assert.equal(new Set(planned.ids).size,lineup.length);assert.deepEqual(planned.ids.slice(7),lineup.slice(7));assert.deepEqual(effectivePartyLineup().ids,planned.ids);
players.push({name:'C'});assert.deepEqual(effectivePartyLineup().ids,lineup);
players[2].online=false;assert.deepEqual(effectivePartyLineup().ids,planned.ids);
riotSettings.playerCountHint='2';for(const name of Object.keys(riotPresets))assert(setupGamePool(name).every(i=>gameSupportsPlayers(i,2)));
assert(gameSupportsPlayers(24,2));assert(gameSupportsPlayers(19,2));assert(!gameSupportsPlayers(40,2));assert.equal(minPlayersForGame(16),3);
mode='rare';partySourceMode='rare';lineup=funPool('rare',[...rare,...riotRare]).slice(0,8);planned=effectivePartyLineup();assert(planned.switched);assert.equal(planned.mode,'mix');assert.equal(planned.ids.length,8);assert(planned.ids.every(i=>gameSupportsPlayers(i,2)));players[2].online=true;assert.deepEqual(effectivePartyLineup().entries,lineup);
players[2].online=false;mode='mix';partySourceMode='mix';deck=[[24],[29],[16],[19],[25]];round=1;n=5;adaptRemainingForDuel();assert.equal(deck[0][0],24);assert.equal(deck.length,5);assert(deck.slice(1).every(x=>gameSupportsPlayers(x[0],2)));assert.equal(new Set(deck.map(x=>x[0])).size,5);
const cue={clip:'cha-maila',title:'What a comeback!',detail:'DO NOT SHOW THIS',name:'Yash',kind:'celebrate',round:3,key:'test'};
const s={phase:'results',round:3,players:[{name:'Yash',score:290}],results:[{name:'Yash',points:120}],q:{i:9,title:'Quick Tap'},ledger:[{round:2,scores:[{name:'Yash',rank:4,points:20}]},{round:3,scores:[{name:'Yash',rank:1,points:120}]}]};
cue.context=memeContext(s,cue);assert.equal(cue.context.type,'rank');assert.equal(cue.context.previousRank,4);assert.equal(cue.context.overallRank,1);assert.equal(cue.context.total,290);
const markup=memeMarkup(cue,s);assert(markup.includes('Yash'));assert(markup.includes('be like…'));assert(markup.includes('#4 → #1'));assert(!markup.includes(cue.detail));assert(!markup.includes(cue.title));
const chairCue={clip:'khatam',name:'Yash',kind:'tease',round:3};chairCue.context=memeContext({...s,q:{i:24,title:'Musical Chairs',chair:{winner:'Neha'}}},chairCue);assert.equal(chairCue.context.winner,'Neha');assert(memeMarkup(chairCue,s).includes('Neha'));assert(memeMarkup(chairCue,s).includes('final chair'));
assert(memePlayerAttr('A & B').includes('A%20%26%20B'));
assert.deepEqual(publicRoomState({...s,meme:cue}).meme.context,cue.context);
console.log('V13: default audio for every participant, opt-out, contextual score badges, two-player automatic and custom filtering, rare-mode substitution, 3-player restoration, remaining-game adaptation and shared event payload passed.');
`)
