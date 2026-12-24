import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
// tapered capsule chain: pts = [[x,y,r],...]
export const tap=(p,c)=>p.slice(1).map((b,i)=>{const a=p[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,t=Math.atan2(dy,dx),o=Math.acos(Math.max(-1,Math.min(1,(a[2]-b[2])/d)));const P=(q,an)=>f(q[0]+Math.cos(an)*q[2])+' '+f(q[1]+Math.sin(an)*q[2]);return`<path fill="${c}" d="M${P(a,t+o)}L${P(b,t+o)}L${P(b,t-o)}L${P(a,t-o)}Z"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/><circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${c}"/>`}).join('');
function art(){
 const r=rng(11),d='#2a1208',T='#1fb5ad';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="910" cy="300" r="300" fill="#fff3a8" opacity=".8" filter="url(#b70)"/><circle cx="910" cy="300" r="190" fill="#fff6c4"/>`;
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;s+=`<path d="M910 300L${f(910+Math.cos(a-.035)*1100)} ${f(300+Math.sin(a-.035)*1100)}L${f(910+Math.cos(a+.035)*1100)} ${f(300+Math.sin(a+.035)*1100)}Z" fill="#fff2a0" opacity=".13"/>`}
 s+=`<path d="${poly(ridge(14,385,120))}" fill="#e88a2c" opacity=".75"/>`;
 for(let x=-10;x<W;){const w=26+r()*44,h=45+r()*(r()<.15?170:90);s+=`<rect x="${f(x)}" y="${f(455-h)}" width="${f(w)}" height="${f(h+20)}" fill="#c4601f" opacity=".9"/>`;for(let k=0;k<5;k++)s+=`<rect x="${f(x+6+r()*(w-14))}" y="${f(460-h+r()*h*.7)}" width="5" height="6" fill="#ffe08a" opacity=".8"/>`;x+=w+3}
 s+=`<rect y="455" width="${W}" height="265" fill="#14837f"/>`;
 for(let i=0;i<80;i++)s+=`<rect x="${f(r()*W)}" y="${f(460+r()*80)}" width="${f(12+r()*50)}" height="3" rx="1.5" fill="${r()<.5?'#8ff0e0':'#ffe58a'}" opacity="${f(.3+r()*.4)}"/>`;
 // mid roofs
 for(const[x,y,w]of[[-20,520,230],[250,545,200],[480,512,190],[1150,500,160]])s+=`<rect x="${x}" y="${y}" width="${w}" height="220" fill="#7a3416"/><rect x="${x-6}" y="${y-8}" width="${w+12}" height="12" fill="#9b4a1d"/><path d="M${x+40} ${y}v-44h34v44M${x+120} ${y}v-60M${x+104} ${y-48}h32M${x+108} ${y-60}h24" fill="#7a3416" stroke="#7a3416" stroke-width="5"/>`;
 // near roof
 s+=`<path d="M560 590H1300V740H560Z" fill="#3d1a0b"/><path d="M-20 628H580V740H-20Z" fill="#2a1208"/><rect x="560" y="584" width="740" height="12" fill="#a8521f"/><rect x="-20" y="624" width="600" height="8" fill="#6a2e14"/>`;
 // laundry
 const line=(x0,y0,x1,y1,sag,n,seed)=>{const q=rng(seed);let o=`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sag*2} ${x1} ${y1}" fill="none" stroke="${d}" stroke-width="3"/>`;for(let i=0;i<n;i++){const t=(i+.6)/(n+.2),x=(1-t)*x0+t*x1,y=(1-t)*y0+t*y1+4*sag*t*(1-t);const c=[T,'#fff4d6','#e8502a','#16918b'][i%4],k=.8+q()*.3;o+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(-6+q()*16)}) scale(${f(k)})">`+(i%3==1?`<path d="M-24 0H24L30 74H10L2 24L-6 74H-28Z" fill="${c}"/>`:i%3==2?`<path d="M-28 0H28L24 58Q0 68 -26 56Z" fill="${c}"/>`:`<path d="M-22 0Q0 12 22 0L48 18L36 34L24 26V68H-24V26L-36 34L-48 18Z" fill="${c}"/>`)+`<rect x="-16" y="-6" width="5" height="14" fill="${d}"/><rect x="11" y="-6" width="5" height="14" fill="${d}"/></g>`}return o};
 s+=`<path d="M40 628V205M660 590V230M1236 590V150" stroke="${d}" stroke-width="9" stroke-linecap="round"/>`+line(40,215,660,240,42,6,3)+line(660,300,1236,160,30,4,8);
 // banana
 s+=`<g transform="translate(700 524) rotate(-34) scale(1.6)"><path d="M0 0C10 -10 24 -10 30 -4C22 -2 16 4 16 8C30 6 38 14 40 26C30 20 20 18 12 12C8 24 -4 30 -16 30C-6 22 -4 14 -2 8C-14 10 -24 4 -28 -4C-16 -4 -8 -6 0 0Z" fill="#ffd21c" stroke="#8a5200" stroke-width="2"/></g>`;
 s+=`<ellipse cx="850" cy="588" rx="100" ry="9" fill="#1a0a02" opacity=".55" filter="url(#b4)"/><ellipse cx="1110" cy="588" rx="90" ry="8" fill="#1a0a02" opacity=".55" filter="url(#b4)"/>`;
 // slipping man (falling back to the right)
 s+=`<g>`+tap([[842,488,19],[793,477,13],[738,505,8]],d)+tap([[738,505,8],[720,492,7]],d)+tap([[848,490,19],[816,446,13],[768,430,8]],d)+tap([[768,430,8],[757,410,7]],d)+tap([[846,486,23],[890,438,28]],d)
 +tap([[884,430,11],[850,388,8],[858,346,5]],d)+tap([[900,436,11],[946,420,8],[966,378,5]],d)+`<circle cx="914" cy="401" r="23" fill="${d}"/><g transform="translate(962 366) rotate(32)" fill="${d}"><path d="M-17 0Q-16 -22 0 -22Q16 -22 17 0Z"/><ellipse rx="30" ry="6"/><path d="M-17 -6h34v5h-34z" fill="${T}"/></g></g>`;
 // chaser with pan
 s+=tap([[1102,478,19],[1060,520,13],[1074,578,8]],d)+tap([[1074,578,8],[1052,582,7]],d)+tap([[1110,478,19],[1150,522,13],[1204,528,8]],d)+tap([[1204,528,8],[1214,546,6]],d)+tap([[1106,478,22],[1076,408,28]],d)
 +tap([[1076,416,11],[1038,430,8],[1010,404,5]],d)+tap([[1090,408,11],[1122,370,8],[1102,326,6]],d)+`<circle cx="1055" cy="372" r="23" fill="${d}"/><path d="M1102 330L1068 302" stroke="${d}" stroke-width="10" stroke-linecap="round"/><ellipse cx="1038" cy="279" rx="44" ry="31" transform="rotate(36 1038 279)" fill="${d}"/><ellipse cx="1038" cy="279" rx="33" ry="21" transform="rotate(36 1038 279)" fill="none" stroke="#ffb02e" stroke-width="3"/>`;
 // motion lines
 s+=`<path d="M1170 420h70M1165 450h96M1185 482h58M742 556q34 14 74 6M756 572q26 8 50 4" stroke="#fff6d8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/>`;
 // chickens
 const hen=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-4 -6Q-10 -48 20 -52Q12 -40 26 -38Q16 -28 28 -22Q14 -12 12 -2Z" fill="#fff6dd"/><path d="M-34 0C-30 -20 0 -16 14 -8C20 -20 24 -26 34 -24C46 -22 46 -8 36 -4C34 14 16 24 -4 22C-20 20 -30 12 -34 0Z M-30 0L-54 -18L-46 -2L-58 4L-30 12Z" fill="#fff6dd"/><path d="M28 -23q2 -12 7 -5q4 -9 8 2z" fill="#e8361a"/><path d="M43 -16l14 4l-14 6z" fill="#f07a10"/><circle cx="35" cy="-15" r="2.6" fill="${d}"/><path d="M-2 4Q-6 34 -28 36Q-18 26 -30 20Q-16 16 -18 4Z" fill="#f0d9a8"/><path d="M2 21l-6 14M14 18l2 16" stroke="#f07a10" stroke-width="3"/></g>`;
 s+=hen(648,356,1.15,-18)+hen(1180,292,.9,14)+hen(820,245,.75,-6);
 for(let i=0;i<26;i++){const x=600+r()*620,y=220+r()*330;s+=`<path d="M${f(x)} ${f(y)}q9 -7 17 0q-9 6 -17 0Z" fill="#fff8e4" opacity="${f(.4+r()*.5)}" transform="rotate(${f(r()*180)} ${f(x)} ${f(y)})"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8691c"/><stop offset=".35" stop-color="#ffa41f"/><stop offset=".65" stop-color="#ffd646"/></linearGradient>`;
 return frame('hk-comedy',s,{zh:'喜剧',en:'HONG KONG COMEDY',seal:'笑片',shade:'#1c0a02'},defs)}
export default art();
