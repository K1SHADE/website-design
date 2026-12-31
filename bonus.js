// Optional, untimed memory challenge. Revealing a clue never spends coins.
const arcade=(()=>{
 const has=n=>[2,6,11,16,21,25].includes(n)
 const unlocked=n=>has(n)&&done(course[n-1])
 const invite=n=>btn('Play the Bonus Round','arcade.open('+n+')')
 let round
 function open(n){
  setActivity(course[n-1],null,n)
  if(!unlocked(n))return studyPage('Bonus Chest','<img class="prizeBox" src="chest.svg" alt=""><p>Pass Level '+n+' to play a matching challenge and earn 25 coins.</p>'+btn('Continue Learning','launch('+pending()+')',true))
  const pool=course.slice(0,n).filter(id=>id<24).slice(-2).flatMap(id=>lessonBank[id])
  const cards=[]
  while(cards.length<3)cards.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
  round={n,cards,step:0,order:[0,1,2].sort(()=>Math.random()-.5)}
  ask()
 }
 function ask(feedback=''){
  const {step,cards,order}=round
  studyPage('Bonus Match','<p>Match '+(step+1)+' of 3</p><strong>'+cards[step][0]+'</strong>'+order.map(i=>btn(cards[i][1],'arcade.pick('+i+')')).join('')+'<p role="status">'+feedback+'</p>')
 }
 function pick(i){
  if(i!==round.step){effects.play('miss');return ask('Try another match.')}
  if(++round.step<3){effects.play('hit');return ask()}
  state.arcadeWins??={}
  const paid=state.arcadeWins[round.n]
  if(!paid){state.coins+=25;state.arcadeWins[round.n]=true;render()}
  effects.play('win')
  studyPage('All three matched!','<img class="prizeBox" src="chest.svg" alt=""><p>'+(paid?'Chest already collected. Nice replay!':'You earned 25 coins.')+'</p>'+invite(round.n))
 }
 return {has,unlocked,invite,open,pick}
})()
