import {xr as Scene,hn as Camera,Bt as Hemi,Et as Sun,nn as Mesh,cn as Standard,rn as Basic,at as Box,_n as Plane,yt as Cylinder,Vt as Ico,pt as Color,Nt as Fog,lt as Texture,Ut as Instanced,pn as Object3D,yr as SRGB,fr as Repeat} from './train-BwcV6xoY.js';
import {r as Renderer} from './three.module-qLRYMWTx.js';
const canvas=document.querySelector('#world'),msg=document.querySelector('#status');
let renderer;
try{renderer=new Renderer({canvas,antialias:true,powerPreference:'high-performance'});}catch(e){document.body.classList.add('broken');throw e;}
const world=new Scene(),cam=new Camera(57,1,.08,265),sun=new Sun(0xffd6a1,2.18),hemi=new Hemi(0xc3e0ff,0x766450,1.33);
world.add(sun,hemi);sun.position.set(-44,36,39);world.background=new Color(0xe0c7a0);world.fog=new Fog(0xe0c7a0,78,206);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
let seed=94531;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const texture=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new Texture(c);t.colorSpace=SRGB;t.anisotropy=4;return t;};
const m=(color,rest={})=>new Standard({color,roughness:.79,...rest});
function masonry(colors,rows,cols,stagger){
 const t=texture(384,384,(c,w,h)=>{
 const dx=w/cols,dy=h/rows;c.fillStyle=colors[0];c.fillRect(0,0,w,h);
 for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
   const x=(i+(stagger&&j%2?.5:0))*dx,y=j*dy,g=c.createLinearGradient(x,y,x+dx,y+dy);
   g.addColorStop(0,colors[1]);g.addColorStop(1,colors[2]);c.fillStyle=g;c.fillRect(x+1.2,y+1.5,dx-2.4,dy-3.0);
   c.fillStyle=rnd()>.47?'#38243223':'#fff7cb31';c.globalAlpha=rnd();c.fillRect(x+1.2,y+1.5,dx-2.4,dy-3.0);c.globalAlpha=1;
   for(let n=0;n<27;n++){c.fillStyle=n%2?'#f5e0c428':'#19162328';c.fillRect(x+2+rnd()*(dx-4),y+2+rnd()*(dy-4),1+rnd()*1.7,1+rnd());}
 }});
 t.wrapS=t.wrapT=Repeat;t.repeat.set(stagger?3:2,1);return m(0xffffff,{map:t,bumpMap:t,bumpScale:.023});
}
const brick=masonry(['#563b37','#9a695c','#784d42'],18,9,true),stone=masonry(['#9b8f82','#eee1c7','#c3b49d'],10,6,false),cream=m(0xd1c3aa),ink=m(0x202729),slate=m(0x485159),rust=m(0x934234),red=m(0xab3647),green=m(0x385f50),cyan=m(0x366272),gold=m(0xb79763,{metalness:.42}),asphalt=m(0x505055),line=m(0xdcd2ab),soil=m(0x695341),wood=m(0x80614b);
const glass=[m(0x4a6677,{roughness:.32,metalness:.16}),m(0x667d89,{roughness:.27,metalness:.17}),m(0x2e4750,{roughness:.36,metalness:.09})];
const bulbs=m(0xffc55a,{emissive:0xff9f30,emissiveIntensity:.66}),lit=m(0xd4ad71,{emissive:0xd39a4d,emissiveIntensity:.13});
const leaves=[0x4c6547,0x6a7b54,0x4f724d,0x94894e,0x3f5541].map(c=>m(c));
const cub=new Box(1,1,1),cy=new Cylinder(1,1,1,11),ico=new Ico(1,1),plane=new Plane(1,1),batches=new Map(),solids=[];
function add(g,mat,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!batches.has(g))batches.set(g,new Map());
 const a=batches.get(g);if(!a.has(mat))a.set(mat,[]);a.get(mat).push([x,y,z,w,h,d,rx,ry,rz]);
}
const box=(mat,x,y,z,w,h,d)=>add(cub,mat,x,y,z,w,h,d);
const pole=(mat,x,y,z,r,h)=>add(cy,mat,x,y,z,r,h,r);
function block(mat,x,z,w,d,h){box(mat,x,h/2-.02,z,w,h,d);solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);}
function plaque(title,sub,x,y,z,w,h,p='#26383c',a=0){
 const t=texture(640,196,(c,W,H)=>{
   c.fillStyle=p;c.fillRect(0,0,W,H);c.strokeStyle='#dfbd7e';c.lineWidth=4;c.strokeRect(11,10,W-22,H-20);
   c.textAlign='center';c.fillStyle='#ffebc6';c.font='900 '+(sub?62:86)+'px Georgia';
   c.fillText(title,W/2,sub?94:126,W-46);
   if(sub){c.font='700 24px sans-serif';c.fillText(sub,W/2,150,W-42);}
 });
 const o=new Mesh(plane,new Basic({map:t,color:0xf2e5c8}));o.position.set(x,y,z);o.rotation.y=a;o.scale.set(w,h,1);world.add(o);
}
const smudge=texture(96,96,(c,W,H)=>{const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,'#1c1a2288');g.addColorStop(1,'#1c1a2200');c.fillStyle=g;c.fillRect(0,0,W,H);});
const shade=new Basic({map:smudge,transparent:true,depthWrite:false});
function contact(x,z,w,d,y=.017){add(plane,shade,x,y,z,w,d,1,-Math.PI/2);}
box(m(0x72765e),0,-.325,-3,280,.29,128);box(asphalt,0,-.067,0,231,.12,13.43);box(asphalt,51,-.065,-24,11,.13,54);
const walk=masonry(['#746c62','#baab96','#939087'],9,7,false);
for(const [x,w] of [[-35,160],[79,48]]){box(walk,x,-.023,-8.41,w,.22,4.58);box(cream,x,.032,-6.54,w,.16,.22);}
box(walk,-3,-.024,8.57,209,.215,4.34);box(cream,-3,.032,6.63,209,.16,.22);
for(let x=-105;x<100;x+=5.8)if(Math.abs(x-51)>8){box(line,x,.007,.08,2.59,.014,.064);box(line,x,.007,-4.90,2.8,.013,.059);}
for(let z=-5.6;z<5.7;z+=1.27)box(line,43.4,.007,z,2.12,.014,.66);
for(let x=47;x<56;x+=1.22)box(line,x,.009,4.64,.76,.013,1.95);
function office(x,z,w,d,floors,base=3.65,modern=false){
 const H=base+floors*2.68+.65,edge=z+d/2;
 block(modern?slate:stone,x,z,w,d,H);
 box(cream,x,H+.17,z,w+.31,.42,d+.21);box(slate,x,H+.58,z,w*.49,.89,d*.51);
 const n=Math.max(4,Math.round(w/2.1));
 for(let j=0;j<floors;j++){
   const y=base+2.68*(j+.48);
   box(ink,x,y,edge+.024,w-.87,1.59,.075);
   for(let k=0;k<n;k++){
     const q=x+(k-(n-1)/2)*(w-.8)/n;
     box(rnd()>.94?lit:glass[rnd()*3|0],q,y,edge+.080,(w-.83)/n-.151,1.36,.078);
     box(modern?slate:cream,q,y-.702,edge+.138,(w-.82)/n-.1,.051,.072);
   }
   box(modern?cyan:cream,x,y-.91,edge+.079,w+.08,modern?.12:.269,.159);
   for(const s of [-1,1])for(let r=z-d/2+1.6;r<edge-.7;r+=2.5){
     box(ink,x+s*(w/2+.028),y,r,.062,1.53,1.94);
     box(glass[(j+r+111|0)%3],x+s*(w/2+.068),y,r,.049,1.35,1.76);
   }
 }
 return edge;
}
function shop(x,z,w,color,title,sub){
 box(ink,x,1.54,z+.15,w,3.08,.23);box(color,x,.30,z+.26,w,.61,.572);
 for(let j=-2;j<=2;j++){
   const q=x+j*w*.18;
   box(glass[(j+2)%3],q,1.73,z+.31,w*.171,2.21,.065);
   box(color,q+w*.09,1.71,z+.37,.067,2.37,.11);
   box(gold,q,1.02,z+.397,w*.158,.045,.045);
 }
 box(color,x,3.4,z+.36,w+.36,.811,.23);plaque(title,sub,x,3.41,z+.489,w,.75,color===red?'#8c2138':color===green?'#2b5143':'#25424e');
 for(const s of [-1,1])box(gold,x+s*.31,1.15,z+.419,.032,.26,.043);
}
const front=office(11,-22.4,25.4,22.9,6);
shop(1.4,front,6.8,red,'SMOOTHIE KING','1016 LAKE STREET');
shop(11.8,front,6.3,cyan,'1010','LAKE STREET');
shop(20.0,front,6.4,green,'LAKE STREET','SHOPFRONT STUDY');
for(const x of [-1.95,5.05,8.42,15.32,23.25])box(cream,x,1.65,front+.38,.28,3.27,.43);
box(cream,11,3.94,front+.39,25.5,.28,.70);
const theatre=-15.3,tz=-11.18;
block(stone,theatre,-22.6,20.7,22.84,10.5);box(brick,theatre,7.18,tz-.13,20.82,6.57,.44);box(cream,theatre,10.49,tz+.17,20.84,.46,.45);
for(const side of [-1,1]){
  for(let k=0;k<6;k++)box(k%2?cream:gold,theatre+side*(3.7+k*.83),7.94,tz+.16,.285,4.28,.27);
  box(stone,theatre+side*9.71,5.84,tz+.23,.47,10.03,.67);
}
for(let k=-4;k<=4;k++){box(ink,theatre+k*1.31,1.52,tz+.13,1.25,2.56,.21);box(glass[k%2?0:2],theatre+k*1.31,1.55,tz+.32,1.05,2.07,.092);box(gold,theatre+k*1.31,1.24,tz+.39,.055,.24,.095);}
box(green,theatre,3.81,tz+1.36,12.66,1.33,2.67);
for(const y of [3.12,4.48])box(gold,theatre,y,tz+1.44,12.76,.135,2.74);
plaque('LAKE THEATRE','CLASSIC CINEMAS  ·  1022 LAKE STREET',theatre,3.81,tz+2.736,12.61,1.21,'#26383b');
for(let j=0;j<29;j++)for(const y of [3.085,4.54])pole(bulbs,theatre-6.12+j*.438,y,tz+2.68,.052,.067);
box(rust,theatre,8.21,tz+.54,2.86,7.24,1.20);
box(gold,theatre,8.24,tz+1.17,2.59,7.07,.12);
for(const [i,ch] of [...'LAKE'].entries())plaque(ch,'',theatre,10.59-i*1.47,tz+1.256,2.40,1.29,'#812f3e');
const a=office(33.8,-24.8,18.3,27,13,4.25,true);shop(33.4,a,14.5,cyan,'ALBION','OAK PARK');
for(const x of [26.4,30.8,35.2,39.7])box(cream,x,21,a+.18,.091,34.86,.22);
function row(x,z,w,d,h,side,material){
 block(material,x,z,w,d,h);
 const e=z+side*d/2,n=Math.ceil(w/3.12);
 box(cream,x,h-.19,e+side*.123,w+.21,.25,.23);box(slate,x,h+.163,z,w+.19,.19,d+.179);
 for(let i=0;i<n;i++){
   const q=x+(i-(n-1)/2)*(w-.4)/n;
   for(let y=4.53;y<h-1;y+=2.66){
     box(ink,q,y,e+side*.056,1.59,1.72,.095);box(glass[i%3],q,y,e+side*.117,1.32,1.44,.058);
     box(cream,q,y-.825,e+side*.161,1.77,.13,.21);box(cream,q,y+.81,e+side*.136,1.63,.123,.24);
   }
   box(ink,q,1.62,e+side*.071,2.38,2.65,.083);box(glass[i%3],q,1.69,e+side*.129,2.16,2.29,.051);
   box(gold,q,1.11,e+side*.166,.063,2.24,.058);box(i%2?green:rust,q,3.27,e+side*.165,2.73,.63,.24);
 }
}
for(const [i,[x,w,h]] of [[-28.6,5.7,8],[-35.81,8.6,9.8],[-46.45,12.2,8.4],[-61.44,17.4,11.19],[-77.5,13.3,10.6],[-91.5,14.2,7.9]].entries())row(x,-19.7,w,17.17,h,1,i%2?stone:brick);
for(const [i,[x,w,h]] of [[-82,17,9.3],[-62,21.7,10.2],[-43.6,15,7.2],[-27.2,16,9.5],[-11.1,15.5,9.7],[7,19.8,11.2],[28.1,21.6,11.6],[66.2,16.9,10.1],[84.8,19,9.2]].entries())row(x,19.7,w,17.05,h,-1,i%2?stone:brick);
const forest=office(67.7,-22.5,22,22,9);shop(67,forest,14.5,cyan,'FOREST AVENUE','DOWNTOWN OAK PARK');row(89,-20,17.4,17,8.2,1,stone);
function tree(x,z,s){
 contact(x+.21,z+.32,4.2*s,3.8*s,.103);pole(soil,x,.13,z,.52,.12);pole(wood,x,1.72*s,z,.10*s,3.27*s);
 for(let j=0;j<16;j++){const a=j*2.399,r=(.19+rnd()*.92)*s,h=(.74+rnd()*.57)*s;add(ico,leaves[j%5],x+Math.sin(a)*r,(3.33+rnd()*1.65)*s,z+Math.cos(a)*r,h,h*.89,h,.15,a,.25);}
}
for(const [x,z,s] of [[-89,-7.6,1],[-76,-7.7,.7],[-61,-7.6,1],[-44,-7.6,.83],[-31,-7.5,1],[-4.1,-7.7,.64],[16.7,-7.6,.8],[36,-7.7,.91],[66,-7.8,1.04],[88,-7.8,.93],[-84,8.4,1.03],[-66,8.4,.81],[-51,8.4,1],[-37,8.4,.98],[-18,8.4,.83],[-1,8.4,.73],[17,8.4,1],[40,8.5,.95],[73,8.4,.98]])tree(x,z,s);
function lamp(x,z){
 contact(x,z,.59,.90,.107);pole(ink,x,.36,z,.18,.49);pole(ink,x,2.02,z,.065,3.55);box(ink,x,3.84,z,.41,.084,.41);box(lit,x,4.014,z,.26,.31,.27);box(ink,x,4.23,z,.366,.139,.361);pole(gold,x,4.33,z,.055,.126);
}
for(const x of [-99,-81,-64,-45,-29,-6,9.4,27,41,65,84])lamp(x,-6.92);
for(const x of [-79,-60,-39,-22,-4,16,35,64,89])lamp(x,7.27);
for(const [x,z] of [[-4.2,-9.27],[16.8,-9.01],[-34.4,-8.7],[38.7,-8.43],[-11,9.24]]){
 contact(x,z,2.21,1.06,.106);
 for(const s of [-1,1]){box(ink,x+s*.71,.27,z,.08,.33,.52);box(ink,x+s*.71,.54,z-.23,.061,.50,.063);}
 for(let j=0;j<4;j++){box(wood,x,.466,z+(j-1.5)*.116,1.96,.061,.112);box(wood,x,.63+j*.076,z-.246,1.96,.068,.04);}
}
for(let k=0;k<3;k++){
 const x=2.64+k*.82,z=-9.80;
 box(red,x,.31,z,.58,.45,.49);box(soil,x,.546,z,.56,.045,.46);
 for(let j=0;j<15;j++)add(ico,leaves[j%5],x+(rnd()-.5)*.48,.60+rnd()*.23,z+(rnd()-.5)*.37,.086,.13,.072,0,j);
}
function car(x,z,color){
 contact(x,z,5.09,2.32);box(ink,x,.353,z,4.20,.30,1.82);box(color,x,.66,z,4.32,.45,1.84);
 box(color,x+.22,.96,z,2.53,.27,1.64);box(glass[2],x+.22,1.20,z,2.23,.23,1.48);box(color,x+.22,1.36,z,1.94,.084,1.30);
 for(const s of [-1,1])for(const n of [-1,1]){
   add(cy,ink,x+s*1.38,.34,z+n*.90,.35,.18,.35,Math.PI/2);
   add(cy,cream,x+s*1.38,.34,z+n*.997,.156,.04,.156,Math.PI/2);
 }
 for(const n of [-1,1]){box(cream,x+2.161,.68,z+n*.65,.037,.142,.23);box(red,x-2.162,.68,z+n*.65,.038,.14,.23);}
}
car(-28,-4.98,cyan);car(-59,-4.98,cream);car(26,-4.94,slate);car(-15,5,red);car(18,4.96,glass[1]);car(79,4.98,green);
for(const [x,z,t] of [[45,-7.24,'LAKE ST'],[57,-7.44,'FOREST'],[-22.71,-9.39,'LAKE ST']]){
 pole(ink,x,1.44,z,.052,2.88);box(green,x,2.65,z,.78,.24,.085);plaque(t,'',x,2.65,z+.051,.75,.21,'#31594b');
}
const tmp=new Object3D();
for(const [geometry,byMaterial] of batches)for(const [mat,rows] of byMaterial){
 const b=new Instanced(geometry,mat,rows.length);
 rows.forEach(([x,y,z,w,h,d,rx,ry,rz],i)=>{tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz);tmp.scale.set(w,h,d);tmp.updateMatrix();b.setMatrixAt(i,tmp.matrix);});
 b.instanceMatrix.needsUpdate=true;b.computeBoundingSphere();world.add(b);
}
const stops={smoothie:[1.65,.42,-.07,.20,'Smoothie King · 1016 Lake Street'],theatre:[-15.6,3.64,.025,.30,'Lake Theatre · 1022 Lake Street'],forest:[53.8,5.70,-.96,.16,'Forest Avenue · southeast corner study']};
let x,y,z,yaw,pitch,mode='walk',angle=.41,dist=84,elev=.60,night=false,down=false,px=0,py=0;
const keys=new Set(),touch=new Set(),clamp=(t,a,b)=>Math.max(a,Math.min(b,t));
function go(k){
 keys.clear();touch.clear();mode=k==='aerial'?'aerial':'walk';
 if(mode==='aerial'){msg.textContent='Aerial · drag to orbit; scroll or use arrows to zoom';angle=.41;elev=.60;dist=84;}
 else{const v=stops[k]||stops.smoothie;[x,z,yaw,pitch]=v;y=1.69;msg.textContent=v[4];}
 for(const b of document.querySelectorAll('[data-stop]'))b.setAttribute('aria-pressed',String(b.dataset.stop===k));
}
for(const b of document.querySelectorAll('[data-stop]'))b.addEventListener('click',()=>{go(b.dataset.stop);canvas.focus({preventScroll:true});});
document.querySelector('#reset').addEventListener('click',()=>{go('smoothie');canvas.focus({preventScroll:true});});
document.querySelector('#light').addEventListener('click',e=>{
 night=!night;e.currentTarget.textContent=night?'Golden hour':'Dusk';e.currentTarget.setAttribute('aria-pressed',String(night));
 sun.intensity=night?.76:2.18;sun.color.setHex(night?0xffaa76:0xffd6a1);hemi.intensity=night?.98:1.33;
 hemi.color.setHex(night?0x849dde:0xc3e0ff);world.background.setHex(night?0x606b89:0xe0c7a0);world.fog.color.copy(world.background);lit.emissiveIntensity=night?1.13:.13;bulbs.emissiveIntensity=night?1.32:.66;
});
const keymap={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('button,summary,a'))return;
 const k=e.key.toLowerCase(),v=keymap[k]||k;if(v.length===1&&'wasd'.includes(v)){e.preventDefault();keys.add(v);}
});
addEventListener('keyup',e=>keys.delete(keymap[e.key.toLowerCase()]||e.key.toLowerCase()));
addEventListener('blur',()=>{keys.clear();touch.clear();down=false;});
for(const b of document.querySelectorAll('[data-move]')){
 const k=b.dataset.move;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch.add(k);});
 for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>touch.delete(k));
}
canvas.addEventListener('pointerdown',e=>{canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);down=true;px=e.clientX;py=e.clientY;});
canvas.addEventListener('pointermove',e=>{
 if(!down)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;
 if(mode==='aerial'){angle-=dx*.0043;elev=clamp(elev+dy*.004,.21,1.35);}
 else{yaw-=dx*.0042;pitch=clamp(pitch+dy*.004,-1.02,1.12);}
});
for(const n of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,()=>{down=false;});
canvas.addEventListener('wheel',e=>{if(mode==='aerial'){e.preventDefault();dist=clamp(dist+e.deltaY*.062,29,133);}}, {passive:false});
function resize(){const w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.fov=w<h?67:57;cam.updateProjectionMatrix();renderer.setSize(w,h,false);}
addEventListener('resize',resize);resize();go('smoothie');
const allowed=(xx,zz)=>xx>=-96&&xx<=90&&zz>=-34&&zz<=10.60&&!solids.some(([a,b,c,d])=>xx>a-.35&&xx<b+.35&&zz>c-.35&&zz<d+.35);
let prev=performance.now();
function animate(t){
 const dt=Math.min(.04,(t-prev)*.001);prev=t;
 const active=k=>+(keys.has(k)||touch.has(k)),f=active('w')-active('s'),s=active('d')-active('a');
 if(mode==='walk'){
   const step=3.34*dt/(Math.hypot(f,s)||1),dx=(Math.sin(yaw)*f+Math.cos(yaw)*s)*step,dz=(-Math.cos(yaw)*f+Math.sin(yaw)*s)*step;
   if(allowed(x+dx,z))x+=dx;if(allowed(x,z+dz))z+=dz;
   y+=(1.67+(Math.abs(z)>6.65&&Math.abs(x-51)>5.7?.11:0)-y)*.22;
   cam.position.set(x,y,z);cam.lookAt(x+Math.sin(yaw),y+Math.tan(pitch),z-Math.cos(yaw));
 }else{
   angle+=s*dt*.81;dist=clamp(dist-f*dt*30,29,133);const r=Math.cos(elev)*dist;
   cam.position.set(-1+Math.sin(angle)*r,Math.sin(elev)*dist,-8+Math.cos(angle)*r);cam.lookAt(-1,2,-8);
 }
 renderer.render(world,cam);requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
