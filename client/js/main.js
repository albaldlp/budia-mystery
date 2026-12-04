const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ---------- i18n ----------
const T={es:{play:'JUGAR',how:'CÓMO JUGAR',cust:'PERSONALIZAR PERSONAJE',back:'Volver',name:'Tu nombre',code:'Código de sala',create:'Crear sala privada',join:'Entrar con código',copy:'Copiar invitación',start:'Iniciar partida',leave:'Salir',imp:'Impostores',kcd:'Enfriamiento (s)',speed:'Velocidad',use:'USAR',kill:'ELIMINAR',report:'REPORTAR',sab:'SABOTAJE',s_black:'🌑 Apagón',s_lock:'🚧 Bloquear acceso',s_dist:'🔔 Distracción',close:'Cerrar',again:'Volver a jugar',
 howText:'<p><b>Tripulantes:</b> completa tus 4 tareas por el mapa (zonas con ✦ dorado) y descubre al impostor. Si la barra de progreso se llena, ganáis.</p><p><b>Impostor:</b> elimina en silencio, sabotea (apagón, bloqueo, distracción) y finge hacer tareas. Ganas si igualas en número a los tripulantes.</p><p><b>Reuniones:</b> reporta un cuerpo o pulsa la campana del puente. Debate, vota y expulsa a un sospechoso. Los fantasmas observan pero no hablan con los vivos.</p><p><b>Controles:</b> WASD/flechas · E usar · Q eliminar · R reportar. En móvil: joystick y botones.</p><p>Se necesitan 4 a 10 jugadores. Con 7 o más puede haber 2 impostores.</p>',
 noroom:'Esa sala no existe.',started:'La partida ya ha empezado.',full:'La sala está llena (máx. 10).',min:'Se necesitan al menos 4 jugadores.',noname:'Escribe un nombre.',nocode:'Escribe el código de 4 letras.',conn:'Conectado',disc:'Sin conexión… reconectando',
 host:'Anfitrión',off:'Reconectando…',wait:'Esperando al anfitrión…',need:'Faltan jugadores (mín. 4)',ready:'¡Listo para empezar!',copied:'¡Copiado!',
 crew:'Eres TRIPULANTE',impR:'Eres el IMPOSTOR',mate:'Compañero: ',rcrew:'Tripulante',rimp:'Impostor',roleC:'Tripulante',roleI:'Impostor',ghost:'👻 Fantasma',
 bodyF:'¡Cuerpo encontrado!',emerg:'Reunión de emergencia',by:'convocada por',skip:'Abstenerse',vote:'Votar',voted:'ya votó',dead:'eliminado/a',time:'Tiempo',chatPh:'Escribe…',
 ejectI:' era el impostor.',ejectC:' no era el impostor.',tie:'Nadie fue expulsado.',win:'¡VICTORIA!',lose:'DERROTA',wC:'Los tripulantes salvaron el santuario 🌸',wI:'Los impostores se salieron con la suya 🦊',waitHost:'El anfitrión decidirá cuándo volver a jugar.',
 blackout:'¡Apagón! Arregla los fusibles en el entrenamiento',lock:'Acceso bloqueado',dist:'¡Algo ocurre!',
 t_te:'Preparar té',t_casa:'Ordenar la casa',t_flores:'Recoger flores',t_ofrenda:'Ofrenda del templo',t_farol:'Encender farolillos',t_zen:'Ordenar el jardín zen',t_fix:'Reparar fusibles',h_ord:'Sigue el orden:',h_any:'Pulsa todos:',done:'¡Tarea completada!',fake:'(Fingiendo…)'},
en:{play:'PLAY',how:'HOW TO PLAY',cust:'CUSTOMIZE CHARACTER',back:'Back',name:'Your name',code:'Room code',create:'Create private room',join:'Join with code',copy:'Copy invite',start:'Start game',leave:'Leave',imp:'Impostors',kcd:'Cooldown (s)',speed:'Speed',use:'USE',kill:'KILL',report:'REPORT',sab:'SABOTAGE',s_black:'🌑 Blackout',s_lock:'🚧 Block access',s_dist:'🔔 Distraction',close:'Close',again:'Play again',
 howText:'<p><b>Crew:</b> finish your 4 tasks around the map (golden ✦ spots) and find the impostor. Fill the progress bar to win.</p><p><b>Impostor:</b> eliminate quietly, sabotage (blackout, block, distraction) and fake tasks. You win when you equal the crew.</p><p><b>Meetings:</b> report a body or ring the bell on the bridge. Discuss, vote and eject a suspect. Ghosts watch but cannot talk to the living.</p><p><b>Controls:</b> WASD/arrows · E use · Q kill · R report. On mobile: joystick and buttons.</p><p>4 to 10 players. With 7+ there can be 2 impostors.</p>',
 noroom:'That room does not exist.',started:'The game has already started.',full:'Room is full (max 10).',min:'At least 4 players are needed.',noname:'Enter a name.',nocode:'Enter the 4-letter code.',conn:'Connected',disc:'Offline… reconnecting',
 host:'Host',off:'Reconnecting…',wait:'Waiting for the host…',need:'More players needed (min 4)',ready:'Ready to start!',copied:'Copied!',
 crew:'You are CREW',impR:'You are the IMPOSTOR',mate:'Partner: ',rcrew:'Crew',rimp:'Impostor',roleC:'Crew',roleI:'Impostor',ghost:'👻 Ghost',
 bodyF:'Body found!',emerg:'Emergency meeting',by:'called by',skip:'Skip',vote:'Vote',voted:'voted',dead:'eliminated',time:'Time',chatPh:'Type…',
 ejectI:' was the impostor.',ejectC:' was not the impostor.',tie:'No one was ejected.',win:'VICTORY!',lose:'DEFEAT',wC:'The crew saved the shrine 🌸',wI:'The impostors got away with it 🦊',waitHost:'The host decides when to play again.',
 blackout:'Blackout! Fix the fuses at the dojo',lock:'Access blocked',dist:'Something is happening!',
 t_te:'Make tea',t_casa:'Tidy the house',t_flores:'Pick blossoms',t_ofrenda:'Temple offering',t_farol:'Light the lanterns',t_zen:'Arrange the zen garden',t_fix:'Fix the fuses',h_ord:'Follow the order:',h_any:'Tap them all:',done:'Task complete!',fake:'(Pretending…)'}};
