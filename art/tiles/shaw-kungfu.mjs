import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function t(){
 const r=rng(17),c='#2a0808',vx=900;
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="${vx}" cy="160" r="300" fill="#ffe29a" opacity=".75" filter="url(#b70)"/>`;
 for(let i=0;i<13;i++){const a=(i-6)*.25+(r()-.5)*.08,w=.035+r()*.04;s+=`<path d="M${vx} 160L${f(vx+Math.sin(a-w)*900)} ${f(160+Math.cos(a-w)*900)}L${f(vx+Math.sin(a+w)*900)} ${f(160+Math.cos(a+w)*900)}Z" fill="#fff0bd" opacity=".16"/>`}
 s+=`<path d="${poly(ridge(31,300,150))}" fill="#c57a24" opacity=".6"/><path d="${poly(ridge(47,380,110))}" fill="#8f4514" opacity=".85"/>`;
 // hall
 s+=`<g><rect x="${vx-200}" y="180" width="400" height="90" fill="#5c1410"/>${[-170,-102,-34,34,102,170].map(d=>`<rect x="${vx+d-7}" y="180" width="14" height="90" fill="${c}"/>`).join('')}<rect x="${vx-30}" y="200" width="60" height="70" fill="#ffc45a"/>${roof(vx,196,300,76,c)}<rect x="${vx-110}" y="96" width="220" height="30" fill="#5c1410"/>${roof(vx,104,200,70,c)}<path d="M${vx-76} 36q-18 -6 -14 -24q6 12 20 14ZM${vx+76} 36q18 -6 14 -24q-6 12 -20 14Z" fill="${c}"/><rect x="${vx-230}" y="268" width="460" height="18" fill="${c}"/></g>`;
 // stairs
 const half=y=>170+(y-286)*.98;
 s+=`<path d="M${vx-half(286)} 286L${vx+half(286)} 286L${vx+half(720)} 720L${vx-half(720)} 720Z" fill="url(#st)"/>`;
 for(let y=286,h=9;y<720;y+=h,h*=1.11)s+=`<rect x="${f(vx-half(y))}" y="${f(y)}" width="${f(half(y)*2)}" height="${f(h*.28)}" fill="#7a3a0e" opacity=".75"/><rect x="${f(vx-half(y))}" y="${f(y-1.6)}" width="${f(half(y)*2)}" height="1.8" fill="#ffe6a6" opacity=".7"/>`;
 for(const d of[-1,1]){s+=`<path d="M${vx+d*170} 272L${vx+d*194} 272L${vx+d*(half(720)+80)} 720L${vx+d*half(720)} 720Z" fill="#4a120c"/>`;
  for(const y of[300,360,440,550]){const x=vx+d*(half(y)+12),k=(y-200)/220;s+=`<rect x="${f(x-7*k)}" y="${f(y-30*k)}" width="${f(14*k)}" height="${f(38*k)}" fill="${c}"/><circle cx="${f(x)}" cy="${f(y-32*k)}" r="${f(8*k)}" fill="${c}"/>`}}
 // monks: wide stance, staff held across
 const monk=(x,y,k,flip,staff)=>`<g transform="translate(${x} ${y}) scale(${k*flip} ${k})"><ellipse cy="1" rx="52" ry="7" fill="#3a1204" opacity=".45"/><g fill="${c}">
 <path d="M-13 -62L-30 -34L-36 -6L-46 -1V2H-24L-22 -30L0 -46L22 -30L24 2H46V-1L36 -6L30 -34L13 -62Z"/><path d="M-17 -106Q0 -116 17 -106L13 -62L18 -48H-18L-13 -62Z"/>
 <path d="M-14 -106L-34 -88L-20 -68L-10 -74L-20 -88L-5 -96ZM14 -106L32 -92L30 -74L18 -78L20 -89L5 -96Z"/><ellipse cy="-122" rx="10.5" ry="12"/><path d="M-5 -116h10v8h-10z"/></g>
 <path d="${staff}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-17 -104L13 -62L6 -60L-19 -96Z" fill="#e08a1e"/><path d="M-16 -66h32v7h-32z" fill="#e8a326"/></g>`;
 const A='M-62 -42L58 -112',B='M-8 -168L-22 4',C='M-52 -88L54 -64';
 s+=[[740,372],[820,372],[980,372],[1060,372]].map(([x,y],i)=>monk(x,y,.5,i<2?1:-1,A)).join('');
 s+=`<ellipse cx="${vx}" cy="420" rx="340" ry="30" fill="#ffd98a" opacity=".4" filter="url(#b30)"/>`;
 s+=monk(700,566,1.14,1,A)+monk(840,548,1.14,1,C)+monk(980,548,1.14,-1,C)+monk(1120,566,1.14,-1,A);
 // incense censer
 s+=`<g fill="#1c0505"><path d="M866 636h68l-6 44q-28 16 -56 0Z"/><rect x="854" y="626" width="92" height="12" rx="5"/><path d="M878 682l-10 30h12l12 -28ZM922 682l10 30h-12l-12 -28Z"/><path d="M884 626v-24M900 626v-32M916 626v-24" stroke="#1c0505" stroke-width="3"/><circle cx="884" cy="600" r="3" fill="#ffb347"/><circle cx="900" cy="592" r="3" fill="#ffb347"/><circle cx="916" cy="600" r="3" fill="#ffb347"/></g>`;
 s+=`<g fill="none" stroke="#fff2d0" stroke-linecap="round" filter="url(#b10)"><path d="M884 596C850 540 930 500 880 440S860 360 800 330" stroke-width="16" opacity=".4"/><path d="M916 596C960 540 900 480 970 430S1010 350 1090 330" stroke-width="22" opacity=".3"/><path d="M900 588C910 560 885 540 905 500" stroke-width="7" opacity=".6"/></g>`;
 for(const[x,y,rx]of[[600,330,190],[1190,300,200],[760,620,200],[1200,640,180]])s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="34" fill="#ffd58c" opacity=".3" filter="url(#b30)"/>`;
 for(let i=0;i<90;i++)s+=`<circle cx="${f(300+r()*980)}" cy="${f(r()*620)}" r="${f(.8+r()*2.4)}" fill="#fff0c2" opacity="${f(.2+r()*.55)}"/>`;
 // distant pagoda
 s+=`<g fill="#5a2208" opacity=".9">`;for(let i=0;i<5;i++){const w=96-i*13,y=392-i*52;s+=roof(250,y-22,w,30,'#5a2208')+`<rect x="${250-w*.5}" y="${y-24}" width="${w}" height="32"/>`}
 s+=`<path d="M246 154h8v-44h-8z"/><circle cx="250" cy="122" r="7"/></g><ellipse cx="260" cy="410" rx="260" ry="34" fill="#c98a34" opacity=".55" filter="url(#b30)"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3f0c"/><stop offset=".3" stop-color="#e0a02c"/><stop offset=".7" stop-color="#ffd36a"/></linearGradient><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c565"/><stop offset=".55" stop-color="#d0912f"/><stop offset="1" stop-color="#7a3a10"/></linearGradient>`;
 return frame('shaw-kungfu',s,{zh:'邵氏功夫',en:'SHAW KUNG FU',seal:'少林',shade:'#1c0404'},defs)}
export default t();
