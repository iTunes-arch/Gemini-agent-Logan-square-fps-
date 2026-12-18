import {Z as LoganFurnishingLoader} from './train-BwcV6xoY.js';
function loganAddFurnishings(scene, authoredProps){
  return new LoganFurnishingLoader().loadAsync(new URL('./logan-furnishing-kit-8ce1224549cc.glb',import.meta.url).href).then(({scene:kit})=>{
    function copy(name){
      const x=kit.getObjectByName(name);
      if(!x)throw new Error('Furnishing node missing: '+name);
      const item=x.clone(true);
      item.name='Logan furnishing | '+name;
      item.traverse(o=>{
        if(!o.isMesh)return;
        o.raycast=()=>{}; o.castShadow=false; o.receiveShadow=false;
        // Logan uses baked practicals, not environmental direct lights.
        // Carry the original authored color into its diffuse lighting model.
        if(o.material?.isMeshStandardMaterial){
          const m=o.material;
          o.material=new L({color:m.color, side:m.side});
        }
      });
      return item;
    }
    for(const p of authoredProps){
      const g=p.group;
      if(g.position.y!==0)continue;
      const [x,y,z]=g.position.toArray();
      if((x===-2.55&&z===-5)||(x===2.35&&z===-13)){
        g.add(copy('LoganPosterBezel'));
      }else if((Math.abs(x)===2.47&&z===-17)||(x===-2.75&&z===-7.4)){
        g.add(copy('LoganBinHardware'));
      }
    }
    for(const [side,z] of [[1,-7.88],[-1,-14.90]]){
      const casework=copy('LoganWallCase');
      casework.position.set(side*6.556,2.018,z);
      casework.rotation.y=-side*Math.PI/2;
      scene.add(casework);
    }
  }).catch(error=>console.warn('Optional Logan furniture unavailable',error));
}
// Original glazed tile commission for the fictional station: "Prairie light."
function prairieLight(ctx,width,height){
  const layers=[
    ['#183645','#0d253a','#3b7280'],
    ['#e5be78','#bb8a55','#edcd8b'],
    ['#93a39a','#64776e','#b5b5a1'],
    ['#b8533a','#95523e','#d37549'],
    ['#225866','#31646f','#679591'],
    ['#cabca0','#a8977b','#dfcfae']
  ];
  let seed=22639;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  ctx.fillStyle='#3e413b';ctx.fillRect(0,0,width,height);
  for(let y=0;y<22;y++)for(let x=0;x<65;x++){
    const h=height/22,w=width/65;
    const dx=(x-45),dy=y-8;
    const river=Math.abs(y-13-(x-33)*.084-Math.sin(x*.17)*1.1)<1.55;
    const sky=y<11+Math.sin(x*.16)*1.5;
    const berm=y>18+Math.sin(x*.18)*1.75;
    const edge=x===0||x===64||y===0||y===21;
    const tone=edge?5:dx*dx+dy*dy*2.1<39?1:river?4:sky?0:berm?2:3;
    const col=layers[tone];
    ctx.fillStyle=col[Math.floor(rnd()*col.length)];
    const left=x*w+1,top=y*h+1, swi=w-1.25-rnd()*.46, she=h-1.25-rnd()*.41;
    ctx.fillRect(left,top,swi,she);
    if((x+3*y)%4===0){ctx.fillStyle='rgba(255,238,211,.14)';ctx.fillRect(left+.6,top+.65,swi-.9,.7);}
  }
  // An invented brass inscription plaque mounted in the lower border.
  ctx.fillStyle='#7e6647';ctx.fillRect(31,height-45,218,31);
  ctx.fillStyle='#9a825c';ctx.fillRect(33,height-43,214,27);
  ctx.fillStyle='#453426';ctx.textBaseline='middle';ctx.font='700 15px monospace';ctx.fillText('PRAIRIE LIGHT / 1974',42,height-29);
}

