// Âm thanh tự tổng hợp bằng Web Audio – không cần file nhạc.
const SND=(()=>{
 let ac,master,bgmGain,on=true,timer,step=0;
 try{on=localStorage.getItem('hl_sound')!=='0'}catch(e){}
 const scale=[0,2,4,7,9,12,14,16,19,21]; // ngũ cung
 function init(){
  if(ac)return ac.resume();
  ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=on?1:0;master.connect(ac.destination);
  bgmGain=ac.createGain();bgmGain.gain.value=.35;bgmGain.connect(master);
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
 // nhạc nền: giai điệu ngũ cung ngẫu nhiên có điều khiển + bass
 let mood=0;
 function tick(){
  const t=ac.currentTime+.05,base=220*2**(mood/12);
  if(step%8==0)pluck(hz(base/2,[0,-3,-5,-7][(step/8|0)%4]),t,.22,3,bgmGain);
  if(Math.random()<.7){const n=scale[Math.floor(Math.random()*7)+(step%16<8?0:2)];pluck(hz(base,n),t,.14,2,bgmGain)}
  if(step%4==2&&Math.random()<.35)pluck(hz(base*2,scale[Math.floor(Math.random()*5)]),t+.15,.06,1.5,bgmGain);
  step++;
 }
 return{
  unlock(){init();if(!timer)timer=setInterval(tick,420)},
  mood(m){mood=m},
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
