function visitActivity(i,v,staff=false){
 const actor=staff?staffSprite:student
 const t=v.u-4,w=map.width,h=map.height,door=[w-27,63],cycle=Math.floor(v.roundNo/4)+i
 const station=j=>[spots[j][0]-15,base+7]
 const wave=round(Math.sin(t*10)*2)
 let pos,action='',still=false
 function walk(a,b,start,len){return blendPoint(a,b,(t-start)/len)}
 if(room===2){
  let meal=cycle%3,source=station(meal),side=chair===-1||chairTarget===-1?1:-1
  let seat=[w/2+33*side,h-12],dest=meal===2?seat:[source[0]+8,base+22]
  if(t<1.4)pos=walk(door,source,0,1.4)
  else if(t<2){pos=source;action=['음료 뽑기','커피 내리기','라면 준비'][meal]}
  else if(t<3)pos=walk(source,dest,2,1)
  else if(t<5.5){pos=dest;still=true;action=['꿀꺽!','커피 한 모금','호로록!'][meal]}
  else pos=walk(dest,door,5.5,1.5)
  let [x,y]=pos
  if(still&&meal===2&&side===1){c.save();c.translate(x,y);c.scale(-1,1);actor(i,0,0,false);c.restore()}
  else actor(i,x,y,!still)
  if(t>=1.4&&t<2&&meal===0)box(spots[0][0]-3,base-9+round((t-1.4)*9),6,8,teal)
  if(still&&meal<2){
   c.save();c.translate(x+6,y-12+wave);c.rotate(-.65+wave*.14)
   box(-3,-4,8,10,meal?white:teal);r(-2,-3,6,2,meal?'#7c4133':yell);c.restore()
  }else if(still){
   box(x-6,y-5,13,5,'#38426d')
   let m=x-16*side
   box(m-7,y-18,15,9,['#eb382b',yell,'#482329'][i])
   r(m-6,y-18,13,2,'#ffde6d')
   for(let n=0;n<12;n++)r(m+side*n,y-17+round(Math.sin(t*13+n*.5)+n*.32),2,2,yell)
   for(let n=0;n<3;n++)r(m-4+n*4,y-25+wave,1,4,white)
  }
 }else{
  let stall=cycle%2===0,j=stall?2:1,fixture=[spots[j][0],base],sink=station(0)
  if(t<1.35)pos=walk(door,fixture,0,1.35)
  else if(t<3.15){
   pos=fixture;action=t>2.8?'물 내리기':stall?'칸 사용 중':'소변 보는 중'
   let [x,y]=pos
   if(stall){box(x-14,y-39,29,38,'#4a82ac');box(x-10,y-34,21,27,'#659dc6');box(x-4,y-24,9,5,'#f45a65');r(x-6,y-2,5,2,ink);r(x+2,y-2,5,2,ink)}
   else{actor(i,x,y, false);box(x-11,y-21,23,21,'#639dc1');r(x-7,y-18,15,2,'#a4dcea')}
   if(t>2.8)spark(x+14,y-20+wave,white)
  }else if(t<4.35)pos=walk(fixture,sink,3.15,1.2)
  else if(t<5.75){pos=sink;action='손 씻기';still=true}
  else pos=walk(sink,door,5.75,1.25)
  if(t<1.35||t>=3.15)actor(i,...pos,!still)
  if(still){
   let [x,y]=pos
   r(x+14,y-24,3,10,'#33bff7')
   limb(x+5,y-10,x+12+round(wave/2),y-14,2,'#ffb485')
   for(let n=0;n<8;n++)r(x+12+round(Math.cos(n+t*8)*5),y-17+round(Math.sin(n+t*6)*4),2,2,white)
  }
 }
 if(!staff)walking[i]=pos
 let text=(staff?teachers[i]:friends[i])+(action?' · '+action:'')
 tag(Math.max(37,Math.min(w-37,pos[0])),pos[1]-(room===3&&t>=1.35&&t<3.15?25:29),text,teal,staff?-1:10+i)
}

