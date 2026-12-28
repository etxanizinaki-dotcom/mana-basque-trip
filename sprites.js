// Pixel sprites drawn in code: each one is painted on a tiny grid, then outlined.
const SPR=(()=>{
const O='#2a1410';
function px(w,h,paint,outline=O){
  const g=new Array(w*h).fill(null);
  const p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=c};
  const a={p,
    r:(x,y,W,H,c)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++)p(x+i,y+j,c)},
    e:(cx,cy,rx,ry,c)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++)if(((x-cx)/(rx+.2))**2+((y-cy)/(ry+.2))**2<=1)p(x,y,c)},
    l:(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let j=0;j<t;j++)for(let k=0;k<t;k++)p(x+j,y+k,c)}}};
  paint(a);
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  if(outline)for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!g[j*w+i]&&((i&&g[j*w+i-1])||(i<w-1&&g[j*w+i+1])||(j&&g[(j-1)*w+i])||(j<h-1&&g[(j+1)*w+i]))){x.fillStyle=outline;x.fillRect(i,j,1,1)}
  g.forEach((v,i)=>{if(v){x.fillStyle=v;x.fillRect(i%w,i/w|0,1,1)}});
  return c;
}
const plate=a=>{a.e(12,17,10,4,'#c9d3d8');a.e(12,16,10,4,'#fff');a.e(12,16,8,3,'#e6ecef')};
const dish=[
 a=>{a.l(3,21,21,2,'#d9a45b');a.e(7,17,3,3,'#6f8f24');a.p(6,16,'#b9d35a');a.p(5,16,'#b9d35a');a.l(9,11,12,17,'#8a4a35',2);a.l(12,17,14,12,'#b26a4c',2);a.l(11,7,15,13,'#a8c63a',2);a.l(13,6,18,11,'#7fa82a',2);a.p(12,8,'#dcec8a');a.e(18,5,3,3,'#6f8f24');a.p(17,4,'#b9d35a');a.p(20,6,'#c8342c')},
 a=>{a.e(12,16,10,5,'#c98a1e');a.r(2,11,21,5,'#f3c33c');a.r(2,14,21,2,'#e0a528');a.e(12,10,10,5,'#e9ab2a');a.e(12,9,9,4,'#f6cf55');for(const[x,y]of[[6,9],[10,7],[15,8],[17,11],[11,11]])a.r(x,y,2,1,'#b26a18');a.l(12,10,19,18,'#fff0ae',1);a.l(12,10,8,20,'#fff0ae',1);for(let i=0;i<5;i++)a.l(9+i,20-i*.4,12+i,13,'#ffe07a')},
 a=>{a.e(12,16,11,5,'#9c4a22');a.e(12,14,11,5,'#c4662f');a.e(12,14,9,4,'#f2dc8c');a.r(6,8,12,6,'#fffaf0');a.r(5,10,14,4,'#f4ead8');a.r(6,8,12,1,'#8e9aa0');a.r(6,9,4,1,'#b9c2c6');a.l(9,11,9,13,'#d9c9ad');a.l(14,11,14,13,'#d9c9ad');a.r(4,14,2,1,'#b9781f');a.r(17,15,2,1,'#b9781f');a.r(11,16,2,1,'#b9781f');a.p(8,16,'#c8342c');a.p(15,17,'#c8342c');a.p(20,13,'#4f8a35')},
 a=>{a.e(13,13,9,7,'#6d2f1c');a.e(13,12,9,6,'#a24a2c');a.e(14,13,5,3,'#d9574c');a.e(14,13,3,2,'#e8837a');a.l(9,7,6,12,'#4a1d12');a.l(14,6,10,9,'#4a1d12');a.l(19,8,17,10,'#4a1d12');a.r(1,3,3,3,'#fff6e6');a.l(3,5,6,9,'#fff6e6',2);a.l(5,9,5,16,'#f2dcae',1);a.p(18,17,'#fff');a.p(10,17,'#fff');a.p(20,12,'#fff')},
 a=>{plate(a);for(const[x,y,x2,y2]of[[4,14,11,10],[8,17,15,13],[13,11,20,14],[11,7,16,10]]){a.l(x,y,x2,y2,'#3e8a2f',3);a.l(x,y,x2,y2,'#79bd4a');a.p(x2+2,y2-1,'#b9d97a');a.p(x2+2,y2-2,'#b9d97a')}for(const[x,y]of[[7,13],[12,15],[16,13],[10,17],[14,8]])a.p(x,y,'#fff')},
 a=>{a.e(12,15,10,7,'#8c3b1f');a.r(1,10,2,3,'#8c3b1f');a.r(21,10,2,3,'#8c3b1f');a.e(12,10,10,4,'#b65430');a.e(12,10,8,3,'#ea7a26');a.r(6,8,4,3,'#ffe28a');a.r(13,10,4,2,'#ffe28a');a.r(11,7,4,3,'#a8605a');a.r(8,11,3,1,'#a8605a');a.p(16,8,'#4f8a35');a.p(11,11,'#4f8a35');a.p(9,4,'#fff');a.p(10,3,'#fff');a.p(9,2,'#fff');a.p(14,4,'#fff');a.p(15,3,'#fff');a.p(14,2,'#fff')},
 a=>{plate(a);a.e(12,16,9,3,'#2b2430');a.r(5,15,2,1,'#5a5066');for(let k=0;k<5;k++)a.l(8+k*2,12,6+k*3,17-(k%2),'#d98f86');for(let y=1;y<11;y++){const w=y<5?1+y:5;a.r(12-w,y,w*2,1,'#fbeee6');a.r(12+w-2,y,2,1,'#ecc6ba')}a.r(4,4,4,3,'#f0cfc4');a.r(16,4,4,3,'#e0aea2');a.r(8,11,8,2,'#f0cfc4');a.r(9,10,2,2,'#2a1410');a.r(13,10,2,2,'#2a1410');a.p(9,10,'#fff');a.p(13,10,'#fff')},
 a=>{a.e(12,15,10,5,'#b9722a');a.e(12,14,10,4,'#e3a95a');a.e(12,13,8,2,'#fbe3b0');a.l(3,12,8,9,'#b3202c',3);a.l(8,9,15,11,'#b3202c',3);a.l(15,11,20,8,'#b3202c',3);a.l(4,12,8,9,'#e8604f');a.l(9,9,15,11,'#e8604f');a.l(16,11,20,8,'#e8604f');a.p(7,17,'#fbe3b0');a.p(15,17,'#fbe3b0')}
].map(f=>px(24,24,f));

