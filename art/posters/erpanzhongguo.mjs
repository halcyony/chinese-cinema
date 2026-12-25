import {rng,f} from '../lib.mjs';
const W=500,H=750;
// people: natural skin, real hair, small friendly features; k=1 is a head 40 wide
const SK='#f0bd93',SD='#d69a70',HR='#221714',INK='#3a2018';
const tap=(p,c)=>p.slice(1).map((b,i)=>{const a=p[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,t=Math.atan2(dy,dx),o=Math.acos(Math.max(-1,Math.min(1,(a[2]-b[2])/d)));const P=(q,an)=>f(q[0]+Math.cos(an)*q[2])+' '+f(q[1]+Math.sin(an)*q[2]);return`<path fill="${c}" d="M${P(a,t+o)}L${P(b,t+o)}L${P(b,t-o)}L${P(a,t-o)}Z"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/><circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${c}"/>`}).join('');
const hand=(x,y,k=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${SK}" stroke="#a8674a" stroke-width="1"><path d="M-7 2Q-9 -11 0 -12Q9 -11 7 2Q6 9 0 9Q-6 9 -7 2Z"/><path d="M6 -3q9 -4 8 2q-2 5 -8 5"/></g>`;
const face=(x,y,k,{style='part',hair=HR,turn=0,mouth='smile',brow=0,fat=0,tilt=0,glasses=false,tash=''}={})=>{const w=19+fat,t=turn*6,line=(d,s=2)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${s}" stroke-linecap="round"/>`;
 let o=`<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${k})">`;
 if(style==='bun')o+=`<circle cx="${-turn*16}" cy="-25" r="13" fill="${hair}"/>`;
 if(style==='perm'||style==='long')o+=`<path d="M${-w-7} 14Q${-w-14} -34 0 -34Q${w+14} -34 ${w+7} 14Q${w-2} 24 ${w-6} 6H${6-w}Q${2-w} 24 ${-w-7} 14Z" fill="${hair}"/>`;
 for(const s of[-1,1])if(s*turn<.4)o+=`<ellipse cx="${s*w}" cy="2" rx="4.5" ry="6.5" fill="${SK}" stroke="#a8674a" stroke-width="1"/>`;
 o+=`<path d="M${-w} -5Q${-w} -25 0 -25Q${w} -25 ${w} -5Q${w-1} ${15+fat*.5} 0 ${24}Q${1-w} ${15+fat*.5} ${-w} -5Z" fill="${SK}" stroke="#a8674a" stroke-width="1.2"/>`;
 for(const s of[-1,1])o+=`<ellipse cx="${s*11+t*.6}" cy="8" rx="5" ry="3.2" fill="#e8806a" opacity=".32"/>`+`<ellipse cx="${s*7.5+t}" cy="-1" rx="2" ry="${brow>0?2.9:2.3}" fill="${INK}"/>`+line(`M${s*11.5+t} ${-8-brow*2-(brow>0?0:-.5)}Q${s*7.5+t} ${-11-brow*3} ${s*3.5+t} ${-8.5-brow*3}`,2.2);
 o+=`<path d="M${t*1.5} 0q${turn<0?-3.5:3.5} 6 ${turn<0?1:-1} 7" fill="none" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>`;
 o+=mouth==='o'?`<ellipse cx="${t}" cy="14" rx="3.2" ry="4" fill="#7a3428"/>`:mouth==='open'?`<path d="M${t-6} 12Q${t} 13.5 ${t+6} 12Q${t+3} 19 ${t} 19Q${t-3} 19 ${t-6} 12Z" fill="#7a3428"/>`:mouth==='lip'?`<path d="M${t-5} 13Q${t-2} 11 ${t} 12.5Q${t+2} 11 ${t+5} 13Q${t} 18 ${t-5} 13Z" fill="#b4503e"/>`:line(`M${t-5.5} 12.5Q${t} 17 ${t+5.5} 12.5`);
 if(tash)o+=`<path d="M${t} 9.5q-5 -1.5 -10 3q6 0 10 -1q4 1 10 1q-5 -4.5 -10 -3Z" fill="${tash}"/>`;
 if(glasses)o+=`<g fill="none" stroke="#5a3a20" stroke-width="1.6"><circle cx="${t-7.5}" cy="-1" r="6"/><circle cx="${t+7.5}" cy="-1" r="6"/><path d="M${t-1.5} -1h3"/></g>`;
 const top={part:`M${-w-1} -3Q${-w-4} -31 2 -30Q${w+5} -30 ${w+1} -3Q${w-3} -14 ${w-7} -16Q4 -10 -6 -21Q${2-w} -16 ${-w-1} -3Z`,
  crop:`M${-w} -7Q${-w-1} -29 0 -29Q${w+1} -29 ${w} -7Q${w-5} -19 0 -19Q${5-w} -19 ${-w} -7Z`,
  bun:`M${-w-1} 2Q${-w-5} -31 0 -30Q${w+5} -31 ${w+1} 2Q${w-2} -16 ${t} -20Q${2-w} -16 ${-w-1} 2Z`,
  perm:`M${-w-3} 0Q${-w-6} -32 0 -31Q${w+6} -32 ${w+3} 0Q${w-4} -10 ${w-8} -17Q2 -8 -8 -18Q${2-w} -12 ${-w-3} 0Z`,
  long:`M${-w-1} 0Q${-w-4} -31 0 -30Q${w+4} -31 ${w+1} 0Q${w-4} -18 0 -21Q${4-w} -18 ${-w-1} 0Z`}[style];
 if(top)o+=`<path d="${top}" fill="${hair}"/>`;
 if(style==='bald')o+=`<path d="M${-w} -6Q${-w-5} 2 ${-w+1} 6Q${-w+2} -6 ${-w+8} -15Q${-w+1} -14 ${-w} -6ZM${w} -6Q${w+5} 2 ${w-1} 6Q${w-2} -6 ${w-8} -15Q${w-1} -14 ${w} -6Z" fill="${hair}"/>`+line('M-6 -24q4 -7 12 -6',1.6)+`<ellipse cx="-7" cy="-17" rx="6" ry="3" fill="#fff" opacity=".35"/>`;
 return o+'</g>'};
function t(){
 const r=rng(19),d='#08282a',red='#d8402c',G='#f2c464';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="340" cy="150" r="120" fill="#ffd9a0" opacity=".55" filter="url(#b30)"/><circle cx="340" cy="150" r="56" fill="#fff0cc"/>`;
 // mountains, far to near, with mist
 const mount=(pts,c)=>`<path d="${pts}V560H-10Z" fill="${c}"/>`;
 s+=mount('M-10 280Q40 270 70 180Q92 130 112 200Q140 260 180 250Q215 240 240 160Q256 120 276 190Q310 280 370 262Q430 180 460 210Q480 240 510 232','#7fb8a8');
 s+=`<ellipse cx="250" cy="290" rx="320" ry="26" fill="#fff0e0" opacity=".65" filter="url(#b10)"/>`;
 s+=mount('M-10 330Q30 250 60 258Q96 280 130 330Q190 350 250 344Q330 340 370 300Q420 220 450 250Q480 310 510 320','#3f8a80');
 s+=`<ellipse cx="200" cy="360" rx="300" ry="20" fill="#f4f0e0" opacity=".5" filter="url(#b10)"/>`;
 // river
 s+=`<path d="M-10 364H510V750H-10Z" fill="#1f5f5a"/><path d="M250 362C300 390 130 420 180 460C240 510 40 540 -10 610V750H430C500 600 300 530 320 470C340 420 270 390 270 362Z" fill="url(#river)"/>`;
 for(let i=0;i<46;i++){const y=370+r()*200;s+=`<rect x="${f(150+r()*170-(y-370)*.4)}" y="${f(y)}" width="${f(10+r()*24)}" height="2.5" rx="1" fill="#fff4d8" opacity="${f(.3+r()*.5)}"/>`}
 // boat
 s+=`<g transform="translate(206 450)"><path d="M-32 0H34L22 10H-22Z" fill="${d}"/><circle cx="4" cy="-22" r="6" fill="${d}"/><path d="M-4 0L4 -16L12 0Z" fill="${d}"/><path d="M-8 -24H16L4 -31Z" fill="${d}"/><path d="M12 -14L36 14" stroke="${d}" stroke-width="3"/></g>`;
 // drum tower
 const eave=(y,w,h)=>`<path d="M${402-w} ${y-h*.7}Q${402-w*.75} ${y+3} ${402-w*.5} ${y}H${402+w*.5}Q${402+w*.75} ${y+3} ${402+w} ${y-h*.7}Q${402+w*.55} ${y-h*.6} ${402+w*.34} ${y-h*1.5}H${402-w*.34}Q${402-w*.55} ${y-h*.6} ${402-w} ${y-h*.7}Z" fill="${d}"/><path d="M${402-w*.5} ${y}H${402+w*.5}" stroke="#ffd9a0" stroke-width="3"/>`;
 s+=`<path d="M372 232H432L446 512H358Z" fill="#14403e"/>`;
 [[424,92],[390,81],[357,71],[326,62],[296,53],[267,45],[239,38]].forEach(([y,w])=>{s+=`<rect x="${402-w*.44}" y="${y-20}" width="${w*.88}" height="21" fill="#a8452c"/><path d="M${402-w*.44} ${y-12}H${402+w*.44}" stroke="#ffd27a" stroke-width="5" stroke-dasharray="4 7"/>`+eave(y,w,13)});
 // top pavilion and finial
 s+=`<rect x="388" y="194" width="28" height="30" fill="#a8452c"/><path d="M395 196v26M409 196v26" stroke="#ffd27a" stroke-width="5"/>`+eave(200,42,22)+`<path d="M402 168V116" stroke="${d}" stroke-width="5"/>`+[[154,8],[138,6],[124,4]].map(([y,q])=>`<circle cx="402" cy="${y}" r="${q}" fill="${d}"/>`).join('');
 // open posts at the foot
 s+=[352,380,418,446].map(x=>`<path d="M${x+4} 428L${x} 512" stroke="${d}" stroke-width="8"/>`).join('')+`<path d="M338 510H466" stroke="${d}" stroke-width="10"/><ellipse cx="399" cy="468" rx="17" ry="20" fill="#d8402c" stroke="#ffd27a" stroke-width="3"/>`;
 // near bank
 s+=`<path d="M300 510Q420 488 510 500V750H250Q260 600 300 510Z" fill="#0d3432"/><path d="M-10 540Q90 515 200 548Q240 600 330 640V750H-10Z" fill="#0a2c2c"/>`;
 // singer in folk dress on the near bank
 s+=`<g transform="translate(146 546)"><ellipse cy="-130" rx="80" ry="130" fill="#ffe0b0" opacity=".3" filter="url(#b30)"/>
 <path d="M-28 -84L-54 8H54L28 -84Z" fill="${red}"/><path d="M-46 -18H46M-40 -38H40" stroke="${G}" stroke-width="5"/><path d="M-12 -82L-18 6M12 -82L18 6" stroke="#8a1c14" stroke-width="3"/>
 <path d="M-26 -148Q0 -166 26 -148L24 -84H-24Z" fill="#1f3f8a"/><path d="M-24 -90H24V-78H-24Z" fill="${G}"/><path d="M-14 -154L0 -132L14 -154" stroke="${G}" stroke-width="5" fill="none"/>
 <path d="M-26 6q-10 0 -11 9h23v-9ZM26 6q10 0 11 9H14v-9Z" fill="${d}"/>`;
 s+=tap([[-22,-142,10],[-50,-112,8]],'#1f3f8a')+tap([[-50,-112,8],[-70,-142,6]],'#1f3f8a')+`<path d="M-72 -144Q-132 -130 -104 -84Q-80 -46 -124 -18Q-62 -34 -78 -78Q-104 -116 -66 -136Z" fill="#f4b0a0"/>`+hand(-72,-149,.9,-20);
 s+=tap([[22,-142,10],[46,-118,8]],'#1f3f8a')+tap([[46,-118,8],[58,-156,6]],'#1f3f8a')+hand(59,-164,.9,15);
 s+=tap([[0,-172,6],[0,-154,7]],SD)+face(0,-188,1,{style:'long',turn:.35,mouth:'smile',brow:.3});
 s+=`<path d="M-23 -200Q-24 -228 0 -228Q24 -228 23 -200Q0 -216 -23 -200Z" fill="${red}"/><path d="M-22 -203Q0 -219 22 -203" stroke="${G}" stroke-width="5" fill="none"/>`+[-18,-9,0,9,18].map((x,i)=>`<circle cx="${x}" cy="${-225-(2-Math.abs(i-2))*5}" r="5" fill="#eef4f8"/>`).join('')+[-1,1].map(q=>`<path d="M${q*24} -198v36" stroke="#eef4f8" stroke-width="2"/><circle cx="${q*24}" cy="-160" r="4" fill="#eef4f8"/>`).join('')+`</g>`;
 // blossom branch and birds
 s+=`<path d="M-10 40Q60 70 150 62M60 62Q84 96 120 108" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<46;i++){const x=10+r()*160,y=40+r()*80;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(3+r()*5)}" fill="${r()<.6?'#ff8a80':'#ffd8d0'}"/>`}
 s+=[[220,110,1],[260,84,.75],[190,140,.6]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-22 -4Q-10 -14 0 0Q10 -14 22 -4Q10 -7 0 6Q-10 -7 -22 -4Z" fill="${d}"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17646a"/><stop offset=".22" stop-color="#e8906a"/><stop offset=".4" stop-color="#ffd9a0"/></linearGradient><linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0b0"/><stop offset="1" stop-color="#3f9a90"/></linearGradient>`;
 const title=[['耳畔中国',662,104]];
 return`<!doctype html><html><head><meta charset="utf8"><link rel="stylesheet" href="../node_modules/@fontsource/noto-serif-sc/700.css"><style>html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="b4" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#041a1b" stop-opacity="0"/><stop offset=".8" stop-color="#041a1b" stop-opacity=".9"/><stop offset="1" stop-color="#041a1b"/></linearGradient>
${defs}</defs>${s}<rect width="${W}" height="${H}" fill="url(#sh)"/>
${title.map(([w,y,z])=>`<text x="250" y="${y}" text-anchor="middle" font-family="Noto Serif SC" font-weight="700" font-size="${z}" fill="#ffedbd">${w}</text>`).join('')}
</svg></body></html>`}
export default t();
