/* 구조 먼저 보는 캐릭터 그리기 연구실 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Рисунок эксперимента: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Рисунок эксперимента: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s.replace('.',',');}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

/* ---------- 캐릭터 얼굴(가슴 위) 그리기 — 캔버스 ---------- */
var CH={
 haru:{hair:'#E9909A',hair2:'#D9707E',streak:'#1E2F5C',buns:true,ahoge:true,eye:'#3D8BE0',skin:'#F6D3B8',outfit:'hoodie',long:true},
 sia:{hair:'#1E1B22',hair2:'#4A4656',eye:'#7A7680',skin:'#F6D9C4',outfit:'maid',long:true,earring:true},
 moa:{hair:'#D8C09A',hair2:'#B89C74',eye:'#B07A3E',skin:'#F8DCC8',outfit:'cardigan',long:true,headband:true,ribbon:'L',wavy:true}
};
function cfg(name,over){var o={};var b=CH[name];for(var k in b)o[k]=b[k];for(var j in over)o[j]=over[j];return o;}
function drawBust(ctx,W,H,o){
  var cx=W/2,s=W/200;ctx.save();ctx.clearRect(0,0,W,H);ctx.fillStyle=o.bg||'#f4f6f9';ctx.fillRect(0,0,W,H);
  var ln=o.line||2.2*s;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=o.ink||'#2a2230';ctx.lineWidth=ln;
  function E(x,y,rx,ry,fill,stroke){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke!==false)ctx.stroke();}
  // 뒷머리
  if(o.long){ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-48*s,78*s);ctx.quadraticCurveTo(cx-62*s,150*s,cx-52*s,200*s);ctx.lineTo(cx+52*s,200*s);ctx.quadraticCurveTo(cx+62*s,150*s,cx+48*s,78*s);ctx.closePath();ctx.fill();ctx.stroke();}
  else{ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-46*s,80*s);ctx.quadraticCurveTo(cx-50*s,120*s,cx-36*s,128*s);ctx.lineTo(cx+36*s,128*s);ctx.quadraticCurveTo(cx+50*s,120*s,cx+46*s,80*s);ctx.closePath();ctx.fill();ctx.stroke();}
  // 몸·옷
  var body=o.outfit==='maid'?'#34363F':o.outfit==='cardigan'?'#D4B48A':o.outfit==='generic'?'#8a93a6':'#A99AC8';
  ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(cx-70*s,200*s);ctx.quadraticCurveTo(cx-66*s,150*s,cx-26*s,140*s);ctx.lineTo(cx+26*s,140*s);ctx.quadraticCurveTo(cx+66*s,150*s,cx+70*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();
  if(o.outfit==='hoodie'&&o.coat!==false){ctx.fillStyle='#fbfbfd';ctx.beginPath();ctx.moveTo(cx-70*s,200*s);ctx.quadraticCurveTo(cx-66*s,150*s,cx-30*s,141*s);ctx.lineTo(cx-18*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx+70*s,200*s);ctx.quadraticCurveTo(cx+66*s,150*s,cx+30*s,141*s);ctx.lineTo(cx+18*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.moveTo(cx-8*s,150*s);ctx.lineTo(cx-10*s,175*s);ctx.moveTo(cx+8*s,150*s);ctx.lineTo(cx+10*s,175*s);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.outfit==='maid'){ctx.fillStyle='#fbfbfd';ctx.fillRect(cx-16*s,136*s,32*s,12*s);ctx.strokeRect(cx-16*s,136*s,32*s,12*s);ctx.fillStyle='#8C8C94';E(cx-12*s,154*s,12*s,8*s,'#8C8C94');E(cx+12*s,154*s,12*s,8*s,'#8C8C94');E(cx,154*s,5*s,5*s,'#77777f');
    ctx.fillStyle='#F4F2EE';ctx.beginPath();ctx.moveTo(cx-30*s,200*s);ctx.lineTo(cx-24*s,172*s);ctx.lineTo(cx+24*s,172*s);ctx.lineTo(cx+30*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();}
  if(o.outfit==='cardigan'){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(cx-18*s,142*s);ctx.lineTo(cx,175*s);ctx.lineTo(cx+18*s,142*s);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#A8323C';ctx.beginPath();ctx.moveTo(cx,150*s);ctx.lineTo(cx-12*s,144*s);ctx.lineTo(cx-12*s,158*s);ctx.closePath();ctx.moveTo(cx,150*s);ctx.lineTo(cx+12*s,144*s);ctx.lineTo(cx+12*s,158*s);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#FAF8F4';ctx.beginPath();ctx.moveTo(cx-34*s,200*s);ctx.lineTo(cx-28*s,178*s);ctx.lineTo(cx+28*s,178*s);ctx.lineTo(cx+34*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();}
  // 목·얼굴
  ctx.fillStyle=o.skin;ctx.fillRect(cx-11*s,118*s,22*s,24*s);ctx.beginPath();ctx.moveTo(cx-11*s,118*s);ctx.lineTo(cx-11*s,140*s);ctx.moveTo(cx+11*s,118*s);ctx.lineTo(cx+11*s,140*s);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-38*s,70*s);ctx.quadraticCurveTo(cx-40*s,112*s,cx,128*s);ctx.quadraticCurveTo(cx+40*s,112*s,cx+38*s,70*s);ctx.closePath();ctx.fillStyle=o.skin;ctx.fill();ctx.stroke();
  // 눈
  [-1,1].forEach(function(d){var ex=cx+d*17*s,ey=96*s;E(ex,ey,8.5*s,10.5*s,'#ffffff');E(ex,ey+1*s,6.5*s,8.5*s,o.eye,false);E(ex,ey+2*s,3.4*s,4.6*s,shade(o.eye,0.45),false);E(ex-2.4*s,ey-3*s,2.2*s,2.2*s,'#ffffff',false);
    ctx.beginPath();ctx.moveTo(ex-10*s,ey-10*s);ctx.quadraticCurveTo(ex,ey-14*s,ex+10*s,ey-9*s);ctx.lineWidth=ln*1.4;ctx.stroke();ctx.lineWidth=ln;});
  ctx.beginPath();ctx.moveTo(cx-5*s,116*s);ctx.quadraticCurveTo(cx,119*s,cx+5*s,116*s);ctx.stroke();
  if(o.blush!==false){ctx.fillStyle='rgba(240,120,130,.25)';E(cx-26*s,108*s,6*s,3*s,'rgba(240,120,130,.25)',false);E(cx+26*s,108*s,6*s,3*s,'rgba(240,120,130,.25)',false);}
  // 앞머리
  ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-46*s,88*s);ctx.quadraticCurveTo(cx-50*s,34*s,cx,30*s);ctx.quadraticCurveTo(cx+50*s,34*s,cx+46*s,88*s);
  if(o.wavy){ctx.quadraticCurveTo(cx+30*s,76*s,cx+22*s,82*s);ctx.quadraticCurveTo(cx+10*s,72*s,cx,80*s);ctx.quadraticCurveTo(cx-10*s,72*s,cx-22*s,82*s);ctx.quadraticCurveTo(cx-30*s,76*s,cx-46*s,88*s);}
  else{ctx.lineTo(cx+36*s,74*s);ctx.lineTo(cx+24*s,84*s);ctx.lineTo(cx+12*s,72*s);ctx.lineTo(cx,84*s);ctx.lineTo(cx-12*s,72*s);ctx.lineTo(cx-24*s,84*s);ctx.lineTo(cx-36*s,74*s);}
  ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle=o.hair2;ctx.beginPath();ctx.moveTo(cx-30*s,44*s);ctx.quadraticCurveTo(cx-20*s,40*s,cx-10*s,46*s);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';
  if(o.streak){ctx.fillStyle=o.streak;ctx.beginPath();ctx.moveTo(cx-6*s,31*s);ctx.lineTo(cx+6*s,31*s);ctx.lineTo(cx+5*s,80*s);ctx.lineTo(cx,84*s);ctx.lineTo(cx-5*s,80*s);ctx.closePath();ctx.fill();
    ctx.fillRect(cx-46*s+4*s,100*s,6*s,70*s);ctx.fillRect(cx+46*s-10*s,100*s,6*s,70*s);}
  if(o.buns){E(cx-30*s,30*s,15*s,14*s,o.hair);E(cx+30*s,30*s,15*s,14*s,o.hair);ctx.strokeStyle=o.hair2;ctx.beginPath();ctx.arc(cx-30*s,30*s,8*s,3.6,5.6);ctx.stroke();ctx.beginPath();ctx.arc(cx+30*s,30*s,8*s,3.6,5.6);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.ahoge){ctx.beginPath();ctx.moveTo(cx+2*s,30*s);ctx.quadraticCurveTo(cx+14*s,12*s,cx+4*s,8*s);ctx.lineWidth=ln*1.2;ctx.strokeStyle=o.hair2;ctx.stroke();ctx.lineWidth=ln;ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.headband){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(cx,38*s,44*s,12*s,0,Math.PI*1.05,Math.PI*1.95);ctx.lineWidth=7*s;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.lineWidth=ln;ctx.strokeStyle=o.ink||'#2a2230';
    for(var i=-3;i<=3;i++){E(cx+i*11*s,27*s+Math.abs(i)*2.2*s,4.5*s,4*s,'#ffffff');}}
  if(o.ribbon){var side=o.ribbon==='L'?1:-1;var rx=cx+side*44*s,ry=60*s;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-10*s,ry-7*s);ctx.lineTo(rx-10*s,ry+7*s);ctx.closePath();ctx.moveTo(rx,ry);ctx.lineTo(rx+10*s,ry-7*s);ctx.lineTo(rx+10*s,ry+7*s);ctx.closePath();ctx.fill();ctx.stroke();}
  if(o.earring){ctx.fillStyle='#c9ccd6';E(cx-39*s,108*s,2.5*s,4*s,'#c9ccd6');E(cx+39*s,108*s,2.5*s,4*s,'#c9ccd6');}
  ctx.restore();
}
function pixelate(src,dst,block){var W=dst.width,H=dst.height,ctx=dst.getContext('2d');if(block<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(src,0,0,W,H);return;}
  var t=document.createElement('canvas');t.width=Math.max(1,Math.round(W/block));t.height=Math.max(1,Math.round(H/block));var tc=t.getContext('2d');tc.imageSmoothingEnabled=true;tc.drawImage(src,0,0,t.width,t.height);
  ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);ctx.drawImage(t,0,0,W,H);ctx.imageSmoothingEnabled=true;}
function offBust(name,over,W){var c=document.createElement('canvas');c.width=W||200;c.height=W||200;drawBust(c.getContext('2d'),c.width,c.height,cfg(name,over||{}));return c;}

/* ---------- 3D 도형 마네킹 ---------- */
function limb(a,b,t,part){var dx=b[0]-a[0],dy=b[1]-a[1];return {c:[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],s:[t,Math.hypot(dx,dy),t*0.95],rz:Math.atan2(dx,dy)*-1,part:part,ends:[a,b]};}
function mannequin(pose){pose=pose||'hip';
  var B=[];function box(c,s,part){B.push({c:c,s:s,rz:0,part:part});}
  box([0,7.45,0],[0.82,1.0,0.88],'head');box([0,6.78,0],[0.32,0.36,0.32],'neck');box([0,5.95,0],[1.6,1.45,1.0],'chest');box([0,4.62,0],[1.36,1.15,0.85],'pelvis');
  var L=[0.96,6.5,0],R=[-0.96,6.5,0];
  var le=[1.12,5.0,0],lh=[1.18,3.65,0.05];
  var re,rh;if(pose==='up'){re=[-1.15,8.0,0];rh=[-1.2,9.4,0];le=[1.15,8.0,0];lh=[1.2,9.4,0];}else{re=[-1.55,5.35,-0.1];rh=[-0.82,4.75,0.15];}
  B.push(limb(L,le,0.36,'uarm'));B.push(limb(le,lh,0.3,'farm'));B.push(limb(R,re,0.36,'uarm'));B.push(limb(re,rh,0.3,'farm'));
  [0.38,-0.38].forEach(function(x){var hp=[x,4.15,0],kn=[x*1.05,2.2,0.05],an=[x*1.08,0.35,0];B.push(limb(hp,kn,0.5,'thigh'));B.push(limb(kn,an,0.38,'shin'));box([x*1.08,0.14,0.18],[0.34,0.28,0.7],'foot');});
  B.joints={head:[0,7.45,0],neck:[0,6.6,0],ls:L,rs:R,le:le,lh:lh,re:re,rh:rh,lp:[0.38,4.15,0],rp:[-0.38,4.15,0],lk:[0.4,2.2,0.05],rk:[-0.4,2.2,0.05],la:[0.41,0.35,0],ra:[-0.41,0.35,0]};
  return B;}