const SK='#eeb48e',SK2='#d8946c',HR='#d8d5dc',HR2='#a9a5b2',RD='#c8262f',RD2='#94161f',BL='#2d5a94',BL2='#1e3f6c',W='#fff',W2='#d6dde3';
function mana(f){return px(26,36,a=>{
  const dy=f.dy||0,y=k=>k+dy;
  // back leg, front leg: hip -> knee -> foot
  for(const[i,L]of f.legs.entries()){const c=i?BL:BL2;a.l(11+i,y(24),L[0],L[1],c,3);a.l(L[0],L[1],L[2],L[3],c,3);a.r(L[2],L[3]+2,5,2,i?RD:RD2)}
  const A=f.arms;a.l(10,y(17),A[0][0],y(A[0][1]),W2,2);a.r(A[0][0],y(A[0][1]),2,2,SK2);
  a.r(9,y(15),8,10,W);a.r(9,y(15),2,10,W2);for(const k of[18,21])a.r(9,y(k),8,1,RD);
  a.r(9,y(24),8,2,BL);
  a.e(13,y(9),5.5,5.5,HR2);a.e(12,y(9),5,5.5,HR);a.r(7,y(9),4,6,HR);a.r(7,y(13),4,2,HR2);
  a.e(15,y(10),4,4,SK);a.r(12,y(14),4,2,SK2);a.p(20,y(10),SK);a.p(14,y(12),'#e88a78');a.p(15,y(12),'#e88a78');
  a.r(16,y(8),2,3,'#2a1410');a.p(16,y(8),W);
  if(f.o)a.r(16,y(12),2,2,'#b8343a');else{a.p(16,y(12),'#b8343a');a.p(17,y(13),'#b8343a');a.p(18,y(12),'#b8343a')}
  a.e(12,y(5),7,2.4,RD);a.e(11,y(4),6,2,'#dd3e45');a.r(12,y(1),1,2,RD2);a.r(7,y(6),11,1,RD2);
  a.r(10,y(15),7,2,'#0b7a4a');a.p(9,y(17),'#0b7a4a');
  a.l(13,y(17),A[1][0],y(A[1][1]),W,2);a.r(A[1][0],y(A[1][1]),2,2,SK);
})}
const run=[
 {legs:[[8,27,3,30],[16,27,18,31]],arms:[[16,20],[7,21]]},
 {dy:-1,legs:[[9,27,5,27],[14,27,14,31]],arms:[[14,21],[10,22]]},
 {legs:[[16,27,18,31],[8,27,3,30]],arms:[[7,21],[18,20]]},
 {dy:-1,legs:[[14,27,14,31],[9,27,5,27]],arms:[[9,22],[16,21]]}].map(mana);
