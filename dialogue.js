let resting=[],guestBeds=0
function slowRest(t){return t<2?t:t<32?2+(t-2)/10:t-27}
function restingAt(x,y){return resting.find(a=>Math.abs(x-a.x)<27&&Math.abs(y-a.y+18)<19)}
const sequences={}
function nextLine(key,lines){
 let n=sequences[key]??0
 sequences[key]=(n+1)%lines.length
 return lines[n]
}
talks[0].push(
 ['나 오늘 머리 좀 달라 보이지 않아?','호박 꼭지 다듬었어?','오! 알아본 사람 너밖에 없다. 3밀리 잘랐거든.'],
 ['새 필살기 이름을 정했어. 호박죽 대폭발!','배고플 때 지었지?','어떻게 알았어? 두 번째 후보가 단호박 튀김이었는데.'],
 ['어제 꿈에서 네가 내 책상을 들고 도망갔어.','왜 책상을?','나도 몰라. 근데 내가 의자 들고 따라가더라.'],
 ['나 지금부터 엄청 조용히 공부할 거야.','몇 분이나?','방금 너한테 말해서 기록 깨졌어. 다시 시작.'],
 ['칠판 구석에 내 얼굴 그린 거 너냐?','동그라미 하나던데?','그러니까. 너무 똑같잖아!'],
 ['나도 가끔 대결 전에 떨려.','너도 그래?','응. 그래서 괜히 먼저 큰소리치는 거야. 이건 비밀이다.'])
talks[1].push(
 ['새 기록 세웠어. 다섯 문제 푸는 데 딱 1분!','몇 개 맞혔어?','…다음 기록은 정확도로 세워 보려고.'],
 ['쉬는 시간에 종이비행기 날릴래?','어디까지 날아가는데?','지난번엔 교무실까지 갔어. 선생님이 답장 써서 날려 주셨어.'],
 ['너는 시험 전날 뭐 해?','가방부터 챙겨 놔.','나도 그래야겠다. 저번에 계산기 대신 리모컨 가져갔거든.'],
 ['내가 만든 암기 카드 볼래?','왜 다 노란색이야?','중요한 것만 칠하려고 했는데 다 중요해 보여서.'],
 ['오늘 딱 한 문제만 더 풀고 가자.','아까도 한 문제라며?','이번엔 진짜 마지막! 네가 문제 골라.'])
talks[2].push(
 ['매운 라면에 치즈 한 장, 두 장?','두 장이지!','좋아. 오늘부터 널 우리 반 라면 연구소장으로 임명한다.'],
 ['내 지우개 못 봤어? 분명 여기 뒀는데.','귀 뒤에 있는 건 뭐야?','아, 이건 어제 잃어버린 거야. 하나 더 찾아야 돼.'],
 ['자판기에서 캔 떨어지는 소리 들으면 기분 좋지 않아?','덜컹! 하는 거?','맞아. 근데 방금 그건 내 배에서 난 소리야.'],
 ['우리 합격하면 제일 먼저 뭐 할까?','단체 사진 찍자.','좋아. 주호박은 맨 앞에 세우자. 꼭지가 잘리면 안 되니까.'],
 ['내 오답노트에 별표가 가득해.','어려운 문제가 많았어?','아니, 다시 풀어서 맞힌 거야. 은근 뿌듯하다.'])
const restChats=[
 [
 ['이 베개, 내 머리랑 모양이 비슷하지 않아?','둘 다 동글동글해.','아까 솜이 선생님이 베개 두 개인 줄 아셨대.'],
 ['눈 감으니까 방금 배운 공식이 떠오른다.','어떤 공식?','호박 하나 더하기 베개 하나는 꿀잠.'],
 ['내가 코 골았어? 솔직히 말해 봐.','조금?','다행이다. 꿈에서는 내가 오토바이 타고 있었거든.'],
 ['친구들이 나 찾진 않아?','네 자리 비니까 조용하더라.','그럼 복귀하면 두 배로 떠들어 줘야겠다!'],
 ['여기까지 와 줬네. 사실 살짝 심심했어.','조금 더 있다 갈게.','그럼 우리 소곤소곤 끝말잇기 하자. 호박!']
 ],[
 ['천장 타일 개수를 세고 있어.','몇 개인데?','네가 들어오니까 까먹었어. 같이 처음부터 셀래?'],
 ['눈 좀 붙이려는데 초침 소리가 너무 커.','시계를 옮겨 줄까?','아니, 저 박자에 맞춰 구구단 외우니까 잠이 솔솔 와.'],
 ['쉬는 것도 연습해야 하나 봐.','왜 그렇게 생각해?','가만히 누워 있는데 자꾸 다음 문제부터 생각하게 돼.'],
 ['나 오늘은 좀 천천히 하려고.','번개준이 천천히?','번개도 구름 속에서는 충전할 시간이 필요하잖아.'],
 ['나 없는 동안 진도 많이 나갔어?','내 노트 보여 줄게.','고마워. 모르는 건 나중에 둘이 같이 풀어 보자.']
 ],[
 ['저쪽에서 라면 냄새 안 나?','탕비실 문 닫혀 있는데?','그럼 꿈에서 끓인 게 아직 덜 식었나 봐.'],
 ['이 이불 되게 포근하다.','집에 가져가고 싶지?','응. 근데 솜이 선생님이 내 표정만 보고 안 된다고 하셨어.'],
 ['누워서 보니까 창밖 구름이 잘 보여.','무슨 모양이야?','처음엔 강아지였는데 지금은 커다란 만두야.'],
 ['지금은 아무것도 안 하고 싶어.','그럼 조용히 옆에 있을게.','고마워. 말 안 해도 같이 있으니까 좋다.'],
 ['혹시 내 책상에 포도 주스 있어?','네 이름 적힌 거?','응. 혹시 주호박이 자기 거라고 하면 꼭 이름 보여 줘.']
 ]]