var FACES=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
function boxVerts(b){var w=b.s[0]/2,h=b.s[1]/2,d=b.s[2]/2,c=Math.cos(b.rz),s=Math.sin(b.rz);
  var L=[[-w,-h,-d],[w,-h,-d],[w,h,-d],[-w,h,-d],[-w,-h,d],[w,-h,d],[w,h,d],[-w,h,d]];
  return L.map(function(p){var x=p[0]*c-p[1]*s,y=p[0]*s+p[1]*c;return[x+b.c[0],y+b.c[1],p[2]+b.c[2]];});}
function rotY(p,a){var c=Math.cos(a),s=Math.sin(a);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c];}
function sub3(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function norm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
var PARTCOL={head:'#E9909A',neck:'#F6D3B8',chest:'#A99AC8',pelvis:'#5b7fb8',uarm:'#fbfbfd',farm:'#fbfbfd',thigh:'#5b7fb8',shin:'#5b7fb8',foot:'#A99AC8'};
function renderMan(s,o){/* o: yaw, mode(shade|flat|edge|depth|blocks|sketch|line|color), W,H,scale,ox,oy, light */
  var B=mannequin(o.pose),yaw=rad(o.yaw||0),Lt=norm(o.light||[-0.55,0.65,0.55]);
  var sc=o.scale||40,ox=o.ox||o.W/2,oy=o.oy||o.H-20;var polys=[];var zmin=1e9,zmax=-1e9;
  B.forEach(function(b){var V=boxVerts(b).map(function(p){return rotY(p,yaw);});
    FACES.forEach(function(f){var a=V[f[0]],bb=V[f[1]],c=V[f[2]];var n=norm(cross(sub3(bb,a),sub3(c,a)));
      var cen=[0,0,0];f.forEach(function(i){cen[0]+=V[i][0]/4;cen[1]+=V[i][1]/4;cen[2]+=V[i][2]/4;});
      // 바깥쪽 법선으로 맞춤
      var bc=rotY(b.c,yaw);if(dot(n,sub3(cen,bc))<0)n=[-n[0],-n[1],-n[2]];
      if(n[2]<=0.001)return;zmin=Math.min(zmin,cen[2]);zmax=Math.max(zmax,cen[2]);
      polys.push({pts:f.map(function(i){return[ox+V[i][0]*sc,oy-V[i][1]*sc];}),z:cen[2],n:n,part:b.part});});});
  polys.sort(function(a,b){return a.z-b.z;});var g=el('g',{},s);var R=rng(7);
  polys.forEach(function(p){var d=p.pts.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');
    var br=0.28+0.72*Math.max(0,dot(p.n,Lt));var m=o.mode;
    if(m==='shade')el('polygon',{points:d,fill:mix('#3b3f4a','#eef1f6',br),stroke:'#2a2e38','stroke-width':0.8},g);
    else if(m==='flat')el('polygon',{points:d,fill:o.flat||'#f2d9c6',stroke:o.flat||'#f2d9c6','stroke-width':0.6},g);
    else if(m==='blocks')el('polygon',{points:d,fill:'none',stroke:C.blue,'stroke-width':1.3},g);
    else if(m==='sketch'){var q=p.pts.map(function(v){return[v[0]+(R()-.5)*3,v[1]+(R()-.5)*3];});el('polygon',{points:q.map(function(v){return v[0].toFixed(1)+','+v[1].toFixed(1);}).join(' '),fill:'none',stroke:'#8a8f99','stroke-width':1,opacity:.85},g);}
    else if(m==='line')el('polygon',{points:d,fill:'#ffffff',stroke:'#1d1a22','stroke-width':1.4},g);
    else if(m==='color'){var A=hex(PARTCOL[p.part]||'#dddddd');el('polygon',{points:d,fill:rgb(A.map(function(v){return v*(0.6+0.4*br);})),stroke:'#1d1a22','stroke-width':1.2},g);}
    else if(m==='edge')el('polygon',{points:d,fill:'#000',stroke:'#fff','stroke-width':1.1},g);
    else if(m==='depth'){var t=(p.z-zmin)/Math.max(1e-6,zmax-zmin);var v=Math.round(70+t*185);el('polygon',{points:d,fill:'rgb('+v+','+v+','+v+')',stroke:'rgb('+v+','+v+','+v+')','stroke-width':0.6},g);}
  });
  var J={};for(var k in B.joints){var r=rotY(B.joints[k],yaw);J[k]=[ox+r[0]*sc,oy-r[1]*sc,r[2]];}
  return {g:g,J:J};}

/* ===================== 3부: 천 시뮬레이션 ===================== */
function Cloth(nx,ny,sp){this.nx=nx;this.ny=ny;this.sp=sp;this.p=[];this.o=[];this.pin={};var r=rng(3);
  for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){var v=[(i-(nx-1)/2)*sp,-j*sp,(r()-.5)*0.6];this.p.push(v.slice());this.o.push(v.slice());}}
Cloth.prototype.idx=function(i,j){return j*this.nx+i;};
Cloth.prototype.step=function(g,stiff,wind){var n=this.p.length,k,p,o;for(k=0;k<n;k++){if(this.pin[k])continue;p=this.p[k];o=this.o[k];var vx=(p[0]-o[0])*0.985,vy=(p[1]-o[1])*0.985,vz=(p[2]-o[2])*0.985;o[0]=p[0];o[1]=p[1];o[2]=p[2];p[0]+=vx+(wind||0);p[1]+=vy-g;p[2]+=vz;}
  var nx=this.nx,ny=this.ny,sp=this.sp,self=this;
  function sat(a,b,rest,w){var A=self.p[a],B=self.p[b];var dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2];var d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;var df=(d-rest)/d*0.5*w;var pa=self.pin[a]?0:1,pb=self.pin[b]?0:1;if(!pa&&!pb)return;var s2=pa&&pb?1:2;
    if(pa){A[0]+=dx*df*s2;A[1]+=dy*df*s2;A[2]+=dz*df*s2;}if(pb){B[0]-=dx*df*s2;B[1]-=dy*df*s2;B[2]-=dz*df*s2;}}
  for(var it=0;it<6;it++){for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){var a=this.idx(i,j);if(i<nx-1)sat(a,a+1,sp,1);if(j<ny-1)sat(a,a+nx,sp,1);if(i<nx-1&&j<ny-1){sat(a,a+nx+1,sp*1.41421,0.9);sat(a+1,a+nx,sp*1.41421,0.9);}
      if(stiff>0){if(i<nx-2)sat(a,a+2,2*sp,stiff);if(j<ny-2)sat(a,a+2*nx,2*sp,stiff);}}
    for(var key in this.pin){var q=this.pin[key];this.p[key][0]=q[0];this.p[key][1]=q[1];this.p[key][2]=q[2];}}};
Cloth.prototype.draw=function(ctx,W,H,sc,ox,oy){ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);var L=norm([-0.5,0.55,0.7]);var nx=this.nx,ny=this.ny,quads=[];
  for(var j=0;j<ny-1;j++)for(var i=0;i<nx-1;i++){var a=this.p[this.idx(i,j)],b=this.p[this.idx(i+1,j)],c=this.p[this.idx(i+1,j+1)],d=this.p[this.idx(i,j+1)];var n=norm(cross(sub3(b,a),sub3(d,a)));if(n[2]<0)n=[-n[0],-n[1],-n[2]];quads.push({q:[a,b,c,d],z:(a[2]+b[2]+c[2]+d[2])/4,n:n});}
  quads.sort(function(a,b){return a.z-b.z;});quads.forEach(function(Q){var br=0.25+0.75*Math.max(0,dot(Q.n,L));ctx.fillStyle=mix('#4a5470','#eef0f8',br);ctx.beginPath();Q.q.forEach(function(v,k){var X=ox+v[0]*sc,Y=oy-v[1]*sc;if(k)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);});ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(40,46,60,.18)';ctx.lineWidth=0.6;ctx.stroke();});
  for(var key in this.pin){var v=this.p[key];ctx.fillStyle='#8c8f9a';ctx.beginPath();ctx.arc(ox+v[0]*sc,oy-v[1]*sc,7,0,7);ctx.fill();ctx.strokeStyle='#2a2e38';ctx.lineWidth=1.5;ctx.stroke();}};
Cloth.prototype.folds=function(){var j=Math.floor(this.ny*0.6),c=0,prev=0;for(var i=1;i<this.nx-1;i++){var dz=this.p[this.idx(i+1,j)][2]-this.p[this.idx(i-1,j)][2];var sgn=dz>0.15?1:dz<-0.15?-1:0;if(sgn&&prev&&sgn!==prev)c++;if(sgn)prev=sgn;}return c;};
Cloth.prototype.sag=function(){var j=0,mid=this.p[this.idx(Math.floor(this.nx/2),0)];var top=Math.max.apply(null,Object.keys(this.pin).map(function(k){return this.p[k][1];},this));return top-mid[1];};
function runCloth(h,setup,opts){var W=520,H=400;var cv=canvasOf(h,W,H),ctx=cv.getContext('2d');var cl,raf=null,frames=0,grab=null;
  function reset(){cl=new Cloth(19,15,1);setup(cl);frames=0;loop();}
  function tick(){var o=opts();for(var k=0;k<2;k++)cl.step(o.g,o.stiff,o.wind||0);if(grab)cl.pin[grab.k]=grab.pos;}
  function render(){cl.draw(ctx,W,H,18,W/2,60);var o=opts();if(o.report)o.report(cl);}
  function loop(){if(raf)cancelAnimationFrame(raf);if(RM){for(var i=0;i<220;i++)tick();render();return;}
    (function f(){tick();frames++;render();if(frames<260||grab)raf=requestAnimationFrame(f);else raf=null;})();}
  function pos(e){var r=cv.getBoundingClientRect();return[((e.clientX-r.left)*W/r.width-W/2)/18,-((e.clientY-r.top)*H/r.height-60)/18];}
  cv.addEventListener('pointerdown',function(e){var q=pos(e),best=-1,bd=4;cl.p.forEach(function(v,k){var d=Math.hypot(v[0]-q[0],v[1]-q[1]);if(d<bd&&!cl.pin[k]){bd=d;best=k;}});if(best>=0){grab={k:best,pos:[q[0],q[1],cl.p[best][2]]};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);loop();}});
  cv.addEventListener('pointermove',function(e){if(!grab)return;var q=pos(e);grab.pos=[q[0],q[1],grab.pos[2]];});
  cv.addEventListener('pointerup',function(){if(grab){delete cl.pin[grab.k];grab=null;frames=0;loop();}});
  reset();return {reset:reset,get:function(){return cl;}};}
function pinMode(cl,m){var nx=cl.nx,sp=cl.sp,i;cl.pin={};function pin(i,j,pos){var k=cl.idx(i,j);cl.pin[k]=pos||cl.p[k].slice();cl.p[k]=cl.pin[k].slice();cl.o[k]=cl.pin[k].slice();}
  if(m===1)pin(Math.floor(nx/2),0);
  if(m===2){pin(0,0,[-(nx-1)/2*sp*0.7,0,0]);pin(nx-1,0,[(nx-1)/2*sp*0.7,0,0]);}
  if(m===3){pin(0,0,[-(nx-1)/2*sp*0.7,0,0]);pin(nx-1,0,[(nx-1)/2*sp*0.7,-6,0]);}
  if(m===4){for(i=0;i<nx;i++){pin(i,0,[(i-(nx-1)/2)*sp*0.42,0,(i%2?0.35:-0.35)]);}}}

