/** An offline sky for the original, fictional outdoor scenes. No photo tiles,
 * remote assets, shadow passes, or changes to station routes or gameplay. */
import {
  nn as SkyMesh584, Er as SkySphere584, Sr as SkyShader584, lt as SkyTexture584,
  pt as SkyColor584, Gr as SkyVector584
} from "./train-BwcV6xoY.js";

const MODES=Object.freeze({day:0.075,golden:0.32,twilight:0.68});
const CYCLE_SECONDS=240;
const A=new SkyColor584(), B=new SkyColor584();
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
let cloudTile;

function makeCloudTile(){
  if(cloudTile)return cloudTile;
  // Periodic, deterministic terrain-independent density and cirrus channels.
  // Generate once on the CPU; the sky samples one tiny, mipmapped texture.
  const S=256,c=document.createElement("canvas");c.width=S;c.height=S;
  const ctx=c.getContext("2d",{alpha:false});
  const data=ctx.createImageData(S,S), P=data.data;
  function hash(x,y,z){
    let n=(Math.imul(x+7123,374761393)^Math.imul(y+1487,668265263)^Math.imul(z+4541,2246822519))|0;
    n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;
  }
  let N=[];
  for(const [frequency,seed] of [[4,2],[8,3],[16,6],[32,8],[64,12],[128,33],[4,89],[8,77],[16,89],[32,90],[64,95]]){
    const v=new Float32Array(frequency*frequency);
    for(let y=0;y<frequency;y++)for(let x=0;x<frequency;x++)v[y*frequency+x]=hash(x,y,seed);
    N.push({v,frequency});
  }
  const vn=(i,x,y)=>{
    const {v,frequency:f}=N[i];
    x*=f;y*=f;const X=Math.floor(x),Y=Math.floor(y),ix=((X%f)+f)%f,iy=((Y%f)+f)%f,nx=(ix+1)%f,ny=(iy+1)%f;
    const u=smooth(x-X),w=smooth(y-Y);
    return lerp(lerp(v[iy*f+ix],v[iy*f+nx],u),lerp(v[ny*f+ix],v[ny*f+nx],u),w);
  };
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const u=x/S,v=y/S;
    const ux=u+.072*(vn(6,u,v)-.5),vy=v+.068*(vn(7,u,v)-.5);
    const base=.47*vn(0,ux,vy)+.24*vn(1,ux,vy)+.144*vn(2,ux,vy)+.082*vn(3,ux,vy)+.046*vn(4,ux,vy)+.017*vn(5,ux,vy);
    const grains=.54*vn(8,u,v)+.28*vn(9,u,v)+.18*vn(10,u,v);
    const cirrus=.69*vn(6,u,v)+.20*vn(8,u,v)+.11*vn(10,u,v);
    const n=(y*S+x)*4;
    P[n]=Math.round(255*Math.min(1,Math.max(0,(base-.5)*1.39+.5)));
    P[n+1]=Math.round(255*cirrus);P[n+2]=Math.round(255*grains);P[n+3]=255;
  }
  ctx.putImageData(data,0,0);
  cloudTile=new SkyTexture584(c);
  cloudTile.wrapS=cloudTile.wrapT=1000;
  cloudTile.name="Blue Line periodic sky density field";
  return cloudTile;
}

// Palettes are linearized by Three on update from these sRGB swatches.
// Stops span a normal game-length loop, with a gradual return through dawn.
const KEY=[
  // time, solar height, zenith, upper horizon, low haze, sun halo, clouds lit, clouds shaded, star strength
  [0,    .45,0x296ead,0x7fbbec,0xe1e9e5,0xffedbd,0xfffaf0,0x899fb5,0],
  [.16,  .31,0x3277b5,0x93c7ef,0xeed4b1,0xffcd80,0xffefda,0x8d96af,0],
  [.34,  .091,0x345b9e,0xb6a0c4,0xf4bf81,0xffa255,0xffd2a0,0x746584,0],
  [.48,-.051,0x304071,0x997ca9,0xd79879,0xf77b5e,0xd59a9f,0x57466c,.16],
  [.70,-.235,0x121d3f,0x3e527b,0x726c93,0xb98c93,0x7183a7,0x262f50,.97],
  [.82,-.144,0x17274e,0x536f99,0xa38aa7,0xc3969a,0x9aaaca,0x38496f,.72],
  [.91, .082,0x406da3,0xc6aec6,0xf1b991,0xffb77b,0xffd1b2,0x7c7292,.05],
  [1,    .45,0x296ead,0x7fbbec,0xe1e9e5,0xffedbd,0xfffaf0,0x899fb5,0],
];

