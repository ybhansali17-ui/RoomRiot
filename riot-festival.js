// A round always uses the host's prompt, option order and score.
const rrMenus=[
 ['A cousin grabs the wedding mic. Which song do you quietly queue to save the dance floor?','Kala Chashma','London Thumakda','Gallan Goodiyaan','Badtameez Dil','Mauja Hi Mauja','Chaiyya Chaiyya','Aankh Marey','Koi Kahe'],
 ['Your train leaves in 90 seconds. What are you still buying on the platform?','Cutting chai','Water bottle','Vada pav','Comic book','Chikki','Samosa','Phone charger','Bananas'],
 ['Mum says guests are downstairs. Where do you hide the mess?','Washing machine','Under the bed','Suitcase','Balcony','Behind curtains','In the oven','Sibling’s room','Empty cupboard'],
 ['You have to survive a family wedding with one phrase. Pick yours.','Bas paanch minute','Khaana kha liya?','Main aa raha hoon','Photo bhejna','Aap pehle','Diet kal se','Aur batao','Bilkul papa'],
 ['The DJ hands you a prop for the baraat. Claim one before your cousins do.','Toy trumpet','Pink goggles','Disco ball','Dhol','Flower umbrella','Money gun','Bubble machine','Giant fan'],
 ['Your Goa plan finally happened. Which job are you claiming?','Playlist boss','Snack minister','UPI accountant','Trip photographer','Backseat napper','Hotel detective','Map reader','Sunscreen police'],
 ['The family WhatsApp group needs a new name. Which one gets your vote?','Forward Factory','Kalesh Club','Shaadi Bureau','Good Morning HQ','The Originals','Sanskaar Squad','Cousin Cabinet','Typing…'],
 ['Society sports day has one new event. Choose your shot at gold.','Lift sprint','Gossip relay','Bargaining','Parking Tetris','Chai balancing','Golgappa race','Remote hunt','Balcony shouting'],
 ['A wedding buffet has only one queue under five minutes. Which one do you join?','Live pasta','Pani puri','Jalebi rabri','Dosa counter','Paneer tikka','Chaat','Kulfi','Garlic naan'],
 ['A relative asks your salary at dinner. What is your escape route?','Fake phone call','Refill the dal','Find the kids','Start antakshari','Ask about gold','Blame the Wi-Fi','Pass the question','Go get ice'],
 ['Mumbai local superpower for one day. Pick the one nobody else has.','Window seat','Silent coach','Always on time','AC everywhere','Empty footbridge','Instant ticket','Perfect nap alarm','No platform change'],
 ['Your gang opens a midnight food stall. Pick the bestseller.','Cheese Maggi','Bun maska','Anda bhurji','Pav bhaji','Chilli toast','Momos','Cold coffee','Masala fries'],
 ['It’s 11 pm and the school project is due tomorrow. Who are you calling?','Stationery uncle','Class topper','Crafty cousin','Dad with a printer','Art teacher','Best friend','Neighbour aunty','School bus gang'],
 ['You can permanently mute one sound at home. Which one goes?','Pressure cooker','Doorbell','Mixer grinder','Alarm clock','TV news debate','WhatsApp calls','Drilling upstairs','Water pump'],
 ['The wedding photographer wants one more pose. What are you doing?','Movie poster','Flying dupatta','Fake candid','Slow clap','Sunglasses squad','Heart hands','Jump shot','Royal wave'],
 ['Pick the thing that mysteriously vanishes when you need it.','Matching sock','TV remote','Charger','Tiffin lid','House keys','Pen that works','Hair tie','Left slipper']
]
for(const [question,...choices] of rrMenus){
 socialAlternatives.set(question,choices)
 const row=[question,...choices.slice(0,6)]
 FUN_PROMPTS.common.rare.push(row);addaSocial.rare.push(row)
}
for(const key of [
 'pani puri cart|golgappa cart|puchka cart','broken umbrella','sleeping watchman','dancing peacock','rickshaw in rain|auto in rain','flying chappal|flying slipper','burnt roti|burnt chapati','chai spill|spilled tea','pressure cooker whistle|cooker whistle','wedding DJ|shaadi DJ','traffic jam','dahi handi','kite fight','baraat|barat','paan shop|paan stall','tiffin tower','rain dance','train window','selfie stick','monkey with glasses|monkey wearing glasses','lost luggage','ceiling fan','mosquito racket|mosquito bat','coconut water|nariyal pani','samosa with chutney|samosa chutney','cracked phone','monsoon puddle','papad|papadum','cycle rickshaw','dancing uncle','washing machine','chai tapri|tea stall','sugarcane juice|ganne ka ras','bus stop','birthday bumps','garba night|dandiya night'
])if(!relayWords.some(w=>relayNorm(w.split('|')[0])===relayNorm(key.split('|')[0])))relayWords.push(key)

