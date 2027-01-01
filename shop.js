const coin='<span class="coin" aria-hidden="true"></span>'
const categories={theme:'Themes',trail:'Map Styles',avatar:'Avatars'}
const items=[
 ...portraits.map(row=>['avatar',...row]),
 ['theme','forest','Forest',0,'#51c52e','#e5f9de',0],
 ['theme','ocean','Ocean',30,'#1474bf','#def5ff',90],
 ['theme','iris','Lavender',50,'#7950c6','#eee6ff',156],
 ['theme','peach','Sunset',60,'#be5133','#ffe7ce',-102],
 ['trail','dots','Meadow',0],
 ['trail','frost','Frost',null],
 ['trail','graph','Graph Paper',15],
 ['trail','stars','Starry Night',40],
 ['trail','honey','Honeycomb',35]
]
function daily(){
 return [
  ['bolt','Earn 30 XP',state.answers*10,30,'#ffc126',20],
  ['book','Pass 2 different lessons',state.today,2,'#5299ff',40],
  ['target','Get 5 correct answers',state.answers,5,'#ff726e',25]
 ]
}
const starterCoins=100
function updateWallet(){
 state.coins??=0
 if(!state.starterCoinsGranted){
  state.coins+=starterCoins
 }else if(state.starterCoinsGranted===true&&state.coins===1000&&!state.done.length&&
          !state.total&&!state.answers&&!state.owned?.length&&!state.claimed?.length){
  // Only convert untouched legacy starter wallets. Preserve earned and spent balances.
  state.coins=starterCoins
 }
 state.starterCoinsGranted=starterCoins
 state.owned??=[]
 state.equipped??={theme:'forest',trail:'dots',skin:'green'}
 // Older saves used a single Cache avatar plus a separate mascot color.
 const outfit=state.equipped
 if(!cacheHue.has(outfit.skin))outfit.skin='green'
 if(!portraits.some(([id])=>id===outfit.avatar))outfit.avatar=outfit.skin
 if(cacheHue.has(outfit.avatar))outfit.skin=outfit.avatar
 for(const [type,fallback] of Object.entries({theme:'forest',trail:'dots'})){
  if(!items.some(([category,id])=>category===type&&id===state.equipped[type]))state.equipped[type]=fallback
 }
 state.claimed??=[]
 state.lessonIds??=[]
 if(state.date!==day()){
  state.date=day()
  state.today=state.answers=0
  state.claimed=[]
  state.lessonIds=[]
 }
 const earned=daily().filter(([id,,value,goal])=>value>=goal&&!state.claimed.includes(id))
 for(const [id,,,,,amount] of earned){
  state.coins+=amount
  state.claimed.push(id)
 }
 return earned
}
function renderShopUI(){
 $('.sidePortrait').innerHTML=$('.tools .avatar').innerHTML=portrait()
 const wallet=$('#wallet')
 wallet.innerHTML=coin+state.coins.toLocaleString('en-US')
 wallet.setAttribute('aria-label',state.coins+' coins. Open Shop')
 $('#quests').innerHTML=daily().map(([id,title,value,goal,color,amount])=>{
  const paid=state.claimed.includes(id)
  return `<button class="quest" onclick="showQuests()" title="${amount} coins">${art(id)}<span><strong>${title}</strong><span class="track">${bar(value,goal,color)}<span>${Math.min(value,goal)}/${goal}</span></span></span></button>`
 }).join('')
 const {theme,trail,skin}=state.equipped
 const root=document.body
 const palette=items.find(x=>x[1]===theme)
 root.dataset.theme=theme
 root.dataset.trail=trail
 root.style.setProperty('--accent',palette[4])
 root.style.setProperty('--soft',palette[5])
 root.style.setProperty('--hue',palette[6]+'deg')
 root.style.setProperty('--skin',cacheHue.get(skin)+'deg')
}
function rewardNotice(earned){
 return earned.map(([,title,,,,value])=>`<div class="reward">${coin}<div>+${value} coins<small>${title} completed</small></div></div>`).join('')
}
function sample([type,id,,price,color,soft]){
 if(type==='avatar')return '<div class="sample portrait">'+portrait(id)+'</div>'
 if(type==='theme')return `<div class="sample themeView" style="background:${soft};color:${color}">
  <svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <circle cx="161" cy="42" r="19" fill="#fffef4"/>
   <g fill="currentColor">
    <path d="M0 63 30 44 59 61 110 23 183 68 221 44 240 55V120H0Z" opacity=".26"/>
    <path d="M76 48 110 23 142 43 117 36 110 42 104 36Z" fill="white" opacity=".83"/>
    <path d="M0 70Q45 50 105 76T240 58V120H0Z" opacity=".56"/>
    <path d="M0 82Q63 107 140 79T240 77V120H0Z"/>
    <path d="M41 90 52 54 63 95M59 95 67 68 75 96M173 74 180 51 187 74M185 73 196 39 207 77"/>
    <path fill="#fff" opacity=".22" d="M0 98Q90 124 191 87Q156 111 132 120H0Z"/>
    <path d="M58 26q6 0 8 5 3-5 8-5m6-7q4 0 6 4 2-4 6-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
   </g>
  </svg></div>`
 return `<div class="sample" data-trail="${id}"><svg viewBox="0 0 120 68" aria-hidden="true"><path d="M21 20 C102 4 9 64 99 48" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 8" fill="none"/><circle cx="21" cy="20" r="9" fill="currentColor"/><circle cx="99" cy="48" r="9" fill="currentColor"/></svg></div>`
}
function shop(type='theme',message='',persist=true){
 modal.dataset.category=type
 render(persist)
 const switching=document.activeElement?.closest('.store .tabs')
 const tabs=Object.entries(categories).map(([k,t])=>`<button aria-pressed="${type===k}" onclick="shop('${k}')">${t}</button>`).join('')
 const available=items.filter(x=>x[0]===type&&(x[3]!==null||state.owned.includes(x[1])))
 const count=available.filter(item=>!item[3]||state.owned.includes(item[1])).length
 const cards=available.map(item=>{
  const [,id,name,cost]=item
  const active=state.equipped[type]===id,owned=!cost||state.owned.includes(id)
  const short=cost-state.coins
  const label=active?icon('check')+'In use':owned?'Equip':short>0?coin+cost:'Buy '+coin+cost
  const status=owned?(cost===null?'Winter Rescue':cost?'Owned':'Free'):short>0?short+' more coins needed':''
  const condition=active?'active':owned?'owned':short>0?'short':'available'
  return `<div data-item="${id}" data-condition="${condition}" class="product ${active?'active':''}">${sample(item)}
   <div class="productInfo"><strong>${name}</strong>${status?'<small>'+status+'</small>':''}</div>
   <button aria-label="${name}, ${active?'in use':owned?'equip':'buy and equip for '+cost+' coins'}" ${active||(!owned&&short>0)?'disabled':''} onclick="equip('${id}')">${label}</button>
  </div>`
 }).join('')
 displayPage('shop',`<div class="shopBar"><div class="tabs" role="group" aria-label="Shop categories">${tabs}</div>
 <span class="ownedCount">${count} of ${available.length} owned</span></div>
 <div role="status" class="receipt">${message?icon('check')+message:''}</div>
 <div class="catalog" data-category="${type}">${cards}</div>
 <details class="shopHelp"><summary>How coins and purchases work</summary>
 Earn coins from daily quests and streak rewards. Purchases equip automatically. Switch between owned items for free.</details>`)
 if(switching)$('.store .tabs [aria-pressed=true]').focus({preventScroll:true})
}
function equip(id){
 const item=items.find(x=>x[1]===id)
 if(!item||(item[3]===null&&!state.owned.includes(id)))return
 const [type,,name,cost]=item
 const buying=cost&&!state.owned.includes(id)
 if(buying){
  if(state.coins<cost)return shop(type,'You need more coins.')
  const button=$('[data-item="'+id+'"] button')
  if(button&&!button.dataset.confirm){
   button.dataset.confirm='1'
   button.innerHTML='Confirm '+coin+cost
   button.setAttribute('aria-label','Confirm buying '+name+' for '+cost+' coins')
   button.focus({preventScroll:true})
   return
  }
  state.coins-=cost
  state.owned.push(id)
 }
 const focused=$('.catalog button:focus-visible')
 const scroll=$(".catalog").scrollTop
 state.equipped[type]=id
 effects.play(buying?'coin':'equip')
 save()
 shop(type,name+' equipped.'+(buying?' Spent '+cost+' coins.':''))
 $('.catalog').scrollTop=scroll
 if(focused){
  const selected=$('.product.active')
  selected.tabIndex=-1
  selected.focus({preventScroll:true})
 }
}