const jump=mana({o:1,legs:[[7,26,3,28],[16,25,17,29]],arms:[[5,13],[20,10]]});
const hurt=mana({o:1,legs:[[9,27,6,31],[15,27,17,31]],arms:[[4,17],[20,15]]});
const idle=mana({o:1,legs:[[10,27,9,31],[13,27,13,31]],arms:[[5,11],[20,10]]});

const binder=px(24,24,a=>{[['#5b6470','#7d8894'],['#2d5a94','#4c7dba'],['#8a8f55','#aab072']].forEach(([c,h],i)=>{const y=16-i*7,x=[1,3,2][i];a.r(x,y,20,6,c);a.r(x,y,20,1,h);a.r(x+4,y+2,8,3,'#fff');a.r(x+5,y+3,6,1,'#9aa');a.e(x+16,y+3,1,1,'#ddd')});a.r(6,1,12,1,'#fff')});
const clock=[0,1].map(k=>px(24,24,a=>{a.r(6+k,20,2,3,'#6d6d78');a.r(16-k,20,2,3,'#6d6d78');a.e(7,5,3,3,'#f2c14b');a.e(17,5,3,3,'#f2c14b');a.r(11,1+k,2,3,'#6d6d78');a.e(12,13,9,9,'#c8262f');a.e(12,13,7,7,'#fff');for(const[x,y]of[[12,7],[18,13],[12,19],[6,13]])a.p(x,y,'#2a1410');a.l(12,13,12,8,'#2a1410');a.l(12,13,15,17,'#2a1410',1);a.l(11,13,14,17,'#2a1410',1)}));
const mail=px(24,18,a=>{a.r(1,4,18,12,'#fff');a.l(1,4,10,11,'#8fa1ad');a.l(18,4,10,11,'#8fa1ad');a.r(1,15,18,1,'#c9d3d8');a.e(18,5,4,4,'#c8262f');a.r(18,3,1,5,'#fff');a.p(17,4,'#fff')});
const gull=[0,1].map(k=>px(28,22,a=>{a.e(13,12,7,3,'#fff');a.e(6,10,3,3,'#fff');a.r(1,10,3,2,'#f2a02b');a.p(5,9,'#2a1410');a.r(19,11,5,2,'#8b98a3');if(k){a.l(12,11,18,2,'#b9c4cc',3);a.l(17,2,21,4,'#3a3f48',2)}else{a.l(12,13,18,18,'#b9c4cc',3);a.l(18,18,22,17,'#3a3f48',2)}}));
const umbrella=px(24,24,a=>{a.l(12,8,14,22,'#e3c08a',1);a.l(13,8,15,22,'#b98d4f',1);for(let x=1;x<23;x++){const h=Math.sqrt(1-((x-12)/11.2)**2)*10;const c=(x/4|0)%2?'#fff':'#c8262f';for(let y=0;y<h;y++)a.p(x,11-y,c)}a.r(12,1,1,1,'#f2c14b');a.e(13,22,6,1,'#f2d28a')});