// Additional closed lists. Each row represents one editorial rarity tier.
function festivalBank(kind,title,lists,questions,hint){
 rdThemes[kind]=title
 const aliases={},rows=lists.map(line=>line.split('|').map(v=>{
  const [word,...alt]=v.split('/')
  if(alt.length)aliases[word]=alt.join('|')
  return word
 }).join('|'))
 rdRoot[kind]=rdPrompts.length
 for(const [question,filter] of questions)rdAdd(kind,question,filter,rows,aliases,hint,title)
}
festivalBank('district','Maharashtra',[
 'Mumbai City/Mumbai/Bombay/South Mumbai|Pune/Poona|Nagpur|Thane|Nashik/Nasik|Kolhapur',
 'Mumbai Suburban/Mumbai Suburbs|Raigad/Raigarh|Satara|Solapur/Sholapur|Ratnagiri|Palghar',
 'Ahilyanagar/Ahmednagar/Ahmadnagar|Chhatrapati Sambhajinagar/Aurangabad/Sambhajinagar|Amravati/Amaravati|Jalgaon|Sangli|Sindhudurg',
 'Dhule|Wardha|Latur|Akola|Nanded|Chandrapur',
 'Buldhana/Buldana|Gondia/Gondiya|Beed/Bid|Dharashiv/Osmanabad|Jalna|Yavatmal/Yeotmal',
 'Washim|Bhandara|Gadchiroli|Hingoli|Nandurbar|Parbhani'
],[
 ['Name a district in Maharashtra.'],
 ['Name a Maharashtra district with an A in its current English name.',w=>w.includes('a')],
 ['Name a Maharashtra district with at least 8 letters in its current name.',w=>w.length>=8],
 ['Name a Maharashtra district with 7 letters or fewer.',w=>w.length<=7]
],'Former names count. Mumbai alone means Mumbai City. Spaces don’t count.')
const rrHindi='Ek|Do|Teen/Tin|Chaar/Char|Paanch/Panch|Chhe/Chhah/Chah/Chh/Chheh|Saat/Sat|Aath/Ath|Nau/Nav|Das/Dus|Gyarah/Gyaarah/Gyarha|Barah/Baarah|Terah/Tera|Chaudah/Choda/Chaudha|Pandrah/Pandra|Solah/Sola|Satrah/Satra|Atharah/Athara/Attharah|Unnis/Unees/Unnees|Bees/Bis|Ikkis/Ikees/Ikkees|Bais/Baais|Teis/Teyis|Chaubis/Chaubees|Pachis/Pachchis/Pachees|Chhabbis/Chabbis/Chhabbees|Sattais/Satais|Atthais/Athais|Untis/Untees|Tees/Tis|Iktis/Ikatees/Ikattis/Iktees|Battis/Battees|Taintis/Taintees|Chautis/Chauntis/Chauntees|Paintis/Paintees|Chhattis/Chattis/Chhattees|Saintis/Saintees|Adtis/Adtees/Arhtis|Untalis/Untaalis|Chalis/Chaalis|Iktalis/Ikatalis/Iktaalis|Bayalis/Bayaalis|Taintalis/Taintaalis|Chavalis/Chawalis/Chauvalis|Paintalis/Paintaalis|Chhiyalis/Chiyalis/Chhiyaalis|Saintalis/Saintaalis|Adtalis/Adtaalis|Unchas/Unchaas|Pachas/Pachaas'.split('|')
const rrNums=new Map(rrHindi.map((v,j)=>[v.split('/')[0],j+1]))
festivalBank('ginti','Hindi ginti',Array.from({length:6},(_,tier)=>rrHindi.filter((v,i)=>(i<5||i%10===9?0:i<12?1:i<20?2:i<29?3:i<39?4:5)===tier).join('|')),[
 ['Spell any number from 1 to 50 in Hindi.'],
 ['Spell an even number from 1 to 50 in Hindi.',(_,n)=>rrNums.get(n)%2===0],
 ['Spell an odd number from 1 to 50 in Hindi.',(_,n)=>rrNums.get(n)%2===1],
 ['Spell a number from 11 to 30 in Hindi.',(_,n)=>rrNums.get(n)>=11&&rrNums.get(n)<=30],
 ['Spell a number from 21 to 50 in Hindi.',(_,n)=>rrNums.get(n)>20]
],'Use English letters. No digits. Common spellings count.')
for(const phrase of ['LOCAL TRAIN','MUMBAI RAINS','PAV BHAJI STALL','GANPATI DANCE','FAMILY PICNIC','BAZAAR SHOPPING','SAMOSA CHAAT','SHAADI BUFFET','WEDDING BAND','DABBA EXPRESS','LATE NIGHT MAGGI','SCHOOL REUNION','INDIA GATE','SUNDAY CRICKET','NIMBU SODA','CANDY FLOSS']){
 const pool=rdKey(phrase)
 rdPrompts.push({kind:'tiles',phrase,pool,prompt:'Make a word from '+phrase+'.',hint:'Tap or type 4–7 letters. Use each tile once.',accept:w=>w.length>=4&&w.length<=7&&!rdMissing(pool,w)})
}
// Progress is cosmetic. Only the existing end-of-sprint submission can score.
let sprintView={id:null}
function sprintRoom(){
 if(sprintView.id!==state.id||sprintView.session!==state.session)sprintView={id:state.id,session:state.session,counts:new Map(),last:-500}
 return sprintView
}
function sprintReport(name,d){
 if(role!=='host'||phase!=='play'||q?.i!==51||d.id!==serial||!Number.isSafeInteger(d.hits)||d.hits<0||d.hits>9999)return
 const room=sprintRoom()
 room.counts.set(name,Math.max(d.hits,room.counts.get(name)||0))
}
function sprintReceive(d){
 if(state?.phase!=='play'||state.q?.i!==51||state.id!==d?.id||!Array.isArray(d.counts))return
 const room=sprintRoom()
 for(const pair of d.counts.slice(0,20))if(Array.isArray(pair)&&Number.isInteger(pair[1])&&pair[1]>=0&&pair[1]<10000)room.counts.set(pair[0],Math.max(pair[1],room.counts.get(pair[0])||0))
}
function sprintPulse(m,t,left){
 const panel=$('sprintRace')
 if(!panel||left<=0)return
 const room=sprintRoom(),interval=Math.max(400,Math.min(1500,state.players.length*80))
 if(!m.watch)room.counts.set(me,m.hits)
 if(role==='player'&&!m.watch&&t>100&&t-(m.sentAt??(-interval+state.players.findIndex(p=>p.name===me)*74))>=interval&&left>220&&m.hits!==m.sentHits){
  m.sentAt=t;m.sentHits=m.hits;conn?.send({type:'pace',id:state.id,hits:m.hits})
 }
 if(role==='host'&&t-room.last>=520&&left>220){room.last=t;emit('pace',{id:state.id,counts:[...room.counts]})}
 const count=Math.ceil(left/1000)
 if(count<=3&&m.flash!==count){m.flash=count;panel.parentElement.dataset.rush=count;navigator.vibrate?.(14)}
 if(t-(m.lastRender??-200)<160)return
 m.lastRender=t
 if(role==='solo'&&room.botTotals)for(const [name,hits] of room.botTotals)room.counts.set(name,Math.floor(hits*Math.min(1,t/(m.c.sec*1000))))
 const rivals=state.players.filter(p=>p.name!==me&&p.online!==false).map(p=>({name:p.name,v:room.counts.get(p.name)||0})).sort((a,b)=>b.v-a.v).slice(0,2)
 const max=Math.max(m.hits||0,1,...rivals.map(r=>r.v))
 const html=rivals.map(r=>'<div><b>'+safeText(r.name)+'</b><span><i style="width:'+100*r.v/max+'%"></i></span><strong>'+r.v+'</strong></div>').join('')
 if(html!==m.raceHTML){panel.innerHTML=html;m.raceHTML=html}
}
// Reuse a small rolling selection of drawing updates already received. No new image broadcasts.
let sketchFilm={key:'',frames:[]}
function sketchFrame(id,pic){
 if(!artwork(pic))return
 const key=state.session+'-'+id
 if(sketchFilm.key!==key)sketchFilm={key,frames:[],step:1,count:0}
 const film=sketchFilm
 if(film.count++%film.step)return
 film.frames.push(pic)
 if(film.frames.length>14){film.frames=film.frames.filter((_,i)=>i%2===0);film.step*=2}
}
function sketchReplay(s){
 const node=$('replayPic'),film=sketchFilm
 if(!node||film.key!==s.session+'-'+(s.id-1)||film.frames.length<2||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const frames=film.frames.concat(s.q.relay.art)
 frames.forEach((pic,i)=>setTimeout(()=>{if(node.isConnected)node.src=pic},Math.round(i*1350/(frames.length-1))))
}
function stageSpotlight(a){
 const c=a?.challenge,rows=a?.stageRows||[]
 if(!rows.length)return ''
 if(c.type==='target'){
  const valid=rows.filter(x=>Number.isFinite(x.offsetMs)).sort((a,b)=>Math.abs(a.offsetMs)-Math.abs(b.offsetMs))
  const spread=Math.max(250,...valid.map(x=>Math.abs(x.offsetMs)))
  return '<div class="time-map"><small>Early ← · Target · → Late</small>'+valid.map(x=>'<div><b>'+safeText(x.name)+'</b><span><i style="left:'+(50+46*x.offsetMs/spread)+'%"></i></span><strong>'+(x.offsetMs>0?'+':'')+(x.offsetMs/1000).toFixed(3)+'s</strong></div>').join('')+'</div>'
 }
 if(c.type!=='rare')return ''
 const groups=new Map()
 for(const r of rows)if(r.pick){if(!groups.has(r.pick))groups.set(r.pick,[]);groups.get(r.pick).push(r.name)}
 return '<div class="rr-matches">'+[...groups].map(([pick,names],j)=>'<div style="--delay:'+j*50+'ms"><b>'+safeText(pick)+'</b><span>'+names.map(safeText).join(' + ')+'</span><strong>'+Math.round(100/names.length)+' pts</strong></div>').join('')+'</div>'
}
function victoryCard(s){
 if(s.q?.skipped||!s.players?.length)return ''
 const ranked=rankedPlayers(s.players,s.tie),first=ranked[0],second=ranked[1]
 if(!second)return ''
 const row=roundSnapshot(s).scores.slice().sort((a,b)=>(b.prev-b.rank)-(a.prev-a.rank))[0]
 const msg=first.score-second.score===1?'Photo finish! '+first.name+' leads '+second.name+' by 1 point':row&&row.prev-row.rank>=2?row.name+' climbed '+(row.prev-row.rank)+' places!':''
 return msg?'<div class="rr-lead">'+safeText(msg)+'</div>':''
}
// Rare discoveries leave a little travelling field note at the end of the descent.
function depthFind(r){
 if(!r||r.tier<2||!r.word)return ''
 const species=['','',['🪼','Moon jelly'],['🐙','Dumbo octopus'],['🦑','Giant squid'],['🐋','Blue whale']][r.tier]
 return '<div class=rr-find>'+species[0]+' '+species[1]+' spotted</div>'
}