/* ===================== 공용: 앞에서 본 상반신(SVG) ===================== */
var SH={sk:'#F6D3B8',ink:'#2a2230',tee:'#fbfbfd',teeS:'#d9dbe6',fold:'#7d7a99',hot:'#e8731a'};
function torso(s,o){o=o||{};var pose=o.pose||'stand',cx=o.cx||260,top=o.top||70,k=o.k||1,col=o.col||SH.tee,loose=o.loose||0;
  var g=el('g',{},s);var sw=95*k+loose*10,hip=78*k+loose*16,len=(o.len||230)*k,hemUp=o.hemUp||0;
  var arms={stand:[[-1,[sw+6,top+20],[sw+20,top+120],[sw+18,top+210]],[1,[sw+6,top+20],[sw+20,top+120],[sw+18,top+210]]],
    up:[[-1,[sw,top+10],[sw-10,top-80],[sw-30,top-160]],[1,[sw,top+10],[sw-10,top-80],[sw-30,top-160]]],
    cross:[[-1,[sw+6,top+20],[sw+16,top+110],[-20,top+130]],[1,[sw+6,top+20],[sw+16,top+118],[-10,top+122]]],
    arch:[[-1,[sw+4,top+16],[sw+30,top-40],[sw-10,top-110]],[1,[sw+4,top+16],[sw+30,top-40],[sw-10,top-110]]],
    pinch:[[-1,[sw+6,top+20],[sw+20,top+120],[sw+18,top+210]],[1,[sw+6,top+20],[sw+22,top+110],[30,top+len-8]]]}[pose]||[];
  // 목·머리
  el('rect',{x:cx-16*k,y:top-38*k,width:32*k,height:40*k,fill:SH.sk,stroke:SH.ink,'stroke-width':2},g);
  el('ellipse',{cx:cx,cy:top-70*k,rx:42*k,ry:48*k,fill:SH.sk,stroke:SH.ink,'stroke-width':2},g);
  if(o.hair)el('path',{d:'M'+(cx-46*k)+','+(top-60*k)+' Q'+cx+','+(top-150*k)+' '+(cx+46*k)+','+(top-60*k)+' L'+(cx+40*k)+','+(top-85*k)+' Q'+cx+','+(top-100*k)+' '+(cx-40*k)+','+(top-85*k)+'Z',fill:o.hair,stroke:SH.ink,'stroke-width':2},g);
  // 팔(소매 포함)
  arms.forEach(function(a){var d=a[0];var P_=function(q){return [cx+d*q[0],q[1]];};var p0=P_(a[1]),p1=P_(a[2]),p2=P_(a[3]);
    el('path',{d:'M'+p0+' L'+p1+' L'+p2,fill:'none',stroke:SH.ink,'stroke-width':30*k+2,'stroke-linecap':'round','stroke-linejoin':'round'},g);
    el('path',{d:'M'+p0+' L'+p1+' L'+p2,fill:'none',stroke:SH.sk,'stroke-width':30*k-2,'stroke-linecap':'round','stroke-linejoin':'round'},g);
    var sl=[p0[0]+(p1[0]-p0[0])*0.42,p0[1]+(p1[1]-p0[1])*0.42];
    el('path',{d:'M'+p0+' L'+sl,fill:'none',stroke:SH.ink,'stroke-width':36*k+2+loose*6,'stroke-linecap':'butt'},g);
    el('path',{d:'M'+p0+' L'+sl,fill:'none',stroke:col,'stroke-width':36*k-2+loose*6,'stroke-linecap':'butt'},g);
    a.pts=[p0,p1,p2];});
  // 몸판
  var y2=top+len-hemUp;var body='M'+(cx-sw)+','+(top+18)+' Q'+cx+','+(top-6)+' '+(cx+sw)+','+(top+18)+' L'+(cx+hip)+','+y2+' L'+(cx-hip)+','+y2+'Z';
  el('path',{d:body,fill:col,stroke:SH.ink,'stroke-width':2.4},g);
  el('path',{d:'M'+(cx-20*k)+','+(top+4)+' Q'+cx+','+(top+22*k)+' '+(cx+20*k)+','+(top+4),fill:'none',stroke:SH.ink,'stroke-width':2},g);
  if(o.pants!==false){el('path',{d:'M'+(cx-hip+4)+','+y2+' L'+(cx-hip+8)+','+(y2+90)+' L'+(cx-6)+','+(y2+90)+' L'+cx+','+(y2+30)+' L'+(cx+6)+','+(y2+90)+' L'+(cx+hip-8)+','+(y2+90)+' L'+(cx+hip-4)+','+y2+'Z',fill:'#5b7fb8',stroke:SH.ink,'stroke-width':2},g);}
  return {g:g,cx:cx,top:top,sw:sw,hip:hip,y2:y2,arms:arms};}
function dot2(s,x,y,r){return el('circle',{cx:x,cy:y,r:r||8,fill:SH.hot,stroke:'#fff','stroke-width':2.5},s);}
function arrow(s,x1,y1,x2,y2,col,w){col=col||C.purple;var a=Math.atan2(y2-y1,x2-x1),L=9;var g=el('g',{},s);el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:col,'stroke-width':w||2.6,'stroke-linecap':'round'},g);
  el('path',{d:'M'+x2+','+y2+' L'+(x2-L*Math.cos(a-0.45))+','+(y2-L*Math.sin(a-0.45))+' L'+(x2-L*Math.cos(a+0.45))+','+(y2-L*Math.sin(a+0.45))+'Z',fill:col},g);return g;}
function foldLine(s,d,col,w,op){return el('path',{d:d,fill:'none',stroke:col||SH.fold,'stroke-width':w||2,'stroke-linecap':'round',opacity:op==null?1:op},s);}

/* ===================== 1부 ===================== */
var FOLDS1=[[9,'Сборка','M150,250 Q170,262 186,250 M146,266 Q168,280 190,266 M150,282 Q170,292 186,284'],[7,'Натяжение','M330,96 Q300,150 268,200'],[5,'Провисание','M230,300 Q236,340 228,382 M290,300 Q286,342 294,382'],
 [3,'Сборка','M366,250 Q352,262 336,252 M370,268 Q350,280 334,268'],[2,'Провисание','M200,384 Q214,372 228,386'],[1,'Натяжение','M190,100 Q210,140 236,170'],[1,'Провисание','M330,330 Q332,356 326,380'],[1,'Сборка','M246,120 Q256,128 270,120'],[0.5,'Провисание','M210,220 Q214,240 210,262'],[0.5,'Натяжение','M300,250 Q306,232 316,220']];
P.p1_rank=function(h){var inp=ctl(h).querySelector('input'),W=560,H=420;var tot=FOLDS1.reduce(function(a,f){return a+f[0];},0);
  function draw(){var k=+inp.value;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    // 카디건 몸판
    el('path',{d:'M170,70 Q260,50 350,70 L380,390 L140,390Z',fill:'#D4B48A',stroke:SH.ink,'stroke-width':2.4},s);
    el('path',{d:'M170,74 L130,200 L150,300 L182,296 L190,210Z',fill:'#D4B48A',stroke:SH.ink,'stroke-width':2.2},s);
    el('path',{d:'M350,74 L390,200 L372,300 L340,296 L332,210Z',fill:'#D4B48A',stroke:SH.ink,'stroke-width':2.2},s);
    el('path',{d:'M236,62 L260,170 L284,62',fill:'#fbfbfd',stroke:SH.ink,'stroke-width':2},s);
    var sum=0;FOLDS1.forEach(function(f,i){var on=i<k;if(on)sum+=f[0];foldLine(s,f[2],on?C.teal:'#b7a58a',on?1.2+f[0]*0.55:1.2,on?1:0.55);});
    // 막대
    var bx=410,bw=80;ktxt(s,bx,24,'Сила складок (по убыванию)',{size:12.5,fill:C.ink,weight:700});
    FOLDS1.forEach(function(f,i){var on=i<k;el('rect',{x:bx,y:34+i*30,width:f[0]/9*bw,height:18,rx:3,fill:on?C.teal:'#dfe4ea'},s);ktxt(s,bx+f[0]/9*bw+4,48+i*30,f2(f[0],1)+' '+f[1],{size:11.5,fill:on?C.ink:C.muted});});
    var pct=sum/tot*100;el('rect',{x:20,y:400,width:380,height:10,rx:5,fill:'#e3e8ee'},s);el('rect',{x:20,y:400,width:380*pct/100,height:10,rx:5,fill:C.orange},s);
    ktxt(s,20,392,'Заданное соотношение '+f2(pct,0)+'%',{size:13,fill:C.ink,weight:700});
    out(h).innerHTML='Крупное <b>'+k+'</b> шт., сумма интенсивностей '+f2(sum,1)+' ÷ всего '+tot+' = <b>'+f2(pct,1)+'%</b>'+(k===3?' — здесь присутствуют все три типа: сборка, натяжение и провисание.':'')+(pct>=95?' остальное — почти декоративные элементы.':'');}
  onIn(inp,draw);draw();};

P.p1_detail=function(h){var inp=ctl(h).querySelector('input'),mode='anime',W=560,H=400;var RANGE={simple:[1,3,'Простой ветер'],anime:[3,6,'Аниме-стиль'],real:[6,9,'Реалистичный стиль']};
  var LINES=['M200,120 Q214,170 206,220','M318,120 Q306,170 314,220','M150,170 Q166,178 182,170','M370,170 Q354,178 338,170','M240,96 Q250,110 262,98','M224,160 Q232,190 226,210','M290,150 Q296,176 292,206','M180,206 Q190,214 198,206','M330,206 Q340,214 348,208','M256,190 Q262,204 256,216'];
  seg(h,'button',function(b){mode=b.dataset.m;draw();});
  function draw(){var n=+inp.value;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    el('path',{d:'M170,80 Q260,60 350,80 L362,236 L158,236Z',fill:'#F4F2EE',stroke:SH.ink,'stroke-width':2.4},s);
    el('path',{d:'M170,84 L130,210 L160,214 L188,140Z M350,84 L390,210 L360,214 L332,140Z',fill:'#F4F2EE',stroke:SH.ink,'stroke-width':2.2},s);
    // 치마
    var pleats=Math.max(0,Math.round(n*1.8));el('path',{d:'M158,236 L362,236 L404,380 L116,380Z',fill:'#34363F',stroke:SH.ink,'stroke-width':2.4},s);
    if(n>3)el('path',{d:'M150,258 Q260,272 370,258',fill:'none',stroke:'#c8cad6','stroke-width':1.6},s);
    for(var i=1;i<=pleats;i++){var t=i/(pleats+1);el('line',{x1:158+t*204,y1:240,x2:116+t*288,y2:376,stroke:'#8d90a0','stroke-width':1.3},s);}
    for(var j=0;j<Math.min(n,LINES.length);j++)foldLine(s,LINES[j],'#8a8578',1.8);
    if(n>=7){foldLine(s,'M260,84 L260,236','#b5ae9e',1.2);foldLine(s,'M188,140 L182,236 M332,140 L338,236','#b5ae9e',1.2);}
    var r=RANGE[mode],st=n<r[0]?'Ощущение пластика (слишком мало)':n>r[1]?'Ощущение копирования (слишком много)':'Оптимально';
    ktxt(s,20,30,r[2]+' Подходящий отрезок '+r[0]+'~'+r[1],{size:13,fill:C.ink,weight:700});
    out(h).innerHTML='Объём информации <b>'+n+'</b> · Линия плиссированной юбки '+pleats+'Строка → '+r[2]+' относительно <b>'+st+'</b>'+(n<=3?' · Убрав линию вздутия на талии, одежда выглядит прилегающей к телу, а юбка воспринимается как единое целое.':'')+(n>=7?' · Видны даже линии швов.':'');}
  onIn(inp,draw);draw();};

P.p1_order=function(h){var W=520,H=420;var done=[],warn='';
  var bs=ctl(h).querySelectorAll('button');bs.forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.s;if(v==='r'){done=[];warn='';draw();return;}v=+v;if(done.indexOf(v)>=0)return;
    if(v!==done.length)warn='Порядок нарушен! Сейчас '+['① Свободно падающий · заранее заданный','② Объём','③ Островок','④ Тёмная вторичная тень','⑤ Итог'][done.length]+' Ваша очередь. Если сначала добавить тёмную тень, широкой тени будет некуда лечь.';else warn='';
    done.push(v);draw();});});
  function draw(){var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var T=torso(s,{cx:260,top:120,col:'#D4B48A',pants:false,len:240});
    var on=function(i){return done.indexOf(i)>=0;};var sh='#9c7f5c',sh2='#6e573c';
    if(on(0)){el('path',{d:'M222,124 Q260,150 298,124 L292,140 Q260,160 228,140Z',fill:sh,opacity:.85},s);el('path',{d:'M175,152 L195,170 L190,200 L172,190Z',fill:sh,opacity:.8},s);}
    if(on(1)){el('path',{d:'M330,140 Q350,150 355,138 L343,360 L320,360 Q330,250 330,140Z',fill:sh,opacity:.8},s);}
    if(on(2)){[[240,220],[275,262],[230,300],[290,320]].forEach(function(p){el('path',{d:'M'+p[0]+','+p[1]+' q10,-6 18,4 q-8,12 -18,-4Z',fill:sh,opacity:.85},s);});}
    if(on(3)){el('path',{d:'M340,170 L346,174 L338,330 L332,330Z',fill:sh2},s);el('path',{d:'M226,130 Q260,146 294,130 L292,134 Q260,150 228,134Z',fill:sh2},s);}
    if(on(4)){el('path',{d:'M200,150 Q220,140 236,150',fill:'none',stroke:'#fff7e8','stroke-width':4,opacity:.9},s);}
    var order=done.every(function(v,i){return v===i;});
    ktxt(s,20,30,'Порядок наложения: '+(done.length?done.map(function(v){return ['①','②','③','④','⑤'][v];}).join(' → '):'(пока нет)'),{size:13,fill:order?C.ink:C.red,weight:700});
    out(h).innerHTML=(warn?'<span class="alert">'+warn+'</span> ':'')+(done.length===5&&order?'<b>Пять этапов завершены!</b> Мелкие тени аккуратно легли поверх широкой тени.':done.length===5?'Готово, но порядок перепутан. Нажмите «С начала» и пройдите шаги по порядку.':'Нажмите, чтобы перейти к следующему шагу.');}
  draw();};

