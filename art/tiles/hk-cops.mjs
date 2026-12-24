import {W,H,rng,f,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(31),d='#050914';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="905" cy="270" r="300" fill="#6fa8ff" opacity=".45" filter="url(#b70)"/><circle cx="905" cy="270" r="185" fill="url(#moon)"/>`;
 s+=`<ellipse cx="1200" cy="440" rx="320" ry="260" fill="#ff1f3d" opacity=".85" filter="url(#b70)"/><ellipse cx="520" cy="530" rx="300" ry="170" fill="#2258ff" opacity=".6" filter="url(#b70)"/>`;
 const city=(base,lo,hi,c,wc,op)=>{for(let x=-20;x<W;){const w=34+r()*56,h=lo+r()*(hi-lo);s+=`<rect x="${f(x)}" y="${f(base-h)}" width="${f(w)}" height="${f(h+200)}" fill="${c}"/>`;for(let yy=base-h+10;yy<base+40;yy+=15)for(let xx=x+7;xx<x+w-9;xx+=13)if(r()<.24)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="5" height="6" fill="${wc[Math.floor(r()*wc.length)]}" opacity="${op}"/>`;x+=w+4}};
 city(520,60,220,'#1b3470',['#bcd8ff','#ffd9a0'],.55);city(590,40,150,'#0e1d46',['#ffd9a0','#ff6a70','#8fc4ff'],.85);
 s+=`<rect y="520" width="${W}" height="120" fill="#5b8cff" opacity=".14" filter="url(#b30)"/>`;
 // smoke
 const puff=(n,y,sp,c,o)=>{let g='';for(let i=0;i<n;i++)g+=`<ellipse cx="${f(380+r()*900)}" cy="${f(y+r()*sp)}" rx="${f(50+r()*100)}" ry="${f(12+r()*26)}" fill="${c}" opacity="${o}"/>`;return`<g filter="url(#b30)">${g}</g>`};
 s+=puff(16,430,130,'#9fbcf0',.22);
 // rooftop
 s+=`<path d="M540 618L640 592H1190L1300 620V740H540Z" fill="${d}"/><path d="M-20 668H560V740H-20Z" fill="${d}"/><path d="M540 618L640 592H1190L1300 620" stroke="#ff4a5c" stroke-width="4" fill="none"/><path d="M660 618H1170" stroke="#2a4a8c" stroke-width="3" opacity=".7"/>`;
 // water tank and aerial
 s+=`<path d="M1150 594l10 -54M1232 604l-10 -64M1152 570l76 28M1228 570l-74 26" stroke="${d}" stroke-width="7"/><rect x="1140" y="470" width="104" height="76" fill="${d}"/><path d="M1134 470L1192 444L1250 470Z" fill="${d}"/><path d="M1142 474V544M1144 490H1242M1144 524H1242" stroke="#ff4a5c" stroke-width="2.5" opacity=".65"/><rect x="630" y="548" width="90" height="48" fill="${d}"/><path d="M630 549h90" stroke="#6fb2ff" stroke-width="3"/><path d="M660 548V470M640 484h40M646 500h28" stroke="${d}" stroke-width="5"/>`;
 // man facing left (mirrored for the other)
 const man=(gun)=>`<g>`+tap([[-30,-132,15],[-44,-70,10],[-52,-6,7]],d)+tap([[-52,-6,8],[-72,-4,5]],d)+tap([[-12,-132,15],[-6,-70,10],[-8,-6,7]],d)+tap([[-8,-6,8],[-28,-4,5]],d)
 +`<path fill="${d}" d="M-40 -252C-20 -264 2 -260 6 -244C4 -200 0 -170 4 -130L16 -34Q0 -40 -8 -34L-22 -116L-40 -38Q-60 -34 -80 -48C-60 -100 -52 -140 -50 -176C-54 -214 -52 -240 -40 -252Z"/>`
 +(gun?tap([[-34,-238,13],[-70,-204,9],[-86,-244,6]],d)+`<path d="M-93 -246L-86 -290L-77 -289L-79 -262L-70 -260L-74 -250L-82 -250L-84 -242Z" fill="${d}"/>`
 :tap([[-34,-238,13],[-60,-188,9],[-84,-146,6]],d)+`<path d="M-90 -146L-114 -128L-108 -120L-98 -127L-94 -116L-84 -120L-88 -133L-80 -140Z" fill="${d}"/>`)
 +`<path d="M-30 -256h20v14h-20Z" fill="${d}"/><ellipse cx="-21" cy="-275" rx="19" ry="22" fill="${d}"/><path d="M-41 -280Q-40 -302 -16 -300Q4 -296 0 -270L-4 -280Q-18 -290 -34 -282Z" fill="${d}"/></g>`;
 const rim=`<g style="filter:drop-shadow(-4px 0 0 #6fb2ff)">`;
 s+=`<g transform="translate(884 598) scale(1.15)"><g style="filter:drop-shadow(-3px -1px 0 #7cc0ff)">${man(true)}</g></g><g transform="translate(930 598) scale(-1.11 1.11)"><g style="filter:drop-shadow(-3px -1px 0 #ff4a5c)">${man(false)}</g></g>`;
 // doves
 const dove=(x,y,k,a,fl)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k*fl} ${k})"><path d="M-30 2C-16 -6 0 -6 14 -4C18 -12 28 -12 32 -6L40 -4L31 0C28 10 10 12 -6 8L-36 18L-32 8L-44 8Z M-8 -2C-12 -28 -26 -44 -46 -52C-20 -54 6 -36 10 -6Z M4 -3C8 -26 22 -42 40 -46C32 -34 28 -18 18 -4Z" fill="#eef5ff"/></g>`;
 s+=dove(690,190,1.15,-14,1)+dove(755,330,.8,10,-1)+dove(1110,170,1.3,8,-1)+dove(1170,330,.85,-10,1)+dove(1030,82,.65,-20,1)+dove(590,310,.55,6,1)+dove(820,100,.5,12,1);
 s+=puff(9,585,50,'#8fa8dc',.22);
 for(let i=0;i<14;i++){const x=600+r()*660,y=80+r()*400;s+=`<path d="M${f(x)} ${f(y)}q8 -8 18 -2q-8 8 -18 2Z" fill="#e8f2ff" opacity=".6" transform="rotate(${f(r()*180)} ${f(x)} ${f(y)})"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1e"/><stop offset=".55" stop-color="#112a63"/><stop offset="1" stop-color="#2a4f9a"/></linearGradient><radialGradient id="moon"><stop offset="0" stop-color="#eaf3ff"/><stop offset="1" stop-color="#9cc2f4"/></radialGradient>`;
 return frame('hk-cops',s,{zh:'警匪',en:'COPS &amp; GANGSTERS',seal:'枪战',shade:'#020512'},defs)}
export default art();
