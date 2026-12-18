import {
  Rt as Group, nn as Mesh, at as Box, _n as Plane, yt as Cylinder, cn as Standard,
  sn as Physical, rn as Basic, it as Bounds, Gr as Vec, Bt as Hemi, vn as Point,
  Pt as Fog, pt as Color, lt as CanvasTexture, fr as Repeat, yr as SRGB,
  Ut as Instances, pn as Transform
} from './train-BwcV6xoY.js';
import { nt as makePipeline, U as makeEnvironment } from './pbr-v54-finish-3300032771e2.js';

export const chicago = Object.freeze({low: 8, high: 22, rise: 4.55, halfStair: 1.82, platformLeft: -4.85, platformRight: 3.40});
const C = chicago, gate = { x: .705, y: C.rise, z: 27.2 };
const clamp = v => Math.max(0, Math.min(1, v));
export const stationFloor = (_x,z) => C.rise * clamp((z-C.low)/(C.high-C.low));
export function stationOutside(x,z) {
  if (z < -34.0 || z > 46.0) return true;
  if (z < C.low) return x < C.platformLeft || x > C.platformRight;
  if (z < C.high) return Math.abs(x)>C.halfStair;
  return Math.abs(x)>5.25;
}
const unitBox = new Box(1,1,1), unitPlane = new Plane(1,1), tau = Math.PI*2;
function palette(color,roughness=.74,metalness=.0,rest={}) {
  return new Standard({color,roughness,metalness,...rest});
}
function paint(w,h,p) {
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');p(ctx,w,h);
  const t=new CanvasTexture(canvas); t.colorSpace=SRGB;t.anisotropy=4;return t;
}
function rng(seed) {return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;}
function glazedTile(seaglass) {
  const rnd=rng(seaglass?78371:28119);
  const t=paint(512,512,(ctx,w,h)=>{
    ctx.fillStyle=seaglass?'#0e262a':'#454840';ctx.fillRect(0,0,w,h);
    for(let row=0;row<10;row++)for(let col=0;col<6;col++){
      const x=col*w/6, y=row*h/10, d=Math.round(rnd()*32-16), W=w/6,H=h/10;
      const rgb=seaglass?[37+d*.6,108+d,112+d]:[196+d,183+d,158+d];
      const grad=ctx.createLinearGradient(x,y,x+W,y+H);
      grad.addColorStop(0,'rgb('+rgb.map(c=>Math.min(255,c+13)).join(',')+')');
      grad.addColorStop(.55,'rgb('+rgb.join(',')+')');
      grad.addColorStop(1,'rgb('+rgb.map(c=>c-14).join(',')+')');
      ctx.fillStyle=grad;ctx.fillRect(x+2,y+2,W-4,H-4);
      ctx.fillStyle='rgba(255,251,227,.22)';ctx.fillRect(x+3,y+3,W-6,1.2);
      for(let i=0;i<38;i++){ctx.fillStyle=i%2?'#23312a13':'#fff6dc14';ctx.fillRect(x+4+rnd()*(W-8),y+4+rnd()*(H-8),1+rnd()*1.9,1+rnd()*1.6);}
    }
  });t.wrapS=t.wrapT=Repeat;t.repeat.set(6,1);return t;
}
function terrazzo() {
  const rnd=rng(5169);
  const t=paint(384,384,(ctx,w,h)=>{
    ctx.fillStyle='#7e7969';ctx.fillRect(0,0,w,h);
    for(let i=0;i<10600;i++){
      ctx.fillStyle=['#48463841','#d6c5a07a','#a28b6a4a','#252c3250','#dcd0b24a'][i%5];
      const x=rnd()*w,y=rnd()*h,s=.3+3*rnd();
      ctx.fillRect(x,y,s,s*(.36+rnd()));
    }
    for(let i=0;i<4;i++){ctx.fillStyle='#4e4b42';ctx.fillRect(i*w/4,0,2,h);ctx.fillRect(0,i*h/4,w,2);}
  });t.wrapS=t.wrapT=Repeat;t.repeat.set(5,14);return t;
}
function graphic(title,sub,theme='teal') {
  const colors=theme==='amber'?['#321c11','#ffdea4','#9e6934']:['#132b37','#f4ebd2','#4e93a2'];
  const t=paint(1024,320,(ctx,w,h)=>{
    ctx.fillStyle=colors[0];ctx.fillRect(0,0,w,h);
    ctx.strokeStyle=colors[2];ctx.lineWidth=7;ctx.strokeRect(16,16,w-32,h-32);
    ctx.lineWidth=2;
    for(let c=0;c<19;c++){
      const x=48+c*51;ctx.beginPath();ctx.moveTo(x,48);ctx.lineTo(x+17,29);ctx.lineTo(x+34,48);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,h-48);ctx.lineTo(x+17,h-29);ctx.lineTo(x+34,h-48);ctx.stroke();
    }
    ctx.fillStyle=colors[1];ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='900 96px sans-serif';ctx.fillText(title,w/2,130,w-114);
    ctx.font='600 40px sans-serif';ctx.fillText(sub,w/2,224,w-100);
  });
  return new Basic({map:t,color:0xe2e7e1,toneMapped:false});
}
function archGlass() {
  const t=paint(640,416,(ctx,w,h)=>{
    const grad=ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0,'#183a54');grad.addColorStop(.40,'#356d8a');grad.addColorStop(.64,'#ab7b45');grad.addColorStop(1,'#261b3b');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.translate(w*.5,h*.77);
    for(let i=0;i<46;i++){
      const phi=Math.PI+i*Math.PI/46, end=phi+.036;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(460*Math.cos(phi),460*Math.sin(phi));ctx.lineTo(460*Math.cos(end),460*Math.sin(end));ctx.closePath();
      ctx.fillStyle=['#e6bf783e','#a5ecdf1a','#8bbfff38','#fff1bb2c'][i%4];ctx.fill();
      ctx.strokeStyle='#292339';ctx.lineWidth=1.5;ctx.stroke();
    }
    for(let i=1;i<=5;i++){ctx.strokeStyle=i===4?'#dab377':'#232641';ctx.lineWidth=i===4?3:5;ctx.beginPath();ctx.ellipse(0,0,48+i*41,30+i*35,0,Math.PI,2*Math.PI);ctx.stroke();}
    ctx.fillStyle='#f6cd858c';ctx.beginPath();ctx.arc(0,-46,28,0,tau);ctx.fill();
    for(let x=-310;x<320;x+=12){ctx.fillStyle=x%48===0?'#dcba6877':'#1b33576c';ctx.fillRect(x,12,8,h*.23);}
    ctx.resetTransform();ctx.strokeStyle='#3e2c24';ctx.lineWidth=16;ctx.strokeRect(4,6,w-8,h-12);
  });
  return new Basic({map:t,color:0xaeb6b0,toneMapped:false});
}
export function create(scene, renderer) {
  scene.background = new Color(0x162632);
  scene.fog = new Fog(0x253644,.0105);
  scene.environment = makeEnvironment(renderer,'subway');
  scene.environmentIntensity=.39;
  const pipeline=makePipeline(renderer,scene,{mode:'subway',bloomStrength:.12,aoStrength:.84,shaftStrength:0,exposure:1.16});
  const root=new Group();root.name='Chicago Avenue / Lantern Rooms';scene.add(root);
  const walls=[],props=[],bins=new Map(),place=new Transform();
  const defaults={color:0xe2e7d9};
  const tile=glazedTile(false), blue=glazedTile(true), speck=terrazzo();
  const brass=palette(0xa57944,.31,.64), detail=palette(0x41382a,.44,.42);
  const trim=palette(0x55483a,.62,.32), iron=palette(0x273239,.51,.54);
  const stone=palette(0x827e6f,.89,.0), ballast=palette(0x35333a,.95,.0);
  const clean=palette(0xa7ad9d,.54,0,{map:tile,bumpMap:tile,bumpScale:.015});
  const teal=palette(0xacc1b8,.57,0,{map:blue,bumpMap:blue,bumpScale:.017});
  const foot=new Physical({map:speck,color:0xded8c6,bumpMap:speck,bumpScale:.020,roughness:.69,clearcoat:.23,clearcoatRoughness:.34});
  const yellow=palette(0xd9a23f,.8,0), dot=palette(0x977126,.84,0), walnut=palette(0x795641,.69,0), velvet=palette(0x783e49,.92,0);
  const lamp=new Standard({color:0xf8c980,emissive:0xffa64c,emissiveIntensity:.64,roughness:.5});
  const cool=new Standard({color:0x9cd4de,emissive:0x58c4e0,emissiveIntensity:.47,roughness:.68});
  const rail=palette(0x767c80,.42,.78), dark=palette(0x132327,.87,0);
  const pale=palette(0xa7a38e,.78,.0), mint=palette(0x658a81,.67,.05);
  function hit(x,y,z,a,b,c){
    const q=new Bounds(new Vec(x-a/2,y-b/2,z-c/2),new Vec(x+a/2,y+b/2,z+c/2));
    walls.push(q);return q;
  }
  function box(mat,x,y,z,a,b,c,turn=0,solid=false,shape=unitBox){
    if(!bins.has(shape))bins.set(shape,new Map());const map=bins.get(shape);
    if(!map.has(mat))map.set(mat,[]);
    map.get(mat).push([x,y,z,a,b,c,turn]);
    return solid?hit(x,y,z,a,b,c):undefined;
  }
  function panel(mat,x,y,z,w,h,rot=0){
    const pl=new Mesh(unitPlane,mat);pl.position.set(x,y,z);pl.scale.set(w,h,1);pl.rotation.y=rot;root.add(pl);
  }
  function board(title,sub,x,y,z,w,h,rot=0,theme='teal'){
    const mat=graphic(title,sub,theme);panel(mat,x,y,z,w,h,rot);
  }
  const cylinder=new Cylinder(1,1,1,9);
  const beam=(mat,x1,y1,z1,x2,y2,z2,r)=>{
    const a=new Vec(x1,y1,z1), b=new Vec(x2,y2,z2), m=new Mesh(cylinder,mat);
    const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);
    m.quaternion.setFromUnitVectors(new Vec(0,1,0),d.clone().normalize());m.scale.set(r,d.length(),r);
    root.add(m);
  };
  function pillar(x,z,y=0,h=4.4,solid=true) {
    box(dark,x,y+h*.5,z,.47,h,.47,0,solid);
    box(teal,x,y+h*.47,z,.495,h*.72,.496);
    for(const yy of [y+.17,y+.27,y+h-.11,y+h-.31])box(brass,x,yy,z,.63,.065,.65);
    for(const dx of [-.24,.24])box(detail,x+dx,y+h*.54,z,.045,h*.89,.51);
  }
  const bounce = new Hemi(0xb7dced,0x63414e,.88), fill = new Hemi(0xffe3be,0x35404e,.26);
  scene.add(bounce,fill);
  // Local lights are reused as the player moves, instead of lighting every segment.
  const lighting = Array.from({length:6},(_,i)=>{
    const p=new Point(i%2?0xe8a25d:0x7ec4e8, i%2?10:7.5, 13, 1.72);scene.add(p);return p;
  });
  const nodes = [];
  function lantern(x,y,z,wide=false) {
    box(iron,x,y,z,wide?1.14:.69,.21,.52);
    box(lamp,x,y-.095,z,wide?.98:.56,.105,.42);
    for(let n=-2;n<=2;n++)box(brass,x+n*.105,y-.16,z,.023,.05,.435);
    box(dark,x,y+.22,z,.077,.30,.077);
    nodes.push([x,y-.21,z,wide?13.6:8.6]);
  }
  // Spacious made-up island platform, vaulted visual rhythm, clear objective sightline.
  box(foot,-.73,-.20,-13.1,8.35,.4,42.45);
  box(teal,3.38,-.30,-13.1,.22,.62,42.45);
  box(yellow,3.17,.015,-13.16,.37,.04,42.2);
  for(let z=-33.4;z<7.8;z+=.22)for(const x of [3.045,3.16,3.275])box(dot,x,.041,z,.035,.014,.035);
  box(ballast,5.14,-.81,-53,4.35,.12,118);
  box(ballast,-6.10,-.82,-36.5,2.40,.11,100);
  for (const x of [4.24,5.67,-6.70,-5.27])box(rail,x,-.57,-51,.082,.104,115);
  for(let z=-91;z<8;z+=.71)for(const x of [4.96,-5.99])box(walnut,x,-.683,z,2.17,.16,.21);
  box(clean,-7.46,1.48,-37,.35,5.55,92,0,true);
  box(clean,7.35,1.49,-36,.38,5.68,92,0,true);
  box(iron,0,4.38,-43,15,.23,105);
  for(let z=-35;z<13;z+=4.55){
    for (const x of [-7.23,7.14]) {
      box(teal,x,.79,z,.13,1.50,4.55);
      box(brass,x,1.65,z,.165,.085,4.55);
      box(iron,x,2.10,z,.11,.12,4.55);
      box(brass,x,3.44,z,.11,.055,4.55);
    }
    if(z<6.65) {
      pillar(-4.24,z,0,4.18);
      if(Math.abs(z+4.5)>3) pillar(-.65,z+1.5,0,4.18);
    }
    for(let a=0;a<12;a++){
      const q=(a+.5)*Math.PI/12;
      const xx=6.98*Math.cos(q), yy=2.69+1.60*Math.sin(q);
      box(a%3===1?pale:iron,xx,yy,z,.238,.268,.55);
    }
    lantern(-2.8,4.03,z);
    if(z>-17&&z<5) lantern(2.10,3.93,z,true);
    box(iron,0,4.15,z,13.55,.17,.19);
  }
  // Playable, widened split-color staircase. Collision follows the same grade.
  const treadCount=32, d=(C.high-C.low)/treadCount;
  for(let i=0;i<treadCount;i++){
    const z=C.low+(i+.5)*d, y=stationFloor(0,z);
    box(foot,0,y-.09,z,3.64,.18,d+.015);
    box(iron,0,y-.012,z-d/2+.03,3.595,.039,.074);
    if(i%7===0)box(brass,0,y+.009,z-d/2+.07,3.56,.016,.026);
  }
  for(const x of [-1.88,1.88]){
    beam(brass,x,1.04,C.low,x,C.rise+1.04,C.high,.04);
    beam(iron,x,.58,C.low,x,C.rise+.58,C.high,.029);
    for(let z=C.low;z<=C.high+.01;z+=1.75){const y=stationFloor(x,z);box(iron,x,y+.50,z,.052,1.0,.061);}
    box(teal,Math.sign(x)*2.23,2.15,15.0,.24,4.30,14.35);
    for(let z=8.65;z<21.7;z+=2.23){
      const y=stationFloor(x,z);
      box(pale,Math.sign(x)*2.09,y+1.08,z,.13,2.07,2.19);
      box(brass,Math.sign(x)*1.997,y+1.34,z,.051,.075,2.15);
      box(cool,Math.sign(x)*1.993,y+1.74,z,.038,.085,.55);
    }
  }
  // Tall mezzanine, with clear paths around the center recharge kiosk.
  box(foot,0,C.rise-.18,34.04,11.10,.34,24.1);
  box(teal,-5.67,C.rise+1.35,33.9,.46,2.7,25.1,0,true);
  box(teal,5.67,C.rise+1.35,33.9,.46,2.7,25.1,0,true);
  for(const x of [-5.50,5.50]) {
    box(clean,x,C.rise+3.61,34.0,.26,2.5,24.6);
    box(brass,x,C.rise+1.73,34,.081,.1,24.4);box(brass,x,C.rise+.27,34,.10,.11,24.4);
  }
  box(teal,0,C.rise+1.45,46.3,11.05,2.9,.40,0,true);
  box(clean,0,C.rise+3.64,46.35,11.05,1.48,.38);
  box(dark,0,10.45,34.04,11.2,.28,24.1);
  for(const z of [24.3,29.8,34.9,40.2,45.1]){
    box(iron,0,9.96,z,11.1,.20,.23);
    for(const x of [-4.52,4.52]){
      pillar(x,z,C.rise,5.31,true);
      lantern(x*.58,9.5,z,true);
    }
  }
  for(const [x,y,z,w,h,rot,title,sub] of [
    [-4.74,2.63,-26.9,3.11,1.02,Math.PI/2,'CHICAGO','AVENUE  /  BLUE LINE'],
    [-4.74,2.63,-12.4,2.96,1.04,Math.PI/2,'CHICAGO','LANTERN ROOMS'],
    [0,3.04,7.55,3.38,1.03,Math.PI,'THE LANTERN','UPSTAIRS  /  SURVIVORS'],
    [0,7.73,27.04,4.75,1.02,Math.PI,'CHICAGO AVE','HOLD THE MEZZANINE'],
    [0,7.55,40.99,3.22,.93,Math.PI,'LAST TRAIN','LOOK FOR THE BLUE LIGHT'],
    [-5.34,7.00,34.88,2.81,1.02,Math.PI/2,'AURORA','CROWD CONTROL  /  TWO CELLS'],
    [5.34,6.49,33.10,2.53,.93,-Math.PI/2,'ART WALK','THE LANTERN ROOM']
  ])board(title,sub,x,y,z,w,h,rot,title==='AURORA'?'amber':'teal');
  const glass=archGlass();
  panel(glass,0,8.02,46.07,7.95,3.35,Math.PI);
  panel(glass,0,2.53,-34.22,6.95,2.82,0);
  for(let i=0;i<19;i++){
    const angle=Math.PI*i/18, x=Math.cos(angle)*3.90, y=7.20+Math.sin(angle)*2.01;
    box(brass,x,y,45.98,.115,.13,.10);
  }
  for(const side of [-1,1]){
    for(const z of [31.8,36.1,39.6,44.45]){
      const x=side*4.67;
      box(walnut,x,C.rise+.49,z,.62,.19,1.62);
      box(brass,x,C.rise+.18,z-.56,.54,.30,.076);
      box(brass,x,C.rise+.18,z+.56,.54,.30,.076);
      box(iron,x+side*.24,C.rise+.75,z,.10,.48,1.65);
      box(velvet,x,C.rise+.61,z,.52,.045,1.58);
    }
  }
  // Hand-built rail-side vending, luggage, hanging panels and emergency rack.
  const details=rng(102908);
  for(const [x,z,h] of [[-4.39,-27.5,1.25],[-3.97,-14.66,.80],[-4.29,2.1,1.08],[4.61,35.7,1.42],[-4.41,44.2,1.13]]){
    const y=stationFloor(x,z), b=z>24?.78:.58;
    box(iron,x,y+h*.51,z,b,h,1.06,0,true);
    box(mint,x-.024,y+h*.9,z,b+.047,.069,1.13);
    box(detail,x+.244,y+h*.49,z,.086,h*.83,1.0);
    for(let i=0;i<5;i++)box(brass,x+.289,y+.27+i*.116,z,.019,.021,.69);
    for(let i of [-1,1])box(cool,x+.289,y+h*.79,z+i*.26,.022,.074,.108);
  }
  for(let n=0;n<18;n++){
    const z=31.6+details()*13, x=(details()<.5?-1:1)*(3.47+details()*1.34);
    box(details()<.44?walnut:stone,x,C.rise+.018,z,.13+details()*.09,.035,.15+details()*.11,details()*.9);
  }
  // Floor runners inset in the terrazzo terminate before the gate.
  for(const side of [-1,1]){
    for(let z=29.6;z<=43;z+=.44)box(mint,side*2.93,C.rise+.006,z,.082,.013,.33);
  }
  for(const [shape,mats] of bins)for(const [material,rows] of mats){
    const batch=new Instances(shape,material,rows.length);
    rows.forEach(([x,y,z,a,b,c,r],i)=>{
      place.position.set(x,y,z);place.scale.set(a,b,c);place.rotation.set(0,r,0);place.updateMatrix();batch.setMatrixAt(i,place.matrix);
    });
    batch.computeBoundingSphere();batch.instanceMatrix.needsUpdate=true;root.add(batch);
  }
  const close= new Vec(), delta= new Vec();
  function fadeLanterns(cam,time,phase) {
    const next=nodes.map((p,i)=>[i,(cam.position.z-p[2])**2+2*(cam.position.y-p[1])**2]).sort((a,b)=>a[1]-b[1]).slice(0,lighting.length);
    for(let i=0;i<next.length;i++){
      const [x,y,z,energy]=nodes[next[i][0]], light=lighting[i];
      light.position.set(x,y,z);light.color.setHex(z>18?0xffbd76:(i%2?0xffc07f:0x8dd8e9));
      light.intensity=energy*(1+.035*Math.sin(time*1.4-i))*(phase==='outbound'?.92:1);
    }
  }
  return {
    id:'chicago',name:'Chicago Avenue',title:'CHICAGO AVENUE<br>THE LANTERN ROOMS',
    tagline:'BLUE LINE / STOP 06',objective:'Follow the amber lights up to the mezzanine.<br>Keep the three survivors alive until the last train.',
    unit:'BLUE LINE / LANTERN DETAIL',footer:'CHICAGO AVENUE · THE LANTERN ROOMS',
    far:167,walls,props,gate,
    train:{x:4.95,y:0,stop:-4.15,title:-7.7,approach:64},
    survivors:[[-2.15,C.rise,37.2],[0,C.rise,38.4],[2.2,C.rise,37.2]],
    extras:[[-2.9,0,-14.1],[.9,0,2.2],[-3.12,C.rise,34.0],[3.15,C.rise,32.9]],
    start:{at:[0,0,-10.0],yaw:Math.PI,pitch:-.015},benchmark:{at:[0,0,-11.2],yaw:Math.PI,pitch:-.025},
    outside:stationOutside,floor:stationFloor,
    ceiling:(_x,z)=>z<C.low?2.48:z<C.high?stationFloor(0,z)+2.43:4.55+3.86,
    slope:(x,z)=>Math.abs(x)<=C.halfStair&&z>C.low&&z<C.high?C.rise/(C.high-C.low):0,
    spawn(index,trainStop,out){out.set(4.78,0,trainStop-3.9-Math.floor(index%4/2)*14.84+(index%2)*7.8);return -Math.PI/2;},
    steer(pos,_t,lane,upper,target,out){
      if(pos.x>3.35&&pos.z<C.low)return out.set(2.75,0,pos.z);
      if(pos.z<C.low-.4)return out.set(0,0,8.6);
      if(pos.z<C.high)return out.set(0,stationFloor(0,pos.z),22.6);
      if(pos.z<gate.z-1)return out.set(lane,C.rise,gate.z-1.01);
      if(pos.z<gate.z+1.15)return out.set(lane,C.rise,gate.z+1.55);
      return out.copy(target);
    },
    handLight(_x,y,z,top,tint){top.set(1,.87,.68);tint.set(.14,-.24);},
    titleCamera(cam,time){
      cam.position.set(-2.69+Math.sin(time*.21)*.31,1.56+Math.sin(time*.36)*.08,-17.2+Math.sin(time*.21)*.94);
      cam.lookAt(close.set(.15,2.43,8.7));cam.fov=58;
    },
    frame({cam,time,phase}){fadeLanterns(cam,time,phase);},
    attach(){}, pipeline,ready:Promise.resolve()
  };
}
