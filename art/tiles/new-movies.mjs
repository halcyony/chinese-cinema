import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(91);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 for(let i=0;i<120;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*330)}" r="${f(.6+r()*1.5)}" fill="#e8f2ff" opacity="${f(.2+r()*.6)}"/>`;
 // searchlights
 for(const[x,y,x1,x2]of[[690,420,330,470],[1190,420,1010,1150]])s+=`<path d="M${x-7} ${y}L${x1} -20H${x2}L${x+7} ${y}Z" fill="url(#beam)" filter="url(#b4)"/>`;
 // city behind
 let x=-20;while(x<W){const w=50+r()*70,y=330+r()*130;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(600-y)}" fill="#0b1a52"/>`;for(let yy=y+10;yy<560;yy+=17)for(let xx=x+8;xx<x+w-8;xx+=13)if(r()<.18)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="5" height="7" fill="#7fc0ff" opacity="${f(.25+r()*.45)}"/>`;x+=w+6}
 s+=`<ellipse cx="940" cy="430" rx="340" ry="230" fill="#2f86ff" opacity=".6" filter="url(#b70)"/>`;
 const bulbs=(x0,y0,x1,y1,n)=>Array.from({length:n+1},(_,i)=>{const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;return`<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#ffd070" opacity=".55" filter="url(#b4)"/><circle cx="${f(x)}" cy="${f(y)}" r="4.4" fill="#fff8dc"/>`}).join('');
 // facade, stepped deco
 s+=`<path d="M712 600V250H770V200H830V164H880V128H1000V164H1050V200H1110V250H1168V600Z" fill="#12245c"/><path d="M712 250H770V200H830V164H880V128H1000V164H1050V200H1110V250H1168" fill="none" stroke="#8fd0ff" stroke-width="4"/>`;
 for(const x of[738,790,1080,1132])s+=`<rect x="${x}" y="${x==790||x==1080?222:272}" width="12" height="${x==790||x==1080?130:80}" rx="6" fill="#7fd0ff" opacity=".85"/>`;
 // vertical sign
 s+=`<rect x="906" y="92" width="68" height="168" rx="10" fill="#ffd070" opacity=".5" filter="url(#b30)"/><rect x="906" y="92" width="68" height="168" rx="10" fill="#0a1440" stroke="#ffdc8c" stroke-width="4"/>`+['戏','院'].map((c,i)=>`<text x="940" y="${156+i*74}" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="900" font-size="54" fill="#fff6da">${c}</text>`).join('')+bulbs(916,82,964,82,3);
 // marquee
 s+=`<path d="M690 366L728 310H1152L1190 366V440H690Z" fill="#0a1238"/><rect x="722" y="372" width="436" height="58" rx="6" fill="#fff4d0"/><rect x="722" y="372" width="436" height="58" rx="6" fill="#ffe09a" opacity=".55" filter="url(#b30)"/>`;
 for(let i=1;i<3;i++)s+=`<path d="M728 ${372+i*19}H1152" stroke="#c8b078" stroke-width="2"/>`;
 s+=bulbs(702,362,1178,362,24)+bulbs(702,440,1178,440,24)+bulbs(732,320,1148,320,22)+bulbs(694,382,694,424,2)+bulbs(1186,382,1186,424,2);
 // entrance
 s+=`<rect x="730" y="448" width="420" height="152" fill="#ffd890"/><rect x="730" y="448" width="420" height="152" fill="url(#door)"/>`;
 for(let i=0;i<=6;i++)s+=`<rect x="${727+i*70}" y="448" width="7" height="152" fill="#0a1238"/>`;s+=`<rect x="730" y="476" width="420" height="5" fill="#0a1238"/>`;
 for(const x of[750,1120])s+=`<rect x="${x-12}" y="492" width="34" height="56" fill="#2f86ff" stroke="#fff4d0" stroke-width="3"/>`;
 // pavement
 s+=`<rect y="598" width="${W}" height="122" fill="url(#road)"/><rect y="598" width="${W}" height="5" fill="#9fd4ff" opacity=".7"/>`;
 for(let i=0;i<14;i++){const x=730+r()*420;s+=`<rect x="${f(x)}" y="${f(606+r()*60)}" width="${f(20+r()*70)}" height="4" rx="2" fill="#ffe0a0" opacity="${f(.15+r()*.3)}"/>`}
 // queue
 const P=(x,y,k,v)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#050a24" stroke="#ffe4ae" stroke-width="1.3" stroke-opacity=".7">${v%2?`<path d="M-12 -44L-9 0H-2L0 -40L4 0H11L13 -44Z"/><path d="M-9 -110Q-18 -108 -19 -96L-24 -40H22L17 -96Q16 -108 7 -110Z"/><path d="M-13 -128C-14 -148 13 -148 12 -128L14 -106Q0 -112 -15 -106Z"/>`:`<path d="M-15 -60L-13 0H-4L0 -46L5 0H14L15 -60Z"/><path d="M-10 -116Q-22 -114 -22 -100L-20 -54H-16H20L22 -100Q21 -114 9 -116L6 -120H-6Z"/><circle cx="0" cy="-131" r="12.5"/>${v==2?'<path d="M-19 -141H19L11 -144Q10 -154 0 -154Q-10 -154 -11 -144Z"/>':''}`}</g>`;
 [[566,1],[622,2],[672,3],[724,0],[776,1],[826,2],[874,3],[920,0]].forEach(([x,v],i)=>{s+=P(x,632+(i%3)*3,.98+((i*7)%4)*.04,v)});
 s+=`<g stroke="#e8c870" stroke-width="5" fill="none"><path d="M540 640v-56M700 646v-56M870 646v-56M1000 640v-56"/><path d="M540 590Q620 622 700 596Q785 628 870 596Q935 622 1000 590" stroke="#b02c48"/></g>`;
 // projector on a tripod, beam and dust
 s+=`<path d="M1186 520L560 40L860 30Z" fill="url(#beam2)" filter="url(#b10)"/><g fill="#050a24" stroke="#8fd0ff" stroke-width="1.5"><path d="M1196 534L1176 640M1204 534L1224 640M1200 534V640" stroke="#050a24" stroke-width="6"/><rect x="1180" y="504" width="66" height="36" rx="5"/><circle cx="1198" cy="486" r="21"/><circle cx="1236" cy="490" r="17"/><path d="M1180 512l-18 -8v26l18 -6z"/></g><circle cx="1166" cy="514" r="14" fill="#eaf6ff" filter="url(#b4)"/>`;
 for(let i=0;i<90;i++){const u=r(),v=r(),x=1180+(560+v*300-1180)*u,y=515+(40-515)*u;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+r()*2.2)}" fill="#eaf4ff" opacity="${f(.2+r()*.6)}"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030a2c"/><stop offset=".5" stop-color="#0c2a86"/><stop offset=".8" stop-color="#2468d8"/></linearGradient><linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f4ff" stop-opacity=".75"/><stop offset="1" stop-color="#8fc8ff" stop-opacity=".08"/></linearGradient><linearGradient id="beam2" gradientUnits="userSpaceOnUse" x1="1180" y1="515" x2="700" y2="40"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#cfe8ff" stop-opacity="0"/></linearGradient><linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#d07820" stop-opacity=".75"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3c8c"/><stop offset="1" stop-color="#030822"/></linearGradient>`;
 return frame('new-movies',s,{zh:'新片',en:'NEW MOVIES',seal:'上映',shade:'#020620'},defs)}
export default t();
