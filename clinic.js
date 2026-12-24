let care=null
const nurseName='솜이 보건 선생님'
function clinicStatus(){return care?care.stage==='rest'?'회복 중　HP '+S.hp+' / 100':care.stage==='ride'?'긴급 이송 중':'침대로 이동 중':'보건실　·　무료 휴식'}
function clinicHint(){return care?.excused&&S.hp===100?'쉿! 솜이 선생님이 이불을 덮어 줬어요.':care?'편하게 쉬어요. 1초마다 HP +2':'HP 20 이하일 때 침대에서 쉴 수 있어요.'}
function clinicSpots(){
 let m=map.width/2
 return [[round(m*.39),base,'회복 침대',rest],[m,base,nurseName,consult],[round(m*1.61),base,'꾀병 부리기',prank]]
}
const chessChats=[
 ['반가워! 나는 솜이야. 지금 머릿속으로 나이트(말) 세 수 앞을 읽는 중이었단다.','체스도 나이트처럼 한 칸씩 틀어서 생각하면 막혔던 전기 문제도 풀릴 때가 있어!'],
 ['공부는 폰(졸병)이랑 닮았어.','느려 보여도 끝까지 한 칸씩 걸어가면 퀸으로 승급(프로모션)하는 법이란다!'],
 ['킹이 위험할 땐 뭐부터 해야 할까?','바로 캐슬링! 미니마니몬도 체력(HP) 떨어지면 쑥스러워 말고 보건실로 캐슬링하렴.'],
 ['나 아까 주호박이랑 체스 뒀다가 10수 만에 체크메이트 시켰어!','비결이 뭐냐고? 상대가 폰만 보느라 내 비숍 대각선을 못 보더라고~'],
 ['전기회로랑 체스판은 은근 닮았단다.','전류가 길을 찾듯, 체스도 길이 열려 있는 룩(성) 하나만 있으면 단숨에 판을 뒤집지!'],
 ['오프닝에서 서두르면 금방 실수하게 돼.','시험장에서도 첫 문제부터 급하게 풀지 말고, 차분하게 중앙을 잡듯이 쉬운 문제부터 챙기렴.'],
 ['비숍은 대각선으로 쭉 뻗어 나가지.','공부하다 지칠 땐 잠깐 시선을 대각선 창밖으로 돌려 봐. 눈도 쉬어야 체크메이트 안 당해!'],
 ['체스에서 제일 멋있는 수가 뭔지 아니?','퀸을 아끼는 게 아니라, 결정적인 순간에 과감하게 두고 이기는 수란다. 휴식도 똑같아!']
]
function chessTalk(){
 let idx=(sequences.chess??0)%chessChats.length
 sequences.chess=(idx+1)%chessChats.length
 let [a,b]=chessChats[idx]
 panel(nurseName+' · 체스 수다 ♟️','<article><b>'+nurseName+'</b><br>'+a+'</article><article>'+b+'</article><div id=menu><button class=gold id=moreChess>체스 이야기 더 듣기</button><button onclick="consult()">보건실 안내로</button><button onclick="dlg.close()">다음에 한 판 둬요!</button></div>')
 $('#moreChess').onclick=chessTalk
}
function consult(){
 let idx=(sequences.nurseGreet??0)%chessChats.length
 sequences.nurseGreet=(idx+1)%chessChats.length
 let greet=S.hp<=20?'어머, 체크메이트 직전이네! 많이 지쳤구나. 왼쪽 침대로 얼른 캐슬링하렴!':chessChats[idx][0]
 panel(nurseName,'<article>'+greet+'</article><p>HP가 20 이하라면 무료로 1초에 2씩 회복해요. 최대 100까지 쉴 수 있어요.</p>'+(S.hp<=20?'<button class=gold onclick="dlg.close();rest()">쉬러 가기</button> ':'')+'<button class=gold id=chessBtn>♟️ 체스 이야기</button> <button onclick="prank()">꾀병 부리기</button>')
 $('#chessBtn').onclick=chessTalk
}
function nurse(x,y){
 let k=round(Math.sin(clockTime/310));y+=k
 box(x-8,y-12,17,12,'#71d7bc')
 for(let d of [-1,1]){
 box(x+d*6-2,y-31,6,14,white);r(x+d*6,y-29,2,10,'#ffa5aa')
 box(x+d*4-2,y-3,5,4,white)}
 box(x-10,y-22,21,14,'#fff7de')
 box(x-6,y-25,13,6,white);r(x,y-25,2,6,'#f45878');r(x-2,y-23,6,2,'#f45878')
 for(let d of [-1,1]){r(x+d*5,y-16,2,3,ink);r(x+d*7-1,y-12,3,2,'#ffaca5')}
 r(x,y-13,2,2,'#bf6c77');r(x-1,y-5,4,2,white)
}
function bed(x,y,trim){
 box(x-25,y-17,51,14,'#c5dfef');box(x-24,y-22,49,12,white)
 box(x-22,y-23,14,11,'#ebffff','#7facc5')
 box(x-6,y-22,30,13,trim);r(x-4,y-20,26,2,white)
 for(let d of [-1,1])box(x+23*d-2,y-(d<0?27:18),5,d<0?28:19,'#cde7ee')
}
function clinicArt(){
 let m=map.width/2,y=base,x=spots[2][0]
 bed(spots[0][0],y,'#5adac7');bed(spots[0][0],map.height-5,'#7fb9e8');bed(x,map.height-5,'#a799ed')
 nurse(m,y-3);box(m-16,y-10,33,12,'#76b9ac');box(m-18,y-11,37,5,white)
 box(x-13,y-29,27,30,'#65b4bd');box(x-11,y-27,23,17,white)
 r(x-2,y-25,5,13,'#ef5573');r(x-6,y-21,13,5,'#ef5573')
 box(x-10,y-8,21,6,'#d6f5fa');r(x-3,y-6,7,1,ink)
}
function lying(x,y,i,staff=false,cover='#55cbb5'){
 c.save();c.translate(x+3,y-19);c.rotate(-Math.PI/2)
 if(staff)staffSprite(i,0,0,false);else student(i,0,0,false)
 c.restore()
 box(x-6,y-27,29,17,cover);r(x-4,y-25,25,3,white)
 c.font='7px g';c.fillStyle=ink;c.fillText('Zz',x-16,y-30+round(Math.sin(clockTime/250)))
}
function emergency(){
 if(S.hp||care)return
 dlg.close();clearBuddy();held={};route=null;seatPath=[];stopClock()
 care={stage:'ride',start:performance.now(),guest:S.lastRival};delete S.lastRival;save()
 enter(4,true);$('#act').disabled=true
}
function rest(){
 if(care){if(S.hp)endRest();return}
 if(S.hp>20)return consult()
 walkToBed(false)
}
function walkToBed(excused){
 if(room!==4||care||route)return
 held={};care={stage:'walk',start:performance.now(),from:P.slice(),excused};hud()
 $('#act').textContent='휴식 취소'
}
function endRest(){
 if(care?.guest!=null)clearBuddy();care=null;T=P.slice();$('#act').disabled=false;$('#act').textContent='침대에서 쉬기';hud()
}
function careTick(){
 let t=performance.now(),a=care,x=spots[0][0]
 if(a.stage!=='rest'){
 let f=Math.min(1,(t-a.start)/(a.stage==='ride'?2000:1100))
 P=blendPoint(a.from||[map.width-27,65],[x+8,base+6],f);T=P.slice()
 if(f>=1){a.stage='rest';a.last=t;a.firstRise=t+(a.excused?10000:0);$('#act').textContent='일어나기';hud()}
 }else if(t-a.last>=1000){
 let count=Math.floor((t-a.last)/1000);a.last+=count*1000;S.hp=Math.min(100,S.hp+2*count)
 save();hud();$('#act').disabled=false
 if(S.hp===100&&t>=a.firstRise)endRest()
 }}
