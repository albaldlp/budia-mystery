// Dibujo de personajes, mapa y pétalos (todo generado por código: sin recursos externos)
const COL=['#f7a8b8','#c8102e','#fff1dc','#4a3a40','#e9c46a','#9fd8cb','#b7a6e8','#8ecae6','#f4a261','#c9a27a'];
const KIM=['#f4a6b8','#c8102e','#f8f1e4','#2b2b2b','#d9b38c','#e9c46a'];
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function drawChar(c,x,y,L,s=1,o={}){
 c.save();c.translate(x,y);c.scale(s,s);if(o.dead){c.rotate(1.3);}if(o.ghost)c.globalAlpha=.5;
 c.fillStyle='rgba(60,30,40,.18)';c.beginPath();c.ellipse(0,17,16,5,0,0,7);c.fill();
 const col=COL[L.color];
 if(L.umb){c.save();c.translate(17,-16);c.rotate(.5);c.strokeStyle='#8b5a3c';c.lineWidth=2;c.beginPath();c.moveTo(0,-4);c.lineTo(0,26);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(0,-2,17,Math.PI,0);c.fill();c.strokeStyle='#fff8ee';c.lineWidth=1.2;
  for(const a of[-.9,-.3,.3,.9]){c.beginPath();c.moveTo(0,-2);c.lineTo(Math.sin(a)*17,-2-Math.cos(a)*17);c.stroke()}
  c.fillStyle='#d4a24c';c.beginPath();c.arc(0,-19,2,0,7);c.fill();c.restore()}
 c.fillStyle=col;if(!o.ghost){rr(c,-11,8,9,11,4);c.fill();rr(c,2,8,9,11,4);c.fill()}
 rr(c,-15,-18,30,34,13);c.fill();c.strokeStyle='rgba(60,30,40,.35)';c.lineWidth=1.5;c.stroke();
 // kimono
 c.save();rr(c,-15,-18,30,34,13);c.clip();c.fillStyle=KIM[L.kimono];c.beginPath();c.moveTo(-15,-2);c.lineTo(0,6);c.lineTo(15,-2);c.lineTo(15,20);c.lineTo(-15,20);c.fill();
 c.fillStyle='#fff8ee';c.beginPath();c.moveTo(-6,-3);c.lineTo(0,7);c.lineTo(6,-3);c.lineTo(3,-3);c.lineTo(0,2);c.lineTo(-3,-3);c.fill();
 c.fillStyle='#d4a24c';c.fillRect(-15,4,30,5);c.fillStyle='#c8102e';c.fillRect(-2,4,4,5);
 c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<4;i++){c.beginPath();c.arc(-9+i*6,13+(i%2)*3,1.4,0,7);c.fill()}c.restore();
 // cara
 c.fillStyle='rgba(255,248,238,.95)';rr(c,-11,-14,22,12,6);c.fill();
 c.strokeStyle='#2a2024';c.fillStyle='#2a2024';c.lineWidth=1.8;c.lineCap='round';
 const f=o.dead?4:L.face,eye=(ex,t)=>{c.beginPath();if(t=='a'){c.arc(ex,-7,2.6,Math.PI,0)}else if(t=='l'){c.moveTo(ex-2.6,-8);c.lineTo(ex+2.6,-8)}else if(t=='d'){c.arc(ex,-8,1.8,0,7);c.fill();return}else if(t=='o'){c.arc(ex,-8,2.2,0,7)}else{c.moveTo(ex-2,-10);c.lineTo(ex+2,-6);c.moveTo(ex+2,-10);c.lineTo(ex-2,-6)}c.stroke()};
 if(f==0){eye(-5,'a');eye(5,'a')}else if(f==1){eye(-5,'l');eye(5,'l')}else if(f==2){eye(-5,'a');eye(5,'d')}else if(f==3){eye(-5,'o');eye(5,'o')}else{eye(-5,'x');eye(5,'x')}
 c.fillStyle='rgba(247,120,150,.55)';c.beginPath();c.arc(-8.5,-4,2.2,0,7);c.arc(8.5,-4,2.2,0,7);c.fill();
 if(L.mask){c.save();c.translate(10,-17);c.rotate(.35);c.fillStyle='#fff8ee';c.strokeStyle='#c8102e';c.lineWidth=1.2;
  c.beginPath();c.moveTo(-7,-6);c.lineTo(-4,-13);c.lineTo(0,-7);c.lineTo(4,-13);c.lineTo(7,-6);c.quadraticCurveTo(7,6,0,9);c.quadraticCurveTo(-7,6,-7,-6);c.fill();c.stroke();
  c.strokeStyle='#c8102e';c.beginPath();c.moveTo(-4,-1);c.lineTo(-1,1);c.moveTo(4,-1);c.lineTo(1,1);c.stroke();c.fillStyle='#2a2024';c.beginPath();c.arc(0,5,1.3,0,7);c.fill();c.restore()}
 if(L.hat==1){c.fillStyle='#e8c98f';c.strokeStyle='#a9824d';c.lineWidth=1.2;c.beginPath();c.moveTo(-23,-14);c.lineTo(0,-34);c.lineTo(23,-14);c.quadraticCurveTo(0,-10,-23,-14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-14,-20);c.lineTo(14,-20);c.stroke()}
 if(L.hat==2){c.fillStyle='#2a2024';c.beginPath();c.moveTo(-11,-17);c.lineTo(-7,-33);c.lineTo(6,-33);c.lineTo(13,-17);c.fill();c.fillStyle='#d4a24c';c.fillRect(-10,-21,22,3)}
 if(L.hat==3){c.strokeStyle='#d4a24c';c.lineWidth=2;c.beginPath();c.moveTo(-3,-16);c.lineTo(-8,-27);c.stroke();flower(c,-8,-28,6,'#f7a8b8')}
 if(L.acc==1){c.fillStyle='#c8102e';c.beginPath();c.moveTo(-9,-19);c.lineTo(-19,-25);c.lineTo(-18,-14);c.lineTo(-9,-19);c.lineTo(0,-24);c.lineTo(0,-14);c.fill();c.beginPath();c.arc(-9,-19,2.5,0,7);c.fill()}
 if(L.acc==2)flower(c,-13,-14,5,'#fff1dc');
 if(L.acc==3){c.fillStyle='#d4a24c';c.beginPath();c.arc(0,-1,3.2,0,7);c.fill();c.strokeStyle='#a9824d';c.lineWidth=1;c.stroke()}
 c.restore();
 if(o.name){c.save();c.font='700 12px "Zen Maru Gothic",sans-serif';c.textAlign='center';c.lineWidth=3.5;c.strokeStyle='rgba(255,248,238,.95)';c.strokeText(o.name,x,y-(L.hat?42:30)*s);c.fillStyle=o.nameCol||'#4a2c36';c.fillText(o.name,x,y-(L.hat?42:30)*s);c.restore()}}