P.p1_blur=function(h){var c=ctl(h),inp=c.querySelector('input[type=range]'),chk=c.querySelector('input[type=checkbox]'),W=520,H=300;var cv=canvasOf(h,W,H),ctx=cv.getContext('2d');
  function draw(){var r=+inp.value,w=r*0.35,PX=22;ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);
    function shape(x0,rad,label){var wpx=rad*0.35*PX,R=rad*PX/2+20;var cx=x0+110,y0=50,y1=230;
      for(var x=cx-R;x<=cx+R;x++){var u=(x-cx)/R;if(Math.abs(u)>1)continue;var nx=u;var lam=-0.6*nx+0.8*Math.sqrt(1-nx*nx);var term=0.15;var dist=(lam-term);var soft=wpx/R;var t=clamp(0.5+dist/(soft+0.001),0,1);
        for(var y=y0;y<y1;y+=2){var base=chk.checked?lerp(1,0.86,(y-y0)/(y1-y0)):1;var v=lerp(0.55,1,t)*base;ctx.fillStyle=rgb([212*v,180*v,138*v]);ctx.fillRect(x,y,1.2,2);}}
      ctx.strokeStyle='#2a2230';ctx.lineWidth=2;ctx.strokeRect(cx-R,y0,2*R,y1-y0);ctx.fillStyle='#16212b';ctx.font='13px '+KFONT;ctx.textAlign='center';ctx.fillText(label+' · Размытая ширина '+f2(rad*0.35,2)+' см',cx,y1+22);}
    shape(10,1,'Острая складка (радиус 1)');shape(270,r,'Радиус '+r);
    out(h).innerHTML='Полупрозрачная ширина = '+r+' × 0.35 = <b>'+f2(w,2)+'см</b> (относительно левой стороны, 0,35 см <b>'+f2(w/0.35,1)+' раза</b>)'+(chk.checked?' · Градиент фона ещё раз подчёркивает объём по вертикали.':'');}
  onIn(inp,draw);chk.addEventListener('change',draw);draw();};

/* ===================== 2부 ===================== */
P.p2_ease=function(h){var inp=ctl(h).querySelector('input');var api;var last={};
  function setup(cl){var e=+inp.value/100;var nx=cl.nx,sp=cl.sp,half=(nx-1)/2*sp/(1+e);cl.pin={};
    for(var i=0;i<nx;i+=1){if(i%3!==0&&i!==nx-1)continue;var k=cl.idx(i,0);var x=-half+i*(2*half/(nx-1));cl.pin[k]=[x,0,0];cl.p[k]=cl.pin[k].slice();cl.o[k]=cl.pin[k].slice();}}
  function opts(){return {g:0.012,stiff:0.25,report:function(cl){var e=+inp.value;var f=cl.folds();var body=84;out(h).innerHTML='Припуск на свободу <b>'+e+'%</b> · Если обхват тела 84 см, обхват одежды '+f2(body*(1+e/100),1)+'см, остаток ткани <b>'+f2(body*e/100,1)+'см</b> · изгиб нижних складок <b>'+f+'</b> шт.'+(e<=10?' — ткани остаётся мало, поэтому почти ровно.':e>=30?' — лишняя ткань провисает и образует крупные складки.':'');}};}
  api=runCloth(h,setup,opts);inp.addEventListener('change',function(){api.reset();});};

var POSE2={stand:{c:[[-1,0],[1,0]],f:[[[-90,40],[-80,190]],[[90,40],[86,190]],[[-30,60],[-36,200]]],t:'Стойка «смирно»: плечи — единственная крупная точка контакта → складки провисания стекают вниз.',hem:0},
 up:{c:[[-1,-14],[1,-14],[-0.82,30],[0.82,30]],f:[[[-70,20],[-40,40]],[[70,20],[40,40]],[[-80,60],[-60,120]],[[80,60],[60,120]]],t:'Поднятие рук: складки собираются на плечах, одежда подтягивается вверх, живот становится плоским, а низ поднимается.',hem:22},
 cross:{c:[[-0.4,120],[0.4,118],[-1,0],[1,0]],f:[[[-90,40],[-30,118]],[[90,40],[30,116]],[[-60,150],[-30,128]],[[60,150],[30,126]]],t:'Скрещённые руки: место касания рук — точка контакта → складки собираются к рукам.',hem:6},
 arch:{c:[[-0.9,190],[0.9,190],[-1,0],[1,0]],f:[[[-40,60],[-80,180]],[[40,60],[80,180]],[[0,70],[-60,186]],[[0,70],[60,186]]],t:'Прогиб в талии: талия — точка контакта → складки тянутся от груди и подмышек к талии, низ немного поднимается.',hem:10},
 pinch:{c:[[0.3,222],[-1,0]],f:[[[-90,30],[28,216]],[[-40,90],[26,214]],[[60,120],[32,212]]],t:'Захват подола: пальцы — точка касания → от плеча к этой точке собираются косые складки натяжения.',hem:0}};
P.p2_contacts=function(h){var pose='stand',W=520,H=440;seg(h,'button',function(b){pose=b.dataset.p;draw();});
  function draw(){var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var p=POSE2[pose];var top=pose==='up'||pose==='arch'?200:150;
    var T=torso(s,{cx:260,top:top,pose:pose,hair:'#E9909A',hemUp:p.hem,len:230});
    p.f.forEach(function(f){arrow(s,260+f[0][0],top+f[0][1],260+f[1][0],top+f[1][1],C.purple,2.4);});
    p.c.forEach(function(c){var x=260+c[0]*T.sw*0.92,y=top+c[1]+(c[1]===0?10:0);dot2(s,x,y);});
    out(h).innerHTML=p.t+' · Точки соприкосновения <b>'+p.c.length+'</b> мест'+(p.hem?', низ примерно '+Math.round(p.hem/8)+'см вверх':'');}
  draw();};

P.p2_hem=function(h){var c=ctl(h),inp=c.querySelector('input'),body='mid',W=540,H=420;
  c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){c.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');body=b.dataset.b;inp.value={slim:1,mid:4,muscle:6}[body];draw();});});
  function draw(){var d=+inp.value,L=30,rise=2*Math.sqrt(Math.pow(L/2,2)+d*d)-L,S=10;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var x0=200,y0=50,yb=y0+L*S;// 몸 단면(옆)
    var bump=body==='muscle'?'M'+x0+','+y0+' Q'+(x0+d*S*1.2)+','+(y0+60)+' '+(x0+d*S)+','+(y0+110)+' Q'+(x0+d*S*0.4)+','+(y0+180)+' '+(x0+8)+','+(yb)+'':'M'+x0+','+y0+' Q'+(x0+d*S*1.15)+','+(y0+L*S/2)+' '+x0+','+yb;
    el('path',{d:bump+' L'+(x0-90)+','+yb+' L'+(x0-90)+','+y0+'Z',fill:SH.sk,stroke:SH.ink,'stroke-width':2},s);
    // 옷 선: 어깨 → 튀어나온 점 → 아래
    var px=x0+d*S+6,py=y0+L*S/2;var hy=yb-rise*S;
    el('path',{d:'M'+(x0+4)+','+y0+' L'+px+','+py+' L'+(x0+4+d*S*0.15)+','+hy,fill:'none',stroke:C.teal,'stroke-width':4,'stroke-linejoin':'round'},s);
    el('line',{x1:x0+4,y1:y0,x2:x0+4,y2:yb,stroke:'#b9c0ca','stroke-dasharray':'5 5','stroke-width':2},s);
    el('line',{x1:x0+20,y1:yb,x2:x0+120,y2:yb,stroke:C.muted,'stroke-width':1.5},s);el('line',{x1:x0+20,y1:hy,x2:x0+120,y2:hy,stroke:C.orange,'stroke-width':1.5},s);
    if(rise>0.2)arrow(s,x0+110,yb,x0+110,hy+4,C.orange,2);ktxt(s,x0+126,(yb+hy)/2+4,'Подол '+f2(rise,2)+' см ↑',{size:13,fill:C.orange,weight:700});
    if(d>0){dot2(s,px,py,7);ktxt(s,px+12,py-8,'Новая точка контакта',{size:12,fill:SH.hot});foldLine(s,'M'+px+','+(py+8)+' Q'+(px-6)+','+(py+50)+' '+(px-10)+','+(py+90),C.purple,2);}
    ktxt(s,20,24,'Сечение сбоку · от плеча до подола 30 см',{size:12.5,fill:C.ink});
    out(h).innerHTML='2 × √(15² + '+d+'²) − 30 = <b>'+f2(rise,2)+'см вверх · '+({slim:'Худощавое телосложение: точек касания мало, поэтому провисающих складок немного',mid:'Среднее телосложение: провисающие складки под выступающими местами',muscle:'Мускулистый тип: точки контакта — грудные мышцы и плечи, излишек ткани скапливается на талии'})[body];}
  onIn(inp,draw);draw();};

