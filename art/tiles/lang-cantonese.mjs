import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(52);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 for(let i=0;i<110;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*260)}" r="${f(.6+r()*1.4)}" fill="#dce8ff" opacity="${f(.2+r()*.6)}"/>`;
 s+=`<circle cx="520" cy="130" r="110" fill="#8fb4ff" opacity=".35" filter="url(#b30)"/><circle cx="520" cy="130" r="48" fill="#eef3ff"/><ellipse cx="760" cy="420" rx="620" ry="110" fill="#ff5a5a" opacity=".38" filter="url(#b70)"/>`;
 // peak
 s+=`<path d="M-20 420C120 380 220 390 330 330C420 290 470 320 560 300C680 270 760 170 880 180C990 190 1040 260 1130 270C1200 280 1250 250 1300 260V480H-20Z" fill="#132353"/><path d="M866 180v-14h44l-6 -10h-32z M884 156v-16h3v16z" fill="#132353"/><rect x="872" y="170" width="32" height="4" fill="#ffd9a0"/>`;
 for(let i=0;i<120;i++){const x=300+r()*960,y=300+r()*120-(x>700&&x<1050?70:0);s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1+r()*1.3)}" fill="#ffd28a" opacity="${f(.25+r()*.55)}"/>`}
 // skyline
 const city=(seed,hmin,hmax,col,p)=>{const q=rng(seed);let o='',x=-20;while(x<W){const w=26+q()*42,h=hmin+q()*(hmax-hmin),y=470-h;o+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${col}"/>`;if(q()<.35)o+=`<path d="M${f(x+w*.2)} ${f(y)}L${f(x+w/2)} ${f(y-20)}L${f(x+w*.8)} ${f(y)}ZM${f(x+w/2-1.5)} ${f(y-18)}v-24h3v24Z" fill="${col}"/>`;const tone=['#ffd98a','#bfe4ff','#ff8a7a','#fff2cf'][Math.floor(q()*4)];if(q()<.4)o+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="3" fill="${tone}"/>`;for(let yy=y+9;yy<462;yy+=10)for(let xx=x+5;xx<x+w-6;xx+=9)if(q()<p)o+=`<rect x="${f(xx)}" y="${f(yy)}" width="4" height="5" fill="${tone}" opacity="${f(.35+q()*.65)}"/>`;x+=w+3+q()*8}return o};
 s+=city(3,60,190,'#1b2c66',.3)+city(11,24,120,'#0c1438',.45);
 // water
 s+=`<rect y="468" width="${W}" height="252" fill="url(#sea)"/><rect y="465" width="${W}" height="6" fill="#ffc890" opacity=".6"/>`;
 let refl='';for(let i=0;i<330;i++){const x=r()*W,y=476+r()**1.3*200,w=8+r()*34+(y-470)*.12;refl+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(1.6+(y-470)*.012)}" rx="2" fill="${['#ffd98a','#8fc4ff','#ff6a5a','#fff2cf'][Math.floor(r()*4)]}" opacity="${f(.6-(y-470)*.0022)}"/>`}s+=refl;
 // light trails
 s+=[['#ff6a50','M300 520Q760 500 1300 548',5],['#ffd27a','M420 532Q860 518 1300 570',3],['#8fd0ff','M-20 486Q300 494 640 484',3]].map(([c,d,w])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*3}" opacity=".5" filter="url(#b10)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w*.6}" opacity=".9"/>`).join('');
 // junk
 const sail=(x,top,bot,wl,wr,n)=>{const h=bot-top;const d=`M${x-wl*.55} ${top+h*.1}Q${x} ${top-h*.04} ${x+wr*.45} ${top}C${x+wr*.95} ${top+h*.25} ${x+wr*1.1} ${top+h*.62} ${x+wr} ${bot-8}Q${x+wr*.3} ${bot+10} ${x-wl} ${bot-h*.05}C${x-wl*.92} ${top+h*.55} ${x-wl*.8} ${top+h*.3} ${x-wl*.55} ${top+h*.1}Z`;
  let o=`<path d="M${x} ${bot+60}V${top-30}" stroke="#14070c" stroke-width="7"/><path d="${d}" fill="url(#sail)"/><clipPath id="c${x}"><path d="${d}"/></clipPath><g clip-path="url(#c${x})">`;
  for(let i=1;i<n;i++){const y=top+h*i/n;o+=`<path d="M${x-wl-20} ${y+6}Q${x} ${y-10} ${x+wr+40} ${y-2}" fill="none" stroke="#3c060c" stroke-width="5"/><path d="M${x-wl-20} ${y+11}Q${x} ${y-5} ${x+wr+40} ${y+3}" fill="none" stroke="#ff9a70" stroke-width="2" opacity=".55"/>`}
  o+=`<path d="M${x} ${top}V${bot}" stroke="#3c060c" stroke-width="4" opacity=".7"/></g><path d="M${x} ${top-30}l30 6l-30 9z" fill="#ff4a38"/>`;return o};
 s+=`<ellipse cx="900" cy="370" rx="260" ry="190" fill="#ff4030" opacity=".35" filter="url(#b70)"/>`;
 s+=sail(748,268,484,56,62,6)+sail(906,132,480,82,124,9)+sail(1092,252,478,52,76,6);
 s+=`<path d="M636 486L694 496Q760 516 890 516Q1040 516 1120 498L1150 462L1204 456L1192 500Q1176 556 1120 566Q930 588 760 566Q686 550 636 486Z" fill="#13070d"/><path d="M660 506Q900 548 1196 490" fill="none" stroke="#b83a30" stroke-width="5"/><path d="M700 492v-14M760 510v-22M1120 496v-20M1160 460v-16" stroke="#13070d" stroke-width="5"/>`;
 for(let i=0;i<9;i++)s+=`<rect x="${790+i*38}" y="${534-Math.abs(i-4)}" width="10" height="7" rx="2" fill="#ffc861"/>`;
 s+=`<circle cx="1184" cy="446" r="22" fill="#ffb040" opacity=".8" filter="url(#b10)"/><circle cx="1184" cy="446" r="6" fill="#ffe2a0"/>`;
 let rf='';for(let k=0;k<13;k++){const y=576+k*10;for(const[x,w,c]of[[760,70,'#c02a26'],[920,170,'#d8332c'],[1100,100,'#c02a26']]){const ww=w*(1-k*.05)*(.5+r()*.6);rf+=`<rect x="${f(x-ww/2+(r()-.5)*40)}" y="${y}" width="${f(ww)}" height="4" rx="2" fill="${c}" opacity="${f(.75-k*.05)}"/>`}}s+=rf;
 s+=`<path d="M660 560Q760 590 900 582M1120 574q60 2 130 -12" stroke="#cfe0ff" stroke-width="3" opacity=".5" fill="none"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a24"/><stop offset=".4" stop-color="#14296a"/><stop offset=".65" stop-color="#5a3a7a"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a356e"/><stop offset=".35" stop-color="#0e1a48"/><stop offset="1" stop-color="#040820"/></linearGradient><linearGradient id="sail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a3c"/><stop offset=".55" stop-color="#d0231f"/><stop offset="1" stop-color="#7c0c18"/></linearGradient>`;
 return frame('lang-cantonese',s,{zh:'粤语',en:'CANTONESE',seal:'粤韵',shade:'#030616'},defs)}
export default t();
