// Mapa compartido por cliente y servidor (una sola fuente de verdad)
(function(g){
const M={W:1800,H:1200,
Z:[{id:'templo',x:100,y:100,w:450,h:300},{id:'cerezos',x:700,y:100,w:450,h:300},{id:'te',x:1250,y:100,w:450,h:300},
{id:'mercado',x:100,y:800,w:450,h:300},{id:'puente',x:700,y:500,w:450,h:200},{id:'entreno',x:700,y:800,w:450,h:300},{id:'zen',x:1250,y:800,w:450,h:300}],
ST:[{id:'te',x:1475,y:340},{id:'casa',x:1350,y:200},{id:'flores',x:925,y:340},{id:'ofrenda',x:325,y:340},{id:'farol',x:325,y:1040},{id:'zen',x:1475,y:1040},{id:'fix',x:925,y:1040,sab:1}],
SPAWN:{x:925,y:580},BTN:{x:925,y:650},
LOCK:{x:620,y:440,w:560,h:20}};
M.PROPS=M.Z.filter(z=>z.id!='puente').map(z=>({x:z.x+z.w/2-45,y:z.y+z.h/2-30,w:90,h:60}));
M.FENCES=[{x:0,y:440,w:620,h:20},{x:1180,y:440,w:620,h:20},{x:0,y:740,w:620,h:20},{x:1180,y:740,w:620,h:20}];
M.OBS=M.PROPS.concat(M.FENCES);
if(typeof module!='undefined')module.exports=M;else g.MAP=M;
})(this);
