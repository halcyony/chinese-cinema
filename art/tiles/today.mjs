import {W,H,rng,f,ridge,poly,frame,roof,lan,lanDef,bamboo} from '../lib.mjs';
function t(){
 const r=rng(1227);
 // jade morning wall
 let s=`<rect width="${W}" height="${H}" fill="url(#wall)"/><ellipse cx="560" cy="250" rx="520" ry="330" fill="#d9ffd9" opacity=".28" filter="url(#b70)"/>`;
 // window onto the early sky
 const wx=92,wy=46,ww=500,wh=390;
 s+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#dawn)"/><g clip-path="url(#win)">
 <ellipse cx="420" cy="300" rx="230" ry="160" fill="#fffbe0" opacity="1" filter="url(#b30)"/><circle cx="426" cy="300" r="62" fill="#fffdf0" filter="url(#b10)"/><circle cx="426" cy="300" r="120" fill="#ffd66e" opacity=".55" filter="url(#b30)"/>
 <path d="${poly(ridge(5,318,80))}" fill="#8fc4a8" opacity=".75"/><path d="${poly(ridge(12,370,60))}" fill="#4f9a82"/>
 ${roof(170,404,96,40,'#1f6654')}${roof(330,418,120,48,'#17574a')}${roof(510,400,100,42,'#1f6654')}<rect x="90" y="412" width="510" height="40" fill="#17574a"/>
 ${bamboo(560,440,512,70,9,'#0e4a3c',8)}<g fill="none" stroke="#1f6654" stroke-width="4" stroke-linecap="round"><path d="M200 196q14-12 26 2q12-14 26-2M268 160q10-9 19 1q9-10 19-1"/></g></g>`;
 // lattice frame
 const wood='#5a2a17';
 s+=`<g fill="none" stroke="${wood}"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke-width="22"/><path d="M${wx+ww/2} ${wy}v${wh}" stroke-width="12"/><path d="M${wx} ${wy+74}h${ww}" stroke-width="9"/>${[0,1].map(i=>{const x=wx+i*ww/2;return`<path d="M${x+11} ${wy+38}h50V${wy+11}M${x+ww/2-11} ${wy+38}h-50V${wy+11}" stroke-width="6"/>`}).join('')}</g>
 <rect x="${wx-30}" y="${wy+wh+4}" width="${ww+60}" height="20" rx="5" fill="#6e3620"/>`;
 // light spilling from the calendar
 s+=`<ellipse cx="856" cy="300" rx="300" ry="290" fill="#ffd75e" opacity=".75" filter="url(#b70)"/>`;
 // tear-off calendar
 s+=`<path d="M856 34L750 92M856 34L962 92" stroke="#4a2412" stroke-width="5" fill="none"/><circle cx="856" cy="34" r="10" fill="#e9b64a"/>
 <rect x="694" y="90" width="324" height="410" rx="14" fill="#06241c" opacity=".35" filter="url(#b10)" transform="translate(12 14)"/>
 <rect x="694" y="80" width="324" height="420" rx="14" fill="#b8231f"/><rect x="706" y="92" width="300" height="396" rx="8" fill="none" stroke="#ffd574" stroke-width="3"/>
 <rect x="700" y="80" width="312" height="72" rx="12" fill="#c92a22"/>
 ${[760,856,952].map(x=>`<circle cx="${x}" cy="118" r="17" fill="none" stroke="#ffd574" stroke-width="5"/><circle cx="${x}" cy="118" r="5" fill="#ffd574"/>`).join('')}
 ${[24,16,8].map((d,i)=>`<rect x="${722+d*.3}" y="${152+d}" width="${268-d*.6}" height="300" rx="4" fill="${['#d9c59c','#e8d8b2','#f3e6c4'][i]}"/>`).join('')}
 <rect x="722" y="150" width="268" height="300" rx="4" fill="#fff2cf"/>`;
 for(const x of[760,952])s+=`<rect x="${x-6}" y="136" width="12" height="32" rx="6" fill="#ffe6a3" stroke="#8a5a18" stroke-width="2"/>`;
 // the top page, lifting and glowing
 const page='M724 156H988Q992 236 1010 284Q1036 352 1092 354Q998 376 944 440Q850 480 728 446Z';
 s+=`<path d="${page}" fill="#fff3a8" filter="url(#b30)" opacity=".95"/><path d="M730 452Q850 486 948 446Q996 394 1086 366L996 462H735Z" fill="#8a5a18" opacity=".35" filter="url(#b10)"/><path d="${page}" fill="url(#page)" stroke="#fff" stroke-width="3"/>
 <path d="M1092 354Q998 376 944 440Q946 370 1008 330Q1038 356 1092 354Z" fill="url(#curl)" stroke="#fff" stroke-width="2"/>`;
 // the pick: a red blossom holding a play sign
 s+=`<g transform="translate(852 298)">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-54" r="49" transform="rotate(${a})" fill="#d92b20"/>`).join('')}<circle r="62" fill="#d92b20"/><circle r="56" fill="none" stroke="#ffd86a" stroke-width="7"/><path d="M-18 -30L34 0L-18 30Z" fill="#fff6d6" stroke="#fff6d6" stroke-width="12" stroke-linejoin="round"/></g>`;
 // sparks of light rising from the page
 const spark=(x,y,k)=>`<path d="M${x} ${y-k}Q${x+k*.16} ${y-k*.16} ${x+k} ${y}Q${x+k*.16} ${y+k*.16} ${x} ${y+k}Q${x-k*.16} ${y+k*.16} ${x-k} ${y}Q${x-k*.16} ${y-k*.16} ${x} ${y-k}Z" fill="#fff6c0"/>`;
 for(const[x,y,k]of[[664,178,26],[646,330,14],[1052,196,20],[1076,300,30],[672,96,13],[1040,88,15]])s+=`<circle cx="${x}" cy="${y}" r="${k*.8}" fill="#ffe27a" opacity=".6" filter="url(#b10)"/>`+spark(x,y,k);
 // lantern
 s+=`<path d="M1166 0V120" stroke="#4a1a0c" stroke-width="5"/>`+lan(1166,218,1.65);
 // table
 s+=`<rect y="500" width="${W}" height="220" fill="url(#table)"/><path d="M0 502H${W}" stroke="#ffd9a0" stroke-width="5" opacity=".75"/>`;
 for(let i=0;i<9;i++){const y=524+i*22;s+=`<path d="M${f(r()*300)} ${y}q${f(200+r()*200)} ${f(r()*10-5)} ${f(500+r()*500)} 0" stroke="#4a1f0e" stroke-width="2" fill="none" opacity=".45"/>`}
 s+=`<path d="M110 500L570 500L760 720H190Z" fill="#ffe3a0" opacity=".16" filter="url(#b10)"/>`;
 s+=`<ellipse cx="880" cy="560" rx="380" ry="70" fill="#ffd27a" opacity=".65" filter="url(#b30)"/>`;
 // kopi cup and saucer
 s+=`<g transform="translate(742 612) scale(1.16) translate(-744 -626)">`;
 s+=`<ellipse cx="752" cy="640" rx="126" ry="24" fill="#1a0804" opacity=".5" filter="url(#b10)"/>
 <ellipse cx="744" cy="626" rx="120" ry="28" fill="#f4efe0"/><ellipse cx="744" cy="622" rx="120" ry="26" fill="#fffaf0"/><ellipse cx="744" cy="622" rx="100" ry="19" fill="none" stroke="#1f7a5c" stroke-width="5"/>
 <path d="M808 540Q862 534 854 570Q848 596 798 600" fill="none" stroke="#f4efe0" stroke-width="17" stroke-linecap="round"/>
 <path d="M668 520H820Q818 600 784 624H704Q670 600 668 520Z" fill="url(#cup)"/>
 <path d="M671 546Q744 562 817 546M680 588Q744 604 808 588" stroke="#1f7a5c" stroke-width="6" fill="none"/>
 ${[706,744,782].map(x=>`<g transform="translate(${x} ${x==744?575:572})" fill="#1f7a5c">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-9" rx="5.5" ry="8.5" transform="rotate(${a})"/>`).join('')}<circle r="3.5" fill="#d42a20"/></g>`).join('')}
 <ellipse cx="744" cy="520" rx="76" ry="17" fill="#fffaf0"/><ellipse cx="744" cy="521" rx="65" ry="12" fill="#5a2c12"/><ellipse cx="736" cy="519" rx="38" ry="5" fill="#b9773a" opacity=".85"/>`;
 for(const[x,o,w]of[[722,.8,11],[752,.95,14],[780,.6,9]])s+=`<path d="M${x} 505C${x-34} 472 ${x+30} 454 ${x-4} 418S${x+8} 372 ${x-6} 350" stroke="#fff" stroke-width="${w}" opacity="${o*.75}" fill="none" stroke-linecap="round" filter="url(#b4)"/>`;
 s+=`</g>`;
 // old cinema ticket
 s+=`<g transform="translate(1052 562) rotate(-9) scale(1.2)"><path d="M-112 -52H112V-18A18 18 0 0 0 112 18V52H-112V18A18 18 0 0 0 -112 -18Z" fill="#1a0804" opacity=".45" transform="translate(6 12)" filter="url(#b10)"/>
 <path d="M-112 -52H112V-18A18 18 0 0 0 112 18V52H-112V18A18 18 0 0 0 -112 -18Z" fill="#f6c96a"/>
 <rect x="-90" y="-40" width="180" height="80" rx="4" fill="none" stroke="#a5261c" stroke-width="4"/><path d="M48 -40V40" stroke="#a5261c" stroke-width="4" stroke-dasharray="7 7"/>
 <g transform="translate(-22 0)"><circle r="29" fill="#a5261c"/>${[0,1,2,3,4].map(i=>{const a=i*2*Math.PI/5-Math.PI/2;return`<circle cx="${f(Math.cos(a)*16)}" cy="${f(Math.sin(a)*16)}" r="7.5" fill="#f6c96a"/>`}).join('')}<circle r="4" fill="#f6c96a"/></g>
 <path d="M62 -20h18M62 0h18M62 20h18" stroke="#a5261c" stroke-width="5"/></g>`;
 for(let i=0;i<46;i++)s+=`<circle cx="${f(620+r()*500)}" cy="${f(60+r()*440)}" r="${f(1+r()*2.4)}" fill="#fff4bd" opacity="${f(.2+r()*.6)}"/>`;
 const defs=lanDef+`<clipPath id="win"><rect x="92" y="46" width="500" height="390"/></clipPath>
 <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b5446"/><stop offset=".55" stop-color="#1c8a6c"/><stop offset="1" stop-color="#0d4a3a"/></linearGradient>
 <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe4dc"/><stop offset=".5" stop-color="#ffedb0"/><stop offset="1" stop-color="#ffae6e"/></linearGradient>
 <linearGradient id="page" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#ffe9a4"/></linearGradient>
 <linearGradient id="curl" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff8d8"/><stop offset="1" stop-color="#d9a94e"/></linearGradient>
 <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3542a"/><stop offset="1" stop-color="#3c1a0c"/></linearGradient>
 <linearGradient id="cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d5c6"/><stop offset=".35" stop-color="#fffdf5"/><stop offset="1" stop-color="#cfc9b6"/></linearGradient>`;
 // title only: no seal or English line on this tile
 // the kit's left shade greys the dawn, so the sunrise glow is laid back on top of it
 const sunrise=`<g style="mix-blend-mode:screen"><circle cx="424" cy="292" r="150" fill="#ffb347" opacity=".5" filter="url(#b70)"/><circle cx="424" cy="290" r="46" fill="#ffe6a0" opacity=".85" filter="url(#b10)"/></g>`;
 return frame('today',s,{zh:'今日推荐',en:'',seal:'',shade:'#03201a'},defs).replace('<g transform="translate(64 0)">',sunrise+'<g transform="translate(64 0)">').replace(/<g transform="translate\([\d.]+ [\d.]+\) scale\([\d.]+\)"><rect width="58"[^]*?<\/g>/,'')}
export default t();
