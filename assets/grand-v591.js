import {Rt as Group,nn as Mesh,at as Box,_n as Plane,yt as Cylinder,cn as Standard,rn as Basic,it as Bounds,Gr as Vec,Bt as Hemi,vn as Point,Pt as Fog,pt as Color,lt as CanvasTexture,fr as Repeat,yr as SRGB,Ut as Instances,pn as Transform} from './train-BwcV6xoY.js';
import {nt as makePipeline,U as makeEnvironment} from './pbr-v54-finish-3300032771e2.js';

// Grand Exchange is a fictional underground market, not a model of the actual station.
export const grade = Object.freeze({start:7,end:18,rise:3.25,halfWidth:2.24});
export function floor(x,z){return grade.rise*Math.min(1,Math.max(0,(z-grade.start)/(grade.end-grade.start)));}
export function outside(x,z){
  return z < -34 || z > 43.4 || (z<7 ? x < -5.7 || x > 3.45 : z<18 ? Math.abs(x)>2.24 : Math.abs(x)>6.9);
}
const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
function canvas(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new CanvasTexture(c);t.colorSpace=SRGB;t.anisotropy=4;return t;
}
function ceramic(colors,rows,cols,rep,brick=false){
  const rnd=random(rows*671+cols*101);
  const t=canvas(512,512,(c,w,h)=>{
    const dx=w/cols,dy=h/rows;c.fillStyle=colors[0];c.fillRect(0,0,w,h);
    for(let r=0;r<rows;r++)for(let k=-1;k<cols;k++){
      const x=dx*(k+(brick && r%2?.5:0)),y=r*dy;
      const g=c.createLinearGradient(x,y,x+dx,y+dy);
      g.addColorStop(0,colors[1]);g.addColorStop(1,colors[2]);
      c.fillStyle=g;c.fillRect(x+2,y+2,dx-3.5,dy-3.5);
      c.fillStyle=colors[3];c.fillRect(x+3,y+3,dx-6,.9);
      for(let j=0;j<31;j++){
        c.fillStyle=j%2?'#fff6dd26':'#0a071a39';
        c.fillRect(x+4+rnd()*(dx-8),y+4+rnd()*(dy-8),.5+rnd()*2,.5+rnd()*1.5);
      }
    }
  });t.wrapS=t.wrapT=Repeat;t.repeat.set(...rep);return t;
}
function art(title,caption,theme='ink'){
  const amber=theme==='amber', display=theme==='glass';
  const tex=canvas(768,display?512:256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,amber?'#48291e':'#121f33');g.addColorStop(1,amber?'#261524':'#244866');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle=amber?'#edaf75':'#8cbed3';c.lineWidth=4;
    c.strokeRect(14,14,w-28,h-28);c.strokeRect(26,24,w-52,h-48);
    if(display){
      const colors=['#944f61','#d7af62','#2a5565','#487f85','#ecc985','#6c6386'];
      for(let a=0;a<32;a++){
        const t=a*Math.PI/16;const u=t+.088;
        c.fillStyle=colors[a%colors.length];c.beginPath();
        c.moveTo(w*.5,h*.49);c.lineTo(w*.5+Math.cos(t)*290,h*.49+Math.sin(t)*195);
        c.lineTo(w*.5+Math.cos(u)*290,h*.49+Math.sin(u)*195);c.fill();
      }
      c.fillStyle='#292230';c.fillRect(78,189,w-156,132);
    }
    c.fillStyle=amber?'#ffe5af':'#ecf6ef';c.textAlign='center';c.textBaseline='middle';
    c.font='900 '+(display?69:74)+'px Georgia';c.fillText(title,w/2,display?243:104,w-85);
    c.font='700 27px sans-serif';c.fillText(caption,w/2,display?292:169,w-74);
  });return new Basic({map:tex,toneMapped:false});
}

