// All chapters share a single scroll position and one set of controls.
const track=$('article .map')
// Vary the length and height of the rolling sections without breaking the row.
const curve=$('#lessonRoute'),routeBed=$('#routeBed')
const waypoints=$('.courseCurve .waypoints')
let pitch=0,amplitude=0,baseline=0,edge=0,arrowCenter=0
// Positions are measured in stops. Off-center turning
// points keep short climbs and longer descents smooth as the track scrolls.
const terrainKnots=[
 [0,-.15],[1.18,.91],[2.78,-.64],[4.3,.52],[5.11,.26],[5.9,.65],
 [7.12,-.38],[8,.22],[9.32,-.66],[10,.04],[11.23,.82],[12.61,-.46],
 [13.42,-.21],[14.7,-.62],[15.86,.94],[17,-.16],[18.23,.6],[19.8,-.52],
 [21.02,.76],[22.12,-.46],[23.1,.23],[24.02,-.56],[25.26,.84],[26,-.12], [27,-.54], [28,.54], [29,0]
]
function elevation(position){
 const i=terrainKnots.findIndex(([x])=>x>=position)
 if(i<=0)return amplitude*terrainKnots[i===0?0:terrainKnots.length-1][1]
 const [left,from]=terrainKnots[i-1], [right,to]=terrainKnots[i]
 const t=(position-left)/(right-left)
 return amplitude*(from+(to-from)*t*t*(3-2*t))
}
function layoutCourse(){
 if(!track.clientWidth)return
 pitch=track.firstElementChild.getBoundingClientRect().width
 const holder=track.parentElement
 const arrow=holder.querySelector('.previous')
 baseline=arrow.offsetTop+arrow.offsetHeight/2
 arrowCenter=arrow.offsetLeft+arrow.offsetWidth/2
 edge=track.offsetLeft
 amplitude=curve.ownerSVGElement.clientHeight
 const margin=arrowCenter+arrow.offsetWidth/2+12
 const windowRect=$('#routeWindow rect')
 windowRect.setAttribute('x',margin)
 windowRect.setAttribute('width',Math.max(0,holder.clientWidth-2*margin))
 // Use the same terrain samples as the lesson stops, halfway between each pair.
 waypoints.innerHTML=Array.from({length:track.childElementCount-1},(_,i)=>
  `<use href="#trailMark" x="${edge+(i+1)*pitch}" y="${baseline+elevation(i+.5)}"/>`
 ).join('')
 Array.from(track.children).forEach((stop,i)=>stop.style.setProperty('--elevation',elevation(i)+'px'))
 drawCourse()
}
function drawCourse(){
 if(!pitch)return
 const width=track.parentElement.clientWidth
 waypoints.setAttribute('transform','translate('+(-track.scrollLeft)+' 0)')
 const phase=track.scrollLeft/pitch-.5
 // Sample the same smooth curve as the stops, easing into the fixed arrow centers.
 let d='M0 '+baseline
 for(let x=4;x<width;x+=4){
  const distance=Math.min(x,width-x)-arrowCenter
  const t=Math.max(0,Math.min(1,distance/(edge-arrowCenter+pitch*.45)))
  const stop=Math.max(0,Math.min(track.childElementCount-1,phase+(x-edge)/pitch))
  const y=baseline+elevation(stop)*t*t*(3-2*t)
  d+='L'+x+' '+y.toFixed(2)
 }
 d+='L'+width+' '+baseline
 curve.setAttribute('d',d)
 routeBed.setAttribute('d',d)
}
// Scatter once so resizing and scrolling never reshuffle the sky.
function createNightField(){
 const random=Math.random
 const groups=[[.18,.38],[.62,.25],[.84,.53]]
 const points=Array.from({length:230},(_,n)=>{
  let x=random(),y=random()
  if(n%3===0){
   const [cx,cy]=groups[Math.floor(random()*groups.length)]
   x=cx+(random()+random()-1)*.17
   y=cy+(random()+random()-1)*.24
  }
  const light=random()**3
  const radius=.45+light*1.15
  const color=['#fff8d9','#c5dfff','#fff','#e2d6ff'][n%4]
  const style=light>.47?`style="--pulse:${(3+random()*5).toFixed(2)}s;--phase:-${(random()*8).toFixed(2)}s"`:''
  return `<circle cx="${(x*100).toFixed(2)}%" cy="${(y*100).toFixed(2)}%" r="${radius.toFixed(2)}" fill="${color}" fill-opacity="${(.35+.65*light).toFixed(2)}" ${style}/>`
 }).join('')
 $('.panorama .finish').innerHTML=`<div class="nightField"><svg width="100%" height="100%">${points}</svg><i class="meteor"></i><i class="meteor"></i></div>`
}
function setupTrack(){
 createNightField()
 const horizon=$('.panorama')
 const landscape=horizon.querySelector('.landscape')
 let frames=[],anchor=0,trackWidth=0,lastLeft=0
 function fitLandscape(){
  const w=horizon.clientWidth
  if(!w||!track.clientWidth){trackWidth=0;return}
  // The browser may clamp scrollLeft before the resize callback runs. Use
  // the last visible stop instead, except when returning from another page.
  const clamped=Math.min(lastLeft,track.scrollWidth-track.clientWidth)
  const preserve=trackWidth && trackWidth!==track.clientWidth && Math.abs(track.scrollLeft-clamped)<1
  trackWidth=track.clientWidth
  layoutCourse()
  const width=landscape.offsetWidth
  // A wide SVG viewport crops the sky. Fit the orbit above the telescope
  // while keeping the station, stars and moon in the same proportions.
  const skyTop=Math.max(0,300-900*landscape.clientHeight/width)
  const skyScale=Math.min(1,Math.max(.25,(200-skyTop)/118))
  landscape.querySelector('.orbitalSky').setAttribute('transform',
   'translate(1500 200) scale('+skyScale+') translate(-1500 -200)')
  // Place the telescope, city and observatory within the viewport on chapter jumps.
  const frame=(location,position)=>Math.max(0,Math.min(width-w,location*width-position*w))
  const end=frame(.84,.30)
  // Keep the dish and sunrise together on narrow portrait displays.
  const dish=Math.max(.31,Math.min(.53,.94-.10*width/w))
  frames=[
   [0,frame(.193,dish)],
   [track.querySelector('[data-chapter="1"]').offsetLeft,frame(.51,.55)],
   [track.querySelector('[data-chapter="2"]').offsetLeft,Math.min(frame(.84,.66),end-w*.12)],
   [track.scrollWidth-track.clientWidth,end]
  ]
  // Preserve the visible lesson when a resize changes the number of stops.
  if(preserve)track.scrollLeft=anchor===Infinity ? track.scrollWidth : anchor*pitch
  sync()
 }
 const prev=$('.previous'), next=$('.following')
 const slider=$('.pathSlider')
 let sliding=false
 function sync(){
  if(track.clientWidth!==trackWidth||!trackWidth||!frames.length)return
  prev.disabled=track.scrollLeft<1
  const max=Math.max(1,track.scrollWidth-track.clientWidth)
  next.disabled=track.scrollLeft>=max-1
  const x=Math.max(0,Math.min(max,track.scrollLeft))
  lastLeft=x
  // The handle is sized like a scrollbar: its width shows how much is in view.
  slider.max=Math.round(max)
  slider.style.setProperty('--handle',Math.max(56,slider.clientWidth*track.clientWidth/track.scrollWidth)+'px')
  if(!sliding)slider.value=Math.round(x)
  anchor=next.disabled?Infinity:x/pitch
  const i=frames.findIndex(([left],index)=>index>0&&left>=x)
  const [from,a]=frames[i-1], [to,b]=frames[i]
  const offset=a+(b-a)*(x-from)/(to-from)
  // Follow the chapter anchors so the lighting reverses with the scroll.
  const smooth=t=>t*t*(3-2*t)
  const sunset=smooth(Math.min(1,x/frames[1][0]))
  const night=smooth(Math.max(0,Math.min(1,(x-frames[1][0])/(frames[2][0]-frames[1][0]))))
  horizon.style.setProperty('--sunset',sunset.toFixed(3))
  horizon.style.setProperty('--night',night.toFixed(3))
  document.body.classList.toggle('afterDark',night>.45)
  horizon.style.setProperty('--ground-x',(-offset*.55).toFixed(2)+'px')
  landscape.style.transform='translate3d('+(-offset)+'px,0,0)'
  drawCourse()
  updateSection()
  slider.setAttribute('aria-valuetext','Chapter '+(Number(track.dataset.active||0)+1)+', '+Math.round(x/max*100)+'%')
 }
 // Pause touch snapping during a drag so the row follows the handle exactly.
 function endSlide(){
  if(!sliding)return
  sliding=false
  track.style.scrollSnapType=''
  sync()
 }
 slider.addEventListener('pointerdown',()=>{sliding=true;track.style.scrollSnapType='none'})
 for(const type of ['pointerup','pointercancel','change','blur'])slider.addEventListener(type,endSlide)
 slider.addEventListener('input',()=>track.scrollTo({left:Number(slider.value),behavior:'instant'}))
 slider.addEventListener('keydown',e=>{
  const direction={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key]
  if(!direction)return
  e.preventDefault()
  track.scrollTo({left:(Math.round(track.scrollLeft/pitch)+direction)*pitch,behavior:'instant'})
 })
 for(const [button,direction] of [[prev,-1],[next,1]]){
  button.innerHTML=icon('down')
  button.onclick=()=>{
   const step=track.firstElementChild.getBoundingClientRect().width
   const count=Math.max(1,Math.round(track.clientWidth/step)-1)
   const animate=document.body.dataset.motion!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches
   const target=Math.round(track.scrollLeft/step)+direction*count
   track.scrollTo({left:target*step,behavior:animate?'smooth':'instant'})
  }
 }
 // Keep native touch and trackpad panning. Translate vertical mouse-wheel
 // ticks only while the row can move in that direction.
 $('main').addEventListener('wheel',e=>{
  if(document.body.dataset.page!=='learn'||modal.open||e.target.closest('[popover]'))return
  if(document.documentElement.scrollHeight>window.innerHeight+1&&!track.contains(e.target))return
  if(e.ctrlKey||e.shiftKey||e.deltaX||!e.deltaY)return
  const end=track.scrollWidth-track.clientWidth
  if(e.deltaY<0?track.scrollLeft<=0:track.scrollLeft>=end-1)return
  e.preventDefault()
  track.scrollLeft+=e.deltaY*[1,32,track.clientWidth][e.deltaMode]
 },{passive:false})
 track.addEventListener('scroll',sync,{passive:true})
 const resize=new ResizeObserver(fitLandscape)
 resize.observe(track)
 resize.observe(horizon)
 resize.observe(landscape)
 fitLandscape()
}
function gameUnlocked(c){
 // The game sits immediately before the chapter test.
 return course.slice(0,course.indexOf(maps[c].at(-1))).every(done)
}
function gameStop(c){
 const locked=!gameUnlocked(c),won=!locked&&state.gameWins?.[c]
 return `<div class="stop" data-chapter="${c}">
  <button class="node gameNode${locked?' locked':''}" aria-label="${locked?'Locked · ':won?'Completed · ':''}Chapter ${c+1} Game" onclick="openGame(${c})">
   <span class="disc">${locked?draw('lock'):`<svg aria-hidden="true" viewBox="0 0 48 48">
    <path fill="currentColor" d="M15 10h18q7 0 9 10l3 13c1 7-5 10-10 5l-6-6H19l-6 6c-5 5-11 2-10-5l3-13q2-10 9-10Z"/>
    <path d="M11 22h10m-5-5v10" stroke="white" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="30" cy="24" r="2.4" fill="white"/><circle cx="36" cy="19" r="2.4" fill="white"/>
   </svg>`}</span>
   <span class="caption"><small>Chapter ${c+1}</small>${won?'Game ✓':'Game'}</span>
  </button>
 </div>`
}
function chapterNodes(list,c,next){
 const nodes=list.map(id=>{
   const mode=done(id)?'done':next===id?'current':'locked'
   const symbol=done(id)?icon('check'):mode==='current'?draw('star'):draw('lock')
   const meta=id>=24?'Chapter '+(c+1):'Level '+levelOf(id)
   const title=id>=24?'Chapter Test':lessons[id]
   const tag=mode==='current'?'<b class="startTag">'+(best(id)>0?'Retry':'Start')+'</b>':''
   const button=`<button class="node ${mode}" ${mode==='current'?'aria-current="step"':''} ${mode==='locked'?'tabindex="-1"':''} aria-label="${mode==='locked'?'Locked':mode==='done'?'Review':'Start'} · ${meta} · ${title}" id="activity-${id}" onclick="launch(${id})">${tag}<span class="disc">${symbol}</span><span class="caption"><small>${id>=24?art('cup'):''}${meta}</small>${title}</span></button>`
  const accent=done(id)
   ? '<div class="landmark" id="landmark-'+levelOf(id)+'">'+scenery.draw(levelOf(id))+'</div>' : ''
  return (id===list.at(-1)?gameStop(c):'')+'<div class="stop" data-chapter="'+c+'">'+accent+button+'</div>'
 }).join('')
 return nodes
}
const chapterList=$('#roads')
const chapterButton=$('.chapterPicker')
const lessonFinder=$('#lessonFinder')
function alignDropdown(list){
 const box=$('[popovertarget="'+list.id+'"]').getBoundingClientRect()
 const width=Math.min(314,document.documentElement.clientWidth-24)
 const left=Math.max(12,Math.min(box.left,document.documentElement.clientWidth-width-12))
 list.style.left=left+'px'
 list.style.top=box.bottom+10+'px'
 list.style.transformOrigin=(box.left+box.width/2-left)+'px top'
}
chapterList.addEventListener('beforetoggle',event=>{
 if(event.newState!=='open')return
 alignDropdown(chapterList)
 chapterList.innerHTML=chapters.map((title,c)=>`<a href="#${routes[c]}">
  ${art(['brain','bot','target'][c])}<span>${c+1}. ${title}<small>${progressText(c)}</small></span>
 </a>`).join('')
 updateSection()
})
chapterList.addEventListener('click',event=>{
 const link=event.target.closest('a')
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey)return
 event.preventDefault()
 chapterList.hidePopover()
 chapterButton.focus({preventScroll:true})
 go([...chapterList.children].indexOf(link))
})
lessonFinder.addEventListener('beforetoggle',event=>{
 if(event.newState==='open'){
  alignDropdown(lessonFinder)
  searchLessons()
 }
})
function alignOpenDropdown(){
 const open=$('.pathActions :popover-open')
 if(open)alignDropdown(open)
}
window.addEventListener('resize',alignOpenDropdown)
window.addEventListener('scroll',alignOpenDropdown,{passive:true})
window.addEventListener('hashchange',()=>$('.pathActions :popover-open')?.hidePopover())
function updateClock(){
 const now=new Date(), minutes=1440-now.getHours()*60-now.getMinutes()
 $('#timeLeft').textContent=Math.floor(minutes/60)+'h '+minutes%60+'m'
}
function showQuests(){
 studyOverview('daily-quests','Daily Quests','<p>Earn coins automatically as you learn. Quests reset at midnight.</p>'+daily().map(([id,title,v,goal,color,amount])=>`<div class="reward questDetail">${art(id)}<div>${title}<small>${Math.min(v,goal)} / ${goal} · ${amount} coins ${state.claimed.includes(id)?'earned':''}</small>${bar(v,goal,color)}</div></div>`).join('')+btn('Go to Lesson','launch('+(pending()??0)+')',true))
}
function renderStats(){
 const s=state.streakInfo
 $('.week h2').textContent=streakText(s.count)+'-day streak'
 $('#flame').innerHTML=draw('clockfire')+streakText(s.count)
 $('#xp').innerHTML=draw('zap')+(state.total||0)+' XP'
 const today=dateNumber(day()),monday=today-(new Date().getDay()+6)%7
 const strip=Array.from('MTWTFSS',(label,i)=>{
  const d=monday+i,date=dateString(d),played=state.days.includes(date),ice=s.protected.includes(date)
  return `<span class="${d===today?'today ':''}${played?'played':''}" aria-label="${date} ${played?'completed':ice?'protected':'no lessons passed'}">${label}<i>${played?icon('check'):ice?'❄':''}</i></span>`
 }).join('')
 $('#stats').innerHTML=`<div class="weekline">${strip}</div><div class="message">${draw('clockfire')}<span>${s.last===today?'You’ve earned your streak today!':s.count?'Pass a lesson to keep your streak!':'Pass a lesson to start your streak!'}</span></div>`
 const count=course.filter(done).length
 $('.overview').innerHTML=`<span class="ring" style="--complete:${count/course.length*100}%">${Math.round(count/course.length*100)}%</span>
 <span><strong>Course Progress</strong><small>${count} of ${course.length} levels complete</small></span>${icon('down')}`
 updateClock()
}
setInterval(updateClock,15000)