let lang=localStorage.sm_lang||'es';const t=k=>T[lang][k]||k;
function applyLang(){document.documentElement.lang=lang;$('#lang').value=lang;$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('#howText').innerHTML=t('howText');$('#chatIn').placeholder=t('chatPh');
 $('#nameIn').placeholder='🌸';if(S)lastKey={}}
// ---------- estado ----------
const sock=io(window.SERVER_URL||undefined);let S=null,look=JSON.parse(localStorage.sm_look||'null')||{color:0,kimono:0,hat:0,mask:0,umb:0,acc:0,face:0},sess=JSON.parse(sessionStorage.sm_sess||'null'),back='home',lastKey={},prevPhase=null;
const toast=(m,ms=2600)=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms)};
function go(id){$$('.scr').forEach(s=>s.classList.toggle('on',s.id==id))}
petals($('#bg'));$('#nameIn').value=localStorage.sm_name||'';
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#lang').onchange=e=>{lang=e.target.value;localStorage.sm_lang=lang;applyLang()};
$('#bPlay').onclick=()=>go('join');$('#bHow').onclick=()=>go('how');$('#bCust').onclick=()=>{back='home';go('custom');drawPrev()};
$('#bLCust').onclick=()=>{back='lobby';go('custom');drawPrev()};$('#bCustBack').onclick=()=>go(back);
// ---------- personalización ----------
const OPT=[['color','Color',10],['kimono','Kimono',6],['hat','Sombrero',4],['mask','Kitsune',2],['umb','Paraguas',2],['acc','Accesorio',4],['face','Cara',4]];
const LBL={hat:['—','👒','🎩','🌸'],mask:['—','🦊'],umb:['—','☂️'],acc:['—','🎀','🌺','🔔'],face:['😊','😴','😉','😮']};
const NAMES={es:{color:'Color',kimono:'Kimono',hat:'Sombrero',mask:'Máscara',umb:'Paraguas',acc:'Accesorio',face:'Expresión'},en:{color:'Color',kimono:'Kimono',hat:'Hat',mask:'Kitsune',umb:'Umbrella',acc:'Accessory',face:'Face'}};
function buildOpts(){const box=$('#opts');box.innerHTML='';for(const[k,,n]of OPT){const r=document.createElement('div');r.className='orow';r.innerHTML=`<small>${NAMES[lang][k]}</small>`;
 for(let i=0;i<n;i++){const b=document.createElement('button');b.className='ob'+(look[k]==i?' sel':'');if(k=='color')b.style.background=COL[i];else if(k=='kimono')b.style.background=KIM[i];else b.textContent=LBL[k][i];
  b.onclick=()=>{look[k]=i;localStorage.sm_look=JSON.stringify(look);if(S&&S.phase=='lobby')sock.emit('look',look);buildOpts();drawPrev()};r.appendChild(b)}box.appendChild(r)}}
