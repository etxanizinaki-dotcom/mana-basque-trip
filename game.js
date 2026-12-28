// One Per Bar: a one-button runner. World units are 320 x 240; the canvas is drawn at 3x.
{
const $=i=>document.getElementById(i),cv=$('game'),g=cv.getContext('2d'),K=3,W=320,H=240,GY=204,MX=64;
const LV=[
 {n:'Hondarribia',top:'#cbbfa8',a:'#b3a58b',b:'#8f8169',ob:['binder','binder','mail']},
 {n:'San Sebastián',top:'#f0dca4',a:'#e0bd6c',b:'#c69c49',ob:['binder','gull','mail']},
 {n:'Deba & Mutriku',top:'#b9c3c6',a:'#98a5aa',b:'#74838a',ob:['gull','binder','clock']},
 {n:'Vitoria',top:'#8fc25e',a:'#6aa043',b:'#8a6a42',ob:['clock','mail','binder']},
 {n:'Mundaka',top:'#c99058',a:'#a96f3b',b:'#7f4f28',ob:['gull','clock','mail']},
 {n:'Bilbao',top:'#d5d5d8',a:'#b4b5bc',b:'#8d8f99',ob:['clock','binder','mail','gull']}];
LV.forEach((l,i)=>{l.im=new Image();l.im.onload=()=>{if(st!=='run')draw()};l.im.src=`img/bg${i+1}.png`});
const BARS=5,GAP=540,LEN=BARS*GAP+160;
const HOLD=[0,46,92]; // dish heights above the ground slot
let st='menu',S,parts=[],pops=[],best=0,muted=false,last=0,acc=0,banT;
try{best=+localStorage.getItem('opb-best')||0;muted=localStorage.getItem('opb-mute')==='1'}catch{}

const rnd=n=>Math.random()*n|0;
function level(l){ // one stop: five bars with hazards in the gaps between them
  const x0=l*LEN,o=[];
  for(let b=0;b<BARS;b++){
    const x=x0+420+b*GAP,left=S.eaten.map((e,i)=>e?-1:i).filter(i=>i>=0);
    const pick=[left.length?left[rnd(left.length)]:rnd(8)];
    while(pick.length<3){const d=rnd(8);if(!pick.includes(d))pick.push(d)}
    pick.sort(()=>Math.random()-.5);
    o.push({k:'bar',x,d:pick,h:rnd(3)});
    if(b===BARS-1)break;
    const two=l>0&&(b%2===1||l>3),ks=LV[l].ob,ps=two?[x+190,x+GAP-165]:[x+GAP/2+rnd(40)-20];
    if(l+b)for(const p of ps){const k=ks[rnd(ks.length)];o.push({k,x:p,t:rnd(6)})}
    if(b===2&&l>0&&l%2===1)o.push({k:'umbrella',x:x+GAP/2,t:0});
  }
  return o;
}
function reset(l=0){
  const keep=S&&l?S.eaten:Array(8).fill(0);
  S={l,dist:l*LEN,y:0,vy:0,jumps:0,hold:false,belly:100,score:0,inv:0,ooo:0,t:0,eaten:keep.slice(),menus:l&&S?S.menus:0,plates:0,o:[],made:l-1,fade:1,shake:0};
  parts=[];pops=[];more();hud();list();
}
function more(){while(S.made<Math.min(5,S.l+1)){S.made++;S.o.push(...level(S.made))}}
const speed=()=>122+S.l*11;

function jump(){
  if(st!=='run')return;
  S.hold=true;
  if(S.jumps<2){S.vy=S.jumps?270:290;S.jumps++;beep(S.jumps>1?520:390,.09,'square',.05,1.5);if(S.y>2)puff(MX,GY-S.y,'#fff',5)}
}
const release=()=>{S.hold=false};
function puff(x,y,c,n){for(let i=0;i<n;i++)parts.push({x,y,vx:Math.random()*90-45,vy:-Math.random()*90,c:Array.isArray(c)?c[i%c.length]:c,t:.5+Math.random()*.4,s:1+rnd(3)})}
const pop=(x,y,s,c='#fff')=>pops.push({x,y,s,c,t:1.1});

function step(dt){
  S.t+=dt;const v=speed();
  S.dist+=v*dt;S.inv=Math.max(0,S.inv-dt);S.ooo=Math.max(0,S.ooo-dt);S.shake=Math.max(0,S.shake-dt);S.fade=Math.min(1,S.fade+dt*1.6);
  // jump physics: letting go early shortens the jump
  S.vy-=(S.vy>0&&!S.hold?1500:880)*dt;S.y+=S.vy*dt;
  if(S.y<=0){if(S.jumps&&S.vy<-60)puff(MX,GY,LV[S.l].top,4);S.y=0;S.vy=0;S.jumps=0}
  S.belly-=(4+S.l*.3)*dt;
  const l=Math.min(5,S.dist/LEN|0);
  if(l!==S.l){S.l=l;S.fade=0;S.score+=300;more();banner(l);beep(523,.12);beep(784,.2,'square',.05,1,.12)}
  const my=S.y+16;
  for(const o of S.o){
    const sx=o.x-S.dist+MX;if(sx>W+60||sx<-120)continue;
    if(o.k==='bar'){
      if(!o.done&&Math.abs(sx-MX)<13)for(let i=0;i<3;i++)if(Math.abs(my-(HOLD[i]+18))<22){eat(o,i);break}
      continue}
    o.t+=dt;
    if(o.k==='clock')o.x-=38*dt;if(o.k==='gull')o.x-=34*dt;if(o.k==='mail')o.x-=24*dt;
    o.y=o.k==='gull'?50+Math.sin(o.t*4)*8:o.k==='mail'?10+Math.sin(o.t*6)*3:o.k==='clock'?Math.abs(Math.sin(o.t*8))*6:o.k==='umbrella'?48:0;
    if(o.done)continue;
    const hw=o.k==='umbrella'?16:14;
    if(Math.abs(sx-MX)<hw&&Math.abs(my-(o.y+(o.k==='binder'?10:12)))<(o.k==='umbrella'?26:20)){
      if(o.k==='umbrella'){o.done=1;S.ooo=6;pop(MX,GY-S.y-46,'Out of office!','#ffd34d');puff(MX,GY-my,['#c8262f','#fff'],14);beep(660,.1);beep(880,.1,'square',.05,1,.1);beep(1320,.22,'square',.05,1,.2)}
      else if(S.ooo){o.done=1;S.score+=100;pop(sx,GY-o.y-30,'+100');puff(sx,GY-o.y-12,['#fff','#c9d3d8','#5b6470'],16);beep(180,.12,'sawtooth',.06,.5)}
      else if(!S.inv){o.done=1;S.inv=1.2;S.shake=.25;S.belly-=20;pop(MX+16,GY-S.y-46,{binder:'Report due!',mail:'Unread!',clock:"It's 5 pm!",gull:'Squawk!'}[o.k],'#ff9c8f');puff(sx,GY-o.y-12,['#fff','#c8262f'],10);beep(160,.25,'sawtooth',.08,.4)}
    }
  }
  S.o=S.o.filter(o=>o.x-S.dist>-260);
  fx(dt);
  if(S.belly<=0){S.belly=0;over()}
  else if(S.dist>=5*LEN+420+(BARS-1)*GAP+330)win();
}
function eat(o,i){
  const d=o.d[i];o.done=1;o.took=i;const fresh=!S.eaten[d],pts=(fresh?500:150)+i*50;
  S.eaten[d]=1;S.plates++;S.score+=pts;S.belly=Math.min(100,S.belly+(fresh?22:15));
  const y=GY-HOLD[i]-20;pop(MX+10,y-22,'+'+pts,fresh?'#ffd34d':'#fff');puff(MX,y,['#ffd34d','#fff','#c8262f'],12);
  [523,659,784].forEach((f,k)=>beep(f*(fresh?1.2:1),.07,'square',.05,1,k*.06));
  if(S.eaten.every(Boolean)){S.menus++;S.score+=2000;S.eaten.fill(0);banner(-1);[523,659,784,1046,1318].forEach((f,k)=>beep(f,.12,'square',.05,1,.2+k*.09))}
  list();
}
function fx(dt){
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;p.t-=dt}parts=parts.filter(p=>p.t>0);
  for(const p of pops){p.y-=26*dt;p.t-=dt}pops=pops.filter(p=>p.t>0);
}
function save(){if(S.score>best){best=S.score;try{localStorage.setItem('opb-best',best)}catch{}return true}}
const total=()=>`Score ${S.score.toLocaleString('en')}, best ${best.toLocaleString('en')}.`;
function over(){st='over';stopTune();save();const l=S.l;beep(300,.3,'sawtooth',.06,.5);
  overlay('Too hungry!',`She made it to ${LV[l].n}. ${total()}`,l?`Retry from ${LV[l].n}`:'Try again',()=>play(l))}
