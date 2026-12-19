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
      c.save();
      c.beginPath();c.rect(x+1.8,y+1.8,dx-3.7,dy-3.65);c.clip();
      c.fillStyle=g;c.fillRect(x+1,y+1,dx,dy);
      const age=(rnd()-.52)*.21;c.fillStyle=age<0?`rgba(26,18,29,${-age})`:`rgba(243,205,168,${age})`;
      c.fillRect(x+1,y+1,dx,dy);
      c.fillStyle=colors[3];c.globalAlpha=.55;
      c.fillRect(x+3,y+2.65,dx-6,brick?1.09:.88);c.fillRect(x+2.6,y+3,1.06,dy-6);
      c.globalAlpha=1;
      c.fillStyle='#130f1b34';c.fillRect(x+2,y+dy-4.4,dx-4,2.7);
      for(let j=0;j<(brick?93:54);j++){
        c.fillStyle=j%2?'#ffe8ca29':'#160d1c35';
        c.fillRect(x+3+rnd()*(dx-4),y+3+rnd()*(dy-4),.5+rnd()*(brick?2.9:1.5),.4+rnd()*1.22);
      }
      if(rnd()<.18){
        const tx=x+dx*.59,ty=y+dy*.58;
        c.strokeStyle='#291a2680';c.lineWidth=.63;c.beginPath();
        c.moveTo(tx+dx*.27,ty+dy*.28);c.lineTo(tx,ty);
        c.lineTo(tx-5,ty+1);c.lineTo(tx-8,ty-4);c.lineTo(tx-15,ty-7);c.stroke();
      }
      c.restore();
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
      const colors=['#234760','#7eaead','#425677','#bd8766','#d3b980','#963f59'];
      const g2=c.createLinearGradient(0,0,w,h);g2.addColorStop(0,'#213650');g2.addColorStop(1,'#431d3d');
      c.fillStyle=g2;c.fillRect(27,30,w-54,h-60);
      const r=random(66194);
      const drawGlass=(pts,i)=>{
        c.beginPath();pts.forEach(([a,b],k)=>k?c.lineTo(a,b):c.moveTo(a,b));c.closePath();
        c.fillStyle=colors[i%colors.length];c.fill();c.lineWidth=3;c.strokeStyle='#1c253b';c.stroke();
      };
      for(let j=0;j<11;j++)for(let i=0;i<16;i++){
        const x=28+i*44.5,y=30+j*41.1;
        const v=(i*83+j*13+i*j*7)%19;
        drawGlass([[x,y],[x+44.5,y],[x+44.5,y+41.1],[x,y+41.1]],v);
      }
      c.save();c.translate(w/2,250);
      for(let i=0;i<28;i++){
        const a=i*Math.PI/14,b=a+Math.PI/14;
        const radii=i%2?[111,196]:[110,224];
        const p=(t,n)=>[Math.cos(t)*n,Math.sin(t)*n*.83];
        drawGlass([p(a,radii[0]),p(a+.06,radii[1]),p(b-.032,radii[1]),p(b,radii[0])],i+3);
      }
      c.restore();c.strokeStyle='#ebcd9a';c.lineWidth=4;
      c.beginPath();c.ellipse(w/2,250,130,111,0,0,Math.PI*2);c.stroke();
      c.fillStyle='#172537';c.fillRect(79,198,w-158,118);
      c.strokeStyle='#e1aa73';c.lineWidth=3;c.strokeRect(79,198,w-158,118);
      for(let i=0;i<980;i++){
        c.fillStyle=i%2?'#ffebbe23':'#1b133535';c.fillRect(31+r()*(w-62),29+r()*(h-60),1+r()*2.4,.6+r()*1.5);
      }
    }
    c.fillStyle=amber?'#ffe5af':'#ecf6ef';c.textAlign='center';c.textBaseline='middle';
    c.font='900 '+(display?69:74)+'px Georgia';c.fillText(title,w/2,display?243:104,w-85);
    c.font='700 27px sans-serif';c.fillText(caption,w/2,display?292:169,w-74);
  });return new Basic({map:tex,toneMapped:false});
}

