import {W,H,rng,f,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(91),d='#020d0c',vx=880;
 let s=`<rect width="${W}" height="${H}" fill="url(#bg)"/><ellipse cx="${vx}" cy="260" rx="300" ry="290" fill="#3fc0a0" opacity=".45" filter="url(#b70)"/>`;
 // lancet stained windows
 const win=(x,y,w,h,o)=>{const p=`M${x-w/2} ${y+h}V${y+w*.7}Q${x-w/2} ${y+w*.1} ${x} ${y-w*.2}Q${x+w/2} ${y+w*.1} ${x+w/2} ${y+w*.7}V${y+h}Z`,id='w'+x;let g='';const cs=['#ffd36a','#4fd8b8','#2a9d8f','#f2a63a','#9be8c8','#d9603a','#1f7f86'];const cw=w/4,ch=w/3;for(let yy=y-w*.2;yy<y+h;yy+=ch)for(let i=0;i<4;i++){const xx=x-w/2+i*cw;g+=`<path d="M${f(xx)} ${f(yy)}h${f(cw)}l0 ${f(ch)}h${f(-cw)}Z" fill="${cs[Math.floor(r()*cs.length)]}" stroke="${d}" stroke-width="3"/>`}
  return`<clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="#7ff0d0" opacity="${o*.5}" filter="url(#b30)"/><g clip-path="url(#${id})" opacity="${o}">${g}<path d="M${x} ${y-w*.2}V${y+h}" stroke="${d}" stroke-width="7"/></g><path d="${p}" fill="none" stroke="${d}" stroke-width="10"/>`};
 s+=win(vx,70,150,300,1)+win(vx-160,150,70,230,.8)+win(vx+160,150,70,230,.8);
 s+=win(470,190,80,200,.38)+win(1262,190,80,200,.38);
 // rose
 s+=`<circle cx="${vx}" cy="14" r="48" fill="#ffd36a" opacity=".85"/>`;for(let i=0;i<10;i++){const a=i/10*6.283;s+=`<path d="M${vx} 14L${f(vx+Math.cos(a)*50)} ${f(14+Math.sin(a)*50)}" stroke="${d}" stroke-width="4"/>`}s+=`<circle cx="${vx}" cy="14" r="50" fill="none" stroke="${d}" stroke-width="8"/><circle cx="${vx}" cy="14" r="17" fill="#4fd8b8" stroke="${d}" stroke-width="5"/>`;
 // light shafts
 s+=`<g fill="#d8ffe8" opacity=".1" filter="url(#b10)"><path d="M830 90L880 90L640 640L470 640Z"/><path d="M890 90L940 90L1280 620L1130 640Z"/></g>`;
 // arches and pillars in perspective
 for(const[dx,w,top,bot,c]of[[235,30,100,420,'#0d3a34'],[330,48,50,480,'#092c29'],[460,72,-20,570,'#06211f']]){for(const sd of[-1,1]){const x=vx+sd*dx;s+=`<rect x="${x-w/2}" y="${top+90}" width="${w}" height="${bot-top-90}" fill="${c}"/><rect x="${x-w*.7}" y="${top+84}" width="${w*1.4}" height="12" fill="${c}"/><path d="M${x-w/2} ${top+90}Q${x-sd*dx*.1} ${top-20} ${vx} ${top-70}" stroke="${c}" stroke-width="${w*.6}" fill="none"/>`}}
 // floor and aisle
 s+=`<path d="M-20 420H1300V740H-20Z" fill="url(#floor)"/><path d="M${vx-56} 420H${vx+56}L${vx+260} 740H${vx-260}Z" fill="url(#aisle)"/><path d="M${vx-56} 420L${vx-260} 740M${vx+56} 420L${vx+260} 740" stroke="#f2b84a" stroke-width="3" opacity=".6"/>`;
 // pews
 for(let i=0;i<5;i++){const t=i/5,y=432+t*t*230+i*14,inner=75+(y-420)*.66,h=12+i*9;for(const sd of[-1,1]){const x0=vx+sd*inner,x1=vx+sd*(inner+80+i*60);s+=`<path d="M${x0} ${y}L${x1} ${y+6}V${y+h+6}L${x0} ${y+h}Z" fill="${d}"/><path d="M${x0} ${y}L${x1} ${y+6}" stroke="#d99a3a" stroke-width="2" opacity=".6"/>`}}
 // candles
 const candle=(x,y,k)=>`<circle cx="${f(x)}" cy="${f(y-22*k)}" r="${f(13*k)}" fill="#ffb02e" opacity=".3" filter="url(#b4)"/><rect x="${f(x-3*k)}" y="${f(y-16*k)}" width="${f(6*k)}" height="${f(16*k+r()*8*k)}" rx="${f(1.5*k)}" fill="#f4dfae"/><path d="M${f(x)} ${f(y-31*k)}q${f(7*k)} ${f(10*k)} 0 ${f(14*k)}q${f(-7*k)} ${f(-4*k)} 0 ${f(-14*k)}Z" fill="#ffd76a"/><circle cx="${f(x)}" cy="${f(y-21*k)}" r="${f(2.2*k)}" fill="#fff8d8"/>`;
 let cs=[];for(const sd of[-1,1])for(let i=0;i<110;i++){const t=Math.pow(r(),1.25),y=424+t*230,edge=60+(y-420)*.62;cs.push([vx+sd*(edge+(r()-.25)*30*(1+t*2)),y,.4+t*1.1])}
 for(const sd of[-1,1])for(let i=0;i<46;i++)cs.push([vx+sd*(150+r()*250),428+r()*30,.45+r()*.2]);
 s+=`<ellipse cx="${vx-250}" cy="540" rx="210" ry="110" fill="#ff9a22" opacity=".3" filter="url(#b70)"/><ellipse cx="${vx+250}" cy="540" rx="210" ry="110" fill="#ff9a22" opacity=".3" filter="url(#b70)"/>`+cs.sort((a,b)=>a[1]-b[1]).map(c=>candle(...c)).join('');
 // man walking away, long coat
 s+=`<ellipse cx="${vx}" cy="596" rx="80" ry="10" fill="#000" opacity=".7" filter="url(#b4)"/><ellipse cx="${vx}" cy="400" rx="90" ry="150" fill="#bfffe0" opacity=".28" filter="url(#b30)"/><g transform="translate(${vx} 594) scale(1.04)" style="filter:drop-shadow(-3px -1px 0 #ffc65a) drop-shadow(3px -1px 0 #ffc65a)">`
  +tap([[-13,-96,11],[-17,-50,8],[-20,-8,6]],d)+tap([[-20,-8,7],[-22,-1,7]],d)+tap([[12,-96,11],[15,-58,9],[19,-22,6]],d)+tap([[19,-22,7],[20,-16,6]],d)
  +`<path fill="${d}" d="M-10 -252C-24 -249 -38 -244 -40 -230C-34 -196 -26 -170 -24 -150C-30 -110 -46 -66 -62 -30Q-44 -36 -30 -26Q-18 -34 -3 -30L0 -84L3 -30Q20 -34 34 -28C32 -70 26 -112 24 -150C26 -170 34 -196 40 -230C38 -244 24 -249 10 -252Z"/>`
  +tap([[-33,-234,10],[-42,-188,8],[-45,-142,5.5],[-45,-130,5]],d)+tap([[33,-234,10],[42,-188,8],[46,-142,5.5],[46,-130,5]],d)+`<ellipse cx="0" cy="-276" rx="17" ry="21" fill="${d}"/><path d="M-9 -250h18v-14h-18Z" fill="${d}"/><path d="M0 -236V-90M-10 -250L0 -238L10 -250" stroke="#2a6a5a" stroke-width="2.5" fill="none"/></g>`;
 // doves
 const dove=(x,y,k,a,fl)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k*fl} ${k})"><path d="M-30 2C-16 -6 0 -6 14 -4C18 -12 28 -12 32 -6L40 -4L31 0C28 10 10 12 -6 8L-36 18L-32 8L-44 8Z M-8 -2C-12 -28 -26 -44 -46 -52C-20 -54 6 -36 10 -6Z M4 -3C8 -26 22 -42 40 -46C32 -34 28 -18 18 -4Z" fill="#f4fff8"/></g>`;
 s+=dove(700,215,1.25,-12,1)+dove(1075,165,1.1,10,-1)+dove(775,335,.65,8,1)+dove(1010,300,.75,-14,-1)+dove(1170,310,.9,6,-1)+dove(620,105,.7,-18,1)+dove(985,75,.5,12,1);
 for(let i=0;i<70;i++)s+=`<circle cx="${f(500+r()*760)}" cy="${f(60+r()*520)}" r="${f(.8+r()*2.4)}" fill="#ffd98a" opacity="${f(.15+r()*.5)}"/>`;
 const defs=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#031a18"/><stop offset=".6" stop-color="#0d4a42"/><stop offset="1" stop-color="#05201d"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#155348"/><stop offset="1" stop-color="#02100e"/></linearGradient><linearGradient id="aisle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d08a"/><stop offset=".35" stop-color="#7a5a24"/><stop offset="1" stop-color="#1a1406"/></linearGradient>`;
 return frame('star-zhourunfa',s,{zh:'周润发',en:'CHOW YUN-FAT',seal:'英雄',shade:'#010f0d',sealC:'#a8711a'},defs)}
export default art();
