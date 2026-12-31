// Short synthesized interface effects. No audio plays before a user gesture.
const effects=(()=>{
 let context,master
 const volume=()=>state.volume??55
 const level=()=>state.sound?volume()/100:0
 function sync(){
  if(master)master.gain.setTargetAtTime(level(),context.currentTime,.008)
 }
 // [start, initial Hz, final Hz, duration, amplitude, waveform]
 const cues={
  tap:[[0,530,370,.045,.06]],
  open:[[0,280,760,.115,.11]],
  slide:[[0,440,620,.055,.05],[.025,660,840,.052,.035]],
  lock:[[0,170,85,.075,.12,'triangle'],[.09,190,95,.065,.09,'triangle']],
  miss:[[0,360,180,.19,.1,'triangle']],
  hit:[[0,590,885,.095,.1],[.055,1170,1180,.15,.06]],
  coin:[[0,1120,1120,.09,.08],[.07,1560,1560,.24,.065],[.07,3120,3120,.12,.018]],
  piece:[[0,210,135,.065,.14,'triangle'],[.055,720,1220,.14,.09]],
  equip:[[0,450,940,.1,.08],[.065,960,1320,.12,.045]],
  win:[[0,240,560,.17,.09],[.09,660,660,.33,.075],[.09,990,990,.35,.05],[.155,1320,1320,.34,.04]],
  chapter:[[0,175,525,.24,.12,'triangle'],[.13,525,525,.52,.085],[.13,785,785,.45,.065],[.18,1050,1050,.45,.05],[.24,1580,1580,.39,.035]]
 }
 function play(name,delay=0,pitch=1){
  if(!level()||!cues[name])return
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  try{
   if(!context||context.state==='closed'){
    context=new Audio()
    master=context.createGain()
    master.gain.value=level()
    master.connect(context.destination)
   }
   if(context.state!=='running')context.resume().catch(()=>{})
   const start=context.currentTime+delay
   for(const [offset,from,to,length,amp,type] of cues[name]){
    const osc=context.createOscillator(),env=context.createGain(),t=start+offset
    osc.type=type||'sine'
    osc.frequency.setValueAtTime(from*pitch,t)
    osc.frequency.exponentialRampToValueAtTime(to*pitch,t+length*.75)
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(amp,t+.006)
    env.gain.exponentialRampToValueAtTime(.0001,t+length)
    osc.connect(env);env.connect(master)
    osc.onended=()=>{osc.disconnect();env.disconnect()}
    osc.start(t);osc.stop(t+length+.005)
   }
  }catch{/* Audio support must never block a lesson. */}
 }
 return {play,sync,volume}
})()
function speaker(){
 const label=state.sound&&effects.volume()>0?'Mute Sound Effects':'Enable Sound Effects'
 return `<button class="speaker" aria-label="${label}" title="${label}" onclick="toggleSound()"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="${state.sound&&effects.volume()>0?'M16 8q3 4 0 8M19 5q6 7 0 14':'M16 10l5 5m0-5-5 5'}"/></svg></button>`
}
function toggleSound(fromSettings=false){
 state.soundConfigured=true
 if(!effects.volume()){
  if(!fromSettings||!state.sound)state.volume=state.lastVolume||55
  state.sound=!fromSettings||!state.sound
 }else state.sound=!state.sound
 save()
 effects.sync()
 if($('#level .speaker'))$('#level .speaker').outerHTML=speaker()
 if(fromSettings){
  settings()
  document.querySelector('[onclick="toggleSound(true)"]')?.focus()
 }else $('#level .speaker')?.focus()
 effects.play('hit')
}
function paintVolume(input){
 const amount=input.value+'%'
 input.style.setProperty('--volume',amount)
 input.nextElementSibling.textContent=amount
 input.setAttribute('aria-valuetext',amount)
}
function rememberVolume(){
 if(effects.volume()>0)state.lastVolume=effects.volume()
}
function adjustVolume(input){
 const wasSilent=effects.volume()===0
 if(!wasSilent&&Number(input.value)===0&&!state.lastVolume)rememberVolume()
 state.volume=Number(input.value)
 if(wasSilent!==(state.volume===0))if($('#level .speaker'))$('#level .speaker').outerHTML=speaker()
 paintVolume(input)
 effects.sync()
 save()
}
function soundSettings(){
 return settingSwitch('Sound Effects',state.sound,'toggleSound(true)')+(state.sound?`<label class="volume">Volume<input type="range" min="0" max="100" aria-label="Volume" aria-valuetext="${effects.volume()}%" style="--volume:${effects.volume()}%" value="${effects.volume()}" onpointerdown="rememberVolume()" oninput="adjustVolume(this)" onchange="rememberVolume();save();effects.play('hit')"><output>${effects.volume()}%</output></label>`:'')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,#roads a')
 if(!b||b.matches(':disabled,.speaker,.node,.answerGrid button,.product button,[onclick*="toggleSound"],[onclick^="launch("]'))return
 effects.play(b.matches('.controls button')?'slide':b.matches('.primary')?'open':'tap')
},true)