P.p2_shade=function(h){var c=ctl(h),inp=c.querySelector('input'),mode='shade',W=540,H=400;seg(h,'button',function(b){mode=b.dataset.m;draw();});
  function draw(){var a=+inp.value;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var Lx=Math.sin(rad(a)),Ly=Math.cos(rad(a));
    // 단면
    var x0=40,x1=500,yb=120,A=26,N=5;var pts=[];for(var x=x0;x<=x1;x+=2){var u=(x-x0)/(x1-x0)*N*2*Math.PI;pts.push([x,yb-A*(0.5+0.5*Math.sin(u-Math.PI/2))]);}
    for(var i=1;i<pts.length;i++){var p=pts[i-1],q=pts[i];var tx=q[0]-p[0],ty=q[1]-p[1],l=Math.hypot(tx,ty);var nx=ty/l,ny=-tx/l;if(ny>0){nx=-nx;ny=-ny;}var br=nx*(-Lx)+(-ny)*Ly;// 빛은 위(−y)에서
      el('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:br<0.75?'#6b4fb0':'#d9d2ee','stroke-width':6},s);}
    var lx=270-Lx*80,ly=20;arrow(s,lx,ly,lx+Lx*50,ly+Ly*40,C.orange,3);ktxt(s,lx-30,16,'Свет',{size:13,fill:C.orange,weight:700});
    ktxt(s,40,150,'Сечение складок — тёмно-фиолетовый означает склон тени',{size:12,fill:C.muted});
    // 앞에서 본 모습
    el('rect',{x:40,y:170,width:460,height:210,fill:'#fbfbfd',stroke:SH.ink,'stroke-width':2},s);var lines=0;
    for(var k=0;k<N;k++){var cx=x0+(k+0.5)*(x1-x0)/N;var side=a<0?1:-1;
      if(mode!=='line'){var sx=cx+side*6;el('path',{d:'M'+sx+',190 q'+(side*16)+',90 '+(side*4)+',170 q'+(side*-10)+',-80 '+(side*-4)+',-170Z',fill:'#c9c2e6',opacity:Math.abs(a)<5?0.3:0.95},s);}
      if(mode!=='shade'){foldLine(s,'M'+cx+',186 q6,90 0,180','#5a5470',2);lines++;}}
    out(h).innerHTML='Свет '+(a<0?'Слева':a>0?'Справа':'Прямо над')+(a===0?' — склоны с обеих сторон похожи, поэтому складка выглядит слабо.':' → тень каждой горы <b>'+(a<0?'Справа':'Слева')+' склон</b>')+' · Линия '+lines+'Строка'+(mode==='line'?' — пять линий имеют одинаковый вес, поэтому выглядит сложно.':mode==='shade'?' — выпуклость видна даже без линий.':'');}
  onIn(inp,draw);draw();};

/* ===================== 3부 ===================== */
P.p3_wave=function(h){var c=ctl(h),inp=c.querySelector('input'),W=540,H=320;
  c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){c.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');inp.value={knit:1,shirt:1.5,coat:3}[b.dataset.t];draw();});});
  function draw(){var t=+inp.value,lam=3*Math.pow(t,0.75),n=30/lam;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var x0=30,x1=510,S=(x1-x0)/30,A=6+lam*3.2;var d='',d2='';for(var x=0;x<=30;x+=0.05){var y=160-A*Math.sin(x/lam*2*Math.PI);d+=(x?'L':'M')+(x0+x*S)+','+y;d2+=(x?'L':'M')+(x0+x*S)+','+(y+4+t*3);}
    el('path',{d:d+' '+d2.replace('M','L').split('L').reverse().filter(Boolean).map(function(q,i){return (i?'L':'L')+q;}).join(''),fill:'#D4B48A',stroke:'none',opacity:.6},s);
    el('path',{d:d,fill:'none',stroke:SH.ink,'stroke-width':2},s);el('path',{d:d2,fill:'none',stroke:SH.ink,'stroke-width':2},s);
    arrow(s,6,160,26,160,C.purple,3);arrow(s,534,160,514,160,C.purple,3);
    for(var k=0;k<=Math.floor(n);k++){var xx=x0+k*lam*S;if(xx>x1)break;el('line',{x1:xx,y1:250,x2:xx,y2:262,stroke:C.teal,'stroke-width':2},s);}
    el('line',{x1:x0,y1:256,x2:x1,y2:256,stroke:C.teal,'stroke-width':1.5},s);ktxt(s,270,284,'Ширина 30 см · шаг складок '+f2(lam,2)+' см',{size:13,anchor:'middle',fill:C.ink});
    out(h).innerHTML='Толщина <b>'+t+' раза</b> → интервал = 3 × '+t+'^(3/4) = <b>'+f2(lam,2)+' см</b> ('+f2(Math.pow(t,0.75),2)+' раза) · на ширине 30 см примерно <b>'+Math.round(n)+'</b> шт.';}
  onIn(inp,draw);draw();};

P.p3_diamond=function(h){var inp=ctl(h).querySelector('input'),W=300,H=220;var cv=canvasOf(h,W,H,520),ctx=cv.getContext('2d');
  function g(u,k){var c=Math.cos(u);var sq=c>=0?1:-1;var soft=Math.max(-1,Math.min(1,c*(1+k*12)));return lerp(c,soft,k);}
  function draw(){var k=+inp.value/100;var img=ctx.createImageData(W,H),D=img.data;var dark=0,tot=0;
    for(var y=0;y<H;y++)for(var x=0;x<W;x++){var u=(x+0.75*y)*0.075,v=(x-0.75*y)*0.075+1.3;var val=g(u,k)+g(v,k);var sh=val<-0.9;tot++;if(sh)dark++;
      var col=sh?[178,170,206]:[244,242,238];var i=(y*W+x)*4;D[i]=col[0];D[i+1]=col[1];D[i+2]=col[2];D[i+3]=255;}
    ctx.putImageData(img,0,0);
    out(h).innerHTML='Излом <b>'+Math.round(k*100)+'</b> → Форма тени: <b>'+(k<0.35?'Округлые комки (трикотаж·джерси)':k<0.7?'Полуугловатая форма':'Угловатый ромб (рубашка·костюм)')+'</b> · Темнее только там, где пересекаются склоны теней складок в двух направлениях · Площадь тени '+Math.round(dark/tot*100)+'%';}
  onIn(inp,draw);draw();};

var MEM={knit:[0.02,'Трикотаж'],shirt:[0.05,'Рубашка'],coat:[0.1,'Шерстяное пальто']};
P.p3_memory=function(h){var c=ctl(h),inp=c.querySelector('input'),mat='coat',W=540,H=360;
  c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){c.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');mat=b.dataset.t;draw();});});
  function draw(){var n=+inp.value,p=MEM[mat][0],m=1-Math.pow(1-p,n);var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var col=mat==='coat'?'#8a6a4a':mat==='shirt'?'#f4f6fb':'#D4B48A';
    el('path',{d:'M30,70 L300,70 Q312,100 300,130 L30,130Z',fill:col,stroke:SH.ink,'stroke-width':2.4},s);ktxt(s,40,58,'Руки в стороны · локти по центру',{size:12,fill:C.muted});
    for(var i=0;i<4;i++){var x=150+i*9;el('path',{d:'M'+x+',76 q6,12 0,24 q-6,12 0,24',fill:'none',stroke:SH.ink,'stroke-width':1.6,opacity:m},s);el('path',{d:'M'+(x+3)+',80 q8,10 2,20 q-6,10 0,18 q-4,-10 -2,-18Z',fill:'#5a4630',opacity:m*0.55},s);}
    // 곡선
    var gx=330,gy=40,gw=190,gh=140;el('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#fff',stroke:'#d5dbe2'},s);
    Object.keys(MEM).forEach(function(kk){var d='';for(var t=0;t<=30;t++){var v=1-Math.pow(1-MEM[kk][0],t);d+=(t?'L':'M')+(gx+t/30*gw)+','+(gy+gh-v*gh);}el('path',{d:d,fill:'none',stroke:kk===mat?C.orange:'#c3cad4','stroke-width':kk===mat?3:1.5},s);});
    el('circle',{cx:gx+n/30*gw,cy:gy+gh-m*gh,r:5,fill:C.orange},s);ktxt(s,gx,gy+gh+18,'Число сгибаний 0 → 30',{size:11.5});ktxt(s,gx,gy-6,'Оставшийся след',{size:11.5});
    ktxt(s,30,200,MEM[mat][1]+' · p = '+p,{size:14,fill:C.ink,weight:700});
    out(h).innerHTML='Оставшийся след = 1 − (1 − '+p+')<sup>'+n+'</sup> = <b>'+f2(m,2)+'</b>'+(m>0.5?' — даже когда рука распрямлена, след отчётливый. Слегка добавляем волнистую тень.':m>0.2?' — остаётся слабый след.':' — почти гладко.');}
  onIn(inp,draw);draw();};

var SOFT={blouse:1.5,shirt:1,knit:1.5,vest:0.5,jacket:0.5,cardigan:1.5};var NAME3={blouse:'Блузка',shirt:'Рубашка',knit:'Трикотаж',vest:'Жилет',jacket:'Куртка',cardigan:'Кардиган',none:'Нет'};
P.p3_layers=function(h){var c=ctl(h),sel=c.querySelectorAll('select'),chk=c.querySelector('input'),W=540,H=300;
  function draw(){var inn=sel[0].value,outr=sel[1].value,bent=chk.checked;var sc=bent?4:2;var reg=[];
    var hasSleeve=outr==='jacket'||outr==='cardigan';
    if(outr==='none'){reg.push([NAME3[inn]+' рукав',sc,SOFT[inn]]);reg.push([NAME3[inn]+' корпус',1,SOFT[inn]]);}
    else{if(hasSleeve)reg.push([NAME3[outr]+' рукав',sc,SOFT[outr]]);else reg.push([NAME3[inn]+' рукав',sc,SOFT[inn]]);reg.push([NAME3[outr]+' корпус',1,SOFT[outr]]);}
    var H2=70+reg.length*70;var s=svgOf(h,W,H2);el('rect',{x:0,y:0,width:W,height:H2,fill:'#fbfcfd'},s);var mx=0,best='';var tot=0;
    reg.forEach(function(r,i){var v=r[1]*r[2];tot+=v;if(v>mx){mx=v;best=r[0];}el('rect',{x:170,y:40+i*70,width:v/6*330,height:36,rx:6,fill:i===0?C.teal:C.purple},s);ktxt(s,160,64+i*70,r[0],{size:13,anchor:'end',fill:C.ink});ktxt(s,176+v/6*330,64+i*70,r[1]+' × '+r[2]+' = '+f2(v,2),{size:12.5,fill:C.ink});});
    ktxt(s,20,24,'Ожидаемое число складок на видимом участке (точки касания × мягкость)',{size:12.5,fill:C.muted});
    out(h).innerHTML='Больше всего складок собирается здесь: <b>'+best+'</b>('+f2(mx,2)+')'+(outr==='vest'?' · У жилета нет рукавов, поэтому точка соприкосновения только одна — на плече.':'')+(!bent?' · Если выпрямить руку, точки соприкосновения у рукава уменьшаются до 2.':'');}
  sel.forEach(function(x){x.addEventListener('change',draw);});chk.addEventListener('change',draw);chk.checked=true;draw();};

/* ===================== 4부 ===================== */
P.p4_skirt=function(h){var c=ctl(h),ins=c.querySelectorAll('input[type=range]'),chk=c.querySelector('input[type=checkbox]'),W=540,H=400;
  function draw(){var v=+ins[0].value,ph=+ins[1].value/100,lift=2*v*v;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var cx=250,wy=110,hemY=300-lift*3,sw=Math.sin(ph*2*Math.PI);
    // 다리
    var fl=[cx+40*sw,380],bl=[cx-40*sw,380];el('line',{x1:cx+10,y1:250,x2:fl[0],y2:fl[1],stroke:'#2a2230','stroke-width':22,'stroke-linecap':'round'},s);el('line',{x1:cx-10,y1:250,x2:bl[0],y2:bl[1],stroke:'#2a2230','stroke-width':22,'stroke-linecap':'round'},s);
    // 치마(옆에서, 오른쪽으로 걷는 중): 앞쪽은 다리에 걸리고 뒤쪽은 흐름
    var back=cx-60-lift*2.2,front=cx+56;var hem=[];for(var i=20;i>=0;i--){var t=i/20;var x=lerp(back,front,t);var y=hemY+Math.sin(t*Math.PI*3+ph*6)*(2+lift*0.9)*(1-t*0.6);hem.push(x.toFixed(1)+','+y.toFixed(1));}
    el('path',{d:'M'+(cx-34)+','+wy+' L'+(cx+34)+','+wy+' L'+hem.join(' L')+' Z',fill:'#34363F',stroke:SH.ink,'stroke-width':2.2},s);
    el('path',{d:'M'+(cx-30)+','+(wy+30)+' L'+(cx+30)+','+(wy+30),stroke:'#8d90a0','stroke-width':1.5},s);ktxt(s,cx+40,wy+30,'Шов — отсюда начинается вздутие',{size:11.5});
    // 앞치마 프릴(앞쪽 밑단 근처)
    for(var k=0;k<6;k++){var t2=k/5;var x0=lerp(cx-10,front-4,t2),y0=hemY-26;var ang=chk.checked?lerp(-0.25,0.45,t2):lerp(0.45,-0.25,t2);el('line',{x1:x0,y1:y0,x2:x0+Math.sin(ang)*22,y2:y0+Math.cos(ang)*22,stroke:'#f4f2ee','stroke-width':3},s);}
    if(v>0)[0,1,2].forEach(function(k){arrow(s,cx+150,hemY-60+k*20,cx+110,hemY-60+k*20+6,'#9fb4d8',2);});ktxt(s,cx+120,hemY-80,'Воздух',{size:12,fill:'#5f7fb8'});
    arrow(s,40,40,100,40,C.ink,2);ktxt(s,40,30,'Направление ходьбы',{size:12});
    out(h).innerHTML='Подъём = 2 × '+v+'² = <b>'+f2(lift,1)+' см</b>'+(v>0?' · Подол идёт волной назад.':' · Если стоять, ложится прямо.')+(chk.checked?' Оборка следует направлению, в котором расходится юбка.':' <span class="alert">Оборки наклонены против расклёша — выглядит странно.</span>');}
  ins.forEach(function(i){onIn(i,draw);});chk.addEventListener('change',draw);draw();};

P.p4_pleats=function(h){var c=ctl(h),inp=c.querySelector('input'),mode='side',W=540,H=420;seg(h,'button',function(b){mode=b.dataset.m;draw();});
  function draw(){var phi=rad(+inp.value),N=16,R=110,cx=270,cy=130;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    ktxt(s,20,24,'Юбка сверху (нижняя часть — зритель)',{size:12,fill:C.muted});var vis=0,cols=[];
    for(var i=0;i<N;i++){var a=i/N*2*Math.PI;var a2=(i+1)/N*2*Math.PI;var dir=mode==='side'?1:(i%2?1:-1);
      var p1=[cx+Math.sin(a)*R,cy+Math.cos(a)*R],p2=[cx+Math.sin(a2)*R,cy+Math.cos(a2)*R],pin=[cx+Math.sin(a+(dir>0?0.6:0.4)*(a2-a))*(R-16),cy+Math.cos(a+(dir>0?0.6:0.4)*(a2-a))*(R-16)];
      // 바깥 면 p1→pin? 톱니: p1 → pin(안쪽) → p2
      var nOut=a+(a2-a)/2,nBack=nOut+dir*rad(70);var seeO=Math.cos(nOut-phi)>0,seeB=Math.cos(nBack-phi)>0&&Math.cos(nOut-phi)>-0.2;
      el('path',{d:'M'+p1+' L'+pin+' L'+p2,fill:'none',stroke:'#34363F','stroke-width':2},s);
      if(seeB&&Math.cos(nOut-phi)>-0.2){el('line',{x1:(dir>0?pin:p1)[0],y1:(dir>0?pin:p1)[1],x2:(dir>0?p2:pin)[0],y2:(dir>0?p2:pin)[1],stroke:C.blue,'stroke-width':4},s);vis++;}
      var xs=Math.sin(nOut-phi);if(Math.cos(nOut-phi)>0)cols.push([xs,seeB,dir]);}
    var ex=cx+Math.sin(phi)*(R+70),ey=cy+Math.cos(phi)*(R+70);el('circle',{cx:ex,cy:ey,r:9,fill:C.orange},s);ktxt(s,ex+12,ey+4,'Глаз',{size:12,fill:C.orange});
    // 앞에서 본 띠
    var y0=290,y1=400,x0=60,x1=480;el('rect',{x:x0,y:y0,width:x1-x0,height:y1-y0,fill:'#34363F'},s);cols.sort(function(p,q){return p[0]-q[0];});
    cols.forEach(function(cc){var x=lerp(x0,x1,(cc[0]+1)/2);el('line',{x1:x,y1:y0,x2:x,y2:y1,stroke:'#8d90a0','stroke-width':1.2},s);if(cc[1])el('rect',{x:x+(cc[2]>0?0:-9),y:y0,width:9,height:y1-y0,fill:'#1d2030'},s);});
    ktxt(s,x0,y0-8,'Вид спереди — задняя сторона с видимой чёрной полосой (тень)',{size:12,fill:C.muted});
    out(h).innerHTML=(mode==='side'?'Складывание в одном направлении':'Встречная складка')+' · видимая изнанка <b>'+vis+'</b> шт.'+(mode==='side'?' — все они направлены в одну сторону. Если повернуть направление взгляда, это будет видно на противоположной половине.':' — на обеих сторонах задней части видна пара.');}
  onIn(inp,draw);draw();};

P.p4_bend=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=380;
  function draw(){var th=+ins[0].value,T=+ins[1].value,diff=T*rad(th);var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var S=6,jx=290,jy=230,len=190,r=T*S/2;var a=rad(th);
    // 위팔(왼쪽 수평), 아래팔(회전)
    var ux=jx-len,ex=jx+Math.cos(-a)*len,ey=jy+Math.sin(-a)*len;
    el('line',{x1:ux,y1:jy,x2:jx,y2:jy,stroke:'#34363F','stroke-width':T*S,'stroke-linecap':'round'},s);el('line',{x1:jx,y1:jy,x2:ex,y2:ey,stroke:'#34363F','stroke-width':T*S,'stroke-linecap':'round'},s);
    // 안쪽(위) 모임 주름, 바깥(아래) 당김
    var nG=Math.max(0,Math.round(diff/3));for(var i=0;i<nG;i++){var t=(i+1)/(nG+1);var ang=-a*t;var px=jx+Math.cos(ang+Math.PI/2*-1)*0+Math.cos(ang)*(-14+28*t),py=jy-r+4;
      foldLine(s,'M'+(jx-30+i*10)+','+(jy-r+2)+' q4,'+(10+t*6)+' 8,0','#c9ccd6',2);}
    if(th>10){foldLine(s,'M'+(jx-70)+','+(jy+r-4)+' L'+(jx-6)+','+(jy+r-2),'#9aa0b4',1.6);foldLine(s,'M'+(jx+40*Math.cos(-a))+','+(jy+40*Math.sin(-a)+r-4)+' L'+(jx+6)+','+(jy+r-2),'#9aa0b4',1.6);}
    el('path',{d:'M'+(jx-r)+','+jy+' A'+r+','+r+' 0 0 0 '+(jx+r*Math.cos(Math.PI/2-a)*0+r*Math.sin(a)*0+r)+','+jy,fill:'none'},s);
    ktxt(s,40,jy-r-40,'Внутри: количество складок сбора '+nG+'Строка',{size:13,fill:C.teal,weight:700});ktxt(s,40,jy+r+30,'Снаружи: натяжение к суставу',{size:13,fill:C.purple,weight:700});
    out(h).innerHTML='Разница в длине = '+T+' × '+f2(rad(th),3)+' = <b>'+f2(diff,1)+' см</b>'+(th===0?' — если выпрямить, разницы не будет.':' — ткань остаётся внутри, а снаружи её не хватает, поэтому натянуто.');}
  ins.forEach(function(i){onIn(i,draw);});draw();};