function drawPrev(){buildOpts();const c=$('#prev').getContext('2d');c.clearRect(0,0,220,240);drawChar(c,110,130,look,4)}
// ---------- red ----------
sock.on('connect',()=>{$('#conn').textContent='🟢 '+t('conn');if(sess)sock.emit('rejoin',sess,r=>{if(!r.ok){sess=null;sessionStorage.removeItem('sm_sess');S=null;go('join')}})});
sock.on('disconnect',()=>{$('#conn').textContent='🔴 '+t('disc');toast(t('disc'),4000)});
const enter=(r,nm)=>{if(!r.ok){$('#err').textContent=t(r.err);return}sess={code:r.code,token:r.token};sessionStorage.sm_sess=JSON.stringify(sess);localStorage.sm_name=nm;$('#err').textContent=''};
$('#bCreate').onclick=()=>{const n=$('#nameIn').value.trim();if(!n)return $('#err').textContent=t('noname');sock.emit('create',{name:n,look},r=>enter(r,n))};
$('#bJoin').onclick=()=>{const n=$('#nameIn').value.trim(),c=$('#codeIn').value.trim();if(!n)return $('#err').textContent=t('noname');if(c.length<4)return $('#err').textContent=t('nocode');sock.emit('join',{name:n,code:c,look},r=>enter(r,n))};
const leave=()=>{sock.emit('leave');sess=null;sessionStorage.removeItem('sm_sess');S=null;go('home')};
$('#bLeave').onclick=leave;$('#bEndLeave').onclick=leave;
sock.on('err',k=>toast(t(k)));
$('#bCopy').onclick=()=>{const u=location.origin+location.pathname+'?sala='+S.code;const tx=(lang=='es'?'¡Únete a mi sala de SAKURA MYSTERY! Código: ':'Join my SAKURA MYSTERY room! Code: ')+S.code+' '+u;
 (navigator.clipboard?navigator.clipboard.writeText(tx):Promise.reject()).then(()=>toast(t('copied')),()=>prompt('',tx))};
const q=new URLSearchParams(location.search).get('sala');if(q){$('#codeIn').value=q.toUpperCase();}
const ST={};
sock.on('s',s=>{S=s;onState()});
function onState(){const ph=S.phase;
 if(ph=='lobby'){if(prevPhase!=ph){go('lobby');$('#end').classList.remove('on');$('#meet').classList.remove('on')}renderLobby()}
 else{if(prevPhase=='lobby')reveal();if($('#game').className.indexOf('on')<0)go('game');hud();meetUI();endUI()}
 prevPhase=ph}
function renderLobby(){const k=JSON.stringify([S.players.map(p=>[p.id,p.name,p.look,p.connected]),S.host,S.settings]);if(lastKey.l==k)return;lastKey.l=k;
 $('#lcode').textContent=S.code;const host=S.host==S.me.id,box=$('#lplayers');box.innerHTML='';
 const n=S.players.length;$('#lcount').textContent=`${n}/10`;
 for(const p of S.players){const d=document.createElement('div');d.className='pl'+(p.connected?'':' off');const c=document.createElement('canvas');c.width=90;c.height=90;drawChar(c.getContext('2d'),45,52,p.look,2);
  d.appendChild(c);d.append((p.id==S.host?'👑 ':'')+p.name);const sm=document.createElement('small');sm.textContent=p.connected?(p.id==S.host?t('host'):'🟢'):t('off');d.appendChild(sm);box.appendChild(d)}
 $('#lset').style.display='flex';for(const[id,v]of[['sImp',S.settings.imp],['sKcd',S.settings.kcd],['sSpd',S.settings.speed]]){const e=$('#'+id);e.value=v;e.disabled=!host}
 $('#sImp').options[1].disabled=n<7;
 $('#bStart').style.display=host?'':'none';$('#bStart').disabled=n<4;$('#lmsg').textContent=host?(n<4?t('need'):t('ready')):t('wait')}
