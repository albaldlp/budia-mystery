// Personajes, casa y hojas (todo dibujado por código)
const COL=['#f4a6a6','#e8736c','#fff1dc','#4d4a47','#f2c14e','#8fd18a','#9fd0e8','#b7a6e8','#f4a261','#c9a27a'];
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function drawChar(c,x,y,L,s=1,o={}){
 c.save();c.translate(x,y);c.scale(s,s);if(o.dead)c.rotate(1.3);if(o.ghost)c.globalAlpha=.5;
 c.fillStyle='rgba(40,50,30,.2)';c.beginPath();c.ellipse(0,17,16,5,0,0,7);c.fill();
 if(L.held==1){c.save();c.translate(20,2);c.lineCap='round';c.lineWidth=4;c.strokeStyle='#fff8ee';c.beginPath();c.moveTo(0,14);c.lineTo(0,-8);c.arc(4,-8,4,Math.PI,0);c.stroke();c.strokeStyle='#d64545';c.setLineDash([3,3]);c.stroke();c.restore()}
 if(L.held==2){c.fillStyle='#d64545';rr(c,14,2,16,14,3);c.fill();c.fillStyle='#e3b04b';c.fillRect(21,2,3,14);c.fillRect(14,8,16,3)}
 c.fillStyle=COL[L.color];if(!o.ghost){rr(c,-11,8,9,11,4);c.fill();rr(c,2,8,9,11,4);c.fill()}
 rr(c,-15,-18,30,34,13);c.fill();c.strokeStyle='rgba(50,40,30,.35)';c.lineWidth=1.5;c.stroke();
 c.save();rr(c,-15,-18,30,34,13);c.clip();
 if(L.jersey){const J=['','#d64545','#3f8f55','#fff8ee','#4a78b8','#e3b04b'][L.jersey];c.fillStyle=J;c.fillRect(-16,-4,32,24);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(-16,13,32,5);c.fillRect(-16,-5,32,3);
  if(L.jersey==1){c.fillStyle='#fff';for(const[a,b]of[[-8,3],[0,8],[8,3],[-4,12],[5,12]]){c.beginPath();c.arc(a,b,1.8,0,7);c.fill()}}
  if(L.jersey==2){c.fillStyle='#1f5c35';c.beginPath();c.moveTo(0,0);c.lineTo(-7,11);c.lineTo(7,11);c.fill();c.fillStyle='#e3b04b';c.beginPath();c.arc(0,-1,2,0,7);c.fill()}
  if(L.jersey==3){c.fillStyle='#d64545';for(let i=0;i<4;i++)c.fillRect(-16,-2+i*5.5,32,2.8)}
  if(L.jersey==4){c.fillStyle='#8b5a3c';c.beginPath();c.arc(0,7,5,0,7);c.fill();c.fillStyle='#d64545';c.beginPath();c.arc(0,9,1.8,0,7);c.fill();c.strokeStyle='#8b5a3c';c.lineWidth=1.3;c.beginPath();c.moveTo(-3,3);c.lineTo(-6,-1);c.moveTo(3,3);c.lineTo(6,-1);c.stroke()}
  if(L.jersey==5){c.fillStyle='#d64545';for(const[a,b]of[[-7,4],[7,4],[0,11]]){c.beginPath();c.moveTo(a,b-3);c.lineTo(a+3,b);c.lineTo(a,b+3);c.lineTo(a-3,b);c.fill()}}}
 c.restore();
 c.fillStyle='rgba(255,250,240,.95)';rr(c,-11,-14,22,12,6);c.fill();
 c.strokeStyle='#2a2420';c.fillStyle='#2a2420';c.lineWidth=1.8;c.lineCap='round';
 const f=o.dead?4:L.face,eye=(ex,k)=>{c.beginPath();if(k=='a')c.arc(ex,-7,2.6,Math.PI,0);else if(k=='l'){c.moveTo(ex-2.6,-8);c.lineTo(ex+2.6,-8)}else if(k=='d'){c.arc(ex,-8,1.8,0,7);c.fill();return}else if(k=='o')c.arc(ex,-8,2.2,0,7);else{c.moveTo(ex-2,-10);c.lineTo(ex+2,-6);c.moveTo(ex+2,-10);c.lineTo(ex-2,-6)}c.stroke()};
 if(f==0){eye(-5,'a');eye(5,'a')}else if(f==1){eye(-5,'l');eye(5,'l')}else if(f==2){eye(-5,'a');eye(5,'d')}else if(f==3){eye(-5,'o');eye(5,'o')}else{eye(-5,'x');eye(5,'x')}
 c.fillStyle='rgba(240,120,110,.5)';c.beginPath();c.arc(-8.5,-4,2.2,0,7);c.arc(8.5,-4,2.2,0,7);c.fill();
 const A=L.acc;
 if(A==1){c.fillStyle='#d64545';rr(c,-16,-2,32,6,3);c.fill();c.fillStyle='#fff8ee';for(const a of[-10,-2,6])c.fillRect(a,-2,3,6);c.fillStyle='#d64545';rr(c,6,2,8,14,3);c.fill();c.fillStyle='#fff8ee';c.fillRect(6,8,8,3)}
 if(A==2){c.fillStyle='#d64545';c.beginPath();c.moveTo(-9,-19);c.lineTo(-19,-25);c.lineTo(-18,-14);c.lineTo(-9,-19);c.lineTo(0,-24);c.lineTo(0,-14);c.fill();c.beginPath();c.arc(-9,-19,2.5,0,7);c.fill()}
 if(A==3){c.fillStyle='#e3b04b';c.beginPath();c.arc(0,-1,3.4,0,7);c.fill();c.strokeStyle='#a9824d';c.lineWidth=1;c.stroke()}
 if(A==4){c.strokeStyle='#4d3b2a';c.lineWidth=1.6;c.beginPath();c.arc(-5,-8,4.2,0,7);c.moveTo(-0.8,-8);c.lineTo(0.8,-8);c.moveTo(9.2,-8);c.arc(5,-8,4.2,0,7);c.stroke()}
 const h=L.hat;
 if(h==1){c.fillStyle='#d64545';c.beginPath();c.moveTo(-14,-14);c.quadraticCurveTo(-12,-36,10,-30);c.lineTo(14,-14);c.closePath();c.fill();c.fillStyle='#fff8ee';rr(c,-16,-19,32,7,3.5);c.fill();c.beginPath();c.arc(11,-30,4.5,0,7);c.fill()}
 if(h==2){c.strokeStyle='#8b5a3c';c.lineWidth=3;c.beginPath();c.arc(0,-8,14,Math.PI*1.1,Math.PI*1.9);c.stroke();for(const sx of[-1,1]){c.beginPath();c.moveTo(sx*9,-19);c.lineTo(sx*13,-33);c.moveTo(sx*11,-26);c.lineTo(sx*18,-29);c.stroke()}}
 if(h==3){c.strokeStyle='#e3b04b';c.lineWidth=3;c.beginPath();c.arc(0,-8,14,Math.PI*1.05,Math.PI*1.95);c.stroke();c.lineWidth=1.5;c.beginPath();c.moveTo(-8,-21);c.lineTo(-8,-25);c.moveTo(8,-21);c.lineTo(8,-25);c.stroke();c.fillStyle='#2a2420';rr(c,-16,-40,32,15,4);c.fill();c.fillStyle='#e3b04b';c.font='800 10px Nunito,sans-serif';c.textAlign='center';c.fillText('2027',0,-29);c.fillText('✦',-20,-33);c.fillText('✦',20,-33)}
 if(h==4){c.strokeStyle='#3f8f55';c.lineWidth=5;c.beginPath();c.arc(0,-16,12,Math.PI*1.1,Math.PI*1.9);c.stroke();c.fillStyle='#d64545';for(const a of[-8,0,8]){c.beginPath();c.arc(a,-26+Math.abs(a)/3,2.2,0,7);c.fill()}}
 if(h==5){c.fillStyle='#4a78b8';c.beginPath();c.arc(0,-14,15,Math.PI,0);c.fill();c.fillStyle='#fff8ee';rr(c,-16,-17,32,6,3);c.fill();c.beginPath();c.arc(0,-30,4,0,7);c.fill()}
 c.restore();
 if(o.name){c.save();c.font='800 12px Nunito,sans-serif';c.textAlign='center';c.lineWidth=3.5;c.strokeStyle='rgba(255,250,240,.95)';const ny=y-(L.hat?44:30)*s;c.strokeText(o.name,x,ny);c.fillStyle=o.nameCol||'#3b3a33';c.fillText(o.name,x,ny);c.restore()}}
