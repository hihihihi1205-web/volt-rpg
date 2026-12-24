function catState(){
 if(!S.cat)S.cat={name:'건냥이',hunger:80,thirst:80,mood:85,pets:0,poops:0,fed:0,updated:Date.now()}
 if(S.cat.name==='치즈냥'){S.cat.name='건냥이';save()}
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
let catX=null,catY=null,catTX=null,catTY=null,catDir=1,catNext=0,catHappyUntil=0,catAction=''
function catHome(){
 let w=map.width,h=map.height
 return [Math.round(w*0.33),Math.round(h*0.79)]
}
function catTick(t){
 if(room!==0)return
 if(catX===null){let [hx,hy]=catHome();catX=catTX=hx;catY=catTY=hy;catNext=t+2600}
 let dx=catTX-catX,dy=catTY-catY,dist=Math.hypot(dx,dy)
 if(dist>1){
  catDir=dx<-0.2?-1:dx>0.2?1:catDir
  catX+=dx/dist*0.45;catY+=dy/dist*0.45
 }else if(t>catNext){
  let w=map.width,h=map.height
  catTX=Math.round(w*(0.24+Math.random()*0.52))
  catTY=Math.round(h*(0.62+Math.random()*0.25))
  catNext=t+3200+Math.random()*3600
 }
}
function drawCatSprite(x,y,t,dir=1,mode='sit'){
 c.save();c.translate(Math.round(x),Math.round(y));if(dir<0)c.scale(-1,1)
 r(-7,-1,15,3,'#31193155')
 let bob=mode==='happy'?Math.round(Math.abs(Math.sin(t/95))*4):mode==='walk'?Math.round(Math.abs(Math.sin(t/180))*1):0
 let wag=Math.sin(t/(mode==='happy'?110:340))>0?1:0
 c.translate(0,-bob)
 // tail
 if(wag){r(-10,-9,3,2,ink);r(-9,-8,2,1,'#ff9e43');r(-9,-7,3,3,ink);r(-8,-6,2,2,'#ff9e43')}
 else{r(-10,-7,3,2,ink);r(-9,-6,2,1,'#ff9e43');r(-8,-6,3,3,ink);r(-7,-5,2,2,'#ff9e43')}
 let blink=Math.sin(t/1650)>0.96||mode==='sleep'
 let p={'#':ink,o:'#ff9e43',d:'#d97028',w:'#fff6e0',p:'#ff8fb1',e:blink?'#d97028':ink}
 dot(-7,-14,[
  '.##...##.....',
  '#po#.#op#....',
  '#oododdo#....',
  '#oewowwe#....',
  '#oowpwoo#....',
  '.##ooo##.....',
  '..#owooo###..',
  '..#oodoodo#..',
  '..#owowooo#..',
  '..#oo#.#oo#..',
  '..##...##....'
 ].join('/'),p)
 if(mode==='drink')r(7,-3,4,3,'#5cd6ff')
 if(mode==='eat')r(7,-3,4,3,'#ffe34c')
 c.restore()
 if(mode==='happy'||t<catHappyUntil){
  let hy=Math.round(y-18-Math.abs(Math.sin(t/140))*3)
  dot(Math.round(x-2),hy,'.#.#./#####/.###./..#..',{'#':'#ff6b9d'})
 }else if(mode==='sleep'){
  r(Math.round(x+4),Math.round(y-18-Math.sin(t/500)*2),3,1,'#bfe3ff')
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
function drawCat(t){
 if(room!==0)return
 catTick(t)
 let st=catState()
 let [hx,hy]=catHome()
 for(let k=0;k<(st.poops||0);k++)drawPoop(hx-18+k*9,hy+6)
 let moving=Math.hypot(catTX-catX,catTY-catY)>1
 let mode=t<catHappyUntil?'happy':moving?'walk':(st.mood>45?'sit':'sleep')
 drawCatSprite(catX,catY,t,catDir,mode)
 tag(catX,catY-18,st.name+(st.poops?' 💩':''),yell,40)
}
function catHit(x,y){
 return room===0&&catX!==null&&Math.hypot(x-catX,y+6-catY)<16
}
function catBar(label,val,color){
 return '<div class=meter style="grid-template-columns:46px 1fr 48px">'+label+'<i><em style="--c:'+color+';width:'+val+'%"></em></i>'+val+'%</div>'
}
function catPanel(note='',anim='sit'){
 let st=catState()
 panel(st.name+' · 교실 고양이',
  '<canvas id=catScene width=184 height=66 style="width:100%;display:block;margin:4px 0 8px;background:linear-gradient(#2d335c 0 64%,#7e5a3e 64%);border:2px solid #585d87"></canvas>'+
  (note?'<article><b>'+note+'</b></article>':'<article>야옹~ '+st.name+'이(가) 미니마니몬을 반기며 꼬리를 살랑여요!</article>')+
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
  '<button id=catClean style="width:100%;margin-top:7px"'+(st.poops?' class=gold':'')+'>💩 응가 치우기 '+(st.poops?'('+st.poops+'개 · +15 EXP)':'(깨끗함)')+'</button>'+
  '<div class=row style="margin-top:8px"><button id=catRename>이름 바꾸기</button><button class="gold push" onclick="dlg.close()">닫기</button></div>'
 )
 let cs=$('#catScene'),start=performance.now()
 function loop(now){
  if(!cs.isConnected||!dlg.open)return
  let prev=c;c=cs.getContext('2d')
  c.clearRect(0,0,184,66)
  // floor planks
  r(0,42,184,24,'#a46c43');r(0,42,184,2,'#6b4028');r(0,54,184,1,'#7d4c2f')
  // bowls
  if(anim==='eat'){box(112,48,18,7,'#fff2cf');r(114,49,14,3,'#e0893e')}
  if(anim==='drink'){box(112,48,18,7,'#fff2cf');r(114,49,14,3,'#5cd6ff')}
  for(let k=0;k<(st.poops||0);k++)drawPoop(48+k*12,56)
  if(anim==='clean')spark(54,44,teal)
  if(anim==='happy'){
   let bx=116+Math.round(Math.sin((now-start)/180)*14)
   dot(bx,48,'.oo./oooo/oooo/.oo.',{o:'#ff77a9'})
  }
  drawCatSprite(92,50,now,1,anim)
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
   s.mood=Math.min(100,s.mood+35);s.hunger=Math.max(20,s.hunger-5);xp=12;mode='happy'
   msg='우다다! 털실 공을 잡았다냥! (+12 EXP)'
  }else if(type==='clean'){
   if(!s.poops){catPanel('지금은 아주 깨끗하다냥! 응가가 없어요.','sit');return}
   let n=s.poops;s.poops=0;s.mood=Math.min(100,s.mood+20);xp=15;mode='clean'
   msg='반짝반짝! 응가 '+n+'개 깔끔하게 치웠어요! 고맙다냥! (+15 EXP)'
  }else{
   s.mood=Math.min(100,s.mood+20);s.pets=(s.pets||0)+1;xp=5;mode='happy'
   msg='골골골… '+s.name+'이(가) 기분 좋아서 눈을 깜빡여요! (+5 EXP)'
  }
  s.updated=Date.now();S.xp+=xp;catHappyUntil=performance.now()+3500;sfx('prize',.45,1.55);save();hud()
  catPanel(msg,mode)
 }
 $('#catFeed').onclick=()=>careCat('feed')
 $('#catWater').onclick=()=>careCat('water')
 $('#catPlay').onclick=()=>careCat('play')
 $('#catPet').onclick=()=>careCat('pet')
 $('#catClean').onclick=()=>careCat('clean')
 $('#catRename').onclick=()=>{
  panel('고양이 이름 바꾸기','<p>새로운 이름을 입력해 주세요.</p><input id=catNameIn value="'+catState().name+'" maxlength=10 style="width:100%;font:inherit;padding:10px;background:#0e1022;color:#fff;border:2px solid #585d87;margin:6px 0 10px"><div class=row><button id=catNameSave class=gold>저장</button><button onclick="catPanel()">취소</button></div>')
  $('#catNameSave').onclick=()=>{
   let v=($('#catNameIn').value||'').trim().slice(0,10)
   if(v){catState().name=v;save()}
   catPanel(v?'이제 내 이름은 '+v+'이다냥!':'')
  }
 }
}
