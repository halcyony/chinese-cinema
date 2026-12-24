import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(61),d='#16062a';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="900" cy="220" rx="380" ry="300" fill="#ffe14a" opacity=".5" filter="url(#b70)"/>`;
 for(let i=0;i<30;i++){const a=i/30*Math.PI*2;s+=`<path d="M900 200L${f(900+Math.cos(a-.03)*1200)} ${f(200+Math.sin(a-.03)*1200)}L${f(900+Math.cos(a+.03)*1200)} ${f(200+Math.sin(a+.03)*1200)}Z" fill="#ffd0f0" opacity=".1"/>`}
 // swirling clouds round the hand
 let c='';for(let i=0;i<60;i++){const a=r()*Math.PI*2,R=280+r()*260;c+=`<ellipse cx="${f(900+Math.cos(a)*R*1.25)}" cy="${f(110+Math.sin(a)*R*.62)}" rx="${f(40+r()*90)}" ry="${f(18+r()*30)}" fill="${['#ff6fc0','#a43fc0','#ff9ad2','#6b22a0'][i%4]}" opacity="${f(.35+r()*.35)}"/>`}
 s+=`<g filter="url(#b10)">${c}</g>`;
 // palm cloud pressing down
 const hand=(col,g)=>tap([[950,-90,112+g],[912,90,100+g]],col)+tap([[912,105,112+g],[900,150,108+g]],col)
  +tap([[838,170,40+g],[786,258,34+g],[756,352,27+g]],col)+tap([[886,200,42+g],[866,300,35+g],[858,406,28+g]],col)+tap([[942,196,42+g],[956,296,35+g],[968,398,28+g]],col)+tap([[990,166,38+g],[1030,250,31+g],[1062,330,24+g]],col)+tap([[982,66,48+g],[1086,112,37+g],[1146,188,27+g]],col);
 s+=`<g filter="url(#b30)" opacity=".95">${hand('#ffe94d',24)}</g><g filter="url(#b4)">${hand('#ffe566',7)}</g>${hand('url(#palm)',-3)}`;
 s+=`<path d="M850 96Q884 160 960 172M838 140Q898 156 930 214M984 98Q952 140 966 196M826 214l18 6M806 276l20 7M862 268l24 1M862 334l20 1M950 266l22 -3M962 334l22 -4M1016 228l18 -10" stroke="#f08a1e" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`;
 for(let i=0;i<34;i++){const t=r();const x=690+t*520,y=-10+r()*120;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(14+r()*34)}" fill="${r()<.5?'#fff6a8':'#ffc9ea'}" opacity="${f(.2+r()*.3)}" filter="url(#b10)"/>`}
 // shock arcs under fingers
 s+=[0,1,2].map(i=>`<path d="M${680-i*60} ${400+i*30}Q905 ${505+i*44} ${1140+i*55} ${390+i*30}" fill="none" stroke="#fff7b0" stroke-width="${6-i*1.6}" opacity="${.75-i*.2}"/>`).join('');
 s+=`<path d="${poly(ridge(67,520,90))}" fill="#7a2a8a" opacity=".8"/>`;
 // crooked tenements
 const house=(x,y,w,a,c,lit)=>{let o=`<g transform="rotate(${a} ${x+w/2} 720)"><rect x="${x}" y="${y}" width="${w}" height="${760-y}" fill="${c}"/><rect x="${x-7}" y="${y-9}" width="${w+14}" height="12" fill="${c}"/>`;for(let yy=y+20;yy<720;yy+=42){o+=`<rect x="${x}" y="${yy+25}" width="${w}" height="4" fill="#000" opacity=".3"/>`;for(let xx=x+12;xx<x+w-24;xx+=34)o+=`<rect x="${xx}" y="${yy}" width="19" height="22" fill="${r()<lit?'#ffe066':'#3a1556'}" opacity=".85"/>`}return o+'</g>'};
 for(const[x,y,w,a]of[[-30,545,140,-3],[118,520,120,4],[246,560,150,-2],[404,505,118,3],[530,545,110,-5]])s+=house(x,y,w,a,'#2b0c45',.14);
 s+=house(645,520,130,-6,'#4a1666',.45)+house(1010,498,128,6,'#3d1158',.45)+house(1145,540,150,-4,'#521a6e',.45)+house(782,505,220,1.5,d,.4);
 // laundry blown sideways
 s+=`<path d="M1006 456Q1090 478 1190 446M690 476Q730 494 782 482" stroke="${d}" stroke-width="3" fill="none"/><path d="M1006 505v-52M1190 540v-96" stroke="${d}" stroke-width="6"/>`;
 [[1030,462,'#ffe14a'],[1078,468,'#5fe8ff'],[1130,463,'#fff0fa'],[706,484,'#ff7ab8'],[746,488,'#ffe14a']].forEach(([x,y,c],i)=>s+=`<path transform="translate(${x} ${y}) rotate(${-8+i*3})" d="M0 0L24 -3Q52 -20 70 -10L66 2L84 6L68 16Q46 6 28 24Q14 12 0 16Z" fill="${c}"/>`);
 // tiny man pointing up
 s+=`<circle cx="868" cy="462" r="62" fill="#fff0a0" opacity=".55" filter="url(#b30)"/>`+tap([[856,472,9],[846,490,7],[840,508,5]],d)+tap([[866,472,9],[880,490,7],[886,508,5]],d)+tap([[861,470,11],[866,436,13]],d)+tap([[872,436,7],[892,414,5],[906,388,3.5]],d)+tap([[860,438,7],[840,452,5],[852,466,4]],d)+`<circle cx="870" cy="412" r="12" fill="${d}"/>`;
 for(let i=0;i<46;i++){const x=r()*W,y=240+r()*330;s+=`<path d="M${f(x)} ${f(y)}l${f(20+r()*50)} ${f(-3+r()*6)}" stroke="#ffe8f6" stroke-width="${f(1+r()*2)}" stroke-linecap="round" opacity="${f(.2+r()*.45)}"/>`}
 for(let i=0;i<18;i++){const x=560+r()*690,y=360+r()*150;s+=`<path d="M${f(x)} ${f(y)}l12 -5l3 9l-11 4Z" fill="${r()<.5?'#ffe14a':'#fff'}" opacity=".75" transform="rotate(${f(r()*90)} ${f(x)} ${f(y)})"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0b6e"/><stop offset=".45" stop-color="#b3238f"/><stop offset=".75" stop-color="#ff4f9a"/></linearGradient><linearGradient id="palm" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="420"><stop offset="0" stop-color="#fffbd0"/><stop offset="1" stop-color="#ffc21e"/></linearGradient>`;
 return frame('star-zhouxingchi',s,{zh:'周星驰',en:'STEPHEN CHOW',seal:'无厘头',shade:'#12031f'},defs)}
export default art();