function patientArt(t){
 let [x,y]=P
 if(care.stage==='walk')return kid(x,y,0,t,true)
 if(care.stage==='ride'){
 lying(x,y,-1,false,'#ff788c');box(x-23,y-13,47,5,white)
 for(let d of [-1,1])box(x+d*18-3,y-9,7,7,'#605671')
 spark(x,y-36,Math.sin(t/80)>0?'#f14455':teal)
 }else{
 lying(spots[0][0],base,-1)
 spark(spots[0][0]+14,base-31,'#4bffbb')
 }}
function staffSprite(i,x,y,moving){
 let a=sprites[i];if(!a)return
 let [sx,sy,w,h]=[[6,6,36,36],[28,24,76,80],[9,7,24,27]][i]
 c.save();c.imageSmoothingEnabled=false
 c.drawImage(a,sx,sy,w,h,x-12,y-25+(moving?round(Math.sin(clockTime/70)):0),25,26)
 c.restore()}
function bedVisit(i,v,staff){
 let free=[0,1,2].filter(j=>!bedTaken(j))
 if(!staff&&staffAway(staffTrip().i)&&staffTrip().to===4)free.pop()
 let slot=staff?free.at(-1):free[guestBeds++]
 if(slot==null)return
 let t=v.u-4,door=[map.width-27,63],x=spots[slot][0],y=map.height-5
 if(slot===1)bed(x,y,'#7fb9e8')
 let f=Math.min(1,t/2,(7-t)/2),p=blendPoint(door,[x,y],f)
 if(f===1)resting.push({x,y,i,staff});if(f===1)lying(x,y,i,staff,staff?'#a799ed':'#7fb9e8')
 else if(staff)staffSprite(i,...p,true)
 else student(i,...p,true)
 if(!staff)walking[i]=p
 tag(p[0],p[1]-(f===1?36:27),(staff?teachers:friends)[i]+(f===1?' · 대화':''),teal,f===1?(staff?20:30)+i:staff?-1:10+i)
}
function staffTrip(){
 let t=clockTime/1000,cycle=Math.floor(t/189),n=t%189
 for(let slot=0;slot<9;slot++){
  let to=[4,2,3][(slot+Math.floor(slot/3))%3],len=to===4?39:12
  if(n<len)return {i:slot%3,to,u:to===4?slowRest(n-2):n-2,roundNo:cycle*4}
  n-=len
 }
}
function staffAway(i,ignoreVisitor=false){
 let a=staffTrip()
 return a.i===i&&a.u>=0&&a.u<7&&(ignoreVisitor||visitor!==i)&&!(i===returningTeacher&&clockTime-officeTime<4000)}
