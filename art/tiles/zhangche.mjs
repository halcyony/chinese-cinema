import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(29),c='#161c24';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="905" cy="270" r="270" fill="#f08a80" opacity=".45" filter="url(#b70)"/><circle cx="905" cy="270" r="168" fill="url(#sun)"/>`;
 s+=`<path d="M560 330Q820 306 1190 328Q900 346 560 330ZM720 372Q960 356 1240 372Q960 386 720 372Z" fill="#8b98a8" opacity=".65" filter="url(#b4)"/>`;
 s+=`<path d="${poly(ridge(3,420,150))}" fill="#7d8b9c"/><path d="${poly(ridge(14,470,110))}" fill="#55647a"/><ellipse cx="700" cy="490" rx="700" ry="30" fill="#cfd8e2" opacity=".5" filter="url(#b30)"/>`;
 // bare trees far
 const tree=(x,y,k)=>{let o=`M${x} ${y}v${-70*k}`;for(let i=0;i<5;i++){const h=y-(22+i*11)*k;o+=`M${x} ${f(h)}l${f((i%2?1:-1)*(26-i*3)*k)} ${f(-20*k)}`}return`<path d="${o}" stroke="#3b485a" stroke-width="${3*k}" fill="none" stroke-linecap="round"/>`};
 s+=tree(668,500,1)+tree(700,506,.7)+tree(1190,492,1.3)+tree(1232,500,.9);
 s+=`<path d="M-20 520Q300 470 620 530T1300 500V740H-20Z" fill="url(#snow)"/><path d="M-20 612Q420 560 860 626T1300 590V740H-20Z" fill="url(#snow2)"/>`;
 // broken spears
 const spear=(x,y,a,len,tip)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-4 0L-3 ${-len}L1 ${-len-10}L3 ${-len+3}L4 0Z" fill="${c}"/>${tip?`<path d="M0 ${-len-44}Q13 ${-len-14} 0 ${-len}Q-13 ${-len-14} 0 ${-len-44}Z" fill="${c}"/><path d="M-9 ${-len+2}Q-16 ${-len+22} -22 ${-len+26}Q-4 ${-len+22} 0 ${-len+8}Q6 ${-len+24} 14 ${-len+22}L8 ${-len}Z" fill="#7e1018"/>`:''}</g><ellipse cx="${x}" cy="${y}" rx="24" ry="6" fill="#f2f5f9"/>`;
 s+=spear(690,556,-24,128,1)+spear(742,566,16,62,0)+spear(1105,552,27,150,1)+spear(1180,578,-14,74,0)+spear(1040,540,8,48,0);
 s+=`<path d="M1105 606l90 -16l2 7l-88 18Z M720 612l-70 18l-2 -7l68 -20Z" fill="${c}"/><path d="M1197 588l34 0l-30 13Z" fill="${c}"/>`;
 // banner from hilt
 s+=`<g><path d="M904 258C968 214 1010 266 1072 244S1168 196 1242 214L1196 236L1256 254L1188 262L1228 296C1160 276 1130 322 1068 326L1092 304L1032 330S970 304 914 318Z" fill="#b3121c"/><path d="M908 268C970 236 1012 292 1076 272S1160 228 1206 232C1140 250 1124 296 1052 300S966 270 910 292Z" fill="#e0303a" opacity=".75"/><path d="M914 314C970 300 1000 322 1036 328S1000 352 966 340S930 330 912 336Z" fill="#7e0c16"/></g>`;
 // sword
 s+=`<g transform="translate(896 582) rotate(-4)"><path d="M-17 -296L17 -296L14 -40L0 6L-14 -40Z" fill="url(#bl)"/><path d="M0 -292V-10" stroke="#3d4a5c" stroke-width="4"/><path d="M-60 -300Q-46 -318 -16 -316H16Q46 -318 60 -300Q40 -298 16 -294H-16Q-40 -298 -60 -300Z" fill="${c}"/><rect x="-10" y="-384" width="20" height="70" fill="${c}"/><path d="M-10 -372l20 10M-10 -356l20 10M-10 -340l20 10" stroke="#b3121c" stroke-width="5"/><circle cy="-396" r="15" fill="none" stroke="${c}" stroke-width="9"/><path d="M-10 -404Q-40 -420 -30 -380Q-24 -390 -18 -388Q-30 -404 -8 -396Z" fill="#b3121c"/></g>`;
 s+=`<path d="M834 590Q868 564 896 574Q930 562 968 590Q900 600 834 590Z" fill="#f4f6fa"/>`;
 // blood red drops and footprints
 for(let i=0;i<14;i++)s+=`<ellipse cx="${f(830+r()*180)}" cy="${f(598+r()*40)}" rx="${f(2+r()*6)}" ry="${f(1+r()*2.5)}" fill="#9e1019" opacity=".85"/>`;
 // snow
 for(let i=0;i<260;i++){const x=r()*1400-60,y=r()*H,l=6+r()*22;s+=`<path d="M${f(x)} ${f(y)}l${f(l)} ${f(l*.45)}" stroke="#fff" stroke-width="${f(1+r()*2)}" stroke-linecap="round" opacity="${f(.25+r()*.6)}"/>`}
 for(let i=0;i<16;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*H)}" r="${f(5+r()*9)}" fill="#fff" opacity="${f(.18+r()*.3)}" filter="url(#b4)"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27313f"/><stop offset=".4" stop-color="#66758a"/><stop offset=".7" stop-color="#c4ccd6"/></linearGradient><radialGradient id="sun"><stop offset="0" stop-color="#ffd2c4"/><stop offset="1" stop-color="#ea7f78"/></radialGradient><linearGradient id="snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef5"/><stop offset=".5" stop-color="#93a2b6"/></linearGradient><linearGradient id="snow2" x1="0" y1="0" x2="1" y2="0"><stop offset=".1" stop-color="#2c3748"/><stop offset=".7" stop-color="#b4c0d0"/></linearGradient><linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset=".45" stop-color="#eef3f8"/><stop offset=".55" stop-color="#5d6c80"/></linearGradient>`;
 return frame('zhangche',s,{zh:'张彻',en:'CHANG CHEH',seal:'阳刚',shade:'#0a0e15'},defs)}
export default t();
