import {architectureSlugs,artProfile} from './station-architecture-v610.js';
const g=id=>document.getElementById(id), sv=g('plate'), select=g('pick');
const colors=n=>'#'+n.toString(16).padStart(6,'0');
for(const id of architectureSlugs){const e=document.createElement('option');e.value=id;e.textContent=artProfile(id).name;select.append(e);}
const svg='http://www.w3.org/2000/svg';
const add=(name,at,word)=>{const e=document.createElementNS(svg,name);for(const [k,v] of Object.entries(at))e.setAttribute(k,v);if(word)e.textContent=word;sv.append(e);return e;};
const rect=(x,y,w,h,fill,extra={})=>add('rect',{x,y,width:w,height:h,fill,...extra});
const path=(d,fill,stroke='none',s=1)=>add('path',{d,fill,stroke,'stroke-width':s});
const line=(x1,y1,x2,y2,stroke,s=1)=>add('line',{x1,y1,x2,y2,stroke,'stroke-width':s});
const label=(x,y,v,color='#273d46',size=14)=>add('text',{x,y,fill:color,'font-size':size,'font-family':'ui-monospace, monospace','font-weight':650},v);
let pos=0;
function change(n){
 pos=(n+architectureSlugs.length)%architectureSlugs.length;
 const p=artProfile(architectureSlugs[pos]), [sky,accent,body,steel,glow]=p.colors.map(colors);
 select.value=p.slug;
 g('type').textContent='Study '+String(pos+1).padStart(2,'0')+' / 18 · '+p.confidence;
 g('name').textContent=p.name;
 const items=p.visual.map(v=>{const li=document.createElement('li');li.textContent=v;return li;});
 g('material-list').replaceChildren(...items);g('source').href=p.source;g('scene').href='./?station='+p.slug;
 g('caption').textContent=(p.kind==='vault'?'Interior finish study':'Platform canopy and material study')+' · Interpretive artwork, not surveyed geometry.';
 sv.setAttribute('aria-label',p.name+' architectural study, unmeasured');sv.replaceChildren();
 rect(0,0,900,440,'#dfddcf');rect(33,28,834,384,'#f0e9d9',{stroke:'#6c827c','stroke-width':1});
 for(let x=45;x<864;x+=20)line(x,51,x,392,'#68766522');
 for(let y=59;y<405;y+=20)line(43,y,855,y,'#68766522');
 label(54,51,p.kind==='vault'?'INTERIOR / FINISH SAMPLE':'CANOPY / MATERIAL SAMPLE');
 label(742,51,'NOT TO SCALE','#516d6e',12);
 rect(77,339,746,24,'#b5b6a3');line(76,338,824,338,'#334747',2.1);
 if(p.kind==='vault'){
   const tg=p.style==='new-tile';
   rect(164,156,573,182,body);
   for(let y=171;y<337;y+=19)for(let x=170;x<726;x+=42)rect(x+(y%2?0:9),y,36,14,(x+y)%5===0?steel:body,{stroke:'#939d953e','stroke-width':1});
   const d=tg?'M161 169 Q247 69 333 170 Q450 15 566 172 Q654 69 739 170':'M161 180 Q450 -23 739 180';
   path(d,'none',steel,30);path(d,'none','#405657',2.1);
   rect(165,272,571,20,accent);rect(165,292,571,7,steel);
   for(const x of [221,658]){
     rect(x,169,20,168,accent);rect(x-8,169,37,8,accent);rect(x-8,329,37,10,steel);
   }
   for(const x of [296,500]){line(x+51,113,x+51,144,steel,4);rect(x,143,102,12,'#7e9195');rect(x+7,155,88,8,glow);}
   rect(333,218,237,41,'#15324c',{stroke:steel,'stroke-width':3});label(352,245,p.name.split(' (')[0].toUpperCase(),'#eff6ee',20);
   if(p.style==='green-glaze')for(let i=0;i<8;i++)rect(476+i*14,310,12,21,i%3?accent:steel);
   if(p.style==='inlay')for(let i=0;i<7;i++)rect(350+i*27,302,25,26,i%3?body:steel);
 }else{
   rect(165,163,570,175,'#b3c4bd');rect(170,189,558,148,body,{opacity:.49});
   for(let i=0;i<8;i++){const x=181+i*69;rect(x,202,63,98,'#8fa9a4',{stroke:steel,'stroke-width':3});line(x+54,206,x+4,286,'#e0e5cc88',2);}
   const shapes={angular:'M123 175 L311 135 L446 153 L593 121 L778 156 L773 181 L126 182 Z',gullwing:'M123 152 L447 176 L775 151 L773 178 L448 196 L125 174 Z','branch-canopy':'M123 162 L318 159 L451 177 L599 160 L775 162 L775 184 L123 184 Z',truss:'M97 139 H801 V172 H97Z'};
   path(shapes[p.style]||'M123 164 H777 V184 H123Z',p.style==='truss'||p.style==='blue-fascia'?'#246397':steel,'#3e5558',2);
   if(p.style==='truss'){line(132,189,766,189,accent,4);for(let i=0;i<14;i++){const x=137+i*44;line(x,173,x+21,190,accent,3);line(x+21,190,x+44,173,accent,3);}}
   for(const x of [222,659]){
     rect(x,180,13,159,'#526869');
     if(['gullwing','branch-canopy','angular'].includes(p.style)){line(x+6,222,x-28,176,'#526869',7);line(x+6,222,x+40,175,'#526869',7);}
   }
   if(p.style==='glass-block')for(let i=0;i<13;i++)for(let j=0;j<3;j++)rect(291+i*23,209+j*23,21,21,i%3===0?'#9eb9b5':body,{stroke:accent,'stroke-width':1});
   if(p.style==='quatrefoil')for(let i=0;i<8;i++)for(let j=0;j<3;j++){
     const x=312+i*34,y=204+j*34;
     rect(x,y,32,32,[accent,body,'#9d7797','#bd9b62'][(i+j)%4]);add('circle',{cx:x+12,cy:y+12,r:10,fill:'#e6d1a4',opacity:.7});
   }
   const title=p.name.split(' (')[0].toUpperCase();
   rect(318,289,265,39,p.style==='blue-fascia'?'#265f92':'#203f59');label(331,313,title,'#eff3ed',Math.min(18,298/title.length));
 }
 const keys=[['SITE LIGHT',sky],['PAINT',accent],['MASONRY',body],['METAL',steel],['GLAZING',glow]];
 keys.forEach(([name,c],i)=>{const x=91+i*154;rect(x,380,27,15,c,{stroke:'#4b676c','stroke-width':.6});label(x+35,391,name,'#3b5054',11);});
}
g('prev').addEventListener('click',()=>change(pos-1));g('next').addEventListener('click',()=>change(pos+1));
select.addEventListener('change',()=>change(select.selectedIndex));
const query=new URLSearchParams(location.search);change(Math.max(0,architectureSlugs.indexOf(query.get('station'))));
