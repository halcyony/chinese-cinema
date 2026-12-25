import {W,H,rng,f,frame} from '../lib.mjs';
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
 const r=rng(65),d='#1d120e',cream='#fff0cf',red='#c8392b',teal='#2f8f86';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="660" cy="250" r="260" fill="#fff4c0" opacity=".85" filter="url(#b70)"/>`;
 s+=[[520,110,300],[800,190,230],[420,230,200]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="15" fill="#fff6dc" opacity=".8" filter="url(#b10)"/>`).join('');
 // far roofs down the street
 for(let x=330;x<940;){const w=60+r()*60,h=90+r()*120;s+=`<rect x="${f(x)}" y="${f(470-h)}" width="${f(w)}" height="${f(h+60)}" fill="#d99a5c" opacity=".75"/><path d="M${f(x-8)} ${f(470-h)}L${f(x+8)} ${f(452-h)}H${f(x+w-8)}L${f(x+w+8)} ${f(470-h)}Z" fill="#b8693e" opacity=".8"/>`;for(let yy=488-h;yy<450;yy+=34)for(let xx=x+10;xx<x+w-14;xx+=24)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="11" height="16" fill="#8a4a34" opacity=".55"/>`;x+=w+4}
 // tenement, left
 const shutter=(x,y,c)=>`<rect x="${x-4}" y="${y-4}" width="60" height="84" fill="${cream}"/><rect x="${x}" y="${y}" width="52" height="76" fill="#163c3a"/><path d="M${x} ${y}h16v76h-16zM${x+36} ${y}h16v76h-16z" fill="${c}"/>`+[12,24,36,48,60].map(k=>`<path d="M${x+2} ${y+k}h12M${x+38} ${y+k}h12" stroke="#0e2a28" stroke-width="2"/>`).join('')+`<path d="M${x-10} ${y+80}h72v8h-72z" fill="#1d5a54"/>`;
 s+=`<path d="M-20 40H392V600H-20Z" fill="#3f9a8c"/><rect x="-20" y="30" width="424" height="18" fill="${cream}"/>`;
 for(const y of[92,238,384]){for(const x of[30,126,222,318])s+=shutter(x,y,r()<.5?'#c8623a':'#e0a23c');s+=`<rect x="-20" y="${y+108}" width="418" height="10" fill="#d9ecd9" opacity=".8"/>`}
 s+=`<path d="M378 48V596" stroke="#1d5a54" stroke-width="12"/>`;
 // neighbours looking out
 s+=`<g fill="${d}"><path d="M128 162Q130 128 152 128Q174 128 176 162Z"/><circle cx="152" cy="116" r="15"/><circle cx="164" cy="104" r="9"/><path d="M168 146L192 122" stroke="${d}" stroke-width="7" stroke-linecap="round"/></g><ellipse cx="200" cy="112" rx="17" ry="20" transform="rotate(35 200 112)" fill="#f4d27a" stroke="#8a4a1c" stroke-width="3"/><rect x="116" y="162" width="72" height="8" fill="#1d5a54"/>`;
 s+=`<g fill="${d}"><path d="M224 308Q226 278 248 278Q270 278 272 308Z"/><circle cx="248" cy="266" r="14"/></g><rect x="212" y="308" width="72" height="8" fill="#1d5a54"/>`;
 // tea house, right
 s+=`<rect x="1062" y="120" width="240" height="480" fill="#a83426"/><path d="M1030 132Q1046 122 1066 96H1300V136H1030Z" fill="#3d2420"/>`;
 for(let x=1076;x<1300;x+=22)s+=`<path d="M${x} 100l-10 32" stroke="#6a3a2c" stroke-width="5"/>`;
 for(let i=0;i<2;i++){const x=1092+i*100;s+=`<rect x="${x}" y="170" width="78" height="100" rx="3" fill="#ffd27a"/><path d="M${x+39} 170v100M${x} 204h78" stroke="#7a2418" stroke-width="5"/>`}
 // two tea drinkers leaning out to laugh
 s+=`<g fill="${d}"><circle cx="1122" cy="232" r="14"/><path d="M1096 290Q1098 248 1122 248Q1148 250 1150 290Z"/><circle cx="1216" cy="226" r="15"/><path d="M1188 290Q1190 242 1216 242Q1244 244 1246 290Z"/></g>`;
 s+=`<rect x="1048" y="288" width="260" height="14" fill="${cream}"/><rect x="1048" y="326" width="260" height="8" fill="#5a1a12"/>`;for(let x=1056;x<1300;x+=24)s+=`<rect x="${x}" y="300" width="8" height="28" fill="#5a1a12"/>`;
 s+=`<rect x="1062" y="346" width="240" height="54" fill="#2a100c" stroke="#f2c464" stroke-width="4"/><text x="1170" y="387" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="900" font-size="38" fill="#ffe2a0" letter-spacing="18">茶楼</text>`;
 s+=`<path d="M1096 600V450Q1150 420 1204 450V600Z" fill="#2a100c"/><path d="M1110 600V456Q1150 436 1190 456V600Z" fill="#ffc466"/><path d="M1150 446V600" stroke="#7a2418" stroke-width="4"/>`;
 // laundry on poles from the windows
 const cloth=(x,y,i,q,a)=>{const c=[red,cream,'#e8a23a','#3b6ea8'][i%4];return`<g transform="translate(${x} ${y}) rotate(${a}) scale(${q})">`+(i%3==1?`<path d="M-24 0H24L30 74H10L2 24L-6 74H-28Z" fill="${c}"/>`:i%3==2?`<path d="M-20 0Q-12 10 0 10Q12 10 20 0L26 8V66Q0 72 -26 66V8Z" fill="${c}"/>`:`<path d="M-22 0Q0 12 22 0L48 18L36 34L24 26V68H-24V26L-36 34L-48 18Z" fill="${c}"/>`)+`</g>`};
 s+=`<path d="M320 176L640 128M360 322L604 300" stroke="#5a3418" stroke-width="7" stroke-linecap="round"/>`+cloth(424,160,0,.9,-8)+cloth(502,149,1,.85,-4)+cloth(578,137,2,.95,-10)+cloth(452,314,3,.8,-3)+cloth(548,305,1,.75,6);
 // street
 s+=`<rect y="596" width="${W}" height="124" fill="url(#road)"/><rect y="594" width="${W}" height="7" fill="#ffe2a8" opacity=".8"/>`;
 for(let i=0;i<60;i++)s+=`<ellipse cx="${f(r()*W)}" cy="${f(612+r()*90)}" rx="${f(16+r()*26)}" ry="${f(4+r()*3)}" fill="${r()<.5?'#8a5a3a':'#d8a06a'}" opacity=".35"/>`;
 s+=`<ellipse cx="760" cy="606" rx="90" ry="10" fill="#3a1a0a" opacity=".5" filter="url(#b4)"/><ellipse cx="1010" cy="606" rx="110" ry="11" fill="#3a1a0a" opacity=".5" filter="url(#b4)"/>`;
 // thin man in front: singlet and shorts, striding left, looks back
 const shoe=(x,y,dir)=>`<path d="M${x-9*dir} ${y-8}Q${x+2*dir} ${y-12} ${x+10*dir} ${y-6}Q${x+24*dir} ${y-3} ${x+22*dir} ${y+5}H${x-10*dir}Z" fill="${d}"/><path d="M${x-10*dir} ${y+5}H${x+22*dir}" stroke="#f4e6c8" stroke-width="3"/>`;
 s+=bare([[768,492,12],[800,540,9],[826,588,6]])+shoe(828,598,-1);
 s+=bare([[750,492,12],[718,542,9],[712,590,6]])+shoe(712,598,-1);
 s+=tap([[752,478,18],[726,530,13]],'#33507a')+tap([[766,478,18],[790,526,13]],'#33507a')+tap([[752,478,20],[768,478,20]],'#33507a');
 s+=tap([[752,378,8],[756,362,8]],SD);
 s+=tap([[772,392,10],[802,446,7.5]],SD)+tap([[802,446,7.5],[838,462,5.5]],SD)+hand(846,463,1.1,100);
 s+=`<path d="M738 376Q754 368 772 376L782 396Q776 440 778 478H738Q742 436 732 396Z" fill="${cream}" stroke="#c8a878" stroke-width="1.5"/><path d="M744 374Q755 396 766 374Z" fill="${SK}"/><path d="M740 468h38v12h-38z" fill="#6a3a20"/>`;
 s+=face(761,339,1.28,{style:'part',turn:.55,mouth:'open',brow:1,tilt:6});
 // round man at the back: tang jacket, knees bent, head stuck through the ladder
 s+=tap([[992,548,17],[958,566,13]],'#4a4652')+tap([[958,566,13],[956,590,9]],'#4a4652')+shoe(954,598,-1)+tap([[1030,548,17],[1064,566,13]],'#4a4652')+tap([[1064,566,13],[1062,590,9]],'#4a4652')+shoe(1064,598,1);
 s+=`<path d="M986 468Q1012 458 1036 470Q1070 500 1064 554Q1012 576 954 554Q950 496 986 468Z" fill="${teal}" stroke="#17504a" stroke-width="2"/><path d="M1010 470V564" stroke="#17504a" stroke-width="3"/>`+[492,514,536].map(y=>`<path d="M996 ${y}h28" stroke="#f2c464" stroke-width="4" stroke-linecap="round"/><circle cx="1010" cy="${y}" r="4" fill="#f2c464"/>`).join('');
 s+=tap([[1000,450,13],[1002,470,14]],SD);
 // the ladder, swinging across both shoulders
 const A=[566,372],B=[1096,462],ux=B[0]-A[0],uy=B[1]-A[1],L=Math.hypot(ux,uy),nx=-uy/L*24,ny=ux/L*24;
 for(let i=0;i<12;i++){const u=.05+i*.082,x=A[0]+ux*u,y=A[1]+uy*u;s+=`<path d="M${f(x+nx)} ${f(y+ny)}L${f(x-nx)} ${f(y-ny)}" stroke="#8a4a1c" stroke-width="11"/>`}
 for(const k of[1,-1])s+=`<path d="M${A[0]+nx*k} ${A[1]+ny*k}L${B[0]+nx*k} ${B[1]+ny*k}" stroke="#b86a26" stroke-width="15" stroke-linecap="round"/><path d="M${A[0]+nx*k} ${A[1]+ny*k-4}L${B[0]+nx*k} ${B[1]+ny*k-4}" stroke="#f2b45a" stroke-width="3" stroke-linecap="round"/>`;
 s+=face(1001,425,1.55,{style:'bald',fat:4,mouth:'o',brow:1,tash:HR,tilt:-7});
 // near rail passes under his chin
 s+=`<path d="M968 ${f(A[1]+ny+(968-A[0]-nx)*uy/ux)}L1034 ${f(A[1]+ny+(1034-A[0]-nx)*uy/ux)}" stroke="#b86a26" stroke-width="15" stroke-linecap="round"/>`;
 // arms holding it
 s+=bare([[744,390,11],[716,444,8],[714,404,6]])+hand(714,398,1.2,-10);
 s+=tap([[1036,484,16],[1072,506,11]],teal)+tap([[1072,506,11],[1058,468,8]],teal)+hand(1055,457,1.25,-15);
 s+=tap([[984,484,16],[944,504,11]],teal)+tap([[944,504,11],[946,464,8]],teal)+hand(946,452,1.25,15);
 // cat, arched on the ladder
 s+=`<g transform="translate(866 392) rotate(10) scale(1.25)"><path d="M-34 0Q-40 -44 -4 -46Q26 -46 30 -22L34 0H26L18 -18Q0 -26 -18 -16L-24 0Z" fill="${d}"/><path d="M-32 -24Q-62 -30 -54 -70Q-52 -82 -42 -78" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="-34" r="18" fill="${d}"/><path d="M18 -42L20 -64L32 -50ZM36 -50L52 -62L50 -40Z" fill="${d}"/><circle cx="29" cy="-36" r="4" fill="#ffe14d"/><circle cx="43" cy="-36" r="4" fill="#ffe14d"/></g>`;
 // flying hat
 s+=`<g transform="translate(1012 306) rotate(24)"><path d="M-30 0Q-30 -40 0 -40Q30 -40 30 0Z" fill="#f4d27a" stroke="${d}" stroke-width="3"/><ellipse rx="52" ry="11" fill="#f4d27a" stroke="${d}" stroke-width="3"/><path d="M-30 -12h60v9h-60z" fill="${red}"/></g><path d="M986 370q6 -18 22 -28M1040 374q4 -22 -6 -36M960 350q10 -10 24 -14" stroke="${d}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
 // tipping paint pail and splash
 s+=`<g transform="translate(604 342) rotate(-52)"><path d="M-24 -26H24L18 24H-18Z" fill="#5b7f95"/><ellipse cy="-26" rx="24" ry="8" fill="${red}"/><path d="M-22 -24Q0 -62 22 -24" fill="none" stroke="${d}" stroke-width="4"/></g><path d="M572 334Q530 320 520 362Q516 384 530 388Q540 384 536 368Q540 350 566 356Z" fill="${red}"/>`;
 for(const[x,y,q]of[[512,412,9],[540,430,6],[500,372,5],[548,398,4]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${red}"/>`;
 // knocked-over fruit
 s+=`<g transform="translate(1214 588) rotate(-68)"><path d="M-30 -24H30L22 26H-22Z" fill="#b8792e" stroke="${d}" stroke-width="3"/><path d="M-26 -8H26M-24 8H24" stroke="${d}" stroke-width="3"/></g>`+[[1166,596],[1140,592],[1112,600],[880,600],[1186,566],[1150,554]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#f59a1f" stroke="${d}" stroke-width="2.5"/><path d="M${x} ${y-12}q6 -8 12 -4" stroke="#2f7a3a" stroke-width="4" fill="none"/>`).join('');
 // sweat drops and motion lines
 s+=[[800,300,30],[814,330,70],[944,378,-50],[928,404,-80]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 -14Q9 2 0 7Q-9 2 0 -14Z" fill="#eafaff" stroke="${d}" stroke-width="1.5"/>`).join('');
 s+=`<path d="M1112 446q22 16 22 44M1130 432q30 24 30 62M856 586q22 10 46 4M880 566q18 6 34 0" stroke="#fff8e0" stroke-width="6" stroke-linecap="round" fill="none"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a3c"/><stop offset=".35" stop-color="#ffc766"/><stop offset=".7" stop-color="#ffe9b0"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a50"/><stop offset="1" stop-color="#2a140a"/></linearGradient>`;
 return frame('shaw-comedy',s,{zh:'邵氏喜剧',en:'SHAW COMEDY',seal:'爆笑',shade:'#1a0c06'},defs)}
export default t();
