import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(61),c='#2c0a1e',cx=900,cy=312,R=272;
 let s=`<defs><clipPath id="gate"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><rect width="${W}" height="${H}" fill="url(#wall)"/>`;
 for(let y=30;y<720;y+=44)for(let x=(y%88?0:40);x<W;x+=80)s+=`<path d="M${x} ${y}h80v-44" fill="none" stroke="#4d1232" stroke-width="3" opacity=".28"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+20}" fill="#ff9dc0" opacity=".5" filter="url(#b30)"/><g clip-path="url(#gate)"><rect x="600" y="0" width="600" height="620" fill="url(#back)"/><circle cx="${cx}" cy="250" r="150" fill="#fff2ea" opacity=".9" filter="url(#b30)"/>`;
 // painted backdrop
 s+=`<path d="${poly(ridge(19,400,130))}" fill="#e8739c" opacity=".55"/><path d="${poly(ridge(23,465,90))}" fill="#4f9c8c" opacity=".7"/><rect x="600" y="486" width="600" height="140" fill="#5c1a3a"/><ellipse cx="${cx}" cy="504" rx="220" ry="22" fill="#ffc9d8" opacity=".75" filter="url(#b10)"/>`;
 // curtains
 for(const d of[-1,1]){const X=v=>cx+d*v;s+=`<path d="M${X(290)} 0L${X(120)} 0C${X(150)} 130 ${X(230)} 190 ${X(236)} 270C${X(200)} 370 ${X(210)} 450 ${X(196)} 530L${X(290)} 540Z" fill="#1f6b5e"/>`;for(const k of[150,190,232])s+=`<path d="M${X(k)} 0C${X(k+14)} 110 ${X(230+(k-150)*.3)} 200 ${X(246)} 270C${X(225+(k-150)*.4)} 370 ${X(225+(k-150)*.4)} 460 ${X(218+(k-150)*.5)} 540" fill="none" stroke="#0f433b" stroke-width="9"/>`;s+=`<path d="M${X(214)} 264L${X(290)} 252v26Z" fill="#e8bc62"/>`}
 let v=`M600 0H1200V66`;for(let x=1200;x>600;x-=75)v+=`Q${x-37} 118 ${x-75} 66`;s+=`<path d="${v}Z" fill="#8e1e48"/><path d="${v.slice(v.indexOf('V66'))}" fill="none"/></g>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+9}" fill="none" stroke="#2c0a1e" stroke-width="20"/><circle cx="${cx}" cy="${cy}" r="${R+22}" fill="none" stroke="#57b09c" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${R-4}" fill="none" stroke="#e8bc62" stroke-width="3"/>`;
 // stage lip
 s+=`<path d="M590 556H1210L1250 590H550Z" fill="#3a0e28"/><rect x="550" y="590" width="700" height="14" fill="#57b09c"/><rect x="562" y="604" width="676" height="130" fill="#2a0819"/><path d="M590 626h620v46h-620Z" fill="none" stroke="#8e2a58" stroke-width="3"/><path d="M800 626v46M1000 626v46" stroke="#8e2a58" stroke-width="3"/>`;
 // performer
 s+=`<g transform="translate(905 556) scale(1.22)"><ellipse cy="0" rx="80" ry="8" fill="${c}" opacity=".6"/>
 <g fill="url(#slv)" stroke="#8e2a58" stroke-width="1.6"><path d="M-20 -178C-62 -186 -84 -214 -126 -240C-168 -266 -196 -236 -190 -200C-184 -166 -200 -138 -226 -126C-182 -122 -156 -150 -160 -192C-162 -226 -140 -228 -118 -206C-92 -180 -60 -146 -22 -158Z"/>
 <path d="M22 -176C58 -160 80 -130 116 -132C160 -136 150 -196 190 -206C170 -176 186 -130 158 -96C128 -62 96 -86 108 -52C118 -26 146 -30 164 -40C134 2 76 -6 82 -52C86 -84 122 -92 138 -112C100 -96 62 -128 20 -156Z"/></g>
 <path d="M-20 -186Q0 -196 20 -186Q26 -150 18 -128L28 -90Q46 -40 56 -2Q10 6 -52 -2Q-30 -40 -28 -90L-18 -128Q-26 -150 -20 -186Z" fill="#1d6e5e"/>
 <path d="M-6 -126Q-14 -60 -26 -2L20 0Q8 -60 6 -126Z" fill="#f6c3d4"/><path d="M-18 -186L-2 -150L6 -154L18 -186Q0 -172 -18 -186Z" fill="#f9dbe4"/><path d="M-19 -132h38v12h-38z" fill="#e8bc62"/>
 <path d="M-52 -2Q10 6 56 -2" stroke="#e8bc62" stroke-width="5" fill="none"/>
 <g fill="${c}"><path d="M-6 -196h12v12h-12z"/><ellipse cx="-2" cy="-208" rx="13" ry="15"/><path d="M-16 -212Q-22 -240 0 -234Q22 -236 16 -210Q14 -198 22 -176Q6 -186 8 -206Q0 -222 -14 -208Z"/><circle cx="4" cy="-236" r="10"/></g>
 <g fill="#e8bc62"><circle cx="-10" cy="-230" r="4"/><circle cx="1" cy="-246" r="5"/><circle cx="14" cy="-233" r="4"/><path d="M13 -228l8 24" stroke="#e8bc62" stroke-width="2"/><circle cx="21" cy="-203" r="3"/></g></g>`;
 // plum branches
 const bloom=(x,y,k)=>{let o=`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) rotate(${f(r()*72)})">`;for(let i=0;i<5;i++)o+=`<circle transform="rotate(${i*72})" cy="-7" r="6.5" fill="${k>1?'#ffd3e0':'#ff9ebc'}"/>`;return o+'<circle r="3.6" fill="#b0234f"/><circle r="1.6" fill="#ffd97a"/></g>'};
 s+=`<g fill="none" stroke="#1e0714" stroke-linecap="round" stroke-linejoin="round"><path d="M1300 90L1214 118L1170 96L1096 108L1062 80L1004 76" stroke-width="13"/><path d="M1214 118L1180 176L1186 214L1150 252M1096 108L1070 150M1170 96L1150 50" stroke-width="6"/><path d="M-20 100L70 130L120 112L190 160L262 154L300 180" stroke-width="12"/><path d="M120 112L150 68M190 160L182 214L214 250M70 130L58 190" stroke-width="5"/></g>`;
 for(const[x,y]of[[1004,76],[1062,82],[1096,108],[1150,50],[1170,96],[1214,118],[1070,150],[1184,190],[1150,252],[1256,104],[150,68],[190,160],[214,250],[58,190],[262,154],[300,180],[120,112],[70,130],[182,214]])for(let i=0;i<4;i++)s+=bloom(x+(r()-.5)*46,y+(r()-.5)*36,.6+r()*.75);
 for(let i=0;i<70;i++)s+=`<path transform="translate(${f(r()*W)} ${f(r()*650)}) rotate(${f(r()*360)}) scale(${f(.5+r()*.8)})" d="M0 0C4 -8 13 -5 11 1C9 6 3 5 0 0Z" fill="#ffd0de" opacity="${f(.45+r()*.55)}"/>`;
 const defs=`<linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a2a55"/><stop offset=".6" stop-color="#b4466f"/><stop offset="1" stop-color="#6d1d46"/></linearGradient><linearGradient id="back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4507c"/><stop offset=".55" stop-color="#ffbcc8"/><stop offset="1" stop-color="#f08aa8"/></linearGradient><linearGradient id="slv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffc8da"/></linearGradient>`;
 return frame('huangmei',s,{zh:'黄梅调',en:'HUANGMEI OPERA',seal:'戏曲',shade:'#1c0412'},defs)}
export default t();
