import {W,H,rng,f,frame,roof} from '../lib.mjs';
function t(){
 const r=rng(88);
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 for(let i=0;i<180;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*420)}" r="${f(.5+r()*1.6)}" fill="#eafffb" opacity="${f(.25+r()*.6)}"/>`;
 s+=`<circle cx="860" cy="250" r="280" fill="#ffd9c0" opacity=".45" filter="url(#b70)"/>`;
 const cloud=(x,y,k,fill,o=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${fill}" opacity="${o}"><path d="M-170 30Q-190 0 -150 -4Q-150 -44 -106 -38Q-90 -84 -38 -68Q-8 -104 38 -78Q76 -92 92 -52Q140 -62 142 -18Q188 -14 172 30Z"/><path d="M-110 6q-6 -28 22 -26q22 2 16 22q-12 10 -18 -4M10 -30q-2 -34 34 -30q28 6 16 30q-18 14 -24 -8" fill="none" stroke="#fff4dc" stroke-width="3.5" opacity=".55"/></g>`;
 s+=cloud(420,330,1,'url(#cl2)',.35)+cloud(1170,250,.8,'url(#cl2)',.45);
 // dragon along a Catmull-Rom path
 const K=[[1275,420],[1170,360],[1070,420],[930,420],[790,370],[705,270],[730,160],[830,100],[950,105],[1045,160],[1125,150],[1150,105]];
 const P=[];for(let i=0;i<K.length-1;i++){const a=K[Math.max(i-1,0)],b=K[i],c=K[i+1],d=K[Math.min(i+2,K.length-1)];for(let j=0;j<14;j++){const u=j/14,q=k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u);P.push([q(0),q(1)])}}P.push(K.at(-1));
 const N=P.length,wd=i=>{const u=i/(N-1);return u<.55?3+u/.55*25:28-(u-.55)*14};
 const nm=i=>{const a=P[Math.max(i-1,0)],b=P[Math.min(i+1,N-1)],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/L,-(b[0]-a[0])/L]};
 const off=(i,d)=>{const n=nm(i);return f(P[i][0]+n[0]*d)+' '+f(P[i][1]+n[1]*d)};
 const seg=(a,b)=>{const I=[];for(let i=a;i<=b;i++)I.push(i);let o='';for(let i=a+2;i<b;i+=4){if(i<8)continue;o+=`<path d="M${off(i-2,wd(i)*.8)}Q${off(i,wd(i)+16)} ${off(Math.max(i-5,0),wd(i)+20)}Q${off(i+1,wd(i)+6)} ${off(Math.min(i+2,N-1),wd(i)*.8)}Z" fill="#ff8f86"/>`}
  o+=`<path d="M${I.map(i=>off(i,wd(i))).join('L')}L${I.reverse().map(i=>off(i,-wd(i))).join('L')}Z" fill="url(#drg)"/>`;
  for(const k of[1,-1])o+=`<path d="M${[...I].reverse().map(i=>off(i,k*wd(i))).join('L')}" fill="none" stroke="#ffe3a0" stroke-width="2.5"/>`;
  o+=`<path d="M${I.reverse().map(i=>off(i,-wd(i)*.5)).join('L')}" fill="none" stroke="#ffd27a" stroke-width="5" opacity=".9"/>`;
  for(let i=a+3;i<b-2;i+=4)o+=`<path d="M${off(i,wd(i)*.75)}Q${off(i+3,wd(i)*.2)} ${off(i,-wd(i)*.2)}" fill="none" stroke="#7fe0cf" stroke-width="2" opacity=".65"/>`;
  return o};
 const leg=(i,dx,dy)=>{const[x,y]=P[i];return`<path d="M${f(x)} ${f(y)}q${dx*.2} ${dy*.8} ${dx} ${dy}" fill="none" stroke="#0d4a55" stroke-width="15" stroke-linecap="round"/><path d="M${f(x+dx)} ${f(y+dy)}l${-20} ${6}M${f(x+dx)} ${f(y+dy)}l${-12} ${20}M${f(x+dx)} ${f(y+dy)}l${6} ${22}M${f(x+dx)} ${f(y+dy)}l${18} ${10}" stroke="#ffe3a0" stroke-width="5" stroke-linecap="round" fill="none"/>`};
 
 s+=`<circle cx="870" cy="255" r="150" fill="url(#moon)"/><g fill="#e8b9a0" opacity=".25"><circle cx="820" cy="220" r="30"/><circle cx="910" cy="300" r="44"/><circle cx="930" cy="205" r="18"/></g>`;
 s+='<g transform="translate(0 16)">'+leg(30,26,48)+leg(50,-44,46)+seg(0,N-1)+leg(118,30,52);
 // dragon head, facing right
 s+=`<g transform="translate(1146 108) rotate(-22) scale(1.25)" stroke="#ffe3a0" stroke-width="2">
 <path d="M-6 -20C-30 -44 -46 -40 -74 -56C-56 -30 -40 -30 -28 -14ZM-14 0C-40 -4 -54 8 -80 0C-60 22 -36 16 -14 16ZM-4 16C-18 36 -34 36 -48 52C-18 52 0 40 12 24Z" fill="#ff8f86" stroke="none"/>
 <path d="M4 -20C-4 -44 -24 -56 -46 -76M-12 -50C-26 -48 -34 -54 -44 -52M18 -24C18 -46 6 -62 -4 -82M14 -52C4 -56 0 -64 -10 -66" fill="none" stroke="#ffd27a" stroke-width="6" stroke-linecap="round"/>
 <path d="M-16 -16Q6 -34 30 -24Q40 -34 52 -24L60 -14Q84 -18 90 -6Q92 4 82 8L40 8L22 14L60 30Q66 36 54 40L14 34Q-8 26 -18 14Z" fill="url(#drg)"/>
 <path d="M42 8l5 9l6 -9M58 8l5 9l6 -9M40 22l5 -8l6 11" fill="#fff" stroke="none"/><circle cx="30" cy="-12" r="6.5" fill="#fff1b0"/><circle cx="32" cy="-12" r="2.8" fill="#3a0a10" stroke="none"/>
 <path d="M80 -6C110 -20 112 -52 138 -52M72 6C96 24 90 52 116 64" fill="none" stroke="#ffd27a" stroke-width="3.5" stroke-linecap="round"/></g>`;
 s+=`<circle cx="1262" cy="64" r="11" fill="#fff4d0"/><circle cx="1262" cy="64" r="30" fill="#ffd27a" opacity=".7" filter="url(#b10)"/>`;
 s+='</g>';
 // heavenly gate on clouds
 s+=cloud(1040,570,1.5,'url(#cl2)',.9);
 let g='';for(const[x,h]of[[-150,120],[-62,160],[62,160],[150,120]])g+=`<rect x="${x-10}" y="${-h}" width="20" height="${h}" fill="#9a2b3c" stroke="#ffd27a" stroke-width="2"/><rect x="${x-15}" y="-14" width="30" height="14" fill="#ffd9a0"/>`;
 g+=`<rect x="-160" y="-112" width="320" height="22" fill="#b83a48" stroke="#ffd27a" stroke-width="2"/><rect x="-72" y="-156" width="144" height="34" fill="#12525c" stroke="#ffd27a" stroke-width="3"/><circle cx="-30" cy="-139" r="6" fill="#ffd27a"/><circle cy="-139" r="8" fill="#ffd27a"/><circle cx="30" cy="-139" r="6" fill="#ffd27a"/>`;
 const rf=(x,y,w,h)=>roof(x,y,w,h,'url(#tile)')+`<path d="M${x-w} ${y-h*.28}Q${x-w*.86} ${y+2} ${x-w*.62} ${y}L${x+w*.62} ${y}Q${x+w*.86} ${y+2} ${x+w} ${y-h*.28}" fill="none" stroke="#ffe3a0" stroke-width="3"/>`;
 g+=rf(-128,-120,64,34)+rf(128,-120,64,34)+rf(0,-160,112,52)+`<circle cy="-218" r="9" fill="#ffd27a"/>`;
 s+=`<ellipse cx="1088" cy="500" rx="190" ry="100" fill="#ffd8b0" opacity=".65" filter="url(#b30)"/><g transform="translate(1088 578)">${g}</g>`;
 s+=cloud(930,612,1.1,'url(#cl)')+cloud(1210,608,1,'url(#cl)')+cloud(1070,650,1.4,'url(#cl)')+cloud(690,640,1.2,'url(#cl)',.85)+cloud(440,690,1.5,'url(#cl)',.6)+cloud(160,640,1.1,'url(#cl2)',.35);
 // fairy flying up
 const c='#2a1644';
 s+=`<ellipse cx="540" cy="250" rx="120" ry="130" fill="#ffd0e0" opacity=".55" filter="url(#b30)"/>`;
 const rib=(d,col,w)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity=".95"/>`;
 s+=rib('M548 236C500 190 430 230 440 300C448 358 400 390 330 372C290 362 260 380 236 404','#ff9fc0',9)+rib('M560 240C620 250 650 320 590 370C540 410 520 440 450 438','#ffe0a0',7);
 s+=`<g transform="translate(556 262) rotate(26) scale(1.12)">
 <path d="M-9 -24C-14 8 -26 40 -52 92C-60 118 -86 132 -108 156C-70 150 -52 160 -30 138C-24 160 -6 156 8 134C22 90 20 40 12 -24Z" fill="url(#robe)" stroke="${c}" stroke-width="2"/>
 <path d="M-4 20C-10 60 -22 96 -44 134M6 30C8 70 4 100 -8 132" stroke="#b0447a" stroke-width="2.5" fill="none"/>
 <path d="M-12 -58Q0 -66 12 -58L9 -22H-9Z" fill="${c}"/><path d="M-10 -28h20v8h-20z" fill="#ffd27a"/>
 <path d="M8 -58C24 -68 30 -90 40 -112L47 -109C44 -84 40 -56 14 -40Z" fill="${c}"/><path d="M-8 -58C-28 -50 -38 -28 -58 -18L-55 -12C-34 -10 -18 -28 -4 -42Z" fill="${c}"/>
 <path d="M12 -60C28 -70 32 -82 36 -92C42 -64 40 -38 56 -18C30 -20 18 -36 10 -46ZM-10 -56C-28 -44 -30 -16 -54 4C-24 2 -10 -20 -4 -38Z" fill="#ff9fc0" opacity=".9"/>
 <path d="M-3 -62h7v-7h-7z" fill="${c}"/><ellipse cx="1" cy="-78" rx="10" ry="12" fill="${c}"/><circle cx="-4" cy="-93" r="7" fill="${c}"/><circle cx="7" cy="-92" r="5" fill="${c}"/><circle cx="1" cy="-90" r="3" fill="#ffd27a"/><path d="M-8 -86C-24 -80 -28 -60 -46 -54C-28 -52 -16 -62 -8 -72Z" fill="${c}"/></g>`;
 s+=rib('M545 232C580 176 660 190 668 120C672 80 640 60 612 76','#ff9fc0',7)+rib('M540 240C500 260 500 320 440 330','#ffc8dc',5);
 for(let i=0;i<34;i++){const x=300+r()*900,y=60+r()*520;s+=`<path transform="translate(${f(x)} ${f(y)}) rotate(${f(r()*180)})" d="M0 -6Q6 0 0 8Q-6 0 0 -6Z" fill="#ffc0d4" opacity="${f(.4+r()*.5)}"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062b46"/><stop offset=".45" stop-color="#127a85"/><stop offset=".75" stop-color="#5fd0c4"/><stop offset="1" stop-color="#f3b7b4"/></linearGradient><radialGradient id="moon" cx=".45" cy=".4"><stop offset="0" stop-color="#fffdf0"/><stop offset="1" stop-color="#ffd9b4"/></radialGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdfc4"/><stop offset=".55" stop-color="#e88fa8"/><stop offset="1" stop-color="#6a4a86"/></linearGradient><linearGradient id="cl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9c4"/><stop offset="1" stop-color="#8f76a8"/></linearGradient><linearGradient id="drg" gradientUnits="userSpaceOnUse" x1="700" y1="60" x2="1100" y2="440"><stop offset="0" stop-color="#17787c"/><stop offset="1" stop-color="#0a3550"/></linearGradient><linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f86"/><stop offset="1" stop-color="#0c4650"/></linearGradient><linearGradient id="robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0f4"/><stop offset="1" stop-color="#e36a9c"/></linearGradient>`;
 return frame('myth-movies',s,{zh:'神话',en:'MYTHS &amp; LEGENDS',seal:'仙侠',shade:'#04182a'},defs)}
export default t();
