import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function scene(){
 const r=rng(33);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="640" cy="300" r="260" fill="#ffcf7a" opacity=".6" filter="url(#b70)"/><circle cx="640" cy="290" r="96" fill="url(#sun)"/>`;
 s+=`<path d="${poly(ridge(34,350,110))}" fill="#a4532c" opacity=".55"/>`;
 // city wall and gate
 const wc='#4a1713',rc='#2a0b0c';
 let wall=`<path d="M560 300L1300 270V500H540Z" fill="${wc}"/>`;
 for(let x=562;x<1290;x+=34){const y=300-(x-560)*30/740;wall+=`<rect x="${x}" y="${f(y-18)}" width="20" height="20" fill="${wc}"/>`}
 for(let y=330;y<460;y+=26)wall+=`<path d="M552 ${y}L1300 ${y-22}" stroke="#7b3020" stroke-width="2" opacity=".5"/>`;
 wall+=`<path d="M780 440L796 188H1084L1100 440Z" fill="#5a1b15"/><path d="M780 440L796 188H1084L1100 440" fill="none" stroke="#c97a3c" stroke-width="3" opacity=".7"/>`;
 wall+=`<path d="M888 440V350Q940 290 992 350V440Z" fill="#ffc265" opacity=".9"/><path d="M888 440V350Q940 290 992 350V440" fill="none" stroke="#d99a4a" stroke-width="7"/><path d="M892 440V352Q910 325 932 320V440ZM988 440V352Q970 325 948 320V440Z" fill="#2c0c0b"/>`;
 const hall=(y,w,h)=>{let o=`<rect x="${940-w/2}" y="${y}" width="${w}" height="${h}" fill="${wc}"/>`;for(let x=940-w/2+16;x<940+w/2-20;x+=36)o+=`<rect x="${x}" y="${y+14}" width="16" height="${h-20}" fill="#ffb457" opacity=".8"/>`;return o};
 wall+=hall(142,250,48)+roof(940,156,180,46,rc)+hall(84,170,42)+roof(940,94,140,58,rc)+`<path d="M884 36q-20 -4 -18 -24q8 14 24 14ZM996 36q20 -4 18 -24q-8 14 -24 14Z" fill="${rc}"/>`;
 wall+=`<path d="M780 190H1100" stroke="${rc}" stroke-width="12"/>`;
 wall+=roof(640,262,86,44,rc)+`<rect x="594" y="258" width="92" height="44" fill="${wc}"/>`+roof(1220,238,100,48,rc)+`<rect x="1162" y="234" width="116" height="44" fill="${wc}"/>`;
 s+=wall;
 s+=`<ellipse cx="800" cy="450" rx="560" ry="44" fill="#ffc277" opacity=".55" filter="url(#b30)"/>`;
 // banners
 const banner=(x,y,h,w,pole,flag)=>`<path d="M${x} ${y+h}V${y-10}" stroke="${pole}" stroke-width="${f(w*.09+1)}"/><path d="M${x-5} ${y-8}L${x} ${y-24}L${x+5} ${y-8}Z" fill="${pole}"/><path d="M${x+2} ${y}Q${x+w*.6} ${y-8} ${x+w*1.1} ${y+6}Q${x+w*.9} ${y+h*.22} ${x+w*1.05} ${y+h*.44}Q${x+w*.55} ${y+h*.36} ${x+2} ${y+h*.46}Z" fill="${flag}"/><path d="M${x+2} ${y+h*.06}Q${x+w*.5} ${y} ${x+w*.98} ${y+h*.1}" fill="none" stroke="#e8a44a" stroke-width="2.5" opacity=".8"/>`;
 // army
 const soldier=(x,y,k,c)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" fill="${c}"><path d="M12 6V-92" stroke="${c}" stroke-width="3"/><path d="M8 -90L12 -106L16 -90Z"/><path d="M-10 -44Q-13 -30 -13 -16L-8 -14L-9 6H-3L0 -12L3 6H9L8 -14L13 -16Q13 -30 10 -44Q0 -50 -10 -44Z"/><circle cy="-54" r="7.5"/><path d="M-9 -56Q0 -70 9 -56Z"/><path d="M0 -62v-10" stroke="${c}" stroke-width="2.5"/></g>`;
 for(let i=0;i<9;i++)s+=banner(520+i*92+r()*30,300+r()*40,190,38,'#38100f',i%2?'#7c1a19':'#8f2a1c');
 for(let row=0;row<4;row++){const y=462+row*26,k=.62+row*.1,c=['#6a241a','#531a15','#3e1210','#2c0c0c'][row];
  for(let x=-10+row*9;x<1310;x+=26*k+8)s+=soldier(x+r()*5,y+r()*5,k,c);
  s+=`<ellipse cx="${300+row*230}" cy="${y+8}" rx="300" ry="20" fill="#e8955a" opacity=".3" filter="url(#b10)"/>`}
 // chariots
 const leg=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const horse=(c)=>`${leg('M-46 -62L-54 -32L-50 0',c,10)}${leg('M-30 -60L-20 -36L-34 -16',c)}${leg('M40 -62L52 -34L46 0',c,10)}${leg('M28 -60L30 -30L22 0',c)}<path d="M-52 -90C-30 -100 0 -84 34 -94C58 -96 62 -70 48 -58C20 -46 -20 -50 -46 -54C-62 -62 -64 -80 -52 -90Z" fill="${c}"/><path d="M-56 -76C-62 -100 -68 -122 -82 -128L-106 -106C-112 -96 -102 -90 -94 -98L-80 -106C-74 -92 -64 -72 -48 -60Z" fill="${c}"/><path d="M-82 -126l2 -16l8 14Z" fill="${c}"/>${leg('M50 -86Q78 -80 74 -40',c,10)}`;
 const chariot=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${horse(c)}<path d="M-20 -66L110 -50" stroke="${c}" stroke-width="5"/><path d="M84 -96h72v46h-78Z" fill="${c}"/><circle cx="122" cy="-32" r="34" fill="none" stroke="${c}" stroke-width="8"/>${[0,45,90,135].map(a=>`<path d="M-32 0H32" transform="translate(122 -32) rotate(${a})" stroke="${c}" stroke-width="4"/>`).join('')}<path d="M118 -96v-42M112 -140l8 -16l8 16Z" stroke="${c}" stroke-width="5" fill="${c}"/><circle cx="120" cy="-150" r="10" fill="${c}"/><path d="M100 -96Q102 -128 120 -138Q140 -128 142 -96Z" fill="${c}"/><path d="M148 -96V-190" stroke="${c}" stroke-width="4"/><path d="M80 -186Q112 -214 150 -192Q180 -186 190 -178Q140 -170 80 -186Z" fill="#8f2a1c"/></g>`;
 s+=`<ellipse cx="720" cy="565" rx="260" ry="46" fill="#e89c5a" opacity=".65" filter="url(#b30)"/>`+chariot(812,556,.7,'#2e0b0c')+chariot(646,602,.95,'#1e0708');
 // foreground rise
 s+=`<path d="M560 720C700 690 800 600 920 590C1010 578 1100 586 1180 570C1230 562 1290 580 1310 576V720Z" fill="#170506"/><path d="M800 630C850 596 890 592 920 590C1010 578 1100 586 1180 570" fill="none" stroke="#e8954a" stroke-width="3" opacity=".6"/>`;
 // commander on horseback
 const c='#170506';
 let h=`${leg('M-52 -86L-62 -44L-56 0',c,13)}${leg('M-34 -84L-16 -54L-36 -28',c,12)}${leg('M52 -86L70 -46L58 0',c,13)}${leg('M32 -84L40 -44L30 0',c,13)}
 <path d="M-62 -128C-40 -140 -6 -118 30 -128C66 -142 86 -112 70 -86C50 -66 0 -68 -40 -70C-72 -74 -82 -110 -62 -128Z" fill="${c}"/>
 <path d="M-70 -100C-80 -140 -88 -176 -112 -184C-124 -170 -140 -150 -150 -138C-154 -124 -138 -120 -128 -132L-112 -144C-104 -126 -90 -96 -58 -74Z" fill="${c}"/><path d="M-112 -180l0 -22l12 18ZM-102 -180l8 -18l4 22Z" fill="${c}"/>
 <path d="M-108 -186C-84 -184 -74 -160 -66 -132L-50 -138C-64 -168 -80 -188 -108 -186Z" fill="#3a0d0c"/>
 <path d="M66 -124C106 -124 116 -86 108 -40C98 -62 90 -74 92 -36C76 -66 76 -96 60 -110Z" fill="${c}"/>
 <path d="M-32 -128Q-4 -116 34 -130L32 -112Q0 -102 -30 -112Z" fill="#8f1f1a"/>
 <path d="M-14 -204C-20 -176 -20 -150 -14 -128L22 -128C24 -156 22 -182 14 -204Q0 -212 -14 -204Z" fill="${c}"/>${leg('M4 -132L-26 -108L-20 -70',c,13)}${leg('M-20 -70l-14 4',c,9)}
 <path d="M12 -204C44 -188 70 -160 100 -156C80 -146 62 -148 46 -146C54 -136 62 -132 74 -128C44 -124 22 -138 12 -160Z" fill="#9c231c"/>
 ${leg('M-8 -192L-38 -170L-66 -172',c,11)}<path d="M-64 -172Q-92 -168 -112 -172" fill="none" stroke="${c}" stroke-width="3"/>${leg('M10 -192L34 -176L40 -200',c,11)}
 <path d="M41 -118V-330" stroke="${c}" stroke-width="5"/><path d="M36 -326L41 -350L46 -326Z" fill="${c}"/><circle cx="41" cy="-320" r="6" fill="#b02a20"/>
 <circle cx="-1" cy="-220" r="13" fill="${c}"/><path d="M-17 -222Q-14 -244 0 -244Q16 -242 16 -222L20 -210L10 -214L-12 -228Z" fill="${c}"/><path d="M0 -242q2 -22 26 -24q-16 10 -18 26Z" fill="#b02a20"/><path d="M-20 -200l-4 14l16 -6ZM20 -200l4 14l-16 -6Z" fill="${c}"/>`;
 s+=`<g transform="translate(1070 590) scale(1.08)"><g stroke="#ffb45e" stroke-width="3" opacity=".55" transform="translate(-3 -3)" filter="url(#b4)">${h.replace(/fill="#[0-9a-f]+"/g,'fill="#ffb45e"')}</g>${h}</g>`;
 // dust and smoke
 for(let i=0;i<14;i++)s+=`<ellipse cx="${f(r()*W)}" cy="${f(560+r()*70)}" rx="${f(60+r()*110)}" ry="${f(12+r()*20)}" fill="#d9884c" opacity="${f(.12+r()*.18)}" filter="url(#b10)"/>`;
 for(const[x,y,k]of[[560,250,1],[1215,200,.8],[180,330,1.1]])for(let i=0;i<9;i++)s+=`<circle cx="${f(x-i*14+(r()-.5)*24)}" cy="${f(y-i*30*k)}" r="${f((16+i*6)*k)}" fill="#3a1010" opacity="${f(.34-i*.03)}" filter="url(#b10)"/>`;
 s+=Array.from({length:80},()=>`<circle cx="${f(r()*W)}" cy="${f(150+r()*520)}" r="${f(.8+r()*2.2)}" fill="#ffc680" opacity="${f(.2+r()*.5)}"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0b10"/><stop offset=".3" stop-color="#8a2a1c"/><stop offset=".55" stop-color="#e59a4c"/><stop offset=".8" stop-color="#b86a34"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset="1" stop-color="#ffab45"/></linearGradient>`;
 return frame('tv-history',s,{zh:'历史',en:'HISTORICAL EPICS',seal:'帝王',shade:'#140304'},defs)}
export default scene();