P.p4_props=function(h){var cks=ctl(h).querySelectorAll('input'),W=520,H=460;
  function draw(){var on={};cks.forEach(function(x){on[x.dataset.k]=x.checked;});var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var top=150;var T=torso(s,{cx:260,top:top,hair:'#1E1B22',col:'#fbfbfd',len:on.tuck?200:240});var cx=260,list=[];
    if(on.tuck){el('rect',{x:cx-T.hip-4,y:T.y2-4,width:2*T.hip+8,height:12,fill:'#3a2a1e'},s);[-50,-20,20,50].forEach(function(dx){foldLine(s,'M'+(cx+dx)+','+(T.y2-34)+' q'+(dx>0?6:-6)+',16 0,28',C.purple,2);});dot2(s,cx-T.hip+10,T.y2+2,6);dot2(s,cx+T.hip-10,T.y2+2,6);list.push('Рубашка заправлена: ремень — точка контакта, ткань скапливается у талии');}
    else{[-50,40].forEach(function(dx){foldLine(s,'M'+(cx+dx)+','+(top+40)+' q'+(dx>0?-4:4)+',100 0,190',C.purple,2);});list.push('Рубашка навыпуск: от плеча до подола длинно провисает');}
    if(on.bag){var sx=cx-T.sw+16,sy=top+12;el('line',{x1:sx,y1:sy,x2:cx+T.hip+30,y2:top+250,stroke:'#7a4b2a','stroke-width':9},s);el('rect',{x:cx+T.hip+10,y:top+240,width:70,height:56,rx:8,fill:'#a0683e',stroke:SH.ink,'stroke-width':2},s);dot2(s,sx,sy);
      [[30,40],[60,24],[46,70]].forEach(function(d){arrow(s,sx+4,sy+8,sx+d[0],sy+d[1]+20,C.purple,2);});list.push('Сумка через плечо: ремень давит на плечо, создавая точку контакта, складки идут к корпусу');}
    if(on.pack){[-1,1].forEach(function(d){el('line',{x1:cx+d*(T.sw-20),y1:top+6,x2:cx+d*(T.sw-14),y2:top+200,stroke:'#2e3442','stroke-width':8},s);dot2(s,cx+d*(T.sw-20),top+8,6);});dot2(s,cx-T.hip+6,top+200,7);dot2(s,cx+T.hip-6,top+200,7);
      [-1,1].forEach(function(d){foldLine(s,'M'+(cx+d*(T.hip-8))+','+(top+196)+' q'+(-d*16)+',-6 '+(-d*28)+',4',C.purple,2);});list.push('Рюкзак: точки касания — лямки и поясница сзади, сборки по бокам талии');}
    if(on.tie){el('path',{d:'M'+cx+','+(top+14)+' L'+(cx-10)+','+(top+28)+' L'+(cx+30)+','+(top+150)+' L'+(cx+40)+','+(top+140)+' L'+(cx+6)+','+(top+26)+'Z',fill:'#8a2b36',stroke:SH.ink,'stroke-width':1.5},s);arrow(s,cx+40,top+144,cx+90,top+170,C.orange,2.4);dot2(s,cx-6,top+12,6);foldLine(s,'M'+(cx-24)+','+(top+10)+' q10,10 18,4',C.purple,2);list.push('Потянуть галстук: тянется только воротник, полотно рубашки почти не меняется');}
    out(h).innerHTML='Изменение точек контакта: '+list.map(function(t){return '<b>'+t.split(':')[0]+'</b>'+t.slice(t.indexOf(':'));}).join(' · ');}
  cks.forEach(function(x){x.addEventListener('change',draw);});draw();};

/* ===================== 5부 ===================== */
var OW={who:{haru:"Haru (adult lab assistant in her early twenties, long straight pink hair with navy streaks and a thick navy streak down the center of the bangs, two round hair buns, blue eyes)",sia:"Sia (adult maid intern in her early twenties, long straight jet-black hair, no headdress, gray eyes)",moa:"Moa (adult maid intern in her early twenties, long ash-beige wavy hair, white frilled headband with a white ribbon over the LEFT ear, amber eyes)",doctor:"the Professor (adult male scientist, dark charcoal spiky hair with a white streak, thick black eyebrows, teal rectangular glasses)"},
 gar:{tee:"a plain white crew-neck t-shirt with rolled-up jeans",cardigan:"a camel knit cardigan over a white blouse",coat:"a thick camel wool coat, double-breasted",vest:"a light blue cotton dress shirt with sleeves rolled up, a gray vest and a black tie",maid:"a charcoal-black long-sleeved maid dress with a long white frilled apron"},
 fit:{fitted:["fitted (about 7% ease), fabric close to the body, only thin tension folds where force is applied","Плотно облегает"],regular:["regular fit (about 15% ease), a few medium folds","Обычно"],loose:["loose oversized fit (about 30% ease), dropped shoulder seams, fabric hanging away from the body with large soft drape folds","Свободность"]},
 mat:{jersey:["soft medium-weight cotton jersey, rounded S-shaped folds, rounded soft shadows","Мягкий трикотаж"],knit:["soft thick knit, broad rounded folds","Трикотаж"],crisp:["crisp cotton, sharp angular folds, diamond- and triangle-shaped shadows","Жёсткий хлопок"],wool:["thick heavy wool, only a few broad folds, matte texture, slight memory creases at the elbows","Толстая шерсть"],silk:["light silk, many fine flowing folds, long drape","Лёгкий шёлк"]},
 act:{stand:["standing relaxed; folds start at the shoulders and drape down by gravity","Стоя"],up:["both arms raised; folds gather at the shoulders, the torso fabric is pulled up and flat, the hem rides up","Поднятие рук"],walk:["walking to the right; the hem lifts slightly and flows backward, the front leg pulls the fabric","Ходьба"],sit:["sitting on a chair; fabric bunches behind the bent knees and inside the elbows, pulled taut over the knees","Сидя"],bag:["carrying a shoulder bag; the strap presses into the shoulder and folds radiate from it toward the chest","Ношение сумки"]},
 light:{ul:"Lighting: soft daylight from the upper left; fold shadows on the lower right side of each fold ridge",ur:"Lighting: soft daylight from the upper right; fold shadows on the lower left side of each fold ridge"}};
function outfitPrompt(o){var parts=[],score=0,miss=[];
  if(o.who)parts.push('Character (keep exactly): '+OW.who[o.who]+'.');
  if(o.gar){parts.push('Outfit: '+OW.gar[o.gar]+'.');score++;}else miss.push('① Тип одежды');
  if(o.fit){parts.push('Fit: '+OW.fit[o.fit][0]+'.');score++;}else miss.push('② Посадка');
  if(o.mat){parts.push('Fabric: '+OW.mat[o.mat][0]+'.');score++;}else miss.push('③ Материал');
  if(o.act){parts.push('Pose and contacts: '+OW.act[o.act][0]+'.');score++;}else miss.push('④ Движение и точки контакта');
  if(o.light){parts.push(OW.light[o.light]+'.');score++;}else miss.push('⑤ Свет и тени складок');
  var neg=['no text','no logos','no watermark'];if(o.neg){neg.push('no revealing clothing','adult proportions, not childlike','no school uniform look');if(o.mat==='wool')neg.push('no fine crumpled wrinkles');if(o.fit==='loose')neg.push('no skin-tight fabric');score++;}else miss.push('⑥ Список запретов');
  parts.push('Negative: '+neg.join(', ')+'.');return {text:parts.join('\n'),score:score,miss:miss};}
