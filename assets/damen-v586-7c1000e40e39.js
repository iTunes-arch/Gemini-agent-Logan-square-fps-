import {
  Z as CyclesFixtureLoader,
  _n as ExteriorPlane,
  At as ExteriorExtrude,
  Cr as ExteriorShape,
  Bt as e,
  Er as t,
  Et as n,
  Gr as r,
  Gt as i,
  Mr as a,
  Pt as o,
  Rt as s,
  Ut as c,
  Wr as l,
  at as u,
  cn as d,
  dt as f,
  fr as p,
  ht as ee,
  it as te,
  jr as ne,
  nn as m,
  pn as re,
  pt as h,
  r as ie,
  rn as g,
  sn as ae,
  ut as oe,
  vn as se,
  yt as _,
} from "./train-BwcV6xoY.js";
import { c as ce, n as le } from "./elevated-BqdU-H2G.js";
import {
  $ as ue,
  A as de,
  B as fe,
  C as pe,
  D as me,
  E as he,
  F as ge,
  G as _e,
  I as ve,
  J as ye,
  K as be,
  L as v,
  M as xe,
  N as Se,
  O as Ce,
  P as we,
  Q as Te,
  R as Ee,
  S as De,
  T as Oe,
  U as ke,
  V as Ae,
  W as je,
  X as Me,
  Y as Ne,
  Z as Pe,
  _ as Fe,
  a as Ie,
  at as Le,
  b as Re,
  c as ze,
  d as Be,
  et as Ve,
  f as y,
  g as He,
  h as Ue,
  it as We,
  j as b,
  k as Ge,
  l as Ke,
  m as x,
  n as qe,
  nt as Je,
  o as Ye,
  p as S,
  q as Xe,
  r as Ze,
  rt as C,
  s as Qe,
  t as $e,
  tt as et,
  u as tt,
  v as nt,
  w as rt,
  x as it,
  y as at,
  z as ot,
} from "./pbr-v54-finish-3300032771e2.js";
var w = 6.6,
  T = -2,
  st = -7.5,
  E = -9,
  D = -14.3,
  O = { x: 10.705, y: 0, z: 14.5 };
function k(e) {
  return e >= T
    ? w
    : e >= st
      ? w - ((T - e) * 3.3) / 5.5
      : e >= E
        ? 3.3
        : e >= D
          ? 3.3 - ((E - e) * 3.3) / 5.300000000000001
          : 0;
}
var A = (e, t) =>
    e >= -9.5 && e <= -7.300000000000001 && t >= -14.55 && t <= -1.75,
  upperLanding = (x,z) => x >= -9.5 && x <= -6.65 && z >= T && z <= 0.5,
  platform = (x,z) => x >= -7.205 && x <= -3.355 && Math.abs(z) <= 36,
  j = { x0: 3.6, x1: 16.4, z0: 8.2, z1: 23.6 },
  ct = (e, t) => e >= j.x0 && e <= j.x1 && t >= j.z0 && t <= j.z1;
