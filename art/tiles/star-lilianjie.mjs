import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(81),d='#120a24',I='#2a1d58';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="870" cy="330" r="300" fill="#ffc06a" opacity=".6" filter="url(#b70)"/><circle cx="870" cy="340" r="180" fill="url(#sun)"/>`;
 for(const[x,y,w,o]of[[300,150,260,.5],[1060,120,220,.55],[640,250,200,.35],[1180,300,200,.4]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="13" fill="#4a2a72" opacity="${o}" filter="url(#b10)"/>`;
 s+=`<path d="${poly(ridge(85,455,90))}" fill="#8a3550" opacity=".75"/><rect y="470" width="${W}" height="250" fill="url(#sea)"/>`;
 for(let i=0;i<150;i++){const x=r()*W,y=474+r()*150,hot=Math.abs(x-870)<170;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(10+r()*46)}" height="3" rx="1.5" fill="${hot?'#ffd27a':'#e8673a'}" opacity="${f(.25+r()*.55)}"/>`}
 // junks with battened sails
 const sail=(x,y,w,h,c)=>{let o=`<path d="M${x} ${y}L${x+w*.55} ${y+h*.06}Q${x+w*1.02} ${y+h*.45} ${x+w*.86} ${y+h}L${x-w*.1} ${y+h*.93}Q${x+w*.12} ${y+h*.5} ${x} ${y}Z" fill="${c}"/>`;for(let i=1;i<6;i++){const t=i/6;o+=`<path d="M${f(x+w*(.14*Math.sin(t*Math.PI)-.1*t*t))} ${f(y+h*t*.93)}Q${f(x+w*.5)} ${f(y+h*t*.93+8)} ${f(x+w*(.55+.34*Math.sin(t*2.2)))} ${f(y+h*(.06+t*.94))}" stroke="#f08a4a" stroke-width="2.6" fill="none" opacity=".75"/>`}return o};
 const junk=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 8V-300M70 8V-235M-105 8V-200" stroke="${c}" stroke-width="7"/>${sail(-62,-290,120,240,c)}${sail(48,-222,88,180,c)}${sail(-128,-190,68,142,c)}<path d="M-170 -36L-120 -6H90L170 -44L150 24Q130 44 100 46H-110Q-145 40 -170 -36Z" fill="${c}"/><path d="M-30 -300l34 8l-34 10Z" fill="${c}"/></g>`;
 s+=junk(650,484,.66,'#4c2456')+junk(1112,512,.98,'#33184c')+junk(410,486,.42,'#6a2f54');
 s+=`<rect y="455" width="${W}" height="80" fill="#ff9a58" opacity=".22" filter="url(#b30)"/>`;
 // pier
 s+=`<path d="M560 600L1300 578V740H-20V655Z" fill="${d}"/><path d="M560 600L1300 578" stroke="#ff8a3d" stroke-width="4"/><path d="M-20 655L560 600" stroke="#8a4a5a" stroke-width="3"/>`;
 for(let i=0;i<16;i++)s+=`<path d="M${600+i*48} ${599-i*1.4}L${470+i*84} 720" stroke="#4a2a60" stroke-width="3"/>`;
 for(const x of[640,1190,1250])s+=`<rect x="${x}" y="${x<700?560:544}" width="20" height="56" rx="5" fill="${d}"/><path d="M${x} ${x<700?574:558}h20" stroke="#ff8a3d" stroke-width="3"/>`;
 s+=`<path d="M650 572Q700 610 760 597" stroke="${d}" stroke-width="5" fill="none"/>`;
 // master with umbrella
 const g=`<path fill="${d}" d="M-30 -232C-14 -244 18 -244 32 -232C42 -200 34 -170 38 -140C48 -100 62 -50 68 -18Q30 -6 4 -14L0 -70L-8 -14Q-36 -6 -62 -20C-50 -70 -40 -110 -36 -144C-34 -178 -44 -204 -30 -232Z"/>`
  +tap([[-20,-16,8],[-24,-4,7]],d)+tap([[-24,-4,7],[-42,-2,5]],d)+tap([[18,-14,8],[22,-4,7]],d)+tap([[22,-4,7],[4,-1,5]],d)
  +tap([[-24,-226,16],[-58,-190,12],[-44,-158,9]],d)+tap([[24,-224,16],[52,-184,12],[40,-226,8]],d)
  +`<path d="M-10 -250h20v18h-20Z" fill="${d}"/><ellipse cx="-2" cy="-267" rx="19" ry="22" fill="${d}"/><path d="M-20 -272Q-16 -296 8 -292Q26 -282 16 -254Q14 -276 -20 -272Z" fill="${d}"/>`
  +tap([[-14,-264,8],[-36,-252,8],[-50,-234,7],[-68,-224,6],[-90,-228,5],[-106,-240,3.5]],d)+`<path d="M-105 -239Q-118 -238 -130 -252Q-124 -236 -132 -228Q-116 -228 -105 -239Z" fill="${d}"/>`;
 let u=`<path d="M40 -222L4 -358" stroke="${d}" stroke-width="6"/><path d="M-150 -300Q-110 -374 4 -376Q118 -374 158 -300Q120 -318 82 -302Q44 -320 4 -304Q-36 -320 -74 -302Q-112 -318 -150 -300Z" fill="${d}"/><path d="M4 -376V-390" stroke="${d}" stroke-width="6"/>`;
 for(const x of[-74,4,82])u+=`<path d="M4 -374Q${(x+4)/2+(x-4)*.3} -360 ${x} -303" stroke="#c2562e" stroke-width="2" fill="none"/>`;
 s+=`<ellipse cx="905" cy="594" rx="110" ry="10" fill="#000" opacity=".5" filter="url(#b4)"/><g transform="translate(905 594) scale(1.05)" style="filter:drop-shadow(-3px -1px 0 #ffb45e)">${u}${g}</g>`;
 const gull=(x,y,k,a)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M-36 -4Q-18 -20 0 0Q18 -20 36 -4Q18 -11 3 9Q0 13 -3 9Q-18 -11 -36 -4Z" fill="${d}"/>`;
 s+=gull(640,140,1,-8)+gull(710,190,.7,6)+gull(1150,170,1.15,10)+gull(1040,90,.6,-5)+gull(520,240,.55,4)+gull(760,110,.45,0);
 for(let i=0;i<60;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(260+r()*330)}" r="${f(.8+r()*2.6)}" fill="#ffd9a0" opacity="${f(.15+r()*.45)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1650"/><stop offset=".3" stop-color="#6b2a66"/><stop offset=".5" stop-color="#cf4a2c"/><stop offset=".68" stop-color="#ff9440"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset="1" stop-color="#ff8a30"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a84038"/><stop offset=".35" stop-color="#4a2458"/><stop offset="1" stop-color="#140c30"/></linearGradient>`;
 return frame('star-lilianjie',s,{zh:'李连杰',en:'JET LI',seal:'宗师',shade:'#0a0620'},defs)}
export default art();
