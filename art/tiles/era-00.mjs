import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(101);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="820" cy="420" rx="600" ry="150" fill="#cfe4ff" opacity=".55" filter="url(#b70)"/>`;
 for(let i=0;i<90;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*220)}" r="${f(.6+r()*1.3)}" fill="#fff" opacity="${f(.2+r()*.5)}"/>`;
 const fw=(x,y,R,c)=>{let o=`<circle cx="${x}" cy="${y}" r="${R*.85}" fill="${c}" opacity=".35" filter="url(#b30)"/>`;for(let i=0;i<34;i++){const a=i/34*6.283,k=.7+r()*.35,ex=x+Math.cos(a)*R*k,ey=y+Math.sin(a)*R*k+R*.13;o+=`<path d="M${f(x+Math.cos(a)*R*.28)} ${f(y+Math.sin(a)*R*.28)}Q${f(x+Math.cos(a)*R*.75*k)} ${f(y+Math.sin(a)*R*.75*k)} ${f(ex)} ${f(ey)}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${f(ex)}" cy="${f(ey)}" r="3.2" fill="#fff8dc"/>`}return o+`<circle cx="${x}" cy="${y}" r="7" fill="#fff" filter="url(#b4)"/>`};
 s+=fw(690,150,128,'#ffd45a')+fw(1090,118,104,'#fff0a8')+fw(400,110,82,'#e8f2ff')+fw(930,62,54,'#ffc04a')+fw(160,230,60,'#ffd45a');
 const towers=(base,hmin,hv,c,wc,p)=>{let x=-10,o='';while(x<W){const w=46+r()*70,h=hmin+r()*hv,y=base-h,k=r();o+=k<.3?`<path d="M${f(x)} ${H}V${f(y+30)}L${f(x+w)} ${f(y)}V${H}Z" fill="${c}"/>`:k<.55?`<path d="M${f(x)} ${H}V${f(y+24)}Q${f(x+w/2)} ${f(y-16)} ${f(x+w)} ${f(y+24)}V${H}Z" fill="${c}"/>`:`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(H-y)}" fill="${c}"/><path d="M${f(x+w/2)} ${f(y)}v-28" stroke="${c}" stroke-width="3"/>`;for(let a=x+8;a<x+w-10;a+=14)for(let b=y+40;b<base;b+=15)if(r()<p)o+=`<rect x="${f(a)}" y="${f(b)}" width="6" height="7" fill="${wc}" opacity="${f(.35+r()*.6)}"/>`;x+=w+6}return o};
 s+=towers(470,70,150,'#6d8fc0','#fff0b0',.18);
 s+=towers(540,60,170,'#3a5688','#ffd870',.22);
 // under the bridge
 s+=`<rect y="486" width="${W}" height="${H-486}" fill="url(#low)"/>`;
 // train
 const Y=500;
 s+=`<g><ellipse cx="960" cy="${Y+55}" rx="360" ry="90" fill="#ffd45a" opacity=".3" filter="url(#b30)"/><path d="M-20 ${Y}H1120Q1196 ${Y+4} 1238 ${Y+62}Q1250 ${Y+90} 1222 ${Y+100}H-20Z" fill="url(#train)"/><path d="M-20 ${Y+3}H1120Q1188 ${Y+8} 1226 ${Y+52}" stroke="#f4faff" stroke-width="5" fill="none"/>`;
 for(let x=1066,i=0;x>-60;x-=68,i++)s+=`<rect x="${x}" y="${Y+20}" width="52" height="38" rx="8" fill="#ffe28a" opacity="${f(Math.max(.14,1-i*.11))}"/>${i<6&&i%2===0?`<g fill="#3a4a70"><circle cx="${x+22}" cy="${Y+38}" r="7"/><path d="M${x+10} ${Y+58}q12 -22 25 0Z"/></g>`:''}`;
 s+=`<path d="M1134 ${Y+18}H1154Q1190 ${Y+28} 1208 ${Y+58}H1134Z" fill="#ffefb0"/><rect x="-20" y="${Y+70}" width="1250" height="8" fill="#ffc83a"/><circle cx="1228" cy="${Y+80}" r="34" fill="#fff4c0" opacity=".8" filter="url(#b10)"/><circle cx="1228" cy="${Y+80}" r="7" fill="#fff"/></g>`;
 for(let i=0;i<9;i++)s+=`<rect x="${f(300+r()*400)}" y="${Y+10+i*11}" width="${f(120+r()*220)}" height="2.4" fill="#ffe9a0" opacity=".4"/>`;
 s+=`<rect y="${Y+100}" width="${W}" height="10" fill="#8fa8d0"/>`;
 // overpass
 const d='#0e1a36';
 s+=`<path d="M566 450H606L600 720H572Z M1248 450H1290V720H1254Z" fill="${d}"/><rect y="428" width="${W}" height="34" fill="${d}"/><rect y="460" width="${W}" height="8" fill="#22335c"/><rect y="427" width="${W}" height="4" fill="#cfe2ff" opacity=".8"/>`;
 // lamp
 s+=`<path d="M1180 430V238Q1180 216 1154 216H1140" stroke="${d}" stroke-width="10" fill="none"/><circle cx="1138" cy="226" r="52" fill="#ffd45a" opacity=".55" filter="url(#b30)"/><ellipse cx="1138" cy="222" rx="20" ry="9" fill="#fff2b0"/>`;
 // couple
 const c='#0b1430';
 s+=`<circle cx="902" cy="300" r="120" fill="#e8f2ff" opacity=".35" filter="url(#b30)"/><g transform="translate(905 430) scale(1.12)" fill="${c}">
 <path d="M-58 -138Q-36 -150 -16 -138L-10 -84L-14 -72L-18 -2H-10V0H-34L-34 -66H-38L-44 0H-66V-2L-55 -6L-58 -72L-62 -84L-66 -126Z"/>
 <path d="M-42 -150h11v14h-11Z"/><ellipse cx="-36" cy="-162" rx="14" ry="16"/><path d="M-51 -166Q-50 -184 -32 -180Q-18 -176 -22 -160Q-34 -174 -51 -166Z"/>
 <path d="M14 -126Q28 -137 44 -126Q48 -104 40 -90L58 -40Q36 -30 10 -40L20 -90Q10 -106 14 -126Z"/><path d="M22 -42L24 -2H18V0H32L31 -42ZM38 -42L42 -2V0H56L48 -4L46 -42Z"/>
 <path d="M24 -138h10v12h-10Z"/><ellipse cx="29" cy="-148" rx="13" ry="15"/><path d="M16 -156Q28 -172 42 -158Q52 -140 56 -108Q42 -112 36 -130L34 -154Z"/>
 <path d="M-18 -134L6 -108L22 -112L22 -102L2 -97L-20 -112Z"/>
 <path d="M18 -122L6 -100L-8 -112L-4 -118L6 -112L12 -126Z"/>
 </g>`;
 s+=`<circle cx="892" cy="293" r="34" fill="#9fe8ff" opacity=".85" filter="url(#b10)"/><g transform="translate(892 298) rotate(-18)"><rect x="-9" y="-24" width="18" height="24" rx="4" fill="#d8f6ff"/><rect x="-6" y="-20" width="12" height="14" rx="1" fill="#5fc8ee"/><rect x="-9" y="1" width="18" height="18" rx="4" fill="#b8cfe8"/></g>`;
 // railing in front
 let rail=`<rect y="370" width="${W}" height="7" fill="${d}"/><rect y="369" width="${W}" height="2" fill="#dcebff" opacity=".7"/>`;
 for(let x=14;x<W;x+=34)rail+=`<rect x="${x}" y="376" width="5" height="54" fill="${d}"/>`;
 s+=rail;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*470)}" r="${f(1+r()*2.4)}" fill="${r()<.5?'#ffe28a':'#e8f4ff'}" opacity="${f(.2+r()*.55)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2358"/><stop offset=".35" stop-color="#335a9c"/><stop offset=".65" stop-color="#a9c6ea"/></linearGradient><linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26406e"/><stop offset="1" stop-color="#081026"/></linearGradient><linearGradient id="train" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4e2f6"/><stop offset="1" stop-color="#5f79aa"/></linearGradient>`;
 return frame('era-00',s,{zh:'千禧年代',en:'THE 2000s',seal:'旧时光',shade:'#050a1c'},defs)}
export default t();