const staffChats=[
 [
 ['어이쿠, 들켰네. 오늘은 선생님도 배터리가 한 칸이야.','저희는 아파야 눕는데요?','맞아, 나도 좀 민망하네. 너도 많이 지치면 아픈 척 말고 그냥 피곤하다고 해.'],
 ['선생님 지금 충전 중이야.','급속 충전은 안 돼요?','그게 되면 벌써 교실에 갔지. 난 베개에 연결해야 겨우 한 칸씩 올라가.'],
 ['방금 종 울렸니?','아직 쉬는 시간이에요.','휴, 다행이다. 꿈에서도 출석 부르고 있었어.'],
 ['쉿, 귀를 베개에 딱 붙이면 아주 조용하단다.','한쪽 귀가 삐져나왔는데요?','그래서 너 오는 소리가 다 들렸구나.']
 ],[
 ['오늘 전동기 설명하느라 팔을 백 바퀴는 돌렸어.','선생님도 과열됐어요?','정확해! 지금은 냉각 운전 중이란다.'],
 ['눈만 잠깐 감은 거야. 진짜 안 잤어.','코 고는 소리가 났는데요?','그건… 변압기 소리를 흉내 낸 거야. 꽤 비슷했지?'],
 ['쉬는 시간마다 질문을 받다 보니 이제야 앉았네.','누워 계신데요?','관찰력이 아주 좋구나. 그건 만점 줄게.'],
 ['책을 가슴에 올려놓으니 잠이 잘 오더라.','저도 수업 시간에 해 봐도 돼요?','그건 쉬는 시간에 같이 실험해 보자꾸나.']
 ],[
 ['안경을 벗으면 칠판이 안 보이고, 쓰면 자꾸 수업 생각이 나.','지금은 벗어 두세요.','그래. 오늘은 네가 선생님보다 잘 가르치는구나.'],
 ['아픈 건 아니고, 아침부터 서 있어서 다리가 피곤해.','등껍질도 무거워요?','그럼. 게다가 오늘은 안에 출석부까지 넣어 왔거든.'],
 ['오늘 보건실 점검하러 왔다가 잠깐 누웠어.','침대도 점검 중이에요?','응. 푹신함은 합격, 일어나기 쉬운지는 아직 모르겠네.'],
 ['가끔은 아무것도 안 하는 시간도 필요하단다.','선생님도요?','특히 선생님이! 오늘만 벌써 쉬라는 말을 열두 번 하고 정작 나는 처음 쉬네.']
 ]]
