// Original decorative microgeometry for the fictional game spaces.
// One static opaque batch per station, no textures, new lights, shadows,
// colliders, visibility decisions, animation, or new per-frame CPU work.
import {
  at as BoxGeometry, st as BufferGeometry, ot as BufferAttribute,
  nn as Mesh, rn as MeshBasicMaterial, cn as MeshStandardMaterial, pt as Color,
} from './train-BwcV6xoY.js';

const boxes = new BoxGeometry(1,1,1);
const indices = boxes.index.array;
const unit = boxes.attributes.position.array;
const unitNormals = boxes.attributes.normal.array;

export function attachStationFinish(root, station) {
  const pos=[], norms=[], rgb=[], index=[];
  const tint=new Color();
  function box(x,y,z,w,h,d,color,tilt=0) {
    const offset=pos.length/3, sy=Math.sin(tilt), cy=Math.cos(tilt);
    tint.setHex(color);
    for(let i=0;i<unit.length;i+=3){
      const px=unit[i]*w,pz=unit[i+2]*d;
      const nx=unitNormals[i],nz=unitNormals[i+2];
      pos.push(x+px*cy+pz*sy,y+unit[i+1]*h,z+pz*cy-px*sy);
      norms.push(nx*cy+nz*sy,unitNormals[i+1],nz*cy-nx*sy);
      rgb.push(tint.r,tint.g,tint.b);
    }
    for(const n of indices)index.push(n+offset);
  }
  function bandAt(x,y,z,width,depth,color) {
    box(x,y,z,width,.012,depth,color);
    for(const dx of [-1,1])
      for(const dz of [-1,1])
        box(x+dx*width*.36,y+.009,z+dz*depth*.32,.029,.007,.029,0x9aa1a1);
  }
  if(station==='logan'){
    // Brushed-metal ferrules and faceplates against the existing wall
    // fixtures; low-contrast tile access panels align within the platform.
    for(const side of [-1,1]){
      const x=side*6.443;
      for(const z of [-3.4,-10.2,-17,-23.8]){
        box(x,2.842,z-.995,.066,.136,.088,0x4b5154);
        box(x,2.842,z+.995,.066,.136,.088,0x4b5154);
        box(x-side*.039,2.813,z,.018,.018,1.82,0xd1d1c1);
        box(x-side*.10,2.42,z+1.18,.043,.27,.22,0x686d6a);
        box(x-side*.125,2.42,z+1.18,.012,.206,.172,0x898d82);
        box(x-side*.032,2.47,z+1.18,.034,.042,.024,0x3a444c);
        box(x-side*.030,2.37,z+1.18,.034,.042,.024,0x3a444c);
      }
    }
    for(const z of [-4.74,-18.64,-25.52]){
      bandAt(1.18,.012,z,.37,.49,0x626867);
      box(1.18,.020,z,.258,.008,.026,0x454e50);
      bandAt(-1.26,.012,z+.53,.31,.39,0x767972);
    }
  } else if(station==='california'){
    // Galvanized cover plates and bolt heads recessed visually into existing
    // wood deck. Small bracket silhouettes sit above playable headroom.
    for(const z of [-5.2,-2.8,1.0,5.0,9.0,13.0,17.0,21.0]){
      bandAt(-6.88,6.611,z,.24,.34,0x626b69);
      box(-6.88,6.621,z,.12,.005,.020,0x444f4d);
    }
    for(const z of [3.2,7.9,12.6,17.3,22]){
      box(-6.98,9.37,z,.105,.32,.26,0x65706b);
      box(-6.96,9.22,z,.26,.056,.28,0x888d81);
      box(-6.79,9.39,z,.28,.029,.065,0x69746e);
      box(-6.77,9.36,z+.068,.039,.108,.045,0xb5b7a9);
      box(-6.77,9.36,z-.068,.039,.108,.045,0xb5b7a9);
    }
    for(const z of [1.65,12.78,23.6]){
      box(-7.24,7.372,z,.052,.15,.31,0x7a847c);
      box(-7.207,7.395,z,.017,.08,.23,0x9b9f8e);
    }
  } else if(station==='western'){
    // Dark riveted fascia shoes and brass/steel canopy hardware, attached
    // above the existing platform. A few stamped plates break the plank run.
    for(const z of [8.0,2.8,-2.4,-7.6,-12.8,-18.0,-23.2,-28.4]){
      box(-5.35,9.508,z,.36,.19,.26,0x454e58);
      box(-5.35,9.425,z,.42,.038,.32,0x707a83);
      for(const dx of [-1,1]){
        box(-5.35+dx*.139,9.392,z,.065,.042,.067,0x858e8f);
        box(-5.35+dx*.141,9.369,z,.037,.010,.037,0x917e55);
      }
    }
    for(const z of [10.15,5.7,1.32,-3.25,-7.74,-12.34,-16.9,-21.43]){
      bandAt(-6.44,6.611,z,.32,.41,0x676e75);
      box(-6.44,6.622,z,.21,.007,.022,0x454f56);
      box(-6.44,6.622,z+.047,.16,.007,.018,0x4d565f);
    }
    for(const z of [4.4,-6.5,-17.1,-27.9]){
      box(-6.65,7.49,z,.22,.043,.31,0x555f69);
      box(-6.65,7.518,z,.142,.012,.23,0x74818a);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));
  geo.setAttribute('normal',new BufferAttribute(new Float32Array(norms),3));
  geo.setAttribute('color',new BufferAttribute(new Float32Array(rgb),3));
  geo.setIndex(new BufferAttribute(new Uint16Array(index),1));
  geo.computeBoundingSphere();
  const mat=station==='logan' ? new MeshBasicMaterial({vertexColors:true})
                              : new MeshStandardMaterial({vertexColors:true,metalness:.19,roughness:.62});
  const mesh=new Mesh(geo,mat);
  mesh.name='v55-decorative-station-finish';
  mesh.castShadow=false;
  mesh.raycast=()=>{}; // cosmetic only, never a raycast target
  mesh.receiveShadow=station!=='logan';
  root.add(mesh);
  return mesh;
}
