// 탕비실 잡화 — 츄르·이어폰·먼작귀 인형·전투 무기(외형 전용)
const DOLLS={
 chiikawa:{name:'치이카와 인형',desc:'작고 하얀 귀염둥이',price:40},
 hachiware:{name:'하치와레 인형',desc:'파란 머리털이 포인트',price:40},
 usagi:{name:'우사기 인형',desc:'야하! 우라! 하이텐션 토끼',price:40},
 momonga:{name:'모몽가 인형',desc:'귀여움을 아는 하늘다람쥐',price:40}
}
const DOLL_IDS=Object.keys(DOLLS)
const WEAPONS={
 chiikawa_rod:{name:'치이카와 분홍 사스마타',emoji:'💗',price:50,desc:'능력치 변화 없음 · 전투 액션만 핑크빛으로 화려해져요!',tag:'💖 사스마타!'},
 hachiware_rod:{name:'하치와레 파란 사스마타',emoji:'💙',price:70,desc:'능력치 변화 없음 · 전투 액션만 파란 파동으로 화려해져요!',tag:'💙 파동 사스마타!'},
 usagi_rod:{name:'우사기 노란 토벌봉',emoji:'💥',price:120,desc:'능력치 변화 없음 · 전투 액션만 양끝 폭발로 화려해져요!',tag:'💥 우라! 토벌봉 폭발!'}
}
const WEAPON_IDS=Object.keys(WEAPONS)
const SHOP_ITEMS={churu:{name:'건냥이 츄르',price:2,desc:'교실의 건냥이가 제일 좋아하는 간식!'},earbuds:{name:'블루투스 이어폰',price:100,desc:'간지 폭발 무선 이어폰! 끼고 다니면 시선 집중✨'}}
function shopState(){
 let s=S.shop||(S.shop={})
 if(s.churu==null)s.churu=0
 if(s.earbuds==null)s.earbuds=false
 if(s.earbudsOn==null)s.earbudsOn=false
 if(!s.dolls||typeof s.dolls!=='object')s.dolls={}
 for(let d of DOLL_IDS)if(s.dolls[d]==null)s.dolls[d]=0
 if(!Array.isArray(s.weapons))s.weapons=[]
 s.weapons=s.weapons.filter(w=>WEAPONS[w])
 if(s.weapon==null)s.weapon=null
 if(s.weapon&&!s.weapons.includes(s.weapon))s.weapon=null
 if(s.carry==null)s.carry=null
 if(s.desk==null)s.desk=null
 if(s.carry&&!(s.dolls[s.carry]>0))s.carry=null
 if(s.desk&&!(s.dolls[s.desk]>0))s.desk=null
 if(!s.earbuds)s.earbudsOn=false
 return s
}
function dollCount(){let s=shopState();return DOLL_IDS.reduce((a,d)=>a+s.dolls[d],0)}
function weaponTag(){let w=S.shop?.weapon;return w&&WEAPONS[w]?' '+WEAPONS[w].tag:''}
function spendCoins(price){
 if(S.coins<price){panel('코인 부족','<p>보유 '+S.coins+' 코인 · '+(price-S.coins)+'코인이 더 필요해요.</p><p>배지 도전에서 한 문제만 맞혀도 2코인을 받아요.</p><button onclick="challenges()">배지 도전</button>');return false}
 S.coins-=price;return true
}
const DOLL_PAL={'#':ink,w:'#fff9f2',e:'#1b1424',p:'#ff9bbb',b:'#5aa9e8',q:'#ffb3c7',y:'#ffe36b',m:'#b7a6e6'}
const DOLL_ART={
 chiikawa:[
  '..##....##..',
  '.#ww#..#ww#.',
  '.#ww####ww#.',
  '.#wwwwwwww#.',
  '#wwwwwwwwww#',
  '#w#wwwwww#w#',
  '#wwwwwwwwww#',
  '#wwpwwwwpww#',
  '.#wwwwwwww#.',
  '..#wwwwww#..',
  '...#wwww#...',
  '....####....'
 ],
 hachiware:[
  '..##....##..',
  '.#bb#..#bb#.',
  '.#bbbbbbbb#.',
  '#bbbbbbbbbb#',
  '#bbbbwwbbbb#',
  '#bbbwwwwbbb#',
  '#wwwwwwwwww#',
  '#w#wwwwww#w#',
  '#wwpwwwwpww#',
  '.#wwwwwwww#.',
  '..#wwwwww#..',
  '....####....'
 ],
 usagi:[
  '.##......##.',
  '#yy#....#yy#',
  '#yq#....#qy#',
  '#yq#....#qy#',
  '#yy######yy#',
  '.#yyyyyyyy#.',
  '#yyyyyyyyyy#',
  '#yeyyyyyyey#',
  '#ypyyyyyypy#',
  '.#yyywwyyy#.',
  '..#yy##yy#..',
  '...######...'
 ],
 momonga:[
  '.##......##.',
  '#mm#....#mm#',
  '#mm#....#mm#',
  '#mm######mm#',
  '.#mmmmmmmm#.',
  '#wwwwwwwwww#',
  '#w#wwwwww#w#',
  '#wwwwwwwwww#',
  '#wwpwwwwpww#',
  '.#wwwwwwww#.',
  '..#wwwwww#..',
  '....####....'
 ]
}
function drawDoll(id,x,y,s=1){
 let art=DOLL_ART[id];if(!art)return
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s)
 if(id==='momonga'){box(4,-2,4,4,'#cdbff5','#4b3b7a');box(5,0,4,5,'#cdbff5','#4b3b7a');r(5,-1,2,2,'#f1ecff')}
 dot(-6,-6,art.join('/'),DOLL_PAL)
 c.restore()
}
function shopArt(x,y){
 box(x-19,y-20,39,20,'#8a4b33')
 r(x-17,y-18,35,3,'#ffb85c')
 for(let n=0;n<5;n++){let sx=x-15+n*7;box(sx,y-27,5,8,['#ff6b9d','#ffe34c','#66ffdf','#ff8b2e','#b883ff'][n],'#3a2130');r(sx+1,y-26,2,2,'#ffffff')}
 for(let n=0;n<6;n++)r(x-18+n*6,y-34,6,6,n%2?'#ff7b7b':'#fff2cf')
 r(x-19,y-35,39,2,'#b83a3a');r(x-19,y-29,39,1,'#b83a3a')
 box(x-15,y-48,31,12,'#1f5a52','#241a33')
 c.fillStyle='#ffe34c';c.font='bold 8px g';c.textAlign='center';c.fillText('잡화',x,y-39)
 c.textAlign='left'
 r(x+12,y-24,4,4,yell)
}
function drawWeapon(id,x,y,sc=1,tilt=0){
 let pink=id==='chiikawa_rod',blue=id==='hachiware_rod',rod=id==='usagi_rod'
 if(!pink&&!blue&&!rod)return
 let col=pink?'#ff7fb5':blue?'#5aa9e8':'#ffd84a'
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(sc,sc);c.rotate(tilt)
 if(rod){
  limb(-7,3,19,-8,3,col)
  r(-1,0,3,3,'#e9483f');r(7,-4,3,3,'#e9483f')
  for(let [bx,by] of [[-10,3],[21,-10]]){r(bx-1,by-2,3,3,'#ff7a2a');r(bx+1,by-1,2,2,'#ffb13b');r(bx,by+1,2,2,'#e9483f');r(bx,by,1,1,yell)}
 }else{
  limb(-2,1,19,-8,2,col)
  limb(20,-5,18,-11,2,col);limb(20,-5,26,-7,2,col);limb(18,-11,24,-14,2,col)
  if(pink){spark(24,-12,'#ffd1e8');spark(10,-4,'#ffffff')}
  else{r(12,-12,2,2,'#d9f2ff');r(14,-10,2,2,'#9fd4ff');r(16,-13,2,2,'#d9f2ff')}
 }
 c.restore()
}
function drawShopIcons(){
 let prev=c
 dlg.querySelectorAll('canvas[data-doll]').forEach(cv=>{c=cv.getContext('2d');drawDoll(cv.dataset.doll,18,23,3)})
 c=prev
}
function drawPortrait(){
 let prev=c;c=$('#portrait').getContext('2d');c.clearRect(0,0,24,24);kid(11,25,0,0);c=prev
}
function drawCarryDoll(t){
 let s=shopState();if(!s.carry||!s.dolls[s.carry])return
 let side=P[0]>map.width/2?-1:1,bob=Math.round(Math.abs(Math.sin(t/190))*2)
 drawDoll(s.carry,P[0]+side*14,P[1]-8-bob,1)
}
function drawDeskDoll(){
 let s=shopState();if(!s.desk||!s.dolls[s.desk])return
 let [x,y]=spots[2]
 drawDoll(s.desk,x+8,y-18,1)
}
function buy(id){
 let s=shopState()
 if(id==='churu'){if(!spendCoins(SHOP_ITEMS.churu.price))return;s.churu++;sfx('prize',.55,1.3);save();hud();return openStore('구매 완료! 건냥이 츄르 (보유 '+s.churu+'개)')}
 if(id==='earbuds'){if(s.earbuds)return openBag();if(!spendCoins(SHOP_ITEMS.earbuds.price))return;s.earbuds=true;sfx('prize',.7,1.15);save();hud();return earbudsReveal()}
 if(DOLLS[id]){if(!spendCoins(DOLLS[id].price))return;s.dolls[id]++;sfx('prize',.6,1.45);save();hud();return openBag('구매 완료! '+DOLLS[id].name+' (보유 '+s.dolls[id]+'개) · 아래에서 들고 다니거나 책상 위에 두세요!')}
 if(WEAPONS[id]){if(s.weapons.includes(id))return;if(!spendCoins(WEAPONS[id].price))return;s.weapons.push(id);sfx('prize',.6,1.35);save();hud();return openBag('구매 완료! '+WEAPONS[id].name+' · 아래에서 장착해 보세요!')}
}
function earbudsReveal(){
 let s=shopState()
 panel('🎧 블루투스 이어폰 획득!','<div style="text-align:center;font-size:56px;line-height:1.1">🎧</div><article>어라? <b>소리가 안 나온다.</b><br>알고 보니 100% <b>멋부리기용 소품</b>이었다!</article><p>그래도 귀에 끼고 다니면 왠지 멋있어 보인다…</p><button class=gold id=wearNow>지금 착용하기</button> <button onclick="openBag()">가방에 넣어 두기</button>')
 $('#wearNow').onclick=()=>{s.earbudsOn=true;sfx('prize',.5,1.5);save();drawPortrait();openBag('이어폰을 끼웠어요! 왠지 시선이 쏠리는 기분이다…')}
}
function toggleEarbuds(){
 let s=shopState();if(!s.earbuds)return null
 s.earbudsOn=!s.earbudsOn;sfx('step',.4,1.2);save();drawPortrait()
 return s.earbudsOn
}
function setWeapon(id){
 let s=shopState();if(!WEAPONS[id]||!s.weapons.includes(id))return null
 s.weapon=s.weapon===id?null:id;sfx('prize',.5,1.3);save();return s.weapon
}
function toggleCarry(id){
 let s=shopState();if(!DOLLS[id]||!s.dolls[id])return null
 if(s.carry===id)s.carry=null
 else{s.carry=id;if(s.desk===id&&s.dolls[id]<2)s.desk=null}
 sfx('step',.4,1.2);save();return s.carry
}
function toggleDesk(id){
 let s=shopState();if(!DOLLS[id]||!s.dolls[id])return null
 if(s.desk===id)s.desk=null
 else{s.desk=id;if(s.carry===id&&s.dolls[id]<2)s.carry=null}
 sfx('step',.4,1.2);save();return s.desk
}
function takeChuru(){let s=shopState();if(!s.churu)return false;s.churu--;save();return true}
const DOLL_REACTIONS={
 friends:[
  {chiikawa:'오오, 하얀 귀염둥이! 어라, 내 호박이랑 닮았… 아니야! 안 닮았어! 고마워!',hachiware:'파란 머리털이라니… 나 호박보다 멋져 보이잖아! 살짝 질투나지만 소중히 아낄게!',usagi:'야하! 우라! 이 토끼 텐션… 나랑 코드가 맞는데! 내 보물 1호로 모실게!',momonga:'복슬복슬 꼬리까지… 이거 내 필통에 달고 다닐 거야! 고마워, 미니마니몬!'},
  {chiikawa:'작고 하얗고… 완전 풀충전된 귀여움이다! 덕분에 지금 기분 100%야!',hachiware:'파란 머리에 파란 눈… 오, 내 번개 색이랑 통한다! 책상 위에 소중히 둘게!',usagi:'하이텐션 토끼라니! 나랑 같이 점프하자, 야하! 우라! 고맙다!',momonga:'하늘다람쥐 귀엽다… 이거 보고 있으면 집중력이 두 배로 올라갈 것 같아!'},
  {chiikawa:'세상에, 이 귀여움… 라면 두 그릇 먹은 것보다 행복하다! 평생 보관할게!',hachiware:'파란 머리 삼색 고양이 같다… 어? 건냥이 생각났어! 내 책상에 둘래!',usagi:'야하! 우라! 나도 신나서 라면에 치즈 세 장 넣고 싶어졌어! 고마워!',momonga:'하늘다람쥐! 복슬한 꼬리… 치즈 라면 위에 올리고 싶은 마음 참을게! 고마워!'}
 ],
 staff:[
  '피카~ 이렇게 귀여운 인형을 선물로? 정말 고맙구나! 교탁에 소중히 모셔 둘게!',
  '라이츄~ 선물이라니! 선생님도 아직 귀여운 걸 좋아하는구나. 잘 보관할게!',
  '허허, 이 귀여운 친구를 내게? 고맙구나. 교무실 책상에 올려 두고 볼 때마다 웃게 될 것 같아.'
 ]
}
function giveDoll(i,staff,d){
 let s=shopState()
 if(!DOLLS[d]||!s.dolls[d])return null
 s.dolls[d]--
 if(!s.dolls[d]){if(s.carry===d)s.carry=null;if(s.desk===d)s.desk=null}
 sfx('prize',.6,1.45);save()
 return staff?DOLL_REACTIONS.staff[i]:DOLL_REACTIONS.friends[i][d]
}
function giftDoll(i,staff=false){
 let s=shopState(),name=staff?teachers[i]:friends[i]
 let owned=DOLL_IDS.filter(d=>s.dolls[d]>0)
 if(!owned.length)return panel(name+' · 인형 선물','<p>가방에 인형이 없어요. 탕비실 잡화에서 40코인에 인형을 살 수 있어요.</p><button class=gold onclick="dlg.close();go(2)">탕비실 잡화 가기</button>')
 panel(name+'에게 인형 선물','<p>마음이 담긴 인형을 선물해요. 경험치는 오르지 않아요!</p><div id=menu>'+owned.map(d=>'<button data-doll-give="'+d+'"><canvas class=shopIcon data-doll="'+d+'" width=46 height=46></canvas>'+DOLLS[d].name+'<b style="float:right">'+s.dolls[d]+'개</b></button>').join('')+'</div><button onclick="dlg.close()">다음에</button>')
 drawShopIcons()
 dlg.querySelectorAll('[data-doll-give]').forEach(b=>b.onclick=()=>{
  if(!b.isConnected)return
  let d=b.dataset.dollGive,line=giveDoll(i,staff,d);if(!line)return
  panel(name+'에게 선물 완료','<canvas id=scene width=184 height=74></canvas><article><b>'+name+'</b><br>'+line+'</article><p>남은 인형 '+dollCount()+'개</p><button class=gold onclick="dlg.close()">고마워!</button>')
  let scene=$('#scene'),start=performance.now()
  function give(t){
   if(!scene.isConnected||!dlg.open)return
   let f=Math.min(1,(t-start)/1100),prev=c
   c=scene.getContext('2d');r(0,0,184,74,'#ffd9a6');r(0,44,184,30,'#c98a5a');r(0,44,184,2,'#8e5434')
   if(staff)staffSprite(i,52,58,false);else student(i,52,58,false)
   drawDoll(d,round(74+34*f),round(46-18*Math.sin(f*Math.PI)-12*f),1.5)
   if(f>.85)spark(112,22,yell)
   c=prev;if(f<1)requestAnimationFrame(give)
  }
  requestAnimationFrame(give)
 })
}
function openStore(note=''){
 let s=shopState()
 let price=b=>'<b style="float:right">'+b+' 코인</b>'
 let small=t=>'<small style="display:block;color:#bbbede">'+t+'</small>'
 let html='<div id=menu>'+
  '<button data-buy="churu">🐱 건냥이 츄르'+price(SHOP_ITEMS.churu.price)+small(SHOP_ITEMS.churu.desc+' · 보유 '+s.churu+'개')+'</button>'+
  (s.earbuds?'<button disabled style="opacity:.7">🎧 블루투스 이어폰 · 보유 중 ✓</button>':'<button data-buy="earbuds">🎧 블루투스 이어폰'+price(SHOP_ITEMS.earbuds.price)+small(SHOP_ITEMS.earbuds.desc)+'</button>')+
  DOLL_IDS.map(id=>'<button data-buy="'+id+'"><canvas class=shopIcon data-doll="'+id+'" width=46 height=46></canvas>'+DOLLS[id].name+price(DOLLS[id].price)+small(DOLLS[id].desc+' · 보유 '+s.dolls[id]+'개')+'</button>').join('')+
  WEAPON_IDS.map(id=>s.weapons.includes(id)?'<button disabled style="opacity:.7">'+WEAPONS[id].emoji+' '+WEAPONS[id].name+' · 보유 중 ✓</button>':'<button data-buy="'+id+'">'+WEAPONS[id].emoji+' '+WEAPONS[id].name+price(WEAPONS[id].price)+small(WEAPONS[id].desc)+'</button>').join('')+
 '</div>'
 panel('🏪 탕비실 잡화 · '+S.coins+' 코인',
  (note?'<article><b>'+note+'</b></article>':'')+
  '<p>배지 도전·대결에서 모은 코인으로 사는 작은 상점이에요.</p>'+html+
  '<div class=row style="margin-top:8px"><button id=bagBtn style="flex:1">🎒 내 물건 · 인형/이어폰/무기</button><button class=gold onclick="dlg.close()">닫기</button></div>')
 drawShopIcons()
 dlg.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buy(b.dataset.buy))
 $('#bagBtn').onclick=()=>openBag()
}
function openBag(note=''){
 let s=shopState()
 let owned=DOLL_IDS.filter(id=>s.dolls[id]>0)
 let ear=s.earbuds?'<div class=row style="flex-wrap:wrap;margin:6px 0"><b>🎧 블루투스 이어폰</b><button id=earToggle class=push>'+(s.earbudsOn?'벗기':'착용하기')+'</button></div><small>착용하면 미니마니몬 귀 옆에 하얀 이어폰이 보여요.</small>':'<p>아직 이어폰이 없어요. 잡화에서 100코인에 살 수 있어요.</p>'
 let weapons=s.weapons.length?s.weapons.map(w=>'<div class=row style="flex-wrap:wrap;margin:6px 0"><b>'+WEAPONS[w].emoji+' '+WEAPONS[w].name+'</b><button data-weapon="'+w+'" class="push'+(s.weapon===w?' gold':'')+'">'+(s.weapon===w?'해제하기':'장착하기')+'</button></div>').join('')+'<small>장착하면 전투할 때 손에 들고 화려하게 공격해요. 공격력·경험치는 그대로!</small>':'<p>아직 무기가 없어요. 잡화에서 50~120코인에 살 수 있어요.</p>'
 let dolls=owned.length?owned.map(id=>'<article style="margin:8px 0"><canvas class=shopIcon data-doll="'+id+'" width=46 height=46></canvas><b>'+DOLLS[id].name+'</b> ×'+s.dolls[id]+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button data-carry="'+id+'"'+(s.carry===id?' class=gold':'')+'>'+(s.carry===id?'들고 다니기 해제':'들고 다니기')+'</button><button data-desk="'+id+'"'+(s.desk===id?' class=gold':'')+'>'+(s.desk===id?'책상에서 치우기':'책상 위에 두기')+'</button></div></article>').join(''):'<p>아직 인형이 없어요. 잡화에서 40코인에 살 수 있어요!</p>'
 panel('🎒 내 물건',(note?'<article><b>'+note+'</b></article>':'')+'<p>🍬 츄르 <b>'+s.churu+'개</b> · 🪙 '+S.coins+' 코인</p><h3>이어폰</h3>'+ear+'<h3>먼작귀 인형</h3>'+dolls+'<h3>전투 무기 (성능 변화 없음)</h3>'+weapons+'<div class=row style="margin-top:8px"><button style="flex:1" onclick="openStore()">🏪 잡화 가기</button><button class=gold onclick="dlg.close()">닫기</button></div>')
 drawShopIcons()
 if($('#earToggle'))$('#earToggle').onclick=()=>openBag(toggleEarbuds()?'이어폰을 끼웠어요!':'이어폰을 벗었어요.')
 dlg.querySelectorAll('[data-weapon]').forEach(b=>b.onclick=()=>{let w=b.dataset.weapon;let on=setWeapon(w);openBag(on?'무기 장착 완료! '+WEAPONS[w].name:'무기를 내려놓았어요.')})
 dlg.querySelectorAll('[data-carry]').forEach(b=>b.onclick=()=>{let id=b.dataset.carry;openBag(toggleCarry(id)?DOLLS[id].name+' 들고 다니기!':'인형을 내려놓았어요.')})
 dlg.querySelectorAll('[data-desk]').forEach(b=>b.onclick=()=>{let id=b.dataset.desk;openBag(toggleDesk(id)?DOLLS[id].name+'을 책상 위에 두었어요!':'책상에서 인형을 치웠어요.')})
}
