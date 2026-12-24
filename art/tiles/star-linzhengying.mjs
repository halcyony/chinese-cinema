import {W,H,rng,f,ridge,poly,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(8),c='#0b0620';let s=`<rect width="${W}" height="${H}" fill="url(#wall)"/>`;
 // doorway with night sky and moon
 const D='M610 640V190Q610 56 870 56Q1130 56 1130 190V640Z';
 s+=`<clipPath id="door"><path d="${D}"/></clipPath><g clip-path="url(#door)"><rect x="600" y="40" width="540" height="620" fill="url(#sky)"/><circle cx="868" cy="245" r="230" fill="#8f86ff" opacity=".55" filter="url(#b70)"/><circle cx="868" cy="245" r="150" fill="url(#moon)"/><path d="${poly(ridge(14,470,120))}" fill="#2b2170"/><path d="${poly(ridge(19,540,70))}" fill="#18104a"/>${roof(690,452,105,56,'#18104a')}<rect x="640" y="450" width="100" height="120" fill="#18104a"/></g>`;
 s+=`<path d="${D}" fill="none" stroke="${c}" stroke-width="30"/><path d="M588 640V188Q588 34 870 34Q1152 34 1152 188V640" fill="none" stroke="#6a55b0" stroke-width="3" opacity=".6"/>`;
 // door leaves with lattice
 for(const x of[490,1160]){s+=`<rect x="${x}" y="110" width="96" height="540" fill="#140b33"/><g stroke="#4a3a8c" stroke-width="3" opacity=".75">`;for(let y=140;y<400;y+=36)s+=`<path d="M${x+12} ${y}h72"/>`;for(let k=12;k<=84;k+=24)s+=`<path d="M${x+k} 140v252"/>`;s+=`<path d="M${x+12} 430h72v160h-72z" fill="none"/></g>`}
 s+=lan(440,170,.9)+lan(1240,190,.9);
 s+=`<rect y="610" width="${W}" height="110" fill="${c}"/><ellipse cx="900" cy="618" rx="340" ry="34" fill="#c98a4a" opacity=".55" filter="url(#b10)"/>`;
 // swirling paper slips
 const slip=(x,y,a,k)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(k)})"><rect x="-15" y="-36" width="30" height="72" fill="#ffc93d" opacity=".55" filter="url(#b10)"/><path d="M-13 -36Q0 -30 13 -36L14 36Q0 30 -14 36Z" fill="#ffd75a"/><path d="M-6 -24h12M0 -24v10M-7 -8h14v10h-14zM-6 10q12 0 0 8t6 8" fill="none" stroke="#b3241a" stroke-width="2.6"/></g>`;
 const ring=[];for(let i=0;i<15;i++){const a=i/15*Math.PI*2+.2;ring.push({x:850+Math.cos(a)*285+(r()-.5)*24,y:330+Math.sin(a)*150-Math.cos(a)*55+(r()-.5)*20,a,k:.72+.34*(Math.sin(a)+1)/2})}
 s+=`<ellipse cx="850" cy="330" rx="292" ry="152" transform="rotate(-11 850 330)" fill="none" stroke="#ffd75a" stroke-width="3" stroke-dasharray="90 50 150 70" opacity=".45" filter="url(#b4)"/>`;
 s+=ring.filter(p=>Math.sin(p.a)<0).map(p=>slip(p.x,p.y,p.a*57+90+(r()-.5)*40,p.k)).join('');
 // priest, sword raised
 s+=`<g transform="translate(790 612)" fill="${c}">
 <path d="M-30 -236C-52 -224 -54 -170 -56 -120L-78 -8Q-20 6 66 -6L44 -120C44 -170 42 -220 18 -236Z"/>
 <path d="M14 -228C40 -232 58 -240 76 -264L92 -292L108 -282L98 -244C92 -212 78 -190 62 -180C58 -196 46 -202 30 -198Z"/>
 <circle cx="103" cy="-293" r="10"/>
 <path d="M96 -292L108 -304L182 -408L190 -412L188 -402L116 -297L108 -286Z" fill="#c9883a"/><path d="M90 -308L122 -284" stroke="#c9883a" stroke-width="7" stroke-linecap="round"/>
 <path d="M-24 -228C-52 -220 -74 -196 -88 -168L-70 -108C-62 -130 -52 -146 -34 -156Z"/>
 <path d="M-72 -172L-20 -186L-12 -202L-24 -206L-30 -196Z"/>
 <ellipse cx="-4" cy="-258" rx="21" ry="23"/>
 <path d="M-30 -272L-26 -296L-10 -288L-4 -306L2 -288L18 -296L22 -272Q-4 -264 -30 -272Z"/><path d="M-24 -266Q-46 -250 -50 -220Q-34 -232 -20 -250Z"/>
 <path d="M-18 -234L-4 -200L12 -234M-4 -200V-20" fill="none" stroke="#ffd75a" stroke-width="5" opacity=".85"/>
 <path d="M-48 -134Q0 -122 45 -134" fill="none" stroke="#ffd75a" stroke-width="7" opacity=".8"/></g>`;
 // altar
 s+=`<ellipse cx="1015" cy="470" rx="200" ry="110" fill="#ffb63d" opacity=".5" filter="url(#b30)"/><g fill="${c}"><rect x="896" y="512" width="270" height="20" rx="4"/><path d="M914 532h234l-6 100h-18l-4 -60q-92 -20 -178 0l-4 60h-18z"/></g><path d="M958 532h146v62q-12 20 -24 0q-12 20 -25 0q-12 20 -24 0q-12 20 -25 0q-12 20 -24 0q-12 20 -24 0z" fill="#d99a1c"/><path d="M896 514h270M966 548h130" stroke="#ffd75a" stroke-width="3" opacity=".8"/>`;
 const candle=(x,h)=>`<rect x="${x-8}" y="${512-h}" width="16" height="${h}" fill="#d2301c"/><circle cx="${x}" cy="${490-h}" r="30" fill="#ffc93d" opacity=".8" filter="url(#b10)"/><path d="M${x} ${466-h}q14 22 0 40q-14 -18 0 -40z" fill="#ffe58a"/><path d="M${x} ${486-h}q6 10 0 18q-6 -8 0 -18z" fill="#fff"/>`;
 s+=candle(924,66)+candle(1140,66);
 // incense burner and bell
 s+=`<path d="M990 478h80q2 26 -20 34h-40q-22 -8 -20 -34zM984 472h92v10h-92z" fill="${c}"/><path d="M986 475h88" stroke="#ffd75a" stroke-width="2.5"/>`;
 for(const x of[1014,1030,1046])s+=`<path d="M${x} 472v-48" stroke="#8a2c20" stroke-width="3"/><circle cx="${x}" cy="423" r="3.5" fill="#ff8a3d"/><path d="M${x} 418q-20 -26 0 -52t2 -54" fill="none" stroke="#d9d2ff" stroke-width="4" opacity=".4" filter="url(#b4)"/>`;
 s+=`<path d="M1092 512q2 -34 18 -36q16 2 18 36zM1106 478v-14h8v14z" fill="#e0a63a"/><circle cx="1110" cy="462" r="7" fill="none" stroke="#e0a63a" stroke-width="3"/>`;
 s+=ring.filter(p=>Math.sin(p.a)>=0&&!(p.x>690&&p.x<900&&p.y>350)).map(p=>slip(p.x,p.y,p.a*57+90+(r()-.5)*40,p.k)).join('');
 for(let i=0;i<70;i++)s+=`<circle cx="${f(380+r()*860)}" cy="${f(r()*600)}" r="${f(1+r()*2.2)}" fill="#ffe59a" opacity="${f(.2+r()*.6)}"/>`;
 const defs=lanDef+`<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1046"/><stop offset="1" stop-color="#2a1a62"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2184"/><stop offset=".75" stop-color="#7d6ad8"/></linearGradient><radialGradient id="moon"><stop offset="0" stop-color="#fffbe4"/><stop offset=".85" stop-color="#ffeeb4"/><stop offset="1" stop-color="#ffd97c"/></radialGradient>`;
 return frame('star-linzhengying',s,{zh:'林正英',en:'LAM CHING-YING',seal:'茅山',shade:'#070316'},defs)}
export default t();
