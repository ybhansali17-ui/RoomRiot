/* V15: meaningful outlier puzzles, one-answer Room Median and original tile art. */
const RIOT_ESTIMATES=[
 ['How long is a typical ripe banana?','cm',100,18,'🍌'],
 ['How tall is a typical adult bicycle wheel (diameter)?','cm',150,68],
 ['How tall is an ordinary room door?','cm',400,205],
 ['How wide is a standard single bed?','cm',300,90],
 ['How long is a typical full-size sofa for three people?','cm',500,200],
 ['How many litres can a large household bucket hold?','litres',100,18],
 ['How many minutes would it take to walk 1 km at a relaxed pace?','minutes',90,15],
 ['How many steps would you need to walk from one end of a football pitch to the other?','steps',500,135],
 ['How many mangoes would fit into an ordinary shopping bag?','mangoes',100,12,'🥭'],
 ['How many guests could comfortably stand in a 20 m² living room?','people',100,16],
 ['How many people would you invite to a dinner at home?','people',100,10],
 ['How many balloons would decorate a large birthday room nicely?','balloons',300,40],
 ['How many chairs would you need for a family reunion dinner?','chairs',100,20,'🪑'],
 ['How many roughly 20 cm balloons could fit inside a large car boot?','balloons',300,45],
 ['How many ice cubes would fill a normal drinking glass?','cubes',50,8],
 ['How many cups of chai could a large kettle serve?','cups',30,6],
 ['How many pizza slices should you order for 8 hungry friends?','slices',100,24,'🍕'],
 ['How many fries might be in a medium carton?','fries',150,42,'🍟'],
 ['How many individual popcorn kernels fit in a cinema popcorn tub?','pieces',2000,250],
 ['How many chocolate chip cookies might fit on a dinner plate in one layer?','cookies',60,10,'🍪'],
 ['How many minutes would it take to cook breakfast for six?','minutes',180,35],
 ['How many strawberries fit in a small lunchbox?','strawberries',100,15,'🍓'],
 ['How many people would it take to carry a large dining table safely?','people',20,4],
 ['How many minutes does a group of friends take to agree on a restaurant?','minutes',180,20],
 ['How many seconds does a group photo with ten cousins usually take to organise?','seconds',600,75],
 ['How many photos would you take on a weekend trip?','photos',1000,80],
 ['How many minutes late can a friend be before the group stops waiting?','minutes',120,20],
 ['How many people make an ideal road trip group?','people',40,6],
 ['How many songs belong on a four-hour road trip playlist?','songs',300,65],
 ['How many minutes early would you reach a cinema?','minutes',120,15],
 ['How many kilometres would you walk around a shopping mall in an afternoon?','km',30,4],
 ['How many minutes would it take to pack a small weekend suitcase?','minutes',180,30],
 ['How many outfits would you pack for five days away?','outfits',50,7],
 ['How many people could share a seven-inch birthday cake?','people',50,8],
 ['How many minutes of dancing does a good wedding reception need?','minutes',300,60],
 ['How many seconds would a cousin last without laughing during a serious photo?','seconds',300,12],
 ['How many messages appear in a big family chat on a festival day?','messages',1000,80],
 ['How many seconds would an excited child need to unwrap a gift?','seconds',180,20],
 ['How many chairs can you put around a typical six-seat dining table at a squeeze?','chairs',25,8,'🪑'],
 ['When someone texts “bas 5 min”, how many minutes till they actually arrive?','minutes',120,20],
 ['How many pani puris make a proper dinner for one person?','puris',80,18],
 ['How many outfits would you pack for a two-day Indian wedding?','outfits',30,5],
 ['How many people does it take to convince Dad to stop for chai on a road trip?','people',20,3],
 ['How many unread messages would make you mute a society group?','messages',1000,50],
 ['How many attempts does it take to get 12 relatives looking at the same camera?','attempts',100,7],
 ['How many rotis does “just one more” turn into at a family lunch?','rotis',20,3],
 ['How many minutes can the goodbye at the front door last after a family dinner?','minutes',180,25],
 ['How many tennis balls could fit into a 10-litre bucket?','balls',150,40,'🎾'],
 ['How many books might fit on a one-metre shelf?','books',100,30],
 ['How long is a typical cricket bat?','cm',150,85],
 ['How many minutes would it take to wash a car by hand?','minutes',180,35],
 ['How many people can stand comfortably in an average lift?','people',40,7],
 ['How long is a normal city bus?','metres',50,12,'🚌'],
 ['How many oranges would fill a large fruit bowl?','oranges',50,10,'🍊'],
 ['How many minutes would it take to decorate a small room for a party?','minutes',240,45],
 ['How many seconds would you give someone to perform a ridiculous victory dance?','seconds',180,15],
 ['How many minutes is the ideal board game break?','minutes',90,10],
 ['How many ping-pong balls might fit in a shoe box?','balls',500,70],
 ['How many clothes hangers fit across a metre-wide wardrobe?','hangers',100,20],
 ['How many friends would you need to finish a 1 kg bag of snacks in one evening?','people',40,8]
];
function roomMedianQuestion(){
 const [prompt,unit,max,typical,art]=uniquePrompt('room-median',[...roomEstimates32,...RIOT_ESTIMATES]);
 return {type:'meter',prompt,unit,max,typical,art,sec:18}
}
function roomMedian(values){let sorted=values.slice().sort((a,b)=>a-b);return sorted.length?(sorted[Math.floor((sorted.length-1)/2)]+sorted[Math.ceil((sorted.length-1)/2)])/2:null}
function medianPoints(value,median,best,range){let distance=Math.abs(value-median);return distance===best?100:Math.max(0,Math.min(90,Math.round(100-100*distance/Math.max(1,Math.abs(median),range*.05))))}
const countDivisors=n=>{let c=0;for(let k=1;k*k<=n;k++)if(n%k===0)c+=k*k===n?1:2;return c};
const digitSum=n=>String(n).split('').reduce((a,b)=>a+Number(b),0);
const ODD_RULES=[
 {level:0,rule:'a two-digit prime number',lo:11,hi:99,test:n=>countDivisors(n)===2},
 {level:0,rule:'a perfect square',lo:16,hi:225,test:n=>Number.isInteger(Math.sqrt(n))},
 {level:0,rule:'a multiple of both 3 and 4',lo:24,hi:180,test:n=>n%12===0},
 {level:0,rule:'a number with digits adding up to 10',lo:19,hi:91,test:n=>digitSum(n)===10},
 {level:1,rule:'divisible by 6 but not by 4',lo:30,hi:180,test:n=>n%6===0&&n%4!==0},
 {level:1,rule:'a number that leaves remainder 3 when divided by 7',lo:17,hi:150,test:n=>n%7===3},
 {level:1,rule:'a number with exactly three positive factors',lo:9,hi:150,test:n=>countDivisors(n)===3},
 {level:1,rule:'an odd number with digits adding to an even number',lo:11,hi:99,test:n=>n%2===1&&digitSum(n)%2===0},
 {level:1,rule:'a multiple of 9 but not of 5',lo:27,hi:180,test:n=>n%9===0&&n%5!==0},
 {level:1,rule:'a three-digit palindrome (reads the same forwards and backwards)',lo:101,hi:399,test:n=>String(n)===String(n).split('').reverse().join('')},
 {level:2,rule:'a number with exactly four positive factors',lo:20,hi:150,test:n=>countDivisors(n)===4},
 {level:2,rule:'a number divisible by its digit sum',lo:31,hi:150,test:n=>n%digitSum(n)===0},
 {level:2,rule:'an integer whose square ends in the digit 6',lo:14,hi:90,test:n=>n*n%10===6},
 {level:2,rule:'a multiple of 4 whose digits add to a multiple of 3',lo:24,hi:192,test:n=>n%4===0&&digitSum(n)%3===0},
 {level:2,rule:'a number that leaves remainder 1 when divided by both 3 and 5',lo:16,hi:181,test:n=>n%3===1&&n%5===1},
 {level:2,rule:'a number whose digit product is divisible by 6 (zero counts)',lo:23,hi:199,test:n=>String(n).split('').reduce((a,b)=>a*Number(b),1)%6===0},
 {level:2,rule:'a number with an odd digit sum and an even last digit',lo:12,hi:98,test:n=>digitSum(n)%2===1&&n%2===0}
];
const ODD_NONNUMERIC=[
 ['Three words contain exactly two vowels (A, E, I, O, U). Which breaks the rule?','LEMONADE',['MANGO','CHAIR','PEACH'],'LEMONADE contains four vowels; the others each have two.'],
 ['Three spellings read the same from either end. Which breaks the rule?','REVEL',['LEVEL','RADAR','CIVIC'],'REVEL backwards is LEVER; the others are palindromes.'],
 ['Three months have exactly 30 days. Which breaks the rule?','August',['April','June','November'],'August has 31 days.'],
 ['Three activities use a racket. Which breaks the rule?','Basketball',['Tennis','Badminton','Squash'],'Basketball is played without a racket.'],
 ['Three shapes have exactly four straight sides. Which breaks the rule?','Pentagon',['Rectangle','Rhombus','Trapezium'],'A pentagon has five sides.'],
 ['Three quantities equal exactly 60 minutes. Which breaks the rule?','0.6 hours',['3600 seconds','1 hour','Half of 2 hours'],'0.6 hours equals 36 minutes.'],
 ['Three quantities equal exactly one litre. Which breaks the rule?','100 centilitres + 10 ml',['1000 ml','100 centilitres','0.001 cubic metres'],'100 centilitres + 10 ml equals 1010 ml.'],
 ['Three words have a repeated letter. Which breaks the rule?','TRAIN',['LETTER','COFFEE','BALLOON'],'All letters in TRAIN are distinct.'],
 ['Three words can be rearranged to form STARE. Which breaks the rule?','STARS',['TEARS','RATES','ASTER'],'STARS contains two S characters and no E.'],
 ['Three times are the same instant in a 24-hour clock. Which breaks the rule?','02:30',['14:30','2:30 PM','Half past 2 in the afternoon'],'02:30 is half past 2 in the morning.'],
 ['Three quantities equal exactly 1.5 kg. Which breaks the rule?','150 grams',['1500 grams','1 kg + 500 g','3 × 500 g'],'150 grams is 0.15 kg.'],
 ['Three quantities total exactly ₹250. Which breaks the rule?','3 × ₹80',['5 × ₹50','₹200 + ₹50','10 × ₹25'],'3 × ₹80 totals ₹240.'],
 ['Three pairs are 24 hours apart. Which breaks the rule?','Monday 9 AM → Tuesday 8 AM',['Monday noon → Tuesday noon','Friday 6 PM → Saturday 6 PM','Sunday 7 AM → Monday 7 AM'],'The first interval is 23 hours.'],
];
function outlierQuestion(level){
 if(level<2&&Math.random()<.24){let [prompt,key,others,explain]=uniquePrompt('category',ODD_NONNUMERIC);return {type:'quiz',prompt,options:shuffle([key,...others]),key,explain,sec:12}}
 let r=uniquePrompt('odd-rule-'+level,ODD_RULES.filter(x=>x.level===level).map(x=>x.rule)),rule=ODD_RULES.find(x=>x.rule===r),pool=Array.from({length:rule.hi-rule.lo+1},(_,i)=>rule.lo+i),good=shuffle(pool.filter(rule.test)).slice(0,3),center=good.reduce((a,b)=>a+b,0)/3,wrongPool=pool.filter(x=>!rule.test(x)).sort((a,b)=>Math.abs(a-center)-Math.abs(b-center)),bad=pick(wrongPool.slice(0,Math.max(5,Math.floor(wrongPool.length/4))));
 let opts=shuffle([bad,...good]).map(String);return {type:'quiz',prompt:'Which number breaks the rule: '+rule.rule+'?',options:opts,key:String(bad),explain:good.join(', ')+' fit the rule; '+bad+' does not.',rule:r,sec:level===2?16:14}
}
const RIOT_OBJECT_ATLAS=['🍓','🍒','🍉','🍑','🥭','🍋','🍊','🍏','🍌','🍍','🍎','🥝','🏀','⚽','🏐','🏈','🎾','🎳','🧁','🍩','🍪','🍕','🍔','🍟','🎸','🎧','🎺','🥁','📷','🎮','🚗','🚕','🚌','🚀','🌵','🦋'];
const RIOT_PROP_ATLAS=['🪑','💃','⚡','🥭','✨','🌶️','🍋','🪨','📄','✂️','⭐','💎'];
const RIOT_ART_NAMES={'🍓':'Strawberry','🍒':'Cherries','🍉':'Watermelon','🍑':'Peach','🥭':'Mango','🍋':'Lemon','🍊':'Orange','🍏':'Green apple','🍌':'Banana','🍍':'Pineapple','🍎':'Red apple','🥝':'Kiwi','🏀':'Basketball','⚽':'Football','🏐':'Volleyball','🏈':'American football','🎾':'Tennis ball','🎳':'Bowling ball','🧁':'Cupcake','🍩':'Doughnut','🍪':'Cookie','🍕':'Pizza','🍔':'Burger','🍟':'Fries','🎸':'Guitar','🎧':'Headphones','🎺':'Trumpet','🥁':'Drum','📷':'Camera','🎮':'Game controller','🚗':'Car','🚕':'Taxi','🚌':'Bus','🚀':'Rocket','🌵':'Cactus','🦋':'Butterfly','🪑':'Chair','💃':'Dancer','⚡':'Lightning','✨':'Golden mango','🌶️':'Chilli','🪨':'Rock','📄':'Paper','✂️':'Scissors','⭐':'Star','💎':'Gem'};
const RIOT_VISUAL_THEMES=[['🍓','🍒','🍉','🍑'],['🥭','🍋','🍊','🍑'],['🍎','🍏','🍐','🍊'],['🍌','🍍','🥭','🍋'],['🏀','⚽','🏐','🏈'],['🎾','🏀','⚽','🎳'],['🧁','🍩','🍪','🍰'],['🍕','🍔','🍟','🌮'],['🎸','🎧','🎺','🥁'],['📷','🎮','🎧','🎸'],['🚗','🚕','🚌','🚀'],['🌵','🦋','🌺','🌻']];
const RIOT_VISUAL_PAIRS=[['🍎','🍏'],['🍊','🍑'],['🥭','🍋'],['🧁','🍩'],['🏀','🏐'],['🚗','🚕'],['🍪','🍩'],['🍓','🍒'],['🎧','🎮'],['🎾','🎳'],['🍍','🍋'],['🍑','🍊']];
// Exact emoji choices supplied for Odd Squad. All tiles use the same native font.
const RIOT_ODD_EMOJI=[...new Set(['🥰','🥹','😃','😄','🙂‍↕️','🙂‍↔️','💩','🥴','🤮','😪','🌛','😷','🤢','🫨','😫','🔥','🩷','💓','💌','🫀','🩸'])]
const RIOT_ODD_CLOSE=[['😃','😄'],['🙂‍↕️','🙂‍↔️'],['🥴','😫'],['🥹','🥰'],['🤢','🤮'],['😷','🤢'],['😪','😫'],['🫨','🥴'],['🩷','💓'],['💓','💌'],['💌','🩷'],['🫀','🩸']]
const RIOT_ODD_EXTRA=[['💩','🌛'],['🔥','🩸'],['🌛','😪'],['💩','🤮'],['🔥','🫀']]
function oddVisualQuestion(level){
 level=Math.min(2,Math.max(0,Number(level)||0));
 // Never reuse the same pair within the pool until the entire pool is exhausted.
 const pair=uniquePrompt('odd-emoji-'+level,level===0?[...RIOT_ODD_CLOSE,...RIOT_ODD_EXTRA]:level===1?RIOT_ODD_CLOSE:RIOT_ODD_CLOSE.filter((_,i)=>[0,1,2,3,6,7,8].includes(i)));
 const [base,odd]=Math.random()<.5?pair:[pair[1],pair[0]],cols=[6,7,8][level],size=cols*cols,key=Math.floor(Math.random()*size),options=Array(size).fill(base);options[key]=odd;
 return {type:'odd',prompt:'Find the one different emoji',options,key,emojiOnly:true,cols,sec:[11,12,13][level],explain:'Row '+(Math.floor(key/cols)+1)+', column '+(key%cols+1)+' was the odd one.'}
}
function doublePortraitQuestion(level){let size=[8,10,12][level],pool=shuffle(Array.from({length:12},(_,j)=>j)),duplicate=uniquePrompt('double-face',pool)
 // Similar hair and facial features make better decoys than age alone.
 const groups=[[0,3,10,11],[1,3,5,7,11],[2,6,10],[4,6,8,0],[9,3,7,11]]
 const near=new Set(groups.filter(g=>g.includes(duplicate)).flat())
 pool=[duplicate,...pool.filter(x=>x!==duplicate).sort((a,b)=>Number(near.has(b))-Number(near.has(a)))]
 let display=shuffle([duplicate*2,duplicate*2+1,...pool.slice(1,size-1).map(id=>id*2+Math.floor(Math.random()*2))]),key=display.flatMap((id,j)=>Math.floor(id/2)===duplicate?[j]:[]);return {type:'double',prompt:'Find the same person in TWO different portraits',display,key,cols:4,sec:[13,15,17][level],explain:'The two images show the same person with different expressions or poses.'}}