function flower(c,x,y,r,col){c.fillStyle=col;c.strokeStyle='rgba(200,80,110,.6)';c.lineWidth=.8;for(let i=0;i<5;i++){const a=i*1.2566;c.beginPath();c.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.55,0,7);c.fill();c.stroke()}c.fillStyle='#d4a24c';c.beginPath();c.arc(x,y,r*.3,0,7);c.fill()}
// ---- Mapa prerenderizado ----
function buildMap(){
 const cv=document.createElement('canvas');cv.width=MAP.W;cv.height=MAP.H;const c=cv.getContext('2d');
 c.fillStyle='#f3e2d2';c.fillRect(0,0,MAP.W,MAP.H);
 c.fillStyle='rgba(232,180,188,.25)';for(let i=0;i<260;i++){c.beginPath();c.arc(Math.random()*MAP.W,Math.random()*MAP.H,2+Math.random()*3,0,7);c.fill()}
 c.fillStyle='#e8d3bd';c.fillRect(620,0,560,MAP.H);c.fillRect(0,540,MAP.W,120);// caminos
 const bg={templo:'#e6d5c3',cerezos:'#f8dfe4',te:'#dcb98f',mercado:'#ecd3b0',puente:'#bfe0dc',entreno:'#e9dcc0',zen:'#f4ecde'};
 for(const z of MAP.Z){c.fillStyle=bg[z.id];rr(c,z.x,z.y,z.w,z.h,28);c.fill();c.strokeStyle='#d4a24c';c.lineWidth=4;c.stroke();
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;rr(c,z.x+8,z.y+8,z.w-16,z.h-16,22);c.stroke()}
 const P=id=>MAP.PROPS[MAP.Z.filter(z=>z.id!='puente').findIndex(z=>z.id==id)],Z=id=>MAP.Z.find(z=>z.id==id);
 // templo
 let p=P('templo'),z=Z('templo');c.fillStyle='#c8102e';c.fillRect(p.x+8,p.y+10,74,50);c.fillStyle='#3a2a30';c.beginPath();c.moveTo(p.x-22,p.y+14);c.quadraticCurveTo(p.x+45,p.y-28,p.x+112,p.y+14);c.lineTo(p.x+100,p.y+22);c.lineTo(p.x-10,p.y+22);c.fill();
 c.fillStyle='#d4a24c';c.fillRect(p.x+36,p.y+28,18,32);for(const tx of[z.x+70,z.x+z.w-70]){c.fillStyle='#c8102e';c.fillRect(tx-22,z.y+210,6,50);c.fillRect(tx+16,z.y+210,6,50);c.fillRect(tx-30,z.y+208,68,8);c.fillStyle='#2a2024';c.fillRect(tx-34,z.y+200,76,8)}
 // cerezos
 p=P('cerezos');z=Z('cerezos');c.fillStyle='#7a5238';c.fillRect(p.x+36,p.y+10,18,50);for(const[a,b,r]of[[45,5,48],[10,18,34],[80,18,34],[30,-18,30],[62,-14,32]]){c.fillStyle='rgba(247,168,184,.95)';c.beginPath();c.arc(p.x+a,p.y+b,r,0,7);c.fill()}
 for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(z.x+20+Math.random()*(z.w-40),z.y+20+Math.random()*(z.h-40),2.5,0,7);c.fill()}
 // casa de té
 p=P('te');z=Z('te');c.fillStyle='#8b5a3c';c.fillRect(p.x,p.y+10,90,50);c.fillStyle='#fff1dc';c.fillRect(p.x+10,p.y+22,70,38);c.fillStyle='#6a4630';c.beginPath();c.moveTo(p.x-14,p.y+14);c.lineTo(p.x+45,p.y-18);c.lineTo(p.x+104,p.y+14);c.fill();c.fillStyle='#c8102e';c.fillRect(p.x+30,p.y+22,30,12);
 c.fillStyle='#b88a5c';rr(c,z.x+60,z.y+230,70,30,8);c.fill();c.fillStyle='#fff1dc';c.beginPath();c.arc(z.x+80,z.y+240,6,0,7);c.arc(z.x+110,z.y+240,6,0,7);c.fill();
 // mercado
 p=P('mercado');z=Z('mercado');for(const[sx,sy]of[[p.x,p.y],[z.x+40,z.y+40],[z.x+330,z.y+40],[z.x+330,z.y+210]]){c.fillStyle='#8b5a3c';c.fillRect(sx+6,sy+26,78,34);for(let i=0;i<6;i++){c.fillStyle=i%2?'#fff8ee':'#c8102e';c.fillRect(sx+i*15,sy+6,15,22)}c.fillStyle='#f7a8b8';c.beginPath();c.arc(sx+25,sy+44,6,0,7);c.arc(sx+45,sy+44,6,0,7);c.fillStyle='#e9c46a';c.arc(sx+65,sy+44,6,0,7);c.fill()}
 // puente
 z=Z('puente');c.fillStyle='#9fd0cc';rr(c,z.x+10,z.y+10,z.w-20,z.h-20,40);c.fill();c.fillStyle='rgba(255,140,100,.8)';for(const[a,b]of[[90,50],[330,150],[200,160]]){c.beginPath();c.ellipse(z.x+a,z.y+b,10,5,.4,0,7);c.fill()}
 c.fillStyle='#b5834f';c.fillRect(z.x+150,z.y+10,150,z.h-20);c.strokeStyle='#7a5238';c.lineWidth=2;for(let i=0;i<9;i++){c.beginPath();c.moveTo(z.x+150,z.y+20+i*20);c.lineTo(z.x+300,z.y+20+i*20);c.stroke()}c.fillStyle='#c8102e';c.fillRect(z.x+144,z.y+10,8,z.h-20);c.fillRect(z.x+298,z.y+10,8,z.h-20);
 for(let i=0;i<7;i++){flower(c,z.x+30+i*60,z.y+z.h-12,5,'rgba(247,168,184,.9)')}
 // entreno
 p=P('entreno');z=Z('entreno');c.strokeStyle='rgba(169,130,77,.5)';c.lineWidth=3;c.beginPath();c.arc(z.x+z.w/2,z.y+z.h/2,120,0,7);c.stroke();c.fillStyle='#a9824d';c.fillRect(p.x+10,p.y,10,60);c.fillRect(p.x+70,p.y,10,60);c.fillStyle='#e8c98f';rr(c,p.x+20,p.y+8,50,20,10);c.fill();c.fillStyle='#c8102e';c.fillRect(p.x+20,p.y+16,50,5);
 // zen
 p=P('zen');z=Z('zen');c.strokeStyle='rgba(169,130,77,.35)';c.lineWidth=2;for(let r=50;r<150;r+=14){c.beginPath();c.arc(p.x+45,p.y+30,r,0,7);c.stroke()}
 c.fillStyle='#8a8a8a';c.beginPath();c.ellipse(p.x+45,p.y+34,44,28,0,0,7);c.fill();c.fillStyle='#a7a7a7';c.beginPath();c.ellipse(p.x+36,p.y+26,26,16,0,0,7);c.fill();c.fillStyle='#8a8a8a';c.beginPath();c.ellipse(z.x+80,z.y+240,16,10,0,0,7);c.fill();c.beginPath();c.ellipse(z.x+380,z.y+60,18,11,0,0,7);c.fill();
 // vallas
 for(const f of MAP.FENCES){c.fillStyle='#b5834f';c.fillRect(f.x,f.y+6,f.w,8);c.fillStyle='#8b5a3c';for(let x=f.x;x<f.x+f.w;x+=40)c.fillRect(x,f.y,8,f.h);c.fillStyle='#c8102e';for(let x=f.x;x<f.x+f.w;x+=40)c.fillRect(x,f.y-2,8,4)}
 // boton de reunión
 c.fillStyle='#c8102e';c.beginPath();c.arc(MAP.BTN.x,MAP.BTN.y,26,0,7);c.fill();c.strokeStyle='#d4a24c';c.lineWidth=4;c.stroke();c.fillStyle='#fff8ee';c.font='700 22px serif';c.textAlign='center';c.fillText('鐘',MAP.BTN.x,MAP.BTN.y+8);
 c.fillStyle='rgba(74,44,54,.55)';c.font='700 18px "Shippori Mincho",serif';
 const NM={templo:'Templo 神社',cerezos:'Jardín de cerezos 桜',te:'Casa de té 茶',mercado:'Mercado 市場',puente:'Puente 橋',entreno:'Entrenamiento 道場',zen:'Jardín zen 禅'};
 for(const z of MAP.Z)c.fillText(NM[z.id],z.x+z.w/2,z.y+28);
 return cv}
// ---- Pétalos ----
function petals(cv,n=40){const c=cv.getContext('2d');let P=[];const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
 for(let i=0;i<n;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:4+Math.random()*7,v:.4+Math.random()*.9,w:Math.random()*6,a:Math.random()*6});
 (function f(){c.clearRect(0,0,cv.width,cv.height);for(const p of P){p.y+=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.8+.3;p.a+=.02;if(p.y>cv.height+10){p.y=-10;p.x=Math.random()*cv.width}
  c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle='rgba(247,168,184,.75)';c.beginPath();c.ellipse(0,0,p.r,p.r*.6,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-p.r*.2,-1,p.r*.4,p.r*.2,0,0,7);c.fill();c.restore()}requestAnimationFrame(f)})()}
