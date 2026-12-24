function catState(){
 if(!S.cat)S.cat={name:'건냥이',hunger:80,thirst:80,mood:85,pets:0,poops:0,fed:0,updated:Date.now()}
 if(S.cat.name!=='건냥이'){S.cat.name='건냥이';save()}
 if(S.cat.poops==null){S.cat.poops=0;S.cat.fed=0;save()}
 let now=Date.now(),mins=Math.floor((now-(S.cat.updated||now))/60000)
 if(mins>=8){
  let drop=Math.min(40,Math.floor(mins/8))
  S.cat.hunger=Math.max(20,S.cat.hunger-drop)
  S.cat.thirst=Math.max(20,S.cat.thirst-drop)
  S.cat.mood=Math.max(25,S.cat.mood-Math.floor(drop/2))
  if(mins>=25&&S.cat.poops<3)S.cat.poops=Math.min(3,S.cat.poops+1)
  S.cat.updated=now;save()
 }
 return S.cat
}
let catX=null,catY=null,catTX=null,catTY=null,catDir=1,catNext=0,catHappyUntil=0
function catHome(){
 let w=map.width,h=map.height
 return [Math.round(w*0.5),Math.round(h*0.72)]
}
function catTick(t){
 if(room!==0)return
 if(catX===null){let [hx,hy]=catHome();catX=catTX=hx;catY=catTY=hy;catNext=t+2600}
 let dx=catTX-catX,dy=catTY-catY,dist=Math.hypot(dx,dy)
 if(dist>1){
  catDir=dx<-0.2?-1:dx>0.2?1:catDir
  catX+=dx/dist*0.42;catY+=dy/dist*0.42
 }else if(t>catNext){
  let w=map.width,h=map.height
  catTX=Math.round(w*(0.3+Math.random()*0.4))
  catTY=Math.round(h*(0.62+Math.random()*0.2))
  catNext=t+3200+Math.random()*3600
 }
}
function drawPoop(x,y){
 dot(Math.round(x-3),Math.round(y-5),[
  '..#..',
  '.###.',
  '#####',
  '#ooo#',
  '.###.'
 ].join('/'),{'#':'#5a3825',o:'#8d5a38'})
}
function drawCatSprite(x,y,t,dir=1,mode='sit'){
 c.save();c.translate(Math.round(x),Math.round(y));if(dir<0)c.scale(-1,1)
 r(-8,-1,17,3,'#31193155')
 let bob=mode==='happy'?Math.round(Math.abs(Math.sin(t/95))*4):mode==='walk'?Math.round(Math.abs(Math.sin(t/180))*1):0
 let wag=Math.sin(t/(mode==='happy'?110:340))>0?1:0
 c.translate(0,-bob)
 // tail
 if(wag){r(-11,-10,3,2,ink);r(-10,-9,2,1,'#ff9e43');r(-9,-7,3,3,ink);r(-8,-6,2,2,'#ff9e43')}
 else{r(-11,-7,3,2,ink);r(-10,-6,2,1,'#ff9e43');r(-9,-6,3,3,ink);r(-8,-5,2,2,'#ff9e43')}
 let blink=Math.sin(t/1650)>0.96||mode==='sleep'
 let p={'#':ink,o:'#ff9e43',d:'#d97028',w:'#fff6e0',p:'#ff8fb1',e:blink?'#d97028':ink}
 dot(-8,-15,[
  '.##...##......',
  '#po#.#op#.....',
  '#oododdo#.....',
  '#oewowwe#.....',
  '#oowpwoo#.....',
  '.##ooo##......',
  '..#owooo###...',
  '..#oodoodo#...',
  '..#owowooo#...',
  '..#oo#.#oo#...',
  '..##...##.....'
 ].join('/'),p)
 c.restore()
 if(mode==='happy'||t<catHappyUntil){
  let hy=Math.round(y-19-Math.abs(Math.sin(t/140))*3)
  dot(Math.round(x-2),hy,'.#.#./#####/.###./..#..',{'#':'#ff6b9d'})
 }else if(mode==='sleep'){
  r(Math.round(x+4),Math.round(y-18-Math.sin(t/500)*2),3,1,'#bfe3ff')
 }
}
function drawCat(t){
 if(room!==0)return
 catTick(t)
 let st=catState()
 let [hx,hy]=catHome()
 for(let k=0;k<(st.poops||0);k++)drawPoop(hx-20+k*10,hy+10)
 let moving=Math.hypot(catTX-catX,catTY-catY)>1
 let mode=t<catHappyUntil?'happy':moving?'walk':(st.mood>45?'sit':'sleep')
 drawCatSprite(catX,catY,t,catDir,mode)
 tag(catX,catY-19,st.name+(st.poops?' 💩':''),yell,40)
}
function catHit(x,y){
 return room===0&&catX!==null&&Math.hypot(x-catX,y+6-catY)<20
}
function drawHeartBig(x,y,s=2,col='#ff6b9d'){
 dot(Math.round(x),Math.round(y),[
  '.#.#.',
  '#####',
  '#####',
  '.###.',
  '..#..'
 ].join('/').split('/').map(row=>row.split('').map(ch=>ch==='#'.repeat(1)?'#'.repeat(s):'.'.repeat(s)).join('')).join('/'),{'#':col})
}
function drawBigCat(cx,by,t,anim,elapsed){
 let o='#ffa44a',ol='#331d2d',cr='#fff5de',st='#d46822',pk='#ff90b3',bk='#251933',wh='#ffffff'
 let blink=Math.sin(t/1800)>0.96
 let isEat=anim==='eat',isDrink=anim==='drink',isPlay=anim==='play',isPet=anim==='pet',isClean=anim==='clean'
 let dip=(isEat||isDrink)?Math.sin(elapsed/180)>0?1:0:0
 let headDX=isEat||isDrink?14+dip*4:isPlay?Math.round(Math.sin(elapsed/240)*8):0
 let headDY=isEat||isDrink?14+dip*7:isPlay?-Math.round(Math.abs(Math.sin(elapsed/210))*8):isPet?Math.round(Math.sin(elapsed/220)*1.5):0
 let bodyHop=isPlay?Math.round(Math.abs(Math.sin(elapsed/210))*11):Math.round(Math.sin(t/380)*1)
 // ground shadow
 c.fillStyle='#31193155';c.fillRect(cx-34,by-2,68,6)
 // wagging striped tail
 let tw=Math.sin(t/(isPlay||isPet?120:320))
 c.save();c.translate(cx-26,by-14-bodyHop)
 for(let i=0;i<7;i++){
  let tx=-i*5,ty=-i*4-Math.round(tw*Math.sin(i*0.5)*5)
  c.fillStyle=ol;c.fillRect(tx-4,ty-4,10,10)
  c.fillStyle=i%2?st:o;c.fillRect(tx-2,ty-2,6,6)
 }
 c.restore()
 // body
 c.save();c.translate(cx,by-bodyHop)
 // paws back/bottom
 c.fillStyle=ol;c.fillRect(-26,-10,16,10);c.fillRect(8,-10,16,10)
 c.fillStyle=cr;c.fillRect(-24,-8,12,6);c.fillRect(10,-8,12,6)
 // torso
 c.fillStyle=ol;c.fillRect(-26,-36,52,28)
 c.fillStyle=o;c.fillRect(-24,-34,48,24)
 // cream chest/belly bib
 c.fillStyle=cr;c.fillRect(-10,-30,22,20)
 // tabby side stripes
 c.fillStyle=st;c.fillRect(-22,-30,10,4);c.fillRect(-22,-22,8,4);c.fillRect(14,-28,8,4)
 // front paw wave when playing
 if(isPlay){
  let py=-36-Math.round(Math.abs(Math.sin(elapsed/150))*14)
  c.fillStyle=ol;c.fillRect(16,py,14,14)
  c.fillStyle=cr;c.fillRect(18,py+2,10,10)
  c.fillStyle=pk;c.fillRect(20,py+4,6,5)
 }
 // collar + little bell!
 c.fillStyle='#e84a5f';c.fillRect(-14,-35,30,5)
 c.fillStyle=ol;c.fillRect(-2,-32,8,8)
 c.fillStyle='#ffe34c';c.fillRect(0,-30,4,4)
 c.restore()
 // head
 let hx=cx+headDX,hy=by-52-bodyHop+headDY
 c.save();c.translate(hx,hy)
 // ears
 c.fillStyle=ol
 c.fillRect(-24,-22,16,16);c.fillRect(10,-22,16,16)
 c.fillStyle=o
 c.fillRect(-22,-20,12,14);c.fillRect(12,-20,12,14)
 c.fillStyle=pk
 c.fillRect(-19,-16,6,8);c.fillRect(15,-16,6,8)
 // rounded fluffy head
 c.fillStyle=ol
 c.fillRect(-26,-10,54,32);c.fillRect(-22,-14,46,4);c.fillRect(-22,22,46,4)
 c.fillStyle=o
 c.fillRect(-24,-8,50,28);c.fillRect(-20,-12,42,4);c.fillRect(-20,20,42,4)
 // cream muzzle
 c.fillStyle=cr
 c.fillRect(-12,6,26,14)
 // tabby M stripes on forehead
 c.fillStyle=st
 c.fillRect(-10,-12,4,8);c.fillRect(-2,-12,4,10);c.fillRect(6,-12,4,8)
 // rosy cheeks
 c.fillStyle='#ff9db8'
 c.fillRect(-22,8,8,5);c.fillRect(16,8,8,5)
 // whiskers
 c.fillStyle='#4a3140'
 c.fillRect(-30,8,6,2);c.fillRect(-30,12,6,2)
 c.fillRect(26,8,6,2);c.fillRect(26,12,6,2)
 // eyes
 if(isPet||isEat||isClean||anim==='happy'){
  // happy ^ ^ eyes
  c.fillStyle=bk
  c.fillRect(-16,0,4,2);c.fillRect(-12,-2,4,2);c.fillRect(-8,0,4,2)
  c.fillRect(6,0,4,2);c.fillRect(10,-2,4,2);c.fillRect(14,0,4,2)
 }else if(blink){
  c.fillStyle=bk;c.fillRect(-16,2,10,2);c.fillRect(8,2,10,2)
 }else{
  // big sparkling round eyes
  c.fillStyle=bk;c.fillRect(-17,-2,11,11);c.fillRect(8,-2,11,11)
  c.fillStyle=wh;c.fillRect(-15,-1,4,4);c.fillRect(10,-1,4,4)
  c.fillRect(-10,5,2,2);c.fillRect(15,5,2,2)
 }
 // nose + mouth
 c.fillStyle=pk;c.fillRect(-2,7,6,4)
 c.fillStyle=bk
 if(isEat&&dip){
  // munching open mouth!
  c.fillRect(-3,12,8,5);c.fillStyle=pk;c.fillRect(-1,14,4,2)
 }else{
  c.fillRect(-6,12,4,2);c.fillRect(-2,14,4,2);c.fillRect(2,12,4,2)
 }
 c.restore()
}
function catBar(label,val,color){
 return '<div class=meter style="grid-template-columns:46px 1fr 48px">'+label+'<i><em style="--c:'+color+';width:'+val+'%"></em></i>'+val+'%</div>'
}
function catPanel(note='',anim='sit'){
 let st=catState()
 panel(st.name+' · 교실 고양이',
  '<canvas id=catScene width=260 height=112 style="width:100%;display:block;margin:4px 0 8px;background:#262b52;border:2px solid #585d87;image-rendering:pixelated"></canvas>'+
  (note?'<article><b>'+note+'</b></article>':'<article>야옹~ 건냥이가 미니마니몬을 반기며 꼬리를 살랑여요!</article>')+
  catBar('배부름',st.hunger,'#ffaa44')+
  catBar('목마름',st.thirst,'#49dafa')+
  catBar('기분',st.mood,'#ff77a9')+
  (st.poops?'<p style="margin:4px 0 0;color:#ffcf66"><b>응가가 '+st.poops+'개 있어요! 얼른 치워 주세요 💩</b></p>':'')+
  '<div id=menu style="grid-template-columns:1fr 1fr;display:grid;gap:7px;margin-top:10px">'+
   '<button id=catFeed>🍚 밥 주기<br><small>+10 EXP</small></button>'+
   '<button id=catWater>💧 물 주기<br><small>+8 EXP</small></button>'+
   '<button id=catPlay>🧶 놀아 주기<br><small>+12 EXP</small></button>'+
   '<button id=catPet>🐾 쓰다듬기<br><small>+5 EXP</small></button>'+
  '</div>'+
  '<div class=row style="margin-top:8px"><button id=catClean style="flex:1"'+(st.poops?' class=gold':'')+'>💩 응가 치우기 '+(st.poops?'('+st.poops+'개 · +15 EXP)':'(깨끗함)')+'</button><button class=gold onclick="dlg.close()">닫기</button></div>'
 )
 let cs=$('#catScene'),start=performance.now()
 function loop(now){
  if(!cs.isConnected||!dlg.open)return
  let prev=c,elapsed=now-start;c=cs.getContext('2d')
  // cozy sunlit classroom backdrop
  r(0,0,260,72,'#343a68');r(0,72,260,40,'#a96d42');r(0,72,260,3,'#6a3c24');r(0,92,260,2,'#824d2e')
  // window light
  box(16,10,56,42,'#6e4365');r(18,12,52,38,'#f3b199');r(43,12,2,38,'#6e4365');r(18,30,52,2,'#6e4365')
  // warm floor patch
  r(26,75,68,26,'#ffffff1a')
  // poops on left
  for(let k=0;k<(st.poops||0);k++)drawPoop(36+k*15,96)
  // big detailed 건냥이
  drawBigCat(118,96,now,anim,elapsed)
  // food bowl animation
  if(anim==='eat'){
   box(156,82,42,16,'#fff2cf','#331d2d')
   r(160,86,34,6,'#d94f5c')
   let left=Math.max(0,1-elapsed/3200)
   let fw=Math.round(28*left)
   if(fw>0){r(163,80,fw,6,'#d67e36');r(165,78,Math.max(0,fw-4),3,'#ffba63')}
   if(Math.sin(elapsed/180)>0)spark(164,74,yell)
   if(Math.sin(elapsed/150)>0)spark(184,72,'#fff')
  }
  // water bowl + ripples + splashes
  if(anim==='drink'){
   box(156,82,42,16,'#fff2cf','#331d2d')
   r(160,86,34,6,'#3f8abf')
   r(160,80,34,6,'#5cd6ff')
   let rw=Math.round(Math.abs(Math.sin(elapsed/160))*10)
   r(172-rw,82,rw*2+8,2,'#d9f7ff')
   let dy=Math.round(Math.abs(Math.sin(elapsed/150))*8)
   r(166,76-dy,3,3,'#b8f2ff');r(186,74-dy,3,3,'#b8f2ff')
  }
  // feather wand toy swinging back and forth!
  if(anim==='play'){
   let swing=Math.sin(elapsed/220)*34
   let tipX=Math.round(168+swing),tipY=Math.round(44+Math.cos(elapsed/220)*10)
   // wand stick
   c.strokeStyle='#d4a359';c.lineWidth=4;c.beginPath();c.moveTo(248,14);c.lineTo(186,28);c.stroke()
   // string
   c.strokeStyle='#fff5de';c.lineWidth=2;c.beginPath();c.moveTo(186,28);c.quadraticCurveTo(176,36,tipX,tipY);c.stroke()
   // bell + feathers
   r(tipX-5,tipY-5,10,10,'#ff6b9d');r(tipX-3,tipY-3,6,6,'#ffe34c')
   r(tipX-11,tipY-2,7,4,'#49dafa');r(tipX+4,tipY-3,8,4,'#87f43c')
   spark(tipX,tipY-8,yell)
  }
  // gentle petting hand + floating hearts!
  if(anim==='pet'){
   let px=Math.round(118+Math.sin(elapsed/240)*18),py=Math.round(28+Math.cos(elapsed/240)*3)
   c.fillStyle='#331d2d';c.fillRect(px-10,py-6,22,12)
   c.fillStyle='#ffce92';c.fillRect(px-8,py-4,18,8)
   for(let h=0;h<3;h++){
    let hy=Math.round(36-((elapsed/28+h*18)%38))
    let hx=Math.round(92+h*26+Math.sin(elapsed/200+h)*6)
    drawHeartBig(hx,hy,2,h%2?'#ff99bc':'#ff5c93')
   }
  }
  // sparkling broom cleanup sweep!
  if(anim==='clean'){
   let bx=Math.round(22+((elapsed/6)%68))
   r(bx,62,4,26,'#c9975a');r(bx-6,84,16,8,'#ffe34c')
   spark(bx+4,72,teal);spark(bx-8,80,yell)
  }
  c=prev;requestAnimationFrame(loop)
 }
 requestAnimationFrame(loop)
 function careCat(type){
  let s=catState(),msg='',xp=0,mode='happy'
  if(type==='feed'){
   s.hunger=Math.min(100,s.hunger+35);s.mood=Math.min(100,s.mood+10);s.fed=(s.fed||0)+1;xp=10;mode='eat'
   if(s.fed%2===0&&s.poops<3){s.poops++;msg='냠냠! 배불러서 응가를 쌌다냥! 💩 (+10 EXP)'}
   else msg='냠냠! 맛있는 참치밥 다 먹었어요! (+10 EXP)'
  }else if(type==='water'){
   s.thirst=Math.min(100,s.thirst+40);s.mood=Math.min(100,s.mood+8);xp=8;mode='drink'
   msg='챱챱! 시원한 물 한 그릇 뚝딱! (+8 EXP)'
  }else if(type==='play'){
   s.mood=Math.min(100,s.mood+35);s.hunger=Math.max(20,s.hunger-5);xp=12;mode='play'
   msg='우다다! 깃털 장난감 잡았다냥! (+12 EXP)'
  }else if(type==='clean'){
   if(!s.poops){catPanel('지금은 아주 깨끗하다냥! 응가가 없어요.','sit');return}
   let n=s.poops;s.poops=0;s.mood=Math.min(100,s.mood+20);xp=15;mode='clean'
   msg='반짝반짝! 응가 '+n+'개 깔끔하게 치웠어요! 고맙다냥! (+15 EXP)'
  }else{
   s.mood=Math.min(100,s.mood+20);s.pets=(s.pets||0)+1;xp=5;mode='pet'
   msg='골골골… 건냥이가 기분 좋아서 눈을 감았어요! (+5 EXP)'
  }
  s.updated=Date.now();S.xp+=xp;catHappyUntil=performance.now()+3500;sfx('prize',.45,1.55);save();hud()
  catPanel(msg,mode)
 }
 $('#catFeed').onclick=()=>careCat('feed')
 $('#catWater').onclick=()=>careCat('water')
 $('#catPlay').onclick=()=>careCat('play')
 $('#catPet').onclick=()=>careCat('pet')
 $('#catClean').onclick=()=>careCat('clean')
}
