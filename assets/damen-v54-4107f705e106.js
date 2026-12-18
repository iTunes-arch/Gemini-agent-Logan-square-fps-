import {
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
  const lt = new r(.52,.63,.49).normalize();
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
  let P=ce(M,lt,new h(0xffedd7),3.15,40);
  const quality=Number(localStorage.getItem("quality")??0);
  const shadow=quality>=1060?1536:1024;
  P.sun.shadow.mapSize.set(shadow,shadow);
  P.sun.shadow.normalBias=.027;
  P.sun.shadow.bias=-.00031;
  M.add(new e(0xe0ecf0,0x85877e,.86));
  M.environmentIntensity=.31;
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
  Z(X, pt, 0, -0.1, 0, 130, 0.2, 150, !1, !1);
  for (let [e, t, n, r] of [
    [-19, 14, 24, 32],
    [12, 14, 26, 34],
    [-19, -18, 24, 28],
    [13, -18, 24, 28],
  ])
    Z(X, mt, e, 0.05, t, n, 0.1, r, !1, !0);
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
      Z(canopy,softLine,x,9.465,z,.16,.062,1.23,false,false);
      Z(canopy,W,x,9.54,z,.20,.09,1.26,false,false);
    }
    for(let z=-35;z<36;z+=.52){
      Z(canopy,vt,x,w+.009,z,3.84,.019,.502,false,false);
      if(Math.round((z+35)/.52)%4===1)
        Z(canopy,roofRidge,x+.77,w+.022,z, .029,.013,.484,false,false);
    }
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
  for (let e of [-12, 10])
    (Z(X, Et, e === -12 ? -2.85 : -3.85, 9.42, e, 2.65, 0.68, 0.14, !1, !1),
      Z(X, Et, 3.85, 9.42, e, 2.65, 0.68, 0.14, !1, !1));
  (Z(X, Et, -3.15, 9.35, -3.4, 2.55, 0.66, 0.14, !1, !1),
    Z(X, Et, 9.8, 4.1, 7.6, 2.8, 0.7, 0.16),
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
  // Public exterior landmark studies: keep them on the existing fictional scene's
  // parcels, and do not build real interior circulation from the references.
  const limestone=new d({color:0xbeb298,roughness:.84});
  const limestoneEdge=new d({color:0xd0c1a6,roughness:.80});
  const buffBrick=new d({map:$.clone(),color:0xc7b89e,roughness:.90});
  const umber=new d({color:0x655e50,roughness:.74});
  const slate=new d({color:0x465b5d,roughness:.36,metalness:.16,envMapIntensity:.4});
  const russet=new d({color:0x8b6150,roughness:.86});
  const wedgeMesh=(host,points,bottom,high,material)=>{
    const shape=new ExteriorShape();
    points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));
    shape.closePath();
    const geo=new ExteriorExtrude(shape,{depth:high,bevelEnabled:false});
    const mesh=new m(geo,material);mesh.rotation.x=-Math.PI*.5;mesh.position.y=bottom;mesh.castShadow=true;mesh.receiveShadow=true;host.add(mesh);
    return mesh;
  };
  const grow=(points,cx,cz,scale)=>points.map(([x,z])=>[cx+(x-cx)*scale,cz+(z-cz)*scale]);
  function facade(host,points,opt){
    const {height,storey,bays,base,band,window,sill,spandrel,pilasters}=opt;
    let winding=0;
    for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];winding+=a[0]*b[1]-b[0]*a[1];}
    for(let i=0;i<points.length;i++){
      const [ax,az]=points[i],[bx,bz]=points[(i+1)%points.length],dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
      const ux=dx/len,uz=dz/len,sign=Math.sign(winding),nx=uz*sign,nz=-ux*sign,yaw=-Math.atan2(uz,ux);
      const panel=(u,y,w,h,d,mat,off=.055,shadow=false)=>{const out=Z(host,mat,ax+u*ux+nx*off,y,az+u*uz+nz*off,w,h,d,false,shadow);out.rotation.y=yaw;return out;};
      if(len<1.25)continue;
      const count=Math.max(1,Math.round(len/bays)), every=len/count;
      for(const y of [base,height-.76,height+.11])panel(len*.5,y,len+.12,y===base?.16:.10,.29,band,.075);
      for(let j=0;j<count;j++){
        const u=(j+.5)*every;
        panel(u,1.36,every*.76,2.44,.10,umber);
        panel(u,1.60,every*.65,1.83,.067,window,.113);
        panel(u,2.58,every*.79,.11,.27,band,.133);
        for(let y=base+storey*.60;y<height-.70;y+=storey){
          panel(u,y,every*.58,storey*.66,.09,umber,.040);
          panel(u,y,every*.48,storey*.53,.052,window,.101);
          panel(u,y,every*.027,storey*.54,.045,band,.128);
          panel(u,y-storey*.32,every*.62,.095,.19,sill,.112);
          if(spandrel)panel(u,y+storey*.39,every*.44,storey*.19,.080,spandrel,.079);
        }
        if(pilasters&&j<count-1)panel((j+1)*every,(height+base)*.5,.10,height-base,.23,band,.060);
      }
    }
  }
  const tower=new s();tower.name="Northwest Tower • Art Deco exterior study";X.add(tower);
  const towerFoot=[[-27.8,11.0],[-16.2,13.15],[-15.95,18.9],[-24.35,25],[-27.9,25]];
  wedgeMesh(tower,towerFoot,0,24,buffBrick);
  facade(tower,towerFoot,{height:24,storey:2.53,bays:2.5,base:3.45,band:limestoneEdge,window:slate,sill:limestone,spandrel:umber,pilasters:true});
  for(const [y,h,scale] of [[23.91,.32,1.025],[24.20,6.8,.80],[31.0,.30,.84],[31.25,4.6,.60],[35.85,3.0,.43],[38.85,.42,.47]])
    wedgeMesh(tower,grow(towerFoot,-22,18,scale),y,h,y===24.20||y===31.25?buffBrick:limestone);
  const crown=grow(towerFoot,-22,18,.80);
  for(const [x,z] of crown)Z(tower,limestoneEdge,x,27.25,z,.13,6.1,.13,false,false);
  Z(tower,slate,-22,40,18,2.12,2.15,2.0,false,false);
  for(const [dx,dz] of [[-1,-.95],[-1,.95],[1,-.95],[1,.95]])
     Z(tower,limestoneEdge,-22+dx,40,18+dz,.16,2.5,.16,false,false);
  const crownRoof=new m(new _(0.44,1.6,1.45,4),jade);
  crownRoof.rotation.y=Math.PI*.25;crownRoof.position.set(-22,41.92,18);tower.add(crownRoof);
  const flat=new s();flat.name="Flat Iron Arts Building • low masonry wedge";X.add(flat);
  const flatFoot=[[-26.5,-25],[-15.5,-24.2],[-15.5,-12.1],[-17.1,-11],[-25.1,-13.15],[-26.5,-14.2]];
  wedgeMesh(flat,flatFoot,0,14.85,limestone);
  wedgeMesh(flat,grow(flatFoot,-21,-18,1.016),14.81,.24,limestoneEdge);
  facade(flat,flatFoot,{height:14.85,storey:2.74,bays:2.36,base:3.32,band:limestoneEdge,window:slate,sill:limestone,spandrel:russet,pilasters:true});
  // The existing coarse game walls remain authoritative; the new facades are visual-only.
  Y.push(new te(new r(-28,0,11),new r(-16,24,25)));
  Y.push(new te(new r(-26.5,0,-25),new r(-15.5,15,-11)));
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
    return group;
  }
  (x(X, {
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
    x(X, {
      x: 24,
      y: 0,
      z: 2,
      w: 10,
      h: 11.5,
      d: 12,
      wallMat: Rt,
      trimMat: V,
      glassMat: q,
      storefrontName: `WORMHOLE COFFEE`,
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
    Ue(X, J, 13.8, 0, 6.2, 0),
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
  let un = new d({ map: L.map, color: 0xa07a4f, roughness: 0.65 });
  for (let e of [-8, 6, 18]) {
    let t = new s();
    (t.position.set(-5.8, w, e),
      Z(t, un, 0, 0.45, 0, 0.65, 0.12, 2.2),
      Z(t, W, 0, 0.22, -0.8, 0.55, 0.44, 0.1),
      Z(t, W, 0, 0.22, 0.8, 0.55, 0.44, 0.1),
      X.add(t),
      xt.push({
        group: t,
        hit: new te(new r(-6.2, w, e - 1.15), new r(-5.4, 7.35, e + 1.15)),
        hp: 40,
        max: 40,
        glass: !1,
      }));
  }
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
  const distantMasonry=new d({color:0xaf9685,roughness:.94});
  const distantStone=new d({color:0xb5a996,roughness:.94});
  // Non-hero, low neighborhood massing only. No asserted downtown silhouettes.
  for(const [x,z,width,height,deep,material] of [[-20,-44,14,11,10,distantMasonry],[22,-42,16,10,11,distantStone],[-18,-56,18,10,10,distantStone],[20,-58,16,9,10,distantMasonry]])
    Z(X,material,x,height*.5,z,width,height,deep,false,false);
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
  (Be(X, J, 11.4, 0, -21, 0, `50`, `DAMEN NORTH`),
    Fe(X, J, -15.57, 0, -18.6, 3, Math.PI * 0.5),
    Fe(X, J, 19.06, 0, -16.8, 3, -Math.PI * 0.5),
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
    Ee(X, new Set(xt.map((e) => e.group))),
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
          e.lookAt(3.5, 4.2, 8.5 + Math.sin(t * 0.25) * 0.35),
          (e.fov = 58));
      },
      pipeline: dt,
      ready: Promise.resolve(),
      attach({ train: e }) {
        le(e);
      },
      frame(e) {
        P.frame(e);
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
