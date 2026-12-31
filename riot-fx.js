/* Original sound effects reel + individual timbral/pitch profiles.
   Samples are short dry effects, not a continuous soundtrack. */
let riotFxBuffer=null,riotFxPromise=null,riotLaunchBuffer=null,riotLaunchPromise=null,riotFxNodes=new Set(),lastRiotFx={}
const RIOT_FX_BANK={count:[0,0.8],go:[2,1.1],coin:[4,.85],miss:[6,.8],lock:[8,.8],drum:[10,1.6],win:[12,1.65],comedy:[14,.85],buzzer:[16,.95],memory:[18,1.05],desi:[20,1.05]}
const RIOT_GAME_PROFILES=[
 ['coin',1.24,920],['memory',1.27,720],['coin',1.06,820],['buzzer',1.28,580],['memory',1.10,650],['memory',.82,480],['lock',.86,490],['coin',.86,710],['memory',1.34,880],['count',.86,430],['comedy',.9,560],['comedy',1.12,610],['desi',1.12,660],['desi',.92,480],['desi',1.28,760],['desi',.8,410],['comedy',1.25,690],['coin',1.36,1100],['coin',.95,950],['buzzer',.93,510],['lock',1.32,820],['memory',.95,590],['comedy',.8,420],['lock',.78,520],['go',1.08,750],['memory',.72,350],['memory',.90,610],['coin',1.17,990],['drum',1.23,630],['lock',1.03,730],['memory',1.25,800],['buzzer',1.04,870],['memory',1.1,880],['memory',.76,560],['coin',1.29,770],['lock',.95,660],['comedy',1.05,850],['buzzer',.83,740],['desi',1.02,930],['comedy',.88,520],['drum',1.08,700],['memory',.89,490],['coin',.94,690],['comedy',1.18,760],['comedy',1.25,720],['memory',1.05,640],['lock',1.17,610],['memory',.81,520],['coin',1.15,760],['lock',.95,550],['buzzer',1.36,900],['chime1',1.1,760]
]
function prepareRiotFx(){if(typeof tideWarm==="function")tideWarm(state?.q?.i===52);if(audioCtx&&!riotLaunchBuffer&&!riotLaunchPromise)riotLaunchPromise=fetch('riot-assets/arcade-chimes-v20.mp3').then(r=>{if(!r.ok)throw Error('Launch cue unavailable');return r.arrayBuffer()}).then(b=>audioCtx.decodeAudioData(b)).then(b=>riotLaunchBuffer=b).catch(()=>null);if(!audioCtx||riotFxBuffer||riotFxPromise)return riotFxPromise;riotFxPromise=fetch('riot-assets/show-fx.mp3?v=7').then(r=>{if(!r.ok)throw Error('FX unavailable');return r.arrayBuffer()}).then(b=>audioCtx.decodeAudioData(b)).then(b=>{riotFxBuffer=b;return b}).catch(()=>null);return riotFxPromise}
function fxTone(f=540,to=340,len=.12,amp=.1,type='triangle',delay=0){if(!on||!audioCtx)return;try{let t=audioCtx.currentTime+delay,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(audioCtx.destination);o.onended=()=>{o.disconnect?.();g.disconnect?.()};o.start(t);o.stop(t+len+.025)}catch{}}
const RIOT_LAUNCH_BANK={chime1:[.278,.42],chime2:[1.38,.42],chime3:[2.48,.42],launch:[3.47,1.53]}
function fxSample(name,rate=1,volume=.34,maxSeconds=Infinity){let fresh=RIOT_LAUNCH_BANK[name],buf=fresh?riotLaunchBuffer:riotFxBuffer,seg=fresh||RIOT_FX_BANK[name];if(!buf||!seg||audioCtx.state!=='running')return false;try{let a=audioCtx.createBufferSource(),g=audioCtx.createGain(),t=audioCtx.currentTime,d=Math.min(seg[1],buf.duration-seg[0],maxSeconds*rate);if(d<=0)return false;while(riotFxNodes.size>=8){const oldest=riotFxNodes.values().next().value;riotFxNodes.delete(oldest);try{oldest.stop()}catch{}}a.buffer=buf;a.playbackRate.value=rate;g.gain.setValueAtTime(volume,t);g.gain.setValueAtTime(volume,t+Math.max(.01,d/rate-.045));g.gain.linearRampToValueAtTime(0,t+d/rate);a.connect(g).connect(audioCtx.destination);a.start(t,seg[0],d);riotFxNodes.add(a);a.onended=()=>{riotFxNodes.delete(a);a.disconnect?.();g.disconnect?.()};return true}catch{return false}}
function stopRiotFx(){if(typeof tideStop==="function")tideStop();for(let a of riotFxNodes){try{a.stop()}catch{}}riotFxNodes.clear()}
function riotFx(type,arg=0){
 if(!on)return;if(typeof memeAudio!=='undefined'&&memeAudio&&!['go','count','buzzer','tap','miss','watch','answer'].includes(type))return;try{audioCtx??=new AudioContext();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});prepareRiotFx()}catch{return}
 let now=Date.now();if(['tap','miss','lock'].includes(type)&&now-(lastRiotFx[type]||0)<55)return;lastRiotFx[type]=now
 let game=Number(state?.q?.i??0),profile=RIOT_GAME_PROFILES[game]||RIOT_GAME_PROFILES[0],name=type,rate=1,volume=.36
 if(type==='count'||type==='last'){
  const soft=type==='last',n=Math.max(1,Math.min(soft?3:5,Math.round(Number(arg)||1)))
  if(typeof tideSound==='function'&&tideSound(type,n)){if(!soft&&n===1)navigator.vibrate?.(20);return}
  const tone=Math.max(1,4-n),pitch=soft?.82:[1,1,1,.89,.75][n-1]
  if(!fxSample('chime'+tone,pitch,soft?.34:.58,soft?.28:.44))fxTone([0,530,590,660][tone]*pitch,420*pitch,.16,soft?.04:.08,'sine')
  if(!soft&&n===1)navigator.vibrate?.(20)
  return
 }
 if(type==='go'){
  if(typeof tideSound==='function'&&tideSound('go')){navigator.vibrate?.(32);return}
  if(!fxSample('launch',1.1,.62,1.32)){fxTone(660,660,.18,.08,'sine');fxTone(990,990,.24,.07,'sine',.07)}
  navigator.vibrate?.(32);return
 }

 if(game===52&&['game','lock','watch','answer','miss'].includes(type)&&typeof tideSound==='function'&&tideSound(type)){if(type==='answer')navigator.vibrate?.(20);return}
 if(type==='game'){let p=RIOT_GAME_PROFILES[Number(arg)]||profile;fxSample(p[0],p[1],.32);fxTone(p[2],p[2]*.62,.13,.09,'triangle');return}
 if(type==='tap'){name=profile[0];rate=Math.min(1.7,profile[1]+Math.min(10,arg)*.025);volume=.13;fxTone(profile[2]+arg*13,profile[2]*.65,.065,.06,'sine');fxSample(name,rate,volume,.16);return}
 if(type==='watch'){name='memory';rate=.86;volume=.26;fxTone(380,240,.14,.07,'sine')}
 if(type==='answer'){name='coin';rate=1.16;volume=.43;fxTone(510,960,.16,.10,'sine');navigator.vibrate?.(20)}
 if(type==='reveal'){name='lock';rate=.88;volume=.38}
 if(type==='ready'){name='coin';rate=1.16}
 if(type==='win'){rate=1;volume=.52}
 if(type==='drum'){volume=.45}
 if(!fxSample(name,rate,volume)){
  if(type==='miss')fxTone(220,80,.26,.12,'triangle')
  else if(type==='win'){fxTone(480,700,.22,.12);fxTone(780,1040,.25,.12,'triangle',.16)}
  else if(type==='drum'){for(let i=0;i<9;i++)fxTone(140+i*12,75,.035,.1,'triangle',i*.09)}
  else if(type==='buzzer')fxTone(190,145,.25,.13,'square')
  else fxTone(profile[2],profile[2]*1.35,.14,.11,'triangle')
 }
 if(['go','win','lock','buzzer'].includes(type))navigator.vibrate?.(type==='go'?35:15)
}
