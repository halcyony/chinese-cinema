import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(91);let s=`<rect width="${W}" height="${H}" fill="#0b2019"/>`;
 // city through the windows
 let city=`<rect width="${W}" height="520" fill="url(#out)"/>`;
 for(let i=0;i<26;i++){const x=r()*W,w=50+r()*90,h=80+r()*240;city+=`<rect x="${f(x)}" y="${f(470-h)}" width="${f(w)}" height="${f(h)}" fill="#0f3326" opacity=".8" filter="url(#b10)"/>`}
 for(let i=0;i<150;i++){const R=6+r()*r()*30,c=['#ffb340','#ffd58a','#7fe8b0','#ff7a4a','#bff5c8'][Math.floor(r()*5)];city+=`<circle cx="${f(r()*W)}" cy="${f(110+r()*330)}" r="${f(R)}" fill="${c}" opacity="${f(.18+r()*.45)}" filter="url(#b4)"/>`}
 city+=`<rect x="0" y="360" width="${W}" height="10" fill="#ffc25a" opacity=".45" filter="url(#b4)"/><ellipse cx="900" cy="270" rx="260" ry="170" fill="#ffb342" opacity=".4" filter="url(#b70)"/>`;
 for(let i=0;i<170;i++){const x=r()*W,y=70+r()*380,l=10+r()*48;city+=`<path d="M${f(x)} ${f(y)}q${f(-l*.1)} ${f(l*.5)} ${f(-l*.3)} ${f(l)}" stroke="#d8ffe8" stroke-width="${f(.8+r()*1.4)}" fill="none" opacity="${f(.2+r()*.4)}"/><circle cx="${f(x-l*.3)}" cy="${f(y+l)}" r="${f(1.6+r()*2)}" fill="#eafff0" opacity=".65"/>`}
 s+=city;
 // bus shell
 const wall='#0a1d17';
 s+=`<path fill-rule="evenodd" fill="${wall}" d="M0 0H${W}V${H}H0Z M70 104Q70 82 94 82H400Q422 82 422 104V446H70Z M460 104Q460 82 484 82H800Q822 82 822 104V446H460Z M860 104Q860 82 884 82H1200Q1222 82 1222 104V446H860Z"/>`;
 for(const[x,w] of[[70,352],[460,362],[860,362]])s+=`<rect x="${x}" y="82" width="${w}" height="364" rx="22" fill="none" stroke="#2f6a50" stroke-width="7"/><path d="M${x} 158H${x+w}" stroke="#163b2d" stroke-width="9"/><path d="M${x+20} 430L${x+110} 100H${x+150}L${x+60} 430Z" fill="#dfffe8" opacity=".06"/>`;
 // ceiling light and rail
 s+=`<rect x="0" y="30" width="${W}" height="14" fill="#ffc45a" opacity=".8" filter="url(#b10)"/><rect x="0" y="33" width="${W}" height="7" fill="#ffe4a8"/><path d="M0 66H${W}" stroke="#c99338" stroke-width="7"/>`;
 for(const x of[180,330,560,710,940,1140])s+=`<path d="M${x} 66v46" stroke="#c99338" stroke-width="4"/><path d="M${x-14} 112h28l-4 30h-20Z" fill="none" stroke="#e8b050" stroke-width="6" stroke-linejoin="round"/>`;
 s+=`<rect y="446" width="${W}" height="16" fill="#2a5c46"/><rect y="446" width="${W}" height="3" fill="#ffc45a" opacity=".6"/>`;
 // seats behind the title side
 const seat=(x,y,w,h,c)=>`<path d="M${x} ${y+h}V${y+28}Q${x} ${y} ${x+30} ${y}H${x+w-30}Q${x+w} ${y} ${x+w} ${y+28}V${y+h}Z" fill="${c}"/><path d="M${x+2} ${y+28}Q${x+4} ${y+3} ${x+30} ${y+3}H${x+w-30}Q${x+w-4} ${y+3} ${x+w-2} ${y+28}" stroke="#e8a63c" stroke-width="3" fill="none" opacity=".55"/>`;
 s+=seat(110,424,190,300,'#123628')+seat(380,424,190,300,'#123628');
 // passenger seat
 s+=`<path d="M1068 720V332Q1070 300 1104 300H1150Q1180 302 1180 336V720Z" fill="#1d4a38"/><path d="M1071 334Q1074 303 1104 303H1150Q1177 305 1177 336" stroke="#ffc45a" stroke-width="3" fill="none" opacity=".7"/><rect x="880" y="540" width="300" height="38" rx="14" fill="#1d4a38"/><path d="M1090 578v142" stroke="#163b2d" stroke-width="26"/>`;
 // passenger, side on, facing left
 const c='#04100b';
 const body=`M1018 300Q1056 296 1072 330Q1090 380 1080 450L1074 530Q1060 552 1020 550L930 546L920 640L934 668L872 670L868 658L888 644L880 530Q884 506 910 504L996 498Q980 440 982 390Q984 330 1018 300Z`;
 const headP=`M1012 196C1048 192 1070 220 1064 252Q1060 274 1046 284L1050 308L1008 312L1006 292Q990 296 976 290Q972 282 976 276L972 268L962 262L974 246Q970 200 1012 196Z`;
 s+=`<g stroke="#ffc45a" stroke-width="5" opacity=".9" fill="${c}"><path d="${body}"/><path d="${headP}"/></g><path d="${body}" fill="${c}"/><path d="${headP}" fill="${c}"/>`;
 // arm to the lap
 s+=`<path d="M1036 344Q1058 370 1050 420L1030 462L948 490L938 470L1006 442L1012 390Z" fill="#0d251b" stroke="#c9963c" stroke-width="2.5"/><ellipse cx="936" cy="482" rx="17" ry="12" fill="#0d251b"/>`;
 // headphones and cord
 s+=`<path d="M998 240Q994 186 1030 188Q1056 192 1058 232" fill="none" stroke="#ffd58a" stroke-width="10"/><ellipse cx="1036" cy="250" rx="21" ry="27" fill="#e8a02c"/><ellipse cx="1036" cy="250" rx="11" ry="16" fill="#5a3608"/><path d="M1036 278Q1030 340 990 380Q950 420 944 474" fill="none" stroke="#ffd58a" stroke-width="2.6"/>`;
 // front seat with handle and goldfish bag
 s+=seat(668,452,180,268,'#1a4534')+`<path d="M786 452V404Q786 390 800 390H850" fill="none" stroke="#e8b050" stroke-width="9" stroke-linecap="round"/>`;
 const fish=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-20 0Q-6 -15 14 -5Q22 0 14 5Q-6 15 -20 0Z" fill="#ff8a22"/><path d="M-16 0L-38 -16Q-30 0 -38 16Z" fill="#ffb03a"/><circle cx="10" cy="-2" r="2.4" fill="#2a1004"/></g>`;
 s+=`<circle cx="852" cy="490" r="86" fill="#c8ffe4" opacity=".22" filter="url(#b30)"/><path d="M846 390L852 418M858 390L852 418" stroke="#e8fff2" stroke-width="3"/><path d="M852 418Q842 434 838 442Q796 470 798 512Q804 556 852 558Q900 556 906 512Q908 470 866 442Q862 434 852 418Z" fill="#bff5e0" fill-opacity=".2" stroke="#e4fff2" stroke-width="3"/><path d="M802 494Q826 486 852 494T902 494Q906 552 852 556Q802 552 802 494Z" fill="#7fe0c8" opacity=".42"/><path d="M834 424h36" stroke="#e0503a" stroke-width="8" stroke-linecap="round"/>`+fish(858,514,1.25,-12)+fish(830,536,.7,170)+`<path d="M814 476Q806 504 818 532" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`;
 // pager on the sill
 s+=`<g transform="translate(628 389)"><circle cx="52" cy="26" r="58" fill="#7dffb0" opacity=".3" filter="url(#b30)"/><rect width="108" height="58" rx="11" fill="#07130e" stroke="#e8b050" stroke-width="3"/><rect x="11" y="10" width="86" height="27" rx="4" fill="#9dffb8"/><path d="M20 19h10m6 0h16m6 0h8M20 28h24m6 0h12" stroke="#0d3a24" stroke-width="4"/><circle cx="24" cy="47" r="4" fill="#e8b050"/><circle cx="42" cy="47" r="4" fill="#e8b050"/></g>`;
 for(let i=0;i<50;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(60+r()*520)}" r="${f(.8+r()*2)}" fill="#ffe0a0" opacity="${f(.12+r()*.35)}"/>`;
 const defs=`<linearGradient id="out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2c22"/><stop offset=".6" stop-color="#2c6a4a"/><stop offset="1" stop-color="#1a4030"/></linearGradient>`;
 return frame('era-90',s,{zh:'九十年代',en:'THE 1990s',seal:'旧时光',shade:'#020c08'},defs)}
export default t();