function win(){
  st='win';stopTune();S.y=0;const bonus=Math.round(S.belly)*20;S.score+=bonus;save();hud();
  [523,659,784,1046,784,1046].forEach((f,k)=>beep(f,.16,'square',.05,1,k*.13));
  setTimeout(()=>{if(st==='win')overlay('Zorionak, Mana!',`The family saved her a seat. ${S.plates} pintxos${S.menus?`, ${S.menus} full menu${S.menus>1?'s':''}`:''}. ${total()}`,'Eat it all again',()=>play(0),true)},1400);
}
function overlay(t,p,b,fn,top){$('ot').textContent=t;$('op').textContent=p;$('go').textContent=b;$('go').onclick=fn;$('ov').className=top?'top':'';$('ov').hidden=false;if(!$('go').matches(':focus'))setTimeout(()=>{if(!$('ov').hidden)$('go').focus({preventScroll:true})},450)}
function banner(l){const b=$('ban');b.textContent=l<0?'Full menu! +2000':`${l+1}. ${LV[l].n}`;clearTimeout(banT);banT=setTimeout(()=>b.textContent='',2100)}
function play(l){reset(l);st='run';$('ov').hidden=true;$('go').blur();last=0;acc=0;banner(l);icons();$('cab').scrollIntoView({block:'center'});tune();requestAnimationFrame(loop)}
function pause(){if(st==='run'){st='pause';stopTune();overlay('Siesta','Paused. The pintxos will wait.','Back to eating',resume)}else if(st==='pause')resume();icons()}
function resume(){st='run';$('ov').hidden=true;$('go').blur();last=0;icons();tune();requestAnimationFrame(loop)}

