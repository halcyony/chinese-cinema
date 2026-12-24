import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(12),c='#04201a';let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="930" cy="235" r="300" fill="#e8c35a" opacity=".45" filter="url(#b70)"/><circle cx="930" cy="235" r="205" fill="url(#moon)"/>`;
 for(let i=0;i<90;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*360)}" r="${f(.6+r()*1.8)}" fill="#fff1c0" opacity="${f(.2+r()*.6)}"/>`;
 s+=`<g fill="#0d5c48" opacity=".5" filter="url(#b10)"><ellipse cx="780" cy="312" rx="190" ry="8"/><ellipse cx="1110" cy="180" rx="150" ry="7"/></g>`;
 // far mountains and fortress
 s+=`<path d="${poly(ridge(31,420,110))}" fill="#2f7a5c" opacity=".8"/>`;
 const F='#14503f';const wall=(x,y,w,h)=>{let o=`<path d="M${x} ${y}h${w}l6 ${h}h${-w-12}z" fill="${F}"/>`;for(let k=x;k<x+w-6;k+=16)o+=`<rect x="${k}" y="${y-9}" width="9" height="10" fill="${F}"/>`;return o};
 const hall=(x,y,w)=>`<path d="M${x-w} ${y}Q${x-w*.5} ${y-6} ${x-w*.4} ${y-28}H${x+w*.4}Q${x+w*.5} ${y-6} ${x+w} ${y}Z" fill="${F}"/>`;
 s+=`<g transform="translate(0 8)">`+wall(250,378,230,70)+wall(232,336,56,120)+wall(440,346,56,110)+wall(330,348,70,60)+hall(365,340,60)+hall(260,328,42)+hall(468,338,42);
 s+=`<g fill="#ffd477"><rect x="355" y="362" width="7" height="12"/><rect x="372" y="362" width="7" height="12"/><rect x="256" y="356" width="6" height="10"/><rect x="466" y="368" width="6" height="10"/></g></g>`;
 s+=`<path d="M60 492C150 470 190 448 250 444H510C580 450 640 480 760 494V520H60Z" fill="#1b5e48"/>`;
 s+=`<path d="${poly(ridge(47,470,90))}" fill="#1b5e48"/><rect y="390" width="${W}" height="120" fill="#cfe3a0" opacity=".18" filter="url(#b30)"/>`;
 // near dune ridge
 s+=`<path d="M-20 560C160 520 300 545 460 525C600 505 690 448 830 440C960 434 1050 446 1140 476C1200 496 1250 500 1300 488V740H-20Z" fill="${c}"/><path d="M460 525C600 505 690 448 830 440C960 434 1050 446 1140 476" fill="none" stroke="#e8c35a" stroke-width="3" opacity=".7"/>`;
 // eagle
 const wing=`M-8 -4C-30 -26 -62 -52 -108 -62C-140 -70 -178 -74 -216 -102C-206 -84 -196 -78 -182 -72C-198 -74 -210 -76 -222 -78C-204 -60 -188 -54 -170 -50C-186 -50 -196 -50 -208 -48C-188 -34 -170 -32 -152 -30C-166 -26 -174 -24 -184 -20C-160 -12 -144 -14 -126 -12C-134 -6 -140 -2 -148 4C-118 4 -100 -2 -82 0C-60 6 -34 18 -8 22Z`;
 s+=`<g transform="translate(948 215) rotate(-9) scale(1.02)" fill="${c}"><path d="${wing}"/><path d="${wing}" transform="scale(-1 1)"/><path d="M0 -30C14 -26 16 0 13 20L28 60L12 52L8 68L0 54L-8 68L-12 52L-28 60L-13 20C-16 0 -14 -26 0 -30Z"/><path d="M-9 -24Q-12 -48 3 -50Q14 -50 15 -40L28 -36Q22 -32 24 -27Q14 -34 12 -28L8 -18Z"/></g>`;
 // riders, facing right
 const rider=(x,y,k,a,cape)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${c}" stroke="#e8c35a" stroke-width="0">
 <path d="M-52 -72C-40 -86 -10 -78 12 -80C28 -82 36 -92 44 -108L56 -126L60 -138L66 -126C76 -122 86 -108 94 -94Q96 -84 86 -84L66 -96C60 -82 56 -62 44 -50C26 -36 -20 -38 -38 -42C-52 -46 -60 -60 -52 -72Z"/>
 <path d="M44 -112C36 -108 24 -92 14 -82L34 -78Z"/>
 <path d="M-50 -74C-70 -76 -84 -58 -90 -24C-80 -36 -74 -40 -72 -38C-72 -50 -62 -60 -50 -58Z"/>
 <path d="M28 -50L44 -52L56 -28L50 -4L58 0H44L43 -28Z"/><path d="M40 -56L60 -46L78 -46L72 -24L80 -20L66 -18L66 -36L40 -40Z"/>
 <path d="M-44 -54L-28 -46L-38 -24L-34 -2L-26 2H-42L-50 -26Z"/><path d="M-54 -66L-38 -54L-58 -30L-66 -4L-58 0H-74L-70 -30Z"/>
 <path d="M-6 -80L-10 -116Q-8 -132 8 -132Q20 -130 18 -116L34 -100L32 -94L16 -102L12 -78L22 -52L12 -50L0 -74Z"/>
 <path d="M-4 -128C-28 -120 -46 -102 -${cape} -108C-52 -88 -30 -86 -6 -90Z"/>
 <circle cx="7" cy="-142" r="11"/><path d="M-9 -146Q7 -164 24 -146Z"/></g>`;
 s+=rider(1028,462,1.02,9,82)+rider(826,446,1.18,-1,90);
 for(let i=0;i<60;i++)s+=`<circle cx="${f(560+r()*720)}" cy="${f(430+r()*90)}" r="${f(1+r()*2.5)}" fill="#f0d27a" opacity="${f(.15+r()*.45)}"/>`;
 s+=`<g filter="url(#b10)" opacity=".35" fill="#d9c270"><ellipse cx="740" cy="450" rx="80" ry="9"/><ellipse cx="960" cy="462" rx="60" ry="8"/></g>`;
 s+=`<path d="M-20 640C200 600 420 650 640 620C860 592 1080 640 1300 590V740H-20Z" fill="#02120f"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#052b24"/><stop offset=".4" stop-color="#12654e"/><stop offset=".68" stop-color="#8fae6a"/></linearGradient><radialGradient id="moon"><stop offset="0" stop-color="#fff6cf"/><stop offset=".8" stop-color="#f7dc85"/><stop offset="1" stop-color="#e7bd4e"/></radialGradient>`;
 return frame('tv-jinyong',s,{zh:'金庸武侠',en:'MARTIAL ARTS SAGAS',seal:'江湖',shade:'#010d0a'},defs)}
export default t();