const VERT=`
  varying vec3 skyDir;
  void main(){
    skyDir=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=vec4(clip.xy,clip.w,clip.w);
  }
`;
const FRAG=`
  varying vec3 skyDir;
  uniform sampler2D densityField;
  uniform vec3 uSun, uMoon, uZenith, uUpper, uHaze, uHalo, uCloudLight, uCloudShade;
  uniform float uSecs, uStars, uVariant;
  float bayer(vec2 x){return fract(52.9829189*fract(dot(x,vec2(.06711056,.00583715))));}
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+19.19);
    return fract((p3.x+p3.y)*p3.z);
  }
  float starsAt(vec2 xy, float scale, float threshold){
    vec2 q=xy*scale, cell=floor(q);
    float chance=hash(cell);
    vec2 shift=vec2(hash(cell+7.1),hash(cell+29.1))*.62+.19;
    vec2 d=fract(q)-shift;
    float ray=length(d);
    float px=max(.064,min(.33,length(fwidth(q))*.67));
    float star=(1.-smoothstep(.037,px+.036,ray))*smoothstep(threshold,.9998,chance);
    return star*(.80+.20*sin(uSecs*(.95+chance)+chance*170.));
  }
  void main(){
    vec3 d=normalize(skyDir);
    float y=max(0.,d.y);
    float horizon=exp(-5.25*y);
    float direction=max(dot(d,uSun),0.);
    float warmWeight=pow(direction,4.5)*(1.-.64*uStars);
    vec3 haze=mix(uHaze,uHalo,.29*warmWeight);
    vec3 air=mix(haze,uUpper,smoothstep(-.064,.245,d.y));
    air=mix(air,uZenith,pow(clamp(y,0.,1.),.66));
    air=mix(air,haze,(1.-smoothstep(-.043,.13,d.y))*.32);
    air+=uHalo*pow(direction,13.0)*(.095+.21*horizon)*(1.-uStars);
    float sunVis=smoothstep(-.10,-.015,uSun.y);
    float disk=smoothstep(.99961,.99983,direction)*step(-.006,d.y)*sunVis;
    float aureole=pow(direction,82.)*.21+pow(direction,330.)*.19;
    air+=uHalo*(aureole+disk*2.13)*sunVis;
    if(uStars>.015){
      vec2 st=vec2(atan(d.z,d.x)*.159154943,asin(clamp(d.y,-.9999,.9999))*.318309886);
      float clear=smoothstep(.045,.32,d.y);
      float stars=starsAt(st+vec2(.025,.031),166.,.976)+.61*starsAt(st,246.,.982);
      air+=vec3(.74,.86,1.0)*stars*.68*clear*uStars;
      float nearMoon=dot(d,uMoon);
      vec3 driftMoon=normalize(uMoon+vec3(.0071,.0082,-.006));
      float moon=(smoothstep(.99974,.99980,nearMoon)-smoothstep(.99976,.99987,dot(d,driftMoon)))*uStars;
      air+=vec3(.81,.89,1.)*(max(0.,moon)*.75+pow(max(nearMoon,0.),230.)*.030*uStars);
    }
    if(d.y>-.012){
      float sec=uSecs;
      vec2 shear=vec2(.82,.58);
      vec2 cloudUv=d.xz/(.34+1.35*y)*.41+vec2(.195+uVariant,.346)+vec2(.0074,-.0038)*sec;
      vec2 edgeUv=cloudUv*1.47+vec2(.103,-.281)+vec2(.0021,.0033)*sec;
      float base=texture2D(densityField,cloudUv).r;
      float detail=texture2D(densityField,edgeUv).b;
      float bleed=texture2D(densityField,cloudUv+uSun.xz*.024-shear*.012).r;
      float mass=base*.89+detail*.11;
      float transition=.482+.028*sin(sec*.047+uVariant*7.)+.049*smoothstep(.20,.48,uSun.y);
      float cover=smoothstep(transition,transition+.143,mass);
      float bevel=clamp(.50+(base-bleed)*5.75,0.,1.);
      float belly=smoothstep(.53,.76,mass);
      float lit=clamp(.63+bevel*.48-belly*.29,0.,1.);
      vec3 cloud=mix(uCloudShade,uCloudLight,lit);
      cloud+=uHalo*pow(direction,8.)*(.055+.12*(1.-belly))*(1.-uStars);
      cloud=mix(cloud,haze,exp(-5.4*y)*.64);
      vec2 highUv=(d.xz/(.56+1.55*y))*vec2(.46,1.08)+vec2(.57,.226+uVariant)+vec2(.0043,-.0072)*sec;
      vec2 high2=mat2(.94,-.36,.36,.94)*highUv+vec2(.14,-.11);
      float cir=texture2D(densityField,high2).g;
      float ribbon=smoothstep(.55,.77,cir)*smoothstep(.044,.34,y)*(.31-.12*uStars);
      air=mix(air,mix(uCloudLight,haze,.27),ribbon);
      air=mix(air,cloud,cover*smoothstep(-.005,.115,d.y)*.96);
      air+=uHalo*pow(direction,270.)*.065*sunVis*(1.-cover*.75);
    }
    gl_FragColor=vec4(max(vec3(0.),air+vec3((bayer(gl_FragCoord.xy)-.5)*.0021)),1.);
    #include <colorspace_fragment>
  }
`;

