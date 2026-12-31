// Append only. The room protocol identifies a prompt by its array index.
Object.assign(rdThemes,{tiles:'Letter loot',memory:'Flash catch'})
function rdMissing(pool,word){
 for(const letter of word){
  const i=pool.indexOf(letter)
  if(i<0)return letter
  pool=pool.slice(0,i)+pool.slice(i+1)
 }
 return ''
}
for(const phrase of [
 'PANI PURI PARTY','MONSOON TRAFFIC','DIWALI LIGHTS','WEDDING SEASON','COUSINS GROUP','CHAI BISCUIT',
 'SANGEET NIGHT','GULLY CRICKET','MUMBAI LOCAL','GOA ROAD TRIP','MASALA DOSA','SUNDAY BRUNCH',
 'BANDRA STATION','SCHOOL CANTEEN','FAMILY DINNER','SHAADI SEASON','PANEER TIKKA','FILTER COFFEE',
 'GARAM MASALA','TRAIN JOURNEY','MANGO SEASON','DANCE PRACTICE','BIRTHDAY CAKE','TERRACE PARTY'
]){
 const pool=rdKey(phrase)
 rdPrompts.push({kind:'tiles',phrase,pool,prompt:'Make a word from '+phrase+'.',hint:'Tap or type 4–7 letters. Use each tile once.',
  accept:w=>w.length>=4&&w.length<=7&&!rdMissing(pool,w)})
}
// Seeded deals keep the same board on every device, including reconnects.
const rdPictureAliases={Cherries:'cherry',Strawberry:'strawberries',Fries:'french fries|chips',Doughnut:'donut',Burger:'hamburger',Football:'soccer|soccer ball','American football':'NFL ball',Headphones:'headphone|headset',Taxi:'cab',Drum:'drums','Game controller':'controller|gamepad|joystick','Tennis ball':'tennis','Bowling ball':'bowling',Kiwi:'kiwifruit',Cookie:'biscuit',Cupcake:'cup cake',Rocket:'rocket ship'}
function rdBoard(seed){
 const deal=list=>{
  for(let i=list.length-1;i>0;i--){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const j=Math.floor(seed/4294967296*(i+1))
   ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
 }
 const groups=['🍕🍔🚗🍌⚽🍎','🥭🍉🎸🍟📷🚌','🍓🍩🏀🚀🎧🍊','🦋🍒🍍🍪🚕🍋','🥝🎮🎾🧁🥁🍏','🎺🏈🏐🎳🌵🍑']
 const pairs=[]
 for(const group of groups){
  const choices=Array.from(group).filter(x=>x!=='🍏'||!pairs[0].includes('🍎'))
  pairs.push(deal(choices).slice(0,2))
 }
 const pictures=deal(pairs.flat()),aliases={...rdPictureAliases}
 const apples=pictures.filter(x=>x==='🍎'||x==='🍏')
 if(apples.length===1)aliases[RIOT_ART_NAMES[apples[0]]]='apple'
 return {pictures,aliases,rows:pairs.map(pair=>pair.map(x=>RIOT_ART_NAMES[x]).join('|'))}
}
for(let i=1;i<=48;i++)rdPrompts.push({kind:'memory',prompt:'Recall a picture from board '+i+'.',...rdBoard(i*7919),accept:()=>true,hint:'Name one picture you saw. Pick one others might miss.'})
function rdWatch(s,p){
 return rdFrame(s,'<div class="rdAsk rdWatch"><small>FLASH CATCH · <b id=memoryClock>6s</b></small><h2>Remember one picture</h2><p>Pick one the others might forget.</p><div class=rdGrid>'+p.pictures.map(x=>'<div>'+photoArt(x)+'<span>'+RIOT_ART_NAMES[x]+'</span></div>').join('')+'</div></div>','rdPlay')
}
function rdTilePad(p){
 return '<div class=rdTiles>'+Array.from(p.pool,x=>'<button type=button onclick="rdTap(this)">'+x.toUpperCase()+'</button>').join('')+'<button type=button aria-label="Delete last letter" onclick="rdTap()">⌫</button></div>'
}
function rdTap(tile){
 const input=$('rdInput')
 if(!input||locked||tile?.disabled)return
 input.value=tile?input.value+tile.textContent:input.value.slice(0,-1)
 if(typeof tideSound==='function')tideSound(tile?'tile':'undo',tile?Math.min(7,input.value.length-1):0)
 rdHint(input)
}
function rdTileHint(p,v){
 let rest=rdKey(v)
 for(const tile of document.querySelectorAll('.rdTiles button:not([aria-label])')){
  const letter=tile.textContent.toLowerCase()
  tile.disabled=rest.includes(letter)
  if(tile.disabled)rest=rest.replace(letter,'')
 }
 if(!v)return ''
 if(!/^[a-z]+$/i.test(v))return 'Letters only'
 const missing=rdMissing(p.pool,rdKey(v))
 if(missing)return 'No '+missing.toUpperCase()+' tile left'
 if(v.length>7)return 'Use up to 7 letters'
 if(v.length<4)return 'Use at least 4 letters'
 return ''
}
