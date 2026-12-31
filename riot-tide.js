// Hand-drawn pixel art in 220-unit ocean coordinates.
const rdHull=[
'              kkgggk',
'              kyggrk',
'              kskkkk',
'           kkkkskkk',
'          kywwwwwygk',
'          krggggggrk',
'        kkkkkkkkkkkkkkk',
'      kkywwwwwwwwwwwwwykk',
'    kkywyyyyyyyyyyyyyyyygkk',
'   kywyyykkkkkkkyyyygggggggk       kk',
'  kywyykksssssskkgygkkkkkggk      ksk',
' kyygykskcccccckskggksccskgrk    kssk',
' kyggykscbwwtttbskggksctskgrk   ksgsk',
'kwwggkscbwttttttbskggkkkkggrkkkkksgsk',
'kwwggkscwwttttttbskgggggggrrkscsksgsk',
'kyyggkscttttttbbbskooooooorrkscsksgsk',
' kgggokscttttbbbskorrrrrrrdk    ksgsk',
' koooorkscccccckskrrrrrrridk     kssk',
'  krrrrkksssssskkrrrriiiidk       ksk',
'   kdirrrkkkkkkkriiiiiiddk         kk',
'    kkddiiiiiiiiiiiiddkk',
'      kkkkkkkkkkkkkkkk',
'          ksks    ksk',
'        kkkkkkkkkkkkkkk'
]
const rdInk={k:'#050f2c',g:'#ff9826',y:'#ffda54',r:'#e64137',o:'#ff6323',i:'#a52641',d:'#512243',s:'#417494',c:'#61eeff',w:'#fffce0',t:'#108ad7',b:'#254791'}
function rdLight(ctx,x,y,r,c){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,c+'ad');g.addColorStop(.44,c+'38');g.addColorStop(1,c+'00')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function rdPilot(ctx,box,x,y,t){
 x=Math.round(x);y=Math.round(y+Math.sin(t*1.8)*2)
 const lens=y+14
 const beam=ctx.createLinearGradient(x-50,0,x,0)
 beam.addColorStop(0,'#a3fcff00');beam.addColorStop(1,'#fffcad9c')
 for(let j=0;j<50;j++)box(x-j,lens-1-j*.29,1,3+Math.floor(j*.59),beam)
 rdLight(ctx,x+13,lens,27,'#ffb247')
 for(let j=0;j<rdHull.length;j++)for(let i=0;i<rdHull[j].length;i++){
  const ink=rdInk[rdHull[j][i]]
  if(ink)box(x+i,y+j,1,1,ink)
 }
 const r=Math.round(4+3*Math.cos(t*15))
 box(x+37,lens-r,1,2*r+1,'#74e3f3');box(x+36,lens-1,3,3,'#ffbb48')
 rdLight(ctx,x+17,y,5,'#ff6544');box(x+16,y,2,1,'#fff4dc')
 for(let i=0;i<10;i++){
  const d=(i*4.1+t*12)%36,bx=x+38+d,by=lens-d*d*.021+Math.sin(i+t*3)*2
  box(bx,by,1,1,'#e5ffff')
  if(i%3===0){box(bx-1,by+1,1,2,'#8af1ff80');box(bx,by+3,2,1,'#b3fafa88');box(bx+2,by+1,1,2,'#8af1ff70')}
 }
}
function rdStars(ctx,box,w,t){
 for(let i=1;i<=47;i++){
  const x=i*71%w,y=(i*19)%53
  box(x,y,1,1,'#ffefcfb0')
  if(Math.sin(t*1.7+i)>.84){box(x-1,y,3,1,'#fff2bb66');box(x,y-1,1,3,'#fff2bb88')}
 }
 rdLight(ctx,w*.79,66,31,'#ff9140')
}
// A whale with a travelling tail wave and a school of luminous pilot fish.
function rdWhale(ctx,box,w,y,t,deep){
 const x=Math.round(((w*1.71+145-t*3.2)%(w+100)+w+100)%(w+100)-85)
 y+=Math.sin(t*.51)*4
 const skin=deep?'#16113f':'#03274b',rim=deep?'#996dff':'#31c6df'
 for(let i=0;i<72;i++){
  const u=i/72,h=i<8?Math.sqrt(64-(8-i)**2):1+8*Math.sin((1-u)*1.85)**2
  const v=y+Math.sin(t*1.4-i*.055)*u*u*10-u*5
  const fin=i>40&&i<51?(i-40)*.6:0
  box(x+i,v-h-fin,1,Math.ceil(h*2+fin),skin)
  box(x+i,v-h-fin,1,1,rim+'90')
  if(i<41)box(x+i,v+h-2,1,2,rim+'55')
  if(i<16)box(x+i,v+3-i*.13,1,1,'#010d28')
  if(i%5===0&&i>15)box(x+i,v-h+3+i%3,1,1,rim)
  if(i>22&&i<43)box(x+i,v+3+(i-22)*.6,1,Math.ceil((43-i)*.39),skin)
  if(i>66){const d=(i-66)*1.6;box(x+i,v-d,1,2*d,skin);box(x+i,v-d,1,1,rim)}
 }
 box(x+13,y,2,1,'#8effff')
}
function rdDistanceReef(box,w,h,sky,depth,deep){
 for(let i=0;i<w;i+=2){
  const side=Math.min(i,w-i)/w
  const y=Math.max(sky+7,Math.floor(47+side*235+Math.sin(i*.09+depth*.002)*12+Math.sin(i*.27)*3))
  box(i,y,2,h-y,deep?'#0c092848':'#00153555')
  box(i,y+22+Math.sin(i*.18)*12,2,h-y,deep?'#10082766':'#07162f70')
 }
}
function rdBurst(ctx,box,x,y,t,color,tier){
 if(t<0||t>1.55)return
 const u=t/1.55
 ctx.globalAlpha=(1-u)**2
 for(let i=0;i<36+tier*7;i++){
  const a=i*2.39996,d=9+(1-(1-u)**4)*(14+i%29)
  const px=x+Math.sin(a)*d,py=y+Math.cos(a)*d*.75+u*u*14
  box(px,py,1,i%4===0?3:1,i%3?color:'#fffdd9')
  if(i%4===0)box(px-1,py+1,3,1,color)
 }
 ctx.globalAlpha=1
}

