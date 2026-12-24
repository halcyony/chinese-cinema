import {W,H,rng,f,ridge,poly,frame,bamboo} from '../lib.mjs';
function t(){
 const r=rng(53),c='#06190f';
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="960" cy="70" r="300" fill="#fff3c4" opacity=".85" filter="url(#b70)"/>`;
 const cane=(x,w,col,o,lean)=>{let g=`<g opacity="${o}"><path d="M${f(x)} 740L${f(x+lean)} -20" stroke="${col}" stroke-width="${f(w)}"/>`;for(let y=700-r()*80;y>0;y-=70+r()*40){const xx=x+lean*(740-y)/760;g+=`<path d="M${f(xx-w*.75)} ${f(y)}h${f(w*1.5)}" stroke="${col}" stroke-width="${f(w*.4)}" stroke-linecap="round"/>`}return g+'</g>'};
 for(let i=0;i<38;i++)s+=cane(r()*1320-20,4+r()*5,'#7ea88c',f(.35+r()*.3),(r()-.5)*70);
 s+=`<rect y="300" width="${W}" height="420" fill="url(#mist)"/>`;
 for(let i=0;i<14;i++)s+=cane([30,120,215,330,420,505,590,665,1010,1095,1150,1215,740,330][i],9+r()*7,'#3f7458',.85,(r()-.5)*90);
 for(let i=0;i<260;i++){const x=r()*W,y=r()*260-20;s+=`<path transform="translate(${f(x)} ${f(y)}) rotate(${f(20+r()*140)})" d="M0 0Q22 -7 50 0Q22 6 0 0Z" fill="${r()<.5?'#4d8763':'#2f654a'}" opacity="${f(.5+r()*.5)}"/>`}
 // light shafts
 for(const[x,w,o]of[[1040,70,.3],[910,40,.36],[790,100,.22],[1170,50,.26],[600,44,.18]])s+=`<path d="M${x} -20h${w}L${x-380+w*1.8} 740H${x-380-w*.4}Z" fill="#fff5c8" opacity="${o}" filter="url(#b10)"/>`;
 s+=`<ellipse cx="840" cy="560" rx="460" ry="60" fill="#dff0d0" opacity=".55" filter="url(#b30)"/>`;
 s+=`<path d="M560 720Q700 610 860 640T1060 592Q1140 566 1300 600V740H560Z" fill="#123524"/>`;
 // near bamboo
 s+=bamboo(1262,760,1178,-30,30,c,3)+bamboo(1150,760,1236,-20,16,c,8)+bamboo(628,760,566,-30,22,c,5)+bamboo(40,760,112,-30,30,c,9)+bamboo(150,760,100,-30,14,c,12);
 // leaping figure
 s+=`<g transform="translate(860 262) scale(1.3) rotate(-6)"><ellipse rx="140" ry="90" fill="#fff6cc" opacity=".55" filter="url(#b30)"/>
 <g fill="${c}"><path d="M-6 -22C-50 -44 -84 -10 -150 -30C-118 -4 -126 6 -160 22C-108 20 -104 36 -128 58C-76 40 -48 44 -14 14Z"/>
 <path d="M-4 -40Q14 -46 22 -34L12 -4L20 14L-16 20L-12 -6Z"/>
 <path d="M-4 6L30 14L44 40L56 46L53 52L36 46L20 28L-12 20Z"/><path d="M-12 8L-30 34L-64 46L-72 54L-68 58L-56 52L-22 44L8 18Z"/>
 <path d="M14 -36L40 -30L64 -46L69 -40L44 -18L12 -22Z"/><path d="M-4 -38L-28 -52L-44 -74L-37 -77L-20 -60L6 -46Z"/>
 <circle cx="16" cy="-54" r="11"/><circle cx="10" cy="-66" r="5"/><path d="M8 -62Q-16 -70 -42 -56Q-20 -58 6 -50Z"/></g>
 <path d="M64 -42L134 -82L136 -79L68 -36Z" fill="#fff6d0"/><path d="M60 -48l10 14" stroke="${c}" stroke-width="4"/><path d="M-10 -4Q-40 4 -74 -6Q-48 16 -10 8Z" fill="#e8c66a"/></g>`;
 // waiting figure with broad hat
 s+=`<g transform="translate(1056 602) scale(1.18)"><ellipse cy="2" rx="44" ry="7" fill="${c}" opacity=".6"/><g fill="${c}"><path d="M-13 -100Q0 -106 13 -100Q18 -70 24 -40L28 -4L8 -7L0 -40L-8 -7L-28 -4L-24 -40Q-18 -70 -13 -100Z"/><path d="M-14 -5h8v7h-13ZM7 -5h8l5 7h-13Z"/><circle cy="-112" r="10"/><path d="M-32 -112Q-10 -122 0 -134Q10 -122 32 -112Q0 -106 -32 -112Z"/><path d="M-13 -98L-28 -68L-20 -64L-6 -84ZM13 -98L26 -68L20 -64L8 -84Z"/></g><path d="M-44 -34L30 -92" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M-16 -66h32v8h-32z" fill="#e8c66a"/></g>`;
 for(let i=0;i<46;i++)s+=`<path transform="translate(${f(430+r()*830)} ${f(60+r()*540)}) rotate(${f(r()*180)}) scale(${f(.35+r()*.45)})" d="M0 0Q22 -8 50 0Q22 7 0 0Z" fill="${r()<.7?'#2d5c40':'#f0dc98'}"/>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(560+r()*620)}" cy="${f(r()*560)}" r="${f(.8+r()*2)}" fill="#fff6c8" opacity="${f(.25+r()*.6)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbf9c"/><stop offset=".5" stop-color="#d3e6c6"/><stop offset="1" stop-color="#5d9276"/></linearGradient><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6cc" stop-opacity="0"/><stop offset=".55" stop-color="#cfe6cc" stop-opacity=".7"/><stop offset="1" stop-color="#3c6b52" stop-opacity=".6"/></linearGradient>`;
 return frame('hujinquan',s,{zh:'胡金铨',en:'KING HU',seal:'侠隐',shade:'#03140c'},defs)}
export default t();
