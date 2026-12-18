import {
  $t as e,
  Bt as t,
  Er as n,
  Et as r,
  Gr as i,
  Gt as a,
  Mr as o,
  Pt as s,
  Rt as c,
  Sn as ee,
  Sr as te,
  Ut as l,
  Wr as u,
  _n as ne,
  at as d,
  bn as re,
  cn as f,
  fr as ie,
  it as p,
  jr as ae,
  jt as oe,
  lt as se,
  nn as m,
  pn as ce,
  pt as h,
  qt as le,
  r as ue,
  rn as g,
  sn as _,
  st as de,
  ut as fe,
  vn as v,
  yn as pe,
  yr as me,
  yt as y,
} from "./train-BwcV6xoY.js";
import {
  $ as he,
  B as ge,
  C as _e,
  D as ve,
  E as ye,
  F as be,
  G as xe,
  H as Se,
  I as Ce,
  J as we,
  K as Te,
  L as b,
  M as Ee,
  N as De,
  P as Oe,
  Q as ke,
  R as Ae,
  S as je,
  U as Me,
  W as Ne,
  X as Pe,
  Y as Fe,
  Z as Ie,
  c as Le,
  d as Re,
  et as ze,
  f as Be,
  g as Ve,
  h as He,
  i as Ue,
  it as We,
  j as x,
  k as Ge,
  l as Ke,
  m as S,
  n as qe,
  nt as Je,
  o as Ye,
  p as C,
  q as Xe,
  r as Ze,
  rt as w,
  s as Qe,
  t as $e,
  tt as et,
  v as tt,
  w as nt,
  x as rt,
  y as it,
  z as at,
} from "./pbr-Ds30enFH.js";
var T = 5.2,
  E = 8,
  D = 18.4,
  // Six gates are centered on half-lanes; offset the bank so the
  // central stair approach leads into a passable lane, not a post.
  O = { x: 0.705, y: T, z: 22 };
