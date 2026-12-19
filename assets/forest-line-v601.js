import {Rt as Group,nn as Mesh,at as Box,_n as Plane,yt as Cylinder,cn as Standard,rn as Basic,it as Bounds,Gr as Vec,Bt as Hemi,vn as Point,Pt as Fog,pt as Color,lt as CanvasTexture,fr as Repeat,yr as SRGB,Ut as Instances,pn as Transform} from './train-BwcV6xoY.js';
import {nt as makePipeline,U as makeEnvironment} from './pbr-v54-finish-3300032771e2.js';
import {profileFor,boundsFor} from './forest-line-v600-data.js';

const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const css=n=>'#'+n.toString(16).padStart(6,'0');
const box=new Box(1,1,1), plane=new Plane(1,1), cylinder=new Cylinder(1,1,1,10);
function draw(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
  const t=new CanvasTexture(c);t.colorSpace=SRGB;t.anisotropy=4;return t;
}
function finish(p,base,mortar,kind){
  const tex=draw(384,384,(c,w,h)=>{
    const rt=rng(p.id+base),m=new Color(base);
    c.fillStyle=css(mortar);c.fillRect(0,0,w,h);
    const ch=kind==='brick'?24:48,cw=kind==='brick'?64:48;
    for(let y=0;y<h;y+=ch)for(let x=-cw;x<w;x+=cw){
      const px=x+(kind==='brick'&&((y/ch)&1)?cw/2:0);
      const z=m.clone().multiplyScalar(.77+rt()*.30).getHex();
      c.fillStyle=css(z);c.fillRect(px+2,y+2,cw-3.5,ch-3.6);
      c.fillStyle='#fff2d535';c.fillRect(px+3,y+3,cw-7,1.1);
      c.fillStyle='#17182139';c.fillRect(px+3,y+ch-5,cw-6,2);
      for(let j=0;j<45;j++){c.fillStyle=j%2?'#f6dbc426':'#1f1d302d';c.fillRect(px+4+rt()*(cw-8),y+3+rt()*(ch-7),.5+rt()*2,.5+rt()*1.4);}
    }
    for(let j=0;j<95;j++){
      const x=rt()*w,y=rt()*h;
      c.strokeStyle=j%3?'#31292c0e':'#fff2c918';c.lineWidth=.53;
      c.beginPath();c.moveTo(x,y);c.lineTo(x+2+rt()*18,y+1+rt()*4);c.stroke();
    }
  });
  tex.wrapS=tex.wrapT=Repeat;
  return tex;
}
function artwork(p,title,sub,hero=false){
  const tex=draw(896,hero?430:250,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#131d2d');g.addColorStop(1,css(p.colors[1]));c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle=css(p.colors[3]);c.lineWidth=4;c.strokeRect(16,15,w-32,h-30);c.lineWidth=1.5;c.strokeRect(25,23,w-50,h-46);
    if(hero){
      c.save();c.translate(w*.50,h*.53);
      const N=15+p.ordinal%7, tw=Math.PI*2;
      for(let j=0;j<N;j++){
        const a=j*tw/N;const u=a+tw/N*.67;const spread=145+(j%4)*29;
        c.fillStyle=css(p.colors[(j%4)+1]);c.globalAlpha=.70;
        c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*spread*1.35,Math.sin(a)*spread*.74);
        c.lineTo(Math.cos(u)*(spread-13)*1.35,Math.sin(u)*(spread-13)*.74);c.fill();
      }
      c.restore();c.fillStyle='#142133';c.fillRect(55,h*.38,w-110,h*.28);
      c.strokeStyle=css(p.colors[3]);c.strokeRect(55,h*.38,w-110,h*.28);
    }
    c.fillStyle='#f1e5ce';c.textAlign='center';c.textBaseline='middle';c.font='900 '+(hero?66:73)+'px Georgia';
    c.fillText(title,w/2,h*(hero?.48:.40),w-(hero?145:80));
    c.fillStyle='#e9d1ac';c.font='700 27px sans-serif';c.fillText(sub,w/2,h*(hero?.595:.69),w-76);
    if(hero){
      c.font='700 18px sans-serif';c.fillText('FICTIONAL LEVEL  ·  BLUE LINE  ·  '+String(p.ordinal).padStart(2,'0'),w/2,h*.87,w-70);
    }
  });return new Basic({map:tex,color:0xe6e0d2,toneMapped:false});
}
export function create(scene,renderer,id){
  const p=profileFor(id);
  if(!p)throw Error('Unknown Forest Park route level');
  const b=boundsFor(p),Y=p.rise,roof=p.kind==='vault',terminal=p.kind==='terminal';
  const stepRun=p.feature==='ramp'?0:Math.round(p.run/.41);
  const [night,accent,body,brassColor,glow]=p.colors;
  const floor=(_x,z)=>Y*Math.min(1,Math.max(0,(z-b.low)/(b.high-b.low)));
  const outside=(x,z)=>z<(-p.length)||z>b.end||(z<b.low?(x<b.left||x>b.right):z<b.high?Math.abs(x)>b.stair:Math.abs(x)>p.width);
  const root=new Group();root.name=p.name+' / '+p.theme;scene.add(root);
  scene.background=new Color(night);
  scene.fog=new Fog(night,roof?.012:.009);
  scene.environment=makeEnvironment(renderer,'subway');scene.environmentIntensity=roof?.31:.48;
  const pipeline=makePipeline(renderer,scene,{mode:'subway',bloomStrength:roof?.155:.095,aoStrength:.89,shaftStrength:0,exposure:1.10});
  const walls=[],props=[],bins=new Map(),lights=[],tmp=new Transform();
  const mat=(color,roughness=.71,metalness=0,extra={})=>new Standard({color,roughness,metalness,...extra});
  const textureWall=finish(p,body,0x352d38,roof?'brick':'concrete');
  const textureAccent=finish(p,accent,0x202332,'tile');
  const textureFloor=finish(p,roof?0x928582:0x918d88,0x4d4650,'tile');textureFloor.repeat.set(4,10);
  const stone=mat(0xffffff,.77,0,{map:textureWall,bumpMap:textureWall,bumpScale:.027});
  const panel=mat(0xf3e8dc,.61,0,{map:textureAccent,bumpMap:textureAccent,bumpScale:.015});
  const walk=mat(0xe0d7cd,.77,0,{map:textureFloor,bumpMap:textureFloor,bumpScale:.021});
  const concrete=mat(body),dark=mat(0x292631,.82),iron=mat(0x313748,.48,.43);
  const brass=mat(brassColor,.40,.48),slate=mat(accent,.72,.18),white=mat(0xd5ccb9,.62);
  const amber=mat(0xffd2a2,.47,0,{emissive:0xff974d,emissiveIntensity:.68});
  const colorLamp=mat(glow,.38,0,{emissive:glow,emissiveIntensity:.52});
  const rails=mat(0x797e83,.42,.79),wood=mat(0x714a3b,.86),soil=mat(0x2a282c,.97);
  function part(m,x,y,z,w,h,d,solid=false,rot=0,shape=box,roll=0,pitch=0){
    if(!bins.has(shape))bins.set(shape,new Map());const bm=bins.get(shape);
    if(!bm.has(m))bm.set(m,[]);bm.get(m).push([x,y,z,w,h,d,rot,roll,pitch]);
    if(solid)walls.push(new Bounds(new Vec(x-w/2,y-h/2,z-d/2),new Vec(x+w/2,y+h/2,z+d/2)));
  }
  function sign(t,s,x,y,z,w,h,r=0,hero=false){
    const mesh=new Mesh(plane,artwork(p,t,s,hero));mesh.position.set(x,y,z);mesh.rotation.y=r;mesh.scale.set(w,h,1);root.add(mesh);
  }
  function lamp(x,y,z,warm,wide=false){
    part(iron,x,y,z,wide?.78:.49,.24,.39);
    part(warm?amber:colorLamp,x,y-.137,z,wide?.67:.41,.112,.321);
    for(const side of [-1,1])part(brass,x+side*(wide?.29:.177),y-.154,z,.035,.136,.334);
    part(iron,x,y+.244,z,.069,.36,.071);lights.push([x,y-.26,z,warm]);
  }
  function vault(z,base,rise,radius,depth,k){
    const pieces=22;
    for(let i=0;i<pieces;i++){
      const a=(i+.5)*Math.PI/pieces, tangent=Math.atan2(rise*Math.cos(a),-radius*Math.sin(a));
      const dl=Math.PI/pieces*Math.hypot(radius*Math.sin(a),rise*Math.cos(a));
      part(k&&i%5===2?brass:k?stone:dark,Math.cos(a)*radius,base+Math.sin(a)*rise,z,dl+.027,k?.233:.125,depth,false,0,box,tangent);
    }
  }
  const trackEnd=b.low+.12,platformCenter=(b.low-p.length)*.5,platformLength=p.length+b.low;
  part(walk,(b.left+b.right)/2,-.16,platformCenter,b.right-b.left,.32,platformLength);
  part(panel,3.52,-.23,platformCenter,.13,.51,platformLength);
  part(brass,3.26,.014,platformCenter,.34,.034,platformLength);
  for(let z=-p.length+.14;z<7.9;z+=.265)for(const x of [3.16,3.27,3.38])part(dark,x,.036,z,.034,.015,.036);
  part(soil,5.38,-.79,-48,4.25,.28,117);
  const siding=terminal?[4.38,5.81,7.71,9.14]:[4.38,5.81];
  for(const x of siding)part(rails,x,-.53,-48,.082,.136,116.5);
  for(let z=-105;z<trackEnd;z+=.74){
    part(wood,5.10,-.664,z,2.09,.167,.22);
    if(terminal)part(wood,8.43,-.666,z,2.12,.165,.22);
  }
  const platformPitch=roof?4.6:5.1;
  for(let z=-p.length-5.2;z<10.5;z+=platformPitch){
    part(stone,-5.56,1.76,z,.26,3.9,platformPitch+.01);
    part(panel,-5.403,.55,z,.15,1.10,platformPitch+.011);
    part(brass,-5.292,1.132,z,.041,.076,platformPitch+.012);
    part(roof?stone:concrete,terminal?10.08:7.91,1.75,z,.245,roof?4.4:4.02,platformPitch+.01);
    if(z<-p.length+1||z>6.5)continue;
    if(roof){
      vault(z,2.55,1.87,6.49,.31,1);vault(z+platformPitch/2,2.58,1.86,6.53,platformPitch+.025,0);
      part(iron,-4.96,1.4,z,.33,2.8,.43,true);
      part(panel,-4.956,.71,z,.372,1.42,.49);
      part(brass,-4.956,2.74,z,.45,.12,.48);
      lamp(-2.2,3.75,z,false);lamp(1.55,3.63,z,true);
    }else{
      part(iron,-4.96,1.35,z,.21,2.78,.29,true);
      part(iron,2.93,1.37,z,.18,2.81,.24);
      part(iron,-1.03,3.13,z,8.15,.16,.30);
      if(terminal||Math.round(z/platformPitch)%3!==0)part(slate,-1.10,3.32,z,8.23,.22,platformPitch-.045);
      lamp(-1.97,2.99,z,false,true);
      for(let n=0;n<3;n++)part(concrete,8.24+(terminal?2:0),4.1+n*.213,z,.33,.21,platformPitch+.04);
    }
  }
  part(dark,-.95,1.92,-p.length-.14,8.7,4.12,.32,true);
  sign(p.name.toUpperCase(),'BLUE LINE  /  STOP '+String(p.ordinal).padStart(2,'0'),-1.00,2.67,-p.length+.045,6.14,1.43);
  sign(p.name.toUpperCase(),p.details[1],-5.28,2.37,-p.length*.50,3.58,.93,Math.PI/2);
  sign(p.details[0],p.details[2],0,2.91,7.77,4.06,.88,Math.PI);

  if(stepRun){
    const dz=p.run/stepRun;
    for(let i=0;i<stepRun;i++){
      const z=b.low+dz*(i+.5),y=floor(0,z);
      part(walk,0,y-.083,z,b.stair*2,.166,dz+.015);
      part(i%7===0?brass:iron,0,y+.003,z-dz*.40,b.stair*2-.04,.036,.072);
    }
  }else{
    const norm=Math.hypot(p.run,Y),mid=(b.low+b.high)/2, ang=-Math.atan2(Y,p.run);
    part(walk,0,Y/2-.084,mid,b.stair*2,.172,norm+.075,false,0,box,0,ang);
    for(const s of [-1,1])part(brass,s*(b.stair-.37),Y/2+.007,mid,.067,.021,norm,false,0,box,0,ang);
  }
  for(const side of [-1,1]){
    const mid=(b.low+b.high)/2, pitch=-Math.atan2(Y,p.run), len=Math.hypot(Y,p.run);
    part(brass,side*(b.stair+.03),Y/2+1.00,mid,.053,.055,len+.05,false,0,box,0,pitch);
    for(let z=b.low+.37;z<b.high;z+=1.5){
      const y=floor(0,z);
      part(iron,side*(b.stair+.09),y+.49,z,.065,1.06,.067);
      part(panel,side*(b.stair+.18),y+.49,z,.19,1.18,1.53);
      part(stone,side*(b.stair+.32),y+1.75,z,.24,1.43,1.54);
    }
  }
  for(let z=b.low+2;z<b.high;z+=3.2)lamp(0,floor(0,z)+3.35,z,true);
  const gate={x:.705,y:Y,z:b.high+4.25}, mid=(b.high+b.end)/2, hallLength=b.end-b.high, W=p.width;
  part(walk,0,Y-.16,mid,W*2+.18,.32,hallLength+.04);
  for(const s of [-1,1])for(let z=b.high+1.93;z<b.end;z+=3.85){
    part(stone,s*(W+.12),Y+(roof?1.55:.72),z,.24,roof?3.14:1.50,3.86);
    part(panel,s*(W-.03),Y+.45,z,.16,.91,3.86);
    part(brass,s*(W-.118),Y+.91,z,.086,.086,3.85);
    part(iron,s*(W-.35),Y+(roof?1.79:1.61),z,.245,roof?3.58:3.22,.20);
    if(!roof)for(let i=0;i<4;i++)part(rails,s*(W-.09),Y+1.63+i*.147,z,.048,.037,3.86);
  }
  for(let z=b.high+2.0;z<b.end;z+=roof?4.86:4.76){
    if(roof){
      vault(z,Y+2.85,2.46,W,.36,1);vault(z+2.42,Y+2.87,2.44,W+.06,4.925,0);
    }else{
      part(iron,0,Y+3.28,z,W*2,.16,.29);
      part(slate,0,Y+3.45,z,terminal?W*2:W*1.86,.22,p.feature==='glass'?2.98:3.65);
      for(const s of [-1,1])part(iron,s*W*.68,Y+3.17,z,W*.59,.08,.07);
    }
    lamp(-W*.46,Y+(roof?4.06:3.08),z,true,true);
    lamp(W*.42,Y+(roof?4.06:3.08),z,!roof&&p.ordinal%3===0?false:true);
  }
  part(stone,0,Y+1.96,b.end+.16,W*2+.46,4.12,.33,true);
  part(brass,0,Y+3.97,b.end-.037,W*1.27,.09,.105);
  sign(p.details[0],p.name.toUpperCase(),0,Y+2.73,b.end-.04,Math.min(8.9,W*1.52),2.55,Math.PI,true);
  sign('UPPER HALL','SURVIVOR SHELTER',0,Y+2.43,gate.z-.24,3.59,.70,Math.PI);
  // Match the existing six animated gate spindles without changing their passage logic.
  for(let g=0;g<6;g++){
    const x=gate.x+(g-2.5)*1.41-.705,z=gate.z;
    part(iron,x,Y+.39,z,.43,.78,1.46);
    part(brass,x,Y+.816,z,.52,.098,1.59);
    part(slate,x,Y+.114,z,.47,.135,1.58);
    for(const side of [-1,1]){
      part(iron,x,Y+.61,z+side*.741,.45,.426,.121);
      part(rails,x,Y+.36,z+side*.807,.26,.24,.035);
      part(white,x,Y+.63,z+side*.818,.20,.068,.037);
    }
    part(rails,x+.187,Y+.742,z,.103,.197,.275);
  }

  const rd=rng(p.id);
  function bench(s,z){
    const x=s*(W-.70);
    part(iron,x,Y+.22,z,.57,.43,1.55,true);
    for(let i=0;i<5;i++)part(wood,x+(i-2)*.101,Y+.469,z,.087,.086,1.64);
    for(let i=0;i<3;i++)part(wood,x+s*.21,Y+.61+.083*i,z,.09,.075,1.64);
    part(brass,x,Y+.58,z-.59,.56,.047,.063);
    part(brass,x,Y+.58,z+.59,.56,.047,.063);
  }
  for(const side of [-1,1]){
    bench(side,b.high+8.9+(p.ordinal%3)*.63);bench(side,b.end-3.42-side*.42);
    for(let n=0;n<8;n++){
      const z=b.high+6.3+n*1.52;
      part(brass,side*(W-1.38),Y+.013,z,.077,.024,.29);
    }
  }
  function fixture(z,side,k){
    const x=side*(W-.56), y=Y;
    if(k==='planter'||k==='prairie'){
      part(stone,x,y+.28,z,.84,.56,1.48,true);
      part(soil,x,y+.559,z,.65,.055,1.27);
      for(let i=0;i<22;i++){
        const zz=z+(rd()-.5)*1.20,xx=x+(rd()-.5)*.52, h=.21+rd()*.34;
        part(i%4?slate:brass,xx,y+.55+h/2,zz,.09,h,.13,false,rd()*3,cylinder);
      }
    }else if(k==='glass'||k==='beacon'||k==='violet'){
      part(iron,x,y+1.36,z,.44,2.70,1.38,true);
      part(colorLamp,x-side*.24,y+1.64,z,.068,1.70,1.19);
      for(let j=-2;j<=2;j++)part(brass,x-side*.28,y+1.63+j*.31,z,.042,.039,1.24);
      part(white,x-side*.33,y+.81,z,.022,.197,.85);
    }else if(k==='parcel'||k==='brick'||k==='terminal'){
      part(slate,x,y+.97,z,.56,1.94,1.56,true);
      for(let n=0;n<4;n++)for(let i=0;i<4;i++){
        part(n%2?iron:wood,x-side*.296,y+.31+n*.41,z+(i-1.5)*.39,.077,.325,.348);
        part(brass,x-side*.341,y+.35+n*.41,z+(i-1.5)*.39,.038,.052,.13);
      }
    }else{
      part(dark,x,y+1.32,z,.51,2.64,1.42,true);
      part(k==='switchboard'||k==='iron'?iron:panel,x-side*.26,y+1.64,z,.111,1.70,1.39);
      for(let i=0;i<12;i++){
        const h=.95+Math.floor(i/4)*.45,u=z+((i%4)-1.5)*.32;
        part(i%3?brass:colorLamp,x-side*.34,y+h,u,.033,.21,.168);
      }
    }
    sign(p.details[1],p.theme.toUpperCase(),x-side*.41,Y+2.80,z,1.52,.50,side>0?-Math.PI/2:Math.PI/2);
  }
  fixture(b.high+14.26,1,p.feature);fixture(b.high+16.73,-1,p.feature);
  if(terminal){
    for(const x of [-2.2,0,2.2])part(brass,x,Y+.012,b.end-1.58,1.94,.026,.072);
    sign('FOREST PARK','TERMINAL  /  CAMPAIGN FINALE',0,Y+3.59,b.high+7.07,6.61,.91,Math.PI);
  }else if(p.feature==='prairie'||p.feature==='mosaic'){
    for(const side of [-1,1])for(let i=0;i<12;i++){
      const z=b.high+6.8+i*1.21;
      part(i%3?brass:panel,side*(W-1.81),Y+.014,z,.155,.025,.155,false,Math.PI/4);
    }
  }
  for(let n=0;n<28;n++){
    const s=n%2?1:-1,z=b.high+6.8+rd()*(hallLength-7.8),x=s*(W-.53-rd()*.81);
    part(n%4?white:slate,x,Y+.019,z,.067+rd()*.16,.019,.087+rd()*.14,false,rd()*3.1);
  }
  if(!roof){
    // Soft silhouettes, not real building footprints or routes. The playable deck is fully bounded.
    const back=mat(night,.92),light=mat(glow,.88,0,{emissive:glow,emissiveIntensity:.08});
    for(const s of [-1,1])for(let i=0;i<10;i++){
      const z=-39+i*9.3,h=3.25+rd()*7.0,x=s*(16+rd()*9);
      part(back,x,h/2-1,z,5+rd()*8,h,7.6);
      for(let k=0;k<3;k++)for(let j=0;j<3;j++)if(rd()>.48)part(light,x-s*3.2,.2+k*1.5,z-2.45+j*1.6,.114,.36,.51);
    }
  }
  for(const [shape,mats] of bins)for(const [m,rows] of mats){
    const all=new Instances(shape,m,rows.length);
    rows.forEach(([x,y,z,w,h,d,r,roll,pitch],i)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(pitch,r,roll);tmp.updateMatrix();all.setMatrixAt(i,tmp.matrix);});
    all.computeBoundingSphere();all.instanceMatrix.needsUpdate=true;root.add(all);
  }
  scene.add(new Hemi(roof?0xc7dbff:0xdce9ff,0x56434e,roof?.73:1.04),new Hemi(0xffd9b0,0x2f3e54,.23));
  const pts=Array.from({length:6},()=>{const l=new Point(0xffbc83,10,14,1.68);scene.add(l);return l;});
  const assigned=[],tgt=new Vec();
  function lightTick(cam,time){
    assigned.length=0;
    const pos=cam.position;
    for(let i=0;i<lights.length;i++){
      const v=lights[i],ds=(v[2]-pos.z)**2+.56*(v[0]-pos.x)**2+.42*(v[1]-pos.y)**2;
      let k=assigned.length;
      while(k>0&&assigned[k-1][0]>ds)k--;
      if(k<pts.length){assigned.splice(k,0,[ds,i]);if(assigned.length>pts.length)assigned.pop();}
    }
    for(let i=0;i<pts.length;i++){
      const l=pts[i],a=lights[assigned[i][1]]; l.position.set(a[0],a[1],a[2]);l.color.setHex(a[3]?0xffbe8b:glow);
      l.intensity=(a[3]?14.3:9.35)*(1+.026*Math.sin(time*1.33+i));
    }
  }
  const audienceZ=b.end-(terminal?8.4:7.77), farX=terminal?3.16:2.56;
  return {
    id:p.slug,name:p.name,title:p.name.toUpperCase()+'<br>'+p.theme.toUpperCase(),tagline:'BLUE LINE / STOP '+String(p.ordinal).padStart(2,'0'),
    objective:terminal?'Make the final stand at the terminal.<br>Keep all three survivors alive.':'Follow the light to '+p.theme.toLowerCase()+'.<br>Keep all three survivors alive until the last train.',
    unit:'BLUE LINE / '+p.details[0],footer:p.name.toUpperCase()+' · '+p.theme.toUpperCase(),
    far:roof?148:169,walls,props,gate,train:{x:5.10,y:0,stop:-4.0,title:-7.8,approach:63},
    survivors:[[-farX,Y,audienceZ],[.16,Y,audienceZ+1.60],[farX,Y,audienceZ-.38]],
    extras:[[-3.62,0,-17.0],[.96,0,2.3],[-4.0,Y,audienceZ-3.5],[3.84,Y,audienceZ+2.1]],
    start:{at:[.12,0,-10.12],yaw:Math.PI,pitch:-.024},benchmark:{at:[.12,0,-11.22],yaw:Math.PI,pitch:-.02},
    outside,floor,ceiling:(_x,z)=>z<b.low?2.49:z<b.high?floor(0,z)+2.44:Y+(roof?4.1:2.94),
    slope:(x,z)=>Math.abs(x)<=b.stair&&z>b.low&&z<b.high?Y/p.run:0,
    spawn(i,stop,out){out.set(4.86,0,stop-3.7-Math.floor(i%4/2)*14.34+(i%2)*7.8);return -Math.PI/2;},
    steer(pos,_a,lane,_u,target,out){
      if(pos.x>3.35&&pos.z<b.low)return out.set(2.76,0,pos.z);
      if(pos.z<b.low-.37)return out.set(0,0,b.low+.64);
      if(pos.z<b.high)return out.set(0,floor(0,pos.z),b.high+.72);
      if(pos.z<gate.z-1)return out.set(lane,Y,gate.z-1.01);
      if(pos.z<gate.z+1.15)return out.set(lane,Y,gate.z+1.56);
      return out.copy(target);
    },
    handLight(_x,_y,z,top,tint){if(z>b.low){top.set(1,.88,.73);tint.set(.12,-.17);}else{top.set(.82,.9,1);tint.set(.13,-.14);}},
    titleCamera(cam,t){cam.position.set(-3.03+Math.sin(t*.22)*.36,Y+1.63,b.high+5.3+Math.cos(t*.22)*.72);cam.lookAt(tgt.set(.38,Y+2.22,b.end-1.24));cam.fov=60;},
    frame({cam,time}){lightTick(cam,time);},attach(){},pipeline,ready:Promise.resolve()
  };
}