function spriteArt(kind,id,cols,rows,alt='',extra=''){
 if(!Number.isInteger(id)||id<0||id>=cols*rows)return '';
 let x=(id%cols)*100/Math.max(1,cols-1),y=Math.floor(id/cols)*100/Math.max(1,rows-1);
 return '<span class="game-art art-'+kind+' '+extra+'" style="--art-x:'+x+'%;--art-y:'+y+'%" '+(alt?'role="img" aria-label="'+safeText(alt).replaceAll('"','&quot;')+'"':'aria-hidden="true"')+'></span>'
}
function photoArt(value,{prop=false,hide=false}={}){
 const s=String(value),name=hide?'':RIOT_ART_NAMES[s]||s;
 if(prop&&RIOT_PROP_ATLAS.includes(s))return spriteArt('prop',RIOT_PROP_ATLAS.indexOf(s),4,3,name);
 if(RIOT_OBJECT_ATLAS.includes(s))return spriteArt('object',RIOT_OBJECT_ATLAS.indexOf(s),6,6,name);
 if(s!=='✨'&&RIOT_PROP_ATLAS.includes(s))return spriteArt('prop',RIOT_PROP_ATLAS.indexOf(s),4,3,name);
 if(typeof RIOT_GLYPHS!=='undefined'&&Object.hasOwn(RIOT_GLYPHS,s)){let per=RIOT_GLYPH_GRID[0]*RIOT_GLYPH_GRID[1],i=RIOT_GLYPHS[s];return spriteArt('glyph-'+Math.floor(i/per),i%per,...RIOT_GLYPH_GRID,name,'art-glyph');}
 return '';
}
const RIOT_SEGMENTER=typeof Intl.Segmenter==='function'?new Intl.Segmenter('en',{granularity:'grapheme'}):null;
function gameArtText(str,{prop=false,hide=false}={}){
 let s=String(str);if(!/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(s))return safeText(s);let pieces=RIOT_SEGMENTER?[...RIOT_SEGMENTER.segment(s)].map(x=>x.segment):Array.from(s);
 return pieces.map(x=>photoArt(x,{prop,hide})||safeText(x)).join('');
}
function pairedPortrait(id){return spriteArt('pair',id,6,4,'','paired-face')}
function medianInput(c,watch){
 return (c.art?'<div class=median-art>'+photoArt(c.art)+'</div>':'')+'<div class=median-help><strong>One estimate only.</strong><p>Everyone’s answers are sorted. The middle value is the room’s median.</p></div><form class="mini-form median-form" onsubmit="event.preventDefault();miniSubmit(Number(this.estimate.value))"><label>Your estimate <span>('+safeText(c.unit)+')</span><input name=estimate id=miniInput type=number inputmode=numeric min=0 max='+Number(c.max)+' step=1 required autocomplete=off placeholder="Enter a number" '+(watch?'disabled':'')+'></label><button class=hot '+(watch?'disabled':'')+'>Lock estimate →</button></form><small class=mini-note>Closest estimates earn 100. No official answer is used.</small>'
}
function medianReveal(a,c){
 let dist=a.distribution||[],count=dist.reduce((s,x)=>s+x[1],0);
 if(a.median==null)return '<div class=median-reveal><strong>Not enough answers</strong><small>At least 3 estimates are needed.</small></div>';
 return '<div class=median-reveal><small>ROOM MEDIAN</small><strong>'+a.median+' <em>'+safeText(c.unit)+'</em></strong><div class=median-values>'+dist.map(([v,n])=>'<span class="'+(Math.abs(+v-a.median)===Math.min(...dist.map(([x])=>Math.abs(+x-a.median)))?'closest-value':'')+'">'+safeText(v)+(n>1?' ×'+n:'')+'</span>').join('')+'</div><small>'+count+' estimates · middle of all answers</small></div>'
}
function pairReveal(ids){return '<div class=pair-reveal><div>'+ids.map(id=>pairedPortrait(id)).join('')+'</div><strong>Same person, different expression</strong></div>'}
function similarMissingOptions(key,available,n){let idx=RIOT_OBJECT_ATLAS.indexOf(key),group=Math.floor(idx/6),near=shuffle(available.filter(v=>Math.floor(RIOT_OBJECT_ATLAS.indexOf(v)/6)===group));return [...near,...shuffle(available.filter(x=>!near.includes(x)))].slice(0,n)}
const RIOT_PANIC_SMART=[
 ['Which number has digits adding up to 10?','64','63','72','84'],
 ['Which is the only palindrome?','RADAR','RIDER','RADER','RATED'],
 ['What comes next: 12, 15, 18, …','21','20','22','24'],
 ['Which is heavier?','1100 g','1 kg','900 g','0.8 kg'],
 ['Which word uses exactly four letters?','MINT','MANGO','TEA','CHAIWALA'],
 ['Which number is an odd multiple of 5?','35','40','24','32'],
 ['Which is one quarter of 100?','25','20','40','50'],
 ['What is 2 hours 15 minutes in minutes?','135','115','125','150'],
 ['Which contains no letter E?','MANGO','LEMON','PEACH','CHERRY'],
 ['Which is the only perfect square?','49','48','47','50'],
 ['Which pair adds to 50?','27 + 23','28 + 23','26 + 23','25 + 24'],
 ['Which number is divisible by 6?','42','40','44','45'],
 ['Which word has no repeated letters?','TRAIN','APPLE','COFFEE','MOMENT'],
 ['What is the opposite of clockwise?','Anticlockwise','Uphill','Parallel','Vertical'],
 ['Which is an anagram of EARTH?','HEART','HATERED','HEATER','THREAD'],
 ['Which is longer?','90 minutes','1 hour','75 minutes','80 minutes'],
 ['Which is exactly half a dozen?','6','4','8','12'],
 ['Which is closest to 100?','98','97','106','94'],
 ['Which number is divisible by both 2 and 3?','54','52','51','55'],
 ['Which word contains exactly two vowels?','CHAIR','COFFEE','APPLESAUCE','PIANO'],
 ['What is 15% of 100?','15','10','20','25'],
 ['Which time is exactly noon?','12:00 PM','12:00 AM','11:59 AM','00:00'],
 ['Which is a prime number?','29','27','25','21'],
 ['Which number is missing? 9, 18, __, 36','27','26','24','30']
];
function panicQuestion(level){return panic28(level)}
function everydayNear(stage,hard=false){
 let a=4+Math.floor(Math.random()*13),b=3+Math.floor(Math.random()*8),c=2+Math.floor(Math.random()*7),x=stage%6;
 if(x===0)return {type:'near',prompt:'A family orders '+a+' pizzas cut into '+b+' slices each. They eat '+c+' slices. How many are left?',key:a*b-c,explain:a+' × '+b+' − '+c+' = '+(a*b-c),sec:12}
 if(x===1)return {type:'near',prompt:'A '+a+'-storey building has '+b+' flats on every floor. Each flat has '+c+' windows. Total windows?',key:a*b*c,explain:a+' × '+b+' × '+c+' = '+a*b*c,sec:12}
 if(x===2)return {type:'near',prompt:'A party needs '+a+' tables, each with '+b+' seats. '+c+' guests are absent. How many guests attend if all other seats are taken?',key:a*b-c,explain:a+' × '+b+' − '+c+' = '+(a*b-c),sec:12}
 if(x===3)return {type:'near',prompt:'A road trip covers '+a*10+' km and then '+b*10+' km. The car averages '+c+' km per litre. To the nearest whole litre, how much fuel is used?',key:Math.round((a+b)*10/c),explain:'('+a*10+' + '+b*10+') ÷ '+c+' ≈ '+Math.round((a+b)*10/c)+' litres',sec:14}
 if(x===4)return {type:'near',prompt:'A cinema charges ₹'+a*25+' for each ticket and ₹'+b*10+' for a snack combo. What does a group of '+c+' pay if everyone buys both?',key:c*(a*25+b*10),explain:c+' × (₹'+a*25+' + ₹'+b*10+') = ₹'+c*(a*25+b*10),sec:14}
 return {type:'near',prompt:'A quiz has '+a+' rounds with '+b+' questions each. Every correct answer earns '+c+' points. Maximum possible points?',key:a*b*c,explain:a+' × '+b+' × '+c+' = '+a*b*c,sec:13}
}