function k(e) {
  return e <= E ? 0 : e >= D ? T : ((e - E) / 10.399999999999999) * T;
}
// The ramp, model treads, and opening use the same envelope.
const stairHalfWidth = 1.39;
const stairRun = D - E;
const treadDepth = stairRun / 28;
const inStairRun = (z) => z >= E && z < D;
const ot = (x, z) => Math.abs(x) <= stairHalfWidth && inStairRun(z);
const upperCeiling = 8.725;
const tunnelCeiling = 4.275;
function A(A, j) {
  ((j.shadowMap.enabled = !0), (j.shadowMap.type = 2));
  let st = new s(1185625, 0.032),
    ct = new s(8370416, 0.0018),
    lt = Me(j, `subway`),
    ut = Me(j, `outdoor`);
  ((A.background = new h(264982)),
    (A.fog = st),
    (A.environment = lt),
    ge(A, `summer`),
    at(A, T));
  let dt = Je(j, A, {
      mode: `subway`,
      bloomStrength: 0.34,
      aoStrength: 1.18,
      shaftStrength: 0.36,
      exposure: 1.24,
    }),
    M = new r(0xffe4b5, 0);
  (M.position.set(28, 38, 54),
    M.target.position.set(0, T, 44),
    (M.castShadow = !0),
    M.shadow.mapSize.set(2048, 2048),
    (M.shadow.camera.near = 2),
    (M.shadow.camera.far = 110),
    (M.shadow.camera.left = -36),
    (M.shadow.camera.right = 36),
    (M.shadow.camera.top = 36),
    (M.shadow.camera.bottom = -36),
    (M.shadow.bias = -25e-5),
    (M.shadow.normalBias = 0.045),
    A.add(M, M.target));
  let ft = new t(3828712, 9065012, 0.14);
  (A.add(ft), (A.environmentIntensity = 0.72));
  for (let [e, t, n] of [
    [0, 8.4, 42],
    [-11, 8, 48],
    [11, 8, 48],
  ]) {
    let r = new v(0xffd49a, 2.4, 24, 1.5);
    (r.position.set(e, t, n), A.add(r));
  }
  let N = Ue(`#d8dfd4`, `#2e4e44`, 8, 2),
    pt = new _({
      map: N.map,
      normalMap: N.normalMap,
      normalScale: new u(1.05, 1.05),
      roughnessMap: N.roughnessMap,
      aoMap: N.aoMap,
      roughness: 0.46,
      metalness: 0.02,
      clearcoat: 0.25,
      clearcoatRoughness: 0.42,
    }),
    mt = Ze(`#676d74`, 5, 16, !0),
    P = new _({
      map: mt.map,
      color: new h(0.55, 0.57, 0.6),
      normalMap: mt.normalMap,
      normalScale: new u(0.75, 0.75),
      roughnessMap: mt.roughnessMap,
      roughness: 0.16,
      metalness: 0.2,
      clearcoat: 0.98,
      clearcoatRoughness: 0.06,
    }),
    F = Ze(`#888c8f`, 6, 6, !1),
    ht = new f({
      map: F.map,
      normalMap: F.normalMap,
      normalScale: new u(0.8, 0.8),
      roughnessMap: F.roughnessMap,
      roughness: 0.86,
    }),
    I = new f({
      color: 7632764,
      normalMap: F.normalMap,
      roughness: 0.48,
      metalness: 0.1,
    }),
    L = new f({ color: 0xd8d1c2, normalMap: F.normalMap, roughness: 0.72 }),
    R = qe(3, 2),
    gt = new f({
      map: R.map,
      normalMap: R.normalMap,
      roughnessMap: R.roughnessMap,
      aoMap: R.aoMap,
      roughness: 0.86,
    }),
    _t = new f({
      color: 0xe6e3d8,
      normalMap: F.normalMap,
      roughness: 0.38,
      metalness: 0.35,
    }),
    vt = new f({ color: 1727672, normalMap: F.normalMap, roughness: 0.52 }),
    z = new f({ color: 0x9aa4ae, roughness: 0.26, metalness: 0.9 }),
    B = new f({ color: 2106666, roughness: 0.38, metalness: 0.8 }),
    V = new f({ color: 1514272, roughness: 0.9 }),
    H = new _({
      color: 397085,
      roughness: 0.03,
      metalness: 0.25,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMap: ut,
      envMapIntensity: 3.2,
      transparent: !0,
      opacity: 0.88,
    });
  ((H.customProgramCacheKey = () => `v43-div-fresnel-sky-glass`),
    (H.onBeforeCompile = (e) => {
      ((e.vertexShader = e.vertexShader
        .replace(
          `#include <common>`,
          `#include <common>
varying vec3 vWorldPosD;
varying vec3 vWorldNormD;`,
        )
        .replace(
          `#include <worldpos_vertex>`,
          `#include <worldpos_vertex>
vWorldPosD = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWorldNormD = normalize(mat3(modelMatrix) * objectNormal);`,
        )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
varying vec3 vWorldPosD;
varying vec3 vWorldNormD;`,
          )
          .replace(
            `#include <dithering_fragment>`,
            `
        // TRUE LINEAR HDR values (expansionPipeline applies exposure 1.24 -> AgX -> pow(1/2.2))
        vec3 vDirD = normalize(cameraPosition - vWorldPosD + 1e-5);
        vec3 nD = normalize(vWorldNormD + 1e-5);
        vec3 rD = reflect(-vDirD, nD);
        float fD = pow(clamp(1.0 - max(dot(vDirD, nD), 0.0), 0.0, 1.0), 3.0);
        // ZERO blinds on ground-floor retail (MILWAUKEE & ASHLAND); subtle upper-floor blinds only
        float isUpperD = smoothstep(8.4, 9.1, vWorldPosD.y);
        float bayHashD = fract(sin(dot(floor(vec2(vWorldPosD.x + vWorldPosD.z, vWorldPosD.y) * 0.32), vec2(12.9898, 78.233))) * 43758.5453);
        float isHalfBlindD = step(0.28, bayHashD) * (1.0 - step(0.60, bayHashD));
        float isFullBlindD = step(0.60, bayHashD) * (1.0 - step(0.82, bayHashD));
        float halfTopD = step(0.48, fract(vWorldPosD.y * 0.30));
        float blindMaskD = isUpperD * (isHalfBlindD * halfTopD + isFullBlindD);
        float blindsD = blindMaskD * mix(0.042, 0.056, smoothstep(0.35, 0.85, fract(vWorldPosD.y * 9.0)));
        float warmPocketD = isUpperD * step(0.82, bayHashD) * 0.072;
        vec3 interiorD = vec3(0.0010, 0.0030, 0.0090) + vec3(blindsD * 0.96, blindsD * 0.92, blindsD * 0.82) + vec3(warmPocketD, warmPocketD * 0.56, warmPocketD * 0.16);
        vec3 skyRefl = mix(vec3(0.038, 0.175, 0.44), vec3(0.008, 0.042, 0.20), clamp(rD.y * 1.8 + 0.15, 0.0, 1.0));
        float diagCoordD = fract((vWorldPosD.x + vWorldPosD.z) * 0.16 + vWorldPosD.y * 0.26);
        float diagStreakD = smoothstep(0.40, 0.48, diagCoordD) * (1.0 - smoothstep(0.52, 0.60, diagCoordD)) * isUpperD * step(0.42, bayHashD) * 0.085;
        float glint = pow(max(dot(rD, normalize(vec3(0.55, 0.65, 0.52))), 0.0), 48.0);
        gl_FragColor.rgb = mix(interiorD, skyRefl, clamp(0.08 + fD * 0.72, 0.0, 0.80)) + vec3(0.95, 0.98, 1.0) * diagStreakD + vec3(1.15, 1.0, 0.80) * glint * 1.5;
        #include <dithering_fragment>
      `,
          )));
    }));
  let yt = new g({ color: 0xffe6b0, toneMapped: !1 }),
    bt = new f({ color: 0xe3b81f, roughness: 0.45 }),
    U = {
      ctaSteel: z,
      whiteSteel: _t,
      darkSteel: B,
      limestone: L,
      granite: I,
      glass: H,
      warmGlass: H,
      bulb: yt,
      wood: gt,
      yellowSafety: bt,
    },
    W = [],
    xt = [],
    G = new c();
  A.add(G);
  let K = (e, t, n, r, a, o, s, c, ee = !1, te = !0) => {
    let l = new m(new d(o, s, c), t);
    return (
      l.position.set(n, r, a),
      (l.castShadow = te),
      (l.receiveShadow = te),
      e.add(l),
      ee &&
        W.push(
          new p(
            new i(n - o * 0.5, r - s * 0.5, a - c * 0.5),
            new i(n + o * 0.5, r + s * 0.5, a + c * 0.5),
          ),
        ),
      l
    );
  };
  K(G, P, 0, -0.15, -6, 6.7, 0.3, 52, !1, !0);
  for (let e of [-1, 1]) {
    K(G, vt, e * 3.16, 0.01, -6, 0.36, 0.04, 52, !1, !1);
    {
      let t = new y(0.022, 0.03, 0.024, 6),
        n = new f({ color: 3843829, roughness: 0.55, metalness: 0.12 }),
        r = [-0.11, 0, 0.11],
        i = 81 * r.length,
        a = new l(t, n, i),
        o = new ce(),
        s = 0;
      for (let t = -30; t <= 18; t += 0.6)
        for (let n of r)
          (o.position.set(e * 3.16 + n, 0.044, t),
            o.updateMatrix(),
            a.setMatrixAt(s++, o.matrix));
      ((a.instanceMatrix.needsUpdate = !0), G.add(a));
    }
    (K(G, pt, e * 6.6, 2.2, -6, 0.3, 4.6, 54, !0, !0),
      K(G, V, e * 4.95, -0.95, -10, 3.2, 0.3, 140, !1, !1));
    for (let t of [-0.72, 0.72])
      K(G, z, e * 4.95 + t, -0.72, -10, 0.08, 0.14, 140, !1, !1);
    let t = new m(new y(0.025, 0.025, 52, 8), z);
    ((t.rotation.x = Math.PI / 2), t.position.set(e * 6.4, 3.35, -6), G.add(t));
  }
  K(G, ht, 0, 4.45, (-38 + E) / 2, 13.6, 0.35, E + 38, !1, !0);
  for (const x of [-4.175, 4.175])
    K(G, ht, x, 4.45, (E + 12) / 2, 5.25, 0.35, 12 - E, !1, !0);
  let St = new g({ color: 9300735, toneMapped: !1 }),
    Ct = new f({
      map: w(128, 256, (e, t, n) => {
        ((e.fillStyle = `#181b20`),
          e.fillRect(0, 0, t, n),
          (e.fillStyle = `#ffffff`),
          (e.font = `800 92px "Barlow Condensed", sans-serif`),
          (e.textAlign = `center`),
          (e.textBaseline = `middle`),
          e.fillText(`D`, t / 2, 84),
          (e.fillStyle = `#0079c2`),
          e.fillRect(10, 150, t - 20, 88),
          (e.fillStyle = `#ffffff`),
          (e.font = `700 28px "Barlow Condensed", sans-serif`),
          e.fillText(`DIVISION`, t / 2, 194));
      }),
      roughness: 0.3,
    });
  for (let e = -30; e <= 14; e += 7.5) {
    je(G, _t, 0, 4.22, e, 13, 0.28, 0.22, `x`);
    for (let t of [-1, 1])
      (je(G, _t, t * 1.75, 2.2, e, 4.4, 0.32, 0.32, `y`),
        W.push(
          new p(
            new i(t * 1.75 - 0.18, 0, e - 0.18),
            new i(t * 1.75 + 0.18, 4.4, e + 0.18),
          ),
        ),
        K(G, Ct, t * 1.75, 1.9, e - 0.18, 0.28, 0.56, 0.04, !1, !1),
        K(G, St, t * 5.6, 3.7, e, 0.18, 0.14, 2.4, !1, !1));
    let t = Math.round((e + 30) / 7.5) % 2 == 1,
      n = new v(t ? 1801471 : 0xffa43c, t ? 10 : 14, 24, 1.4);
    (n.position.set(t ? 0 : e % 15 == 0 ? -2.2 : 2.2, 3.3, e), G.add(n));
  }
  let wt = new f({
    map: ke(`Division`, `cta Blue Line · O'Hare / Forest Park`),
    roughness: 0.3,
    emissive: new h(995410),
    emissiveIntensity: 0.4,
  });
  for (let e of [-20, -6, 8])
    for (let t of [-1, 1]) K(G, wt, t * 6.4, 2.4, e, 0.08, 0.7, 2.8, !1, !1);
  let Tt = new f({
    map: he(`Division`, 2, 6),
    roughness: 0.25,
    emissive: new h(3811344),
    emissiveIntensity: 0.65,
  });
  (K(G, Tt, 0, 3.25, -4, 1.5, 0.56, 0.14, !1, !1),
    K(G, Tt, 0, 3.25, 6.2, 1.5, 0.56, 0.14, !1, !1));
  let Et = new f({
    map: Pe(),
    roughness: 0.25,
    emissive: new h(2634302),
    emissiveIntensity: 0.48,
  });
  for (let e of [-13, 1])
    (K(G, Et, -6.4, 1.85, e, 0.08, 1.65, 1.1, !1, !1),
      K(G, Et, 6.4, 1.85, e, 0.08, 1.65, 1.1, !1, !1));
  for (let e = -30; e <= 14; e += 7.5)
    for (let t of [-1, 1]) K(G, z, t * 1.75, 0.75, e, 0.36, 1.5, 0.36, !1, !1);
  for (let e of [-1, 1])
    (K(G, V, e * 6.6, 2, -56, 0.3, 4.8, 50, !1, !1),
      K(G, V, e * 6.6, 2, 44, 0.3, 4.8, 56, !1, !1));
  (K(G, V, 0, 2, -82, 14, 5.5, 1, !1, !1),
    K(G, V, 0, 4.45, -60, 14, 0.35, 50, !1, !1),
    // Leave a real opening above the staircase and upper landing.
    K(G, V, -4.175, 4.45, 21.5, 5.25, 0.35, 19, !1, !1),
    K(G, V, 4.175, 4.45, 21.5, 5.25, 0.35, 19, !1, !1),
    K(G, new g({ color: 0xff3b28 }), -4.95, 2.2, -78, 0.25, 0.25, 0.25, !1, !1),
    K(G, new g({ color: 3932010 }), 4.95, 2.2, -78, 0.25, 0.25, 0.25, !1, !1));
  for (let e = 0; e < 28; e++) {
    const z = E + (e + 0.5) * treadDepth;
    const top = k(E + (e + 1) * treadDepth);
    // A full riser, not a floating plate; motion follows the smooth center ramp.
    K(G, ht, 0, (top - 0.16) / 2, z, 2.8, top + 0.16, treadDepth);
    K(G, bt, 0, top, z - treadDepth * 0.37, 2.76, 0.03, 0.06, !1, !1);
  }
  // Cap the stair exit against the mezzanine with no gap or overlap.
  K(G, P, 0, T - 0.15, (D + 30) / 2, 13.2, 0.3, 30 - D, !1, !0); 
  (
    K(G, pt, -6.5, 7, 24, 0.3, 3.8, 12, !0),
    K(G, pt, 6.5, 7, 24, 0.3, 3.8, 12, !0),
    K(G, ht, 0, 8.9, 24, 13.4, 0.35, 12, !1, !0));
  let Dt = new v(0xffe6c2, 10, 18, 1.4);
  (Dt.position.set(0, 8.3, 24),
    G.add(Dt),
    K(G, I, -4.4, 6.800000000000001, 29.5, 4.2, 3.4, 0.5, !0),
    K(G, I, 4.4, 6.800000000000001, 29.5, 4.2, 3.4, 0.5, !0),
    je(G, z, 0, 8.45, 29.5, 13.2, 0.55, 0.45, `x`),
    K(G, wt, 0, 8.45, 29.85, 3.4, 0.75, 0.14, !1, !1));
  let q = $e(14, 14);
  K(
    G,
    new _({
      map: q.map,
      normalMap: q.normalMap,
      normalScale: new u(0.85, 0.85),
      roughnessMap: q.roughnessMap,
      roughness: 0.84,
      clearcoat: 0.05,
      clearcoatRoughness: 0.5,
    }),
    0,
    T - 0.12,
    46,
    110,
    0.2,
    84,
    !1,
    !1,
  );
  let J = w(256, 256, (e, t, n) => {
    ((e.fillStyle = `#ddd7cb`), e.fillRect(0, 0, t, n));
    for (let r = 0; r < n; r += 64) {
      let n = (r / 64) % 2 == 0 ? 0 : 32;
      for (let i = -32; i < t + 32; i += 64) {
        let t = ((i * 13 + r * 29) & 15) - 7;
        ((e.fillStyle = `rgb(${220 + t}, ${214 + t}, ${202 + t})`),
          e.fillRect(i + n + 1, r + 1, 62, 62));
      }
      ((e.fillStyle = `rgba(82, 78, 70, 0.22)`), e.fillRect(0, r, t, 2));
    }
    for (let r = 0; r < t; r += 64)
      ((e.fillStyle = `rgba(82, 78, 70, 0.18)`), e.fillRect(r, 0, 2, n));
    for (let r = 0; r < 1200; r++) {
      let i = (r * 83) % t,
        a = (r * 137) % n;
      ((e.fillStyle =
        r % 2 == 0 ? `rgba(90, 84, 74, 0.12)` : `rgba(252, 248, 238, 0.14)`),
        e.fillRect(i, a, 2, 2));
    }
  });
  ((J.wrapS = ie),
    (J.wrapT = ie),
    J.repeat.set(6, 6),
    K(
      G,
      new f({
        map: J,
        bumpMap: J,
        bumpScale: 0.025,
        color: 0xffffff,
        normalMap: q.normalMap,
        normalScale: new u(0.28, 0.28),
        roughness: 0.8,
      }),
      0,
      5.0600000000000005,
      43,
      28,
      0.28,
      28,
      !1,
      !0,
    ));
  let Ot = [
      new u(2.65, 0),
      new u(3.35, 0),
      new u(3.32, 0.18),
      new u(3.15, 0.25),
      new u(3.15, 0.56),
      new u(3.26, 0.62),
      new u(3.24, 0.72),
      new u(2.75, 0.72),
      new u(2.72, 0.48),
    ],
    Y = new m(new a(Ot, 48), I);
  (Y.position.set(0, T, 41),
    (Y.castShadow = !0),
    (Y.receiveShadow = !0),
    G.add(Y),
    W.push(new p(new i(-2.9, T, 38.1), new i(2.9, 6.7, 43.9))));
  let kt = { value: 0 },
    At = new te({
      transparent: !1,
      depthWrite: !0,
      uniforms: {
        uTime: kt,
        uSunDir: { value: new i(0.55, 0.68, 0.48).normalize() },
      },
      vertexShader: `
      varying vec3 vWorldPos;
      varying vec2 vLocal;
      void main() {
        vLocal = position.xz / 2.74;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
      fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vWorldPos;
      varying vec2 vLocal;
      void main() {
        float r = length(vLocal);
        float ripple = sin(r * 30.0 - uTime * 3.6) * 0.5 + 0.5;
        float r2 = sin(r * 52.0 - uTime * 2.2) * 0.5 + 0.5;
        vec3 n = normalize(vec3(
          (cos(r * 30.0 - uTime * 3.6) * 0.68 + cos(r * 52.0 - uTime * 2.2) * 0.30) * vLocal.x,
          1.0,
          (cos(r * 30.0 - uTime * 3.6) * 0.68 + cos(r * 52.0 - uTime * 2.2) * 0.30) * vLocal.y
        ));
        vec3 vDir = normalize(cameraPosition - vWorldPos + 1e-5);
        float fresnel = pow(clamp(1.0 - max(dot(vDir, n), 0.0), 0.0, 1.0), 3.6);
        // TRUE LINEAR HDR values -> post-AgX & gamma yields rich deep ocean teal #021a2b -> #0a6685
        vec3 deepCenter = vec3(0.0001, 0.003, 0.009);
        vec3 tealRim    = vec3(0.0020, 0.044, 0.078);
        vec3 baseCol = mix(deepCenter, tealRim, smoothstep(0.24, 0.98, r));
        vec3 skyRefl = mix(vec3(0.010, 0.070, 0.18), vec3(0.002, 0.024, 0.095), clamp(vDir.y, 0.0, 1.0));
        vec3 h = normalize(uSunDir + vDir + 1e-5);
        float spark = pow(max(dot(n, h), 0.0), 150.0);
        float crest = smoothstep(0.52, 0.90, ripple * 0.65 + r2 * 0.35);
        float trough = mix(0.45, 1.0, crest);
        vec3 col = mix(baseCol, skyRefl, fresnel * 0.20) * trough + vec3(0.022, 0.145, 0.220) * crest * 0.52 + vec3(2.4, 2.3, 2.0) * spark * 2.4;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    }),
    jt = new m(new y(2.74, 2.74, 0.08, 48), At);
  (jt.position.set(0, 5.720000000000001, 41), G.add(jt));
  let Mt = [
      new u(0, 0.48),
      new u(0.92, 0.48),
      new u(0.88, 0.62),
      new u(0.56, 0.8),
      new u(0.42, 1.08),
      new u(0.5, 1.24),
      new u(1.52, 1.52),
      new u(1.56, 1.66),
      new u(1.24, 1.68),
      new u(0.38, 1.5),
      new u(0.28, 1.88),
      new u(0.46, 2.12),
      new u(0.24, 2.42),
      new u(0.32, 2.54),
      new u(0.14, 2.74),
      new u(0, 2.86),
    ],
    X = new m(new a(Mt, 48), L);
  (X.position.set(0, T, 41), (X.castShadow = !0), (X.receiveShadow = !0));
  let Nt = new m(
    new n(0.24, 28, 20),
    new f({ color: 0xd9a84c, roughness: 0.2, metalness: 0.9 }),
  );
  (Nt.position.set(0, 8.15, 41), G.add(X, Nt));
  let Pt = new _({
      color: 0xe6fbff,
      transparent: !0,
      opacity: 0.3,
      roughness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      depthWrite: !1,
    }),
    Ft = [];
  for (let e = 0; e < 6; e++) {
    let t = (e / 6) * Math.PI * 2,
      n = new fe([
        new i(Math.cos(t) * 0.4, 7.62, 41 + Math.sin(t) * 0.4),
        new i(Math.cos(t) * 1.25, 7.35, 41 + Math.sin(t) * 1.25),
        new i(Math.cos(t) * 1.95, 5.76, 41 + Math.sin(t) * 1.95),
      ]);
    G.add(new m(new o(n, 28, 0.015, 10, !1), Pt));
    for (let e = 0; e < 18; e++) {
      let n = t + (e - 9) * 0.14,
        r = 1.75 + (e % 5) * 0.09;
      Ft.push(Math.cos(n) * r, 5.78 + (e % 4) * 0.08, 41 + Math.sin(n) * r);
    }
  }
  let It = new de();
  It.setAttribute(`position`, new oe(Ft, 3));
  let Z = document.createElement(`canvas`);
  Z.width = Z.height = 64;
  let Lt = Z.getContext(`2d`),
    Rt = Lt.createRadialGradient(32, 32, 2, 32, 32, 30);
  (Rt.addColorStop(0, `rgba(240,253,255,0.95)`),
    Rt.addColorStop(0.45, `rgba(210,248,255,0.45)`),
    Rt.addColorStop(1, `rgba(200,245,255,0)`),
    (Lt.fillStyle = Rt),
    Lt.fillRect(0, 0, 64, 64));
  let zt = new se(Z),
    Bt = new re({
      map: zt,
      color: 0xeafcff,
      size: 0.16,
      transparent: !0,
      opacity: 0.72,
      alphaTest: 0.02,
      blending: 2,
      depthWrite: !1,
    });
  G.add(new pe(It, Bt));
  let Vt = new v(3909836, 1.6, 12, 1.6);
  (Vt.position.set(0, 7.4, 41), G.add(Vt));
  let Ht = w(128, 128, (e, t, n) => {
      let r = e.createRadialGradient(
        t / 2,
        n / 2,
        t * 0.28,
        t / 2,
        n / 2,
        t * 0.5,
      );
      (r.addColorStop(0, `rgba(18, 24, 32, 0.38)`),
        r.addColorStop(0.55, `rgba(18, 24, 32, 0.16)`),
        r.addColorStop(1, `rgba(18, 24, 32, 0.0)`),
        (e.fillStyle = r),
        e.fillRect(0, 0, t, n));
    }),
    Ut = new m(
      new ne(9.6, 9.6),
      new g({
        map: Ht,
        transparent: !0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -1,
      }),
    );
  ((Ut.rotation.x = -Math.PI / 2),
    Ut.position.set(0, 5.212, 41),
    (Ut.receiveShadow = !0),
    G.add(Ut));
  let Wt = new f({ color: 8146994, roughness: 0.72 });
  for (let [e, t, n] of [
    [-5.6, 36.2, 0.72],
    [5.6, 36.2, -0.72],
    [-5.6, 45.8, 2.42],
    [5.6, 45.8, -2.42],
  ]) {
    let r = new c();
    (r.position.set(e, T, t), (r.rotation.y = n));
    for (let e of [-0.14, 0, 0.14]) {
      let t = new m(new d(1.75, 0.045, 0.1), Wt);
      (t.position.set(0, 0.45, e), (t.castShadow = !0), r.add(t));
    }
    for (let e of [0.64, 0.78]) {
      let t = new m(new d(1.75, 0.09, 0.04), Wt);
      (t.position.set(0, e, -0.22), (t.castShadow = !0), r.add(t));
    }
    for (let e of [-0.72, 0.72]) {
      let t = new m(new d(0.08, 0.45, 0.44), B);
      (t.position.set(e, 0.225, 0), r.add(t));
    }
    G.add(r);
  }
  let Gt = new f({
    map: w(768, 256, (e, t, n) => {
      ((e.fillStyle = `#3a2c18`),
        e.fillRect(0, 0, t, n),
        (e.strokeStyle = `#d9b15f`),
        (e.lineWidth = 10),
        e.strokeRect(8, 8, t - 16, n - 16),
        (e.fillStyle = `#f7e4b5`),
        (e.font = `800 32px Georgia, serif`),
        (e.textAlign = `center`),
        e.fillText(`NELSON ALGREN MEMORIAL FOUNTAIN`, t / 2, 62),
        (e.font = `italic 28px Georgia, serif`),
        e.fillText(`“For the masses who do the city’s labor`, t / 2, 134),
        e.fillText(`also keep the city’s heart.”`, t / 2, 180));
    }),
    roughness: 0.28,
    metalness: 0.65,
  });
  for (const x of [-0.49, 0.49])
    K(G, B, x, T + 0.22, 37.55, 0.065, 0.44, 0.065, !1);
  (K(G, B, 0, 5.82, 37.55, 1.38, 0.48, 0.08, !1, !1),
    K(G, Gt, 0, 5.82, 37.49, 1.3, 0.42, 0.04, !1, !1),
    K(
      G,
      new f({
        map: w(512, 160, (e, t, n) => {
          ((e.fillStyle = `#1f2320`),
            e.fillRect(0, 0, t, n),
            (e.strokeStyle = `#f2c96b`),
            (e.lineWidth = 8),
            e.strokeRect(8, 8, t - 16, n - 16),
            (e.fillStyle = `#ffe9b0`),
            (e.font = `800 58px Georgia, serif`),
            (e.textAlign = `center`),
            e.fillText(`CHOPIN THEATRE`, t / 2, 86, t - 40),
            (e.font = `700 24px "Helvetica Neue", Helvetica, Arial, sans-serif`),
            (e.fillStyle = `#f2d492`),
            e.fillText(`1543 W DIVISION · EST. 1918`, t / 2, 130));
        }),
        roughness: 0.3,
        emissive: new h(3807248),
        emissiveIntensity: 0.4,
      }),
      17.8,
      9,
      37.2,
      0.22,
      1.35,
      4.6,
      !1,
      !1,
    ),
    K(G, B, 17.96, 8.62, 35.42, 0.24, 0.07, 0.07, !1),
    K(G, B, 17.96, 9.38, 38.98, 0.24, 0.07, 0.07, !1),
    C(G, U, -8, T, 35, 1, 0, !0),
    C(G, U, 8, T, 35, -1, 0, !0),
    C(G, U, -11, T, 48, 1, 0, !1),
    C(G, U, 11, T, 48, -1, 0, !1),
    De(G, U, -14, T, 33, 0, !0),
    De(G, U, 14, T, 49, Math.PI, !1),
    x(G, U, -11.5, T, 38.5, !1),
    x(G, U, 11.5, T, 38.5, !1),
    x(G, U, -11.5, T, 48, !1),
    x(G, U, 11.5, T, 48, !1),
    it(G, U, -6.5, T, 41, Math.PI / 2),
    it(G, U, 6.5, T, 41, Math.PI / 2),
    it(G, U, 0, T, 47.2, 0));
  let Kt = new f({ map: Ne(`Division`), roughness: 0.28, metalness: 0.1 }),
    qt = new f({
      map: we(`Division`, `1200N / 1600W · Division / Ashland / Milwaukee`),
      roughness: 0.22,
      emissive: new h(730680),
      emissiveIntensity: 0.35,
    }),
    Jt = new f({
      map: xe(`1200N / 1600W · Polish Triangle`, [
        `#9  Ashland`,
        `#X9  Ashland Express`,
        `#56  Milwaukee`,
        `#70  Division`,
      ]),
      roughness: 0.3,
    }),
    Yt = new f({ map: Xe(), roughness: 0.4 }),
    Xt = new f({ map: et(), roughness: 0.26 }),
    Zt = new f({
      map: Fe(),
      roughness: 0.28,
      emissive: new h(667160),
      emissiveIntensity: 0.3,
    }),
    Qt = new f({ map: Ie(), roughness: 0.38 });
  (K(G, B, -5.8, 7.300000000000001, 32.2, 3.6, 1.4, 0.22, !0, !1),
    K(G, qt, -5.8, 7.300000000000001, 32.34, 3.4, 1.24, 0.06, !1, !1),
    K(G, qt, -5.8, 7.300000000000001, 32.06, 3.4, 1.24, 0.06, !1, !1),
    K(G, B, 5.4, 6.85, 32.2, 1.18, 3.3, 0.22, !0, !1),
    K(G, Jt, 5.4, 7.35, 32.34, 1.04, 1.04, 0.06, !1, !1),
    K(G, Jt, 5.4, 7.35, 32.06, 1.04, 1.04, 0.06, !1, !1),
    K(G, Xt, 0, 7.85, 22, 2.2, 1.08, 0.08, !1, !1),
    K(G, z, -0.85, 8.56, 22, 0.05, 0.35, 0.05, !1),
    K(G, z, 0.85, 8.56, 22, 0.05, 0.35, 0.05, !1),
    K(G, Zt, 0, 3.35, 7, 1.85, 0.56, 0.08, !1, !1),
    K(G, z, -0.65, 3.98, 7, 0.05, 0.71, 0.05, !1),
    K(G, z, 0.65, 3.98, 7, 0.05, 0.71, 0.05, !1));
  for (let e of [-18, -4, 6])
    (K(G, B, 0, 3.45, e, 2.85, 0.78, 0.14, !1, !1),
      K(G, Kt, 0, 3.45, e + 0.09, 2.72, 0.72, 0.04, !1, !1),
      K(G, Kt, 0, 3.45, e - 0.09, 2.72, 0.72, 0.04, !1, !1),
      K(G, z, -1.15, 4.08, e, 0.05, 0.52, 0.05, !1, !1),
      K(G, z, 1.15, 4.08, e, 0.05, 0.52, 0.05, !1, !1));
  let $t = new f({ color: 0xd4a44a, roughness: 0.24, metalness: 0.88 }),
    en = new g({ color: new h(2.4, 0.92, 0.1), toneMapped: !1 });
  for (let e of [-6.42, 6.42])
    for (let t of [-16, -6, 4]) {
      let r = new m(new y(0.1, 0.13, 0.2, 16), $t);
      ((r.rotation.z = Math.PI / 2),
        r.position.set(e - Math.sign(e) * 0.03, 3.08, t));
      let i = new m(new y(0.17, 0.17, 0.06, 14), $t);
      ((i.rotation.z = Math.PI / 2),
        i.position.set(e - Math.sign(e) * 0.02, 3.08, t),
        G.add(i));
      let a = new m(new n(0.11, 16, 12), en);
      a.position.set(e - Math.sign(e) * 0.16, 3.08, t);
      let o = new m(
        new y(0.13, 0.13, 0.28, 8, 1, !0),
        new g({ color: 1843236, wireframe: !0 }),
      );
      (o.position.set(e - Math.sign(e) * 0.16, 3.08, t), G.add(r, a, o));
    }
  K(G, Qt, -1.8, 1.75, -10, 0.62, 0.82, 0.06, !1, !1);
  let tn = new f({
      map: Te(),
      roughness: 0.2,
      emissive: new h(1450540),
      emissiveIntensity: 0.25,
    }),
    nn = new f({
      map: ze(),
      roughness: 0.2,
      emissive: new h(795704),
      emissiveIntensity: 0.28,
    }),
    rn = new f({
      map: Se(),
      roughness: 0.22,
      emissive: new h(2625552),
      emissiveIntensity: 0.3,
    });
  (K(G, B, 6.42, 1.68, -2.5, 0.08, 1.56, 1.18, !1, !1),
    K(G, tn, 6.36, 1.68, -2.5, 0.04, 1.46, 1.08, !1, !1),
    K(G, B, 6.42, 1.68, 2, 0.08, 1.56, 1.18, !1, !1),
    K(G, nn, 6.36, 1.68, 2, 0.04, 1.46, 1.08, !1, !1),
    K(G, B, -6.42, 1.68, -2.5, 0.08, 1.56, 1.18, !1, !1),
    K(G, rn, -6.36, 1.68, -2.5, 0.04, 1.46, 1.08, !1, !1));
  for (let e of [-20, -8, 4])
    (K(G, Yt, -3.55, 0.35, e, 0.06, 0.42, 0.84, !1, !1),
      K(G, Yt, 3.55, 0.35, e, 0.06, 0.42, 0.84, !1, !1));
  (Ye(G, U, -5.5, T, 31.2, 0),
    Ye(G, U, 5.5, T, 31.2, 0),
    tt(G, 6.2, T, 33.5),
    ye(G, U, -16, T, 39, 0.12, 3101555, W),
    ye(G, U, -16, T, 51.5, 0.06, 9056296, W),
    Be(G, U, 16.5, T, 37),
    Be(G, U, 16.5, T, 40),
    _e(G, U, -4, T, 47),
    Qe(G, U, -4.8, T, 30.8),
    Qe(G, U, 4.8, T, 30.8),
    nt(G, 6.5, T, 31, 26290, 0),
    Ve(G, U, O.x, O.y, O.z),
    Ke(G, U, -10.5, T, 34, Math.PI / 2, `#9 ASHLAND`, W),
    He(G, U, 9.2, T, 31.2, 0),
    Ee(G, U, -8, T, 35, `POLISH TRIANGLE`, 9183778),
    Ee(G, U, 8, T, 35, `WEST TOWN`, 1460856),
    Oe(G, U, -2.5, 0, -10),
    Oe(G, U, -7.2, T, 31.5));
  let an = new l(new y(0.035, 0.04, 0.025, 8), vt, 200),
    on = new ce(),
    sn = 0;
  for (let e of [-3.16, 3.16])
    for (let t = -30; t < 20; t += 0.5)
      (on.position.set(e, 0.03, t),
        on.updateMatrix(),
        an.setMatrixAt(sn++, on.matrix));
  (G.add(an),
    K(G, B, -4.5, 7.1, 33, 0.1, 3.8, 0.1, !0),
    K(
      G,
      new f({ map: We(`N ASHLAND AVE`), roughness: 0.35 }),
      -4.5,
      8.8,
      33,
      1.5,
      0.35,
      0.06,
      !1,
      !1,
    ),
    K(
      G,
      new f({ map: We(`W DIVISION ST`), roughness: 0.35 }),
      -4.5,
      8.4,
      33,
      0.06,
      0.35,
      1.5,
      !1,
      !1,
    ),
    S(G, {
      x: -23,
      y: T,
      z: 42,
      w: 10,
      h: 18,
      d: 16,
      wallMat: new f({
        color: 0xc4b8a4,
        normalMap: R.normalMap,
        roughness: 0.78,
      }),
      trimMat: L,
      glassMat: H,
      storefrontName: `POLISH TRIANGLE · BANK BLDG`,
      awningColor: 1977402,
      faceDir: `px`,
      floors: 4,
      bays: 4,
      walls: W,
    }),
    S(G, {
      x: 23,
      y: T,
      z: 42,
      w: 10,
      h: 14,
      d: 16,
      wallMat: gt,
      trimMat: L,
      glassMat: H,
      storefrontName: `PODHALANKA · DIVISION ST`,
      awningColor: 6039071,
      faceDir: `nx`,
      floors: 3,
      bays: 4,
      walls: W,
    }),
    S(G, {
      x: 0,
      y: T,
      z: 62,
      w: 22,
      h: 16,
      d: 10,
      wallMat: new f({
        color: 4936540,
        normalMap: R.normalMap,
        roughness: 0.8,
      }),
      trimMat: L,
      glassMat: H,
      storefrontName: `MILWAUKEE & ASHLAND`,
      awningColor: 2242606,
      faceDir: `nz`,
      floors: 4,
      bays: 5,
      walls: W,
    }));
  let cn = new f({ color: 3879209, roughness: 0.92 }),
    ln = new f({ color: 4866875, roughness: 0.86 }),
    Q = new l(new d(2.2, 0.14, 0.24), cn, 110),
    un = new ce(),
    dn = 0;
  for (let e of [-1, 1]) {
    for (let t = -34; t < 20 && !(dn >= 110); t += 1)
      (un.position.set(e * 4.95, -0.78, t),
        un.updateMatrix(),
        Q.setMatrixAt(dn++, un.matrix));
    let t = document.createElement(`canvas`);
    t.width = t.height = 256;
    let n = t.getContext(`2d`);
    ((n.fillStyle = `#1d1f22`), n.fillRect(0, 0, 256, 256));
    for (let e = 0; e < 1800; e++) {
      let t = (e * 73) % 256,
        r = (e * 137 + Math.floor(e / 256) * 29) % 256,
        i = 24 + ((e * 47) % 52);
      ((n.fillStyle = `rgb(${i},${i - 1},${i - 2})`),
        n.fillRect(t, r, 3 + (e % 3), 2 + (e % 3)));
    }
    let r = new se(t);
    ((r.wrapS = r.wrapT = ie),
      r.repeat.set(3, 32),
      (r.colorSpace = me),
      K(
        G,
        new f({ map: r, roughness: 0.97, metalness: 0.02 }),
        e * 4.95,
        -0.84,
        -8,
        3.05,
        0.08,
        62,
        !1,
        !1,
      ));
    let i = new f({ color: 0xcfd6de, roughness: 0.22, metalness: 0.94 }),
      a = new f({ color: 0xf2eee4, roughness: 0.24 });
    K(G, i, e * 5.92, -0.52, -8, 0.11, 0.12, 60, !1, !1);
    for (let t = -32; t <= 18; t += 2.4) {
      let n = new m(new y(0.072, 0.095, 0.15, 10), a);
      (n.position.set(e * 5.92, -0.65, t), G.add(n));
    }
    K(G, ln, e * 6.26, -0.62, -8, 0.36, 0.06, 60, !1, !1);
    let o = new m(new y(0.055, 0.055, 52, 10), z);
    ((o.rotation.x = Math.PI / 2),
      o.position.set(e * 3.85, 4.18, -6),
      G.add(o));
    let s = new m(new y(0.04, 0.04, 52, 10), B);
    ((s.rotation.x = Math.PI / 2),
      s.position.set(e * 4.05, 4.12, -6),
      G.add(s));
  }
  ((Q.count = dn), (Q.instanceMatrix.needsUpdate = !0), G.add(Q));
  for (let e of [-14, 2]) {
    let t = new m(new y(0.06, 0.06, 0.32, 10), B);
    t.position.set(1.1, 4.12, e);
    let r = new m(
      new n(0.11, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      new _({ color: 1119772, roughness: 0.05, metalness: 0.3, clearcoat: 1 }),
    );
    r.position.set(1.1, 3.96, e);
    let i = new m(new y(0.16, 0.06, 0.26, 12), z);
    ((i.rotation.x = Math.PI / 2),
      i.position.set(-1.1, 3.98, e),
      G.add(t, r, i));
  }
  for (let e of [-16, -2]) {
    let t = new c();
    const benchX = -1.55;
    (t.position.set(benchX, 0, e),
      K(t, z, 0, 0.44, 0, 0.72, 0.1, 2.4),
      K(t, z, 0, 0.22, -0.9, 0.6, 0.44, 0.1),
      K(t, z, 0, 0.22, 0.9, 0.6, 0.44, 0.1),
      G.add(t),
      xt.push({
        group: t,
        hit: new p(new i(benchX - 0.4, 0, e - 1.25), new i(benchX + 0.4, 0.7, e + 1.25)),
        hp: 45,
        max: 45,
        glass: !1,
      }));
  }
  let fn = new g({ color: 2237994 }),
    pn = new g({ color: new h(3.8, 2.5, 0.95), toneMapped: !1 }),
    mn = [
      [
        new i(-11.5, 10.100000000000001, 38.5),
        new i(11.5, 10.100000000000001, 38.5),
      ],
      [
        new i(-11.5, 10.100000000000001, 48),
        new i(11.5, 10.100000000000001, 48),
      ],
    ];
  for (let [e, t] of mn) {
    let r = e.clone().lerp(t, 0.5);
    r.y -= 1.05;
    let i = new ee(e, r, t),
      a = new m(new o(i, 16, 0.025, 6, !1), fn);
    G.add(a);
    for (let e = 1; e < 10; e++) {
      let t = i.getPoint(e / 10),
        r = new m(new n(0.085, 8, 8), pn);
      (r.position.copy(t), (r.position.y -= 0.08), G.add(r));
    }
  }
  S(G, {
    x: 1.5,
    y: T,
    z: 63,
    w: 16,
    h: 17,
    d: 9,
    wallMat: new f({
      color: 0xb6543d,
      normalMap: R.normalMap,
      roughness: 0.82,
    }),
    trimMat: L,
    glassMat: H,
    storefrontName: `MILWAUKEE & DIVISION`,
    awningColor: 1920314,
    faceDir: `nz`,
    floors: 4,
    bays: 4,
    walls: W,
  });
  let hn = new f({ color: 2501424, roughness: 0.58, metalness: 0.68 });
  for (let e of [-20, -8, 4, 14]) {
    for (let t of [-6.45, 6.45]) {
      let n = new m(new y(0.065, 0.065, 4.6, 8), hn);
      (n.position.set(t, 2.1, e), G.add(n));
    }
    if (inStairRun(e)) {
      for (const x of [-4.03, 4.03])
        K(G, hn, x, 4.28, e, 4.94, 0.14, 0.22, !1);
    } else {
      K(G, hn, 0, 4.28, e, 13, 0.14, 0.22, !1);
    }
  }
  const gn = new f({ color: 0xc2cbd2, roughness: 0.26, metalness: 0.85 });
  let vn = new g({
      color: 922136,
      transparent: !0,
      opacity: 0.36,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
    }),
    $ = new m(new ne(3.1, 12.6), vn);
  (($.rotation.x = -Math.PI * 0.5),
    ($.rotation.z = Math.PI * 0.5),
    $.position.set(15.8, T - 0.014, 45.2),
    G.add($));
  for (let e of [-1.38, 1.38]) {
    let t = new m(
      new o(
        new le(new i(e, k(E) + 0.92, E), new i(e, k(D) + 0.92, D)),
        4,
        0.036,
        8,
        !1,
      ),
      gn,
    );
    G.add(t);
    for (let t = 0; t <= 5; t++) {
      let n = E + (t / 5) * 10.399999999999999,
        r = k(n),
        i = new m(new y(0.025, 0.025, 0.92, 8), gn);
      i.position.set(e - Math.sign(e) * 0.045, r + 0.46, n);
      let a = new m(new y(0.061, 0.065, 0.034, 8), hn);
      (a.position.set(e - Math.sign(e) * 0.045, Math.max(T / 28, r) + 0.016, n), G.add(i, a));
    }
    K(
      G,
      ht,
      e < 0 ? -1.52 : 1.52,
      T * 0.5,
      13.2,
      0.22,
      5.3,
      10.799999999999999,
      !0,
      !0,
    );
  }
  let yn = new f({ color: 1974822, roughness: 0.55, metalness: 0.7 }),
    bn = new g({
      color: 2761756,
      transparent: !0,
      opacity: 0.14,
      depthWrite: !1,
    });
  for (let e = -24; e <= 16; e += 2.4)
    for (let t of [-3.85, 3.85]) K(G, yn, t, 4.18, e, 0.14, 0.14, 0.08, !1, !1);
  for (let e of [-18, -11, -3, 7, 13])
    for (let t of [-6.52, 6.52]) {
      let n = new m(new ne(0.42, 2.8), bn);
      ((n.rotation.y = t > 0 ? -Math.PI * 0.5 : Math.PI * 0.5),
        n.position.set(t, 2.7, e),
        G.add(n));
    }
  (K(
    G,
    new f({ color: 1974822, roughness: 0.92 }),
    -4.6,
    -0.78,
    -8,
    0.38,
    0.12,
    60,
    !1,
    !1,
  ),
    K(
      G,
      new f({ color: 1974822, roughness: 0.92 }),
      4.6,
      -0.78,
      -8,
      0.38,
      0.12,
      60,
      !1,
      !1,
    ),
    Re(G, U, 15.8, T - 0.02, 45.2, Math.PI * 0.5, `56`, `MILWAUKEE NW`),
    b(G, U, -23, 23.2, 46),
    // Roof props are attached only where a procedural building exists.
    b(G, U, 23, T + 14, 42),
    Ge(G, U, 25.4, T + 14, 47),
    Le(G, U, -20.4, T + 18, 47));
  for (let [e, t] of [
    [-11.5, 38.5],
    [11.5, 38.5],
    [-11.5, 48],
    [11.5, 48],
  ])
    be(G, U, e, T, t);
  (Ce(G, -9.2, T, 34.8, 0),
    ve(G, U, 9.2, T, 34.8, Math.PI),
    rt(G, U, -2.45, 0, -6, Math.PI * 0.5),
    rt(G, U, 2.45, 0, 12, -Math.PI * 0.5));
  let xn = new m(
    new d(15.2, 6.2, 0.8),
    new f({ color: 264982, roughness: 0.96 }),
  );
  (xn.position.set(0, 1.5, -35), G.add(xn));
  for (let e of [-4.6, 4.6]) {
    let t = new m(new n(0.16, 10, 8), new g({ color: 0xff2b2b }));
    (t.position.set(e, 1.25, -34.5), G.add(t));
  }
  let Sn = new m(
    new d(15.6, 5.2, 0.9),
    new f({ color: 264982, roughness: 0.96 }),
  );
  (Sn.position.set(0, 1.3, 21.8), G.add(Sn));
  for (let e of [-4.6, 4.6]) {
    let t = new f({ color: 1316892, roughness: 0.48, metalness: 0.8 }),
      r = new m(new d(0.58, 1.05, 0.42), t);
    r.position.set(e, 1.22, 21.2);
    let i = new m(new ae(0.19, 0.04, 8, 16), t);
    i.position.set(e, 1.22, 20.99);
    let a = new m(new y(0.22, 0.22, 0.38, 14, 1, !0, 0, Math.PI), t);
    ((a.rotation.z = Math.PI * 0.5),
      (a.rotation.y = Math.PI * 0.5),
      a.position.set(e, 1.24, 20.88));
    let o = new m(new n(0.135, 12, 10), new g({ color: 0xff2b2b }));
    (o.position.set(e, 1.22, 20.98), G.add(r, i, a, o));
  }
  let Cn = new d(0.62, 0.08, 2.75);
  for (let e = -22; e <= 2; e += 8) {
    let t = new m(Cn, U.darkSteel);
    (t.position.set(0, 4.18, e), G.add(t));
  }
  return (
    Ae(G, new Set(xt.map((e) => e.group))),
    {
      id: `division`,
      name: `Division`,
      title: `DIVISION<br>POLISH TRIANGLE`,
      tagline: `MILWAUKEE–DEARBORN SUBWAY`,
      objective: `Hold the subway mezzanine stairs.<br>Protect the survivors at Polish Triangle.`,
      unit: `CTA BODY 4 X26103107`,
      footer: `DIVISION · V8 EXTREME`,
      far: 850,
      walls: W,
      props: xt,
      gate: O,
      train: { x: 4.95, y: 0, stop: -4.3, title: -6.16, approach: 70.7 },
      survivors: [
        [-1.85, T, 25],
        [0, T, 25.4],
        [1.85, T, 25],
      ],
      extras: [
        [-1.1, 0, -10],
        [1.1, 0, 2],
        [-4, T, 36],
        [4, T, 36],
      ],
      start:
        new URLSearchParams(location.search).get(`view`) === `street`
          ? { at: [0, T, 31.5], yaw: 0, pitch: 0.02 }
          : { at: [0, 0, -4], yaw: Math.PI, pitch: -0.05 },
      benchmark: { at: [0, 1.55, 2], yaw: 0, pitch: -0.08 },
      floor(x, z) {
        return ot(x, z) ? k(z) : z >= D ? T : 0;
      },
      outside(x, z) {
        const ax = Math.abs(x);
        if (inStairRun(z)) return ax > stairHalfWidth;
        if (z < E) return ax > 3.1 || z < -31;
        if (z < D + 0.25) return ax > stairHalfWidth + 0.025;
        if (z < 29.5) return ax > 6.1;
        return ax > 25 || z > 55;
      },
      // This API clamps feet, not camera height.
      ceiling: (x, z) => z < E ? tunnelCeiling - 1.72 : z < 30 ? upperCeiling - 1.72 : 40,
      slope: (x, z) => ot(x, z) ? T / stairRun : 0,
      spawn(e, t, n) {
        return (n.set(4.83, 0, t + ue[e % 4]), -Math.PI / 2);
      },
      steer(e, t, n, r, i, a) {
        return r && e.y > 4
          ? a.copy(i)
          : e.x > 3.15 && e.z < E
            ? a.set(2.8, 0, e.z)
            : e.z < E
              ? a.set(0, 0, 8.5)
              : e.z < D
                ? a.set(0, k(e.z), 18.9)
                : e.z < O.z - 1.6
                  ? a.set(n, T, O.z - 1.4)
                  : e.z < O.z + 1.2
                    ? a.set(n, T, O.z + 1.4)
                    : a.copy(i);
      },
      handLight(t, n, r, i, a) {
        let o = e.smoothstep(r, 26, 34);
        (i.set(0.95 - 0.1 * o, 0.92 + 0.05 * o, 0.85 + 0.25 * o),
          a.set(0.08, -0.15));
      },
      titleCamera(e, t) {
        (e.position.set(-2.4, 1.45, -12),
          e.lookAt(0.2, 2.2, 12 + Math.sin(t * 0.22) * 0.3),
          (e.fov = 58));
      },
      pipeline: dt,
      ready: Promise.resolve(),
      attach() {},
      frame(e) {
        ((kt.value = e.time % 62.8318),
          e.cam.position.z >= 29.85
            ? ((M.intensity = 4.3),
              A.fog !== ct &&
                ((A.fog = ct),
                (A.environment = ut),
                (A.background = new h(752870)),
                (ft.intensity = 0.38),
                (A.environmentIntensity = 0.38)))
            : ((M.intensity = 0),
              A.fog !== st &&
                ((A.fog = st),
                (A.environment = lt),
                (A.background = new h(264982)),
                (ft.intensity = 0.05),
                (A.environmentIntensity = 0.09))));
      },
    }
  );
}
export { A as create };
