function paperwork(){
 displayPage('paperwork',`<div class="emptyResources">
  ${draw('paperwork')}<h2>No documents available yet</h2>
  ${btn('Sources &amp; Credits',"location.href='sources.html'")}
  ${btn('Back to Learning Path','home()',true)}
 </div>`)
}
function openGame(c){
 if(!gameUnlocked(c))return showLockedActivity(maps[c].at(-1),'Chapter '+(c+1)+' Game','game')
 history.replaceState({mapStop:track.scrollLeft/pitch},'',location.href)
 history.pushState({fromMap:true},'','#game-'+(c+1))
 route()
}
const destinations = {
 game: ['Game','book'],
 paperwork: ['Paperwork','paperwork',paperwork],
 study: ['Lesson','book'],
 learn: ['Learning Path','book'],
 practice: ['Practice','practice',()=>practice()],
 leaderboard: ['Leaderboard','ranks',()=>ranks.open()],
 events: ['Events','calendar',()=>winter()],
 shop: ['Shop','shop',()=>shop()],
 progress: ['Progress','clockfire',showProgress],
 streak: ['Streak Rewards','clockfire',()=>showStreak()]
}
function displayPage(name,html=''){
 // Keep the live quest timer and weekly streak mounted across page changes.
 const panels=document.querySelectorAll('#destination .progressExtras > section')
 if(panels.length)$('main aside').prepend(...panels)
 closeMenus()
 const leavingStudy=document.body.dataset.page==='study'&&name!=='study'
 if(leavingStudy){
  $('#studyHeader').replaceChildren()
  reading=null
 }
 if(pendingStats&&(leavingStudy||activity?.overview)){
  renderShopUI();renderStats();ranks.summary();pendingStats=false
 }
 const [title,iconName]=destinations[name==='study'&&activity?.overview?'progress':name]
 const activeIcon=name==='study'&&activity?.id===-1?'practice':iconName
 const changed=document.body.dataset.page!==name
 if(changed||modal.open){
  modal.close()
  reading=null
  if(name!=='study'&&name!=='game'&&location.hash.slice(1)!==name && (name!=='learn'||location.hash&&!routes.includes(location.hash.slice(1))))
   history.pushState(null,'','#'+name)
 }
 document.getElementById('flyGame')?.remove()
 document.body.dataset.page=name
 const learning=name==='learn'
 const container=learning?$('#courseSummary'):$('main aside')
 container.insertBefore($('.overview'),learning?container.querySelector('.tools'):null)
 const metrics=learning?$('#courseSummary .tools'):$('main > .tools')
 for(const id of ['#flame','#xp','#wallet'])metrics.insertBefore($(id),learning?null:$('.tools .avatar'))
 document.title=title+' | Cache AI'
 const heading=$('.pageTitle h1')
 heading.textContent=title
 const view=$('#destination')
 view.className=name==='shop'?'store':name==='streak'?'streakPanel':name==='events'?'winter':''
 view.innerHTML=html
 if(!learning&&name!=='study'){
  // Menu lighting follows actual completion, independent of map browsing.
  const next=pending()??course.at(-1)
  document.body.dataset.scene=name==='game'?Number(location.hash[6])-1:maps.findIndex(list=>list.includes(next))
  positionStudyScene()
 }
 for(const button of document.querySelectorAll('nav button')){
  const selected=button.dataset.icon===activeIcon
  button.classList.toggle('selected',selected)
  if(selected)button.setAttribute('aria-current','page')
  else button.removeAttribute('aria-current')
 }
 syncMoreButton()
 if(learning)scenery.showNew()
 if(changed && name!=='study' && !state.still && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const content=learning?$('article'):view
  content.animate?.([{opacity:.45,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:205,easing:'ease-out'})
 }
 if(changed&&name!=='study'){
  window.scrollTo(0,0)
  heading.focus({preventScroll:true})
 }
}
let activity
function setActivity(id,practiceChapter){
 const c=id<0?practiceChapter:maps.findIndex(list=>list.includes(id))
 const level=levelOf(id)
 const slug=id<0?'practice-'+(c+1):'level-'+level
 const label=id<0?'Practice':id>=24?'Chapter Test':'Level '+level
 activity={id,c,slug,label}
}
function studyOverview(slug,title,html){
 const id=pending()??course.at(-1)
 const c=maps.findIndex(list=>list.includes(id))
 activity={id,c,slug,label:'Progress',overview:true}
 studyPage(title,html)
}
function studyPage(title,html){
 const {c,slug,label,overview}=activity
 const body=document.body
 if(body.dataset.page==='learn'&&pitch&&location.hash!=='#'+slug){
  activity.mapStop=track.scrollLeft/pitch
  activity.fromMap=true
 }
 if(location.hash!=='#'+slug){
  if(body.dataset.page==='learn'){
   history.replaceState({mapStop:activity.mapStop},'',location.href)
  }
  history[body.dataset.page==='study'&&!overview&&!['#course-progress','#daily-quests'].includes(location.hash)?'replaceState':'pushState'](activity.fromMap?{fromMap:true}:null,'','#'+slug)
 }
 reading=null
 displayPage('study',html)
 document.title=title+' | Cache AI'
 body.dataset.scene=c
 const header=$('#studyHeader')
 header.innerHTML=slug==='course-progress'
  ? `<div class="studyNav"><button onclick="backToMap()">${icon('down')} Back to Map</button><h1 tabindex="-1"></h1><span id="level">${speaker()}</span></div>`
  : `<div class="studyNav"><button onclick="backToMap()">${icon('down')} Back to Map</button><span id="level">${speaker()}</span></div>
 <div class="studyIntro"><small>${overview?label:'Chapter '+(c+1)+' · '+label}</small><h1 tabindex="-1"></h1></div>`
 header.querySelector('h1').textContent=title
 positionStudyScene()
 window.scrollTo(0,0)
 header.querySelector('h1').focus({preventScroll:true})
}
function positionStudyScene(){
 if(document.body.dataset.page==='learn')return
 const scene=$('.panorama'),art=scene.querySelector('.landscape')
 const c=Number(document.body.dataset.scene)
 art.querySelector('.orbitalSky').removeAttribute('transform')
 const offset=Math.max(0,Math.min(art.offsetWidth-scene.clientWidth,art.offsetWidth*[.193,.51,.84][c]-scene.clientWidth*.76))
 art.style.transform='translate3d('+(-offset)+'px,0,0)'
 scene.style.setProperty('--sunset',c?1:0)
 scene.style.setProperty('--night',c===2?1:0)
}
new ResizeObserver(positionStudyScene).observe($('.panorama'))
function backToMap(){
 if(history.state?.fromMap)return history.back()
 const id=activity.id<0?pending():activity.id
 displayPage('learn')
 if(Number.isFinite(activity.mapStop))track.scrollLeft=activity.mapStop*track.firstElementChild.getBoundingClientRect().width
 else revealLesson(id??course.at(-1))
}
// One game per chapter, opened directly from the map.
const chapterGames=[
 {title:'Cache Climb',file:'cache-climb.html?v=7'},
 {title:'Chameleon’s Flight',file:'chameleons-flight.html?v=5'},
 {title:'Fly Game',file:'chapter-1.html?chapter=3&v=5'}
]
// Finishing a chapter game pays once and checks it off on the map.
const gameReward=25
window.addEventListener('message',event=>{
 const game=document.getElementById('flyGame')
 if(!event.data?.cacheGameWon||!game||event.source!==game.querySelector('iframe').contentWindow)return
 const c=Number(game.dataset.chapter)
 if(state.gameWins?.[c])return
 state.gameWins={...state.gameWins,[c]:true}
 state.coins+=gameReward
 save()
 renderShopUI()
 render(false)
 game.insertAdjacentHTML('beforeend','<p class="gameReward" role="status">Game complete · +'+gameReward+' coins</p>')
})
function showChapterGame(c){
 const {title,file}=chapterGames[c]
 const game=document.createElement('section')
 game.id='flyGame'
 document.title=title+' | Cache AI'
 game.innerHTML=`<a href="#${routes[c]}">← Back to Map</a><iframe title="${title}" allowfullscreen></iframe>`
 const frame=game.querySelector('iframe')
 const src=new URL(file,location.href)
 if(c===1)src.searchParams.set('volume',state.sound?effects.volume():0)
 if(sandbox)src.searchParams.set('temporary','1')
 frame.src=src.href
 game.querySelector('a').onclick=event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  if(history.state?.fromMap)return history.back()
  history.replaceState(null,'','#'+routes[c])
  route()
 }
 if(c===2)game.insertAdjacentHTML('beforeend','<p class="turnHint">Turn your phone sideways for a bigger view</p>')
 game.dataset.chapter=c
 document.body.append(game)
 frame.focus({preventScroll:true})
}
function route(){
 const name=location.hash.slice(1)
 modal.close()
 const gameRoute=/^game-([1-3])$/.exec(name)
 if(gameRoute){
  const chapter=Number(gameRoute[1])-1
  if(!gameUnlocked(chapter)){
   history.replaceState(null,'','#learn')
   return home()
  }
  displayPage('game')
  showChapterGame(chapter)
  return
 }
 if(name==='progress')history.replaceState(history.state,'','#course-progress')
 if(name==='course-progress'||name==='progress')return showProgress()
 if(name==='daily-quests')return showQuests()
 const match=/^(level|practice)-(\d+)$/.exec(name)
 if(match){
  const n=Number(match[2])
  if(match[2]!==String(n))history.replaceState(history.state,'','#'+match[1]+'-'+n)
  if(match[1]==='level'&&course[n-1]!==undefined)return launch(course[n-1])
  if(match[1]==='practice'&&maps[n-1]){
   // Replace locked practice links so Back does not return to them.
   if(!done(24+n-1))history.replaceState(null,'','#practice')
   return beginPractice(n-1)
  }
 }
 if(Object.hasOwn(destinations,name) && !['learn','study','game'].includes(name)){
  const open=destinations[name][2]
  if(open)open()
  else displayPage(name)
  return
 }
 // Replace unknown addresses so Back does not return to them.
 if(name&&name!=='learn'&&!routes.includes(name))history.replaceState(null,'','#learn')
 displayPage('learn')
 if(Number.isFinite(history.state?.mapStop)){track.scrollLeft=history.state.mapStop*track.firstElementChild.getBoundingClientRect().width;return}
 const index=routes.indexOf(name)
 if(index>=0)revealLesson(maps[index][0],true)
 else resumeLevel()
}
setupTrack()
window.addEventListener('hashchange',route)
route()

// Refresh the underlying page after a lesson or a profile edit.
modal.addEventListener('close',()=>{
 if(modal.open)return
 switch(document.body.dataset.page){
  case 'leaderboard': ranks.open(true); break
  case 'streak': showStreak(false); break
  case 'practice': practice(); break
  case 'events': winter(); break
 }
})
