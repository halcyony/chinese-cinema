import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(47);const c='#1c1407';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="870" cy="320" r="360" fill="#ffe59a" opacity=".6" filter="url(#b70)"/><circle cx="870" cy="320" r="250" fill="url(#sun)"/>`;
 for(const[y,x,w,o]of[[180,720,520,.45],[232,1040,420,.4],[380,760,600,.5],[420,1000,480,.55]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="7" fill="#c99a3c" opacity="${o}" filter="url(#b4)"/>`;
 s+=`<path d="${poly(ridge(5,455,70))}" fill="#b08a34" opacity=".75"/><path d="${poly(ridge(9,495,45))}" fill="#806522"/><rect y="440" width="${W}" height="90" fill="#f2d37c" opacity=".3" filter="url(#b30)"/><path d="${poly(ridge(12,535,30))}" fill="#57461a"/>`;
 const grass=(y0,y1,n,h,col,w)=>{let o='';for(let i=0;i<n;i++){const x=r()*(W+80)-60,y=y0+r()*(y1-y0),l=h*(.5+r()),b=l*(.45+r()*.55);const sx=800-(y-590)*1.5;if(y>585&&Math.abs(x+b*.5-sx)<110)continue;o+=`<path d="M${f(x-w)} ${f(y)}Q${f(x+b*.1)} ${f(y-l*.8)} ${f(x+b)} ${f(y-l*.75)}Q${f(x+b*.25)} ${f(y-l*.6)} ${f(x+w)} ${f(y)}Z"/>`}return`<g fill="${col}">${o}</g>`};
 s+=grass(525,570,500,26,'#8e7128',2)+grass(540,610,350,34,'#4a3b14',2.5);
 s+=`<path d="${poly(ridge(20,610,20))}" fill="#332710"/>`;
 // dead tree
 const br=(x,y,a,l,w,d)=>{const x1=x+Math.cos(a)*l,y1=y+Math.sin(a)*l;let o=`<path d="M${f(x)} ${f(y)}Q${f((x+x1)/2+(r()-.5)*l*.4)} ${f((y+y1)/2+(r()-.5)*l*.3)} ${f(x1)} ${f(y1)}" stroke-width="${f(w)}"/>`;if(d>0){o+=br(x1,y1,a-.35-r()*.5,l*(.65+r()*.2),w*.62,d-1)+br(x1,y1,a+.3+r()*.5,l*(.6+r()*.2),w*.58,d-1)}return o};
 s+=`<g stroke="${c}" fill="none" stroke-linecap="round">${br(1170,600,-1.62,150,34,0)}${br(1166,452,-2.2,92,17,3)}${br(1166,452,-1.2,104,19,3)}${br(1168,510,-2.75,70,11,2)}</g><path d="M1140 606Q1158 590 1155 560H1184Q1184 592 1208 606Z" fill="${c}"/>`;
 // shadow
 s+=`<path d="M800 560L960 566Q930 640 900 740H380Q600 620 800 560Z" fill="#f0c766" opacity=".85" filter="url(#b10)"/>`;
 s+=`<path d="M832 592Q868 580 908 592L790 668Q760 690 732 690Q700 720 650 722L560 722Q640 690 668 668Q690 640 735 645Z" fill="#0f0a03" opacity=".92" filter="url(#b4)"/>`;
 const rim='stroke="#ffd988" stroke-width="2"';
 s+=`<g transform="translate(868 598) scale(1.16)">
 <path d="M14 -232C58 -228 82 -196 156 -204C132 -186 148 -172 188 -168C142 -150 112 -164 92 -138C70 -168 48 -172 26 -180Z" fill="#a43a1c"/>
 <path d="M10 -247L104 -346L132 -368L119 -335L24 -235Z" fill="#fff3cc" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M17 -241L122 -353" stroke="#8a6a2a" stroke-width="2"/><path d="M0 -255L34 -223" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M-30 -201L16 -242" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M-30 -201q-14 12 -12 34" stroke="#a43a1c" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M-30 -118L-40 -54L-44 -4L-58 6Q-40 13 -18 7L-19 -6L-8 -60L2 -96L14 -58L20 -22L18 -10Q30 -2 44 -10L36 -22L34 -66L28 -122Z" fill="${c}" ${rim}/>
 <path d="M-30 -226Q0 -240 32 -226L28 -160L44 -76L14 -86L2 -126L-16 -72L-48 -66L-28 -160Z" fill="${c}" ${rim}/>
 <path d="M-28 -166h56l1 14h-58z" fill="#a43a1c"/><path d="M14 -156C32 -130 52 -128 76 -118C46 -110 22 -122 4 -150Z" fill="#a43a1c"/>
 <path d="M28 -224C50 -218 58 -190 62 -164L66 -118Q70 -102 60 -100Q50 -100 51 -114L45 -158L26 -192Z" fill="${c}" ${rim}/>
 <path d="M-27 -226C-54 -216 -62 -186 -58 -164Q-56 -154 -44 -158L-4 -196Q10 -206 6 -218Q-2 -228 -12 -220L-38 -186Q-36 -206 -16 -212Z" fill="${c}" ${rim}/>
 <ellipse cx="0" cy="-246" rx="17" ry="20" fill="${c}"/>
 <path d="M-66 -246Q-26 -262 -4 -290Q0 -294 4 -290Q26 -262 66 -246Q30 -236 0 -237Q-30 -236 -66 -246Z" fill="${c}" ${rim}/><path d="M-36 -253Q0 -244 36 -253" stroke="#a43a1c" stroke-width="5" fill="none"/>
 </g>`;
 // hawks
 for(const[x,y,k,a]of[[640,150,1.5,-12],[1045,105,1.1,14],[742,78,.75,6],[1150,230,.6,-18]])s+=`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${c}" d="M0 2Q-14 -18 -52 -8L-40 -4L-48 1L-34 1L-38 7Q-18 -2 -6 10L-9 22L0 17L9 22L6 10Q18 -2 38 7L34 1L48 1L40 -4L52 -8Q14 -18 0 2Z"/>`;
 s+=grass(640,690,170,62,'#1d1507',3.5)+grass(700,760,120,80,'#100b03',5);
 for(let i=0;i<110;i++){const x=r()*W,y=180+r()*440;s+=`<path d="M${f(x)} ${f(y)}q${f(10+r()*16)} ${f(-4)} ${f(18+r()*30)} ${f(-2)}" stroke="#ffe7a6" stroke-width="${f(.8+r()*1.6)}" fill="none" opacity="${f(.2+r()*.45)}" stroke-linecap="round"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a16"/><stop offset=".4" stop-color="#97822c"/><stop offset=".72" stop-color="#e3bc5c"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#f4bc52"/></linearGradient>`;
 return frame('star-wangyu',s,{zh:'王羽',en:'JIMMY WANG YU',seal:'独行',shade:'#120d02'},defs)}
export default t();
