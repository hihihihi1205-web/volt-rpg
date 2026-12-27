let care=null
const nurseName='솜이 보건 선생님'
function clinicStatus(){return care?care.stage==='rest'?'회복 중　HP '+S.hp+' / 100':care.stage==='ride'?'긴급 이송 중':'침대로 이동 중':'보건실　·　무료 휴식'}
function clinicHint(){return care?.excused&&S.hp===100?'쉿! 솜이 선생님이 이불을 덮어 줬어요.':care?'편하게 쉬어요. 1초마다 HP +2':'HP 20 이하일 때 침대에서 쉴 수 있어요.'}
function clinicSpots(){
 let m=map.width/2
 return [[round(m*.39),base,'회복 침대',rest],[m,base,nurseName,consult],[round(m*1.61),base,'꾀병 부리기',prank]]
}
const nurseScenes=[
 {open:'어라, 잠깐만… 아, 어제 둔 수 복기하다가 깜빡했네! 미니마니몬, 어디 아파?',opts:[
  ['아뇨, 선생님 멍때리는 거 구경하러요!','어머~ 딱 걸렸네! 보건실 비밀은 지켜 주렴, 후후.'],
  ['머리가 지끈거려요. 전기가 과부하인가 봐요!','그럴 땐 잠깐 코드 뽑고 쉬어야지! 물 한 잔 마시고 숨 좀 돌려.'],
  ['방금 무슨 수 생각하셨어요?','호호, 비밀이야! 맞히면 다음에 따뜻한 차 한 잔 태워 줄게.']
 ]},
 {open:'아까 주호박이 왔다 갔는데, 내 책상 위 체스판 보고 10분 만에 기권하고 갔단다. 후후.',opts:[
  ['역시 주호박다운 마무리네요!','그치? 호박 펀치는 세다면서 말(나이트) 움직이는 건 헷갈려 하더라~'],
  ['선생님 혹시 숨은 고수세요?','에이, 그냥 취미지~ 졌다가도 한 수 배우는 재미로 두는 거란다.'],
  ['저도 나중에 도전해 봐도 돼요?','어머, 언제든 환영이야! 대신 지고 나서 보건실에 눕진 말기?']
 ]},
 {open:'공부도 쉼도 결국 리듬이야. 서두르다 한 수 실수하면 아깝잖아.',opts:[
  ['맞아요… 저 방금 찍었다가 틀렸어요!','아이고~ 그래도 찍은 게 틀려 봐야 진짜 기억에 오래 남는 법이지!'],
  ['저는 쉴 때가 제일 리듬이 좋아요!','크크, 솔직해서 좋네! 그래도 가끔은 문제도 한두 개씩 풀어 주렴~'],
  ['선생님은 공부할 때 안 졸렸어요?','나도 엄청 졸렸지! 그때마다 찬물로 세수하고 창밖을 봤단다.']
 ]},
 {open:'눈이 뻑뻑하면 잠깐 창밖 봐. 대각선으로 멀리 보면 은근 잘 풀리거든.',opts:[
  ['오, 왜 하필 대각선이에요?','음… 그냥 버릇이야! 대각선 끝까지 시야가 트여야 마음이 편하거든, 후후.'],
  ['창밖 봤더니 탕비실 라면 냄새가 보여요!','냄새가 보일 정도면 진짜 배고픈 거네! 푹 쉬고 얼른 다녀오렴.'],
  ['눈 감고 있어도 되죠?','응~ 3분만 감아. 대신 코 골면 내가 이불 꼭 덮어 놓는다!']
 ]},
 {open:'잘 먹고 잘 자는 게 최고야. 킹도 혼자선 오래 못 버티는 법이거든~',opts:[
  ['그럼 제가 미니마니몬 킹이네요!','그래, 우리 반 귀한 킹이지! 그래서 쓰러지기 전에 보건실로 와야 한단다.'],
  ['어제 밤늦게까지 안 잤어요…','에고, 밤샘은 체력 도둑이야! 오늘은 꼭 일찍 자렴, 약속!'],
  ['건강 비법이 체스랑 간식인가요?','정답! 달콤한 거 조금이랑 머리 쓰는 놀이 하나면 하루가 거뜬하지!']
 ]},
 {open:'오늘 보건실 엄청 조용하지? 따뜻한 차 한 잔 마시고 싶네.',opts:[
  ['제가 탕비실에서 타 올까요?','마음만 받아도 벌써 따뜻해지네! 넌 네 몸부터 챙기렴.'],
  ['조용할 때 몰래 한숨 자는 거 아니죠?','어머, 보건 선생님이 졸면 큰일 나지! 눈만 잠깐 깜빡인 거란다~'],
  ['건냥이 데려오면 더 포근할 텐데!','아이고, 보건실에 냥이 들어오면 약통 다 굴러떨어져! 구경은 교실에서만 하자.']
 ]}
]
const chessPuzzles=[
 {
  title:'고급 1 · 질식 메이트 (1수)',
  hint:'검은 킹(♚)이 자기 기물들에 꽉 막혀 있어요! 나이트(♘)의 점프 한 방을 찾아보세요.',
  board:{g1:'♔',g5:'♘',h8:'♚',g8:'♜',g7:'♟',h7:'♟'},
  steps:[{from:'g5',to:'f7'}],
  win:'체크메이트! 나이트는 막을 수도 없고, 도망갈 칸도 없는 완벽한 질식 메이트예요!',
  miss:'아쉽! 나이트(♘)가 g5에서 L자로 뛰어 체크를 걸 수 있는 칸을 찾아보세요.'
 },
 {
  title:'고급 2 · 아라비안 메이트 (1수)',
  hint:'나이트(♘)와 룩(♖)의 환상적인 콤비! 룩이 어디로 가면 체크메이트일까요?',
  board:{g1:'♔',f6:'♘',b7:'♖',h8:'♚',h7:'♟'},
  steps:[{from:'b7',to:'h7'}],
  win:'체크메이트! 나이트가 룩을 지키고 g8 도주로까지 막는 전설의 아라비안 메이트예요!',
  miss:'아쉽! f6 나이트가 지켜 주는 h7 폰을 룩(♖)으로 과감하게 잡으면…?'
 },
 {
  title:'고급 3 · 퀸 희생 백랭크 (2수)',
  hint:'먼저 과감하게 퀸(♕)을 희생해 보세요! 검은 룩이 어쩔 수 없이 반응할 거예요.',
  board:{g1:'♔',c6:'♕',e1:'♖',g8:'♚',a8:'♜',f7:'♟',g7:'♟',h7:'♟'},
  steps:[
   {from:'c6',to:'e8',reply:{from:'a8',to:'e8',say:'앗, 공짜 퀸이다! 룩으로 잡을게! …잠깐, 어?'}},
   {from:'e1',to:'e8'}
  ],
  win:'완벽한 2수 체크메이트! 퀸을 미끼로 던져서 룩을 끌어내고 백랭크 메이트 성공!',
  miss:'아쉽! c6 퀸(♕)을 대각선 맨 위 e8로 올려 룩을 유인하는 수부터 시작해 보세요!'
 },
 {
  title:'고급 4 · 필리도르 레거시 (2수)',
  hint:'체스 역사상 가장 유명한 희생 콤보! 나이트(♘)의 보호를 믿고 퀸(♕)을 던져 보세요.',
  board:{g1:'♔',c4:'♕',h6:'♘',h8:'♚',f8:'♜',g7:'♟',h7:'♟'},
  steps:[
   {from:'c4',to:'g8',reply:{from:'f8',to:'g8',say:'내 룩으로 퀸을 잡았다! 이제 안전하… 어라?!'}},
   {from:'h6',to:'f7'}
  ],
  win:'체스 전설의 필리도르 레거시! 퀸을 희생하고 나이트로 질식 메이트까지 완벽해요!',
  miss:'아쉽! c4 퀸(♕)이 대각선을 타고 g8로 들어가면 나이트(♘)가 지켜 줘서 킹이 못 잡아요!'
 },
 {
  title:'고급 5 · 아나스타샤 메이트 (1수)',
  hint:'나이트(♘)가 도주로를 다 막아 놨어요. 룩(♖)을 어느 줄로 옮기면 끝날까요?',
  board:{g1:'♔',e7:'♘',a4:'♖',h8:'♚',g7:'♟'},
  steps:[{from:'a4',to:'h4'}],
  win:'체크메이트! e7 나이트가 g8을 봉쇄하고 룩이 h파일을 쫙 닫아 버렸어요!',
  miss:'아쉽! a4 룩(♖)을 가로로 쭉 밀어서 h파일을 잡으면 체크메이트예요!'
 },
 {
  title:'고급 6 · 에폴렛 메이트 (1수)',
  hint:'검은 킹(♚) 양옆의 룩들이 오히려 방해가 되고 있어요! 퀸(♕)을 어디로 올릴까요?',
  board:{g1:'♔',e2:'♕',e8:'♚',d8:'♜',f8:'♜'},
  steps:[{from:'e2',to:'e6'}],
  win:'체크메이트! 양옆 룩들이 어깨 견장처럼 도주로를 막아 버린 에폴렛 메이트예요!',
  miss:'아쉽! e파일을 타고 퀸(♕)을 e6까지 쭉 올려 보세요.'
 },
 {
  title:'고급 7 · 보든 메이트 (1수)',
  hint:'두 비숍(♗)이 X자로 교차하는 그림을 만들어 보세요!',
  board:{g1:'♔',f4:'♗',e2:'♗',c8:'♚',b8:'♟',c7:'♟',d7:'♟',d8:'♜'},
  steps:[{from:'e2',to:'a6'}],
  win:'체크메이트! 두 비숍이 X자 대각선으로 구석 킹을 가둔 멋진 보든 메이트예요!',
  miss:'아쉽! e2 비숍(♗)을 왼쪽 위 대각선 a6으로 올려 보세요.'
 },
 {
  title:'고급 8 · e파일 퀸 희생 (2수)',
  hint:'e파일에 있는 룩(♖)을 믿고, 퀸(♕)으로 먼저 미끼를 던져 보세요!',
  board:{g1:'♔',e5:'♕',e1:'♖',g8:'♚',a8:'♜',f7:'♟',g7:'♟',h7:'♟'},
  steps:[
   {from:'e5',to:'e8',reply:{from:'a8',to:'e8',say:'어? 퀸이 공짜네! 룩으로 바로 잡아야지~'}},
   {from:'e1',to:'e8'}
  ],
  win:'2수 체크메이트 완성! 미끼로 유인한 뒤 e1 룩으로 깔끔하게 마무리했어요!',
  miss:'아쉽! 먼저 e5 퀸(♕)을 e8로 올려 검은 룩을 끌어내 보세요.'
 },
 {
  title:'고급 9 · 계단 룩 메이트 (1수)',
  hint:'b7 룩이 7번 줄을 꽉 막고 있어요. 다른 룩(♖) 하나만 맨 윗줄로!',
  board:{g1:'♔',b7:'♖',a1:'♖',g8:'♚'},
  steps:[{from:'a1',to:'a8'}],
  win:'체크메이트! 7번 줄과 8번 줄을 룩 둘이 완벽하게 봉쇄한 계단 메이트예요!',
  miss:'아쉽! a1 룩(♖)을 맨 위 8번 줄(a8)까지 올려 보세요.'
 },
 {
  title:'고급 10 · 스왈로우즈 테일 (1수)',
  hint:'검은 킹(♚) 뒤쪽이 자기 폰들에 막혀 있어요. b2 비숍의 보호를 받는 칸은?',
  board:{g1:'♔',e2:'♕',b2:'♗',e6:'♚',d7:'♟',f7:'♟'},
  steps:[{from:'e2',to:'e5'}],
  win:'체크메이트! 제비 꼬리처럼 폰 두 개가 뒤를 막은 스왈로우즈 테일 메이트예요!',
  miss:'아쉽! b2 비숍이 지켜 주는 e5 칸으로 퀸(♕)을 밀어 보세요.'
 },
 {
  title:'고급 11 · 비숍 지원 룩 메이트 (1수)',
  hint:'c2 비숍(♗)이 대각선 끝 h7까지 지켜 주고 있어요!',
  board:{g1:'♔',h2:'♖',c2:'♗',h8:'♚',g8:'♟',g7:'♟',h7:'♟'},
  steps:[{from:'h2',to:'h7'}],
  win:'체크메이트! 비숍이 룩을 든든하게 지켜 줘서 킹이 되잡을 수 없어요!',
  miss:'아쉽! 룩(♖)으로 h7 폰을 과감하게 잡아 보세요.'
 },
 {
  title:'고급 12 · 퀸 + 나이트 코너 메이트 (1수)',
  hint:'e6 나이트(♘)가 g7을 지켜 주고 있어요. 퀸(♕)으로 결정타!',
  board:{g1:'♔',f6:'♕',e6:'♘',h8:'♚',g7:'♟'},
  steps:[{from:'f6',to:'g7'}],
  win:'체크메이트! 나이트와 퀸의 찰떡 호흡으로 구석 킹을 잡았어요!',
  miss:'아쉽! f6 퀸(♕)으로 g7 폰을 잡아 보세요.'
 },
 {
  title:'고급 13 · 오페라 메이트 (1수)',
  hint:'체스 역사상 가장 유명한 실전 경기에서 나온 메이트! 룩(♖)과 비숍(♗)의 호흡을 보세요.',
  board:{g1:'♔',d1:'♖',g5:'♗',e8:'♚',f7:'♟',f8:'♜',c6:'♗'},
  steps:[{from:'d1',to:'d8'}],
  win:'전설의 오페라 메이트! 비숍이 d8과 e7을 동시에 장악하는 예술 같은 한 수예요!',
  miss:'아쉽! d1 룩(♖)을 g5 비숍이 지켜 주는 d8까지 올려 보세요.'
 },
 {
  title:'고급 14 · 대각선 퀸 희생 (2수)',
  hint:'a5 퀸(♕)이 대각선을 타고 맨 윗줄로! 룩이 나오면 d1 룩으로 마무리!',
  board:{g1:'♔',a5:'♕',d1:'♖',g8:'♚',a8:'♜',f7:'♟',g7:'♟',h7:'♟'},
  steps:[
   {from:'a5',to:'d8',reply:{from:'a8',to:'d8',say:'어? 대각선 퀸을 그냥 주네? 냠냠!'}},
   {from:'d1',to:'d8'}
  ],
  win:'완벽한 2수 체크메이트! 대각선 희생 뒤 d1 룩이 멋지게 끝냈어요!',
  miss:'아쉽! 먼저 a5 퀸(♕)을 대각선 맨 위 d8로 던져 보세요.'
 },
 {
  title:'고급 15 · 긴 대각선 퀸 메이트 (1수)',
  hint:'저 멀리 b2 비숍(♗)이 g7을 쭉 노려보고 있어요!',
  board:{g1:'♔',g4:'♕',b2:'♗',g8:'♚',f7:'♟',g7:'♟',h7:'♟'},
  steps:[{from:'g4',to:'g7'}],
  win:'체크메이트! 먼 b2 비숍이 퀸을 지켜 주는 멋진 긴 대각선 메이트예요!',
  miss:'아쉽! g4 퀸(♕)으로 g7 폰을 잡아 보세요.'
 }
]
function renderChessBoard(board,sel=null,moved=null){
 let html='<div style="display:grid;grid-template-columns:16px repeat(8,1fr);width:min(336px,100%);margin:8px auto;user-select:none">'
 for(let r=8;r>=1;r--){
  html+='<div style="display:flex;align-items:center;justify-content:center;font-size:10px;color:#9da5c4">'+r+'</div>'
  for(let fi=0;fi<8;fi++){
   let f='abcdefgh'[fi],sq=f+r,light=(fi+r)%2===1
   let piece=board[sq]||'',isW=piece&&'♔♕♖♗♘♙'.includes(piece)
   let bg=light?'#f0d9b5':'#b58863'
   if(sel===sq)bg='#ffe066'
   else if(moved&&moved.to===sq)bg=moved.ok?'#7ce0a8':'#f48c8c'
   else if(moved&&moved.from===sq)bg=light?'#e6df9c':'#c4ba68'
   html+='<button data-sq="'+sq+'" style="all:unset;box-sizing:border-box;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:clamp(22px,6.8vw,30px);line-height:1;cursor:pointer;background:'+bg+';color:'+(isW?'#fff':'#1d1f2f')+';text-shadow:'+(isW?'0 1px 2px #000,0 0 2px #000':'none')+';border:'+(sel===sq?'2px solid #d97706':'1px solid rgba(0,0,0,.06)')+'">'+piece+'</button>'
  }
 }
 html+='<div></div>'+'abcdefgh'.split('').map(f=>'<div style="text-align:center;font-size:10px;color:#9da5c4;padding-top:2px">'+f+'</div>').join('')
 return html+'</div>'
}
let cpuzDeck=[]
function nextCpuzIdx(cur=-1){
 if(!cpuzDeck.length){
  cpuzDeck=chessPuzzles.map((_,i)=>i)
  for(let i=cpuzDeck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[cpuzDeck[i],cpuzDeck[j]]=[cpuzDeck[j],cpuzDeck[i]]}
  if(cpuzDeck.length>1&&cpuzDeck.at(-1)===cur)[cpuzDeck[0],cpuzDeck[cpuzDeck.length-1]]=[cpuzDeck[cpuzDeck.length-1],cpuzDeck[0]]
 }
 return cpuzDeck.pop()
}
function chessPuzzle(pidx){
 let idx=pidx??nextCpuzIdx()
 let p=chessPuzzles[idx],sel=null,moved=null,step=0,busy=false,note='',curBoard={...p.board}
 function draw(){
  let done=moved&&(moved.ok&&step>=p.steps.length||!moved.ok)
  let status=done
   ?'<article><b>'+nurseName+'</b><br>'+(moved.ok?'🎉 '+p.win:'😅 '+p.miss)+'</article><div id=menu>'+(moved.ok?'<button class=gold id=nextCpuz>다음 판</button>':'<button class=gold id=retryCpuz>다시 두기</button><button id=nextCpuz>다른 판</button>')+'<button onclick="consult()">선생님께 돌아가기</button></div>'
   :'<p style="margin:6px 0">'+(note?'<b>'+nurseName+':</b> '+note:(sel?'<b>'+sel+'</b> 말을 골랐어요! 옮길 칸을 눌러 주세요.':p.hint))+'</p><div id=menu><button onclick="consult()">선생님께 돌아가기</button></div>'
  panel(nurseName+' · '+p.title+(p.steps.length>1?' ['+(Math.min(step+1,p.steps.length))+'/'+p.steps.length+'수]':''),renderChessBoard(curBoard,sel,moved)+status)
  if(!done&&!busy)dlg.querySelectorAll('[data-sq]').forEach(el=>el.onclick=()=>{
   let sq=el.dataset.sq,piece=curBoard[sq]
   if(piece&&'♔♕♖♗♘♙'.includes(piece)){
    sel=sel===sq?null:sq;sfx('step',.3,1.3);draw();return
   }
   if(sel){
    let st=p.steps[step],ok=sel===st.from&&sq===st.to
    curBoard[sq]=curBoard[sel];delete curBoard[sel]
    moved={from:sel,to:sq,ok};sel=null
    if(ok&&st.reply){
     busy=true;note=st.reply.say;sfx('right',.5,1.1);draw()
     setTimeout(()=>{
      curBoard[st.reply.to]=curBoard[st.reply.from];delete curBoard[st.reply.from]
      moved={from:st.reply.from,to:st.reply.to,ok:true};step++;busy=false;draw()
     },750)
    }else if(ok){
     step++;sfx('right',.8,1.25);draw()
    }else{
     sfx('wrong',.7,0.9);draw()
    }
   }
  })
  if($('#retryCpuz'))$('#retryCpuz').onclick=()=>{sel=null;moved=null;step=0;busy=false;note='';curBoard={...p.board};draw()}
  if($('#nextCpuz'))$('#nextCpuz').onclick=()=>chessPuzzle(nextCpuzIdx(idx))
 }
 draw()
}
function consult(){
 let scenes=nurseScenes,idx=Math.floor(Math.random()*scenes.length)
 function showNurse(picked=-1){
  let s=scenes[idx]
  let low=S.hp<=20&&!care
  let head=picked<0
   ?'<article><b>'+nurseName+'</b><br>'+(low?'많이 지쳤구나. 이럴 땐 잠깐 캐슬링하는 셈 치고 왼쪽 침대에서 푹 쉬렴.':s.open)+'</article>'
   :'<article><b>미니마니몬</b><br>'+s.opts[picked][0]+'</article><article><b>'+nurseName+'</b><br>'+s.opts[picked][1]+'</article>'
  let choices=picked<0
   ?'<div id=menu>'+s.opts.map((o,k)=>'<button data-nopt="'+k+'">'+(k+1)+'. '+o[0]+'</button>').join('')+'</div>'
   :'<div id=menu><button id=nextNurse>다른 이야기</button></div>'
  let sub='<p>'+(care?'침대에서 푹 쉬면서 얘기해도 괜찮아! 1초마다 HP +2':'HP가 20 이하라면 무료로 1초에 2씩 회복해요. 최대 100까지 쉴 수 있어요.')+'</p>'
  let btns=(low?'<button class=gold onclick="dlg.close();rest()">쉬러 가기</button> ':'')+'<button class=gold onclick="chessPuzzle()">선생님과 놀기</button> <button onclick="prank()">꾀병 부리기</button>'
  panel(nurseName,head+choices+sub+btns)
  dlg.querySelectorAll('[data-nopt]').forEach(b=>b.onclick=()=>showNurse(+b.dataset.nopt))
  if($('#nextNurse'))$('#nextNurse').onclick=()=>{let next=idx;if(scenes.length>1)while(next===idx)next=Math.floor(Math.random()*scenes.length);idx=next;showNurse(-1)}
 }
 showNurse(-1)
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
 for(let cr=0;cr<3;cr++)for(let cc=0;cc<6;cc++)r(m+4+cc*2,y-13+cr*2,2,2,(cr+cc)%2?'#5c3d2e':'#f0d9b5')
 r(m+5,y-15,1,2,white);r(m+13,y-15,1,2,ink)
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
  panel(name+' · 회복 중','<small id=wardClock>HP '+patientHP(i)+' / '+S.ward[i].max+'　·　약 '+Math.ceil((S.ward[i].until-Date.now())/1000)+'초 뒤 복귀</small><article>'+(n===3?topic[0]:n===4?topic[2]:lines[n])+'</article><div id=menu><button id=wardReply>'+(n===3?topic[1]:'다른 이야기')+'</button><button id=checkFriend>괜찮아? 많이 아파?</button><button id=rematch>다 나으면 다시 붙자!</button><button id=sendDrink>음료 선물하기 · 보유 '+giftCount()+'개</button>'+(dollCount()>0?'<button id=sendDoll>🎁 인형 선물 · 보유 '+dollCount()+'개</button>':'')+'<button class=gold onclick="dlg.close()">푹 쉬어!</button></div>')
  $('#wardReply').onclick=()=>{if(n===3)say(4);else{topic=nextLine('ward'+i,restChats[i]);say(3)}};$('#sendDrink').onclick=()=>giftBag(i)
  if($('#sendDoll'))$('#sendDoll').onclick=()=>giftDoll(i,false)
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
 box.innerHTML='<div><b>'+friends[i]+'</b><br>'+opener+' '+food[0][i]+' 하나 던져 준다!</div><button class=gold id=takeDrink>으응~ 고마워~</button><button id=passDrink>음… 괜찮아, 너 마셔~</button>'
 function reply(take){
  if(care!==a||a.bye)return
  a.bye=performance.now();a.received=take
  let hp=S.hp
  if(take){S.hp=Math.min(100,hp+recovery[0]);save();hud()}
  let takeLine=['에헤, 마시고 기운 차려라~ 이따 같이 놀자!　HP +'+(S.hp-hp),'다 마시고 천천히 일어나~　HP +'+(S.hp-hp),'맛있게 마셔! 다음엔 같이 힘내 보자~　HP +'+(S.hp-hp)][i]
  let passLine=['어~ 그럼 내가 마실게! 천천히 쉬어~','으응, 진짜 괜찮아? 이따 교실에서 보자!','그럼 내가 마신다~ 푹 쉬고 나와~'][i]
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
 panel(name+'에게 음료수 주기','<p>미리 사 둔 음료를 건네 드려요.</p><div id=menu>'+food[0].map((drink,j)=>S.gifts[j]?'<button data-give-rest="'+j+'">'+drink+' · '+S.gifts[j]+'개</button>':'').join('')+'</div><button onclick="dlg.close()">다음에</button>')
 dlg.querySelectorAll('[data-give-rest]').forEach(b=>b.onclick=()=>{
  let j=Number(b.dataset.giveRest)
  if(!b.isConnected||!S.gifts[j])return
  S.gifts[j]--;sfx('prize',.6,1.45);save();hud()
  let reply=staff?['피카! 딱 피곤했는데 정말 고맙구나! 이제 배터리 100%야!','라이츄~ 시원한 거 마시고 다시 열정 수업할 수 있겠다! 고마워!','허허, 안경 너머로 감동이 번지네. 고마워, 미니마니몬!'][i]:['대결 안 했는데도 챙겨 주다니… 감동이야!','와, 딱 목말랐어! 다음에 내가 라면 살게!','내가 제일 좋아하는 맛! 역시 미니마니몬 최고야!'][i]
  panel(name+'에게 선물 완료','<article><b>'+name+'</b><br>'+food[0][j]+'?! '+reply+'</article><p>남은 음료 '+giftCount()+'개</p><button class=gold onclick="dlg.close()">'+(staff?'푹 쉬세요!':'푹 쉬어!')+'</button>')
 })
}