export function installDynamicSky584(world,station){
  if(!["damen","division","california","western"].includes(station))return ()=>{};
  const outdoorStart=station==="division"?false:true;
  const previous=[];
  const ambient=[],daylight=[];
  world.traverse(obj=>{
    const a=obj.material?.uniforms;
    if(obj.isMesh&&a?.uZenith&&a?.uHorizon&&a?.uSunDir)previous.push(obj);
    if(station!=="division"&&obj.isHemisphereLight)ambient.push({obj,color:obj.color.clone(),strength:obj.intensity});
    if(station!=="division"&&obj.isDirectionalLight&&obj.intensity>.2&&daylight.length===0)
      daylight.push({obj,color:obj.color.clone(),strength:obj.intensity});
  });
  // The existing sky art is decorative. Retain it wherever Division is enclosed.
  const enabled=on=>{for(const item of previous)item.visible=!on;};
  const opts=new URLSearchParams(window.location.search), mode=(opts.get("sky")||"").toLowerCase();
  const pinned=Object.prototype.hasOwnProperty.call(MODES,mode) ? MODES[mode] : null;
  const fog=station==="division"?null:world.fog;
  const originalFog=fog?.color?.clone();
  const uniforms={
    densityField:{value:makeCloudTile()}, uSun:{value:new SkyVector584()}, uMoon:{value:new SkyVector584(-.64,.33,-.69).normalize()},
    uZenith:{value:new SkyColor584()},uUpper:{value:new SkyColor584()},uHaze:{value:new SkyColor584()},
    uHalo:{value:new SkyColor584()},uCloudLight:{value:new SkyColor584()},uCloudShade:{value:new SkyColor584()},
    uSecs:{value:0},uStars:{value:0},uVariant:{value:({damen:.24,division:.02,california:.41,western:.62})[station]}
  };
  const mesh=new SkyMesh584(new SkySphere584(1,36,22),new SkyShader584({
    uniforms,vertexShader:VERT,fragmentShader:FRAG,side:1,depthTest:false,depthWrite:false,transparent:false,toneMapped:false,fog:false
  }));
  mesh.name="Blue Line | Dynamic atmosphere";
  mesh.frustumCulled=false;mesh.renderOrder=-10001;mesh.raycast=()=>{};mesh.castShadow=false;mesh.receiveShadow=false;
  mesh.visible=outdoorStart;
  mesh.userData.sky584={station,mode:pinned==null?"cycle":mode,progression:0};
  world.add(mesh);
  enabled(outdoorStart);
  let prior=-1,lastBand=-1,lastVisible=outdoorStart;
  const palette=["uZenith","uUpper","uHaze","uHalo","uCloudLight","uCloudShade"];
  function update(seconds=0,eye=null){
    const outside=station!=="division"||(eye?.z>=29.85&&eye?.y>=5.5);
    if(lastVisible!==outside){mesh.visible=outside;enabled(outside);lastVisible=outside;}
    if(!outside)return;
    const s=Math.max(0,seconds);uniforms.uSecs.value=s%43200;
    const phase=pinned??((s/CYCLE_SECONDS+.045)%1);
    mesh.userData.sky584.progression=phase;
    const band=Math.floor(phase*3800);
    if((band===lastBand&&s!==0)&&prior!==-1)return;
    let key=0;while(KEY[key+1][0]<phase&&key<KEY.length-2)key++;
    const first=KEY[key],next=KEY[key+1],t=smooth((phase-first[0])/(next[0]-first[0]));
    const altitude=lerp(first[1],next[1],t),az=.62+.37*Math.sin(phase*Math.PI);
    uniforms.uSun.value.set(Math.sin(az)*Math.cos(altitude),Math.sin(altitude),Math.cos(az)*Math.cos(altitude)).normalize();
    for(let i=0;i<palette.length;i++)uniforms[palette[i]].value.copy(A.set(first[i+2])).lerp(B.set(next[i+2]),t);
    const dark=lerp(first[8],next[8],t);
    uniforms.uStars.value=dark;
    const gold=1-smooth(Math.abs(phase-.34)*3.4);
    if(fog&&originalFog)fog.color.copy(originalFog).lerp(uniforms.uHaze.value,.11+.13*dark);
    for(const {obj,color,strength} of ambient){
      obj.color.copy(color).lerp(A.set(0xffd1aa),.19*gold).lerp(B.set(0x9cb7e5),.27*dark);
      obj.intensity=strength*(1.-.105*dark);
    }
    for(const {obj,color,strength} of daylight){
      obj.color.copy(color).lerp(A.set(0xffc58a),.22*gold).lerp(B.set(0xacc7f3),.34*dark);
      obj.intensity=strength*(1.-.34*dark);
    }
    lastBand=band;prior=s;
  }
  if(outdoorStart)update(0);
  return update;
}
