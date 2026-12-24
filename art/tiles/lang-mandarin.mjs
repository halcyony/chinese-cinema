import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(61);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="820" cy="280" r="300" fill="#ffb040" opacity=".6" filter="url(#b70)"/><circle cx="820" cy="270" r="150" fill="url(#sun)"/>`;
 s+=[[500,250,420],[1100,210,380],[830,330,520]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="9" fill="#d8503a" opacity=".55" filter="url(#b4)"/>`).join('');
 s+=`<path d="${poly(ridge(14,370,150))}" fill="#b8402f" opacity=".75"/>`;
 // smooth crest through points, wall runs along it
 const crest=(P)=>{const o=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;for(let k=0;k<20;k++){const u=k/20;o.push([0,1].map(d=>.5*(2*p1[d]+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u*u+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u**3)))}}o.push(P.at(-1));return o};
 const hill=(C,col)=>`<path d="M${C.map(([x,y])=>f(x)+' '+f(y)).join('L')}L${C.at(-1)[0]} ${H+20}L${C[0][0]} ${H+20}Z" fill="${col}"/>`;
 const wall=(C,h,body,lit)=>{const top=C.map(([x,y])=>f(x)+' '+f(y-h)).join('L');let o=`<path d="M${top}L${[...C].reverse().map(([x,y])=>f(x)+' '+f(y+3)).join('L')}Z" fill="${body}"/><path d="M${top}" fill="none" stroke="${lit}" stroke-width="${h*.14}"/>`;let d=0;for(let i=1;i<C.length;i++){d+=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]);if(d>h*.62){d=0;const[x,y]=C[i];o+=`<rect x="${f(x-h*.17)}" y="${f(y-h*1.36)}" width="${f(h*.34)}" height="${f(h*.4)}" fill="${body}"/><rect x="${f(x-h*.17)}" y="${f(y-h*1.36)}" width="${f(h*.34)}" height="${f(h*.09)}" fill="${lit}"/>`}}return o};
 const tower=(x,y,w,body,lit)=>{const h=w*.82,t=y-h;let o=`<path d="M${x-w/2} ${y+w*.16}L${x-w*.45} ${t}H${x+w*.45}L${x+w/2} ${y+w*.16}Z" fill="${body}"/><rect x="${x-w*.53}" y="${t-w*.07}" width="${w*1.06}" height="${w*.09}" fill="${body}"/><rect x="${x-w*.53}" y="${t-w*.08}" width="${w*1.06}" height="${w*.025}" fill="${lit}"/>`;for(let i=0;i<5;i++)o+=`<rect x="${x-w*.53+i*w*.235}" y="${t-w*.17}" width="${w*.12}" height="${w*.11}" fill="${body}"/>`;for(const dx of[-.24,0,.24])o+=`<path d="M${x+dx*w-w*.065} ${t+h*.48}v${-h*.18}a${w*.065} ${w*.065} 0 0 1 ${w*.13} 0v${h*.18}z" fill="#ffc45a"/>`;return o};
 // far wall
 const A=crest([[-20,452],[130,400],[260,430],[390,384],[500,420],[610,356],[720,414],[840,400],[960,436],[1080,370],[1170,392],[1300,336]]);
 s+=hill(A,'#8c2a2a')+wall(A,11,'#a9422f','#ffb46a')+tower(390,376,26,'#a9422f','#ffb46a')+tower(610,348,22,'#a9422f','#ffb46a')+tower(1080,362,30,'#a9422f','#ffb46a');
 s+=`<rect y="420" width="${W}" height="90" fill="#ff8a50" opacity=".35" filter="url(#b30)"/>`;
 // main ridge with the watchtower
 const B=crest([[-20,600],[180,560],[360,580],[520,512],[640,540],[760,450],[860,392],[950,372],[1040,420],[1110,486],[1200,470],[1300,410]]);
 s+=hill(B,'#56141f')+wall(B,26,'#7e2624','#ffc066')+tower(950,358,108,'#6c1d22','#ffc066')+`<path d="M908 ${358-108*.82-18}h84l-14 -16h-56z" fill="#3c0c16"/>`+tower(1228,440,64,'#6c1d22','#ffc066')+tower(640,526,58,'#6c1d22','#ffc066');
 s+=`<ellipse cx="780" cy="560" rx="560" ry="34" fill="#f07048" opacity=".35" filter="url(#b30)"/>`;
 const C=crest([[-20,640],[220,668],[520,626],[780,644],[900,584],[1030,548],[1150,588],[1300,540]]);
 s+=hill(C,'#2b0712')+wall(C,36,'#471018','#e8884a')+tower(1042,530,120,'#38091a','#e8884a');
 // pines
 for(let i=0;i<60;i++){const x=r()*W,base=(x>640?640:660)+r()*60,h=30+r()*46;s+=`<path d="M${f(x)} ${f(base-h)}l${f(h*.16)} ${f(h*.34)}h${f(-h*.07)}l${f(h*.2)} ${f(h*.34)}h${f(-h*.1)}l${f(h*.2)} ${f(h*.32)}h${f(-h*.78)}l${f(h*.2)} ${f(-h*.32)}h${f(-h*.1)}l${f(h*.2)} ${f(-h*.34)}h${f(-h*.07)}z" fill="#1c040c"/>`}
 // cranes: flying left, long neck forward, legs trailing
 const crane=(x,y,k,a)=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(${a})"><path d="M8 -4C24 -46 58 -82 116 -96L106 -86L124 -84L104 -74L118 -68L94 -62L104 -54C76 -44 48 -22 34 2Z" fill="#e9c9a0"/><path d="M116 -96L106 -86L124 -84L104 -74L118 -68L94 -62L104 -54L84 -50Q86 -76 116 -96Z" fill="#24050c"/>
 <path d="M38 4L132 14M34 9L126 24" stroke="#24050c" stroke-width="3.2" fill="none"/><path d="M-30 0C-12 -12 20 -10 48 2C24 14 -8 14 -30 6Z" fill="#fff3dc"/><path d="M40 -1L66 6L42 10Z" fill="#24050c"/><path d="M-26 2C-48 0 -62 -14 -82 -14" stroke="#fff3dc" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-62 -10C-70 -14 -76 -15 -82 -14" stroke="#24050c" stroke-width="6" fill="none"/><circle cx="-84" cy="-14" r="6" fill="#fff3dc"/><circle cx="-85" cy="-18" r="3.4" fill="#e0281e"/><path d="M-88 -16L-112 -10L-87 -11Z" fill="#24050c"/>
 <path d="M-8 -2C-8 -52 8 -100 54 -134L49 -119L68 -120L51 -106L66 -99L45 -91L56 -81C34 -62 26 -30 22 0Z" fill="#fff3dc"/><path d="M54 -134L49 -119L68 -120L51 -106L66 -99L45 -91L56 -81L38 -76Q30 -106 54 -134Z" fill="#24050c"/></g>`;
 s+=crane(600,230,1.05,6)+crane(1085,140,.72,-4);
 s+=Array.from({length:50},()=>`<circle cx="${f(r()*W)}" cy="${f(r()*560)}" r="${f(1+r()*2.4)}" fill="#ffd890" opacity="${f(.2+r()*.5)}"/>`).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0514"/><stop offset=".3" stop-color="#8c0f22"/><stop offset=".55" stop-color="#e2562c"/><stop offset=".7" stop-color="#ffb04a"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b8"/><stop offset="1" stop-color="#ffae32"/></linearGradient>`;
 return frame('lang-mandarin',s,{zh:'国语',en:'MANDARIN',seal:'华夏',shade:'#160208'},defs)}
export default t();
