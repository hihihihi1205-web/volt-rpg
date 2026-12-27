const round=Math.round
function limb(x,y,a,b,size,color){
for(let f of [ink,color]){
c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=f;c.lineWidth=size+(f==ink?2:0);c.lineCap='square';c.stroke()
}}
function fighter(x,y,side,t,punch,kick,lean,walking,weapon){
c.save();c.translate(round(x),round(y));c.scale(side,1);c.rotate(lean)
let orange=side<0,jacket=orange?['#c94048','#209476','#b54d89'][opponent]:'#3863c6',glove=orange?['#ff7c2a',teal,'#fa80be'][opponent]:yell
let stride=walking?Math.sin(t/40)*5:0
for(let a of [-1,1]){
let k=a>0?kick:0,fx=a*(6+stride)+k*17,fy=-2-k*18
limb(a*2,-10,fx,fy,5,'#35375c')
box(round(fx)-3,round(fy)-2,9,5,white)}
box(-7,-20,15,12,jacket);r(-1,-19,3,9,glove)
c.save();c.beginPath();c.rect(-14,-42,28,23);c.clip();if(orange&&opponent)student(opponent,0,-10,false);else kid(0,-10,orange,t);c.restore()
for(let a of [-1,1]){
let q=a>0?punch:0,fx=a*6+4+q*14,fy=-20-q*3+Math.sin(t/100)*.8
limb(a*5,-17,fx,fy,4,jacket)
if(weapon&&a>0)drawWeapon(weapon,round(fx)+2,round(fy)+1,.85,-q*.3)
box(round(fx)-3,round(fy)-3,8,7,glove);r(round(fx)-1,round(fy)-2,4,2,white)}
c.restore()}
const WSFX={chiikawa_rod:'wpn_pink',hachiware_rod:'wpn_blue',usagi_rod:'wpn_yellow'},HEART='.##.##./#######/#######/.#####./..###../...#...'
function bigHeart(x,y,s,col){c.save();c.translate(round(x),round(y));c.scale(s,s);dot(0,0,HEART,{'#':col});r(2,1,1,1,'#ffffff');c.restore()}
function fight(canvas,ok){
let sounded=0;let stamp=canvas.anim=performance.now(),hits=[480,800,1190],dir=ok?1:-1
let wpn=ok&&WSFX[S.shop?.weapon]?S.shop.weapon:null
function frame(now){
if(!dlg.open||!canvas.isConnected||stamp!==canvas.anim)return
let t=now-stamp,active=ok!==undefined&&t<2000,dt=active?t:0
if(ok!==undefined){
 const cues=[480,800,1190,1610]
 while(sounded<cues.length&&t>=cues[sounded]){
  let n=sounded++
  if(t-cues[n]>170)continue
  if(n<3&&wpn){
   sfx(WSFX[wpn],n===1?.95:1,n===1?1.08:1)
   if(wpn==='usagi_rod')canvas.animate([{transform:'translate(-8px,5px) rotate(-1.5deg)'},{transform:'translate(8px,-5px) rotate(1.5deg)'},{transform:'translate(-4px,2px)'},{transform:'none'}],320)
  }else{
   if(n===0)sfx('hit',.8,1.16)
   if(n===1)sfx('hit',1,.92)
   if(n===2)sfx('zap')
  }
  if(n===3&&ok&&!enemy)sfx('prize')
 }
}
let ramp=(a,b)=>Math.min(1,Math.max(0,(dt-a)/(b-a))),arc=(a,b)=>Math.sin(Math.PI*ramp(a,b)),pulse=n=>Math.max(0,1-Math.abs(dt-n)/115)
c=canvas.getContext('2d')
for(let j=0;j<70;j++)r(0,j,224,1,'hsl('+(244+j*.6)+',47%,'+(14+j*.35)+'%)')
r(100,7,24,24,'#f39c78');for(let j=0;j<4;j++)r(99,18+j*4,26,1,'#643b79')
for(let i=0;i<23;i++){let h=15+i*17%28;r(i*10,70-h,10,h,'#211d45');for(let j=0;j<h-4;j+=6)r(i*10+2,73-h+j,4,2,(i+j)%3?'#6053a3':'#fdae63')}
for(let y of [43,53,63]){r(0,y,224,2,'#16172f');r(0,y,224,1,'#ff5570')}
for(let x of [5,214])box(x,36,6,37,'#706cba')
r(0,70,224,16,'#393466');for(let i=0;i<5;i++)r(0,70+i*i,224,1,'#7561ac')
let ax=39+87*ramp(65,325)+8*ramp(500,780)+11*ramp(880,1190)-106*ramp(1560,1990)
let bx=185-30*ramp(50,345)+8*ramp(480,610)+9*ramp(800,930)+33*ramp(1190,1510)-20*ramp(1610,1980)
let guard=pulse(340);ax-=guard*3;bx-=guard*6;let mirror=x=>dir>0?x:224-x
let ko=ok!==undefined&&(ok?enemy===0:S.hp===0)&&t>1490;let fly=arc(1190,1690),jump=arc(880,1440),jab=pulse(480),kick=pulse(800),finish=pulse(1190)
if(!active){ax+=Math.sin(now/390)*4;bx+=Math.cos(now/330)*4}
for(let x of [ax,bx])r(round(mirror(x))-13,74,26,3,'#14102e')
if(active&&dt<450)for(let j=0;j<7;j++)r(round(mirror(ax)-dir*26)-9,44+j*4,18,1,teal)
if(ko&&ok&&t>=1860)carryFriend(opponent,t-1860);else fighter(mirror(ko?191:bx),ko?69:74-34*fly-5*(jab+kick),-dir,now,pulse(340),0,ko?-1.54:-.33*(jab+kick)-fly*1.3,dt>1550&&!ko)
fighter(mirror(ax),74-14*jump,dir,now,jab,Math.max(kick,finish),-.19*guard+.16*jab-.29*(kick+finish),active&&(dt<420||dt>1540),S.shop?.weapon)
if(ko){r(72,9,80,18,'#17132b');c.fillStyle=yell;c.font='bold 13px g';c.textAlign='center';c.fillText(ok&&t>=1860?'보건실 이송':'K.O.',112,23)}
if(guard>.35){spark(mirror(130),53,teal);c.fillStyle=teal;c.font='8px g';c.fillText('가드!',mirror(126),28)}
let wc=wpn==='chiikawa_rod'?'#ff9ccc':wpn==='hachiware_rod'?'#9fd4ff':wpn==='usagi_rod'?'#ffd84a':(ok?yell:'#ff6531')
for(let n of hits){let d=dt-n;if(d<0||d>200)continue
let x=round(mirror(n==480?151:n==800?159:169)),y=n==1190?34:54
if(d<55&&!wpn)r(0,0,224,86,'#fff7b64a')
for(let j=0;j<20;j++){let a=j*2.4,v=(j%5+2)*(1+d/48);r(x+round(v*Math.cos(a)),y+round(v*Math.sin(a)),j%4+1,2,j%2?white:wc)}
if(d<110){for(let a=0;a<45;a++)r(x+round(Math.sin(a/4)*4),y-30+a,3,1,wpn?wc:ok?yell:'#ff6a2a');spark(x,y,white)}
c.font='bold 9px g';c.fillStyle=white;c.textAlign='center';c.fillText(n==480?'잽!':n==800?'킥!':'공중 킥!',x,y-16)
if(d<30)canvas.animate([{transform:wpn==='usagi_rod'?'translate(-6px,4px)':'translate(-3px,3px)'},{transform:wpn==='usagi_rod'?'translate(6px,-4px)':'translate(4px,-2px)'},{transform:'none'}],wpn==='usagi_rod'?180:100)}
if(wpn&&active&&dt>=450){
 let hx=n=>round(mirror(n==480?151:n==800?159:169)),hy=n=>n==1190?34:54
 if(dt<=(ko?1480:1700)){
 if(wpn==='chiikawa_rod'){
  r(0,0,224,86,'#ff8ec61c')
  for(let n of hits){let d=dt-n;if(d>=0&&d<130)r(0,0,224,86,'#ff8ec648')}
  for(let n of hits){let d=dt-n;if(d<0||d>560)continue
   let x=hx(n),y=hy(n),f=Math.min(1,d/520)
   for(let k=0;k<2;k++){let rad=8+f*(34-k*12);for(let a=0;a<18;a++)r(x+round(Math.cos(a/18*6.283)*rad),y+round(Math.sin(a/18*6.283)*rad*.66),2,2,k?'#ffe0ee':'#ff8ccc')}
   if(d<520)for(let k=0;k<6;k++){if((Math.floor(d/80)+k)%2)continue;let a=k/6*6.283+d*.006;spark(x+round(Math.cos(a)*(16+f*24)),y+round(Math.sin(a)*(10+f*16)),['#ffe0ee','#ffffff','#ffd1e8'][k%3])}
  }
  let PH=[[[0,-34,-8,2,'#ff7fb5',20],[0,30,-18,1,'#ffb6d6',80]],[[1,-28,-18,2,'#ff4f9a',20],[1,36,-8,1,'#ffb6d6',80]],[[2,-40,-8,2,'#ff7fb5',20],[2,24,-24,2,'#ffb6d6',90]]]
  for(let hi=0;hi<3;hi++)for(let [n,dx,dy,s,col,dl] of PH[hi]){let q=(dt-hits[n]-dl)/430;if(q<0||q>1)continue
   bigHeart(hx(n)+dx*q,hy(n)+dy*q-28*q-4*Math.sin(q*Math.PI),s,col)}
  let SH=[[34,27,-3,2,'#ff7fb5',0],[188,26,3,2,'#ffb6d6',90],[112,24,0,2,'#ff4f9a',0],[66,30,-2,1,'#ffb6d6',120]]
  for(let [sx,sy,vx,s,col,dl] of SH){let q=(dt-480-dl)/900;if(q<0||q>1)continue
   bigHeart(sx+vx*q*26,sy-20*q-3*Math.sin(q*6.283),s,col)}
 }else if(wpn==='hachiware_rod'){
  r(0,0,224,86,'#5aa9e814')
  for(let n of hits){let d=dt-n;if(d>=0&&d<130)r(0,0,224,86,'#5aa9e848')}
  for(let n of hits){let d=dt-n;if(d<0||d>470)continue
   let x=hx(n),y=hy(n),f=d/470
   for(let k=0;k<3;k++){let g=(d-k*55)/330;if(g<0||g>1)continue
    let front=224*g,yy=26+k*17+(n===1190?-4:0)
    for(let px=Math.floor(Math.max(0,front-96)/8)*8;px<Math.min(224,front);px+=8){let z=((px>>3)+k)%2?5:-5,z2=(((px>>3)+1)+k)%2?5:-5
     r(px,yy+z-2,8,4,'#5aa9e8');r(px+1,yy+z-1,6,2,'#ffffff');r(px+6,Math.min(yy+z,yy+z2)-2,4,Math.abs(z2-z)+4,'#5aa9e8');r(px+7,Math.min(yy+z,yy+z2)-1,2,Math.abs(z2-z)+2,'#ffffff')}
   }
   let sx=-28+f*300,y0=y+6
   for(let i=-12;i<=12;i++){let px=round(sx+i*3),py=round(y0-30*(i/12)*(i/12));if(px<-2||px>225)continue
    r(px,py,3,3,'#5aa9e8');r(px,py+2,3,2,'#bfe6ff');r(px,py,3,1,'#ffffff')}
   for(let j=0;j<14;j++){let a=j*.897+d*.006,v=(j%4+3)*f*22;r(x+round(Math.cos(a)*v),y+round(Math.sin(a)*v*.7+14*f*f),2,2,j%3?'#9fd4ff':'#ffffff')}
   for(let j=0;j<8;j++){let a=j*.785+.3,v=(j%3+2)*f*18,px=x+round(Math.cos(a)*v),py=y+round(Math.sin(a)*v-16*f+22*f*f);r(px,py,3,3,j%2?'#5aa9e8':'#bfe6ff');spark(px,py,'#e8f6ff')}
   if(d<110)spark(x,y,'#ffffff')
  }
 }else{
  r(0,0,224,86,'#ffbe3b14')
  for(let n of hits){let d=dt-n;if(d>=0&&d<150)r(0,0,224,86,'#ffbe3b55')}
  let B=[[0,26,58,34],[0,hx(0),hy(0),30],[1,198,58,34],[1,hx(1),hy(1),30],[2,26,58,36],[2,198,58,36],[2,hx(2),hy(2),46]]
  for(let [n,bxx,byy,rad] of B){let d=dt-hits[n];if(d<0||d>380)continue
   let f=d/380,rr=rad*(f<.3?f/.3:1-.25*(f-.3)/.7)
   for(let a=0;a<24;a++){let an=a/24*6.283+d*.006
    for(let q=a%2?.45:.3;q<1;q+=.13)r(bxx+round(Math.cos(an)*rr*q)-2,byy+round(Math.sin(an)*rr*q)-2,4,4,q>.74?'#ffffff':a%2?'#ffd84a':'#ff7a2a')}
   for(let a=0;a<10;a++){let an=a/10*6.283-d*.004;r(bxx+round(Math.cos(an)*rr*.22)-2,byy+round(Math.sin(an)*rr*.22)-2,4,4,a%2?'#ffe34c':'#e9483f')}
  }
  for(let n of hits){let d=dt-n;if(d<0||d>460)continue
   let x=hx(n),y=hy(n),f=d/460
   for(let j=0;j<9;j++){let a=j*.7+d*.004,v=(j%4+2)*f*20;r(x+round(Math.cos(a)*v),y+round(Math.sin(a)*v*.8-8*f-14*f*f),3,3,['#ff7a2a','#ffd84a','#ffe34c','#e9483f'][j%4])}
   for(let j=0;j<3;j++)r(x-14+j*14+round(Math.sin(d*.01+j)*4),y-8-round(f*30+j*5),5,5,['#8b8ba3','#c6c6d8','#6f6f8c'][j])
  }
 }
 let bn=wpn==='chiikawa_rod'?['#4a1236','#ff7fb5','#fff0f7','💖 하트 사스마타!',128]:wpn==='hachiware_rod'?['#0d2b4d','#5aa9e8','#f2fbff','💙 어떻게든 되어라!',150]:['#5a2609','#ffd84a','#3a1a05','💥 야하! 토벌봉 폭발!',150]
 let k=Math.min(1,(dt-440)/90),byTop=3-round((1-(1-Math.pow(1-k,2)))*16),bx0=round(112-bn[4]/2)
 r(bx0,byTop,bn[4],18,bn[0]);r(bx0+2,byTop+2,bn[4]-4,14,bn[1]);r(bx0+5,byTop+7,4,4,bn[2]);r(bx0+bn[4]-9,byTop+7,4,4,bn[2])
 c.fillStyle=bn[2];c.font='bold 11px g';c.textAlign='center';c.fillText(bn[3],112,byTop+13);c.textAlign='left'
 }
}
c=map.getContext('2d');requestAnimationFrame(frame)}
frame(stamp)}
function dining(x,y){
for(let a of [-1,1]){let u=x+a*33;box(u-7,y-18,15,17,'#7b4340');box(u-8,y-9,17,5,'#f2a24f');r(u-4,y-15,9,3,'#d68045');box(x+a*18-2,y-13,5,14,'#643449')}
box(x-26,y-20,53,14,'#964538');box(x-26,y-20,53,11,'#ffbc63');r(x-24,y-18,48,1,white);box(x-4,y-23,9,8,white);r(x-2,y-25,5,3,'#fff')}
const food=[['레몬 탄산','포도 주스','이온 음료','볼트 에너지 음료'],['아메리카노','카페라테','바닐라라테'],['매운 라면','치즈 라면','짜장 라면']]
function menu(i){
 let gain=Math.min(100-S.hp,recovery[i])
 panel(names[2][i]+' · '+S.coins+' 코인 보유','<p>'+(gain?'현재 HP '+S.hp+' · 구매 시 +'+gain:'HP 최대 · 구매 시 경험치 버프만 적용')+'</p><div id=menu>'+(i===0?'<button id=giftShopButton onclick="giftShop()">병문안용 음료 사기 · 보유 '+giftCount()+'개</button>':'')+food[i].map((s,j)=>'<button onclick="activity('+i+','+j+')">'+s+'<b style="float:right">'+prices[i]+' 코인</b></button>').join('')+'</div><small>최대 HP +'+recovery[i]+'　·　10분 동안 EXP ×1.5</small>')}
