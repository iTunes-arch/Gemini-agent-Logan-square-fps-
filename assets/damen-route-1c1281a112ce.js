import {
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
} from "./pbr-Ds30enFH.js";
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
  ((N.shadowMap.enabled = !0), (N.shadowMap.type = 2));
  let lt = new r(0.66, 0.58, 0.48).normalize();
  (new h(1, 0.89, 0.71),
    (M.background = new h(752870)),
    (M.fog = new o(8370416, 0.0022)),
    fe(M, `summer`),
    ot(M, 0),
    (M.environment = ke(N, `outdoor`)));
  let P = ce(M, lt, new h(0xffd79a), 6.4, 52);
  (P.sun.shadow.mapSize.set(2048, 2048),
    (P.sun.shadow.normalBias = 0.045),
    (P.sun.shadow.bias = -25e-5),
    M.add(new e(2510496, 7225122, 0.34)),
    (M.environmentIntensity = 0.36));
  let ut = new n(6527196, 0.48);
  (ut.position.set(-14, 3.2, -16),
    M.add(ut),
    Ae(
      M,
      [
        [-3.5, 4.4, -12],
        [2.8, 4.6, -2.5],
        [5, 4.2, 8],
      ],
      new r(0.66, 0.44, 0.56).normalize(),
      3.8,
      18,
      0.08,
    ));
  for (let [e, t, n] of [
    [-2, 3.2, 0],
    [0, 3.2, -16],
    [2, 3.2, 16],
    [10, 3, 14],
  ]) {
    let r = new se(0xffcf94, 2.2, 22, 1.5);
    (r.position.set(e, t, n), M.add(r));
  }
  let dt = Je(N, M, {
      mode: `outdoor`,
      sunDir: lt,
      bloomStrength: 0.34,
      aoStrength: 1.18,
      shaftStrength: 0.42,
      exposure: 1.26,
    }),
    F = qe(3, 2),
    I = new d({
      map: F.map,
      normalMap: F.normalMap,
      normalScale: new l(1.15, 1.15),
      roughnessMap: F.roughnessMap,
      aoMap: F.aoMap,
      color: new h(1.08, 0.86, 0.78),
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
      bumpScale: 0.08,
      color: 0xffffff,
      roughness: 0.48,
      metalness: 0.56,
    }),
    W = new d({ color: 0xf0eee8, roughness: 0.36, metalness: 0.35 }),
    G = new d({ color: 2237995, roughness: 0.4, metalness: 0.78 }),
    K = new d({ color: 8079152, roughness: 0.32, metalness: 0.8 }),
    ht = new d({ color: 2308910, roughness: 0.48, metalness: 0.62 }),
    gt = new d({ color: 1727672, normalMap: z.normalMap, roughness: 0.54 }),
    _t = new d({ color: 0xc2cad2, roughness: 0.22, metalness: 0.94 }),
    vt = new d({
      map: L.map,
      normalMap: L.normalMap,
      color: 7297606,
      roughness: 0.88,
    }),
    q = new ae({
      color: 397085,
      roughness: 0.04,
      metalness: 0.25,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 3.2,
    });
  ((q.customProgramCacheKey = () => `v43-fresnel-sky-glass`),
    (q.onBeforeCompile = (e) => {
      ((e.vertexShader = e.vertexShader
        .replace(
          `#include <common>`,
          `#include <common>
varying vec3 vWorldPosG;
varying vec3 vWorldNormG;`,
        )
        .replace(
          `#include <worldpos_vertex>`,
          `#include <worldpos_vertex>
vWorldPosG = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWorldNormG = normalize(mat3(modelMatrix) * objectNormal);`,
        )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
varying vec3 vWorldPosG;
varying vec3 vWorldNormG;`,
          )
          .replace(
            `#include <dithering_fragment>`,
            `
        // TRUE LINEAR HDR values (expansionPipeline applies exposure 1.26 -> AgX -> pow(1/2.2))
        vec3 vDirG = normalize(cameraPosition - vWorldPosG + 1e-5);
        vec3 nG = normalize(vWorldNormG + 1e-5);
        vec3 rG = reflect(-vDirG, nG);
        float fG = pow(clamp(1.0 - max(dot(vDirG, nG), 0.0), 0.0, 1.0), 3.0);
        // Upper-story subtle blinds only (ZERO blinds on ground-floor retail!)
        float isUpper = smoothstep(3.8, 4.5, vWorldPosG.y);
        // 4 distinct per-bay interior states: dark room, half-raised blind, drawn blind, warm lamp pocket
        float bayHash = fract(sin(dot(floor(vec2(vWorldPosG.x + vWorldPosG.z, vWorldPosG.y) * 0.32), vec2(12.9898, 78.233))) * 43758.5453);
        float isHalfBlind = step(0.28, bayHash) * (1.0 - step(0.60, bayHash));
        float isFullBlind = step(0.60, bayHash) * (1.0 - step(0.82, bayHash));
        float halfTop = step(0.48, fract(vWorldPosG.y * 0.30));
        float blindMask = isUpper * (isHalfBlind * halfTop + isFullBlind);
        float blinds = blindMask * mix(0.042, 0.056, smoothstep(0.35, 0.85, fract(vWorldPosG.y * 9.0)));
        float warmPocket = isUpper * step(0.82, bayHash) * 0.072;
        vec3 interiorG = vec3(0.0010, 0.0030, 0.0090) + vec3(blinds * 0.96, blinds * 0.92, blinds * 0.82) + vec3(warmPocket, warmPocket * 0.56, warmPocket * 0.16);
        vec3 skyRefl = mix(vec3(0.038, 0.175, 0.44), vec3(0.008, 0.042, 0.20), clamp(rG.y * 1.8 + 0.15, 0.0, 1.0));
        // Crisp diagonal sky-white specular flash glint streak across sun-facing panes
        float diagCoord = fract((vWorldPosG.x + vWorldPosG.z) * 0.16 + vWorldPosG.y * 0.26);
        float diagStreak = smoothstep(0.40, 0.48, diagCoord) * (1.0 - smoothstep(0.52, 0.60, diagCoord)) * isUpper * step(0.42, bayHash) * 0.085;
        float glint = pow(max(dot(rG, normalize(vec3(0.66, 0.58, 0.48))), 0.0), 48.0);
        gl_FragColor.rgb = mix(interiorG, skyRefl, clamp(0.08 + fG * 0.72, 0.0, 0.80)) + vec3(0.95, 0.98, 1.0) * diagStreak + vec3(1.15, 1.0, 0.80) * glint * 1.5;
        #include <dithering_fragment>
      `,
          )));
    }));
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
  for (let e of [-5.28, 5.28]) {
    let t = new m(new u(2.2, 0.1, 44), W);
    (t.position.set(e - 1, 9.95, 0),
      (t.rotation.z = 0.16),
      (t.castShadow = !0));
    let n = new m(new u(2.2, 0.1, 44), W);
    (n.position.set(e + 1, 9.95, 0),
      (n.rotation.z = -0.16),
      (n.castShadow = !0),
      X.add(t, n),
      Z(X, U, e, 10.14, 0, 0.24, 0.14, 44));
    for (let t = -20; t <= 20; t += 5)
      (De(X, W, e, 8.25, t, 3.3, 0.18, 0.18, `y`),
        De(X, W, e, 9.78, t, 4, 0.14, 0.12, `x`),
        Re(X, J, e + (e < 0 ? 1.1 : -1.1), 9.7, t, e < 0 ? 1 : -1));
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
  let At = new m(new _(2.1, 2.1, 1.15, 20, 1, !1, -Math.PI * 0.5, Math.PI), K);
  ((At.rotation.y = Math.PI),
    At.position.set(10, 3.65, j.z0 - 0.1),
    (At.castShadow = !0));
  let jt = [
      new l(2.25, 0),
      new l(1.9, 0.35),
      new l(1.25, 0.95),
      new l(0.55, 1.75),
      new l(0.16, 2.45),
      new l(0, 2.75),
    ],
    Mt = new m(new i(jt, 20), K);
  (Mt.position.set(10, 4.22, j.z0 - 0.1), (Mt.castShadow = !0));
  let Nt = new m(new ne(1.75, 0.2, 8, 18, Math.PI), V);
  (Nt.position.set(10, 2.55, j.z0 - 0.18),
    X.add(At, Mt, Nt),
    Z(
      X,
      new d({
        map: C(256, 96, (e, t, n) => {
          ((e.fillStyle = `#5b3422`),
            e.fillRect(0, 0, t, n),
            (e.fillStyle = `#e7c676`),
            (e.font = `800 64px "Barlow Condensed", sans-serif`),
            (e.textAlign = `center`),
            (e.textBaseline = `middle`),
            e.fillText(`1895`, t / 2, n / 2 + 2));
        }),
        roughness: 0.35,
      }),
      10,
      3.65,
      j.z0 - 0.72,
      1.35,
      0.42,
      0.08,
      !1,
      !1,
    ));
  for (let e of [5.9, 14.1])
    (Z(X, V, e, 1.15, j.z0 - 0.28, 2.6, 0.18, 0.22),
      Z(X, V, e, 3.05, j.z0 - 0.28, 2.6, 0.2, 0.22),
      Z(X, ht, e, 2.1, j.z0 - 0.22, 2.35, 1.75, 0.12),
      Z(X, q, e, 2.1, j.z0 - 0.18, 2.05, 1.45, 0.14, !1, !1),
      Z(X, ht, e, 2.1, j.z0 - 0.15, 0.08, 1.45, 0.18, !1, !1));
  let Pt = new m(new ee(9.2, 2.1, 4), K);
  ((Pt.rotation.y = Math.PI * 0.25),
    Pt.position.set(10, 5.85, 15.9),
    (Pt.castShadow = !0),
    X.add(Pt));
  for (let [e, t] of [
    [3.5, 8.1],
    [16.5, 8.1],
    [3.5, 23.7],
    [16.5, 23.7],
  ])
    Z(X, V, e, 2.25, t, 0.56, 4.5, 0.56, !1, !0);
  let Ft = new d({ color: 4860954, roughness: 0.62 }),
    It = new d({ color: 0xc9a24b, roughness: 0.28, metalness: 0.85 });
  for (let e of [8.32, 11.68])
    (Z(X, Ft, e, 1.3, j.z0 + 0.45, 0.1, 2.6, 0.95, !1, !0),
      Z(X, It, e, 0.25, j.z0 + 0.45, 0.12, 0.35, 0.9, !1, !1));
  (Z(X, V, 4.7, 0.6, 14.5, 1.5, 1.2, 3.2, !0, !0),
    Z(X, q, 5.4, 1.85, 14.5, 0.08, 1.3, 3, !1, !1));
  let Lt = new se(0xffdfb0, 12, 20, 1.4);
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
  (x(X, {
    x: -22,
    y: 0,
    z: 18,
    w: 12,
    h: 24,
    d: 14,
    wallMat: Rt,
    trimMat: V,
    glassMat: q,
    storefrontName: `THE ROBEY · CAFE ROBEY`,
    awningColor: 1910316,
    faceDir: `px`,
    floors: 6,
    bays: 4,
    walls: Y,
  }),
    Z(X, Rt, -22, 29, 18, 9.4, 10, 11, !1),
    Z(X, V, -22, 34.2, 18, 9.8, 0.45, 11.4, !1),
    Z(X, Rt, -22, 38, 18, 6.6, 7.5, 7.8, !1),
    Z(X, K, -22, 43.5, 18, 4, 3.8, 4.6, !1),
    Z(X, new g({ color: 0xffd28a }), -22, 41.8, 18, 4.3, 0.45, 4.9, !1, !1),
    Z(X, V, -22, 0.85, 10.92, 12.18, 1.7, 0.22, !1, !0),
    Z(X, V, -22, 1.74, 10.88, 12.26, 0.16, 0.3, !1, !0),
    Z(X, V, -20, 1.32, 10.88, 1.62, 2.52, 0.22, !1, !0),
    Z(X, G, -20, 1.18, 10.96, 1.24, 2.26, 0.1, !1, !0));
  let zt = new m(new _(0.085, 0.085, 23.6, 10), G);
  (zt.position.set(-16.55, 11.8, 10.82), (zt.castShadow = !0), X.add(zt));
  for (let e = 2; e <= 22; e += 4)
    Z(X, G, -16.55, e, 10.89, 0.24, 0.08, 0.14, !1, !1);
  (Z(X, G, -22.2, 1.35, 10.82, 0.68, 0.78, 0.18, !1, !1),
    Z(X, It, -18.85, 2.05, 10.82, 0.18, 0.26, 0.18, !1, !1));
  for (let e of [14.5, 18, 21.5])
    Z(X, V, -16.2, 16.5, e, 0.4, 24, 0.55, !1, !0);
  let Bt = new m(new _(0.12, 1.1, 6.2, 8), K);
  (Bt.position.set(-22, 48.2, 18),
    X.add(Bt),
    x(X, {
      x: -21,
      y: 0,
      z: -18,
      w: 11,
      h: 15,
      d: 14,
      wallMat: I,
      trimMat: V,
      glassMat: q,
      storefrontName: `FLAT IRON ARTS BUILDING`,
      awningColor: 5384740,
      faceDir: `px`,
      floors: 4,
      bays: 4,
      walls: Y,
    }),
    x(X, {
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
    b(X, J, -13.5, 0, 8, !1),
    b(X, J, 16, 0, -6.5, !1),
    b(X, J, -15.5, 0, -9.5, !1),
    b(X, J, 16.2, 0, 6.8, !1),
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
  for(const z of [2.0,4.0]){
    const panel = new d({ map:z===2.0?be():Ve(), roughness:.25 });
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
  let hn = (e, t) =>
      C(256, 256, (n, r, i) => {
        ((n.fillStyle = e),
          n.fillRect(0, 0, r, i),
          (n.fillStyle = t),
          n.fillRect(0, 0, r, 12),
          n.fillRect(0, i - 18, r, 18));
        for (let e = 0; e < 4; e++)
          for (let r = 0; r < 4; r++) {
            let i = 18 + r * 58,
              a = 28 + e * 54;
            ((n.fillStyle = t),
              n.fillRect(i - 3, a - 4, 34, 4),
              n.fillRect(i - 3, a + 34, 34, 4),
              (n.fillStyle = (e + r) % 3 == 0 ? `#8ac4ea` : `#2a4a66`),
              n.fillRect(i, a, 28, 34),
              (n.fillStyle = `#20262c`),
              n.fillRect(i + 13, a, 2, 34),
              n.fillRect(i, a + 16, 28, 2));
          }
      }),
    gn = new d({ map: hn(`#b85239`, `#e2d4be`), roughness: 0.8 }),
    _n = new d({ map: hn(`#cfc1ab`, `#ebe3d5`), roughness: 0.78 }),
    vn = [
      [-20, -44, 14, 17, 10, gn],
      [22, -42, 16, 15, 11, _n],
      [-18, -56, 18, 21, 10, _n],
      [20, -58, 16, 19, 10, gn],
    ],
    yn = new d({ color: 1998149, roughness: 0.46, metalness: 0.18 });
  for (let [e, t, n, r, i, a] of vn) {
    let o = new m(new u(n, r, i), a);
    o.position.set(e, r * 0.5, t);
    let s = new m(new u(n + 0.9, 0.65, i + 0.9), yn);
    (s.position.set(e, r + 0.32, t), X.add(o, s));
  }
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
    v(X, J, -23.5, 15.2, -16.5),
    v(X, J, 23.5, 11.8, -16),
    v(X, J, -20.5, 15.2, -20),
    v(X, J, -20, 17.6, -44),
    v(X, J, 22, 15.6, -42),
    v(X, J, -18, 21.6, -56),
    v(X, J, -14.95, 17.64, -44),
    v(X, J, -12.5, 21.64, -56),
    Ge(X, J, 23, 11.63, 2.9),
    ze(X, J, -25.8, 24.12, 12.05));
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
      footer: `DAMEN · V8 EXTREME`,
      far: 850,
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
        let a = t > 4 ? 1.15 : 0.88;
        (r.set(a * 1.04, a * 0.96, a * 0.86), i.set(0.15, 0.1));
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
