import {W,H,rng,f,frame,roof,limb,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(63);const c='#07201f',O='#f5761c',rim='stroke="#eaff9a" stroke-width="2"';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 for(let i=0;i<22;i++){const a=i/22*Math.PI*2,x=880,y=250;s+=`<path d="M${x} ${y}L${f(x+Math.cos(a)*1100)} ${f(y+Math.sin(a)*1100)}L${f(x+Math.cos(a+.12)*1100)} ${f(y+Math.sin(a+.12)*1100)}Z" fill="#f4ffb0" opacity=".14"/>`}
 s+=`<circle cx="880" cy="260" r="190" fill="#fbffc8" opacity=".85" filter="url(#b30)"/>`;
 // old town behind
 for(let x=-20,i=0;x<1300;i++){const w=120+r()*60,y=330+r()*60;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w-8)}" height="300" fill="#3fa99a" opacity=".75"/>`+roof(x+w/2-4,y+4,w*.62,44,'#2b857d');x+=w}
 const house=(x,w,y,col,awn=true)=>{let o=`<rect x="${x}" y="${y}" width="${w}" height="${600-y}" fill="${col}"/>`+roof(x+w/2,y+6,w*.66,56,'#0c3b39');for(let k=0;k<3;k++){const wx=x+22+k*(w-44)/3;o+=`<rect x="${f(wx)}" y="${y+28}" width="${f((w-44)/3-14)}" height="52" fill="#ffd36a" opacity=".85"/><path d="M${f(wx+(w-44)/6-7)} ${y+28}v52M${f(wx)} ${y+54}h${f((w-44)/3-14)}" stroke="${col}" stroke-width="4"/>`}
  o+=`<rect x="${x+20}" y="${y+150}" width="${w-40}" height="150" fill="#08292a"/>`;for(let k=0;k<8&&awn;k++){const a=x-6+k*(w+12)/8,b=(w+12)/8;o+=`<path d="M${f(a)} ${y+108}h${f(b)}l4 36q${f(-b/2-2)} 16 ${f(-b-4)} 0z" fill="${k%2?'#fff0c2':O}"/>`}return o};
 s+=house(380,260,292,'#14625d')+house(1060,260,262,'#176a60',false);
 const board=(x,y,txt)=>`<rect x="${x}" y="${y}" width="96" height="42" rx="4" fill="#7a2408" stroke="#ffd36a" stroke-width="3"/><text x="${x+48}" y="${y+31}" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="900" font-size="28" fill="#fff0c2">${txt}</text>`;
 s+=board(462,388,'药材')+board(1166,288,'酒家');
 s+=`<path d="M360 40Q760 150 1290 30" stroke="${c}" stroke-width="3" fill="none"/>`+lan(620,135,.62)+lan(1140,126,.7);
 s+=`<path d="M-20 590H1300V740H-20Z" fill="url(#road)"/>`;
 for(let y=604,k=0;y<720;y+=26,k++)for(let x=(k%2)*50-20;x<1300;x+=100)s+=`<path d="M${x} ${y}h72" stroke="#9fe0b0" stroke-width="2" opacity=".22"/>`;
 // jars
 const jar=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 -82Q-54 -68 -52 -40Q-48 -10 -28 0H28Q48 -10 52 -40Q54 -68 22 -82Z" fill="url(#jar)" stroke="#3a1204" stroke-width="3"/><rect x="-24" y="-92" width="48" height="12" rx="4" fill="#d8321c"/><path d="M-22 -86h44" stroke="#ffd36a" stroke-width="2"/><path d="M0 -66L22 -44L0 -22L-22 -44Z" fill="#d8321c"/><path d="M-10 -44L0 -54L10 -44L0 -34Z" fill="#ffd36a"/><path d="M-36 -62Q-46 -44 -38 -24" stroke="#ffd9a0" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
 s+=`<ellipse cx="840" cy="604" rx="180" ry="16" fill="#02100f" opacity=".6"/>`;
 s+=jar(736,602,1)+jar(842,602,1)+jar(948,602,1)+jar(789,512,.98)+jar(895,512,.98)+`<g transform="rotate(-6 842 423)">${jar(842,424,.95)}</g>`;
 // pupil: standing on one leg
 const cup=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-13 -18H13Q11 -2 6 0H-6Q-11 -2 -13 -18Z" fill="#fffbe8" stroke="#0e5450" stroke-width="2.5"/><path d="M-11 -12h22" stroke="#1aa39a" stroke-width="3"/></g>`;
 s+=`<g transform="translate(838 338)">
 <path d="M-9 -80L-2 -44L0 -4L-9 4H14L10 -6L12 -46L12 -80Z" fill="${c}" ${rim}/>
 <path d="M4 -84L44 -82Q56 -80 54 -66L44 -32L52 -24L36 -20L32 -32L36 -62L2 -64Z" fill="${c}" ${rim}/>
 <path d="M-13 -138Q2 -146 17 -138L14 -76Q2 -70 -12 -76Z" fill="${O}" ${rim}/><path d="M-12 -92h27v11h-27z" fill="${c}"/>
 <path d="M-10 -138L-52 -136L-98 -144Q-108 -142 -106 -134L-52 -122L-8 -120Z" fill="${c}" ${rim}/><path d="M14 -138L56 -136L102 -144Q112 -142 110 -134L56 -122L12 -120Z" fill="${c}" ${rim}/>
 <path d="M-12 -138L-42 -136L-40 -122L-9 -119ZM16 -138L46 -136L44 -122L13 -119Z" fill="${O}"/>
 <path d="M-3 -140h11v-9h-11z" fill="${c}"/><ellipse cx="2" cy="-159" rx="14" ry="16" fill="${c}" ${rim}/>
 </g>`+cup(840,162,-5)+cup(758,200,-8)+cup(736,197,6)+cup(922,200,8)+cup(944,197,-6);
 s+=`<g stroke="#fffbe8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M798 154q-10 10 -4 22M883 154q10 10 4 22M716 160l-8 -10M964 160l8 -10M790 318q-10 8 -8 20M896 318q10 8 8 20"/></g>`+cup(712,252,-48)+`<path d="M712 214v-16M724 220l6 -14" stroke="#fffbe8" stroke-width="2.5" stroke-linecap="round"/>`;
 // old master lounging on a bench
 s+=`<g transform="translate(1128 596) scale(1.12)">
 <ellipse cx="0" cy="8" rx="150" ry="13" fill="#02100f" opacity=".6"/>
 <path d="M-128 -58H128V-42H-128ZM-112 -42L-122 8H-104L-96 -42ZM96 -42L104 8H122L112 -42Z" fill="#3a1a08" stroke="#ffb05a" stroke-width="2"/>
 <path d="M-30 -92Q-74 -126 -100 -108L-116 -66L-134 -60L-132 -48L-102 -54L-84 -92L-40 -60Z" fill="${c}" ${rim}/>
 <path d="M-44 -58Q-52 -110 -6 -122Q20 -168 62 -158Q96 -144 92 -104L96 -58Z" fill="#14505c" ${rim}/>
 <path d="M-30 -64Q-30 -108 10 -112Q44 -104 40 -62Z" fill="#f0b98a"/><path d="M-36 -62Q10 -50 76 -66" stroke="${O}" stroke-width="12" fill="none"/>
 <path d="M-44 -62L-104 -34L-106 4L-128 10L-126 20L-84 14L-82 -26L-14 -46Z" fill="${c}" ${rim}/>
 <path d="M72 -148Q112 -128 108 -88L116 -60H94L86 -94L62 -120Z" fill="#14505c" ${rim}/>
 <circle cx="36" cy="-178" r="27" fill="#f0b98a"/><path d="M18 -200Q42 -216 62 -192Q72 -174 60 -160Q58 -184 38 -194Z" fill="#e9f2ee"/><circle cx="56" cy="-204" r="11" fill="#e9f2ee"/>
 <path d="M12 -172Q-2 -160 -4 -138Q12 -148 20 -142Q22 -126 38 -122Q36 -142 56 -158Q34 -154 12 -172Z" fill="#f4faf7"/><circle cx="12" cy="-176" r="8.5" fill="#e8361c"/>
 <path d="M14 -188l12 -3" stroke="#f4faf7" stroke-width="5" stroke-linecap="round"/>
 <path d="M66 -146Q40 -120 -4 -124L-36 -130L-32 -148L4 -144L48 -158Z" fill="#14505c" ${rim}/>
 <g transform="translate(-60 -126) rotate(48)"><circle cy="14" r="25" fill="url(#jar)" stroke="#3a1204" stroke-width="3"/><circle cy="-18" r="15" fill="url(#jar)" stroke="#3a1204" stroke-width="3"/><rect x="-5" y="-42" width="10" height="11" fill="#3a1a08"/><path d="M-12 -7h24" stroke="#d8321c" stroke-width="7"/></g>
 <circle cx="-38" cy="-134" r="11" fill="#f0b98a"/></g>`;
 // melons
 const melon=(x,y,k,a)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="28" rx="34" ry="6" fill="#02100f" opacity=".55"/><g transform="rotate(${a})"><circle r="30" fill="#5cc43a" stroke="#0d3b12" stroke-width="3"/><path d="M-22 -18Q-6 0 -20 20M-4 -29Q14 0 -2 29M16 -24Q32 0 18 23" stroke="#146b22" stroke-width="6" fill="none"/></g></g>`;
 s+=melon(1000,630,1,20)+melon(748,652,.9,-35)+melon(880,672,1.15,60)+`<path d="M934 620h28M928 634h30M804 662h20M796 676h26" stroke="#eaff9a" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
 s+=`<g transform="translate(1160 668)"><path d="M-44 0A44 44 0 0 0 44 0Z" fill="#146b22"/><path d="M-37 0A37 37 0 0 0 37 0Z" fill="#ff5a3c"/><path d="M-18 12h2M0 20h2M18 12h2M2 8h2" stroke="#2a0904" stroke-width="5" stroke-linecap="round"/></g>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(360+r()*900)}" cy="${f(r()*620)}" r="${f(1+r()*3)}" fill="#fbffd0" opacity="${f(.2+r()*.5)}"/>`;
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b6e70"/><stop offset=".45" stop-color="#35c3ae"/><stop offset=".8" stop-color="#d4f56a"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e7a5c"/><stop offset="1" stop-color="#05201e"/></linearGradient><radialGradient id="jar" cx=".4" cy=".35"><stop offset="0" stop-color="#ffb13d"/><stop offset=".6" stop-color="#d9600f"/><stop offset="1" stop-color="#6e2404"/></radialGradient>`;
 return frame('hk-kungfucomedy',s,{zh:'功夫喜剧',en:'KUNG FU COMEDY',seal:'谐趣',shade:'#021615'},defs)}
export default t();
