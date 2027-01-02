// Presentation only. Scores come from the room and clock state from the game's existing timer.
function studioScore(s,r){
 const player=s.players.find(p=>p.name===r.name)
 if(!player||r.name!==me||!Number.isFinite(player.score)||!Number.isFinite(r.points))return ''
 const total=player.score,previous=total-r.points
 const signed=v=>(v>=0?'+':'−')+Math.abs(v)
 const bonus=r.finaleBonus
 const gain=bonus? signed(r.points-bonus)+' × 2':signed(r.points)
 return '<div class="score-sum"><div>Before<b>'+previous+'</b></div><div>'+(bonus?'Double finale':'This game')+'<b>'+gain+'</b></div><div>Total points<b id="newTotal" data-from="'+previous+'">'+total+'</b></div></div>'
}
let studioClockWatcher
function studioPhase(s){
 studioClockWatcher?.disconnect()
 const motion=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const clock=$('clock')
 if(clock&&typeof MutationObserver!=='undefined'){
  let last
  const signal=()=>{
   const txt=clock.textContent.trim(),seconds=/^\d+(\.\d+)?s$/.test(txt)?parseFloat(txt):Infinity
   const level=seconds<=3?'rush':seconds<=5?'soon':txt.length>6?'label':'steady'
   if(level!==clock.dataset.pace)clock.dataset.pace=level
   const tick=Math.ceil(seconds)
   if(motion&&level==='rush'&&tick!==last&&tick>0)clock.animate?.([{scale:'1'},{scale:'1.09',offset:.23},{scale:'1'}],{duration:320})
   last=tick
  }
  studioClockWatcher=new MutationObserver(signal)
  studioClockWatcher.observe(clock,{childList:true,characterData:true,subtree:true});signal()
 }
 const orbit=document.querySelector('.count-orbit')
 if(orbit&&['intro','mini-ready'].includes(s.phase)){
  const duration=s.phase==='intro'?(s.q.introSec||5)*1000:MINI_READY_MS
  const remaining=Math.max(0,duration-(s.elapsed||0))
  orbit.insertAdjacentHTML('beforeend','<svg class="count-sweep" aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="100"/></svg>')
  const ring=orbit.querySelector('circle:last-child')
  if(motion&&remaining)ring.animate?.([{strokeDashoffset:String(100-100*remaining/duration)},{strokeDashoffset:'100'}],{duration:remaining,fill:'forwards'})
 }
 const total=$('newTotal')
 if(total&&motion&&s.phase==='results'&&Number(s.elapsed||0)<1000)rollTotal(total,Number(total.dataset.from),Number(total.textContent))
}
