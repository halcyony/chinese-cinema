import {W,H,rng,f,ridge,poly,frame,roof,limb} from '../lib.mjs';
function t(){
 const r=rng(31);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="900" cy="280" rx="300" ry="250" fill="#8fb4ff" opacity=".55" filter="url(#b70)"/>`;
 for(let i=0;i<14;i++)s+=`<ellipse cx="${f(r()*W)}" cy="${f(20+r()*170)}" rx="${f(120+r()*180)}" ry="${f(22+r()*34)}" fill="${r()<.5?'#0a1446':'#2b47a0'}" opacity=".55" filter="url(#b30)"/>`;
 const bolt=(d,w)=>`<path d="${d}" fill="none" stroke="#9cc0ff" stroke-width="${w*4}" filter="url(#b10)" opacity=".85"/><path d="${d}" fill="none" stroke="#f4f8ff" stroke-width="${w}" stroke-linejoin="round"/>`;
 s+=bolt('M1150 -10L1122 62L1150 78L1104 166L1130 178L1092 268L1106 280L1088 372',4.5)+bolt('M1104 166L1060 196L1068 214L1034 242',2)+bolt('M1122 62L1186 116L1178 134L1228 190',2)+bolt('M610 -10L630 50L606 66L642 130L630 142L654 214',2);
 s+=`<path d="${poly(ridge(14,500,90))}" fill="#1d327e" opacity=".85"/>`;
 const pag=(x,base,n,w,c)=>{let o='';for(let i=0;i<n;i++){const y=base-i*w*.55,ww=w*(1-i*.11);o+=`<path fill="${c}" d="M${x-ww*.55} ${y-w*.4}h${ww*1.1}v${w*.55}h${-ww*1.1}z"/>`+roof(x,y-w*.34,ww,w*.3,c)+`<rect x="${x-4}" y="${y-w*.24}" width="8" height="12" fill="#ffcf8a" opacity=".65"/>`}return o+`<path d="M${x} ${base-n*w*.55-4}v-34" stroke="${c}" stroke-width="5"/>`};
 s+=pag(560,500,5,62,'#14225e')+pag(1200,500,6,80,'#101c52')+pag(700,520,3,44,'#1a2a6c');
 s+=`<g fill="#0c163f">${[[420,505,120],[640,520,90],[790,525,130],[1080,515,100],[300,500,110]].map(([x,y,w])=>roof(x,y,w,48,'#0c163f')+`<rect x="${x-w*.6}" y="${y-2}" width="${w*1.2}" height="220"/>`).join('')}</g><rect y="400" width="${W}" height="200" fill="#6f92e8" opacity=".22" filter="url(#b30)"/>`;
 // foreground roof
 s+=`<path d="M-20 566Q300 548 640 556Q960 564 1150 540Q1230 526 1262 478Q1262 540 1232 566L1300 760H-20Z" fill="#070c24"/>`;
 for(let x=-10;x<1300;x+=38){const y=580-(x>1000?(x-1000)*.08:0);s+=`<path d="M${x} ${f(y)}Q${f(x+(x-640)*.08)} 660 ${f(x+(x-640)*.25)} 730" stroke="#1d2c66" stroke-width="13" fill="none"/><path d="M${x-4} ${f(y)}Q${f(x-4+(x-640)*.08)} 660 ${f(x-4+(x-640)*.25)} 730" stroke="#5f7fd0" stroke-width="2" opacity=".55" fill="none"/><circle cx="${x}" cy="${f(y)}" r="9" fill="#111b46" stroke="#7d9be4" stroke-width="1.5"/>`}
 s+=`<path d="M-20 558Q300 540 640 548Q960 556 1150 532Q1230 516 1262 470" stroke="#0a1030" stroke-width="22" fill="none"/><path d="M-20 548Q300 530 640 538Q960 546 1150 522Q1224 508 1258 466" stroke="#a9c2ff" stroke-width="3" fill="none" opacity=".8"/>`;
 // swordsman
 const c='#050818',rim='stroke="#b9ceff" stroke-width="2.2"';
 s+=`<g transform="translate(850 545) scale(1.12)">
 <path d="M-8 -238C-60 -226 -96 -180 -172 -186C-150 -166 -168 -150 -205 -132C-150 -128 -120 -140 -98 -124C-80 -150 -50 -168 -20 -178Z" fill="#b3142c"/>
 <path d="M-30 -6h26l-2 9h-34zM24 -6h26l12 9H24z" fill="${c}"/>
 <path d="M-22 -230C-4 -240 20 -238 30 -228L24 -158C40 -110 58 -60 70 -4L34 -2L10 -84L-12 -2L-52 -2C-40 -38 -36 -66 -46 -72C-70 -66 -96 -40 -126 -44C-92 -76 -60 -122 -20 -158Z" fill="${c}" ${rim}/>
 <path d="M-22 -164h46l2 16h-50z" fill="#c4182f"/><path d="M-14 -150C-30 -116 -52 -104 -74 -96C-44 -96 -18 -114 0 -148Z" fill="#c4182f"/>
 <path d="M-20 -230C-48 -224 -66 -206 -88 -188L-72 -160C-58 -184 -38 -196 -14 -204Z" fill="${c}" ${rim}/>
 <path d="M24 -230C52 -232 70 -244 84 -268L106 -254C100 -222 66 -200 26 -204Z" fill="${c}" ${rim}/>
 <path d="M-7 -234h16v-12h-16z" fill="${c}"/><ellipse cx="1" cy="-258" rx="16" ry="19" fill="${c}" ${rim}/><path d="M-7 -274q8 -16 17 0z" fill="${c}"/><path d="M-10 -276h24" stroke="#c4182f" stroke-width="5"/><path d="M-12 -270C-34 -268 -42 -250 -70 -252C-50 -240 -28 -246 -14 -260Z" fill="${c}"/>
 </g>`;
 // three-section staff
 const P=(x,y)=>[850+x*1.12,545+y*1.12];
 const rod=(a,b)=>{const[x0,y0]=P(...a),[x1,y1]=P(...b);const L=(u,v,w,col)=>`<path d="M${f(x0+(x1-x0)*u)} ${f(y0+(y1-y0)*u)}L${f(x0+(x1-x0)*v)} ${f(y0+(y1-y0)*v)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;return L(0,1,18,'#9cc0ff" opacity=".35')+L(0,1,10,'#e8eeff')+L(0,.13,11,'#c4182f')+L(.87,1,11,'#c4182f')};
 const chain=(a,b)=>{const[x0,y0]=P(...a),[x1,y1]=P(...b);let o='';for(let i=1;i<5;i++)o+=`<circle cx="${f(x0+(x1-x0)*i/5)}" cy="${f(y0+(y1-y0)*i/5+Math.sin(i/5*Math.PI)*7)}" r="4.5" fill="none" stroke="#e8eeff" stroke-width="2.4"/>`;return o};
 s+=rod([96,-262],[176,-206])+chain([96,-262],[68,-292])+rod([68,-292],[-22,-318])+chain([-22,-318],[-54,-296])+rod([-54,-296],[-84,-180]);
 s+=[[96,-262],[-80,-180]].map(a=>{const[x,y]=P(...a);return`<circle cx="${f(x)}" cy="${f(y)}" r="11" fill="${c}" stroke="#b9ceff" stroke-width="2"/>`}).join('');
 // rain and splashes
 s+=`<g stroke="#cfe0ff" stroke-linecap="round">${Array.from({length:230},()=>{const x=r()*(W+100),y=r()*H,l=22+r()*40;return`<path d="M${f(x)} ${f(y)}l${f(-l*.28)} ${f(l)}" stroke-width="${f(.8+r()*1.4)}" opacity="${f(.18+r()*.4)}"/>`}).join('')}</g>`;
 s+=`<g stroke="#dbe8ff" stroke-width="1.4" fill="none" opacity=".55">${Array.from({length:16},()=>{const x=620+r()*620,y=532-(x>1000?(x-1000)*.1:0)+r()*10;return`<path d="M${f(x-9)} ${f(y-5)}Q${f(x-4)} ${f(y-6)} ${f(x)} ${f(y)}Q${f(x+4)} ${f(y-9)} ${f(x+9)} ${f(y-6)}"/>`}).join('')}</g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b30"/><stop offset=".45" stop-color="#17329a"/><stop offset=".75" stop-color="#4a6fd6"/></linearGradient>`;
 return frame('star-dilong',s,{zh:'狄龙',en:'TI LUNG',seal:'侠骨',shade:'#03061a'},defs)}
export default t();
