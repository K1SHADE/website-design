// A private, deterministic ladder. Only the learner's existing XP changes.
const ranks=(()=>{
 const bots=[
  ['Nova',1490],['Pixel',1360],['Orbit',1230],['Mochi',1120],['Astro',1000],
  ['Pepper',900],['Ziggy',810],['Pip',730],['Comet',650],['Echo',570],
  ['Pebble',490],['Boba',420],['Mango',350],['Sprout',290],['Fig',230],
  ['Byte',180],['Sunny',130],['Doodle',90],['Fizz',50],['Bean',20]
 ].map(([name,xp],id)=>({name,xp,id}))
 const xp=()=>state.total||0
 const position=()=>1+bots.filter(b=>b.xp>xp()).length
 const targetBot=()=>bots[position()-2]
 function goal(){
  const b=targetBot()
  return b?(b.xp-xp())+' XP to pass '+b.name:'You’re in first place!'
 }
 function summary(){const el=document.querySelector("#rankLink"); if(el)el.textContent="Rank #"+position()+" · "+goal()}
 function result(start){
  const moved=start-position()
  const text=moved>0?'Up '+moved+' '+(moved===1?'place':'places')+'! Now #'+position():'Rank #'+position()
  return `<button class="rankResult ${moved>0?'promoted':''}" onclick="ranks.open()">${art('cup')}<span><strong>${text}</strong><small>${goal()}</small></span>${icon('down')}</button>`
 }
 function avatar(entry){
  if(entry.you)return portrait()
  const ids=['luna','bot1','planet','panda','peaks','fox','cat','cache','night','bot0','penguin','bunny','bear','frog','bot4','cache','waves','bot2','cache','cat']
  return portrait(ids[entry.id],entry.id===7?111:entry.id===15?222:0)
 }
 function open(refresh=false){
  const rank=position(),next=pending(),score=xp(),b=targetBot()
  const entries=bots.slice()
  entries.splice(rank-1,0,{name:displayName(),xp:score,you:true})
  const crown=`<svg class="winnerCrown" viewBox="0 0 44 28" aria-hidden="true">
    <path fill="#ffc43c" d="M6 23 2 6 14 13 22 2 30 13 42 6 38 23Z"/>
    <path fill="#fff0a1" d="M6 23 14 13 22 2 17 23ZM22 2 30 13 38 23 27 23Z"/>
    <rect x="6" y="22" width="32" height="5" rx="2" fill="#ffa922"/>
    <g fill="#ffda65"><circle cx="3" cy="6" r="3"/><circle cx="41" cy="6" r="3"/><circle cx="22" cy="3" r="3"/></g>
   </svg>`
  const podium=[1,0,2].map(i=>{
   const e=entries[i]
   return `<div class="place place${i+1}">${i===0?crown:''}${avatar(e)}<strong>${e.name}</strong><small>${e.xp.toLocaleString('en-US')} XP</small><b>#${i+1}</b></div>`
  }).join('')
  const rows=entries.map((e,i)=>`<li ${e.you?'aria-current="true"':''}><span>#${i+1}</span>${avatar(e)}<strong>${e.name}</strong><small>${e.xp.toLocaleString('en-US')} XP</small></li>`).join('')
  const low=bots[rank-1]?.xp||0
  const progress=b?bar(score-low,b.xp-low,'var(--accent)'):''
  const count=b?(b.xp-score)/10:0
  const hint=b?count+' correct '+(count===1?'answer':'answers'):'New XP adds to your lead.'
  const action=next===undefined?btn('Play a Practice Round','practice()',true):btn((next>=24?'Start chapter test':'Start lesson')+' · '+activityName(next),'launch('+next+')',true)
  const oldScroll=refresh?$('.standings').scrollTop:null
  displayPage('leaderboard',`<div class="rankBoard">
   <div class="rankPersonal">
    <div class="podium" role="group" aria-label="Top three">${podium}</div>
    <section class="rankGoal">
     <div class="yourRank">
      ${portrait()}<div><small>Your rank</small><strong>#${rank} <span>of ${entries.length}</span></strong></div>
      <span>${draw('zap')}${score.toLocaleString('en-US')} XP</span>
     </div>
     ${progress}
     <div class="goalNote"><strong>${goal()}</strong><small>${hint}</small></div>
     ${action}
    </section>
   </div>
   <section class="rankList">
   <div class="rankHead"><h2>Standings</h2><button onclick="ranks.locate()" aria-controls="rankingsList">${icon('search')} Find me</button></div>
   <ol id="rankingsList" class="standings" aria-label="Rankings by total XP" tabindex="0">${rows}</ol>
   <small class="rule">You’re ranked against virtual learners. Earn 10 XP per correct answer. You win ties.</small>
   </section>
  </div>`)
  if(refresh)$('.standings').scrollTop=oldScroll
  else locate()
 }
 function locate(){
  const list=$('.standings'),self=list.querySelector('[aria-current]')
  list.scrollTop=self.offsetTop-(list.clientHeight-self.offsetHeight)/2
 }
 return {position,open,locate,summary,result}
})()
