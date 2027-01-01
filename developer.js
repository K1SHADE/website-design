(()=>{
 const box=document.createElement('dialog')
 box.id='developer'
 box.setAttribute('aria-label','Developer mode')
 box.innerHTML=`<style>
 #developer{width:min(94vw,570px);padding:22px;margin:auto;color:#20394b;overflow:auto}
 #developer header{position:static;display:flex;align-items:center;justify-content:space-between;height:auto;padding:0;border:0}
 #developer button,#developer select{font:inherit;font-weight:800;padding:10px;border-radius:13px;background:#f2f6f7;color:inherit;border:1px solid #dae4e8;cursor:pointer}
 #developer button:disabled{opacity:.42;cursor:default}
 #developer label[hidden]{display:none} #developer label{display:block;font-weight:800;margin-top:12px}
 #developer select{display:block;width:100%;margin-top:4px}
 #developer .go{background:#237746;color:white;width:100%;margin-top:16px}
 #developer p{margin:12px 0;line-height:1.45}
 #developer .numbers{display:grid;grid-template-columns:repeat(auto-fit,minmax(43px,1fr));gap:5px;margin-top:10px}
 #developer [aria-pressed=true]{background:#d7f5cb;border-color:#4b993d}
 #developer footer{display:flex;gap:8px;justify-content:space-between;margin-top:16px}
 #developer img{display:block;width:100%;border-radius:12px}
 #developer .choice{display:block;width:100%;text-align:left;margin:8px 0;opacity:1}
 #developer .right{background:#d7f5cb}
 #developer .wrong{background:#ffe3dc}
 </style><header><h2>Developer mode</h2><button aria-label="Close developer tools">✕</button></header><section></section>`
 document.body.append(box)
 const badge=document.createElement('button')
 badge.id='testBadge'
 badge.hidden=true
 badge.textContent='Developer mode · Exit'
 badge.onclick=()=>toggleSandbox()
 document.body.append(badge)
 window.toggleSandbox=()=>{
  // Using developer mode once reveals its switch in Settings for good.
  if(!sandbox&&!state.devSeen){state.devSeen=true;save()}
  box.close()
  modal.close()
  if(!sandbox){
   sandbox={regular:state,attempt,railPreference,values:new Map()}
   state=structuredClone(state)
   state.done=[...course]
   state.owned=items.map(item=>item[1])
   state.coins=10000
   state.streakInfo={count:6,last:dateNumber(day())-1,freezes:1,protected:[]}
   state.days=Array.from({length:6},(_,i)=>dateString(dateNumber(day())-1-i))
   state.answers=state.today=0
   state.claimed=[]
   state.lessonIds=[]
   attempt=null
  }else{
   state=sandbox.regular
   attempt=sandbox.attempt
   railPreference=sandbox.railPreference
   sandbox=null
  }
  badge.hidden=skip.hidden=!sandbox
  announce(sandbox?'Developer mode ON':'Developer mode OFF')
  effects.sync()
  syncNav()
  render(false)
  updateEventTab()
  const page=document.body.dataset.page
  if(page==='shop')shop(modal.dataset.category,'',false)
  else if(page==='study'||page==='game')home()
  else route()
 }
 // A short notice, and a way to pass quizzes without answering.
 const notice=document.createElement('div')
 notice.setAttribute('role','status')
 notice.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:1000;background:#35234d;color:#fff;font:800 14px Nunito,sans-serif;padding:10px 18px;border-radius:20px;white-space:nowrap;pointer-events:none'
 notice.hidden=true
 document.body.append(notice)
 let noticeTimer
 const announce=text=>{
  notice.textContent=text
  notice.hidden=false
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>notice.hidden=true,2000)
 }
 const skip=document.createElement('button')
 skip.id='testSkip'
 skip.hidden=true
 skip.textContent='Skip quiz ⏭'
 skip.onclick=()=>skipRound()
 document.body.append(skip)
 const skipStyle=document.createElement('style')
 skipStyle.textContent='#testSkip{position:fixed;right:162px;top:2px;z-index:20;background:#fff;color:#35234d;border:1px solid #35234d;border-radius:20px;padding:3px 10px;font:800 12px Nunito,sans-serif;cursor:pointer}body:not([data-page=study]) #testSkip{display:none!important}'
 document.head.append(skipStyle)
 function skipRound(){
  if(!sandbox||!activity||activity.overview)return
  modal.close()
  const id=activity.id
  if(attempt?.id!==id||attempt.answered>=attempt.questions.length)attempt=startRound(id,activity.c)
  if(!attempt)return
  setActivity(id,attempt.c)
  attempt.marks??=[]
  while(attempt.answered<attempt.questions.length-1){
   attempt.marks.push(true)
   attempt.answered++
   attempt.xp+=xpPerAnswer
   state.answers++
   state.total=(state.total||0)+xpPerAnswer
  }
  answer(null,id,attempt.answered,true)
 }
 const body=box.querySelector('section')
 box.querySelector('button').onclick=()=>box.close()
 let previewAnswer=null
 let last=-Infinity,c=0,id=0,kind='Slides',set=0,pos=0
 const options=(arr,value)=>arr.map(([v,name])=>`<option value="${v}" ${v===value?'selected':''}>${name}</option>`).join('')
 function previewItems(){
  if(kind==='Slides')return pages[id]
  if(kind==='Quiz')return set?lessonExtras[id][set-1]:lessonBank[id]
  if(kind==='Test')return set?newSets[3*c+set-1].test:exams[c]
  return set?newSets[3*c+set-1].practice:maps[c].slice(0,-1).flatMap(i=>lessonBank[i])
 }
 function menu(){
  previewAnswer=null
  const isSlide=kind==='Slides',lesson=isSlide||kind==='Quiz'
  body.innerHTML=`<button class="go" role="switch" aria-checked="${!!sandbox}" onclick="toggleSandbox()">Unlock everything · ${sandbox?'On':'Off'}</button>
  <p>Test all levels and shop items with 10,000 coins. Turn off or reload to return to your regular save.</p>
  ${sandbox?'<button id="testShop">Test purchases</button> <button id="testEvent">Replay Winter Rescue</button>':''}
  <h3>Quick preview</h3><p>In preview, press L for the correct answer. Anywhere else, L turns developer mode on or off.</p>
  <label>Chapter<select>${options(chapters.map((v,i)=>[i,v]),c)}</select></label>
  <label>Activity<select>${options(['Slides','Quiz','Test','Practice'].map(v=>[v,v]),kind)}</select></label>
  <label ${lesson?'':'hidden'}>Lesson<select>${options(maps[c].slice(0,-1).map(i=>[i,levelOf(i)+'. '+lessons[i]]),id)}</select></label>
  <label ${isSlide?'hidden':''}>Question set<select>${options([0,1,2,3].map(i=>[i,!i&&kind==='Practice'?'Full practice pool':'Set '+(i+1)]),set)}</select></label>
  <p>${isSlide?'Slide':'Question'}</p><div class="numbers">${previewItems().map((_,i)=>`<button aria-pressed="${i===pos}">${i+1}</button>`).join('')}</div>
  <button class="go">Open preview</button>`
  const changes=[v=>{c=+v;id=maps[c][0]},v=>kind=v,v=>id=+v,v=>set=+v]
  body.querySelectorAll('select').forEach((el,i)=>el.onchange=()=>{changes[i](el.value);pos=0;menu();body.querySelectorAll('select')[i].focus()})
  body.querySelectorAll('.numbers button').forEach((b,i)=>b.onclick=()=>{pos=i;preview()})

  body.querySelector('.numbers + .go').onclick=preview
  if(sandbox){
   body.querySelector('#testShop').onclick=()=>{
    box.close()
    state.owned=state.owned.filter(id=>id==='frost')
    state.equipped={theme:'forest',trail:'dots',skin:'green',avatar:'green'}
    state.coins=10000
    shop()
   }
   body.querySelector('#testEvent').onclick=()=>{
    box.close()
    state.owned=state.owned.filter(id=>id!=='frost')
    if(state.equipped.trail==='frost')state.equipped.trail='dots'
    state.winterPieces=0
    render()
    winter()
   }
  }
  box.scrollTop=0
 }
 function preview(){
  previewAnswer=null
  const list=previewItems(),slide=kind==='Slides',item=list[pos]
  body.innerHTML='<p></p><div></div><footer><button>Previous</button><button>Jump to</button><button>Next</button></footer>'
  body.querySelector('p').textContent=(slide||kind==='Quiz'?lessons[id]:chapters[c])+' · '+kind
  const content=body.querySelector('div')
  if(slide){
   const img=new Image()
   img.alt=item
   img.src='slides/'+id+'-'+pos+'.png'
   content.append(img)
  }else{
   const prompt=document.createElement('h3')
   prompt.textContent=item[0]
   content.append(prompt)
   const choices=item.slice(1).map((text,i)=>({text,i}))
   for(let i=choices.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[choices[i],choices[j]]=[choices[j],choices[i]]
   }
   let correct
   for(const {text,i} of choices){
    const b=document.createElement('button')
    b.className='choice'
    b.textContent=text
    if(!i)previewAnswer=correct=b
    b.onclick=()=>{
     content.querySelectorAll('button').forEach(el=>el.disabled=true)
     correct.classList.add('right')
     if(i)b.classList.add('wrong')
     const result=document.createElement('p')
     result.setAttribute('role','status')
     result.textContent=i?'Correct answer — '+item[1]:'Correct!'
     content.append(result)
    }
    content.append(b)
   }
  }
  const [prev,jump,next]=body.querySelectorAll('footer button')
  prev.disabled=!pos
  prev.onclick=()=>{pos--;preview()}
  jump.onclick=menu
  next.disabled=pos===list.length-1&&!slide
  if(slide&&pos===list.length-1)next.textContent='Start quiz'
  next.onclick=()=>{if(++pos===list.length){kind='Quiz';pos=0}preview()}
  box.scrollTop=0
 }
 window.openDeveloperMode=()=>{
  if(modal.open)modal.close()
  last=-Infinity
  menu()
  box.showModal()
 }
 document.addEventListener('keydown',e=>{
  if(box.open)e.stopPropagation()
  if(e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||
     e.target.closest?.('input,textarea,select,[contenteditable]')){last=-Infinity;return}
  const pressed=key=>e.code==='Key'+key||e.key?.toUpperCase()===key
  if(pressed('L')){
   last=-Infinity
   if(box.open){previewAnswer?.click();return}
   e.preventDefault()
   toggleSandbox()
   return
  }
  if(!pressed('P')){last=-Infinity;return}
  const now=performance.now()
  if(now-last>1500){last=now;return}
  last=-Infinity
  e.preventDefault()
  if(box.open)box.close()
  else openDeveloperMode()
 },true)
})()
