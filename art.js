const $=s=>document.querySelector(s),map=$('#map'),ink='#251933',yell='#ffe34c',white='#fff2cf',teal='#66ffdf'
let c=map.getContext('2d')
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function box(x,y,w,h,f,l=ink){r(x,y,w,h,l);r(x+1,y+1,w-2,h-2,f)}
function dot(x,y,str,p){str.split('/').forEach((row,j)=>[...row].forEach((v,i)=>{if(p[v])r(x+i,y+j,1,1,p[v])}))}
function icon(i,off=false){
let a=document.createElement('canvas');a.width=a.height=16;c=a.getContext('2d')
dot(1,1,[
'......YYY/.....YYW/...YYYY/...YYY/..YYYYYYYYYY/.YYYYYYYYYY/.....YYYY/....YYYY/...YYY/..YY/.Y',
'OOOOOOOOOOOOOO/OWWWWWWWWWWWWO/OGGGGGGGGGGGGO/OGGWWWGGGGGGGO/OGGGGGGGGGGGGO/OGGGGGGGWWWGGO/OGGGGGGGGGGGGO/OWWWWWWWWWWWWO/OOOOOOOOOOOOOO/.....OOOO/....OOOOOO',
'....YYYYYY/...YO....OY/.YYYYYYYYYYYY/.YWWWWWWWWWWY/.YOOOOOOOOOOY/.YYYYYWWYYYYY/.YOOOYWWYOOOY/.YOOOYYYYOOOY/.YOOOOOOOOOOY/.YYYYYYYYYYYY',
'.........WW/........WW/..WWWWWWWWWW/.WWWWWWWWWWWW/..OYYOOOOOOO/..OYYOOOOOOWWW/..OYYOOOOOOW.W/..OYYOOOOOOWWW/..OYYOOOOOO/..WWWWWWWWW/...WWWWWWW',
'......B/.....BBB/....BWBBB/...BBWBBBB/..BBWWBBBBB/.BBWWBBBBBBB/.BBWWBBBBBBB/.BBWBBBBBBBB/..BBBBBBBBB/...BBBBBBB/....BBBBB',
'....OOOOOO/..OOYYYYYYOO/.OYYWWYYYYYYO/.OYWYYYYYYYYO/.OYYYYOOYYYYO/.OYYYOWWOYYYO/.OYYYOWWOYYYO/.OYYYYOOYYYYO/.OYYYYYYYYYYO/..OOYYYYYYOO/....OOOOOO'
][i]||'',off?{Y:'#696f91',O:'#414866',W:'#959bba',B:'#696f91'}:{Y:yell,O:'#f38a38',B:'#4fcfff',G:'#399787',W:white})
if(i===6){box(1,4,14,11,white);box(5,1,6,4,teal);r(7,6,2,7,'#ed4761');r(5,8,6,3,'#ed4761')}
c=map.getContext('2d');return a.toDataURL()}
function spark(x,y,f){r(x-2,y,5,1,f);r(x,y-2,1,5,f);r(x,y,1,1,'white')}
function kid(x,y,j,t,walk=false){
c.save();c.translate(x,y);if(j)c.scale(-1,1)
r(-8,-2,17,3,'#31193160')
let k=Math.sin(t/155)>0?1:0
for(let d of [-1,1]){box(d*3-2,-5,5,5,'#393865');r(d*3-1,-1-(walk&&d===2*k-1?2:0),4,1,white)}
c.translate(0,-k)
dot(-8,-19,'....#########.../...#hhhhhhhhh#../..#hhhhhhhhhhh#./..#h#ssssssss#h#/.#hh#sfffffff#h#/.#hsfsf##ff##ff#/.#hsfff#fff#fff#/..#ssff#fff#ff#./...#sffffffff#../....#########.../...#aaywwyaa#.../..#aaabywbaa#.../..#yyabaybaay#../..#ffabyybaff#../...##########...',{'#':ink,h:'#333052',s:'#ef9170',f:'#ffce92',a:j?'#ab3950':'#4169c0',b:'#292545',w:white,y:j?'#ff8b2e':yell})
if(!j)dot(-9,-24,'....#....##/..##h####bh###/.#bhhbbhhbbhhh##/##hbbhhbbhhhhhhh#/.#bhhhhhhhhhhbbhh#/##hhhhhhhhhhhhhhh#/.#hhhhh#hhhhh#hh#/..#hhh#.#hhh#.#h#/..#hh#...#h#...#/...##.....#',{'#':ink,h:'#292341',b:'#49467a'})
else dot(-9,-26,'.........###/........#gg#/.#######gg######/#rooooyoooooyoor#/#royyoyooyyoyooyr#/#royoooooyooyooyr#/#roooroooroooroor#/.#rrr#rrr#rrr#rr#/..##############',{'#':ink,g:'#82c340',o:'#ff8525',r:'#c34626',y:'#ffc639'})
if(!j){dot(-11,-19,'..y/.yy/y/yyy/.y/y',{y:yell});spark(11,-10-k*4,yell);spark(-10,-5+k,teal);r(-6,-16,3,2,yell)}
c.restore()}
function desk(x,y,j){
r(x-16,y-3,34,5,'#381d3e55')
box(x-11,y-24,22,15,'#834335');box(x-10,y-23,20,6,'#d58345')
for(let d of [-14,11])box(x+d,y-10,4,11,'#493955')
box(x-16,y-10,32,8,'#a84f34');r(x-14,y-7,27,1,'#dd8140')
box(x-18,y-16,36,10,'#dc8547');r(x-17,y-15,34,6,'#ffba63');r(x-17,y-15,34,1,white)
box(x-10,y-14,13,6,white,'#93403e');r(x-4,y-13,1,4,'#cea781');r(x+7,y-13,7,4,j?'#e44b36':'#3764ad');r(x+8,y-12,6,1,white)}
function windowArt(x){
box(x,6,55,46,'#673958');for(let i=0;i<40;i++)r(x+2,8+i,51,1,'hsl('+(250+i*3)+',85%,75%)')
r(x+30,22,11,11,'#fff9b2');r(x+28,24,15,7,'#fff9b2')
for(let i=0;i<6;i++){r(x+4+i*6,16+i%3*8,14,1,'#ffceb4');let h=6+i*7%11;r(x+2+i*8,48-h,9,h,'#77558e');for(let a=0;a<3;a++)r(x+4+i*8,50-h+a*4,2,2,'#ffc079')}
for(let a of [0,17,35,52]){r(x+a,7,3,43,'#693951');r(x+a,7,1,43,'#ffc28a')}
r(x,27,54,2,'#6f3d56');box(x-2,48,59,5,'#ffbd74','#643543')
for(let i=0;i<43;i++)r(x,7+i,Math.round(5+Math.abs(i-27)*.27),1,'#784970')
r(x+2,7,2,41,'#ac6590')}
function plant(x,y){box(x-6,y-9,13,10,'#be5842');box(x-8,y-11,17,4,'#ffad60');for(let i=-3;i<=3;i++){let a=x+i*3,b=y-24+Math.abs(i)*3;box(a-2,b,6,7,'#438547');r(a-1,b,3,3,'#a9d858');r(x+i*2,b+5,3,y-15-b+1,'#427345')}}
function roomArt(){
let w=map.width,h=map.height,m=w/2,b=room>=3
r(0,0,w,h,b?'#9cc5da':'#dc8c57')
for(let y=62;y<h;y+=12){r(0,y,w,1,b?'#63779a':'#8e4437');for(let x=-(y*13%55);x<w;x+=b?24:56){r(x,y,1,12,b?'#778ead':'#a5533b');if(!b){r(x+1,y+1,55,1,'#f6ae69');r(x+5,y+4,19,1,'#c97b49');r(x+32,y+9,20,1,'#ed9d5a');r(x+2,y+9,2,1,'#bd6b46')}}}
r(0,0,w,60,b?'#bedfe6':'#ffcd90')
for(let i=0;i<w;i+=16)r(i,0,1,60,b?'#92b9d0':'#e9a872')
for(let i=0;i<5;i++)r(0,51+i*3,w,3,['#552d39','#bc6141','#874233','#562d32','#42213355'][i])
r(0,0,w,5,'#663443');r(0,4,w,2,'#b36142')
windowArt(5);if(w>270)windowArt(w-114)
for(let i=0;i<39;i++)r(5+i,66+i,54,1,'#fff4a42b')
let bw=Math.min(120,w-115),x=m-bw/2
box(x-2,7,bw+4,48,'#ab5635');box(x,9,bw,43,'#146054');r(x+2,11,bw-4,38,'#207165');r(x+4,13,bw-8,1,'#3a8771')
r(x-2,51,bw+4,2,'#ffb957');r(x+bw-19,48,10,3,'#ffc958');r(x+9,49,6,2,white)

if(w>280){box(77,17,22,24,white,'#ac643f');r(79,19,18,5,'#e5533d');for(let a=0;a<9;a++)r(80+a%3*6,26+4*Math.floor(a/3),3,2,'#866179');plant(78,73)}
box(w-45,9,35,56,'#6d3540');box(w-42,12,29,52,'#bb6340');box(w-39,16,23,21,'#92becb');r(w-38,17,20,3,'#cbebe3');box(w-23,41,5,4,yell);box(w-47,64,39,4,'#d88e52')
if(doorOpen())box(w-43,11,31,53,'#302036');plant(14,72);plant(w-10,h-6)
if(room===4){clinicArt();return}
if(!room){
let y=base
for(let i=-43;i<44;i+=8){r(m+i,y-24,5,2,white);r(m+i,y+9,5,2,white)}
for(let i=-24;i<9;i+=7){r(m-44,y+i,2,4,white);r(m+44,y+i,2,4,white)}
dot(m-10,y-18,'rrr...rrr..rrrrrr/rrr..rrr..rrr/rrr.rrr...rrrrrr/rrrrrr.......rrr/rrrrr....rrrrrr',{r:'#a33a2b'})
dot(m-10,y-20,'yyy...yyy..yyyyyy/yyy..yyy..yyy/yyy.yyy...yyyyyy/yyyyyy.......yyy/yyyyy....yyyyyy',{y:yell})
classroom()
}else for(let i=0;i<3;i++){let x=spots[i][0],y=base
if(room==1){desk(x,y+5,i);officeTeacher(i,x,y)}
if(room==2){if(i===1)dining(m,h-6);if(!i){box(x-15,y-42,30,42,'#ca4151');box(x-12,y-38,24,22,'#4b3655');for(let a=0;a<10;a++)r(x-10+a%5*4,y-36+Math.floor(a/5)*10,3,7,[teal,white,yell][a%3]);box(x-8,y-10,17,6,ink)}else{desk(x,y,1);box(x-8,y-30,16,16,i==1?'#d3e2ec':'#e94532');if(i==1)box(x+6,y-28,7,10,ink);r(x-6,y-24,12,3,yell);r(x-2,y-38,2,6,white)}}
if(b&&i==1){box(x-9,y-40,19,39,white);box(x-6,y-30,13,21,"#94c6da");box(x-11,y-13,23,9,white);box(x-3,y-38,7,6,"#8295bb")}else if(b){box(x-15,y-40,30,40,i==2?'#5598bc':white);box(x-12,y-37,24,22,'#82c4db');r(x-10,y-34,3,13,white);if(i==2)box(x+7,y-12,4,4,yell);else{box(x-17,y-15,34,9,'#ebfcff');box(x-2,y-20,5,8,'#8998af')}}}
}
