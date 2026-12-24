import {W,H,rng,f,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(41),d='#020d09',G='#f2c65a';
 let s=`<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
 for(let x=-20;x<W;x+=92)s+=`<path d="M${x} 0Q${x+30} 260 ${x+6} 520H${x+46}Q${x+70} 260 ${x+46} 0Z" fill="#000" opacity=".22"/>`;
 // chandelier bokeh
 for(let i=0;i<90;i++){const a=r(),b=r();const x=i<55?620+a*600:a*W,y=i<55?b*170*(1-Math.abs(a-.5)):b*380;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(4+r()*14)}" fill="${r()<.7?'#ffd97a':'#fff3cf'}" opacity="${f(.12+r()*.45)}" ${r()<.6?'filter="url(#b4)"':''}/>`}
 // lamp and light cone
 s+=`<path d="M880 62L930 62L1190 560H620Z" fill="url(#cone)" filter="url(#b10)"/><path d="M905 0V30" stroke="${G}" stroke-width="4"/><path d="M845 70Q850 30 905 28Q960 30 965 70Z" fill="#0a241a" stroke="${G}" stroke-width="4"/><ellipse cx="905" cy="72" rx="56" ry="9" fill="#fff0b8"/><ellipse cx="905" cy="76" rx="70" ry="24" fill="#ffe28a" opacity=".8" filter="url(#b10)"/><ellipse cx="905" cy="330" rx="190" ry="180" fill="#ffd873" opacity=".55" filter="url(#b70)"/>`;
 // player behind the table: shoulders, suit, raised card
 s+=`<g style="filter:drop-shadow(0 -3px 0 #e9bd57)"><path fill="${d}" d="M762 510C766 420 772 354 800 326C822 308 858 302 878 290L882 266H928L932 290C952 302 990 308 1012 326C1040 354 1044 420 1050 510Z"/><ellipse cx="905" cy="232" rx="42" ry="50" fill="${d}"/><path d="M861 232Q852 170 910 176Q958 180 950 236Q944 200 920 202Q884 214 861 232Z" fill="${d}"/>`
 +tap([[1005,345,30],[1082,412,22],[1070,318,15]],d)+tap([[800,345,30],[752,436,22]],d)+`</g><path d="M878 292L905 372L932 292L918 284L905 296L892 284Z" fill="#e8efe4" opacity=".9"/><path d="M905 300l-20 -11v22ZM905 300l20 -11v22Z" fill="#b51f27"/><path d="M878 292L905 372L876 420L858 312ZM932 292L905 372L934 420L952 312Z" fill="#0b2a1e"/>`;
 const card=(x,y,a,suit,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-32" y="-92" width="64" height="94" rx="7" fill="#fdf6e3" stroke="#b9963f" stroke-width="2"/><g transform="translate(0 -46) scale(1.4)" fill="${suit>1?'#c3272b':'#111'}">${['<path d="M0 -14C4 -6 14 -2 14 5C14 11 6 13 2 8L5 16H-5L-2 8C-6 13 -14 11 -14 5C-14 -2 -4 -6 0 -14Z"/>','<g><circle cy="-7" r="6.5"/><circle cx="-7" cy="4" r="6.5"/><circle cx="7" cy="4" r="6.5"/><path d="M-2 3L-5 16H5L2 3Z"/></g>','<path d="M0 14C-4 6 -15 1 -15 -6C-15 -14 -3 -15 0 -6C3 -15 15 -14 15 -6C15 1 4 6 0 14Z"/>','<path d="M0 -16L12 0L0 16L-12 0Z"/>'][suit]}</g></g>`;
 s+=`<circle cx="1068" cy="260" r="80" fill="#ffe08a" opacity=".6" filter="url(#b30)"/>`+card(1070,322,12,0,1.05)+`<ellipse cx="1069" cy="318" rx="16" ry="13" fill="${d}"/>`;
 // table
 s+=`<ellipse cx="900" cy="620" rx="520" ry="166" fill="#000" opacity=".5" filter="url(#b30)"/><ellipse cx="900" cy="600" rx="500" ry="155" fill="#26130a"/><ellipse cx="900" cy="592" rx="490" ry="145" fill="none" stroke="${G}" stroke-width="6"/><ellipse cx="900" cy="592" rx="452" ry="124" fill="url(#felt)"/><ellipse cx="900" cy="590" rx="390" ry="98" fill="none" stroke="${G}" stroke-opacity=".55" stroke-width="2.5"/>`;
 s+=`<g style="filter:drop-shadow(0 -2px 0 #e9bd57)">`+tap([[752,436,22],[778,478,16],[826,490,11]],d)+`</g>`+tap([[822,490,9],[832,491,8]],'#e8efe4')+tap([[836,492,11],[852,495,10],[864,498,5]],d)+tap([[842,488,5],[856,482,4]],d);
 // fanned cards
 s+=`<ellipse cx="890" cy="590" rx="160" ry="26" fill="#000" opacity=".4" filter="url(#b10)"/>`+[-38,-19,0,19,38].map((a,i)=>card(890+a*1.2,600+Math.abs(a)*.25,a,[0,2,1,3,0][i])).join('');
 // chips
 const stack=(x,y,n,c)=>{let o='';for(let i=0;i<n;i++){const yy=y-i*11,xx=x+(r()-.5)*6;o+=`<path d="M${f(xx-32)} ${yy}v9a32 11 0 0 0 64 0v-9Z" fill="${c}"/><path d="M${f(xx-20)} ${yy+9}v9M${f(xx+2)} ${yy+11}v9M${f(xx+23)} ${yy+8}v9" stroke="#fdf0c8" stroke-width="6"/><ellipse cx="${f(xx)}" cy="${yy}" rx="32" ry="11" fill="${c}" stroke="#fdf0c8" stroke-width="1.5"/>`}return o};
 s+=stack(1060,556,9,'#c3272b')+stack(1130,570,6,'#d9a52e')+stack(1085,600,5,'#1d1d24')+stack(720,556,7,'#d9a52e')+stack(660,576,4,'#c3272b')+stack(1190,610,3,'#1c6fb0');
 // dice in mid air
 const die=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0 -36L34 -18L0 0L-34 -18Z" fill="#fffaf0"/><path d="M-34 -18L0 0V38L-34 20Z" fill="#e4d6b4"/><path d="M34 -18L0 0V38L34 20Z" fill="#c9b587"/><ellipse cy="-18" rx="7" ry="4.5" fill="#c3272b"/><g fill="#1a1208"><circle cx="-24" cy="-2" r="4"/><circle cx="-10" cy="18" r="4"/><circle cx="24" cy="-2" r="4"/><circle cx="17" cy="9" r="4"/><circle cx="10" cy="20" r="4"/></g></g>`;
 s+=`<path d="M662 420q30 -50 64 -60M1150 440q-6 -48 -40 -78" stroke="#ffe9a8" stroke-width="10" fill="none" opacity=".35" filter="url(#b4)"/>`+die(730,345,1.25,-24)+die(668,238,.85,32)+die(1160,452,.95,20);
 for(let i=0;i<70;i++)s+=`<circle cx="${f(650+r()*520)}" cy="${f(90+r()*400)}" r="${f(.8+r()*2)}" fill="#ffeab0" opacity="${f(.2+r()*.6)}"/>`;
 const defs=`<radialGradient id="bg" cx=".7" cy=".4" r=".85"><stop offset="0" stop-color="#1d8a5c"/><stop offset=".55" stop-color="#0a472f"/><stop offset="1" stop-color="#021a11"/></radialGradient><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffefb0" stop-opacity=".55"/><stop offset="1" stop-color="#ffd860" stop-opacity=".08"/></linearGradient><radialGradient id="felt" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#2fae72"/><stop offset="1" stop-color="#08422a"/></radialGradient>`;
 return frame('hk-gamble',s,{zh:'赌片',en:'GAMBLING',seal:'赌王',shade:'#01100a'},defs)}
export default art();
