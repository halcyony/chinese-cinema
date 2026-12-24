import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function wuxia(){
 const cols=['#7fa9a6','#5f8f90','#3f7276','#24555b','#123a41'];
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="905" cy="262" r="260" fill="#f6efd2" opacity=".45" filter="url(#b70)"/><circle cx="905" cy="262" r="186" fill="url(#moon)"/>`;
 [[11,300,230],[25,375,210],[37,450,190],[52,540,150],[64,640,110]].forEach(([sd,y,a],i)=>{s+=`<path d="${poly(ridge(sd,y,a))}" fill="url(#m${i})"/>`;
  s+=`<ellipse cx="${[300,900,420,1000,600][i]}" cy="${y+95}" rx="620" ry="42" fill="#dfeee6" opacity="${.34-.05*i}" filter="url(#b30)"/>`});
 // birds
 s+=[[640,150,1],[690,172,.8],[610,190,.7]].map(([x,y,k])=>`<path d="M${x-16*k} ${y-6*k}q${8*k} ${-6*k} ${16*k} ${6*k}q${8*k} ${-12*k} ${16*k} ${-6*k}" fill="none" stroke="#123a41" stroke-width="${3*k}" stroke-linecap="round"/>`).join('');
 // bamboo
 const r=rng(8);const bamboo=(x0,y0,x1,y1,w,c,seed)=>{const q=rng(seed);let o='';const cx=x0+(x1-x0)*.15,cy=y0+(y1-y0)*.62;const P=t=>[(1-t)**2*x0+2*(1-t)*t*cx+t*t*x1,(1-t)**2*y0+2*(1-t)*t*cy+t*t*y1];
  o+=`<path d="M${x0} ${y0}Q${f(cx)} ${f(cy)} ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  for(let t=.08;t<1;t+=.09){const[a,b]=P(t);o+=`<path d="M${f(a-w*.75)} ${f(b)}h${f(w*1.5)}" stroke="${c}" stroke-width="${w*.45}" stroke-linecap="round"/>`;
   if(t>.3)for(let k=0;k<4;k++){const an=(q()*150+15)*(q()<.5?1:-1)*Math.PI/180+Math.PI/2,L=46+q()*50;const ex=a+Math.cos(an)*L,ey=b+Math.abs(Math.sin(an))*L*.75;const nx=(ey-b)*.13,ny=(a-ex)*.13;o+=`<path d="M${f(a)} ${f(b)}Q${f((a+ex)/2+nx)} ${f((b+ey)/2+ny)} ${f(ex)} ${f(ey)}Q${f((a+ex)/2-nx)} ${f((b+ey)/2-ny)} ${f(a)} ${f(b)}" fill="${c}"/>`}}
  return o};
 s+=bamboo(1190,760,860,402,13,'#0a2329',3)+bamboo(1100,760,1215,60,15,'#0a2329',5)+bamboo(1225,760,1300,-40,18,'#061a1f',9)+bamboo(1010,760,1050,300,9,'#12363d',14);
 // swordsman on the bent bamboo
 s+=`<g transform="translate(866 402) scale(1.12)" fill="#07181d">
 <path d="M-3 -2C-10 -30 -14 -58 -12 -86C-16 -98 -14 -112 -6 -120L10 -121C20 -114 22 -100 18 -88C22 -60 16 -28 12 -1L4 0L2 -30L-1 0Z"/>
 <path d="M-8 -116C-34 -108 -62 -96 -92 -102C-112 -106 -126 -98 -146 -106C-132 -90 -112 -86 -96 -86C-116 -78 -132 -70 -154 -72C-128 -54 -92 -56 -66 -66C-44 -74 -26 -84 -10 -92Z"/>
 <path d="M-12 -80C-24 -58 -36 -40 -60 -28C-40 -26 -22 -34 -8 -46Z"/>
 <ellipse cx="3" cy="-130" rx="9" ry="11"/><path d="M-30 -130L3 -156L36 -130Q3 -122 -30 -130Z"/>
 <path d="M12 -112C26 -104 38 -92 46 -78L41 -74C32 -84 20 -92 8 -96Z"/></g>
 <path d="M906 326L1010 416" stroke="#07181d" stroke-width="5" stroke-linecap="round" transform="translate(4 -10)"/><path d="M921 330L1004 402" stroke="#f3f7ee" stroke-width="1.6" stroke-linecap="round" transform="translate(4 -8)" opacity=".9"/><path d="M906 334l16 -18" stroke="#07181d" stroke-width="6" stroke-linecap="round" transform="translate(6 -6)"/>`;
 // near leaves blurred
 s+=`<g filter="url(#b4)" fill="#041216">${Array.from({length:16},()=>{const x=r()*420-40,y=r()*150-50,a=r()*70+10;return`<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M0 0Q70 -22 150 0Q70 18 0 0"/>`}).join('')}</g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c4a52"/><stop offset=".4" stop-color="#6fa19d"/><stop offset=".75" stop-color="#cfe0d2"/></linearGradient><radialGradient id="moon"><stop offset="0" stop-color="#fffbe9"/><stop offset=".85" stop-color="#f7efd0"/><stop offset="1" stop-color="#eadfb6"/></radialGradient>${cols.map((c,i)=>`<linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".6" stop-color="${c}" stop-opacity="${.55+.1*i}"/><stop offset="1" stop-color="${cols[Math.min(4,i+1)]}"/></linearGradient>`).join('')}`;
 return frame('wuxia',s,{zh:'武侠',en:'WUXIA  ·  SWORDS &amp; HEROES',seal:'江湖',shade:'#04161a'},defs)}
export default wuxia();
