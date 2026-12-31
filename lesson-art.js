// The subjects share a horizon at y=130 in a 180 × 148 frame.
// Use the same lesson IDs as lessons[] so reordering the course moves its artwork.
const lessonArt=(()=>{
 const ink='#183d50',sea='#317870',mint='#94ddbe',ivory='#fff9e5',gold='#ffbf55',red='#df6344',
       blue='#366595',ice='#95daeb',plum='#504573',rose='#f19678'
 const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
 const pen=(d,c=ink,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
 const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const at=(x,y,s,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${art}</g>`
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const sparkle=(x,y,s=1)=>at(x,y,s,path('M0-14Q1-1 12 0Q1 1 0 14Q-1 1-12 0Q-1-1 0-14',ivory))
 const check=pen('M-11 0l8 8 15-17',ivory,6)
 const pine=path('M-13 0L0-58 13 0Z',sea)
 const grove=at(63,144,.82,pine)+at(91,145,1.37,pine)+at(122,146,.66,pine)
 const mast=box(85,86,10,63,ink)
 const robot=pen('M0-34V-52',ink,5)+dot(0,-54,7,red)+box(-54,-11,108,23,ink,7)+
   box(-46,-32,92,68,ivory,20)+box(-36,-22,72,45,ink,15)+pen('M-15-5v10M15-5v10',mint,7)
 const speech=path('M-38-28H38Q48-28 48-18V16Q48 26 38 26H-14L-32 40V26H-38Q-48 26-48 16V-18Q-48-28-38-28',ivory)
 const page=box(-36,-47,72,94,ivory,5)+path('M13-47H36V-24Z',ice)
 const scan=pen('M-24 24L-49 49',ink,12)+dot(0,0,35,ink)+dot(0,0,28,ice)
 const flag=pen('M0 0V-90',ink,5)+path('M2-90H49L34-73 49-56H2Z',red)
 const lock=pen('M-20 0V-25a20 20 0 0 1 40 0V0',ink,10)+box(-34,-9,68,52,gold,9)+dot(0,11,7,ink)+pen('M0 11V25',ink,6)
 const turbine=path('M-5 0L-2-77H2L5 0Z',ivory)+repeat(3,i=>at(0,-77,1,path('M0 0L-5-11 0-56 4-12Z',ivory),i*120+16))+dot(0,-77,5,red)
 const checkpoint=path('M8 149L81 67 170 149Z',ink)+path('M49 104L81 67 118 101 89 92 78 99 74 91Z',ivory)+at(81,72,.68,flag)
 const art=[
  // AI fundamentals: a friendly machine, human reasoning, conversation and logic.
  box(53,109,74,40,sea,17)+at(90,71,1,robot)+sparkle(151,39,.8),
  path('M34 148V110Q4 88 20 57Q36 26 62 41Q78 47 78 68L88 85H77V104H62V148',sea)+
   path('M46 79Q32 80 34 70Q24 59 38 55Q42 43 53 50Q64 48 65 60Q77 72 61 76L53 85Z',gold)+
   pen('M36 68Q48 70 47 57M56 76Q53 63 64 61',sea,3)+at(131,83,.73,robot)+box(112,109,38,40,ivory),
  // The Turing test: identical messages from two hidden speakers.
  pen('M51 97V144M126 115V147',ink,6)+at(55,59,.94,speech+repeat(3,i=>dot(-20+20*i,0,5,sea)))+
   at(123,88,.9,path('M-43-25H43V21H28V35L10 21H-43Z',ink)+repeat(3,i=>dot(-18+18*i,-1,5,ivory))),
  // A decision tree with two different outcomes.
  pen('M90 147V98M90 63V76H39V91M90 76H141V91',ink,6)+path('M90 12L120 40 90 68 60 40Z',gold)+
   box(69,91,42,30,ivory,4)+dot(39,102,17,sea)+at(39,102,.8,check)+dot(141,102,17,red)+pen('M135 96l12 12m0-12l-12 12',ivory,4),
  // Machine learning: fitting a line to examples.
  mast+box(23,28,134,91,ink,9)+pen('M40 95L140 49',mint,4)+
   [[48,78],[70,94],[76,69],[100,76],[109,51],[134,64]].map(([x,y])=>dot(x,y,5,gold)).join(''),
  // An agent makes its way up to the reward.
  path('M12 148V117H61V96H104V73H151V148',sea)+at(40,99,.46,robot)+at(123,75,.66,flag)+
   pen('M68 72L92 48M76 48H92V64',ivory,5),
  // Neural networks: a small fully connected model.
  mast+repeat(2,i=>repeat(3,j=>pen('M33 '+(54+i*44)+'L90 '+(33+j*42)+' 147 '+(54+i*44),sea,3)))+
   repeat(3,i=>dot(90,33+i*42,11,ink))+repeat(2,i=>dot(33,54+i*44,11,ivory)+dot(147,54+i*44,11,red)),
  // Everyday AI: a connected home.
  box(44,83,92,66,ivory)+path('M29 87L90 46 151 87Z',red)+box(60,101,23,47,ink)+box(99,99,20,20,sea)+
   pen('M63 24Q90 3 117 24M76 34Q90 22 104 34',sea,5)+dot(90,42,3,ink),

  // Practical tools: prompt, verification, vision and interpreting data.
  mast+at(85,69,1.22,speech+pen('M-31-10l11 10-11 10M-8 10H10',blue,5))+
   at(134,85,1,box(-7,-43,14,61,gold,2)+path('M-7 18L0 33 7 18Z',ink)+box(-7,-43,14,10,red),32),
  at(81,88,1.1,page+pen('M-23-23H8M-23-8H18M-23 7H4',blue,5))+at(115,70,.91,scan+dot(0,0,26,sea)+check),
  // A camera with a large aperture and crop marks.
  mast+box(31,53,118,68,blue,9)+path('M52 56L62 38H105L114 56Z',blue)+dot(90,86,30,ivory)+dot(90,86,22,ink)+dot(90,86,13,ice)+dot(97,79,5,ivory)+dot(133,65,5,gold)+
   pen('M20 52V30H42M138 30H160V52',ink,4),
  // Data skyline with a trend line.
  repeat(4,i=>box(22+36*i,[107,79,93,59][i],26,100,[blue,ivory,blue,red][i],3))+
   pen('M34 87L71 53 106 68 146 25M126 26H146V46',ink,5),
  // Preparation: messy samples are filtered into one clean dataset.
  dot(48,36,8,blue)+box(77,17,15,15,red,2)+dot(121,35,9,gold)+dot(96,44,5,sea)+
   path('M25 55H155L102 99V114H78V99Z',ink)+box(33,55,114,7,ice,3)+repeat(3,i=>box(62+21*i,121,14,21,ivory,2)),
  // Coding workbench.
  box(52,97,76,50,blue)+box(24,34,132,86,ink,8)+box(24,34,132,18,ivory,6)+
   repeat(3,i=>dot(35+11*i,43,3,[red,gold,sea][i]))+pen('M64 71L49 84 64 97M116 71L131 84 116 97',ice,6)+pen('M97 65L83 103',gold,5)+box(14,116,152,9,ivory,4),
  // Model evaluation: test cases and a result gauge.
  box(47,36,87,113,ivory,8)+box(68,26,45,18,ink,5)+
   repeat(3,i=>at(69,64+i*24,.59,pen('M-10 0l7 7 13-15',sea,7)+pen('M23 0H76',blue,6))),
  // Model training console.
  mast+box(33,28,114,98,blue,10)+repeat(3,i=>pen('M54 '+(51+26*i)+'h72',ivory,5)+dot([74,112,90][i],51+26*i,10,[gold,ice,rose][i])),
  // The development lifecycle loops back from deployment to design.
  mast+at(90,73,1,repeat(3,i=>at(0,0,1,pen('M-41-21Q-23-55 18-42',blue,7)+path('M11-57L34-34 3-30Z',blue),120*i)))+
   box(72,55,36,36,ivory,7)+box(81,64,18,18,red,3),

  // Ethics: fairness, privacy and protection.
  pen('M90 147V37M35 51H145',plum,7)+dot(90,37,9,gold)+
   repeat(2,i=>at(36+108*i,52,1,pen('M-26 44L0 0 26 44',plum,3)+path('M-30 43H30Q27 65 0 65Q-27 65-30 43',i?plum:ivory))),
  box(44,124,92,26,plum)+at(90,77,1.17,lock),
  mast+path('M90 18Q119 39 144 38Q144 104 90 128Q36 104 36 38Q61 39 90 18',plum)+
   path('M90 31Q110 45 132 48Q127 94 90 114Z','#786da4')+at(90,71,1.56,check),
  // Deepfakes: a divided face inside a video frame.
  mast+box(24,32,132,92,plum,9)+dot(90,77,35,ivory)+path('M90 42A35 35 0 0 1 90 112Z',rose)+
   dot(76,71,4,ink)+box(101,66,8,8,ink)+pen('M72 85Q78 94 88 91M95 90H107V84',ink,4)+
   box(116,51,14,8,plum)+box(126,61,13,8,rose)+box(112,94,21,7,plum)+box(130,99,15,7,rose),
  // Citation and authorship.
  box(57,102,66,46,plum)+path('M24 43Q65 33 90 54Q115 33 156 43V114Q119 106 90 126Q61 106 24 114Z',ivory)+
   pen('M90 55V122M40 65L72 70M40 81L72 86',plum,4)+at(133,58,1,box(-7,-41,14,73,red)+path('M-7 32L0 46 7 32Z',ink),30),
  // Work and automation.
  pen('M60 83V62H93V83',plum,7)+box(22,73,109,74,plum,9)+box(22,73,109,33,red,7)+box(68,96,17,17,gold,2)+at(130,46,.69,robot),
  // Environmental footprint and oversight.
  at(52,142,.67,turbine)+at(116,143,.98,turbine)+path('M78 148Q72 105 142 96Q138 132 78 148',sea)+pen('M75 147L118 111',ivory,3),
  checkpoint,checkpoint,checkpoint
 ]
 return {draw(id){
  const subject=id==null?grove:art[id]
  return '<svg viewBox="0 0 180 148" preserveAspectRatio="xMidYMax meet">'+subject+'</svg>'
 }}
})()
