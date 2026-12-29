/* RoomRiot's mobile-first entry experience. Existing room creation/join logic is reused. */
function homeNormalizeCode(value){return String(value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5)}
function homeCodeInput(input){
 const code=homeNormalizeCode(input.value);input.value=code;
 const status=document.getElementById('homeCodeStatus');
 if(status)status.textContent=code.length===5?'Code ready. Tap Join.':'Enter the 5-character code from your host.';
}
function homeJoinAdvance(form){
 const input=form.elements.roomCode,code=homeNormalizeCode(input.value);
 if(code.length!==5){input.reportValidity?.();input.focus();return}
 homeTop();joinForm(code);
}
function homeTop(){window.scrollTo?.(0,0)}
function homeAction(fn){homeTop();fn()}
function homeHow(){document.getElementById('how-to-play')?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
function homePreviewCard(name,kind,copy){
 const i=games.findIndex(g=>g[0].toLowerCase()===name.toLowerCase());if(i<0)return '';
 const pictures={
  chair:'<div class="rr-card-art rr-chair-art">'+photoArt('🪑',{prop:true,hide:true})+photoArt('🪑',{prop:true,hide:true})+photoArt('🪑',{prop:true,hide:true})+'</div>',
  face:'<div class="rr-card-art rr-face-art">'+pairedPortrait(0)+pairedPortrait(1)+'</div>',
  count:'<div class="rr-card-art rr-count-art">'+Array.from({length:6},(_,n)=>photoArt(n===2?'🍒':'🍓',{hide:true})).join('')+'</div>',
  median:'<div class="rr-card-art rr-median-art"><span>12</span><span>16</span><span>20</span></div>'
 };
 return '<button class="rr-game-card rr-game-'+kind+'" onclick="openGameGuide('+i+',\'library\')" aria-label="Learn to play '+safeText(games[i][0])+'">'+pictures[kind]+'<div class=rr-game-copy><strong>'+safeText(games[i][0])+'</strong><span>'+copy+'</span><b>How to play <span aria-hidden=true>↗</span></b></div></button>'
}
function roomHomeMarkup(){
 const saved=resumeButton();
 return `<div class="rr-home">
 <section class="rr-hero" aria-labelledby="rr-home-title">
  <div class="rr-hero-content">
   <div class="rr-hero-kicker"><span></span> LIVE MULTIPLAYER · 2–20 PLAYERS</div>
   <h1 id="rr-home-title">The party<br>starts <em>here.</em></h1>
   <p class="rr-hero-copy">One room. ${arcade.length} games. Endless laughs.<br class="rr-desktop-break"> Get your friends or family together and turn every phone into a game controller.</p>
   <div class="rr-entry">
    <button class="rr-create" onclick="homeAction(()=>setup('mix'))"><span><strong>Create a room</strong><small>Host a game night</small></span><b aria-hidden=true>→</b></button>
    <div class="rr-join-card">
     <label for="rr-home-code">Joining friends?</label>
     <form class="rr-code-form" onsubmit="event.preventDefault();homeJoinAdvance(this)">
      <input id="rr-home-code" name="roomCode" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="homeCodeStatus" aria-label="5-character room code" pattern="[A-Za-z0-9]{5}" minlength="5" maxlength="5" placeholder="ROOM CODE" required oninput="homeCodeInput(this)">
      <button type="submit" class="rr-join-button">Join room <span aria-hidden="true">↗</span></button>
     </form>
     <small id="homeCodeStatus" aria-live="polite">Enter the 5-character code from your host.</small>
    </div>
   </div>
   <button class="rr-text-action" onclick="homeHow()">New to RoomRiot? See how to play <span aria-hidden=true>↓</span></button>
   ${saved?'<div class="rr-resume">'+saved+'</div>':''}
  </div>
  <div class="rr-hero-image">
   <img src="riot-assets/hero-v16.webp" width="1080" height="720" alt="Friends laughing and competing in a party game on their phones" loading="eager" fetchpriority="high">
   <div class="rr-image-caption"><span class="rr-image-line"></span><span>Same room or miles apart.<br><strong>Everyone's in.</strong></span></div>
   <div class="rr-photo-tag"><span></span> GAME NIGHT</div>
  </div>
 </section>
 <section class="rr-how" id="how-to-play" tabindex="-1">
   <div class="rr-section-title"><h2>Game night in 3 steps.</h2><span>No app download needed.</span></div>
   <div class="rr-steps">
    <article><span class="rr-step-num">01</span><div><h3>Create a room</h3><p>Pick your games, rounds and difficulty. You can host and play too.</p></div></article>
    <article><span class="rr-step-num">02</span><div><h3>Invite your people</h3><p>Send the room code or QR link. Everyone joins on their own phone.</p></div></article>
    <article><span class="rr-step-num">03</span><div><h3>Play. Laugh. Repeat.</h3><p>Read the quick rules, compete for points and crown the party champion.</p></div></article>
   </div>
 </section>
 <section class="rr-explore">
  <div class="rr-section-title"><div><h2>Find your favourite.</h2><p>Fast reactions, tricky challenges and hilarious moments.</p></div><button class="rr-outline" onclick="homeAction(gameLibrary)">All ${arcade.length} games <span aria-hidden=true>↗</span></button></div>
  <div class="rr-game-grid">${homePreviewCard('Musical Chairs','chair','Grab a chair before your rivals.')}${homePreviewCard('Double Trouble','face','Spot two photos of the same person.')}${homePreviewCard('Flash count','count','Count fast before the pictures vanish.')}${homePreviewCard('Room Median','median','Get closest to the room’s middle estimate.')}</div>
 </section>
 <section class="rr-vibes"><div class="rr-section-title"><div><h2>Choose your crowd.</h2><p>Ready-made lineups for whatever kind of night it is.</p></div></div>
   <div class="rr-mode-grid">${RIOT_MODES.map((m,i)=>'<button class="rr-mode" style="--rr-mode:'+['#ff9bcb','#a4eae0','#d1aeff','#ffba8c','#bfc7ff','#e8ff80'][i]+'" onclick="homeAction(()=>choosePartyMode(\''+m.id+'\'))"><span class=rr-mode-icon>'+gameArtText(m.emoji)+'</span><span><strong>'+m.name+'</strong><small>'+m.desc+'</small></span><b aria-hidden=true>↗</b></button>').join('')}</div>
 </section>
 <section class="rr-more"><div class="rr-section-title"><h2>More ways to play.</h2></div>
  <div class="rr-more-grid">
   <button onclick="homeAction(()=>setup('rare'))"><strong>Rare Dare</strong><small>Pick the answer nobody else chooses · 3+ players</small><b aria-hidden=true>↗</b></button>
   <button onclick="homeAction(()=>{setup('mix');partyChoosePack('party')})"><strong>Party Laughs</strong><small>Comedy-first games and playful votes</small><b aria-hidden=true>↗</b></button>
   <button onclick="homeAction(practice)"><strong>Solo practice</strong><small>Learn the games before the party</small><b aria-hidden=true>↗</b></button>
   <button onclick="homeAction(memePreviewPage)"><strong>Meme moments</strong><small>Preview the party reactions</small><b aria-hidden=true>↗</b></button>
   <button onclick="homeAction(partyHistory)"><strong>Party history</strong><small>Relive your previous scores</small><b aria-hidden=true>↗</b></button>
  </div>
 </section>
 </div>`;
}
function roomJoinMarkup(c=''){
 const code=homeNormalizeCode(c);
 return `<section class="rr-join-screen"><form class="rr-player-form" onsubmit="event.preventDefault();join()">
 <button type="button" class="rr-text-action rr-back" onclick="landing()">← Back to RoomRiot</button>
 <h1>You're in the<br><em>right place.</em></h1>
 <p>Enter your room code and pick a name your friends will recognise.</p>
 <label for="room">Room code</label><input id="room" name="room" aria-label="Room code" required minlength="5" maxlength="5" pattern="[A-Za-z0-9]{5}" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase" oninput="this.value=homeNormalizeCode(this.value)" value="${code.length===5?code:''}" placeholder="ROOM CODE">
 <label for="nick">Your nickname</label><input id="nick" name="nick" placeholder="e.g. Yash" required maxlength="14" autocomplete="nickname">
 <button class="rr-create" type="submit"><strong>Join the party</strong><b aria-hidden=true>→</b></button>
 <small>You'll enter the lobby once connected.</small>
 </form></section>`
}