function staffVisits(){
 let a=staffTrip()
 if(room!==a.to||!staffAway(a.i)||mealBusy())return
 a.u+=4
 if(room===4)bedVisit(a.i,a,true)
 else visitActivity(a.i,a,true)
}

const restDuration=180000
function inWard(i){return S.ward?.[i]?.until>Date.now()}
function bedTaken(j){return friends.some((_,i)=>inWard(i)&&S.ward[i].bed===j)}
function admit(i){
 if(buddy?.i===i)clearBuddy()
 S.ward??={}
 S.ward[i]={duration:restDuration,until:Date.now()+restDuration,bed:[0,1,2].find(j=>!bedTaken(j)),max:match.hp}
 if(visitor>=0){
  order=order.filter(n=>n!==i+1)
  if(called===i+1)nextStudent(performance.now())
 }
}
function carryFriend(i,elapsed){
 let x=round(187-226*Math.min(1,elapsed/1700)**1.6)
 if(x< -26)return
 let y=81+round(Math.sin(elapsed/50))
 lying(x,y,i,false,'#ff829a')
 box(x-24,y-12,49,5,white)
 for(let d of [-1,1])box(x+d*18-3,y-8,7,7,'#7f83a2')
 spark(x-17,y-39,elapsed%300<150?teal:'#ff6370')
}
function patientAt(x,y){
 return friends.findIndex((_,i)=>inWard(i)&&Math.abs(x-spots[S.ward[i].bed][0])<=27&&Math.abs(y-map.height+22)<21)
}
function patientHP(i){
 let a=S.ward[i]
 return Math.min(a.max,Math.floor(a.max*(1-(a.until-Date.now())/(a.duration||120000))))
}
function wardDraw(){
 if(room!==4)return
 friends.forEach((name,i)=>{
  if(!inWard(i))return
  let a=S.ward[i],x=spots[a.bed][0],y=map.height-5
  if(a.bed===1)bed(x,y,'#80bbed')
  lying(x,y,i,false,['#fb9266','#53d5c3','#e98ab7'][i])
  box(x-20,y-9,41,5,'#31334c')
  r(x-19,y-8,round(39*patientHP(i)/a.max),3,teal)
  tag(x,y-35,name+' · 대화',teal,10+i)
 })
}
function followPatient(i){
 dlg.close()
 if(room===4){patientTalk(i);return}
 go(4)
}
function patientTalk(i){
 if(!inWard(i))return meet(i)
 let name=friends[i]
 if(room!==4){
  panel(name+' · 보건실','<p>'+name+'이 지금 침대에서 쉬고 있어요.</p><button class=gold id=visitFriend>병문안 가기</button>')
  $('#visitFriend').onclick=()=>followPatient(i);return
 }
 let lines=[
 ['내 호박 펀치를 피하다니! 마지막 한 방은 진짜 빨랐어.','호박은 튼튼하다고! 조금만 더 누워 있으면 돼.','좋아! 다음엔 호박 어퍼컷을 보여 주지!'],
 ['아까 네 주먹에서 번개가 번쩍했어. 나보다 더 빠르던데?','솜이 선생님이 푹 쉬라고 하셨어. 와 줘서 고마워!','좋지! 그동안 옴의 법칙 좀 복습해야겠다.'],
 ['나 방금 천장에 별이 세 개 보였어. 네 킥 진짜 세다!', '응, 이제 좀 살 것 같아. 회복하면 치즈 라면 먹으러 가자!', '콜! 다음 판에 지는 사람이 라면 물 끓이기다!']
 ][i]
 let topic=nextLine('ward'+i,restChats[i])
 function say(n){
  if(!inWard(i))return meet(i)
  panel(name+' · 회복 중','<small id=wardClock>HP '+patientHP(i)+' / '+S.ward[i].max+'　·　약 '+Math.ceil((S.ward[i].until-Date.now())/1000)+'초 뒤 복귀</small><article>'+(n===3?topic[0]:n===4?topic[2]:lines[n])+'</article><div id=menu><button id=wardReply>'+(n===3?topic[1]:'다른 이야기')+'</button><button id=checkFriend>괜찮아? 많이 아파?</button><button id=rematch>다 나으면 다시 붙자!</button><button id=sendDrink>음료 선물하기 · 보유 '+giftCount()+'개</button><button class=gold onclick="dlg.close()">푹 쉬어!</button></div>')
  $('#wardReply').onclick=()=>{if(n===3)say(4);else{topic=nextLine('ward'+i,restChats[i]);say(3)}};$('#sendDrink').onclick=()=>giftBag(i)
  let timerLabel=$('#wardClock')
  let interval=setInterval(()=>{
   if(!timerLabel.isConnected||!dlg.open){clearInterval(interval);return}
   if(!inWard(i)){clearInterval(interval);panel(name+' · 회복 완료','<p>다 나았어! 교실에서 보자!</p><button onclick="dlg.close()">잘 가!</button>');return}
   timerLabel.textContent='HP '+patientHP(i)+' / '+S.ward[i].max+'　·　약 '+Math.ceil((S.ward[i].until-Date.now())/1000)+'초 뒤 복귀'
  },500)
  $('#checkFriend').onclick=()=>say(1);$('#rematch').onclick=()=>say(2)
 }
 say(3)
}

