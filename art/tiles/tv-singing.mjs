import {W,H,rng,f,frame,limb} from '../lib.mjs';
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
 const r=rng(88),k='#24060e',G='#ffd36b';
 const cx=910,cy=430;
 let s=`<rect width="${W}" height="${H}" fill="url(#back)"/><circle cx="${cx}" cy="${cy-90}" r="330" fill="#ffb347" opacity=".55" filter="url(#b70)"/>`;
 // sunburst shell behind the singer
 for(let i=0;i<13;i++){const a=Math.PI+i/13*Math.PI,b=a+Math.PI/13*.55;s+=`<path d="M${cx} ${cy}L${f(cx+Math.cos(a)*360)} ${f(cy+Math.sin(a)*360)}L${f(cx+Math.cos(b)*360)} ${f(cy+Math.sin(b)*360)}Z" fill="#ffcf6a" opacity=".22"/>`}
 for(const[R,c,w]of[[350,'#e8a33a',16],[268,'#f6c35c',9],[190,'#ffdc8a',7]]){s+=`<path d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="${c}" stroke-width="${w}"/>`;const n=Math.round(R/11);for(let i=0;i<=n;i++){const a=Math.PI+i/n*Math.PI,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="12" fill="#ffd98a" opacity=".35"/><circle cx="${f(x)}" cy="${f(y)}" r="${R>300?5.5:3.6}" fill="#fff6d6"/>`}}
 // beams and lamps
 s+=`<rect y="34" width="${W}" height="12" fill="#1c040a"/>`;
 for(const[x,tx,c]of[[300,620,'#ffd98a'],[520,860,'#ffb0a0'],[760,930,'#ffe9b0'],[1070,890,'#ffe9b0'],[1250,1010,'#ffb0a0']]){s+=`<path d="M${x-12} 62L${x+12} 62L${tx+95} 560L${tx-95} 560Z" fill="${c}" opacity=".13" filter="url(#b4)"/>`;const an=Math.atan2(500,tx-x)*180/Math.PI-90;s+=`<g transform="translate(${x} 50) rotate(${f(an)})"><path d="M-12 -6H12L20 28H-20Z" fill="#1c040a"/><ellipse cy="29" rx="19" ry="7" fill="#fff4cc"/><ellipse cy="32" rx="34" ry="18" fill="${c}" opacity=".6" filter="url(#b10)"/></g>`}
 // curtains
 const curtain=(x0,x1,dir)=>{let o=`<g>`;const n=4,w=(x1-x0)/n;for(let i=0;i<n;i++){const x=x0+i*w;o+=`<path d="M${x} 0H${x+w+2}Q${x+w-dir*14} 330 ${x+w+2-dir*(dir>0?i:n-1-i)*9} 640H${x-dir*(dir>0?i:n-1-i)*9}Q${x-dir*14} 330 ${x} 0Z" fill="url(#fold)"/>`}return o+`</g>`};
 s+=curtain(-20,230,-1)+curtain(1190,1310,1);
 let v='M-20 -20H1300V40';for(let x=1300;x>0;x-=110)v+=`Q${x-55} 96 ${x-110} 40`;s+=`<path d="${v}Z" fill="#8e1222"/><path d="${v.slice(v.indexOf('V40')).replace('V40','M1300 40')}" fill="none" stroke="${G}" stroke-width="5"/>`;
 // band on a riser
 s+=`<path d="M360 452H720V560H360Z" fill="#4a0a16"/><rect x="360" y="446" width="360" height="9" fill="${G}"/>`;
 const stand=x=>`<path d="M${x-34} 398h68l-7 48h-54Z" fill="#b5222c"/><rect x="${x-37}" y="394" width="74" height="7" fill="${G}"/><path d="M${x} 410l5 11 11 2 -8 8 2 12 -10 -6 -10 6 2 -12 -8 -8 11 -2Z" fill="${G}"/>`;
 const head=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="${k}"/><path d="M${x-20} 420L${x-17} ${y+24}Q${x} ${y+9} ${x+17} ${y+24}L${x+20} 420Z" fill="${k}"/>`;
 // drummer
 s+=head(440,336)+limb('M422 366L398 352L386 326',8,k)+limb('M458 366L482 352L500 328',8,k)+`<path d="M386 326L372 306M500 328L514 308" stroke="#fff0d0" stroke-width="4" stroke-linecap="round"/><ellipse cx="392" cy="366" rx="34" ry="7" fill="${G}"/><path d="M392 366v30" stroke="${G}" stroke-width="3"/><rect x="408" y="376" width="64" height="30" rx="4" fill="#fff0d0"/><path d="M408 376l11 30 11 -30 11 30 11 -30 10 30 10 -30" stroke="#b5222c" stroke-width="3" fill="none"/><rect x="406" y="372" width="68" height="7" fill="${G}"/>`+stand(440);
 // erhu player, neck and bow large enough to read
 s+=head(545,332)+`<path d="M574 262V396" stroke="${G}" stroke-width="7" stroke-linecap="round"/><path d="M574 262q2 -14 18 -10" stroke="${G}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M574 276h-14M574 290h-14" stroke="${G}" stroke-width="5"/><ellipse cx="572" cy="388" rx="20" ry="15" fill="${G}"/><circle cx="572" cy="388" r="8" fill="#7a3a10"/>`+limb('M556 362L582 340L574 316',8,k)+limb('M532 364L514 390L534 380',8,k)+`<path d="M526 381L614 372" stroke="#fff6dc" stroke-width="4" stroke-linecap="round"/>`+stand(545);
 // trumpet
 s+=head(645,340)+`<path d="M656 344L712 332V316Q724 322 726 336Q726 352 712 358V344L656 352Z" fill="${G}"/>`+limb('M634 374L668 366L684 346',9,k)+stand(645);
 // stage
 s+=`<rect y="540" width="${W}" height="180" fill="url(#floor)"/><ellipse cx="${cx}" cy="562" rx="250" ry="38" fill="#ffe2a0" opacity=".8" filter="url(#b10)"/>`;
 s+=`<path d="M640 556H1180L1204 588H616Z" fill="#a81c2c"/><path d="M640 556H1180" stroke="${G}" stroke-width="4"/><rect x="616" y="588" width="588" height="22" fill="#5c0c18"/>`;
 for(let x=636;x<1200;x+=33)s+=`<circle cx="${x}" cy="599" r="11" fill="#ffc860" opacity=".35"/><circle cx="${x}" cy="599" r="4.5" fill="#fff2c4"/>`;
 const seg=(a,b,p,q)=>{const t=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,c=Math.cos(t),d=Math.sin(t);return`<path fill="${k}" d="M${f(a[0]+c*p)} ${f(a[1]+d*p)}L${f(b[0]+c*q)} ${f(b[1]+d*q)}L${f(b[0]-c*q)} ${f(b[1]-d*q)}L${f(a[0]-c*p)} ${f(a[1]-d*p)}Z"/><circle cx="${a[0]}" cy="${a[1]}" r="${p}" fill="${k}"/><circle cx="${b[0]}" cy="${b[1]}" r="${q}" fill="${k}"/>`};
 const arm=(a,b,c)=>seg(a,b,9,6)+seg(b,c,6,4);
 // flower baskets
 const basket=(x,y,q)=>{let o=`<g transform="translate(${x} ${y}) scale(${q})"><path d="M-30 0L-8 -62M30 0L8 -62M0 0V-62" stroke="${G}" stroke-width="5"/><path d="M-40 -96Q0 -196 40 -96" stroke="${G}" stroke-width="5" fill="none"/>`;for(let i=0;i<34;i++){const a=r()*6.283,d=Math.sqrt(r()),X=Math.cos(a)*d*52,Y=-106+Math.sin(a)*d*30;o+=i%3==0?`<ellipse cx="${f(X)}" cy="${f(Y)}" rx="14" ry="6" transform="rotate(${f(r()*180)} ${f(X)} ${f(Y)})" fill="#2f7a4a"/>`:`<circle cx="${f(X)}" cy="${f(Y)}" r="${f(8+r()*5)}" fill="${['#ff6f8e','#fff0d0','#ff9a3a','#e83848'][i%4]}"/><circle cx="${f(X)}" cy="${f(Y)}" r="3" fill="#ffe27a"/>`}return o+`<path d="M-40 -96H40L26 -58H-26Z" fill="#b5222c" stroke="${G}" stroke-width="3"/></g>`};
 s+=basket(1122,570,1.05)+basket(766,562,.72);
 // singer
 s+=`<g transform="translate(900 568) scale(1.1)"><ellipse cy="-160" rx="100" ry="170" fill="#fff0c0" opacity=".3" filter="url(#b30)"/>
 <path d="M-15 -228Q0 -238 15 -228L30 -212Q33 -196 22 -180L19 -156Q40 -132 32 -104L24 -66Q34 -26 76 -2Q30 10 -24 2Q-52 4 -82 -6Q-38 -22 -28 -70L-34 -108Q-38 -138 -17 -158L-20 -180Q-31 -196 -28 -212Z" fill="url(#gown)" stroke="#fff3cf" stroke-width="2.5"/>
 <path d="M-10 -150Q14 -96 6 -4M10 -148Q24 -100 40 -6M-18 -100Q-22 -50 -52 -6" stroke="#b86a10" stroke-width="2.5" fill="none" opacity=".7"/>`;
 for(let i=0;i<70;i++){const y=-222+r()*218,hw=y>-60?22:y>-160?27:24;s+=`<circle cx="${f((r()-.5)*2*hw)}" cy="${f(y)}" r="${f(.9+r()*1.8)}" fill="#fffbe8" opacity="${f(.5+r()*.5)}"/>`}
 // head in three-quarter view towards the microphone, hair up; shoulders and arms
 s+=`<path d="M-22 -214Q0 -234 22 -214L20 -202Q0 -190 -20 -202Z" fill="${SK}"/>`+bare([[0,-246,7],[0,-224,10]]);
 s+=face(3,-261,1.08,{style:'bun',turn:.7,mouth:'lip',brow:.4,tilt:-5})+`<circle cx="-19" cy="-285" r="6" fill="#ff5a6a"/><circle cx="-18" cy="-251" r="3.5" fill="#fff6d6"/>`;
 s+=bare([[-22,-212,9],[-54,-184,6.5],[-88,-222,4.5]])+hand(-92,-228,1,-45);
 s+=bare([[22,-212,9],[40,-172,6.5],[62,-214,4.5]]);
 // old-style microphone
 s+=`<path d="M66 -222V6" stroke="#f4ead8" stroke-width="7" stroke-linecap="round"/><ellipse cx="66" cy="8" rx="34" ry="7" fill="#e8dcc4"/><path d="M50 -240Q50 -222 66 -220Q82 -222 82 -240" stroke="#e8dcc4" stroke-width="5" fill="none"/><rect x="51" y="-276" width="30" height="48" rx="15" fill="#f6efe0" stroke="#7a5a3a" stroke-width="3"/><path d="M53 -264h26M52 -254h28M52 -244h28M66 -275v46" stroke="#7a5a3a" stroke-width="2.4"/>`+hand(64,-216,1,20)+`</g>`;
 // judges' chairs
 const chair=(x,y,q)=>`<g transform="translate(${x} ${y}) scale(${q})"><path d="M-52 0V-92Q-52 -128 0 -128Q52 -128 52 -92V0Z" fill="#2c0610" stroke="${G}" stroke-width="5"/><path d="M-32 -20V-86Q-32 -106 0 -106Q32 -106 32 -86V-20Z" fill="#8e1a2a"/><path d="M-68 -44h20v60h-20zM48 -44h20v60h-20z" fill="#2c0610"/></g>`;
 // music notes
 const note=(x,y,q,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${q})" fill="#ffe9ae"><ellipse cx="-8" cy="18" rx="10" ry="7.5" transform="rotate(-20 -8 18)"/><ellipse cx="22" cy="10" rx="10" ry="7.5" transform="rotate(-20 22 10)"/><path d="M-2 18V-22L32 -30V10H27V-17L3 -11V18Z"/></g>`;
 s+=note(760,250,1.1,-10)+note(1085,205,.9,14)+note(1140,335,.7,-6)+note(720,150,.65,10);
 for(let i=0;i<34;i++){const x=300+r()*940,y=100+r()*330,q=.3+r()*.7;s+=`<path transform="translate(${f(x)} ${f(y)}) scale(${f(q)})" d="M0 -14L2.5 -2.5L14 0L2.5 2.5L0 14L-2.5 2.5L-14 0L-2.5 -2.5Z" fill="#fff3c8"/>`}
 // audience with light sticks
 const fan=(x,y,q,c,side,a)=>{const hx=side*46,hy=-64,sa=(a*Math.PI/180),ex=hx+Math.sin(sa)*58,ey=hy-Math.cos(sa)*58;return`<g transform="translate(${f(x)} ${f(y)}) scale(${f(q)})"><path d="M${hx} ${hy}L${f(ex)} ${f(ey)}" stroke="${c}" stroke-width="22" stroke-linecap="round" opacity=".45" filter="url(#b10)"/><path d="M${hx} ${hy}L${f(ex)} ${f(ey)}" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M${hx} ${hy}L${f(ex)} ${f(ey)}" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>${limb(`M${side*22} 10L${side*40} -22L${hx} ${hy}`,13,'#140207')}<circle cx="${hx}" cy="${hy}" r="9" fill="#140207"/><g fill="#1a0308" stroke="#ff9a5a" stroke-width="3.5"><path d="M-46 90Q-46 14 0 12Q46 14 46 90Z"/><circle cy="-10" r="24"/></g></g>`};
 const cols=['#ffe14d','#ff7ab0','#6ff0e0','#ffa23a','#a8ff7a'];
 for(let i=0;i<13;i++)s+=fan(40+i*103+r()*30,(40+i*103<650?692:640)+r()*14,.72+r()*.14,cols[i%5],r()<.5?-1:1,-30+r()*60);
 for(let i=0;i<11;i++)s+=fan(670+i*66+(i%2)*18,708+r()*20,.95+r()*.15,cols[(i+2)%5],i%2?1:-1,-35+r()*70);
 const defs=`<linearGradient id="back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0612"/><stop offset=".45" stop-color="#b3261f"/><stop offset=".75" stop-color="#e8662a"/></linearGradient><linearGradient id="fold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c0410"/><stop offset=".5" stop-color="#c41f30"/><stop offset="1" stop-color="#3c0410"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2418"/><stop offset="1" stop-color="#1c0408"/></linearGradient><linearGradient id="gown" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#f2b232"/><stop offset="1" stop-color="#c97a14"/></linearGradient>`;
 return frame('tv-singing',s,{zh:'歌唱综艺',en:'SINGING &amp; VARIETY',seal:'欢唱',shade:'#1c0306',sealC:'#d9831f'},defs)}
export default t();