// Short original cues. Keep the sounds in memory and schedule using the
// audio clock, so the last chord lands at the end of the descent.
const tideBuffers=new Map(),tideVoices=new Set()
function tideStop(){
 for(const source of tideVoices)try{source.stop()}catch{}
 tideVoices.clear()
}
function tideClip(type,n){
 const key=type+n
 if(tideBuffers.has(key))return tideBuffers.get(key)
 const rate=24000,pi=Math.PI*2
 const length=({go:1.07,dive:1,gem:1.45,count:.55,last:.22,game:.52,lock:.44,watch:.64,answer:.65,tile:.14,undo:.12,miss:.27})[type]
 if(!length)return
 const b=audioCtx.createBuffer(1,Math.ceil(rate*length),rate),out=b.getChannelData(0)
 // Pitched glass attack, muted wooden body and a shorter overtone.
 function note(hz,start,dur,amp,glide=0,glass=.18){
  const off=Math.round(start*rate),len=Math.min(out.length-off,Math.floor(dur*rate))
  for(let i=0;i<len;i++){
   const u=i/len,t=i/rate,q=pi*t*(hz+glide*u*.5)
   const decay=(1-u)*(1-u)*(1-u),env=Math.min(1,t*340)*decay
   out[off+i]+=amp*env*(Math.sin(q)+glass*decay*Math.sin(q*2.008)+glass*.42*Math.sin(q*3.01))
  }
 }
 function bell(f,t,v,l=.49){
  note(f,t,l,v,0,.34);note(f*1.006,t+.005,l*.93,v*.36,0,.14)
  note(f*2.72,t,.052,v*.15);note(f,t+.115,l*.62,v*.12,0,.08)
 }
 function drum(t,v){
  note(132,t,.24,v,-94,.35);note(342,t,.042,v*.4,-188)
 }
 if(type==='count'){
  const f=[0,740,659.25,554.37,493.88,369.99][n]
  drum(0,.17);bell(f,0,.22);note(f/2,.005,.39,.12)
  if(n<=2)bell(f*1.5,.128,.076,.25)
 }else if(type==='go'){
  drum(0,.245);note(185,0,.62,.14);bell(987.77,0,.19)
  bell(1244.51,.06,.14);bell(1479.98,.12,.13);bell(1975.53,.204,.095,.77)
  note(369.99,.1,.75,.11);note(493.88,.1,.84,.08)
 }else if(type==='last'){
  note(420+(3-n)*68,0,.135,.13,-64,.65);note(195,0,.12,.10,-75)
 }else if(type==='dive'){
  let seed=41,low=0,slow=0
  for(let i=0;i<out.length;i++){
   const u=i/out.length
   seed=Math.imul(1664525,seed)+1013904223|0
   low+=(seed/2147483648-low)*(.04+.18*(1-u));slow+=(low-slow)*.022
   out[i]+=(low-slow)*Math.sin(u*Math.PI)*.35
  }
  note(330,0,.96,.141,-292,.1)
  for(let i=0;i<12;i++)note(410+(i*137)%495,i*.076,.103,.044,345,.1)
 }else if(type==='gem'){
  if(n<0){note(310,0,.39,.135,-130);note(205,.145,.38,.124,-72)}
  else{
   const notes=[493.88,622.25,739.99,987.77,1108.73,1479.98,1975.53]
   drum(0,.165);note(246.94,0,.91,.14);note(369.99,.02,.84,.078)
   for(let j=0;j<=n+1;j++)bell(notes[j],j*.083,.162-j*.011,.79)
   if(n>=3){bell(987.77,.68,.102,.61);bell(1479.98,.77,.071,.65)}
  }
 }else if(type==='watch'){bell(740,0,.132);bell(494,.108,.13)}
 else if(type==='answer'){bell(740,0,.17);bell(988,.086,.17);drum(0,.12)}
 else if(type==='lock'){note(265,0,.215,.15,-65);bell(740,.039,.121,.36)}
 else if(type==='game'){note(330,0,.34,.135,84);bell(660,.068,.135)}
 else if(type==='tile'){note([494,554,622,740,830,988,1109,1244][n],0,.138,.123,32,.33)}
 else if(type==='undo')note(344,0,.117,.109,-141)
 else if(type==='miss'){note(277,0,.19,.107,-85);note(201,.074,.173,.085,-33)}
 for(let i=0;i<out.length;i++)out[i]=Math.tanh(out[i]*1.33)*.85*Math.min(1,(out.length-i)/320)
 tideBuffers.set(key,b)
 return b
}
function tideSound(type,n=0,duration=1){
 if(!on||typeof audioCtx==='undefined'||!audioCtx?.createBuffer||audioCtx.state!=='running'||typeof memeAudio!=='undefined'&&memeAudio)return false
 try{
  const cue=tideClip(type,type==='dive'?0:n)
  if(!cue)return false
  const finish=type==='dive'?tideClip('gem',n):null,now=audioCtx.currentTime
  function play(buffer,delay,rate){
   const node=audioCtx.createBufferSource()
   node.buffer=buffer;node.playbackRate.value=rate;node.connect(audioCtx.destination)
   node.onended=()=>{tideVoices.delete(node);node.disconnect()}
   if(tideVoices.size>=8)tideVoices.values().next().value.stop()
   tideVoices.add(node);node.start(now+delay)
  }
  play(cue,0,finish?1/duration:1)
  if(finish)play(finish,duration,1)
  return true
 }catch{return false}
}

// One cue per idle task, shared across games. No new AudioContext on load.
const tideWarmSets=new Set()
function tideWarm(depths){
 if(!audioCtx?.createBuffer||typeof window==='undefined')return
 function queue(name,items){
  if(tideWarmSets.has(name))return
  tideWarmSets.add(name)
  function step(){
   if(!items.length)return
   const build=()=>{
    const [type,n]=items.shift()
    try{tideClip(type,n)}catch{return}
    step()
   }
   if(window.requestIdleCallback)window.requestIdleCallback(build,{timeout:350})
   else setTimeout(build,40)
  }
  step()
 }
 queue('common',[5,4,3,2,1].map(n=>['count',n]).concat([['go',0],['last',3],['last',2],['last',1]]))
 if(depths)queue('ocean',['dive','lock','game','watch','answer','undo','miss'].map(t=>[t,0]).concat(
  [-1,0,1,2,3,4,5].map(n=>['gem',n]),Array.from({length:8},(_,n)=>['tile',n])))
}
