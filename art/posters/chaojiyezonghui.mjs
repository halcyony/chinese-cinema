import {rng,f} from '../lib.mjs';
const W=500,H=750;
// people: natural skin, real hair, small friendly features; k=1 is a head 40 wide
const SK='#f0bd93',SD='#d69a70',HR='#221714',INK='#3a2018';
const tap=(p,c)=>p.slice(1).map((b,i)=>{const a=p[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,t=Math.atan2(dy,dx),o=Math.acos(Math.max(-1,Math.min(1,(a[2]-b[2])/d)));const P=(q,an)=>f(q[0]+Math.cos(an)*q[2])+' '+f(q[1]+Math.sin(an)*q[2]);return`<path fill="${c}" d="M${P(a,t+o)}L${P(b,t+o)}L${P(b,t-o)}L${P(a,t-o)}Z"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/><circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${c}"/>`}).join('');
// a bare arm with a thin darker edge, so it shows against a light background
const bare=p=>tap(p.map(([x,y,r])=>[x,y,r+1.3]),'#a8674a')+tap(p,SK);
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
 const r=rng(5),d='#170722',G='#ffd36b';
 const spark=(x,y,k,c='#fff3c8')=>`<path transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" d="M0 -14L2.5 -2.5L14 0L2.5 2.5L0 14L-2.5 2.5L-14 0L-2.5 -2.5Z" fill="${c}"/>`;
 let s=`<rect width="${W}" height="${H}" fill="#2a0a3c"/>`;
 // gold curtain
 for(let x=0;x<W;x+=50)s+=`<rect x="${x}" width="51" height="490" fill="url(#gold)"/>`;
 s+=`<ellipse cx="250" cy="300" rx="200" ry="220" fill="#fff0b0" opacity=".4" filter="url(#b30)"/>`;
 // neon arch
 for(const[R,c]of[[226,'#ff3fa4'],[206,'#35e6e0']]){const p=`M${250-R} 480V${250}A${R} ${R} 0 0 1 ${250+R} 250V480`;s+=`<path d="${p}" fill="none" stroke="${c}" stroke-width="16" opacity=".7" filter="url(#b10)"/><path d="${p}" fill="none" stroke="${c}" stroke-width="8"/><path d="${p}" fill="none" stroke="#fff" stroke-width="2.5"/>`}
 // neon star and notes on top
 const note=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}" stroke="#fff" stroke-width="1.5"><ellipse cx="-8" cy="18" rx="10" ry="7.5"/><ellipse cx="22" cy="10" rx="10" ry="7.5"/><path d="M-2 18V-22L32 -30V10H27V-17L3 -11V18Z"/></g>`;
 s+=`<circle cx="250" cy="84" r="44" fill="#ff3fa4" opacity=".6" filter="url(#b30)"/>`+spark(250,84,2.9,'#fff6d0')+note(152,128,1.1,'#ff3fa4')+note(342,128,1.1,'#21c8c4');
 // spot beams
 for(const[x,tx]of[[60,240],[440,260]])s+=`<path d="M${x-8} 0H${x+8}L${tx+90} 520H${tx-90}Z" fill="#fff6d0" opacity=".18" filter="url(#b4)"/>`;
 // stage
 s+=`<rect y="478" width="${W}" height="272" fill="#3a0f4a"/><ellipse cx="250" cy="492" rx="180" ry="24" fill="#ffd9f0" opacity=".7" filter="url(#b10)"/><rect y="520" width="${W}" height="10" fill="${G}"/>`;
 for(let x=16;x<W;x+=36)s+=`<circle cx="${x}" cy="543" r="12" fill="#ffc860" opacity=".35"/><circle cx="${x}" cy="543" r="5" fill="#fff2c4"/>`;
 // singer in sequins
 s+=`<g transform="translate(250 498)"><path d="M-17 -196Q0 -206 17 -196L32 -180Q34 -164 24 -148L20 -126Q38 -104 30 -80L22 -54Q28 -22 58 4Q20 12 -8 2Q-40 10 -60 2Q-28 -20 -24 -56L-32 -82Q-38 -106 -19 -126L-22 -148Q-34 -164 -30 -180Z" fill="url(#seq)" stroke="#fff" stroke-width="2.5"/>`;
 for(let i=0;i<90;i++){const y=-190+r()*188,w=y>-50?22:25;s+=`<circle cx="${f((r()-.5)*2*w)}" cy="${f(y)}" r="${f(1+r()*1.8)}" fill="#fff" opacity="${f(.5+r()*.5)}"/>`}
 s+=spark(-10,-160,.7,'#fff')+spark(16,-74,.6,'#fff')+spark(-14,-30,.55,'#fff');
 s+=`<path d="M-24 -186Q0 -200 24 -186L22 -172Q0 -162 -22 -172Z" fill="${SK}"/>`+bare([[0,-214,7],[0,-192,9]]);
 s+=face(0,-231,1.08,{style:'perm',mouth:'lip'})+`<circle cx="21" cy="-252" r="6" fill="${G}"/><circle cx="-21" cy="-222" r="3" fill="#fff6d6"/><circle cx="21" cy="-222" r="3" fill="#fff6d6"/>`;
 s+=bare([[-25,-182,9],[-54,-150,6.5],[-72,-192,5]])+hand(-73,-200,.95,-25);
 s+=bare([[25,-182,9],[46,-148,6.5],[18,-170,5]])+`<path d="M18 -168l-9 -24" stroke="#4a3a5a" stroke-width="7" stroke-linecap="round"/><circle cx="7" cy="-198" r="9" fill="#f4eefc" stroke="#6a4a7a" stroke-width="2"/>`+hand(16,-170,.9,-30)+`</g>`;
 // two comedians in suits
 const suit=(c,e,w,hy)=>`<path d="M${-w} ${-hy}Q${-w-6} ${-hy-62} -12 ${-hy-76}H12Q${w+6} ${-hy-62} ${w} ${-hy}Z" fill="${c}" stroke="${e}" stroke-width="2"/><path d="M-12 ${-hy-76}L0 ${-hy-42}L12 ${-hy-76}Z" fill="#fff6e8"/><path d="M0 ${-hy-68}l-11 -7v14ZM0 ${-hy-68}l11 -7v14Z" fill="#d8285a"/><circle cy="${-hy-30}" r="3" fill="#ffd36b"/><circle cy="${-hy-16}" r="3" fill="#ffd36b"/>`;
 const shoes=(a,b)=>`<path d="M${a+8} -8Q${a-18} -10 ${a-18} 3H${a+8}ZM${b-8} -8Q${b+18} -10 ${b+18} 3H${b-8}Z" fill="${d}"/>`;
 // tall thin one, holding a folding fan
 s+=`<g transform="translate(88 508)">`+tap([[-10,-72,10],[-14,-38,8],[-17,-6,6]],'#1d3a52')+tap([[10,-72,10],[15,-38,8],[18,-6,6]],'#1d3a52')+shoes(-17,18)+suit('#1d8f8c','#0e5a58',19,70)+tap([[0,-166,6],[0,-146,7]],SD)+tap([[-18,-134,9],[-36,-100,7]],'#1d8f8c')+tap([[-36,-100,7],[-40,-134,5]],'#1d8f8c')+hand(-40,-142,.85,-10)+tap([[18,-134,9],[42,-126,7]],'#1d8f8c')+tap([[42,-126,7],[50,-166,5]],'#1d8f8c')+face(0,-183,1,{style:'part',turn:.45,mouth:'open',brow:.6})+`<g transform="translate(50 -180) rotate(18)"><path d="M0 0L-33 -28A43 43 0 0 1 33 -28Z" fill="#fff3dc" stroke="#d8392c" stroke-width="3"/><path d="M0 0L-20 -37M0 0V-42M0 0L20 -37" stroke="#d8392c" stroke-width="2.5"/></g>`+hand(50,-176,.85,10)+`</g>`;
 // short round one, grey hair, hands open in surprise
 s+=`<g transform="translate(410 508)">`+tap([[-14,-48,12],[-18,-6,8]],'#2a2440')+tap([[14,-48,12],[18,-6,8]],'#2a2440')+shoes(-18,18)+suit('#3458b8','#1c3478',34,44)+tap([[0,-130,9],[0,-116,11]],SD)+tap([[-28,-104,11],[-52,-82,8]],'#3458b8')+tap([[-52,-82,8],[-58,-116,6]],'#3458b8')+hand(-59,-124,.95,-20)+tap([[28,-104,11],[52,-82,8]],'#3458b8')+tap([[52,-82,8],[56,-116,6]],'#3458b8')+hand(57,-124,.95,20)+face(0,-148,1.15,{style:'bald',hair:'#8a8490',fat:4,turn:-.45,brow:.8,mouth:'smile',glasses:true})+`</g>`;
 for(let i=0;i<34;i++){const x=20+r()*460,y=20+r()*470,k=.25+r()*.55;if(![[88,325],[250,267],[410,360]].some(([a,b])=>Math.hypot(x-a,y-b)<62))s+=spark(x,y,k)}
 const defs=`<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a3404"/><stop offset=".5" stop-color="#f2b83a"/><stop offset="1" stop-color="#6a3404"/></linearGradient><linearGradient id="seq" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7ac0"/><stop offset="1" stop-color="#b01878"/></linearGradient>`;
 const title=[['超级夜总会',660,86]];
 return`<!doctype html><html><head><meta charset="utf8"><link rel="stylesheet" href="../node_modules/@fontsource/noto-serif-sc/700.css"><style>html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="b4" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#16051f" stop-opacity="0"/><stop offset=".8" stop-color="#16051f" stop-opacity=".9"/><stop offset="1" stop-color="#16051f"/></linearGradient>
${defs}</defs>${s}<rect width="${W}" height="${H}" fill="url(#sh)"/>
${title.map(([w,y,z])=>`<text x="250" y="${y}" text-anchor="middle" font-family="Noto Serif SC" font-weight="700" font-size="${z}" fill="#ffedbd">${w}</text>`).join('')}
</svg></body></html>`}
export default t();
