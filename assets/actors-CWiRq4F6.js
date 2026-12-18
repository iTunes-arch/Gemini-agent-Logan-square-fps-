import{$ as e,$t as t,Bt as n,Dt as r,Et as i,F as a,Ft as o,Gr as s,H as c,Ht as l,I as u,K as d,Mr as f,S as p,Sr as m,Tr as h,Ut as g,X as _,Z as v,at as y,et as b,j as x,nn as S,on as C,ot as w,pt as T,tn as E,ut as D,yt as O,z as k}from"./train-BwcV6xoY.js";var A=new s;function j(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;A.copy(t),A[r]=0,A.normalize();let l=.5*o/(o+s),u=1-A.angleTo(e)/c;return Math.sign(A[n])===1?u*l:s/(o+s)+l+l*(1-u)}var M=class e extends y{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new s,l=new s,u=new s(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new s,g=.5/a;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(c.fromArray(d,r),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[r+0]=u.x*Math.sign(c.x)+l.x*i,d[r+1]=u.y*Math.sign(c.y)+l.y*i,d[r+2]=u.z*Math.sign(c.z)+l.z*i,f[r+0]=l.x,f[r+1]=l.y,f[r+2]=l.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=j(h,l,`z`,`y`,i,n),p[a+1]=1-j(h,l,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-j(h,l,`z`,`y`,i,n),p[a+1]=1-j(h,l,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-j(h,l,`x`,`z`,i,e),p[a+1]=j(h,l,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-j(h,l,`x`,`z`,i,e),p[a+1]=1-j(h,l,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-j(h,l,`x`,`y`,i,e),p[a+1]=1-j(h,l,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=j(h,l,`x`,`y`,i,e),p[a+1]=1-j(h,l,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function N(e=!1,t=!1,n=!1){return new m({transparent:e,forceSinglePass:!0,depthWrite:!e,side:2,defines:{GLAZING:+!!e,ARM:+!!t,CAB:+!!n},vertexShader:`
   varying vec3 pos,n;
   varying vec4 ink;
   #if ARM
    attribute vec3 color;
   #else
    attribute vec4 coat;
   #endif
   void main(){
    mat4 world=modelMatrix;
    #if ARM
      world=world*instanceMatrix;
      ink=vec4(color,.92);
    #else
      ink=coat;
    #endif
    vec4 p=world*vec4(position,1.);
    pos=p.xyz;n=mat3(world)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   varying vec3 pos,n;
   varying vec4 ink;
   float soft(float x){return 1./(1.+x*x);}
   void main(){
    vec3 dir=normalize(pos-cameraPosition);
    vec3 N=normalize(n);
    if(dot(dir,N)>0.)N=-N;
    vec3 r=reflect(dir,N);
    float upper=step(.01,pos.z);
    float ceiling=mix(5.75,7.14,upper);
    vec3 top=pos+r*((ceiling-pos.y)/max(.04,r.y));
    vec3 wall=pos+r*((sign(r.x)*6.6-pos.x)/(sign(r.x)*max(abs(r.x),.02)+.00001));
    float grid=.84+.16*cos(top.z*5.54);
    float roof=smoothstep(.015,.28,r.y)*(1.-smoothstep(1.72,3.1+upper*2.,abs(top.x)))*grid;
    float lamp=soft((wall.y-2.83-upper*2.9)*3.)*soft((mod(wall.z,6.8)-3.4)*.92);
    float rim=pow(1.-clamp(-dot(dir,N),0.,1.),4.);
    float base=mix(.52,.98,smoothstep(-.8,.9,N.y));
    float bay=soft((mod(pos.z,6.8)-3.4)*.52);
    float ao=mix(.52,1.,smoothstep(-.08,.66,pos.y-4.*step(7.95,pos.z)));
    float glint=.22*soft((r.y-.23)*8.)+.11*soft((r.y+.51)*6.);
    float brush=fract(sin(dot(floor(pos*vec3(64.,1240.,64.)),vec3(12.9898,78.233,34.017)))*4358.545);
    vec3 sky=vec3(1.,.915,.76)*(roof*1.17+lamp*1.29)+vec3(.83,.91,1.)*(glint+rim*.42);
    vec3 c=ink.rgb*(base*(.73+bay*.28)+.045)*(1.06-.12*brush);
    c+=sky*ink.a*(.32+ink.r*.65);
    c+=vec3(.0,.065,.128)*soft((pos.y-.28)*4.)*ink.a*step(3.4,abs(pos.x));
    c*=1.-.24*soft((pos.y-4.18)*6.)*step(13.,pos.z);
    c*=ao*(1.-.47*smoothstep(24.,41.,-pos.z));
    #if CAB
      // Broad rolls in the pressed sheet and soft dirt at frame seams.
      float x=abs(pos.x-4.95);
      float y=pos.y;
      float roll=.81+.084*cos(x*16.+r.x*2.)+.075*sin(y*4.+r.y);
      float gaskets=max(abs(x-.828)-.365,abs(y-1.879)-.698);
      float seal=soft(gaskets*19.)+.8*soft((x-.397)*23.);
      float socket=soft((length(vec2(abs(x-.828)-.155,y-.716))-.124)*25.);
      float wear=.93+.07*fract(sin(floor(x*92.)*41.633)*739.41);
      float grain=.96+.04*sin(x*670.+sin(y*1.3+x*38.));
      float fall=1.-.21*soft((y-.19)*3.);
      float weight=step(.16,ink.r)*step(ink.r,.64);
      c*=mix(1.,roll*wear*grain*fall*(1.-.32*seal)*(1.-.3*socket),weight);
      c+=weight*vec3(.26,.217,.168)*soft((y-2.88+r.y*.63)*5.3);
    #endif
    float alpha=1.;
    #if GLAZING
      alpha=clamp(.135+rim*.49+roof*.33+lamp*.27,.12,.73);
    #endif
    float dist=length(pos-cameraPosition);
    gl_FragColor=vec4(mix(vec3(.076,.084,.104),c,exp(-.00043*dist*dist)),alpha);
    #include <colorspace_fragment>
   }`})}var P=class{glass;parts=[];constructor(e=!1){this.glass=e}add(e,t,n,r,i,a){e.deleteAttribute(`uv`);let o=e.index?e:b(e);o.translate(r,i,a);let s=new T(t),c=new w(new Float32Array(4*o.getAttribute(`position`).count),4);for(let e=0;e<c.count;e++)c.setXYZW(e,s.r,s.g,s.b,n);return o.setAttribute(`coat`,c),this.parts.push(o),o}round(e,t,n,r,i,a,o,s,c=.8,l=0,u=1){return this.add(new M(i,a,o,u,s).rotateX(l),e,c,t,n,r)}pipe(e,t,n,r=.86,i=t.length*3,a=10){let o=new D(t.map(e=>new s().fromArray(e)));this.add(new f(o,i,n,a),e,r,0,0,0)}disc(e,t,n,r,i,a,o=.8,s=Math.PI/2){this.add(new O(i,i,a,i<.02?8:i<.05?12:24).rotateX(s),e,o,t,n,r)}finish(t,n){let r=e(this.parts),i=new S(r,N(this.glass,!1,n===`cab`));i.userData.castBake=!this.glass,t.add(i),this.parts=[]}},F=new URL(`cast-Dp_9z5qc.glb`,import.meta.url).href,I=new URL(`infected-DyqSZ38w.webp`,import.meta.url).href,L=new URL(`passengers-DG6FmAmu.webp`,import.meta.url).href,R=new URL(`fabric-BwG3DmzA.webp`,import.meta.url).href,z=new URL(`jackets-BXrgSpF6.webp`,import.meta.url).href,B=c(2048,2048,e=>{e.fillStyle=`#77695a`,e.fillRect(0,0,2048,2048),e.fillStyle=`#aaa69d`,e.fillRect(1024,1024,1024,1024);for(let t=1024;t<2048;t+=3)e.fillStyle=`#ffffff33`,e.fillRect(t,1024,1,1024),e.fillStyle=`#11161a27`,e.fillRect(1024,t,1024,1);a(e,74),e.fillStyle=`#fff`,e.fillRect(1900,1900,148,148)}),V=B.image.getContext(`2d`),H=Promise.all([I,L,z,R].map(async(e,t)=>{let n=new Image;n.src=e,await n.decode(),V.drawImage(n,t%2*1024,Math.floor(t/2)*1024,1024,1024),t===3&&(V.fillStyle=`#fff`,V.fillRect(1920,1920,128,128)),B.needsUpdate=!0}));H.then(()=>{V.drawImage(B.image,154,46,135,91,1852,1920,152,110),V.fillStyle=`#fff`,V.fillRect(2005,1920,43,128),B.needsUpdate=!0});var U={slope:(e,t)=>t>0&&t<8?.5:0,offset:(e,t)=>t>10?-.43:.34*Math.sin((t+2)*1.256)},W=new C({map:B,vertexColors:!0,side:2});function G(e){e.vertexShader=`attribute vec4 expression;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
 #include <begin_vertex>
 if(abs(expression.w)>0.5){
   float front=smoothstep(.014,.077,position.z);
   float chin=(1.-smoothstep(.054,.107,position.y))*front;
   transformed.y-=chin*expression.x*.028;
   transformed.z+=chin*expression.x*.007;
   float brow=smoothstep(.17,.19,position.y)*(1.-smoothstep(.193,.224,position.y))*front;
   transformed.y+=brow*expression.y*(.012-.11*abs(position.x));
   float lids=(1.-smoothstep(.012,.038,abs(position.y-.174)))*front;
   transformed.y+=lids*(.174-position.y)*expression.z*.91;
 }
 `)}W.onBeforeCompile=e=>{G(e),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
   float sheen=pow(max(0.,dot(normal,normalize(vec3(.25,.63,.84)))),14.);
   outgoingLight+=vec3(.14,.115,.09)*sheen*min(1.,diffuseColor.g*8.);
   #include <opaque_fragment>
  `),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`
 #include <project_vertex>
 vec4 actorPoint=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 actorPoint=instanceMatrix*actorPoint;
 #endif
 actorPoint=modelMatrix*actorPoint;
 float pool=.5+.5*cos((actorPoint.z+2.)*1.25664);
 float warm=pool*clamp(1.23-abs(actorPoint.x)*.24,0.,1.);
 float rim=1.-abs(dot(normalize(transformedNormal),normalize(mvPosition.xyz)));
 vColor.rgb*=mix(vec3(.85,.95,1.08),vec3(1.65,1.39,1.12),warm);
 vColor.rgb+=vec3(.17,.32,.46)*rim*rim*rim*min(1.,vColor.r*3.);
 float cool=smoothstep(.88,1.8,actorPoint.x)*smoothstep(-16.,-3.,actorPoint.z);
 vColor.rgb+=vec3(.19,.137,.074)*cool*max(0.,transformedNormal.y);
 vColor.rgb*=mix(.52,1.,smoothstep(.0,.48,actorPoint.y-clamp(actorPoint.z*.5,.0,4.)));

 `)};function K(e){e.add(new n(0xfffbf1,9678288,2.18));for(let[t,n,r,a,o]of[[-3,6,4,2.34,0xffe7c8],[4,2,-3,3.02,9885695]]){let s=new i(o,a);s.position.set(t,n,r),e.add(s)}}var q=new Map;(await new v().setMeshoptDecoder(_).loadAsync(F)).scene.traverse(e=>{e instanceof S&&(q.set(e.name,e.geometry),e.material.dispose())});var J=new Map;function Y(e,t,n){let r=`P`+e+t+n+`B`,i=q.get(r),a=q.get(r+`Far`);if(!i||!a)throw Error(`Missing joint `+r);return t===0&&n===1&&(i.userData.face=a.userData.face=!0),J.set(i,a),new S(i,W)}function X(e){let t=p(),n=p(),r=e%4,i=e<4;n.position.y=.889;let a=Y(e,0,1);a.position.set(0,.553,.048),a.scale.set(.966,.952,.98),n.add(Y(e,0,0),a),i&&r===0||d(n,`Wear`+r),t.add(n);for(let n of[-1,1]){let r=p(),i=p(),a=n===-1?2:4;r.add(Y(0,1,0),Y(0,1,1)),r.position.set(n*.108,.886,0),r.children[1].position.set(0,-.405,.014),i.position.set(n*.228,1.342,.017),i.add(Y(e,a,0),Y(e,a,1)),i.children[1].position.y=-.29,t.add(r,i)}u(t,k,0,.028,0,1.64,1.28,0,-x),u(t,k,0,.026,0,.79,1.44,0,-x);let o=[1,1.075,.932,1.037,.92,.887,1.028][e];return t.scale.set(o,[1,.965,1.034,.982,1.01,.949,1.026][e],o),t.userData={style:r,enemy:i},t}var Z=Array.from({length:7},(e,t)=>X(t));function Q(e){return Z[e].clone()}function $(e){let t=e.children[6],{x:n,y:r,z:i}=e.position;t.rotation.y=-e.rotation.y;let a=U.slope(n,i,r),o=a!==0;t.rotation.x=-x-Math.atan(a);let s=U.offset(n,i);t.scale.y=1.21+Math.abs(s)*2,t.position.set(-Math.sin(e.rotation.y)*s,o?.115+s*.5:.022,Math.cos(e.rotation.y)*s),t.visible=Math.abs(e.rotation.x)<.2}function ee(e,n,r=0){let[i,a,o,s,c,l]=e.children,u=i.children[1];$(e);let d=U.slope(e.position.x,e.position.z,e.position.y);l.rotation.y=-e.rotation.y,l.rotation.x=-x-Math.atan(d),l.position.y=d?.118:.032,e.userData.jaw=.31*Math.sin(n*1.56)+r*.95,e.userData.brow=-.8+.34*Math.sin(n*.71),e.userData.squeeze=.24*Math.max(0,Math.cos(n));let f=Math.cos(n),p=Math.sin(n),m=e.userData.style,h=[0,.19,.077,.24][m],g=Math.sin(n*.5+m);i.position.y=.887+.031*Math.sin(2*n)-h*.18*Math.max(0,p),i.position.x=.024*f+h*.16*g,i.rotation.set(.17+h*.51+.057*p+.18*r,.16*f+.06*g,.079*p+h*.34*f),u.rotation.set(-.161-h*.41+.083*f+.032*Math.sin(3*n),-.17*f+.075*Math.sin(.7*n),(m%2?-.13:.129)+.055*p);let _=e.userData.kind??0,v=+(_===1),y=+(_===2);i.rotation.x+=.3*v+.12*y,i.rotation.z*=1+.9*y,i.rotation.y*=1+.6*y-.4*v,u.rotation.x-=.24*v+.08*y;let b=e.userData.stride??1,S=d!==0,C=.884-((S?.112:.054)+r*.054)-(.021+.03*y+.012*v)*Math.cos(2*n)*b-.022*h*p-.04*v-.02*y;i.position.y=C;for(let[e,n]of[a,s].entries()){let r=e?1:-1,i=Math.max(0,p*r),a=(S?.248:.318)*(1-(e?h:0))*b*(1+.28*v-.1*y),o=-r*a*f+(1-b)*r*.141,s=(S?.165:.091)*i*i*b*(1+.7*v+.25*y),c=Math.min(.878,Math.max(.4,C-s-.98*d*o)),l=Math.min(.884,Math.hypot(c,o)),u=.405,m=.48,g=Math.acos(t.clamp((l*l-u*u-m*m)/(2*u*m),-1,1));n.position.y=C,n.rotation.set(-Math.atan2(o,c)-Math.atan2(m*Math.sin(g),u+m*Math.cos(g)),r*.082,r*(.043+.084*(1-b)+.07*y)),n.children[1].rotation.x=g}for(let[e,t]of[o,c].entries()){let a=e?1:-1;t.position.set(a*.226,.442,.001).applyEuler(i.rotation).add(i.position),t.rotation.set([-.88,-.61,-1.04,-.46][m]+(e===m%2?.11:0)-r*.91+a*f*.44+(e===m%2?.181:-.135),-a*.08,a*(.158+.101*p+h*.23)),t.children[1].rotation.x=-.43-.239*Math.sin(n+a)-.17*h,t.children[1].rotation.z=.16*a*Math.cos(n*.75),v?(t.rotation.x=-.35+a*f*.95-r*.9,t.rotation.z=a*.2,t.children[1].rotation.x=-1.35-.2*Math.sin(n)):y&&(t.rotation.x=-.95+a*f*.18-r*1.2,t.rotation.z=a*(.3+.08*p),t.children[1].rotation.x=-.25-.15*Math.sin(n*.5+a))}}function te(e,t){let n=new Map,i=new o,a=new E,s=new h;function c(i,a){let o=n.get(i);if(!o){let s=new g(i,a.material,t.length*2);a.material instanceof C&&i.setAttribute(`expression`,new l(new Float32Array(t.length*8),4).setUsage(r)),s.frustumCulled=!1,s.instanceMatrix.setUsage(r),e.add(s),o={batch:s},n.set(i,o)}return o.batch}let u=t.map(t=>{e.remove(t);let n=[];return t.traverse(e=>{if(!(e instanceof S))return;let t=c(e.geometry,e),r=J.get(e.geometry);n.push({m:e,near:t,far:r?c(r,e):t})}),{root:t,parts:n}});return(e,t=!1)=>{e.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{batch:e}of n.values())e.count=0;for(let{root:n,parts:r}of u){if(!n.visible||(s.center.copy(n.position),s.center.y+=.87,s.radius=2,!i.intersectsSphere(s)))continue;n.updateMatrixWorld();let a=e.position.distanceTo(s.center);for(let{m:e,near:i,far:o}of r){if(!e.visible||(t||a>16)&&e.material instanceof m)continue;let r=!t&&a<(i.geometry.userData.face?5.25:3.85)?i:o,s=r.geometry.getAttribute(`expression`),{jaw:c,brow:l,squeeze:u}=n.userData;s&&s.setXYZW(r.count,c||0,l||0,u||0,r.geometry.userData.face?1:.1),r.setMatrixAt(r.count++,e.matrixWorld)}}for(let{batch:e}of n.values())if(e.visible=e.count>0,e.visible){e.instanceMatrix.needsUpdate=!0;let t=e.geometry.getAttribute(`expression`);t&&(t.needsUpdate=!0)}}}export{H as a,N as c,Q as i,ee as n,U as o,K as r,P as s,te as t};