function restChat(i,staff){
 let key=(staff?'teacher':'break')+i,lines=(staff?staffChats:restChats)[i]
 function show(){
  let line=nextLine(key,lines)
  let giftBtn=giftCount()>0?'<button id=giveRestDrink>음료수 주기 · 보유 '+giftCount()+'개</button>':''
  panel((staff?teachers:friends)[i]+' · 쉬는 중','<article id=words>'+line[0]+'</article><div id=menu><button id=askRest>'+line[1]+'</button><button id=againRest>다른 이야기</button>'+giftBtn+'<button onclick="dlg.close()">'+(staff?'푹 쉬세요!':'푹 쉬어!')+'</button></div>')
  $('#askRest').onclick=()=>{$('#words').insertAdjacentHTML('beforeend','<p><b>미니마니몬</b>　'+line[1]+'</p>'+line[2]);$('#askRest').remove()}
  $('#againRest').onclick=show
  if($('#giveRestDrink'))$('#giveRestDrink').onclick=()=>giftRest(i,staff)
 }
 show()
}
const excuses=[
 ['공식만 보면 머리가 빙빙 돌아요.','그럼 오늘은 회전하지 않는 변압기부터 공부할까?'],
 ['손가락이 아파서 문제를 못 풀겠어요.','대결 버튼은 아주 빠르게 누르던데?'],
 ['배에서 이상한 소리가 나요.','꼬르륵? 탕비실 라면이 부르는 소리네!'],
 ['눈꺼풀이 너무 무거워요.','어젯밤에 몇 시까지 게임했는지부터 들어 볼까?'],
 ['교실 의자에만 앉으면 다리가 굳어요.','그럼 칠판 앞으로 걸어 나와서 한 문제 풀어 볼래?'],
 ['이름이 불릴 때마다 심장이 쿵 해요.','그럼 다음엔 미니마니몬 대신 출석번호로 불러 볼까?'],
 ['제 머릿속이 정전됐어요.','복구하려면 방금 배운 공식부터 하나씩 켜 보자.'],
 ['배지 다섯 문제가 눈앞에서 열 문제로 보여요.','혹시 방금 두 번 도전한 거 아니니?'],
 ['제 그림자가 저보다 먼저 지쳤어요.','그림자는 여기서 쉬라고 해. 넌 교실 갈 시간이야.'],
 ['귀에서 자꾸 종소리가 들려요.','그건 진짜 종이란다. 방금 쉬는 시간 끝났어.'],
 ['주호박의 말장난에 웃다가 볼이 아파요.','그럼 혹시 나도 좀 들을 수 있을까? 오늘 한 번도 못 웃었거든.'],
 ['침대가 저를 자꾸 불러요.','참 이상하네. 이 침대는 방금 너한테 조용히 해 달라던데?']
]
const warnings=[
 '미니마니몬! 1분에 세 번이나? 네 핑계가 내 당근 일기장 한 페이지를 다 채웠어!',
 '잠깐, 아까는 눈이었나, 배였나? 선생님 귀가 길다고 한쪽으로 듣고 흘리는 줄 알았지?',
 '이 녀석, 또 왔구나! 다음 핑계는 국어 시간에 써 보렴. 상상력은 만점이야!'
]
function scold(now){
 let seconds=Math.ceil((S.suspiciousUntil-now)/1000)
 panel('솜이 선생님께 딱 걸렸다!', '<article><b>'+nurseName+'</b><p>'+S.warning+'</p>진짜 힘들면 꼭 말해. 장난은 잠깐 쉬자!</article><p>꾀병은 '+seconds+'초 뒤에 다시 시도할 수 있어요.</p><button class=gold onclick="dlg.close()">네… 반성할게요!</button>')
}
function tryExcuse(q,a,retry){
 let now=Date.now()
 if(S.hp<=20)return consult()
 if(S.suspiciousUntil>now)return scold(now)
 S.excuseTimes=(S.excuseTimes||[]).filter(t=>t>now-60000&&t<=now)
 S.excuseTimes.push(now)
 if(S.excuseTimes.length>=3){
  S.warning=warnings[S.warningIndex||0];S.warningIndex=((S.warningIndex||0)+1)%warnings.length
  S.suspiciousUntil=now+60000;S.excuseTimes=[];save();return scold(now)
 }
 save()
 let lucky=Math.random()<(S.excuseTimes.length===1 ? 0.4 : 0.15)
 let reply=lucky?nextLine('fooled',['어머, 그런 줄도 모르고! 오늘은 특별히 침대에 누워 쉬렴. 이불 덮어 줄게.','어쩐지 평소보다 조용하더라. 선생님이 자리를 비워 뒀어. 눈 좀 붙이렴.','아이고, 그랬구나! 수업 종이 울리면 내가 깨워 줄 테니 잠깐 쉬어.']):a
 panel(lucky?'솜이 선생님이 믿었다!':'꾀병 부리기','<article><b>미니마니몬</b><br>'+q+'</article><article><b>'+nurseName+'</b><br>'+reply+'</article>'+(lucky?'<button class=gold id=nap>침대에서 쉬기</button> <button onclick="dlg.close()">그냥 갈게요</button>':(S.excuseTimes.length===2?'<p>솜이 선생님의 귀가 쫑긋 섰다. 한 번 더 하면 들킬 것 같다…</p>':'')+'<button id=retryJoke>다른 핑계</button> <button class=gold onclick="dlg.close()">들켰다!</button>'))
 if(lucky)$('#nap').onclick=()=>{dlg.close();walkToBed(true)}
 else $('#retryJoke').onclick=retry
}
function prank(){
 if(S.hp<=20)return panel(nurseName,'<article>어머, 미니마니몬! 지금은 핑계 댈 필요 없어. 얼른 누워 쉬렴.</article><button class=gold onclick="dlg.close();rest()">침대에서 쉬기</button>')
 if(S.suspiciousUntil>Date.now())return scold(Date.now())
 let choices=shuffle(excuses.slice()),page=0
 function list(){
  let group=choices.slice(page,page+3)
  panel('꾀병 부리기','<p>솜이 보건 선생님께 뭐라고 할까?</p><div id=menu>'+group.map((a,i)=>'<button data-joke="'+i+'">'+a[0]+'</button>').join('')+'<button id=moreJokes>다른 핑계 떠올리기</button></div>')
  $('#moreJokes').onclick=()=>{page=(page+3)%choices.length;list()}
  dlg.querySelectorAll('[data-joke]').forEach(b=>b.onclick=()=>{
   let [q,a]=group[+b.dataset.joke]
   tryExcuse(q,a,()=>{page=(page+3)%choices.length;list()})
  })
 }
 list()
}
