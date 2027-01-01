// Responsive navigation shares the same buttons, active states and event badge.
const phoneNav=matchMedia('(max-width:700px)')
const compactNav=matchMedia('(max-width:1060px)')
const moreMenu=$('#moreMenu'), moreButton=$('#moreButton')
const progressButton=$('#mainNav [data-icon=clockfire]'),rankingButton=$('#mainNav [data-icon=ranks]')
const extraPages=[$('#eventsButton'),$('#mainNav [data-icon=shop]'),$('#resourcesLabel'),$('#mainNav [data-icon=paperwork]'),$('#siteLinks')]
const railSwitch=$('.railSwitch'),railHint=$('#railHint')
const railKey='cache-ai-navigation'
let railPreference=readValue(railKey)
function closeMenus(){
 document.querySelectorAll('.pathActions :popover-open,#moreMenu:popover-open').forEach(menu=>menu.hidePopover())
 railHint.hidden=true
}
function syncMoreButton(){
 const active=moreMenu.querySelector('[aria-current=page]')
 moreButton.classList.toggle('selected',!!active)
 moreButton.setAttribute('aria-label',active?'More, '+active.getAttribute('aria-label')+' selected':'More')
}
function syncNav(){
 closeMenus()
 const mobile=phoneNav.matches
 if(mobile){
  progressButton.before(rankingButton)
  moreMenu.append(...extraPages)
 }else if(moreMenu.contains(extraPages[0])){
  moreButton.before(rankingButton,...extraPages)
 }
 const collapsed=!mobile&&(railPreference?railPreference==='compact':compactNav.matches)
 document.body.classList.toggle('compactRail',collapsed)
 const label=collapsed?'Expand sidebar':'Collapse sidebar'
 railSwitch.setAttribute('aria-label',label)
 railSwitch.setAttribute('aria-expanded',String(!collapsed))
 railSwitch.title=label
 syncMoreButton()
}
railSwitch.onclick=()=>{
 railPreference=document.body.classList.contains('compactRail')?'wide':'compact'
 writeValue(railKey,railPreference)
 syncNav()
}
phoneNav.addEventListener('change',syncNav)
compactNav.addEventListener('change',syncNav)
syncNav()

// The label floats outside the scrollable sidebar in icon mode.
function railLabel(event){
 const row=event.target.closest('button')
 if(!row || !document.body.classList.contains('compactRail') || modal.open || row===railSwitch)return
 const box=row.getBoundingClientRect()
 railHint.textContent=row.getAttribute('aria-label')
 railHint.style.top=(box.top+box.height/2)+'px'
 railHint.hidden=false
}
const sideNav=$('.sidebar')
for(const type of ['pointerover','focusin'])sideNav.addEventListener(type,railLabel)
for(const type of ['pointerout','focusout','scroll','click'])sideNav.addEventListener(type,()=>railHint.hidden=true,true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')railHint.hidden=true})
