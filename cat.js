function catState(){
 if(!S.cat)S.cat={name:'건냥이',hunger:80,thirst:80,mood:85,pets:0,poops:0,fed:0,updated:Date.now()}
 if(S.cat.name!=='건냥이'){S.cat.name='건냥이';save()}
 if(S.cat.poops==null){S.cat.poops=0;S.cat.fed=0;save()}
 let now=Date.now(),mins=Math.floor((now-(S.cat.updated||now))/60000)
 if(mins>=2){
  let drop=Math.min(60,Math.floor(mins/2))
  S.cat.hunger=Math.max(10,S.cat.hunger-drop)
  S.cat.thirst=Math.max(10,S.cat.thirst-drop)
  S.cat.mood=Math.max(15,S.cat.mood-Math.floor(drop*0.7))
  if(mins>=10&&S.cat.poops<3)S.cat.poops=Math.min(3,S.cat.poops+1)
  S.cat.updated=now;save()
 }
 return S.cat
}
let catLiveSec=0
setInterval(()=>{
 if(typeof S==='undefined'||!S.cat)return
 catLiveSec++
 let changed=false
 if(catLiveSec%18===0&&S.cat.hunger>10){S.cat.hunger--;changed=true}
 if(catLiveSec%20===0&&S.cat.thirst>10){S.cat.thirst--;changed=true}
 if(catLiveSec%25===0&&S.cat.mood>15){S.cat.mood--;changed=true}
 if(changed){S.cat.updated=Date.now();save()}
},1000)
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
function drawCalicoDot(x,y,t,scale=1,mode='sit'){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale)
 let blink=Math.sin(t/1700)>0.96||mode==='sleep'
 let wag=Math.sin(t/(mode==='play'||mode==='pet'?110:340))>0?1:0
 // tail (thick ink outline, flat calico blocks)
 if(wag){r(-10,-9,3,3,ink);r(-9,-8,1,1,'#f28f3b');r(-9,-6,3,3,ink);r(-8,-5,1,1,'#5c3d2e')}
 else{r(-10,-6,3,3,ink);r(-9,-5,1,1,'#f28f3b');r(-8,-5,3,3,ink);r(-7,-4,1,1,'#5c3d2e')}
 let p={
  '#':ink,
  w:'#fff6e0',
  o:'#f28f3b',
  b:'#5c3d2e',
  p:'#ff8fb1',
  y:'#ffe34c',
  e:blink?'#5c3d2e':ink
 }
 let happyEye=(mode==='pet'||mode==='eat'||mode==='happy'||mode==='clean')
 let face=[
  '.##....##.',
  '#po#..#bp#',
  '#oowwwbbb#',
  happyEye?'#owwwwwwo#':'#oewwwweb#',
  '#owwpwwwo#',
  '.##yyyy##.',
  '.#wwyyww#.',
  '.#owwwwo#.',
  '.#wwooww#.',
  '..##..##..'
 ]
 dot(-5,-10,face.join('/'),p)
 if(happyEye){r(-3,-7,2,1,ink);r(2,-7,2,1,ink)}
 c.restore()
}
function drawCatSprite(x,y,t,dir=1,mode='sit'){
 c.save();c.translate(Math.round(x),Math.round(y));if(dir<0)c.scale(-1,1)
 r(-7,-1,15,3,'#31193155')
 let bob=mode==='happy'?Math.round(Math.abs(Math.sin(t/95))*4):mode==='walk'?Math.round(Math.abs(Math.sin(t/180))*1):0
 c.translate(0,-bob)
 drawCalicoDot(0,0,t,1,mode)
 c.restore()
 if(mode==='happy'||t<catHappyUntil){
  let hy=Math.round(y-16-Math.abs(Math.sin(t/140))*3)
  dot(Math.round(x-2),hy,'.#.#./#####/.###./..#..',{'#':'#ff6b9d'})
 }else if(mode==='sleep'){
  r(Math.round(x+4),Math.round(y-15-Math.sin(t/500)*2),3,1,'#bfe3ff')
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
 let icon=st.poops?' 💩':st.hunger<=40?' 🍚':st.thirst<=40?' 💧':st.mood<=40?' 😿':''
 tag(catX,catY-16,st.name+icon,yell,40)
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
 let isEat=anim==='eat',isDrink=anim==='drink',isPlay=anim==='play',isPet=anim==='pet'
 let dip=(isEat||isDrink)?Math.sin(elapsed/175):0
 let dx=isEat||isDrink?14+Math.round(Math.max(0,dip)*6):isPlay?Math.round(Math.sin(elapsed/220)*14):0
 let hop=isPlay?Math.round(Math.abs(Math.sin(elapsed/200))*14):0
 // ground shadow
 c.fillStyle='#31193155';c.fillRect(cx+dx-28,by-2,56,6)
 drawCalicoDot(cx+dx,by-hop,t,4.5,anim)
}
function catBar(label,val,color){
 return '<div class=meter style="grid-template-columns:46px 1fr 48px">'+label+'<i><em style="--c:'+color+';width:'+val+'%"></em></i>'+val+'%</div>'
}
const catGreetings=[
 '야옹~ 건냥이가 미니마니몬을 반기며 꼬리를 살랑여요!',
 '골골골… 오늘 공부하면 내가 옆에서 응원해 줄게냥!',
 '냐앙! 주호박이랑 싸우고 오면 내가 제일 먼저 반겨 줄게!',
 '야옹~ 혹시 주머니에 츄르 숨긴 거 아니냥?',
 '식빵 굽는 중… 옴의 법칙은 건냥이도 외웠다냥! (V = 냥R)',
 '하암~ 네가 오니까 교실이 따뜻해졌다냥!',
 '톡톡! 건냥이가 미니마니몬 무릎에 턱을 괴었어요!'
]
function catPanel(note='',anim='sit'){
 let st=catState()
 let greet=note||catGreetings[Math.floor(Math.random()*catGreetings.length)]
 panel(st.name+' · 교실 고양이',
  '<canvas id=catScene width=260 height=112 style="width:100%;display:block;margin:4px 0 8px;background:#262b52;border:2px solid #585d87;image-rendering:pixelated"></canvas>'+
  '<article><b>'+greet+'</b></article>'+
  catBar('배부름',st.hunger,'#ffaa44')+
  catBar('목마름',st.thirst,'#49dafa')+
  catBar('기분',st.mood,'#ff77a9')+
  (st.poops?'<p style="margin:4px 0 0;color:#ffcf66"><b>응가가 '+st.poops+'개 있어요! 얼른 치워 주세요 💩</b></p>':'')+
  '<div id=menu style="grid-template-columns:1fr 1fr;display:grid;gap:7px;margin-top:10px">'+
   '<button id=catFeed>🍚 밥 주기<br><small>+1 EXP</small></button>'+
   '<button id=catWater>💧 물 주기<br><small>+1 EXP</small></button>'+
   '<button id=catPlay>🧶 놀아 주기<br><small>+1 EXP</small></button>'+
   '<button id=catPet>🐾 쓰다듬기<br><small>+1 EXP</small></button>'+
  '</div>'+
  '<div class=row style="margin-top:8px"><button id=catClean style="flex:1"'+(st.poops?' class=gold':'')+'>💩 응가 치우기 '+(st.poops?'('+st.poops+'개 · +1 EXP)':'(깨끗함)')+'</button><button class=gold onclick="dlg.close()">닫기</button></div>'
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
   s.hunger=Math.min(100,s.hunger+35);s.mood=Math.min(100,s.mood+10);s.fed=(s.fed||0)+1;xp=1;mode='eat'
   if(s.fed%2===0&&s.poops<3){s.poops++;msg='냠냠! 배불러서 응가를 쌌다냥! 💩 (+1 EXP)'}
   else msg='냠냠! 맛있는 참치밥 다 먹었어요! (+1 EXP)'
  }else if(type==='water'){
   s.thirst=Math.min(100,s.thirst+40);s.mood=Math.min(100,s.mood+8);xp=1;mode='drink'
   msg='챱챱! 시원한 물 한 그릇 뚝딱! (+1 EXP)'
  }else if(type==='play'){
   s.mood=Math.min(100,s.mood+35);s.hunger=Math.max(20,s.hunger-5);xp=1;mode='play'
   msg='우다다! 깃털 장난감 잡았다냥! (+1 EXP)'
  }else if(type==='clean'){
   if(!s.poops){catPanel('지금은 아주 깨끗하다냥! 응가가 없어요.','sit');return}
   let n=s.poops;s.poops=0;s.mood=Math.min(100,s.mood+20);xp=1;mode='clean'
   msg='반짝반짝! 응가 '+n+'개 깔끔하게 치웠어요! 고맙다냥! (+1 EXP)'
  }else{
   s.mood=Math.min(100,s.mood+20);s.pets=(s.pets||0)+1;xp=1;mode='pet'
   msg='골골골… 건냥이가 기분 좋아서 눈을 감았어요! (+1 EXP)'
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