function hud(){
  $('score').textContent=S.score.toLocaleString('en');$('stop').textContent=LV[S.l].n;
  $('belly').style.width=S.belly+'%';$('belly').style.background=S.belly<28?'#ff7a5c':'#f2c14b';
}
const list=()=>[...$('list').children].forEach((e,i)=>e.className=S.eaten[i]?'on':'');

const im=(s,x,y,f)=>{x=Math.round(x);y=Math.round(y);g.drawImage(s,x,y)};
function back(l,a){const i=LV[l].im;if(!i.complete||!i.naturalWidth)return;const f=Math.max(0,Math.min(1,(S.dist-l*LEN)/LEN));g.globalAlpha=a;g.drawImage(i,-Math.round(f*(i.naturalWidth-W)*K)/K,0,i.naturalWidth,GY+1);g.globalAlpha=1}
function draw(){
  g.setTransform(K,0,0,K,0,0);g.imageSmoothingEnabled=false;
  g.fillStyle='#a9cfe4';g.fillRect(0,0,W,H);
  if(S.fade<1&&S.l)back(S.l-1,1);back(S.l,S.fade);
  if(S.shake)g.translate(Math.sin(S.t*90)*3,0);
  // ground, one strip per stop
  for(let l=S.l;l<=Math.min(5,S.l+1);l++){
    const x=l===S.l?0:Math.round(l*LEN-S.dist+MX);if(x>W)break;const c=LV[l];
    g.fillStyle=c.b;g.fillRect(x,GY,W-x+4,H-GY);g.fillStyle=c.a;g.fillRect(x,GY,W-x+4,18);g.fillStyle=c.top;g.fillRect(x,GY,W-x+4,4);
    g.fillStyle=c.b;const s=Math.round(S.dist)%32;for(let i=-s;i<W+32;i+=32){if(i>=x)g.fillRect(i,GY+4,1,8);if(i+16>=x){g.fillRect(i+16,GY+11,1,7)}}
    g.fillRect(x,GY+11,W-x,1);
  }
  for(let l=S.l;l<=Math.min(5,S.l+1);l++){const x=l*LEN-S.dist+MX+70;if(l&&x>-40&&x<W+40)sign(x,l+1)}
  for(const o of S.o)if(o.k==='bar'){
    const x=o.x-S.dist+MX;if(x<-60||x>W+60)continue;
    im(SPR.houses[o.h],x-54,GY-166);
    o.d.forEach((d,i)=>{if(o.done)return;const y=GY-HOLD[i]-32-Math.round(Math.sin(S.t*5+i)*1.5),n=!S.eaten[d];
      if(n){g.fillStyle='#ffd34d';for(const[a,b]of[[-17,-14],[14,-14],[-17,12],[14,12]]){g.fillRect(Math.round(x)+a,y+12+b+(b>0?2:0),4,1);g.fillRect(Math.round(x)+a+(a>0?3:0),y+12+b-(b>0?1:0),1,4)}}
      im(SPR.dish[d],x-12,y)});
    if(o.done){g.fillStyle='#fff';g.fillRect(Math.round(x)-17,GY-96,34,15);g.fillStyle='#b3202c';text('Next!',x,GY-85,11)}
  }
  const fx0=5*LEN+420+(BARS-1)*GAP+330-S.dist+MX+36;if(S.l===5&&fx0<W+20)im(SPR.table,fx0,GY-74);
  for(const o of S.o){const x=o.x-S.dist+MX;if(o.k==='bar'||o.done||x<-30||x>W+30)continue;
    const y=GY-(o.y||0),k=(o.t*8|0)%2;g.fillStyle='#0003';g.fillRect(Math.round(x)-9,GY+1,18,2);
    if(o.k==='binder')im(SPR.binder,x-12,y-23);if(o.k==='clock')im(SPR.clock[k],x-12,y-23);if(o.k==='mail')im(SPR.mail,x-12,y-20);if(o.k==='gull')im(SPR.gull[k],x-14,y-22);if(o.k==='umbrella')im(SPR.umbrella,x-12,y-24+Math.sin(o.t*4)*2)}
  // Mana
  g.fillStyle='#0003';g.fillRect(MX-9,GY+1,18,2);
  if(!(S.inv&&(S.t*14|0)%2)){
    const y=GY-S.y-35;
    if(S.ooo&&(S.ooo>1.5||(S.t*10|0)%2)){g.fillStyle='#ffd34d66';g.beginPath();g.arc(MX,y+18,25,0,7);g.fill();im(SPR.umbrella,MX-12,y-19)}
    im(st==='win'?SPR.idle:S.inv>.7?SPR.hurt:S.y>1?SPR.jump:SPR.run[(S.t*11|0)%4],MX-13,y)}
  for(const p of parts){g.fillStyle=p.c;g.fillRect(p.x|0,p.y|0,p.s,p.s)}
  for(const p of pops){g.fillStyle='#1b0b08';for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1.4]])text(p.s,Math.max(48,p.x)+a,p.y+b,14);g.fillStyle=p.c;text(p.s,Math.max(48,p.x),p.y,14)}
}
function text(s,x,y,z){g.font=`700 ${z}px "Pixelify Sans",monospace`;g.textAlign='center';g.fillText(s,x,y)}
function sign(x,n){x=Math.round(x);g.fillStyle='#6b3c1b';g.fillRect(x-2,GY-46,4,46);g.fillStyle='#2a1410';g.beginPath();g.arc(x,GY-52,15,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,GY-52,14,0,7);g.fill();g.fillStyle='#b3202c';g.beginPath();g.arc(x,GY-52,12,0,7);g.fill();g.fillStyle='#fff';text(n,x,GY-46,17)}