const badgeStrip=$('#badges')
badgeStrip.onclick=badgePhoto
badgeStrip.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();badgePhoto()}}
async function badgePhoto(){
 if(!S.b.length)return panel('나의 배지','<p>교무실에서 한 과목의 5문제를 모두 맞히면 배지를 받아요. 획득 후 이곳에서 인증 사진을 저장할 수 있어요.</p>')
 panel('배지 캡처하기','<canvas id=certificate width=960 height=720></canvas><div id=photoActions></div><small id=photoHelp>인증 사진을 만드는 중…</small>')
 let canvas=$('#certificate'),ctx=canvas.getContext('2d'),date=new Date().toLocaleDateString('ko-KR')
 let images=await Promise.all([0,2,4].map(async(v,i)=>{let im=new Image();im.src=icon(v,!S.tiers[i]);await im.decode();return im}))
 await document.fonts.ready
 if(!canvas.isConnected)return
 ctx.imageSmoothingEnabled=false
 const fill=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const label=(txt,x,y,size,color=white)=>{ctx.fillStyle=color;ctx.textAlign='center';ctx.font=size+'px g, sans-serif';ctx.fillText(txt,x,y)}
 fill(0,0,960,720,'#101429')
 for(let i=0;i<12;i++){fill(0,i*64,960,2,'#181c37');fill(i*80,0,2,720,'#181c37')}
 ctx.strokeStyle=yell;ctx.lineWidth=5;ctx.strokeRect(20,20,920,680)
 for(let x of [20,940])for(let y of [20,700])fill(x-10,y-10,20,20,yell)
 label('전기학원   /   전기기능사 필기 연습',480,89,27,teal)
 label('미니마니몬의 배지 기록',480,175,58,yell)
 ctx.drawImage($('#portrait'),252,198,74,74)
 label('Lv.'+(1+Math.floor(S.xp/100))+'   '+title(),544,250,33)
 for(let i=0;i<3;i++){
  let x=200+280*i,earned=S.b.includes(i),score=S.badgeScores?.[i]
  fill(x-124,305,248,260,metal[S.tiers[i]])
  fill(x-119,310,238,250,'#212746')
  ctx.drawImage(images[i],x-64,329,128,128)
  label('전기'+sub[i],x,492,34,earned?white:'#a2a8c2')
  label(S.tiers[i]?medals[S.tiers[i]]+'  5 / 5':earned?'이전 기록 '+(score?score+'/5':''):'도전 중',x,536,24,metal[S.tiers[i]])
 }
 label('배지 '+S.tiers.filter(Boolean).length+' / 3     ·     '+S.w+'승     ·     '+S.days+'일 연속 출석',480,623,30)
 label('캡처일  '+date,480,670,21,'#b5bad7')
 canvas.toBlob(blob=>{
  if(!canvas.isConnected)return
  let actions=$('#photoActions'),help=$('#photoHelp')
  if(!blob){help.textContent='사진을 만들지 못했어요. 다시 열어 주세요.';return}
  let file=new File([blob],'미니마니몬-배지.png',{type:'image/png'})
  actions.innerHTML='<button class=gold id=savePhoto>PNG 저장</button>'
  $('#savePhoto').onclick=()=>{
   let url=URL.createObjectURL(blob),a=document.createElement('a')
   a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  help.textContent='PNG를 저장한 뒤 카카오톡에서 엄마에게 보내세요.'
  if(navigator.share&&navigator.canShare?.({files:[file]})){
   let share=document.createElement('button');share.textContent='사진 공유';actions.append(share)
   share.onclick=async()=>{try{await navigator.share({files:[file],title:'미니마니몬의 배지 기록'})}catch(e){if(e.name!=='AbortError')help.textContent='PNG 저장 후 메시지에 첨부해 주세요.'}}
   help.textContent='사진 공유를 누르고 엄마와의 대화방을 선택하세요.'
  }
 },'image/png')
}
