const sfx=(()=>{
 const button=document.querySelector('#soundToggle')
 const clips={},playing=new Set()
 const tunes={levelup:[[523.25,0,.12],[659.25,.1,.12],[783.99,.2,.12],[1046.5,.3,.24]],badge:[[783.99,0,.14],[1046.5,.12,.14],[1318.5,.24,.14],[1568,.36,.3]]}
 const wpn={
  wpn_pink(ctx,t,g,r=1){ // 치이카와 분홍 사스마타 · 반짝이는 마법 핑 아르페지오 (~0.45초)
   const tone=(type,f,d,len,amp)=>{let o=ctx.createOscillator(),a=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f*r,t+d);a.gain.setValueAtTime(.0001,t+d);a.gain.exponentialRampToValueAtTime(amp*g,t+d+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d+len);o.connect(a);a.connect(ctx.destination);o.start(t+d);o.stop(t+d+len+.03);o.onended=()=>{o.disconnect();a.disconnect()}}
   ;[[659.25,0,.13,.2,'triangle'],[987.77,.07,.13,.2,'triangle'],[1318.5,.14,.13,.2,'triangle'],[1661.2,.21,.22,.24,'sine'],[2637,.13,.09,.08,'sine'],[3322.4,.3,.12,.09,'sine']].forEach(a=>tone(a[4],a[0],a[1],a[2],a[3]))
  },
  wpn_blue(ctx,t,g,r=1){ // 하치와레 파란 사스마타 · 시원한 전기 슬래시 스윕 (~0.42초)
   const sweep=(type,f0,f1,f2,d,len,amp)=>{let o=ctx.createOscillator(),a=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0*r,t+d);o.frequency.exponentialRampToValueAtTime(f1*r,t+d+len*.45);o.frequency.exponentialRampToValueAtTime(f2*r,t+d+len);a.gain.setValueAtTime(.0001,t+d);a.gain.exponentialRampToValueAtTime(amp*g,t+d+.012);a.gain.exponentialRampToValueAtTime(.0001,t+d+len);o.connect(a);a.connect(ctx.destination);o.start(t+d);o.stop(t+d+len+.03);o.onended=()=>{o.disconnect();a.disconnect()}}
   sweep('sawtooth',300,1900,230,0,.3,.2)
   sweep('square',600,3800,460,.04,.26,.09)
   sweep('sine',1568,3136,1568,.2,.09,.14)
   sweep('sine',2093,4186,2093,.3,.09,.1)
  },
  wpn_yellow(ctx,t,g,r=1){ // 우사기 노란 토벌봉 · 만화풍 "쾅!" 폭발 + 장난스러운 "우라!" (~0.52초)
   let o=ctx.createOscillator(),a=ctx.createGain();o.type='sine'
   o.frequency.setValueAtTime(180*r,t);o.frequency.exponentialRampToValueAtTime(38*r,t+.24)
   a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.5*g,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+.3)
   o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+.33);o.onended=()=>{o.disconnect();a.disconnect()}
   let len=Math.floor(ctx.sampleRate*.22),buf=ctx.createBuffer(1,len,ctx.sampleRate),ch=buf.getChannelData(0)
   for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len)
   let n=ctx.createBufferSource(),na=ctx.createGain();n.buffer=buf
   na.gain.setValueAtTime(.36*g,t);na.gain.exponentialRampToValueAtTime(.0001,t+.22)
   n.connect(na);na.connect(ctx.destination);n.start(t);n.onended=()=>{n.disconnect();na.disconnect()}
   let u=ctx.createOscillator(),ua=ctx.createGain();u.type='square'
   u.frequency.setValueAtTime(523.25*r,t+.26);u.frequency.exponentialRampToValueAtTime(1046.5*r,t+.36);u.frequency.exponentialRampToValueAtTime(1568*r,t+.46)
   ua.gain.setValueAtTime(.0001,t+.26);ua.gain.exponentialRampToValueAtTime(.17*g,t+.28);ua.gain.exponentialRampToValueAtTime(.0001,t+.52)
   u.connect(ua);ua.connect(ctx.destination);u.start(t+.26);u.stop(t+.55);u.onended=()=>{u.disconnect();ua.disconnect()}
  }
 }
 let context,enabled=true
 try{enabled=localStorage.getItem('voltSound')!=='off'}catch{}
 function update(){
  button.textContent=enabled?'🔊':'🔇'
  button.title=enabled?'효과음 끄기':'효과음 켜기'
  button.setAttribute('aria-label',button.title)
  button.setAttribute('aria-pressed',String(enabled))
 }
 function unlock(){
  if(!enabled)return
  try{
   if(!context){
    context=new (window.AudioContext||window.webkitAudioContext)()
    for(const [k,data] of Object.entries(effects)){
     let bytes=Uint8Array.from(atob(data),s=>s.charCodeAt(0))
     clips[k]=context.decodeAudioData(bytes.buffer).catch(()=>null)
    }
   }
   if(context.state!=='running')context.resume().catch(()=>{})
  }catch{button.title='이 브라우저에서 효과음을 사용할 수 없어요'}
 }
 const volume={hit:.56,right:1.35,wrong:.44,prize:.46,zap:.44}
 function chime(key,gain,rate){
  if(!context||context.state==='closed')return
  let t=context.currentTime,sq=key==='badge'
  for(const [f,d,len] of tunes[key]){
   let o=context.createOscillator(),g=context.createGain()
   o.type=sq?'square':'triangle';o.frequency.value=f*rate
   g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime((sq?.12:.25)*gain,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+len)
   o.onended=()=>{o.disconnect();g.disconnect()}
   o.connect(g);g.connect(context.destination);o.start(t+d);o.stop(t+d+len+.02)
  }
 }
 async function play(key,gain=1,rate=1){
  if(!enabled||document.hidden)return
  unlock()
  if(tunes[key])return chime(key,gain,rate)
  if(wpn[key]){if(context&&context.state!=='closed')wpn[key](context,context.currentTime,gain,rate);return}
  let clip=await clips[key]
  if(!clip||!enabled||context.state==='closed')return
  let src=context.createBufferSource(),amp=context.createGain()
  src.buffer=clip;src.playbackRate.value=rate; amp.gain.value=volume[key]*gain
  src.connect(amp);amp.connect(context.destination)
  playing.add(src);src.onended=()=>{playing.delete(src);src.disconnect();amp.disconnect()}
  src.start()
 }
 button.onclick=()=>{
  enabled=!enabled
  try{localStorage.setItem('voltSound',enabled?'on':'off')}catch{}
  update()
  if(enabled)play('right')
  else for(const src of playing)src.stop()
 }
 for(const k of ['pointerdown','touchend','keydown','click'])document.addEventListener(k,unlock,{capture:true,passive:true})
 update()
 return play
})()
