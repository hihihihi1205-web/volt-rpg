const sfx=(()=>{
 const button=document.querySelector('#soundToggle')
 const clips={},playing=new Set()
 const tunes={levelup:[[523.25,0,.12],[659.25,.1,.12],[783.99,.2,.12],[1046.5,.3,.24]],badge:[[783.99,0,.14],[1046.5,.12,.14],[1318.5,.24,.14],[1568,.36,.3]]}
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
