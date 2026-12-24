import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(13),c='#02090d',vx=840;let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 // far buildings in fog
 for(let x=600;x<1100;x+=62){const h=120+r()*190;s+=`<rect x="${x}" y="${f(480-h)}" width="56" height="${f(h)}" fill="#1d5564" opacity=".75"/>`}
 s+=`<rect y="300" width="${W}" height="240" fill="#8fd0d8" opacity=".35" filter="url(#b30)"/>`;
 // ground
 s+=`<path d="M700 470H990L1420 740H180Z" fill="url(#road)"/><rect y="470" width="${W}" height="250" fill="#07171d" opacity=".35"/>`;
 // alley walls
 s+=`<path d="M-20 -20H560L720 140V480L470 740H-20Z" fill="url(#wl)"/><path d="M1300 -20H1150L1000 150V480L1190 740H1300Z" fill="url(#wr)"/>`;
 s+=`<path d="M560 -20L720 140V480L470 740M1150 -20L1000 150V480L1190 740" fill="none" stroke="#5fb8c4" stroke-width="3" opacity=".45"/>`;
 for(let y=30;y<640;y+=34)for(let x=(y%68?20:56);x<520;x+=104)if(r()<.5)s+=`<rect x="${x}" y="${y}" width="${f(36+r()*36)}" height="11" fill="#4a93a0" opacity=".12"/>`;
 // windows: dark ones and one lit
 const win=(x,y,w,h,k)=>`<path d="M${x} ${y}l${w} ${k}v${h}l${-w} ${-k*.5}z" fill="#0d2d37" stroke="#2f6873" stroke-width="3"/>`;
 s+=win(130,90,80,130,14)+win(310,120,66,115,18)+win(590,140,48,86,36)+win(1180,60,70,120,-34)+win(1030,300,40,80,-24);
 s+=`<circle cx="1062" cy="170" r="70" fill="#d8f4ee" opacity=".3" filter="url(#b30)"/><path d="M1034 142L1092 108V196L1034 224Z" fill="#cdeee8"/><path d="M1063 125V210M1034 182L1092 150" stroke="#123a44" stroke-width="5"/><path d="M1030 226L1096 198v10l-66 28z" fill="#02090d"/><path d="M1064 214V172q-9 -2 -7 -15q7 -12 15 -2q4 11 -3 17q14 4 15 28v3z" fill="#123a44"/>`;
 // pipes and wire
 s+=`<path d="M430 -20V360q0 20 20 24h30M1120 -20V330" fill="none" stroke="${c}" stroke-width="14"/><path d="M520 60Q820 130 1100 40" fill="none" stroke="${c}" stroke-width="3"/>`;
 // lamp light
 s+=`<path d="M868 160L690 610H1070Z" fill="url(#beam)"/><circle cx="868" cy="155" r="130" fill="#ffae33" opacity=".6" filter="url(#b30)"/><ellipse cx="880" cy="606" rx="210" ry="40" fill="#ffb648" opacity=".55" filter="url(#b10)"/>`;
 s+=`<path d="M966 612V122Q964 92 926 92Q880 92 869 128" fill="none" stroke="${c}" stroke-width="11"/><path d="M950 612h32l-6 -40h-20z" fill="${c}"/><path d="M844 152Q848 122 868 122Q890 122 894 152Z" fill="${c}"/><ellipse cx="869" cy="154" rx="22" ry="9" fill="#ffe2a0"/>`;
 // long shadow
 s+=`<path d="M846 606L882 606L760 668Q700 700 666 694Q650 684 676 674L730 660Z" fill="#000" opacity=".55" filter="url(#b4)"/>`;
 // detective, three-quarter from behind, collar up
 s+=`<g transform="translate(866 606) scale(1.18)" fill="${c}" stroke="#ffbe5a" stroke-width="1.8" stroke-opacity=".8">
 <path d="M-20 -68L-22 -6L-32 0H-8L-6 -6L-2 -54L6 -6L5 0H28L18 -8L16 -68Z"/>
 <path d="M-16 -194C-36 -188 -40 -170 -40 -150L-48 -96L-38 -94L-27 -142L-28 -108L-44 -44Q0 -32 40 -46L26 -110L27 -142L38 -96L48 -99L40 -152C40 -172 34 -188 16 -194Z"/>
 <path d="M-14 -194L-18 -214L0 -200L18 -214L14 -194Q0 -188 -14 -194Z"/>
 <ellipse cy="-212" rx="15" ry="17"/><path d="M-36 -221Q0 -232 36 -221Q20 -214 0 -215Q-20 -214 -36 -221Z"/><path d="M-18 -222Q-19 -248 -7 -246Q0 -241 7 -246Q19 -248 18 -222Z"/>
 <path d="M-29 -126Q0 -118 28 -126M0 -186V-44" fill="none" stroke-opacity=".35"/></g>`;
 // footprints leading to the dropped hat
 const step=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="#000" opacity=".8" stroke="#6fc4cf" stroke-width="1.4" stroke-opacity=".7"><ellipse rx="13" ry="6"/><ellipse cx="19" rx="6" ry="5"/></g>`;
 s+=step(812,628,.75,168)+step(778,625,.8,172)+step(746,646,.9,165)+step(706,640,.95,175)+step(668,664,1.05,160);
 s+=`<ellipse cx="592" cy="658" rx="80" ry="20" fill="#7fd0da" opacity=".35" filter="url(#b10)"/><g transform="translate(592 648) rotate(-12)"><path d="M-58 8Q0 -10 58 8Q34 24 0 22Q-34 24 -58 8Z" fill="#06131a" stroke="#9fe0e6" stroke-width="2"/><path d="M-32 8Q-34 -34 -12 -32Q0 -22 12 -32Q34 -34 32 8Q0 18 -32 8Z" fill="#06131a" stroke="#9fe0e6" stroke-width="2"/><path d="M-32 0Q0 10 32 0" fill="none" stroke="#e8a23c" stroke-width="5"/></g>`;
 // fog
 s+=`<g filter="url(#b30)" fill="#a5dce0"><ellipse cx="760" cy="470" rx="240" ry="30" opacity=".35"/><ellipse cx="1000" cy="560" rx="260" ry="26" opacity=".2"/><ellipse cx="520" cy="540" rx="220" ry="30" opacity=".18"/></g>`;
 s+=`<g stroke="#cfeff2" stroke-width="1.2" opacity=".28">${Array.from({length:130},()=>{const x=r()*W,y=r()*H,l=12+r()*22;return`<path d="M${f(x)} ${f(y)}l${f(-l*.18)} ${f(l)}"/>`}).join('')}</g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#041218"/><stop offset=".65" stop-color="#3a8894"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a909a"/><stop offset=".4" stop-color="#15363f"/><stop offset="1" stop-color="#040e12"/></linearGradient><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#030d11"/><stop offset="1" stop-color="#11343f"/></linearGradient><linearGradient id="wr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#030d11"/><stop offset="1" stop-color="#123843"/></linearGradient><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc050" stop-opacity=".65"/><stop offset="1" stop-color="#ffb040" stop-opacity=".12"/></linearGradient>`;
 return frame('tv-crime',s,{zh:'悬疑',en:'CRIME &amp; MYSTERY',seal:'迷案',shade:'#01070a'},defs)}
export default t();