function outfitForm(host,onchange){var form=document.createElement('div');form.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px 14px;width:100%';host.appendChild(form);
  var defs=[['who','Персонаж',[['haru','Харu'],['sia','Сия'],['moa','Моа'],['doctor','Доктор']]],['gar','① Тип одежды',[['','(выбрать)'],['tee','Белая футболка'],['cardigan','Кардиган'],['coat','Шерстяное пальто'],['vest','Рубашка и жилет'],['maid','Платье горничной']]],
   ['fit','② Посадка',[['','(выбрать)'],['fitted','Плотно облегает'],['regular','Обычно'],['loose','Свободность']]],['mat','③ Материал',[['','(выбрать)'],['jersey','Мягкий трикотаж'],['knit','Трикотаж'],['crisp','Жёсткий хлопок'],['wool','Толстая шерсть'],['silk','Лёгкий шёлк']]],
   ['act','④ Движение',[['','(выбрать)'],['stand','Стоя'],['up','Поднятие рук'],['walk','Ходьба'],['sit','Сидя'],['bag','Ношение сумки']]],['light','⑤ Свет',[['','(выбрать)'],['ul','Слева вверху'],['ur','Справа вверху']]]];
  var S={};defs.forEach(function(d){var l=document.createElement('label');l.style.cssText='display:flex;flex-direction:column;font-size:14px';l.innerHTML='<span>'+d[1]+'</span>';var sl=document.createElement('select');sl.name=d[0];sl.setAttribute('aria-label',d[1]);d[2].forEach(function(o){var op=document.createElement('option');op.value=o[0];op.textContent=o[1];sl.appendChild(op);});l.appendChild(sl);form.appendChild(l);S[d[0]]=sl;sl.addEventListener('change',onchange);});
  var nl=document.createElement('label');nl.style.cssText='display:flex;gap:6px;align-items:center;font-size:14px';nl.innerHTML='<input type="checkbox" name="neg"> ⑥ Добавить список запретов';form.appendChild(nl);var neg=nl.querySelector('input');neg.addEventListener('change',onchange);
  return function(){var o={};for(var k in S)o[k]=S[k].value;o.neg=neg.checked;return o;};}
P.p5_outfit=function(h){h.innerHTML='';var get=outfitForm(h,draw);var pb=document.createElement('div');pb.className='promptbox';pb.innerHTML='<b>Собранное описание одежды</b><pre aria-live="polite"></pre><button type="button" class="btn">Копировать</button> <span class="hint"></span>';h.appendChild(pb);
  pb.querySelector('button').addEventListener('click',function(){var t=pb.querySelector('pre').textContent,hint=pb.querySelector('.hint');if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){hint.textContent='Скопировано.';},function(){hint.textContent='Выберите и скопируйте вручную.';});else hint.textContent='Выберите и скопируйте вручную.';});
  function draw(){var o=get();var r=outfitPrompt(o);pb.querySelector('pre').textContent=r.text;out(h).innerHTML='Чек-лист <b>'+r.score+' / 6</b>'+(r.miss.length?' · Недостающий фрагмент: '+r.miss.join(', '):' <span class="alert">Все фрагменты на месте!</span>')+(o.mat==='silk'&&o.gar==='coat'?' · <span class="alert">Шёлк на шерстяном пальто? Материалы перепутаны (часть 6, f2).</span>':'');}
  draw();};
window.__lab={outfitPrompt:outfitPrompt};

P.p5_mask=function(h){var ins=ctl(h).querySelectorAll('input'),W=300,H=450;var cv=canvasOf(h,W,H,340),ctx=cv.getContext('2d');var K=W/512;
  function figure(){ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);ctx.lineWidth=2;ctx.strokeStyle='#2a2230';
    ctx.fillStyle='#A99AC8';ctx.beginPath();ctx.moveTo(156*K,250*K);ctx.lineTo(356*K,250*K);ctx.lineTo(380*K,560*K);ctx.lineTo(132*K,560*K);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#fbfbfd';ctx.fillRect(140*K,255*K,40*K,300*K);ctx.fillRect(332*K,255*K,40*K,300*K);
    ctx.fillStyle='#5b7fb8';ctx.fillRect(150*K,560*K,210*K,200*K);ctx.fillStyle='#F6D3B8';ctx.fillRect(236*K,200*K,40*K,52*K);
    ctx.beginPath();ctx.ellipse(256*K,150*K,62*K,70*K,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#E9909A';ctx.beginPath();ctx.ellipse(256*K,112*K,70*K,46*K,0,Math.PI,0);ctx.fill();
    ctx.beginPath();ctx.arc(208*K,74*K,24*K,0,7);ctx.arc(304*K,74*K,24*K,0,7);ctx.fill();ctx.fillStyle='#1E2F5C';ctx.fillRect(250*K,70*K,12*K,52*K);}
  function draw(){var sc=+ins[0].value/100,fe=+ins[1].value;figure();var mw=200*sc,mh=300*sc,mx=256-mw/2,my=255+150-mh/2-10*(sc-1)*10;my=405-mh/2;
    ctx.save();ctx.filter=fe?'blur('+(fe*K)+'px)':'none';ctx.fillStyle='rgba(232,115,26,.38)';ctx.fillRect(mx*K,my*K,mw*K,mh*K);ctx.restore();
    ctx.strokeStyle='#e8731a';ctx.setLineDash([6,4]);ctx.strokeRect(mx*K,my*K,mw*K,mh*K);ctx.setLineDash([]);
    var ratio=mw*mh/393216*100;var face=my<220,seam=sc<0.8;
    out(h).innerHTML='Область перекрытия '+Math.round(mw)+' × '+Math.round(mh)+' = '+Math.round(mw*mh).toLocaleString()+' ÷ 393,216 = <b>'+f2(ratio,1)+'%</b>'+(face?' · <span class="alert">Задеты лицо и волосы — они перерисуются.</span>':'')+(seam?' · <span class="alert">Маска меньше одежды: остаются рукава и лямки старой (шов).</span>':'')+(!face&&!seam?' · Меняется только одежда, лицо остаётся прежним.':'')+(fe?' · граница '+fe+'px размытием скрываем шов.':' · Если не размыть границу, может быть виден шов.');}
  ins.forEach(function(i){onIn(i,draw);});draw();};

var PRESET={jersey:[40,20,'Джерси (футболка)'],cotton:[50,50,'Хлопковая рубашка'],wool:[90,80,'Шерстяное пальто'],silk:[15,0,'Шёлк']};
P.p5_vfx=function(h){var c=ctl(h),wt=c.querySelector('[name=wt]'),st=c.querySelector('[name=st]'),api,name='Джерси (футболка)';
  c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){c.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');var p=PRESET[b.dataset.p];wt.value=p[0];st.value=p[1];name=p[2];api.reset();});});
  function setup(cl){pinMode(cl,2);}
  function opts(){var w=+wt.value/100,s=+st.value/100;return {g:0.004+0.016*w,stiff:0.02+0.9*s,report:function(cl){out(h).innerHTML='<b>'+name+'</b> · Вес '+wt.value+' · Жёсткость '+st.value+' → провисание в центре <b>'+f2(cl.sag(),1)+'</b>, изгиб складок <b>'+cl.folds()+'</b> шт.';}};}
  api=runCloth(h,setup,opts);[wt,st].forEach(function(x){x.addEventListener('change',function(){name='Значение, выбранное вручную';c.querySelectorAll('button').forEach(function(b){b.classList.remove('on');});api.reset();});});};

var STY5={pixel:[3,2,10,'Пиксели','only 2–3 large folds, 2-tone shading, limited palette'],anime:[5,3,1,'Аниме-стиль','3–5 large folds, two-tone cel shading with a darker second shadow in the deepest folds'],semireal:[8,0,1,'Полуиз­ношенный','6–8 folds including smaller ones, soft gradient shading'],photo:[12,0,1,'Реалистичный стиль','all natural folds and fabric texture, realistic soft light']};
P.p5_style=function(h){var sty='anime',W=320,H=240;var cv=canvasOf(h,W,H,520),ctx=cv.getContext('2d');seg(h,'button',function(b){sty=b.dataset.s;draw();});
  function draw(){var p=STY5[sty];var t=document.createElement('canvas');t.width=W;t.height=H;var c=t.getContext('2d');c.fillStyle='#fbfcfd';c.fillRect(0,0,W,H);
    // 소매(원기둥) 음영
    for(var x=40;x<280;x++){for(var y=60;y<180;y+=1){var u=(y-120)/60;var b=-0.5*u+0.85*Math.sqrt(Math.max(0,1-u*u));var fold=0;for(var k=0;k<p[0];k++){var fx=60+k*(200/p[0])+((k*37)%11);var w=k<3?14:6;fold+=Math.exp(-Math.pow((x-fx)/w,2))*(k<3?0.5:0.25)*(0.75+0.25*Math.sin((y-60)/120*Math.PI));}var v=b-fold;
      if(p[1]===2)v=v>0.35?1:0.62;else if(p[1]===3)v=v>0.5?1:v>0.15?0.72:0.52;else v=0.5+0.5*clamp(v,0,1);if(sty==='photo')v+=((x*7+y*13)%9-4)/90;
      c.fillStyle=rgb([169*v+30,154*v+30,200*v+30]);c.fillRect(x,y,1,1);}}
    c.strokeStyle='#2a2230';c.lineWidth=2;c.strokeRect(40,60,240,120);ctx.clearRect(0,0,W,H);if(p[2]>1)pixelate(t,cv,p[2]);else ctx.drawImage(t,0,0);
    out(h).innerHTML='<b>'+p[3]+'</b>: складки '+p[0]+'шт. · '+(p[1]?'Тень '+p[1]+'Этап':'Мягкий градиент')+' · Количество для вставки в фразу о стиле живописи: <code>'+p[4]+'</code>';}
  draw();};

/* ===================== 6부 ===================== */
var CHECK=['① Точки контакта · направление (где начинаются складки)','② Посадка (лишняя ткань)','③ Материал (зазоры · сгибы · следы)','④ Свет (тень с противоположной стороны от света?)','⑤ Объём информации · закрытые области'];
var FAILAT=[4,2,1,0,3,0,0,4];var FAILWHY=['Мелких складок слишком много для данной манеры рисунка.','Толстое пальто, но мелкие складки стекают, как у шёлка.','Оверсайз, но лишней ткани не осталось.','Ремень сумки не давит на одежду — точек контакта нет.','Тень складок находится на склоне, обращённом к свету.','Рюш наклонён в сторону, противоположную расширению юбки.','Складки однонаправленные, но видна задняя сторона с обеих сторон.','Область перекрытия дошла до лица и головы.'];
P.p6_check=function(h){var c=ctl(h),sel=c.querySelector('select');h.innerHTML='';var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px';h.appendChild(list);var done=0;
  function build(){list.innerHTML='';done=0;CHECK.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='btn';b.style.textAlign='left';b.textContent=t;b.addEventListener('click',function(){press(i,b);});list.appendChild(b);});out(h).innerHTML='Нажмите пункты чек-листа <b>сверху вниз</b>.';}
  function press(i,b){var f=+sel.value,at=FAILAT[f];if(done>=99)return;if(i!==done){out(h).innerHTML='По порядку! Сначала <b>'+CHECK[done]+'</b>. Посмотрите: порядок идёт от общего принципа к мелким деталям.';return;}
    if(i<at){b.style.borderColor=C.green;b.style.background='#ecf7ef';b.textContent=CHECK[i]+' — проходит';done++;out(h).innerHTML=CHECK[i]+' Пройдено. Переходим к следующему пункту.';}
    else{b.style.borderColor=C.red;b.style.background='#fdeceb';b.textContent=CHECK[i]+' — здесь застревает';done=99;out(h).innerHTML='<b>'+CHECK[i]+'</b> впервые застряло на: '+FAILWHY[f]+' f ниже карточка неудачи'+(f+1)+'смотрите на фрагмент, который нужно исправить.';}}
  sel.addEventListener('change',build);build();};

