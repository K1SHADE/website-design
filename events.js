// Event window uses Eastern time, independent of the viewer's time zone.
const winterStart=Date.parse('2026-12-25T00:00:00-05:00')
const winterEnd=Date.parse('2027-03-22T00:00:00-04:00')
const winterPhase=()=>sandbox?'live':Date.now()<winterStart?'upcoming':Date.now()<winterEnd?'live':'ended'
const winterStep=()=>state.owned.includes('frost')?4:(state.winterPieces??Math.min(2,state.winter2026||0))
function winterClock(){
 if(sandbox)return 'Test event'
 const seconds=Math.max(0,Math.ceil((winterEnd-Date.now())/1000))
 const pad=n=>String(Math.floor(n)).padStart(2,'0')
 return 'Ends in '+Math.floor(seconds/86400)+'d '+pad(seconds/3600%24)+':'+pad(seconds/60%60)+':'+pad(seconds%60)
}
function puzzle(step){
 // Rotate one interlocking corner around the center of the picture.
 const path='M0 0H100V39C100 48 116 30 116 50S100 52 100 61V100H61C52 100 70 84 50 84S48 100 39 100H0Z'
 const pieces=[0,1,2,3].map(i=>`<path d="${path}" transform="rotate(${90*i} 100 100)" fill="${i<step?'transparent':'#c0d7ef'}" stroke="white" stroke-width="3"/>`).join('')
 return `<svg class="puzzle" viewBox="0 0 200 200" aria-hidden="true"><image href="cache.png" width="180" height="180" x="10" y="10"/>${pieces}</svg>`
}
function winterDrop(){
 if(winterPhase()!=='live'||winterStep()>=4)return ''
 const found=Math.random()<0.5
 if(found)state.winterPieces=winterStep()+1
 const n=winterStep()
 if(n===4){
  state.coins+=75
  state.owned.push('frost')
  updateEventTab()
 }
 const message=n===4?'Puzzle complete! +75 coins and Frost map unlocked':found?'You found a puzzle piece!':'No piece this time. Try another lesson or practice round.'
 return `<button class="drop" onclick="winter()">${puzzle(n)}<span>Winter Rescue · ${n}/4 pieces<strong>${message}</strong></span>›</button>`
}
function winter(){
 const phase=winterPhase(),step=winterStep(),won=step===4
 const status=won?'Completed':phase==='ended'?'Ended':phase==='upcoming'?'Starts Dec 25':winterClock()
 const header=`<div class="winterTitle"><span id="countdown" data-phase="${won?'won':phase}">${status}</span>
  <h2>Winter Rescue</h2><span class="eventDates">${icon('calendar')} Dec 25, 2026 – Mar 21, 2027 · Eastern time</span></div>`
 if(won){
  const equipped=state.equipped.trail==='frost'
  return displayPage('events',header+`<section class="rescuePanel rescued">
   <div class="rescueArt"><img src="cache.png" alt="Cache in the snowy mountains"></div>
   <div class="rescueSummary">
    <h3>All four pieces collected</h3>
    <div class="earnedItem"><span>${coin}</span><strong>75 coins</strong><small>Added to balance</small></div>
    <div class="earnedItem"><span aria-hidden="true">❄</span><strong>Frost map</strong><small>${equipped?'In use':'Unlocked'}</small></div>
    <div class="eventActions">${btn(equipped?'View Frost map':'Equip Frost map','useFrost()',true)}${btn('Open Shop',"shop('trail')")}</div>
   </div>
  </section>`)
 }
 const intro=phase==='ended'?'Event closed':phase==='upcoming'?'How to play':step===3?'One piece left':'Find the missing pieces'
 const detail=phase==='ended'?'Winter Rescue ended on March 21. Your collection is saved.':'Score at least <strong>80%</strong> on a lesson quiz or practice round for a <strong>50% chance</strong> to find a piece.'
 const progress=`<section class="rescuePanel" data-phase="${phase}">
  <div class="puzzleBoard"><div class="puzzlePicture">${puzzle(step)}</div><strong>${step} of 4 pieces</strong>
   <div class="pieceTrack" aria-hidden="true">${[0,1,2,3].map(i=>'<i class="'+(i<step?'found':'')+'"></i>').join('')}</div>
  </div>
  <div class="rescueInfo"><h3>${intro}</h3><p>${detail}</p>
   ${phase!=='ended'?'<div class="eventRule">Replays count. Chapter tests don’t award pieces.</div>':''}
   <div class="eventPrizes"><strong>${phase==='ended'?'Event rewards':'Collect all four to unlock'}</strong><span>${coin}75 coins</span><span><b aria-hidden="true">❄</b> Frost map</span></div>
  `
 let actions=''
 if(phase==='live'){
  const next=pending(), replay=next===undefined||next>=24
  const lesson=replay?course.filter(i=>i<24&&done(i)).at(-1):next
  actions=btn((replay?'Replay':'Start')+' lesson · '+activityName(lesson),'launch('+lesson+')',true)+(completedChapters().length?btn('Start Practice','beginPractice()'):btn('Choose a Lesson','home()'))
 }
 displayPage('events',header+progress+(actions?'<div class="eventActions">'+actions+'</div>':'')+'</div></section>')

}
function useFrost(){
 if(!state.owned.includes('frost'))return
 state.equipped.trail='frost'
 render()
 home()
}
function updateEventTab(){
 const phase=winterPhase()
 const active=phase==='live'&&winterStep()<4
 const button=$('#eventsButton')
 button.classList.toggle('live',active)
 if(!modal.open&&document.body.dataset.page==='events'&&phase!==button.dataset.phase)winter()
 button.dataset.phase=phase
 if(active&&$('#countdown'))$('#countdown').textContent=winterClock()
}
updateEventTab()
setInterval(updateEventTab,1000)
