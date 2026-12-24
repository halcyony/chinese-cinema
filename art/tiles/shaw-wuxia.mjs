import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function t(){
 const r=rng(11),c='#1a0620';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="860" cy="330" r="320" fill="#ffc46a" opacity=".5" filter="url(#b70)"/><circle cx="860" cy="318" r="205" fill="url(#sun)"/>`;
 for(const[x,y,w]of[[640,196,250],[960,362,300],[560,300,190]])s+=`<path d="M${x-30} ${y+4}Q${x+w*.4} ${y-7} ${x+w+30} ${y+3}Q${x+w*.55} ${y+13} ${x-30} ${y+4}Z" fill="#b83e7c" opacity=".42" filter="url(#b4)"/>`;
 s+=`<path d="${poly(ridge(5,400,190))}" fill="#9a3a78" opacity=".7"/><path d="${poly(ridge(9,480,150))}" fill="#6c2464" opacity=".85"/>`;
 s+=`<ellipse cx="760" cy="520" rx="560" ry="55" fill="#f0a6c4" opacity=".55" filter="url(#b30)"/>`;
 // gorge cliffs
 s+=`<path fill="#35103e" d="M-20 250L70 236L130 268L168 262L190 330L262 356L300 420L372 440L396 520L520 548L600 472L628 484L640 560L690 640L720 740H-20Z"/>`;
 s+=`<path fill="#2b0b33" d="M1300 318L1180 322L1090 334L1062 372L1092 408L1058 470L1088 520L1040 600L1064 740H1300Z"/>`;
 // arched bridge
 s+=`<path fill="${c}" d="M560 498Q860 318 1100 420L1110 450Q1000 422 990 432C1000 500 1008 580 1004 740L958 740C950 520 908 438 835 440C752 442 690 520 676 640L630 640L606 512L560 520Z"/>`;
 const Y=x=>{const u=(x-560)/540;return (1-u)**2*498+2*(1-u)*u*318+u*u*420};
 let rail='';for(let x=580;x<1100;x+=40)rail+=`M${x} ${f(Y(x))}v-24`;
 s+=`<path d="${rail}" stroke="${c}" stroke-width="7"/><path d="M560 474Q860 294 1100 396" fill="none" stroke="${c}" stroke-width="7"/>`;
 // inn
 s+=`<g fill="${c}"><rect x="1150" y="252" width="140" height="78"/>${roof(1215,262,108,50,c)}<rect x="1175" y="190" width="90" height="34"/>${roof(1220,198,76,40,c)}<path d="M1145 330v24M1190 330v24" stroke="${c}" stroke-width="7"/></g>`;
 s+=[1168,1212].map(x=>`<rect x="${x}" y="276" width="24" height="34" fill="#ffc56b"/><path d="M${x+12} 276v34M${x} 293h24" stroke="${c}" stroke-width="3"/>`).join('');
 s+=`<path d="M1112 336V128M1112 140h-64" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M1054 143h46q-7 40 2 72q4 16-4 36l-14-10l-12 14l-18-10q10-50 0-102Z" fill="#e9b44c"/><g font-family="Ma Shan Zheng" font-size="36" fill="#3a0d24" text-anchor="middle"><text x="1076" y="180">酒</text><text x="1077" y="220">家</text></g>`;
 // swordsmen
 const man=`<path d="M-11 -114Q2 -121 13 -113L11 -76L25 -34L6 -38L-4 -52L-18 -30L-38 -34L-12 -76Z"/><path d="M4 -52L24 -36L28 -4L40 0V3H17L15 -28L-6 -44Z"/><path d="M-14 -52L-26 -26L-44 -3L-46 3H-30L-13 -23L4 -44Z"/><path d="M1 -113L24 -102L44 -107L46 -97L22 -90L-3 -101Z"/><path d="M-8 -113L-28 -101L-42 -82L-34 -77L-21 -92L-2 -101Z"/><circle cx="3" cy="-128" r="10.5"/><circle cx="-1" cy="-141" r="4.5"/><path d="M-4 -137Q-22 -138 -36 -122Q-22 -130 -6 -126Z"/><path d="M-11 -78Q-36 -74 -58 -86Q-42 -62 -12 -68Z"/><path d="M44 -103L106 -126L109 -124L47 -97Z" fill="#fff2cc"/><path d="M41 -109l8 17" stroke="${c}" stroke-width="4"/>`;
 s+=`<g fill="${c}" transform="translate(728 ${f(Y(728)+1)}) scale(1.14)">${man}</g><g fill="${c}" transform="translate(988 ${f(Y(988)+1)}) scale(-1.14 1.14)">${man}</g>`;
 s+=`<ellipse cx="820" cy="620" rx="420" ry="44" fill="#c56a9c" opacity=".45" filter="url(#b30)"/><ellipse cx="1150" cy="540" rx="220" ry="22" fill="#e59ac0" opacity=".35" filter="url(#b10)"/>`;
 s+=`<ellipse cx="300" cy="452" rx="330" ry="30" fill="#b05a92" opacity=".4" filter="url(#b30)"/>`;
 // birds and petals
 s+=`<path d="M560 170q12 -12 22 0q10 -12 22 0M625 205q9 -9 17 0q8 -9 17 0M545 232q7 -7 13 0q6 -7 13 0" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`;
 for(let i=0;i<60;i++)s+=`<ellipse cx="${f(r()*W)}" cy="${f(r()*620)}" rx="${f(2+r()*4)}" ry="${f(1.4+r()*1.6)}" transform-origin="center" fill="${r()<.5?'#ffd98a':'#ff9cc4'}" opacity="${f(.25+r()*.55)}"/>`;
 // pine on left cliff
 s+=`<path d="M60 250Q84 180 70 130Q92 100 130 92" fill="none" stroke="#220929" stroke-width="13" stroke-linecap="round"/>`;
 for(const[x,y,w]of[[132,90,76],[62,132,66],[120,178,58],[48,206,50]])s+=`<path fill="#220929" d="M${x-w} ${y+10}Q${x-w*.5} ${y-24} ${x} ${y-20}Q${x+w*.6} ${y-22} ${x+w} ${y+8}Q${x} ${y-2} ${x-w} ${y+10}Z"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c0c40"/><stop offset=".45" stop-color="#8e2a6e"/><stop offset=".75" stop-color="#e8737a"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset="1" stop-color="#ffa24a"/></linearGradient>`;
 return frame('shaw-wuxia',s,{zh:'邵氏武侠',en:'SHAW SWORDPLAY',seal:'刀光',shade:'#12031a'},defs)}
export default t();
