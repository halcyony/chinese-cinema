import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(31);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="900" cy="400" r="300" fill="#ffb08a" opacity=".6" filter="url(#b70)"/><circle cx="900" cy="410" r="150" fill="url(#sun)"/>`;
 s+=[[150,150,420,18],[980,200,360,14],[520,265,300,10]].map(([x,y,w,h])=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${h}" fill="#ff9a8a" opacity=".45" filter="url(#b10)"/>`).join('');
 const towers=(seed,base,hmin,hmax,col,win,wo)=>{const q=rng(seed);let o='',x=-20;while(x<W){const w=44+q()*60;let h=hmin+q()*(hmax-hmin);if(x>780&&x<990)h*=.6;const y=base-h,k=Math.floor(q()*3);
  o+=k==0?`<path d="M${f(x)} ${H}V${f(y+30)}L${f(x+w)} ${f(y)}V${H}Z" fill="${col}"/>`:k==1?`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${H-y}" rx="${f(w*.32)}" fill="${col}"/>`:`<path d="M${f(x)} ${H}V${f(y)}H${f(x+w)}V${H}ZM${f(x+w*.25)} ${f(y)}V${f(y-18)}H${f(x+w*.75)}V${f(y)}ZM${f(x+w/2-2)} ${f(y-18)}v-34h4v34Z" fill="${col}"/>`;
  if(win)for(let yy=y+40;yy<base;yy+=15)for(let xx=x+8;xx<x+w-10;xx+=12)if(q()<.3)o+=`<rect x="${f(xx)}" y="${f(yy)}" width="5" height="7" fill="${win}" opacity="${f(wo*(.4+q()*.6))}"/>`;
  x+=w+4+q()*18}return o};
 s+=towers(2,500,90,240,'#a4506e','#ffd9a8',.6)+`<rect y="380" width="${W}" height="150" fill="#ff9a80" opacity=".28" filter="url(#b30)"/>`;
 s+=towers(9,540,70,300,'#4d2a58','#ffcf8a',.85)+towers(17,610,30,170,'#241a40','#ffb46a',.9);
 // rooftop
 s+=`<rect y="592" width="${W}" height="128" fill="#0d0a22"/><rect y="588" width="${W}" height="8" fill="#e8776a" opacity=".55"/>`;
 s+=`<g stroke="#0d0a22" stroke-width="5"><path d="M-10 522H${W+10}"/>${Array.from({length:30},(_,i)=>`<path d="M${i*46+8} 522v72" stroke-width="3.5"/>`).join('')}</g>`;
 // poles and string lights
 s+=`<path d="M646 594V118M1232 594V96" stroke="#100c28" stroke-width="7"/>`;
 const str=(x0,y0,x1,y1,sag,n)=>{let o=`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sag*2} ${x1} ${y1}" fill="none" stroke="#1a1030" stroke-width="2.4"/>`;for(let i=1;i<n;i++){const u=i/n,x=(1-u)**2*x0+2*u*(1-u)*(x0+x1)/2+u*u*x1,y=(1-u)**2*y0+2*u*(1-u)*((y0+y1)/2+sag*2)+u*u*y1;o+=`<circle cx="${f(x)}" cy="${f(y+9)}" r="15" fill="#ffc46a" opacity=".6" filter="url(#b10)"/><path d="M${f(x)} ${f(y)}v5" stroke="#1a1030" stroke-width="3"/><ellipse cx="${f(x)}" cy="${f(y+10)}" rx="5" ry="6.5" fill="#fff0c0"/>`}return o};
 s+=str(-20,40,646,120,50,13)+str(646,120,1232,98,70,12)+str(646,190,1232,170,62,10)+str(1232,98,1320,120,10,3);
 // couple, seen from behind, watching the sunset
 s+=`<g transform="translate(880 612) scale(1.22)" fill="#110b26" stroke="#ff9f86" stroke-width="1.2" stroke-opacity=".7">
 <path d="M-46 -96L-42 0H-28L-22 -84L-16 0H-2L2 -96Z"/><path d="M-30 -176C-48 -174 -56 -164 -56 -148L-58 -96Q-56 -88 -48 -92L-46 -86H4L6 -150C4 -168 -6 -175 -18 -176L-19 -182H-29Z"/><path d="M-37 -196C-39 -214 -10 -216 -11 -196C-10 -190 -13 -186 -16 -183Q-24 -176 -32 -183C-35 -186 -36 -190 -37 -196Z"/>
 <path d="M24 -62L26 0H34L37 -60ZM41 -60L45 0H53L54 -62Z"/><path d="M28 -152C14 -148 10 -136 14 -122L22 -104L8 -54Q38 -42 72 -56L54 -106L62 -136C62 -148 54 -152 46 -153L44 -160H32Z"/><path d="M38 -186C20 -188 18 -172 20 -158C20 -146 14 -138 12 -130Q30 -138 40 -134Q54 -138 62 -130C56 -142 58 -156 56 -168C54 -180 48 -186 38 -186Z"/>
 <path d="M-4 -172Q24 -156 56 -130Q62 -122 54 -119Q28 -134 -2 -146Z" stroke="none"/></g>`;
 // planter
 s+=`<path d="M1110 596h90l-10 50h-70z" fill="#0d0a22"/>`+Array.from({length:40},()=>{const x=1155+(r()-.5)*100,y=590-r()*60;return`<ellipse cx="${f(x)}" cy="${f(y)}" rx="14" ry="7" transform="rotate(${f(r()*180)} ${f(x)} ${f(y)})" fill="#0d0a22"/>`}).join('');
 s+=[[470,190,1],[520,215,.75],[560,180,.6],[780,240,.8],[1040,270,.65]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-22 -6Q-10 -12 0 0Q10 -12 22 -6Q10 -6 0 6Q-10 -6 -22 -6Z" fill="#2a1840"/>`).join('');
 s+=Array.from({length:34},()=>`<circle cx="${f(r()*W)}" cy="${f(120+r()*540)}" r="${f(4+r()*16)}" fill="${r()<.6?'#ffc078':'#ff8a90'}" opacity="${f(.08+r()*.22)}" filter="url(#b4)"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#172052"/><stop offset=".3" stop-color="#5a3a78"/><stop offset=".55" stop-color="#e8646c"/><stop offset=".75" stop-color="#ffb487"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0cc"/><stop offset="1" stop-color="#ff9a70"/></linearGradient>`;
 return frame('tv-modern',s,{zh:'都市',en:'MODERN ROMANCE',seal:'情缘',shade:'#08061c'},defs)}
export default t();
