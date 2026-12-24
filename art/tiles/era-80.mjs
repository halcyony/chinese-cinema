import {W,H,rng,f,frame,sign} from '../lib.mjs';
function t(){
 const r=rng(81);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="760" cy="420" rx="620" ry="170" fill="#ff5fc0" opacity=".55" filter="url(#b70)"/><circle cx="1050" cy="300" r="140" fill="url(#sun)"/>`;
 for(let i=0;i<5;i++)s+=`<rect x="900" y="${318+i*22}" width="300" height="${4+i*2.4}" fill="#7a2478" clip-path="url(#sc)"/>`;
 for(let i=0;i<100;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*260)}" r="${f(.6+r()*1.5)}" fill="#d8faff" opacity="${f(.2+r()*.6)}"/>`;
 const block=(y0,hv,c,win,wc)=>{let x=-10,o='';while(x<W){const w=60+r()*90,y=y0+r()*hv;o+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(H-y)}" fill="${c}"/><rect x="${f(x-3)}" y="${f(y)}" width="${f(w+6)}" height="7" fill="${c}"/>`;for(let a=x+10;a<x+w-14;a+=20)for(let b=y+18;b<600;b+=24)if(r()<win)o+=`<rect x="${f(a)}" y="${f(b)}" width="9" height="11" fill="${r()<.5?wc:'#ffd9f0'}" opacity="${f(.3+r()*.5)}"/>`;x+=w+3}return o};
 const aerial=(x,y,h,c)=>{let o=`<path d="M${x} ${y}v${-h}" stroke="${c}" stroke-width="3.4"/>`;for(let k=0;k<4;k++){const w=26-k*4;o+=`<path d="M${x-w} ${y-h+k*9}h${w*2}" stroke="${c}" stroke-width="2.6"/>`}return o};
 s+=block(390,60,'#6a2a80',.2,'#7ff0ff')+`<rect y="380" width="${W}" height="110" fill="#ff7ad0" opacity=".25" filter="url(#b30)"/>`;
 // jet, nose to the left, descending
 s+=`<g transform="translate(790 214) rotate(-7) scale(1.12)"><path d="M250 8Q420 2 560 20" stroke="#ffd0f0" stroke-width="12" opacity=".35" fill="none" filter="url(#b10)"/>
 <path d="M10 -24L96 -86L122 -86L76 -24Z" fill="#3a1256"/>
 <path d="M-270 6Q-264 -26 -200 -34Q-168 -52 -132 -48Q-108 -44 -96 -32L130 -28L204 -112L244 -112L216 -22L252 -12L250 2L120 22Q-60 34 -190 30Q-258 28 -270 6Z" fill="#1c0834"/>
 <path d="M186 -6L262 -34L282 -32L236 2Z" fill="#1c0834"/>
 <path d="M-52 4L96 108L132 108L60 0Z" fill="#24093e"/><path d="M-52 4L96 108" stroke="#6ff4ff" stroke-width="3.5"/>
 <g fill="#24093e"><rect x="-22" y="36" width="54" height="24" rx="12"/><rect x="42" y="72" width="50" height="22" rx="11"/></g><g stroke="#6ff4ff" stroke-width="3"><path d="M-20 40v16M44 76v14"/></g>
 <path d="M-268 4Q-262 -24 -200 -34Q-168 -52 -132 -48Q-108 -44 -96 -32L130 -28L204 -112L244 -112" fill="none" stroke="#ff8fd4" stroke-width="3.5"/>
 ${Array.from({length:19},(_,i)=>`<circle cx="${-176+i*16}" cy="-8" r="3.4" fill="#bdfaff"/>`).join('')}<path d="M-232 -20l26 -6v10l-28 4Z" fill="#bdfaff"/>
 <circle cx="128" cy="110" r="14" fill="#ff3050" opacity=".8" filter="url(#b10)"/><circle cx="128" cy="110" r="4" fill="#ffd0d8"/><circle cx="242" cy="-112" r="12" fill="#6ff4ff" filter="url(#b10)"/></g>`;
 s+=block(455,55,'#3b1458',.28,'#6ff4ff');
 for(let i=0;i<22;i++)s+=aerial(f(20+r()*1240)*1,470+r()*40,40+r()*60,'#3b1458');
 s+=sign(392,330,48,140,'当铺','#47e6ff',34,8)+sign(702,372,46,130,'酒家','#ff4fb0',32,8);
 s+=block(532,40,'#1f0934',.12,'#ff9ade');
 for(let i=0;i<12;i++)s+=aerial(f(30+r()*1200)*1,548,50+r()*70,'#16052a');
 // balcony ledge and rail
 s+=`<rect y="590" width="${W}" height="130" fill="url(#ledge)"/><rect y="586" width="${W}" height="9" fill="#ff7ad0"/>`;
 for(let x=20;x<W;x+=62)s+=`<rect x="${x}" y="622" width="12" height="100" fill="#0e031c"/>`;
 // cassette player
 const speaker=(x)=>`<circle cx="${x}" cy="532" r="47" fill="#0e031c" stroke="#6ff4ff" stroke-width="4"/><circle cx="${x}" cy="532" r="33" fill="none" stroke="#ff6fc8" stroke-width="2.5"/><circle cx="${x}" cy="532" r="16" fill="#3a1460"/><circle cx="${x-5}" cy="527" r="5" fill="#d8faff" opacity=".8"/>`;
 s+=`<rect x="790" y="452" width="372" height="140" rx="16" fill="#ff6fc8" opacity=".35" filter="url(#b30)"/><path d="M830 462V434Q830 424 842 424H1110Q1122 424 1122 434V462" fill="none" stroke="#2c0e48" stroke-width="13"/><path d="M842 420H1110" stroke="#ff8fd4" stroke-width="3"/><path d="M1108 424L1196 318" stroke="#d8c8f0" stroke-width="4"/><circle cx="1196" cy="318" r="5" fill="#d8c8f0"/>
 <rect x="796" y="458" width="360" height="132" rx="16" fill="#35104e" stroke="#ff8fd4" stroke-width="3"/><rect x="810" y="466" width="332" height="14" rx="5" fill="#6ff4ff" opacity=".35"/>${[824,852,880,908,936,964].map(x=>`<rect x="${x+44}" y="448" width="20" height="12" rx="2" fill="#e8d8ff"/>`).join('')}
 ${speaker(857)}${speaker(1095)}<rect x="915" y="488" width="122" height="84" rx="8" fill="#12042a" stroke="#d8c8f0" stroke-width="2.5"/><rect x="926" y="498" width="100" height="48" rx="6" fill="#ffd9f0"/><rect x="934" y="508" width="84" height="26" rx="13" fill="#3a1460"/><circle cx="950" cy="521" r="9" fill="#e8d8ff"/><circle cx="1002" cy="521" r="9" fill="#e8d8ff"/><path d="M930 558h92" stroke="#6ff4ff" stroke-width="6" stroke-dasharray="8 6"/>`;
 // tapes
 const tape=(x,y,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-44" y="-28" width="88" height="56" rx="6" fill="${c}"/><rect x="-35" y="-20" width="70" height="28" rx="3" fill="#fff0fa"/><rect x="-24" y="-13" width="48" height="15" rx="7" fill="#2a0c44"/><circle cx="-14" cy="-6" r="4.5" fill="#fff"/><circle cx="14" cy="-6" r="4.5" fill="#fff"/><path d="M-22 28l5 -12h34l5 12Z" fill="#2a0c44"/></g>`;
 s+=tape(722,566,-6,'#2fbfd0')+tape(1204,574,3,'#e0469c')+tape(1198,522,-8,'#8a48d8');
 for(let i=0;i<50;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(100+r()*460)}" r="${f(1.5+r()*4)}" fill="${r()<.5?'#6ff4ff':'#ff8fd4'}" opacity="${f(.15+r()*.4)}"/>`;
 const defs=`<clipPath id="sc"><circle cx="1050" cy="300" r="141"/></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14063a"/><stop offset=".35" stop-color="#4a167c"/><stop offset=".65" stop-color="#e04aa8"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0f0"/><stop offset="1" stop-color="#ff5fb0"/></linearGradient><linearGradient id="ledge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1256"/><stop offset="1" stop-color="#0a0216"/></linearGradient>`;
 return frame('era-80',s,{zh:'八十年代',en:'THE 1980s',seal:'旧时光',shade:'#0a0218'},defs)}
export default t();
