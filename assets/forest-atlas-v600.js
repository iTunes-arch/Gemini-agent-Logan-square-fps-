import {additions} from './forest-line-v600-data.js';
const points={"41020":[41.929728,-87.708541],"40570":[41.921939,-87.69689],"40670":[41.916157,-87.687364],"40590":[41.909744,-87.677437],"40320":[41.903355,-87.666496],"41410":[41.896075,-87.655214],"40490":[41.891189,-87.647578],"40380":[41.885737,-87.630886],"40370":[41.883164,-87.62944],"40790":[41.880703,-87.629378],"40070":[41.878183,-87.629296],"41340":[41.875568,-87.631722],"40430":[41.875539,-87.640984],"40350":[41.875474,-87.649707],"40470":[41.87592,-87.659458],"40810":[41.875706,-87.673932],"40220":[41.875478,-87.688436],"40250":[41.874341,-87.70604],"40920":[41.873797,-87.725663],"40970":[41.871574,-87.745154],"40010":[41.870851,-87.776812],"40180":[41.872108,-87.791602],"40980":[41.87349,-87.806961],"40390":[41.874257,-87.817318]};
const first=[['logan','Logan Square',41020,'Subway'],['california','California',40570,'Elevated'],['western','Western (O’Hare branch)',40670,'Elevated'],['damen','Damen',40590,'Elevated'],['division','Division',40320,'Subway'],['chicago','Chicago Avenue',41410,'Subway'],['grand','Grand',40490,'Subway']];
const records=[...first,...additions.map(p=>[p.slug,p.name,p.id,p.kind==='vault'?'Subway':p.kind==='terminal'?'Terminal':'West branch'])];
const svg=document.querySelector('#atlas'), groups=document.querySelector('#stop-groups');
const lngScale=Math.cos(41.9*Math.PI/180)*111320,latScale=111132;
const xy=records.map(([, , id])=>[(points[id][1]+87.82)*lngScale,(points[id][0]-41.87)*latScale]);
const allX=xy.map(x=>x[0]),allY=xy.map(x=>x[1]),west=Math.min(...allX),east=Math.max(...allX),south=Math.min(...allY),north=Math.max(...allY);
const ratio=Math.min(508/(east-west),298/(north-south));
const X=x=>43+(x-west)*ratio,Y=y=>49+(north-y)*ratio;
const ns='http://www.w3.org/2000/svg';
function svgEl(name,attrs={},value=''){
 const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 if(value)el.textContent=value;svg.append(el);return el;
}
for(let x=Math.ceil(west/1000)*1000;x<east+750;x+=1000)svgEl('line',{x1:X(x),y1:30,x2:X(x),y2:369,class:'grid'});
for(let y=Math.floor(south/1000)*1000;y<north+350;y+=1000)svgEl('line',{x1:24,y1:Y(y),x2:577,y2:Y(y),class:'grid'});
svgEl('polyline',{points:xy.map(([x,y])=>[X(x),Y(y)].join(',')).join(' '),class:'route'});
for(const [x,y] of xy)svgEl('circle',{cx:X(x),cy:Y(y),r:4.8,class:'dot'});
svgEl('path',{d:'M557 37 l-5 12 h10 z M557 48 v20',fill:'#b9d9e4',stroke:'#b9d9e4','stroke-width':1.5});
svgEl('text',{x:557,y:28,'text-anchor':'middle',class:'text'},'N');
svgEl('line',{x1:43,x2:43+ratio*1000,y1:383,y2:383,stroke:'#b9d9e4','stroke-width':2});
svgEl('text',{x:43,y:400,class:'text'},'1 km');
const pin=svgEl('circle',{r:8,class:'pin'}), label=svgEl('text',{class:'text'});
const navs=[['milwaukee','Milwaukee corridor',0,7],['loop','Downtown',7,13],['west','West branch',13,24]], buttons=[];
for(const [id,name,lo,hi] of navs){
 const h=document.createElement('h3');h.id=id;h.className='group';h.textContent=name;groups.append(h);
 const ul=document.createElement('ol');ul.className='stops';ul.start=lo+1;groups.append(ul);
 for(let i=lo;i<hi;i++){
   const item=document.createElement('li'),button=document.createElement('button');
   button.type='button';button.setAttribute('aria-pressed','false');const n=document.createElement('span'),word=document.createElement('span');
   n.textContent=String(i+1).padStart(2,'0');word.textContent=records[i][1];button.append(n,word);item.append(button);ul.append(item);buttons.push(button);
   button.addEventListener('click',()=>{select(i);if(matchMedia('(max-width:759px)').matches)document.querySelector('.result').scrollIntoView({block:'nearest'});});
   button.addEventListener('keydown',e=>{
     if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
     e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?records.length-1:(i+(e.key==='ArrowUp'?-1:1)+records.length)%records.length;buttons[j].focus();select(j);
   });
 }
}
function select(i){
 const [slug,name,,kind]=records[i],[x,y]=xy[i];
 pin.setAttribute('cx',X(x));pin.setAttribute('cy',Y(y));
 const align=X(x)>370;
 label.setAttribute('text-anchor',align?'end':'start');label.setAttribute('x',X(x)+(align?-14:14));label.setAttribute('y',Y(y)-10);label.textContent=name;
 document.querySelector('#station-ordinal').textContent='STOP '+String(i+1).padStart(2,'0')+' / 24';
 document.querySelector('#station-name').textContent=name;document.querySelector('#station-kind').textContent=kind;
 const play=document.querySelector('#play');play.href='./?station='+slug;play.setAttribute('aria-label','Play '+name);
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
select(Math.max(0,records.findIndex(r=>r[0]===new URLSearchParams(location.search).get('station'))));
