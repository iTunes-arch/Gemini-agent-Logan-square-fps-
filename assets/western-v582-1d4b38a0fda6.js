import{st as WesternFrontGeometry,ot as WesternFrontAttribute}from"./train-BwcV6xoY.js";
import {Z as WesternArtLoader} from './train-BwcV6xoY.js';
function westernOrchardPress(root){
  return new WesternArtLoader().loadAsync(new URL('./western-orchard-press-bbfb1a255361.glb',import.meta.url).href).then(({scene})=>{
    scene.name='Western | Orchard Press exterior relief';
    scene.position.set(-26.56, 0, -29.344);
    scene.rotation.y=-.01987;
    scene.traverse(o=>{
      if(!o.isMesh)return;
      o.castShadow=false; o.receiveShadow=true; o.raycast=()=>{};
      if(o.material)o.material.envMapIntensity=.66;
    });
    root.add(scene);
  }).catch(error=>console.warn('Optional Western facade unavailable',error));
}
import{at as W57Box,cn as W57Standard,lt as W57Canvas,Ut as W57Instanced,pn as W57Object}from"./train-BwcV6xoY.js";
import{attachStationFinish}from"./early-detail-v55-cc55b0abd19a.js";
import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as ee,St as te,T as ne,U as re,V as ie,W as ae,X as oe,Y as se,Z as ce,_ as le,_t as ue,a as de,at as fe,b as pe,bt as me,c as he,ct as ge,d as _e,dt as ve,et as ye,f as be,ft as xe,g as Se,gt as Ce,h as we,ht as Te,i as Ee,it as De,j as Oe,k as ke,l as Ae,lt as je,m as y,mt as b,n as x,nt as S,o as Me,ot as Ne,p as Pe,pt as Fe,q as Ie,r as Le,rt as Re,s as ze,st as Be,t as Ve,tt as He,u as Ue,ut as We,v as Ge,vt as Ke,w as qe,x as Je,xt as Ye,y as Xe,yt as Ze,z as Qe}from"./ventra-Du_bEEZO.js";import{t as $e}from"./three.module-qLRYMWTx.js";import{Ar as et,Bt as tt,Gr as C,Nt as nt,Rt as rt,Wr as w,_n as it,it as at,nn as ot,pt as st,r as ct,rn as lt,yr as ut}from"./train-BwcV6xoY.js";import{a as T,c as dt,i as E,l as ft,n as pt,o as mt,r as ht,s as gt,t as D}from"./elevated-BqdU-H2G.js";var _t=new URL(`blade-c-13dIdx_A.webp`,import.meta.url).href,vt=new URL(`cityground-c-BkdwpPiG.webp`,import.meta.url).href,yt=new URL(`clock-c-MR7uR_iE.webp`,import.meta.url).href,bt=new URL(`deco-c-BQt0gtDy.webp`,import.meta.url).href,xt=new URL(`deco-n-BgKOX1Mp.webp`,import.meta.url).href,St=new URL(`decotrim-c-BjfMNXkD.webp`,import.meta.url).href,Ct=new URL(`decotrim-n-NBhVDfqK.webp`,import.meta.url).href,wt=new URL(`flutes-c-BCM7uc1S.webp`,import.meta.url).href,Tt=`data:image/webp;base64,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`,Et=new URL(`granite-c-BYxVqppB.webp`,import.meta.url).href,Dt=`data:image/webp;base64,UklGRhwCAABXRUJQVlA4IBACAABwOgCdASoAAgACPikUiUOhoSEQBAAYAoS0t3C7sI9uAAALS2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snCgAD+/4xqf//ybL/ybL/ybL/k2X/90GWcN0gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=`,Ot=new URL(`letters-c-BWlygOqK.webp`,import.meta.url).href,kt=new URL(`letters-n-DfB1W41r.webp`,import.meta.url).href,O=new URL(`mural-c-CwsoQyd4.webp`,import.meta.url).href,At=new URL(`mural-n-B6djcUey.webp`,import.meta.url).href,jt=new URL(`perforated-c-uxgaz2eG.webp`,import.meta.url).href,Mt=new URL(`perforated-n-O3RU0zd4.webp`,import.meta.url).href,Nt=new URL(`signs-c-tPNurDku.webp`,import.meta.url).href,Pt=new URL(`skyline-c-DWKT5bl8.webp`,import.meta.url).href,Ft=new URL(`steelplate-c-Cfap3L5l.webp`,import.meta.url).href,It=`data:image/webp;base64,UklGRtQNAABXRUJQVlA4IMgNAACwUACdASoAAgACPikUiUOhoSEQBAAYAoS0t34+PkzrLZ3i7Ffbt9o+DWOyqo3/trn9pP4ZkXpP//8wG9756r1/45He+/wD//+qH4B//+uf4B//5fcAtLYq/6pGU9yo13M1TSwy043+9LQkYnuBSUq1eNeOZbJAqpKVbpcsgiEaA7a2JhRDZa2cqDf2ntFDy3iaACa3Sh7FJ4ieindPYpA4E1GiJbeiKK3pSRCIiJ5WXC3lKohl3pBbUlGiIc51In8ik8Uc1KDiIJxNwxERPRFFaInkRENZyirSERE/kREREtk8RyDBQJEUQhERE4mMXWIVEgGY3EQyncRE9ERERNJFYtqmIRMYi9TnzQYhERFDRIiKD0QyIl1AIhkREREOc6kUTEiL6ciIiU4Yf7Eif6FFQRVcROEr1MSiJCSFomUiIhkREREOcREoVWkpQoiGRERE0kRZw2lD0icNsKLHkRERR0RLb1OLWnEiIiJhW4D2IoEi5Qyk1RD0iIhkRERNJPU4iIREV9FIWIj1AiERERN9oZEUEDiIZERERDIiIib73300IwwRPRERE4lEIRERESq0x6iGREREQyIiIiGRFAkRRGUiIhkUniIniEQ5xEQpVEOcREKVRDIiIiIZERERDKT4QH6aQiIiIiWyIhlJohkREREwplIiaYxETiRERN9oZERFS9wxEQyIiIiWyIhlKK4icCIrJkpDZEZSIiGRFAkRERE4KIpKUlqBMpFVz/WciIiIlt6NYFguu3jAiIiIZFFdlmXbJUOB4j3GjyMxOnurRAkYYIicZBBkTs64E50XOkicSkpSIiIiHz0LTZvtDLtaRE4ET0RF2xaGehThFJXkplNJERLb0RRSEREREQAA/vRjf//k2X//5Nl//+TZf/ybL/oV/sj/sj47ZeqC7y97YCqhFinnckDQudiv3l5XvcqlKR9KSikYxw25R71aaUsUsLBLLwmJFtYrS8iU6RX2TFtbP5DrSjDYFMDKVMj/k5LgSLkMeSRtE9+GsZLYNinZw0+QZxpmgMALzl9dwE2ptAD8el5FaMLHwLVKFYtOYZox9sAXPvyFkyyK2sAyLkaY9c1xVFLXO1JUIGo7FSoqBWtweJEkpLgCzYCUe67u4MQ+IChLSensPncIB5f9LBULjtXjPWUvC56EB4p6PEPEigvJh0zAfwvb9S2JCSVqOlUgRwoD79rwcg0vDdNkEmJcYtdkijfGesfbBIjce+rp9bQHaZpZ38PFEhdtWJFfcvKvKfeveBnUokS7KmIbg3ZA4zNdnVokTq22g+i+lI88g7ECyW2IwaM2s+Z4CXepaEdi/5V4URZVecbiqv6LcmfVi//LeAVxdhZgo75lFcugAZ+CwFytNbi4+f2l2d66CFCXj2QlfivmnQymBL2lEgSGMjmEF5VyBjESomS/88+QMDtijE+e1m5gMGQ3lYS7C8tUQ1ISShBbl1riabUF14N+22B95N+ZGJGwv7qIqRmvp6HRxEeKMdFFnjuHZPpcetPO4hiDKafnO35we9D2EnlbWFPkWqAGkNFIYYB+8eCTwrFf6nRoAs/DUBMcNjbeIL2iF1OrY1U8IZEg7dVPx0BFqRNgYGVxJasa4LLAhwMmawSjG3rGCI+nArDGoMQbnBwP8qdNLXEiKfUlYtNs8pV4JUJ3QpTKoSchKtlLANRypUWA9pniA0WyDP3+n4PF63PZVH1RUT1j/jsZ9G5vfZEFmaNuS6vkhFK/mt7PHdxSCyS45QwvCT/a7hpsbO2g8t8g7EJ8790wfzmZupEtesOfhrGmnKtj+Rs5BcZliCRW2omhwowj7J4GLNG3TSCOhrBGXuXZftkNtnjrv4DSeAgTiEm96ce1yb42XsuJm45zdQVNOQEDCcdWcP4Je8nS4ROdzE77j5sg32hYbX70dfkZA4lmh3029XeFtFny1zTXvVhq3GAxfbbRNu6n/9kh3LdmnkgUDiQ//R3fnThYrmpaEg1OnhVPdjVG+akwuQ7ZUmMqUtlKcTlwfAu0dGj4Wpd/1fsj/Jx+m0QnDTafe/4wrEncVsLMZvHMDS0y21szIRQHPjRiOxD3Jms+IFQHl9PanVegZZeBbsVrAxAaMRheryRAFKwPxRk9NpGMARZq+E0aTsp12yaFJpm27zAFbrRB4PWsV6kGAKIqqeCm4mcWv5WnbTzzAp0gV83cTtV/If5tys23LX1zB9MDHrnqkmaCnCTOIYXMJxep5h+bybdL8mmIhyL/vJ5yq+aaQ7FdzPJZrzuqUL4GXfHZxl5q2PTjJcNe9KdTdh/EksCJr8PamyxEBDxJVJJfmAmgQPFaJQBc8v3J1rlPUyzD6wtbiZu4V29IJXHMikU6KsfIlgng5nZFIFBnIkfqnDhm8osbFmhGYloyR1G3bAuyZDSj1JoWjMmOge+UpFFDk4/WurqQKn8vqAXRit6dfRWU8OstavejHCTOVzB85FE+QJgs/SjImNq6BcXJ12AMOg+6KgqDB11bTAZH7OUcPcy8MmgPcDcDLVYyEEFH8ehvwg101SQ0Su6RJ9T0BZZn/Lm9vi9ynDH9Zi86pP+a2KWW6Syjm7+V0Pe2wYXeiQlySfDWdhe7X7aA7inqZCYbVqyUFMUfZczOVYS5CbOcRqjnXKYltn9ULfrMWSak5BWljS1oKbPkEBl6dqSgPN2d79/y69BjZaDalXtPVVV7yKzSbcwtDTTQiZNELgHnbJBdw4MWV/ybqKK/OgnP53sAZlVY1/bg+UXh+c9+n8t+E7iBgSxQUYVo3AwUZ5PSmMB9YXqNxtWxgrtQsk2AXN6qty1DcsepnAjKlxpHIhmEYRvoNz8x07+Zg3H1w3HdzrGToloSG5pJWeu+IQxMxC1AlHPz6t/8cDIFHrpB6Ks/sWQvPHkOX090XDyrVYWqcdCTZQIHDR0ya4uSyerposjMJcEfHbU1Zjcp4Kaf2e1/JWjSIpUbRGYQA2cvu4sOhnJuZNK5TCzHp8q0J+0by3sH4IMNATjdKgROn1lYjqWTtvmdpHVmiaFLp+W+VoFAPMbBF9ueHi5A4mqW3BF4AMZMwP0Wkk9+r5Ww2PZn7lDktVn3IPP8T/tuVKJTYWMrUXA0rmeP6nVgkygo/Got4bkqNwL7rIKd7qHSsVAV6hWJAyKuTmGIfOdnOvSVv9XZwqOby8qWrLQD3mFhL9BgeQroGyCPSV+4UafazEF+q1jJaURA8X0N4o3eeFXix3HXaQXkTZrQlUTlKmsKLsBRkCQHGRN4v36S3stve3nC7/ks3TTaI4KhUmCmAu2Rj0q3udhoYVAn+Ng7FBYTHb+thMsR437xNFcYYhxg43cFYDbCkhgxv1QqILHLJWVg5tBlCkbjepKK+PjhstlV+pe5nH2IrwnSjRS2QS48HPf3Svt3Z1+vfrQQzOiKDCsNYwEtLm1UGgV1+NAgLsQgJM4nX3+bTySk82ZqJYT/Hz6mkqJA4YtDfgqM9iVxnLL3dU0OQPxikaSqXvAtf7T50O4AyRHpLrVJlyM1UyozAXaNeEwwEoeuCMhIn+XTOQ3AJmbDvZbXrcmixscREb+insr3kvWCcVw8p3N+C/Iiu26fr7VrAZd7RV9jg6+2r1C1cb8PeBboR6FE3lo2xRdYdtHuRIKsDHqfsL9x6ZlVc7LWofUIFmKwzkP++6A4yPgbC85bJVKnz1Ym9NwjgIIUfxhOu9+cbsasjiNXioZdrWZwzdFgiazgjyUQBI2T9SPFABtkqkPZFohjXq4N2euGlAxTFzdP+KjMBq+gqakmjAMKrLbVt946gMlcMtBrAXeYfg4emtRZqnhpCmhktrae3u1mZDQz5C66qJ1TXIu8QLevv35uEIChp7C2qklKytykYjKB7dQHxCSH3TueQ87d5uwZ8FYd6h+LATskCg8lyn7TzRlWk5FITfiyn2Z2aXy6AhM3aNZoRZlI+mB+iqWiruam/XTcBy8B1yefnrFX0zBghzGuxWobFsn+iKJvnnJNXNR+FHXdxukRmemaPb2UlljJnCpfzvqgJRBvH2qUORvTP6SpvRVrATVPjj/sJOoBDGHKgzYcJf57aosn1+fYsfwB3ZgKLd6nGvYl4gSMICp5I7UlWDxW+mwqqaRQaowsmxV5YDGEZpdVY+c1IFE0bHsS9MSUjjoq3wZIwWwhBmz9bFCj2TRJa99a8v1zr7h6Zm3WYPWRdYK3Oln/MsFiMpXwK/vX6BSh/AS8yQcZKIVkdhf8R+Ssl6HneX9OwueNHGpodmL2N6qsB84SzqYWfUeqBF/hEgbIP1evS9KWlSgMJRH2MclhiHLJRkX9Txeg1jKNX3DhnQu7VCivZUzNxo3XfBzRuEn036933HoEDOmPXGi+KnnpD7FUGeCcdV6C4lDGjA9+MoGrSBZn3YEqeNHWRl5wXRMJviV5A2L7ha23wRGTK4R4swR/wrPQQuKvNHXilM/D2rWwm1+HB4alkfuCr5+eZNlep+3dCBuOoH/TFS1IkKDgQRbhI76Nj46BBkVBNOljalBqiiTX3boepbWBQ3PdEcSQCGdKmnzyFWcgN6aoaopv6AHoeGJAlZ2sJN4gqUuKDxvSGDFp75Mh05+u1eF9UMobUyChiYfGz0hL9Wnd5YKlkl3s3HWwEqfXfjk3GzQvl4NYyP2s27khfIAMt9xjVCOxvhKeqB8lCAeV93ZC958b4pM4bOlKMi2AAAA=`,Lt=new URL(`terrazzo-c-BxP34-v0.webp`,import.meta.url).href,Rt=new URL(`terrazzo-n-re8Cpr1M.webp`,import.meta.url).href,zt=new URL(`lm-city-Cc0zSBCQ.avif`,import.meta.url).href,Bt=new URL(`lm-core-DY91UVjw.webp`,import.meta.url).href,Vt=new URL(`lm-far-Cdp7IC8L.avif`,import.meta.url).href,Ht=new URL(`lm-ground-KnUW46ia.avif`,import.meta.url).href,Ut=new URL(`western-C8XsPCcq.glb`,import.meta.url).href,Wt=[[156.23,-116.78,1.12,0],[141.26,-104.26,.78,2],[80.7,-53.63,.92,2],[73.42,-47.55,1.03,1],[19.03,-2.08,1.01,2],[-13.11,24.79,.82,1],[-68.24,70.88,1.01,1],[-106.21,102.63,1.06,1],[-112.35,107.76,1.05,0],[-166.17,152.75,.97,0],[-172.74,158.25,1.15,1],[-180.43,164.68,.94,1],[-187.64,170.7,.85,0],[-193.48,175.59,.86,1],[184.61,-170.88,.88,0],[178.12,-165.45,1,0],[134.67,-129.13,1.11,1],[128.24,-123.75,.97,1],[88.18,-90.26,.76,0],[16.54,-30.36,.87,2],[-15.17,-3.85,.76,2],[-21.35,1.31,.79,1],[-28.11,6.96,.91,0],[-34.91,12.65,.9,0],[-68.73,40.92,1.11,0],[-75.49,46.57,.76,0],[-89.62,58.39,1.02,1],[-96.19,63.88,1.19,1],[-188.32,140.9,.84,0],[-194.85,146.37,.79,2],[-201.29,151.74,1.18,2],[-207.08,156.59,.76,2],[-71.99,151.96,.78,0],[-19.24,-215.91,.78,2],[-26.52,-225.6,1.08,1],[-32.81,-220.33,1.13,0],[65.98,162.8,1,1],[59.46,155,.95,0],[53.74,148.15,.83,2],[49.04,142.54,.87,2],[-.24,83.59,.91,2],[-5.86,76.87,1.14,0],[-10.55,71.25,.92,2],[-16.05,64.68,1.13,0],[-26.26,52.46,1.11,2],[-9.43,91.46,.91,1],[-65.55,24.34,.88,2],[214.99,24.54,1.02,2],[208.45,16.71,1.12,1],[202.43,9.52,.89,0],[197.87,4.07,.97,1],[193.16,-1.57,1,2],[187.47,-8.38,.93,1],[182.06,-14.85,.89,0],[176.87,-21.06,.91,1],[172.34,-26.48,1.11,2],[151.83,-51.01,.94,0],[146.43,-57.47,.96,0],[136.84,-68.94,.93,2],[130.95,-75.98,.98,0],[16.8,-212.52,1.03,0],[10.45,-220.12,.85,1],[194.63,19.05,1.03,1],[138.65,-47.9,.89,2],[127.4,-61.37,1.18,0],[3.34,-209.76,1.02,2],[-2.29,-216.48,.77,0],[192.42,-130.3,.77,0],[19,14,.8,1],[23.5,20,.75,2]],Gt={b0:99,b1:145,e1:5.6},k=Object.assign({"../assets/california/tex/benchwood-c.webp":te,"../assets/california/tex/benchwood-n.webp":Ye,"../assets/california/tex/brick-c.webp":me,"../assets/california/tex/brick-n.webp":Ze,"../assets/california/tex/brushed-c.webp":Ke,"../assets/california/tex/brushed-n.webp":ue,"../assets/california/tex/cityground-c.webp":Ce,"../assets/california/tex/concrete-c.webp":Te,"../assets/california/tex/concrete-n.webp":b,"../assets/california/tex/corrugated-c.webp":Fe,"../assets/california/tex/corrugated-n.webp":xe,"../assets/california/tex/deck-c.webp":ve,"../assets/california/tex/deck-n.webp":We,"../assets/california/tex/fac_brick_brown-c.webp":je,"../assets/california/tex/fac_brick_brown-n.webp":ge,"../assets/california/tex/fac_brick_cream-c.webp":Be,"../assets/california/tex/fac_brick_cream-n.webp":Ne,"../assets/california/tex/fac_brick_dark-c.webp":fe,"../assets/california/tex/fac_brick_dark-n.webp":De,"../assets/california/tex/fac_brick_red-c.webp":Re,"../assets/california/tex/fac_brick_red-n.webp":S,"../assets/california/tex/fac_greystone-c.webp":He,"../assets/california/tex/fac_greystone-n.webp":ye,"../assets/california/tex/fac_siding-c.webp":e,"../assets/california/tex/fac_siding-n.webp":_,"../assets/california/tex/fence-c.webp":ce,"../assets/california/tex/fence-n.webp":oe,"../assets/california/tex/galv-c.webp":se,"../assets/california/tex/galv-n.webp":u,"../assets/california/tex/garage-c.webp":Ie,"../assets/california/tex/grime-c.webp":d,"../assets/california/tex/grime-n.webp":s,"../assets/california/tex/ironwork-c.webp":ae,"../assets/california/tex/ironwork-n.webp":re,"../assets/california/tex/lattice-c.webp":c,"../assets/california/tex/lattice-n.webp":ie,"../assets/california/tex/paint-c.webp":n,"../assets/california/tex/paint-n.webp":Qe,"../assets/california/tex/pickets-c.webp":v,"../assets/california/tex/plaster-c.webp":f,"../assets/california/tex/plaster-n.webp":l,"../assets/california/tex/posters-c.webp":o,"../assets/california/tex/rooftops-c.webp":g,"../assets/california/tex/seam-c.webp":m,"../assets/california/tex/seam-n.webp":p,"../assets/california/tex/signs-c.webp":Oe,"../assets/california/tex/skyline-c.webp":t,"../assets/california/tex/stone-c.webp":ke,"../assets/california/tex/stone-n.webp":h,"../assets/california/tex/storefront-c.webp":i,"../assets/california/tex/tactile-c.webp":a,"../assets/california/tex/tactile-n.webp":ne,"../assets/california/tex/terracotta-c.webp":qe,"../assets/california/tex/terracotta-n.webp":r,"../assets/california/tex/ties-c.webp":ee,"../assets/california/tex/ties-n.webp":Je,"../assets/california/tex/tile-c.webp":pe,"../assets/california/tex/tile-n.webp":Xe,"../assets/california/tex/tracker-c.webp":Ge,"../assets/california/tex/tree-c.webp":le,"../assets/california/tex/valance-c.webp":Se,"../assets/california/tex/wall_brick_brown-c.webp":we,"../assets/california/tex/wall_brick_cream-c.webp":y,"../assets/california/tex/wall_brick_dark-c.webp":Pe,"../assets/california/tex/wall_brick_red-c.webp":be,"../assets/california/tex/wall_greystone-c.webp":_e,"../assets/california/tex/wall_siding-c.webp":Ue,"../assets/california/tex/wood-c.webp":Ae,"../assets/california/tex/wood-n.webp":he,"../assets/western/tex/blade-c.webp":_t,"../assets/western/tex/cityground-c.webp":vt,"../assets/western/tex/clock-c.webp":yt,"../assets/western/tex/deco-c.webp":bt,"../assets/western/tex/deco-n.webp":xt,"../assets/western/tex/decotrim-c.webp":St,"../assets/western/tex/decotrim-n.webp":Ct,"../assets/western/tex/flutes-c.webp":wt,"../assets/western/tex/flutes-n.webp":Tt,"../assets/western/tex/granite-c.webp":Et,"../assets/western/tex/granite-n.webp":Dt,"../assets/western/tex/letters-c.webp":Ot,"../assets/western/tex/letters-n.webp":kt,"../assets/western/tex/mural-c.webp":O,"../assets/western/tex/mural-n.webp":At,"../assets/western/tex/perforated-c.webp":jt,"../assets/western/tex/perforated-n.webp":Mt,"../assets/western/tex/signs-c.webp":Nt,"../assets/western/tex/skyline-c.webp":Pt,"../assets/western/tex/steelplate-c.webp":Ft,"../assets/western/tex/steelplate-n.webp":It,"../assets/western/tex/terrazzo-c.webp":Lt,"../assets/western/tex/terrazzo-n.webp":Rt}),Kt=Object.assign({"../assets/western/lm-city.avif":zt,"../assets/western/lm-core.webp":Bt,"../assets/western/lm-far.avif":Vt,"../assets/western/lm-ground.avif":Ht}),qt=Object.fromEntries(Object.entries(k).filter(([e])=>e.includes(`/western/`))),Jt=Object.fromEntries(Object.entries(k).filter(([e])=>!e.includes(`/western/`))),A=6.6,Yt=9,j=.03,Xt=-9.4,M=15.5,N=28,P={x:10.95,y:j,z:29},F=[[9,18.8],[18,29.5],[6.8,38.9],[4.7,41.1],[4.5,23.1]],Zt=new w(-.7672,.6414),I=new w(-.6414,-.7672),Qt=(e,t)=>(e-1.5)*I.x+t*I.y,L=(e,t)=>((e-1.5)*I.x-t)/-I.y,R=new C(.741,.616,-.268).normalize(),$t=5,en=new st(1,.93,.84);function z(e){return e<=M?A:e<=21?A-(e-M)*3.3/5.5:e<=22.5?3.3:e<=N?3.3-(e-22.5)*3.3/5.5:0}var B=(e,t)=>e>-9.450000000000001&&e<-7.3500000000000005&&t>15.3&&t<28.2,tn=E(F,.72),V=E(F,-.38),H=(e,t)=>T(tn,e,t),U=new w(...F[4]),W=new w(F[0][0]-U.x,F[0][1]-U.y).normalize(),G=new w(W.y,-W.x),K=[1.75,4.45],q=(e,t)=>(e-U.x)*W.x+(t-U.y)*W.y,J=(e,t)=>-((e-U.x)*G.x+(t-U.y)*G.y),Y=(e,t)=>new C(U.x+W.x*e-G.x*t,0,U.y+W.y*e-G.y*t),X=Y(3.1,-1.25),Z=Y(3.1,1.05),nn=[[-10.1,L(-10.1,-9.3)],[9,L(9,-9.3)],[27.6,L(9,-9.3)],[27.6,39.6],[-10.1,43.5]],rn=[F,E(F,.42)].flatMap(e=>{let t=[];return e.forEach((n,r)=>{let i=e[(r+1)%e.length];if(r<4)t.push([n,i]);else{let e=Math.hypot(i[0]-n[0],i[1]-n[1]),r=t=>[n[0]+(i[0]-n[0])*t/e,n[1]+(i[1]-n[1])*t/e];t.push([n,r(1.4)],[r(4.8),i])}}),t}),Q=(e,t,n)=>({set:e,tile:t,rough:n}),an={...Ee,steel:{set:`paint`,tile:2,color:4148554,rough:.5},canopysteel:{set:`paint`,tile:2,color:0xf0f0ee,rough:.4},alu:{set:`brushed`,tile:1,color:0xc9ccce,rough:.3,metal:1},roof:{set:`seam`,tile:1.8,color:0xe6e8e6,rough:.5},perforated:{set:`perforated`,tile:1.2,rough:.5},fascia:{set:`paint`,tile:2,color:0xeef0ef,rough:.4},skylight:{glass:!0,frost:!0},ledstrip:{color:0xfff8ee,emit:3},red:{set:`paint`,tile:2,color:0xb81c12,rough:.4},deco:Q(`deco`,1.2,.32),decostone:Q(`deco`,1.2,.36),decotrim:Q(`decotrim`,1,.32),flutes:Q(`flutes`,.5,.34),granite:Q(`granite`,2,.18),letters:Q(`letters`,[-1,1],.3),blade:{set:`blade`,tile:1,rough:.35,glow:.25},bronze:{set:`brushed`,tile:1,color:8018492,rough:.35,metal:1},brass:{set:`brushed`,tile:1,color:0xd2b06a,rough:.25,metal:1},terrazzo:Q(`terrazzo`,2.4,.15),coffer:{set:`plaster`,tile:2,color:0xf4ede0,rough:.85},glow:{color:0xffeccc,emit:2.6},clock:{set:`clock`,tile:1,rough:.3},mural:Q(`mural`,1,.3),curb:{set:`concrete`,tile:2,color:0xc8c4bc,rough:.9},soil:{set:`grime`,tile:1,color:3812384,rough:1},soffitpanel:{set:`plaster`,tile:2,color:0xe8e8e4,rough:.6}},on=new Set([...Le,`deco`,`decotrim`,`flutes`,`granite`,`letters`,`terrazzo`,`mural`,`perforated`]),$=gt({textures:D(qt,Jt),lightmaps:D(Kt),specs:an,bumpy:on}),sn=new et;function cn(e,t){t.shadowMap.enabled=!0,t.shadowMap.type=1;let n=ze(R,1024,512,de);e.background=n,e.backgroundIntensity=1;let r=new $e(t),i=r.fromEquirectangular(n).texture;r.dispose(),e.environment=i,e.environmentIntensity=1,e.fog=new nt(0xc4cfd9,150,820);let a=dt(e,R,en,$t),o=new tt(0xc2d8ff,7038038,.38);a.sun.shadow.radius=1.23,e.add(o),x(e,e=>$.load(e,!0),Wt,Gt,Zt);let s=Me(t,R),c=[],l=[],u=(e,t,n,r,i,a)=>c.push(new at(new C(e,t,n),new C(r,i,a)));for(let[e,t]of[[5.6,17],[-5.6,17],[-3.5,29],[3.5,29],[-3.5,41],[3.5,41]])u(e-.6,0,t-.6,e+.6,4.2,t+.6);for(let e of[21,22.5])for(let t of[-9.32,-7.48])u(t-.08,0,e-.08,t+.08,3,e+.08);for(let e of[13.6,15.5])u(Xt,0,e-.08,-9.24,6.3,e+.08);u(-6.15,0,L(-6,-9)-.15,-5.85,8,L(-6,-9)+.15),u(-2.55,0,33.9,-1.65,.95,37.7);for(let[e,t]of[[19,14],[23.5,20]])u(e-1.2,0,t-1.2,e+1.2,.55,t+1.2);for(let e=0;e<7;e++){let t=P.x+(e-3)*1.41;u(t-.16,j,P.z-.64,t+.16,1.09,P.z+.64)}u(4.9,j,P.z-.05,P.x-4.4,1.03,P.z+.05),u(P.x+4.4,j,P.z-.05,17.2,1.03,P.z+.05),u(5,j,30.9,5.76,1.8800000000000001,34.3),u(12.2,j,30.96,13.8,.51,31.44);for(let e=1;e<=14;e++){let t=-113.5+e*129.7/29*2;u(-5.55,A,t-.2,-5.15,9.6,t+.2)}for(let e of[-2.5,6,-26,-56,-70,-88])u(-6.69,A,e-.95,-6.21,7.449999999999999,e+.95);{let e=-43.8,t=9.05;u(-6.92,A,-49,-6.84,t,e),u(-6.88,A,-49.05,-5.35,t,-48.95),u(-6.88,A,-43.849999999999994,-5.35,t,-43.75),u(-5.39,A,-49,-5.31,t,-47.9),u(-5.39,A,-44.9,-5.31,t,e),u(-6.77,A,-47.35,-6.29,7.449999999999999,-45.45)}for(let e of[-15.5,-52,-80])u(-6.9,A,e-.07,-6.1,8.5,e+.07);for(let e of[-8,-20,-56])u(-6.95,A,e,-6.87,8.75,e+4.6);let d=new rt;e.add(d),attachStationFinish(e,"western");const westernCaseReady=installWesternV57(e);let f=sn.load(Ve);f.colorSpace=ut,f.anisotropy=4;let p=new lt({map:f,color:0xd2c8b8});for(let e of[31.4,32.6,33.8]){let t=new it(.96,1.82);t.rotateY(Math.PI/2),t.translate(5.775,.9600000000000001,e),d.add(new ot(t,p))}let m=e=>{let t=J(e.x,e.z);return t>.4&&t<.5&&e.y<2.7},h=mt(Ut,$,d,l,e=>e.startsWith(`prop-pane`)||e.startsWith(`prop-wind`)?1:e.startsWith(`prop-bin`)?3:2,(e,t)=>{(t===`deco`||t===`granite`||t===`decostone`)&&ht(e,(e,t,n)=>{if(!m(e)||!m(t)||!m(n))return!1;let r=[e,t,n].map(e=>q(e.x,e.z));return Math.min(...r)<K[1]+.3&&Math.max(...r)>K[0]-.3})}),g=(e,t,n,r)=>r.set(e,t,n),_=new C,v=(e,t)=>e>-7.4&&e<7.4&&t>-113.5&&t<16.2;return{id:`western`,name:`Western`,far:900,title:`WESTERN`,tagline:`BLUE LINE · ELEVATED`,objective:`Hold the platform and the stairs. Protect the survivors<br>in the station house on Western Avenue.`,unit:`CTA BODY 4 X24001930`,footer:`WESTERN · V1`,walls:c,props:l,bulletStop(e,t,n,r){return ft(rn,e,t,n,Yt,r)},surface(e,t,n){return t.y>.7?e.y>6.3?`wood`:`stone`:n?e.y>6.5&&n.min.x>-6.8&&n.max.x<-6.1&&n.max.y<7.5||H(e.x,e.z)&&n.max.y-n.min.y<.6?`wood`:`metal`:T(V,e.x,e.z)?`stone`:void 0},gate:P,train:{x:-1.9,y:A,stop:0,title:-1.8,approach:70.7},survivors:[[7.4,j,32.8],[9.6,j,32.2],[8.4,j,35.2]],extras:[[-5,A,2],[-6.2,A,-6.4],[-4.7,A,-13.6],[-5.9,A,-21.8]],start:{at:[-5.6,A,9.5],yaw:0,pitch:-.04},benchmark:{at:[-5.5,A,8],yaw:0,pitch:-.08},floor(e,t,n){if(B(e,t)){let e=z(t);return n>e-1?e:0}return n>4.5?A:H(e,t)?j:0},outside(e,t,n){if(n>4.5||B(e,t)&&n>z(t)-1)return!(e>-6.85&&e<-3.88&&t>-111.6&&t<15.4||e>-9.3&&e<-6.6&&t>13.7&&t<15.4||e>-9.280000000000001&&e<-7.5200000000000005&&t>15.2&&t<28.3);if(B(e,t)&&t>23.6||e<-9.35&&t>21.8&&t<28.2)return!0;let r=q(e,t),i=J(e,t);return r>K[0]&&r<K[1]&&i>-.6&&i<1.2?!1:i>0&&i<1.95&&r>1.2&&r<5?!0:H(e,t)?!1:T(V,e,t)?!0:!T(nn,e,t)||Qt(e,t)>-9.3},ceiling(e,t,n){if(B(e,t))return z(Math.min(Math.max(t,M),N))+2.6;if(n>4.5)return v(e,t)?9.8:9.2;if(H(e,t))return 5.8;if(Math.abs(e)<7.2&&t<46)return 4;let r=J(e,t),i=q(e,t);return r<0&&r>-2.4&&i>.6&&i<5.6?3.6:99},slope(e,t,n){return!B(e,t)||n<.05||n>6.55?0:t>M&&t<21||t>22.5&&t<N?-.6:0},spawn(e,t,n){return n.set(-1.95,A,t+ct[e%4]),-Math.PI/2},steer(e,t,n,r,i,a){if(r)return a.copy(i);let o=-4.4-t.lane%4*.62;if(e.y>5.4&&!B(e.x,e.z))return e.x>-3.95?g(-4.6,A,e.z,a):e.x>-6.8&&e.z<12.8?g(o,A,Math.min(e.z+2.5,14.4),a):e.x>-7.6?g(-8.4,A,14.6,a):g(-8.4,A,16.4,a);if(B(e.x,e.z)&&e.y>.25)return g(-8.4,0,29.2,a);if(e.x<-6.9&&e.z>23&&e.z<30.5)return g(-6.5,0,Math.max(e.z,29),a);if(!H(e.x,e.z)){let t=q(e.x,e.z);return J(e.x,e.z)>-1.7&&t>K[0]-.3&&t<K[1]+.3?g(Z.x,j,Z.z,a):e.x<-1.5&&e.z>23.4?g(-1,0,24.3,a):g(X.x,0,X.z,a)}return e.z<P.z-1.85?g(n,j,P.z-1.65,a):e.z<P.z+1.1?g(n,j,P.z+1.37,a):a.copy(i)},handLight(e,t,n,r,i){H(e,n)?r.set(.84,.74,.6):t>4.5&&v(e,n)?r.set(.92,.94,.98):t<4.5&&Math.abs(e)<7.2&&n<46?r.set(.7,.73,.78):r.set(1.2,1.13,1.02),i.set(-.2,.25)},titleCamera(e,t){e.position.set(-6.1+Math.sin(t*.11)*.3,8.35+Math.sin(t*.07)*.08,14.2),_.set(-3.2+Math.sin(t*.05)*.6,8.5,-24+Math.sin(t*.09)*1.5),e.lookAt(_)},pipeline:s,ready:Promise.all([h.then(()=>{applyV54Finish(d);westernV57MaterialGrade(d);return finishStorefrontBays581(d,sn,WesternFrontGeometry,WesternFrontAttribute,"Western",887021).catch(err=>console.warn("Western optional storefront art unavailable",err));}),westernOrchardPress(e),loadNeighborhood576(e),westernCaseReady]).then(()=>installExteriorBounce582(e,"Western")),attach({train:e}){pt(e)},frame(e){a.frame(e)}}}
// Offline-only finishing layer. Existing baked UVs, bump maps, materials and geometry stay intact.
function applyV54Finish(root){
  const finish={"canopysteel":[0.36,0.023,17,21,0.075],"roof":[0.55,0.027,25,7,0.078],"perforated":[0.53,0.018,22,22,0.065],"fascia":[0.43,0.023,18,24,0.075],"soffitpanel":[0.64,0.025,17,31,0.07],"alu":[0.39,0.031,11,42,0.09],"red":[0.43,0.021,22,22,0.075],"deck":[0.79,0.042,10,64,0.11],"bench":[0.56,0.04,12,65,0.1],"decotrim":[0.42,0.033,24,24,0.096],"decostone":[0.57,0.037,24,27,0.11],"granite":[0.27,0.026,30,22,0.08],"tactile":[0.75,0.023,24,24,0.07]}, seen=new Set();
  root.traverse(mesh=>{
    const m=mesh.material;
    if(!m||m.transparent||seen.has(m))return;
    const f=finish[m.name];
    if(!f)return;
    seen.add(m);
    if(m.isMeshStandardMaterial)m.roughness=f[0];
    const fill=(m.name==='deck'||m.name==='rafter'||m.name==='canopysteel'||m.name==='corrugated'||m.name==='soffitpanel')?.105:0;
    const original=m.onBeforeCompile, program=m.customProgramCacheKey;
    m.onBeforeCompile=function(shader,renderer){
      original.call(this,shader,renderer);
      const glsl=n=>Number(n).toFixed(3);
      if(fill)shader.fragmentShader=shader.fragmentShader.replace('irradiance += lightMapIrradiance;',
        'irradiance += lightMapIrradiance + vec3('+glsl(fill)+') * (1.0-smoothstep(0.06,0.55,dot(lightMapIrradiance,vec3(0.2126,0.7152,0.0722))));');
      shader.vertexShader='varying vec3 vV54Surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvV54Surface=(modelMatrix * vec4(transformed,1.)).xyz;');
      shader.fragmentShader='varying vec3 vV54Surface;\nfloat v54Hash(vec3 p){p=fract(p*0.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z); }\n'+shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\nvec3 v54Grid = vV54Surface * vec3('+glsl(f[2])+','+glsl(f[3])+','+glsl(f[3])+');'
        +'\nfloat v54Near = 1.-smoothstep(0.37,1.25,length(fwidth(v54Grid)));'
        +'\nfloat v54Broad = sin(vV54Surface.z*3.1 + vV54Surface.x*1.8)*0.28;'
        +'\nfloat v54Grain = v54Near*(v54Hash(floor(v54Grid))-0.5) + v54Broad;'
        +'\ndiffuseColor.rgb *= 1. + v54Grain*'+glsl(f[1] * 4)+';')
        .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+v54Grain*'+glsl(f[4])+',0.06,1.);');
    };
    m.customProgramCacheKey=function(){return program.call(this)+':v54-finish:'+m.name;};
    m.userData.v54Finish=true;
    m.needsUpdate=true;
  });
}
// Western v57: original decorative kit on the existing fictional game scene.
// Reference: Chicago-L Western/Milwaukee restoration, CTA Your New Blue.
// Surface accents only: no collision, route, props, architecture plans or AI changes.
function installWesternV57(scene){
  const art=new rt(); art.name='Western v57 · terracotta and platform details';
  scene.add(art);
  const solid=(color,roughness=.65,metalness=.08)=>new W57Standard({color,roughness,metalness});
  const cream=solid(0xc8b89e,.56), pale=solid(0xe1d5bb,.49), joint=solid(0x9b8b75,.67);
  const dark=solid(0x383d3f,.55,.40), zinc=solid(0x7d8280,.52,.46), brass=solid(0x857145,.53,.40);
  const diode=new lt({color:0xe6e5da,toneMapped:false});
  const specs=new Map();
  function add(mat,x,y,z,w,h,d,ry=0){if(!specs.has(mat))specs.set(mat,[]);specs.get(mat).push([x,y,z,w,h,d,ry]);}
  // Coordinates below are offsets from the existing art module's facade basis.
  const faceAngle=Math.atan2(-W.y,W.x);
  function fascia(mat,q,t,h,w,dy,d){const p=Y(q,t);add(mat,p.x,h,p.z,w,dy,d,faceAngle);}
  // Recessed-looking seams and fine stepped terracotta banding, borrowing the
  // vertical rhythm (not the exact architectural design) of the street facade.
  for (const q of [0.8,5.35]){
    fascia(joint,q,-.118,3.15,.52,4.15,.09);
    fascia(cream,q,-.185,3.34,.45,3.78,.074);
    for(const dx of [-.135,0,.135])fascia(pale,q+dx,-.232,3.46,.036,3.30,.037);
    for(let row=0;row<4;row++)fascia(row%2===0?pale:cream,q,-.25-row*.028,5.17+row*.10,.54-row*.064,.043,.058);
    fascia(zinc,q,-.182,1.46,.35,.63,.095);
    fascia(brass,q,-.245,1.46,.16,.32,.04);
  }
  for(const [w,y,t] of [[5.08,5.62,-.12],[4.80,5.72,-.16],[4.53,5.82,-.20]]){
    fascia(cream,3.08,t,y,w,.07,.105);
  }
  for(const q of [1.28,2.3,3.84,4.86]){
    fascia(dark,q,-.68,3.70,.34,.08,.19);
    fascia(diode,q,-.67,3.646,.285,.035,.125);
  }
  // Platform lamp kit: trims and frosted faces beneath existing white canopy.
  // Signs and hardware are flush with the fiction's rail side, not walk space.
  for(const z of [6,-4,-14,-24,-34,-44,-54,-64]){
    // Both staggered mounts hit the perforated roof underside at 10.3537.
    const roofY=10.3537;
    const housingTop=9.342, stemTop=roofY+.004;
    for(const offset of [-.40,.40]){
      add(zinc,-5.69,(stemTop+housingTop)*.5,z+offset,.053,stemTop-housingTop,.053);
      add(dark,-5.69,roofY-.006,z+offset,.159,.028,.139);
      add(dark,-5.69,housingTop+.006,z+offset,.103,.030,.104);
    }
    add(dark,-5.69,9.28,z,.215,.124,1.30);
    add(zinc,-5.69,9.235,z,.231,.040,1.15);
    add(diode,-5.69,9.207,z,.142,.024,1.06);
  }
  const mapCanvas=document.createElement('canvas');mapCanvas.width=512;mapCanvas.height=256;
  const ctx=mapCanvas.getContext('2d');ctx.fillStyle='#233541';ctx.fillRect(0,0,512,256);
  const shade=ctx.createLinearGradient(0,0,0,256);shade.addColorStop(0,'rgba(230,239,239,.11)');shade.addColorStop(1,'rgba(8,34,52,.16)');ctx.fillStyle=shade;ctx.fillRect(0,0,512,256);
  ctx.strokeStyle='#71848b';ctx.lineWidth=4;ctx.strokeRect(12,12,488,232);
  ctx.fillStyle='#96c5d7';ctx.fillRect(39,188,434,5);
  ctx.font='700 26px sans-serif';ctx.fillStyle='#dfddd0';ctx.textAlign='center';
  ctx.fillText('B L U E   L I N E',256,68);ctx.font='700 64px sans-serif';ctx.fillStyle='#f1f2e8';ctx.fillText('WESTERN',256,153);
  const texture=new W57Canvas(mapCanvas);texture.colorSpace=ut;
  const plate=solid(0xffffff,.63,.05);plate.map=texture;plate.emissive.set(0x789ba4);plate.emissiveMap=texture;plate.emissiveIntensity=.18;
  for(const z of [1.4,-14.25,-29.95]){
    add(dark,-6.59,8.04,z,.96,.46,.095);
    // Existing post ended high above the deck and never met the fence.
    add(zinc,-6.59,7.329,z-.041,.058,1.435,.080);
    add(dark,-6.59,6.620,z-.041,.29,.041,.191);
    for(const x of [-6.695,-6.485])for(const dz of [-.016,-.065])
      add(zinc,x,6.648,z+dz,.031,.018,.032);
  }
  const signs=new W57Instanced(new it(.89,.414),plate,3), placement=new W57Object();
  for(const [i,z] of [1.4,-14.25,-29.95].entries()){
    placement.position.set(-6.59,8.04,z+.051);placement.updateMatrix();signs.setMatrixAt(i,placement.matrix);
  }
  signs.raycast=()=>{};
  art.add(signs);
  // Original Art Deco-inspired enamel station-history placard, mounted on an
  // existing decorative flank. This is not copied signage or an access marker.
  const enamel=document.createElement('canvas');enamel.width=192;enamel.height=320;
  const ec=enamel.getContext('2d');
  ec.fillStyle='#283737';ec.fillRect(0,0,192,320);
  ec.strokeStyle='#af9160';ec.lineWidth=3;ec.strokeRect(9,9,174,302);ec.strokeRect(15,15,162,290);
  ec.fillStyle='#c8ae76';for(const [x,y,w,h] of [[52,71,88,5],[64,61,64,5],[75,51,42,5],[88,41,16,5]])ec.fillRect(x,y,w,h);
  ec.textAlign='center';ec.fillStyle='#f1dec1';ec.font='bold 23px serif';ec.fillText('WESTERN',96,116);
  ec.fillStyle='#bfa979';ec.font='bold 12px sans-serif';ec.fillText('M I L W A U K E E',96,141);
  ec.fillStyle='#d3c9b4';ec.font='15px sans-serif';
  for(const [i,line] of ['Decorative terracotta','Art Deco street front','Street-facing character'].entries())ec.fillText(line,96,183+i*19);
  ec.strokeStyle='#9c7e51';ec.beginPath();ec.moveTo(37,263);ec.lineTo(155,263);ec.stroke();
  ec.font='10px sans-serif';ec.fillText('STATION HERITAGE STUDY',96,283);
  const enamelMap=new W57Canvas(enamel);enamelMap.colorSpace=ut;
  const enamelFace=solid(0xffffff,.60,.12);enamelFace.map=enamelMap;enamelFace.emissiveMap=enamelMap;enamelFace.emissive.set(0xd5c193);enamelFace.emissiveIntensity=.30;
  // Place the backing into this flank's solid surface; text sits just proud.
  fascia(dark,5.15,-.246,2.15,.529,.858,.26);
  const ep=Y(5.15,-.384), epFace=new ot(new it(.493,.819),enamelFace);
  epFace.position.set(ep.x,2.15,ep.z);
  // This plane faces the street, not the inside of its backing.
  epFace.rotation.y=faceAngle+Math.PI;
  enamelFace.side=2;epFace.raycast=()=>{};art.add(epFace);
  // Replace only the old decorative flat print if the original mesh loads;
  // retain its existing backing and local fallback on an interrupted load.
  const heritageCaseReady=new WesternArtLoader().loadAsync(
    new URL('./western-art-deco-case-9f5bc3f142f2.glb',import.meta.url).href
  ).then(({scene:mount})=>{
    mount.name='Western | Cycles-baked heritage case';
    mount.position.copy(epFace.position);
    mount.rotation.copy(epFace.rotation);
    mount.traverse(mesh=>{
      if(!mesh.isMesh)return;
      mesh.castShadow=false;mesh.receiveShadow=true;mesh.raycast=()=>{};
      if(mesh.material)mesh.material.envMapIntensity=.78;
    });
    art.add(mount);
    epFace.visible=false;
  }).catch(error=>console.warn('Optional Western heritage case unavailable',error));

  const unit=new W57Box(1,1,1);
  for(const [material,profile] of specs){
    const batch=new W57Instanced(unit,material,profile.length);
    for(const [i,[x,y,z,w,h,d,ry]] of profile.entries()){
      placement.position.set(x,y,z);placement.rotation.set(0,ry,0);
      placement.scale.set(w,h,d);placement.updateMatrix();batch.setMatrixAt(i,placement.matrix);
    }
    batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();batch.raycast=()=>{};art.add(batch);
  }
  return heritageCaseReady;
}
function westernV57MaterialGrade(root){
  const changes={
    deco:[0xe5dac7,.58,.14], decostone:[0xd8c6a8,.61,.18], decotrim:[0xebdfc8,.49,.14],
    flutes:[0xd6c5ab,.59,.22], canopySteel:[0xeee9dc,.52,.11], canopysteel:[0xe2e0d7,.49,.11],
    alu:[0x9fa7aa,.46,.20], soffitpanel:[0xe5decf,.66,.11], steel:[0x44595e,.58,.22],
    deck:[0xaa9c86,.83,.22], bench:[0x997751,.63,.23], fascia:[0x9a9fa0,.54,.13],
    tactile:[0x26678e,.78,.24], perforated:[0xb0b8b7,.64,.15]
  }, seen=new Set();
  root.traverse(x=>{
    const m=x.material, a=m&&changes[m.name];if(!a||seen.has(m)||!m.isMeshStandardMaterial)return;
    seen.add(m);m.color.lerp(new st(a[0]),a[2]);m.roughness=a[1];m.userData.westernArt57=true;
  });
}

