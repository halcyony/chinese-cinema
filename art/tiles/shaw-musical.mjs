import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(71),c='#04191c';
 let s=`<rect width="${W}" height="${H}" fill="#0d5a60"/>`;
 for(let x=-20;x<W;x+=62)s+=`<rect x="${x}" width="62" height="520" fill="url(#fold)"/>`;
 s+=`<ellipse cx="910" cy="300" rx="380" ry="230" fill="#ff8a6a" opacity=".5" filter="url(#b70)"/>`;
 let v='M-20 -20H1300V58';for(let x=1300;x>0;x-=130)v+=`Q${x-65} 128 ${x-130} 58`;s+=`<path d="${v}Z" fill="#c8483f"/><path d="${v.slice(v.indexOf('V58')).replace('V58','M1300 58')}" fill="none" stroke="#f2c464" stroke-width="6"/>`;
 // spotlights
 for(const[x,tx,w,col]of[[520,1010,110,'#ffe9b0'],[1250,800,110,'#ffc1ae'],[760,1150,80,'#b8fff4'],[1040,660,80,'#ffe9b0']])s+=`<path d="M${x-10} 0H${x+10}L${tx+w} 590H${tx-w}Z" fill="${col}" opacity=".2" filter="url(#b4)"/>`;
 // glitter ball
 s+=`<path d="M1100 0V108" stroke="#f2c464" stroke-width="3"/><circle cx="1100" cy="156" r="90" fill="#fff1c8" opacity=".35" filter="url(#b30)"/><circle cx="1100" cy="156" r="50" fill="#9fd8d4"/><clipPath id="bc"><circle cx="1100" cy="156" r="50"/></clipPath><g clip-path="url(#bc)">`;
 for(let i=0;i<10;i++)for(let j=0;j<10;j++)s+=`<rect x="${1050+i*10}" y="${106+j*10}" width="9" height="9" fill="${['#ffffff','#f2c464','#4fa9a8','#ff9b84','#c8fff6'][Math.floor(r()*5)]}" opacity="${f(.5+r()*.5)}"/>`;
 s+=`</g>`;
 const star=(x,y,k,col)=>`<path transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" d="M0 -14L2.5 -2.5L14 0L2.5 2.5L0 14L-2.5 2.5L-14 0L-2.5 -2.5Z" fill="${col}"/>`;
 for(let i=0;i<46;i++)s+=star(480+r()*780,80+r()*300,.3+r()*.8,r()<.5?'#fff3c8':'#ffd0c0');
 // band
 const player=(x,y,i)=>{let inst='';
  if(i%3===0)inst=`<path d="M4 -66L38 -78L46 -88V-62L38 -70L6 -58Z" fill="#f2c464"/>`;
  if(i%3===1)inst=`<path d="M-2 -76L14 -44Q20 -26 34 -34L38 -46L30 -50L27 -40Q22 -36 18 -46L6 -74Z" fill="#f2c464"/>`;
  if(i%3===2)inst=`<path d="M2 -68H44M16 -68V-56H30V-68" stroke="#f2c464" stroke-width="5" fill="none"/><path d="M40 -68L54 -80V-56Z" fill="#f2c464"/>`;
  return`<g transform="translate(${x} ${y})"><g fill="${c}"><path d="M-19 0L-17 -62Q0 -74 17 -62L19 0Z"/><circle cy="-83" r="12"/><path d="M8 -64L26 -58L22 -50L4 -52Z"/></g><path d="M-4 -68L0 -58L4 -68Z" fill="#fff0d8"/>${inst}<path d="M-34 -30L34 -30L28 24H-28Z" fill="#c8483f"/><path d="M-37 -32h74v8h-74Z" fill="#f2c464"/>${star(0,0,.8,'#f2c464')}</g>`};
 s+=`<rect x="560" y="420" width="720" height="100" fill="#072a2e"/>`;
 [604,686,768,968,1220].forEach((x,i)=>s+=player(x,420,i));
 s+=`<rect x="540" y="440" width="740" height="12" fill="#f2c464"/><rect x="540" y="452" width="740" height="68" fill="#082f33"/>`;
 for(let x=562;x<1280;x+=34)s+=`<circle cx="${x}" cy="468" r="4" fill="#ffe6a0"/><circle cx="${x}" cy="468" r="10" fill="#ffd070" opacity=".35"/>`;
 // floor
 s+=`<rect y="520" width="${W}" height="200" fill="url(#floor)"/><ellipse cx="862" cy="586" rx="150" ry="28" fill="#ffe2b0" opacity=".65" filter="url(#b10)"/><ellipse cx="1120" cy="592" rx="130" ry="24" fill="#8ff0e0" opacity=".45" filter="url(#b10)"/>`;
 // singer
 s+=`<g transform="translate(850 588) scale(1.3)"><ellipse cy="-130" rx="80" ry="140" fill="#ffd9a8" opacity=".35" filter="url(#b30)"/>
 <path d="M-10 -40L-8 -3L-13 2H-2L-1 -40ZM4 -40L8 -3L5 2H17L11 -40Z" fill="${c}"/>
 <path d="M-9 -174Q0 -180 9 -174L19 -160Q22 -150 16 -142L11 -122Q28 -106 22 -84L14 -34H-10L-14 -84Q-22 -106 -9 -122L-13 -142Q-20 -156 -9 -174Z" fill="#ff6f5e"/>
 <path d="M2 -170Q-2 -150 10 -142" stroke="#f2c464" stroke-width="2.4" fill="none"/><path d="M12 -74L14 -34H8Z" fill="#7a1c1c"/>
 <g fill="${c}"><path d="M-5 -184h10v10h-10z"/><ellipse cx="1" cy="-194" rx="11.5" ry="13.5"/><path d="M-12 -190Q-22 -220 4 -214Q20 -212 13 -196Q10 -208 -2 -206Q-8 -200 -6 -182Q-16 -180 -12 -190Z"/>
 <path d="M10 -168L24 -144L40 -164L45 -160L27 -130L6 -154ZM-10 -168L-26 -140L-34 -112L-28 -110L-18 -136L-4 -156Z"/></g><circle cx="11" cy="-189" r="2.6" fill="#f2c464"/>
 <path d="M47 -170V0M30 0H64" stroke="#f2c464" stroke-width="4" stroke-linecap="round"/><rect x="39" y="-190" width="16" height="24" rx="8" fill="#f2c464"/></g>`;
 // dancing couple
 s+=`<g transform="translate(1110 596) scale(1.24)"><g fill="${c}">
 <path d="M-40 -84L-52 -42L-66 -2L-68 3H-52L-38 -38L-26 -62L-22 -34L-22 3H-6V0L-12 -4L-10 -44L-14 -86Z"/><path d="M-42 -142Q-28 -152 -12 -142L-14 -82H-40Z"/><circle cx="-24" cy="-162" r="11.5"/><path d="M-30 -150h10v10h-10z"/>
 <path d="M-36 -142L-44 -166L-20 -190L-14 -185L-33 -164L-28 -144ZM-16 -140L10 -116L30 -110L28 -103L6 -106L-18 -126Z"/></g>
 <g fill="#f2c464"><path d="M16 -142Q28 -150 40 -138L32 -110Q46 -80 72 -44Q44 -28 12 -36Q22 -76 20 -108Q12 -122 16 -142Z"/></g>
 <g fill="${c}"><path d="M26 -36L22 2H14V5H29L34 -34ZM46 -38L60 -10L72 -12L73 -8L57 -3L38 -34Z"/><circle cx="32" cy="-160" r="11"/><path d="M28 -170Q50 -178 46 -152Q52 -144 44 -144Q34 -148 40 -158Q38 -166 28 -170Z"/><path d="M26 -150h8v10h-8z"/><path d="M20 -140L-8 -186L-14 -184L12 -130ZM38 -136L20 -112L-8 -122L-10 -116L20 -102L44 -126Z"/></g></g>`;
 for(let i=0;i<30;i++)s+=star(440+r()*820,380+r()*230,.25+r()*.45,'#fff0c0');
 // tables with lamps
 for(const[x,y]of[[682,640],[1010,668],[1230,646]])s+=`<circle cx="${x}" cy="${y-44}" r="50" fill="#ffb070" opacity=".5" filter="url(#b30)"/><path d="M${x-58} ${y}h116l-8 10h-100Z M${x-5} ${y}h10v90h-10Z" fill="#020d0f"/><path d="M${x-18} ${y-40}L${x-10} ${y-60}H${x+10}L${x+18} ${y-40}Z" fill="#ff8a6a"/><path d="M${x} ${y-40}V${y}" stroke="#f2c464" stroke-width="4"/>`;
 const defs=`<linearGradient id="fold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#021c20" stop-opacity=".75"/><stop offset=".5" stop-color="#2fa0a0" stop-opacity=".35"/><stop offset="1" stop-color="#021c20" stop-opacity=".75"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6a6c"/><stop offset="1" stop-color="#031416"/></linearGradient>`;
 return frame('shaw-musical',s,{zh:'歌舞片',en:'MUSICALS &amp; COMEDY',seal:'笙歌',shade:'#02100f'},defs)}
export default t();
