import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(37),c='#1c0c04',cx=900,cy=290,R=232;
 let s=`<rect width="${W}" height="${H}" fill="url(#wall)"/>`;
 for(let x=0;x<W;x+=80)s+=`<path d="M${x} 0V520" stroke="#2a1205" stroke-width="3" opacity=".45"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+60}" fill="#ffb84a" opacity=".55" filter="url(#b70)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#win)"/>`;
 let l='';for(let i=-4;i<=4;i++){const d=i*52,h=Math.sqrt(R*R-d*d);l+=`M${cx+d} ${f(cy-h)}V${f(cy+h)}M${f(cx-h)} ${cy+d}H${f(cx+h)}`}
 s+=`<path d="${l}" stroke="#6a3410" stroke-width="7" opacity=".75"/><circle cx="${cx}" cy="${cy}" r="132" fill="url(#win)"/><circle cx="${cx}" cy="${cy}" r="132" fill="none" stroke="#6a3410" stroke-width="9"/><circle cx="${cx}" cy="${cy}" r="${R+8}" fill="none" stroke="#2a1205" stroke-width="22"/><circle cx="${cx}" cy="${cy}" r="${R+24}" fill="none" stroke="#3f9a7c" stroke-width="7"/>`;
 // beam and lanterns of rings
 s+=`<rect width="${W}" height="38" fill="#1f0d04"/><rect y="38" width="${W}" height="7" fill="#3f9a7c" opacity=".8"/>`;
 for(const[x,y]of[[322,200],[372,246],[1208,160]])s+=`<path d="M${x} 40V${y-30}" stroke="${c}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${c}" stroke-width="11"/><path d="M${x-28} ${y-8}A30 30 0 0 1 ${x-6} ${y-30}" fill="none" stroke="#f0a848" stroke-width="3"/>`;
 // floor
 s+=`<rect y="500" width="${W}" height="220" fill="url(#floor)"/>`;
 for(let i=-12;i<=12;i++)s+=`<path d="M${cx+i*60} 500L${cx+i*190} 720" stroke="#2a1205" stroke-width="3" opacity=".6"/>`;
 s+=`<ellipse cx="${cx}" cy="570" rx="280" ry="56" fill="#ffc26a" opacity=".55" filter="url(#b30)"/>`;
 s+=`<g opacity=".13" fill="#ffe0a0" filter="url(#b10)"><path d="M${cx-170} 130L250 720H470L${cx-60} 90Z"/><path d="M${cx+20} 90L640 720H760L${cx+90} 100Z"/></g>`;
 // weapon rack
 s+=`<g fill="${c}"><rect x="406" y="300" width="232" height="14"/><rect x="406" y="480" width="232" height="18"/><rect x="412" y="290" width="14" height="222"/><rect x="618" y="290" width="14" height="222"/>`;
 [450,492,534,576].forEach((x,i)=>{s+=`<rect x="${x-3.5}" y="190" width="7" height="292"/>`;
  s+=[`<path d="M${x} 130Q${x+16} 170 ${x} 196Q${x-16} 170 ${x} 130Z"/><path d="M${x-10} 194q-6 22 -12 28q16 0 22 -14q6 16 20 12l-10 -26Z" fill="#a82a14"/>`,`<path d="M${x-4} 196V110Q${x+30} 130 ${x+24} 170Q${x+14} 160 ${x+16} 186L${x+4} 198Z"/>`,`<path d="M${x-22} 148v30q0 16 22 16t22 -16v-30l-6 -10v38q-4 10 -13 9v-60l-3 -12l-3 12v60q-10 1 -13 -9v-38Z"/>`,`<path d="M${x} 130Q${x+34} 140 ${x+28} 182Q${x+10} 208 ${x-3} 196Q${x+20} 170 ${x} 130Z"/><path d="M${x-10} 168h14v7h-14z"/>`][i]});
 s+='</g>';
 // wooden dummy
 const arm=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2a1306" stroke-width="17" stroke-linecap="round"/><path d="M${x1} ${y1-5}L${x2} ${y2-5}" stroke="#e8963c" stroke-width="3" stroke-linecap="round"/>`;
 s+=`<ellipse cx="1150" cy="592" rx="100" ry="12" fill="#1c0c04" opacity=".7"/><g fill="#1c0c04"><rect x="1074" y="330" width="168" height="16"/><rect x="1074" y="478" width="168" height="16"/><rect x="1224" y="300" width="16" height="296"/></g>`;
 s+=`<rect x="1118" y="262" width="68" height="326" rx="20" fill="url(#wood)"/><path d="M1118 292h68M1118 556h68" stroke="#1c0c04" stroke-width="5"/>`+arm(1128,332,1040,316)+arm(1150,366,1066,384)+arm(1140,436,1066,446)+`<path d="M1134 488L1084 522L1090 588" fill="none" stroke="#2a1306" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="M1130 481L1080 516" stroke="#e8963c" stroke-width="3"/>`;
 // fighter: deep horse stance, front view
 s+=`<g transform="translate(${cx-10} 578) scale(1.22)"><ellipse cy="2" rx="130" ry="11" fill="#1c0c04" opacity=".65"/><g fill="${c}">
 <path d="M-26 -102L-72 -90Q-92 -84 -90 -68L-82 -14L-98 -3V2H-64L-62 -62L-30 -62L0 -70L30 -62L62 -62L64 2H98V-3L82 -14L90 -68Q92 -84 72 -90L26 -102Z"/>
 <path d="M-30 -172Q-14 -182 0 -180Q14 -182 30 -172L22 -130L26 -98H-26L-22 -130Z"/>
 <path d="M-26 -172L-44 -168L-68 -130L-56 -122L-24 -148ZM26 -172L44 -168L68 -130L56 -122L24 -148Z"/>
 <path d="M-68 -130L-58 -184L-47 -183L-52 -124ZM68 -130L58 -184L47 -183L52 -124Z"/>
 <path d="M-59 -182l-3 -20l6 -2l2 12l1 -16h6l1 16l5 -12l4 3l-8 20ZM59 -182l3 -20l-6 -2l-2 12l-1 -16h-6l-1 16l-5 -12l-4 3l8 20Z"/>
 <path d="M-7 -188h14v12h-14z"/><ellipse cy="-198" rx="14" ry="16"/></g>
 <path d="M-26 -108h52v12h-52z" fill="#35b08a"/><path d="M8 -100L22 -52L12 -54L4 -62L0 -100Z" fill="#35b08a"/></g>`;
 for(let i=0;i<110;i++)s+=`<circle cx="${f(420+r()*820)}" cy="${f(70+r()*520)}" r="${f(.8+r()*2.2)}" fill="#ffe3a8" opacity="${f(.2+r()*.6)}"/>`;
 // foreground pillar
 s+=`<rect x="40" y="0" width="74" height="720" fill="#160903"/><rect x="28" y="54" width="98" height="24" fill="#160903"/>`;
 const defs=`<linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8762c"/><stop offset=".3" stop-color="#5a2a0c"/><stop offset="1" stop-color="#1c0c04"/></linearGradient><linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e1406"/><stop offset=".65" stop-color="#8a4616"/><stop offset="1" stop-color="#552608"/></linearGradient><radialGradient id="win"><stop offset="0" stop-color="#fff3c8"/><stop offset=".65" stop-color="#ffc662"/><stop offset="1" stop-color="#e88a2a"/></radialGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a85a1e"/><stop offset="1" stop-color="#2c1204"/></linearGradient>`;
 return frame('liujialiang',s,{zh:'刘家良',en:'LAU KAR-LEUNG',seal:'洪拳',shade:'#140702'},defs)}
export default t();