// ---- Casa prerenderizada (un canvas por planta) ----
function buildMap(){
 const RC={g:'#a8d98c',k:'#f3e6c8',t:'#cfe6e8',w:'#e6c79a',c:'#f2dcd2',a:'#d6b88c'};
 return MAP.FL.map(f=>{const cv=document.createElement('canvas');cv.width=f.w;cv.height=f.h;const c=cv.getContext('2d');c.translate(-f.x,-f.y);
  const inF=r=>r.x>=f.x&&r.x<f.x+f.w&&r.y>=f.y&&r.y<f.y+f.h;
  c.fillStyle='#5f8a56';c.fillRect(f.x,f.y,f.w,f.h);
  for(const r of MAP.ROOMS.filter(inF)){c.fillStyle=RC[r.t];c.fillRect(r.x,r.y,r.w,r.h);c.save();c.beginPath();c.rect(r.x,r.y,r.w,r.h);c.clip();
   if(r.t=='w'||r.t=='a'){c.strokeStyle='rgba(120,80,40,.14)';c.lineWidth=2;for(let y=r.y;y<r.y+r.h;y+=30){c.beginPath();c.moveTo(r.x,y);c.lineTo(r.x+r.w,y);c.stroke()}}
   if(r.t=='t'||r.t=='k'){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;for(let x=r.x;x<r.x+r.w;x+=40){c.beginPath();c.moveTo(x,r.y);c.lineTo(x,r.y+r.h);c.stroke()}for(let y=r.y;y<r.y+r.h;y+=40){c.beginPath();c.moveTo(r.x,y);c.lineTo(r.x+r.w,y);c.stroke()}}
   if(r.t=='g'){for(let i=0;i<160;i++){c.fillStyle=i%7?'rgba(80,140,70,.35)':['#fff','#f6c177','#f4a6a6'][i%3];c.beginPath();c.arc(r.x+Math.random()*r.w,r.y+Math.random()*r.h,i%7?3:4,0,7);c.fill()}c.fillStyle='rgba(200,170,120,.6)';c.fillRect(300,0,120,1600)}
   if(r.t=='c'){c.fillStyle='rgba(214,69,69,.13)';rr(c,r.x+r.w/2-110,r.y+r.h/2-70,220,140,24);c.fill()}
   c.restore();c.fillStyle='rgba(59,47,40,.6)';c.font='800 15px Fredoka,sans-serif';c.textAlign='left';c.fillText(r.n,r.x+(r.id=='patio'?14:24),r.y+(r.id=='patio'?30:32))}
  c.fillStyle='rgba(255,255,255,.85)';c.font='800 22px Fredoka,sans-serif';
  for(const w of MAP.WALLS.filter(inF)){c.fillStyle='#8a6a4a';c.fillRect(w.x,w.y,w.w,w.h);c.fillStyle='#b98a5a';c.fillRect(w.x+2,w.y+2,Math.max(2,w.w-4),Math.max(2,w.h-4)>6?5:w.h-4)}
  c.textAlign='center';c.textBaseline='middle';
  for(const u of MAP.FURN.filter(inF)){c.fillStyle='rgba(185,138,90,.55)';rr(c,u.x,u.y,u.w,u.h,10);c.fill();c.strokeStyle='#8a6a4a';c.lineWidth=2;c.stroke();c.font=Math.min(u.w,u.h,56)*.8+'px serif';c.fillStyle='#000';c.fillText(u.e,u.x+u.w/2,u.y+u.h/2+2)}
  MAP.STAIRS.filter(inF).forEach((s,i)=>{c.fillStyle='#c9a27a';c.fillRect(s.x,s.y,s.w,s.h);c.strokeStyle='#8a6a4a';c.lineWidth=2;for(let y=s.y+8;y<s.y+s.h;y+=12){c.beginPath();c.moveTo(s.x,y);c.lineTo(s.x+s.w,y);c.stroke()}
   const up=MAP.STAIRS.indexOf(s)%2==0&&MAP.STAIRS.indexOf(s)!=3||MAP.STAIRS.indexOf(s)==2;c.font='26px serif';c.fillStyle='#000';c.fillText(MAP.STAIRS.indexOf(s)==0||MAP.STAIRS.indexOf(s)==2?'⬆️':'⬇️',s.x+s.w/2,s.y+s.h/2)});
  c.font='800 20px Fredoka,sans-serif';c.fillStyle='#d64545';c.beginPath();if(f.id=='pb'){c.arc(MAP.BTN.x,MAP.BTN.y,24,0,7);c.fill();c.strokeStyle='#e3b04b';c.lineWidth=4;c.stroke();c.font='24px serif';c.fillText('🔔',MAP.BTN.x,MAP.BTN.y+1)}
  return{f,cv}})}
// ---- Hojas cayendo ----
function petals(cv,n=36){const c=cv.getContext('2d'),CS=['rgba(143,209,138,.8)','rgba(246,193,119,.8)','rgba(214,120,69,.75)','rgba(255,255,255,.85)'];const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
 const P=Array.from({length:n},(_,i)=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:4+Math.random()*7,v:.4+Math.random()*.9,w:Math.random()*6,a:Math.random()*6,c:CS[i%4]}));
 (function f(){c.clearRect(0,0,cv.width,cv.height);for(const p of P){p.y+=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.8+.3;p.a+=.02;if(p.y>cv.height+10){p.y=-10;p.x=Math.random()*cv.width}
  c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.beginPath();c.ellipse(0,0,p.r,p.r*.55,0,0,7);c.fill();c.restore()}requestAnimationFrame(f)})()}