export function create(scene,renderer){
  scene.background=new Color(0x151e30);scene.fog=new Fog(0x222f47,.0125);
  scene.environment=makeEnvironment(renderer,'subway');scene.environmentIntensity=.35;
  const pipeline=makePipeline(renderer,scene,{mode:'subway',bloomStrength:.15,aoStrength:.95,shaftStrength:0,exposure:1.12});
  const root=new Group();root.name='Grand / The Night Exchange';scene.add(root);
  const cube=new Box(1,1,1),cylinder=new Cylinder(1,1,1,14),plane=new Plane(1,1);
  const tr=new Transform(), walls=[], props=[], batches=new Map(), lights=[];
  const mat=(color,roughness=.74,metalness=0,more={})=>new Standard({color,roughness,metalness,...more});
  const surf=(t,color=0xffffff,bump=.035)=>mat(color,.74,0,{map:t,bumpMap:t,bumpScale:bump});
  const oxide=surf(ceramic(['#301f23','#97604d','#643c36','#d8a081'],12,6,[1,1],true));
  const cream=surf(ceramic(['#3c3839','#e9ddbc','#ab9a7e','#fff0d2'],10,5,[1,1]),0xf4eae0,.017);
  const cobalt=surf(ceramic(['#102032','#366281','#1b304c','#8aaab8'],8,8,[1,1]),0xd4edf9,.022);
  const slate=surf(ceramic(['#302a31','#8a7778','#635858','#b6a199'],12,7,[6,10]),0xd8cad0,.020);
  const iron=mat(0x263344,.59,.54),black=mat(0x131620,.85),steel=mat(0x929ea2,.38,.79);
  const brass=mat(0xba8a54,.36,.69),tan=mat(0xbf9b73),wood=mat(0x704738,.67),edge=mat(0xcd9641);
  const enamel=mat(0x485a6b,.43,.29),spruce=mat(0x40646a,.57,.15),berry=mat(0x713d52,.78);
  const warm=mat(0xffce87,.47,.0,{emissive:0xff9d53,emissiveIntensity:.82});
  const cold=mat(0xabdbf7,.46,.0,{emissive:0x76b9f1,emissiveIntensity:.63});
  function box(m,x,y,z,w,h,d,angle=0,solid=false,shape=cube,roll=0,pitch=false){
    if(!batches.has(shape))batches.set(shape,new Map());
    const b=batches.get(shape);if(!b.has(m))b.set(m,[]);b.get(m).push([x,y,z,w,h,d,angle,roll,pitch]);
    if(solid)walls.push(new Bounds(new Vec(x-w/2,y-h/2,z-d/2),new Vec(x+w/2,y+h/2,z+d/2)));
  }
  function sign(title,sub,x,y,z,w,h,a=0,theme='ink'){
    const m=new Mesh(plane,art(title,sub,theme));m.position.set(x,y,z);m.rotation.y=a;m.scale.set(w,h,1);root.add(m);
  }
  function lamp(x,y,z,hot){
    box(iron,x,y,z,.54,.22,.54);
    box(hot?warm:cold,x,y-.18,z,.26,.23,.26,0,false,cylinder);
    box(brass,x,y-.32,z,.33,.053,.33,0,false,cylinder);
    box(iron,x,y+.26,z,.056,.43,.056);
    lights.push({x,y:y-.48,z,hot});
  }
  function arch(z,cy,rise,span,depth,brick){
    for(let i=0;i<31;i++){
      const a=(i+.5)*Math.PI/31,x=Math.cos(a)*span,y=cy+Math.sin(a)*rise;
      const roll=Math.atan2(rise*Math.cos(a),-span*Math.sin(a));
      box(i%7===1?tan:brick,x,y,z,.102*Math.hypot(span*Math.sin(a),rise*Math.cos(a))+.025,.28,depth,0,false,cube,roll);
    }
  }
  const backdrop=mat(0x2b202a);
  const vault=surf(ceramic(['#30232c','#786271','#604c5c','#a2868b'],9,7,[1,1],true),0xb9adc0,.019);
  const rib=mat(0x50394e,.64,.28);
  const canopy=mat(0x27293e,.48,.31);
  box(slate,-1.1,-.18,-13.52,9.23,.36,41.1);
  box(cobalt,3.43,-.20,-13.5,.16,.43,41);
  box(edge,3.20,.02,-13.5,.43,.04,41);
  for(let z=-33.7;z<6.95;z+=.23)for(let x=3.058;x<3.38;x+=.115)box(tan,x,.045,z,.033,.014,.033);
  box(backdrop,6.05,-.82,-47.1,4.81,.26,114);
  for(const x of [4.37,5.79,6.68,8.08])box(steel,x,-.58,-47.1,.073,.105,114);
  for(let z=-102;z<9;z+=.80)for(const x of [5.07,7.39])box(wood,x,-.67,z,2.0,.15,.23);
  box(black,0,4.72,-38.4,17,.3,94);
  for(const x of [-6.14,8.60])for(let z=-72;z<=6.5;z+=4.75){
    box(oxide,x,2.63,z,.30,3.72,4.77);
    box(cobalt,x*.986,.50,z,.26,1.04,4.76);
    box(brass,x*.982,1.08,z,.31,.08,4.76);
    if(z>-34 && z<6.7&&x<0){
      box(cream,-5.92,2.25,z,.33,2.24,3.24);
      box(iron,-5.71,3.38,z,.12,.10,3.4);
    }
  }
  for(let z=-32.1;z<7;z+=5.5){
    arch(z,2.7,1.94,7.17,.36,oxide);
    for(const x of [-5.37,7.9]){
      box(oxide,x,1.45,z,.47,2.9,.49,0,x<0);
      box(tan,x,2.88,z,.62,.14,.64);
      box(cobalt,x,.46,z,.51,.85,.52);
    }
    lamp(-2.32,3.97,z,false);lamp(1.42,4.12,z,false);
  }
  box(backdrop,-1.10,1.93,-34.07,9.22,4.0,.26,0,true);
  sign('GRAND','THE NIGHT EXCHANGE',-1.06,2.66,-33.92,5.2,1.35,0);
  sign('GRAND','BLUE LINE  /  07',-5.721,2.60,-15.95,3.11,1.01,Math.PI/2);
  sign('EXCHANGE','FOLLOW THE AMBER LIGHT',0,3.13,6.90,4.16,.95,Math.PI,'amber');
  // An invented ascent. Wide enough for passing, with no center collision.
  const dz=11/28;
  for(let i=0;i<28;i++){
    const z=7+dz*(i+.5),y=floor(0,z);
    box(slate,0,y-.07,z,4.48,.14,dz+.014);
    box(i%7===0?brass:iron,0,y-.005,z-dz*.4,4.47,.032,.10);
    for(const s of [-1,1]){
      box(cobalt,s*2.43,y+.38,z,.29,.96,dz+.014);
      box(oxide,s*2.48,y+1.82,z,.31,2.0,dz+.014);
      if(i%4===0)box(brass,s*2.25,y+.64,z,.055,1.26,.063);
      box(brass,s*2.27,y+1.08,z,.052,.054,dz*1.052,0,false,cube,-Math.atan(3.25/11),true);
    }
    if(i%7===3)lamp(0,y+3.23,z,true);
  }
  const Y=grade.rise,gate={x:.705,y:Y,z:22.45};
  box(slate,0,Y-.18,30.75,14,.36,25.55);
  box(black,0,Y+6.1,30.75,14.3,.3,25.55);
  // Close the dark void above the walls with a continuous, coffered barrel roof.
  for(const z of [20.44,25.52,30.60,35.68,40.76]){
    for(let i=0;i<24;i++){
      const a=(i+.5)*Math.PI/24, xr=6.99,yr=2.90;
      const x=xr*Math.cos(a),y=Y+3.15+yr*Math.sin(a);
      const roll=Math.atan2(yr*Math.cos(a),-xr*Math.sin(a));
      const span=Math.PI/24*Math.hypot(xr*Math.sin(a),yr*Math.cos(a));
      box(vault,x,y,z,span+.037,.18,5.105,0,false,cube,roll);
      if(i%3===0)box(rib,x*.987,y-.093,z,.11,.085,5.08,0,false,cube,roll);
    }
  }
  for(const side of [-1,1]){
    box(canopy,side*6.84,Y+4.64,30.70,.33,.65,25.7);
    box(brass,side*6.59,Y+4.51,30.70,.09,.055,25.7);
  }
  for(const s of [-1,1]){
    const x=s*7.02;
    for(let z=19.8;z<43.5;z+=3.29){
      box(oxide,x,Y+2.45,z,.31,4.9,3.30);
      box(cobalt,x-s*.04,Y+.48,z,.31,1.0,3.30);
      box(brass,x-s*.15,Y+1.00,z,.13,.055,3.30);
    }
    box(cobalt,s*6.01,Y+.022,34.78,.28,.042,16.8);
    for(let z=25.6;z<43;z+=1.20)box(cream,s*6.01,Y+.047,z,.18,.016,.14);
  }
  box(oxide,0,Y+2.55,43.61,14.31,5.22,.30,0,true);
  sign('NIGHT EXCHANGE','GRAND  /  LAST TRAIN',0,Y+3.19,43.42,7.18,3.72,Math.PI,'glass');
  for(const x of [-3.68,3.68]){
    box(brass,x,Y+3.20,43.32,.058,3.84,.12);
    box(oxide,x*1.48,Y+2.5,43.35,1.32,5.18,.65);
  }
  for(const z of [19.0,24.6,30.0,36.2,42.6]){
    arch(z,Y+2.98,2.87,6.66,.52,oxide);
    for(const s of [-1,1]){
      box(oxide,s*6.63,Y+1.54,z,.39,3.08,.56,0,true);
      box(tan,s*6.62,Y+2.98,z,.65,.13,.71);
      lamp(s*3.14,Y+4.72,z,true);
    }
  }
  // Four retired shops, each with a bespoke front and window display.
  const shops=[
    [-1,27.45,'FOURTH RAIL','USED BOOKS',berry,[0x9f553d,0x6b858a,0xd6ae64,0x884866]],
    [1,27.45,'NIGHT SHIFT','COFFEE & PIE',spruce,[0xffedbc,0xa97859,0x9c634e]],
    [-1,39.45,'PAPER MOON','FLOWERS & SEEDS',spruce,[0xb97c99,0x60885b,0xdca963]],
    [1,39.45,'MIRROR LAKE','RECORDS',berry,[0x587289,0x99738b,0xc9a474]]
  ];
  for(let k=0;k<shops.length;k++){
    const [s,z,name,tag,color,colors]=shops[k],face=s*6.41;
    box(black,s*6.82,Y+1.38,z,.30,2.76,4.77);
    box(color,face,Y+.38,z,.22,.76,4.76);
    box(wood,face-s*.10,Y+.83,z,.29,.12,4.84);
    box(color,face,Y+2.55,z,.24,.67,4.79);
    for(const n of [-2.32,-.84,.84,2.32])box(wood,face,Y+1.59,z+n,.17,1.96,.10);
    box(brass,face-s*.14,Y+2.30,z,.066,.09,4.71);
    sign(name,tag,face-s*.132,Y+2.67,z,4.49,.58,s===-1?Math.PI/2:-Math.PI/2,'amber');
    box(warm,face+s*.14,Y+2.10,z,.13,.063,4.16);
    box(brass,face-s*.19,Y+2.24,z,.23,.058,4.86);
    for(const off of [-2.09,-1.75,1.75,2.09]){
      box(color,face-s*.15,Y+.43,z+off,.11,.34,.24);
      box(brass,face-s*.205,Y+.47,z+off,.025,.031,.22);
    }
    const rm=colors.map(c=>mat(c,.72));
    for(let i=0;i<16;i++){
      const off=(i%8-3.5)*.53,h=.15+.08*(i%3),base=Y+1.12+Math.floor(i/8)*.43;
      const m=rm[i%rm.length],xx=face+s*.13;
      if(k===2){
        box(wood,xx,base,z+off,.09,.16,.17,0,false,cylinder);
        for(let n=0;n<4;n++)box(rm[n%rm.length],xx+n*.015,base+.11+n*.043,z+off+(n-1.5)*.043,.038,.12,.043,0,false,cylinder);
      }else if(k===1){
        box(m,xx,base,z+off,.10,h,.086,0,false,cylinder);
        box(tan,xx,base+h*.48,z+off,.105,.027,.10,0,false,cylinder);
      }else box(m,xx,base,z+off,.14,h+.09,k===3?.29:.089);
    }
    for(const yy of [Y+.99,Y+1.42])box(wood,face+s*.12,yy,z,.22,.054,4.35);
  }
  for(const s of [-1,1]){
    const x=s*3.88;
    for(const off of [-.31,.31])box(brass,x+off,Y+.008,35.1,.033,.015,12.57);
    for(let j=0;j<15;j++){
      const z=29.05+j*.86;
      box(spruce,x,Y+.016,z,.22,.02,.22,Math.PI/4);
      box(cream,x,Y+.029,z,.103,.018,.103,Math.PI/4);
    }
  }
  // Seating and market traces sit clear of the main play and survivor recovery paths.
  for(const s of [-1,1])for(const z of [31.88,34.61]){
    const x=s*5.62;
    box(iron,x,Y+.24,z,.95,.48,2.34,0,true);
    for(let w=-2;w<=2;w++)box(wood,x+w*.093,Y+.52,z,.079,.112,2.38);
    for(let h=0;h<4;h++)box(wood,x+s*.21,Y+.71+h*.097,z,.09,.076,2.37);
    for(const off of [-.95,.95])box(brass,x+s*.03,Y+.68,z+off,.50,.068,.073);
  }
  for(const [x,y,z] of [[-5.21,0,-22.8],[-5.26,0,-9.6],[-5.29,0,2.19],[-5.78,Y,24.8],[5.84,Y,41.87]]){
    box(black,x,y+.30,z,.61,.60,.59,0,true);
    box(enamel,x,y+.42,z,.43,.58,.43,0,false,cylinder);
    box(steel,x,y+.74,z,.47,.07,.47,0,false,cylinder);
  }
  const rnd=random(394107);
  for(let n=0;n<68;n++){
    const z=n%2?24.4+rnd()*18:-31+rnd()*36;
    const x=z>18?(rnd()<.5?-1:1)*(4.77+rnd()*1.37):-4.22+rnd()*1.09;
    box(n%3===0?cream:n%3===1?wood:oxide,x,floor(x,z)+.013,z,.067+rnd()*.16,.015,.071+rnd()*.20,rnd()*3);
  }
  for(const [shape,materials] of batches)for(const [m,rows] of materials){
    const batch=new Instances(shape,m,rows.length);
    rows.forEach(([x,y,z,w,h,d,ang,roll,pitch],i)=>{tr.position.set(x,y,z);tr.scale.set(w,h,d);tr.rotation.set(pitch?roll:0,ang,pitch?0:roll);tr.updateMatrix();batch.setMatrixAt(i,tr.matrix);});
    batch.computeBoundingSphere();batch.instanceMatrix.needsUpdate=true;root.add(batch);
  }
  scene.add(new Hemi(0xc1d7ff,0x745b74,.84),new Hemi(0xffdbad,0x233247,.27));
  const points=Array.from({length:6},()=>{const p=new Point(0xffd4a3,11,12,1.72);scene.add(p);return p;});
  const aim=new Vec();
  return {
    id:'grand',name:'Grand',title:'GRAND<br>THE NIGHT EXCHANGE',
    tagline:'BLUE LINE / STOP 07',objective:'Follow the amber lamps into the Night Exchange.<br>Keep all three survivors alive until the last train.',
    unit:'BLUE LINE / EXCHANGE DETAIL',footer:'GRAND · THE NIGHT EXCHANGE',
    walls,props,gate,far:151,train:{x:5.04,y:0,stop:-4.15,title:-7.7,approach:64},
    survivors:[[-2.68,Y,35.55],[.18,Y,38.69],[2.62,Y,35.38]],
    extras:[[-3.93,0,-15.1],[-3.9,0,2.3],[-4.25,Y,32.95],[4.0,Y,37.75]],
    start:{at:[.15,0,-10.9],yaw:Math.PI,pitch:-.023},benchmark:{at:[.15,0,-11.6],yaw:Math.PI,pitch:-.021},
    floor,outside,ceiling:(_x,z)=>z<7?2.65:z<18?floor(0,z)+2.53:Y+4.34,
    slope:(x,z)=>Math.abs(x)<2.24&&z>7&&z<18?Y/11:0,
    spawn(i,stop,out){out.set(4.88,0,stop-3.9-Math.floor(i%4/2)*14.84+(i%2)*7.8);return -Math.PI/2;},
    steer(p,_t,lane,_upper,target,out){
      if(p.x>3.35&&p.z<7)return out.set(2.70,0,p.z);
      if(p.z<6.6)return out.set(0,0,7.65);
      if(p.z<18)return out.set(0,floor(0,p.z),18.65);
      if(p.z<gate.z-1)return out.set(lane,Y,gate.z-1.01);
      if(p.z<gate.z+1.15)return out.set(lane,Y,gate.z+1.55);
      return out.copy(target);
    },
    handLight(_x,_y,z,top,tint){if(z>7){top.set(1,.85,.68);tint.set(.16,-.17);}else{top.set(.69,.86,1);tint.set(.18,-.15);}},
    titleCamera(cam,time){
      const t=time*.26;cam.position.set(-2.72+Math.sin(t)*.34,Y+1.67,25.64+Math.cos(t)*.72);
      cam.lookAt(aim.set(.24,Y+2.43,41.0));cam.fov=62;
    },
    frame({cam,time}){
      const a=lights.map(v=>[v,(cam.position.z-v.z)**2+.48*(cam.position.x-v.x)**2]).sort((a,b)=>a[1]-b[1]);
      points.forEach((p,i)=>{const l=a[i][0];p.position.set(l.x,l.y,l.z);p.color.setHex(l.hot?0xffbf86:0x97cefa);p.intensity=(l.hot?12.1:8.1)*(1+.028*Math.sin(time*1.26+i));});
    },
    attach(){},pipeline,ready:Promise.resolve()
  };
}
