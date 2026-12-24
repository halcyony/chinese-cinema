import {W,H,rng,f,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(97);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 for(let i=0;i<100;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*300)}" r="${f(.6+r()*1.4)}" fill="#e8e0ff" opacity="${f(.2+r()*.6)}"/>`;
 s+=`<ellipse cx="860" cy="420" rx="360" ry="220" fill="#4fe8e0" opacity=".45" filter="url(#b70)"/>`;
 // far rooftops
 for(const[x,y,w,h]of[[80,430,170,60],[330,400,150,56],[520,440,140,50],[1200,370,170,66]])s+=roof(x,y,w,h,'#3c2270')+`<rect x="${x-w*.55}" y="${y}" width="${w*1.1}" height="${600-y}" fill="#3c2270"/>`;
 // courtyard pavilion set
 s+=`<rect x="680" y="300" width="380" height="270" fill="#2c155c"/>`;
 for(let i=0;i<5;i++){const x=710+i*66;s+=`<rect x="${x}" y="330" width="54" height="232" fill="${i==2?'#ffcf8a':'#7ce0de'}" opacity="${i==2?.95:.55}"/>`;for(let k=1;k<4;k++)s+=`<path d="M${x+k*13.5} 330v150" stroke="#2c155c" stroke-width="3"/>`;for(let y=348;y<482;y+=22)s+=`<path d="M${x} ${y}h54" stroke="#2c155c" stroke-width="3"/>`;s+=`<rect x="${x}" y="482" width="54" height="80" fill="#2c155c" opacity=".85"/>`}
 for(const x of[692,1036])s+=`<rect x="${x}" y="300" width="18" height="270" fill="#5a2a80"/>`;
 s+=roof(870,310,256,96,'#190b3c')+`<path d="M774 214H966" stroke="#8ff4ec" stroke-width="4" opacity=".7"/><path d="M630 283Q654 312 711 310H1029Q1086 312 1110 283" stroke="#8ff4ec" stroke-width="3" fill="none" opacity=".8"/>`+lan(724,346,.55)+lan(1020,346,.55);
 s+=`<path d="M660 562H1080L1096 590H644Z" fill="#4a2a78"/>`;
 // studio floor
 s+=`<rect y="588" width="${W}" height="132" fill="url(#floor)"/><ellipse cx="860" cy="592" rx="260" ry="26" fill="#bffcf4" opacity=".5" filter="url(#b10)"/>`;
 // soft light on stand with cone
 s+=`<path d="M1130 232L690 590H1010L1176 378Z" fill="url(#cone)" filter="url(#b10)"/><path d="M1180 320V600M1180 590L1146 626M1180 590L1214 626" stroke="#0c0624" stroke-width="8" fill="none"/><circle cx="1150" cy="300" r="110" fill="#aefcf4" opacity=".55" filter="url(#b30)"/><path d="M1122 222L1204 262L1190 390L1108 372Z" fill="#effffc"/><path d="M1122 222L1204 262L1190 390L1108 372Z" fill="none" stroke="#0c0624" stroke-width="9"/><path d="M1204 262L1238 300L1190 390Z" fill="#0c0624"/>`;
 // actor in long robes
 s+=`<g transform="translate(866 586) scale(1.08)" fill="#140830" stroke="#9ffcf2" stroke-width="1.8" stroke-opacity=".8">
 <path d="M-14 -168Q-30 -164 -34 -148L-46 -108L-70 -72Q-52 -62 -34 -78L-24 -104L-24 -88L-44 0H42L24 -88L22 -112Q40 -114 58 -130L82 -152L76 -162L52 -144Q38 -136 30 -148Q26 -164 12 -168Z"/>
 <path d="M-13 -184C-16 -206 14 -208 13 -186Q14 -172 16 -156Q8 -166 0 -167Q-8 -166 -16 -154Q-12 -172 -13 -184Z"/><ellipse cx="0" cy="-207" rx="8" ry="7"/><path d="M-13 -207H14" stroke-width="3"/><path d="M-24 -106H23" fill="none" stroke="#c9a0ff" stroke-width="6"/></g>`;
 // camera crane
 const k='#0a0420';
 s+=`<g stroke="${k}" fill="none" stroke-linecap="round"><path d="M300 520L648 298" stroke-width="12"/><path d="M322 536L640 320" stroke-width="5"/>${Array.from({length:10},(_,i)=>{const x=312+i*34,y=520-i*22.1;return`<path d="M${x} ${f(y)}l24 -2" stroke-width="4"/>`}).join('')}<path d="M440 432V610M440 540L388 620M440 540L492 620" stroke-width="11"/></g>
 <g fill="${k}" stroke="#b08cff" stroke-width="1.6"><rect x="264" y="500" width="56" height="42" rx="4"/><rect x="630" y="262" width="70" height="46" rx="7"/><path d="M700 272L730 262V306L700 298Z"/><circle cx="646" cy="244" r="19"/><circle cx="684" cy="246" r="16"/><circle cx="388" cy="620" r="10"/><circle cx="492" cy="620" r="10"/></g><circle cx="690" cy="276" r="4" fill="#ff4a6a"/>`;
 // crew
 const crew=`<g fill="${k}" stroke="#7cf0e8" stroke-width="1.4" stroke-opacity=".7">
 <path d="M596 640L604 562Q588 560 590 540L596 506Q600 490 618 488Q640 488 644 506L660 528L690 530V542L654 544L638 530L636 562L648 640H634L620 578L610 640Z"/><circle cx="619" cy="472" r="15"/><path d="M603 472a16 16 0 0 1 32 0" fill="none" stroke-width="4" stroke="${k}"/>
 <path d="M988 640L992 570Q978 566 980 546L986 512Q992 498 1008 498Q1028 498 1032 516L1038 566L1026 570L1030 640H1018L1008 580L1002 640Z"/><circle cx="1009" cy="482" r="14"/><path d="M986 514L940 470" stroke="${k}" stroke-width="8"/><path d="M1042 412L890 436" stroke="${k}" stroke-width="4"/><ellipse cx="884" cy="437" rx="22" ry="11" /><path d="M1004 515L1042 412" stroke="${k}" stroke-width="7"/></g>`;
 s+=crew.replace(/<path d="M986 514L940 470".*?stroke-width="7"\/>/s,'');
 // clapperboard
 s+=`<g transform="translate(1060 520) rotate(-6)"><rect x="0" y="24" width="160" height="108" rx="7" fill="#140a34" stroke="#d8fffa" stroke-width="4"/><path d="M14 66H146M14 98H146M60 66V122M108 98V122" stroke="#d8fffa" stroke-width="3" opacity=".8"/><rect x="0" y="22" width="160" height="22" fill="#effffc"/>${[0,1,2,3].map(i=>`<path d="M${10+i*40} 22h20l-12 22h-20z" fill="#140a34"/>`).join('')}<g transform="rotate(-17 0 22)"><rect x="0" y="-2" width="164" height="22" fill="#effffc"/>${[0,1,2,3].map(i=>`<path d="M${18+i*40} -2h20l-14 22h-20z" fill="#140a34"/>`).join('')}</g><circle cx="7" cy="22" r="6" fill="#8ff4ec"/></g>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(690+r()*480)}" cy="${f(260+r()*320)}" r="${f(1+r()*2.6)}" fill="#dffffa" opacity="${f(.15+r()*.5)}"/>`;
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14063a"/><stop offset=".45" stop-color="#4a1c8a"/><stop offset=".8" stop-color="#8a4cc0"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1c6c"/><stop offset="1" stop-color="#0a0422"/></linearGradient><linearGradient id="cone" gradientUnits="userSpaceOnUse" x1="1150" y1="300" x2="830" y2="590"><stop offset="0" stop-color="#d8fffa" stop-opacity=".55"/><stop offset="1" stop-color="#7cf0e8" stop-opacity=".1"/></linearGradient>`;
 return frame('new-dramas',s,{zh:'新剧',en:'NEW DRAMAS',seal:'开播',shade:'#0a0326'},defs)}
export default t();
