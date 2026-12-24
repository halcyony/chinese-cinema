import {W,H,rng,f,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(6),c='#1c0305',vx=840,vy=400;let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="${vx}" cy="200" r="250" fill="#ffd27a" opacity=".6" filter="url(#b70)"/>`;
 // distant halls and gate
 const gold='url(#gold)';
 s+=`<g opacity=".85">${roof(vx,250,170,66,'#d98f2c')}<rect x="${vx-110}" y="246" width="220" height="40" fill="#a3261a"/>${roof(vx,308,230,56,'#e8a234')}<rect x="${vx-190}" y="304" width="380" height="150" fill="#b02c1c"/></g>`;
 s+=`<path d="M${vx-44} 440V372Q${vx-44} 332 ${vx} 332Q${vx+44} 332 ${vx+44} 372V440Z" fill="#ffd98a"/>`;
 for(const x of[-150,-105,105,150])s+=`<rect x="${vx+x-9}" y="340" width="18" height="100" fill="#7d150f"/>`;
 // side walls in perspective: x0 near (screen edge) to far
 const side=(x0,x1,col)=>{const far=x1,near=x0;const top=x=>{const u=(x-near)/(far-near);return 120+(335-120)*u},bot=x=>{const u=(x-near)/(far-near);return 740+(440-740)*u};
  let o=`<path d="M${near} ${top(near)}L${far} ${top(far)}V${bot(far)}L${near} ${bot(near)}Z" fill="${col}"/>`;
  o+=`<path d="M${near} ${top(near)-64}L${far} ${top(far)-18}L${far} ${top(far)+4}L${near} ${top(near)+14}Z" fill="${gold}"/><path d="M${near} ${top(near)+14}L${far} ${top(far)+4}V${top(far)+12}L${near} ${top(near)+44}Z" fill="#4a0a08"/><path d="M${near} ${top(near)-70}L${far} ${top(far)-21}" stroke="#ffe29a" stroke-width="7"/>`;
  for(let i=0;i<=30;i++){const u=Math.pow(i/30,.75),x=near+(far-near)*u;o+=`<path d="M${f(x)} ${f(top(x)-64+46*u)}L${f(x+(far-near)*.004)} ${f(top(x)+13-9*u)}" stroke="#8a4a10" stroke-width="${f(7*(1-u)+1.5)}"/><circle cx="${f(x)}" cy="${f(top(x)+14-10*u)}" r="${f(6*(1-u)+1.5)}" fill="#ffcf5a"/>`}
  for(const u of[.28,.6,.82]){const a=near+(far-near)*u,b=near+(far-near)*(u+.09),h=bot(a)-top(a);o+=`<path d="M${f(a)} ${f(bot(a))}V${f(bot(a)-h*.56)}Q${f((a+b)/2)} ${f(bot(a)-h*.76)} ${f(b)} ${f(bot(b)-(bot(b)-top(b))*.56)}V${f(bot(b))}Z" fill="#3a0606"/><path d="M${f(a)} ${f(bot(a))}V${f(bot(a)-h*.56)}Q${f((a+b)/2)} ${f(bot(a)-h*.76)} ${f(b)} ${f(bot(b)-(bot(b)-top(b))*.56)}V${f(bot(b))}" fill="none" stroke="#e8a83a" stroke-width="${f(5*(1-u)+1.5)}"/>`}
  return o};
 s+=`<path d="M${vx-190} 440H${vx+190}L1560 740H120Z" fill="url(#ground)"/>`;
 s+=side(-20,vx-190,'url(#wl)')+side(1300,vx+190,'url(#wr)');
 s+=`<g stroke="#f3d9c4" opacity=".28" stroke-width="2">${[-520,-260,0,260,520].map(d=>`<path d="M${vx+d*.12} 442L${vx+d} 720"/>`).join('')}</g>`;
 s+=`<ellipse cx="${vx}" cy="445" rx="300" ry="40" fill="#ffe2b0" opacity=".4" filter="url(#b30)"/>`;
 // lady from behind
 s+=`<ellipse cx="800" cy="652" rx="130" ry="14" fill="${c}" opacity=".6" filter="url(#b10)"/><g transform="translate(792 650)">
 <path d="M-22 -236C-52 -226 -60 -190 -66 -150L-92 -96Q-74 -82 -46 -92L-44 -130L-48 -70C-60 -40 -86 -12 -104 -2Q0 14 104 -2C86 -12 60 -40 48 -70L44 -130L46 -92Q74 -82 92 -96L66 -150C60 -190 52 -226 22 -236Z" fill="${c}"/>
 <path d="M-22 -236Q0 -214 22 -236M0 -218V0M-99 -7Q0 9 99 -7M-88 -96Q-70 -86 -48 -92M88 -96Q70 -86 48 -92" fill="none" stroke="#f0b843" stroke-width="4"/>
 <path d="M-10 -244h20v18h-20z" fill="${c}"/><ellipse cy="-260" rx="22" ry="24" fill="${c}"/>
 <path d="M-58 -282Q-50 -318 -18 -308Q0 -330 18 -308Q50 -318 58 -282Q30 -270 0 -276Q-30 -270 -58 -282Z" fill="${c}"/>
 <path d="M-50 -286Q0 -306 50 -286M0 -322v30" stroke="#ffcf5a" stroke-width="4" fill="none"/>
 ${[[-44,-298],[-20,-308],[0,-324],[20,-308],[44,-298]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#ffd86a"/>`).join('')}
 <path d="M-56 -280v44M56 -280v44" stroke="#ffcf5a" stroke-width="2.5"/><circle cx="-56" cy="-234" r="5" fill="#ffd86a"/><circle cx="56" cy="-234" r="5" fill="#ffd86a"/></g>`;
 // attendant with lantern
 s+=`<ellipse cx="990" cy="618" rx="70" ry="9" fill="${c}" opacity=".5"/><g transform="translate(990 615)" fill="${c}"><path d="M-16 -168C-34 -160 -36 -120 -40 -90L-52 -2Q0 8 46 -2L32 -92C32 -126 30 -160 12 -170Z"/><path d="M14 -156L44 -130L66 -132L68 -122L40 -116L20 -126Z"/><circle cx="-2" cy="-187" r="16"/><circle cx="-12" cy="-202" r="8"/><path d="M-16 -168Q-2 -152 12 -170" fill="none" stroke="#f0b843" stroke-width="3"/><path d="M60 -130L96 -142" stroke="${c}" stroke-width="5"/></g>`;
 s+=`<circle cx="1086" cy="520" r="75" fill="#ffc25a" opacity=".65" filter="url(#b30)"/><path d="M1086 473v24" stroke="${c}" stroke-width="3"/><ellipse cx="1086" cy="522" rx="23" ry="27" fill="url(#lamp)"/><path d="M1072 496h28v7h-28zM1072 545h28v7h-28z" fill="${c}"/><path d="M1086 552v24" stroke="#ffcf5a" stroke-width="3"/>`;
 const fl=(n,a,b,o,bl)=>{let q='';for(let i=0;i<n;i++)q+=`<circle cx="${f(r()*W)}" cy="${f(r()*H)}" r="${f(a+r()*b)}" fill="#fff6ee" opacity="${f(o+r()*.4)}"/>`;return bl?`<g filter="url(#b4)">${q}</g>`:q};
 s+=fl(180,1,2.4,.35)+fl(24,4,5,.25,1);
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e0f14"/><stop offset=".3" stop-color="#d9481f"/><stop offset=".55" stop-color="#ffc064"/></linearGradient><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd268"/><stop offset="1" stop-color="#c07a18"/></linearGradient><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a0d0c"/><stop offset="1" stop-color="#d63a22"/></linearGradient><linearGradient id="wr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#8c1510"/><stop offset="1" stop-color="#dc4126"/></linearGradient><linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c9a8"/><stop offset=".5" stop-color="#a8604f"/><stop offset="1" stop-color="#4a1c1c"/></linearGradient><radialGradient id="lamp"><stop offset="0" stop-color="#fff3c0"/><stop offset="1" stop-color="#ff9a2c"/></radialGradient>`;
 return frame('tv-palace',s,{zh:'宫廷',en:'PALACE DRAMAS',seal:'深宫',shade:'#1a0204',sealC:'#a8170f'},defs)}
export default t();