/* V17: contextual reasoning questions have generated answers and explanations,
   never open-ended factual assumptions. More steps in harder modes. */
function qualityContextPuzzle(level=1,type='quiz'){
 const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*6),c=1+Math.floor(Math.random()*3),kind=Math.floor(Math.random()*6);
 let prompt,key,explain,unit='';
 if(kind===0){const price=a*20,fee=b*10,people=c+2;key=people*price+fee;prompt='A group buys '+people+' tickets at ₹'+price+' each. There is one total booking fee of ₹'+fee+'. What is the final bill?';explain=people+' × '+price+' + '+fee+' = ₹'+key;unit='₹'}
 else if(kind===1){const length=a+b,width=b;key=level===2?length*width:2*(length+width);prompt='A rectangular dance floor is '+length+' m long and '+width+' m wide. What is its '+(level===2?'area in square metres':'perimeter in metres')+'?';explain=level===2?length+' × '+width+' = '+key+' m²':'2 × ('+length+' + '+width+') = '+key+' m'}
 else if(kind===2){const per=b+3,guests=a*per-c;key=level===2?Math.ceil(guests/per):guests;prompt=level===2?'A wedding has '+guests+' guests. Each table seats '+per+'. What is the minimum number of tables?':'A hall has '+a+' tables with '+per+' chairs each. '+c+' chairs are empty and every other chair is occupied. How many people are seated?';explain=level===2?'Round '+guests+' ÷ '+per+' up to '+key+' tables.':a+' × '+per+' − '+c+' = '+key}
 else if(kind===3){key=(a+b)*60;prompt='The group spends '+a+' minutes taking photos, then '+b+' minutes choosing the best one. How many seconds in total?';explain='('+a+' + '+b+') × 60 = '+key+' seconds'}
 else if(kind===4){const slices=b+4,ate=c+1;key=a*slices-ate;prompt='There are '+a+' pizzas, each cut into '+slices+' slices. '+ate+' slices are eaten. How many are left?';explain=a+' × '+slices+' − '+ate+' = '+key}
 else {let start=100+a*10,disc=level===2?20:10;key=start*(100-disc)/100;prompt='A fictional snack combo costs ₹'+start+'. It gets '+disc+'% off. What is the discounted price?';explain=start+' × '+(100-disc)+'% = ₹'+key;unit='₹'}
 if(type==='near')return {type,prompt,key,explain,sec:16,qualityKind:kind}
 const offsets=shuffle([-9,-5,-2,1,3,5,7,10,15,20]).map(v=>key+v).filter(v=>v>=0&&v!==key).slice(0,3)
 return {type,prompt,key:unit+key,options:shuffle([key,...offsets].map(v=>unit+v)),explain,sec:level===0?17:15,qualityKind:kind}
}

