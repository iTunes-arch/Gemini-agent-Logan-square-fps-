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
} from "./pbr-v54-finish-3300032771e2.js";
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
  let st = new s(0x393e42, 0.015),
    ct = new s(0xa7b2bb, 0.0038),
    lt = Me(j, `subway`),
    ut = Me(j, `outdoor`);
  ((A.background = new h(0x30363a)),
    (A.fog = st),
    (A.environment = lt),
    ge(A, `summer`),
    A.background = new h(0x252a2e));
  let dt = Je(j, A, {
      mode: `subway`,
      bloomStrength: 0.085,
      aoStrength: 1.02,
      shaftStrength: 0,
      exposure: 1.22,
    }),
    M = new r(0xfff5e8, 0);
  (M.position.set(19, 29, 38),
    M.target.position.set(0, T, 44),
    (M.castShadow = !0),
    M.shadow.mapSize.set(j.domElement.width > 900 ? 1024 : 512, j.domElement.width > 900 ? 1024 : 512),
    (M.shadow.camera.near = 2),
    (M.shadow.camera.far = 110),
    (M.shadow.camera.left = -20),
    (M.shadow.camera.right = 20),
    (M.shadow.camera.top = 20),
    (M.shadow.camera.bottom = -20),
    (M.shadow.bias = -25e-5),
    (M.shadow.radius = 1.65),
    (M.shadow.normalBias = 0.031),
    A.add(M, M.target));
  let ft = new t(0xf7f9fb, 0x777976, 0.50);
  A.add(ft);
  A.environmentIntensity = 0.32;
  let N = Ue(`#e5e4dc`, `#bdbeb7`, 8, 3),
    pt = new _({
      map: N.map,
      normalMap: N.normalMap,
      normalScale: new u(0.42, 0.42),
      roughnessMap: N.roughnessMap,
      aoMap: N.aoMap,
      roughness: 0.46,
      metalness: 0.02,
      clearcoat: 0.18,
      clearcoatRoughness: 0.48,
    }),
    floorTile = w(768, 768, (ctx, width, height) => {
      const rnd = (n) => {const a = Math.sin(n * 127.13) * 43758.5453; return a - Math.floor(a)};
      for (let ix=0; ix<4; ix++) for (let iz=0; iz<4; iz++) {
        const tone=161+Math.round(rnd(ix*41+iz)*16);
        ctx.fillStyle = `rgb(${tone+4}, ${tone+3}, ${tone})`;
        ctx.fillRect(ix*192,iz*192,192,192);
      }
      for(let q=0;q<41000;q++){
        ctx.fillStyle=q%2?`rgba(53,49,44,.24)`:`rgba(236,233,224,.25)`;
        const x=rnd(q+1)*width,y=rnd(q+0.5)*height;
        ctx.fillRect(x,y,0.8+rnd(q+4.5)*3.25,0.6+rnd(q+8.2)*2.4);
      }
      for(let k=0;k<160;k++){
        const x=rnd(k+62)*width,y=rnd(k+0.6)*height,r=6+rnd(k+12.9)*31;
        const spot=ctx.createRadialGradient(x,y,0,x,y,r);
        spot.addColorStop(0,`rgba(70,64,56,.17)`); spot.addColorStop(1,`rgba(72,65,59,0)`);
        ctx.fillStyle=spot;ctx.fillRect(x-r,y-r,r*2,r*2);
      }
      for(let q=0;q<width;q+=192){
        ctx.fillStyle='#55544e';ctx.fillRect(q,0,3,height);ctx.fillRect(0,q,width,3);
        ctx.fillStyle='#afa99d';ctx.fillRect(q+3,0,1,height);ctx.fillRect(0,q+3,width,1);
      }
    }),
    P = new f({
      map: floorTile, color: 0xdddcd1, bumpMap: floorTile, bumpScale: .014,
      roughness: 0.79, metalness: 0.02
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
      color: 0xefeee5,
      roughness: 0.55,
      metalness: 0.06,
    }),
    vt = new f({ color: 0x006ba3, roughness: 0.74 }),
    z = new f({ color: 0x9aa4ae, roughness: 0.26, metalness: 0.9 }),
    B = new f({ color: 2106666, roughness: 0.38, metalness: 0.8 }),
    V = new f({ color: 1514272, roughness: 0.9 }),
    H = new _({
      color: 0x7494a0, roughness: 0.29, metalness: 0.12,
      clearcoat: 0.3, envMap: ut, envMapIntensity: 0.56,
      transparent: true, opacity: 0.76, depthWrite: false
    });
  floorTile.wrapS = floorTile.wrapT = ie;
  floorTile.repeat.set(1.5, 10);
  let yt = new g({ color: 0xeff3f6, toneMapped: false }),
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
  const wallFinish = w(512,256,(ctx,w,h)=>{
    const rand=(t)=>((Math.sin(t*91.15)*37832.41)%1+1)%1;
    const wash=ctx.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'#555854'); wash.addColorStop(.66,'#4e504b');
    wash.addColorStop(.67,'#333735'); wash.addColorStop(1,'#2c302e');
    ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
    for(let i=0;i<14000;i++){
      ctx.fillStyle=i%3===0?'rgba(112,117,109,.13)':'rgba(15,17,14,.14)';
      ctx.fillRect(rand(i+.31)*w,rand(i+.6)*h,.6+rand(i+.73)*2.2,.6+rand(i+.9)*2.4);
    }
    for(let x=6;x<w;x+=128) {
      ctx.fillStyle='#2d302f';ctx.fillRect(x,0,1,h);
      ctx.fillStyle='rgba(135,133,119,.18)';ctx.fillRect(x+1,0,1,h);
      for(let j=0;j<17;j++){
        const g=ctx.createLinearGradient(x,0,x,194);
        g.addColorStop(0,'rgba(19,22,19,.27)');g.addColorStop(1,'rgba(19,22,19,0)');
        ctx.fillStyle=g;ctx.fillRect(x+rand(x+j)*25-11,2,.5+rand(j+.1)*4,90+rand(j+.2)*133);
      }
    }
  });
  wallFinish.wrapS=ie;wallFinish.repeat.set(7,1);
  const trackWall = new f({ map: wallFinish, color:0xb6b9b2, roughness:.88,
    normalMap:F.normalMap, normalScale:new u(.23,.23) });
  const trackSkirt=new f({color:0x292d2a,roughness:.94});
  const railConduit=new f({color:0x555957,roughness:.69,metalness:.45});
  const fastener=new f({color:0x353c3b,roughness:.67,metalness:.52});
  const detailMetal=new f({color:0x626563,roughness:.67,metalness:.54});
  const columnFoot=new f({color:0x3c403d,roughness:.78});
  const vault = new f({ color: 0xbbbbb1, roughness: 0.70,
    normalMap:F.normalMap,normalScale:new u(.13,.13) });
  const neutralLight = new g({ color: new h(1.02, 1.035, 1.05), toneMapped: false });
  const lightTray = new f({ color: 0x2b3030, roughness: 0.66, metalness: 0.36 });
  const blueGlazeMap=w(256,64,(ctx,width,height)=>{for(let i=0;i<8;i++){const grad=ctx.createLinearGradient(0,0,0,64);grad.addColorStop(0,"#245772");grad.addColorStop(.24,i%3===0?"#4283a4":"#366d8b");grad.addColorStop(1,"#174760");ctx.fillStyle=grad;ctx.fillRect(i*32,0,32,64);ctx.fillStyle="#1c3b49";ctx.fillRect(i*32,0,1,64)}}); blueGlazeMap.wrapS=blueGlazeMap.wrapT=ie; blueGlazeMap.repeat.set(1,8); const blueGlaze = new _({ map:blueGlazeMap,bumpMap:blueGlazeMap,bumpScale:.006, color:0xbbc5c6, roughness:.45, metalness:.02,clearcoat:.12,clearcoatRoughness:.52 });
  const tactileGraphic=w(128,128,(ctx,w,h)=>{
    ctx.fillStyle='#166797';ctx.fillRect(0,0,w,h);
    for(let row=0;row<4;row++)for(let col=0;col<4;col++){
      const x=16+32*col,y=16+32*row;
      const g=ctx.createRadialGradient(x-2,y-2,1,x,y,10);
      g.addColorStop(0,'#397c9d');g.addColorStop(.68,'#206890');g.addColorStop(1,'#0b496e');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle='rgba(5,45,72,.7)';ctx.fillRect(0,0,w,1);
  });
  tactileGraphic.wrapS=tactileGraphic.wrapT=ie;
  tactileGraphic.repeat.set(1,139);
  const tactileFinish=new f({map:tactileGraphic,bumpMap:tactileGraphic,bumpScale:.013,roughness:.65,color:0xd4ecf5});
  const paverWetless = P.clone();
  paverWetless.map = floorTile.clone();
  paverWetless.map.repeat.set(2.6, 2.7);
  paverWetless.bumpMap=paverWetless.map;
  K(G, P, 0, -0.15, -6, 6.7, 0.3, 52, !1, !0);
  for (let e of [-1, 1]) {
    K(G, tactileFinish, e * 3.16, 0.01, -6, 0.36, 0.04, 52, false, false);
    // Extend the painted lower wall down to the track bed without any added collision.
    K(G, trackSkirt, e*6.44, -.37, -6, .24, .72, 54, false, false);
    for (const tier of [1.29, 2.96, 3.12]) {
      const rod=new m(new y(.037,.037,52,6),railConduit);
      rod.rotation.x=Math.PI/2;rod.position.set(e*6.39,tier,-6);G.add(rod);
    }
    for(let z=-29;z<19;z+=2.7){
      K(G,fastener,e*6.415,3.035,z,.12,.24,.11,false,false);
      K(G,fastener,e*6.415,1.29,z,.1,.12,.13,false,false);
    }
    (K(G, trackWall, e * 6.6, 2.2, -6, 0.3, 4.6, 54, !0, !0),
      K(G, V, e * 4.95, -0.95, -10, 3.2, 0.3, 140, !1, !1));
    for (let t of [-0.72, 0.72])
      K(G, z, e * 4.95 + t, -0.72, -10, 0.08, 0.14, 140, !1, !1);
    let t = new m(new y(0.025, 0.025, 52, 8), z);
    ((t.rotation.x = Math.PI / 2), t.position.set(e * 6.4, 3.35, -6), G.add(t));
  }
  // Visually layered low vault: a flat crown, canted haunches and painted trim.
  for (const side of [-1,1]) {
    const haunch = K(G, vault, side*2.48, 4.08, -11.5, 2.02, 0.15, 39, false, false);
    haunch.rotation.z = -side*0.205;
    K(G, lightTray, side*6.42, 3.47, -7, .09, .09, 48, false, false);
  }
  K(G, vault, 0, 4.45, (-38 + E) / 2, 13.6, 0.35, E + 38, !1, !0);
  for (const x of [-4.175, 4.175])
    K(G, ht, x, 4.45, (E + 12) / 2, 5.25, 0.35, 12 - E, !1, !0);
  let St = neutralLight,
    Ct = new f({
      map: w(128, 256, (e, t, n) => {
        ((e.fillStyle = `#181b20`),
          e.fillRect(0, 0, t, n),
          (e.fillStyle = `#ffffff`),
          (e.font = `800 92px "Barlow Condensed", sans-serif`),
          (e.textAlign = `center`),
          (e.textBaseline = `middle`),
          e.fillText(`D`, t / 2, 84),
          (e.fillStyle = `#185e86`),
          e.fillRect(0, 192, t, 64),
          (e.fillStyle = `#ffffff`),
          (e.font = `700 28px "Barlow Condensed", sans-serif`),
          e.fillText(`DIVISION`, t / 2, 222));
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
        K(G, Ct, t * 1.75, 1.9, e - 0.18, 0.28, 0.48, 0.04, !1, !1),
        K(G, columnFoot, t * 1.75, .034, e, .376, .067, .376, false,false),
        K(G, fastener, t * 3.55, 4.09, e, .16, .148, .34, false,false),
        K(G, lightTray, t * 3.55, 3.97, e, 0.28, 0.105, 2.06, false, false),
        K(G, St, t * 3.55, 3.91, e, 0.116, 0.028, 1.83, false, false),
        K(G, detailMetal, t * 3.55, 3.91, e-1, .22,.041,.16,false,false),
        K(G, detailMetal, t * 3.55, 3.91, e+1, .22,.041,.16,false,false));
    K(G, lightTray, 0, 4.11, e+0.75, 0.4, 0.13, 1.58, false, false);
    K(G, St, 0, 4.035, e+0.75, 0.245, 0.035, 1.36, false, false);
    const lamp = new v(0xf2f6fb, 7.7, 10.4, 1.55);
    lamp.position.set(0,3.85,e+0.75); G.add(lamp);
  }
  for(const pos of [-24,-11,1]){
    const metalCover=K(G,detailMetal,.34,.008,pos,.44,.015,.40,false,false);
    metalCover.rotation.y=.003;
    for(const x of [.18,.5])for(const z of [pos-.14,pos+.14])
      K(G,fastener,x,.018,z,.041,.009,.041,false,false);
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
    for (let t of [-1, 1]) K(G, _t, t * 1.75, 0.09, e, 0.36, 0.18, 0.36, !1, !1);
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
  K(G, paverWetless, 0, T - 0.15, (D + 30) / 2, 13.2, 0.3, 30 - D, !1, !0); 
  (
    K(G, pt, -6.5, 7, 24, 0.3, 3.8, 12, !0),
    K(G, pt, 6.5, 7, 24, 0.3, 3.8, 12, !0),
    K(G, ht, 0, 8.9, 24, 13.4, 0.35, 12, !1, !0));
  let Dt = new v(0xf3f6fa, 11, 16, 1.5);
  for (const pos of [20.1, 25.3, 28.2]){
    K(G, lightTray, 0, 8.635, pos, .42, .12, 1.75, false, false);
    K(G, St, 0, 8.56, pos, .22, .026, 1.55, false, false);
  }
  for (const x of [-6.335,6.335])
    K(G, blueGlaze, x, 5.55, 24, .024, .7, 11.9, false, false);
  (Dt.position.set(0, 8.3, 24),
    G.add(Dt),
    K(G, I, -4.4, 6.800000000000001, 29.5, 4.2, 3.4, 0.5, !0),
    K(G, I, 4.4, 6.800000000000001, 29.5, 4.2, 3.4, 0.5, !0),
    je(G, z, 0, 8.45, 29.5, 13.2, 0.55, 0.45, `x`),
    K(G, wt, 0, 8.45, 29.85, 3.4, 0.75, 0.14, !1, !1));
  // Visual-only blue frame and inset glass inspired by the public pavilion.
  const canopyBlue = new f({ color: 0x135e8a, roughness: .42, metalness: .38 });
  const glassEdge = new f({ color: 0x487475, roughness: .33, metalness: .26 });
  const canopyGraphite = new f({color:0x353d42,roughness:.53,metalness:.37});
  const baseplate = new f({color:0x6f7473,roughness:.69,metalness:.40});
  const pavilionGlass = new _({
    color: 0x80a6a5, roughness: .23, transparent: true, opacity: .27,
    depthWrite: false, envMap: ut, envMapIntensity: .64,
    metalness: .08, side: 2
  });
  for (const x of [-2.52,2.52]) {
    K(G, I, x, T+.23, 32.15, .38, .46, 4.56, false);
    for (const q of [30.07,32.3,34.42]) {
      K(G, q>34 ? canopyBlue : canopyGraphite, x, T+1.72, q, .17, 3.32, .19, false);
      K(G, baseplate, x, T+.48, q, .285, .11, .29, false);
      for(const dx of [-.1,.1])for(const dz of [-.1,.1])
        K(G,fastener,x+dx,T+.543,q+dz,.044,.024,.044,false,false);
      K(G,canopyGraphite,x,T+3.55,q,.21,.14,.24,false);
    }
    for (const q of [31.21,33.36]) {
      K(G, pavilionGlass, x, T+1.89, q, .027, 2.52, 2.02, false, false);
      K(G, glassEdge, x, T+.63, q, .044, .05, 2.02, false, false);
      for (const dz of [-.84,.84]) {
        K(G,baseplate,x,T+.78,q+dz,.066,.135,.097,false,false);
        K(G,baseplate,x,T+3.03,q+dz,.066,.135,.097,false,false);
      }
    }
    K(G, canopyGraphite, x, T+3.37, 32.28, .20, .28, 4.74, false);
  }
  for (const z of [30.1,32.28,34.45]) {
    K(G, canopyGraphite, 0, T+3.37, z, 5.19, .23, .21, false);
    K(G, lightTray, 0, T+3.245, z, 2.72,.15,.23,false,false);
    K(G, St, 0, T+3.153, z, 2.54, .029, .105, false, false);
  }
  for (const z of [31.19,33.37]) {
    K(G, pavilionGlass, 0, T+3.71, z, 5.63, .024, 2.12, false, false);
    K(G, glassEdge, 0, T+3.69, z+1.05, 5.66, .04, .051, false, false);
  }
  const pavilionSign = w(512, 128, (ctx, width, height) => {
    ctx.fillStyle = '#25313b'; ctx.fillRect(0,0,width,height);
    ctx.lineWidth = 3;ctx.strokeStyle='#737e80';ctx.strokeRect(4,4,width-8,height-8);
    ctx.fillStyle = '#e9e6db'; ctx.font = 'bold 57px sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle'; ctx.fillText('Division',width/2,66);
  });
  K(G, new f({map:pavilionSign,roughness:.62}), 0, T+3.36, 34.571,
    3.43,.57,.028,false,false);
  // Warm aggregate paving in the observed public plaza; no encoded layout.
  const plazaTone = new h(0x9b9990);
  const streetBase = new f({ color:0x676d6b, roughness:.96 });
  const shadeTex=w(256,256,(ctx,w,h)=>{
    const flicker=(n)=>((Math.sin(n*69.43)*46347)%1+1)%1;
    for(let i=0;i<95;i++){
      const theta=flicker(i+.41)*6.28,d=Math.sqrt(flicker(i+.53))*90;
      const x=128+Math.cos(theta)*d,y=128+Math.sin(theta)*d,r=15+flicker(i+.9)*32;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,'rgba(18,25,24,.070)');g.addColorStop(1,'rgba(18,25,24,0)');
      ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
    }
  });
  const plazaShade=new g({map:shadeTex,transparent:true,opacity:.61,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  for (const [x,z,w,h] of [[-8.8,35.2,11,8],[8.4,43,10,7],[-7.2,47,9,10],[-15.9,41.6,6,15],[15.9,39.4,6,10],[-2.45,33.1,1.7,4.4],[2.45,33.1,1.7,4.4]]) {
    const patch = new m(new ne(w,h), plazaShade);
    patch.rotation.x=-Math.PI/2;patch.position.set(x,T+.003,z);G.add(patch);
  }
  // A featureless ground plane, not an invented City skyline.
  K(G, streetBase, 0, T-.51, 52, 230, .42, 225, false, false);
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
    for (let r = 0; r < 2100; r++) {
      let i = (r * 83 + (r >> 3) * 23) % t,
        a = (r * 137 + (r >> 5) * 41) % n;
      ((e.fillStyle =
        r % 2 == 0 ? `rgba(90, 84, 74, 0.12)` : `rgba(252, 248, 238, 0.14)`),
        e.fillRect(i, a, r%3===0?3:1, r%5===0?2:1));
    }
  });
  ((J.wrapS = ie),
    (J.wrapT = ie),
    J.repeat.set(8, 6),
    K(
      G,
      new f({
        map: J,
        bumpMap: J,
        bumpScale: 0.020,
        color: plazaTone,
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
        vec3 deepCenter = vec3(0.028, 0.039, 0.046);
        vec3 tealRim    = vec3(0.060, 0.078, 0.084);
        vec3 baseCol = mix(deepCenter, tealRim, smoothstep(0.24, 0.98, r));
        vec3 skyRefl = mix(vec3(0.010, 0.070, 0.18), vec3(0.002, 0.024, 0.095), clamp(vDir.y, 0.0, 1.0));
        vec3 h = normalize(uSunDir + vDir + 1e-5);
        float spark = pow(max(dot(n, h), 0.0), 150.0);
        float crest = smoothstep(0.52, 0.90, ripple * 0.65 + r2 * 0.35);
        float trough = mix(0.45, 1.0, crest);
        vec3 col = mix(baseCol, skyRefl, fresnel * 0.20) * trough + vec3(0.026, 0.041, 0.053) * crest * 0.32 + vec3(0.70, 0.67, 0.60) * spark * 0.82;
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
      opacity: 0.33,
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
  (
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
    S(new c(), {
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
    S(new c(), {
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
    S(new c(), {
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
  // v55 Division streetscape: authored elevations, not photo textures or measured geometry.
  // The old decorative shells remain off-scene so their original collider setup is untouched.
  const v55Stone=new f({color:0xc3b9a6,roughness:.76,normalMap:R.normalMap,normalScale:new u(.16,.16)});
  const v55ShadowStone=new f({color:0x9a907f,roughness:.87});
  const v55Terra=new f({color:0xd7ccbd,roughness:.63});
  const v55Bronze=new f({color:0x4b3330,roughness:.58,metalness:.17});
  const v55Rand=(i)=>{const x=Math.sin(i*93.31)*42187.42;return x-Math.floor(x)};
  const v55Facet=(ctx,y,h,left,right)=>{
    const wash=ctx.createLinearGradient(left,0,right,0);
    wash.addColorStop(0,'#101c24'); wash.addColorStop(.16,'#566d78'); wash.addColorStop(.48,'#384b55');
    wash.addColorStop(.57,'#83948f');wash.addColorStop(.76,'#3c4c52');wash.addColorStop(1,'#1c2630');
    ctx.fillStyle=wash;ctx.fillRect(left,y,right-left,h);
    ctx.fillStyle='rgba(13,19,22,.38)';ctx.fillRect(left,y,(right-left)*.11,h);
    ctx.fillStyle='rgba(221,221,200,.21)';ctx.fillRect(right-2,y,2,h);
  };
  const v55BankMap=w(768,896,(ctx,width,height)=>{
    ctx.fillStyle='#b8ac93';ctx.fillRect(0,0,width,height);
    for(let y=0,r=0;y<height;y+=24,r++){
      for(let x=r%2?-45:0,col=0;x<width;x+=90,col++){
        const a=Math.floor(v55Rand(r*29+col)*16);
        ctx.fillStyle=`rgb(${174+a},${163+a},${141+a})`;ctx.fillRect(x+1,y+1,89,23);
      }
    }
    for(let i=0;i<3500;i++){ctx.fillStyle=i%2?'rgba(48,44,34,.10)':'rgba(251,236,204,.13)';ctx.fillRect(v55Rand(i+.1)*width,v55Rand(i+.8)*height,1+i%3,1)}
    const band=(y,h)=>{
      const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#ede0bd');g.addColorStop(.28,'#b1a285');g.addColorStop(1,'#756953');
      ctx.fillStyle=g;ctx.fillRect(0,y,width,h);
    };
    for(const [y,h] of [[23,24],[58,8],[394,12],[507,14],[809,12],[855,28]])band(y,h);
    for(let i=0;i<38;i++){ctx.fillStyle='#8c7d64';ctx.fillRect(9+i*21,49,10,9)}
    for(const x of [78,235,384,533,690]){
      for(let level=0;level<3;level++){
        const y=98+level*92;
        ctx.fillStyle='#827561';ctx.fillRect(x-34,y-6,68,70);
        ctx.fillStyle='#242626';ctx.fillRect(x-27,y,54,59);
        v55Facet(ctx,y+3,53,x-24,x+24);
        ctx.fillStyle='#746953';ctx.fillRect(x-1,y,3,59);
        ctx.fillStyle='#c6b895';ctx.fillRect(x-38,y+59,76,7);
      }
    }
    for(const x of [15,154,308,459,614,753]){
      const g=ctx.createLinearGradient(x-13,0,x+13,0);g.addColorStop(0,'#897b62');g.addColorStop(.5,'#e1ceaa');g.addColorStop(1,'#97886a');
      ctx.fillStyle=g;ctx.fillRect(x-12,85,24,284);
      for(let off=-8;off<=8;off+=4){ctx.fillStyle='rgba(74,62,44,.21)';ctx.fillRect(x+off,99,1,241)}
      ctx.fillStyle='#cab895';ctx.fillRect(x-18,77,36,13);ctx.fillRect(x-17,362,34,12);
    }
    ctx.fillStyle='#7f6e53';ctx.textAlign='center';ctx.font='bold 24px Georgia';ctx.fillText('HOME BANK AND TRUST',384,454);
    const arch=(x,cy,r,bottom)=>{ctx.beginPath();ctx.moveTo(x-r,bottom);ctx.lineTo(x-r,cy);ctx.arc(x,cy,r,Math.PI,0);ctx.lineTo(x+r,bottom);ctx.closePath()};
    for(const [x,cy,r] of [[117,649,67],[384,589,98],[651,649,67]]){
      for(const [extra,color] of [[17,'#786b52'],[12,'#ded0a8'],[7,'#ac9875'],[0,'#2b302f']]){ctx.fillStyle=color;arch(x,cy,r+extra,806);ctx.fill()}
      ctx.save();arch(x,cy,r-5,801);ctx.clip();
      v55Facet(ctx,cy-r,212+r,x-r,x+r);
      ctx.fillStyle='#262929';for(const frac of [-.52,0,.52])ctx.fillRect(x+r*frac-3,cy-r,6,217+r);
      ctx.fillRect(x-r,cy+18,2*r,8);ctx.fillRect(x-r,cy+89,2*r,8);ctx.restore();
    }
    for(const x of [252,516]){
      const glow=ctx.createRadialGradient(x,556,2,x,556,40);
      glow.addColorStop(0,'#d9c6a2');glow.addColorStop(.80,'#ad9978');glow.addColorStop(1,'#9b8767');
      ctx.fillStyle=glow;ctx.fillRect(x-38,534,76,45);
      ctx.strokeStyle='#8c7b5e';ctx.lineWidth=2;ctx.strokeRect(x-38,534,76,45);
      // Original, understated foliage relief instead of traced statuary.
      ctx.beginPath();ctx.moveTo(x-22,565);ctx.quadraticCurveTo(x,540,x+22,565);ctx.stroke();
      for(const dx of [-16,-8,0,8,16]){ctx.beginPath();ctx.ellipse(x+dx,558-Math.abs(dx)*.35,4,7,dx/15,0,2*Math.PI);ctx.stroke()}
    }
  });
  const v55TheatreMap=w(640,576,(ctx,width,height)=>{
    for(let row=0;row<24;row++)for(let col=0;col<16;col++){
      const a=Math.floor(v55Rand(row*16+col)*13);
      ctx.fillStyle=`rgb(${209+a},${201+a},${190+a})`;ctx.fillRect(col*40,row*24,40,24);
      ctx.fillStyle='rgba(83,76,55,.21)';ctx.fillRect(col*40,row*24,40,1);ctx.fillRect(col*40,row*24,1,24);
    }
    ctx.fillStyle='#b4a898';ctx.fillRect(0,18,width,9);ctx.fillRect(0,280,width,8);
    for(const x of [130,320,510]){
      ctx.fillStyle='#8a7566';ctx.fillRect(x-51,55,102,159);
      ctx.fillStyle='#f0e4cf';ctx.fillRect(x-47,58,94,152);
      ctx.fillStyle='#704341';ctx.fillRect(x-39,64,78,140);
      v55Facet(ctx,70,122,x-33,x+33);
      ctx.fillStyle='#76433d';ctx.fillRect(x-2,68,4,131);ctx.fillRect(x-36,129,72,5);
      ctx.fillStyle='#ad9a81';ctx.fillRect(x-54,206,108,7);
    }
    ctx.fillStyle='#534338';ctx.fillRect(76,307,488,52);
    ctx.strokeStyle='#d5bd84';ctx.lineWidth=2;ctx.strokeRect(82,312,476,42);
    ctx.fillStyle='#f0d49a';ctx.font='bold 31px Georgia';ctx.textAlign='center';ctx.fillText('CHOPIN THEATRE',320,343);
    for(const x of [111,529]){
      ctx.fillStyle='#783d3b';ctx.fillRect(x-41,382,82,123);
      ctx.fillStyle='#343943';ctx.fillRect(x-36,387,72,113);
      ctx.fillStyle=x<320?'#e0bc82':'#873f3b';ctx.fillRect(x-31,392,62,101);
      ctx.fillStyle=x<320?'#393137':'#f4d9a2';ctx.font='bold 11px serif';
      ctx.fillText(x<320?'LITTLE PRESS':'WIECZÓR',x,451);
      ctx.fillText(x<320?'NIGHT':'FILMOWY',x,467);
      ctx.strokeStyle=ctx.fillStyle;ctx.strokeRect(x-25,398,50,89);
    }
    ctx.fillStyle='#773e3b';ctx.fillRect(220,374,200,164);v55Facet(ctx,381,149,230,410);
    ctx.fillStyle='#8a5045';ctx.fillRect(318,377,4,160);
    ctx.fillStyle='#968a7f';ctx.fillRect(0,538,width,38);
  });
  const v55Display=(tex,x,y,z,width,height,flip,label)=>{
    const mat=new f({map:tex,bumpMap:tex,bumpScale:.018,roughness:.63});
    const p=new m(new ne(width,height),mat);p.position.set(x,y,z);p.rotation.y=flip*Math.PI/2;
    p.receiveShadow=true;p.name=label;G.add(p);return p;
  };
  const v55Bank=K(G,v55Stone,-23,T+9,42,10,18,16,false,true);v55Bank.name='v55 Home Bank limestone mass';
  v55Display(v55BankMap,-17.983,T+9,42,15.94,17.95,1,'v55 Home Bank authored limestone elevation');
  for(const [yy,height,depth] of [[.27,.40,.54],[7.63,.18,.32],[9.79,.25,.40],[17.1,.18,.55],[17.55,.35,.86],[17.84,.18,.95]]){
    K(G,yy===17.1?v55ShadowStone:v55Stone,-17.8,T+yy,42,depth,height,16.05,false,false);
    K(G,v55ShadowStone,-22.55,T+yy,33.93,9.65,height,depth*.5,false,false);
  }
  for(const z of [36.1,39.1,42.05,45.05,47.95])
    K(G,v55Stone,-17.94,T+13.08,z,.20,5.65,.24,false,false);
  const v55Theatre=K(G,v55Terra,23,T+4.17,39.4,10,8.34,10.1,false,true);
  v55Theatre.name='v55 Chopin cream theater mass';
  K(G,v55ShadowStone,23,T+3.5,47.24,10,7,5.52,false,true);
  v55Display(v55TheatreMap,17.985,T+4.17,39.4,10.08,8.32,-1,'v55 Chopin authored storefront elevation');
  K(G,v55Bronze,17.62,T+3.98,39.4,.83,.22,7.79,false,true);
  K(G,v55Terra,17.59,T+4.15,39.4,.89,.12,7.83,false,false);
  K(G,v55Terra,17.9,T+8.17,39.4,.37,.23,10.14,false,false);
  K(G,v55Terra,23,T+7.89,34.26,10.02,.11,.21,false,false);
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
  S(new c(), {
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
    void 0);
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
            ? ((M.intensity = 2.15),
              A.fog !== ct &&
                ((A.fog = ct),
                (A.environment = ut),
                (A.background = new h(0xaeb9be)),
                (ft.intensity = 0.83),
                (A.environmentIntensity = 0.52)))
            : ((M.intensity = 0),
              A.fog !== st &&
                ((A.fog = st),
                (A.environment = lt),
                (A.background = new h(0x30363a)),
                (ft.intensity = 0.50),
                (A.environmentIntensity = 0.32))));
      },
    }
  );
}
export { A as create };
