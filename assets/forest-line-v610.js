import {Rt as Group,nn as Mesh,at as Box,_n as Plane,yt as Cylinder,cn as Standard,rn as Basic,it as Bounds,Gr as Vec,Bt as Hemi,vn as Point,Pt as Fog,pt as Color,lt as CanvasTexture,fr as Repeat,yr as SRGB,Ut as Instances,pn as Transform} from './train-BwcV6xoY.js';
import {nt as makePipeline,U as makeEnvironment} from './pbr-v54-finish-3300032771e2.js';
import {boundsFor} from './forest-line-v600-data.js';
import {artProfile as profileFor} from './station-architecture-v610.js';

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
  const tex=draw(hero?960:768,hero?260:182,(c,w,h)=>{
    c.fillStyle=hero&&p.kind==='terminal'?'#104a87':'#122235';c.fillRect(0,0,w,h);
    c.fillStyle='#24639b';c.fillRect(0,0,19,h);c.fillRect(w-19,0,19,h);
    c.strokeStyle='#cee0e5';c.lineWidth=2;c.strokeRect(29,13,w-58,h-26);c.lineWidth=1;
    c.fillStyle='#e8eded';c.textBaseline='middle';c.textAlign='left';
    c.font='760 '+(hero?77:61)+'px system-ui';c.fillText(title,53,h*.42,w-107);
    if(sub){c.fillStyle='#d0deea';c.font='610 '+(hero?28:23)+'px system-ui';c.fillText(sub,54,h*.75,w-104);}
  });
  return new Basic({map:tex,color:0xd7dce0,toneMapped:true});
}
export function create(scene,renderer,id){
  const p=profileFor(id);
  if(!p)throw Error('Unknown Forest Park route level');
  const b=boundsFor(p),Y=p.rise,roof=p.kind==='vault',terminal=p.kind==='terminal';
  const stepRun=p.feature==='ramp'?0:Math.round(p.run/.41);
  const [night,accent,body,brassColor,glow]=p.colors;
  const stationTitle=id==='forest-park'?'Forest Park Transit Center':p.name.split(' (')[0];
  const floor=(_x,z)=>Y*Math.min(1,Math.max(0,(z-b.low)/(b.high-b.low)));
  const outside=(x,z)=>z<(-p.length)||z>b.end||(z<b.low?(x<b.left||x>b.right):z<b.high?Math.abs(x)>b.stair:Math.abs(x)>p.width);
  const root=new Group();root.name=p.name+' / '+p.theme;scene.add(root);
  scene.background=new Color(night);
  scene.fog=new Fog(night,roof?.012:.009);
  scene.environment=makeEnvironment(renderer,'subway');scene.environmentIntensity=roof?.31:.48;
  const pipeline=makePipeline(renderer,scene,{mode:'subway',bloomStrength:roof?.155:.095,aoStrength:.89,shaftStrength:0,exposure:1.10});
  const walls=[],props=[],bins=new Map(),lights=[],tmp=new Transform();
  const mat=(color,roughness=.71,metalness=0,extra={})=>new Standard({color,roughness,metalness,...extra});
  const paleTile=['new-tile','glaze','red-glaze','green-glaze','inlay'].includes(p.style);
  const textureWall=finish(p,body,paleTile?0x8a8f8d:0x6a7375,paleTile?'brick':'concrete');
  const textureAccent=finish(p,accent,0x202332,'tile');
  const textureFloor=finish(p,p.style==='new-tile'?0x8e9392:roof?0x9a9992:0x919592,0x636d6b,'tile');textureFloor.repeat.set(4,10);
  const stone=mat(0xffffff,.77,0,{map:textureWall,bumpMap:textureWall,bumpScale:.027});
  const panel=mat(0xf3e8dc,.61,0,{map:textureAccent,bumpMap:textureAccent,bumpScale:.015});
  const walk=mat(0xe0d7cd,.77,0,{map:textureFloor,bumpMap:textureFloor,bumpScale:.021});
  const concrete=mat(body),dark=mat(0x292631,.82),iron=mat(0x313748,.48,.43);
  const brass=mat(brassColor,.40,.48),slate=mat(accent,.72,.18),white=mat(0xd5ccb9,.62);
  const amber=mat(0xe7e9dd,.48,0,{emissive:0xcfe0e2,emissiveIntensity:.52});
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
  part(mat(p.style==='branch-canopy'?0x2f6996:0xccab4d),3.26,.014,platformCenter,.34,.034,platformLength);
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
      if(p.style==='new-tile'){
        // Three separately profiled roof surfaces, fully stylized in span and length.
        vault(z+platformPitch/2,2.70,1.38,3.02,platformPitch+.039,0);
        for(const side of [-1,1])for(let k=0;k<12;k++){
          const a=(k+.5)*Math.PI/12,rr=2.43,hh=1.14;
          part(stone,side*4.54+rr*Math.cos(a),2.59+hh*Math.sin(a),z,(Math.PI/12)*Math.hypot(rr*Math.sin(a),hh*Math.cos(a))+.023,.137,platformPitch+.029,false,0,box,Math.atan2(hh*Math.cos(a),-rr*Math.sin(a)));
        }
      }else{
        vault(z+platformPitch/2,2.57+(p.ordinal%3)*.11,1.75+(p.ordinal%3)*.15,6.53,platformPitch+.032,0);
        if(p.style==='granite'||p.style==='inlay')vault(z,2.56,1.91,6.51,.14,1);
        part(iron,-4.99,1.36,z,.20,2.72,.32,true);
      }

    }else{
      part(iron,-4.96,1.35,z,.21,2.78,.29,true);
      part(iron,2.93,1.37,z,.18,2.81,.24);
      part(iron,-1.03,3.13,z,8.15,.16,.30);
      if(terminal||!['angular','gullwing','branch-canopy'].includes(p.style)&&Math.round(z/platformPitch)%3!==0)part(slate,-1.10,3.32,z,8.23,.16,platformPitch-.045);
      lamp(-1.97,2.99,z,false,true);
      for(let n=0;n<3;n++)part(concrete,8.24+(terminal?2:0),4.1+n*.213,z,.33,.21,platformPitch+.04);
    }
  }
  part(dark,-.95,1.92,-p.length-.14,8.7,4.12,.32,true);
  sign(stationTitle,'Blue Line  •  '+String(p.ordinal).padStart(2,'0'),-1.00,2.67,-p.length+.045,6.14,1.43);
  sign(stationTitle,'Blue Line',-5.28,2.37,-p.length*.50,3.58,.93,Math.PI/2);
  sign(stationTitle,'Upper level',0,2.91,7.77,4.06,.88,Math.PI);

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
  for(let z=b.low+2;z<b.high;z+=3.2)lamp(0,floor(0,z)+3.35,z,false);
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
      if(p.style==='glaze'||p.style==='new-tile'){
        part(concrete,0,Y+4.95,z,W*2.13,.21,4.91);
        for(const s of [-1,1]){part(iron,s*W*.43,Y+4.73,z,.32,.27,4.90);part(stone,s*(W-.15),Y+4.19,z,.35,1.4,4.91);}
      }else{
        const rc=2.36+(p.ordinal%3)*.13;
        vault(z+2.42,Y+2.81,rc,W+.08,4.93,0);
        part(concrete,0,Y+4.8,z,W*2.22,.24,4.94);
      }
    }else{
      part(iron,0,Y+3.28,z,W*2,.16,.29);
      if(terminal||!['angular','gullwing','branch-canopy'].includes(p.style))part(slate,0,Y+3.45,z,terminal?W*2:W*1.86,.17,terminal?4.80:3.79);
      for(const s of [-1,1])part(iron,s*W*.68,Y+3.17,z,W*.59,.08,.07);
    }
    if(p.style==='inlay')lamp(-W*.46,Y+4.06,z,false,true);
  }
  part(stone,0,Y+1.96,b.end+.16,W*2+.46,4.12,.33,true);
  const signSpan=terminal?10.1:Math.min(4.6,W*.87);
  part(terminal?mat(0x185788,.57):iron,0,Y+2.98,b.end-.036,signSpan+.15,terminal?.94:.78,.12);
  sign(stationTitle,terminal?'Blue Line  •  Terminal':'Blue Line',0,Y+2.98,b.end-.103,signSpan,terminal?.89:.70,Math.PI,true);
  sign('Upper level','Fictional play area',0,Y+2.46,gate.z-.24,3.32,.65,Math.PI);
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
  const coolMetal=mat(0xa7aeb0,.51,.55);
  const fascia=mat(0x195482,.59,.10);
  const glassColor=mat(0x496f7d,.24,.37);
  const paleGlass=mat(0xa8bcb8,.38,.12,{emissive:0x536c72,emissiveIntensity:.10});
  const reveal=mat(0x5e686b,.68,.27),conduit=mat(0x646e76,.56,.51);
  const trim=mat(0xa5a69b,.75);
  const lightInk=mat(0x191e26,.67);
  function post(x,y,z,h,rot=0){
    part(slate,x,y+h/2,z,.148,h,.31,false,rot);
    for(const s of [-1,1])part(slate,x+s*.145,y+h/2,z,.082,h,.34,false,rot);
    part(reveal,x,y+.031,z,.38,.064,.37);part(coolMetal,x,y+h-.04,z,.36,.075,.36);
  }
  function fluorescent(x,y,z,d=1.89){
    part(coolMetal,x,y,z,.29,.112,d);
    part(colorLamp,x,y-.065,z,.172,.052,d-.12);
    for(let i=0;i<3;i++)part(lightInk,x,y-.026,z+(i-1)*(d/2-.072),.304,.088,.036);
    lights.push([x,y-.14,z,false]);
  }
  function tube(x,y,z,l){
    for(const k of [0,.12,.24])part(conduit,x,y+k,z,.036,.039,l);
    for(let n=z-l/2+.18;n<z+l/2;n+=2.17)part(reveal,x,y+.12,n,.055,.342,.055);
  }
  function opening(side,z,w,h){
    const x=side*(W-.119),y=Y+1.29+h/2;
    part(glassColor,x,y,z,.057,h,w);
    for(const zz of [z-w*.5,z,z+w*.5])part(coolMetal,x-side*.025,y,zz,.106,h+.083,.047);
    for(const yy of [y-h*.5,y+h*.5])part(coolMetal,x-side*.03,yy,z,.114,.061,w+.078);
    part(reveal,x-side*.05,y-h/2-.045,z,.22,.03,w+.11);
  }
  function screenFixture(z,side,type){
    const X=side*(W-.47);
    const glazed=type==='glass-block', frame=type==='granite'?trim:coolMetal;
    const y=Y+1.49;
    if(glazed){
      const tileMat=p.slug==='pulaski'?mat(0xd3b744,.51):mat(0xb8c2b7,.49);
      part(tileMat,X,Y+.62,z,.23,1.24,2.57);
      for(let i=0;i<4;i++)for(let j=0;j<8;j++){
        part(paleGlass,X-side*.09,y+i*.214,z+(j-3.5)*.243,.12,.204,.231);
        part(frame,X-side*.143,y+.079+i*.214,z+(j-3.5)*.243,.034,.026,.226);
      }
      return;
    }
    if(type==='quatrefoil'){
      const pt=draw(768,384,(ctx,w,h)=>{
        ctx.fillStyle='#e6d7c5';ctx.fillRect(0,0,w,h);
        const palette=['#a587a5','#865076','#d8ad65','#c2beb1','#467f89','#e2c7b8'];
        for(let i=0;i<12;i++)for(let j=0;j<6;j++){
          const x=i*64,y=j*64;
          ctx.fillStyle=palette[(i+j*2+Math.floor(i/3))%palette.length];ctx.fillRect(x+1,y+1,62,62);
          ctx.fillStyle=palette[(i*2+j+3)%palette.length];ctx.beginPath();
          ctx.arc(x+31,y+31,28,-Math.PI*(i%4)/2,Math.PI/2-Math.PI*(i%4)/2);ctx.lineTo(x+31,y+31);ctx.fill();
        }
      });
      const panelMesh=new Mesh(plane,mat(0xded4c3,.4,0,{map:pt,bumpMap:pt,bumpScale:.032}));
      panelMesh.position.set(X-side*.041,Y+1.92,z);panelMesh.scale.set(2.6,1.51,1);
      panelMesh.rotation.y=side===1?-Math.PI/2:Math.PI/2;root.add(panelMesh);
      return;
    }
    if(type==='green-glaze'||type==='angular'){
      const artwork=draw(768,384,(ctx,w,h)=>{
        const cols=type==='angular'?['#285165','#839b9e','#c5bdab','#8a7770']:['#4b7865','#ba9879','#8aa3a0','#e6c29c'];
        ctx.fillStyle='#aeb9b1';ctx.fillRect(0,0,w,h);
        for(let j=0;j<4;j++){ctx.fillStyle=cols[j];ctx.beginPath();ctx.moveTo(0,j*103);ctx.bezierCurveTo(255,35+j*77,435,-15+j*100,w,59+j*99);ctx.lineTo(w,107+j*99);ctx.bezierCurveTo(438,15+j*116,290,35+j*83,0,j*108+54);ctx.fill();}
        ctx.lineWidth=4;ctx.strokeStyle='#dad8c7';ctx.strokeRect(13,13,w-26,h-26);
      });
      const m=new Mesh(plane,mat(0xffffff,.59,0,{map:artwork}));
      m.position.set(X-side*.081,Y+1.83,z);m.scale.set(2.38,1.22,1);m.rotation.y=side===1?-Math.PI/2:Math.PI/2;root.add(m);
      for(const s of [-1,1]){part(frame,X-side*.061,Y+1.83+s*.638,z,.075,.054,2.45);part(frame,X-side*.061,Y+1.83,z+s*1.219,.075,1.27,.057);}
      return;
    }
    if(roof){
      part(type==='granite'?trim:stone,X-.044*side,Y+1.78,z,.271,1.98,2.53);
      part(frame,X-side*.194,Y+.78,z,.067,.080,2.58);
      if(type==='inlay'){
        for(let k=0;k<12;k++){part(white,X-side*.176,Y+1.98,z+(k-5.5)*.21,.049,.391,.204);}
        sign('CLINTON','BLUE LINE',X-side*.21,Y+1.98,z,2.21,.37,side<0?Math.PI/2:-Math.PI/2);
      }else sign(p.name.toUpperCase(),'BLUE LINE',X-side*.19,Y+2.02,z,2.43,.51,side<0?Math.PI/2:-Math.PI/2);
    }else{
      const w=type==='aluminum'?2.93:2.58;
      opening(side,z,w,type==='windbreak'?1.53:1.16);
      for(const dz of [-w*.5,w*.5])part(frame,X,Y+1.65,z+dz,.112,2.8,.125);
      part(type==='blue-fascia'?fascia:frame,side*(W-.425),Y+2.78,z,.27,.15,w+.27);
    }
  }
  if(roof){
    // Read the public materials and lighting, not the shape or dimensions of the actual station.
    for(const s of [-1,1]){
      for(let z=-p.length+3.2;z<7.5;z+=3.67){
        if(s<0)post(-4.92,0,z,3.05);else post(2.71,0,z,3.03);
        const fy=p.style==='new-tile'?3.58:3.62;
        fluorescent(s*1.72,fy,z,p.style==='new-tile'?2.38:1.94);
      }
      tube(s*(s<0?5.36:7.68),2.47,platformCenter,platformLength);
      for(let z=b.high+9.1;z<b.end-3.6;z+=6.3)screenFixture(z,s,p.style);
    }
    for(let z=b.high+2;z<b.end-1;z+=4.03)fluorescent(0,Y+4.88,z,2.71);
  }else{
    for(let z=b.high+1.81;z<b.end-1.1;z+=4.78){
      const y=Y+3.1;
      for(const s of [-1,1]){
        const x=s*W*.77;
        if(p.style==='truss'){
          part(coolMetal,x,Y+1.49,z,.39,2.97,.36);
          part(iron,0,y+.21,z,W*1.83,.11,.13);
          part(iron,0,y-.414,z,W*1.83,.105,.12);
          for(let i=0;i<10;i++)part(conduit,(i-4.5)*(W*.178),y-.10,z,W*.196,.074,.078,false,0,box,i%2?.38:-.38);
        }else if(['gullwing','branch-canopy','angular'].includes(p.style)){
          part(reveal,x,Y+1.33,z,.156,2.69,.213);
          for(const k of [-1,1])part(coolMetal,x+k*.291,Y+2.779,z,.143,.89,.169,false,0,box,-k*.68);
          if(p.style==='gullwing'||p.style==='angular'){
            const a=(p.style==='angular'?.17:.092)*s;
            part(p.style==='angular'?white:slate,s*W*.465,Y+3.47,z,W*.963,.14,3.99,false,0,box,a);
            part(p.style==='angular'?coolMetal:fascia,s*W*.947,Y+3.47+Math.sin(a)*W*.47,z,.122,.153,3.99);
          }
        }else{
          part(coolMetal,x,Y+1.51,z,.116,3.02,.153);
          part(p.style==='blue-fascia'?fascia:coolMetal,s*(W-.14),Y+3.51,z,.165,.174,4.79);
        }
      }
      fluorescent(0,Y+2.96,z,2.60);
    }
    for(const s of [-1,1]){
      if(p.style==='quatrefoil'||p.style==='angular'){
        // Long, dark-framed glazing with pale panel infill, authored as an exterior finish.
        for(let z=b.high+2.3;z<b.end-1.6;z+=3.89){
          opening(s,z,3.78,1.71);
          part(iron,s*(W-.165),Y+2.98,z,.15,.12,3.91);
          part(trim,s*(W-.133),Y+3.22,z,.27,.36,3.92);
          if(p.style==='quatrefoil')part(iron,s*(W-.41),Y+3.43,z,.62,.15,3.91);
        }
      }
      for(let z=b.high+10;z<b.end-2.4;z+=6.8)screenFixture(z,s,p.style);
      if(p.style==='aluminum'||p.style==='glass-block')for(let z=-p.length+2;z<5;z+=3.7){
        const x=s<0?-5.44:7.90;
        part(conduit,x,4.16,z,.06,.94,.058);
        for(let j=0;j<5;j++)part(conduit,x,3.80+j*.16,z,.034,.022,3.75);
      }
    }
  }
  for(let n=0;n<28;n++){
    const s=n%2?1:-1,z=b.high+6.8+rd()*(hallLength-7.8),x=s*(W-.53-rd()*.81);
    part(n%4?white:slate,x,Y+.019,z,.067+rd()*.16,.019,.087+rd()*.14,false,rd()*3.1);
  }
  if(!roof){
    // Broad retaining surfaces and sky, not invented real neighborhood buildings.
    const parapet=mat(night,.89), muted=mat(0x687471,.91);
    for(const sign of [-1,1])for(let i=0;i<12;i++){
      const z=-42+i*8.1,x=sign*(15.4+rd()*.3);
      part(parapet,x,-.60,z,2.05,2.52,8.14);
      part(muted,x,.74,z,2.18,.17,8.14);
    }
  }
  for(const [shape,mats] of bins)for(const [m,rows] of mats){
    const all=new Instances(shape,m,rows.length);
    rows.forEach(([x,y,z,w,h,d,r,roll,pitch],i)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(pitch,r,roll);tmp.updateMatrix();all.setMatrixAt(i,tmp.matrix);});
    all.computeBoundingSphere();all.instanceMatrix.needsUpdate=true;root.add(all);
  }
  scene.add(new Hemi(roof?0xf0f3ee:0xdce9ff,0x505b61,roof?1.04:1.16),new Hemi(0xdde2dc,0x304353,.28));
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
      const l=pts[i],a=lights[assigned[i][1]]; l.position.set(a[0],a[1],a[2]);l.color.setHex(a[3]?0xe9e8d4:glow);
      l.intensity=(a[3]?11.5:11.8)*(1+.026*Math.sin(time*1.33+i));
    }
  }
  const audienceZ=b.end-(terminal?8.4:7.77), farX=terminal?3.16:2.56;
  return {
    id:p.slug,name:p.name,title:stationTitle.toUpperCase(),tagline:'BLUE LINE / STOP '+String(p.ordinal).padStart(2,'0'),
    objective:terminal?'Make the final stand at the terminal.<br>Keep all three survivors alive.':'Reach the upper level.<br>Keep all three survivors alive until the last train.',
    unit:'BLUE LINE / '+p.name.toUpperCase(),footer:p.name.toUpperCase()+' · '+p.theme.toUpperCase(),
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
    titleCamera(cam,t){
      if(p.style==='new-tile'){cam.position.set(-1.20+Math.sin(t*.18)*.23,1.78,-21.0);cam.lookAt(tgt.set(.54,2.22,4.5));}
      else if(terminal){cam.position.set(-3.5+Math.sin(t*.18)*.24,Y+1.72,b.high+6.8+Math.cos(t*.22)*.58);cam.lookAt(tgt.set(.64,Y+3.19,b.end-1.1));}
      else{cam.position.set(-2.8+Math.sin(t*.22)*.29,Y+1.65,b.high+5.3+Math.cos(t*.21)*.63);cam.lookAt(tgt.set(.38,Y+2.29,b.end-1.24));}
      cam.fov=60;},
    frame({cam,time}){lightTick(cam,time);},attach(){},pipeline,ready:Promise.resolve()
  };
}
