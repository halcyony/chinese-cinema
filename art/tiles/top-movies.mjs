import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(11);let s=`<rect width="${W}" height="${H}" fill="#080503"/>`;
 s+=`<ellipse cx="850" cy="230" rx="480" ry="300" fill="#c99a4e" opacity=".5" filter="url(#b70)"/>`;
 // screen
 s+=`<rect x="520" y="74" width="660" height="316" fill="#ffe7b0" opacity=".8" filter="url(#b30)"/><rect x="520" y="74" width="660" height="316" fill="url(#scr)"/>`;
 let rays='';for(let i=0;i<22;i++){const a=i/22*Math.PI*2,b=a+.11;rays+=`<path d="M850 250L${f(850+Math.cos(a)*600)} ${f(250+Math.sin(a)*600)}L${f(850+Math.cos(b)*600)} ${f(250+Math.sin(b)*600)}Z" fill="#fff8e2" opacity="${f(.14+r()*.22)}"/>`}
 s+=`<g clip-path="url(#sc)">${rays}<circle cx="850" cy="250" r="80" fill="#fff" filter="url(#b30)"/><path d="M520 390V330Q600 290 660 320Q720 268 790 318Q850 342 920 304Q990 250 1060 312Q1120 290 1180 322V390Z" fill="#c99548" opacity=".55"/></g>`;
 // curtains
 const cur=(x0,dir)=>{let o=`<path d="M${x0} 0H${x0+dir*150}Q${x0+dir*96} 190 ${x0+dir*118} 330Q${x0+dir*130} 450 ${x0+dir*90} 560H${x0}Z" fill="#150d07"/>`;for(let k=0;k<4;k++){const x=x0+dir*(16+k*30);o+=`<path d="M${x} 0Q${x-dir*12} 260 ${x+dir*2} 540" fill="none" stroke="#8a6a34" stroke-opacity="${f(.15+k*.07)}" stroke-width="7"/>`}return o};
 s+=cur(430,1)+cur(1280,-1)+`<rect x="0" y="0" width="432" height="600" fill="url(#wall)"/>`;
 for(const[x,k] of[[345,1],[205,.8],[95,.65]])s+=`<path d="M${x} ${250}l${-52*k} ${-170*k}h${104*k}Z M${x} ${262}l${-44*k} ${130*k}h${88*k}Z" fill="#c9954a" opacity="${.3*k}" filter="url(#b10)"/><circle cx="${x}" cy="256" r="${40*k}" fill="#ffcf7a" opacity=".5" filter="url(#b30)"/><path d="M${x-14*k} 248H${x+14*k}L${x+8*k} ${248+18*k}H${x-8*k}Z" fill="#f3cd84" opacity="${.9*k}"/>`;
 s+=`<path d="M430 0H1280V48Q1210 86 1140 48Q1070 86 1000 48Q930 86 860 48Q790 86 720 48Q650 86 580 48Q510 86 430 48Z" fill="#1a1008"/>`;
 // film strip ribbon
 const B=(t,p)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
 const P=[[1310,520],[1020,420],[1340,200],[1010,110]];
 const at=(t,o)=>{const a=B(Math.max(0,t-.004),P),b=B(Math.min(1,t+.004),P),c=B(t,P);const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);const w=(86-62*t)*(.72+.28*Math.abs(Math.cos(t*5)));return[c[0]-dy/l*o*w,c[1]+dx/l*o*w]};
 const strip=(t0,t1,o0,o1)=>{const a=[],b=[];for(let i=0;i<=8;i++){const t=t0+(t1-t0)*i/8;a.push(at(t,o0));b.unshift(at(t,o1))}return'M'+a.concat(b).map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z'};
 let fs=`<path d="${Array.from({length:24},(_,i)=>strip(i/24,(i+1)/24+.003,-.5,.5)).join('')}" fill="#1b1107"/>`;
 for(let i=0;i<14;i++){const a=i/14;fs+=`<path d="${strip(a+.008,a+.063,-.28,.28)}" fill="url(#fr)" opacity="${f(.95-a*.35)}"/>`}
 for(let i=0;i<44;i++){const a=i/44;fs+=`<path d="${strip(a+.004,a+.013,-.45,-.35)}" fill="#ffe3a6"/><path d="${strip(a+.004,a+.013,.35,.45)}" fill="#ffe3a6"/>`}
 s+=`<g>${fs}<path d="${Array.from({length:24},(_,i)=>strip(i/24,(i+1)/24,-.51,-.48)).join('')}" fill="#f5d089"/></g>`;
 const star=(x,y,R,o=1)=>`<path transform="translate(${f(x)} ${f(y)})" d="M0 ${-R}Q${R*.14} ${-R*.14} ${R} 0Q${R*.14} ${R*.14} 0 ${R}Q${-R*.14} ${R*.14} ${-R} 0Q${-R*.14} ${-R*.14} 0 ${-R}Z" fill="#fff0c4" opacity="${f(o)}"/>`;
 for(let i=0;i<80;i++){const t=i/80,x=1010-t*700+(r()-.5)*44,y=108-Math.sin(t*3.6)*68+t*t*96+(r()-.5)*(24+t*46);s+=star(x,y,3+r()*(17-t*10),.95-t*.5)}
 let tr='M1008 108';for(let i=1;i<=20;i++){const t=i/20;tr+=`L${f(1010-t*700)} ${f(108-Math.sin(t*3.6)*68+t*t*96)}`}s+=`<path d="${tr}" fill="none" stroke="#ffdc94" stroke-width="26" opacity=".28" filter="url(#b10)"/>`;
 s+=`<circle cx="1008" cy="108" r="40" fill="#ffe2a0" opacity=".7" filter="url(#b30)"/>`+star(1008,108,34);
 // seats, far to near
 const row=(y,w,gap,col,rim,off)=>{let o='';for(let x=off;x<W+w;x+=w+gap){o+=`<path d="M${x} ${H}V${y+w*.26}Q${x} ${y} ${x+w*.24} ${y}H${x+w*.76}Q${x+w} ${y} ${x+w} ${y+w*.26}V${H}Z" fill="${col}"/><path d="M${x+2} ${y+w*.25}Q${x+3} ${y+2} ${x+w*.24} ${y+2}H${x+w*.76}Q${x+w-3} ${y+2} ${x+w-2} ${y+w*.25}" fill="none" stroke="#f3cd84" stroke-width="2.5" opacity="${rim}"/>`}return o};
 s+=row(424,62,8,'#3a2812',.75,-10)+row(462,86,10,'#291b0c',.6,-50);
 // the two viewers from behind
 const c='#0d0703';
 const rim=(d)=>`<path d="${d}" fill="${c}" stroke="#ffd98f" stroke-width="3.5" stroke-opacity=".85"/>`;
 s+=rim('M786 600Q786 494 840 472Q858 466 860 448L894 448Q896 466 916 473Q968 496 968 600Z')+rim('M877 374C912 374 918 410 912 432Q905 462 877 462Q849 462 842 432C836 410 842 374 877 374Z');
 s+=rim('M984 600Q984 512 1030 492Q1048 486 1050 470L1080 470Q1082 486 1100 492Q1146 512 1146 600Z')+rim('M1064 400C1096 398 1106 428 1102 456Q1100 488 1112 508Q1090 514 1076 494Q1064 500 1050 494Q1038 512 1018 508Q1030 486 1028 456C1022 428 1034 402 1064 400Z');
 // popcorn between them
 s+=`<circle cx="974" cy="462" r="52" fill="#ffdf9a" opacity=".35" filter="url(#b30)"/>`;
 for(let i=0;i<34;i++){const x=946+r()*56,y=442+r()*24-Math.sin((x-946)/56*3.14)*14;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(6+r()*4)}" fill="${['#fff3d0','#f4d48c','#ffe7b0'][i%3]}"/>`}
 s+=`<path d="M940 462H1008L998 534H950Z" fill="#e9c377"/>`+[0,1,2].map(i=>`<path d="M${949+i*21} 462h10l-${i===0?-2:i===1?0:2} 72h-7Z" fill="#5a3814"/>`).join('')+`<rect x="937" y="457" width="74" height="10" rx="3" fill="#fbe3aa"/>`;
 s+=`<path d="M930 540Q944 500 962 506L966 522Q952 530 950 552Z M1022 544Q1012 502 990 506L986 522Q1002 532 1004 556Z" fill="${c}"/>`;
 s+=row(566,150,14,'#171006',.45,30)+row(646,230,18,'#0b0703',.22,-90);
 for(let i=0;i<60;i++)s+=`<circle cx="${f(480+r()*760)}" cy="${f(40+r()*400)}" r="${f(.8+r()*2)}" fill="#ffe9bc" opacity="${f(.2+r()*.5)}"/>`;
 const defs=`<linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c0804"/><stop offset="1" stop-color="#2a1c0c"/></linearGradient><radialGradient id="scr" cx=".5" cy=".55" r=".62"><stop offset="0" stop-color="#fffdf2"/><stop offset=".55" stop-color="#ffe4a6"/><stop offset="1" stop-color="#b8863c"/></radialGradient><clipPath id="sc"><rect x="520" y="74" width="660" height="316"/></clipPath><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c6"/><stop offset="1" stop-color="#b98a40"/></linearGradient>`;
 return frame('top-movies',s,{zh:'高分电影',en:'TOP RATED MOVIES',seal:'佳作',shade:'#050302'},defs)}
export default t();
