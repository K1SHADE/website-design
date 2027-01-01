// Profile icons share the same drawing in the shop, header and standings.
// Keep the original color IDs so existing purchases stay available.
const cacheColors=[
 ['green','Lime',0,0],['blue','Lagoon',20,111],
 ['berry','Berry',45,222],['gold','Mango',30,-50]
]
const cacheHue=new Map(cacheColors.map(([id,,,hue])=>[id,hue]))
const portraits=[
 ...cacheColors,
 ['fox','Fox',40],['panda','Panda',45],['luna','Luna',65],
 ['cat','Tabby',25],['penguin','Penguin',40],['frog','Frog',25],['bunny','Bunny',30],
 ['bear','Cub',35],['planet','Saturn',60],['peaks','Summit',55],['waves','Sunset',55],
 ['night','Midnight',50],['bot0','Violet',30],['bot1','Aqua',30],['bot2','Ember',30],['bot4','Mint',30]
]
function portrait(id=state.equipped.avatar,skin){
 if(cacheHue.has(id))skin=cacheHue.get(id)
 if(id?.startsWith('bot'))return robotIcon(Number(id.slice(3)))
 const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
 const stroke=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
 const pair=fn=>fn+'<g transform="translate(64 0) scale(-1 1)">'+fn+'</g>'
 const svg=(bg,body)=>`<svg aria-hidden="true" class="botFace" viewBox="0 0 64 64" style="background:${bg}">${body}</svg>`
 const ink='#242239',cream='#fff6da',sun='#ffd36f',pink='#ff989d'
 const stars=path('M14 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM48 34l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z',cream)+circle(42,10,2,sun)+circle(21,51,2,cream)
 if(id==='planet')return svg('#30265c',stars+circle(32,31,18,'#fa8186')+stroke('M15 28Q34 26 43 18',sun,5)+stroke('M14 31C-6 50 60 27 57 21Q56 18 49 20',cream,4))
 if(id==='luna')return svg('#403482',stars+path('M35 12A21 21 0 1 0 53 43Q24 47 35 12',sun)+circle(46,22,4,cream))
 if(id==='night')return svg('#1d2150',stars+circle(36,22,9,cream)+path('M0 46L39 29 66 43V65H0Z','#796ae4')+path('M0 39L42 51 64 43V65H0Z','#393069')+pair(path('M12 29L5 51H19Z','#151936')))
 if(id==='peaks')return svg('#96e9ff',circle(47,19,10,sun)+path('M0 51L17 24 40 52 64 31V64H0Z','#4582ad')+path('M0 62L33 11 68 63Z','#245081')+path('M33 11L19 33 28 29 33 35 38 29 47 32Z','white')+path('M0 50Q30 65 64 43V65H0Z','#289894'))
 if(id==='waves')return svg('#ff9e94',circle(32,31,16,sun)+path('M0 34H64V64H0Z','#245492')+stroke('M0 39Q10 43 21 39T42 39T64 39M9 48Q20 52 30 48T54 48','#59dbde',4)+stroke('M24 36H40',cream,3))
 const animal={
  fox:['#ffe0a3','#f47939'],cat:['#bde6fa','#ffb543'],panda:['#ace6d8','white'],
  bear:['#ffe4be','#b9744b'],bunny:['#ffc9df','white'],frog:['#d5f3b9','#74ce64'],penguin:['#a2e3fa','#243955']
 }[id]
 if(!animal)return `<span class="botFace learner" ${skin==null?'':'style="--skin:'+skin+'deg"'}><img src="cache.png" alt=""></span>`
 const [bg,fur]=animal
 let ears='',mark='',nose=path('M27 41Q32 39 37 41Q32 50 27 41',ink)
 let y=35
 if(id==='cat'||id==='fox'){
  ears=pair(path('M11 30L10 8Q20 10 28 20Z',fur)+path('M14 23V14L22 20Z',pink))
  mark=id==='fox'?pair(path('M8 34Q22 31 32 45V57Q9 55 8 34',cream)):stroke('M32 16V24M24 17L25 22M40 17L39 22','#ca702b',4)
 }else if(id==='bunny'){
  ears=pair(stroke('M20 25L16 10','white',13)+stroke('M20 25L16 10',pink,6))
  nose=circle(32,42,3,pink)
 }else if(id==='frog'){
  ears=pair(circle(20,23,13,fur))
  mark=pair(circle(20,24,9,'white'))
  y=24
  nose=stroke('M24 38Q32 47 40 38',ink,3)
 }else if(id==='penguin'){
  mark=pair(circle(24,34,13,cream))+circle(32,44,13,cream)
  nose=path('M24 39Q32 34 40 39L32 47Z','#ff982a')
 }else{
  ears=pair(circle(16,19,10,id==='panda'?ink:fur)+circle(16,19,5,pink))
  mark=id==='panda'?pair(circle(20,34,9,ink)):circle(32,43,10,cream)
 }
 const eyes=pair(circle(20,y,4,id==='panda'?'white':ink)+circle(21,y-1,1.4,id==='panda'?ink:'white')+circle(16,y+8,3,pink))
 return svg(bg,ears+path('M8 36Q8 15 32 15T56 36Q58 56 32 57Q6 56 8 36',fur)+mark+eyes+nose)
}
function robotIcon(i){
  const hue=[266,188,22,342,150,216,43][i%7]
  const ears=['M21 15V5','M12 16 7 7M30 16 35 7','M7 22H3M35 22H39'][i%3]
  const eyes=['M15 22v2m12-2v2','M13 23q2-5 5 0m6 0q2-5 5 0','M13 22h4m9-1v3'][i%3]
  return `<svg class="botFace" aria-hidden="true" style="--h:${hue}" viewBox="0 0 42 42"><path d="${ears}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="5" y="11" width="32" height="25" rx="${i%2?8:12}" fill="currentColor"/><rect x="8" y="15" width="26" height="16" rx="8" fill="#1c3050"/><path d="${eyes}" fill="none" stroke="#c2fff4" stroke-width="2.8" stroke-linecap="round"/><path d="M19 26q2 2 4 0" stroke="white" fill="none"/>${i%3===0?'<circle cx="21" cy="5" r="3" fill="#ffa733"/>':''}</svg>`
 }
