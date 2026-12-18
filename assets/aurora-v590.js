import {
 Rt as Group, at as Box, yt as Cylinder, _n as Plane, nn as Mesh,
 cn as Standard, rn as Basic, Gr as Vec
} from './train-BwcV6xoY.js';
const pi2=Math.PI*2;
function roundedBox() {
  const g=new Box(1,1,1,5,5,5),attr=g.attributes.position,b=.365;
  for(let i=0;i<attr.count;i++){
    const a=[attr.getX(i),attr.getY(i),attr.getZ(i)], q=a.map(v=>Math.max(-b,Math.min(b,v)));
    const d=a.map((v,k)=>v-q[k]), n=Math.hypot(...d)||1;
    attr.setXYZ(i,...q.map((v,k)=>v+.135*d[k]/n));
  }
  g.computeVertexNormals();return g;
}
const box=roundedBox();
const steel=new Standard({color:0x243742,roughness:.49,metalness:.61});
const ivory=new Standard({color:0x78998e,roughness:.45,metalness:.44});
const brass=new Standard({color:0xa67c53,roughness:.38,metalness:.65});
const glow=new Basic({color:0x83e0dd,toneMapped:false});
const glass=new Basic({color:0xb6f0ed,toneMapped:false,transparent:true,opacity:.52,depthWrite:false});
export function auroraModel() {
  const group=new Group();group.name='Aurora / fictional lantern projector';
  function block(mat,x,y,z,a,b,c,rotation=0) {
    const o=new Mesh(box,mat);o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=rotation;group.add(o);
  }
  block(steel,0,-.031,-.108,.142,.093,.235);
  block(ivory,0,-.009,-.111,.132,.058,.158);
  block(steel,0,-.076,-.008,.080,.115,.061,-.12);
  block(brass,0,-.136,-.016,.089,.017,.070);
  block(ivory,0,-.027,.035,.111,.078,.061);
  block(brass,0,.006,-.172,.159,.027,.041);
  for(const x of [-.058,.058]){
    block(brass,x,.021,-.222,.027,.026,.156);
    block(steel,x,.043,-.100,.034,.027,.086);
    for(let i=0;i<4;i++)block(glow,x*1.19,-.016,-.046-i*.038,.007,.020,.020);
  }
  const r=.084;
  for(let i=0;i<14;i++){
    const a=i*pi2/14;
    block(i%3===0?brass:ivory,Math.cos(a)*r,Math.sin(a)*r+.012,-.299,.032,.040,.072,a+.12);
    if(i%2===0)block(glow,Math.cos(a)*r*.77,Math.sin(a)*r*.77+.012,-.323,.019,.024,.027,a);
  }
  const lens=new Mesh(new Cylinder(.055,.055,.011,24),glass);
  lens.rotation.x=Math.PI/2;lens.position.set(0,.012,-.315);group.add(lens);
  group.scale.setScalar(.88);
  return group;
}

export function auroraEffects(world){
  const entries=[],dots=[],dummy=new Vec();
  const lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lightDot=new Basic({color:0x96ffe0,toneMapped:false,transparent:true,opacity:.7,depthWrite:false});
  const warmDot=new Basic({color:0xffdd86,toneMapped:false,transparent:true,opacity:.7,depthWrite:false});
  const dotGeo=new Box(.065,.065,.065);
  const fx=new Group();fx.name='Aurora / painted light rings';world.add(fx);
  const g=new Plane(1,1);
  for(let i=0;i<3;i++){
    const group=new Group();fx.add(group);
    const material=new Basic({color:[0x86f5e4,0xffce78,0x68aaff][i],opacity:0,transparent:true,depthWrite:false,toneMapped:false,side:2});
    const tiles=[];
    for(let j=0;j<36;j++){
      const mesh=new Mesh(g,material);group.add(mesh);mesh.rotation.x=-Math.PI/2;tiles.push(mesh);
    }
    entries.push({group,material,tiles});group.visible=false;
  }
  for(let i=0;i<(lowMotion?12:30);i++){
    const mesh=new Mesh(dotGeo,i%4===0?warmDot:lightDot);fx.add(mesh);mesh.visible=false;dots.push(mesh);
  }
  function band(p,time,fieldRadius){
    const t= Math.max(0,time);
    for(let i=0;i<entries.length;i++){
      const shape=entries[i], k=t-i*.09;
      shape.group.position.copy(p);
      shape.group.visible=k>0&&k<.74;
      if(!shape.group.visible)continue;
      const radius=(.38+fieldRadius*Math.min(1,k/.59))*(1-i*.14);
      shape.material.opacity=(1-k/.74)**1.25*(lowMotion?.47:.80);
      shape.tiles.forEach((b,n)=>{
        const angle=n*pi2/shape.tiles.length;
        b.position.set(Math.cos(angle)*radius,.045+i*.075,Math.sin(angle)*radius);
        b.scale.set(radius*.186,.105+i*.027,1);
        b.rotation.z=-angle-Math.PI/2;
      });
    }
  }
  return {
    draw(p,age,fieldRadius=4.8){
      band(p,age,fieldRadius);
      dots.forEach((mesh,i)=>{
        const t=age-i*.0024;
        mesh.visible=t>0&&t<.64;
        if(!mesh.visible)return;
        const n=i*2.39996, r=(.36+(i%7)*.44)*t*3.1;
        mesh.position.copy(p).add(dummy.set(Math.cos(n)*r,.12+Math.max(0,1.56*t-1.6*t*t)*(1.0+(i%5)*.58),Math.sin(n)*r));
        mesh.scale.setScalar(Math.max(.03,1.65-t*2.48));mesh.rotation.set(t*2,i,t*.9);
      });
    },
    clear(){for(const s of entries)s.group.visible=false;for(const d of dots)d.visible=false;}
  };
}
