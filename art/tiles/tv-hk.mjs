import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(9),c='#120a07';let s=`<rect width="${W}" height="${H}" fill="url(#wall)"/>`;
 for(let x=20;x<W;x+=64)s+=`<path d="M${x} 0V520" stroke="#c99a66" stroke-width="10" opacity=".07"/>`;
 // window with city lights
 s+=`<rect x="190" y="60" width="330" height="290" fill="url(#night)"/>`;
 for(let x=196;x<500;x+=44){const h=80+r()*130;s+=`<rect x="${x}" y="${f(350-h)}" width="38" height="${f(h)}" fill="#111a3a"/>`;for(let y=358-h;y<340;y+=17)for(let k=0;k<3;k++)if(r()<.45)s+=`<rect x="${x+5+k*11}" y="${f(y)}" width="6" height="8" fill="${r()<.7?'#ffd27a':'#8fe0ff'}" opacity="${f(.5+r()*.5)}"/>`}
 s+=`<path d="M190 60h330v290H190zM355 60v290M190 160h330" fill="none" stroke="#2a170d" stroke-width="12"/><rect x="178" y="350" width="354" height="16" fill="#2a170d"/>`;
 s+=`<path d="M150 40H250C240 150 216 250 226 380H150Z" fill="#6b3a1e"/><path d="M560 40H464C478 150 500 250 490 380H560Z" fill="#6b3a1e"/><path d="M140 40h430" stroke="#2a170d" stroke-width="10"/>`;
 s+=`<g stroke="#3f200f" stroke-width="5" fill="none" opacity=".8"><path d="M175 46q-6 160 -8 330M205 46q-8 150 2 330M535 46q8 160 8 330M505 46q-4 150 6 330"/></g>`;
 // wall clock and calendar
 s+=`<circle cx="640" cy="110" r="36" fill="#f3e2c0" stroke="#2a170d" stroke-width="9"/><path d="M640 88v22l16 10" fill="none" stroke="#2a170d" stroke-width="4"/>`;
 s+=`<circle cx="900" cy="300" r="300" fill="#3fa8ff" opacity=".5" filter="url(#b70)"/>`;
 // cabinet and tv
 s+=`<rect x="690" y="440" width="430" height="120" rx="6" fill="#3a1f10"/><rect x="690" y="440" width="430" height="10" fill="#8fc8ee" opacity=".55"/>`;
 s+=`<path d="M870 188L800 80M908 188L998 70" stroke="#d8c9b0" stroke-width="5" stroke-linecap="round"/><circle cx="800" cy="80" r="7" fill="#d8c9b0"/><circle cx="998" cy="70" r="7" fill="#d8c9b0"/><path d="M856 190q34 -26 68 0z" fill="#241209"/>`;
 s+=`<rect x="716" y="188" width="360" height="252" rx="22" fill="#4a2714"/><rect x="716" y="188" width="360" height="252" rx="22" fill="none" stroke="#a9693a" stroke-width="4"/><rect x="736" y="208" width="262" height="212" rx="32" fill="#10202e"/><rect x="744" y="216" width="246" height="196" rx="28" fill="url(#crt)"/>`;
 // picture on screen: hills and two figures
 s+=`<clipPath id="scr"><rect x="744" y="216" width="246" height="196" rx="28"/></clipPath><g clip-path="url(#scr)"><circle cx="930" cy="270" r="28" fill="#fff"/><path d="M740 372L800 320L848 356L910 300L1000 366V420H740Z" fill="#2f7fc4"/><path d="M806 420q0 -52 18 -62a15 15 0 1 1 16 0q20 10 20 62zM878 420q2 -40 20 -50a13 13 0 1 1 12 0q18 10 20 50z" fill="#0f3660"/>`;
 for(let y=218;y<414;y+=7)s+=`<path d="M744 ${y}h246" stroke="#06223e" stroke-width="1.6" opacity=".35"/>`;
 s+=`</g><circle cx="1038" cy="246" r="18" fill="#d8b37a"/><circle cx="1038" cy="296" r="18" fill="#d8b37a"/><path d="M1038 232v14M1050 296h-12" stroke="#4a2714" stroke-width="4"/><path d="M1018 340h40M1018 354h40M1018 368h40M1018 382h40M1018 396h40" stroke="#1d0f07" stroke-width="5"/>`;
 // floor
 s+=`<rect y="560" width="${W}" height="160" fill="#241208"/><ellipse cx="880" cy="580" rx="380" ry="50" fill="#4a9ad8" opacity=".45" filter="url(#b30)"/>`;
 // standing fan
 s+=`<g transform="translate(1188 300)" fill="none" stroke="#140a05"><path d="M0 62V300" stroke-width="10"/><path d="M-46 304Q0 280 46 304Z" fill="#140a05"/><circle r="70" stroke-width="7" fill="#2a1a10" fill-opacity=".5"/><circle r="48" stroke-width="2"/><circle r="28" stroke-width="2"/>${Array.from({length:12},(_,i)=>`<path d="M0 0L${f(70*Math.cos(i*.524))} ${f(70*Math.sin(i*.524))}" stroke-width="2"/>`).join('')}<g fill="#140a05" stroke="none">${[0,120,240].map(a=>`<path transform="rotate(${a+15})" d="M0 0C10 -30 34 -54 46 -40C52 -22 28 -4 0 0Z"/>`).join('')}<circle r="13"/></g><path d="M-72 0a72 72 0 0 1 72 -72" stroke="#9fd4ff" stroke-width="3" opacity=".8"/></g>`;
 // side table with thermos and cup
 s+=`<g fill="#140a05"><rect x="546" y="462" width="110" height="12"/><path d="M558 474h10l-4 110h-10zM636 474h10l4 110h-10z"/></g><path d="M578 462V392q0 -10 8 -12v-14h26v14q8 2 8 12v70z" fill="#c2412c"/><path d="M586 366h26v-10h-26zM578 410h42v26h-42z" fill="#f0d9a8"/><path d="M620 396q18 4 12 34h-12" fill="none" stroke="#c2412c" stroke-width="6"/><path d="M630 440h20v22h-20z" fill="#f0d9a8"/><path d="M588 392v66" stroke="#fff" stroke-width="3" opacity=".35"/>`;
 // family on the sofa, seen from behind
 const head=(x,y,k,hair)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}" stroke="#8fd2ff" stroke-width="3" stroke-opacity=".75"><path d="M-62 110C-62 52 -42 38 -16 32L-13 14H13L16 32C42 38 62 52 62 110Z"/>${hair}<ellipse cy="-8" rx="29" ry="32"/></g>`;
 s+=head(730,498,1,'<circle cy="-42" r="15"/>')+head(848,474,1.12,'')+head(958,516,.72,'<path d="M14 -34Q52 -44 50 6Q38 -8 24 -8Z"/><path d="M-30 -8Q-34 -44 2 -44Q34 -42 30 -6Z"/>')+head(1054,492,1,'<path d="M-34 -10Q-40 -46 0 -46Q40 -46 34 -10L40 30Q20 34 16 20H-16Q-20 34 -40 30Z"/>');
 s+=`<path d="M660 566Q660 540 692 540H1096Q1130 540 1130 566V740H660Z" fill="#1a0c06"/><path d="M670 548Q680 541 694 541H1094Q1110 541 1122 550" fill="none" stroke="#8fd2ff" stroke-width="3" opacity=".6"/><rect x="630" y="558" width="62" height="180" rx="28" fill="#1a0c06"/><rect x="1098" y="558" width="62" height="180" rx="28" fill="#1a0c06"/><path d="M810 556v160M965 556v160" stroke="#3a2012" stroke-width="4"/>`;
 for(let i=0;i<55;i++)s+=`<circle cx="${f(580+r()*560)}" cy="${f(100+r()*440)}" r="${f(.8+r()*2)}" fill="#cfeaff" opacity="${f(.15+r()*.4)}"/>`;
 const defs=`<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c18"/><stop offset="1" stop-color="#8a5a34"/></linearGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131a44"/><stop offset="1" stop-color="#5a4a8a"/></linearGradient><radialGradient id="crt"><stop offset="0" stop-color="#f0fbff"/><stop offset=".55" stop-color="#8fd6ff"/><stop offset="1" stop-color="#2a78c8"/></radialGradient>`;
 return frame('tv-hk',s,{zh:'港剧',en:'HONG KONG TV CLASSICS',seal:'怀旧',shade:'#160b05'},defs)}
export default t();
