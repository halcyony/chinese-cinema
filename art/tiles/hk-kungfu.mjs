import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function kungfu(){
 const c='#1d0606';let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="850" cy="330" r="330" fill="#ffd27a" opacity=".55" filter="url(#b70)"/><circle cx="850" cy="330" r="232" fill="url(#sun)"/>`;
 // haze bands over the sun
 s+=[[420,18,.5],[462,12,.55],[498,22,.6]].map(([y,h,o])=>`<rect x="560" y="${y}" width="600" height="${h}" fill="#f2702c" opacity="${o}" clip-path="url(#sc)"/>`).join('');
 s+=`<path d="${poly(ridge(71,470,170))}" fill="#a5331a" opacity=".75"/><path d="${poly(ridge(83,540,120))}" fill="#6d1b10" opacity=".9"/>`;
 // temple left, pagoda right
 const body=(x,y,w,h)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 s+=`<g opacity=".96">${roof(250,372,250,110,c)}${body(250,360,300,70)}${roof(250,470,330,96,c)}${body(250,466,440,230)}<path d="M212 262h76l-8 -16h-60z" fill="${c}"/></g>`;
 for(let i=0,y=560,w=100;i<5;i++){s+=roof(1172,y-i*74,w-i*11,46,c)+body(1172,y-i*74-30,(w-i*11)*1.05,60)}
 s+=`<path d="M1172 186v44" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="1172" cy="200" r="7" fill="${c}"/>`;
 // glowing windows
 s+=[130,190,250,310,370].map(x=>`<rect x="${x-14}" y="505" width="28" height="46" fill="#ff9d3c" opacity=".55"/>`).join('');
 // posts
 const post=(x,y,w)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${H-y}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${w*.16}" fill="#3a0d0a"/>`;
 s+=post(700,560,34)+post(772,510,36)+post(930,535,36)+post(1010,580,34)+post(852,472,40);
 // fighter, one leg raised, arms like wings
 const L=(d,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=`<g transform="translate(852 470)">${L('M0 -4L-4 -58L-2 -112',25)}${L('M-2 -4L12 -3',13)}${L('M0 -112L44 -128L38 -74',22)}${L('M38 -74L50 -66',12)}
 <path d="M-19 -108C-23 -140 -22 -168 -17 -192C-4 -200 14 -198 22 -190C24 -160 20 -134 19 -106Z" fill="${c}"/>
 ${L('M-14 -184L-60 -204L-92 -246',16)}${L('M-92 -246L-106 -238L-110 -226',8)}${L('M18 -184L62 -200L98 -240',16)}${L('M98 -240L112 -231L116 -219',8)}
 <path d="M-60 -204C-66 -186 -62 -172 -56 -160L-38 -190Z M62 -200C70 -182 66 -168 60 -156L42 -186Z" fill="${c}"/>
 <ellipse cx="3" cy="-212" rx="14.5" ry="17" fill="${c}"/><path d="M2 -188v-16" stroke="${c}" stroke-width="15"/><circle cx="1" cy="-231" r="6" fill="${c}"/>
 <path d="M-18 -122C-44 -112 -60 -90 -92 -92C-72 -80 -42 -88 -20 -108Z" fill="#b01e12"/><path d="M-19 -124h38v13h-38z" fill="#b01e12"/></g>`;
 const r=rng(5);s+=Array.from({length:46},()=>`<circle cx="${f(r()*W)}" cy="${f(r()*560)}" r="${f(1+r()*2.6)}" fill="#ffd9a0" opacity="${f(.2+r()*.5)}"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c1a12"/><stop offset=".45" stop-color="#e0552a"/><stop offset=".8" stop-color="#ffb257"/></linearGradient><clipPath id="sc"><circle cx="850" cy="330" r="231"/></clipPath><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset="1" stop-color="#ff9a3d"/></linearGradient>`;
 return frame('kungfu',s,{zh:'功夫',en:'KUNG FU CLASSICS',seal:'武馆',shade:'#160303'},defs)}
export default kungfu();
