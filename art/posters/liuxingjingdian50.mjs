import {rng,f} from '../lib.mjs';
const W=500,H=750;
function t(){
 const r=rng(50),d='#1c0b14',G='#f2c464';
 const spark=(x,y,k,c='#fff3c8')=>`<path transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" d="M0 -14L2.5 -2.5L14 0L2.5 2.5L0 14L-2.5 2.5L-14 0L-2.5 -2.5Z" fill="${c}"/>`;
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="250" cy="178" r="150" fill="#ffc870" opacity=".45" filter="url(#b30)"/><circle cx="360" cy="112" r="58" fill="#ffe9b8"/>`;
 // peak and harbour skyline
 s+=`<path d="M-10 290Q90 190 170 232Q250 150 330 228Q420 200 510 270V380H-10Z" fill="#4a1c48"/>`;
 for(let x=-6;x<W;){const w=20+r()*30,h=46+r()*92;s+=`<rect x="${f(x)}" y="${f(340-h)}" width="${f(w)}" height="${f(h)}" fill="#2a0f30"/>`;for(let y=348-h;y<332;y+=12)for(let xx=x+4;xx<x+w-6;xx+=9)if(r()<.45)s+=`<rect x="${f(xx)}" y="${f(y)}" width="4" height="6" fill="${r()<.2?'#7ae8e0':'#ffd27a'}"/>`;x+=w+3}
 s+=`<rect y="338" width="${W}" height="100" fill="#24102e"/>`;
 for(let i=0;i<90;i++)s+=`<rect x="${f(r()*W)}" y="${f(344+r()*76)}" width="${f(8+r()*28)}" height="2.5" rx="1" fill="${['#ffd27a','#ff7a5a','#7ae8e0'][i%3]}" opacity="${f(.3+r()*.5)}"/>`;
 // small junk
 s+=`<g transform="translate(150 350) scale(.85)"><path d="M-40 0H42L28 16H-28Z" fill="#12060e"/><path d="M-6 -2V-64Q28 -44 30 -4ZM-12 -2V-46Q-34 -30 -34 -4Z" fill="#d8442c"/></g>`;
 const lift=s.length;
 // table
 s+=`<rect y="420" width="${W}" height="330" fill="url(#wood)"/><rect y="418" width="${W}" height="6" fill="#e0a060"/>`;
 // turntable
 s+=`<path d="M34 470H416L446 556H4Z" fill="#8a4424" stroke="${G}" stroke-width="3"/><rect x="4" y="556" width="442" height="34" rx="5" fill="#5a2614"/><circle cx="60" cy="573" r="8" fill="${G}"/><circle cx="90" cy="573" r="8" fill="${G}"/>`;
 s+=`<ellipse cx="200" cy="514" rx="168" ry="44" fill="#d8d0c4"/><ellipse cx="200" cy="509" rx="160" ry="41" fill="#0e0a0c"/>`;
 for(const k of[.86,.72,.58,.46])s+=`<ellipse cx="200" cy="509" rx="${160*k}" ry="${41*k}" fill="none" stroke="#6a5a66" stroke-width="1.4"/>`;
 s+=`<path d="M70 494Q120 474 180 471M330 524Q290 544 230 547" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/><ellipse cx="200" cy="509" rx="50" ry="14" fill="#d8392c"/><ellipse cx="200" cy="509" rx="30" ry="8" fill="none" stroke="${G}" stroke-width="2"/><ellipse cx="200" cy="508" rx="6" ry="2.5" fill="#fff"/>`;
 s+=`<circle cx="396" cy="486" r="17" fill="${G}"/><path d="M396 482Q390 430 370 466Q356 496 296 516" fill="none" stroke="#f4eee0" stroke-width="7" stroke-linecap="round"/><path d="M304 508l-24 9 8 13 22 -9Z" fill="${G}"/>`;
 // vintage microphone
 s+=`<g transform="translate(420 556)"><ellipse cy="-260" rx="80" ry="90" fill="#ffd9a0" opacity=".35" filter="url(#b30)"/><ellipse rx="52" ry="13" fill="${G}"/><path d="M0 -4V-190" stroke="#f4eee0" stroke-width="10"/><path d="M-48 -262Q-48 -190 0 -188Q48 -190 48 -262" fill="none" stroke="${G}" stroke-width="9" stroke-linecap="round"/><rect x="-35" y="-326" width="70" height="120" rx="35" fill="url(#chrome)" stroke="#5a4636" stroke-width="3"/>`+[-304,-288,-272,-256,-240,-224].map(y=>`<path d="M-33 ${y}H33" stroke="#5a4636" stroke-width="3.5"/>`).join('')+`<path d="M0 -326V-206" stroke="${G}" stroke-width="7"/><circle cx="-48" cy="-262" r="8" fill="${G}"/><circle cx="48" cy="-262" r="8" fill="${G}"/></g>`;
 s=s.slice(0,lift)+`<g transform="translate(0 -52)">${s.slice(lift)}</g><rect y="698" width="500" height="52" fill="#2a0c0a"/>`;
 // notes rising from the record
 const note=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="#ffe9ae"><ellipse cx="-8" cy="18" rx="10" ry="7.5"/><ellipse cx="22" cy="10" rx="10" ry="7.5"/><path d="M-2 18V-22L32 -30V10H27V-17L3 -11V18Z"/></g>`;
 s+=note(52,330,.8,-12)+note(150,278,1.15,10)+note(266,210,1.35,-8)+note(96,150,.8,14);
 for(let i=0;i<26;i++){const x=20+r()*460,y=20+r()*200,k=.2+r()*.5;if(Math.hypot(x-360,y-112)>75)s+=spark(x,y,k)}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0c30"/><stop offset=".28" stop-color="#8a2c58"/><stop offset=".42" stop-color="#e8704a"/></linearGradient><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3a1e"/><stop offset=".5" stop-color="#2a0c0a"/></linearGradient><linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a8a7a"/><stop offset=".4" stop-color="#fffaf0"/><stop offset="1" stop-color="#a89480"/></linearGradient>`;
 const title=[['流行经典',644,94],['50年',728,76]];
 return`<!doctype html><html><head><meta charset="utf8"><link rel="stylesheet" href="../node_modules/@fontsource/noto-serif-sc/700.css"><style>html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="b4" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#160608" stop-opacity="0"/><stop offset=".8" stop-color="#160608" stop-opacity=".9"/><stop offset="1" stop-color="#160608"/></linearGradient>
${defs}</defs>${s}<rect width="${W}" height="${H}" fill="url(#sh)"/>
${title.map(([w,y,z])=>`<text x="250" y="${y}" text-anchor="middle" font-family="Noto Serif SC" font-weight="700" font-size="${z}" fill="#ffedbd">${w}</text>`).join('')}
</svg></body></html>`}
export default t();
