// Treat local dates as calendar days, including when daylight saving time changes.
const dateNumber=date=>Date.parse(date+'T00:00:00Z')/86400000
const dateString=n=>new Date(n*86400000).toISOString().slice(0,10)
function syncStreak(){
 const today=dateNumber(day())
 if(!state.streakInfo){
  // Keep the active run recorded by older versions.
  const history=new Set(state.days||[])
  let last=history.has(day())?today:today-1
  let count=0
  while(history.has(dateString(last-count)))count++
  state.streakInfo={count,last:count?last:null,freezes:Math.floor(count/7),protected:[]}
 }
 const s=state.streakInfo
 if(s.last!==null&&s.last<today-1){
  const missed=today-1-s.last
  const used=Math.min(missed,s.freezes)
  for(let i=1;i<=used;i++)s.protected.push(dateString(s.last+i))
  s.freezes-=used
  s.last+=used
  if(used<missed){s.count=0;s.last=null}
 }
 return s
}
function recordStreakDay(){
 const s=syncStreak(),today=dateNumber(day())
 if(s.last!==null&&s.last>=today)return ''
 s.last=today
 s.count++
 state.days.push(day())
 const weekly=s.count%7===0
 if(weekly)s.freezes++
 const bonus=(s.count===3?30:0)+(weekly?70:0)+(s.count%30===0?300:0)
 state.coins+=bonus
 const prize=[bonus?'+'+bonus+' coins':'',weekly?'+1 Streak Freeze':''].filter(Boolean).join(' · ')
 return '<button class="runNotice" onclick="showStreak()">'+art('Fire')+'<span>'+streakText(s.count)+'-day streak!<small>'+(prize||'View Streak Rewards')+'</small></span><b>›</b></button>'
}
const streakText=n=>n===Infinity?'∞':n
function rewardProgress(count,active,period,prize,color){
 if(count===Infinity)return `<li><div><strong>${coin} Every ${period} days · ${prize}</strong><b>✓ Reached</b></div>${bar(period,period,color)}</li>`
 const reached=period===3&&count>=3
 const progress=reached?3:count%period
 const remaining=period-progress
 const goal=reached?3:count+remaining
 const days=remaining-(active?0:1)
 const timing=reached?'✓ Reached':remaining+' more '+(remaining===1?'day':'days')
 const clock=reached?'':days===0?'Earn it today':`<span data-wait="${days}"></span>`
 return `<li><div><strong>${coin} Day ${goal} · ${prize}</strong><b>${timing}</b></div>
 ${bar(progress,period,color)}
 <div class="timing"><span>${period===3?'Once per streak':'Every '+period+' streak days'}</span>${clock}</div></li>`
}
function tickRewards(){
 if(modal.open||document.body.dataset.page!=='streak')return
 const now=new Date()
 if(day()!==state.date)return showStreak()
 $('#destination').querySelectorAll('[data-wait]').forEach(el=>{
  const start=new Date(now.getFullYear(),now.getMonth(),now.getDate()+Number(el.dataset.wait))
  const seconds=Math.max(0,Math.ceil((start-now)/1000))
  const d=Math.floor(seconds/86400)
  const pad=n=>String(Math.floor(n)).padStart(2,'0')
  el.textContent='Earliest in '+(d?d+'d ':'')+pad(seconds/3600%24)+':'+pad(seconds/60%60)+':'+pad(seconds%60)
 })
}
function showStreak(persist=true){
 render(persist)
 const s=state.streakInfo,today=dateNumber(day()),active=s.last===today
 const protectedYesterday=s.protected.includes(dateString(today-1))
 const next=pending(),activity=next??0
 const list=rewardProgress(s.count,active,3,'30 coins','#eaa239')+
  rewardProgress(s.count,active,7,'70 coins + 1 Freeze','#2398c5')+
  rewardProgress(s.count,active,30,'300 coins','#25ad70')
 displayPage('streak',`<section class="rewardLadder"><div class="runHero">${art('Fire')}<div><strong>${streakText(s.count)}-day streak</strong><div>${active?'Your streak is safe today!':s.count?'Pass one activity by midnight.':'Pass one activity to start your streak.'}</div></div></div>
 <ul class="runPrizes">${list}</ul>
 <p class="timerNote">Timers show the earliest day you can earn each reward. Pass an activity that day to collect it.</p>
 </section>
 <section class="streakGuide">
 <h2>How streaks work</h2>
 <p>Pass one activity each day with a score of 80% or higher. Replays count.</p>
 <div class="runScores"><span>Lesson Quiz <b>4/5</b></span><span>Practice <b>4/5</b></span><span>Chapter Test <b>16/20</b></span></div>
 <details class="ice" ${protectedYesterday?'open':''}><summary>Streak Freezes · ${s.freezes} available</summary>
 ${protectedYesterday?'<div>A freeze covered yesterday.</div>':''}
 <div>Every 7 streak days you earn a freeze. It automatically covers one missed day without advancing your streak. Missing a day without a freeze resets your streak.</div></details>`+
 btn((next===undefined?'Replay lesson':activity>=24?'Start chapter test':'Start lesson')+' · '+activityName(activity),'launch('+activity+')',true)+
 (completedChapters().length?btn('Practice','practice()'):'')+'</section>')

 tickRewards()
}
if(typeof window!=='undefined')setInterval(tickRewards,1000)