/* ===================== 실전 연습장 ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'fitting');
  fitting();fabric();workshop();desk();}
var MATP={knit:[1.5,1,'Трикотаж'],jersey:[1.2,1,'Джерси'],shirt:[1,1.5,'Хлопковая рубашка'],coat:[0.5,3,'Шерстяное пальто']};
function fitting(){var S=document.getElementById('fitting');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false;
  function upd(){var body=+q('body').value,vol=+q('vol').value,cloth=+q('cloth').value,mat=q('mat').value,pose=q('pose').value;var ease=(cloth-body)/body*100;
    var rise=2*Math.sqrt(225+vol*vol)-30+(pose==='up'?3:0);var m=MATP[mat];var contacts={stand:3,up:4,cross:5}[pose]+(vol>=5?1:0);var folds=Math.max(0,contacts*m[0]*clamp(0.4+Math.max(0,ease)/40,0.4,1.4));var thick=3*Math.pow(m[1],0.75);
    board(S.querySelector('.board'),[['Припуск на свободу',f2(ease,1)+'%',ease>=0],['Подол поднимается',f2(rise,1)+' см',rise<6],['Ожидаемое количество складок',f2(folds,1)+'шт.',folds>0],['Шаг складок',f2(thick,1)+' см',true]]);
    var s=el('svg',{viewBox:'0 0 360 300',role:'img','aria-label':'Вид при примерке'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:300,fill:'#fbfcfd'},s);
    var T=torso(s,{cx:180,top:pose==='up'?150:110,k:0.62,pose:pose==='cross'?'cross':pose,loose:clamp(ease/10,0,4),hemUp:rise*4,col:mat==='coat'?'#c49a6c':mat==='knit'?'#D4B48A':'#fbfbfd',hair:'#E9909A',len:200});
    var nF=Math.round(folds);for(var i=0;i<nF;i++){var x=180-T.hip+10+i*(2*T.hip-20)/Math.max(1,nF-1);foldLine(s,'M'+x+','+(T.top+40)+' q'+(i%2?5:-5)+','+(60)+' 0,'+(T.y2-T.top-50),C.purple,mat==='coat'?3.2:1.8);}
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Полоски припуска и количества складок'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    [['Припуск на свободу %',clamp(ease,0,50)/50,C.teal],['Подол, см',clamp(rise,0,10)/10,C.orange],['Количество складок',clamp(folds,0,8)/8,C.purple]].forEach(function(b,i){el('rect',{x:90,y:30+i*50,width:240*b[1],height:26,rx:5,fill:b[2]},s2);ktxt(s2,84,48+i*50,b[0],{size:12.5,anchor:'end',fill:C.ink});});
    var M=[ease>=25&&ease<=40,rise>=3,mat==='coat'&&folds<=3];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Доктор','Припуск на свободу '+f2(ease,1)+'%. '+(ease<10?'Посадка идеально подходит. Ткани для складок мало.':ease>25?'Свободная посадка. Складки провисания крупные.':'Обычная посадка.')],['haru','e10','Ассистент','Подол равен 2 × √(15² + '+vol+'²) − 30'+(pose==='up'?' + подъём рук 3':'')+' = '+f2(rise,1)+'см. Ожидаемое число складок — точек контакта '+contacts+' × мягкость '+m[0]+' × поправка на запас '+f2(clamp(0.4+Math.max(0,ease)/40,0.4,1.4),2)+' = '+f2(folds,1)+'шт. (поправка на припуск = 0.4 + процент припуска ÷ 40, примерные значения от 0.4 до 1.4).'],['fruitfly','e09','Плодовая мушка',mat==='coat'?'У шерстяного пальто широкий шаг, поэтому складки крупные и их немного.':'Если заменить материал на пальтовый, количество складок заметно уменьшится.'],['jupanbot','e16','АбаБот',ease<0?'Одежда меньше тела! Всё равно надену!':'Мне говорили, что чем больше складок, тем лучше… но, оказывается, нет!']]);}
  S.querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'?'change':'input',function(){touched=true;upd();});});upd();}
function fabric(){var S=document.getElementById('fabric');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var host=S.querySelector('.g1'),g2=S.querySelector('.g2');var touched=false;var W=520,H=380;var cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.style.cssText='width:100%;border-radius:10px';cv.setAttribute('role','img');cv.setAttribute('aria-label','Рисунок симуляции ткани');host.innerHTML='';host.appendChild(cv);var ctx=cv.getContext('2d');var cl,raf;
  function setup(){var gap=+q('gap').value/100,gather=q('gather').checked;cl=new Cloth(19,15,1);var nx=cl.nx;cl.pin={};function pin(i,pos){var k=cl.idx(i,0);cl.pin[k]=pos;cl.p[k]=pos.slice();cl.o[k]=pos.slice();}
    if(gather){for(var i=0;i<nx;i++)pin(i,[(i-(nx-1)/2)*0.42,0,(i%2?0.35:-0.35)]);}else{var half=(nx-1)/2*gap;pin(0,[-half,0,0]);pin(nx-1,[half,0,0]);}}
  function stats(){var folds=cl.folds(),sag=cl.sag();var st=+q('stiff').value;
    board(S.querySelector('.board'),[['Провисание по центру',f2(sag,1),sag>=3],['Изгиб складок',folds+'шт.',true],['Жёсткость',st,true],['Вес',q('wt').value,true]]);
    var M=[!q('gather').checked&&sag>=4,!q('gather').checked&&st>=70&&sag<4,q('gather').checked&&st<=30&&folds>=3];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Сечение по средней линии (изгиб спереди и сзади)'});g2.innerHTML='';g2.appendChild(s);el('rect',{x:20,y:20,width:330,height:150,fill:'#fbfcfd',stroke:'#d5dbe2'},s);var j0=Math.floor(cl.ny*0.6),d='';for(var i2=0;i2<cl.nx;i2++){var v=cl.p[cl.idx(i2,j0)];d+=(i2?'L':'M')+(30+i2*(310/(cl.nx-1)))+','+(95-v[2]*14);}el('path',{d:d,fill:'none',stroke:C.purple,'stroke-width':2.5},s);ktxt(s,185,190,'Передне-задние изгибы нижней горизонтальной полосы (сечение складок)',{size:12,anchor:'middle'});
    say(S.querySelector('.talk'),[['doctor','e10','Доктор',q('gather').checked?'Лишняя ткань, собранная вместе, образует вертикальные сборки. Чем жёстче ткань, тем они крупнее и реже.':'Провисает между двумя точками. Чем тяжелее, тем сильнее провисание.'],['moa','e10','Моа','Изгиб складок '+folds+'шт., провисание по центру '+f2(sag,1)+'Это.'],['fruitfly','e09','Плодовая мушка',st>=70?'При большой жёсткости остаются только крупные складки, как у шерстяного пальто.':'Попробуй повысить жёсткость. Изгибы должны уменьшиться.'],['jupanbot','e16','АбаБот',+q('wind').value>0?'Если дует ветер, ткань смещается в одну сторону!':'Если поменять все значения сразу… непонятно, из-за чего это.']]);}
  function run(){setup();var n=0;if(raf)cancelAnimationFrame(raf);function opts(){var st=+q('stiff').value/100,wt=+q('wt').value/100;return {g:0.004+0.016*wt,stiff:0.02+0.9*st,wind:+q('wind').value/100*0.004};}
    if(RM){for(var i=0;i<240;i++){var o=opts();cl.step(o.g,o.stiff,o.wind);}cl.draw(ctx,W,H,17,W/2,50);stats();return;}
    (function f(){var o=opts();cl.step(o.g,o.stiff,o.wind);cl.step(o.g,o.stiff,o.wind);cl.draw(ctx,W,H,17,W/2,50);n++;if(n%10===0)stats();if(n<240)raf=requestAnimationFrame(f);else stats();})();}
  S.querySelectorAll('input').forEach(function(i){i.addEventListener('change',function(){touched=true;run();});});run();}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var get=outfitForm(S.querySelector('.ow'),function(){touched=true;upd();});var job=S.querySelector('[name=job]');job.addEventListener('change',function(){touched=true;upd();});
  function upd(){var o=get();var r=outfitPrompt(o);S.querySelector('.g1 pre').textContent=r.text;var need={swap:['fit','mat'],action:['act','light'],goods:['neg','light']}[job.value];var jobOk=need.every(function(k){return o[k];});
    board(S.querySelector('.board'),[['Чек-лист',r.score+' / 6',r.score===6],['Соответствие запрошенной ситуации',jobOk?'Совпадает':'Недостаток',jobOk],['Конфликт материалов',o.gar==='coat'&&o.mat==='silk'?'Есть':'Нет',!(o.gar==='coat'&&o.mat==='silk')],['Обозначение возраста',o.neg?'Явное указание на взрослых':'Нет',o.neg]]);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Полоса чек-листа'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s);['Тип','Посадка','Материал','Действие','Свет','Запрет'].forEach(function(t,i){var ok=[o.gar,o.fit,o.mat,o.act,o.light,o.neg][i];el('rect',{x:70,y:14+i*30,width:ok?260:40,height:20,rx:4,fill:ok?C.teal:'#e3e8ee'},s);ktxt(s,64,29+i*30,t,{size:12.5,anchor:'end',fill:C.ink});});
    var M=[r.score===6,o.fit==='loose'&&o.act==='up'&&/hem rides up/.test(r.text),o.mat==='wool'&&o.neg&&/no fine crumpled wrinkles/.test(r.text)];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Доктор','Запрошенная ситуация: '+job.options[job.selectedIndex].text+'. '+(jobOk?'Содержит необходимые детали.':'Не хватает детали, необходимой для этой ситуации.')],['haru','e10','Ассистент','Чек-лист '+r.score+' / 6'+(r.miss.length?', отсутствует: '+r.miss.join(', '):'!')],['fruitfly','e09','Плодовая мушка',o.neg?'Пропорции взрослого включены в список запретов, поэтому возраст не будет меняться.':'Без списка запретов возраст может измениться из-за названия одежды.'],['jupanbot','e16','АбаБот',r.score===6?'Шесть фрагментов готовы! На этот раз я выигрываю!':'Остались детали! Заполню их по одной!']]);}
  var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='Скопировано';},function(){cp.textContent='Выберите и скопируйте вручную';});});upd();}
var DESK_CA=['Избыток информации','Перепутанный материал','Игнорирование посадки (свободы кроя)','Игнорирование точек контакта (реквизит)','Направление тени обратное','Игнорирование направления (рюш)','Игнорирование направления складок','Избыточная область перекрытия'];
var DESK_SYM=['Аниме-стиль, но кардиган покрыт десятками мелких линий складок, будто скопирован с фото','Толстое шерстяное пальто ниспадает тонкими S-образными складками, как шёлк','Говорят, это футболка оверсайз, но она плотно облегает тело и складок нет','Ремень сумки висит над плечом, и на одежде никаких изменений нет','Свет сверху слева, но тени складок находятся на склоне, обращённом к свету','Юбка расширяется книзу, но линия рюша наклонена в противоположную сторону','Юбка с односторонними складками, но видна задняя сторона с обеих сторон','Поменяли только одежду, но причёска и лицо тоже изменились'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='Симптом: '+SYM[cur];var o=S.querySelector('.opts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Серия правильных ответов',streak,streak>=3],['Угаданный тип',n+' / 8',n===8],['Угадано',right,right>0],['Неверно',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Тип ошибки, который угадан'});var g=S.querySelector('.g2');g.innerHTML='';g.appendChild(s);CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:seen[i]?C.green:C.muted,weight:700});});
    say(S.querySelector('.talk'),[['doctor','e10','Доктор','Порядок: точки контакта и направление складок → посадка → материал → свет → объём информации и перекрытие.'],['haru','e10','Ассистент','Серия '+streak+'шт., угаданный вид '+n+' / 8.'],['x2','e09','Группа оценки X2',wrong?'Ошибки можно пересмотреть в карточках неудач части 6.':'Пока ошибок нет!'],['jupanbot','e16','АбаБот',streak>=3?'Серия правильных ответов! Я сам создал эту неудачу, поэтому хорошо её знаю!':'В следующий раз я угадаю сам!']]);}
  next();upd();}

/* 프롬프트 복사 버튼(직접 만들기 실습) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Скопировано';},function(){b.textContent='Выберите и скопируйте вручную';});else b.textContent='Выберите и скопируйте вручную';});
function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Поиск понятия (напр.: тень, складка, сила)';inp.setAttribute('aria-label','Поиск по индексу знаний');
  var TY={Concept:'Понятие',Method:'Способ',Analogy:'Аналогия',Application:'Назначение',OpenQuestion:'Открытый вопрос',Topic:'Тема'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition||{ko:''})).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition||{ko:''})+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Соседи: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+(/\.html$/.test(n.page)?n.page:n.page.replace(/_index$/,'/index')+'.html')+n.anchor+'">Перейти к объяснению →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+((n.definition&&n.definition.ko)||'').replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Не удалось загрузить эксперимент.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