function M(M, N) {
  // Calibrated midday/overcast lighting. Keep warm bounce, not a full orange grade.
  ((N.shadowMap.enabled = !0), (N.shadowMap.type = 2));
  const lt = new r(.69,.59,.39).normalize();
  M.background=new h(0xc8dde4);
  M.fog=new o(0xc2ced0,.0066);
  const sky=fe(M,"outdoor");
  if(sky?.material?.uniforms){
    const u=sky.material.uniforms;
    u.uZenith?.value.set(0x6f9cb8);
    u.uMid?.value.set(0xaec9d5);
    u.uHorizon?.value.set(0xd6ded9);
    if(u.uSunGlow)u.uSunGlow.value=.39;
  }
  // No 360° guessed high-rise library: keep the horizon unobtrusive until matched to public images.
  M.environment=ke(N,"outdoor");
  let P=ce(M,lt,new h(0xffeee0),3.36,42);
  const quality=Number(localStorage.getItem("quality")??0);
  const shadow=quality>=1060?1536:1024;
  P.sun.shadow.mapSize.set(shadow,shadow);
  P.sun.shadow.normalBias=.027;
  P.sun.shadow.bias=-.00031;
  M.add(new e(0xe5f1fc,0xa08d74,.94));
  M.environmentIntensity=.35;
  for(const [x,y,z] of [[-3.2,3.75,-10],[4.8,3.60,4.1]]){
    const bounce=new se(0xffe4cf,1.67,13,1.8);
    bounce.position.set(x,y,z);M.add(bounce);
  }
  let dt=Je(N,M,{mode:"outdoor",sunDir:lt,bloomStrength:.075,aoStrength:.62,shaftStrength:0,exposure:1.02}),
    F = qe(3, 2),
    I = new d({
      map: F.map,
      normalMap: F.normalMap,
      normalScale: new l(.66,.71),
      roughnessMap: F.roughnessMap,
      aoMap: F.aoMap,
      color: new h(1.03, .92, .85),
      roughness: 0.84,
      metalness: 0.03,
    }),
    L = Ie(3, 12),
    ft = new d({
      map: L.map,
      normalMap: L.normalMap,
      normalScale: new l(1.05, 1.05),
      roughnessMap: L.roughnessMap,
      aoMap: L.aoMap,
      roughness: 0.84,
      metalness: 0.04,
    }),
    R = $e(14, 14),
    pt = new ae({
      map: R.map,
      normalMap: R.normalMap,
      normalScale: new l(0.85, 0.85),
      roughnessMap: R.roughnessMap,
      roughness: 0.84,
      clearcoat: 0.05,
      clearcoatRoughness: 0.5,
    }),
    z = Ze(`#d2c5ae`, 10, 10, !1),
    mt = new d({
      map: z.map,
      normalMap: z.normalMap,
      normalScale: new l(0.7, 0.7),
      roughnessMap: z.roughnessMap,
      roughness: 0.88,
    }),
    B = C(256, 256, (e, t, n) => {
      ((e.fillStyle = `#cdc5b6`), e.fillRect(0, 0, t, n));
      for (let r = 0; r < n; r += 42)
        ((e.fillStyle = `rgba(62, 58, 52, 0.38)`),
          e.fillRect(0, r, t, 3),
          (e.fillStyle = `rgba(242, 236, 222, 0.22)`),
          e.fillRect(0, r + 3, t, 2));
      for (let r = 0; r < 650; r++) {
        let i = (r * 73) % t,
          a = (r * 139) % n,
          o = 1 + (r % 4);
        ((e.fillStyle =
          r % 2 == 0 ? `rgba(58, 54, 48, 0.24)` : `rgba(240, 235, 224, 0.20)`),
          e.fillRect(i, a, o, o));
      }
      for (let r = 0; r < t; r += 28)
        ((e.fillStyle = `rgba(48, 46, 42, 0.16)`), e.fillRect(r, 0, 5, n));
    });
  ((B.wrapS = p), (B.wrapT = p), B.repeat.set(2, 2));
  let V = new d({
      map: B,
      color: 0xe6dfd2,
      normalMap: z.normalMap,
      normalScale: new l(1.45, 1.45),
      bumpMap: B,
      bumpScale: 0.08,
      roughness: 0.88,
    }),
    H = C(256, 256, (e, t, n) => {
      ((e.fillStyle = `#9c783f`), e.fillRect(0, 0, t, n));
      for (let t of [28, 128, 228]) {
        ((e.fillStyle = `rgba(40, 28, 14, 0.34)`), e.fillRect(t - 8, 0, 16, n));
        for (let r = 10; r < n; r += 20)
          ((e.fillStyle = `rgba(20, 14, 6, 0.88)`),
            e.beginPath(),
            e.arc(t, r, 4.4, 0, Math.PI * 2),
            e.fill(),
            (e.fillStyle = `rgba(255, 230, 180, 0.55)`),
            e.beginPath(),
            e.arc(t - 1.3, r - 1.3, 1.8, 0, Math.PI * 2),
            e.fill());
      }
      for (let r = 0; r < n; r += 64) {
        ((e.fillStyle = `rgba(40, 28, 14, 0.42)`),
          e.fillRect(0, r, t, 5),
          (e.fillStyle = `rgba(245, 220, 165, 0.25)`),
          e.fillRect(0, r + 5, t, 2));
        for (let n = 10; n < t; n += 18)
          ((e.fillStyle = `rgba(20, 14, 6, 0.86)`),
            e.beginPath(),
            e.arc(n, r + 12, 3.8, 0, Math.PI * 2),
            e.fill(),
            e.beginPath(),
            e.arc(n, r + 54, 3.8, 0, Math.PI * 2),
            e.fill());
      }
    });
  ((H.wrapS = p), (H.wrapT = p), H.repeat.set(3, 1));
  let U = new d({
      map: H,
      bumpMap: H,
      bumpScale: .025,
      color: 0xc5bc9b,
      roughness: .76,
      metalness: .28,
    }),
    W = new d({ color: 0xd9dcd1, roughness: .70, metalness: .18 }),
    G = new d({ color: 2237995, roughness: 0.4, metalness: 0.78 }),
    K = new d({ color: 8079152, roughness: 0.32, metalness: 0.8 }),
    ht = new d({ color: 2308910, roughness: 0.48, metalness: 0.62 }),
    gt = new d({ color: 0x207aaa, normalMap: z.normalMap, normalScale:new l(.35,.35), roughness: .74 }),
    _t = new d({ color: 0xc2cad2, roughness: 0.22, metalness: 0.94 }),
    vt = new d({
      map: L.map,
      normalMap: L.normalMap,
      color: 7297606,
      roughness: 0.88,
    }),
    q = new ae({
      color: 397085,
      roughness:.40,
      metalness:.07,
      clearcoat:.16,
      clearcoatRoughness:.48,
      envMapIntensity:.42,
    });
  // Simple glazing keeps the reflected sky quieter and avoids diagonal artificial glints.
  let yt = new g({ color: 0xfff0c8, toneMapped: !1 }),
    bt = new d({ color: 0xe3b81f, roughness: 0.45 }),
    J = {
      ctaSteel: U,
      whiteSteel: W,
      darkSteel: G,
      limestone: V,
      granite: mt,
      glass: q,
      warmGlass: q,
      bulb: yt,
      wood: vt,
      yellowSafety: bt,
    },
    Y = [],
    xt = [],
    X = new s();
  M.add(X);
  let Z = (e, t, n, i, a, o, s, c, l = !1, d = !0) => {
    let f = new m(new u(o, s, c), t);
    return (
      f.position.set(n, i, a),
      (f.castShadow = d),
      (f.receiveShadow = d),
      e.add(f),
      l &&
        Y.push(
          new te(
            new r(n - o * 0.5, i - s * 0.5, a - c * 0.5),
            new r(n + o * 0.5, i + s * 0.5, a + c * 0.5),
          ),
        ),
      f
    );
  };
  Z(X,new d({color:0x7e8685,roughness:.97}),0,-.41,0,360,.12,360,false,false);
  Z(X, pt, 0, -0.1, 0, 130, 0.2, 150, !1, !1).receiveShadow=true;
  // Original meters remain unchanged; only the four public sidewalk slabs change material.
  const sidewalkMap578=makeStreetSurface578(C,217810,[179,168,147],"slabs");
  sidewalkMap578.wrapS=sidewalkMap578.wrapT=p;sidewalkMap578.repeat.set(3.5,4.5);
  sidewalkMap578.anisotropy=4;sidewalkMap578.name="Damen sidewalk aggregate v578";
  const sidewalk578=new d({map:sidewalkMap578,bumpMap:sidewalkMap578,bumpScale:.017,roughness:.88,color:0xdedbd1});
  for (let [e, t, n, r] of [
    [-19, 14, 24, 32],
    [12, 14, 26, 34],
    [-19, -18, 24, 28],
    [13, -18, 24, 28],
  ])
    Z(X, sidewalk578, e, 0.05, t, n, 0.1, r, !1, !0).name="Damen | aggregate sidewalk 578";
  let St = new d({
    color: 0xd4d0c5,
    normalMap: R.normalMap,
    normalScale: new l(0.45, 0.45),
    roughness: 0.88,
  });
  for (let e = -3; e <= 3; e++)
    (Z(X, St, e * 1.1, 0.015, 2.5, 0.55, 0.02, 2.6, !1, !1),
      Z(X, St, e * 1.1, 0.015, -6.5, 0.55, 0.02, 2.6, !1, !1),
      Z(X, St, -5, 0.015, e * 1.1 - 2, 2.6, 0.02, 0.55, !1, !1),
      Z(X, St, 5, 0.015, e * 1.1 - 2, 2.6, 0.02, 0.55, !1, !1));
  for (let e of [-1.9, 1.9]) {
    for (let t of [-0.72, 0.72])
      (Z(X, _t, e + t, 6.739999999999999, 0, 0.08, 0.14, 110),
        De(X, U, e + t, 6.18, 0, 110, 0.76, 0.26, `z`));
    Z(X, vt, e + 1.05, 6.779999999999999, 0, 0.18, 0.06, 110);
  }
  let Ct = new c(new u(2.6, 0.14, 0.22), vt, 320);
  ((Ct.castShadow = !0), (Ct.receiveShadow = !0));
  let Q = new re(),
    wt = 0;
  for (let e = 0; e < 160; e++) {
    let t = -52 + e * 0.65;
    for (let e of [-1.9, 1.9])
      (Q.position.set(e, 6.619999999999999, t),
        Q.updateMatrix(),
        Ct.setMatrixAt(wt++, Q.matrix));
  }
  X.add(Ct);
  for (let bay = -40; bay <= 40; bay += 10) Ce(X,J,bay,w,3.65,Y);
  (de(X, J, -3.1, w, -26),
    de(X, J, 3.1, w, 26),
    Z(X, ft, -5.28, 6.4799999999999995, 0, 3.85, 0.24, 72),
    Z(X, gt, -3.52, 6.609999999999999, 0, 0.34, 0.04, 72),
    Z(X, ft, 5.28, 6.4799999999999995, 0, 3.85, 0.24, 72),
    Z(X, gt, 3.52, 6.609999999999999, 0, 0.34, 0.04, 72));
  const roofMat=new d({map:z.map,color:0xc2c8bd,normalMap:z.normalMap,normalScale:new l(.24,.20),roughness:.86,metalness:.15});
  const roofRidge=new d({color:0xa5aaa3,roughness:.82,metalness:.24});
  const softLine=new d({color:0xf1f0dc,roughness:.53,emissive:0xece2c3,emissiveIntensity:.32});
  const supportBeam=(group,pa,pb,width,material)=>{
    const v1=new r(...pa),v2=new r(...pb),d=v2.clone().sub(v1),mid=v1.clone().add(v2).multiplyScalar(.5);
    const part=new m(new u(width,d.length(),width),material);
    part.position.copy(mid);part.quaternion.setFromUnitVectors(new r(0,1,0),d.normalize());group.add(part);return part;
  };
  const vCyclesFallback=new s();vCyclesFallback.name="Damen authored fixture fallback";X.add(vCyclesFallback);
  for(const x of [-5.28,5.28]){
    const canopy=new s();canopy.name="Damen historic pale canopy and timber deck";X.add(canopy);
    const rib=(offset,angle)=>{const a=Z(canopy,roofMat,x+offset,9.82,0,2.22,.12,44);a.rotation.z=angle;};
    rib(-1.08,.175);rib(1.08,-.175);
    Z(canopy,roofRidge,x,10.035,0,.25,.12,44);
    for(const side of [-1,1]){
      Z(canopy,W,x+side*1.97,9.58,0,.105,.23,44);
      for(let z=-20;z<=20;z+=5){
        Z(canopy,W,x+side*1.26,8.055,z,.14,2.9,.13);
        Z(canopy,W,x+side*1.26,w+.09,z,.24,.18,.23);
        supportBeam(canopy,[x+side*1.26,8.85,z],[x+side*.65,9.54,z],.068,W);
      }
    }
    for(let z=-20;z<=20;z+=5){
      Z(canopy,W,x,9.62,z,3.88,.12,.16);
      supportBeam(canopy,[x-1.9,9.58,z],[x,10.01,z],.064,W);
      supportBeam(canopy,[x+1.9,9.58,z],[x,10.01,z],.064,W);
      const fitting=x===-5.28&&z===-5 ? vCyclesFallback : canopy;
      Z(fitting,softLine,x,9.465,z,.16,.062,1.23,false,false);
      Z(fitting,W,x,9.54,z,.20,.09,1.26,false,false);
    }
    const plankPos=[],cleatPos=[];
    for(let z=-35;z<36;z+=.52){
      plankPos.push(z);
      if(Math.round((z+35)/.52)%4===1)cleatPos.push(z);
    }
    const deckBatch=(positions,mat,dx,yy,width,height,depth)=>{
      const batch=new c(new u(width,height,depth),mat,positions.length),ref=new re();
      for(let i=0;i<positions.length;i++){
        ref.position.set(x+dx,yy,positions[i]);ref.updateMatrix();batch.setMatrixAt(i,ref.matrix);
      }
      batch.computeBoundingSphere();batch.receiveShadow=true;canopy.add(batch);
    };
    deckBatch(plankPos,vt,0,w+.009,3.84,.019,.502);
    deckBatch(cleatPos,roofRidge,.77,w+.022,.029,.013,.484);
    const arch=(x0,z)=>{
      const base=w+2.68;
      Z(canopy,W,x0,w+1.36,z,.11,2.72,.11);
      for(let n=0;n<8;n++){
        const a=Math.PI*n/8,b=Math.PI*(n+1)/8,pt=a=>[x0+.38-.38*Math.cos(a),base+.36*Math.sin(a),z];
        supportBeam(canopy,pt(a),pt(b),.056,W);
      }
      Z(canopy,roofRidge,x0+.76,base-.065,z,.20,.10,.22,false,false);
      Z(canopy,softLine,x0+.76,base-.133,z,.15,.06,.17,false,false);
    };
    for(const z of [-30,-25,25,30])arch(x+(x<0?-1.6:1.1),z);
  }
  let Tt = (e, t, n, i) => {
    let a = i - n,
      o = (n + i) * 0.5;
    for (let n of [0.55, 1.02]) {
      let r = new m(new _(0.03, 0.03, a, 8), W);
      ((r.rotation.x = Math.PI / 2), r.position.set(e, t + n, o), X.add(r));
    }
    for (let r = n; r <= i; r += 1.8) {
      let n = new m(new _(0.035, 0.035, 1.06, 8), W);
      (n.position.set(e, t + 0.53, r), X.add(n));
    }
    Y.push(new te(new r(e - 0.1, t, n), new r(e + 0.1, t + 1.1, i)));
  };
  (Tt(-7.12, w, 0.5, 34), Tt(-7.12, w, -35, -3.5), Tt(7.12, w, -35, 35));
  let Et = new d({
    map: Te(`Damen`, `cta Blue Line · Wicker Park`),
    roughness: 0.3,
    emissive: new h(1194588),
    emissiveIntensity: 0.45,
  });
  const nameboard=(x,z)=>{
    Z(X, W, x, 9.60, z, 3.95, .085, .16, false, false);
    for(const offset of [-.83,.83])
      Z(X, G, x+offset,9.50,z,.048,.165,.082,false,false);
    Z(X, Et, x,9.126,z,2.46,.59,.115,false,false);
  };
  for (const z of [-12, 10])for(const x of [-5.28,5.28])nameboard(x,z);
  nameboard(-5.28,-3.4);
  (Z(X, Et, 9.8, 4.1, 7.6, 2.8, 0.7, 0.16),
    Z(
      X,
      new d({
        map: ue(`Damen`, 3, 7),
        roughness: 0.25,
        emissive: new h(3811344),
        emissiveIntensity: 0.65,
      }),
      -5.2,
      9.05,
      -1.5,
      1.4,
      0.52,
      0.14,
      !1,
      !1,
    ));
  const tread = new d({ color: 0x383e43, roughness: 0.69, metalness: 0.48 });
  const stairs = new s();
  stairs.name = "Damen access stair — treads, landing, guardrails and stringers";
  X.add(stairs);
  const center=-8.4, outer=-9.46, inner=-7.34;
  const landing=(a,b,level,mat=tread)=>Z(stairs,mat,center,level-.10,(a+b)/2,2.2,.20,b-a+.025);
  landing(st,E,3.3);
  Z(stairs,ft,-8.10,w-.10,(T+.5)/2,2.8,.20,.5-T+.025);
  landing(D-.40,D,0.012,mt);
  const beam=(x,zA,yA,zB,yB,mat,thickness,depth=thickness)=>{
    const span=Math.hypot(zB-zA,yB-yA);
    const mesh=Z(stairs,mat,x,(yA+yB)/2,(zA+zB)/2,thickness,depth,span+.04);
    mesh.rotation.x=-Math.atan2(yB-yA,zB-zA);
    return mesh;
  };
  for (const [bottom,top] of [[D,E],[st,T]]) {
    const rise=k(top)-k(bottom),count=18,run=(top-bottom)/count,step=rise/count;
    for(let n=0;n<count;n++){
      const z0=bottom+n*run, height=k(bottom)+(n+1)*step;
      Z(stairs,tread,center,height-(step+.07)/2,z0+run*.5,2.16,step+.07,run+.012);
      Z(stairs,bt,center,height+.004,z0+.044,2.08,.012,.075,false,false);
    }
  }
  for (const x of [outer,inner]){
    const rails=[[D,E],[E,st],[st,T]];
    if(x===outer)rails.push([T,.5]);
    for(const [a,b] of rails){
      beam(x,a,k(a)-.185,b,k(b)-.185,G,.14,.30);
      for(const height of [.5,1.02])beam(x,a,k(a)+height,b,k(b)+height,W,.064);
      const segments=Math.ceil((b-a)/1.12);
      for(let i=0;i<=segments;i++){
        const at=a+(b-a)*i/segments;
        if(!i&&a!==D)continue;
        Z(stairs,W,x,k(at)+.49,at,.065,1.02,.068,false,false);
        if(i>0){
          const prev=a+(b-a)*(i-1)/segments;
          Y.push(new te(new r(x-.055,k(prev)+.035,prev),new r(x+.055,k(at)+1.06,at)));
        }
      }
    }
  }
  // This guard closes the back edge of the landing, not the platform opening.
  const backRailZ=.5;
  for (const off of [.5,1.02])
    Z(stairs,W,-8.32,w+off,backRailZ,2.28,.062,.062,false,false);
  for(const x of [outer,-8.32,-7.18])
    Z(stairs,W,x,w+.48,backRailZ,.065,1.02,.065,false,false);
  Y.push(new te(new r(-9.50,w,backRailZ-.055),new r(-7.15,w+1.06,backRailZ+.055)));
  // Bearing frames are grounded and support the two landings; do not obstruct the flights.
  for(const [z,level] of [[E+.58,3.30],[T+.75,w]]){
    Z(stairs,W,center,level-.25,z,2.36,.22,.22);
    for(const x of [-9.6,-7.21]){
      Z(stairs,mt,x,.07,z,.40,.14,.42);
      Z(stairs,W,x,(level-.25)/2,z,.16,level-.25,.18,true);
    }
  }
  let Ot = [],
    kt = new _(0.032, 0.032, 1.15, 8);
  for (let e = 0; e < 26; e++) {
    let t = e / 25,
      n = new g({ color: new h().setHSL(0.06 + t * 0.55, 0.9, 0.62) }),
      r = new m(kt, n);
    ((r.visible = !1),
      r.position.set(-3.72, 5.6, -3 + t * 6),
      X.add(r),
      Ot.push(r));
  }
  (Z(X, mt, 10, 0.02, 15.9, 12.8, 0.06, 15.4, !1, !0),
    Z(X, I, 10, 4.45, 15.9, 12.8, 0.5, 15.4, !1, !0),
    Z(X, V, 10, 4.78, 15.9, 13.3, 0.24, 15.9, !1, !0),
    Z(X, I, j.x0, 2.2, 15.9, 0.45, 4.4, 15.4, !0),
    Z(X, I, j.x1, 2.2, 15.9, 0.45, 4.4, 15.4, !0),
    Z(X, I, 10, 2.2, j.z1, 12.8, 4.4, 0.45, !0),
    Z(X, I, 5.9, 2.2, j.z0, 4.6, 4.4, 0.45, !0),
    Z(X, I, 14.1, 2.2, j.z0, 4.6, 4.4, 0.45, !0));
  // Public-facing detail from the documented clay / copper / painted-wood palette.
  // Isolated visual fittings: do not change the existing fictional collision shell.
  const finishNoise=(size,c0,c1,lines=false)=>C(size,size,(ctx,w,h)=>{
    ctx.fillStyle=c0;ctx.fillRect(0,0,w,h);
    let n=15601;const rng=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;
    for(let i=0;i<2300;i++){
      ctx.globalAlpha=.035+rng()*.15;
      ctx.fillStyle=i%3===1?c1:(i%3===2?"#d6ab80":"#181817");
      const x=rng()*w,y=rng()*h;
      ctx.fillRect(x,y,lines?1+rng()*3:1+rng()*7,lines?7+rng()*26:1+rng()*5);
    }
    ctx.globalAlpha=1;
  });
  const paintMap=finishNoise(192,"#3e5247","#637769",true);
  const woodMap=finishNoise(256,"#714c36","#987456",true);
  const metalMap=finishNoise(192,"#654334","#9a6650");
  const jade=new d({map:paintMap,color:0xaebcae,roughness:.71,metalness:.07,bumpMap:paintMap,bumpScale:.014});
  const shadeWood=new d({map:woodMap,color:0xc8baa4,roughness:.76,metalness:.04,bumpMap:woodMap,bumpScale:.029});
  const weatherCopper=new ae({map:metalMap,color:0xd1a38a,roughness:.41,metalness:.49,envMapIntensity:.74,clearcoat:.19,clearcoatRoughness:.35});
  const edgeCopper=new ae({color:0xa97a56,roughness:.30,metalness:.58,envMapIntensity:.85,clearcoat:.22});
  const sootCopper=new d({color:0x3f372e,roughness:.69,metalness:.42});
  const terracotta=new d({color:0xa76b50,roughness:.81});
  const rubbedTrim=new d({color:0xc0ac91,roughness:.82});
  const plaster=new d({color:0xcec6ae,roughness:.92});
  const glass=new ae({color:0x465b54,metalness:.085,roughness:.39,envMapIntensity:.43,clearcoat:.27});
  const glassLight=new ae({color:0x7c6a50,metalness:.03,roughness:.52,emissive:0x997047,emissiveIntensity:.135});
  const fixtureBody=new d({color:0x877565,roughness:.83,metalness:.17});
  const fixtureGlow=new d({color:0xcab696,emissive:0xffcf96,emissiveIntensity:.59,roughness:.56});
  const curvedHouse=new s();curvedHouse.name="Damen copper, brickwork, and dark-wood hero facade";X.add(curvedHouse);
  const fz=j.z0-.25,cx=10,bayRadius=3.20;
  const arc=(name,rad,y,H,material)=>{
    const part=new m(new _(rad,rad,H,54,1,false,Math.PI/2,Math.PI),material);
    part.position.set(cx,y,fz);part.name=name;part.castShadow=true;part.receiveShadow=true;curvedHouse.add(part);return part;
  };
  arc("Charcoal timber canopy underside",bayRadius+.26,3.44,.11,sootCopper);
  arc("Aged copper rain rim",bayRadius+.345,3.54,.126,weatherCopper);
  arc("Pencil-thin copper edge",bayRadius+.355,3.595,.024,edgeCopper);
  arc("Curved shaded fascia",bayRadius+.303,3.654,.062,sootCopper);
  arc("Copper top flashing",bayRadius+.31,3.702,.040,weatherCopper);
  arc("Terracotta frieze",bayRadius-.06,3.93,.27,terracotta);
  Z(curvedHouse,terracotta,cx,4.26,fz-.16,9.2,.12,.28);
  Z(curvedHouse,rubbedTrim,cx,4.39,fz-.20,9.3,.085,.36);
  for(let i=-22;i<=22;i++){
    const x=cx+i*.197;
    Z(curvedHouse,terracotta,x,4.11,fz-.37,.090,.099,.109,false,false);
    if(i%2===0)Z(curvedHouse,rubbedTrim,x,4.02,fz-.35,.027,.035,.045,false,false);
  }
  const anglePoint=(angle,rad,y)=>[cx+Math.sin(angle)*rad,y,fz-Math.cos(angle)*rad];
  const finishPanel=(angle,radius,y,width,height,depth,material)=>{
    const [x,Y,z]=anglePoint(angle,radius,y);
    const part=Z(curvedHouse,material,x,Y,z,width,height,depth,false,false);
    part.rotation.y=-angle;return part;
  };
  // Shallow show-side sash, with quiet interior illumination.
  const sash=(theta,radius,y,w,h,warm=false)=>{
    finishPanel(theta,radius,y,w,h,.057,jade);
    finishPanel(theta,radius+.032,y,w-.084,h-.083,.022,warm?glassLight:glass);
    for(const offset of [-.29,.09,.34])
      finishPanel(theta,radius+.046,y+h*offset,w-.068,.029,.022,jade);
    const [x,yy,z]=anglePoint(theta,radius+.052,y);
    const part=Z(curvedHouse,jade,x,yy,z,.025,h-.075,.025,false,false);
    part.rotation.y=-theta;
    finishPanel(theta,radius+.051,y-h*.51,w+.10,.064,.14,rubbedTrim);
  };
  for(const side of [-1,1]){
    for(let i=0;i<14;i++){
      const theta=side*(.655+i*.068);
      finishPanel(theta,bayRadius,1.71,.235,3.22,.16,I);
      finishPanel(theta,bayRadius+.025,.15,.24,.24,.20,rubbedTrim);
      // Narrow horizontal banding at the lower ends, repeated but not a mirror pattern.
      if(i%2===0){
        finishPanel(theta,bayRadius+.072,.54,.230,.048,.041,terracotta);
        finishPanel(theta,bayRadius+.066,2.98,.230,.052,.03,terracotta);
      }
      if(i%3===1)
        supportBeam(curvedHouse,anglePoint(theta,bayRadius,3.00),anglePoint(theta,bayRadius+.28,3.43),.076,shadeWood);
    }
    sash(side*.97,bayRadius+.079,1.99,.49,1.47,true);
    sash(side*1.36,bayRadius+.081,1.93,.53,1.55,false);
    const xx=cx+side*4.17;
    const face=Z(curvedHouse,jade,xx,2.03,fz-.13,1.47,1.68,.103,false,false);
    Z(curvedHouse,glass,xx,2.03,fz-.193,1.29,1.49,.031,false,false);
    for(const zi of [1.65,2.08,2.51])Z(curvedHouse,jade,xx,zi,fz-.224,1.31,.037,.041,false,false);
    for(const off of [-.30,.30])Z(curvedHouse,jade,xx+off,2.03,fz-.223,.039,1.52,.047,false,false);
    Z(curvedHouse,rubbedTrim,xx,1.18,fz-.19,1.58,.12,.33);
    Z(curvedHouse,terracotta,xx,2.94,fz-.175,1.67,.16,.25);
    const bends=[anglePoint(side*1.54,bayRadius+.326,3.49),anglePoint(side*1.53,bayRadius+.302,3.24),anglePoint(side*1.54,bayRadius+.045,3.13),anglePoint(side*1.54,bayRadius+.029,.26)];
    for(let i=1;i<bends.length;i++)supportBeam(curvedHouse,bends[i-1],bends[i],.045,sootCopper);
    // Actual light source is small; illuminate the copper with grazing bounce, not bulk emissive color.
    const [lx,ly,lz]=anglePoint(side*.54,bayRadius-.06,3.399);
    Z(curvedHouse,fixtureBody,lx,ly+.021,lz,.245,.084,.151,false,false);
    Z(curvedHouse,fixtureGlow,lx,ly-.029,lz,.176,.018,.108,false,false);
    const lamp=new se(0xffdbad,1.95,5.3,1.72);
    lamp.position.set(lx,ly-.108,lz);curvedHouse.add(lamp);
  }
  const appliedMark=new d({
    map:C(420,108,(g,w,h)=>{g.fillStyle="#234957";g.fillRect(0,0,w,h);g.fillStyle="#e9e3ca";g.font="700 64px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("Damen",w/2,h/2,w-35);}),
    color:0xeeeeea,roughness:.67,
  });
  const darkFrame=new d({color:0x3e4b47,roughness:.69,metalness:.21});
  Z(curvedHouse,darkFrame,cx+.10,3.14,fz-2.56,2.20,.37,.105,false,false);
  Z(curvedHouse,appliedMark,cx+.10,3.14,fz-2.625,2.06,.29,.037,false,false);
  for(const x of [cx-.73,cx+.93])Z(curvedHouse,shadeWood,x,3.32,fz-2.58,.056,.19,.070,false,false);
  // Curved gusset/lattice vignettes dress the front without introducing a navigation change.
  for(const side of [-1,1]){
    const x=cx+side*5.9,y0=.26,z=fz+.16;
    Z(curvedHouse,rubbedTrim,x,.15,z,.60,.29,.47);
    for(const dx of [-.125,.125])Z(curvedHouse,W,x+dx,2.02,z,.072,3.54,.18);
    for(let i=0;i<11;i++){
      const a=y0+i*.303;
      supportBeam(curvedHouse,[x-.125,a,z-.085],[x+.125,a+.15,z-.085],.041,W);
      supportBeam(curvedHouse,[x+.125,a+.15,z-.085],[x-.125,a+.30,z-.085],.041,W);
    }
  }
  // Paneled public-facing material study; the station's playable shell is deliberately fictional.
  Z(X,plaster,10,4.18,15.9,12.34,.061,14.94,false,false);
  Z(X,shadeWood,10,.64,23.32,12.38,1.24,.084,false,false);
  for(const xx of [3.86,16.14]){
    Z(X,shadeWood,xx,.64,15.9,.084,1.24,14.94,false,false);
    Z(X,rubbedTrim,xx,1.28,15.9,.075,.085,14.94,false,false);
  }
  for(const x of [3.92,16.08])
    for(let z=9.56;z<23.24;z+=.71){
      Z(X,shadeWood,x,.66,z,.055,1.02,.052,false,false);
      Z(X,rubbedTrim,x+(x<10?.018:-.018),.23,z,.029,.065,.53,false,false);
    }
  for(let z=10;z<22;z+=2.75){
    Z(X,shadeWood,10,4.10,z,12.42,.065,.065,false,false);
    Z(X,softLine,10,4.048,z,.26,.039,1.75,false,false);
  }
  let Ft = new d({ color: 4860954, roughness: 0.62 }),
    It = new d({ color: 0xc9a24b, roughness: 0.28, metalness: 0.85 });
  for (let e of [8.32, 11.68])
    (Z(X, Ft, e, 1.3, j.z0 + 0.45, 0.1, 2.6, 0.95, !1, !0),
      Z(X, It, e, 0.25, j.z0 + 0.45, 0.12, 0.35, 0.9, !1, !1));
  (Z(X, V, 4.7, 0.6, 14.5, 1.5, 1.2, 3.2, !0, !0),
    Z(X, q, 5.4, 1.85, 14.5, 0.08, 1.3, 3, !1, !1));
  let Lt = new se(0xffead6, 4.5, 18, 1.8);
  (Lt.position.set(10, 3.6, 17.5), X.add(Lt));
  let $ = C(256, 256, (e, t, n) => {
    ((e.fillStyle = `#cfc3b0`), e.fillRect(0, 0, t, n));
    for (let r = 0; r < 1400; r++) {
      let i = (r * 97) % t,
        a = (r * 151) % n,
        o = 1 + (r % 3);
      ((e.fillStyle =
        r % 3 == 0
          ? `rgba(92, 82, 68, 0.14)`
          : r % 3 == 1
            ? `rgba(248, 240, 224, 0.16)`
            : `rgba(138, 122, 100, 0.10)`),
        e.fillRect(i, a, o, o));
    }
    for (let r = 0; r < n; r += 64)
      ((e.fillStyle = `rgba(72, 64, 52, 0.10)`), e.fillRect(0, r, t, 2));
  });
  (($.wrapS = p), ($.wrapT = p), $.repeat.set(3, 4));
  let Rt = new d({
    map: $,
    bumpMap: $,
    bumpScale: 0.03,
    color: 0xffffff,
    normalMap: z.normalMap,
    normalScale: new l(0.55, 0.55),
    roughness: 0.78,
  });
  // Individually authored public facades, composed into the existing fictional game parcels.
  // Geometry/paint is original. Nothing here participates in collision or gameplay routing.
  const stoneGrain=finishNoise(256,"#c7b596","#e4d5b5");
  const creamGrain=finishNoise(256,"#c2baaa","#dfd9c8");
  const grayGrain=finishNoise(256,"#aaa18e","#ddd0ba");
  const roughStone=(map,color,bump=.030)=>new d({map,bumpMap:map,bumpScale:bump,color,roughness:.86});
  const terra=roughStone(creamGrain,0xf1e8d1,.020), buff=roughStone(stoneGrain,0xecdfc0),
    darkTerra=roughStone(grayGrain,0xaaa293), pale=roughStone(creamGrain,0xf3f0dd,.015),
    concrete=roughStone(grayGrain,0xc3bcad,.026), cleanCut=new d({color:0xbab09b,roughness:.79}),
    iron=new d({color:0x3c4945,roughness:.52,metalness:.22}), bronze=new d({color:0x615444,roughness:.56,metalness:.32}),
    copperGreen=roughStone(paintMap,0x849a82,.011), deepReveal=new d({color:0x383b35,roughness:.91}),
    trimShade=new d({color:0x776b5d,roughness:.84});
  const glazing=(top,mid,base,emissive=0)=>{
    const map=C(96,144,(g,w,h)=>{
      const sky=g.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,top);sky.addColorStop(.62,mid);sky.addColorStop(1,base);
      g.fillStyle=sky;g.fillRect(0,0,w,h);
      g.fillStyle="rgba(241,233,204,.12)";g.fillRect(8,9,4,120);g.fillRect(17,0,1,144);
      g.fillStyle="rgba(22,27,25,.15)";g.fillRect(0,108,w,36);
    });
    return new d({map,roughness:.47,metalness:.10,emissive:0xb88c60,emissiveIntensity:emissive,envMapIntensity:.13});
  };
  const coolGlass=glazing("#758e97","#506d75","#323e3e"),
    neutralGlass=glazing("#849292","#637677","#3d4b48"),
    warmShop=glazing("#7a8a89","#5c6153","#806341",.07),
    mutedShop=glazing("#7c8f93","#4f5a57","#4b4541",.025);
  const unitBox=new u(1,1,1), bucket=new Map();
  const queue=(host,mat,x,y,z,w,h,dep,yaw=0)=>{
    if(!bucket.has(host))bucket.set(host,new Map());
    const bins=bucket.get(host);if(!bins.has(mat))bins.set(mat,[]);
    bins.get(mat).push([x,y,z,w,h,dep,yaw]);
  };
  const flush=()=>{
    const proxy=new re();
    for(const [host,bins] of bucket) for(const [mat,rows] of bins){
      const batch=new c(unitBox,mat,rows.length);
      batch.name=host.name+" • trim batch";
      for(let i=0;i<rows.length;i++){
        const [x,y,z,w,h,dep,a]=rows[i];
        proxy.position.set(x,y,z);proxy.scale.set(w,h,dep);proxy.rotation.y=a;proxy.updateMatrix();
        batch.setMatrixAt(i,proxy.matrix);
      }
      batch.computeBoundingSphere();batch.receiveShadow=true;host.add(batch);
    }
    bucket.clear();
  };
  const shell=(host,points,bottom,high,material)=>{
    const shape=new ExteriorShape();
    points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    const item=new m(new ExteriorExtrude(shape,{depth:high,bevelEnabled:false}),material);
    item.rotation.x=-Math.PI*.5;item.position.y=bottom;item.castShadow=true;item.receiveShadow=true;host.add(item);return item;
  };
  const offset=(points,x,z,scale)=>points.map(([a,b])=>[x+(a-x)*scale,z+(b-z)*scale]);
  const faces=(host,points,fn)=>{
    let winding=0;
    points.forEach(([x,z],i)=>{const [a,b]=points[(i+1)%points.length];winding+=x*b-a*z;});
    for(let i=0;i<points.length;i++){
      const [x,z]=points[i],[a,b]=points[(i+1)%points.length],dx=a-x,dz=b-z,L=Math.hypot(dx,dz);
      if(L<.025)continue;
      const ux=dx/L,uz=dz/L,nx=uz*Math.sign(winding),nz=-ux*Math.sign(winding);
      const put=(u,y,w,h,dep,mat,out=.038)=>queue(host,mat,x+ux*u+nx*out,y,z+uz*u+nz*out,w,h,dep,-Math.atan2(uz,ux));
      fn(put,L,i,Math.abs(uz),nx,nz);
    }
  };
  const glassBay=(put,u,y,w,h,frame,glass,sill,out=.068,sash="single")=>{
    put(u,y,w,h,.074,deepReveal,out);put(u,y,w-.124,h-.145,.04,glass,out+.045);
    for(const x of [-1,1])put(u+x*(w-.056)*.5,y,.047,h,.063,frame,out+.063);
    put(u,y+.03,w-.059,.046,.075,frame,out+.070);
    if(sash!=="single")for(const x of [-1,1])put(u+x*w*.175,y,.038,h-.10,.06,frame,out+.074);
    if(sill)put(u,y-h*.51,w+.14,.073,.23,sill,out+.062);
  };
  const newGroup=name=>{const group=new s();group.name=name;X.add(group);return group;};
  const tower=newGroup("Northwest Tower | tapered corner and vertical Deco masonry");
  const towerFoot=[[-29.4,10.9],[-17.6,11.65],[-15.68,13.8],[-17.40,15.65],[-24.7,24.9],[-29.45,24.9]];
  shell(tower,towerFoot,.026,5.10,terra);
  const mainTowerTop=30.3;
  shell(tower,towerFoot,5.0,mainTowerTop-5,buff);
  for(const [y,h,sc,mat] of [[.17,.36,1.018,darkTerra],[2.77,.12,1.025,cleanCut],[4.91,.20,1.033,pale],[5.15,.29,1.013,darkTerra],[29.79,.20,1.023,pale],[30.29,.36,1.025,terra],[30.64,.19,1.012,cleanCut]])
    shell(tower,offset(towerFoot,-22.2,17.8,sc),y,h,mat);
  faces(tower,towerFoot,(put,len,face)=>{
    let num=Math.max(1,Math.round(len/(face===1||face===2?3.6:2.32))),p=len/num;
    for(let b=0;b<num;b++){
      const u=p*(b+.5);
      if(len>2.0) {
        glassBay(put,u,1.67,p*.73,2.38,bronze,(b+face)%3===0?warmShop:mutedShop,darkTerra,.077,"triple");
        glassBay(put,u,3.87,p*.66,1.55,bronze,neutralGlass,terra,.069,"triple");
      }
      for(let k=0;k<9;k++){
        const y=6.54+k*2.54;
        const w=Math.min(p*.57,1.12);
        glassBay(put,u,y,w,1.61,iron,(k+b*3+face)%5<2?coolGlass:neutralGlass,cleanCut);
        put(u,y-1.07,w+.04,.42,.14,trimShade,.06);
        if(face!==5)for(let n=-1;n<=1;n++)put(u+n*w*.22,y-1.07,.038,.23,.05,terra,.145);
      }
      if(b<num-1||len<3.3){
        const xx=b<num-1?(b+1)*p:len*.08;
        put(xx,16.89,.20,24.5,.28,terra,.11);
        put(xx,16.89,.053,24.5,.10,cleanCut,.29);
        for(let k=0;k<3;k++)put(xx,28.1+k*.45,.32-k*.055,.24,.19,terra,.25);
      }
    }
  });
  // Offset narrow lantern at the wedge tip; the asymmetry is essential to the silhouette.
  const corner=[[-20.43,11.46],[-17.67,11.76],[-15.76,13.8],[-17.42,15.55],[-20.31,15.0]];
  shell(tower,corner,29.78,8.47,terra);
  shell(tower,offset(corner,-18,13.4,1.032),37.9,.21,pale);
  shell(tower,offset(corner,-18,13.4,.93),38.11,.32,darkTerra);
  faces(tower,corner,(put,len,i)=>{
    glassBay(put,len*.49,36.07,Math.min(len*.44,1.09),2.70,bronze,neutralGlass,terra,.076);
    for(const f of [.20,.78]) {
      put(len*f,34.0,.16,7.6,.23,cleanCut,.101);
      for(let k=0;k<4;k++)put(len*f,37.52-k*.39,.29-k*.040,.19,.16,terra,.207);
    }
  });
  const lantern=new m(new _(0.52,1.56,2.61,6,1),copperGreen);
  lantern.position.set(-18.13,39.71,13.42);lantern.rotation.y=.20;lantern.castShadow=true;tower.add(lantern);
  const finial=new m(new _(0.07,.31,1.54,6,1),bronze);
  finial.position.set(-18.13,41.65,13.42);tower.add(finial);
  queue(tower,iron,-18.13,43.28,13.42,.052,2.1,.052);

  const flat=newGroup("Flat Iron Arts Building | three broad loft floors, terra-cotta pier rhythm");
  const flatFoot=[[-28.7,-25.4],[-21.9,-25.2],[-15.44,-24.2],[-15.43,-12.2],[-16.47,-11.17],[-27.4,-14.3],[-28.8,-15.5]];
  shell(flat,flatFoot,.03,11.15,terra);
  const flatCenter=[-22.4,-18.5];
  for(const [y,h,sc,mat] of [[.10,.31,1.025,darkTerra],[3.10,.16,1.012,darkTerra],[3.37,.15,1.020,terra],[6.67,.145,1.015,terra],[10.01,.20,1.025,terra],[10.55,.16,1.035,darkTerra],[10.90,.28,1.053,pale],[11.22,.17,1.023,terra]])
    shell(flat,offset(flatFoot,...flatCenter,sc),y,h,mat);
  faces(flat,flatFoot,(put,len,face)=>{
    const num=Math.max(1,Math.round(len/2.37)),p=len/num;
    if(len<1.6){
      put(len*.5,6.50,.34,8.17,.20,pale,.11);
      for(let i=0;i<5;i++)put(len*.5,3.8+1.33*i,.13,.24,.08,trimShade,.23);
      return;
    }
    for(let b=0;b<num;b++){
      const u=p*(b+.5),width=p*.79;
      glassBay(put,u,1.62,width,2.69,iron,(face+b)%4?warmShop:mutedShop,darkTerra,.081,"triple");
      put(u,2.68,width-.11,.10,.09,bronze,.15);
      const lintel=(b+face)%3===1?darkTerra:cleanCut;
      put(u,2.91,width-.1,.27,.13,lintel,.13);
      for(let j=0;j<2;j++){
        const y=4.92+j*3.30;
        glassBay(put,u,y,width,2.12,iron,(b+face+j)%4?coolGlass:neutralGlass,terra,.085,"triple");
        put(u,y+1.17,width+.10,.14,.24,pale,.12);
        put(u,y-.36,width-.08,.047,.055,iron,.159);
        for(let i=0;i<5;i++)put(u+(i-2)*width*.127,y-1.34,width*.085,.20,.082,cleanCut,.10);
      }
      for(const f of [0,.06,.12]){
        const x=b*p+f+.015;if(x<.03)continue;
        put(x,6.93,f===.06?.117:.043,7.13,.18,f===.06?pale:trimShade,.126);
      }
      for(let i=0;i<5;i++)put(u+(i-2)*width*.17,10.41,.075,.135,.12,cleanCut,.16);
    }
  });
  queue(flat,buff,-22.88,11.74,-19.85,1.09,1.12,.87);
  queue(flat,cleanCut,-22.88,12.32,-19.85,1.22,.10,1.00);

  const stateBank=newGroup("Noel State Bank | rounded limestone bay, capitals and tall dark bronze glazing");
  const bankFoot=[[19,-21.7],[27.60,-22.0],[29.01,-20.6],[29.02,-10.0],[23.65,-10.05],[22.3,-10.29],[20.9,-10.87],[19.8,-11.87],[19.18,-13.29]];
  shell(stateBank,bankFoot,.02,9.80,pale);
  for(const [y,h,sc,mat] of [[.10,.45,1.014,darkTerra],[1.02,.13,1.011,terra],[2.25,.10,1.019,cleanCut],[7.85,.16,1.016,terra],[8.61,.20,1.031,cleanCut],[8.84,.17,1.045,terra],[9.10,.34,1.033,pale],[9.60,.22,1.020,terra]])
    shell(stateBank,offset(bankFoot,23.8,-16.1,sc),y,h,mat);
  faces(stateBank,bankFoot,(put,len,face)=>{
    const bays=Math.max(1,Math.round(len/2.05)),p=len/bays;
    for(let b=0;b<bays;b++){
      const u=p*(b+.5);
      glassBay(put,u,5.21,p*.62,4.00,bronze,(face+b)%3===1?warmShop:neutralGlass,terra,.073,"triple");
      glassBay(put,u,1.51,p*.52,1.27,bronze,mutedShop,cleanCut,.068);
      put(u,6.14,p*.53,.047,.058,bronze,.166);
      const x=(b+.074)*p;
      put(x,5.09,.20,5.54,.20,terra,.137);
      for(let i=-1;i<=1;i++)put(x+i*.044,5.1,.020,5.32,.025,cleanCut,.247);
      put(x,2.37,.43,.13,.34,terra,.16);
      put(x,7.50,.42,.30,.31,terra,.172);
      put(x,7.72,.52,.11,.41,pale,.196);
      for(let i=-2;i<=2;i++)put(x+i*.067,7.52,.034,.20,.082,cleanCut,.345);
      for(let i=0;i<4;i++)put((b+.21+i*.19)*p,8.43,.075,.10,.137,cleanCut,.11);
    }
  });
  // Preserve the exact pre-existing gameplay barriers independently of the new skins.
  Y.push(new te(new r(-28,0,11),new r(-16,24,25)));
  Y.push(new te(new r(-26.5,0,-25),new r(-15.5,15,-11)));

  // Small original ground details make the light read in the landscape, not just on walls.
  const streetArt=newGroup("Damen street light & pavement study");
  const joint=new d({color:0x888477,roughness:.99}), curb=new d({color:0xbab39f,roughness:.86});
  const gutter=new d({color:0x545951,roughness:.96,metalness:.08});
  for(const x of [-7.05,7.05]){
    for(let z=-24.4;z<27.2;z+=2.45){
      if(z>-7.4&&z<5.7)continue;
      queue(streetArt,curb,x,.059,z,.16,.12,2.34);
      queue(streetArt,joint,x+Math.sign(x)*.08,.104,z+1.21,1.64,.008,.017);
      if(Math.round((z+24.4)/2.45)%6===3){
        queue(streetArt,gutter,x-Math.sign(x)*.27,.015,z,.38,.022,.64);
        for(let i=-3;i<=3;i++)queue(streetArt,iron,x-Math.sign(x)*.27,.029,z+i*.072,.30,.013,.019);
      }
    }
  }
  const aoStamp=C(96,32,(ctx,w,h)=>{
    const gradient=ctx.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,"rgba(41,41,35,.60)");gradient.addColorStop(.22,"rgba(45,42,37,.38)");gradient.addColorStop(.72,"rgba(45,41,37,.075)");gradient.addColorStop(1,"rgba(45,41,37,0)");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
  });
  const contact=new g({map:aoStamp,transparent:true,depthWrite:false,opacity:.66});
  function groundStrip([ax,az],[bx,bz],width,side){
    const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),x=(ax+bx)*.5,z=(az+bz)*.5;
    const mesh=new m(new ExteriorPlane(len,width),contact);
    mesh.rotation.order="YXZ";mesh.rotation.y=-Math.atan2(dz,dx)+(side===1?Math.PI:0);mesh.rotation.x=-Math.PI/2;
    mesh.position.set(x+dz/len*width*.48*side,.107,z-dx/len*width*.48*side);
    mesh.renderOrder=2;streetArt.add(mesh);
  }
  groundStrip(flatFoot[2],flatFoot[3],1.45,1);
  groundStrip(towerFoot[0],towerFoot[1],1.25,1);
  groundStrip(bankFoot[8],bankFoot[0],1.45,1);
  const streetsideFallback=newGroup("Damen | fallback sidewalk racks");
  const rack=new d({color:0x39423f,roughness:.58,metalness:.27});
  for(const x of [11.8,12.52,13.24]){
    queue(streetsideFallback,rack,x,.51,5.92,.044,.82,.045);
    queue(streetsideFallback,rack,x,.51,6.27,.044,.82,.045);
    queue(streetsideFallback,rack,x,.92,6.10,.048,.046,.39);
  }
  const canopyFittings=newGroup("Damen platform | pressed plates and fixture collars");
  const canopyPaint=new d({color:0xbcbfb1,roughness:.75,metalness:.16});
  for(const x of [-5.28,5.28]){
    for(const side of [-1,1]) for(let z=-19.5;z<=20;z+=5){
      queue(canopyFittings,canopyPaint,x+side*1.26,6.72,z-.50,.29,.10,.30);
      for(const nx of [-.085,.085])for(const nz of [-.088,.088])
        queue(canopyFittings,trimShade,x+side*1.26+nx,6.774,z-.50+nz,.025,.021,.025);
      queue(canopyFittings,canopyPaint,x+side*1.26,9.40,z-.5,.19,.32,.30);
    }
    for(let z=-20;z<=20;z+=5){
      for(const dz of [-.60,.60])queue(canopyFittings,canopyPaint,x,9.443,z+dz,.21,.10,.073);
    }
  }
  // A compact, visual-only street-level art pass. Building shells and collision
  // remain unchanged; these shop interiors are shallow, fictional display boxes.
  const streetLife=newGroup("Damen street life | shop windows and public sidewalk");
  const decorMotion=[], StreetBox=u;
  const streetsMat=(color,roughness=.86,metalness=0)=>new d({color,roughness,metalness});
  const transom=streetsMat(0x3d4844,.63,.18), greenPaint=streetsMat(0x415d51,.68,.12);
  const driedPaint=streetsMat(0x773f36,.73,.08), blackPaint=streetsMat(0x363835,.82,.14);
  const agedBrass=streetsMat(0x8c7354,.51,.43), dirtyStone=streetsMat(0x8c826f,.91);
  const glazedPoster=(seed,headline,small,palette)=>new d({map:C(300,200,(c,w,h)=>{
    c.fillStyle=palette[0];c.fillRect(0,0,w,h);
    c.fillStyle=palette[1];c.fillRect(7,7,w-14,h-14);
    c.fillStyle=palette[0];c.fillRect(11,11,w-22,h-22);
    const rng=streetRand(seed);
    for(let i=0;i<1300;i++){
      c.globalAlpha=.028+rng()*.15;c.fillStyle=i%2?"#fff4d3":"#211e1b";
      c.fillRect(rng()*w,rng()*h,1+rng()*4,1+rng()*3);
    }
    c.globalAlpha=1;c.strokeStyle=palette[1];c.lineWidth=2;
    c.beginPath();c.moveTo(34,72);c.lineTo(w-34,72);c.moveTo(34,132);c.lineTo(w-34,132);c.stroke();
    c.fillStyle=palette[1];c.textAlign="center";c.textBaseline="middle";
    c.font="bold 39px Georgia";c.fillText(headline,w/2,102,w-56);
    c.font="bold 15px Georgia";c.fillText(small,w/2,156,w-75);
    c.font="14px sans-serif";c.fillText("WICKER PARK  •  CHICAGO",w/2,45,w-65);
  }),color:0xf2e9d5,roughness:.81});
  function streetRand(seed){return()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;}
  function display(seed,type){
    const tex=C(384,384,(ctx,w,h)=>{
      const rng=streetRand(seed);
      const grad=ctx.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,"#5d554a");grad.addColorStop(.47,"#2e3230");grad.addColorStop(1,"#171c1b");
      ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
      for(let i=0;i<3;i++){
        const x=59+i*120+14*rng(),y=26+i%2*19;
        const lamp=ctx.createRadialGradient(x,y+37,1,x,y+37,76);
        lamp.addColorStop(0,type===0?"rgba(248,183,108,.76)":"rgba(231,174,119,.63)");
        lamp.addColorStop(1,"rgba(211,145,80,0)");ctx.fillStyle=lamp;ctx.fillRect(x-76,y-40,155,150);
        ctx.strokeStyle="#b39e78";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x,y+14);ctx.stroke();
        ctx.fillStyle="#d4b78a";ctx.beginPath();ctx.ellipse(x,y+20,19,6,0,0,Math.PI*2);ctx.fill();
      }
      const hues=type===0?["#a47b52","#708171","#86614c","#a69372","#73585a"]:["#987e6f","#907355","#768383","#af9368","#6a7668"];
      if(type===0){
        for(let row=0;row<4;row++){
          const y=129+row*54;
          ctx.fillStyle="#201e1b";ctx.fillRect(25,y+39,w-48,14);
          ctx.fillStyle="#8b6751";ctx.fillRect(25,y+39,w-48,3);
          for(let x=41;x<w-34;){
            const b=8+rng()*22,bh=17+rng()*25;x+=2+rng()*7;
            ctx.fillStyle=hues[Math.min(4,Math.floor(rng()*5))];ctx.fillRect(x,y+38-bh,b,bh);
            ctx.fillStyle="rgba(245,209,164,.28)";ctx.fillRect(x+2,y+40-bh,b-4,2);x+=b;
          }
        }
      }else if(type===1){
        // Original prints in a lit paper and ceramics display.
        ctx.fillStyle="#877867";ctx.fillRect(31,105,319,208);
        for(const [i,box] of [[0,[64,126,73,92]],[1,[162,117,85,124]],[2,[264,133,51,73]]]){
          const [x,y,W,H]=box;
          ctx.fillStyle="#443830";ctx.fillRect(x-4,y-3,W+11,H+10);
          ctx.fillStyle="#e7d9b9";ctx.fillRect(x,y,W,H);
          ctx.fillStyle=hues[i];ctx.fillRect(x+8,y+9,W-16,H-18);
          for(let k=0;k<4;k++){
            ctx.fillStyle=hues[(i+k+2)%5];ctx.beginPath();ctx.arc(x+W*(.2+k*.18),y+H*(.40+k*.085),H*(.21-k*.036),0,Math.PI*2);ctx.fill();
          }
        }
        for(let j=0;j<3;j++){
          const x=62+j*105,y=260+j%2*13;
          ctx.fillStyle="#302c27";ctx.fillRect(x,y+28,68,42);
          ctx.fillStyle="#9e8061";ctx.fillRect(x-2,y+24,74,7);
          ctx.fillStyle=hues[j];ctx.beginPath();ctx.ellipse(x+31,y+10,13+j*2,17-j*2,0,0,Math.PI*2);ctx.fill();
          ctx.fillStyle="#ded0ad";ctx.beginPath();ctx.ellipse(x+30,y-1,8+j,2,0,0,Math.PI*2);ctx.fill();
        }
      }else{
        // The corner cafe has a walnut counter, menu and small table silhouettes.
        ctx.fillStyle="#624b3b";ctx.fillRect(28,125,328,149);
        ctx.fillStyle="#34433e";ctx.fillRect(185,125,137,68);
        ctx.fillStyle="#d9c6a1";ctx.font="bold 17px Georgia";ctx.fillText("COFFEE & TEA",196,148);
        for(let j=0;j<4;j++){ctx.fillStyle="#a79b7d";ctx.fillRect(196,157+j*6,38+j%2*11,2);ctx.fillRect(291,157+j*6,18,2);}
        ctx.fillStyle="#9b7350";ctx.fillRect(33,224,317,10);ctx.fillStyle="#4a372d";ctx.fillRect(46,235,293,109);
        for(let j=0;j<18;j++){ctx.fillStyle=j%2?"#604638":"#786044";ctx.fillRect(53+j*15,239,9,100);}
        ctx.fillStyle="#bbb2a1";ctx.fillRect(64,190,60,25);ctx.fillStyle="#646664";ctx.fillRect(89,171,15,19);
        for(let j=0;j<3;j++){
          const x=83+j*99,y=279+j%2*9;ctx.fillStyle="#282b28";
          ctx.beginPath();ctx.ellipse(x,y,29,7,0,0,Math.PI*2);ctx.fill();ctx.fillRect(x-3,y,6,81);
          ctx.fillRect(x+33,y-28,5,65);ctx.fillRect(x+19,y+22,25,5);
        }
      }
      // Soft sky reflections over a display, not an opaque gray-blue rectangle.
      const reflect=ctx.createLinearGradient(0,0,w*.82,h);
      reflect.addColorStop(0,"rgba(176,207,218,.38)");reflect.addColorStop(.27,"rgba(166,196,210,.16)");
      reflect.addColorStop(.61,"rgba(169,194,215,.06)");reflect.addColorStop(1,"rgba(108,138,154,.22)");
      ctx.fillStyle=reflect;ctx.fillRect(0,0,w,h);
      for(let i=0;i<3;i++){
        const x=23+i*111;ctx.fillStyle="rgba(208,225,220,.075)";
        ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+20,0);ctx.lineTo(x-43,h);ctx.lineTo(x-52,h);ctx.fill();
      }
    });
    return new d({map:tex,roughness:.48,metalness:.06,emissive:0x8b633e,emissiveIntensity:.035});
  }
  const pavementTex=C(512,512,(ctx,w,h)=>{
    const rng=streetRand(961);
    const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,"#ada696");bg.addColorStop(.56,"#bdb5a4");bg.addColorStop(1,"#a8a397");
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    for(let i=0;i<7100;i++){
      ctx.globalAlpha=.035+rng()*.15;ctx.fillStyle=i%3?"#eee4d0":"#302c28";ctx.fillRect(rng()*w,rng()*h,1+rng()*3,.5+rng()*2);
    }
    ctx.globalAlpha=1;
    for(let i=1;i<4;i++){
      const y=i*128;ctx.fillStyle="#7f796d";ctx.fillRect(0,y,w,2);
      ctx.fillStyle="#cfc8b7";ctx.fillRect(0,y+2,w,1);
      for(let j=0;j<4;j++){
        const x=j*154+(i%2)*78;ctx.fillStyle="#898375";ctx.fillRect(x,y-126,2,126);
        ctx.fillStyle="rgba(75,64,51,.08)";ctx.fillRect(x+2,y-120,21,115);
      }
    }
    for(let i=0;i<20;i++){
      const x=rng()*w,y=rng()*h,r=3+rng()*42;
      const stain=ctx.createRadialGradient(x,y,1,x,y,r);stain.addColorStop(0,"rgba(106,79,51,.21)");stain.addColorStop(1,"rgba(106,79,51,0)");
      ctx.fillStyle=stain;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    ctx.strokeStyle="rgba(80,73,63,.35)";ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(90,257);ctx.lineTo(108,280);ctx.lineTo(120,297);ctx.lineTo(114,318);ctx.lineTo(137,348);ctx.stroke();
  });
  const patchedPavers=new d({map:pavementTex,bumpMap:pavementTex,bumpScale:.055,roughness:.94,color:0xdcd6c6,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const shopViews=[display(18,0),display(569,1),display(131,2)];
  const signs=[
    glazedPoster(19,"PRINT ROOM","ARTIST EDITIONS",["#31494b","#d5c5a0"]),
    glazedPoster(361,"NORTH AV","COFFEE & TEA",["#4c3b36","#f4d7a6"]),
    glazedPoster(53,"FIELD NOTES","A SMALL WINDOW SHOW",["#405845","#e5d7ae"])
  ];
  const signPoles=[];
  function groundAt(x,z,w,L,yaw){
    const plane=new m(new ExteriorPlane(w,L),patchedPavers);
    plane.rotation.order="YXZ";plane.rotation.y=yaw;plane.rotation.x=-Math.PI/2;
    plane.position.set(x,.1035,z);plane.receiveShadow=true;streetLife.add(plane);
  }
  // Only exteriors, no real advertising or building access data. Details kept behind existing colliders.
  function streetfront(foot,side,theme,visited){
    const pts=foot;
    faces(streetLife,pts,(put,len,id,t,nx,nz)=>{
      if(id!==side||len<4)return;
      const [ax,az]=pts[id],[bx,bz]=pts[(id+1)%pts.length],dx=(bx-ax)/len,dz=(bz-az)/len;
      const yaw=-Math.atan2(dz,dx);
      const bays=Math.max(2,Math.round(len/2.35)),p=len/bays;
      const trim=[greenPaint,driedPaint,transom][theme];
      for(let b=0;b<bays;b++){
        const u=p*(b+.5),wide=p*.68;
        put(u,1.61,wide,2.42,.15,blackPaint,.115);
        put(u,1.58,wide-.13,2.14,.037,shopViews[(b+theme)%shopViews.length],.209);
        for(const k of [-1,1]){
          put(u+k*wide*.49,1.58,.067,2.25,.14,trim,.23);
          put(u+k*wide*.25,1.58,.039,2.21,.063,trim,.237);
        }
        put(u,1.13,wide,.075,.15,trim,.243);
        put(u,2.27,wide,.083,.18,trim,.245);
        put(u,.53,wide+.16,.19,.31,dirtyStone,.195);
        put(u,.41,wide+.09,.063,.30,darkTerra,.215);
        put(u,2.77,wide+.035,.18,.23,cleanCut,.205);
        if(b%2===0){
          put(u,2.91,wide+.04,.27,.15,trim,.226);
          put(u,2.91,wide-.10,.196,.045,signs[(b+theme)%3],.317);
        }else{
          put(u+.22,.94,.31,.25,.046,signs[(b+theme)%3],.312);
          put(u+.44,1.28,.032,.12,.09,agedBrass,.31);
        }
        if(b%2===0&&visited){
          // Box awning with thin visible rolled piping and uneven canvas.
          let shade=new m(new StreetBox(wide+.09,.064,.89),theme===0?trim:driedPaint);
          shade.position.set(ax+dx*u+nx*.55,2.59,az+dz*u+nz*.55);shade.rotation.order="YXZ";
          shade.rotation.y=yaw;shade.rotation.x=.15;shade.castShadow=true;streetLife.add(shade);
          put(u,2.50,wide+.08,.117,.052,theme===0?trim:driedPaint,.990);
          put(u,2.443,wide+.08,.02,.035,agedBrass,1.023);
        }
        if(b===0||b===bays-1){
          put(u,3.19,.052,.08,.059,agedBrass,.19);
          put(u,3.12,.17,.13,.221,trim,.29);
          put(u,3.029,.114,.030,.148,fixtureGlow,.29);
        }
      }
      const px=ax+dx*len*.52+nx*1.01,pz=az+dz*len*.52+nz*1.01;
      groundAt(px,pz,len*.90,1.83,yaw);
      if(visited&&len>5){
        signPoles.push({x:ax+dx*len*.84+nx*.72,z:az+dz*len*.84+nz*.72,yaw});
        const light=new se(0xffbd80,1.75,6.4,1.85);light.position.set(px,2.20,pz);streetLife.add(light);
      }
    });
  }
  streetfront(flatFoot,2,0,true);
  streetfront(flatFoot,4,1,true);
  streetfront(bankFoot,7,2,false);
  streetfront(bankFoot,8,2,false);
  // A few deliberately clustered details read as an occupied street, not scattered props.
  const leafMat=[streetsMat(0x57653b),streetsMat(0x657647),streetsMat(0x7a7746),streetsMat(0x817750)];
  const planter=streetsMat(0x64645c,.86),dirt=streetsMat(0x3d382b,.99);
  const seedLeaves=streetRand(338);
  // Tapered, bent leaves rather than cubes. Three instanced plants with soft hue shifts.
  const leafShape=new ExteriorShape();
  leafShape.moveTo(0,0);leafShape.quadraticCurveTo(.072,.073,.072,.16);
  leafShape.quadraticCurveTo(.033,.149,.011,.078);
  leafShape.quadraticCurveTo(-.026,.113,-.071,.126);
  leafShape.quadraticCurveTo(-.056,.044,0,0);leafShape.closePath();
  const leafGeo=new ExteriorExtrude(leafShape,{depth:.007,curveSegments:3,bevelEnabled:false});
  const leaves=new c(leafGeo,streetsMat(0x839368,.88),144);
  const sprig=new re();let sprigId=0;
  for(const [x,z,yaw] of [[-14.40,-21.36,1.56],[-14.35,-15.65,1.56],[18.05,-18.70,1.56]]){
    queue(streetLife,planter,x,.27,z,1.05,.4,.52,yaw);
    queue(streetLife,dirt,x,.478,z,.94,.021,.42,yaw);
    for(let j=0;j<48;j++){
      const xx=(seedLeaves()-.5)*.35,zz=(seedLeaves()-.5)*.89,yy=.478+seedLeaves()*.07;
      const scale=.56+seedLeaves()*.87;
      sprig.position.set(x+xx,yy,z+zz);sprig.rotation.set((seedLeaves()-.52)*.95,seedLeaves()*6.28,(seedLeaves()-.5)*1.2);
      sprig.scale.setScalar(scale);sprig.updateMatrix();
      leaves.setMatrixAt(sprigId,sprig.matrix);
      leaves.setColorAt(sprigId++,new h([0x4b603a,0x729354,0x9caa68,0x668044][j%4]));
    }
  }
  leaves.computeBoundingSphere();leaves.receiveShadow=true;streetLife.add(leaves);
  for(const y of signPoles){
    const stand=new s();stand.position.set(y.x,.102,y.z);stand.rotation.y=y.yaw;streetLife.add(stand);
    const siding=new m(new u(.46,.5,.038),signs[1]);siding.position.set(0,.47,.12);siding.rotation.x=.26;stand.add(siding);
    const backing=new m(new u(.49,.54,.032),agedBrass);backing.position.set(0,.46,-.01);backing.rotation.x=-.25;stand.add(backing);
    for(const x of [-.204,.204])for(const z of [-.12,.13])Z(stand,blackPaint,x,.29,z,.04,.58,.04,false,false);
  }
  const rubbish=[new d({color:0xd6c5a1,roughness:.95}),new d({color:0x847e66,roughness:.98}),new d({color:0xc69b6f,roughness:.89})];
  const grit=streetRand(201);
  for(const [x,z] of [[-13.1,-19.9],[-13.9,-12.6],[17.42,-18.87],[-7.25,4.65],[7.14,5.95]]){
    for(let k=0;k<11;k++)queue(streetLife,rubbish[k%3],x+(grit()-.5)*1.1,.110,z+(grit()-.55)*1.95,.022+grit()*.13,.005,.022+grit()*.082,grit()*6.28);
  }
  // Thin street pennants stir just enough to break the static look. No sim or collision.
  for(const [x,z,yaw] of [[-14.90,-20.2,Math.PI/2],[-14.90,-14.7,Math.PI/2]]) {
    const pivot=new s();pivot.position.set(x,3.19,z);pivot.rotation.y=yaw;streetLife.add(pivot);
    Z(pivot,blackPaint,0,0,.16,.033,.036,.36,false,false);
    const banner=Z(pivot,signs[2],0,-.275,.307,.29,.61,.020,false,false);
    decorMotion.push({flag:banner,phase:x*2+z*.95});
  }
  const streetBirds=[];
  const birdBodyMat=streetsMat(0x6a6d69),wingMat=streetsMat(0x4c585a);
  const wingShape=new ExteriorShape();
  wingShape.moveTo(0,-.065);wingShape.lineTo(.139,-.074);wingShape.lineTo(.266,-.028);
  wingShape.lineTo(.295,.047);wingShape.lineTo(.205,.109);wingShape.lineTo(.085,.077);wingShape.lineTo(0,.045);wingShape.closePath();
  const wingGeometry=new ExteriorExtrude(wingShape,{depth:.018,bevelEnabled:false});
  wingGeometry.rotateX(-Math.PI/2);
  for(let i=0;i<5;i++){
    const bird=new s();
    const body=new m(new t(1,8,6),birdBodyMat);
    body.scale.set(.064,.052,.126); bird.add(body);
    const head=new m(new t(.046,8,6),birdBodyMat);
    head.position.set(0,.025,.09);bird.add(head);
    const wings=[-1,1].map(side=>{
      const joint=new s();const wing=new m(wingGeometry,wingMat);wing.scale.x=side;joint.add(wing);
      joint.position.x=side*.021;bird.add(joint);return joint;
    });
    streetLife.add(bird);streetBirds.push({bird,wings});
  }

  // Public-facing finish study only: private fictional circulation remains unchanged.
  const damenFine=newGroup("Damen v58 | tactile platform ornament");
  const porcelain=new d({color:0xc9cbb5,roughness:.79,metalness:.10});
  const agedBracket=new d({color:0x767d71,roughness:.69,metalness:.24});
  const gasket=new d({color:0x454a44,roughness:.94});
  const lampMask=C(320,96,(ctx,w,h)=>{
    ctx.fillStyle="#b5b7aa";ctx.fillRect(0,0,w,h);
    const glow=ctx.createLinearGradient(0,0,0,h);
    glow.addColorStop(0,"#dbdacc");glow.addColorStop(.44,"#fff5d9");glow.addColorStop(.73,"#ece5cc");glow.addColorStop(1,"#adab9c");
    ctx.fillStyle=glow;ctx.fillRect(8,8,w-16,h-16);
    for(let x=12;x<w-14;x+=11){ctx.fillStyle="rgba(91,88,73,.15)";ctx.fillRect(x,9,1,h-18);}
    ctx.fillStyle="rgba(255,251,238,.35)";ctx.fillRect(8,17,w-16,2);
  });
  const frost=new d({map:lampMask,color:0xdedbd0,emissive:0xffe9bd,emissiveIntensity:.24,roughness:.58});
  const warmTimber=new d({map:woodMap,bumpMap:woodMap,bumpScale:.014,color:0xaa9279,roughness:.78});
  const purlin=new d({map:paintMap,bumpMap:paintMap,bumpScale:.012,color:0xa2a497,metalness:.09,roughness:.78});

  // Recessed, frosted lamps and folded seams clipped to the existing canopy.
  for(const x of [-5.28,5.28]){
    for(let z=-20;z<=20;z+=5){
      if(!(x===-5.28&&z===-5)){
        queue(damenFine,gasket,x,9.475,z,.226,.084,1.57);
        queue(damenFine,porcelain,x,9.451,z,.209,.055,1.48);
        queue(damenFine,frost,x,9.415,z,.143,.022,1.299);
        for(const dz of [-.656,.656]){
          queue(damenFine,agedBracket,x,9.451,z+dz,.253,.049,.10);
          for(const tx of [-.081,.081])queue(damenFine,trimShade,x+tx,9.423,z+dz,.026,.019,.035);
        }
      }
      for(const side of [-1,1]){
        const px=x+side*1.26;
        queue(damenFine,porcelain,px,9.303,z,.22,.240,.231);
        queue(damenFine,gasket,px,9.193,z,.168,.022,.175);
        for(const dx of [-.073,.073])for(const dz of [-.073,.073]){
          queue(damenFine,agedBracket,px+dx,9.28,z+dz,.027,.033,.04);
        }
      }
    }
    for(const side of [-1,1]){
      const px=x+side*1.986;
      queue(damenFine,purlin,px,9.512,0,.145,.16,43.42);
      for(let z=-20;z<=20;z+=5){
        queue(damenFine,porcelain,px,9.45,z,.19,.069,.17);
        queue(damenFine,trimShade,px,9.415,z,.054,.026,.136);
      }
    }
  }

  // Distinct muted timetable-style prints; no real advertising or service guidance.
  const windowPrint=(title,sub,bg,accent,style)=>new d({map:C(384,564,(ctx,w,h)=>{
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=accent;ctx.fillRect(19,20,w-38,h-40);
    ctx.fillStyle=bg;ctx.fillRect(23,24,w-46,h-48);
    const seed=style*617+35;let k=seed;
    const random=()=>((k=Math.imul(k,1664525)+1013904223|0)>>>0)/4294967296;
    for(let j=0;j<1800;j++){
      ctx.globalAlpha=.03+random()*.13;ctx.fillStyle=j%2?"#201c19":"#e6d0a6";ctx.fillRect(random()*w,random()*h,1+random()*4,1+random()*2);
    }
    ctx.globalAlpha=1;ctx.textAlign="center";ctx.fillStyle=accent;
    ctx.font="700 18px sans-serif";ctx.fillText("WICKER PARK",w/2,72,w-64);
    ctx.font="700 52px Georgia";ctx.fillText(title,w/2,132,w-56);
    if(style===1){
      ctx.fillRect(62,365,260,5);ctx.fillRect(62,382,260,2);
      ctx.beginPath();ctx.arc(w/2,256,103,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=bg;ctx.beginPath();ctx.arc(w/2+59,226,73,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=accent;for(const x of [75,130,190,247,307])ctx.fillRect(x,331,9,37);
    }else{
      ctx.beginPath();ctx.moveTo(49,341);ctx.quadraticCurveTo(161,176,323,250);ctx.lineTo(323,353);ctx.lineTo(49,353);ctx.closePath();ctx.fill();
      ctx.fillStyle=bg;
      for(const x of [84,129,174,219,264]){ctx.beginPath();ctx.arc(x,352,17,Math.PI,0);ctx.fill();}
      ctx.fillStyle=accent;ctx.fillRect(52,371,273,2);
    }
    ctx.font="italic 24px Georgia";ctx.fillText(sub,w/2,436,w-59);
    ctx.font="700 14px sans-serif";ctx.fillText("A NEIGHBORHOOD PRINT SERIES",w/2,497,w-70);
  }),color:0xece1cf,roughness:.74});
  const prints=[windowPrint("AFTER DUSK","Small rooms, big songs","#2c4140","#deca9f",1),windowPrint("SIX CORNERS","An elevated street study","#805448","#e4cfa5",2)];
  const printCase=new d({color:0x333c37,roughness:.59,metalness:.25});
  const framePin=new d({color:0x9a8968,roughness:.49,metalness:.36});
  for(const [idx,z] of [[0,-13.9],[1,11.25]]){
    // Rail-mounted posts lift the panel above both crossbars; no overlap
    // between the sign face and a rail in the intended eye-level view.
    for(const zz of [z-.27,z+.27]){
      queue(damenFine,printCase,-7.241,7.77,zz,.065,1.27,.055);
      for(const yy of [w+.55,w+1.02]){
        queue(damenFine,agedBracket,-7.182,yy,zz,.168,.064,.103);
        queue(damenFine,framePin,-7.091,yy,zz,.028,.045,.052);
      }
    }
    queue(damenFine,printCase,-7.245,8.14,z,.088,.84,.79);
    queue(damenFine,prints[idx],-7.191,8.14,z,.018,.764,.675);
    for(const j of [-.321,.321])for(const iy of [-.357,.357])
      queue(damenFine,framePin,-7.18,8.14+iy,z+j,.018,.024,.025);
  }

  flush();
  // Decorative game prop authored in Blender. The GLB holds a local Cycles
  // bake; WebGL runs its normal physically-based material once per draw.
  // Keep the existing no-collision dimmer fallback until the asset validates.
  const cyclesFixtureReady=new CyclesFixtureLoader().loadAsync(
    new URL('./damen-canopy-fixture-f448f8ad5fde.glb',import.meta.url).href
  ).then(({scene})=>{
    const fixture=new s();fixture.name="Damen | Blender Cycles baked fixture";
    fixture.add(scene);fixture.updateMatrixWorld(true);
    const bounds=new te().setFromObject(fixture);
    const dimensions=bounds.getSize(new r());
    if(dimensions.x>dimensions.z)scene.rotation.y+=Math.PI/2;
    fixture.updateMatrixWorld(true);bounds.setFromObject(fixture);
    bounds.getSize(dimensions);
    if(![dimensions.x,dimensions.y,dimensions.z].every(v=>Number.isFinite(v)&&v>.015))return;
    const fit=Math.min(.34/dimensions.x,.26/dimensions.y,1.39/dimensions.z);
    if(!(fit>0&&fit<30))return;
    fixture.scale.setScalar(fit);fixture.updateMatrixWorld(true);bounds.setFromObject(fixture);
    const center=bounds.getCenter(new r());
    fixture.position.set(-5.28-center.x,9.62-bounds.max.y,-5-center.z);
    fixture.traverse(mesh=>{if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=true;}});
    X.add(fixture);
    vCyclesFallback.visible=false;
  }).catch(()=>{});

  const damenLegacyTrees=[];
  function streetTree(host,kit,x,y,z){
    const group=b(host,kit,x,y,z,false);
    const tones=[0x657666,0x6c7863,0x758264,0x5c7064], materials=new Map();
    let j0=0;
    group.traverse(child=>{
      if(!child.isMesh||!(child.material.alphaTest>.1))return;
      if(!materials.has(child.material)){
        child.material.color.set(tones[j0++%tones.length]);
        child.material.roughness=.88;
        child.material.alphaTest=.42;
        materials.set(child.material,true);
      }
    });
    damenLegacyTrees.push(group);
    return group;
  }
  const printshopFallback=new s();printshopFallback.name="Damen | fallback civic infill";X.add(printshopFallback);
  const oldRentalDecor=new s();oldRentalDecor.name="Damen | fallback generic rental stand";X.add(oldRentalDecor);
  (x(new s(), {
      x: 24,
      y: 0,
      z: -16,
      w: 10,
      h: 11.5,
      d: 12,
      wallMat: I,
      trimMat: V,
      glassMat: q,
      storefrontName: `SULTAN'S MARKET`,
      awningColor: 1985850,
      faceDir: `nx`,
      floors: 3,
      bays: 3,
      walls: Y,
    }),
    x(printshopFallback, {
      x: 24,
      y: 0,
      z: 2,
      w: 10,
      h: 11.5,
      d: 12,
      wallMat: Rt,
      trimMat: V,
      glassMat: q,
      storefrontName: `PRINTWORKS`,
      awningColor: 2897477,
      faceDir: `nx`,
      floors: 3,
      bays: 3,
      walls: Y,
    }),
    S(X, J, -7.2, 0, 5, 1, 0, !0),
    S(X, J, 7.2, 0, 5, -1, 0, !0),
    S(X, J, -7.2, 0, -9, 1, 0, !1),
    S(X, J, 7.2, 0, -9, -1, 0, !1),
    Se(X, J, -7.8, 0, 1.5, 0, !0),
    Se(X, J, 7.8, 0, -5.5, Math.PI, !1),
    streetTree(X,J,-13.5,0,8),
    streetTree(X,J,16,0,-6.5),
    streetTree(X,J,-15.5,0,-9.5),
    streetTree(X,J,16.2,0,6.8),
    Ye(X, J, 6.2, 0, 7.2, 0),
    Ye(X, J, 13.8, 0, 7.2, 0),
    nt(X, -7.4, 0, 7.5),
    he(X, J, -12.6, 0, -4.5, 0.08, 2770275, Y),
    he(X, J, -12.6, 0, 12, -0.04, 8136996, Y),
    he(X, J, 16.5, 0, -6.5, Math.PI, 3883592, Y),
    y(X, J, -14.8, 0.1, 14.5),
    y(X, J, -14.8, 0.1, 17.5),
    y(X, J, 18, 0.1, -1),
    y(X, J, 18, 0.1, 2.2),
    Qe(X, J, 7.8, 0, 7.4),
    Qe(X, J, 12.2, 0, 7.4),
    pe(X, J, 0.2, 0, -3.5),
    pe(X, J, -2.5, 0, 3.5),
    rt(X, 6.2, 0.1, 7.5, 26290, 0),
    rt(X, 6.8, 0.1, 7.5, 0xb82420, 0),
    He(X, J, O.x, O.y, O.z),
    Ke(X, J, -10.4, 0, -11.5, Math.PI / 2, `#50 DAMEN`, Y, be()),
    Ue(oldRentalDecor, J, 13.8, 0, 6.2, 0),
    at(X, J, 4.2, 0, 14.5, Math.PI / 2),
    at(X, J, 15.8, 0, 14.5, Math.PI / 2),
    at(X, J, -14.8, 0, 2.2, 0));
  let Vt = new d({ map: je(`Damen`), roughness: 0.28, metalness: 0.1 }),
    Ht = new d({
      map: ye(`Damen`, `2000W / 1600N · Damen / North / Milwaukee`),
      roughness: 0.22,
      emissive: new h(730680),
      emissiveIntensity: 0.35,
    }),
    Ut = new d({
      map: _e(`Damen / North / Milwaukee`, [
        `#50  Damen`,
        `#56  Milwaukee`,
        `#72  North`,
      ]),
      roughness: 0.3,
    }),
    Wt = new d({ map: Xe(), roughness: 0.4 }),
    Gt = new d({ map: et(), roughness: 0.26 }),
    Kt = new d({
      map: Ne(),
      roughness: 0.28,
      emissive: new h(667160),
      emissiveIntensity: 0.3,
    }),
    qt = new d({ map: Pe(), roughness: 0.38 });
  (Z(X, G, 10, 3.85, 8.05, 5.2, 1.92, 0.24, !1, !1),
    Z(X, Ht, 10, 3.85, 7.9, 4.95, 1.72, 0.08, !1, !1));
  let Jt = new d({ color: 41438, roughness: 0.3, metalness: 0.2 });
  (Z(X, G, -13.1, 1.15, -15.5, 0.12, 2.3, 0.12, !0, !1),
    Z(X, G, -12.1, 1.15, -15.5, 0.12, 2.3, 0.12, !0, !1),
    Z(X, Jt, -12.6, 2.32, -15.5, 1.24, 0.12, 0.24, !1, !1),
    Z(X, G, -12.6, 1.72, -15.5, 1.08, 1.12, 0.16, !0, !1),
    Z(X, Ut, -12.6, 1.72, -15.6, 1, 1, 0.04, !1, !1),
    Z(X, Ut, -12.6, 1.72, -15.4, 1, 1, 0.04, !1, !1),
    Z(X, Gt, 10, 2.71, 13.8, 2.1, .65, .08, false, false));
  for(const x of [9.19,10.81])
    Z(X,G,x,3.6,13.8,.057,1.18,.058,false,false);
  for (let e of [-12, 6])
    (Z(X, G, -5.2, 9.649999999999999, e, 0.14, 0.85, 2.9, !1, !1),
      Z(X, Vt, -5.28, 9.649999999999999, e, 0.06, 0.78, 2.76, !1, !1),
      Z(X, Vt, -5.12, 9.649999999999999, e, 0.06, 0.78, 2.76, !1, !1),
      Z(X, G, -5.2, 10.2, e - 1.1, 0.06, 0.45, 0.06, !1, !1),
      Z(X, G, -5.2, 10.2, e + 1.1, 0.06, 0.45, 0.06, !1, !1));
  // Visible wayfinding anchored to the stair steel, not floating in its opening.
  for(const x of [-9.46,-7.39]) {
    Z(X,G,x,w+1.28,-2.65,.10,2.52,.10,false);
    Z(X,G,x,w-.17,-2.65,.18,.38,.22,false);
  }
  Z(X,G,-8.425,w+2.5,-2.65,2.18,.09,.12,false);
  Z(X,Kt,-8.425,w+2.42,-2.57,1.8,.42,.085,false,false);
  const streetWayfinding = new d({
    map:C(512,144,(ctx,width,height)=>{
      ctx.fillStyle="#152a3a";ctx.fillRect(0,0,width,height);
      ctx.fillStyle="#f2d66b";ctx.fillRect(0,height-9,width,9);
      ctx.fillStyle="#f7f5e9";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="bold 54px sans-serif";ctx.fillText("SURVIVORS",width/2,height*.38);
      ctx.font="bold 32px sans-serif";ctx.fillText("STATION HOUSE  →",width/2,height*.73);
    }),roughness:.54});
  for(const x of [-7.1,-5.2]){
    Z(X,mt,x,.085,-15.55,.27,.17,.29);
    Z(X,G,x,1.18,-15.55,.09,2.36,.09,true);
  }
  Z(X,G,-6.15,2.15,-15.55,2.14,.59,.11);
  Z(X,streetWayfinding,-6.15,2.15,-15.61,2.03,.52,.03,false,false);
  const originalPoster=(label,subtitle,tone)=>C(384,512,(ctx,w,h)=>{
    ctx.fillStyle="#f2e7cf";ctx.fillRect(0,0,w,h);
    ctx.fillStyle=tone;ctx.fillRect(18,18,w-36,88);
    ctx.fillStyle="#f7eee0";ctx.font="bold 27px sans-serif";ctx.textAlign="center";
    ctx.fillText("NEIGHBORHOOD BOARD",w/2,70,w-58);
    ctx.fillStyle=tone;ctx.font="bold 43px sans-serif";ctx.fillText(label,w/2,194,w-48);
    ctx.lineWidth=5;ctx.strokeStyle=tone;ctx.strokeRect(60,226,w-120,120);
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(w/2,288,14+i*6,.08,Math.PI*1.8);ctx.stroke();}
    ctx.font="22px sans-serif";ctx.fillText(subtitle,w/2,393,w-48);
    ctx.font="16px sans-serif";ctx.fillText("FICTIONAL COMMUNITY NOTICE",w/2,457,w-58);
  });
  for(const z of [2.0,4.0]){
    const panel=new d({map:z===2.0?originalPoster("LITTLE PRESS NIGHT","Zines · prints · letterpress","#744531"):originalPoster("MEND & MAKE","Bring one thing to repair","#365245"),roughness:.67});
    for(const delta of [-.42,.42])
      Z(X,G,-7.09,w+.89,z+delta,.09,1.78,.09,false);
    Z(X,G,-7.10,w+1.45,z,.09,1.16,1.12,false);
    Z(X,panel,-7.042,w+1.45,z,.035,1.05,1.04,false,false);
  }
  let Qt = new d({ color: 0xebe8df, roughness: 0.85 }),
    $t = new d({ color: 0xe3b63a, roughness: 0.82 });
  for (let e of [-0.14, 0.14])
    (Z(X, $t, e, 0.012, -26, 0.1, 0.016, 26, !1, !1),
      Z(X, $t, e, 0.012, 26, 0.1, 0.016, 26, !1, !1));
  for (let e = -34; e < 34; e += 4.5)
    Math.abs(e) < 8 ||
      (Z(X, Qt, -4.2, 0.012, e, 0.12, 0.016, 2, !1, !1),
      Z(X, Qt, 4.2, 0.012, e, 0.12, 0.016, 2, !1, !1));
  let en = new d({ color: 0xdca822, roughness: 0.7 });
  for (let [e, t] of [
    [-9.8, -6.2],
    [9.8, -6.2],
    [-9.8, 6.2],
  ])
    Z(X, G, e, 0.018, t, 0.72, 0.025, 1.1, !1, !1);
  for (let [e, t] of [
    [-9.6, -15.2],
    [9.6, -15.2],
  ])
    Z(X, en, e, 0.02, t, 1.2, 0.025, 0.65, !1, !1);
  let tn = new g({ color: 1711652 });
  for (let e of [6.1, 6.35]) {
    let t = new oe([
      new r(-14.5, e, -10.5),
      new r(0, e - 0.35, -10.5),
      new r(14.5, e, -10.5),
    ]);
    X.add(new m(new a(t, 18, 0.022, 6, !1), tn));
  }
  let nn = new d({
      map: C(256, 256, (e, t, n) => {
        ((e.fillStyle = `#f8f6f0`),
          e.beginPath(),
          e.arc(t / 2, n / 2, 118, 0, Math.PI * 2),
          e.fill(),
          (e.strokeStyle = `#22262b`),
          (e.lineWidth = 10),
          e.stroke());
        for (let r = 0; r < 12; r++) {
          let i = (r / 12) * Math.PI * 2;
          (e.beginPath(),
            e.moveTo(t / 2 + Math.cos(i) * 86, n / 2 + Math.sin(i) * 86),
            e.lineTo(t / 2 + Math.cos(i) * 106, n / 2 + Math.sin(i) * 106),
            (e.lineWidth = r % 3 == 0 ? 7 : 4),
            e.stroke());
        }
        ((e.lineWidth = 8),
          e.beginPath(),
          e.moveTo(t / 2, n / 2),
          e.lineTo(t / 2 - 42, n / 2 - 44),
          e.stroke(),
          (e.lineWidth = 5),
          e.beginPath(),
          e.moveTo(t / 2, n / 2),
          e.lineTo(t / 2 + 54, n / 2 - 36),
          e.stroke());
      }),
      roughness: 0.2,
    }),
    rn = new m(new _(0.32, 0.32, 0.14, 24), nn);
  ((rn.rotation.z = Math.PI / 2),
    rn.position.set(-5.8, 9.149999999999999, -5.8),
    X.add(rn), Z(X,G,-5.8,9.76,-5.8,.08,.65,.08,false,false));
  (Z(X, G, 5.2, 1.55, 8.05, 1.08, 1.44, 0.1, !1, !1),
    Z(X, new d({map:Le(),roughness:.28}), 5.2, 1.55, 7.98, 0.98, 1.34, 0.04, !1, !1));
  for (let e of [-18, -4, 10])
    (Z(X, Wt, -3.45, 6.42, e, 0.06, 0.42, 0.84, !1, !1),
      Z(X, Wt, 3.45, 6.42, e, 0.06, 0.42, 0.84, !1, !1));
  (xe(X, J, -7.2, 0, 5, `WICKER PARK`, 1460856),
    xe(X, J, 7.2, 0, 5, `WICKER PARK`, 8136996),
    we(X, J, -6.5, w, -3.2),
    we(X, J, 13.2, 0.1, 7.5));
  let sn = new _(0.035, 0.04, 0.025, 8),
    cn = new c(sn, gt, 240),
    ln = 0;
  for (let e of [-3.52, 3.52])
    for (let t = -30; t < 30; t += 0.5)
      (Q.position.set(e, 6.63, t),
        Q.updateMatrix(),
        cn.setMatrixAt(ln++, Q.matrix));
  (X.add(cn),
    Z(X, G, -6.5, 2, 5.5, 0.1, 4, 0.1, !0),
    Z(
      X,
      new d({ map: We(`N DAMEN AVE`), roughness: 0.35 }),
      -6.5,
      3.8,
      5.5,
      1.4,
      0.34,
      0.06,
      !1,
      !1,
    ),
    Z(
      X,
      new d({ map: We(`W MILWAUKEE AVE`), roughness: 0.35 }),
      -6.5,
      3.4,
      5.5,
      0.06,
      0.34,
      1.6,
      !1,
      !1,
    ));
  const cyclesBenchAnchors=[];
  let un = new d({ map: L.map, color: 0xa07a4f, roughness: 0.65 });
  for (let e of [-8, 6, 18]) {
    let t = new s();
    (t.position.set(-5.8, w, e),
      Z(t, un, 0, 0.448, 0, 0.65, 0.107, 2.2),
      (() => {
        const seat=new c(new u(.087,.023,2.213),warmTimber,7), v=new re();
        for(let i=0;i<7;i++){
          v.position.set((i-3)*.092,.511,0);v.updateMatrix();
          seat.setMatrixAt(i,v.matrix);seat.setColorAt(i,new h([0xc1a991,0xd1bca3,0xab927c,0xd2bda5,0xb9a18c,0xc7b198,0xaa947e][i]));
        }
        seat.receiveShadow=true;t.add(seat);
      })(),
      Z(t, W, 0, 0.22, -0.8, 0.55, 0.44, 0.1),
      Z(t, W, 0, 0.22, 0.8, 0.55, 0.44, 0.1),
      X.add(t),
      cyclesBenchAnchors.push(t),
      xt.push({
        group: t,
        hit: new te(new r(-6.2, w, e - 1.15), new r(-5.4, 7.35, e + 1.15)),
        hp: 40,
        max: 40,
        glass: !1,
      }));
  }
  // Swap the visible shell only. These remain the same gameplay prop groups,
  // so resets, cover rules and existing hit boundaries are unchanged.
  const cyclesBenchReady=new CyclesFixtureLoader().loadAsync(
    new URL('./damen-timber-bench-37bd06dda84b.glb',import.meta.url).href
  ).then(({scene})=>{
    const fitted=new s();fitted.add(scene);fitted.updateMatrixWorld(true);
    const bounds=new te().setFromObject(fitted),scale=bounds.getSize(new r());
    if(scale.x>scale.z)scene.rotation.y+=Math.PI*.5;
    fitted.updateMatrixWorld(true);bounds.setFromObject(fitted);bounds.getSize(scale);
    if(![scale.x,scale.y,scale.z].every(v=>Number.isFinite(v)&&v>.018))return;
    // Respect the old prop footprint rather than borrowing the real platform spacing.
    fitted.scale.set(.64/scale.x,Math.min(1,.738/scale.y),2.194/scale.z);
    fitted.updateMatrixWorld(true);bounds.setFromObject(fitted);
    const center=bounds.getCenter(new r());
    fitted.position.set(-center.x,.004-bounds.min.y,-center.z);
    fitted.traverse(mesh=>{
      if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=true;}
    });
    const contactMap=C(192,192,(ctx,w,h)=>{
      ctx.save();ctx.scale(1,1);ctx.translate(w/2,h/2);
      const grad=ctx.createRadialGradient(0,0,10,0,0,89);
      grad.addColorStop(0,"rgba(24,22,20,.37)");
      grad.addColorStop(.53,"rgba(26,24,22,.15)");
      grad.addColorStop(1,"rgba(26,24,22,0)");
      ctx.fillStyle=grad;ctx.fillRect(-w/2,-h/2,w,h);ctx.restore();
    });
    const shadeMat=new g({map:contactMap,transparent:true,depthWrite:false,opacity:.62,polygonOffset:true,polygonOffsetFactor:-2});
    const shadeGeo=new ExteriorPlane(.80,2.31);
    for(const [i,seat] of cyclesBenchAnchors.entries()){
      const replacement=fitted.clone(true);replacement.name="Damen | Cycles-baked timber bench "+(i+1);
      const originals=seat.children.slice();
      const ground=new m(shadeGeo,shadeMat);ground.rotation.x=-Math.PI*.5;
      ground.position.y=.020;ground.renderOrder=1;ground.name="Bench soft contact shadow";
      seat.add(ground,replacement);
      for(const child of originals)child.visible=false;
    }
  }).catch(()=>{});

  let dn = new d({ color: 7304313, roughness: 0.86 }),
    fn = new d({ color: 5396316, roughness: 0.92 });
  for (let e of [-7.4, 7.4]) {
    let t = new m(new u(0.28, 0.16, 62), dn);
    (t.position.set(e, 0.08, -6), (t.receiveShadow = !0), X.add(t));
  }
  for (let e = -28; e <= 22; e += 3) {
    let t = new m(new u(8.5, 0.02, 0.045), fn);
    (t.position.set(11.8, 0.012, e), X.add(t));
  }
  const utility=new d({color:0x2a343a,roughness:.55,metalness:.72});
  for (const x of [-2.8,2.8]) {
    const conduit=new m(new _(0.055,0.055,54,8),utility);
    conduit.rotation.x=Math.PI*.5;
    conduit.position.set(x,5.28,-4);
    X.add(conduit);
    for(const z of [-30,-20,-10,0,10,20]){
      Z(X,utility,x,5.63,z,.065,.74,.065,false,false);
      Z(X,utility,x,5.96,z,.24,.095,.18,false,false);
    }
  }
  const fixture=new g({color:0xffd280,toneMapped:false});
  for(const z of [-20,-10,0,10]){
    Z(X,utility,0,5.53,z,.1,.86,.1,false,false);
    const shade=new m(new ee(.22,.16,10),utility);
    shade.position.set(0,5.12,z);
    const bulb=new m(new t(.08,8,8),fixture);
    bulb.position.set(0,5.04,z);
    X.add(shade,bulb);
  }
  // Original decorative exterior; the v57.5 fallback created and registered
  // the exact same wall box. Hide it only when a finite bounded GLB fits.
  const cyclesStreetsideReady=new CyclesFixtureLoader().loadAsync(
    new URL('./damen-streetside-9445b721e949-9445b721e949.glb',import.meta.url).href
  ).then(({scene})=>{
    const detail=new s();detail.name="Damen | Cycles streetside bike and fittings";
    scene.rotation.y=Math.PI*.5;detail.add(scene);detail.updateMatrixWorld(true);
    const bound=new te().setFromObject(detail),size=bound.getSize(new r());
    if(![size.x,size.y,size.z].every(v=>Number.isFinite(v)&&v>.03)||size.x>1.55||size.z>2.22||size.y>1.42)return;
    if(size.x>1.28){detail.scale.x=1.28/size.x;detail.updateMatrixWorld(true);bound.setFromObject(detail);}
    const center=bound.getCenter(new r());
    // Maintain a clear visual gap from the existing brick apron and column.
    detail.position.set(12.19-center.x,.102-bound.min.y,2.20-center.z);
    detail.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true;m.raycast=()=>{};}});
    X.add(detail);streetsideFallback.visible=false;
  }).catch(()=>{});
  // Replace a stock rental object that overlaps the red bicycle. The new
  // decorative sign stands to its side, with no new collisions or interaction.
  const damenElmReady=plantElm580(CyclesFixtureLoader,X,damenLegacyTrees.map((stock,j)=>({
    stock,ground:.10,yaw:[.71,1.78,3.14,0][j],scale:[[.86,.86,.84],[.83,.91,.79],[.94,.92,.86],[.83,.86,.44]][j]
  })),{Bounds:te,Vector:r,paint:C,Plane:ExteriorPlane,Mesh:m,Basic:g,name:"Damen"});

  // Original small-scale street dressing. Existing fictional station geometry, routes and game rules are untouched.
  const livedStreetReady586=new CyclesFixtureLoader().loadAsync(new URL('./damen-lived-76007aa8a667.glb',import.meta.url).href).then(({scene})=>{
    const shadeMap=C(128,128,(ctx,W,H)=>{
      const fade=ctx.createRadialGradient(W/2,H/2,4,W/2,H/2,W*.48);
      fade.addColorStop(0,"rgba(25,22,20,.38)");fade.addColorStop(.5,"rgba(25,22,20,.20)");
      fade.addColorStop(1,"rgba(25,22,20,0)");ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
    });
    const shadeMat=new g({map:shadeMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    for(const [id,x,z,yaw,sw,sd] of [["PrintCart",-14.24,-18.70,Math.PI/2,1.84,.82],["FlowerRack",-14.27,-13.96,Math.PI/2,1.22,.68]]){
      const authored=scene.getObjectByName(id);
      if(!authored)throw Error("Missing original fixture "+id);
      authored.position.set(0,0,0);
      const anchor=new s();
      anchor.name="Damen | Street detail · "+id;
      anchor.position.set(x, .104,z);anchor.rotation.y=yaw;
      const fit=new te().setFromObject(authored,true),dim=fit.getSize(new r());
      if(![dim.x,dim.y,dim.z].every(n=>Number.isFinite(n)&&n>.04&&n<3.4))throw Error("Invalid fixture bounds "+id+" "+dim.toArray());
      authored.position.y=-fit.min.y;
      authored.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
      const shade=new m(new ExteriorPlane(sw,sd),shadeMat);
      shade.rotation.x=-Math.PI/2;shade.position.y=.009;
      shade.renderOrder=1;
      anchor.add(authored,shade);X.add(anchor);
    }
  }).catch(error=>console.warn("Damen street details not available",error));
  const bikeInformationReady=new CyclesFixtureLoader().loadAsync(
    new URL('./damen-bike-information-stand-3782bb2d9446.glb',import.meta.url).href
  ).then(({scene})=>{
    const sign=new s();sign.name="Damen | bronze and enamel bicycle information stand";
    scene.rotation.y=-Math.PI*.5;sign.add(scene);sign.updateMatrixWorld(true);
    const bound=new te().setFromObject(sign),dim=bound.getSize(new r());
    if(![dim.x,dim.y,dim.z].every(x=>Number.isFinite(x)&&x>.04)||dim.x>.47||dim.z>.70||dim.y>1.65)return;
    const mid=bound.getCenter(new r());
    sign.position.set(13.39-mid.x,.101-bound.min.y,2.20-mid.z);
    sign.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
    const contact=C(128,128,(ctx,W,H)=>{
      const fade=ctx.createRadialGradient(W/2,H/2,4,W/2,H/2,W/2);
      fade.addColorStop(0,"rgba(28,24,18,.44)");fade.addColorStop(.46,"rgba(25,22,19,.23)");
      fade.addColorStop(1,"rgba(25,22,19,0)");ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
    });
    const cast=new m(new ExteriorPlane(.77,.91),new g({map:contact,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));
    cast.position.set(13.39,.106,2.20);cast.rotation.x=-Math.PI/2;cast.renderOrder=1;X.add(cast);
    X.add(sign);oldRentalDecor.visible=false;
  }).catch(error=>console.warn("Damen bicycle stand not available",error));
  const cyclesPrintshopReady=new CyclesFixtureLoader().loadAsync(
    new URL('./damen-printworks-857540f77498-857540f77498.glb',import.meta.url).href
  ).then(({scene})=>{
    const fitted=new s();fitted.name="Damen | Cycles-baked Printworks infill";
    scene.rotation.y=-Math.PI*.5;
    fitted.add(scene);fitted.updateMatrixWorld(true);
    const box=new te().setFromObject(fitted),size=box.getSize(new r());
    if(![size.x,size.y,size.z].every(v=>Number.isFinite(v)&&v>.1))return;
    fitted.scale.set(10/size.x,11.5/size.y,12/size.z);
    fitted.updateMatrixWorld(true);box.setFromObject(fitted);
    const center=box.getCenter(new r());
    fitted.position.set(24-center.x,.01-box.min.y,2-center.z);
    fitted.traverse(mesh=>{
      if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=true;mesh.raycast=()=>{};}
    });
    X.add(fitted);printshopFallback.visible=false;
  }).catch(()=>{});
  const distantMasonry=new d({color:0xaf9685,roughness:.94});
  const distantStone=new d({color:0xb5a996,roughness:.94});
  // Non-hero, low neighborhood massing only. No asserted downtown silhouettes.
  const silhouetteFallback=new s();silhouetteFallback.name="Damen | fallback background";X.add(silhouetteFallback);
  for(const [x,z,width,height,deep,material] of [[-20,-44,14,11,10,distantMasonry],[22,-42,16,10,11,distantStone],[-18,-56,18,10,10,distantStone],[20,-58,16,9,10,distantMasonry]])
    Z(silhouetteFallback,material,x,height*.5,z,width,height,deep,false,false);
  let bn = new g({
      color: 1053464,
      transparent: !0,
      opacity: 0.4,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
    }),
    xn = new f(1.05, 16),
    Sn = new _(0.68, 0.74, 0.14, 8),
    Cn = new d({ color: 2369582, roughness: 0.68, metalness: 0.74 }),
    wn = new _(0.58, 0.65, 0.34, 12),
    Tn = new d({ color: 6053990, roughness: 0.92, metalness: 0.05 });
  for (let e = -40; e <= 40; e += 10)
    for (let t of [-3.65, 3.65]) {
      let n = new m(xn, bn);
      ((n.rotation.x = -Math.PI * 0.5), n.position.set(t, 0.015, e));
      let r = new m(Sn, Cn);
      r.position.set(t, 0.07, e);
      let i = new m(wn, Tn);
      (i.position.set(t, 0.3, e), X.add(n, r, i));
    }
  (((model)=>{
      // The common decorative bus asset placed square inserts over each tire.
      // Inset the inserts; keep the bus position and all wheel geometry.
      for(const mesh of model.children){
        const box=mesh.geometry?.parameters;
        if(box?.width===.24&&box.height===.62&&box.depth===1.16)
          mesh.position.x=Math.sign(mesh.position.x)*1.01;
      }
      return model;
    })(Be(X, J, 11.4, 0, -21, 0, `50`, `DAMEN NORTH`)),
    0);
  for (let [e, t] of [
    [-13.5, 8],
    [16, -6.5],
    [-15.5, -9.5],
    [16.2, 6.8],
  ])
    ge(X, J, e, 0, t);
  return (
    ve(X, -9.6, 0, -11.4, Math.PI * 0.5),
    me(X, J, -9.6, 0, 2.8, Math.PI * 0.5),
    Oe(X, J, -5.6, 9.45, -10.5, 0),
    Oe(X, J, -5.6, 9.45, 6.5, Math.PI),
    tt(X, J, -4.2, 9.55, -2),
    tt(X, J, 4.2, 9.55, 12),
    it(X, J, -5.2, w, 0.2, Math.PI * 0.5),
    it(X, J, -10.8, 0, 0.4, Math.PI * 0.5),
    Ee(X, new Set([...xt.map((e) => e.group),printshopFallback,silhouetteFallback,streetsideFallback,oldRentalDecor,...damenLegacyTrees])),
    {
      id: `damen`,
      name: `Damen`,
      title: `DAMEN<br>NORTH / MILWAUKEE`,
      tagline: `WICKER PARK · 2026`,
      objective: `Defend the 1895 brick station house<br>below the Damen / North / Milwaukee viaduct.`,
      unit: `CTA BODY 4 X26103107`,
      footer: `DAMEN · BLUE LINE RECONSTRUCTION`,
      far: 460,
      walls: Y,
      props: xt,
      gate: O,
      train: { x: -1.9, y: w, stop: 0, title: -2, approach: 70.7 },
      survivors: [
        [8, 0, 19.2],
        [10, 0, 19.6],
        [12, 0, 19.2],
      ],
      extras: [
        [-5.2, w, -14],
        [-5.2, w, 14],
        [-10.5, 0, -4],
        [6.2, 0, 4],
      ],
      start:
        new URLSearchParams(location.search).get(`view`) === `street`
          ? { at: [-10.5,0,-10.5], yaw: -1.2, pitch: .02 }
          : { at: [-4.9,w,-2.4], yaw: 2.11, pitch: -.055 },
      benchmark: { at: [-5.4, 8.15, -8], yaw: -0.35, pitch: -0.1 },
      floor(x,z,y) {
        const rise=k(z);
        if(A(x,z) && y >= rise-.64) return rise;
        if(y>w-1.75 && (platform(x,z)||upperLanding(x,z))) return w;
        return 0;
      },
      outside(x,z,y) {
        if(Math.abs(x)>30 || z<-28 || z>30) return true;
        if(y<=w-1.75) return false;
        return !(A(x,z)||platform(x,z)||upperLanding(x,z));
      },
      ceiling:(x,z,y)=>ct(x,z)&&y<4.4?4.2:40,
      slope:(x,z)=>A(x,z)&&((z>st&&z<T)||(z>E-5.3&&z<E))?-.61:0,
      spawn(e, t, n) {
        return (n.set(-1.95, w, t + ie[e % 4]), -Math.PI / 2);
      },
      steer(pos,actor,lane,pursuing,target,next) {
        if(pursuing && pos.y<1 && ct(pos.x,pos.z)) return next.copy(target);
        if(pos.y>w-1.75 && !A(pos.x,pos.z)) {
          if(pos.x>-4.15) return next.set(-4.8,w,pos.z);
          if(pos.x>-7.65 && Math.abs(pos.z+.65)>.16) return next.set(-5.10,w,-.65);
          if(pos.x>-8.18) return next.set(-8.4,w,-.65);
          return next.set(-8.4,0,D-.55);
        }
        if(A(pos.x,pos.z) && pos.y>.06) return next.set(-8.4,0,D-.55);
        if(pos.z<-11.5 && pos.x<6) return next.set(6.4,0,-12.0);
        if(pos.z<j.z0-.35) return next.set(10,0,j.z0-.15);
        if(pos.z<O.z-1.6) return next.set(lane,0,O.z-1.4);
        if(pos.z<O.z+1.2) return next.set(lane,0,O.z+1.4);
        return next.copy(target);
      },
      handLight(e, t, n, r, i) {
        let a = t > 4 ? .99 : .91;
        (r.set(a*1.01,a*.985,a*.94),i.set(.15,.1));
      },
      titleCamera(e, t) {
        (e.position.set(-11.5, 2.8, -5.5),
          e.lookAt(3.1, 4.9, 8.5 + Math.sin(t * 0.25) * 0.35),
          (e.fov = 58));
      },
      pipeline: dt,
      ready: Promise.all([livedStreetReady586,cyclesFixtureReady, cyclesBenchReady, cyclesPrintshopReady,cyclesStreetsideReady,bikeInformationReady,damenElmReady,loadNeighborhood576(X,()=>{silhouetteFallback.visible=false;})]),
      attach({ train: e }) {
        le(e);
      },
      frame(e) {
        P.frame(e);
        for(const {flag,phase} of decorMotion)flag.rotation.y=.115*Math.sin(e.time*1.95+phase)+.041*Math.sin(e.time*4.1+phase);
        const now=e.time;
        for(let j=0;j<streetBirds.length;j++){
          const {bird,wings}=streetBirds[j],phi=now*.21+j*.17;
          bird.position.set(-10+34*Math.cos(phi),13.8+2.4*Math.sin(phi*.7+j*.25)+(j%2)*.78,1+24*Math.sin(phi));
          bird.rotation.y=Math.atan2(-34*Math.sin(phi),24*Math.cos(phi));
          bird.rotation.z=.12*Math.sin(phi+j*.1);
          for(let i=0;i<2;i++)wings[i].rotation.z=(i===0?-1:1)*(.24+Math.sin(now*17.8+j*.99)*.61);
        }
        for (let t = 0; t < Ot.length; t++)
          Ot[t].material.color.setHSL(
            (0.06 + t * 0.025 + e.time * 0.04) % 1,
            0.88,
            0.62,
          );
      },
    }
  );
}
export { M as create };


function loadNeighborhood576(root,onMount=()=>{}){
  return new CyclesFixtureLoader().loadAsync(new URL('./damen-neighborhood-4e06349b78eb.glb',import.meta.url).href).then(({scene})=>{
    scene.name="Damen | 12 individually detailed background buildings";
    scene.position.y=-0.35;
    scene.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
    root.add(scene);onMount();
  }).catch(error=>console.warn("Optional neighborhood artwork unavailable",error));
}

// Original seamless paved-ground atlas. Bump relief is visual, never collision.
function makeStreetSurface578(canvas,seed,tone,mode){
  const shapeRect=mode==='slabs';
  return canvas(1024,1024,(ctx,W,H)=>{
    let n=seed>>>0;
    const zero=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;
    const rgb=(v,l=1)=>'rgb('+tone.map((a,i)=>Math.max(0,Math.min(255,Math.round(a+v*l+(i===0?1:0))))).join(',')+')';
    ctx.fillStyle='#665e53';ctx.fillRect(0,0,W,H);
    const rows=shapeRect?4:4,cols=shapeRect?4:5,rowH=H/rows,colW=W/cols;
    for(let y=0;y<rows;y++){
      const delta=shapeRect?0:(y%2)*colW*.5;
      for(let x=-1;x<=cols;x++){
        const X=x*colW+delta,Y=y*rowH;
        const shift=zero()*22-12;
        const grad=ctx.createLinearGradient(X,Y,X+colW,Y+rowH);
        grad.addColorStop(0,rgb(shift+5));grad.addColorStop(.4,rgb(shift+1));grad.addColorStop(.73,rgb(shift));grad.addColorStop(1,rgb(shift-9));
        ctx.fillStyle=grad;ctx.fillRect(X+2,Y+2,colW-4,rowH-4);
        ctx.fillStyle='rgba(246,230,193,.20)';
        ctx.fillRect(X+3,Y+3,colW-6,1.3);ctx.fillRect(X+3,Y+4,1.25,rowH-8);
        ctx.fillStyle='rgba(39,32,25,.13)';
        ctx.fillRect(X+2,Y+rowH-4,colW-4,1.4);
        if((y+x*3+9)%8===0){
          const r=20+zero()*29,ax=X+colW*(.2+.5*zero()),ay=Y+rowH*(.24+.36*zero());
          const salt=ctx.createRadialGradient(ax,ay,0,ax,ay,r);
          salt.addColorStop(0,'rgba(232,217,180,.34)');salt.addColorStop(1,'rgba(232,217,180,0)');
          ctx.fillStyle=salt;ctx.fillRect(ax-r,ay-r,2*r,2*r);
        }
        // Small spalls only along selected construction joints.
        for(let q=0;q<12;q++){
          const xx=X+7+zero()*(colW-14),yy=Y+rowH-2;
          const width=1.1+zero()*5;
          ctx.fillStyle='rgba(52,46,39,.35)';ctx.fillRect(xx,yy-zero()*3,width,1.2+zero()*3);
          ctx.fillStyle='rgba(234,223,200,.23)';ctx.fillRect(xx-1,yy-1,width*.72,.85);
        }
      }
    }
    for(let j=0;j<14200;j++){
      const x=zero()*W,y=zero()*H,u=zero(),v=zero();
      ctx.fillStyle=j%3===0?'rgba(45,40,36,.16)':j%5===0?'rgba(153,108,66,.143)':'rgba(238,228,208,.21)';
      ctx.fillRect(x,y,.4+u*2.1,.5+v*1.7);
    }
    // Localized ochre runoff, paving repair and tiny hairline splits.
    for(let j=0;j<23;j++){
      const x=34+zero()*(W-68),y=32+zero()*(H-64),r=12+zero()*46;
      const stain=ctx.createRadialGradient(x,y,0,x,y,r);
      stain.addColorStop(0,j%4===0?'rgba(147,109,62,.24)':'rgba(71,62,53,.16)');
      stain.addColorStop(.49,j%4===0?'rgba(147,109,62,.10)':'rgba(71,62,53,.10)');
      stain.addColorStop(1,'rgba(73,63,53,0)');ctx.fillStyle=stain;ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    for(let j=0;j<11;j++){
      let x=33+zero()*(W-115),y=32+zero()*(H-114);
      ctx.strokeStyle=j%5===0?'rgba(47,41,37,.42)':'rgba(70,61,52,.25)';ctx.lineWidth=j%5===0?1.35:.93;
      ctx.beginPath();ctx.moveTo(x,y);
      for(let k=0;k<8;k++){x+=zero()*14+3;y+=-6+zero()*13;ctx.lineTo(x,y);}
      ctx.stroke();
    }
    for(let j=0;j<26;j++){
      const x=7+zero()*(W-14),y=7+zero()*(H-14),r=1.1+zero()*2.1;
      ctx.fillStyle=j%2?'rgba(50,44,40,.24)':'rgba(231,223,201,.28)';
      ctx.beginPath();ctx.ellipse(x,y,r,r*.75,zero()*Math.PI,0,Math.PI*2);ctx.fill();
    }
  });
}

// Decorative replacement of the foliage/trunk only. The game retains the
// original tree pit, guard and placement. Its walk/collision data is untouched.
function plantElm580(loader,root,trees,kit,onFinish=()=>{}){
  const still=[...trees];
  return new loader().loadAsync(new URL('./street-elm-a0a98ffb38f2.glb',import.meta.url).href).then(({scene})=>{
    const crown=scene.getObjectByName("Elm_crown"),trunk=scene.getObjectByName("Elm_baked_trunk");
    if(!crown?.isMesh||!trunk?.isMesh||!crown.material?.map)return;
    const box=new kit.Bounds().setFromObject(scene),dims=box.getSize(new kit.Vector());
    if(![dims.x,dims.y,dims.z].every(v=>Number.isFinite(v)&&v>1.0)||dims.y>7.2)return;
    crown.material.alphaTest=.44;crown.material.transparent=false;crown.material.depthWrite=true;
    crown.material.roughness=.87;crown.material.side=2;crown.material.needsUpdate=true;
    crown.material.map.anisotropy=4;
    scene.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
    const stamp=kit.paint(256,256,(ctx,W,H)=>{
      let seed=28739;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
      for(let j=0;j<18;j++){
        const phi=j*2.3998,d=Math.sqrt((j+.1)/18)*89,x=W*.5+Math.cos(phi)*d,y=H*.5+Math.sin(phi)*d;
        const size=11+(1-d/99)*31+rand()*15;
        const g=ctx.createRadialGradient(x,y,0,x,y,size);
        g.addColorStop(0,"rgba(21,26,21,.14)");g.addColorStop(.48,"rgba(26,31,25,.125)");
        g.addColorStop(1,"rgba(34,34,27,0)");ctx.fillStyle=g;ctx.fillRect(x-size,y-size,size*2,size*2);
      }
      for(let j=0;j<230;j++){
        const phi=rand()*6.283,d=Math.sqrt(rand())*120;
        const x=W*.5+Math.cos(phi)*d,y=H*.5+Math.sin(phi)*d;
        const a=rand()*6.283,q=2+rand()*7;
        ctx.globalAlpha=(1-d/120)*(.40+rand()*.55);
        const g=ctx.createRadialGradient(x,y,.1,x,y,q);
        g.addColorStop(0,"rgba(25,31,22,.50)");g.addColorStop(.48,"rgba(29,34,25,.27)");g.addColorStop(1,"rgba(31,33,27,0)");
        ctx.fillStyle=g;ctx.fillRect(x-q,y-q,q*2,q*2);
      }
      ctx.globalAlpha=1;
    });
    const shadow=new kit.Basic({map:stamp,transparent:true,depthWrite:false,opacity:.59,polygonOffset:true,polygonOffsetFactor:-3});
    const ground=new kit.Plane(1,1);
    let installed=0;
    for(const [idx,slot] of still.entries()){
      const src=slot.stock, at=src.position;
      const tree=scene.clone(true);
      tree.name=kit.name+" | layered elm "+(idx+1);
      tree.position.set(at.x,slot.ground+.075-box.min.y*slot.scale[1],at.z);
      tree.scale.set(...slot.scale);tree.rotation.y=slot.yaw;
      // Original shared helper adds six planter/guard meshes first. Never
      // hide them or any adjacent separately authored bench/bollard.
      for(const el of src.children.slice(6))el.visible=false;
      const shade=new kit.Mesh(ground,shadow);
      shade.name=kit.name+" | soft bough shade "+(idx+1);
      shade.position.set(at.x-.43,slot.ground+.011,at.z-.28);
      shade.rotation.x=-Math.PI/2;shade.scale.set(4.53*slot.scale[0],3.95*slot.scale[2],1);
      shade.renderOrder=2;shade.raycast=()=>{};root.add(tree,shade);
      installed++;
    }
    onFinish(installed);
  }).catch(error=>console.warn("Optional elm bough art/unavailable",error));
}