export{cn as create};

function loadNeighborhood576(root,onMount=()=>{}){
  return new WesternArtLoader().loadAsync(new URL('./western-neighborhood-7541ec88dd14.glb',import.meta.url).href).then(({scene})=>{
    scene.name="Western | 12 individually detailed background buildings";
    scene.position.y=-0.14;
    scene.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.raycast=()=>{};}});
    root.add(scene);onMount();
  }).catch(error=>console.warn("Optional neighborhood artwork unavailable",error));
}

/*
  Art-only mapping for the disconnected storefront quads in two original
  fictional street meshes. Their old V span crossed four wraps and U tiled
  text per metre. Preserve the same faces and interpolated baked-light UVs;
  partition long frontage strips into believable bays and never repeat V.
*/
async function finishStorefrontBays581(root,loader,Geometry,Attribute,label,salt){
  const targets=[];
  root.traverse(o=>{if(o.isMesh&&o.material?.name==="storefront"&&o.geometry?.index)targets.push(o);});
  if(!targets.length)return;
  const texture=await loader.loadAsync(new URL('./blue-line-storefront-elevations-9dd716831f73.webp',import.meta.url).href);
  texture.name="Storyfronts v58.1 | Cycles orthographic elevation atlas";
  texture.flipY=false;texture.wrapS=texture.wrapT=1001;texture.colorSpace='srgb';texture.anisotropy=4;texture.needsUpdate=true;
  const W=2400,H=1500,strideX=600,strideY=500,gutter=20,tileW=560,tileH=460;
  const epsilon=4.2e-3;
  function seeded(ind,at){
    let n=Math.imul(Math.round(at[0]*17),16381) ^ Math.imul(Math.round(at[2]*19),89463) ^ Math.imul(ind+17,46597) ^ salt;
    n=(Math.imul(n^(n>>>13),668265263))>>>0;
    return n;
  }
  function patch(old){
    const P=old.getAttribute("position"),U=old.getAttribute("uv1"),I=old.index;
    if(!P||!U||!I||I.count%3!==0||P.count>24000)return null;
    const parent=new Int32Array(P.count);for(let i=0;i<parent.length;i++)parent[i]=i;
    const group=new Map();
    function head(i){let j=i;while(parent[j]!==j)j=parent[j];while(parent[i]!==i){const next=parent[i];parent[i]=j;i=next;}return j;}
    for(let t=0;t<I.count;t+=3){
      const a=head(I.getX(t)),b=head(I.getX(t+1)),c=head(I.getX(t+2));parent[b]=a;parent[c]=a;
    }
    for(let t=0;t<I.count;t+=3){
      const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2), key=head(a);
      if(!group.has(key))group.set(key,{vertices:new Set(),face:[a,b,c]});
      const g=group.get(key).vertices;g.add(a);g.add(b);g.add(c);
    }
    const position=[],normal=[],uv=[],lm=[],indices=[];
    let faces=0,bays=0,narrow=0;
    const pt=i=>[P.getX(i),P.getY(i),P.getZ(i)],luv=i=>[U.getX(i),U.getY(i)];
    const compareV=(x,y)=>P.getY(x)-P.getY(y);
    function mix(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t);}
    for(const g of group.values()){
      const ids=[...g.vertices].sort(compareV);if(ids.length!==4)return null;
      const [a,b,c]=g.face.map(pt),u=b.map((n,i)=>n-a[i]),v=c.map((n,i)=>n-a[i]);
      const Na=u[1]*v[2]-u[2]*v[1],Nb=u[2]*v[0]-u[0]*v[2],Nc=u[0]*v[1]-u[1]*v[0];
      const area=Math.hypot(Na,Nb,Nc);
      if(!Number.isFinite(area)||area<1e-4||Math.abs(Nb/area)>.21)return null;
      const face=[Na/area,Nb/area,Nc/area];
      const xdir=i=>P.getX(i)*face[2]-P.getZ(i)*face[0];
      const south=ids.slice(0,2).sort((a,b)=>xdir(a)-xdir(b)),north=ids.slice(2).sort((a,b)=>xdir(a)-xdir(b));
      const [BL,BR,TL,TR]=[...south,...north],A=pt(BL),B=pt(BR),C=pt(TL),D=pt(TR);
      if(Math.abs(A[1]-B[1])>epsilon||Math.abs(C[1]-D[1])>epsilon||C[1]-A[1]<2.5)return null;
      const width=Math.hypot(B[0]-A[0],B[2]-A[2]),height=C[1]-A[1];
      if(width<=.045||!Number.isFinite(width))return null;
      const bc=Math.max(1,Math.min(12,Math.round(width/4.68)));
      const mid=mix(A,D,.5);
      const offset=seeded(faces,mid);
      // Corner returns and thin stone reveals use the original non-lettered panels,
      // not distorted shop names. Long frontages cycle unique art without duplicates.
      for(let j=0;j<bc;j++){
        const tile=width/bc<2.62?8+((offset+j)%2):(offset+(j%8)*5)%8;
        if(tile>=8)narrow++;
        const l=j/bc,r=(j+1)/bc;
        const xs=(tile%4)*strideX+gutter,ys=Math.floor(tile/4)*strideY+gutter;
        const ul=(xs+1)/W,ur=(xs+tileW-1)/W,vt=(ys+1)/H,vb=(ys+tileH-1)/H;
        const verts=[mix(A,B,l),mix(A,B,r),mix(C,D,r),mix(C,D,l)];
        const light=[mix(luv(BL),luv(BR),l),mix(luv(BL),luv(BR),r),mix(luv(TL),luv(TR),r),mix(luv(TL),luv(TR),l)];
        const off=position.length/3;
        for(let k=0;k<4;k++){position.push(...verts[k]);normal.push(...face);lm.push(...light[k]);}
        uv.push(ul,vb,ur,vb,ur,vt,ul,vt);indices.push(off,off+1,off+2,off,off+2,off+3);
        bays++;
      }
      faces++;
    }
    if(!faces||!bays||position.length>85000)return null;
    const geometry=new Geometry();
    geometry.setAttribute('position',new Attribute(new Float32Array(position),3));
    geometry.setAttribute('normal',new Attribute(new Float32Array(normal),3));
    geometry.setAttribute('uv',new Attribute(new Float32Array(uv),2));
    geometry.setAttribute('uv1',new Attribute(new Float32Array(lm),2));
    geometry.setIndex(indices);geometry.computeBoundingBox();geometry.computeBoundingSphere();
    return {geometry,faces,bays,narrow};
  }
  const installed=[];
  for(const obj of targets){
    const result=patch(obj.geometry);if(!result){console.warn('Storefront source quads did not match',label);continue;}
    const prev=obj.geometry;
    obj.geometry=result.geometry;obj.material.map=texture;
    obj.material.normalMap=null;
    obj.material.needsUpdate=true;
    obj.name=label+" | corrected storefront bays";
    obj.userData.storefrontVisual={faces:result.faces,bays:result.bays,narrow:result.narrow};
    prev.dispose();
    installed.push(obj);
  }
  if(!installed.length)texture.dispose();
}

