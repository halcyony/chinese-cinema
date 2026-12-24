import {W,H,rng,f,frame,lan,lanDef,roof} from '../lib.mjs';
function scene(){
 const r=rng(44);let s=`<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
 // wall and floor
 for(let x=0;x<W;x+=80)s+=`<path d="M${x} 0V500" stroke="#2a2a5a" stroke-width="3" opacity=".5"/>`;
 // roof opening with crescent moon
 s+=`<path d="M330 -10H600L572 108H358Z" fill="url(#night)" stroke="#7a5a22" stroke-width="7"/><circle cx="470" cy="52" r="70" fill="#ffe7a0" opacity=".28" filter="url(#b30)"/><path d="M465 18A36 36 0 1 0 505 66A30 30 0 0 1 465 18Z" fill="#ffeeb8"/>`;
 s+=Array.from({length:24},()=>`<circle cx="${f(366+r()*200)}" cy="${f(6+r()*94)}" r="${f(.8+r()*1.4)}" fill="#fff" opacity=".7"/>`).join('');
 s+=`<path d="M368 100L566 100L760 520L330 520Z" fill="#cfd6ff" opacity=".05" filter="url(#b10)"/>`;
 // wall painting: sun over waves
 const px=690,py=70,pw=420,ph=330;
 s+=`<ellipse cx="900" cy="230" rx="330" ry="230" fill="#ffb63d" opacity=".28" filter="url(#b70)"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#paint)"/><g clip-path="url(#pc)"><circle cx="900" cy="190" r="86" fill="url(#sun)"/>`;
 for(const[y,c,k]of[[250,'#2d3a78',0],[284,'#22295e',1],[320,'#19204c',0],[356,'#121739',1],[390,'#0e1230',0]])for(let x=px-20+k*32;x<px+pw+30;x+=64){s+=`<circle cx="${x}" cy="${y+26}" r="42" fill="${c}"/>`;for(const q of[36,24,12])s+=`<path d="M${x-q} ${y+26}A${q} ${q} 0 0 1 ${x+q} ${y+26}" fill="none" stroke="#e0b455" stroke-width="2" opacity=".75"/>`}
 s+=`</g><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="#c9962f" stroke-width="10"/><rect x="${px-14}" y="${py-14}" width="${pw+28}" height="${ph+28}" fill="none" stroke="#5a3b10" stroke-width="12"/>`;
 // columns
 for(const x of[640,1160])s+=`<rect x="${x-24}" y="0" width="48" height="520" fill="#2b0d18"/><rect x="${x-24}" y="0" width="8" height="520" fill="#c9962f" opacity=".45"/><rect x="${x-32}" y="40" width="64" height="14" fill="#8a6420"/><rect x="${x-32}" y="494" width="64" height="26" fill="#8a6420"/>`;
 s+=`<rect y="500" width="${W}" height="220" fill="url(#floor)"/>`;
 for(let i=-7;i<=7;i++)s+=`<path d="M${900+i*40} 500L${900+i*190} 720" stroke="#c9962f" stroke-width="1.5" opacity=".22"/>`;
 // chair back and judge
 const d='#0b0920',g='#d9a53c';
 s+=`<path d="M834 396V262Q900 232 966 262V396Z" fill="#3a1220" stroke="${g}" stroke-width="5"/>`;
 s+=`<g transform="translate(900 0)"><path d="M-26 268C-62 278 -78 300 -96 366L-108 410H108L96 366C78 300 62 278 26 268Q0 282 -26 268Z" fill="${d}" stroke="${g}" stroke-width="3"/>
 <path d="M-24 270L0 312L24 270" fill="none" stroke="#f1e2b8" stroke-width="6"/><path d="M-30 318h60v34h-60Z" fill="none" stroke="${g}" stroke-width="3"/><circle cy="335" r="10" fill="${g}"/><path d="M-66 362Q0 378 66 362" fill="none" stroke="${g}" stroke-width="7"/>
 <ellipse cy="244" rx="24" ry="28" fill="#1a1230"/><path d="M-12 262Q-8 296 0 300Q8 296 12 262Z" fill="#05040e"/>
 <path d="M-34 232Q-34 210 -22 210L-20 186Q0 176 20 186L22 210Q34 210 34 232Q0 222 -34 232Z" fill="${d}" stroke="${g}" stroke-width="3"/><circle cy="212" r="5" fill="${g}"/>
 <path d="M-30 222L-126 212Q-136 218 -126 225L-30 232ZM30 222L126 212Q136 218 126 225L30 232Z" fill="${d}" stroke="${g}" stroke-width="2.5"/></g>`;
 // desk
 s+=`<path d="M746 388H1054V410H746Z" fill="#7a1f24" stroke="${g}" stroke-width="3"/><path d="M766 410H1034L1046 520H754Z" fill="url(#desk)" stroke="${g}" stroke-width="3"/><path d="M856 414H944L952 494L900 514L848 494Z" fill="#8f1d24" stroke="${g}" stroke-width="3"/><circle cx="900" cy="456" r="24" fill="none" stroke="${g}" stroke-width="3"/><circle cx="900" cy="456" r="9" fill="${g}"/>`;
 s+=[[780,0],[1020,0]].map(([x])=>`<rect x="${x-26}" y="426" width="44" height="76" fill="none" stroke="${g}" stroke-width="2" opacity=".7"/>`).join('');
 // things on the desk
 s+=`<rect x="978" y="372" width="34" height="16" fill="#5a3412"/><path d="M786 388v-30h30v30Z" fill="#3b2410" stroke="${g}" stroke-width="2"/>${[-8,0,8].map(a=>`<path d="M801 358l${a} -28" stroke="${g}" stroke-width="3"/>`).join('')}<ellipse cx="866" cy="387" rx="20" ry="7" fill="${d}"/>`;
 s+=`<path d="M726 520h348v18h-348Z M700 538h400v20h-400Z" fill="#241040" stroke="#8a6420" stroke-width="2"/>`;
 // guards in two rows
 const guard=(x,y,k,dir)=>`<g transform="translate(${x} ${y}) scale(${f(k*dir)} ${k})"><ellipse cy="2" rx="44" ry="9" fill="#000" opacity=".5"/>
 <path d="M30 4L22 -214" stroke="#4a1418" stroke-width="9" stroke-linecap="round"/><path d="M22 -214l-1 -30" stroke="${g}" stroke-width="10" stroke-linecap="round"/>
 <path d="M-13 -48L-16 -2H-4L1 -48ZM3 -48L6 -2H19L14 -48Z" fill="#08060f"/>
 <path d="M-18 -144C-26 -120 -20 -96 -22 -76L-30 -42Q0 -34 28 -42L18 -90L20 -140Q2 -154 -18 -144Z" fill="#0c0a1c" stroke="#d9a53c" stroke-width="2"/>
 <path d="M-4 -138L10 -112L28 -116L28 -103L4 -96Q-10 -108 -12 -132Z" fill="#171233" stroke="#d9a53c" stroke-width="1.5"/><path d="M-21 -92Q0 -86 19 -92v10Q0 -76 -22 -82Z" fill="#8f1d24"/>
 <ellipse cx="0" cy="-164" rx="14" ry="16" fill="#0c0a1c"/><path d="M-17 -168Q-16 -192 2 -192Q18 -190 17 -168Z" fill="#8f1d24"/><path d="M-20 -168H20" stroke="${g}" stroke-width="4"/></g>`;
 s+=guard(696,540,.82,1)+guard(1104,540,.82,-1)+guard(636,586,1.02,1)+guard(1164,586,1.02,-1)+guard(560,660,1.3,1)+guard(1238,660,1.3,-1);
 // lanterns
 s+=`<path d="M760 0v40M1040 0v40M300 0v90" stroke="#05040e" stroke-width="3"/>`+lan(752,100,1.05)+lan(1054,100,1.05)+lan(250,190,1.25)+lan(100,120,.85);
 s+=`<path d="M250 0V118M100 0V70" stroke="#05040e" stroke-width="3"/>`;
 // candle stands
 for(const x of[712,1088])s+=`<path d="M${x} 500V378M${x-22} 502h44M${x-14} 380h28" stroke="#8a6420" stroke-width="6" stroke-linecap="round"/><rect x="${x-5}" y="354" width="10" height="24" fill="#c22a24"/><circle cx="${x}" cy="342" r="44" fill="#ffc253" opacity=".55" filter="url(#b10)"/><path d="M${x} 326q10 14 0 26q-10 -12 0 -26Z" fill="#fff0b0"/>`;
 // smoke and dust
 s+=`<g fill="none" stroke="#cfd0ff" stroke-width="10" opacity=".14" filter="url(#b10)"><path d="M1015 370q-30 -50 8 -90t-4 -100"/><path d="M786 320q-26 -40 6 -80t-8 -100"/></g>`;
 s+=Array.from({length:60},()=>`<circle cx="${f(r()*W)}" cy="${f(r()*560)}" r="${f(.8+r()*2.2)}" fill="#ffd27a" opacity="${f(.15+r()*.45)}"/>`).join('');
 const defs=lanDef+`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090820"/><stop offset=".7" stop-color="#1d1946"/></linearGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2f7a"/><stop offset="1" stop-color="#3a4a9a"/></linearGradient><linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4a18"/><stop offset=".75" stop-color="#e7a83c"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2bd"/><stop offset="1" stop-color="#ffc04a"/></linearGradient><clipPath id="pc"><rect x="690" y="70" width="420" height="330"/></clipPath><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2547"/><stop offset="1" stop-color="#0b0819"/></linearGradient><linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1620"/><stop offset="1" stop-color="#260a14"/></linearGradient>`;
 return frame('tv-judge',s,{zh:'青天神探',en:'JUDGE BAO &amp; DETECTIVE DEE',seal:'明镜',shade:'#05041a'},defs)}
export default scene();
