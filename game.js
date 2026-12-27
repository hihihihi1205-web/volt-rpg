const rooms=['교실','교무실','탕비실','화장실','보건실'],sub=['이론','기기','설비'],keys=['theory','machine','installation'],teachers=['피카츄 선생님','라이츄 선생님','꼬부기 선생님'],names=[[],sub.map((s,i)=>teachers[i]),['자판기','커피포트','라면 코너','잡화'],['세면대','소변기','화장실 칸']],dlg=$('dialog'),nav=$('nav'),img=i=>'<img alt="" src="'+icon(i)+'">'
let S=JSON.parse(localStorage.getItem('volt1')||'null')||{hp:100,xp:0,w:0,l:0,coins:0,b:[],bad:[],buff:0,xpV:2},room=0,spots=[],base,P,T,held={},bank=sample
if(!S.xpV){S.xp=Math.round((S.xp||0)*3);S.xpV=2;save()}
if(!S.shop){shopState();save()}else shopState()
if(location.protocol!='file:')fetch('questions.json?v=2').then(a=>a.json()).then(a=>bank=a).catch(()=>{$('#hintText').textContent='기본 문제로 진행합니다.'})
function save(){try{localStorage.setItem('volt1',JSON.stringify(S))}catch{$('.muted').textContent='저장 공간을 확인하세요. 기록을 저장할 수 없습니다.'}}
function today(){let d=new Date();return Math.floor((+d-d.getTimezoneOffset()*60000)/86400000)}
const XP_PER_LEVEL=300
function level(xp=S.xp){return 1+Math.floor(xp/XP_PER_LEVEL)}
function bar(name,n,color,max=100){return '<div class=meter>'+name+'<i><em style="--c:'+color+';width:'+n/max*100+'%"></em></i>'+n+' / '+max+'</div>'}
const ranks=[
{level:1,name:'입문',hp:100,hit:20,coins:30,bonus:50},
{level:4,name:'초급',hp:120,hit:23,coins:45,bonus:70},
{level:7,name:'중급',hp:140,hit:26,coins:65,bonus:100},
{level:11,name:'고급',hp:160,hit:30,coins:90,bonus:140},
{level:16,name:'마스터',hp:180,hit:34,coins:130,bonus:200,seconds:45}]
function rank(lv=level()){return ranks.filter(r=>lv>=r.level).at(-1)}
function questionsFor(subject,level=rank()){
let tier=ranks.indexOf(level)+1
let options=bank.filter(a=>!subject||a.subject===subject)
let same=shuffle(options.filter(a=>(a.difficulty||1)===tier))
if(same.length>=(subject?5:13))return same
return shuffle(options.filter(a=>(a.difficulty||1)<tier)).concat(same)}
let match,limitTimer,expires=0
function stopClock(){clearInterval(limitTimer);expires=0}
dlg.addEventListener('close',()=>{if(!dlg.open)stopClock()})
function countdown(){
if(!dlg.open||done||!$('#battleTime'))return stopClock()
let seconds=Math.ceil((expires-performance.now())/1000)
$('#battleTime').textContent=' · '+Math.max(0,seconds)+'초'
if(seconds<=0)answer(-1)}
const medals=['미획득','5급','4급','3급','2급','1급'],metal=['#acb0ce','#70e8b8','#7ac8ff','#ffab75','#dae6ff','#ffda42'],prizes=[[0,0],[30,50],[50,80],[70,110],[90,140],[120,180]]
const collection=()=>Math.min(...S.tiers)
const honors=['','전기자격 5급 합격자','전기자격 4급 합격자','전기자격 3급 숙련자','전기자격 2급 고수','전기자격 1급 마스터']
function promote(i,silent=false){
 let old=collection(),n=S.tiers[i]
 if(n===5)return '1급 유지 · 최고 급수'
 if(!silent)setTimeout(()=>sfx('prize'),200);let [coins,xp]=prizes[++n]
 S.tiers[i]=n;S.coins+=coins;S.xp+=xp
 if(!S.b.includes(i))S.b.push(i)
 S.badgeScores??={};S.badgeScores[i]=5
 let unlock=collection()>old
 if(!silent)celebrate({sfx:'badge',html:'<div class=card><div class=big>🏅 '+medals[n]+' 합격!</div><div>'+img([0,2,4][i])+'전기'+sub[i]+'</div><div><b>+'+coins+' 코인 · +'+xp+' EXP</b></div>'+(unlock?'<div class=big>★ 칭호 해금</div><small>'+honors[collection()]+'</small>':'')+'<small>탭하면 닫혀요</small></div>'})
 return medals[n]+' 합격! +'+coins+' 코인 · +'+xp+' EXP'+(unlock?'　칭호 해금 ★ '+honors[collection()]:'')
}
const celebrateQueue=[];let celebrating=false,celebrateTimer=0
function celebrate(card){celebrateQueue.push(card);if(!celebrating)nextCelebrate()}
function nextCelebrate(){
 const el=$('#celebrate');clearTimeout(celebrateTimer)
 const card=celebrateQueue.shift()
 if(!card){
  celebrating=false;el.classList.remove('open');if(el.hidePopover&&el.matches(':popover-open'))el.hidePopover();el.innerHTML='';return
 }
 celebrating=true;el.innerHTML=card.html
 if(el.showPopover){if(!el.matches(':popover-open'))el.showPopover()}else{(dlg.open?dlg:document.body).append(el)}
 el.classList.add('open');card.sfx&&sfx(card.sfx)
 celebrateTimer=setTimeout(nextCelebrate,4000)
 if(window.confetti){let a=document.createElement('canvas');a.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';el.append(a);a.width=el.clientWidth;a.height=el.clientHeight;confetti.create(a).then(f=>a.isConnected&&f({count:55,spread:100,origin:{y:.5},colors:[teal,yell,'#ff7744','#ffdb45']})).then(engine=>setTimeout(()=>{engine?.destroy?.();a.remove()},1800)).catch(()=>{})}
}
$('#celebrate').onclick=nextCelebrate
function levelUp(prev){
 let from=level(prev),to=level(S.xp)
 celebrate({sfx:'levelup',html:'<div class=card><div class=big>🎉 LEVEL UP!</div><div class=big>Lv.'+from+' → Lv.'+to+'</div><div>'+title()+' · '+rank(to).name+'</div>'+(rank(from).name!==rank(to).name?'<div class=big>★ 등급 승급!</div>':'')+'<small>탭하면 닫혀요</small></div>'})
}
if(!S.tiers){
 S.tiers=[0,0,0]
 for(let i of S.b.slice())if(S.badgeScores?.[i]===5)promote(i,true)
 save()
}
function challenges(){
 panel('배지 도전','<p>5문제 모두 맞힐 때마다 5급 → 1급으로 한 급수씩 올라가요. 급수별 난이도 문제가 출제됩니다.<br>세 과목을 같은 급수까지 올리면 특별 칭호가 열려요.</p><div id=menu>'+sub.map((s,i)=>{
 let n=S.tiers[i],t=Math.min(5,n+1),p=prizes[t]
 return '<button onclick="start('+i+')">'+teachers[i]+' · 전기'+s+'<br><small style="color:'+metal[t]+'">'+(n<5?medals[n]+' → '+medals[t]+' · '+ranks[t-1].name+'　+'+p[0]+' 코인 · +'+p[1]+' EXP':medals[5]+' · '+ranks[4].name+' · 최고 급수')+'</small></button>'
 }).join('')+'</div><small>정답마다 2코인 · 승급 보너스는 급수당 한 번</small>')
}
function title(){return honors[collection()]||(level()>=6?'전기기능사 마스터':level()>=3?'스파크 파이터':'견습 전기기사')}
function hud(){
if(S.day!==today()){S.days=S.day===today()-1?S.days+1:1;S.day=today();S.coins+=10;save();setTimeout(()=>{if(!dlg.open)panel('오늘의 출석 보너스','<article><b>연속 출석 '+S.days+'일</b> 축하해요!<br>자판기 음료수 한 캔 값 <b>+10 코인</b>을 드렸어요.</article><p>현재 보유: <b>'+S.coins+' 코인</b></p><button class=gold onclick="dlg.close()">고마워요!</button>')},450)}
$('#day').textContent='연속 출석 '+S.days+'일'
$('#cash').innerHTML=img(5)+S.coins
$('#who').innerHTML='미니마니몬 <b>Lv.'+level()+'</b><br><small>'+title()+' · '+rank().name+'</small>'
$('#bars').innerHTML=bar('HP',S.hp,'#ff536b')+bar('EXP',S.xp%XP_PER_LEVEL,'#46dfce',XP_PER_LEVEL)
$('#badges').innerHTML=sub.map((s,i)=>'<div><img src="'+icon([0,2,4][i],!S.tiers[i])+'">'+s+'<br><span style="color:'+metal[S.tiers[i]]+'">'+(S.tiers[i]?medals[S.tiers[i]]:'—')+'</span></div>').join('')
let n=Math.ceil((S.buff-Date.now())/1000)
let hint='<b>'+[S.w+'승 '+S.l+'패　·　오답 '+S.bad.length+'개','배지 도전　·　5문제 전부 정답','간식 버프　·　HP +30~50','화장실　·　잠깐 쉬기',clinicStatus()][room]+'</b>　'+(n>0?'EXP ×1.5 '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0'):'')+'<br>'+[visitor>=0?'수업 중　·　'+teachers[visitor]:'쉬는 시간　·　친구에게 말을 걸어 보세요!','선생님을 눌러 과목을 선택해!','10분간 경험치가 1.5배!','볼일을 본 뒤에는 손을 씻자!',clinicHint()][room]
if(hud.text!==hint){$('#hintText').innerHTML=hint;hud.text=hint}
if(hud.area===room)return;hud.area=room
$('#hintLinks').innerHTML=(!room?'<button onclick="start(4)">오답 복습</button>':room===1?'<button onclick="badgePhoto()">배지 캡처하기</button>':room===2?'<button onclick="openStore()">🏪 잡화</button>':'')}
function arrivalInput(){
 if(route?.inside&&!mealBusy()){
  route=null;P[1]=Math.max(70,P[1]);T=P.slice()
 }
 return !route&&!mealBusy()
}
function travelUI(){
 let going=route&&!route.inside,stage=$('#stage')
 if(going)stage.dataset.walk=rooms[route.to]+' 이동 중…'
 else delete stage.dataset.walk
 Array.from(nav.children).forEach((b,i)=>b.classList.toggle('pending',!!going&&route.to===i))
}
const labelNodes=new Map()
let labelFrame=0
function tag(x,y,s,f=white,j=-1){
 let k=j<0?s:j,node=labelNodes.get(k)
 if(!node){
  node=document.createElement('span');node.className='tag';node.dataset.j=j
  node.style.setProperty('--c',f);node.textContent=s;$('#tags').append(node);labelNodes.set(k,node)
 }
 if(node.textContent!==s)node.textContent=s
 let left=x/map.width,top=y/map.height
 if(node.px!==left){node.px=left;node.style.left=left*100+'%'}
 if(node.py!==top){node.py=top;node.style.top=top*100+'%'}
 node.frame=labelFrame;return ''
}
let tagDown=null,mapDown=null
$('#tags').onpointerdown=e=>{
 let el=e.target.closest('[data-j]');if(!el)return
 tagDown={id:e.pointerId,x:e.clientX,y:e.clientY,j:+el.dataset.j}
}
$('#tags').onpointermove=e=>{
 if(tagDown&&tagDown.id===e.pointerId&&Math.hypot(e.clientX-tagDown.x,e.clientY-tagDown.y)>10)tagDown=null
}
$('#tags').onpointercancel=()=>{tagDown=null}
$('#tags').onpointerup=e=>{
 if(!tagDown||tagDown.id!==e.pointerId)return
 let d0=Math.hypot(e.clientX-tagDown.x,e.clientY-tagDown.y),j=tagDown.j;tagDown=null
 if(d0>10)return
 if(!arrivalInput())return
 let now=performance.now();if(now-lastTagTap<450)return;lastTagTap=now
 e.preventDefault();e.stopPropagation()
 if(j===40)return catPanel()
 if(j>=20)return restChat(j%10,j<30);if(route||mealBusy()||care)return;if(j>=10)return meet(j-10);let a=spots[j];if(a)a[3]()
}
function enter(i,via=false){previous="";seatPath=[];chairTarget=chair=0;
seated=i===0&&!via;room=i;let small=innerWidth<720,w=map.width=small?216:352,h=map.height=small?194:i===0||i===4?182:164,m=w/2;base=small?133:115
if(!nav.children.length)nav.innerHTML=rooms.map((s,j)=>'<button class="'+(j==i?'gold':'')+'">'+img(j===4?6:j+1)+s+'</button>').join('')
Array.from(nav.children).forEach((b,j)=>b.classList.toggle('gold',i===j))
travelUI()
$('#facilities').hidden=i!==3
$('#act').disabled=!!care&&!S.hp
P=i===1?[m,base+43]:i===2?[m+2,base]:[m-25,base];T=P.slice()
spots=i===4?clinicSpots():i?names[i].map((s,j)=>[Math.round(w*(j+1)/(names[i].length+1)),base,s,()=>i==1?start(j):i==2?(j<3?menu(j):openStore()):activity(3+j)]):seats(w,h,m)
if(i===1)P=[m-32,base+42];T=P.slice();if(via){P=[w-27,62];T=[w-27,82]}else if(seated)sit();spots.push([w-27,60,rooms[(i+1)%rooms.length]+' ›',()=>go((i+1)%rooms.length)])
$('#act').innerHTML=['⚡ 대결하기','배지 도전','음료 고르기','손 씻기','침대에서 쉬기'][i];$('#act').onclick=()=>!arrivalInput()?null:i==1?challenges():spots[0][3]()
let board=$('#board');board.style.top=13/h*100+'%';board.style.height=35/h*100+'%';board.innerHTML=['전기기능사','교 무 실','충전 타임','화 장 실','보 건 실'][i]+'<b>'+['V = IR　P = VI','QUIZ ★ 5 / 5','EXP × 1.5','손 씻기 30초','HP +2 / 초'][i]+'</b>';board.onclick=i?()=>$("#act").click():notes
hud();draw(performance.now())}
nav.onclick=e=>{let now=performance.now();if(now-lastNavTap<450)return;lastNavTap=now;let i=[...nav.children].indexOf(e.target.closest('button'));if(i>=0)go(i)}
function draw(t){labelFrame++;schoolTick(t);prepareFaculty();
c=map.getContext('2d');c.resetTransform();roomArt();if(!room)drawDeskDoll();visits();staffVisits();wardDraw();if(care){patientArt(t);drawGetWell(t)}else if(chair)drawChair();else if(!seated)kid(...P,0,t,P.join()!=T.join())
if(!care&&!seated)drawCarryDoll(t)
drawBuddy(t);drawCat(t)
spots.forEach(([x,y,s],j)=>{
 if(room||j!==0)tag(x,y-(y==60?48:y==50?38:!room?37:room===1?55:room===4?36:room===2&&j===3?52:46),s,white,j)
})
if(!care&&!seated&&!chair)tag(P[0],P[1]-30,'미니마니몬',yell)
for(let [key,node] of labelNodes)if(node.frame!==labelFrame){node.remove();labelNodes.delete(key)}
}
function closest(x,y){return spots.map(a=>[Math.hypot(a[0]-x,a[1]-y),a]).sort((a,b)=>a[0]-b[0])[0]}
function clamp(x,y){return [Math.max(12,Math.min(map.width-12,x)),Math.max(62,Math.min(map.height-3,y))]}
map.onpointerdown=e=>{mapDown={id:e.pointerId,x:e.clientX,y:e.clientY}}
map.onpointermove=e=>{if(mapDown&&mapDown.id===e.pointerId&&Math.hypot(e.clientX-mapDown.x,e.clientY-mapDown.y)>10)mapDown=null}
map.onpointercancel=()=>{mapDown=null}
map.onpointerup=e=>{if(!mapDown||mapDown.id!==e.pointerId)return;let d0=Math.hypot(e.clientX-mapDown.x,e.clientY-mapDown.y);mapDown=null;if(d0>10)return;if(!arrivalInput())return;let now=performance.now();if(now-lastTagTap<400)return;lastTagTap=now;let a=map.getBoundingClientRect(),x=(e.clientX-a.left)*map.width/a.width,y=(e.clientY-a.top)*map.height/a.height,[d,s]=closest(x,y+13)
if(catHit(x,y))return catPanel()
if(room===4){let guest=restingAt(x,y);if(guest)return restChat(guest.i,guest.staff);let i=patientAt(x,y);if(i>=0)return patientTalk(i);if(Math.abs(y-base+13)<22&&Math.abs(x-spots[1][0])<28)return consult()}
if(care)return
let f=walking.findIndex(p=>p&&Math.hypot(x-p[0],y+13-p[1])<15);if(f>=0)return meet(f)
if(room===3&&y>=base-43&&y<=base+3){let fixture=spots.slice(0,3).find(a=>Math.abs(a[0]-x)<=19);if(fixture)return fixture[3]()}
if(room===2&&y>=base-52&&y<=base+3&&Math.abs(x-spots[3][0])<=20)return openStore()
if(room===4&&Math.abs(y-base+13)<18&&Math.abs(x-s[0])<26)return s[3]()
if(room===1&&y>base-54&&y<base&&Math.abs(x-s[0])<24&&s!==spots.at(-1))return s[3]()
if(y<64&&x>map.width-51)return spots.at(-1)[3]()
if(room==2&&y>map.height-33&&Math.abs(x-map.width/2)<46){
let side=x<map.width/2?-1:1
if(Math.abs(x-map.width/2)>24){chairTarget=chair===side?0:side;chair=0;T=[map.width/2+side*33,map.height-12];return}
return menu(2)}
chairTarget=chair=0
if(y<55&&Math.abs(x-map.width/2)<50)return $("#board").click()
if(!room){let deskSpot=spots.slice(2,6).find(([a,b])=>Math.abs(x-a)<19&&y>=b-35&&y<=b+2);if(deskSpot)return deskSpot[3]()}
if(d<23&&s!==spots.at(-1)&&!(!room&&s===spots[0]))return s[3]()
seatPath=[];seated=false;T=clamp(Math.round(x),Math.round(y))}
onkeydown=e=>{if(care||dlg.open||!arrivalInput()||e.target.closest('button')&&e.key==' ')return;let k=e.key.toLowerCase();if(k.startsWith('arrow')||k==' ')e.preventDefault();held[k]=1;if(k==' '&&!e.repeat){let [d,a]=closest(...P);let p=room===4?patientAt(P[0],P[1]-15):-1;let g=room===4&&restingAt(P[0],P[1]-15);if(g)restChat(g.i,g.staff);else if(p>=0)patientTalk(p);else if(chair)chair=0;else if(seated)profile();else if(d<36)a[3]();else $('#act').click()}}
onkeyup=e=>delete held[e.key.toLowerCase()];onblur=()=>held={}
setInterval(()=>{if(care){careTick();draw(performance.now());return}if(dlg.open){if(visitor>=0)draw(performance.now());return}
if(route){walkDoor();return}
if(mealBusy()){draw(performance.now());return}
let h=(a,b)=>held[a]||held[b]||0,dx=h('arrowright','d')-h('arrowleft','a'),dy=h('arrowdown','s')-h('arrowup','w')
if(dx||dy){seatPath=[];seated=false;chairTarget=chair=0};if(dx||dy)T=clamp(P[0]+dx*4,P[1]+dy*4)
P=P.map((v,i)=>v+Math.sign(T[i]-v)*Math.min(3,Math.abs(T[i]-v)))
if(seatPath.length&&P[0]===T[0]&&P[1]===T[1]){if(seatPath[0]===null){seated=true;seatPath=[]}else T=seatPath.shift()}
if(chairTarget&&P[0]===T[0]&&P[1]===T[1]){chair=chairTarget;chairTarget=0}
if(P[1]<67&&Math.abs(P[0]-map.width+27)<13)return go((room+1)%rooms.length)
draw(performance.now())},40)
let panelOpenedAt=0,lastTagTap=0,lastNavTap=0
dlg.addEventListener('click',e=>{if(performance.now()-panelOpenedAt<520){e.preventDefault();e.stopPropagation()}},true)
function panel(s,html){held={};panelOpenedAt=performance.now();dlg.innerHTML='<div class=row><b>'+s+'</b><button class=push aria-label="닫기" onclick="dlg.close()">✕</button></div>'+html;if(!dlg.open)dlg.showModal()}
function notes(){panel('칠판 · 핵심 공식', ['V = IR　·　P = VI　·　T = 1/f<br>전압 V　전류 A　저항 Ω　전력 W','V₁/V₂ = N₁/N₂　(이상 변압기)<br>동기속도 = 120 × 주파수(Hz) ÷ 극수 (rpm)','R = ρL/A　·　길이에 비례, 단면적에 반비례<br>절연저항 MΩ　전력량 kWh'].map((s,i)=>'<article><b>전기'+sub[i]+'</b><br>'+s+'</article>').join(''))}
function profile(){panel('미니마니몬 · '+title(),'<p><b>'+rank().name+' 단계</b> · 상대 HP '+rank().hp+' · 반격 '+rank().hit+'</p><p>승리 보너스 '+rank().coins+' 코인 · '+rank().bonus+' EXP</p><p>'+S.w+'승 '+S.l+'패　누적 '+S.xp+' EXP</p><p>Lv.3 스파크 파이터 / Lv.6 전기기능사 마스터</p><button onclick="walkToDesk();dlg.close()">자리 앉기</button> <button onclick="start(4)">오답 복습</button> <button onclick="notes()">공식 보기</button>')}
const recovery=[30,40,50]
const prices=[10,15,20]
function buyFood(i){
 let price=prices[i],before=S.hp
 if(S.coins<price){panel('코인 부족','<p>보유 '+S.coins+' 코인 · '+(price-S.coins)+' 코인이 더 필요해요.</p><p>배지 도전에서 한 문제만 맞혀도 2코인을 받아요.</p><button onclick="challenges()">배지 도전</button>');return null}
 sfx('prize',.6,1.45);S.coins-=price;S.hp=Math.min(100,before+recovery[i]);S.buff=Date.now()+600000;save();hud()
 return (before===100?'HP 최대 · 경험치 버프만 적용':'HP +'+(S.hp-before)+' ('+before+' → '+S.hp+')')+' · 잔액 '+S.coins+' 코인'
}
let mode,list,q,enemy,combo,score,num,done
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
function start(i,foe=0){if(i===3){if(inWard(foe))return patientTalk(foe);opponent=foe}
if(i==3&&!S.hp)return emergency()
stopClock();mode=i;match=rank();list=i===4?shuffle(bank.filter(a=>S.bad.includes(a.id))):questionsFor(keys[i],i<3?ranks[Math.min(5,S.tiers[i]+1)-1]:match)
if(i===4){let missing=S.bad.filter(id=>!bank.some(a=>a.id===id)).length;if(missing)return panel('오답노트','<p>저장된 오답 '+S.bad.length+'개 중 '+missing+'개를 현재 불러올 수 없어요. 기록은 보존됩니다. 최신 문제 파일을 확인해 주세요.</p>'+(list.length?'<p>나머지 '+list.length+'문제는 복습할 수 있어요.</p><button class=gold onclick="reviewAvailable()">불러온 문제 복습하기</button>':''));if(!list.length)return panel('오답노트','<p>깨끗해! 남은 오답이 없어.</p>')}else if(!list.length)return panel('문제 불러오기','<p>현재 풀 수 있는 문제가 없어요. 문제 파일을 확인해 주세요.</p>')
if(i<3)list=list.slice(0,5)
enemy=match.hp;combo=score=num=0;ask()}
function reviewAvailable(){if(mode!==4)return;list=shuffle(bank.filter(a=>S.bad.includes(a.id)));if(!list.length)return start(4);enemy=match.hp;combo=score=num=0;ask()}
function ask(){stopClock();q=list.pop();num++;done=false
panel(mode==3?'파이터 배틀　'+S.w+'승 '+S.l+'패':mode==4?'오답 복습 · 남은 문제 '+(list.length+1):teachers[mode]+' · '+medals[Math.min(5,S.tiers[mode]+1)]+' '+num+' / 5　정답 '+score,
(mode==3?'<div id=status></div><canvas id=ring width=224 height=86></canvas>':'')+'<small>전기'+sub[keys.indexOf(q.subject)]+' · '+ranks[(q.difficulty||1)-1].name+' 연습문제<b id=battleTime></b></small><h3>'+q.prompt+'</h3><div class=grid>'+shuffle([0,1,2,3]).map((a,i)=>'<button data-a="'+a+'"><b>'+(i+1)+'</b> '+q.options[a]+'</button>').join('')+'</div><div id=result></div>')
if(mode==3){ring();if(match.seconds){expires=performance.now()+match.seconds*1000;limitTimer=setInterval(countdown,200);countdown()}}
dlg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>answer(+b.dataset.a))}
function ring(ok){
$('#status').innerHTML='<div class=row>미니마니몬 '+S.hp+'<b class=push>'+combo+' COMBO</b><span class=push>'+friends[opponent]+' '+enemy+'</span></div><div class=row>'+[S.hp,enemy].map((n,i)=>'<i style="flex:1"><em style="--c:'+(i?'#ff714c':teal)+';width:'+(i?n*100/match.hp:n)+'%"></em></i>').join('')+'</div>'
fight($('#ring'),ok)}
function answer(a){if(done)return;if(expires&&performance.now()>=expires)a=-1;stopClock();done=true
let ok=a===q.answer;sfx(ok?'right':'wrong');let i=keys.indexOf(q.subject),msg=ok?'정답!':'오답!',xp=ok?10:-15,prev=S.xp
if(ok){score++;combo++;if(mode==4){S.bad=S.bad.filter(id=>id!=q.id);msg='✦ 상쾌해! 오답 삭제 완료'}}
else{combo=0;if(!S.bad.includes(q.id))S.bad.push(q.id)}
if(mode==3){if(ok){enemy-=20;S.coins+=5;msg=['옴의 법칙 펀치!','변압기 어퍼컷!','접지 스매시!'][i]+' −20'+weaponTag()+' +5 코인'}else{S.hp=Math.max(0,S.hp-match.hit);msg=(a===-1?'시간 초과! ':'')+friends[opponent]+' 반격! −'+match.hit}
ring(ok)
if(!enemy){admit(opponent);S.w++;S.coins+=match.coins;xp+=match.bonus;msg+='　승리! +'+match.coins+' 코인'}if(!S.hp){S.lastRival=opponent;S.l++;msg+='　패배… 보건실로 이송합니다!'}}
let end=!list.length||mode==3&&(!enemy||!S.hp)
if(mode<3&&ok){S.coins+=2;msg+='　+2 코인'}
if(mode<3&&end){msg+='　'+score+'/5　'+(score===5?promote(mode):'승급하려면 5문제 모두 맞혀야 해요.')}
if(xp>0)xp*=Date.now()<S.buff?1.5:1
S.xp=Math.max(0,S.xp+xp);save();hud()
if(!enemy&&mode===3)msg+='　마지막 정답 포함'
if(xp>0)msg+=(mode<3?'　정답 +':'　+')+xp+' EXP'
else if(xp<0)msg+='　오답 '+xp+' EXP'
if(level(prev)<level(S.xp)){msg+='　레벨 업! '+title();levelUp(prev)}
else if(level(prev)>level(S.xp))msg+='　레벨 하락! Lv.'+level(S.xp)
dlg.querySelectorAll('[data-a]').forEach(b=>{b.disabled=true;if(+b.dataset.a==q.answer)b.className='right';else if(+b.dataset.a==a)b.className='wrong'})
$('#result').innerHTML='<p><b>'+msg+'</b></p>'+(!ok?'<article>'+teachers[i]+' · 정답 '+q.options[q.answer]+'<br>'+q.concepts.join('<br>')+'</article>':'')+'<button class=gold>'+(end?'마치기':'다음 문제 ▶')+'</button>'
if(end&&mode<3&&score===5)$('#result').insertAdjacentHTML('beforeend',' <button onclick="badgePhoto()">배지 캡처하기</button>')
$('#result button').onclick=()=>end?dlg.close():ask()
if(mode===3&&!enemy){
 let i=opponent
 $('#result').insertAdjacentHTML('afterbegin','<p>'+friends[i]+' · HP 0 · 보건실로 이송합니다.</p>')
 $('#result').insertAdjacentHTML('beforeend',' <button id=followPatient>병문안 가기</button> <button id=shopGift>선물 사러 가기</button>')
 $('#shopGift').onclick=goGiftShop;let visit=$('#followPatient');visit.disabled=true;visit.onclick=()=>followPatient(i);setTimeout(()=>{visit.disabled=false},3100)
}
if(mode===3&&!S.hp){$('#result button').textContent='보건실 이송 중';setTimeout(emergency,2350)}
if(mode==3){dlg.scrollTop=0;let btn=$('#result button');btn.disabled=true;setTimeout(()=>{if(btn.isConnected){btn.disabled=false;btn.focus({preventScroll:true})}},enemy?2030:3500)}else $('#result button').focus()
if(ok&&mode!=3&&window.confetti){let a=document.createElement('canvas');a.id='flash';dlg.append(a);a.width=dlg.clientWidth;a.height=dlg.clientHeight;confetti.create(a).then(f=>a.isConnected&&f({count:42,spread:95,origin:{y:.55},colors:[teal,yell,'#ff7744']})).then(engine=>setTimeout(()=>{engine?.destroy?.();a.remove()},1800))}
if(ok&&mode===3&&S.shop?.weapon&&window.confetti){let wc={chiikawa_rod:['#ff7fb5','#ffd1e8','#ffffff','#ffda42'],hachiware_rod:['#5aa9e8','#bfe6ff','#ffffff','#46dfce'],usagi_rod:['#ffd84a','#ff7a2a','#ffe34c','#e9483f']}[S.shop.weapon];if(wc){let a=document.createElement('canvas');a.id='flash';dlg.append(a);a.width=dlg.clientWidth;a.height=dlg.clientHeight;confetti.create(a).then(f=>a.isConnected&&f({count:60,spread:110,origin:{y:.45},colors:wc})).then(engine=>setTimeout(()=>{engine?.destroy?.();a.remove()},1600)).catch(()=>{})}}}
$('#bolt').src=icon(0);c=$('#portrait').getContext('2d');kid(11,25,0,0);enter(0);if(!S.hp)emergency();let hpDrainSec=0
setInterval(()=>{
 hud()
 if(care||(dlg.open&&mode===3))return
 if(S.hp>0){
  hpDrainSec++
  if(hpDrainSec>=12){
   hpDrainSec=0;S.hp=Math.max(0,S.hp-1);save();hud()
   if(S.hp===0)emergency()
  }
 }
},1000);onresize=()=>{if((innerWidth<720)!=(map.width==216)){let atTable=chair;route=null;clearBuddy();enter(room);if(atTable){chair=atTable;P=[map.width/2+chair*33,map.height-12];T=P.slice()}}}




