import {W,H,rng,f,ridge,poly,frame,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(73);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="690" cy="330" r="260" fill="#ffc890" opacity=".65" filter="url(#b70)"/><circle cx="660" cy="340" r="92" fill="#ffe4b8"/>`;
 s+=[[380,140,420],[760,190,360],[180,240,300],[900,90,380]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="12" fill="#f3a57c" opacity=".55" filter="url(#b10)"/>`).join('');
 s+=`<path d="${poly(ridge(5,372,90))}" fill="#3f8c82" opacity=".75"/>`;
 s+=`<rect y="392" width="${W}" height="328" fill="url(#sea)"/>`;
 for(let i=0;i<240;i++){const y=398+r()**1.2*260,x=r()<.4?600+r()*130:r()*W;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(8+r()*30+(y-390)*.1)}" height="${f(1.5+(y-390)*.008)}" rx="2" fill="${x>590&&x<740?'#ffd9a8':'#8fd8c4'}" opacity="${f(.2+r()*.45)}"/>`}
 // boats
 const boat=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-78 -16Q-50 -2 0 -4Q52 -4 92 -30Q80 10 52 18H-48Q-68 8 -78 -16Z" fill="#8a3522"/><path d="M-72 -8Q0 8 86 -22" stroke="#f2c492" stroke-width="3.5" fill="none"/><path d="M-30 -4V-30H18V-4Z" fill="#0c2e2c"/><rect x="-22" y="-24" width="11" height="10" fill="#ffd58a"/><rect x="-2" y="-24" width="11" height="10" fill="#ffd58a"/><path d="M38 -8V-104M-52 -6V-58" stroke="#0c2e2c" stroke-width="4"/><path d="M38 -100l30 9l-30 10z" fill="#e0643a"/><path d="M38 -102L88 -28M-52 -56L-2 -30" stroke="#0c2e2c" stroke-width="1.2"/><path d="M-70 26h110M-40 36h60" stroke="#062422" stroke-width="5" opacity=".6"/></g>`;
 s+=boat(560,452,.8)+boat(735,496,1.15)+boat(420,412,.45);
 // temple on a stone terrace
 const ridgeRoof=(x,y,w,h)=>{const top=y-h;let o=`<path d="M${x-w} ${y-22}Q${x-w*.8} ${y+4} ${x-w*.6} ${y}H${x+w*.6}Q${x+w*.8} ${y+4} ${x+w} ${y-22}Q${x+w*.72} ${y-24} ${x+w*.55} ${top}Q${x} ${top+26} ${x-w*.55} ${top}Q${x-w*.72} ${y-24} ${x-w} ${y-22}Z" fill="url(#tile)"/>`;
  for(let i=-9;i<=9;i++)o+=`<path d="M${f(x+i*w*.053)} ${f(top+17-Math.abs(i)*1.4)}L${f(x+i*w*.068)} ${y-3}" stroke="#5a1c10" stroke-width="3" opacity=".7"/>`;
  o+=`<path d="M${x-w*.6} ${y}H${x+w*.6}" stroke="#f0b078" stroke-width="4"/>`;
  // swallowtail ridge
  o+=`<path d="M${x-w*.86} ${top-50}Q${x-w*.45} ${top+34} ${x} ${top+14}Q${x+w*.45} ${top+34} ${x+w*.86} ${top-50}L${x+w*.79} ${top-28}L${x+w*.75} ${top-44}Q${x+w*.42} ${top+18} ${x} ${top-1}Q${x-w*.42} ${top+18} ${x-w*.75} ${top-44}L${x-w*.79} ${top-28}Z" fill="#a8391f" stroke="#ffd0a0" stroke-width="2"/>`;return o};
 const c='#4a140e';
 s+=`<g transform="translate(-48 0)"><g><rect x="826" y="392" width="312" height="112" fill="${c}"/><rect x="884" y="296" width="196" height="60" fill="${c}"/>`;
 for(let i=0;i<6;i++)s+=`<rect x="${834+i*57}" y="394" width="12" height="110" fill="#b4452a"/>`;
 s+=`<path d="M954 504V434Q982 408 1010 434V504Z" fill="#ffc466"/><path d="M982 422V504" stroke="#7a2a14" stroke-width="3"/>`+[866,1066].map(x=>`<rect x="${x}" y="432" width="34" height="40" fill="#ffb457" opacity=".9"/><path d="M${x+11} 432v40M${x+22} 432v40M${x} 452h34" stroke="${c}" stroke-width="3"/>`).join('')+[920,962,1004].map(x=>`<rect x="${x}" y="318" width="22" height="24" rx="11" fill="#ffc466" opacity=".85"/>`).join('');
 s+=ridgeRoof(982,398,220,62)+ridgeRoof(982,302,156,56)+`<circle cx="982" cy="246" r="11" fill="#ffc466"/><path d="M982 236v-16" stroke="#ffc466" stroke-width="4"/></g>`+lan(926,428,.42)+lan(1038,428,.42)+`</g>`;
 s+=`<path d="M800 504H1190L1200 556H786Z" fill="#163c38"/><path d="M800 504H1190" stroke="#e6a878" stroke-width="5"/>`;
 // harbour wall
 s+=`<path d="M520 586L640 560H1300V720H520Z" fill="#0d2a28"/><path d="M520 586L640 560H1300" stroke="#e8a070" stroke-width="6" fill="none"/>`;
 for(let row=0;row<4;row++)for(let x=540+(row%2)*40;x<1300;x+=82)s+=`<rect x="${x}" y="${578+row*30}" width="76" height="24" rx="5" fill="#1d4440" opacity="${f(.35+r()*.4)}"/>`;
 // banyan
 const b='#06201e';
 s+=`<g transform="translate(46 -6)"><g fill="${b}"><path d="M1176 566Q1210 500 1196 420Q1190 330 1100 232L1124 224Q1196 290 1220 340Q1216 260 1180 180L1208 180Q1250 260 1248 340Q1262 300 1300 270V590Z"/><path d="M1180 566q-30 8 -62 4q40 -6 70 -30zM1240 556q30 14 60 12v14h-90z"/></g>`;
 for(const[x,y,a,bb]of[[1120,170,120,76],[1220,120,140,100],[1040,200,86,52],[1270,230,100,80],[1140,100,100,66],[1060,140,80,50]]){s+=`<ellipse cx="${x}" cy="${y}" rx="${a*.8}" ry="${bb*.7}" fill="${b}"/>`;for(let i=0;i<150;i++){const t=r()*6.283,d=.55+r()*.5,X=x+Math.cos(t)*a*d,Y=y+Math.sin(t)*bb*d;s+=`<ellipse cx="${f(X)}" cy="${f(Y)}" rx="12" ry="6.5" transform="rotate(${f(r()*180)} ${f(X)} ${f(Y)})" fill="${b}"/>`}}
 for(let i=0;i<22;i++){const x=1085+r()*200,y=210+r()*60,l=60+r()*(x>1170?190:100);s+=`<path d="M${f(x)} ${f(y)}q${f(-6+r()*12)} ${f(l/2)} ${f(-3+r()*6)} ${f(l)}" stroke="${b}" stroke-width="${f(1+r()*2)}" fill="none"/>`}
 s+=`</g>`;
 // elder and child sitting on the wall, seen from behind
 s+=`<g fill="#041614" stroke="#ffb888" stroke-width="1.8" stroke-opacity=".85">
 <path d="M706 563C702 532 706 500 722 486Q730 478 742 478L741 470H759L758 478Q774 479 782 490C796 506 798 536 794 563Z"/><ellipse cx="750" cy="455" rx="18" ry="20"/><path d="M730 450Q732 430 751 430Q770 431 771 450Q750 442 730 450Z"/>
 <path d="M820 563C818 542 822 522 832 516Q838 512 845 512V506H857V512Q866 513 871 519C879 528 880 544 878 563Z"/><circle cx="851" cy="494" r="15"/><circle cx="851" cy="476" r="6"/></g>
 <path d="M782 500Q806 530 828 536" stroke="#041614" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M696 563L676 508" stroke="#041614" stroke-width="5" stroke-linecap="round"/><path d="M676 508q-12 -2 -12 10" stroke="#041614" stroke-width="5" fill="none"/>`;
 s+=[[500,150,1],[548,178,.75],[462,190,.6]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-26 -4Q-12 -16 0 0Q12 -16 26 -4Q12 -8 0 6Q-12 -8 -26 -4Z" fill="#0c2e2c"/>`).join('');
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b4a4c"/><stop offset=".25" stop-color="#3a9288"/><stop offset=".42" stop-color="#e99a6e"/><stop offset=".55" stop-color="#f7b886"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9284"/><stop offset=".4" stop-color="#176058"/><stop offset="1" stop-color="#05201f"/></linearGradient><linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2602f"/><stop offset="1" stop-color="#8c2c18"/></linearGradient>`;
 return frame('lang-hokkien',s,{zh:'闽南语',en:'HOKKIEN &amp; TAIWANESE',seal:'乡音',shade:'#021614'},defs)}
export default t();