// Original fictional print graphics. No photographs, real ads or outside assets.
function printPoster(ctx, variant) {
  const palettes=[
    ['#14293a','#d28b4e','#f7e4b4','#6d9092'],
    ['#4d281c','#cf7861','#f3dbac','#979243'],
    ['#213e36','#a4a764','#f0e8cc','#c18555'],
    ['#282e55','#74a6ab','#efe1b8','#e28967'],
  ];
  const copy=[
    ['CITY','NOCTURNE','AN EVENING OF JAZZ','THE NIGHT SHIFT QUARTET','LOCAL ARTS SERIES / VOL. 03'],
    ['PAPER','TRAIL','THE SMALL PRESS FAIR','POSTERS · BOOKS · PRINTS','NEIGHBORHOOD ARTS / NO. 11'],
    ['COMMON','GROUND','A NEIGHBORHOOD READING','POETRY FROM THE NORTHWEST SIDE','COMMUNITY PRINT / ISSUE 08'],
    ['AFTER','HOURS','LATE CITY FILM CLUB','SHORT FILMS FROM CHICAGO','LOCAL ARTS SERIES / VOL. 05']
  ];
  const [ground,signal,cream,accent]=palettes[variant], labels=copy[variant];
  ctx.fillStyle=cream;ctx.fillRect(0,0,512,768);
  ctx.fillStyle=ground;ctx.fillRect(18,19,476,728);
  ctx.strokeStyle=cream;ctx.lineWidth=1;ctx.strokeRect(32,34,448,698);
  const tall=(s,x,y,h,w,fill)=>{
    ctx.save();ctx.translate(x,y);
    ctx.font='900 '+h+'px Arial, sans-serif';ctx.textBaseline='alphabetic';ctx.fillStyle=fill;
    ctx.scale(Math.min(w/ctx.measureText(s).width,1),1);ctx.fillText(s,0,0);ctx.restore();
  };
  tall(labels[0],42,151,108,425,cream);
  tall(labels[1],42,241,99,425,cream);
  // A cut-paper moon and overlapping angular silhouettes, not a traced image.
  ctx.save();ctx.beginPath();ctx.rect(43,271,425,316);ctx.clip();
  ctx.fillStyle=signal;ctx.fillRect(43,271,425,316);
  ctx.fillStyle=cream;ctx.beginPath();ctx.arc(342,355,97,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=ground;
  for(let j=0;j<8;j++){const x=45+j*61, h=30+(j*89+variant*31)%140;ctx.fillRect(x,585-h,49,h);ctx.fillRect(x+12,565-h,21,25);}
  ctx.save();ctx.translate(181,417);ctx.rotate(variant%2?-.44:.43);ctx.fillStyle=accent;
  ctx.beginPath();ctx.ellipse(0,0,112,134,0,0,7);ctx.fill();
  ctx.strokeStyle=ground;ctx.lineWidth=4;for(let j=-5;j<=5;j++){ctx.beginPath();ctx.moveTo(-90,j*18);ctx.lineTo(91,j*18);ctx.stroke();}
  ctx.fillStyle=cream;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.fillStyle=signal;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.restore();
  ctx.restore();
  tall(labels[2],43,629,30,425,cream);
  tall(labels[3],43,662,22,425,signal);
  ctx.strokeStyle=cream;ctx.beginPath();ctx.moveTo(42,681);ctx.lineTo(470,681);ctx.stroke();
  tall(labels[4],43,711,20,425,cream);
  let s=70821+variant*145;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
  for(let j=0;j<3400;j++){
    ctx.fillStyle=j%4?'rgba(40,26,24,.095)':'rgba(240,226,194,.16)';
    ctx.fillRect(r()*512,r()*768,.5+r()*1.8,.5+r()*2.8);
  }
}

import{attachStationFinish}from"./early-detail-v55-cc55b0abd19a.js";
import{$t as e,A as t,Ar as n,B as r,Br as i,C as a,D as o,Dt as s,E as c,F as l,Ft as u,Gr as d,H as f,I as p,J as m,Jr as h,Jt as g,K as _,L as v,M as y,N as b,P as x,Pt as ee,R as S,S as te,Sr as C,T as ne,Tt as w,U as T,Ut as E,V as D,W as re,Wr as O,_ as k,_n as A,a as j,b as ie,bn as ae,c as M,d as oe,f as se,g as ce,h as le,it as N,j as P,jt as ue,k as de,l as F,m as fe,nn as pe,o as me,ot as he,p as I,pt as ge,q as _e,r as ve,rn as L,s as ye,st as be,tn as xe,u as Se,un as Ce,ut as we,v as Te,w as Ee,x as De,y as Oe,yn as ke,yr as R,yt as Ae,z,zt as je}from"./train-BwcV6xoY.js";import{r as Me,s as B}from"./actors-CWiRq4F6.js";import{t as V}from"./Pass-DUsh_sKl.js";function Ne(e,t=!1){let n=new L({map:e});return n.customProgramCacheKey=()=>t?`raised-dot`:`glazed-brick`,n.onBeforeCompile=e=>{e.uniforms.relief=re,e.vertexShader=`varying vec3 pointOnSurface;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
pointOnSurface=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`uniform sampler2D relief; varying vec3 pointOnSurface;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec3 eyeRay=normalize(cameraPosition-pointOnSurface);
    vec2 uvFace=vec2(vMapUv.x,1.-vMapUv.y);
    vec3 detail=texture2D(relief,uvFace*${t?`vec2(.64,1.7)`:`vec2(5.4,6.2)`}).rgb-.5;
    ${t?`
    vec2 dots=uvFace*vec2(256.,512.)/19.67;
    float resolve=1.-smoothstep(.16,.65,length(fwidth(dots)));
    vec2 offset=fract(dots)-.5;
    float dist=length(offset);
    float dome=(1.-smoothstep(.214,.32,dist))*resolve;
    vec2 slope=offset*dome*2.+.15*detail.xy;
    vec3 bounced=reflect(-eyeRay,normalize(vec3(slope.x,1.,slope.y)));
    float projected=pointOnSurface.x+5.6*bounced.x/max(.31,bounced.y);
    float sheen=(1.-smoothstep(1.8,4.2,abs(projected)))*smoothstep(.04,.31,bounced.y);
    float rim=1.-clamp(eyeRay.y,.0,1.);
    outgoingLight*=vec3(.67,1.11,1.32)*(.97+.12*detail.b+.44*dome);
    outgoingLight+=vec3(.64,.94,1.)*(.034+.21*dome+.13*rim*rim)*sheen;
    `:`
    vec2 bricks=uvFace*vec2(32.,1024./13.);
    float resolve=1.-smoothstep(.11,.59,length(fwidth(bricks)));
    bricks.x-=.5*mod(floor(bricks.y),2.);
    vec2 edgeDist=fract(bricks)*vec2(32.,13.);
    vec2 slope=resolve*(smoothstep(vec2(29.,10.),vec2(32.,13.),edgeDist)
                 -1.+smoothstep(vec2(1.),vec2(3.),edgeDist));
    float side=sign(pointOnSurface.x);
    vec3 n=pointOnSurface.z>21.?vec3(0.,0.,-1.):vec3(-side,0.,0.);
    vec3 tangent=vec3(n.z,0.,-n.x);
    vec2 bump=slope*.33+detail.xy*.097;
    n=normalize(n+tangent*bump.x-vec3(0.,bump.y,0.));
    vec3 reflected=reflect(-eyeRay,n);
    float gloss=pow(1.-clamp(dot(eyeRay,n),0.,1.),3.);
    vec2 surfaceUV=vec2(pointOnSurface.x+pointOnSurface.z*.81,pointOnSurface.y);
    float patina=texture2D(relief,surfaceUV*vec2(.082,.23)).b-.5;
    float capillary=texture2D(relief,surfaceUV*vec2(.038,.38)+vec2(.23)).b;
    float trackDust=1.-smoothstep(.18,1.73,pointOnSurface.y);
    float parkedStain=smoothstep(.43,.72,capillary)*(.027+.075*trackDust);
    vec3 agedGlaze=mix(vec3(.82,.81,.77),vec3(.92,.91,.84),capillary);
    outgoingLight=mix(outgoingLight,outgoingLight*agedGlaze,parkedStain*4.0);
    float roughness=clamp(.63+.58*detail.b+.4*patina,.44,.84);
    float textureVisibility=1.-smoothstep(.16,.63,length(fwidth(uvFace*vec2(32.,78.))));
    gloss*=1.-roughness*.48;

    float smear=smoothstep(.18,.82,reflected.y);
    float pool=1.-smoothstep(.25,3.38,abs(mod(pointOnSurface.z,6.8)-3.4));
    outgoingLight*=1.-.27*slope.y+.075*detail.b+.085*patina+.04*textureVisibility*detail.r;
    outgoingLight+=vec3(.82,.91,1.)*(.014+.08*gloss)*smear+
      vec3(1.,.90,.74)*pool*(.018+.083*gloss)*max(.0,reflected.y);
    `}
    #include <opaque_fragment>`)},n}var Pe=f(2048,128,(e,n,r)=>{t(e,[`#101e28`,`#18354c`,`#2c678b`,`#3d779b`,`#4688ad`,`#2f5570`,`#142e44`]);for(let t=0;t<=8;t++){let i=t*n/8,a=e.createLinearGradient(i-58,0,i+60,0);a.addColorStop(0,`#06111b00`),a.addColorStop(.43,`#03131ea6`),a.addColorStop(1,`#14232d00`),e.fillStyle=a,e.fillRect(i-58,0,118,r);for(let t of[-1,1])for(let n=0;n<6;n++){let r=i+t*13,a=n*18+18,o=e.createRadialGradient(r-1.4,a-2,0,r,a,5);o.addColorStop(0,`#91a8b2`),o.addColorStop(.53,`#26435b`),o.addColorStop(.92,`#0f202e`),o.addColorStop(1,`#0f202e00`),e.fillStyle=o,e.fillRect(r-6,a-6,12,12)}}l(e,16)});M(Pe,3,1,.21);var Fe=f(2048,512,(e,n,r)=>{t(e,[`#463b34`,`#867666`,`#a09482`,`#857c6e`,`#514940`,`#231f1f`]);for(let t=0;t<32;t++)for(let n=-1;n<64;n++){let r=(n+t%2*.5)*32,i=t*16;e.fillStyle=`rgba(51,30,17,`+(n*13+t*17+42)%23*.004+`)`,e.fillRect(r,i,32,16),e.fillStyle=`#241f1b6e`,e.fillRect(r,i,32,1),e.fillRect(r,i,1,16),e.fillStyle=`#ffefca58`,e.fillRect(r+1,i+1,31,1),e.fillRect(r+1,i+1,1,15)}let i=e.createRadialGradient(1024,122,5,1024,122,800);i.addColorStop(0,`#fff9e6c1`),i.addColorStop(.5,`#fff4e056`),i.addColorStop(1,`#ffedcc00`),e.fillStyle=i,e.fillRect(0,0,n,r),l(e,15)});M(Fe,1,2,.38);var Ie=f(1536,216,(e,n,r)=>{t(e,[`#28678f`,`#318ec3`,`#1f78ab`,`#175782`]),e.fillStyle=`#162029`,e.fillRect(593,0,328,r),e.fillStyle=`#fffaf0`,e.textAlign=`center`,e.font=`bold 80px Arial`,e.fillText(`← Logan Square`,298,136,548),e.fillText(`O’Hare   ✈  →`,1230,136,528),e.font=`bold 74px Arial`,e.fillText(`Forest`,757,96),e.fillText(`Park`,757,178),l(e,5)});function Le(e,t,n){let r=new B,i=e=>4.21-.0222*e*e;function a(n,r,a,o,s,c=!1){let l=new A(1,1,72,1),u=l.getAttribute(`position`),d=l.getAttribute(`uv`);for(let e=0;e<u.count;e++){let n=e<73,l=(o||s)<0,f=u.getX(e)*13.3*(l?-1:1),p=c&&n?5.92:i(f)+(n?a:r);u.setXYZ(e,f,p,t+(n?s:o)),c&&d.setY(e,(p-2.59)/3.33)}l.computeVertexNormals(),x(e,l,n,0,0,0)}for(let o of[-1,1]){a(Fe,.492,0,.137*o,.137*o,!0),a(Pe,0,.55,.189*o,.189*o);for(let e of[0,.545])a(5538977,e-.025,e+.025,.302*o,.302*o),a(1649977,e-.026,e-.026,0,.302*o),a(4286082,e+.025,e+.025,.302*o,0);for(let n=-4;n<=4;n++){let r=n*1.637;m(e,`Gusset`,r,i(r)+.272,t+.189*o,o===1?0:Math.PI,1,-r*.044*o)}let s=t+o*.349;m(e,`Junction`,0,4.208,s,o===1?0:Math.PI);for(let e of[-.16,0,.16])r.pipe(9998208,[[e,4.04,s],[e,4.48,s],[e,5.34,s],[e,5.49,s+.07*o],[e,5.566,s+.23*o],[e,5.566,s+1.05*o]],.018,.66,10,8);for(let t of[-1,1]){let n=t*6.5;r.pipe(5263177,[[n,.19,s],[n,2.89,s],[t*6.46,3.06,s],[t*6.31,3.16,s],[t*4.8,3.555,s],[t*2.6,3.915,s],[0,4.065,s]],.037,.53,26);let i=t*2.15;r.pipe(0xaea590,[[i,4.035,s],[i,5.27,s],[i,5.46,s],[i,5.575,s+.1*o],[i,5.598,s+1.32*o]],.031,.66,12);for(let t of[4.17,4.975])c(e,5590859,i,t,s,.136,.047,.094);c(e,6840922,n,3.105,s,.31,.125,.185)}r.round(9142899,-2.137,4.29,s,.406,.39,.157,.026,.5),n&&(p(e,Ie,0,3.255,t+o*.088,3.81,.553,o===1?0:Math.PI),y(e,0,3.34,t+.18*o,3.9,.94,0xffe0b0,.117))}if(n){r.round(8354933,0,3.255,t,3.94,.668,.166,.038);for(let n of[-1.41,1.41])c(e,o,n,3.89,t,.036,.748,.045)}r.finish(e)}var H=0xbab9b3,Re=2435115;function ze(e){let t=new B,n=new B(!0);for(let e of[-1,1]){let r=e*(Oe+.05);t.pipe(8993571,[[r,.49,0],[r,.49,-.27],[r,.57,-.43],[r,.81,-.456],[r,1.01,-.36],[r,1.078,-.21],[r,1.09,0],[r,1.22,.26],[r,4.99,7.8],[r,5.09,8.04],[r,5.09,8.32],[r,4.97,8.47],[r,4.65,8.46],[r,4.55,8.28],[r,4.55,8]],.046,.65,58,14);for(let e=0;e<=8;e++)t.disc(H,r,.5*e+.58,e,.032,.983,.93,0),e!==8&&n.add(new A(1.074,.745).rotateY(P).rotateX(-.463648),6656926,.73,r,.807+e*.5,e+.5);for(let r of[k-.52,k+.52]){let i=r*e;t.round(H,i,2.21,4,.182,.48,9.02,.056,.98,-.463648),t.round(6183763,i,2.978,4,.11,.09,9.02,.038,1,-.463648);for(let e=0;e<6;e++){let t=(e+.5)*8/6;n.add(new A(1.466,.569).rotateY(P).rotateX(-.463648),5869728,.85,i,.676+t*.5,t)}t.pipe(1120034,[[i,.22,.12],[i,.22,-.26],[i,.31,-.54],[i,.55,-.652],[i,.79,-.618],[i,1,-.45],[i,1.055,-.27],[i,1.064,0],[i,1.214,.31],[i,4.92,7.72],[i,5.068,8.05],[i,5.065,8.38],[i,4.99,8.54],[i,4.775,8.67],[i,4.52,8.65],[i,4.29,8.47],[i,4.234,8]],.069,.26,64,12);for(let e of[0,8]){let n=e+(e?.24:-.24),r=e*.5+.635;t.add(new Ae(.386,.386,.094,32).rotateZ(P),8948100,.71,i,r,n),t.round(7895670,i,r-.486,n,.23,.37,.72,.085,.74)}}let i=Te+.06;for(let n=0;n<36;n++){let r=1+n*.2;t.disc(H,i*e,4.44,r,.016,.97,.78,0)}for(let n of[4.08,4.94])t.pipe(H,[[i*e,n,8],[i*e,n,1.33],[(i+.03)*e,n,1.1],[(i+.2)*e,n,1],[6.55*e,n,1]],.033,.97,19);for(let n=0;n<16;n++)t.disc(H,(i+.17+n*.2)*e,4.47,1,.015,.94,.88,0)}n.finish(e),t.finish(e)}function Be(e,t,n){let r=new B,i=Math.sign(t||1);for(let e=-1;e<=1;e++){let a=n+e*.818,o=new A(1,1,12,20),s=o.getAttribute(`position`),c=new we([[-.344,.401],[-.346,.512],[-.25,.54],[.049,.49],[.189,.517],[.22,.605],[.188,.771],[.24,1.01],[.277,1.065],[.32,1.036]].map(([e,t])=>new d(e,t,0)));for(let e=0;e<s.count;e++){let t=s.getX(e)*2,n=s.getY(e)+.5,r=c.getPointAt(n),a=.066*t**4;s.setXYZ(e,i*(r.x-a*n),r.y+a*(1-n),t*(.376-.04*n-.05*(2*n-1)**6))}o.computeVertexNormals(),r.add(o,1529208,.48,t,0,a);for(let e of[-1,1]){let t=[];for(let n=0;n<=20;n++){let r=n*13+(e>0?12:0);t.push([s.getX(r),s.getY(r),s.getZ(r)])}r.pipe(1389641,t,.013,.33,20,6)}}r.round(5198934,t,.381,n,.43,.107,2.41,.044);for(let a of[-1,1]){let o=n+1.203*a;r.pipe(H,[[t-i*.174,.36,o],[t-i*.25,.6,o],[t-i*.225,.738,o],[t-i*.09,.762,o],[t+i*.18,.767,o],[t+i*.215,.72,o],[t+i*.174,.364,o]],.025),r.round(6776163,t,.205,n+.84*a,.37,.36,.18,.078),r.round(Re,t,.038,n+.84*a,.525,.076,.33,.036),p(e,z,t,.019,n+.84*a,1.4,1.05,0,-P)}r.finish(e)}var Ve=b(`Blue Line   /   In service`,`#07222d`,`#abf5e5`,384,74);function He(e){let t=new B,n=new B(!0);for(let r of[-1,1]){let i=5.68*r,a=15.55;for(let r of[-1,1]){n.add(new A(1.556,1.26),6594742,1,i,5.782,a+r*1.136),n.add(new A(2.29,1.26).rotateY(P),6594742,1,i+r*.785,5.782,a);for(let e of[-1,1])t.disc(H,i+r*.78,5.786,a+e*1.133,.039,1.31,1,0);c(e,H,i+r*.778,5.78,a,.037,1.275,.031),c(e,H,i+.409*r,5.78,14.41,.024,1.275,.037)}c(e,T,i,6.364,a,1.366,.051,1.889),t.round(2372153,i,5.514,15.99,.59,.82,.17,.082,.18,-.139),t.disc(2567730,i,5.355,15.014000000000001,.036,.39,.43,0),t.round(2106666,i,5.555,15.014000000000001,.664,.399,.072,.035,.22),p(e,Ve,i,5.617,14.974,.606,.11,Math.PI),c(e,5802384,i,5.44,14.974,.572,.154,.013);for(let t=0;t<5;t++)c(e,5003097,i+.488*r,5.18+.017*t,14.945,.195,.019,.353)}t.finish(e),n.finish(e)}var Ue=new URL(`mosaic-DqMWZ8ux.webp`,import.meta.url).href,We=new n().load(Ue);We.colorSpace=R;var Ge=f(1024,512,(e,n,r)=>{t(e,[`#162a44`,`#3a6082`,`#76b4de`,`#f2ffff`,`#9fbdd1`,`#657e90`,`#9fbdd1`,`#f2ffff`,`#76b4de`,`#3a6082`,`#162a44`],!0);for(let t=0;t<n;t+=32)e.fillStyle=`#08132245`,e.fillRect(t,0,1,r);for(let t=0;t<r;t+=128)e.fillStyle=`#07112866`,e.fillRect(0,t,n,3),e.fillStyle=`#ffffff55`,e.fillRect(0,t+3,n,2);l(e,16)});M(Ge,2,3,.38);var Ke=f(512,128,(e,n,r)=>{t(e,[`#968e83`,`#fff4dc`,`#ffffff`,`#fffefa`,`#ffffff`,`#fff1d6`,`#93877a`],!0);let i=e.createLinearGradient(0,0,0,r);[`#19406288`,`#53687800`,`#fbffff00`,`#53687800`,`#19406288`].forEach((e,t)=>i.addColorStop(t/4,e)),e.fillStyle=i,e.fillRect(0,0,n,r);for(let t=0;t<n;t+=4)e.fillStyle=`#fff5`,e.fillRect(t,0,1,r);l(e,6)}),qe=new L({map:Ke});function Je(e){let t=e=>4.205-.0222*e*e;function n(n,r,i,a,o,s=!1){let c=new A(1,1,64,1),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++){let n=l.getX(e)*13.34,c=e<65;l.setXYZ(e,n,s&&c?6.01:t(n)+(c?o:a),c?r:i)}c.computeVertexNormals(),x(e,c,n,0,0,0)}for(let t=0;t<8;t++){let r=-27.08-6.8*t;n(Ge,r,r-6.81,0,0);for(let n of[-1,1])c(e,o,n*2.35,3.96,r-3.4,.29,.081,6.8),c(e,T,n*2.35,3.903,r-3.4,.171,.039,6.42),t<3&&y(e,n*2.35,3.81,r-3.4,3.7,1.4,9492735,.52)}for(let t of[-1,1])for(let n=0;n<4;n++){let r=-3.4-6.8*n;c(e,1583930,t*6.55,.285,r,.15,.085,6.77),c(e,D,t*6.48,.31,r,.048,.033,6.72),c(e,1383974,t*2.862,.004,r,.053,.007,6.8),c(e,D,t*2.817,.005,r,.036,.008,6.8)}c(e,1056555,0,5.52,21.19,5.53,2.86,.15),p(e,We,0,5.47,21.098,5.38,2.19,Math.PI),c(e,D,0,4.32,21.04,5.49,.068,.17),c(e,T,0,6.66,21,5.33,.047,.096);for(let t of[-1,1]){c(e,2239801,t*5.55,6.94,14.82,1.96,.22,14.21);for(let n=0;n<15;n++)c(e,j,t*5.55,6.791,8.25+n*.913,1.91,.095,.127);c(e,T,t*4.59,6.97,14.78,.088,.134,13.9);for(let n of[-1,1])c(e,2306892,4.2*t+n*1.258,5.64,20.64,.145,3.12,.42),c(e,0xec2816,4.2*t+n*1.258,5.64,20.413,.069,3.13,.047),c(e,D,4.2*t+n*.745,5.64,20.79,.039,2.65,.034);for(let n=0;n<4;n++)c(e,2966874,t*6.49,5.53,8.08+3.73*n,.33,3.1,.235),c(e,T,t*6.295,5.52,8.08+3.73*n,.043,2.61,.053)}for(let t=-1;t<=1;t++)y(e,t*1.85,6.55,20.51,3.62,1.09,0xf9c997,.31)}var Ye=f(1024,1024,e=>{e.fillStyle=`#091526`,e.fillRect(0,0,1024,1024),e.fillStyle=`#f13c25`,e.fillRect(0,0,256,1024),e.fillStyle=`#fff`,e.font=`bold 72px Arial`,e.fillText(`HELP`,23,91,206),e.fillRect(0,118,256,13),e.font=`bold 25px Arial`,e.fillText(`CUSTOMER ASSISTANCE`,16,176,222);let t=e.createLinearGradient(0,0,256,0);[`#576577`,`#e4e7e5`,`#8d9fa9`,`#eaeff3`,`#617181`].forEach((e,n)=>t.addColorStop(n/4,e)),e.fillStyle=t,e.fillRect(23,225,210,644),e.fillStyle=`#1d2b3a`;for(let t=0;t<18;t++)e.fillRect(51,264+t*14,154,8);e.font=`bold 25px Arial`,e.fillText(`PUSH TO TALK`,42,603,176),e.fillRect(92,774,72,7),e.fillStyle=`#fff`,e.font=`bold 39px Arial`,e.fillText(`LS  •  02`,41,971),e.fillStyle=`#eae8df`,e.fillRect(264,116,760,908),e.fillStyle=`#daecc8`,e.fillRect(402,204,143,117),e.fillRect(782,700,142,160);for(let t=0;t<13;t++)for(let n=0;n<17;n++)e.fillStyle=`#bbcad1`,e.fillRect(269+t*59,124+n*53,49,43),e.fillStyle=`#e1e1dc`,e.fillRect(271+t*59,126+n*53,45,39);e.lineCap=`round`;for(let[t,n]of[[32,`#faf9ee`],[11,`#1278c3`]])e.lineWidth=t,e.strokeStyle=n,e.beginPath(),e.moveTo(607,130),e.lineTo(607,421),e.quadraticCurveTo(611,513,652,552),e.lineTo(1009,930),e.stroke();for(let[t,n,r]of[[607,246,12],[639,532,31],[843,755,12]])e.beginPath(),e.fillStyle=`#fff`,e.strokeStyle=r>20?`#f13017`:`#092440`,e.lineWidth=9,e.arc(t,n,r,0,7),e.fill(),e.stroke();e.font=`bold 23px Arial`,e.fillStyle=`#0d2440`,e.fillText(`Belmont`,639,250),e.fillText(`California`,708,762),e.font=`bold 38px Arial`,e.fillText(`Logan Square`,684,536,290),e.fillStyle=`white`,e.font=`bold 60px Arial`,e.fillText(`Neighborhood map`,300,77,666),e.fillStyle=`#1d3857`,e.fillRect(256,902,768,122),e.fillStyle=`white`,e.font=`bold 33px Arial`,e.fillText(`Milwaukee   •   Kedzie   •   Diversey`,300,979,674),l(e,9)}),Xe=f(384,288,e=>{t(e,[`#142535`,`#07131d`,`#060b13`]),e.lineWidth=8,e.strokeStyle=`#66ffcf`;for(let t=0;t<4;t++)e.beginPath(),e.arc(170,113,16+t*19,-.72,.72),e.stroke();e.strokeStyle=`#e8ffff`,e.strokeRect(90,67,58,92),e.font=`bold 47px Arial`,e.fillStyle=`#f0ffff`,e.fillText(`Tap here`,84,239)});function Ze(e,t,n,r,i,a,o,s){let c=p(e,Ye,t,n,r,i,a,s);c.geometry=c.geometry.clone();let l=c.geometry.getAttribute(`uv`);for(let e=0;e<4;e++)l.setX(e,(o?.26:.002)+l.getX(e)*(o?.739:.245))}function Qe(e){for(let[t,n]of[[-1.87,-11.18],[1.89,-19.04]]){let r=t+.26*Math.sign(t);m(e,`Call`,r,0,n),y(e,r,2.86,n+.155,1.15,.79,0xff5637,.61);for(let t of[-1,1])Ze(e,r,1.924,n+t*.124,.313,1.382,!1,t===1?0:Math.PI),S(e,o,[r,1.705,n+.126*t],[r,1.705,n+.142*t],.053),S(e,0xfc4934,[r,1.705,n+.14*t],[r,1.705,n+.155*t],.04),c(e,6299937,r+.155*t,1.48,n,.02,2.72,.258)}for(let t of[-1,1]){for(let n of[10.01,18.12])c(e,1252910,6.555*t,5.48,n,.123,2.16,1.67),Ze(e,6.487*t,5.48,n,1.556,2.06,!0,-t*P),c(e,D,6.464*t,6.584,n,.27,.086,1.762),c(e,T,6.373*t,6.533,n,.082,.026,1.634),y(e,6.309*t,6.52,n,1.55,1.28,0xacf0ff,.35);c(e,D,1.63*t,6.957,15.5,.036,.581,.046),c(e,D,1.38*t,6.48,2,.042,1.41,.044);for(let n=0;n<4;n++){let r=1.65+1.78*n;c(e,j,5.43*t,3.748,r,2.77,.35,.093),c(e,T,4.357*t,3.512,r,.17,.039,1.68)}}for(let t=-3;t<=3;t++){let n=t*1.41;for(let t of[-1,1])p(e,Xe,n,5.184,15.55+t*.424,.21,.19,t===1?0:Math.PI,-P)}}var $e=new URL(`radiance-utIvWQi0.webp`,import.meta.url).href,U=2048;function et(e,t,r){let i=[],a={value:0},o=new n().load($e,()=>{a.value=1});o.flipY=!1,o.generateMipmaps=!1,o.minFilter=g;for(let n of e.children){if(!(n instanceof pe))continue;let e=n.material;if(!(e instanceof L)||e.transparent||t.includes(e))continue;let s=n.geometry,c=s.index?.array;if(!c)continue;let l=s.getAttribute(`position`),u=e=>new d().fromBufferAttribute(l,e),f=new he(new Float32Array(2*l.count),2);s.setAttribute(`chart`,f);for(let e=0;e<c.length;e+=3){let t=c[e];if(c[e+1]!==t+2||c[e+2]!==t+1||c[e+3]!==t+2||c[e+4]!==t+3||c[e+5]!==t+1)continue;e+=3;let n=u(t),r=u(t+1).sub(n),a=u(t+2).sub(n);if(Math.max(n.z,n.z+r.z,n.z+a.z)<-41||Math.max(r.length(),a.length())>35)continue;let o=s.getAttribute(`color`);if(o&&o.getY(t)>.91&&o.getZ(t)>.91)continue;let l=Math.round(r.length()*1e3),d=Math.round(a.length()*1e3);if(l*d<6800)continue;let p=n.z<-28?.008:.019,m=Math.ceil(l*p)+1,h=Math.ceil(d*p)+1;i.push({a:t,o:n,u:r,v:a,w:m,h,coords:f})}let p=e.clone();p.customProgramCacheKey=()=>e.customProgramCacheKey()+`-radiance`,p.onBeforeCompile=(t,n)=>{t.uniforms.inkLimit={value:e.map&&r.includes(e.map)?1.07:4},t.uniforms.loadedMap=a,t.uniforms.radiance={value:o},t.vertexShader=`attribute vec2 chart;varying vec2 atlasUV;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 atlasUV=chart;`),t.fragmentShader=`uniform float loadedMap,inkLimit; uniform sampler2D radiance; varying vec2 atlasUV;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 lux=texture2D(radiance,atlasUV).rgb*2.;
        outgoingLight*=mix(vec3(1.),min(lux*lux,vec3(inkLimit)),loadedMap*step(.0001,atlasUV.x));
        #include <opaque_fragment>`),e.onBeforeCompile(t,n)},n.material=p,e===F&&(se(p),concourseFloorFinish583(p))}i.sort((e,t)=>t.h-e.h);let s=1,c=1,l=0;for(let{a:e,o:t,u:n,v:r,w:a,h:o,coords:u}of i){if(s+a+1>U&&(s=1,c+=l+2,l=0),c+o+1>U)throw Error(`Station lightmap overflow at row `+c+` of `+i.length+` charts`);l=Math.max(l,o);for(let t=0;t<4;t++)u.setXY(e+t,(s+.5+t%2*(a-1))/U,(c+.5+(t>>1)*(o-1))/U);s+=a+2}}var tt=new URL(`canopy-fQw5abYy.webp`,import.meta.url).href,nt=new URL(`posters-DMVJHcEu.webp`,import.meta.url).href,rt=new URL(`ad-rules-CcYJkg5T.webp`,import.meta.url).href,it=new URL(`ad-notices-CFsT9t2P.webp`,import.meta.url).href,W=[],at=[],ot=e=>Math.max(0,Math.min(4,e/2)),st=e=>{},G=f(1024,1024,(e,n,r)=>{t(e,[`#363941`,`#72787a`,`#979d9e`,`#acb8be`,`#adb2ae`,`#949ba4`,`#777778`,`#363f4d`],!0);for(let t=0;t<77e3;t++)e.fillStyle=v()<.5?`#1011242a`:`#fff7eb32`,e.fillRect(v()*n,v()*r,v()*4,2);for(let t=0;t<1024;t+=256)e.fillStyle=`#191d22aa`,e.fillRect(0,t,n,2),e.fillRect(t,0,2,r),e.fillStyle=`#def3ff88`,e.fillRect(t+2,0,1,r),e.fillRect(0,t+2,n,1);for(let t=0;t<850;t++)e.fillStyle=`#fff9de0b`,e.fillRect(n*.5+(v()-.5)*240,v()*r,v()*100,3);for(let t=0;t<2;t++){let i=e.createRadialGradient(512,256+t*512,0,512,256+t*512,433);i.addColorStop(0,`#fff8de26`),i.addColorStop(1,`#fff0d600`),e.fillStyle=i,e.fillRect(0,0,n,r)}for(let t=0;t<1200;t++)e.fillStyle=`#ffeecf1a`,e.fillRect(n*.45+(v()-.5)*164,v()*r,v()*135,1);l(e,26)}),ct=f(256,512,(e,n,r)=>{t(e,[`#366478`,`#438fba`,`#549fc1`,`#488eb4`,`#34748c`],!0);for(let t=10;t<n;t+=19.67)for(let n=9;n<r;n+=19.67){let r=e.createLinearGradient(t,n-6,t,n+6);[`#a0cfde`,`#73b4d2`,`#529dc4`,`#478bb1`,`#23526c`].forEach((e,t)=>r.addColorStop(t/4,e)),e.fillStyle=`#193f5477`,e.beginPath(),e.arc(t,n+1,6,0,7),e.fill(),e.fillStyle=r,e.beginPath(),e.arc(t,n,5.4,0,7),e.fill()}e.fillStyle=`#182732a8`,e.fillRect(0,0,n,3),e.fillStyle=`#fff6`,e.fillRect(0,3,n,1),l(e,20)}),K=f(1024,1024,(e,n,r)=>{t(e,[`#515358`,`#888985`,`#aaa9a0`,`#b5b0a4`,`#9e998b`,`#696662`,`#3a3d43`,`#191d25`]);for(let t=0;t<80;t++)e.fillStyle=`#1f1b1608`,e.fillRect(n*v(),0,v()*25,r*v());l(e,21)});M(G,0,3,.36),le(K,1,3,.38);{let e=K.image.getContext(`2d`);for(let t=0;t<80;t++)for(let n=-1;n<33;n++){let r=(n+t%2*.5)*32,i=t*13;e.fillStyle=`rgba(200,190,171,`+(.10+v()*.14)+`)`,e.fillRect(r,i,32,13),e.fillStyle=`#4f4a4270`,e.fillRect(r,i,32,1.28),e.fillRect(r,i,1.2,13),e.fillStyle=`#e9e4d750`,e.fillRect(r+1,i+1,31,1),e.fillRect(r+1,i+1,1,11)}}{let ctx=G.image.getContext("2d"),seed=84421,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let k=0;k<2400;k++){const x=rand()*1024,y=rand()*1024,w=.25+rand()*1.65;ctx.fillStyle=k%4?"#353a3d18":"#d7d6c62c";ctx.fillRect(x,y,w,.5+rand()*1.35);}
 for(let k=0;k<18;k++){const x=25+rand()*970,y=25+rand()*970,w=13+rand()*45,h=6+rand()*18;const g=ctx.createRadialGradient(x,y,1,x,y,w);g.addColorStop(0,"#66696322");g.addColorStop(1,"#66696300");ctx.fillStyle=g;ctx.fillRect(x-w,y-h,w*2,h*2);}
}
le(G,0,3,.32,`soft-light`),M(D,3,2,.34),M(ct,2,1,.26);var q=Ne(K),lt=Ne(ct,!0);F.map=G;concourseWallFinish583(q);var J=f(1024,144,(e,t,n)=>{e.fillStyle=`#091522`,e.fillRect(0,0,t,n),e.fillStyle=`#0674c6`,e.fillRect(0,0,248,n),e.fillRect(776,0,248,n),e.fillStyle=`#fff`,e.font=`bold 40px Arial`,e.fillText(`← Spaulding`,7,87,231),e.fillText(`Kedzie  →`,800,87),e.font=`bold 75px Arial`,e.fillText(`Logan Square`,265,96,405),e.font=`bold 30px Arial`,e.fillText(`3200W`,680,68),e.fillText(`2600N`,680,100),l(e,10)}),ut=f(768,246,(e,t,n)=>{e.fillStyle=`#dadfdc`,e.fillRect(0,0,t,n),e.fillStyle=`#006bc6`,e.fillRect(0,0,t,57),e.fillRect(28,187,696,8),e.fillStyle=`white`,e.font=`bold 35px Arial`,e.fillText(`cta Blue Line trains to O’Hare  ✈`,100,42),[`O’Hare`,`Rosemont`,`Cumberland`,`Harlem`,`Jefferson Park`,`Montrose`,`Irving Park`,`Addison`,`Belmont`,`Logan Square`].forEach((t,n)=>{e.save(),e.translate(30+74*n,191),e.fillStyle=`white`,e.beginPath(),e.arc(0,0,6,0,7),e.fill(),e.rotate(-.79),e.fillStyle=`#081427`,e.font=`bold 18px Arial`,e.fillText(t,9,0),e.restore()})}),Y=[0,1,2].map(i=>f(512,768,ctx=>printPoster(ctx,i))),dt=f(512,768,ctx=>printPoster(ctx,0)),ft=new n().load(tt);ft.colorSpace=R;var pt=f(256,256,e=>{t(e,[`#b3afa5`,`#bcb3ae`,`#928889`]);for(let t=0;t<16900;t++)e.fillStyle=v()>.5?`#fff6`:`#1d1e2977`,e.fillRect(v()*256,v()*256,2,2);l(e,52)}),X=f(768,114,()=>{}),mt=``,ht=new L({map:f(8,8,e=>t(e,[`#fff`,`#fff`])),color:0xdeefff});function gt(e,t,n){st(e);let r=Math.max(0,Math.sin(1.74*e))**21*(.5+.5*Math.sin(e*21));ht.color.setRGB(.91-.34*r,.98-.35*r,1-.23*r);let i=t===`defend`||t===`board`?`DOORS OPEN`:t===`clear`||t===`ride`?`DEPARTING`:`DUE`,a=n+i;if(mt===a)return;mt=a;let o=X.image.getContext(`2d`);o.fillStyle=`#110d0b`,o.fillRect(0,0,768,114),o.fillStyle=`#ffb039`,o.shadowColor=`#ff7d00`,o.shadowBlur=9,o.font=`bold 53px monospace`,o.fillText(`1 Forest Park`,18,53,364),o.fillText(i,407,53,346),o.font=`bold 39px monospace`,o.fillText(`2  O’Hare               9 min`,20,101,724),o.shadowBlur=0,o.fillStyle=`#1c0c0099`;for(let e=0;e<768;e+=5)o.fillRect(e,0,1,114),o.fillRect(0,e,768,1);X.needsUpdate=!0}var Z=b(`↑  Exit   Kedzie Ave`,`#0a1321`,`#ffffff`,640,112),Q=b(`Logan Square`,`#091420`),_t=b(`Enter here for trains  ↓`,`#142030`);b(`Blue Line   •   O’Hare   ✈`,`#09699d`,`#ffffff`,512,70);var $=f(1024,64,(e,n,r)=>{t(e,[`#473f36`,`#aeafa6`,`#ccc7bb`,`#b4b0a5`,`#a2a29d`,`#838787`]);for(let t=0;t<4;t++)e.fillStyle=`#292e3088`,e.fillRect(256*t,0,2,r),e.fillStyle=`#fffc`,e.fillRect(256*t+2,0,1,r);for(let t of[41,n-41]){let n=e.createRadialGradient(t,32,2,t,32,84);n.addColorStop(0,`#fffcdfdd`),n.addColorStop(1,`#fffae000`),e.fillStyle=n,e.fillRect(t-84,0,168,r)}l(e,29)});M($,0,3,.32);function vt(e){let t=te();e.add(t);
const mural=f(650,220,prairieLight),signMounts=te();
// Keep this entire layer track-side on the wall: no shifted silhouettes,
// extra reachability or collision/raycast elements.
c(t,0x635e51,6.566,3.57,-4.33,.04,.984,2.84);
p(t,mural,6.542,3.57,-4.33,2.79,.933,-P);
for(const lift of [3.084,4.056])c(t,0x9c886a,6.535,lift,-4.33,.032,.028,2.83);
let n=new L({map:de,transparent:!0,blending:2,color:0xe6e5d9,depthWrite:!1,opacity:.096});for(let e=0;e<5;e++){let r=-2-e*5;y(t,0,5.43,r,7.1,3.3,e%2?0xf1efdf:0xe4edff,.22),p(t,n,0,.011,r,3.6,6,0,-P)}for(let e=0;e<3;e++)y(t,0,6.89,9+4*e,9,3,0xf3eee1,.31);let i=f(256,256,(e,t,n)=>{for(let r=0;r<230;r++){let i=v(),a=v()*6.28;e.fillStyle=r%3?`#2e1210ad`:`#551b159f`,e.beginPath(),e.ellipse(t/2+Math.cos(a)*i*119,n/2+Math.sin(a)*i*111,v()*11*(1-i)+.5,v()*19*(1-i)+.6,0,0,7),e.fill()}}),s=new L({map:i,transparent:!0,depthWrite:!1});for(let[e,n]of[[1.23,-2.9],[-1.4,-6],[.08,-18.2],[2,-25],[2,12]])p(t,s,e,ot(n)+.017,n,1.45,2.45,0,-P);function l(e,t,n,r,i,a){at.push(new N().setFromCenterAndSize(new d(e,t,n),new d(r,i,a)))}function u(e,n,r,i){let o=te();t.add(o),o.position.set(e,n,r),i===`ad`?(_(o,`Poster`),p(o,e>0?Y[1]:dt,0,1.19,.075,1.12,1.62),p(o,e>0?Y[2]:Y[0],0,1.19,-.075,1.12,1.6,Math.PI)):i===`bin`?_(o,`Basket`):i===`pane`?(c(o,new L({color:8244452,transparent:!0,opacity:.26,depthWrite:!1}),0,1.15,0,1.65,2.3,.04),c(o,9548995,0,1.22,0,1.65,.045,.05)):_(o,`Trestle`),a(o);let s=i===`pane`?1:i===`bin`?3:2;W.push({group:o,hit:new N().setFromObject(o),max:s,hp:s,glass:i===`pane`||i===`ad`})}for(let e of[-1,1]){for(let n=0;n<4;n++){let r=-n*6.8-3.4;c(t,o,e*6.55,2.828,r,.084,.342,2.17),c(t,8818320,e*6.46,2.94,r,.14,.042,2.09),c(t,4936795,e*6.47,2.712,r,.118,.036,2.05),c(t,595748,e*6.591,2.13,r,.085,.542,3.71),n%2!=0&&c(t,1120032,e*6.594,1,r,.034,1.35,3.45);for(let n of[.12,-.06,-.37])S(t,2504e3,[e*6.44,n,r-3.4],[e*6.44,n,r+3.4],.044);S(t,4541266,[e*6.55,-.6,r+3.31],[e*6.55,5.89,r+3.31],.086);for(let n=0;n<6;n++)c(t,o,e*6.53,n-.25,r+3.31,.23,.058,.223)}for(let n=0;n<50;n++){let r=-n*.63;for(let n of[-.73,.73])c(t,1317408,4.95*e+n,-.756,r,.33,.081,.217)}}for(let e=-1;e<12;e++){let n=-e*6.8-3.4;p(t,F,0,0,n,6.8,6.8,0,-P);for(let r of[-1,1]){for(let e=0;e<5;e++)p(t,lt,3.143*r,.008,n-2.72+e*1.36,.514,1.36,0,-P);if(p(t,q,r*6.64,2.34,n,6.8,7.8,-r*P),c(t,o,r*6.61,2.25,n+3.38,.06,6.8,.04),p(t,J,r*6.54,2.13,n,3.65,.512,-r*P),
p(signMounts,J,r*6.302,2.13,n,3.65,.512,-r*P),
c(signMounts,0x1e2a31,r*6.326,2.13,n,.042,.522,3.66),
c(signMounts,0x535f60,r*6.47,2.13,n-1.61,.32,.105,.133),
c(signMounts,0x535f60,r*6.47,2.13,n+1.61,.32,.105,.133),e%2!=0){if((e+ +(r>0))%3!=0)p(t,ut,r*6.57,1.02,n,3.4,1.14,-r*P);else for(let i=-1;i<=1;i++)p(t,(e>1?I:Y)[i+1],r*6.57,1.02,n+1.13*i,1.04,1.36,-r*P)}c(t,0xa3a29a,r*6.54,2.85,n,.14,.16,1.95),c(t,0xe5e5da,r*6.461,2.819,n,.02,.11,1.79),c(t,0x666966,r*6.461,2.819,n-.924,.024,.116,.052),c(t,0x666966,r*6.461,2.819,n+.924,.024,.116,.052),e<4&&y(t,r*6.35,2.83,n,4.2,1.55,0xf2ead6,.34),e<4&&e>=0&&c(t,ye,4.5*r,6.04,n,4.5,.35,6.8)}if(e<4&&e>=0){c(t,0xbcb09f,0,6.16,n,4.6,.25,6.8);for(let e of[-1,1])m(t,`Bay`,0,0,n+1.7*e)}}for(let e of[-1,1]){c(t,1844785,4.99*e,-1.05,-67,3.4,.4,177),c(t,2568506,3.24*e,-.52,-34,.32,1,95);for(let n of[-1,1])c(t,5594725,4.95*e+n*.73,-.69,-66,.12,.2,175),c(t,r,4.95*e+n*.73,-.58,-66,.075,.025,175);for(let n=-21;n<130;n++)c(t,4668727,e*5,-.85,-n*.63,2.47,.13,.19)}for(let e of[-1,1]){m(t,`Fascia`,e*4.93,3.8,.92,Math.PI,1.328),m(t,`Office`,e*5.68,4,15.55),m(t,`Pier`,e*2.768,5.524,20.85);for(let n of[12.91,13.8])m(t,`Vend`,6.365*e,4,n,-e*P)}for(let e=-3;e<=3;e++)m(t,`Fare`,e*1.41,4,15.55);fe(t),Je(t),Le(t,-6.8,!0),Le(t,-27.12,!1),ze(t),He(t),Qe(t);function h(e,n,i){for(let r of[-1,1])c(t,6582653,r*1.38,(e+5.8)/2,n,.04,5.8-e,.04);c(t,r,0,e+.412,n,3.77,.048,.21),c(t,o,0,e,n,3.72,.85,.17);for(let r of[-1,1])p(t,i,0,e+.07,n+.09*r,3.65,.65,r===1?0:Math.PI),c(t,ne,0,e-.318,n+r*.09,3.65,.105,.02)}for(let[e,n]of[[-1.87,-12.25],[1.89,-20.1],[0,-42]])Be(t,e,n),p(t,z,e,.025,n,1.8,4.5,0,-P),l(e,.52,n,.72,1.06,2.53);for(let e of[-1,1])c(t,D,e*.99,5.17,-18,.041,1.36,.041);c(t,395529,0,4.57,-18,2.86,.51,.178),p(t,X,0,4.57,-17.905,2.74,.433),h(3.43,-18,Q),h(5.38,2,Z),p(t,Q,0,5.45,2.103,3.65,.65),p(t,Q,0,6.89,21.074,2.56,.373,Math.PI),c(t,464421,0,2,-81,14,9,1),c(t,2238003,0,1,13.61,6.6,5,.3);for(let e of[-1,1]){let n=73.6;c(t,1382686,e*3.4,1.2,n,.2,4.8,120),c(t,1382686,e*6.75,1.2,n,.2,4.8,120),c(t,1053463,e*5.05,3.62,n,3.5,.16,120),c(t,1844785,4.99*e,-1.05,77.6,3.4,.4,112);for(let n of[-1,1])c(t,5594725,4.95*e+n*.73,-.69,77.6,.12,.2,112),c(t,r,4.95*e+n*.73,-.58,77.6,.075,.025,112);for(let n=19.6;n<133.6;n+=9)c(t,ce,e*6.6,2.5,n,.05,.07,1.4)}// Original ornaments and occupancy, separated from all collision structures.
for(const side of [-1,1]){
  for(const pos of [-3.4,-10.2,-17,-23.8]){
    const face=side*6.456;
    c(t,0x322e2c,face,2.941,pos,.117,.021,1.85);
    for(const end of [-.73,.73])c(t,0x67635d,face-side*.031,2.891,pos+end,.025,.046,.041);
    const z=pos+.94;
    c(t,0x566062,side*6.39,2.263,z,.034,.325,.061);
    c(t,0x687470,side*6.38,2.435,z,.054,.059,.106);
    c(t,0x4b5556,side*6.385,2.119,z,.040,.071,.208);
  }
}
// Distinct color/readable silhouettes near the closest seating, deliberately
// tucked out of the walkway. They are set dressing, never hit or pick-up targets.
c(t,0xc6a772,-1.91,.428,-12.31,.257,.018,.223).rotation.y=-.28;
c(t,0xe5dac1,-1.875,.441,-12.34,.232,.009,.137).rotation.y=.125;
c(t,0x5b625d,-1.944,.447,-12.33,.134,.006,.028).rotation.y=.125;
c(t,0x7c6741,1.939,.432,-20.01,.238,.018,.186).rotation.y=.36;
for(const [xx,zz,k] of [[-2.11,-3.54,0],[1.48,-8.35,1],[-1.45,-13.54,2]]){
  const w=.115+k*.018;
  c(t,0x9c8e72,xx,.016,zz,w,.007,.166).rotation.y=.42+k*.65;
  c(t,0xbfb196,xx+.011,.022,zz,w*.78,.005,.118).rotation.y=.42+k*.65;
}
let g=Oe*2+.04;for(let e=0;e<24;e++){let n=(e+1)/6,r=e/3+1/6;c(t,me,0,n-.096,r,g,.19,.34),p(t,$,0,n+.001,r,g-.02,.33,0,-P),p(t,$,0,n-.084,r-.171,g,.17,Math.PI),m(t,`Lip`,0,n,r,0,g/4.394)}for(let e of[-1,1])c(t,5793137,e*k,1.62,4.07,1.16,.39,9.011).rotation.x=-.464,c(t,1909545,e*k,1.86,4.07,1.02,.05,9.011).rotation.x=-.464,c(t,D,e*1.94,2.036,4,.2,.14,8.944).rotation.x=-.463648,c(t,2240316,e*4.905,3.78,4.5,3.43,.44,7),p(t,F,e*4.905,4.002,4.5,3.43,7,0,-P);c(t,5331810,0,3.77,15,13.3,.44,14);for(let e=0;e<2;e++)for(let n of[-1,1])p(t,F,n*3.33,4,11.4+6.8*e,6.65,6.8,0,-P),p(t,q,n*6.64,5.4,10.57+7.54*e,7.54,5,-n*P);c(t,9015188,0,7.35,3.4,13.4,.3,6.8),c(t,9870495,0,6.6,-.02,13.3,1.2,.15);for(let e of[-1,1])c(t,8686485,6.65*e,6.66,3.4,.18,1.07,6.8),c(t,4475989,5*e,1.6,12.9,3.3,4.5,1.4);c(t,ye,0,7.35,14.25,13.4,.3,15.5);for(let e=0;e<13;e++)m(t,`Canopy`,0,0,.84+1.68*e);m(t,`Bridge`,0,0,15.55);let x=f(128,128,e=>{e.lineWidth=14,e.strokeStyle=`#66ffd1`,e.beginPath(),e.moveTo(18,49),e.lineTo(64,90),e.lineTo(110,49),e.stroke()}),ee=new L({map:x,transparent:!0,depthWrite:!1});for(let e=0;e<6;e++)for(let n of[-1,1])p(t,ee,(e-2.5)*1.41,6.047,15.55+n*.247,.258,.258,n===1?0:Math.PI);c(t,9998986,0,5.47,21.45,13.5,3,.3);for(let e=-3;e<=3;e++)l(e*1.41,4.6,15.55,.43,1.2,1.51);for(let e of[-1,1]){p(t,e===1?_t:Z,0,6.388,15.55+e*.202,3.59,.327,e===1?0:Math.PI);let n=b(e===1?`Exit  •  Kedzie Ave`:`Blue Line   /   Trains`,`#0b1c28`,`#f8feff`,620,86);p(t,n,3.47*e,6.384,15.344,1.84,.256,Math.PI)}for(let e of[-1,1])l(e*5.68,5,15.55,1.72,2.7,2.4),l(6.35*e,5.02,13.36,.49,2.05,1.76),u(5.68*e,4,12,`pane`),u(1.88*e,4,11.1,`wood`),u(e*2.47,0,-17,`bin`);l(-2.13,1.5,-11.18,.33,3,.25),l(2.15,1.5,-19.04,.33,3,.25),u(-2.55,0,-5,`ad`),u(2.35,0,-13,`ad`),u(-1.6,0,-22,`wood`),u(-2.75,0,-7.4,`bin`);for(let e of[-1,1]){p(t,b(`Customer Assistance`,`#0b1f30`,`#ffffff`,560,91),e*5.68,6.477,14.307,1.38,.217,Math.PI),c(t,0xbb1c15,6.48*e,5.26,17.2,.21,1.4,.61);for(let n=0;n<5;n++)c(t,0xd9180b,e*4.18,4.014,10.44+n*.519,.174,.015,.38);y(t,e*4.19,6.19,19.92,6.7,4.6,0xccedff,.17)}let C=b(`PLATFORM CLOSED`,`#271815`,`#ffd886`,512,72);for(let e=-3;e<=3;e++)c(t,0xfad372,e*1.03,.63,-36.34,.06,1.25,.06),c(t,o,e*1.03,.05,-36.34,.38,.12,.38);for(let e=-15;e<15;e++)c(t,e%2?o:0xffbf51,e*.214,.98,-36.34,.218,.12,.044);p(t,C,0,1.31,-36.29,2.1,.31);let w=707;function E(){return w=w*16807%0x7fffffff,w/0x7fffffff}for(let e=0;e<21;e++){let n=-E()*30,r=(E()-.5)*6;c(t,e%4?4275001:0xeee1ba,r,.014,n,.03+E()*.12,.01,.024+E()*.12).rotation.y=E()*5}for(let e=-3;e<=3;e++)p(t,z,e*1.41,4.025,15.55,1.86,3.57,0,-P);for(let e of[-1,1]){for(let n=0;n<4;n++)c(t,4543842,5.67*e+(n%2?1:-1)*.795,5.96,15.55+(n<2?1:-1)*1.18,.075,1.62,.075);c(t,1912122,4.82*e,5.2,12,.09,2.4,.12),c(t,1912122,5.66*e,6.37,12,1.75,.12,.12)}p(t,q,0,5.62,21.285,13.29,4.9,Math.PI);for(let e=0;e<2;e++){let n=(e?1:-1)*4.2;c(t,o,n,5.45,20.94,2.56,2.9,.21),p(t,ft,n,5.51,20.82,2.42,2.64,Math.PI);for(let e=0;e<7;e++)c(t,pt,n,4+e*.118,18.79+e*.295,2.39,.17,.308),c(t,T,n,4.083+e*.118,18.66+e*.295,2.32,.015,.045);m(t,`Return`,n,4,19.84),l(n,5,19.95,2.69,2.48,2.55),p(t,Z,n,6.62,20.73,2.33,.39,Math.PI),y(t,n,6.37,20.26,4.1,3.3,0xfce9c3,.2)}for(let e of W){let t=p(e.group,z,0,.021,0,2.35,1.35,0,-P);t.renderOrder=-1}Ee(t),a(t),st=De(e),et(t,[ht,qe,ce],[ut,Ye,...Y,...I,J]),a(signMounts),t.add(signMounts);return installPrairie583(e,t,mural)}function yt(e){let t=new h(1,1,{depthBuffer:!1}),n=new w(1,1,i),r=`varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,a={depth:{value:n},projection:{value:new O},pixel:{value:new O}},o=new V(new C({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:r,fragmentShader:`
  varying vec2 p;
  uniform sampler2D depth;
  uniform vec2 projection,pixel;
  vec3 pos(vec2 t){
   float z=.04/(1.-texture2D(depth,t).r*(1.-.04/165.));
   return vec3((2.*t-1.)*projection,-1.)*z;
  }
  void main(){
   vec3 a=pos(p);
   if(a.z< -29.){gl_FragColor=vec4(1.);return;}
   vec3 dx=pos(p+vec2(pixel.x,0.))-a,dx2=a-pos(p-vec2(pixel.x,0.));
   vec3 dy=pos(p+vec2(0.,pixel.y))-a,dy2=a-pos(p-vec2(0.,pixel.y));
   vec3 n=normalize(cross(abs(dx.z)<abs(dx2.z)?dx:dx2,abs(dy.z)<abs(dy2.z)?dy:dy2));
   vec2 point=floor(gl_FragCoord.xy); vec3 noiseValue=fract(vec3(point.xyx)*0.1031); noiseValue+=dot(noiseValue,noiseValue.yzx+33.33); float angle=6.2831853*fract((noiseValue.x+noiseValue.y)*noiseValue.z);
   vec2 dir=vec2(cos(angle),sin(angle));
   float oc=0.;
   for(int j=0;j<12;j++){
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
     float d=(float(j)+.9)/12.;
     vec3 delta=pos(p+dir*max(vec2(.0012),.215*d*d/(-a.z*projection)))-a;
     float dist=max(.001,length(delta));
     oc+=max(0.,dot(n,delta)/dist-.064)*(1.-smoothstep(.04,.54,dist));
   }
   float light=clamp(1.-oc*.118,.42,1.);
   gl_FragColor=vec4(light,light,light,1.);
  }`})),s={value:new O},c=new V(new C({uniforms:{mask:{value:t.texture},stepSize:s},transparent:!0,premultipliedAlpha:!0,blending:4,depthTest:!1,depthWrite:!1,vertexShader:r,fragmentShader:`varying vec2 p;uniform sampler2D mask;uniform vec2 stepSize;
   void main(){
    vec2 a=stepSize*.72,b=vec2(a.x,-a.y);
    float ao=.25*(texture2D(mask,p+a).r+texture2D(mask,p-a).r+texture2D(mask,p+b).r+texture2D(mask,p-b).r);
    gl_FragColor=vec4(vec3(ao),1.);
   }`}));return e.depthTexture=n,(n,r)=>{let{width:i,height:l}=e;l<670||(t.setSize(Math.ceil(i*.5),Math.ceil(l*.5)),s.value.set(1/t.width,1/t.height),a.pixel.value.set(1/i,1/l),a.projection.value.set(1/r.projectionMatrix.elements[0],1/r.projectionMatrix.elements[5]),n.setRenderTarget(t),o.render(n),n.setRenderTarget(e),c.render(n))}}function bt(e,t){let n=new h(1,1,{depthBuffer:!0,stencilBuffer:!1});n.texture.colorSpace=R;let r=yt(n),i=new h(1,1,{type:je,depthBuffer:!1});i.texture.minFilter=i.texture.magFilter=Ce;let a=new O(.04,165),o=new V(new C({uniforms:{depth:{value:n.depthTexture},clip:{value:a}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D depth;uniform vec2 clip;varying vec2 p;
      void main(){
        float z=texture2D(depth,p).x*2.-1.;
        gl_FragColor=vec4(2.*clip.x*clip.y/(clip.y+clip.x-z*(clip.y-clip.x)),0.,0.,1.);
      }`})),s=new O,c=new h(1,1,{depthBuffer:!1}),l=new h(1,1,{depthBuffer:!1}),u=new C({uniforms:{source:{value:n.texture},stride:{value:new O},extract:{value:!0}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D source;uniform vec2 stride;uniform bool extract;varying vec2 p;
    vec3 tap(float x){
      vec3 c=texture2D(source,p+stride*x).rgb;
      return extract?c*smoothstep(.57,.99,max(c.r,max(c.g,c.b))):c;
    }
    void main(){
      vec3 c=.23*tap(0.)+.22*(tap(-1.25)+tap(1.25))+.12*(tap(-3.)+tap(3.))+.045*(tap(-5.)+tap(5.));
      gl_FragColor=vec4(c,1.);
    }`}),d=new V(u),f=new C({depthWrite:!1,depthTest:!1,uniforms:{image:{value:n.texture},bloom:{value:l.texture},optical:{value:!1},pixel:{value:s},aa:{value:!0},finishTier:{value:!1},depth:{value:i.texture},front:{value:n.depthTexture},ink:{value:.5}},vertexShader:`varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;uniform sampler2D image,bloom,depth,front;uniform bool optical;uniform vec2 pixel;uniform bool aa,finishTier;uniform float ink;
   float eye(vec2 uv){return texture2D(depth,uv).x;}
   // Stylised ink on depth breaks, shared with the daylight pipeline.
   float edges(vec2 uv){
     float d=eye(uv);
     float a=eye(uv+vec2(pixel.x,0.)),b=eye(uv-vec2(pixel.x,0.));
     float c=eye(uv+vec2(0.,pixel.y)),e=eye(uv-vec2(0.,pixel.y));
     float j=max(abs(a+b-2.*d),abs(c+e-2.*d))/d;
     return smoothstep(.04,.16,j)*(1.-smoothstep(25.,120.,d));
   }
   float luma(vec3 rgb){return dot(rgb,vec3(.299,.587,.114));}
   vec3 readColor(vec2 uv){return sqrt(max(texture2D(image,uv).rgb,vec3(0.)));}
   void main(){
    vec3 c=readColor(coord);
    vec3 raw=c;
    vec3 nw=readColor(coord-pixel),ne=readColor(coord+pixel*vec2(1.,-1.));
    vec3 sw=readColor(coord+pixel*vec2(-1.,1.)),se=readColor(coord+pixel);
    float a=luma(nw),b=luma(ne),d=luma(sw),e=luma(se),m=luma(c);
    float lo=min(m,min(min(a,b),min(d,e))),hi=max(m,max(max(a,b),max(d,e)));
    if(aa && hi-lo>max(.066,hi*.14)){
      vec2 dir=vec2(d+e-a-b,a+d-b-e);
      dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.036*(a+b+d+e)+.009),vec2(-5.),vec2(5.))*pixel;
      vec3 nearTap=(readColor(coord-dir*.167)+readColor(coord+dir*.167))*.5;
      vec3 wideTap=.5*nearTap+.25*(readColor(coord-dir*.5)+readColor(coord+dir*.5));
      c=mix(c,(luma(wideTap)<lo||luma(wideTap)>hi)?nearTap:wideTap,.88);
    }
    vec3 glow=max(vec3(0.),(nw+ne+sw+se)*.25-.74);
    c=c*1.069-.023+glow*.108;
    if(optical)c+=texture2D(bloom,coord).rgb*(1.-c)*.42;
    float light=smoothstep(.09,.87,luma(c));
    // Split tone shared with the daylight grade: cool teal in the tunnel
    // shadows, warm cream on the lit tile, a little more colour overall.
    c+=mix(vec3(-.006,.01,.024),vec3(.03,.022,.006),light);
    c=mix(vec3(luma(c)),c,1.06);
    if(finishTier){
      // Natural bright practicals, a slight lower-mid lift and no sharpened
      // dark outline near rail silhouettes. Re-use existing AA samples.
      float lumaNow=luma(c);
      float mids=smoothstep(.06,.33,lumaNow)*(1.-smoothstep(.46,.78,lumaNow));
      c+=vec3(.013,.014,.015)*mids;
      c=mix(c,vec3(luma(c)),.15*smoothstep(.63,1.,lumaNow));
      vec3 avg=(nw+ne+sw+se)*.25;
      c+=clamp((raw-avg)*.13,vec3(-.012),vec3(.012))*(1.-smoothstep(.025,.12,hi-lo));
    }
    c=mix(c,c*c*(3.-2.*c),.18);
    vec2 gate=coord*(1.-coord);
    c*=mix(.87,1.02,smoothstep(.0,.047,gate.x*gate.y));
    c+=vec3(.009,.005,.002)*smoothstep(.45,.85,luma(c));
    c=mix(c,c*vec3(.24,.21,.2),edges(coord)*ink*(1.-step(texture2D(front,coord).x,.99999)));
    gl_FragColor=vec4(clamp(c,0.,1.),1.);
   }`}),p=new V(f),m=new be,g=[];for(let e=0;e<650;e++)g.push((Math.random()-.5)*9,Math.random()*5.4,-Math.random()*34+1);m.setAttribute(`position`,new ue(g,3));let _=new ke(m,new ae({size:.011,color:0xfff9d3,transparent:!0,opacity:.43,depthWrite:!1,blending:2}));return t.add(_),{begin(t,r){_.position.set(Math.sin(t*.27)*.45,.21*Math.sin(t*.53),Math.cos(t*.32)*.47);let{width:a,height:o}=e.domElement;n.setSize(a,o),i.setSize(a,o),f.uniforms.optical.value=o>=480,o>=480&&(c.setSize(Math.ceil(a/5),Math.ceil(o/5)),l.setSize(c.width,c.height)),s.set(1/a,1/o),f.uniforms.aa.value=r,f.uniforms.finishTier.value=!!r&&o>=720,e.setRenderTarget(n),e.clear()},shade(t){a.set(t.near,t.far),e.setRenderTarget(i),o.render(e),e.setRenderTarget(n),r(e,t)},compositeCalls(){return(f.uniforms.optical.value?3:1)+1},finish(){if(f.uniforms.optical.value){let t=u.uniforms;t.source.value=n.texture,t.stride.value.set(1/c.width,0),t.extract.value=!0,e.setRenderTarget(c),d.render(e),t.source.value=c.texture,t.stride.value.set(0,1/c.height),t.extract.value=!1,e.setRenderTarget(l),d.render(e)}e.setRenderTarget(null),e.clear(),p.render(e)}}}function xt(e){let t=[],n=new u,r=new xe,i=new xe,a=new d,o=new d,c=new d;return e.traverse(e=>{if(!(e instanceof pe)||e instanceof E||!e.frustumCulled)return;let l=e.geometry,u=l.index,d=l.attributes.position;if(!u||u.count<8500||l.groups.length>1||l.attributes.uv1||(l.computeBoundingBox(),l.boundingBox.getSize(a).length()<6))return;let f=new Map;for(let e=0;e<u.count;e+=3){a.fromBufferAttribute(d,u.getX(e)),o.fromBufferAttribute(d,u.getX(e+1)),c.fromBufferAttribute(d,u.getX(e+2));let t=Math.floor((a.x+o.x+c.x)/6)+256*Math.floor((a.y+o.y+c.y)/6)+65536*Math.floor((a.z+o.z+c.z)/8),n=f.get(t);n||(n={box:new N,idx:[],active:!0},f.set(t,n)),n.box.expandByPoint(a).expandByPoint(o).expandByPoint(c),n.idx.push(u.getX(e),u.getX(e+1),u.getX(e+2))}let p=[...f.values()];u.setUsage(s),t.push(t=>{t&&(e.updateWorldMatrix(!0,!1),n.setFromProjectionMatrix(r.multiplyMatrices(i,e.matrixWorld)));let a=!1;for(let e of p){let r=!t||n.intersectsBox(e.box);e.active!==r&&(a=!0),e.active=r}if(!a)return;let o=0;for(let e of p)e.active&&(u.array.set(e.idx,o),o+=e.idx.length);l.setDrawRange(0,o),u.needsUpdate=!0})}),(e,n)=>{e.updateMatrixWorld(),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);for(let e of t)e(n<=600)}}var St=(e,t)=>e>3.19&&t>.9&&t<8.2;function Ct(t,n){t.background=new ge(464421),t.fog=new ee(5132890,.0207),Me(t);const prairieFinishReady=vt(t);attachStationFinish(t,"logan");let r=bt(n,t),i=()=>{},a={x:0,y:4,z:15.55},o=(e,t,n,r)=>r.set(e,t,n);return{id:`logan`,name:`Logan Square`,title:`LOGAN<br>SQUARE`,tagline:`ZOMBIE SURVIVAL`,objective:`Hold the stairs. Protect the survivors<br>behind the turnstiles.`,unit:`CTA BODY 4 X26103107`,footer:`LOGAN SQUARE · V7`,walls:at,props:W,gate:a,train:{x:4.95,y:0,stop:-4.3,title:-6.16,approach:70.7},survivors:[-1,0,1].map(e=>[e*1.85,4,17.93+Math.abs(e)*.29]),extras:[[1.29,0,-3.36],[2.21,0,-7.5],[-.23,0,-9.4],[.53,0,-14]],start:{at:[0,1.35,2.7],yaw:-.15,pitch:-.18},benchmark:{at:[0,1.55,3.1],yaw:0,pitch:-.155},floor:(e,t)=>St(Math.abs(e),t)?4:ot(t),outside(e,t,n){if(t<-36||t>21)return!0;let r=Math.abs(e);return t>=8?r>6.2:t<-.35?r>3.15:r<1.58||Math.abs(r-2.55)<.33?!1:!(n>3.6&&r>3.41&&r<6.3&&t>1.25)},ceiling(e,t){return Math.abs(e)<2.08&&(Math.abs(t+12)<.25||Math.abs(t+23)<.25)?1.21:t<0?3.78:t<6?5.12:5.31},slope:(e,t)=>t>0&&t<8&&Math.abs(e)<3.19?.5:0,belt:(e,t,n)=>ie(e,n,t),spawn(e,t,n){return n.set(4.83,0,t+ve[e%4]),-Math.PI/2},steer(e,t,n,r,i,s){return e.x>3.15&&e.z<0?o(2.9,0,e.z,s):r?s.copy(i):e.z<-3?o(t.lane,0,e.z+.42,s):e.z<8.25?o(t.lane,0,8.5,s):e.z<a.z-1.85?o(n,0,a.z-1.65,s):e.z<a.z+1.1?o(n,0,a.z+1.37,s):s.copy(i)},handLight(t,n,r,i,a){let o=.5+.5*Math.cos((r+3.4)*.924),s=e.smoothstep(r,9,19),c=.72+.54*o+.46*s;i.set(c,c+.09,c+.18),a.set(-.08*t,-.27*Math.sin(r))},titleCamera(e,t){e.position.set(1.04,1.27,.47),e.rotation.set(.073,-.119+Math.sin(t*.24)*.012,0,`YXZ`),e.fov=58},pipeline:r,ready:Promise.all([_e(n),loganAddFurnishings(t,W),prairieFinishReady]),attach(){i=xt(t)},frame(e){gt(e.time,e.phase,e.round),Se(e.trainZ,e.time),i(e.cam,e.height),oe(n,t,e.cam,e.time,e.height>600&&e.scale>=.88,e.prepareMirror)}}}export{Ct as create};
// A cosmetic refresh only. The underlying station radiance chart is kept
// byte-for-byte; clamp its brightest bounce with a soft shoulder, not hard clipping.
function concourseFloorFinish583(mat){
  const inner=mat.onBeforeCompile,key=mat.customProgramCacheKey;
  mat.name="Logan | softened concourse terrazzo";
  mat.onBeforeCompile=function(shader,renderer){
    inner.call(this,shader,renderer);
    shader.vertexShader="varying vec3 loganFloorPos583;\n"+shader.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\nloganFloorPos583=(modelMatrix * vec4(transformed,1.)).xyz;"
    );
    shader.fragmentShader="varying vec3 loganFloorPos583;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
      float level583=smoothstep(3.10,4.01,loganFloorPos583.y);
      vec3 oldLuma583=vec3(.2126,.7152,.0722);
      float original583=dot(max(outgoingLight,vec3(0.)),oldLuma583);
      // An exposure shoulder reveals the stone instead of making hot pools white.
      float excess583=max(original583-.26,0.);
      float soft583=original583-excess583+excess583/(1.+1.78*excess583);
      outgoingLight *= mix(1.,min(1.,soft583/max(.004,original583)),.93*level583);
      float dark583=(1.-smoothstep(.048,.255,original583))*level583;
      outgoingLight += vec3(.023,.029,.032)*dark583;
      vec2 vp583=loganFloorPos583.xz*vec2(.588235,.588235);
      vec2 near583=min(fract(vp583),1.-fract(vp583));
      float joint583=1.-smoothstep(.004,.018+max(fwidth(vp583.x),fwidth(vp583.y)),min(near583.x,near583.y));
      float slab583=fract(sin(dot(floor(vp583),vec2(78.233,13.789)))*14317.329);
      vec3 tone583=mix(vec3(.98,.979,.969),vec3(1.064,1.035,.994),slab583);
      outgoingLight=mix(outgoingLight,outgoingLight*tone583*(1.-.099*joint583),level583);
      #include <opaque_fragment>
    `);
  };
  mat.customProgramCacheKey=function(){return key.call(this)+":logan-terrazzo-583";};
  mat.needsUpdate=true;
}
function concourseWallFinish583(mat){
  const inner=mat.onBeforeCompile,key=mat.customProgramCacheKey;
  mat.name="Logan | glazed ivory with blue ceramic stringcourse";
  mat.onBeforeCompile=function(shader,renderer){
    inner.call(this,shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
      // Palette band on the old decorative concourse planes, not a model
      // of a real station or a new marker/entrance. Preserve current brick relief.
      float upper583=smoothstep(3.9,4.22,pointOnSurface.y)*smoothstep(8.2,10.6,pointOnSurface.z);
      float band583=smoothstep(4.39,4.44,pointOnSurface.y)*(1.-smoothstep(4.805,4.85,pointOnSurface.y));
      float rule583=smoothstep(4.85,4.864,pointOnSurface.y)*(1.-smoothstep(4.897,4.910,pointOnSurface.y));
      float blue583=band583*upper583;
      outgoingLight=mix(outgoingLight,max(vec3(.015,.037,.046),outgoingLight*vec3(.43,.743,.86)),blue583*.90);
      outgoingLight+=vec3(.063,.050,.033)*rule583*upper583;
      float gloss583=smoothstep(.02,.78,eyeRay.y)*(.016+.033*max(.0,reflected.y));
      outgoingLight+=vec3(.87,.93,.94)*gloss583*upper583*(1.-blue583*.77);
      #include <opaque_fragment>
    `);
  };
  mat.customProgramCacheKey=function(){return key.call(this)+":logan-concourse-glaze-583";};
  mat.needsUpdate=true;
}
function installPrairie583(root,panelHost,oldMap){
  return new LoganFurnishingLoader().loadAsync(new URL('./Prairie_Light_Mosaic-8e2b7fc30a86.glb',import.meta.url).href).then(({scene:body})=>{
    const face=body.getObjectByName("Prairie_Light_glazed_face");
    if(!face?.isMesh||!face.material?.map)return;
    const bb=new N().setFromObject(body),sz=bb.getSize(new d());
    if(![sz.x,sz.y,sz.z].every(x=>Number.isFinite(x)&&x>.002)||sz.x>2.88||sz.y>1.00||sz.z>.12)return;
    body.name="Logan | Prairie Light Cycles ceramic mural";
    body.position.set(6.587,3.57,-4.33);body.rotation.y=-Math.PI/2;
    body.traverse(mesh=>{
      if(!mesh.isMesh)return;
      mesh.castShadow=false;mesh.receiveShadow=false;mesh.raycast=()=>{};
      const a=mesh.material,map=a?.map;
      mesh.material=new L({map:map||null,color:map?0xf0eee4:0x765d41,side:a?.side??0});
      if(map){
        const m=mesh.material;
        m.onBeforeCompile=function(shader){
          shader.vertexShader="varying vec3 muralLightPoint583;\n"+shader.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nmuralLightPoint583=(modelMatrix*vec4(transformed,1.)).xyz;");
          shader.fragmentShader="varying vec3 muralLightPoint583;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
            vec3 eye583=normalize(cameraPosition-muralLightPoint583);
            float v583Sheen=pow(1.-clamp(abs(eye583.x),0.,1.),3.37);
            float v583Tint=smoothstep(.13,.82,vMapUv.y+.16*vMapUv.x);
            outgoingLight+=vec3(.057,.064,.052)*v583Sheen*v583Tint;
            #include <opaque_fragment>
          `);
        };
        m.customProgramCacheKey=()=>"prairie-ceramic-glaze-583";
      }
    });
    panelHost.traverse(mesh=>{if(mesh.isMesh&&mesh.material?.map===oldMap){mesh.visible=false;mesh.name="Logan | flat prairie fallback";}});
    root.add(body);
  }).catch(error=>console.warn("Optional Prairie Light art unavailable",error));
}
