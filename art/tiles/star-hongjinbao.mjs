import {W,H,rng,f,ridge,poly,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(3),c='#1c0405';let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="820" cy="290" r="320" fill="#ff8a5c" opacity=".55" filter="url(#b70)"/><circle cx="820" cy="285" r="225" fill="url(#moon)"/>`;
 // far rooftops
 for(let x=-40;x<1320;x+=150){const y=420+r()*70;s+=`<g opacity=".8">${roof(x+75,y,100,42,'#7c1712')}<rect x="${x+15}" y="${y-2}" width="120" height="300" fill="#7c1712"/></g>`;if(r()<.7)s+=`<rect x="${f(x+40+r()*50)}" y="${f(y+22)}" width="18" height="24" fill="#ffc27a" opacity=".6"/>`}
 s+=`<rect y="520" width="${W}" height="200" fill="#3a0908"/>`;
 s+=`<ellipse cx="880" cy="600" rx="330" ry="90" fill="#ff7a3c" opacity=".75" filter="url(#b30)"/>`;
 // stall
 s+=`<g><rect x="1050" y="160" width="14" height="440" fill="${c}"/><rect x="1262" y="160" width="14" height="440" fill="${c}"/><rect x="1040" y="200" width="250" height="300" fill="#ffb35c" opacity=".35" filter="url(#b30)"/><rect x="1030" y="452" width="260" height="190" fill="#2a0706"/><rect x="1018" y="440" width="280" height="18" rx="4" fill="${c}"/>`;
 for(const[x,w]of[[1082,70],[1170,84]])s+=`<path d="M${x} 440L${x-6} 384H${x+w+6}L${x+w} 440Z" fill="${c}"/><ellipse cx="${x+w/2}" cy="384" rx="${w/2+9}" ry="8" fill="#4a0f0a"/>`;
 for(let i=0;i<6;i++){const x=1010+i*48;s+=`<path d="M${x} 150h48l8 66q-28 26 -56 0z" fill="${i%2?'#fbe7c4':'#d8361f'}"/>`}
 s+=`<path d="M1008 152L1040 112H1290V152Z" fill="${c}"/></g>`;
 const steam=(x,y,k)=>{let o='';for(let i=0;i<9;i++)o+=`<circle cx="${f(x+Math.sin(i*1.3)*16*k)}" cy="${f(y-i*24*k)}" r="${f((13+i*3.5)*k)}" fill="#fff0da" opacity="${f(.34-i*.032)}"/>`;return`<g filter="url(#b10)">${o}</g>`};
 s+=steam(1117,370,1)+steam(1212,370,1.15);
 s+=lan(1030,240,.85)+lan(330,120,.8)+lan(190,80,.6);
 s+=`<path d="M-20 40Q260 130 560 30M560 30Q800 120 1040 112" fill="none" stroke="${c}" stroke-width="3"/>`;
 // tables and stools
 const table=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><ellipse rx="100" ry="17"/><path d="M-100 0v10q100 30 200 0v-10z"/><path d="M-66 14L-84 120h14L-50 22ZM66 14L84 120h-14L50 22Z"/><path d="M-160 56h56l-4 10h-48zM-152 64l-8 58h10l10 -56ZM-114 64l8 58h-10l-10 -56Z"/><path d="M-70 -20q22 26 44 0z"/><path d="M20 -24q24 28 48 0z"/><ellipse rx="96" ry="13" fill="none" stroke="#ffcf9a" stroke-width="2" opacity=".55"/></g>`;
 s+=table(745,562,1)+table(975,600,.85);
 s+=steam(697,528,.6)+steam(1014,565,.5);
 // flying kick, stout fighter, kicking to the left
 s+=`<g transform="translate(860 292) scale(1.08)" fill="${c}">
 <path d="M-14 22C-60 24 -96 36 -132 50L-176 64L-170 92L-126 84C-84 80 -40 78 6 66Z"/>
 <path d="M-172 62L-196 54Q-208 54 -207 68L-200 112Q-192 120 -186 108L-183 92L-166 94Z"/>
 <path d="M34 30C62 46 72 68 62 90C44 98 16 104 -8 118L-22 96C-4 80 14 70 28 64L4 52Z"/>
 <path d="M-22 94L-44 106Q-52 116 -40 122L-8 122L-4 112Z"/>
 <path d="M-4 -86C38 -96 76 -70 74 -24C72 16 52 50 16 66C-6 74 -30 62 -34 40C-58 14 -56 -30 -34 -60C-26 -74 -16 -82 -4 -86Z"/>
 <path d="M-20 -62C-48 -62 -74 -52 -98 -34L-132 -48L-142 -30L-100 -6C-74 -16 -48 -24 -20 -28Z"/>
 <circle cx="-143" cy="-44" r="13"/>
 <path d="M48 -70C78 -84 94 -104 112 -130L134 -118C124 -84 100 -52 66 -38Z"/>
 <circle cx="126" cy="-134" r="13"/>
 <ellipse cx="4" cy="-108" rx="29" ry="31"/><path d="M-8 -86h34v20h-34z"/>
 <path d="M-40 26Q4 46 66 8L68 24Q16 62 -36 44Z" fill="#fbe7c4"/><path d="M52 24Q92 30 124 8Q104 42 60 40Z" fill="#fbe7c4"/>
 <path d="M-14 -82L6 -40L28 -84" fill="none" stroke="#fbe7c4" stroke-width="4"/></g>`;
 s+=`<g fill="none" stroke="#fff0da" stroke-linecap="round" opacity=".6"><path d="M960 330q50 -8 110 -34M950 380q44 0 88 -16" stroke-width="5"/></g>`;
 // flying bowls and chopsticks
 const bowl=(x,y,a,k)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-34 0Q-32 30 0 31Q32 30 34 0Z" fill="#fbe7c4"/><ellipse rx="34" ry="8" fill="#c22a17" stroke="#fbe7c4" stroke-width="3"/><path d="M-27 13Q0 22 27 13" stroke="#c22a17" stroke-width="4" fill="none"/><path d="M-10 29h20v6h-20z" fill="#fbe7c4"/><path d="M-18 -5q6 -22 20 -10q14 -20 24 4" fill="none" stroke="#ffd98a" stroke-width="3.5"/></g>`;
 s+=bowl(590,330,-28,1.05)+bowl(690,120,22,.8)+bowl(1005,385,34,.75)+bowl(560,170,-50,.55);
 for(const[x,y,a]of[[640,250,-35],[655,262,-18],[1010,330,32],[1022,346,48],[720,420,20],[520,265,70],[1000,285,-60]])s+=`<path d="M${x} ${y}l56 0" transform="rotate(${a} ${x} ${y})" stroke="#fbe7c4" stroke-width="4.5" stroke-linecap="round"/>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*520)}" r="${f(1+r()*2.6)}" fill="#ffe3bd" opacity="${f(.2+r()*.5)}"/>`;
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a0b0c"/><stop offset=".45" stop-color="#c4271a"/><stop offset=".8" stop-color="#f25a34"/></linearGradient><radialGradient id="moon"><stop offset="0" stop-color="#fff6dc"/><stop offset=".8" stop-color="#ffe3b0"/><stop offset="1" stop-color="#ffbf82"/></radialGradient>`;
 return frame('star-hongjinbao',s,{zh:'洪金宝',en:'SAMMO HUNG',seal:'大哥大',shade:'#180303',sealC:'#8f1512'},defs)}
export default t();