function loop(t){
  if(st!=='run'&&st!=='win')return;
  acc+=last?Math.min(.1,(t-last)/1000):0;last=t;
  while(acc>=1/120){acc-=1/120;if(st==='run')step(1/120);else if(st==='win'){S.t+=1/120;fx(1/120);if(Math.random()<.12)parts.push({x:rnd(W),y:-4,vx:rnd(40)-20,vy:20,c:['#c8262f','#fff','#0b7a4a','#ffd34d'][rnd(4)],t:2,s:3})}}
  draw();hud();requestAnimationFrame(loop);
}

// Sound: short square-wave blips and an original 6/8 loop
let ac,tt,ti=0,tn=0;
function beep(f,d,type='square',v=.05,slide=1,at=0){if(!ac||muted)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(slide!==1)o.frequency.exponentialRampToValueAtTime(f*slide,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
const N=s=>440*2**((s-9)/12),MEL=[7,9,11,12,11,9, 7,4,7,9,7,4, 5,7,9,11,9,7, 2,4,5,7,null,7, 7,9,11,12,14,16, 14,12,11,9,7,9, 11,9,7,5,4,2, 0,4,7,12,null,null],BAS=[0,0,5,-5,0,5,-5,0];
function tune(){stopTune();try{ac??=new(self.AudioContext||self.webkitAudioContext)();ac.resume()}catch{return}
  tn=ac.currentTime+.1;tt=setInterval(()=>{while(tn<ac.currentTime+.25){const n=MEL[ti%48],at=tn-ac.currentTime;if(n!==null)beep(N(n),.13,'square',.018,1,at);if(ti%3===0)beep(N(BAS[(ti/6|0)%8]-24+(ti%6?7:0)),.18,'triangle',.07,1,at);ti++;tn+=.15}},80)}
function stopTune(){clearInterval(tt)}

const ico=p=>`<svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true">${p}</svg>`;
function icons(){
  $('mute').innerHTML=ico('<path d="M2 8h4l5-5v16l-5-5H2z"/>'+(muted?'<path d="M14 8l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2"/>':'<path d="M14 7q4 4 0 8M17 4q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2"/>'));
  $('mute').setAttribute('aria-label',muted?'Turn sound on':'Mute sound');
  $('pause').innerHTML=ico(st==='pause'?'<path d="M5 3l13 8-13 8z"/>':'<path d="M5 3h4v16H5zM13 3h4v16h-4z"/>');$('pause').setAttribute('aria-label',st==='pause'?'Resume':'Pause')}
const mute=()=>{muted=!muted;try{localStorage.setItem('opb-mute',muted?'1':'0')}catch{}icons()};
$('mute').onclick=e=>{mute();e.currentTarget.blur()};$('pause').onclick=e=>{e.currentTarget.blur();pause()};
$('scr').addEventListener('pointerdown',e=>{if(!e.target.closest('button'))jump()});
$('jump').addEventListener('pointerdown',e=>{e.preventDefault();if(st==='run')jump();else if(st==='menu')play(0)});
$('jump').addEventListener('contextmenu',e=>e.preventDefault());
for(const e of['pointerup','pointercancel'])addEventListener(e,release);
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||st!=='run'&&st!=='pause')return;
  if(['Space','ArrowUp','KeyW'].includes(e.code)&&st==='run'){e.preventDefault();if(!e.repeat)jump()}
  else if(e.code==='KeyP'||e.code==='Escape')pause();else if(e.code==='KeyM')mute()});
addEventListener('keyup',e=>{if(['Space','ArrowUp','KeyW'].includes(e.code))release()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st==='run')pause()});
const away=new IntersectionObserver(e=>{if(!e[0].isIntersecting&&st==='run')pause()},{threshold:.15});away.observe($('scr'));

// Opening scene behind the title
reset();S.l=1;S.dist=LEN+420;S.y=44;S.o=[{k:'bar',x:S.dist+90,d:[1,0,7],h:0},{k:'binder',x:S.dist+190,t:0},{k:'gull',x:S.dist+215,t:1,y:80}];
$('go').onclick=()=>play(0);hud();icons();draw();document.fonts?.ready.then(()=>{if(st==='menu')draw()});
self.onePerBar={get s(){return S},get st(){return st},step,draw,jump,release,reset(l){reset(l);st='run'},MX,GY,HOLD};
}