function drinkCan(x,y,j){
 box(x-4,y-6,9,13,[yell,'#b883ff','#49dafa','#87f43c'][j])
 r(x-3,y-5,7,2,white);r(x-3,y+4,7,2,white);r(x-1,y-2,3,5,ink);r(x-2,y,5,1,ink)
}
function drawGetWell(t){
 const a=care,i=a.guest
 if(i==null||a.stage!=='rest')return
 let f=Math.min(1,(t-a.start-2000)/1600)
 if(a.bye)f=1-Math.max(0,(t-a.bye-2200)/1400)
 if(f<=0){
  if(a.bye){delete a.guest;clearBuddy()}
  return
 }
 let [x,y]=blendPoint([map.width-27,65],[spots[0][0]+34,base+9],f)
 student(i,x,y,f<1);if(f===1)tag(x,y-27,friends[i],teal)
 if(!a.received)drinkCan(x-9,y-10,i)
 else if(f===1){drinkCan(spots[0][0]+11,base-31,i);spark(x,y-30,yell)}
 if(f<1||a.greeted)return
 a.greeted=true
 let box=$('#social')
 box.hidden=false
 let roastOpen=[
  ['공부도 못하는 게! 아까 내 호박 펀치 맞고 바로 뻗었지?','야, 한 방에 쓰러지냐~ 나처럼 공부 좀 해라, 바봉!','에휴, 약골 미니마니몬~ 그래도 졌다니까 불쌍해서'],
  ['공부도 못하는 게! 벌써 여기 누워 있으면 어떡하냐~','크크, 졌다고 울지 마~ 실력 차이 좀 났지?','이래서 전기기능사 따겠어? 불쌍해서 내가'],
  ['야~ 공부도 못하는 게 나한테 덤비다가 실려 왔냐?','완전 KO패네~ 그래도 같은 반이니까 봐준다!','에휴, 문제 좀 더 풀고 와라~ 안타까워서']
 ][i]
 let opener=roastOpen[Math.floor(Math.random()*roastOpen.length)]
 box.innerHTML='<div><b>'+friends[i]+'</b><br>'+opener+' '+food[0][i]+' 하나 던져 준다!</div><button class=gold id=takeDrink>흥, 고맙다…</button><button id=passDrink>필요 없어, 너 마셔!</button>'
 function reply(take){
  if(care!==a||a.bye)return
  a.bye=performance.now();a.received=take
  let hp=S.hp
  if(take){S.hp=Math.min(100,hp+recovery[0]);save();hud()}
  let takeLine=['자존심은 접고 마셔라~ 얼른 나아서 다시 붙자!　HP +'+(S.hp-hp),'다 마시고 공부 좀 하고 와라, 바봉!　HP +'+(S.hp-hp),'내가 사 준 거니까 다음 판엔 좀 버텨 봐라~　HP +'+(S.hp-hp)][i]
  let passLine=['흥, 삐졌냐? 내 배만 불렀네~','오~ 자존심 센데? 이따 교실에서 보자!','그럼 내가 마신다~ 얼른 일어나라, 바봉!'][i]
  box.innerHTML='<div><b>'+friends[i]+'</b><br>'+(take?takeLine:passLine)+'</div>'
 }
 $('#takeDrink').onclick=()=>reply(true)
 $('#passDrink').onclick=()=>reply(false)
 box.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function giftCount(){return (S.gifts||[]).reduce((a,b)=>a+b,0)}
function goGiftShop(){
 dlg.close()
 if(room===2)giftShop()
 else go(2)
}
function giftShop(){
 let price=prices[0]
 panel('병문안용 음료 · '+S.coins+' 코인','<p>친구에게 줄 음료를 가방에 넣어요. 한 개에 '+price+'코인이에요.</p><div id=menu>'+food[0].map((name,j)=>'<button data-gift="'+j+'">'+name+'　<small>보유 '+(S.gifts?.[j]||0)+'개</small></button>').join('')+'</div><button onclick="menu(0)">자판기로</button>')
 dlg.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>{
  if(!b.isConnected)return
  let j=Number(b.dataset.gift)
  if(S.coins<price)return panel('코인 부족','<p>'+(price-S.coins)+'코인이 더 필요해요. 배지 도전에서 정답마다 2코인을 모을 수 있어요.</p><button onclick="challenges()">배지 도전</button>')
  S.gifts??=[0,0,0,0];S.gifts[j]++;S.coins-=price;sfx('prize',.6,1.45);save();hud()
  panel('선물 가방','<article><b>'+food[0][j]+'</b> 하나를 챙겼어요!<br>잔액 '+S.coins+' 코인 · 가방에 총 '+giftCount()+'개</article><p>보건실에서 친구의 침대를 누르고 음료 선물하기를 선택하세요.</p><button class=gold onclick="dlg.close();go(4)">병문안 가기</button> <button onclick="giftShop()">더 사기</button>')
 })
}
function giftBag(i){
 if(!inWard(i))return panel('퇴실 안내','친구가 다 나았어요! 음료는 다음에 선물할 수 있어요.')
 let name=friends[i]
 panel(name+' 병문안',giftCount()?'<p>음료 한 개를 주면 회복 시간이 최대 30초 줄어요.</p><div id=menu>'+food[0].map((drink,j)=>S.gifts[j]?'<button data-give="'+j+'">'+drink+' · '+S.gifts[j]+'개</button>':'').join('')+'</div>':'<p>가방이 비었어요. 탕비실 자판기에서 병문안용 음료를 살 수 있어요.</p><button class=gold onclick="goGiftShop()">탕비실 가기</button>')
 dlg.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{
  let j=Number(b.dataset.give)
  if(!b.isConnected||!S.gifts[j])return
  if(!inWard(i))return giftBag(i)
  S.gifts[j]--;S.ward[i].until-=30000;save()
  panel(name+'에게 선물 완료','<canvas id=scene width=184 height=68></canvas><article><b>'+name+'</b><br>'+food[0][j]+'까지 사 왔어? '+['역시 내 라이벌답다!','완전 감동이야!','내가 좋아하는 맛이야!'][i]+' 고마워!</article><p>'+(inWard(i)?'회복 시간 30초 단축':'회복 완료! 이제 교실로 돌아가요.')+'</p><button class=gold onclick="dlg.close()">교실에서 보자!</button>')
  let scene=$('#scene'),start=performance.now()
  function give(t){
   if(!scene.isConnected||!dlg.open)return
   let f=Math.min(1,(t-start)/1050)
   c=scene.getContext('2d');r(0,0,184,68,'#b2d8df');r(0,36,184,32,'#82adc3')
   bed(122,57,'#66d7bb');lying(122,57,i);kid(70,51,false,t)
   drinkCan(round(80+22*f),round(40-14*Math.sin(f*Math.PI)-9*f),j)
   if(f>.8)spark(114,16,yell)
   c=map.getContext('2d');if(f<1)requestAnimationFrame(give)
  }
  requestAnimationFrame(give)
 })
}
function giftRest(i,staff){
 let name=(staff?teachers:friends)[i]
 if(!giftCount())return panel(name+' · 음료수 주기','<p>가방에 음료수가 없어요. 탕비실 자판기에서 병문안용 음료를 살 수 있어요.</p><button class=gold onclick="goGiftShop()">탕비실 가기</button>')
 panel(name+'에게 음료수 주기','<p>미리 사 둔 음료를 건네 드려요. (+1 EXP)</p><div id=menu>'+food[0].map((drink,j)=>S.gifts[j]?'<button data-give-rest="'+j+'">'+drink+' · '+S.gifts[j]+'개</button>':'').join('')+'</div><button onclick="dlg.close()">다음에</button>')
 dlg.querySelectorAll('[data-give-rest]').forEach(b=>b.onclick=()=>{
  let j=Number(b.dataset.giveRest)
  if(!b.isConnected||!S.gifts[j])return
  S.gifts[j]--;S.xp+=1;sfx('prize',.6,1.45);save();hud()
  let reply=staff?['피카! 딱 피곤했는데 정말 고맙구나! 이제 배터리 100%야!','라이츄~ 시원한 거 마시고 다시 열정 수업할 수 있겠다! 고마워!','허허, 안경 너머로 감동이 번지네. 고마워, 미니마니몬!'][i]:['대결 안 했는데도 챙겨 주다니… 감동이야!','와, 딱 목말랐어! 다음에 내가 라면 살게!','내가 제일 좋아하는 맛! 역시 미니마니몬 최고야!'][i]
  panel(name+'에게 선물 완료','<article><b>'+name+'</b><br>'+food[0][j]+'?! '+reply+'</article><p>다정함 보너스 <b>+1 EXP</b> · 남은 음료 '+giftCount()+'개</p><button class=gold onclick="dlg.close()">'+(staff?'푹 쉬세요!':'푹 쉬어!')+'</button>')
 })
}
