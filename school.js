let seated=false,visitor=-1,walking=[],opponent=0,arrival=0,nextBell=12000+Math.random()*4000,lesson=false,clockTime=0
const sprites=[],friends=['주호박','번개준','전류찬']
portraits.forEach((src,i)=>{
let img=new Image()
img.onload=()=>{
let a=document.createElement('canvas');let grid=[48,128,40][i];a.width=a.height=grid
let ctx=a.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(img,0,0,grid,grid)
let frame=ctx.getImageData(0,0,grid,grid),d=frame.data,stack=[0]
while(stack.length){let n=stack.pop(),k=n*4;if(!d[k+3]||Math.min(d[k],d[k+1],d[k+2])<217)continue
d[k+3]=0;stack.push(n-1,n+1,n-grid,n+grid)}
ctx.putImageData(frame,0,0);sprites[i]=a}
img.src='data:image/png;base64,'+src})
const faculty=$('#faculty'),fc=faculty.getContext('2d')
function prepareFaculty(){
if(faculty.width!==map.width*2||faculty.height!==map.height*2){faculty.width=map.width*2;faculty.height=map.height*2}
fc.clearRect(0,0,faculty.width,faculty.height);fc.imageSmoothingEnabled=false}
function teacher(i,x,y,size){
let a=sprites[i];if(!a)return
let [sx,sy,w,h]=[[6,6,36,36],[28,24,76,80],[9,7,24,27]][i]
let atDesk=room===1&&size!==35,scale=[60/36,60/80,60/27][i]
let width=round(w*scale),height=round(h*scale),top=2*y-height+(atDesk?12:0)+round(Math.sin(clockTime/390+i)*1.3)
fc.save()
if(atDesk){
fc.beginPath();fc.rect(0,0,faculty.width,2*y);fc.clip()
box(x-14,y-25,29,25,'#894438')
}else x+=Math.sin((clockTime-arrival)/460)*2
fc.drawImage(a,sx,sy,w,h,round(x*2-width/2),top,width,height)
fc.restore();if(!atDesk&&lesson){let tip=round(x)-(i===0?14:21),ty=i===0?y-18:y-30+round(2*Math.sin(clockTime/560));if(i!==0)limb(round(x)-9,y-10,tip,ty,1,"#d78a45");spark(tip,ty,yell)}}
function seats(w,h,m){
return [[m,base,'대결',chooseOpponent],[m,50,'공식 노트',notes],[33,base-9,'미니마니몬 책상',profile],...friends.map((name,i)=>[i===1?33:w-33,i?h-5:base-9,name+' 책상',()=>meet(i)])]}
function chooseOpponent(){panel('대결 상대 선택','<article><b>'+rank().name+'</b> · 상대 HP '+rank().hp+' · 반격 −'+rank().hit+(rank().seconds?' · 문제당 45초':'')+'<br>승리 보너스　'+rank().coins+' 코인 · '+rank().bonus+' EXP</article><div id=menu>'+friends.map((name,i)=>'<button onclick="start(3,'+i+')">'+name+(inWard(i)?' · 보건실에서 회복 중':' 대결하기')+'</button>').join('')+'</div>')}
const talks=[
[['오늘은 내 호박 펀치를 조심해!','약점이 뭐야?','병렬저항! 같은 저항 두 개면 절반이래. 자꾸 더하고 싶다니까.']],
[['자판기에서 레몬 탄산 뽑았어. 한 모금 할래?','넌 공부할 때 뭐부터 해?','나는 옴의 법칙부터! V = IR만 알아도 풀리는 문제가 꽤 많거든.'],['아까 교무실에서 퀴즈 다 맞혔다!','비결이 뭐야?','단위를 먼저 봐. 전류는 A, 전력은 W!']],
[['나 오늘 변압기 문제 풀다가 배에서 꼬르륵 소리 났어.','같이 라면 먹으러 갈까?','좋지! 난 치즈 라면. 대결에서 지는 사람이 물 붓기다!'],['모터가 도는 속도, 어떻게 외워?','극수가 늘면 느려져!','맞아! 같은 주파수에서 극수가 두 배면 동기속도는 절반이지.']]]
const branchTalks=[
 // 주호박
 [
  {open:'야 미니마니몬! 오늘 내 호박 펀치 100만 볼트짜리다!',opts:[
   ['으응~? 건전지 느낌인데~','어어? 방금 건전지라 했냐~ 대단한 호박이거든!'],
   ['어~ 고무장갑 껴야겠네…','헤헤, 절연체 반칙이야~'],
   ['우와~ 무섭다~ (하품)','하품하지 마~ 그래도 조금 무섭지?']
  ]},
  {open:'솔직히 말해 봐. 우리 반에서 누가 제일 잘생겼냐?',opts:[
   ['음… 거울 한 번 볼래~?','아~ 난 호박계 원빈이라고!'],
   ['으응… 당연히 건냥이지~','…인정. 걔한테는 나도 못 이긴다.'],
   ['어~ 글쎄… 다 비슷해~','에이~ 내가 조금 더 낫지 않냐?']
  ]},
  {open:'나 어제 밤새 전기기능사 공부했다!',opts:[
   ['으응~? 몇 쪽 봤어~?','…목차 1쪽? 제목이 너무 길더라.'],
   ['어~ 꿈에서 한 거 아냐~?','어? 어떻게 알았어? 꿈에선 만점이었는데!'],
   ['우와~ 대단하네~','좋아! 이따 같이 문제 풀어 보자!']
  ]},
  {open:'야, 너 코인 몇 개나 있어? 나 완전 부자야!',opts:[
   ['으응~ 그럼 라면 좀 사 줘~','에이~ 내 코인은 눈으로만 보는 관상용이야!'],
   ['어~ 음료수 하나 나눠 줄래~?','음… 문제 맞혀서 같이 벌어 보자~'],
   ['음… 몇 개인데~?','…비밀이야! 프라이버시 지켜 줘!']
  ]},
  {open:'야… 아까 지나가던 유딩이 나 보고 아저씨랬어. 우린 이제 유딩한테 늙크크야…',opts:[
   ['어~ 호박이라 원래 익은 거 아냐~?','아~ 나 아직 싱싱한 단호박이거든~'],
   ['으응~ 난 그냥 느긋한 건데~','그래, 우리 둘 다 여유로운 거야~'],
   ['음… 나도 무릎이 좀 삐걱대네…','그건 네 관절이 잠깐 쉰 거야~']
  ]},
  {open:'야르! 나 방금 전기이론 문제 한 개 맞혔다!',opts:[
   ['으응~ 잘했네~','한 개가 어디야! 다음엔 두 개 맞힐 거야~'],
   ['어~ 말투 포갑다… 따뜻하고 차갑네~','헤헤, 그게 내 매력이지~'],
   ['음… 오늘도 천천히 해 보자~','좋아! 같이 슬렁슬렁 가 보자!']
  ]}
 ],
 // 번개준
 [
  {open:'오늘 내 집중력 100%! 방금 공식 세 개나 외웠어.',opts:[
   ['으응~ 다 맞는 거야~?','잠깐만… 옴의 법칙이 V = I + R이었나?'],
   ['우와~ 나한테도 알려 줘~','좋아! 대신 매운 라면 한 젓가락 줘야 돼.'],
   ['어~ 조금 이따 까먹는 거 아냐~?','어떻게 알았냐… 벌써 하나 날아갔어!']
  ]},
  {open:'너 아까 대결할 때 손 떨렸지? 다 봤다~',opts:[
   ['으응~ 웃겨서 좀 떨렸어~','뭐야, 내 얼굴이 개그냐고~'],
   ['어~ 조금 추웠나 봐~','지금 겨울이긴 하지~ 따뜻하게 입어!'],
   ['음… 다음엔 천천히 해 볼게~','좋아! 나도 천천히 기다려 줄게!']
  ]},
  {open:'변압기 문제랑 라면 끓이기 중에 뭐가 더 어려워?',opts:[
   ['음… 라면 물 맞추기~','역시 너도 미식가구나. 나도 매번 한강이야.'],
   ['으응~ 둘 다 좀 어렵네~','그래도 치즈 라면은 내가 장인이지~'],
   ['어~ 변압기가 더 헷갈려~','맞아… 권수비 생각하다가 라면 다 불었어!']
  ]},
  {open:'야, 사실 나 어제 시험 문제 하나 맞혀서 기분 엄청 좋아.',opts:[
   ['우와~ 잘했네~','하나가 어때서! 시작이 반이라고!'],
   ['으응~ 혹시 찍은 거야~?','쉿! 찍는 것도 실력이다~'],
   ['어~ 축하해~ 천재네~','크크, 이따 사인 필요하면 줄 서~']
  ]},
  {open:'요즘 애들 말 너무 어려워… 나만 늙크크 된 기분이야.',opts:[
   ['으응~ 나도 잘 모르겠어~','아~ 우리 둘이 같이 늙크크 동지네~'],
   ['어~ 그냥 천천히 알면 되지~','맞아, 급할 거 없지~'],
   ['음… 괜찮아, 나랑 같이 쉬자~','헤헤, 왠지 마음이 편해진다!']
  ]},
  {open:'미니마니몬! 오늘 내 점수 보고 기절하지 마라, 야르!',opts:[
   ['으응~ 기대할게~','오~ 기분 좋아! 열심히 풀어 볼게!'],
   ['어~ 오늘 분위기 포갑다… 포근하고 차갑네~','오~ 포갑다 뜻 제대로 아는데? 칭찬할게!'],
   ['음… 잘하면 라면 하나 사 줄래~?','에이~ 코인 아껴야지~ 같이 벌어 먹자!']
  ]}
 ],
 // 전류찬
 [
  {open:'매운 라면에 치즈 한 장, 두 장? 인생 최대 고민이다.',opts:[
   ['음… 두 장이 더 부드럽지~','역시 넌 내 영혼의 단짝이다!'],
   ['으응~ 라면 먹고 천천히 공부하자~','배고프면 머리가 안 돌아간다고! 이거 과학이야!'],
   ['어~ 그냥 한 장도 괜찮을 듯~','그래? 그럼 반만 더 넣어 볼까~']
  ]},
  {open:'나 방금 건냥이한테 손 핥아졌어! 완전 선택받았지?',opts:[
   ['으응~ 손에 국물 묻은 거 아냐~?','…어쩐지 엄청 정성스럽게 핥더라…'],
   ['우와~ 부럽다~ 나는 그냥 잤는데…','크크, 집사 레벨 차이가 좀 나지~'],
   ['어~ 건냥이가 너 좋아하나 봐~','헤헤, 기분 완전 좋아졌다!']
  ]},
  {open:'오늘 대결 지는 사람이 청소 당번 하는 거 어때?',opts:[
   ['으응~ 좋아~ 건냥이 응가도~','어어? 그건 좀 센데… 좋다, 열심히 해 볼게!'],
   ['음… 그냥 같이 치우는 게 낫지 않아~?','오~ 그것도 괜찮네! 사이좋게 청소하자~'],
   ['어~ 오늘은 좀 피곤해서 쉬고 싶어~','그래~ 다음에 기운 날 때 같이 해!']
  ]},
  {open:'미니마니몬, 솔직히 나 없으면 교실 심심하지?',opts:[
   ['음… 조금 조용하긴 하지~','아~ 그래도 심심하긴 하잖아~'],
   ['으응~ 네가 있어서 재밌어~','헤헤, 역시 그럴 줄 알았지!'],
   ['어~ 건냥이도 있어서 괜찮아~','고양이한테 밀렸다… 내 인생…']
  ]},
  {open:'야, 건냥이도 아까 나보다 너한테 먼저 갔어. 완전 긁히네…',opts:[
   ['으응~ 내가 간식 냄새 났나 봐~','아~ 다음엔 나도 츄르 들고 온다~'],
   ['어~ 건냥이 마음이 원래 왔다 갔다 해~','맞아, 고양이 마음은 아무도 모르지~'],
   ['음… 이따 같이 놀아 주자~','좋아! 건냥이 낚싯대 챙겨 올게!']
  ]},
  {open:'아까 대결에서 내가 질 뻔했네. 완전 아슬아슬했다, 야르!',opts:[
   ['으응~ 잘 버텼네~','헤헤, 나름 열심히 했지!'],
   ['어~ 오늘 날씨 포갑다… 포근하고 차갑네~','크크, 포근한데 차갑지?'],
   ['음… 다음엔 천천히 또 해 보자~','좋아! 편할 때 또 불러 줘!']
  ]}
 ]
]
function meet(i){
if(inWard(i))return patientTalk(i)
if(room===4&&resting.some(a=>!a.staff&&a.i===i))return restChat(i,false)
let scenes=branchTalks[i],idx=Math.floor(Math.random()*scenes.length)
function showScene(picked=-1){
 let s=scenes[idx]
 let body=picked<0
  ?'<article><b>'+friends[i]+'</b><br>'+s.open+'</article><div id=menu>'+s.opts.map((o,k)=>'<button data-opt="'+k+'">'+(k+1)+'. '+o[0]+'</button>').join('')+'</div>'
  :'<article><b>미니마니몬</b><br>'+s.opts[picked][0]+'</article><article><b>'+friends[i]+'</b><br>'+s.opts[picked][1]+'</article><div id=menu><button id=nextTalk>다른 이야기</button></div>'
 let giftBtn=giftCount()>0?'<button id=giveFriendDrink>음료수 주기 · 보유 '+giftCount()+'개</button>':''
 let dollBtn=dollCount()>0?'<button id=giveFriendDoll>🎁 인형 선물 · 보유 '+dollCount()+'개</button>':''
 let actions='<div id=menu style="margin-top:8px">'+(!room&&visitor<0?'<button id=ramenTogether>같이 라면 먹자! · 20코인</button>':'')+giftBtn+dollBtn+'<button class=gold onclick="start(3,'+i+')">⚡ 대결하기</button><button onclick="start('+[2,0,1][i]+')">같이 공부하기</button></div>'
 panel(friends[i]+' · 찐친 수다',body+actions)
 dlg.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>showScene(+b.dataset.opt))
 if($('#nextTalk'))$('#nextTalk').onclick=()=>{let next=idx;if(scenes.length>1)while(next===idx)next=Math.floor(Math.random()*scenes.length);idx=next;showScene(-1)}
 if($('#ramenTogether'))$('#ramenTogether').onclick=()=>{dlg.close();inviteMeal(i)}
 if($('#giveFriendDrink'))$('#giveFriendDrink').onclick=()=>giftRest(i,false)
 if($('#giveFriendDoll'))$('#giveFriendDoll').onclick=()=>giftDoll(i,false)
}
showScene(-1)}
let seatPath=[]
function walkToDesk(){
if(room||seated)return
held={};let [x,y]=spots[2]
T=[x+25,y-9];seatPath=[[x,y-9],null]
}
function sit(){seated=true;P=spots[2].slice(0,2);T=P.slice();held={}}
function student(i,x,y,walk){
kid(x,y,i===0,clockTime,walk)
if(i>0){box(x-7,y-23,15,5,i===1?teal:'#fa80be');r(x-7,y-19,17,2,ink);r(x-6,y-11,12,5,i===1?'#209476':'#b54d89');r(x,y-11,2,5,white)}}
function classroom(){
for(let i=2;i<6;i++){
let [x,y]=spots[i]
desk(x,y,i%2);if(i===2&&seated||i>2&&!travel(i-3)){student(i-3,x,y-9,false);c.save();c.beginPath();c.rect(x-20,y-16,40,20);c.clip()
desk(x,y,i%2);c.restore();if(lesson&&i===called+2)raiseHand(x,y)}}
if(visitor>=0)walkTeacher()}
function travel(i){
if(care?.guest===i)return {social:true}
if(inWard(i)||buddy?.i===i)return {social:true}
if(visitor>=0){
let from=returning[i],f=(clockTime-arrival)/2400
if(!from||f>=1)return null
return {from,f}}
let n=(clockTime-recess)/1000-7-i*8;if(n<0)return null
let cycle=Math.floor(n/163);n%=163
for(let j=0;j<4;j++){
 let to=1+(j+i+1)%4,len=to===4?61:34
 if(n<len){
  let u=to===4?4+slowRest(n-4):n
  return u>=15?null:{u,roundNo:cycle*4+j,to}
 }
 n-=len
}}
function visits(){
walking=[];resting=[];guestBeds=0
for(let i=0;i<3;i++){
let v=travel(i);if(!v||v.social)continue
let {u,to}=v,w=map.width,x=w-27,y=63
if(v.from&&!room){let [a,b]=spots[i+3];x=round(v.from[0]*(1-v.f)+a*v.f);y=round(v.from[1]*(1-v.f)+(b-9)*v.f)}else
if(!room&&(u<4||u>11)){
let [a,b]=spots[i+3],f=Math.min(u,15-u)/4
x=round(a+(x-a)*f);y=round(b+(y-b)*f+12*Math.sin(f*Math.PI))
}else if(room===to&&u>=4&&u<=11){
if(room===4){bedVisit(i,v,false);continue}
if(room>=2){visitActivity(i,v);continue}
let f=Math.sin((u-4)/7*Math.PI)
x=round(x+(w*.37-x)*f);y=round(y+(base+19-y)*f)
}else continue
student(i,x,y,true);walking[i]=[x,y]
tag(x,y-28,friends[i],teal,10+i)
}}
let returning=[],recess=0,previous=''
let returningTeacher=-1,officeTime=-10000,chairTarget=0,chair=0,route=null,called=-1,order=[],pool=[],current=null,phase='idle',deadline=0,choice=-1,award='',depart=0,teacherIndex=0
function go(to,approved=false){
if(care){if(!S.hp)return;endRest()}
if(mealBusy()&&!approved)return
if(route&&!route.inside){
 if(room===to){route=null;P[1]=Math.max(P[1],70);T=P.slice()}else route.to=to
 travelUI();return
}
if(route?.inside)arrivalInput()
if(room===to)return
if(!room&&!approved&&visitor>=0&&phase!=='leaving'){
held={};if(P[1]<67)P[1]=74;T=P.slice()
panel(teachers[visitor],'<article>미니마니몬, 어디 가니? 아직 수업 중이야.</article><div id=menu><button id=outside>'+rooms[to]+'에 잠깐 다녀올게요!</button><button class=gold onclick="dlg.close()">계속 수업 들을게요</button></div>')
$('#outside').onclick=()=>{dlg.close();go(to,true)};return}
if(!approved)clearBuddy()
held={};seatPath=[];chairTarget=0;chair=0;seated=false
route={to,from:P.slice(),start:performance.now(),duration:Math.max(350,Math.hypot(map.width-27-P[0],62-P[1])*5),inside:false}
T=[map.width-27,62];travelUI()}
function doorOpen(){
return room===1&&(staffTrip().u>-.4&&staffTrip().u<0||staffTrip().u>=7&&staffTrip().u<7.4)||room===1&&clockTime-officeTime<420||route&&(route.inside||performance.now()-route.start>route.duration*.76)||!room&&visitor>=0&&(clockTime-arrival<470||phase==='leaving'&&clockTime-depart>1830)}
function walkDoor(){
let now=performance.now(),a=route,f=Math.min(1,(now-a.start)/a.duration)
P=a.from.map((v,i)=>round(v+(T[i]-v)*f))
if(f===1){
if(!a.inside){
sfx('hit',.47,.8);a.inside=true;a.start=now;a.duration=440;enter(a.to,true);a.from=P.slice()
$('#stage').animate([{opacity:.35},{opacity:1}],300)
}else {route=null;if(buddy?.mode==="following")toTable(now)}}
draw(now)}
function officeTeacher(i,x,y){
if(i===visitor)return
let trip=staffTrip()
if(i===trip.i&&!(i===returningTeacher&&clockTime-officeTime<4000)){
if(staffAway(i))return
if(trip.u<0||trip.u<9){
let f=trip.u<0?(trip.u+2)/2:(9-trip.u)/2
let pos=blendPoint([x,y-11],[map.width-27,63],f)
teacher(i,...pos,35);return}}

let v=Math.min(1,(clockTime-officeTime)/2350)
if(i!==returningTeacher||v>=1)return teacher(i,x,y-11,37)
teacher(i,round((map.width-27)*(1-v)+x*v),round(63+(y-74)*v+2*Math.sin(v*16)),35)}
function drawChair(){
let [x,y]=P
kid(x,y,0,performance.now())
box(x-6,y-5,13,5,'#38426d');r(x-6,y-1,5,1,white);r(x+2,y-1,5,1,white)}
function raiseHand(x,y){
let d=x<map.width/2?1:-1,h=y-35+round(Math.sin(clockTime/125)*2)
limb(x+d*6,y-20,x+d*12,h+3,3,['#476aca','#c73f35','#209476','#b54d89'][called])
box(x+d*12-3,h-2,7,7,'#ffbf84');spark(x+d*18,h-3,yell)}
function walkTeacher(){
let f=phase==='leaving'?1-Math.min(1,(clockTime-depart)/2300):Math.min(1,(clockTime-arrival)/2600)
teacher(visitor,round(map.width-27-(map.width/2-27)*f),round(63+30*f+Math.sin(f*16)*1.6),35)}
let roster=4
function nextStudent(t){
order=order.filter(n=>!n||!inWard(n-1))
if(!order.length||!pool.length){leaveClass(t);return}
called=order.shift();current=pool.pop();choice=-1;award='';phase='asking'
deadline=t+(called===0?[15,20,30,40,45][(current.difficulty||1)-1]*1000:2700)}
function leaveClass(t){
phase='leaving';depart=t;lesson=false;called=-1;deadline=t+2300}
function respond(value,t){
if(phase!=='asking')return
choice=value;phase='feedback';deadline=t+3400
if(value>=0)sfx(value===current.answer?'right':'wrong',called===0?1:.55);if(called!==0||value<0)return
let prev=S.xp
if(value===current.answer){let xp=S.buff>Date.now()?15:10;S.xp+=xp;award='　+'+xp+' EXP'}
else{S.xp=Math.max(0,S.xp-10);if(!S.bad.includes(current.id))S.bad.push(current.id);award='　-10 EXP · 오답노트에 저장했어요.'+(level(prev)>level(S.xp)?'　레벨 하락!':'')}
if(level(prev)<level(S.xp)){award+='　레벨 업! Lv.'+level(S.xp);levelUp(prev)}
save();hud();renderClass()}
function renderClass(){
let box=$('#lecture'),i=visitor
box.hidden=room!==0||i<0
if(room)return
$('#board').innerHTML=lesson?'전기'+sub[i]+'<b>'+['V = I × R','V₁/V₂ = N₁/N₂','R = ρL / A'][i]+'</b>':'전기기능사<b>V = IR　P = VI</b>'
if(i<0){box.innerHTML='';return}
let html='<b>'+teachers[i]+' · 전기'+sub[i]+'</b>'
if(phase==='entering')html+='<p>모두 자리에 앉아 볼까요?</p>'
else if(phase==='concept')html+='<p><strong>'+lessons[i][0]+'</strong></p>'+lessons[i][1]+'<p>'+lessons[i][2]+'</p>'
else if(phase==='leaving')html+='<p>오늘 수업은 여기까지! 교무실로 돌아갈게요.</p>'
else{
let studentName=['미니마니몬',...friends][called],q=current,mine=called===0
html+='　'+(roster-order.length)+'/'+roster+'<p><strong>'+studentName+'</strong> '+(phase==='feedback'?'답변 확인':mine?'직접 답을 골라 주세요!':'손을 들었어요!')+'</p>'+q.prompt
if(mine&&phase==='asking')html+='<small id=seconds></small><div class=grid>'+q.options.map((v,j)=>'<button data-pick="'+j+'">'+(j+1)+'. '+v+'</button>').join('')+'</div>'
else if(phase==='asking')html+='<p>'+q.options.map((v,j)=>(j+1)+'. '+v).join('　')+'</p>'
else if(choice<0)html+='<p>다음에 다시 도전해 봐요. 정답은 <b>'+q.options[q.answer]+'</b></p>'+q.concepts.join(' ')
else html+='<p>'+studentName+' 「'+q.options[choice]+'」</p><b>'+(choice===q.answer?'정답!':'아쉬워요! 정답은 '+q.options[q.answer])+'</b>'+award+'<br>'+q.concepts.join(' ')
}
box.innerHTML='<div>'+html+'</div>'
if(!dlg.open&&phase!=='leaving'&&box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest',behavior:'smooth'})
box.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>respond(+b.dataset.pick,performance.now()))}
function schoolTick(t){
clockTime=t
buddyTick(t)
if(visitor<0&&t>=nextBell&&!room&&!route&&!dlg.open&&!buddy){
returning=friends.map((_,i)=>travel(i)?walking[i]||[map.width-27,63]:null)
visitor=teacherIndex++%3;if(staffAway(visitor,true))visitor=(visitor+1)%3;arrival=t;phase='entering';deadline=t+2650;lesson=false
order=shuffle([0,1,2,3].filter(n=>!n||!inWard(n-1)));roster=order.length;pool=questionsFor(keys[visitor])}
if(visitor>=0){
if(phase==='asking'&&called===0&&$('#seconds'))$('#seconds').textContent=' '+Math.max(0,Math.ceil((deadline-t)/1000))+'초'
if(t>=deadline){
if(phase==='entering'){lesson=true;phase='concept';deadline=t+8000}
else if(phase==='concept')nextStudent(t)
else if(phase==='asking')respond(called===0?-1:Math.random()<.72?current.answer:(current.answer+1+Math.floor(Math.random()*3))%4,t)
else if(phase==='feedback')nextStudent(t)
else if(phase==='leaving'){returningTeacher=visitor;officeTime=t;visitor=-1;phase='idle';recess=t;nextVisit=t+2800;nextBell=t+34000+Math.random()*20000}
}}
let key=[room,visitor,phase,called].join()
if(key!==previous){previous=key;renderClass()}}
const lessons=[
['옴의 법칙 · V = I × R','저항이 같으면 전압이 커질수록 전류도 커져요. 전류를 구할 때는 전압을 저항으로 나누세요.','예시　12 V ÷ 6 Ω = 2 A'],
['변압기 · 권수와 전압','이상적인 변압기에서 전압의 비는 코일을 감은 횟수의 비와 같아요. 2차 권수가 절반이면 전압도 절반이에요.','예시　200회 → 100회라면 220 V → 110 V'],
['전선의 저항 · R = ρL / A','재질과 온도가 같을 때 전선이 길수록 저항은 커지고, 단면적이 넓을수록 저항은 작아져요.','예시　길이는 그대로, 단면적만 두 배면 저항은 절반!']]
let buddy=null,nextVisit=Infinity,socialTurn=0
function mealBusy(){return buddy&&['following','table','eating'].includes(buddy.mode)}
function clearBuddy(){
buddy=null;$('#social').hidden=true;$('#social').innerHTML='';nextVisit=performance.now()+5500}
function socialBox(text,yes,fn){
let box=$('#social')
box.hidden=false
box.innerHTML='<div><b>'+friends[buddy.i]+'</b><br>'+text+'</div>'+(yes?'<button class=gold id=accept>'+yes+'</button><button id=decline>다음에</button>':'')
if(yes){$('#accept').onclick=fn;$('#decline').onclick=clearBuddy
if(buddy.kind===0){
 box.insertAdjacentHTML('beforeend','<button id=noCash>나 돈이 없어</button>')
 $('#noCash').onclick=()=>{
  let i=buddy.i;clearBuddy()
  const roasts=[
   ['헐… 거지구나… 괜찮아, 호박도 가끔 말라비틀어지거든.','라면 20코인이 없냐? 나처럼 문제를 잘 맞춰야지, 바봉!','에휴, 지갑에서 바람 소리 들린다~ 얼른 배지 도전부터 하고 와!'],
   ['20코인도 없어? 혹시 공부를 못하는 편이니…?','내 지갑엔 코인 넘치는데~ 부러우면 5문제 다 맞혀 봐!','아하, 거지구나~ 괜찮아, 다음에 내가 국물 한 숟갈만 줄게!'],
   ['와, 진짜 빈털터리네… 공부는 제대로 하고 있는 거 맞지?','나처럼 문제를 잘 맞혀야 치즈 라면도 사 먹지, 바봉!','거지구나… 괜찮아! 내 라면 먹는 소리라도 실컷 들려줄게~']
  ]
  const line=roasts[i][Math.floor(Math.random()*roasts[i].length)]
  const reply=['으응~ 괜찮아~','어~ 천천히 벌어 오지 뭐~','음… 그래~'][Math.floor(Math.random()*3)]
  panel(friends[i],'<article><b>미니마니몬</b><br>나 돈이 없어…</article><article><b>'+friends[i]+'</b><br>'+line+'</article><button class=gold onclick="dlg.close()">'+reply+'</button>')
 }
}}
if(box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest',behavior:'smooth'})}
function newBuddy(i,kind,t){
let [x,y]=spots[i+3]
buddy={i,kind,mode:'approach',pos:walking[i]?.slice()||[x,y-9],time:t}}
function inviteMeal(i){
if(inWard(i))return patientTalk(i)
if(room||visitor>=0||route||mealBusy())return
if(S.coins<prices[2]){clearBuddy();buyFood(2);return}
if(buddy?.i!==i)newBuddy(i,0,performance.now())
buddy.mode='following';buddy.from=buddy.pos.slice()
socialBox('좋아! 같이 탕비실로 가자.')
go(2,true)}
function toTable(t){
buddy.mode='table';buddy.time=t;buddy.from=buddy.pos.slice();buddy.player=P.slice()
T=[map.width/2-33,map.height-12];held={}
socialBox('마주 보고 앉자. 내가 라면 끓여 왔어!')}
function blendPoint(a,b,f){return a.map((v,i)=>round(v+(b[i]-v)*Math.min(1,Math.max(0,f))))}
function buddyTick(t){
if(!buddy){
if(room||visitor>=0||route||dlg.open||t<nextVisit||nextBell-t<7000)return
let i=[2,0,1][socialTurn%3]
if(travel(i))i=friends.findIndex((_,k)=>!travel(k))
if(i<0)return
newBuddy(i,socialTurn++%3,t)}
let b=buddy,dt=t-b.time
if(b.mode==='following'&&route){
let f=(t-route.start)/route.duration
b.pos=route.inside?[map.width-27-round(16*f),round(62+16*f)]:blendPoint(b.from,[map.width-27,62],f*.96)
}else if(b.mode==='table'){
let f=dt/1900
P=blendPoint(b.player,T,f)
b.pos=blendPoint(b.from,[map.width/2+33,map.height-12],f)
if(f>=1){chair=-1;b.mode='eating';b.time=t;let receipt=buyFood(2);socialBox('호로록! '+receipt+' · EXP ×1.5')}}
else if(b.mode==='eating'&&dt>5600){
b.mode='back';b.time=t;b.from=b.pos.slice();$('#social').hidden=true}
else if(b.mode==='back'){b.pos=blendPoint(b.from,[map.width-27,63],dt/1800);if(dt>1800)clearBuddy()}
else if(b.mode==='approach'){
let target=[P[0]+(P[0]>map.width/2?-24:24),P[1]],dist=Math.hypot(target[0]-b.pos[0],target[1]-b.pos[1])
b.pos=blendPoint(b.pos,target,5/Math.max(1,dist))
if(dist<6){
b.mode='talk';b.time=t
let i=b.i
if(b.kind===0)socialBox('같이 탕비실 가서 라면 먹을래? 각자 20코인이야!','좋아! · 20코인',()=>inviteMeal(i))
else if(b.kind===1)socialBox('한 판 붙자! 이번엔 내가 이길 거야.','대결 수락',()=>{clearBuddy();start(3,i)})
else socialBox('오늘 수업 어땠어? 나랑 잠깐 얘기할래?','얘기하자',()=>{clearBuddy();meet(i)})}}
else if(b.mode==='talk'&&(dt>11000||nextBell-t<1400||Math.hypot(P[0]-b.pos[0],P[1]-b.pos[1])>60))clearBuddy()}
function drawBuddy(t){
if(!buddy)return
let {pos:[x,y],i,mode}=buddy
let eating=mode==='eating'
c.save();c.translate(x,y);if(eating&&i!==0)c.scale(-1,1)
student(i,0,0,!eating&&mode!=='talk');c.restore()
if(eating){
box(x-6,y-5,13,5,'#38426d')
for(let side of [-1,1]){
let m=map.width/2+side*17,h=map.height-27
let color=side<0?'#ed3527':'#ffd032'
box(m-7,h-3,15,9,color);r(m-6,h-3,13,2,'#ffed85')
for(let k=0;k<12;k++)r(m+side*(k+1),h+round(Math.sin(t/90+k*.7)),2,2,k%3?yell:color)
for(let j=0;j<2;j++)r(m-3+5*j,h-10+round(Math.sin(t/170+j)),1,5,white)}
}else if(mode==='approach'||mode==='talk'){
walking[i]=[x,y];tag(x,y-29,friends[i],teal,10+i)}}