['sImp','sKcd','sSpd'].forEach(id=>$('#'+id).onchange=()=>sock.emit('settings',{imp:+$('#sImp').value,kcd:+$('#sKcd').value,speed:+$('#sSpd').value}));
$('#bStart').onclick=()=>sock.emit('start');
// ---------- partida ----------
const cv=$('#cv'),g=cv.getContext('2d');let mapCv=null,pos={},cam={x:925,y:600},keys={},joy={x:0,y:0},mini=null,lastIn='',lastSend=0;
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;keys[e.key.toLowerCase()]=1;const k=e.key.toLowerCase();if(k=='e'||k==' ')act('use');if(k=='q')act('kill');if(k=='r')act('rep')});
addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
const J=$('#joy');let jt=null;const jm=e=>{if(jt===null)return;const t=[...e.touches].find(x=>x.identifier==jt);if(!t)return;const r=J.getBoundingClientRect();let dx=(t.clientX-r.left-75)/50,dy=(t.clientY-r.top-75)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy={x:dx,y:dy};$('#knob').style.transform=`translate(${dx*40}px,${dy*40}px)`};
J.addEventListener('touchstart',e=>{jt=e.changedTouches[0].identifier;jm(e);e.preventDefault()},{passive:false});J.addEventListener('touchmove',e=>{jm(e);e.preventDefault()},{passive:false});
const je=()=>{jt=null;joy={x:0,y:0};$('#knob').style.transform=''};J.addEventListener('touchend',je);J.addEventListener('touchcancel',je);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const meP=()=>S&&S.players.find(p=>p.id==S.me.id);
function nearSt(){const m=pos[S.me.id];if(!m)return null;const me=S.me;return MAP.ST.find(s=>dist(m,s)<80&&(s.sab?(me.role=='crew'&&S.blackout):me.tasks.some(x=>x.id==s.id&&(!x.done||me.role=='imp'))))}
function act(a){if(!S||S.phase!='play'||mini)return;const me=S.me,m=pos[me.id];if(!m||!me.alive)return;
 if(a=='use'){const st=nearSt();if(st)openMini(st.id);else if(dist(m,MAP.BTN)<85&&me.meet>0)sock.emit('emergency')}
 if(a=='kill'&&me.role=='imp')sock.emit('kill');if(a=='rep')sock.emit('report')}
$('#bUse').onclick=()=>act('use');$('#bKill').onclick=()=>act('kill');$('#bRep').onclick=()=>act('rep');
$('#bSab').onclick=()=>$('#sabMenu').classList.toggle('on');$$('#sabMenu button').forEach(b=>b.onclick=()=>{sock.emit('sabotage',b.dataset.s);$('#sabMenu').classList.remove('on')});
// minijuegos
const MG={te:[['💧','🍃','🥄','🍵'],0],casa:[['🧺','🪑','🖼️','🪴'],0],ofrenda:[['🕯️','🍡','🎋','🙏'],0],zen:[['①','②','③','④','⑤'],0],flores:[['🌸','🌸','🌸','🌸','🌸'],1],farol:[['🏮','🏮','🏮'],1],fix:[['🔌','🔧','💡'],0]};
function openMini(id){sock.emit('taskopen',id);const[seq,any]=MG[id],t0=Date.now(),box=$('#miniB');let i=0;mini=id;$('#miniT').textContent=t('t_'+id);
 $('#miniH').textContent=any?t('h_any'):t('h_ord')+' '+seq.join(' ');box.innerHTML='';
 seq.map((s,k)=>[s,k]).sort(()=>Math.random()-.5).forEach(([s,k])=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{if(b.classList.contains('lit'))return;
  if(any||k==i){b.classList.add('lit');i++;beep(500+i*120,.12);if(i==seq.length){setTimeout(()=>{if(S.me.role=='crew')sock.emit('taskdone',id);toast(S.me.role=='crew'?t('done'):t('fake'));closeMini()},Math.max(300,1600-(Date.now()-t0)))}}
  else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),300);i=0;box.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'))}};box.appendChild(b)});
 $('#mini').classList.add('on')}
