import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function scene(){
 const r=rng(11);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="900" cy="300" rx="430" ry="230" fill="#eafff4" opacity=".55" filter="url(#b70)"/>`;
 s+=`<path d="${poly(ridge(12,330,150))}" fill="#7f89ab" opacity=".55"/><path d="${poly(ridge(19,395,80))}" fill="#5f6d92" opacity=".6"/>`;
 // serpent in the mist
 const seg=[[[730,140],[810,118],[850,205],[940,200]],[[940,200],[1040,194],[1140,100],[1215,165]],[[1215,165],[1295,240],[1185,285],[1150,360]],[[1150,360],[1110,440],[1210,505],[1340,470]]];
 const pts=[];for(const[a,b,c,d]of seg)for(let i=0;i<20;i++){const t=i/20,u=1-t;pts.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}
 const N=pts.length,side=m=>pts.map(([x,y],i)=>{const[ax,ay]=pts[Math.max(0,i-1)],[bx,by]=pts[Math.min(N-1,i+1)],L=Math.hypot(bx-ax,by-ay),w=(21+19*Math.sin(Math.min(1,i/N*1.5)*Math.PI/2)-(i>N*.75?(i-N*.75)*.8:0))*m;return[x-(by-ay)/L*w,y+(bx-ax)/L*w]});
 const path=a=>a.map(p=>f(p[0])+' '+f(p[1])).join('L'),tube=(m,n)=>`M${path(side(m))}L${path(side(n).reverse())}Z`;
 s+=`<g opacity=".72"><path d="${tube(1.35,-1.35)}" fill="#f4fff9" opacity=".35" filter="url(#b10)"/><path d="${tube(1,-1)}" fill="#dcf3ea"/><path d="${tube(.1,-.85)}" fill="#a9cdc9" opacity=".8"/><path d="M${path(side(-.35))}" fill="none" stroke="#7fa4ac" stroke-width="22" stroke-dasharray="2.5 15" opacity=".5"/><path d="M${path(side(.55))}" fill="none" stroke="#fff" stroke-width="7" opacity=".9" filter="url(#b4)"/>
 <path d="M748 122C724 100 690 100 660 122C640 136 604 150 600 162C604 176 636 172 662 170C690 186 728 180 744 164Z" fill="#e4f6ee"/><path d="M602 166C630 166 656 160 678 154L662 172C640 176 616 178 602 166Z" fill="#8a6fa8"/><path d="M658 132q15 -11 31 -3q-14 12 -31 3Z" fill="#6c4a96"/><path d="M612 173l-28 18l-15 -3M584 191l-5 14" fill="none" stroke="#b98ad0" stroke-width="3" stroke-linecap="round"/></g>`;
 s+=`<ellipse cx="820" cy="360" rx="520" ry="50" fill="#e8f6f2" opacity=".5" filter="url(#b30)"/>`;
 // lake
 s+=`<rect y="440" width="${W}" height="280" fill="url(#lake)"/>`;
 s+=Array.from({length:70},()=>{const x=r()*W,y=450+r()*220;return`<path d="M${f(x)} ${f(y)}h${f(20+r()*70)}" stroke="#d9efee" stroke-width="2" opacity="${f(.1+r()*.25)}"/>`}).join('');
 // bridge
 const deck='M520 560C660 550 740 478 860 472L1000 472C1110 478 1190 540 1320 546';
 s+=`<path d="${deck}L1320 640L1150 640C1140 520 940 500 850 530C790 550 750 590 740 640L520 640Z" fill="#352c55"/><path d="M740 640C750 590 790 550 850 530C940 500 1140 520 1150 640" fill="none" stroke="#a9a2cc" stroke-width="9"/><path d="${deck}" fill="none" stroke="#b9b6da" stroke-width="12"/>`;
 const yAt=x=>x<860?560-(x-520)/340*88-Math.sin((x-520)/340*Math.PI)*4:x<1000?472:472+(x-1000)/320*74;
 let rail='';for(let x=545;x<1300;x+=46){const y=yAt(x);rail+=`<path d="M${x} ${f(y)}v-40" stroke="#4a3f74" stroke-width="10"/><circle cx="${x}" cy="${f(y-44)}" r="7" fill="#4a3f74"/>`}
 s+=`<path d="M545 ${f(yAt(545)-30)}${Array.from({length:17},(_,i)=>{const x=545+(i+1)*44;return`L${x} ${f(yAt(x)-30)}`}).join('')}" fill="none" stroke="#4a3f74" stroke-width="7"/>`+rail;
 s+=`<ellipse cx="925" cy="385" rx="130" ry="120" fill="#fff" opacity=".35" filter="url(#b30)"/>`;
 // lady in white
 s+=`<g transform="translate(920 474) scale(1.13) translate(-920 -474)"><g transform="translate(893 474)"><path d="M-16 -148C-30 -130 -26 -92 -30 -68C-36 -40 -48 -16 -62 2C-30 8 4 6 26 0C22 -40 18 -70 16 -96C20 -120 18 -142 6 -150Z" fill="#fbfaff" stroke="#4a3f74" stroke-width="2.5"/><path d="M-8 -140C-14 -116 -6 -98 10 -96L34 -112L32 -124L10 -114C6 -126 6 -138 -2 -146Z" fill="#f1edfb" stroke="#4a3f74" stroke-width="2"/><path d="M-17 -96Q0 -90 16 -96L15 -87Q0 -82 -17 -87Z" fill="#8b5fc0"/><path d="M-12 -90C-18 -60 -30 -30 -40 -6M2 -86C4 -56 2 -30 -4 0" fill="none" stroke="#a79fd0" stroke-width="2"/>
 <ellipse cx="-1" cy="-163" rx="12.5" ry="14.5" fill="#f1dccd"/><path d="M11 -170C6 -183 -12 -182 -15 -168C-18 -150 -16 -128 -26 -104C-12 -112 -8 -134 -9 -152C-6 -168 2 -170 11 -170Z" fill="#1d1630"/><circle cx="-8" cy="-180" r="8" fill="#1d1630"/><path d="M-16 -184l18 4" stroke="#cbb6f0" stroke-width="2.5"/></g>`;
 // scholar
 s+=`<g transform="translate(964 474)"><path d="M-10 -154C-22 -140 -20 -100 -22 -70L-30 0C-8 5 16 5 34 0L22 -80C24 -110 22 -140 12 -154Z" fill="#3d2a6b" stroke="#d8cff5" stroke-width="2"/><path d="M-8 -146C-14 -120 -16 -106 -30 -110L-42 -120L-38 -128L-22 -118C-20 -132 -18 -142 -6 -150Z" fill="#4b3580" stroke="#d8cff5" stroke-width="1.5"/><path d="M-18 -90h38v8h-38Z" fill="#9fd8c4"/><path d="M-3 -154L2 -108L6 -154" fill="none" stroke="#e9e4fb" stroke-width="3"/>
 <ellipse cx="0" cy="-168" rx="12.5" ry="14.5" fill="#ecd3c0"/><path d="M-13 -170C-14 -188 14 -188 13 -168L10 -158C10 -170 2 -176 -13 -170Z" fill="#1d1630"/><path d="M-12 -178L-10 -194L11 -194L13 -178Z" fill="#2c1f52"/><path d="M11 -190q14 6 14 26" fill="none" stroke="#2c1f52" stroke-width="5"/></g>`;
 // umbrella
 let um=`<path d="M-108 0Q-60 -62 0 -68Q60 -62 108 0Q90 -10 72 0Q54 -10 36 0Q18 -10 0 0Q-18 -10 -36 0Q-54 -10 -72 0Q-90 -10 -108 0Z" fill="url(#um)" stroke="#3b1f5e" stroke-width="2.5"/>`;
 um+=[-72,-36,0,36,72].map(x=>`<path d="M0 -68Q${x*.7} -44 ${x} 0" fill="none" stroke="#f0e2ff" stroke-width="1.4" opacity=".7"/>`).join('');
 s+=`<path d="M927 362L925 358M925 298L926 360" stroke="#3b1f5e" stroke-width="4" stroke-linecap="round"/><g transform="translate(925 300)">${um}<path d="M0 -68v-10" stroke="#3b1f5e" stroke-width="5"/></g></g>`;
 // lotus
 const pad=(x,y,k,c)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})"><ellipse rx="52" ry="14" fill="${c}"/><path d="M0 0L40 -9M0 0L-44 -6M0 0L10 13M0 0L-20 12" stroke="#a9d8c4" stroke-width="1.5" opacity=".45"/></g>`;
 const bloom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0v34" stroke="#2f5b58" stroke-width="4"/><circle cy="-14" r="34" fill="#f1d6ff" opacity=".35" filter="url(#b10)"/>${[-62,62,-32,32,0].map(a=>`<path d="M0 0C-13 -14 -10 -30 0 -40C10 -30 13 -14 0 0Z" transform="rotate(${a})" fill="url(#pet)" stroke="#8b5fc0" stroke-width="1"/>`).join('')}</g>`;
 for(let i=0;i<46;i++){const y=585+r()*130,x=r()*1320-20;s+=pad(x,y,.5+(y-560)/200,['#2e5c5a','#23494d','#3a6f67'][i%3])}
 s+=bloom(680,610,1.1)+bloom(1035,628,1.45)+bloom(1175,596,.95)+bloom(820,668,1.2)+bloom(560,585,.7);
 // willows
 const willow=(x0,y0,n,len,c,seed)=>{const q=rng(seed);let o='';for(let i=0;i<n;i++){const x=x0+(q()-.5)*170,y=y0+q()*60,L=len*(.45+q()*.65),sw=-20-q()*40;o+=`<path d="M${f(x)} ${f(y)}q${f(sw*.2)} ${f(L*.5)} ${f(sw)} ${f(L)}" fill="none" stroke="${c}" stroke-width="2"/>`;for(let t=.1;t<1;t+=.055){const px=x+2*(1-t)*t*sw*.2+t*t*sw,py=y+2*(1-t)*t*L*.5+t*t*L,d=q()<.5?-1:1;o+=`<path d="M${f(px)} ${f(py)}q${f(d*9)} ${f(3)} ${f(d*7)} ${f(18)}q${f(-d*9)} ${f(-5)} ${f(-d*7)} ${f(-18)}Z" fill="${c}"/>`}}return o};
 s+=`<path d="M1300 -10C1220 20 1180 30 1120 20M1290 -10C1280 140 1290 300 1310 480" fill="none" stroke="#1f3a44" stroke-width="30" stroke-linecap="round"/>`+willow(1215,-20,18,400,'#2c5257',3)+willow(90,-60,16,330,'#31535c',5)+willow(330,-70,8,230,'#4a6e78',8);
 s+=`<g stroke="#f2ffff" stroke-width="1.4" opacity=".4">${Array.from({length:170},()=>{const x=r()*(W+100),y=r()*H,l=14+r()*24;return`<path d="M${f(x)} ${f(y)}l${f(-l*.22)} ${f(l)}"/>`}).join('')}</g>`;
 s+=Array.from({length:30},()=>`<ellipse cx="${f(r()*W)}" cy="${f(r()*600)}" rx="4" ry="2.4" fill="#f3dcff" opacity="${f(.4+r()*.4)}" transform="rotate(0)"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3566"/><stop offset=".35" stop-color="#7b7cab"/><stop offset=".65" stop-color="#cfe6da"/></linearGradient><linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dbfc0"/><stop offset=".45" stop-color="#47687a"/><stop offset="1" stop-color="#171f3a"/></linearGradient><linearGradient id="um" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79df0"/><stop offset="1" stop-color="#7340a8"/></linearGradient><linearGradient id="pet" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c99ae8"/></linearGradient>`;
 return frame('tv-myth',s,{zh:'神话剧',en:'MYTH DRAMAS',seal:'仙缘',shade:'#140f2c'},defs)}
export default scene();