function activity(i,j=0){
let eating=i<3,item=eating?food[i][j]:['손 씻기','소변 보기','큰일 보기'][i-3],color=[yell,'#b883ff','#49dafa','#87f43c'][j]
let receipt=eating?buyFood(i):'';if(eating&&!receipt)return
panel(item,'<canvas id=scene width=184 height=82></canvas><p id=caption></p><div id=finish></div>')
let canvas=$('#scene'),start=performance.now()
function frame(now){
if(!canvas.isConnected||!dlg.open)return
let t=(now-start)/1000,u=Math.min(1,t),wave=Math.sin(t*11),bob=round(wave*2),msg=''
c=canvas.getContext('2d')
r(0,0,184,82,eating?'#ffd49b':'#cce9ed')
for(let x=0;x<184;x+=12)r(x,0,1,82,eating?'#f7bc7b':'#90bccf')
for(let y=0;y<82;y+=12)if(!eating||y>48)r(0,y,184,1,eating?'#b87450':'#90bccf')
r(0,46,184,4,ink);r(0,50,184,32,eating?'#dd9255':'#78a4bf');windowArt(4);plant(17,67)
if(i<2){
let x=round(62+u*33);kid(x,67,0,now,t<1)
if(!i){
box(110,5,44,63,'#e94853');box(113,9,38,36,'#422f57')
for(let n=0;n<9;n++){let a=117+n%3*12,b=12+Math.floor(n/3)*11;box(a,b,7,9,[yell,'#b883ff','#49dafa'][n%3]);r(a+1,b+3,5,2,white)}
box(141,34,7,9,'#92f22f');r(142,37,5,2,ink);box(122,51,19,13,ink);r(114,47,5,2,teal)}
else{desk(130,68,0);box(117,18,26,26,'#3e3551');box(120,21,20,10,'#b17849');r(122,36,13,3,white);r(124,39,4,4,ink);if(t>1&&t<1.9)r(125,42,2,10,'#793416')}
let v=Math.min(1,Math.max(0,(t-1.75)*2)),a=round((i?126:132)*(1-v)+102*v),b=round((i?48:42+15*Math.min(1,Math.max(0,(t-1)*2)))*(1-v)+(54+bob)*v)
if(i||t>1){c.save();c.translate(a,b);c.rotate(v*(-.9+wave*.18));box(-4,-5,9,11,i?white:color);r(-3,-4,7,2,i?['#572a10','#bd7c46','#dfae75'][j]:white);r(-2,0,5,2,i?'#c46934':white);c.restore();if(v)limb(99,60,a+2,b+3,2,'#ffbe82')}
msg=t<1?'메뉴 선택 완료!':t<2?i?'커피를 내리는 중…':'덜컹! 음료가 나왔다!':i?'호호 불어서 한 모금…':'꿀꺽, 꿀꺽!'}
if(i===2){
dining(109,72);kid(76,66+bob,0,now);box(70,63,16,5,'#354377');let sauce=['#e31d12','#ffda00','#351922'][j],strand=['#ff5d27','#fff380','#64331b'][j]
box(82,47,20,11,sauce);r(83,47,18,5,strand);r(84,48,16,3,sauce);r(85,54,14,1,strand)
for(let n=0;n<11;n++){let x=79+n,y=54+bob-round((5+bob)*n/10)+round(Math.sin(n*.55+t*10));r(x,y,2,2,(n+Math.floor(t*18))%4?strand:sauce)}
for(let z=0;z<3;z++)r(92+z*3,37+bob+z,1,5,white)
msg='의자에 앉아서 후루룩!'}
if(i===3){
kid(83,64,0,now);box(96,45,36,23,white);box(91,43,46,9,'#eafafa');box(110,30,6,14,'#8295bb');box(101,29,15,6,'#acd2dc');r(102,35,3,12,'#2cbdff')
limb(87,55,102+bob,43,3,'#ffbc82');limb(90,52,103-bob,45,3,'#ffbe82')
for(let z=0;z<12;z++)r(95+round(Math.sin(z*4+t*3)*8)+7,42+round(Math.cos(z+t*8)*5),2,2,white)
msg='비누로 손바닥, 손등, 손가락 사이까지 뽀득뽀득!'}
if(i>=4){
box(80,5,49,66,'#376182');box(96,46,18,17,white);box(91,45,27,7,white)
if(t<1){kid(58+round(t*45),68,0,now,true);msg='칸으로 들어가는 중…'}
else{box(82,7,45,60,'#4f9fc1');box(86,11,37,49,'#6cb4cb');box(117,34,7,6,yell);box(96,21,16,7,'#ff565d');r(96,67,6,2,ink);r(106,67,6,2,ink);msg=i==4?'소변 보는 중… 잠시만!':'잠깐 집중하는 중…';if(t>3){msg='쏴아아! 물 내리는 중…';spark(135,33+bob,white)}}}
c=map.getContext('2d');$('#caption').textContent=msg+(eating?'　'+receipt:'')
if(t<3.8)return requestAnimationFrame(frame)

$('#caption').textContent=eating?item+' 완료! '+receipt+' · EXP ×1.5 (10분)':i==3?'반짝반짝! 손 씻기 완료!':'시원하다! 이제 손을 씻자.'
$('#finish').innerHTML=i>=4?'<button class=gold onclick="activity(3)">손 씻으러 가기</button>':'<button class=gold onclick="dlg.close()">돌아가기</button>'}
frame(start)}