function closeMini(){mini=null;$('#mini').classList.remove('on')}$('#miniX').onclick=closeMini;
function reveal(){const me=S.me,e=$('#reveal'),mates=me.role=='imp'?S.players.filter(p=>me.team.includes(p.id)&&p.id!=me.id).map(p=>p.name):[];
 e.innerHTML=`<div>${me.role=='imp'?t('impR'):t('crew')}</div>`+(mates.length?`<div style="font-size:.4em">${t('mate')}${mates.join(', ')}</div>`:'');e.style.color=me.role=='imp'?'#ff7a8a':'#fff8ee';e.classList.add('on');beep(me.role=='imp'?120:660,.5);setTimeout(()=>e.classList.remove('on'),3600)}
function hud(){const me=S.me;$('#prog').style.width=(S.prog*100)+'%';const r=$('#role');r.textContent=!me.alive?t('ghost'):me.role=='imp'?t('roleI'):t('roleC');r.className=me.role=='imp'?'imp':'';
 $('#tasks').innerHTML=me.tasks.map(x=>`<div class="${x.done?'d':''}">✦ ${t('t_'+x.id)}</div>`).join('')+(S.blackout&&me.role=='crew'?`<div style="color:#c8102e">⚠ ${t('blackout')}</div>`:'');
 const alive=me.alive&&S.phase=='play';$('#bUse').classList.toggle('hide',!alive);$('#bRep').classList.toggle('hide',!alive);
 $('#bKill').classList.toggle('hide',!(alive&&me.role=='imp'));$('#bSab').classList.toggle('hide',!(alive&&me.role=='imp'));
 const m=pos[me.id];if(m){$('#bUse').disabled=!(nearSt()||(dist(m,MAP.BTN)<85&&me.meet>0));$('#bRep').disabled=!S.bodies.some(b=>dist(m,b)<100);
  $('#bKill').disabled=me.killIn>0||!S.players.some(p=>p.alive&&p.id!=me.id&&!me.team.includes(p.id)&&pos[p.id]&&dist(m,pos[p.id])<75);
  $('#bKill').textContent=me.killIn>0?`${t('kill')} ${me.killIn}`:t('kill');$('#bSab').disabled=me.sabIn>0;$('#bSab').textContent=me.sabIn>0?`${t('sab')} ${me.sabIn}`:t('sab')}
 if(S.blackout!==ST.b){if(S.blackout)toast(me.role=='crew'?t('blackout'):'🌑',3500);ST.b=S.blackout}if(S.lock!==ST.l){if(S.lock)toast(t('lock'));ST.l=S.lock}
 const dk=JSON.stringify(S.distract);if(dk!==ST.d&&S.distract){toast(t('dist'));}ST.d=dk}
