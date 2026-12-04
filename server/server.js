const express=require('express'),http=require('http'),path=require('path'),crypto=require('crypto');
const {Server}=require('socket.io');const MAP=require('../client/js/map.js');
const app=express();app.use(express.static(path.join(__dirname,'../client')));app.get('/health',(q,r)=>r.send('ok'));
const srv=http.createServer(app);
const io=new Server(srv,{cors:{origin:process.env.ALLOWED_ORIGINS&&process.env.ALLOWED_ORIGINS!='*'?process.env.ALLOWED_ORIGINS.split(','):'*'}});
const rooms={},rnd=n=>Math.floor(Math.random()*n),shuf=a=>[...a].sort(()=>Math.random()-.5);
const R=14,SPEED=185,KILL_R=75,USE_R=85,REP_R=100;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const newCode=()=>{let c;do{c=Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[rnd(23)]).join('')}while(rooms[c]);return c};
const ci=(v,m)=>Math.max(0,Math.min(m-1,parseInt(v)||0));
const cleanLook=l=>{l=l||{};return{color:ci(l.color,10),jersey:ci(l.jersey,6),hat:ci(l.hat,6),acc:ci(l.acc,5),held:ci(l.held,3),face:ci(l.face,4)}};
const cleanName=n=>String(n||'').replace(/[<>&"'`]/g,'').trim().slice(0,14)||'Anónimo';
function mkPlayer(r,d){const id=crypto.randomBytes(3).toString('hex');
 const p={id,token:crypto.randomUUID(),name:cleanName(d.name),look:cleanLook(d.look),connected:true,alive:true,x:MAP.SPAWN.x,y:MAP.SPAWN.y,dx:0,dy:0,role:null,tasks:[],done:{},opened:{},meet:1,killAt:0,dc:0};
 r.players[id]=p;return p}
const ov=(x,y,o)=>x+R>o.x&&x-R<o.x+o.w&&y+R>o.y&&y-R<o.y+o.h;
function hit(r,x,y,ox,oy){const L=r.lockUntil?MAP.OBS.concat([MAP.LOCK]):MAP.OBS;return L.some(o=>ov(x,y,o)&&!ov(ox,oy,o))}
function emit(r){for(const p of Object.values(r.players))if(p.connected&&p.sock)p.sock.emit('s',view(r,p))}
function view(r,p){const end=r.phase=='end',ghost=!p.alive||end,imp=p.role=='imp';
 const me={id:p.id,role:p.role,alive:p.alive,meet:p.meet,tasks:p.tasks.map(id=>({id,done:!!p.done[id]})),
  killIn:Math.max(0,Math.ceil((p.killAt-Date.now())/1000)),sabIn:Math.max(0,Math.ceil(((r.sabAt||0)-Date.now())/1000)),
  team:imp?Object.values(r.players).filter(q=>q.role=='imp').map(q=>q.id):[]};
 const m=r.m&&{stage:r.m.stage,left:Math.max(0,Math.ceil((r.m.until-Date.now())/1000)),caller:r.m.caller,body:r.m.body,
  voted:Object.keys(r.m.votes),mine:r.m.votes[p.id]||null,result:r.m.result||null};
 return{phase:r.phase,code:r.code,host:r.host,settings:r.settings,me,m,winner:r.winner,
  prog:r.total?r.done/r.total:0,blackout:!!r.blackout,lock:!!r.lockUntil,distract:Date.now()<(r.distractUntil||0)?r.distractPos:null,
  bodies:r.bodies,
  players:Object.values(r.players).map(q=>{const o={id:q.id,name:q.name,look:q.look,connected:q.connected,alive:q.alive};
   if(q.alive||ghost){o.x=Math.round(q.x);o.y=Math.round(q.y)}if(end)o.role=q.role;return o})}}
function startGame(r){for(const id in r.players)if(!r.players[id].connected)delete r.players[id];
 const ps=shuf(Object.values(r.players)),n=ps.length,ni=n>=11?r.settings.imp:n>=7?Math.min(2,r.settings.imp):1,pool=MAP.ST.filter(t=>!t.sab).map(t=>t.id);
 r.done=0;r.total=0;
 ps.forEach((p,i)=>{p.role=i<ni?'imp':'crew';p.alive=true;p.done={};p.opened={};p.meet=1;p.killAt=Date.now()+r.settings.kcd*1000;
  p.tasks=shuf(pool).slice(0,4);if(p.role=='crew')r.total+=4;
  const a=i/n*6.283;p.x=MAP.SPAWN.x+Math.cos(a)*80;p.y=MAP.SPAWN.y+Math.sin(a)*80;p.dx=p.dy=0});
 Object.assign(r,{phase:'play',bodies:[],blackout:false,lockUntil:0,sabAt:Date.now()+20000,m:null,winner:null,distractUntil:0})}
function check(r){if(r.phase=='lobby'||r.phase=='end')return false;
 const L=Object.values(r.players).filter(p=>p.alive),im=L.filter(p=>p.role=='imp').length,cr=L.length-im;let w=null;
 if(im==0)w='crew';else if(im>=cr)w='imp';else if(r.done>=r.total)w='crew';
 if(w){r.phase='end';r.winner=w;r.m=null}return!!w}
function meet(r,caller,body){r.phase='meeting';r.bodies=[];r.m={stage:'vote',until:Date.now()+50000,at:Date.now(),votes:{},caller:caller.id,body};
 for(const p of Object.values(r.players))p.dx=p.dy=0;emit(r)}
function tally(r){const m=r.m,al=Object.values(r.players).filter(p=>p.alive),cnt={};let skip=0;
 for(const p of al){const v=m.votes[p.id];if(v&&v!='skip'&&r.players[v]&&r.players[v].alive)cnt[v]=(cnt[v]||0)+1;else skip++}
 const e=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);let ej=null;
 if(e.length&&(e.length==1||e[0][1]>e[1][1])&&e[0][1]>skip)ej=e[0][0];
 if(ej)r.players[ej].alive=false;
 m.result={ejected:ej,wasImp:ej?r.players[ej].role=='imp':false,tally:cnt,skip};m.stage='result';m.until=Date.now()+7000}
function tickRoom(r,now){let ch=false;
 if(!r.players[r.host]||!r.players[r.host].connected){const n=Object.values(r.players).find(q=>q.connected);if(n&&n.id!=r.host){r.host=n.id;ch=true}}
 if(r.phase=='play'){const dt=.033;
  for(const p of Object.values(r.players))if(p.connected&&(p.dx||p.dy)){const sp=SPEED*r.settings.speed*dt;
   let nx=Math.max(20,Math.min(MAP.W-20,p.x+p.dx*sp)),ny=Math.max(20,Math.min(MAP.H-20,p.y+p.dy*sp));
   if(!p.alive){p.x=nx;p.y=ny}else{if(!hit(r,nx,p.y,p.x,p.y))p.x=nx;if(!hit(r,p.x,ny,p.x,p.y))p.y=ny}}
  for(const p of Object.values(r.players))if(p.connected&&now>(p.tpAt||0))for(const s of MAP.STAIRS)if(p.x>s.x&&p.x<s.x+s.w&&p.y>s.y&&p.y<s.y+s.h){p.x=s.lx;p.y=s.ly;p.tpAt=now+1200;break}
  if(r.lockUntil&&now>r.lockUntil){r.lockUntil=0;ch=true}}
 if(r.phase=='meeting'){const m=r.m;
  if(m.stage=='vote'){const al=Object.values(r.players).filter(p=>p.alive&&p.connected);
   if(al.every(p=>m.votes[p.id])&&m.until-now>3000&&now-m.at>12000)m.until=now+3000;
   if(now>m.until){tally(r);ch=true}}
  else if(now>m.until){r.phase='play';r.m=null;r.lockUntil=0;
   const L=Object.values(r.players).filter(p=>p.alive);L.forEach((p,i)=>{const a=i/L.length*6.283;p.x=MAP.SPAWN.x+Math.cos(a)*80;p.y=MAP.SPAWN.y+Math.sin(a)*80;p.killAt=Math.max(p.killAt,now+10000)});
   check(r);ch=true}}
 for(const p of Object.values(r.players))if(!p.connected){const g=now-p.dc;
  if(r.phase=='lobby'&&g>15000){delete r.players[p.id];ch=true}
  else if(r.phase!='lobby'&&r.phase!='end'&&g>60000&&p.alive){p.alive=false;check(r);ch=true}}
 if(!Object.values(r.players).some(p=>p.connected)){r.empty=r.empty||now;if(now-r.empty>300000)delete rooms[r.code]}else r.empty=0;
 if(ch)emit(r)}
let tk=0;setInterval(()=>{tk++;const now=Date.now();for(const c in rooms){tickRoom(rooms[c],now);if(rooms[c]&&tk%2==0&&rooms[c].phase!='lobby'&&rooms[c].phase!='end')emit(rooms[c])}},33);
io.on('connection',s=>{
 const ctx=()=>{const r=rooms[s.data.code];const p=r&&r.players[s.data.pid];return p?{r,p}:null};
 const bind=(r,p)=>{s.data={code:r.code,pid:p.id};p.sock=s;p.connected=true;s.join(r.code)};
 const ok=(r,p)=>({ok:true,code:r.code,token:p.token,pid:p.id});
 s.on('create',(d,cb)=>{const code=newCode(),r=rooms[code]={code,players:{},host:null,phase:'lobby',settings:{imp:1,kcd:30,speed:1},bodies:[],m:null,done:0,total:0};
  const p=mkPlayer(r,d||{});r.host=p.id;bind(r,p);cb(ok(r,p));emit(r)});
 s.on('join',(d,cb)=>{const r=rooms[String((d||{}).code||'').toUpperCase().trim()];
  if(!r)return cb({ok:false,err:'noroom'});if(r.phase!='lobby')return cb({ok:false,err:'started'});
  if(Object.keys(r.players).length>=15)return cb({ok:false,err:'full'});
  const p=mkPlayer(r,d);bind(r,p);cb(ok(r,p));emit(r)});
 s.on('rejoin',(d,cb)=>{const r=rooms[String((d||{}).code||'')];const p=r&&Object.values(r.players).find(q=>q.token===d.token);
  if(!p)return cb({ok:false,err:'noroom'});bind(r,p);cb(ok(r,p));emit(r)});
 s.on('look',l=>{const c=ctx();if(c&&c.r.phase=='lobby'){c.p.look=cleanLook(l);emit(c.r)}});
 s.on('settings',d=>{const c=ctx();if(!c||c.r.host!=c.p.id||c.r.phase!='lobby')return;d=d||{};
  c.r.settings={imp:[2,3].includes(+d.imp)?+d.imp:1,kcd:Math.max(10,Math.min(60,parseInt(d.kcd)||30)),speed:[.85,1,1.2].includes(+d.speed)?+d.speed:1};emit(c.r)});
 s.on('start',()=>{const c=ctx();if(!c||c.r.host!=c.p.id||c.r.phase!='lobby')return;
  if(Object.values(c.r.players).filter(q=>q.connected).length<4)return s.emit('err','min');startGame(c.r);emit(c.r)});
 s.on('input',d=>{const c=ctx();if(!c||!d)return;let x=+d.dx||0,y=+d.dy||0;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}c.p.dx=x;c.p.dy=y});
 const near=(p,t,r)=>dist(p,t)<=r;
 s.on('taskopen',id=>{const c=ctx();if(!c||c.r.phase!='play')return;const st=MAP.ST.find(t=>t.id==id);
  if(st&&near(c.p,st,USE_R))c.p.opened[id]=Date.now()});
 s.on('taskdone',id=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='play'||p.role!='crew')return;
  const st=MAP.ST.find(t=>t.id==id);if(!st||!near(p,st,USE_R+20)||!p.opened[id]||Date.now()-p.opened[id]<1500)return;delete p.opened[id];
  if(st.sab){if(r.blackout){r.blackout=false;emit(r)}return}
  if(!p.tasks.includes(id)||p.done[id])return;p.done[id]=1;r.done++;check(r);emit(r)});
 s.on('kill',()=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='play'||!p.alive||p.role!='imp'||Date.now()<p.killAt)return;
  const v=Object.values(r.players).filter(q=>q.alive&&q.role!='imp'&&near(p,q,KILL_R)).sort((a,b)=>dist(p,a)-dist(p,b))[0];if(!v)return;
  v.alive=false;r.bodies.push({id:v.id,x:v.x,y:v.y,look:v.look,name:v.name});p.x=v.x;p.y=v.y;p.killAt=Date.now()+r.settings.kcd*1000;check(r);emit(r)});
 s.on('report',()=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='play'||!p.alive)return;const b=r.bodies.find(b=>near(p,b,REP_R));if(b)meet(r,p,b.id)});
 s.on('emergency',()=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='play'||!p.alive||p.meet<1||!near(p,MAP.BTN,USE_R))return;p.meet--;meet(r,p,null)});
 s.on('sabotage',t=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='play'||!p.alive||p.role!='imp'||Date.now()<r.sabAt)return;
  if(t=='blackout'&&!r.blackout)r.blackout=true;else if(t=='lock'&&!r.lockUntil)r.lockUntil=Date.now()+20000;
  else if(t=='distract'){r.distractUntil=Date.now()+10000;const z=MAP.ROOMS[rnd(MAP.ROOMS.length)];r.distractPos={x:z.x+z.w/2,y:z.y+z.h/2}}else return;
  r.sabAt=Date.now()+30000;emit(r)});
 s.on('vote',t=>{const c=ctx();if(!c)return;const{r,p}=c;if(r.phase!='meeting'||r.m.stage!='vote'||!p.alive||r.m.votes[p.id])return;
  if(t!='skip'&&!(r.players[t]&&r.players[t].alive))return;r.m.votes[p.id]=t;emit(r)});
 s.on('chat',t=>{const c=ctx();if(!c||c.r.phase!='meeting'||c.r.m.stage!='vote')return;t=String(t||'').slice(0,120).replace(/[<>]/g,'');if(!t)return;
  for(const q of Object.values(c.r.players))if(q.connected&&q.alive==c.p.alive)q.sock.emit('chat',{name:c.p.name,text:t,dead:!c.p.alive})});
 s.on('again',()=>{const c=ctx();if(!c||c.r.host!=c.p.id||c.r.phase!='end')return;const r=c.r;r.phase='lobby';r.winner=null;r.bodies=[];
  for(const p of Object.values(r.players)){p.role=null;p.alive=true;p.tasks=[];p.done={};p.dx=p.dy=0}emit(r)});
 s.on('leave',()=>{const c=ctx();if(!c)return;const{r,p}=c;s.leave(r.code);delete r.players[p.id];s.data={};
  if(r.phase!='lobby'&&r.phase!='end')check(r);emit(r)});
 s.on('disconnect',()=>{const c=ctx();if(c&&c.p.sock===s){c.p.connected=false;c.p.dc=Date.now();emit(c.r)}});
});
srv.listen(process.env.PORT||3000,()=>console.log('Sakura Mystery en puerto',process.env.PORT||3000));