function panic28(level){
 const rule=uniquePrompt('panic28-rules',['change','digit','gate','mirror','late','bill','odd','seat','letters','word'])
 const n=2+Math.floor(Math.random()*7),m=1+Math.floor(Math.random()*8)
 const quiz=(prompt,key,alts,explain)=>({type:'quiz',prompt,key:String(key),options:shuffle([key,...alts]).map(String),explain,sec:5})
 const around=(p,v,unit='')=>quiz(p,unit+v,[v-1,v+1,v+pick([-2,2])].map(x=>unit+x),'Answer: '+unit+v)
 if(rule==='change'){let cost=10*n+(level?m:5);return around('₹100 paid. ₹'+cost+' spent. Change?',100-cost,'₹')}
 if(rule==='digit'){const third=level===2?pick([1,3,5,7]):0;return around('Digit sum of '+n+m+(third||'')+'?',n+m+third)}
 if(rule==='gate'){
  const base=n*100+m*10
  return quiz('Gate '+(base+4)+' · two gates earlier?',base+2,[base+1,base+3,base+6],'Count back two.')
 }
 if(rule==='mirror'){
  const a=String(n),b=String(n===m?9:m),c='0'
  return quiz('Reverse '+c+a+b,b+a+c,[a+b+c,b+c+a,c+b+a],'Read the digits from right to left.')
 }
 if(rule==='late'){
  const t=pick([5,10,15,20]),hh=n+1
  return quiz(n+':50 + '+(10+t)+' min?',hh+':'+String(t).padStart(2,'0'),[hh+':00',hh+':'+(t+10),n+':'+(t+10)],'Ten minutes to the hour, then '+t+' more.')
 }
 if(rule==='bill'){const share=n+level*6,people=3+level;return around('₹'+share*people+' split '+people+' ways?',share,'₹')}
 if(rule==='odd'){const k=n*10+2*m;return quiz('Only odd token?',k+1,[k-2,k,k+2],'Only '+(k+1)+' ends in an odd digit.')}
 if(rule==='seat')return around('Seats '+n+' to '+(n+m+2)+' inclusive?',m+3)
 const bank=['JALEBI','KULFI','PAKORA','CHAI','DOSA','POHA','PANEER','MITHAI','PURI','KHEER','DHOKLA','BARFI','CHUTNEY','PARATHA','MOMOS','CHAAT','SAMOSA','LASSI','PAPAD','BHELPURI','KACHORI']
 const key=uniquePrompt('panic28-word',bank)
 if(rule==='letters'){
  const size=key.length
  return quiz('Exactly '+size+' letters?',key,shuffle(bank.filter(w=>w.length!==size)).slice(0,3),key.split('').join(' · '))
 }
 const letter=pick(key.split(''))
 return quiz('Contains '+letter+'?',key,shuffle(bank.filter(w=>!w.includes(letter))).slice(0,3),letter+' in '+key)
}