// reuniones
const chat=$('#mchat');sock.on('chat',m=>{const d=document.createElement('div');d.textContent=(m.dead?'👻 ':'')+m.name+': '+m.text;chat.appendChild(d);chat.scrollTop=1e5});
function sendChat(){const v=$('#chatIn').value.trim();if(v){sock.emit('chat',v);$('#chatIn').value=''}}$('#chatBtn').onclick=sendChat;$('#chatIn').onkeydown=e=>{if(e.key=='Enter')sendChat()};
function meetUI(){const m=S.m,el=$('#meet');if(S.phase!='meeting'||!m){if(el.classList.contains('on')){el.classList.remove('on')}ST.m=null;return}
 if(!el.classList.contains('on')){el.classList.add('on');chat.innerHTML='';closeMini();beep(300,.4)}
 const me=S.me,by=S.players.find(p=>p.id==m.caller);$('#mtitle').textContent=(m.body?t('bodyF'):t('emerg'))+' · '+t('by')+' '+(by?by.name:'?');$('#mtimer').textContent=`${t('time')}: ${m.left}s`;
 const k=JSON.stringify([m.stage,m.voted,m.mine,m.result,S.players.map(p=>p.alive)]);if(k==ST.m)return;ST.m=k;const box=$('#mcards');box.innerHTML='';
 const canVote=me.alive&&m.stage=='vote'&&!m.mine;
 for(const p of S.players){const d=document.createElement('div');d.className='mc'+(p.alive?'':' dead');const c=document.createElement('canvas');c.width=70;c.height=70;drawChar(c.getContext('2d'),35,40,p.look,1.6,{dead:!p.alive&&0,ghost:!p.alive});d.appendChild(c);d.append(p.name);
  const tg=document.createElement('span');tg.className='tag';if(!p.alive)tg.textContent=t('dead');else if(m.voted.includes(p.id))tg.textContent='✔ '+t('voted');if(m.result&&m.result.tally[p.id])tg.textContent='🗳 ×'+m.result.tally[p.id];d.appendChild(tg);
  if(canVote&&p.alive&&p.id!=me.id){const b=document.createElement('button');b.textContent=t('vote');b.onclick=()=>sock.emit('vote',p.id);d.appendChild(b)}
  if(m.mine==p.id){const x=document.createElement('span');x.textContent='✅';d.appendChild(x)}box.appendChild(d)}
 if(canVote){const b=document.createElement('button');b.className='btn sm';b.textContent=t('skip');b.onclick=()=>sock.emit('vote','skip');box.appendChild(b)}
 const rs=$('#mres');if(m.result){const e=S.players.find(p=>p.id==m.result.ejected);rs.textContent=e?e.name+(m.result.wasImp?t('ejectI'):t('ejectC')):t('tie')}else rs.textContent='';
 $('#chatIn').disabled=!(m.stage=='vote');$('#chatBtn').disabled=$('#chatIn').disabled}
function endUI(){const el=$('#end');if(S.phase!='end'){el.classList.remove('on');ST.e=0;return}
 el.classList.add('on');if(ST.e)return;ST.e=1;closeMini();$('#meet').classList.remove('on');const won=S.winner==S.me.role;$('#eT').textContent=(won?t('win'):t('lose'));
 $('#eT').insertAdjacentHTML('afterend','');$('#eMsg').textContent=S.me.id==S.host?'':t('waitHost');
 $('#eRoles').innerHTML=S.players.map(p=>`<div class="mc ${p.role=='imp'?'imp':''}"><span>${p.name}</span><span class="tag">${p.role=='imp'?'🦊 '+t('rimp'):t('rcrew')}</span></div>`).join('');
 $('#bAgain').style.display=S.me.id==S.host?'':'none';beep(won?880:180,.8);
 for(let i=0;i<40;i++){const f=document.createElement('span');f.className='fall';f.textContent=won?'🌸':'🍂';f.style.left=Math.random()*100+'%';f.style.animationDuration=(2+Math.random()*3)+'s';f.style.animationDelay=Math.random()*1.5+'s';$('#game').appendChild(f);setTimeout(()=>f.remove(),7000)}}
