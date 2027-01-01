const key='cache-ai-3',day=()=>new Date().toLocaleDateString('sv-SE')
// A blocked or full storage area must not prevent a learner from playing.
const memory=new Map()
let sandbox=null
let sessionOnly=false
function reportStorage(message){
 sessionOnly=true
 const note=$('#saveWarning')
 note.hidden=false
 note.textContent=message
}
function readValue(k){
 if(sandbox?.values.has(k))return sandbox.values.get(k)
 if(memory.has(k))return memory.get(k)
 try{return localStorage.getItem(k)}
 catch{reportStorage('Storage unavailable. Progress will last only until you reload.');return null}
}
function writeValue(k,v){
 if(sandbox){sandbox.values.set(k,v);return}
 if(!sessionOnly){
  try{localStorage.setItem(k,v);return}
  catch{reportStorage('Unable to save. New progress will last only until you reload.')}
 }
 memory.set(k,v)
}
// A damaged field falls back to its default instead of stopping the page.
function cleanSave(data){
 const isObject=v=>v&&typeof v==='object'&&!Array.isArray(v)
 for(const k of ['days','owned','claimed','lessonIds'])if(k in data&&!Array.isArray(data[k]))delete data[k]
 for(const k of ['scores','equipped','nextSets','streakInfo','gameWins'])if(k in data&&!isObject(data[k]))delete data[k]
 for(const k of ['total','answers','today','coins']){
  if(!(k in data))continue
  const n=data[k]===null?NaN:Number(data[k])
  if(Number.isFinite(n))data[k]=n
  else delete data[k]
 }
 if('name' in data&&typeof data.name!=='string')delete data.name
 data.done=[...new Set(data.done.filter(id=>course.includes(id)))]
 if(data.scores)for(const [id,score] of Object.entries(data.scores)){
  if(!Number.isFinite(score)||score<0||score>(Number(id)>=24?200:50))delete data.scores[id]
 }
 for(const k of ['volume','lastVolume']){
  if(k in data&&(!Number.isFinite(data[k])||data[k]<0||data[k]>100))delete data[k]
 }
 const s=data.streakInfo
 if(s&&!(Number.isSafeInteger(s.count)&&s.count>=0&&Number.isSafeInteger(s.freezes)&&s.freezes>=0&&
  (s.last===null||Number.isInteger(s.last)&&Math.abs(s.last)<100000000)&&Array.isArray(s.protected)))delete data.streakInfo
 return data
}
function readProgress(){
 for(const k of [key,'cache-ai-2','cache-ai-1']){
  const raw=readValue(k)
  if(!raw)continue
  try{
   const data=JSON.parse(raw)
   if(!Array.isArray(data.done))throw Error()
   if(k==='cache-ai-1'){
    const credits=[0,1,4,null,7,8,null,null,12,13,15,null]
    data.done=data.done.map(i=>credits[i]).filter(Number.isInteger)
   }
   if(k!==key){
    const ids=[0,1,2,3,4,6,7,8,10,11,13,15,17,18,20,21,22]
    data.done=data.done.map(i=>ids[i]).filter(Number.isInteger)
   }
   return cleanSave(data)
  }catch{
   reportStorage('Saved progress could not be read. Playing in temporary mode to preserve the original save.')
   return {}
  }
 }
 return {}
}
const course=maps.flat()
let state={done:[],days:[],answers:0,date:day(),today:0,sound:true,c:0,...readProgress()}
// Older saves persisted the muted default even when sound was never configured.
if(!state.soundConfigured && state.volume == null)state.sound=true
const levelOf=i=>course.indexOf(i)+1
const pending=()=>course.find(i=>!done(i))
const activityName=i=>i>=24?'Chapter '+(i-23)+' Test':lessons[i]
const progressText=c=>maps[c].filter(done).length+' of '+maps[c].length+' levels'
const done=i=>state.done.includes(i),chapter=()=>state.c,save=()=>writeValue(key,JSON.stringify(state))
const bar=(v,m,color)=>'<div class="bar" style="--color:'+color+'"><div style="width:'+Math.min(100,v/m*100)+'%"></div></div>'
// A level uses the best single attempt on its own activity.
const xpPerAnswer=10
const target=i=>Math.ceil(questionSet(i).length*0.8)*xpPerAnswer
const best=i=>state.scores?.[i]??(done(i)?target(i):0)
function nextAfter(i){
 return course.slice(levelOf(i)).find(id=>!done(id))
}
function unlockHint(i){
 const next=nextAfter(i)
 return target(i)/xpPerAnswer+' of '+questionSet(i).length+' correct to '+(next===undefined?'finish':'unlock Level '+levelOf(next))
}
// Store each activity separately so starting a review cannot erase an unfinished test.
const roundKey=key+'-round'
const roundSlot=(id,c)=>roundKey+'-'+(id<0?'practice-'+c:id)
function saveRound(){
 const finished=attempt.answered===attempt.questions.length
 writeValue(roundSlot(attempt.id,attempt.c),JSON.stringify(finished?null:attempt))
}
function loadRound(id,c){
 try{
  const slot=roundSlot(id,c)
  // An explicit null marks a completed round and supersedes the old shared save.
  const raw=sandbox?sandbox.values.get(slot):readValue(slot)??readValue(roundKey)
  const round=JSON.parse(raw??'null')
  if(!round||round.id!==id||round.c!==c)return null
  const {questions,marks,answered,options}=round
  if(!Array.isArray(questions)||questions.length!==(id>=24?20:5)||
     !questions.every(row=>Array.isArray(row)&&row.length===5&&row.every(x=>typeof x==='string'))||
     !Array.isArray(marks)||marks.length!==answered||answered>=questions.length||
     !marks.every(x=>typeof x==='boolean')||round.xp!==marks.filter(Boolean).length*xpPerAnswer)return null
  const choices=questions[answered].slice(1)
  if(options&&(!Array.isArray(options)||options.length!==4||
     !choices.every(label=>options.some(o=>o?.label===label&&o.correct===(label===choices[0]))))){
   round.options=null
  }
  return round
 }catch{return null}
}
let attempt=null
let pendingStats=false
function render(persist=true){
 pendingStats=false
 document.body.dataset.motion=state.still?'off':'on'
 const earned=updateWallet()
 syncStreak()
 if(persist)save()
 const next=pending()

 renderShopUI()
 renderStats()
 track.innerHTML=maps.map((list,c)=>chapterNodes(list,c,next)).join('')
 layoutCourse()
 track.removeAttribute('data-active')
 updateSection()
 return earned
}
function show(title,html){
 if(document.body.dataset.page!=='study')reading=null
 modal.classList.remove('reader','store','winter','streakPanel')
 panel.innerHTML='<h2 id="panelTitle">'+title+'</h2>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('.close').focus()
}
const btn=(label,action,primary=false)=>`<button class="${primary?'primary':'option'}" onclick="${action}">${label}</button>`
modal.addEventListener('close',()=>{
 if(modal.open)return
 if(pendingStats){
  renderShopUI()
  renderStats()
  ranks.summary()
  pendingStats=false
 }

})
function updateSection(){
 if(!track.clientWidth||!track.firstElementChild)return
 const step=track.firstElementChild.getBoundingClientRect().width
 const middle=Math.floor((track.scrollLeft+track.clientWidth/2-1)/step)
 const visible=Number(track.children[middle]?.dataset.chapter||0)
 if(track.dataset.active!==String(visible)){
  track.dataset.active=visible
  $('.unit .chapter').textContent='Chapter '+(visible+1)
  $('.unit h2').textContent=chapters[visible]

 }
 document.querySelectorAll('#roads a').forEach((a,c)=>{
  if(c===visible)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
function revealLesson(id,alignStart=false){
 const stop=$('#activity-'+id).parentElement
 const step=stop.getBoundingClientRect().width
 const visible=Math.round(track.clientWidth/step)
 // On even-width rows, use the left center slot so both edges show whole lessons.
 const offset=alignStart?0:Math.floor((visible-1)/2)
 track.scrollLeft+=stop.getBoundingClientRect().left-track.getBoundingClientRect().left-offset*step
 window.scrollTo(0,0)
 updateSection()
}
function resumeLevel(){
 revealLesson(pending()??course[0])
}
function home(){
 if(routes.includes(location.hash.slice(1)))history.pushState(null,'','#learn')
 else if(history.state?.mapStop!=null)history.replaceState(null,'',location.href)
 modal.close()
 displayPage('learn')
 resumeLevel()
}
function go(c){
 if(location.hash!=='#'+routes[c])history.pushState(null,'','#'+routes[c])
 else history.replaceState(null,'',location.href)
 route()
}
function showLockedActivity(stop,title,kind){
 effects.play('lock')
 const next=pending()
 const count=course.slice(0,course.indexOf(stop)).filter(id=>!done(id)).length
 const goal=count===1?'Pass Level '+levelOf(next):'Pass '+count+' more levels'
 return show(`<span class="lockMark" aria-hidden="true">${icon('lock')}</span>${title}`,
  `<p>${goal} to unlock this ${kind}.</p>${btn('Continue Level '+levelOf(next),'modal.close();launch('+next+')',true)}`)
}
function launch(i){
 const next=pending()
 if(!done(i)&&next!==i){
  // A bookmarked locked level should leave the map visible after dismissal.
  if(location.hash==='#level-'+levelOf(i)){
   history.replaceState(null,'','#learn')
   home()
  }
  return showLockedActivity(i,activityName(i),i>=24?'test':'lesson')
 }
 setActivity(i)
 effects.play('open')
 const c=maps.findIndex(list=>list.includes(i))
 state.c=c
 if(offerResume(i,c))return
 if(i<24)return slide(i,0)
 const total=questionSet(i).length, goal=target(i)
 studyPage('Chapter Test',`<section class="testIntro">
  <div class="testHeading">
   <div>
    <h2>${chapters[c]}</h2>
    <p>Get <strong>${goal/xpPerAnswer} of ${total}</strong> questions right in one attempt to pass.</p>
   </div>
   <img src="cache.png" alt="">
  </div>
  <div class="testFooter">
   <span>Passing score <strong>${goal} XP</strong></span>
   ${btn('Start Test <span aria-hidden="true">→</span>','quiz('+i+')',true)}
  </div>
 </section>`)
}
function offerResume(i,c){
 attempt=loadRound(i,c)
 if(!attempt)return false
 const q=attempt.answered
 const kind=i<0?'practice':i>=24?'test':'quiz'
 studyPage('Continue your '+kind,`<section class="resumePanel">
  <h2>${i<0?chapters[c]:activityName(i)}</h2>
  <div class="answerStats"><span>Question ${q+1} of ${attempt.questions.length}</span><span>${attempt.xp} XP earned</span></div>
  ${roundTrack()}
  ${btn('Resume '+kind,'quiz('+i+','+q+','+c+',true)',true)}
  <div class="resumeOptions">
   ${i>=0&&i<24?btn('Review Slides','slide('+i+',0,'+q+')'):''}
   ${btn('Restart '+kind,'quiz('+i+',0,'+c+')')}
  </div>
 </section>`)
 return true
}
let reading=null
const wideReader=matchMedia('(min-width:1100px)')
wideReader.addEventListener('change',event=>{
 const outline=$('.reader .outline')
 if(outline)outline.open=event.matches
})
function slide(i,p,resume=-1){
 const deck=pages[i],last=p===deck.length-1
 if(p<0||p>=deck.length)return
 studyPage(lessons[i],`<details class="outline">
 <summary>${icon('book')} In this lesson ${icon('down')}</summary>
 <div class="slideLinks"></div></details>
 <div class="readingPane"><div class="slidePosition"><span aria-live="polite">Slide ${p+1} of ${deck.length}</span><div class="slideMeter" aria-hidden="true">${deck.map((_,n)=>'<i class="'+(n<=p?'seen':'')+'"></i>').join('')}</div></div><div class="picture"><div class="mobileText"></div></div>
 ${resume>=0&&!last?'<button class="returnQuiz" onclick="quiz('+i+','+resume+',null,true)">Return to Question '+(resume+1)+'</button>':''}
 <div class="controls"><button ${p?'':'disabled'} onclick="slide(${i},${p-1},${resume})">${icon('down')} Previous</button>
 <button class="advance" onclick="${last?(resume>=0?'quiz('+i+','+resume+',null,true)':'quiz('+i+')'):'slide('+i+','+(p+1)+','+resume+')'}">${last?(resume>=0?'Resume Quiz':'Start Quiz'):'Next'} ${icon('down')}</button></div></div>`)
 reading=[i,p,resume]
 $('#destination').classList.add('reader')
 const outline=$('.outline')
 outline.open=wideReader.matches
 outline.querySelector('summary').addEventListener('click',event=>{
  if(wideReader.matches)event.preventDefault()
 })
 deck.forEach((page,n)=>{
  const link=document.createElement('button')
  const number=document.createElement('span')
  number.textContent=n+1
  link.append(number,document.createTextNode(page.split('\n')[0]))
  if(n===p)link.setAttribute('aria-current','step')
  link.onclick=()=>slide(i,n,resume)
  $('.slideLinks').append(link)
 })
 const activeLink=outline.querySelector("[aria-current]")
 const links=activeLink.parentElement
 if(outline.open)links.scrollTop=activeLink.offsetTop-(links.clientHeight-activeLink.offsetHeight)/2
 const text=deck[p].split('\n').slice(0,-2).map(line=>line.trim()),copy=$('.mobileText')
 const title=document.createElement('h3')
 title.textContent=text.shift()
 copy.append(title,document.createTextNode(text.join(' ')))
 $('.advance').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
 if(modal.open||!reading||e.repeat||e.target.closest?.('input,textarea,select'))return
 const [i,p,resume]=reading
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')e.preventDefault()
 if(e.key==='ArrowLeft')slide(i,p-1,resume)
 if(e.key==='ArrowRight')slide(i,p+1,resume)
})
// Number keys 1-4 pick a quiz answer.
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey||document.body.dataset.page!=='study')return
 if(e.target.closest?.('input,textarea,select'))return
 document.querySelectorAll('#destination .answerGrid button')['1234'.indexOf(e.key)]?.click()
})
const completedChapters=()=>maps.filter(list=>done(list.at(-1)))
const setKey=(i,c)=>i<0?'practice'+c:i<24?'lesson'+i:'test'+c
// Keep each activity's cursor independent of progress snapshots from other tabs.
const rotationKey=(i,c)=>key+'-rotation-'+setKey(i,c)
function nextSet(i,c){
 const stored=readValue(rotationKey(i,c))
 const n=Number(stored??state.nextSets?.[setKey(i,c)]??0)
 return Number.isInteger(n)&&n>=0&&n<4?n:0
}
function startRound(i,c){

 if(i>=24)c=i-24
 else if(i>=0)c=maps.findIndex(list=>list.includes(i))
 else if(c===undefined)c=defaultPractice()
 if(!maps[c]||(i<0&&!done(24+c)))return null
 let n=nextSet(i,c)
 if(attempt?.id===i&&attempt.c===c&&attempt.n===n)n=(attempt.n+1)%4
 let questions
 if(i>=0&&i<24)questions=n===0?lessonBank[i]:lessonExtras[i][n-1]
 else if(n>0)questions=newSets[3*c+n-1][i<0?'practice':'test']
 else if(i>=24)questions=exams[c]
 else {
  const pool=maps[c].slice(0,-1).flatMap(id=>lessonBank[id])
  questions=Array.from({length:5},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 }
 state.nextSets??={}
 state.nextSets[setKey(i,c)]=(n+1)%4
 writeValue(rotationKey(i,c),String((n+1)%4))
 if(i<0)state.lastPractice=c
 save()
 return {id:i,answered:0,xp:0,c,n,questions,initialRank:ranks.position()}
}
function defaultPractice(){
 const available=completedChapters().map(list=>list.at(-1)-24)
 return available[(available.indexOf(state.lastPractice)+1)%available.length]
}
function questionSet(i){
 if(attempt?.id===i&&attempt.questions)return attempt.questions
 return i>=24?exams[i-24]:lessonBank[i]
}
function roundTrack(showCurrent=true){
 const dots=attempt.questions.map((_,n)=>{
  const mark=attempt.marks[n]
  return '<i class="'+(mark===true?'hit':mark===false?'miss':showCurrent&&n===attempt.answered?'now':'')+'">'+(mark===true?'✓':mark===false?'×':'')+'</i>'
 }).join('')
 return '<div class="roundTrack" aria-hidden="true">'+dots+'</div>'
}
function cacheReaction(correct){
 const expression=correct
  ? '<path d="M142 123Q158 94 177 121M248 108Q261 83 275 107"/>'
  : '<path d="M123 89Q148 86 166 66M243 48Q255 66 278 72" stroke-width="8"/><path fill="#a4da29" stroke="none" d="M178 159Q210 157 264 165Q242 209 192 188Z"/><path d="M199 183Q221 161 244 181" stroke-width="8"/><path d="M143 147Q127 170 143 172Q159 170 143 147" fill="#88d9ff" stroke="#e4faff" stroke-width="3"/>'
 return `<div class="cacheReaction" aria-hidden="true">
  <img src="cache.png" alt="">
  <svg viewBox="0 0 300 261" fill="none" stroke="#304e34" stroke-width="9" stroke-linecap="round">
   <g stroke="none">${correct?'<ellipse cx="159" cy="119" rx="32" ry="34" fill="white"/><ellipse cx="261" cy="105" rx="26" ry="32" fill="white"/>':''}</g>
   ${expression}
  </svg>
 </div>`
}
function celebration(win){
 const bits=Array.from({length:win?32:12},(_,k)=>{
  const angle=2*Math.PI*k/(win?32:12),radius=(win?132:84)*(1-(k*7%11)/29)
  return `<i style="--x:${Math.round(radius*Math.cos(angle))}px;--y:${Math.round(radius*.62*Math.sin(angle))}px;--delay:${k%6*21}ms"></i>`
 }).join('')
 return '<div class="burst" aria-hidden="true">'+bits+'</div>'
}
function quiz(i,q=0,c,resuming=false){
 if(i>=0&&!done(i)&&pending()!==i)return launch(i)
 if(i<0&&!completedChapters().length)return practice()
 if(q===0&&!resuming)attempt=startRound(i,c)
 if(attempt?.id!==i||attempt.answered!==q)return i<0?practice():launch(i)
 attempt.marks??=[]
 const bank=attempt.questions
 const [prompt, ...choices]=bank[q]
 let options=choices.map((label,k)=>({label,correct:k===0}))
 for(let k=options.length-1;k>0;k--){
  const pick=Math.floor(Math.random()*(k+1))
  const tmp=options[k]
  options[k]=options[pick]
  options[pick]=tmp
 }
 if(resuming&&attempt.options)options=attempt.options
 attempt.options=options
 saveRound()
 const buttons=options.map(({correct},index)=>btn('<span class="letter">'+ 'ABCD'[index]+'</span><span></span>','answer(this,'+i+','+q+','+correct+')')).join('')
 const review=i>=0&&i<24?btn(icon('book')+'Review Slides','slide('+i+',0,'+q+')'):''
 const label=(i<0?'Practice':i<24?'Quiz':'Test')+' · '+(q+1)+' of '+bank.length
 const stats=`<div class="roundMeta"><span>${draw('zap')}${attempt.xp} XP</span>${roundTrack()}<span>80% to pass</span></div>`
 studyPage(label,stats+'<p id="prompt"></p><div class="answerGrid" role="group" aria-labelledby="prompt">'+buttons+'</div>'+review)
 $('#prompt').textContent=prompt
 document.querySelectorAll('.answerGrid button span:last-child').forEach((el,k)=>el.textContent=options[k].label)
}
function answer(b,i,q,correct){
 if(!attempt||attempt.id!==i||attempt.answered!==q)return
 attempt.marks??=[]
 attempt.marks.push(correct)
 if(!correct){attempt.missed??=[];attempt.missed.push([attempt.questions[q][0],attempt.questions[q][1]])}
 attempt.combo=correct?(attempt.combo||0)+1:0
 attempt.answered++
 attempt.options=null
 const practice=i<0,bank=attempt.questions,more=attempt.answered<bank.length
 updateWallet()
 if(correct){
  attempt.xp+=xpPerAnswer
  state.answers++
  state.total=(state.total||0)+xpPerAnswer
 }
 const priorCoins=state.coins,priorPieces=winterStep()
 const score=attempt.xp
 saveRound()
 let title='',summary='',actions='',drop='',landmark=''
 const passed=!more&&score>=target(i)
 if(passed)drop=recordStreakDay()+(i<24?winterDrop():'')
 if(practice&&!more){
  title=passed?'Practice passed':'Practice results'
  actions=btn('Practice Again','retryRound()',true)
  if(completedChapters().length>1)actions+=btn('Change Chapter','practice()')
 }else if(more){
  actions=btn('Next Question','quiz('+i+','+(q+1)+')',true)
 }else{
  const test=i>=24,wasDone=done(i)
  state.scores??={}
  state.scores[i]=Math.max(best(i),score)
  if(passed&&!wasDone){
   state.done.push(i)
   landmark=scenery.reveal(levelOf(i))
  }
  if(passed&&!test&&!state.lessonIds.includes(i)){
   state.lessonIds.push(i)
   state.today++
  }
  const next=pending()
  title=passed?(test?'Chapter Passed!':wasDone?'Lesson Passed!':'Level Up!'):(test?'Test Results':'Quiz Results')
  if(!passed){
   if(wasDone)summary=' Your previous pass still counts.'
   actions=btn(test?'Retry Test':'Retry Quiz','retryRound()',true)
   if(!test)actions+=btn('Review Slides','launch('+i+')')
  }else if(next!==undefined){
   if(!wasDone)summary='Level '+levelOf(next)+' unlocked.'
   actions=btn('Continue','launch('+next+')',true)
  }else summary='All '+course.length+' levels complete!'
  if(passed)actions+=btn(test?'Retake Test':'Redo Quiz','retryRound()',!actions)
 }
 // Bank rewards immediately, but leave the map and its animations alone between questions.
 const earned=more?updateWallet():render()
 if(more){
  pendingStats=true
  save()
 }
 const celebrate=passed||(more&&correct)
 const rewards=drop+rewardNotice(earned)
 if(!more){
  const percent=Math.round(100*score/(bank.length*xpPerAnswer))
  const ring='<svg class="finishRing" aria-hidden="true" viewBox="0 0 120 120"><circle cx="60" cy="60" r="55"/><circle cx="60" cy="60" r="55" pathLength="100" stroke-dasharray="100" stroke-dashoffset="'+(100-percent)+'"/></svg>'
  const badge=passed?celebration(true)+'<div class="medal">'+art('cup')+'</div>':cacheReaction(false)
  const message=passed?summary:'Get '+target(i)/xpPerAnswer+' of '+bank.length+' right in one attempt to pass.'+summary
  const correction=correct?'':'<div class="lastAnswer">Correct answer to the last question<strong id="solution"></strong></div>'
  const details=ranks.result(attempt.initialRank)+landmark+rewards
  studyPage(title,`<div class="finish">
   <div class="verdict ${passed?'victory':'retry'}" aria-hidden="true">${ring}${badge}</div>
   <p class="finalScore">${percent}% <span>+<b class="xpCount">${score}</b> XP</span></p>
   <div class="roundSummary">${score/xpPerAnswer} of ${bank.length} correct. ${message}</div>
   ${correction}
   <div class="resultActions">${actions}</div>
   ${attempt.missed?.length?'<details class="missedReview"><summary>Review missed questions ('+attempt.missed.length+')</summary><ol>'+attempt.missed.map(([prompt,right])=>'<li>'+escapeText(prompt)+'<br><strong>'+escapeText(right)+'</strong></li>').join('')+'</ol></details>':''}
   <details><summary>Results &amp; rewards</summary>${details}</details>
  </div>`)
  countEarnedXP(score)
 }else{
  const verdict=correct?'success':'mistake'
  const heading=correct?'Correct!':'Not quite'
  const streak=correct&&attempt.combo>1?' · '+attempt.combo+' in a row':''
  studyPage(practice?'Practice · '+heading:heading,`<div class="answerResult ${verdict}">
   <div class="verdict ${verdict}" aria-hidden="true">${correct?celebration(false):''}${cacheReaction(correct)}</div>
   <div role="status">
    <div class="answerLabel">${correct?'+'+xpPerAnswer+' XP'+streak:'Correct answer'}</div>
    <strong id="solution"></strong>
   </div>
   <div class="answerStats"><span>Question ${q+1} of ${bank.length}</span><span>${score} XP total</span></div>
   ${roundTrack(false)}
   <div class="resultActions">${actions}${rewards}</div>
  </div>`)
 }
 if(more||!correct)$('#solution').textContent=bank[q][1]
 const finish=passed?(i>=24?'chapter':'win'):celebrate?'hit':'miss'
 effects.play(finish,0,finish==='hit'?1+Math.min(attempt.combo-1,5)*.055:1)
 const piece=winterStep()>priorPieces
 const delay=passed ? .38 : .2
 if(piece)effects.play('piece',delay)
 if(state.coins>priorCoins)effects.play('coin',delay+(piece ? .18 : 0))
}
// Animate only the display. The saved score and the accessible label stay final.
function countEarnedXP(score){
 const value=$('.xpCount')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(!score||state.still||reduced.matches)return
 value.style.minWidth=String(score).length+'ch'
 value.parentElement.setAttribute('role','img')
 value.parentElement.setAttribute('aria-label',score+' XP earned')
 value.setAttribute('aria-hidden','true')
 const start=performance.now()
 function tick(now){
  if(!value.isConnected)return
  const progress=state.still||reduced.matches?1:Math.min(1,Math.max(0,(now-start-600)/680))
  value.textContent=Math.round(score*(1-(1-progress)**3))
  if(progress<1)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function retryRound(){
 if(!attempt||attempt.answered!==attempt.questions.length)return
 quiz(attempt.id,0,attempt.c)
}

function beginPractice(c=defaultPractice()){
 if(!done(24+c))return practice()
 setActivity(-1,c)
 if(!offerResume(-1,c))quiz(-1,0,c)
}
function practiceReview(){
 // Prioritize lower recorded scores. Older saves may have no score history.
 const score=id=>state.scores?.[id]
 const ratio=id=>score(id)==null?2:score(id)/(lessonBank[id].length*xpPerAnswer)
 const ids=completedChapters().flat().filter(id=>id<24&&done(id))
  .sort((a,b)=>ratio(a)-ratio(b)).slice(0,3)
 if(!ids.length)return ''
 const cards=ids.map(id=>`<button onclick="launch(${id})">
  <small>Level ${levelOf(id)}</small>
  <strong>${lessons[id]}</strong>
  <span>${score(id)==null?'Review lesson':'Best score · '+score(id)+' XP'} ${icon('down')}</span>
 </button>`).join('')
 return `<section class="practiceReview"><h3>Lessons to revisit</h3><div>${cards}</div></section>`
}
function practice(){
 if(!completedChapters().length){
  const next=pending()
  const count=maps[0].filter(done).length
  const total=maps[0].length
  return displayPage('practice',`<section class="practiceMenu practiceIntro">
   <div class="practiceLead">
    <div><h2>Unlock practice</h2>
     <p>Pass the Chapter 1 test to unlock five-question rounds on AI Fundamentals.</p>
    </div>
    <div class="practiceArt" aria-hidden="true"><img class="studyMascot" src="cache.png" alt=""><img class="laptop" src="cache-study.svg" alt=""></div>
   </div>
   <div class="practiceUnlock">
    <div class="chapterProgress">
     <strong>${art('brain')}${chapters[0]}</strong><span>${count} of ${total} levels</span>
     <progress aria-label="Chapter 1 levels complete" max="${total}" value="${count}"></progress>
    </div>
    <div class="practiceNext"><span class="practiceName"><small>Level ${levelOf(next)}</small>${activityName(next)}</span>
     ${btn('Continue '+icon('down'),'launch('+next+')',true)}
    </div>
   </div>
  </section>`)
 }
 const event=winterPhase()==='live'&&winterStep()<4
 const unfinished=completedChapters().map(list=>list.at(-1)-24).filter(c=>loadRound(-1,c))
 const selected=unfinished.includes(state.lastPractice)?state.lastPractice:unfinished[0]??defaultPractice()
 const options=completedChapters().map(list=>list.at(-1)-24)
  .sort((a,b)=>Number(b===selected)-Number(a===selected))
  .map(c=>`<button class="practiceRow" data-chapter="${c}" onclick="beginPractice(${c})">
    ${art(['brain','bot','target'][c])}
    <span class="practiceName"><small>Chapter ${c+1}</small>${chapters[c]}</span>
    <span class="practiceGo">${unfinished.includes(c)?'Resume':'Start'} ${icon('down')}</span>
   </button>`).join('')
 displayPage('practice',`<section class="practiceMenu">
   <div class="practiceLead">
    <div><h2>Quick practice</h2>
     <p>Get <strong>4 of 5</strong> right to pass and keep your streak.</p>
     <span class="practiceRate">${draw('zap')}${xpPerAnswer} XP per correct answer</span>
    </div>
    <div class="practiceArt" aria-hidden="true"><img class="studyMascot" src="cache.png" alt=""><img class="laptop" src="cache-study.svg" alt=""></div>
   </div>
   <div class="practiceChoices">${options}</div>
   ${event?'<div class="practiceBonus"><span aria-hidden="true">❄</span>Pass for a 50% chance to find a Winter Rescue puzzle piece.</div>':''}
  </section>${practiceReview()}`)
}
function toggleMotion(){
 state.still=!state.still
 document.body.dataset.motion=state.still?'off':'on'
 save()
 settings()
 $('#panel [onclick="toggleMotion()"]').focus()
}
function settingSwitch(label,enabled,action){
 return `<button class="option setting" role="switch" aria-checked="${!!enabled}" onclick="${action}">${label}<span aria-hidden="true"></span></button>`
}
function settings(){
 positionUtility(true)
 show('Settings',settingSwitch('Animations',!state.still,'toggleMotion()')+soundSettings()+
  (state.devSeen||sandbox?settingSwitch('Developer mode · Unlock everything',sandbox,'toggleSandbox()'):'')+
  '<p>'+(sandbox?'Testing only. Turn off or reload to restore regular progress.':sessionOnly?'Progress is temporary until this page reloads.':'Progress is saved in this browser.')+'</p>'+
  (state.devSeen||sandbox?btn('Developer tools','openDeveloperMode()'):''))
}
function showProgress(){
 const rows=chapters.map((title,c)=>{
  const completed=maps[c].filter(done).length
  return btn(`<span class="chapterProgress">
    <strong>${art(['brain','bot','target'][c])}${title}</strong>
    <span class="levelCount">${completed} / ${maps[c].length} ${icon('down')}</span>
    <progress aria-label="${title}" max="${maps[c].length}" value="${completed}"></progress>
   </span>`, 'go('+c+')')
 }).join('')
 const completed=course.filter(done).length
 const percent=Math.round(100*completed/course.length)
 studyOverview('course-progress','Progress',`
  <div class="courseReport">
   <div class="reportSummary">
    <span class="ring" style="--complete:${percent}%">${percent}%</span>
    <div class="reportTotal"><small>Levels completed</small><strong>${completed} of ${course.length}</strong></div>
    <div class="reportXP"><small>Total XP</small><strong>${draw('zap')}${(state.total||0).toLocaleString()}</strong></div>
   </div>
   <section class="reportChapters">
    <div class="chapterHeading"><h2>Chapter progress</h2><span>Levels</span></div>
    ${rows}
   </section>
   <div class="progressExtras"></div>
  </div>`)
 const extras=$('.progressExtras')
 extras.append(...document.querySelectorAll('main aside > section'))
}
function positionUtility(isSettings=false){
 const side=$(isSettings?'.utility [data-icon=gear]':'.utility .avatar').getBoundingClientRect()
 if(side.width){
  modal.classList.remove('fromMore')
  modal.style.setProperty('--profile-bottom',Math.max(10,window.innerHeight-side.top+8)+'px')
  return
 }
 const avatar=$('.tools .avatar').getBoundingClientRect()
 modal.classList.toggle('fromMore',!avatar.width)
 if(!avatar.width)return
 modal.style.setProperty('--profile-top',Math.max(10,avatar.bottom+14)+'px')
 modal.style.setProperty('--profile-right',Math.max(10,document.documentElement.clientWidth-avatar.right)+'px')
}
function followUtility(){
 if(modal.open && panel.querySelector('.profileSummary,.setting')){
  positionUtility(!!panel.querySelector('.setting'))
 }
}
// Keep an open utility panel anchored when the navigation is resized.
new ResizeObserver(followUtility).observe($('.sidebar'))
window.addEventListener('resize',followUtility)
window.addEventListener('scroll',followUtility,{passive:true,capture:true})
modal.addEventListener('click',event=>{
 if(event.target!==modal || !panel.querySelector('.profileSummary,.setting,.lockMark'))return
 const {left,right,top,bottom}=modal.getBoundingClientRect()
 if(event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom)modal.close()
})
// Typed by the learner, so it is always escaped before it reaches the page.
const nameLimit=16
const tidyName=text=>Array.from(String(text??'').replace(/\s+/g,' ').trim()).slice(0,nameLimit).join('')
const escapeText=text=>text.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const displayName=()=>escapeText(tidyName(state.name)||'You')
function rename(text){
 state.name=tidyName(text)
 save()
}
function profile(){
 positionUtility()
 const next=pending(),count=course.filter(done).length
 const stat=(symbol,value,label)=>`<div><dt>${symbol}${label}</dt><dd>${value.toLocaleString('en-US')}</dd></div>`
 show('My Profile',`<section class="profileSummary">
  <button class="profileSettings" aria-label="Settings" onclick="settings()">${icon('gear')}</button>
  <div class="profileHero">
   <button class="profilePicture" onclick="shop('avatar')" aria-label="Change profile picture" title="Change profile picture">${portrait()}</button>
   <div><strong>${displayName()}</strong><span>${draw('ranks')} Rank #${ranks.position()}</span></div>
  </div>
  <label class="profileName"><span>Your name</span>
   <input type="text" maxlength="${nameLimit}" placeholder="Add your name" autocomplete="nickname" spellcheck="false" enterkeyhint="done"
    value="${escapeText(tidyName(state.name))}" oninput="rename(this.value);document.querySelector('.profileHero strong').innerHTML=displayName()" onkeydown="if(event.key==='Enter'&&!event.isComposing)modal.close()">
   <small>Shown on the leaderboard</small>
  </label>
  <dl class="profileStats">
   ${stat(draw('zap'),state.total||0,'XP')}
   ${stat(draw('clockfire'),streakText(state.streakInfo.count),'Day streak')}
   ${stat(coin,state.coins.toLocaleString('en-US'),'Coins')}
  </dl>
  <div class="profileCourse">
   <strong>Course progress <span>${count} / ${course.length}</span></strong>
   <progress aria-label="Levels completed" value="${count}" max="${course.length}"></progress>
   ${next===undefined?'All levels complete!':'Up next · '+activityName(next)}
  </div>
 </section>`)
}
function searchLessons(){
 lessonFinder.innerHTML=`<div class="searchField">${icon('search')}<input type="search" autofocus placeholder="Search Lessons" aria-label="Search Lessons"></div><div id="results"></div>`
 const field=lessonFinder.querySelector('input'),results=$('#results')
 const normalize=text=>text.trim().replace(/\s+/g,' ').toLowerCase()
 const index=lessons.map((title,i)=>normalize(title+' '+pages[i].map(s=>s.split('\n').slice(0,-2).join(' ')).join(' ')))
 field.oninput=()=>{
  const query=normalize(field.value),next=pending()
  results.innerHTML=lessons.map((title,i)=>{
   if(!index[i].includes(query))return ''
   const status=done(i)?'Review':i===next?'Start':'Locked'
   const symbol=done(i)?'check':i===next?'play':'lock'
   return btn(`<span><small>Level ${levelOf(i)} · ${status}</small>${title}</span>${icon(symbol)}`,'lessonFinder.hidePopover();launch('+i+')')
  }).join('')||'<p>No matching lessons. Try a different keyword.</p>'
  results.scrollTop=0
 }
 field.oninput()
 field.onkeydown=event=>{
  if(event.key==='Enter'&&!event.isComposing){
   event.preventDefault()
   results.querySelector('button')?.click()
  }
 }
}
window.addEventListener('storage',e=>{
 if(!sessionOnly&&e.key===key&&e.newValue){
  const c=state.c
  const previous=state
  let incoming
  try{incoming=JSON.parse(e.newValue)}catch{return}
  if(!Array.isArray(incoming?.done))return
  if(sandbox){sandbox.regular=incoming;return}
  state={days:[],answers:0,today:0,...cleanSave(incoming)}
  effects.sync()
  state.c=c
  if(modal.open&&panel.querySelector?.('.volume, [onclick="toggleSound(true)"]')&&(previous.sound!==state.sound||previous.volume!==state.volume||previous.still!==state.still)){
   if(previous.sound!==state.sound||previous.still!==state.still)settings()
   else if(state.sound){
    const slider=$('.volume input')
    slider.value=effects.volume()
    paintVolume(slider)
   }
  }
  if($('#level .speaker')&&(state.sound!==previous.sound||state.volume!==previous.volume))$('#level .speaker').outerHTML=speaker()
  if(document.body.dataset.page==='streak'&&!modal.open)showStreak(false)
  else if(document.body.dataset.page==='events'&&!modal.open){render(false);winter()}
  else if(document.body.dataset.page==='shop'&&!modal.open)shop(modal.dataset.category||'theme','',false)
  else {
   render(false)
   if(!modal.open){
    if(document.body.dataset.page==='leaderboard')ranks.open(true)
    else if(document.body.dataset.page==='practice')practice()
    else if(location.hash==='#course-progress')showProgress()
    else if(location.hash==='#daily-quests')showQuests()
   }
  }
 }
})
render()
setInterval(()=>{if(day()!==state.date){if(document.body.dataset.page==='shop'&&!modal.open)shop(modal.dataset.category)
 else if(document.body.dataset.page==='streak'&&!modal.open)showStreak()
 else {
  render()
  if(location.hash==='#daily-quests'&&!modal.open)showQuests()
 }}},30000)