const roomEstimates32=[
 ['How many people does it take to pick a restaurant for eight cousins?','people',8,4],
 ['How many days before Diwali does the first box of sweets get opened at home?','days',60,5],
 ['A friend says “small wedding”. How many guests are you expecting?','guests',2000,150],
 ['How many extra kilometres would you travel for really good street food?','km',200,8],
 ['How many songs before someone asks the DJ for a Punjabi track?','songs',100,4],
 ['How many WhatsApp polls before a Goa trip gets booked?','polls',100,7],
 ['How many seconds do you wait before pressing a lift button again?','seconds',180,8],
 ['How many people could finish a family pack of ice cream after dinner?','people',40,5],
 ['What’s a fair price for a paper plate of six pani puris near you?','₹',500,40],
 ['Aunty says “take a little for the road”. How many theplas is that?','theplas',100,10],
 ['How many photos would you take before posting one picture of your outfit?','photos',500,15],
 ['How many minutes early does Dad want to reach the railway station?','minutes',360,45],
 ['How long can a cousin borrow your charger before it becomes theirs?','days',365,10],
 ['How many minutes into a wedding before you check what’s for dinner?','minutes',300,12],
 ['How many minutes would you queue for a famous vada pav?','minutes',240,15],
 ['How many friends would you trust to cut your hair during a power cut?','people',50,1],
 ['How many mangoes should a family of four buy for a weekend?','mangoes',100,12],
 ['How many people does it take to find one parked car after a wedding?','people',40,3],
 ['How many rounds of “no, you pay next time” before the bill is settled?','rounds',50,3],
 ['The cousins promise to sleep early. How many minutes past midnight is lights out?','minutes',480,90]
]