$('#bAgain').onclick=()=>sock.emit('again');
// ---------- render ----------
function frame(now){requestAnimationFrame(frame);if(!S||S.phase=='lobby'||!$('#game').classList.contains('on'))return;if(!mapCv)mapCv=buildMap();
 for(const p of S.players)if(p.x!=null){const o=pos[p.id];if(!o||dist(o,p)>300)pos[p.id]={x:p.x,y:p.y};else{o.x+=(p.x-o.x)*.35;o.y+=(p.y-o.y)*.35}}
 const me=S.me;let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;
 const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
 const canMove=S.phase=='play'&&!mini&&me.alive;const ix=canMove?dx.toFixed(2)+','+dy.toFixed(2):'0.00,0.00';
 if(ix!=lastIn||now-lastSend>400){if(S.phase=='play'&&me.alive){sock.emit('input',{dx:canMove?dx:0,dy:canMove?dy:0})}lastIn=ix;lastSend=now}
 const mp=pos[me.id];if(me.alive&&mp){cam.x+=(mp.x-cam.x)*.2;cam.y+=(mp.y-cam.y)*.2}else{cam.x=Math.max(0,Math.min(MAP.W,cam.x+dx*9));cam.y=Math.max(0,Math.min(MAP.H,cam.y+dy*9))}
 const z=Math.max(.75,Math.min(1.25,innerWidth/950));g.fillStyle='#e8b4bc';g.fillRect(0,0,cv.width,cv.height);
 g.save();g.translate(cv.width/2-cam.x*z,cv.height/2-cam.y*z);g.scale(z,z);g.drawImage(mapCv,0,0);
 const pulse=1+Math.sin(now/300)*.12;
 for(const s of MAP.ST){const mine=s.sab?(S.blackout&&me.role=='crew'):me.tasks.some(x=>x.id==s.id&&!x.done);if(!mine&&!(me.role=='imp'&&!s.sab&&me.tasks.some(x=>x.id==s.id)))continue;
  g.fillStyle='rgba(212,162,76,.35)';g.beginPath();g.arc(s.x,s.y,24*pulse,0,7);g.fill();g.fillStyle=s.sab?'#c8102e':'#d4a24c';g.font='700 26px serif';g.textAlign='center';g.fillText(s.sab?'⚡':'✦',s.x,s.y+9)}
 if(S.distract){g.strokeStyle='rgba(200,16,46,.7)';g.lineWidth=5;g.beginPath();g.arc(S.distract.x,S.distract.y,40+(now/8%60),0,7);g.stroke();g.font='40px serif';g.fillText('🔔',S.distract.x,S.distract.y+14)}
 if(S.lock){const L=MAP.LOCK;g.fillStyle='rgba(200,16,46,.55)';g.fillRect(L.x,L.y,L.w,L.h);g.font='20px serif';for(let x=L.x+20;x<L.x+L.w;x+=60)g.fillText('🚧',x,L.y+18)}
 for(const b of S.bodies)drawChar(g,b.x,b.y,b.look,1,{dead:true});
 const vis=S.players.filter(p=>pos[p.id]&&p.x!=null&&(p.alive||!me.alive)).sort((a,b)=>pos[a.id].y-pos[b.id].y);
 for(const p of vis)drawChar(g,pos[p.id].x,pos[p.id].y,p.look,1,{name:p.name+(p.connected?'':' ⌛'),ghost:!p.alive,nameCol:me.team.includes(p.id)&&me.role=='imp'?'#c8102e':null});
 g.restore();
 if(S.blackout&&me.alive&&mp){const sx=cv.width/2+(mp.x-cam.x)*z,sy=cv.height/2+(mp.y-cam.y)*z,r=(me.role=='imp'?300:120)*z,gr=g.createRadialGradient(sx,sy,r*.35,sx,sy,r*1.6);gr.addColorStop(0,'rgba(20,10,25,0)');gr.addColorStop(1,'rgba(20,10,25,.96)');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height)}}
// ---------- audio ----------
let AC=null,mg=null,on=false;const PEN=[262,294,330,392,440,523,587];
function beep(f,d=.15){if(!AC||!on)return;const o=AC.createOscillator(),v=AC.createGain();o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.18,AC.currentTime);v.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(v);v.connect(mg);o.start();o.stop(AC.currentTime+d)}
function note(){if(!on)return;const o=AC.createOscillator(),v=AC.createGain(),f=PEN[Math.floor(Math.random()*7)]*(Math.random()<.3?.5:1);o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(.0,AC.currentTime);v.gain.linearRampToValueAtTime(.2,AC.currentTime+.02);v.gain.exponentialRampToValueAtTime(.001,AC.currentTime+2.2);o.connect(v);v.connect(mg);o.start();o.stop(AC.currentTime+2.3);setTimeout(note,900+Math.random()*1800)}
$('#aBtn').onclick=()=>{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=$('#aVol').value/100;mg.connect(AC.destination)}on=!on;$('#aBtn').style.opacity=on?1:.4;if(on){AC.resume();note()}};
$('#aVol').oninput=e=>{if(mg)mg.gain.value=e.target.value/100};$('#aBtn').style.opacity=.4;
applyLang();drawPrev();requestAnimationFrame(frame);
