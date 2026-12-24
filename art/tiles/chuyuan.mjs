import {W,H,rng,f,ridge,frame,roof} from '../lib.mjs';
function t(){
 const r=rng(43),c='#070a1e';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="960" cy="340" rx="380" ry="190" fill="#6f7ff0" opacity=".55" filter="url(#b70)"/>`;
 for(let i=0;i<170;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*330)}" r="${f(.6+r()*1.6)}" fill="#dfe6ff" opacity="${f(.25+r()*.7)}"/>`;
 // shooting star
 s+=`<path d="M890 92L530 -4L534 -10Z" fill="url(#tail)"/><path d="M892 94L556 8L558 2Z" fill="url(#tail)"/><circle cx="892" cy="93" r="26" fill="#bcd0ff" opacity=".8" filter="url(#b10)"/><path d="M892 72L896 89L914 93L896 97L892 114L888 97L870 93L888 89Z" fill="#fff"/>`;
 const ridgeP=(seed,y,a)=>`M${ridge(seed,y,a).map(([x,y])=>f(x)+' '+f(y)).join('L')}L1300 430L-20 430Z`;
 s+=`<path d="${ridgeP(6,330,120)}" fill="#27306a"/><path d="${ridgeP(12,378,80)}" fill="#171d48"/>`;
 // water
 s+=`<rect y="420" width="${W}" height="300" fill="url(#water)"/><ellipse cx="880" cy="424" rx="520" ry="16" fill="#8e9cf5" opacity=".55" filter="url(#b10)"/>`;
 // pavilion
 const pav=`<path d="M926 420h268l-12 -24h-244Z" fill="${c}"/><rect x="962" y="286" width="196" height="112" fill="#ffb45a"/><rect x="962" y="286" width="196" height="112" fill="url(#glow)"/>${[962,1008,1060,1112,1158].map(x=>`<rect x="${x-5}" y="270" width="10" height="128" fill="${c}"/>`).join('')}<path d="M962 372h196M962 386h196" stroke="${c}" stroke-width="5"/>${roof(1060,290,166,66,c)}<rect x="1008" y="208" width="104" height="24" fill="${c}"/>${roof(1060,214,104,56,c)}<path d="M1060 158v-30" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="1060" cy="140" r="7" fill="${c}"/>`;
 s+=`<circle cx="1060" cy="340" r="130" fill="#ff9a48" opacity=".35" filter="url(#b30)"/>`+pav;
 for(let k=0;k<22;k++){const y=430+k*9;s+=`<rect x="${f(1060-70+(r()-.5)*50)}" y="${y}" width="${f(60+r()*90)}" height="3" rx="2" fill="#ffac56" opacity="${f(.65-k*.025)}"/>`}
 for(let i=0;i<70;i++)s+=`<rect x="${f(r()*W)}" y="${f(436+r()*260)}" width="${f(20+r()*80)}" height="2" fill="#7f8fe0" opacity="${f(.15+r()*.3)}"/>`;
 // zigzag bridge
 const P=[[1300,640],[1060,600],[1070,552],[760,532],[800,488],[970,470],[980,422]],wd=[44,36,30,26,18,13,9];
 const deck=P.map(([x,y],i)=>i?`<path d="M${P[i-1][0]} ${P[i-1][1]}L${x} ${y}" stroke="#05071a" stroke-width="${wd[i]}" stroke-linecap="round"/><path d="M${P[i-1][0]} ${P[i-1][1]-wd[i]*1.1}L${x} ${y-wd[i]*1.1}" stroke="#05071a" stroke-width="${wd[i]*.2}"/><path d="M${P[i-1][0]} ${P[i-1][1]-wd[i]*.45}L${x} ${y-wd[i]*.45}" stroke="#a6b4ff" stroke-width="3.5"/>`:'').join('');
 s+=deck+P.slice(1,-1).map(([x,y],i)=>`<path d="M${x} ${y-wd[i+1]*1.4}v${wd[i+1]*2.6}" stroke="#05071a" stroke-width="${wd[i+1]*.32}"/>`).join('');
 // cloaked swordsman
 s+=`<g transform="translate(842 536) scale(1.2)"><ellipse cy="-70" rx="70" ry="90" fill="#7d8cf0" opacity=".3" filter="url(#b30)"/><g fill="${c}"><path d="M-12 -112Q0 -118 13 -111Q22 -80 26 -44L32 -8L12 -12L2 -4L-16 -10Q-38 -6 -66 -18Q-36 -34 -28 -62Q-22 -96 -12 -112Z"/><path d="M-9 -8h9v10h-12ZM8 -10h9l5 12h-13Z"/><circle cx="1" cy="-125" r="11"/><path d="M-25 -124Q0 -148 27 -124Q10 -128 0 -127Q-12 -128 -25 -124ZM-9 -133Q0 -146 10 -133Z"/><path d="M12 -100L28 -74L40 -70L36 -62L22 -66L10 -82Z"/></g><path d="M37 -68L74 -8" stroke="#e6ecff" stroke-width="3.5"/><path d="M32 -76l8 12M31 -66l13 -8" stroke="${c}" stroke-width="5"/><path d="M13 -111Q22 -80 26 -44L32 -8M-12 -112Q-22 -96 -28 -62" fill="none" stroke="#a9b8ff" stroke-width="1.8"/><path d="M-10 -66Q4 -60 22 -66L23 -59Q6 -52 -12 -59Z" fill="#c02c34"/></g>`;
 // maple branches and leaves
 const leaf=(x,y,k,a,col,o=1)=>`<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(k)})" fill="${col}" opacity="${o}" d="M0 -16L4 -6L13 -11L10 -1L17 3L7 6L9 13L1 9L0 17L-1 9L-9 13L-7 6L-17 3L-10 -1L-13 -11L-4 -6Z"/>`;
 const reds=['#d8323a','#a81e34','#ef5a3c','#8c1832'];
 s+=`<g fill="none" stroke="#0a0714" stroke-linecap="round"><path d="M1300 40Q1190 70 1110 46T990 80" stroke-width="11"/><path d="M1200 62Q1180 120 1200 170M1110 48Q1080 90 1040 112" stroke-width="6"/><path d="M-20 150Q70 130 120 176T240 200" stroke-width="10"/><path d="M100 162Q140 110 210 106" stroke-width="5"/></g>`;
 for(const[x,y,n,sp]of[[1240,56,34,70],[1130,50,24,56],[1010,80,16,42],[1200,160,16,40],[40,150,30,70],[210,200,18,44],[200,106,12,34]])for(let i=0;i<n;i++)s+=leaf(x+(r()-.5)*sp*2,y+(r()-.5)*sp,.8+r()*.8,r()*360,reds[i%4]);
 for(let i=0;i<46;i++){const x=480+r()*800,y=110+r()*500,k=.45+r()*.7,a=r()*360;if((x>770&&x<920&&y>340&&y<560)||(x>940&&x<1180&&y>150&&y<420))continue;s+=leaf(x,y,k,a,reds[i%3],f(.6+r()*.4))}
 const fly=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><circle r="24" fill="#9fc4ff" opacity=".5" filter="url(#b10)"/><g fill="#cfe2ff"><path d="M0 0C-6 -22 -28 -24 -26 -10C-25 -2 -12 0 0 0C-18 2 -22 16 -12 16C-5 16 -1 8 0 2ZM0 0C6 -22 28 -24 26 -10C25 -2 12 0 0 0C18 2 22 16 12 16C5 16 1 8 0 2Z"/></g><path d="M0 -8V12M0 -8l-6 -8M0 -8l6 -8" stroke="#0a0714" stroke-width="2.4"/></g>`;
 s+=fly(722,300,1.25,-18)+fly(780,372,.8,20)+fly(655,398,.65,-30)+fly(890,246,.6,14);
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090b26"/><stop offset=".55" stop-color="#3a3f96"/></linearGradient><linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d478f"/><stop offset=".5" stop-color="#151a46"/><stop offset="1" stop-color="#06081a"/></linearGradient><linearGradient id="tail" gradientUnits="userSpaceOnUse" x1="540" y1="0" x2="892" y2="93"><stop offset="0" stop-color="#bcd0ff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#ffe6a8"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>`;
 return frame('chuyuan',s,{zh:'楚原',en:'GU LONG MYSTERIES',seal:'古龙',shade:'#03040f'},defs)}
export default t();
