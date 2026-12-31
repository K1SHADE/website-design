// Miniature landscapes share a 160 × 120 canvas. Their keys are course levels.
const scenery=(()=>{
 const gold='#ffc444',cream='#fff7ce',leaf='#47bd70',dark='#22664e',teal='#22a5a8',blue='#4981dc',sky='#74dcf6',ink='#233f64',red='#ff7051',pink='#ff91ba',wood='#ac643f',white='#fff',purple='#8769db'
 const path=(d,f)=>`<path d="${d}" fill="${f}"/>`
 const line=(d,f,w=4)=>`<path d="${d}" stroke="${f}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
 const dot=(x,y,r,f,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}"/>`
 const rect=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
 const at=(x,y,s,art,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${art}</g>`
 const face=dot(-10,0,3,ink,4)+dot(10,0,3,ink,4)+line('M-4 5q4 5 8 0',ink,2)
 const star=path('M0-14 4-4 14 0 4 4 0 14-4 4-14 0-4-4Z',gold)
 const bush=path('M-18 0Q-27-21-7-10Q-12-40 3-24Q9-21 6-10Q24-26 18 0Z',leaf)
 const tree=rect(-5,-49,10,50,4,wood)+dot(0,-50,25,leaf,28)
 const pine=rect(-5,-47,10,48,3,wood)+path('M0-87-27-16H27Z',dark)+path('M0-87-23-35H23Z',leaf)+path('M0-87-15-55H15Z','#98e077')
 const flower=(color)=>line('M0 0V-34',dark)+at(0,-3,.62,bush)+Array.from({length:7},(_,i)=>at(0,-38,1,dot(0,-12,8,color),i*360/7)).join('')+dot(0,-38,11,gold)
 const mushroom=rect(-14,-39,28,40,10,cream)+path('M-35-27Q-25-82 0-79Q28-76 35-27Q0-17-35-27Z',red)+dot(-15,-46,7,white)+dot(7,-65,6,white)+dot(18,-39,5,white)+at(0,-13,.65,face)
 const windowPane=dot(0,0,12,white)+dot(0,0,9,blue)+path('M-8 1Q-9-9 6-7Z',sky)
 const flag=line('M0 0V-45',wood,3)+path('M1-44H34L25-34 34-25H1Z',red)+dot(0,-45,3,gold)
 const rock=path('M-28 0-18-17 0-24 21-17 28 0Z','#7292aa')+path('M-28 0-18-17 0-24 8-15-5 0Z','#b2cdda')
 const house=rect(-27,-46,54,46,5,cream)+rect(-10,-25,20,25,7,wood)+path('M-39-40 0-77 39-40Z',red)+at(0,-50,.65,windowPane)+dot(5,-10,2,gold)
 const cloud=dot(-16,0,16,white,11)+dot(0,-7,18,white)+dot(18,0,16,white,11)+rect(-18,-6,36,17,3,white)
 const bolt=path('M5-24-15 4H-2L-6 24 16-6H4Z',gold)
 const lens=rect(-10,-39,20,49,7,blue)+rect(-16,-47,32,14,4,ink)+rect(-13,5,26,12,4,gold)
 const stand=line('M-22 0L0-39 22 0M0-39V0',ink,6)
 const palm=path('M-4 0Q-1-38-19-61L-9-65Q10-32 6 0Z',wood)+path('M-14-61Q-43-77-53-46Q-32-57-18-56Q-40-48-30-25Q-23-44-11-54Q14-52 22-35Q25-64-14-61Z',dark)+path('M-14-60Q-12-89 18-79L-4-64Q20-76 33-56Q1-62-14-56Q-32-70-47-69Q-30-88-14-60Z',leaf)+dot(-13,-55,6,gold)+dot(-3,-53,5,red)
 const gem=path('M0-64 22-40 16-10 0 0-17-9-22-41Z',purple)+path('M0-64-9-39 0 0 8-39Z',sky)+path('M0-64 22-40 8-39Z',white)
 const tower=rect(-14,-54,28,54,3,cream)+path('M-20-52 0-84 20-52Z',purple)+rect(-4,-42,8,16,4,ink)
 const scenes=[
 ['Mushroom Grove',at(35,86,.69,tree)+at(111,93,.64,mushroom)+at(72,99,.91,mushroom)],
 ['Twin Pines',at(46,96,.74,pine)+at(80,97,1,pine)+at(111,99,.59,tree)],
 ['Sunflower Patch',at(52,95,1.1,flower(white))+at(110,98,.9,flower(pink))+at(80,101,1.5,flower('#ff943d'))],
 ['Forest Cabin',at(117,92,.86,pine)+at(68,98,1,house)+at(35,101,.54,flower(white))],
 ['Frog Pond',dot(80,91,56,sky,14)+dot(78,92,34,leaf,9)+dot(77,73,29,leaf,22)+dot(61,56,12,leaf)+dot(93,56,12,leaf)+dot(61,56,7,white)+dot(93,56,7,white)+dot(61,56,4,ink)+dot(93,56,4,ink)+line('M66 72q11 11 22 0',dark,3)+at(116,96,.53,flower(pink))],
 ['Berry Orchard',at(53,96,.78,tree)+at(90,99,1.12,tree)+[[-16,-49],[6,-62],[12,-41],[-6,-34]].map(([x,y])=>dot(90+x,90+y,5,red)).join('')],
 ['Crystal Hollow',at(60,99,.7,gem,-25)+at(80,99,1.25,gem)+at(104,98,.75,gem,26)],
 ['Camp Cache',at(119,87,.81,pine)+at(55,81,1,flag)+path('M23 97 63 37H88L126 97Z',gold)+path('M23 97 63 37 101 97Z',red)+path('M42 97 63 57 82 97Z',ink)],
 ['Woodland Castle',at(44,96,.79,tower)+at(116,96,.79,tower)+at(80,84,.92,tower)+at(80,100,.82,house)+at(79,26,.47,flag)],
 ['Scout Bot',line('M79 45V25M50 74 35 65M109 74 127 56',ink,6)+dot(79,24,7,red)+rect(59,68,42,30,9,blue)+rect(45,37,70,43,14,white)+rect(51,43,58,31,11,sky)+at(80,56,1,face)+at(80,88,.36,bolt)],
 ['Star Scope',at(80,98,1,stand)+at(80,55,1.22,lens,57)+at(119,21,.6,star)],
 ['Cloud Station',rect(52,59,55,38,8,blue)+at(79,79,.86,windowPane)+dot(67,40,30,ink,8)+at(78,45,1.3,cloud)+at(78,36,.88,face)],
 ['Solar Field',at(110,33,1.5,star)+dot(110,33,14,gold)+at(76,98,.81,stand)+at(74,62,1,rect(-40,-19,80,38,4,blue)+line('M-20-18V18M0-18V18M20-18V18M-39 0H39',sky,2),-12)],
 ['Power Core',rect(51,80,58,19,6,blue)+rect(60,26,40,59,10,ink)+rect(68,19,24,9,4,gold)+rect(65,31,30,49,8,teal)+at(80,55,.85,bolt)],
 ['Signal Peak',at(79,99,1.2,stand)+line('M79 53V37M64 26Q54 37 64 48M94 26Q104 37 94 48M55 17Q37 37 55 57M103 17Q121 37 103 57',blue,5)+dot(79,37,9,red)],
 ['Wind Farm',at(42,96,.58,pine)+line('M82 95V51',ink,8)+[0,120,240].map(a=>at(82,51,1,path('M0 0Q-17-21 0-43L5-13Z',blue),a)).join('')+dot(82,51,9,gold)],
 ['Sky Balloon',line('M64 62 73 90H87L96 62',wood,3)+rect(68,83,24,16,4,wood)+dot(80,42,32,red,33)+dot(80,42,16,gold,33)+at(118,65,.58,cloud)],
 ['Observatory',rect(42,63,76,34,5,white)+at(93,41,.83,lens,39)+path('M38 65A42 40 0 0 1 122 65Z',purple)+line('M80 30V63',ink,8)+rect(35,62,90,8,4,blue)+at(80,84,.83,windowPane)],
 ['Launch Pad',path('M65 56Q42 71 51 94L80 74 109 94Q118 71 95 56Z',red)+path('M80 6Q51 28 65 81H95Q109 28 80 6Z',white)+path('M80 6Q66 17 64 30H96Q94 17 80 6',red)+at(80,48,1,windowPane)+path('M69 80 80 105 91 80Z',gold)+at(51,95,.6,cloud)+at(109,95,.6,cloud)],
 ['Palm Cove',at(63,96,.74,palm)+at(100,96,1,palm)+at(79,99,.56,rock)],
 ['Coral Garden',at(95,97,.8,rock)+line('M63 96V39M63 68Q39 69 39 51M63 58Q84 56 84 29M100 99V60M100 77Q119 77 119 50',red,10)+at(80,99,.66,gem,17)],
 ['Crab Beach',line('M52 86 39 98M108 86 121 98M57 80 33 58M103 80 127 58',red,7)+dot(80,78,32,red,22)+dot(33,54,13,red)+dot(127,54,13,red)+at(80,73,1.16,face)],
 ['Sailboat Bay',line('M79 86V19',wood)+path('M32 83H129L113 100H49Z',red)+path('M73 29V76H34Z',white)+path('M85 24V76H121Z',gold)+at(79,35,.5,flag)],
 ['Pearl Reef',path('M80 91Q8 57 48 36Q54 14 79 26Q106 13 114 39Q150 58 80 91Z',pink)+line('M80 86 50 42M80 86V29M80 86 110 42',cream)+dot(80,81,40,purple,17)+dot(80,69,21,white)+dot(86,62,6,sky)],
 ['Harbor Hut',at(115,91,.92,palm)+at(67,98,.86,house)+at(32,94,.48,flag)],
 ['Beacon Point',at(48,99,.76,rock)+path('M59 99 70 35H90L101 99Z',white)+path('M65 65 67 52H93L95 65ZM60 92 62 78H98L100 92Z',red)+rect(67,20,26,21,4,ink)+rect(71,23,18,14,3,gold)+path('M60 20 80 6 100 20Z',red)+line('M51 30H30M109 30H130',gold)],
 ['Treasure Island',at(48,90,.8,palm)+rect(49,37,75,54,10,wood)+rect(48,61,77,37,5,wood)+rect(48,58,77,8,2,gold)+rect(56,38,7,59,2,gold)+rect(110,38,7,59,2,gold)+rect(78,57,17,19,4,gold)+dot(86,66,4,ink)+at(101,23,1,star)]
 ]
 const pending=new Set()
 function draw(level){
  const [name,art]=scenes[level-1]
  const zone=level<=9?0:level<=19?1:2
  const tint=['#e4f8ed','#e2f5ff','#fff2cf'][zone]
  return `<svg viewBox="0 0 160 120" role="img" aria-label="${name}">${dot(80,60,58,tint)+art}</svg>`

 }
 function reveal(level){
  pending.add(level)
  return `<div class="newScene">${draw(level)}<span>Added to your map<strong>${scenes[level-1][0]}</strong></span></div>`
 }
 function showNew(){
  if(modal.open||document.body.dataset.page!=='learn')return
  for(const level of pending){
   const el=document.querySelector('#landmark-'+level)
   if(!el)continue
   pending.delete(level)
   el.classList.add('appear')
   el.addEventListener('animationend',()=>el.classList.remove('appear'),{once:true})
  }
 }
 modal.addEventListener('close',showNew)
 return {draw,reveal,showNew,name:n=>scenes[n-1][0]}
})()
