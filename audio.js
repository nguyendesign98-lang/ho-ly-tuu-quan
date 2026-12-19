// Âm thanh tự tổng hợp bằng Web Audio – không cần file nhạc.
const SND=(()=>{
 let ac,master,bgmGain,on=true,timer,step=0;
 try{on=localStorage.getItem('hl_sound')!=='0'}catch(e){}
 const scale=[0,2,4,7,9,12,14,16,19,21]; // ngũ cung
 function init(){
  if(ac)return ac.resume();
  ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=on?1:0;master.connect(ac.destination);
  bgmGain=ac.createGain();bgmGain.gain.value=.28;bgmGain.connect(master);
 }
 const hz=(base,s)=>base*2**(s/12);
 // tiếng gảy kiểu đàn tranh/koto
 function pluck(f,t,vol=.3,dur=1.6,dest=master){
  const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();
  o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.01;
  lp.type='lowpass';lp.frequency.setValueAtTime(f*6,t);lp.frequency.exponentialRampToValueAtTime(f*1.2,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(dest);o.start(t);o2.start(t);o.stop(t+dur);o2.stop(t+dur);
 }
 function noise(t,dur,vol,f1,f2){
  const b=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=b;bp.type='bandpass';bp.Q.value=3;bp.frequency.setValueAtTime(f1,t);bp.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(bp);bp.connect(g);g.connect(master);s.start(t);
 }
 // ===== NHẠC NỀN: sequencer dồn dập, tempo tăng theo độ căng =====
 let mood=0,tension=0,nextT=0;
 const minor=[0,1,4,5,7,8,10]; // phrygian dominant – màu "điên điên" phương Đông
 function kick(t,v=.9){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);g.connect(bgmGain);o.start(t);o.stop(t+.3)}
 function hiss(t,dur,vol,type,f){const b=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;fl.type=type;fl.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(bgmGain);s.start(t)}
 function synth(f,t,dur,vol,type,cut,bend=0){const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type=type;
  o.frequency.setValueAtTime(f,t);if(bend)o.frequency.exponentialRampToValueAtTime(f*bend,t+dur);
  lp.type='lowpass';lp.frequency.setValueAtTime(cut,t);lp.frequency.exponentialRampToValueAtTime(cut/4,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(lp);lp.connect(g);g.connect(bgmGain);o.start(t);o.stop(t+dur+.02)}
 const prog=[0,0,1,-2]; // vòng hoà âm theo ô nhịp
 let lead=[];function newRiff(){lead=Array.from({length:16},(_,i)=>i%2&&Math.random()<.4?null:minor[Math.floor(Math.random()*7)]+(Math.random()<.25?12:0))}
 newRiff();
 function note(i,t,sp){
  const bar=(step>>4)%4,root=110*2**((mood+prog[bar])/12),k=i%16;
  // trống
  if(k%4==0)kick(t);
  if(tension>.5&&k%4==3&&Math.random()<.5)kick(t,.5);
  if(k%8==4)hiss(t,.15,.35,'bandpass',1800);
  hiss(t,.04,k%2?.12:.06,'highpass',7000);
  // bass bơm octave
  synth(root*(k%2?2:1),t,sp*.9,.28,'sawtooth',900+tension*1500);
  // lead: riff lặp, đổi khi sang vòng mới; càng căng càng loạn
  const n=lead[k];
  if(n!=null){const wild=Math.random()<tension*.35;
   synth(root*4*2**((n+(wild?[-1,1,12][Math.floor(Math.random()*3)]:0))/12),t,sp*(wild?2:1.2),.09,'square',3000,wild?(Math.random()<.5?.5:1.5):0)}
  // tiếng "đàn tranh" chêm cho màu cổ phong
  if(k==14&&Math.random()<.6)pluck(root*8*2**(minor[Math.floor(Math.random()*7)]/12),t,.08,.6,bgmGain);
  if(k==15&&bar==3&&Math.random()<.5)newRiff();
 }
 function tick(){
  const bpm=150+tension*45,sp=60/bpm/4;
  if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
  while(nextT<ac.currentTime+.2){note(step,nextT,sp);nextT+=sp;step++}
 }
 return{
  unlock(){init();if(!timer)timer=setInterval(tick,50)},
  mood(m){mood=m},
  tension(x){tension=Math.max(0,Math.min(1,x))},
  toggle(){on=!on;try{localStorage.setItem('hl_sound',on?'1':'0')}catch(e){}if(master)master.gain.setTargetAtTime(on?1:0,ac.currentTime,.05);return on},
  isOn:()=>on,
  play(n){
   if(!ac||!on)return;const t=ac.currentTime;
   ({
    tap:()=>pluck(880,t,.15,.25),
    pour:()=>noise(t,.5,.25,600,1800),
    drink:()=>{noise(t,.18,.3,400,200);noise(t+.22,.18,.3,380,180);pluck(330,t+.45,.15,.4)},
    foe:()=>{noise(t,.18,.25,500,250);pluck(660,t+.3,.12,.3)},
    item:()=>[0,4,7,12].forEach((s,i)=>pluck(hz(523,s),t+i*.07,.18,.8)),
    fire:()=>noise(t,.6,.35,200,3000),
    freeze:()=>[24,19,16].forEach((s,i)=>pluck(hz(440,s),t+i*.08,.12,1.2)),
    coin:()=>{pluck(1318,t,.18,.3);pluck(1760,t+.08,.18,.6)},
    win:()=>[0,2,4,7,9,12,16].forEach((s,i)=>pluck(hz(392,s),t+i*.11,.25,1.5)),
    lose:()=>[12,9,7,4,0,-5].forEach((s,i)=>pluck(hz(220,s),t+i*.18,.25,1.8)),
    hiccup:()=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(700,t+.08);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(master);o.start(t);o.stop(t+.15)}
   })[n]?.();
  }
 };
})();