// Exterior-only daylight grading. Existing baked lighting, sky, shadows, physics
// and navigation remain unchanged. No extra lights, render pass, or texture fetch.
function installExteriorBounce582(root, station) {
  const shop=/\| corrected storefront bays$|Cycles-baked commercial row|Orchard.Press.*exterior|independently.modeled.neighborhood/;
  const touched=new Set(), breakdown={paving:0,masonry:0,storefront:0,authored:0};
  for(const o of root.children)if(o.name===station+" | exterior daylight grouped")return;
  root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const materials=Array.isArray(mesh.material)?mesh.material:[mesh.material];
    let chain=mesh, authored=false;
    while(chain&&chain!==root){
      if(shop.test(chain.name)){authored=true;break;}
      chain=chain.parent;
    }
    for(const mat of materials){
      if(!mat||touched.has(mat)||mat.transparent||mat.alphaTest>.10||!(mat.isMeshStandardMaterial||mat.isMeshPhysicalMaterial||mat.isMeshPhongMaterial||mat.isMeshLambertMaterial))continue;
      const name=(mat.name||"").toLowerCase();
      let category;
      if(name==="storefront")category="storefront";
      else if(name==="cityground"||name==="curb")category="paving";
      else if(/^(fac_|wall_|coping$|garage$)/.test(name))category="masonry";
      else if(authored)category="authored";
      else continue;
      touched.add(mat);breakdown[category]++;
      const strength=({paving:.37,masonry:.39,storefront:.53,authored:.36})[category]*(station==="Western"?1.11:1.00);
      const shelfMask=category==="storefront"&&mat.map?.name?.includes("v58.1");
      const key=mat.customProgramCacheKey, hook=mat.onBeforeCompile;
      mat.onBeforeCompile=function(shader,renderer){
        hook.call(this,shader,renderer);
        if(!shader.fragmentShader.includes("#include <opaque_fragment>"))return;
        shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
          // Work in linear light, and only add the strongest fill where the
          // existing lightmap and direct sun leave a genuinely dark surface.
          vec3 v582Luma = vec3(.2126,.7152,.0722);
          vec3 v582Base = max(diffuseColor.rgb,vec3(.0));
          float v582Ratio = dot(max(outgoingLight,vec3(.0)),v582Luma) / max(.036,dot(v582Base,v582Luma));
          float v582Shade = 1.0-smoothstep(.16,.70,v582Ratio);
          float v582Up = clamp(dot(normal, normalize(mat3(viewMatrix)*vec3(0.,1.,0.))),-.8,1.);
          float v582SkyFacing = .53+.28*v582Up;
          vec3 v582Indirect = mix(vec3(1.03,.930,.777),vec3(.816,.935,1.08),v582SkyFacing);
          outgoingLight += v582Base * v582Indirect * ${strength.toFixed(4)} * v582Shade;
          ${shelfMask ? `
            #ifdef USE_MAP
              // Match the authored atlas, not an arbitrary screen-space tint.
              // Only the two opaque display windows on selected occupied shop tiles
              // get a warm reflection; no spill into the lettering, sill, or returns.
              vec2 v582Atlas = clamp(vMapUv,vec2(.0001),vec2(.9999))*vec2(4.,3.);
              vec2 v582Cell = floor(v582Atlas);
              vec2 v582Local = fract(v582Atlas);
              float v582Tile = v582Cell.x+4.0*v582Cell.y;
              float v582Live = (1.0-step(.1,abs(v582Tile-0.))) * 1.0
                             +(1.0-step(.1,abs(v582Tile-2.))) * .56
                             +(1.0-step(.1,abs(v582Tile-4.))) * .82
                             +(1.0-step(.1,abs(v582Tile-7.))) * .63;
              float v582Side = smoothstep(.058,.16,v582Local.x)*(1.0-smoothstep(.340,.405,v582Local.x))
                             + smoothstep(.604,.669,v582Local.x)*(1.0-smoothstep(.844,.932,v582Local.x));
              float v582Band = smoothstep(.365,.475,v582Local.y)*(1.0-smoothstep(.72,.815,v582Local.y));
              float v582Shelf = .73+.27*smoothstep(.50,.80,cos((v582Local.y-.47)*20.));
              float v582Glow = v582Live * v582Side * v582Band * v582Shelf * (.42+.58*v582Shade);
              outgoingLight += vec3(.093,.055,.024) * v582Glow;
            #endif
          ` : ""}
          #include <opaque_fragment>
        `);
      };
      mat.customProgramCacheKey=function(){return key.call(this)+":exterior-bounce-582:"+station+":"+category+(shelfMask?":retail":"");};
      mat.needsUpdate=true;
      mat.userData.exteriorDaylight582={station,category,shelfMask};
    }
  });
  root.userData.exteriorDaylight582={materials:touched.size,breakdown};
}
