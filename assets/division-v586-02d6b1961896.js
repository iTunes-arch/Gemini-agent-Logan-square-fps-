import {
  Z as PlazaFixtureLoader,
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
  // Public glazing finish only; retain every pavilion opening and collision.
  const divisionGasket=new f({color:0x263737,roughness:.7,metalness:.09});
  const divisionGlassAlpha=w(128,128,(ctx,W,H)=>{
    ctx.fillStyle='#bababa';ctx.fillRect(0,0,W,H);
    const wash=ctx.createLinearGradient(0,H*.50,0,H);
    wash.addColorStop(0,'rgba(240,240,240,0)');wash.addColorStop(.78,'rgba(240,240,240,.27)');wash.addColorStop(1,'rgba(246,246,246,.74)');
    ctx.fillStyle=wash;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#e8e8e8';ctx.fillRect(0,0,2,H);ctx.fillRect(W-2,0,2,H);ctx.fillRect(0,H-2,W,2);
  });
  divisionGlassAlpha.colorSpace='';
  const divisionGlassRough=w(128,128,(ctx,W,H)=>{
    ctx.fillStyle='#333333';ctx.fillRect(0,0,W,H);
    const wash=ctx.createLinearGradient(0,H*.61,0,H);
    wash.addColorStop(0,'rgba(143,143,143,0)');wash.addColorStop(1,'rgba(143,143,143,.77)');
    ctx.fillStyle=wash;ctx.fillRect(0,0,W,H);
    for(let i=0;i<140;i++){
      const x=(i*73+i%11*19)%W,y=(i*54+i%7*11)%H;
      ctx.fillStyle=i%3?'rgba(166,166,166,.14)':'rgba(197,197,197,.19)';
      ctx.fillRect(x,y,1,1+i%4);
    }
  });
  divisionGlassRough.colorSpace='';
  const pavilionGlass = new _({
    color: 0x80a6a5, roughness: .81, roughnessMap:divisionGlassRough, alphaMap:divisionGlassAlpha,
    transparent: true, opacity: .37, depthWrite: false, envMap: ut, envMapIntensity: .73,
    metalness: .08, clearcoat:.17, clearcoatRoughness:.17, side: 2
  });
  pavilionGlass.name='Division pavilion laminated glass';
  const pavilionRoofGlass = pavilionGlass.clone();
  pavilionRoofGlass.name='Division pavilion roof glazing';
  pavilionRoofGlass.roughnessMap=null;
  pavilionRoofGlass.alphaMap=null;
  pavilionRoofGlass.roughness=.23;
  pavilionRoofGlass.opacity=.27;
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
      K(G, divisionGasket, x, T+3.204, q, .06, .112, 2.04, false, false);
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
    K(G, pavilionRoofGlass, 0, T+3.71, z, 5.63, .024, 2.12, false, false);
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
  const J=makeStreetSurface578(w,782940,[177,170,154],"setts");
  J.anisotropy=4;J.name="Division scuffed plaza setts v578";
  ((J.wrapS = ie),
    (J.wrapT = ie),
    J.repeat.set(6.5, 6.5),
    K(
      G,
      new f({
        map: J,
        bumpMap: J,
        bumpScale: 0.013,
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
  // Division plaza study, second pass. Public photos inform the art silhouette,
  // not placement/routing. The original map's barrier remains byte-for-byte.
  const plazaStoneMap=w(512,256,(ctx,ww,hh)=>{
    let seed=9145;const rng=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    ctx.fillStyle="#9c9584";ctx.fillRect(0,0,ww,hh);
    for(let col=0;col<8;col++){
      const gray=146+Math.round(rng()*16);
      ctx.fillStyle=`rgb(${gray+9},${gray+5},${gray-3})`;
      ctx.fillRect(col*64+1,0,63,hh);
      ctx.fillStyle="rgba(233,222,193,.18)";ctx.fillRect(col*64+2,0,1,hh);
    }
    for(let j=0;j<4500;j++){
      const x=rng()*ww,y=rng()*hh;ctx.globalAlpha=.045+rng()*.16;
      ctx.fillStyle=j%4?"#4d4737":"#efdfb8";ctx.fillRect(x,y,1+rng()*3,1+rng()*2);
    }
    ctx.globalAlpha=1;
    const waterline=ctx.createLinearGradient(0,hh*.35,0,hh);
    waterline.addColorStop(0,"rgba(62,64,42,0)");
    waterline.addColorStop(.73,"rgba(66,65,41,.15)");
    waterline.addColorStop(1,"rgba(57,57,42,.29)");
    ctx.fillStyle=waterline;ctx.fillRect(0,0,ww,hh);
  });
  const blueMosaic=w(512,64,(ctx,ww,hh)=>{
    ctx.fillStyle="#4a5040";ctx.fillRect(0,0,ww,hh);
    for(let row=0;row<4;row++)for(let x=0;x<64;x++){
      const h=(x%7*12+row*7)%47;
      ctx.fillStyle=`rgb(${41+h*.48},${67+h*.67},${91+h*.73})`;
      ctx.fillRect(x*8+1,row*16+1,7,15);
      ctx.fillStyle="rgba(194,202,197,.21)";ctx.fillRect(x*8+1,row*16+1,7,1);
    }
  });
  const plaque=w(768,64,(ctx,ww,hh)=>{
    ctx.fillStyle="#ada28c";ctx.fillRect(0,0,ww,hh);
    ctx.fillStyle="#635943";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="700 29px Georgia";
    ctx.fillText("N E L S O N   A L G R E N",ww/2,31,ww*.86);
    ctx.strokeStyle="rgba(222,205,163,.52)";ctx.strokeRect(2,7,ww-4,50);
  });
  const ringStone=new f({map:plazaStoneMap,bumpMap:plazaStoneMap,bumpScale:.036,color:0xd1c3a6,roughness:.86});
  const stoneEdge=new f({color:0xb2a58c,roughness:.82});
  const waterTile=new _({map:blueMosaic,bumpMap:blueMosaic,bumpScale:.008,roughness:.34,clearcoat:.18,metalness:.09});
  const plazaIron=new _({color:0x3e4441,roughness:.68,metalness:.29,clearcoat:.11});
  const wetIron=new _({color:0x2d4041,roughness:.42,metalness:.39,clearcoat:.22});
  const shadowIron=new f({color:0x282c29,roughness:.85});
  const plazaCenter=new c();plazaCenter.name="Division public plaza | scalloped fountain";
  plazaCenter.position.set(0,T,41);G.add(plazaCenter);
  const profile=(pts,material,segments=64,offset=0)=>{
    const panel=new m(new a(pts.map(p=>new u(...p)),segments),material);
    panel.rotation.y=offset;panel.castShadow=true;panel.receiveShadow=true;plazaCenter.add(panel);return panel;
  };
  profile([[2.63,-.012],[3.34,-.012],[3.35,.19],[3.28,.23],[3.25,.53],[3.21,.57],[2.76,.57],[2.72,.47]],ringStone);
  profile([[2.73,.56],[3.20,.56],[3.28,.60],[3.28,.665],[3.23,.706],[2.77,.706],[2.73,.663]],stoneEdge);
  // The reference's cobalt tile strip sits on the inside, below the cap and above the waterline.
  profile([[2.749,.655],[2.738,.632],[2.727,.496],[2.719,.477]],waterTile,64);
  const labelMesh=new m(new ne(1.54,.133),new f({map:plaque,roughness:.72}));
  labelMesh.position.set(0,.516,-3.287);labelMesh.rotation.y=Math.PI;
  plazaCenter.add(labelMesh);
  W.push(new p(new i(-2.9,T,38.1),new i(2.9,6.7,43.9)));
  profile([[0,.34],[.48,.34],[.55,.40],[.51,.51],[.42,.58],[.37,.64],[.29,.78],[.25,.91],[.24,1.11],[.25,1.22],[.34,1.29],[.40,1.34],[.37,1.43],[.28,1.44]],plazaIron);
  profile([[.19,1.31],[.38,1.34],[.63,1.43],[1.01,1.57],[1.25,1.72],[1.44,1.83],[1.58,1.92],[1.59,1.99],[1.52,2.025],[1.43,2.01],[1.32,1.91],[.98,1.75],[.83,1.69],[0,1.69]],wetIron);
  profile([[.41,.51],[.49,.55],[.49,.61],[.44,.65],[.35,.63]],shadowIron);
  // Wide rim scallops and a second low ornamental relief; two static draw batches.
  const rimBead=new l(new n(1,8,5),plazaIron,42);
  const bowlRelief=new l(new n(1,6,5),shadowIron,28);
  const stamper=new ce();
  for(let i0=0;i0<42;i0++){
    const phi=i0*6.283185/42;
    stamper.position.set(1.485*Math.cos(phi),1.946,1.485*Math.sin(phi));
    stamper.rotation.set(.0,-phi,.12);stamper.scale.set(.128,.062,.102);stamper.updateMatrix();
    rimBead.setMatrixAt(i0,stamper.matrix);
  }
  for(let i0=0;i0<28;i0++){
    const phi=i0*6.283185/28;
    stamper.position.set(.868*Math.cos(phi),1.496,.868*Math.sin(phi));
    stamper.rotation.set(.0,-phi,Math.PI/8);stamper.scale.set(.19,.055,.074);stamper.updateMatrix();
    bowlRelief.setMatrixAt(i0,stamper.matrix);
  }
  rimBead.computeBoundingSphere();bowlRelief.computeBoundingSphere();
  rimBead.receiveShadow=bowlRelief.receiveShadow=true;
  plazaCenter.add(rimBead,bowlRelief);

  const kt={value:0};
  const plazaPoolMat=new te({
    uniforms:{uTime:kt},
    vertexShader:`
    varying vec2 vBasin; varying vec3 vPosition;
    void main(){vBasin=position.xz;vPosition=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
    precision highp float;uniform float uTime;
    varying vec2 vBasin;varying vec3 vPosition;
    void main(){
      vec2 p=vBasin;
      float r=max(.0001,length(p));vec2 d=p/r;
      float ripple=sin(r*38.-uTime*6.5)*exp(-4.8*abs(r-1.61));
      vec2 perturb=vec2(sin(14.*p.x+17.*p.y+uTime*2.1),sin(-18.*p.x+11.*p.y-uTime*1.85));
      vec3 n=normalize(vec3(.024*perturb.x+.041*d.x*ripple,1.,.027*perturb.y+.038*d.y*ripple));
      vec3 eye=normalize(cameraPosition-vPosition);
      float fresnel=pow(1.-max(0.,dot(eye,n)),3.1);
      float wash=clamp(.54+.26*ripple+.11*perturb.x+.12*perturb.y,0.,1.);
      vec3 deep=mix(vec3(.056,.077,.041),vec3(.091,.121,.066),wash);
      vec3 color=mix(deep,vec3(.227,.315,.326),fresnel*.50);
      vec3 sun=normalize(vec3(.32,.85,.29)+eye);
      color+=vec3(.75,.69,.49)*pow(max(0.,dot(n,sun)),115.)*.34;
      color*=1.-smoothstep(2.34,2.72,r)*.15;
      gl_FragColor=vec4(color,1.);
    }`
  });
  const plazaPool=new m(new y(2.712,2.712,.034,60),plazaPoolMat);
  plazaPool.position.y=.495;plazaPool.name="Division olive water and sky reflection";plazaCenter.add(plazaPool);
  const curtainPts=new de();const seeds=[];
  for(let lane=0;lane<44;lane++)for(let drip=0;drip<6;drip++)seeds.push(lane*6.283185/44+(drip%2-.5)*.018,drip/6+(lane*.381966)%1,(lane%7)/7);
  curtainPts.setAttribute("position",new oe(seeds,3));
  curtainPts.computeBoundingSphere();curtainPts.boundingSphere.center.set(0,1.2,0);curtainPts.boundingSphere.radius=2.4;
  const curtainMat=new te({
    transparent:true,depthWrite:false,uniforms:{uTime:kt},
    vertexShader:`
    uniform float uTime;varying float vGain;
    void main(){
      float angle=position.x;float f=fract(uTime*(.81+.14*position.z)+position.y);
      float fall=f*f;float rad=1.552+.105*f+.04*fall;
      vec3 v=vec3(cos(angle)*rad,1.991-1.444*fall,sin(angle)*rad);
      vec4 mv=modelViewMatrix*vec4(v,1.);
      gl_Position=projectionMatrix*mv;gl_PointSize=clamp(10./max(1.,-mv.z),1.20,3.3);
      vGain=smoothstep(0.,.14,f)*(1.-smoothstep(.87,1.,f));
    }`,
    fragmentShader:`
    precision highp float;varying float vGain;
    void main(){vec2 q=gl_PointCoord-vec2(.5);float a=(1.-smoothstep(.09,.5,length(q)))*vGain*.63;gl_FragColor=vec4(.67,.79,.79,a);}`
  });
  const curtain=new pe(curtainPts,curtainMat);curtain.name="Division animated basin curtain";
  plazaCenter.add(curtain);
  // One transparent batch for the stronger, thin overflow ribbons; droplets
  // carry the smaller breaks in the moving curtain.
  const streamBuf=new de(),streamData=[],streamFaces=[];
  const segmentCount=9;
  for(let lane=0;lane<24;lane++){
    const phi=(lane+.19*Math.sin(lane*6.9))*6.283185/24;
    const b0=streamData.length/3;
    for(let k=0;k<=segmentCount;k++)for(const side of [-1,1])streamData.push(phi,k/segmentCount,side);
    for(let k=0;k<segmentCount;k++){
      const s0=b0+k*2;streamFaces.push(s0,s0+1,s0+3,s0,s0+3,s0+2);
    }
  }
  streamBuf.setAttribute("position",new oe(streamData,3));streamBuf.setIndex(streamFaces);
  streamBuf.computeBoundingSphere();streamBuf.boundingSphere.center.set(0,1.2,0);streamBuf.boundingSphere.radius=2.4;
  const streamMat=new te({
    transparent:true,depthWrite:false,side:2,uniforms:{uTime:kt},
    vertexShader:`
    uniform float uTime;varying float vHow;varying float vLane;varying float vSide;
    void main(){
      float a=position.x;float u=position.y;
      float r=1.558+.052*u+.087*u*u;
      float sway=sin(a*17.+u*8.-uTime*5.)*u*.011;
      float curve=a+sway+position.z*(.004+.008*u);
      vec3 p=vec3(cos(curve)*r,1.995-1.445*u,sin(curve)*r);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
      vHow=u;vLane=a;vSide=position.z;
    }`,
    fragmentShader:`
    precision highp float;uniform float uTime;varying float vHow;varying float vLane;varying float vSide;
    void main(){
      float beat=.40+.60*smoothstep(.26,.81,sin(vHow*19.-uTime*8.+vLane*14.)*.5+.5);
      float wet=.50+.5*sin(vLane*31.+uTime*1.65);
      float alpha=(1.-smoothstep(.21,1.,abs(vSide)))*beat*(.12+.20*wet);
      gl_FragColor=vec4(.58,.68,.65,alpha);
    }`
  });
  const veil=new m(streamBuf,streamMat);veil.name="Division thin flowing water ribbons";veil.renderOrder=3;plazaCenter.add(veil);

  // Shaded backdrop beyond the player boundary, reinforcing the public
  // plaza's photographed mature trees without reconstructing street routes.
  const divisionLegacyTrees=[];
  divisionLegacyTrees.push(x(G, U, 4.3, T, 56.15, !1));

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
  const plazaOldSeats=[], plazaOldPots=[];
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
    G.add(r);plazaOldSeats.push(r);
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
    divisionLegacyTrees.push(x(G, U, -11.5, T, 38.5, !1)),
    divisionLegacyTrees.push(x(G, U, 11.5, T, 38.5, !1)),
    divisionLegacyTrees.push(x(G, U, -11.5, T, 48, !1)),
    divisionLegacyTrees.push(x(G, U, 11.5, T, 48, !1)),
    plazaOldPots.push(it(G, U, -6.5, T, 41, Math.PI / 2)),
    plazaOldPots.push(it(G, U, 6.5, T, 41, -Math.PI / 2)),
    plazaOldPots.push(it(G, U, 0, T, 47.2, Math.PI)));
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
  // Decorative layer only. All display recesses are opaque scenery, not rooms.
  const dvStone=new f({color:0xb0a18b,roughness:.81,normalMap:R.normalMap,normalScale:new u(.22,.22)});
  const dvStoneLit=new f({color:0xd5c4a1,roughness:.74,normalMap:R.normalMap,normalScale:new u(.17,.17)});
  const dvIron=new f({color:0x242b2d,roughness:.63,metalness:.46});
  const dvTin=new f({color:0xa29379,roughness:.53,metalness:.31});
  const dvOxblood=new f({color:0x603133,roughness:.43,metalness:.19});
  const dvWarm=new f({color:0x8f6141,roughness:.58,emissive:0xffae54,emissiveIntensity:.27});
  const dvGold=new f({color:0xf5deb3,roughness:.45,emissive:0xffb558,emissiveIntensity:1.12});
  const dvGlass=new _({color:0xa6bfc3,transparent:true,opacity:.09,depthWrite:false,roughness:.19,metalness:.15,envMap:ut,envMapIntensity:.63});
  const dvBox=(mat,x,y,z,dx,dy,dz)=>K(G,mat,x,y,z,dx,dy,dz,false,false);
  const dvFace=(name,mat,x,y,z,width,height,side)=>{
    const p=new m(new ne(width,height),mat);p.position.set(x,y,z);p.rotation.y=side*Math.PI/2;
    p.receiveShadow=true;p.name='v57 '+name;G.add(p);return p;
  };
  const dvMap=(name,width,height,paint)=>{const tex=w(width,height,paint);tex.name='v57 '+name;tex.anisotropy=2;return tex};
  // Flush brick and a neighborhood bulletin in the old gray theater-side mass.
  // Original painted graphics; no copy of a venue advertisement or service door.
  const sideBrick=w(512,640,(ctx,W,H)=>{
    let seed=5959;const u=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    ctx.fillStyle='#837266';ctx.fillRect(0,0,W,H);
    for(let row=0,y=0;y<H;y+=10,row++)for(let x=-(row%2)*13;x<W;x+=26){
      const d=u()*25;
      ctx.fillStyle='rgb('+Math.round(151+d)+','+Math.round(95+d*.88)+','+Math.round(81+d*.8)+')';ctx.fillRect(x+.7,y+.7,24.9,8.6);
      ctx.fillStyle='rgba(35,23,19,.19)';ctx.fillRect(x,y+8.8,25,1);
    }
    for(let j=0;j<2600;j++){
      ctx.fillStyle=j%3?'rgba(36,27,21,.105)':'rgba(224,194,153,.17)';
      ctx.fillRect(u()*W,u()*H,u()*2+.4,u()*2+.3);
    }
    const stain=ctx.createLinearGradient(0,0,0,H);
    stain.addColorStop(0,'rgba(33,28,26,.25)');stain.addColorStop(.16,'rgba(24,23,21,0)');
    stain.addColorStop(.67,'rgba(24,23,21,0)');stain.addColorStop(1,'rgba(35,27,21,.32)');
    ctx.fillStyle=stain;ctx.fillRect(0,0,W,H);
  });
  v55Display(sideBrick,17.981,T+3.51,47.24,5.49,6.98,-1,'Division theater side | weathered common brick');
  const sideMortar=new f({color:0xc1ac90,roughness:.91}),sideMetal=new f({color:0x3b4545,roughness:.61,metalness:.24});
  for(const [y,h,d] of [[.20,.35,.11],[5.91,.08,.065],[6.74,.21,.17]])
    dvBox(sideMortar,17.965,T+y,47.24,d,h,5.52);
  for(const z of [45.32,48.94]){
    dvBox(dvIron,17.951,T+3.85,z,.078,.68,1.01);
    dvBox(sideMortar,17.939,T+3.45,z,.126,.105,1.17);
    for(let r=0;r<7;r++)dvBox(sideMetal,17.905,T+3.59+r*.081,z,.040,.024,.921);
  }
  const bulletin=w(512,352,(ctx,W,H)=>{
    ctx.fillStyle='#283e3b';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#e0be7d';ctx.lineWidth=3;ctx.strokeRect(13,13,W-26,H-26);
    ctx.textAlign='center';ctx.fillStyle='#e8dabc';ctx.font='bold 22px Georgia';ctx.fillText('NEIGHBORHOOD BULLETIN',W*.5,52);
    for(const [i,x,title,sub,ink,paper] of [
      [0,39,'PRINT NIGHT','Local makers · paper & ink','#50312a','#deceaa'],
      [1,271,'STREET GARDENS','A seed and tool exchange','#244a46','#d5cfad']
    ]){
      ctx.save();ctx.translate(x,78);ctx.rotate((i ? 1 : -1)*.022);
      ctx.fillStyle='rgba(15,21,20,.37)';ctx.fillRect(6,7,192,221);
      ctx.fillStyle=paper;ctx.fillRect(0,0,192,221);
      ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.strokeRect(9,9,174,202);
      ctx.fillStyle=ink;ctx.font='bold 17px Georgia';ctx.fillText(title,96,157);
      ctx.font='11px Georgia';ctx.fillText(sub,96,177);
      ctx.lineWidth=2;ctx.beginPath();ctx.arc(96,80,43,0,6.283);ctx.stroke();
      for(let j=0;j<9;j++){
        const a=j*.698;ctx.beginPath();ctx.ellipse(96+Math.cos(a)*24,80+Math.sin(a)*24,14,5,a,0,6.283);ctx.stroke();
      }
      ctx.restore();
    }
    ctx.fillStyle='rgba(228,244,237,.075)';
    ctx.beginPath();ctx.moveTo(28,317);ctx.lineTo(395,22);ctx.lineTo(467,22);ctx.lineTo(83,318);ctx.fill();
  });
  dvBox(dvIron,17.948,T+1.76,47.25,.105,1.00,1.37);
  dvBox(dvTin,17.879,T+2.25,47.25,.080,.052,1.39);
  dvFace('neighborhood kiosk bulletin art',new f({map:bulletin,roughness:.71}),17.886,T+1.755,47.25,1.28,.913,-1);

  const dvBankZ=(x)=>42-(x/768-.5)*15.94;
  const dvBankY=(y)=>T+9+(.5-y/896)*17.95;
  const dvTheatreZ=(x)=>39.4+(x/640-.5)*10.08;
  const dvTheatreY=(y)=>T+4.17+(.5-y/576)*8.32;
  const dvArch=(label,mat,x,points,uv)=>{
    const geo=new de();geo.setAttribute('position',new oe(points,3));
    if(!uv){uv=[];for(let j=0;j<points.length;j+=3)uv.push(points[j+2]*.35,points[j+1]*.35);}
    geo.setAttribute('uv',new oe(uv,2));
    geo.computeVertexNormals();const mesh=new m(geo,mat);mesh.name='v57 '+label;mesh.receiveShadow=true;G.add(mesh);return mesh;
  };
  const dvBankDisplay=dvMap('fictional archive print',256,256,(ctx,W,H)=>{
    const fade=ctx.createLinearGradient(0,0,0,H);
    fade.addColorStop(0,'#303527');fade.addColorStop(.34,'#8b754d');fade.addColorStop(1,'#3b3227');
    ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#5e5542';
    for(const x of [24,110,195])ctx.fillRect(x,10,12,192);
    ctx.fillStyle='#282721';ctx.fillRect(0,177,W,12);
    for(let j=0;j<3;j++){
      const x=28+72*j;ctx.fillStyle='#4a4638';ctx.fillRect(x+3,97,59,76);
      ctx.fillStyle='#b1a17c';ctx.fillRect(x,92,59,76);
      ctx.strokeStyle='#634e38';ctx.strokeRect(x+4,96,51,68);
      ctx.fillStyle='#514335';ctx.fillRect(x+12,111,35,27);
      ctx.fillStyle='#8a7958';ctx.fillRect(x+15,117,17,15);
      for(let k=0;k<4;k++){ctx.fillStyle='#715b3e';ctx.fillRect(x+11,145+k*4,38-(k%2)*7,1)}
    }
    ctx.fillStyle='#d5b87a';ctx.font='bold 12px Georgia';ctx.textAlign='center';
    ctx.fillText('NEIGHBORHOOD ARCHIVE',W/2,80);
    for(let j=0;j<1200;j++){
      ctx.fillStyle=j%2?'rgba(235,206,151,.09)':'rgba(11,14,17,.10)';
      ctx.fillRect(v55Rand(j+.32)*W,v55Rand(j+.91)*H,1+j%3,1);
    }
  });
  const dvBankInk=new f({map:dvBankDisplay,emissiveMap:dvBankDisplay,emissive:0xa28458,emissiveIntensity:.25,roughness:.51,side:2});
  const dvArchStone=new f({color:0xb2a38a,side:2,roughness:.81,normalMap:R.normalMap,normalScale:new u(.16,.16)});
  dvArchStone.name='v57 bank limestone reveal material';
  dvBankInk.name='v57 bank original opaque archive material';
  for(const [slot,Cx,Cy,r] of [[0,117,649,67],[1,384,589,98],[2,651,649,67]]){
    const cz=dvBankZ(Cx),cy=dvBankY(Cy),bottom=dvBankY(805),rx=r/768*15.94,ry=r/896*17.95;
    const segments=14,points=[],UV=[],reveal=[];
    const vertex=(at,depth,scale=1)=>[depth,cy+Math.sin(at)*ry*scale,cz+Math.cos(at)*rx*scale];
    const quad=(dst,a,b,c,d)=>dst.push(...a,...b,...c,...a,...c,...d);
    for(let j=0;j<segments;j++){
      const a=j/segments*Math.PI,b=(j+1)/segments*Math.PI;
      quad(points,vertex(a,-17.68,1.10),vertex(b,-17.68,1.10),vertex(b,-17.72,1),vertex(a,-17.72,1));
      quad(reveal,vertex(a,-17.72,1),vertex(b,-17.72,1),vertex(b,-17.965,1),vertex(a,-17.965,1));
    }
    // Glass stays within the shape, with modeled cills, separate frame and arch.
    const pane=[];
    for(let j=0;j<segments;j++){
      const a=vertex(j/segments*Math.PI,-17.947,.94),b=vertex((j+1)/segments*Math.PI,-17.947,.94);
      pane.push(-17.947,cy,cz,...a,...b);
    }
    quad(pane,[-17.947,bottom,cz-rx*.94],[-17.947,bottom,cz+rx*.94],[-17.947,cy,cz+rx*.94],[-17.947,cy,cz-rx*.94]);
    for(let i=0;i<pane.length;i+=3)UV.push(.5-(pane[i+2]-cz)/(rx*1.9),(pane[i+1]-bottom)/(cy+ry-bottom));
    dvArch('bank arch moulding '+slot,dvArchStone,-17.7,points,null);
    dvArch('bank curved reveal '+slot,dvArchStone,-17.7,reveal,null);
    if(slot!==1)dvArch('bank opaque archive panel '+slot,dvBankInk,-17.9,pane,UV);
    for(const sign of [-1,1]){
      dvBox(dvStoneLit,-17.85,(cy+bottom)/2,cz+sign*rx,.31,cy-bottom,.145);
      dvBox(dvIron,-17.915,(cy+bottom)/2,cz+sign*rx*.48,.09,cy-bottom,.05);
    }
    dvBox(dvIron,-17.904,(cy+bottom)/2,cz,.12,cy-bottom,.07);
    dvBox(dvIron,-17.902,cy-.05,cz,.12,.07,rx*1.9);
    dvBox(dvIron,-17.898,bottom+(cy-bottom)*.36,cz,.11,.059,rx*1.91);
    dvBox(dvStoneLit,-17.72,bottom-.04,cz,.61,.15,rx*2.27);
    dvBox(dvStone,-17.83,bottom-.16,cz,.58,.12,rx*2.25);
  }
  for(const z of [36.98,46.78]){
    dvBox(dvIron,-17.84,T+4.98,z,.44,.095,.21);
    dvBox(dvTin,-17.67,T+4.84,z,.16,.29,.15);
    dvBox(dvWarm,-17.53,T+4.85,z,.074,.20,.10);
  }
  // Theatre detail references silhouette/colors; printed displays and light layer are original.
  for(const [slot,x] of [[0,111],[1,529]]){
    const z=dvTheatreZ(x),cy=dvTheatreY(446);
    const poster=dvMap('fictional theatre handbill '+slot,192,256,(ctx,W,H)=>{
      const cream=slot?'#e7c98c':'#f3dfad',ink=slot?'#7d3835':'#253d44';
      ctx.fillStyle=cream;ctx.fillRect(0,0,W,H);
      for(let j=0;j<1800;j++){
        ctx.fillStyle=j%2?'rgba(60,38,25,.10)':'rgba(251,249,219,.18)';
        ctx.fillRect(v55Rand(j+.22)*W,v55Rand(j+.49)*H,1+j%2,1);
      }
      ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.strokeRect(9,9,W-18,H-18);
      ctx.strokeRect(14,14,W-28,H-28);ctx.fillStyle=ink;
      if(slot){
        ctx.beginPath();ctx.arc(96,81,38,0,Math.PI*2);ctx.fill();ctx.fillStyle=cream;
        ctx.beginPath();ctx.arc(108,73,25,0,Math.PI*2);ctx.fill();ctx.fillStyle=ink;
      }else{
        ctx.fillRect(53,51,86,65);ctx.fillStyle=cream;
        for(let i=0;i<4;i++)ctx.fillRect(60,58+i*14,72-i*6,5);
        ctx.fillStyle=ink;
      }
      ctx.textAlign='center';ctx.font='bold 23px Georgia';ctx.fillText(slot?'WIECZÓR':'LITTLE PRESS',W/2,153,151);
      ctx.fillText(slot?'FILMOWY':'NIGHT',W/2,180,151);
      ctx.font='bold 10px sans-serif';ctx.fillText(slot?'NEIGHBORHOOD FILM NIGHT':'ZINES • PRINTS • LETTERPRESS',W/2,211,153);
    });
    const paper=new f({map:poster,emissiveMap:poster,emissive:0x9c7252,emissiveIntensity:.31,roughness:.70});
    dvBox(dvIron,17.86,cy,z,.21,2.13,1.39);
    dvBox(dvOxblood,17.69,cy,z,.19,2.04,1.31);
    dvBox(dvWarm,17.562,cy,z,.06,1.93,1.21);
    dvFace('Chopin original framed handbill '+slot,paper,17.519,cy,z,1.14,1.87,-1);
    dvFace('Chopin glazing '+slot,dvGlass,17.425,cy,z,1.15,1.88,-1);
    for(const sign of [-1,1])dvBox(dvTin,17.476,cy,z+sign*.616,.09,2.03,.041);
    dvBox(dvGold,17.49,cy+.965,z,.055,.04,1.20);
    dvBox(dvOxblood,17.46,cy-.97,z,.22,.079,1.29);
  }
  for(const x of [130,320,510]){
    const z=dvTheatreZ(x),cy=dvTheatreY(133);
    for(const sign of [-1,1])dvBox(dvOxblood,17.941,cy,z+sign*.62,.09,2.04,.088);
    dvBox(dvOxblood,17.929,cy,z,.104,2.04,.063);
    dvBox(dvOxblood,17.922,cy-.01,z,.105,.069,1.21);
    dvBox(dvStoneLit,17.81,cy-1.1,z,.35,.1,1.56);
  }
  // Small amber practicals read as fixtures, not an all-scene extra light.
  const dvMarqueeCount=20;
  const dvBulbs=new l(new d(.09,.082,.064),dvGold,dvMarqueeCount),dvPose=new ce();
  for(let j=0;j<dvMarqueeCount;j++){
    dvPose.position.set(17.304,T+3.841,36.11+j*(6.55/(dvMarqueeCount-1)));
    dvPose.updateMatrix();dvBulbs.setMatrixAt(j,dvPose.matrix);
  }
  dvBulbs.name='v57 Chopin individually modeled amber marquee practicals';G.add(dvBulbs);
  dvBox(dvIron,17.31,T+3.92,39.4,.087,.051,7.15);
  dvBox(dvOxblood,17.167,T+4.070,39.4,.11,.154,7.61);
  // Decorative abrasion and visual saw cuts; no navigation or crossing lines.
  const dvConcreteTex=dvMap('scored aggregate sidewalk',384,256,(ctx,W,H)=>{
    ctx.fillStyle='#797971';ctx.fillRect(0,0,W,H);
    for(let row=0;row<4;row++)for(let col=0;col<6;col++){
      const x=col*64,y=row*64,j=row*6+col,k=139+v55Rand(j)*21|0;
      const hue=ctx.createLinearGradient(x,y,x+64,y+64);
      hue.addColorStop(0,`rgb(${k+9},${k+7},${k+2})`);hue.addColorStop(1,`rgb(${k},${k-2},${k-6})`);
      ctx.fillStyle=hue;ctx.fillRect(x+.7,y+.7,62.8,62.8);
    }
    for(let j=0;j<3100;j++){
      const x=v55Rand(j+.111)*W,y=v55Rand(j+.7)*H;
      ctx.fillStyle=j%2?'rgba(48,37,28,.23)':'rgba(237,225,195,.20)';
      ctx.fillRect(x,y,j%5===0?2.1:1,1+j%2*.3);
    }
    for(let j=0;j<12;j++){
      const x=v55Rand(j+.12)*W,y=v55Rand(j+.19)*H;
      const wash=ctx.createRadialGradient(x,y,0,x,y,14+j%5*8);
      wash.addColorStop(0,'rgba(70,55,36,.34)');wash.addColorStop(1,'rgba(70,55,36,0)');
      ctx.fillStyle=wash;ctx.fillRect(x-49,y-49,98,98);
    }
  });
  dvConcreteTex.wrapS=dvConcreteTex.wrapT=ie;dvConcreteTex.repeat.set(1,2.3);
  const dvPaving=new f({map:dvConcreteTex,bumpMap:dvConcreteTex,bumpScale:.016,roughness:.93,polygonOffset:true,polygonOffsetFactor:-2});
  for(const [x,z,length] of [[-15.25,42,15.3],[15.20,39.4,10.2]]){
    const slab=new m(new ne(2.67,length),dvPaving);slab.position.set(x,T+.009,z);slab.rotation.x=-Math.PI/2;slab.receiveShadow=true;slab.name='v57 distinguishing sidewalk aggregate';G.add(slab);
    dvBox(dvStone,x+(x<0?1.47:-1.47),T+.041,z,.12,.065,length);
  }
  const dvPaperMat=new f({color:0xc1a86b,roughness:.96,side:2});
  const dvPaper=new m(new ne(.27,.22,1,1),dvPaperMat);
  dvPaper.name='v57 gently moving scrap of handbill';dvPaper.rotation.set(-1.2,0,.26);dvPaper.position.set(14.16,T+.08,36.54);G.add(dvPaper);
  const dvMotion=(time)=>{
    dvGold.emissiveIntensity=1.08+Math.sin(time*.82)*.075;
    dvPaper.position.y=T+.07+Math.sin(time*1.6)*.016;
    dvPaper.rotation.z=.28+Math.sin(time*1.2)*.13;
  };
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
  // Keep the bus and its ground shadow in the road lane, parallel to the storefront.
  const divisionBusX=15.91, divisionBusZ=50.5, divisionBusY=T-.02;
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
    $.position.set(divisionBusX, T - 0.014, divisionBusZ),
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
    ((bus)=>{
      // Factory built a rectangular well coplanar with the tire/hub face.
      // Keep the same bus model, transform and chassis envelope. Inset only
      // the four factory well fillers behind the visible wheel cylinders.
      for(const mesh of bus.children){
        const box=mesh.geometry?.parameters;
        if(box?.width===.24&&box.height===.62&&box.depth===1.16){
          mesh.name='Division bus internal wheel-well filler';
          mesh.position.x=Math.sign(mesh.position.x)*1.01;
        }
      }
      return bus;
    })(Re(G, U, divisionBusX, divisionBusY, divisionBusZ, Math.PI, `56`, `MILWAUKEE NW`)),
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
  // Decorative plaza furniture, offset to the outside of the old bench
  // pockets. It does not contribute any wall, collision or routing data.
  const cyclesBinReady=new PlazaFixtureLoader().loadAsync(
    new URL('./division-plaza-receptacle-84b0c24c195b.glb',import.meta.url).href
  ).then(({scene})=>{
    const fitted=new c();fitted.add(scene);fitted.updateMatrixWorld(true);
    const bounds=new p().setFromObject(fitted),dims=bounds.getSize(new i());
    if(![dims.x,dims.y,dims.z].every(v=>Number.isFinite(v)&&v>.018))return;
    const base=Math.min(.625/dims.x, .625/dims.z);
    fitted.scale.set(base,Math.min(1,.95/dims.y),base);fitted.updateMatrixWorld(true);
    bounds.setFromObject(fitted);
    const center=bounds.getCenter(new i());
    fitted.position.set(-center.x,.005-bounds.min.y,-center.z);
    fitted.traverse(mesh=>{if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=true;}});
    const contact=w(160,160,(ctx,ww,hh)=>{
      const gr=ctx.createRadialGradient(ww/2,hh/2,7,ww/2,hh/2,74);
      gr.addColorStop(0,"rgba(26,23,20,.42)");
      gr.addColorStop(.48,"rgba(30,28,23,.22)");
      gr.addColorStop(1,"rgba(38,36,25,0)");
      ctx.fillStyle=gr;ctx.fillRect(0,0,ww,hh);
    });
    const groundMat=new g({map:contact,transparent:true,depthWrite:false,opacity:.72,polygonOffset:true,polygonOffsetFactor:-2});
    const groundGeo=new ne(.98,.98);
    // Existing game plazas are fictional and compressed; both are in
    // the furniture band, more than a meter away from any walking approach.
    for(const [idx,at] of [[1,[-6.91,46.72,.48]],[2,[6.95,37.22,2.65]]]){
      const anchor=new c();anchor.position.set(at[0],T,at[1]);anchor.rotation.y=at[2];
      anchor.name="Division | Cycles-baked plaza receptacle "+idx;
      const ground=new m(groundGeo,groundMat);
      ground.rotation.x=-Math.PI/2;ground.position.y=.010;ground.renderOrder=1;
      anchor.add(ground,fitted.clone(true));G.add(anchor);
    }
  }).catch(()=>{});

  // Architectural dressing in the existing rear block. No collision, route, or station changes.
  const divisionRowReady=new PlazaFixtureLoader().loadAsync(
    new URL('./division-commercial-row-275b5d4d948d.glb',import.meta.url).href
  ).then(({scene})=>{
    const lot=new c();lot.name="Division | Milwaukee streetscape";
    lot.position.set(0,T-.008,62);lot.rotation.y=Math.PI;
    scene.traverse(mesh=>{if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=true;mesh.raycast=()=>{};mesh.material.roughness=.74;}});
    lot.add(scene);G.add(lot);
  }).catch(()=>{});
  // Reuse exactly the prior plaza furniture footprints. Art does not
  // contribute a collision shape or any route or interaction data.
  const divisionElmReady=plantElm580(PlazaFixtureLoader,G,divisionLegacyTrees.map((stock,j)=>({
    stock,ground:T,yaw:[.28,1.08,3.11,.73,1.93][j],
    scale:[[.85,.92,.82],[.86,.91,.85],[.94,.95,.90],[.90,.94,.86],[.87,.88,.84]][j]
  })),{Bounds:p,Vector:i,paint:w,Plane:ne,Mesh:m,Basic:g,name:"Division"});

  // Original small-scale street dressing. Existing fictional station geometry, routes and game rules are untouched.
  const livedStreetReady586=new PlazaFixtureLoader().loadAsync(new URL('./division-lived-bf2b02a2b230.glb',import.meta.url).href).then(({scene})=>{
    const shadeMap=w(128,128,(ctx,W,H)=>{
      const fade=ctx.createRadialGradient(W/2,H/2,4,W/2,H/2,W*.48);
      fade.addColorStop(0,"rgba(25,22,20,.38)");fade.addColorStop(.5,"rgba(25,22,20,.20)");
      fade.addColorStop(1,"rgba(25,22,20,0)");ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
    });
    const shadeMat=new g({map:shadeMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    for(const [id,x,z,yaw,sw,sd] of [["NoticeBoard",-8.65,43.14,1.34,1.49,.75],["ChessTable",8.76,44.0,-1.45,2.02,1.32]]){
      const authored=scene.getObjectByName(id);
      if(!authored)throw Error("Missing original fixture "+id);
      authored.position.set(0,0,0);
      const anchor=new c();
      anchor.name="Division | Street detail · "+id;
      anchor.position.set(x,T+.012,z);anchor.rotation.y=yaw;
      const fit=new p().setFromObject(authored,true),dim=fit.getSize(new i());
      if(![dim.x,dim.y,dim.z].every(n=>Number.isFinite(n)&&n>.04&&n<3.4))throw Error("Invalid fixture bounds "+id+" "+dim.toArray());
      authored.position.y=-fit.min.y;
      authored.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
      const shade=new m(new ne(sw,sd),shadeMat);
      shade.rotation.x=-Math.PI/2;shade.position.y=.009;
      shade.renderOrder=1;
      anchor.add(authored,shade);G.add(anchor);
    }
  }).catch(error=>console.warn("Division street details not available",error));
  const divisionFurnitureReady = new PlazaFixtureLoader().loadAsync(
    new URL('./division-public-furniture-ac92b2bca584.glb',import.meta.url).href
  ).then(({scene})=>{
    const shadowMap=w(128,96,(ctx,x,y)=>{
      const shade=ctx.createRadialGradient(x*.5,y*.5,4,x*.5,y*.5,48);
      shade.addColorStop(0,"rgba(23,22,15,.40)");shade.addColorStop(.5,"rgba(27,24,15,.22)");
      shade.addColorStop(1,"rgba(24,24,15,0)");
      ctx.fillStyle=shade;ctx.fillRect(0,0,x,y);
    });
    const shadowMat=new g({map:shadowMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
    const specs=[
      ["planter",plazaOldPots,1.61,.79,.57,2],
      ["bench",plazaOldSeats,1.75,.585,.82,0]
    ];
    for(const [id,legacy,wid,dep,hei,twoSided] of specs){
      const asset=scene.getObjectByName("Division_"+id+"_baked");
      if(!asset?.isMesh)continue;
      const box=new p().setFromObject(asset);
      const dim=box.getSize(new i()),mid=box.getCenter(new i());
      if(![dim.x,dim.y,dim.z].every(v=>Number.isFinite(v)&&v>.05))continue;
      const sx=wid/dim.x,sz=dep/dim.z,sy=id==='bench'?hei/dim.y:Math.min(1.03,.998/dim.y);
      if(twoSided){asset.material.side=2;}
      asset.castShadow=false;asset.receiveShadow=true;asset.raycast=()=>{};
      const shadeGeo=new ne(wid*1.20,dep*1.6);
      for(let j=0;j<legacy.length;j++){
        const old=legacy[j],anchor=new c();
        anchor.position.copy(old.position);anchor.rotation.copy(old.rotation);
        anchor.name="Division | v577 "+id+" "+(j+1);
        const replacement=asset.clone(true);replacement.scale.set(sx,sy,sz);
        replacement.position.set(-mid.x*sx,.001-box.min.y*sy,-mid.z*sz);
        const shade=new m(shadeGeo,shadowMat);
        shade.rotation.x=-Math.PI*.5;shade.position.y=.007;shade.renderOrder=1;shade.raycast=()=>{};
        anchor.add(shade,replacement);G.add(anchor);old.visible=false;
      }
    }
  }).catch(error=>console.warn("Division plaza furniture could not load",error));
  return (
    Ae(G, new Set([...xt.map((e) => e.group),...plazaOldSeats,...plazaOldPots,...divisionLegacyTrees])),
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
      ready: Promise.all([livedStreetReady586,cyclesBinReady,divisionRowReady,loadNeighborhood576(G),divisionFurnitureReady,divisionElmReady]),
      attach() {},
      frame(e) {
        if(e.cam.position.z >= 29.85)dvMotion(e.time);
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


function loadNeighborhood576(root,onMount=()=>{}){
  return new PlazaFixtureLoader().loadAsync(new URL('./division-neighborhood-2dc26b70234d.glb',import.meta.url).href).then(({scene})=>{
    scene.name="Division | 12 individually detailed background buildings";
    scene.position.y=0;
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
