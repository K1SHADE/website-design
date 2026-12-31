function paperwork(){
 displayPage('paperwork','<div aria-hidden="true"></div>'.repeat(4))
}
function openGame(c){
 if(!gameUnlocked(c))return showLockedActivity(maps[c].at(-1),'Chapter '+(c+1)+' Game','game')
 history.replaceState({mapStop:track.scrollLeft/pitch},'',location.href)
 location.hash='game-'+(c+1)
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
 progress: ['Course Progress','clockfire',showProgress],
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
  if(pendingStats){renderShopUI();renderStats();ranks.summary();pendingStats=false}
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
 const label=id<0?'Practice':'Level '+level
 activity={id,c,slug,label}
}
function studyOverview(slug,title,html){
 const id=pending()??course.at(-1)
 const c=maps.findIndex(list=>list.includes(id))
 activity={id,c,slug,label:'Learning Path',overview:true}
 studyPage(title,html)
}
function studyPage(title,html){
 const {c,slug,label,overview}=activity
 const body=document.body
 if(body.dataset.page==='learn'&&pitch&&location.hash!=='#'+slug)activity.mapStop=track.scrollLeft/pitch
 if(location.hash!=='#'+slug){
  if(body.dataset.page==='learn'){
   history.replaceState({mapStop:activity.mapStop},'',location.href)
  }
  history[body.dataset.page==='study'&&!overview&&location.hash!=='#course-progress'?'replaceState':'pushState'](null,'','#'+slug)
 }
 reading=null
 displayPage('study',html)
 document.title=title+' | Cache AI'
 body.dataset.scene=c
 const header=$('#studyHeader')
 header.innerHTML=slug==='course-progress'
  ? `<div class="studyNav"><h1 tabindex="-1"></h1><span id="level">${speaker()}</span></div>`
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
 const id=activity.id<0?pending():activity.id
 displayPage('learn')
 if(Number.isFinite(activity.mapStop))track.scrollLeft=activity.mapStop*track.firstElementChild.getBoundingClientRect().width
 else revealLesson(id??course.at(-1))
}
const chapterGames=[
 {route:'game-1-fly',title:'Fly Game',file:'chapter-1.html',hint:'Catch the fly with the right answer.'},
 {route:'game-1-flight',title:'Chameleon’s Flight',file:'chameleons-flight.html',hint:'Fly through gaps and answer questions.'}
]
function showChapterGames(selected){
 const game=document.createElement('section')
 game.id='flyGame'
 document.title=(selected?.title||'Chapter 1 Games')+' | Cache AI'
 game.innerHTML=selected
  ? `<a href="#game-1">← Back to games</a><iframe title="${selected.title}" src="${selected.file}" allowfullscreen></iframe>`
  : `<a href="#learn">← Back to map</a>
    <div class="gamePicker"><small>Chapter 1</small><h1>Choose a game</h1>
    ${chapterGames.map((item,i)=>`<a href="#${item.route}">
     ${i?'<img src="cache.png" alt="">':`<svg viewBox="0 0 96 76" aria-hidden="true"><g fill="#70d8eb"><ellipse cx="25" cy="38" rx="24" ry="15"/><ellipse cx="71" cy="38" rx="24" ry="15"/></g><ellipse cx="48" cy="48" rx="19" ry="24" fill="#4931ab"/><circle cx="48" cy="32" r="25" fill="#7454df"/><g fill="white"><circle cx="38" cy="31" r="10"/><circle cx="58" cy="31" r="10"/></g><circle cx="40" cy="32" r="5"/><circle cx="56" cy="32" r="5"/></svg>`}
     <span>${item.title}<small>${item.hint}</small></span><b aria-hidden="true">›</b></a>`).join('')}
    </div>`
 document.body.append(game)
 game.querySelector(selected?'iframe':'.gamePicker a').focus({preventScroll:true})
}
function route(){
 const name=location.hash.slice(1)
 modal.close()
 const gameRoute=/^game-([1-3])$/.exec(name)
 const selected=chapterGames.find(item=>item.route===name)
 if(gameRoute||selected){
  const chapter=selected?0:Number(gameRoute[1])-1
  if(!gameUnlocked(chapter)){
   history.replaceState(null,'','#learn')
   return home()
  }
  displayPage('game')
  if(chapter===0)showChapterGames(selected)
  return
 }
 if(name==='game')return home()
 if(name==='progress')history.replaceState(history.state,'','#course-progress')
 if(name==='course-progress'||name==='progress')return showProgress()
 if(name==='daily-quests')return showQuests()
 const match=/^(level|practice)-(\d+)$/.exec(name)
 if(match){
  const n=Number(match[2])
  if(match[1]==='level'&&course[n-1]!==undefined)return launch(course[n-1])
  if(match[1]==='practice'&&maps[n-1])return beginPractice(n-1)
 }
 if(name==='study')return home()
 if(Object.hasOwn(destinations,name) && name!=='learn'){
  const open=destinations[name][2]
  if(open)open()
  else displayPage(name)
  return
 }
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
