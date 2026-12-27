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
function fight(canvas,ok){
let sounded=0;let stamp=canvas.anim=performance.now(),hits=[480,800,1190],dir=ok?1:-1
function frame(now){
if(!dlg.open||!canvas.isConnected||stamp!==canvas.anim)return
let t=now-stamp,active=ok!==undefined&&t<2000,dt=active?t:0
if(ok!==undefined){
 const cues=[480,800,1190,1610]
 while(sounded<cues.length&&t>=cues[sounded]){
  let n=sounded++
  if(t-cues[n]>170)continue
  if(n===0)sfx('hit',.8,1.16)
  if(n===1)sfx('hit',1,.92)
  if(n===2)sfx('zap')
  if(n===3&&ok&&!enemy)sfx('prize')
  if(ok&&S.shop?.weapon==='usagi_rod'&&n<3)canvas.animate([{transform:'translate(-4px,3px)'},{transform:'translate(5px,-3px)'},{transform:'none'}],240)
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
for(let n of hits){let d=dt-n;if(d<0||d>200)continue
let x=round(mirror(n==480?151:n==800?159:169)),y=n==1190?34:54
if(d<55)r(0,0,224,86,'#fff7b64a')
for(let j=0;j<20;j++){let a=j*2.4,v=(j%5+2)*(1+d/48);r(x+round(v*Math.cos(a)),y+round(v*Math.sin(a)),j%4+1,2,j%2?white:ok?yell:'#ff6531')}
if(d<110){for(let a=0;a<45;a++)r(x+round(Math.sin(a/4)*4),y-30+a,3,1,ok?yell:'#ff6a2a');spark(x,y,white)}
c.font='bold 9px g';c.fillStyle=white;c.textAlign='center';c.fillText(n==480?'잽!':n==800?'킥!':'공중 킥!',x,y-16)
if(d<30)canvas.animate([{transform:'translate(-3px,3px)'},{transform:'translate(4px,-2px)'},{transform:'none'}],100)}
let wpn=ok&&S.shop?.weapon
if(wpn)for(let n of hits){let d=dt-n;if(d<0||d>330)continue
let x=round(mirror(n==480?151:n==800?159:169)),y=n==1190?34:54,f=d/330
if(wpn==='chiikawa_rod'){
 let rad=8+f*28
 for(let a=0;a<16;a++)r(x+round(Math.cos(a/16*6.283)*rad),y+round(Math.sin(a/16*6.283)*rad*.65),2,2,a%2?'#ff9ccc':'#ffe0ee')
 dot(x-5+round(f*10),y-18-round(f*18),'.#.#./#####/#####/.###./..#..',{'#':'#ff7fb5'})
 spark(x-14+round(f*20),y-4-round(f*10),'#ffd1e8');spark(x+12-round(f*16),y+6-round(f*8),'#ffb6d6')
}else if(wpn==='hachiware_rod'){
 let rad=6+f*32
 for(let a=0;a<16;a++)r(x+round(Math.cos(a/16*6.283)*rad),y+round(Math.sin(a/16*6.283)*rad*.6),2,2,a%2?'#5aa9e8':'#bfe6ff')
 for(let k=0;k<12;k++)r(x-round((1-f)*46)+k*4,y+round(Math.sin(k*1.6+d*.06)*7),2,3,k%3?'#9fd4ff':'#ffffff')
}else{
 let rad=6+f*24
 for(let j=0;j<14;j++){let a=j/14*6.283;r(x+round(Math.cos(a)*rad),y+round(Math.sin(a)*rad*.7),3,3,j%2?'#ffb13b':'#ffe34c')}
 if(f<.55)for(let j=0;j<10;j++){let a=j/10*6.283+f;let v=(j%4+2)*(1+f*2);r(x+round(v*Math.cos(a)),y+round(v*Math.sin(a)),2,2,j%2?'#ff7a2a':white)}
 spark(x,y,white)
}}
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