export function create(scene,renderer){
  scene.background=new Color(0x101827);scene.fog=new Fog(0x172337,.0108);
  scene.environment=makeEnvironment(renderer,'subway');scene.environmentIntensity=.35;
  const pipeline=makePipeline(renderer,scene,{mode:'subway',bloomStrength:.175,aoStrength:1.08,shaftStrength:0,exposure:1.057});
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
  // One material atlas for floor shadows; none of these props adds network requests.
  const grimeMap=canvas(128,128,(ctx,w,h)=>{
    const g=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w*.5);
    g.addColorStop(0,'rgba(24,15,23,.52)');g.addColorStop(.48,'rgba(27,18,25,.29)');g.addColorStop(1,'rgba(27,18,25,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });
  const shade=new Basic({map:grimeMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const contact=(x,y,z,sx,sz)=>batchDecals.push([x,y+.013,z,sx,sz,0,-Math.PI/2]);
  const batchDecals=[];
  const enamelBlue=mat(0x1e394c,.53,.26), rust=mat(0x644235,.92,.09);
  const oldLeaf=mat(0x315147,.93),newLeaf=mat(0x668159,.82),stem=mat(0x42583b,.95);
  const paper=mat(0xb4a083,.93), darkGold=mat(0x967847,.46,.50);
  const pottery=mat(0x965849,.72),rubber=mat(0x242025,1), agedPlaster=surf(ceramic(['#27242a','#514854','#352e40','#796a73'],10,8,[1,1]),0xc8bdc7,.025);
  const dustRng=random(770329);
  const trimWall=(s,z,y,w,h,material=darkGold)=>{
    for(const n of [-1,1]){
      box(material,s*6.741,y+n*h/2,z,.08,.055,w+.055);
      box(material,s*6.741,y,z+n*w/2,.08,h,.056);
    }
  };
  for(const s of [-1,1]){
    for(const z of [23.7,30.75,35.95,42.32]){
      box(iron,s*6.63,Y+1.25,z,.115,2.44,.175);
      box(agedPlaster,s*6.75,Y+3.37,z,.24,.72,.70);
      for(let i=0;i<3;i++)box(rust,s*6.57,Y+.44+i*.53,z,.052,.082,.188);
    }
    for(const z of [21.27,33.35,41.88]){
      const x=s*6.59, y=Y+3.03;
      box(iron,x,y,z,.42,.37,.38);
      box(darkGold,x-s*.21,y+.027,z,.24,.169,.49);
      box(warm,x-s*.32,y-.09,z,.16,.138,.37);
      box(brass,x-s*.37,y-.18,z,.062,.06,.43);
      lights.push({x:x-s*.64,y:y-.23,z,hot:true,accent:true});
    }
  }
  function poster(s,z,title,sub,kind){
    const y=Y+1.73, x=s*6.673, a=s<0?Math.PI/2:-Math.PI/2;
    const t=canvas(448,640,(c,w,h)=>{
      const pal=kind===0?['#294854','#ead7a7','#bc644b']:kind===1?['#653549','#e0bd8c','#d5886a']:['#202e49','#d9cba9','#5c8c96'];
      const r=random(19899+kind);
      c.fillStyle=pal[0];c.fillRect(0,0,w,h);
      c.strokeStyle=pal[1];c.lineWidth=3;c.strokeRect(18,18,w-36,h-36);
      c.fillStyle=pal[2];c.beginPath();c.arc(w/2,236,115,0,Math.PI*2);c.fill();
      c.lineWidth=8;c.strokeStyle=pal[1];c.beginPath();
      if(kind===0){
        c.moveTo(79,340);c.quadraticCurveTo(280,299,356,139);
        c.moveTo(104,369);c.quadraticCurveTo(274,313,360,192);
        for(let k=0;k<7;k++){const t=k/6;c.moveTo(91+205*t,343-123*t*t);c.lineTo(110+224*t,364-132*t*t);}
      }else if(kind===1){
        c.ellipse(w*.5,234,68,94,.67,0,2*Math.PI);c.moveTo(139,313);c.lineTo(316,174);
        c.moveTo(143,308);c.quadraticCurveTo(215,136,286,130);
      }else{
        c.moveTo(98,299);c.lineTo(167,214);c.lineTo(207,249);c.lineTo(279,159);c.lineTo(367,299);
        c.moveTo(113,319);c.lineTo(337,319);
      }
      c.stroke();c.fillStyle=pal[1];c.textAlign='center';
      c.font='900 60px Georgia';c.fillText(title,w/2,446,w-63);
      c.font='700 24px sans-serif';c.fillText(sub,w/2,491,w-57);
      c.font='600 15px sans-serif';c.fillText('NIGHT EXCHANGE   ·   GRAND',w/2,568);
      for(let i=0;i<740;i++){
        c.fillStyle=i%4===0?'#221a2e27':'#fff0cb12';const u=2+r()*w,v=2+r()*h;
        c.fillRect(u,v,r()*3+1,r()*1.7+1);
      }
      c.fillStyle='#ddc0a2';c.beginPath();c.moveTo(w-26,h-25);c.lineTo(w-47,h-23);c.lineTo(w-24,h-49);c.closePath();c.fill();
    });
    const m=new Mesh(plane,new Basic({map:t,color:0xc6b4a0}));
    m.position.set(x,y,z);m.rotation.y=a;m.scale.set(.89,1.28,1);root.add(m);
    trimWall(s,z,y,.96,1.34,iron);
  }
  poster(-1,33.26,'NIGHT TRAINS','FRIDAY THROUGH SUNDAY',0);
  poster(1,32.96,'SEED SWAP','SATURDAY  /  NOON',1);
  poster(1,41.99,'AFTER DARK','A MARKET CONCERT',2);

  // Books are stacked flat and spine-out. Café has an espresso machine, cups and menu.
  for(let i=0;i<23;i++){
    const h=.107+dustRng()*.21, z=25.39+(i%12)*.332, yy=Y+1.035+Math.floor(i/12)*.42;
    const cover=[berry,spruce,tan,enamelBlue,rust,paper][i%6];
    box(cover,-6.44,yy+h/2,z,.178,h,.086+dustRng()*.043);
    box(paper,-6.343,yy+h*.71,z,.021,.023,.068);
    if(i%4===1)box(darkGold,-6.334,yy+h*.31,z,.022,.016,.058);
  }
  box(iron,6.49,Y+1.29,27.50,.41,.40,.63);
  box(steel,6.265,Y+1.42,27.50,.083,.122,.61);
  box(rubber,6.272,Y+1.120,27.49,.227,.037,.66);
  for(let i=0;i<3;i++){
    box(iron,6.22,Y+1.272,27.34+i*.15,.072,.077,.027);
    box(paper,6.233,Y+1.201,27.34+i*.15,.044,.061,.044,0,false,cylinder);
  }
  for(let i=0;i<10;i++){
    const z=26.04+i*.13,h=.067+(.015*(i%3));
    box(cream,6.44,Y+1.51+h/2,z,.062,h,.062,0,false,cylinder);
    box(darkGold,6.437,Y+1.51+h,z,.041,.014,.041,0,false,cylinder);
  }
  const chalk=canvas(384,448,(c,w,h)=>{
    c.fillStyle='#161e24';c.fillRect(0,0,w,h);c.strokeStyle='#b99b73';c.lineWidth=9;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle='#ecd5a6';c.textAlign='center';c.font='italic 46px Georgia';c.fillText('Night Shift',192,83);
    c.font='500 26px Georgia';['House coffee     2.00','Maple latte        3.50','Cherry pie          4.00','Last pour · 1 AM'].forEach((s,i)=>c.fillText(s,192,146+i*66));
  });
  const menu=new Mesh(plane,new Basic({map:chalk,color:0xd5c3ac}));
  menu.position.set(6.22,Y+1.68,28.97);menu.rotation.y=-Math.PI/2;menu.scale.set(.62,.72,1);root.add(menu);
  // Individually angled brass labels, flower stems, record sleeves, carry-out crates.
  const crate=(x,z,stack=1)=>{
    contact(x,Y,z,1.14,1.02);
    for(let k=0;k<stack;k++){
      const y=Y+.16+k*.291;
      box(wood,x,y,z,.49,.30,.52,0,true);
      for(const f of [-1,1]){
        for(let i=-1;i<=1;i++)box(tan,x+f*.246,y+i*.084,z,.035,.062,.505);
        for(const j of [-1,1])box(rust,x+f*.265,y,z+j*.214,.04,.303,.055);
      }
      box(paper,x-.272,y+.02,z,.015,.083,.141);
    }
  };
  crate(-6.16,38.03,2);crate(-6.24,40.93);crate(6.23,39.13,2);
  const blooms=[mat(0xb96b88),mat(0xce8751),mat(0xcbad71),mat(0x906e9e)];
  for(const [x,z,k] of [[-6.37,37.75,0],[-6.38,38.30,1],[-6.39,39.28,3],[-6.39,40.70,2],[-6.34,41.08,3]]){
    const y=Y+1.056;
    box(pottery,x,y+.109,z,.142,.214,.142,0,false,cylinder);
    box(tan,x,y+.199,z,.143,.027,.143,0,false,cylinder);
    for(let i=0;i<8;i++){
      const r=dustRng(), u=(dustRng()-.5)*.21,v=(dustRng()-.5)*.28, tall=.23+r*.22;
      box(stem,x+u*.6,y+.14+tall*.50,z+v*.62,.015,tall,.016,0,false,cube,v);
      box(i%2===0?oldLeaf:newLeaf,x+u,y+.15+tall*.72,z+v,.071,.019,.047,i*.71,false,cube,v+.12);
      for(let a=0;a<5;a++){
        const t=a*Math.PI*.4;
        box(blooms[k],x+u+Math.cos(t)*.028,y+.145+tall,z+v+Math.sin(t)*.028,.046,.029,.037,t,false,cylinder);
      }
    }
  }
  for(let i=0;i<17;i++){
    const z=37.44+i*.222, x=6.398+(i%2)*.027, y=Y+1.17+(i%3)*.022;
    box([enamelBlue,rust,berry,spruce,paper][i%5],x,y,z,.052,.291,.206,(i%3-1)*.11,false,cube,(i%5-2)*.085);
    box(darkGold,x-.035,y-.064,z,.018,.02,.10);
  }
  for(const [x,z] of [[-5.91,31.88],[5.88,31.88],[-5.88,34.61],[5.86,34.61]])contact(x,Y,z,1.54,3.11);
  // Platform details start at the spawn, not just in the showpiece room.
  const railBlue=mat(0x315167,.66,.24);
  for(const z of [-24,-11,1]){
    const x=-5.15;
    box(iron,x,.22,z,.68,.44,2.16,0,true);
    for(let i=0;i<5;i++)box(wood,x+(i-2)*.110,.479,z,.096,.087,2.24);
    for(let i=0;i<3;i++)box(railBlue,x-.28,.66+i*.087,z,.089,.077,2.25);
    contact(x,0,z,1.12,2.71);
  }
  for(const z of [-29.6,-17.9,-4.12,4.06]){
    for(const y of [.17,.25]){
      box(iron,-5.69,y,z,.125,.055,4.30);
      box(rust,-5.627,y,z+.85,.058,.097,.074);
    }
  }
  sign('EXCHANGE','UPSTAIRS  /  MARKET HALL',-5.738,2.53,-4.5,2.81,.87,Math.PI/2);
  sign('LAST TRAIN','STAND BEHIND THE EDGE',-5.728,2.55,-24.53,2.74,.71,Math.PI/2,'amber');
  for(let i=0;i<21;i++){
    const z=-24+dustRng()*28.3,x=-5.2+dustRng()*1.15;
    box(i%3===0?paper:rust,x,.021,z,.061+dustRng()*.174,.011,.064+dustRng()*.134,dustRng()*2.9);
  }
  // Grand's clock and the suspended storefront awnings break up the silhouette at eye level.
  const ivory=mat(0xc9bd98,.62);
  const bronze=mat(0x745336,.45,.67),dirtyBrass=mat(0x61563b,.58,.60);
  const shadeCloth=[mat(0x644454,.93),mat(0x365762,.91),mat(0x496252,.93),mat(0x584764,.94)];
  for(let i=0;i<shops.length;i++){
    const [side,z]=shops[i],sc=shadeCloth[i];
    const top=Y+3.14, face=side*6.25;
    for(let k=0;k<12;k++){
      const zz=z+(k-5.5)*.379;
      const awn=new Mesh(cube,k%3===1?ivory:sc);
      awn.position.set(face-side*.24,top-.083,zz);awn.scale.set(.629,.048,.38);
      awn.rotation.z=side*.20;root.add(awn);
      box(k%3===1?ivory:sc,face-side*.536,top-.199,zz,.043,.189,.373);
    }
    box(bronze,face-side*.533,top-.117,z,.060,.055,4.56);
    for(const zz of [z-2.28,z+2.28]){
      box(bronze,face-side*.23,top-.173,zz,.66,.049,.061,0,false,cube,side*.20);
      box(iron,face+side*.041,top+.082,zz,.106,.418,.074);
    }
    for(const n of [-1,1]){
      box(dirtyBrass,face+side*.025,Y+1.54,z+n*2.33,.118,1.90,.074);
      box(bronze,face+side*.02,Y+.83,z+n*2.33,.166,.09,.151);
    }
  }
  function clockDisc(material,x,y,z,r,d){
    const m=new Mesh(cylinder,material);m.position.set(x,y,z);m.rotation.x=Math.PI*.5;m.scale.set(r,d,r);root.add(m);
  }
  const watchY=Y+5.64,watchZ=43.36;
  clockDisc(iron,0,watchY,watchZ,.53,.21);
  clockDisc(bronze,0,watchY,watchZ-.16,.484,.21);
  clockDisc(dirtyBrass,0,watchY,watchZ-.267,.426,.05);
  const dial=canvas(512,512,(c,w,h)=>{
    const r=w/2,g=c.createRadialGradient(r*.70,r*.68,40,r,r,r);
    g.addColorStop(0,'#eee4c8');g.addColorStop(.78,'#c6b18e');g.addColorStop(1,'#6c5749');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    const noise=random(245);
    for(let i=0;i<2000;i++){
      c.fillStyle=i%2?'#63737816':'#ffecbf32';c.fillRect(noise()*w,noise()*h,noise()*3+1,noise()*1.6+1);
    }
    c.save();c.translate(r,r);
    for(let i=0;i<60;i++){
      c.rotate(Math.PI/30);c.fillStyle='#3b313c';c.fillRect(-2,-237,4,i%5===0?17:7);
    }
    c.restore();c.textAlign='center';c.textBaseline='middle';c.fillStyle='#32293b';c.font='700 37px Georgia';
    for(let i=1;i<=12;i++){const p=i*Math.PI/6;c.fillText(i,r+Math.sin(p)*184,r-Math.cos(p)*184);}
    c.font='700 20px sans-serif';c.fillText('GRAND',r,r-75);
    c.strokeStyle='#3a2739';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(r,r);c.lineTo(r+42,r+73);c.moveTo(r,r);c.lineTo(r+61,r-106);c.stroke();
    c.fillStyle='#896a41';c.beginPath();c.arc(r,r,18,0,2*Math.PI);c.fill();
  });
  const disc=new Mesh(new Cylinder(.398,.398,.016,48),new Standard({color:0xd5c8a3,map:dial,emissiveMap:dial,emissive:0x916d4d,emissiveIntensity:.33,roughness:.55}));
  disc.position.set(0,watchY,watchZ-.296);disc.rotation.x=-Math.PI*.5;root.add(disc);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      box(bronze,s*(.58+i*.161),watchY-.076-i*.045,43.295,.155,.094,.16);
      box(dirtyBrass,s*(.59+i*.16),watchY-.118-i*.049,43.224,.146,.032,.054);
    }
    box(iron,s*6.547,Y+4.31,30.69,.17,.059,24.8);
    box(dirtyBrass,s*6.54,Y+4.19,30.69,.106,.050,24.8);
    for(let z=19.6;z<43.2;z+=2.55){
      box(rust,s*6.525,Y+4.25,z,.08,.251,.075);
      box(iron,s*6.49,Y+4.31,z,.061,.108,.162);
    }
  }
  const decals=new Instances(plane,shade,batchDecals.length);
  batchDecals.forEach(([x,y,z,w,d,rz,rx],i)=>{
    tr.position.set(x,y,z);tr.rotation.set(rx,0,rz);tr.scale.set(w,d,1);tr.updateMatrix();decals.setMatrixAt(i,tr.matrix);
  });
  decals.instanceMatrix.needsUpdate=true;decals.computeBoundingSphere();root.add(decals);

  for(const [shape,materials] of batches)for(const [m,rows] of materials){
    const batch=new Instances(shape,m,rows.length);
    rows.forEach(([x,y,z,w,h,d,ang,roll,pitch],i)=>{tr.position.set(x,y,z);tr.scale.set(w,h,d);tr.rotation.set(pitch?roll:0,ang,pitch?0:roll);tr.updateMatrix();batch.setMatrixAt(i,tr.matrix);});
    batch.computeBoundingSphere();batch.instanceMatrix.needsUpdate=true;root.add(batch);
  }
  scene.add(new Hemi(0xadc8fc,0x6d4c58,.53),new Hemi(0xffd0a2,0x202b43,.29));
  const points=Array.from({length:7},()=>{const p=new Point(0xffd4a3,11,12,1.72);scene.add(p);return p;});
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
      const t=time*.22;cam.position.set(-3.36+Math.sin(t)*.46,Y+1.76,23.90+Math.cos(t)*.91);
      cam.lookAt(aim.set(.37,Y+2.55,39.6));cam.fov=60;
    },
    frame({cam,time}){
      const a=lights.map(v=>[v,(cam.position.z-v.z)**2+.75*(cam.position.x-v.x)**2+(v.accent?4:0)]).sort((a,b)=>a[1]-b[1]);
      points.forEach((p,i)=>{const l=a[i][0];p.position.set(l.x,l.y,l.z);p.color.setHex(l.hot?(l.accent?0xffac65:0xffc48b):0x9dccff);p.distance=l.accent?7.8:12.8;p.intensity=(l.accent?8.2:l.hot?19.4:12.4)*(1+.024*Math.sin(time*1.26+i));});
    },
    attach(){},pipeline,ready:Promise.resolve()
  };
}