// Fishermen's houses in the La Marina manner, one per bar
function house(col,dark,fl){return px(108,166,a=>{
  a.r(6,18,96,148,'#f7f1e6');a.r(6,18,5,148,'#e2d8c6');
  a.r(0,12,108,6,'#a5452c');a.r(0,17,108,3,'#6f2a1b');for(let i=0;i<7;i++)a.r(8-i,5+i,92+i*2,1,i%3?'#c25a38':'#a5452c');
  for(const y of[60,108])a.r(6,y,96,3,col);for(const x of[6,32,73,99])a.r(x,20,3,146,col);
  for(const y of[26,72]){a.r(37,y,34,34,dark);a.r(37,y,34,2,col);
    for(const x of[13,79]){a.r(x,y+5,16,22,col);a.r(x+2,y+7,12,18,'#9cc0cf');a.r(x+7,y+7,2,18,col);a.r(x+2,y+7,5,6,'#cfe3ea')}
    a.r(29,y+31,50,3,col);a.r(29,y+22,50,1,col);for(let x=29;x<79;x+=4)a.r(x,y+22,1,10,col);
    for(let x=9;x<100;x+=3)if(x<30||x>78){a.r(x,y+27,2,3,'#3e8a2f');a.r(x,y+26-(x%2),2,2,fl)}}
  a.r(12,122,84,44,dark);a.r(16,126,76,2,'#8a5a2e');for(let x=20;x<90;x+=7)if(x<36||x>66)a.r(x,118+9,3,-0+7,['#3e6a3a','#7a2430','#c9a24a'][x%3]);
  for(let x=6;x<102;x++){const c=((x-6)/8|0)%2?'#fff':col;a.r(x,111,1,9,c);if((x-6)%8>0&&(x-6)%8<7)a.p(x,120,c)}
  a.r(10,152,88,3,'#d99a52');a.r(12,155,84,11,'#94582a');for(let x=18;x<96;x+=12)a.r(x,155,1,11,'#6b3c1b');
})}
const houses=[house('#0f6b45','#16352a','#d9343f'),house('#8d1f2c','#3a141a','#f29db0'),house('#1f5f9a','#132c47','#d9343f')];

const table=px(190,76,a=>{
  const fam=[['#5a3322','#2d7a9c',0],['#e8b04a','#c8262f',6],['#2b2320','#0b7a4a',-3],['#8a4a26','#e28a2f',10],['#c9c6cc','#5a4a8a',1]];
  fam.forEach(([h,s,d],i)=>{const x=24+i*35,y=22+d;a.r(x-8,y+9,17,30,s);a.e(x,y-1,8,8,h);a.e(x,y+2,6,6,SK);a.r(x-6,y-6,13,4,h);a.p(x-3,y+1,O);a.p(x+3,y+1,O);a.r(x-2,y+4,5,2,'#8a2a26');a.l(x-8,y+11,x-13,y+1-(i%2)*4,s,3);a.e(x-12,y-(i%2)*4,2,2,SK)});
  a.r(2,48,186,5,'#fff');a.r(2,53,186,9,'#f1f1ee');for(let x=2;x<188;x+=12)a.r(x,53,6,9,'#c8262f');
  a.r(12,62,5,14,'#94582a');a.r(172,62,5,14,'#94582a');
  for(let i=0;i<8;i++){const x=16+i*22;a.e(x,47,7,2,'#c9d3d8')}
});
{const x=table.getContext('2d');dish.forEach((d,i)=>x.drawImage(d,0,0,24,24,7+i*22,29,18,18))}
return{dish,run,jump,hurt,idle,binder,clock,mail,gull,umbrella,houses,table};
})();
