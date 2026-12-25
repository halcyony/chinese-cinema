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
 const r=rng(4),d='#10081e',G='#ffd36b';
 const spark=(x,y,k,c='#fff3c8')=>`<path transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" d="M0 -14L2.5 -2.5L14 0L2.5 2.5L0 14L-2.5 2.5L-14 0L-2.5 -2.5Z" fill="${c}"/>`;
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="250" cy="260" r="180" fill="#6a8cff" opacity=".45" filter="url(#b30)"/>`;
 const star=(x,y,R,q=1)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,k=i%2?R*.45:R;return f(x+Math.cos(a)*k)+' '+f(y+Math.sin(a)*k*q)}).join('L')+'Z';
 // big star frame behind the singer
 for(const[R,w]of[[232,10],[182,6]]){const p=star(250,262,R);s+=`<path d="${p}" fill="none" stroke="${G}" stroke-width="${w*2}" opacity=".5" filter="url(#b10)"/><path d="${p}" fill="none" stroke="${G}" stroke-width="${w}" stroke-linejoin="round"/>`}
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,b=a+Math.PI/5,A=i%2?104.4:232,B=i%2?232:104.4;for(let u=0;u<1;u+=.17){const x=(250+Math.cos(a)*A)*(1-u)+(250+Math.cos(b)*B)*u,y=(262+Math.sin(a)*A)*(1-u)+(262+Math.sin(b)*B)*u;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#fff8dc"/>`}}
 // beams
 for(const[x,tx,c]of[[0,210,'#ff8ad0'],[110,290,'#8ae8ff'],[390,210,'#8ae8ff'],[500,290,'#ff8ad0']])s+=`<path d="M${x-7} 0H${x+7}L${tx+62} 500H${tx-62}Z" fill="${c}" opacity=".17" filter="url(#b4)"/>`;
 s+=`<g transform="translate(0 -34)">`;
 // star-shaped stage, seen at an angle
 s+=`<path d="${star(250,524,240,.34)}" fill="#8a6010" transform="translate(0 20)"/><path d="${star(250,524,240,.34)}" fill="url(#top)" stroke="#fff3c8" stroke-width="3"/><path d="${star(250,524,150,.34)}" fill="none" stroke="#fff8dc" stroke-width="4"/><ellipse cx="250" cy="520" rx="80" ry="20" fill="#fff" opacity=".8" filter="url(#b10)"/>`;
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?108:240;s+=`<circle cx="${f(250+Math.cos(a)*k)}" cy="${f(524+Math.sin(a)*k*.34)}" r="11" fill="#fff0b0" opacity=".4"/><circle cx="${f(250+Math.cos(a)*k)}" cy="${f(524+Math.sin(a)*k*.34)}" r="5" fill="#fff"/>`}
 // singer: white suit, legs apart on the stage, one arm raised, microphone in hand
 s+=`<g transform="translate(246 522)">`+tap([[-13,-90,13],[-24,-48,10],[-33,-8,7]],'#2a2a52')+tap([[11,-90,13],[22,-48,10],[31,-8,7]],'#2a2a52')+`<path d="M-24 -10Q-52 -10 -52 3H-24ZM22 -10Q50 -10 50 3H22Z" fill="${d}"/>`;
 s+=`<path d="M-34 -182Q-18 -196 -9 -196H9Q18 -196 34 -182L25 -126L30 -78L6 -86H-6L-30 -78L-25 -126Z" fill="#f4f0ff" stroke="#b8b0d8" stroke-width="1.5"/><path d="M-11 -196L0 -138L11 -196Z" fill="#3a2a90"/><path d="M-13 -194L-2 -134M13 -194L2 -134" stroke="${G}" stroke-width="5"/>`;
 s+=tap([[0,-214,8],[0,-194,9]],SD);
 s+=tap([[-27,-178,12],[-62,-200,9]],'#f4f0ff')+tap([[-62,-200,9],[-84,-250,7]],'#f4f0ff')+hand(-88,-262,1.15,-20);
 s+=face(0,-233,1.15,{style:'part',turn:.3,mouth:'open',brow:.5,tilt:-4});
 s+=tap([[27,-178,12],[50,-138,9]],'#f4f0ff')+tap([[50,-138,9],[30,-176,7]],'#f4f0ff')+`<path d="M30 -174L18 -200" stroke="${d}" stroke-width="8" stroke-linecap="round"/><circle cx="16" cy="-206" r="10" fill="#e8e4f8" stroke="${d}" stroke-width="3"/>`+hand(28,-180,1,-30)+`</g>`;
 s+=`</g>`;
 // audience and light sticks at the edges
 for(const[i,x]of[14,62,438,486].entries()){const y=566+r()*14,c=['#ffe14d','#ff7ab0','#6ff0e0'][i%3],a=r()*24-12;s+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M14 -18V-62" stroke="${c}" stroke-width="18" opacity=".45" filter="url(#b4)"/><path d="M14 -18V-62" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cy="0" r="17" fill="#160a2a"/><path d="M-30 60Q-30 16 0 16Q30 16 30 60Z" fill="#160a2a"/></g>`}
 for(let i=0;i<40;i++)s+=spark(12+r()*476,12+r()*480,.25+r()*.6);
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0a30"/><stop offset=".45" stop-color="#3a2a90"/><stop offset=".75" stop-color="#5a1a6a"/></linearGradient><linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#d89a1c"/></linearGradient>`;
 const title=[['中国之星',668,104]];
 return`<!doctype html><html><head><meta charset="utf8"><link rel="stylesheet" href="../node_modules/@fontsource/noto-serif-sc/700.css"><style>html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="b4" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#0c0620" stop-opacity="0"/><stop offset=".8" stop-color="#0c0620" stop-opacity=".9"/><stop offset="1" stop-color="#0c0620"/></linearGradient>
${defs}</defs>${s}<rect width="${W}" height="${H}" fill="url(#sh)"/>
${title.map(([w,y,z])=>`<text x="250" y="${y}" text-anchor="middle" font-family="Noto Serif SC" font-weight="700" font-size="${z}" fill="#ffedbd">${w}</text>`).join('')}
</svg></body></html>`}
export default t();
