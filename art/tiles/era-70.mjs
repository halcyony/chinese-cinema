import {W,H,rng,f,frame} from '../lib.mjs';
function t(){
 const r=rng(71);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 const cx=760,cy=360;
 [[520,'#a23d14'],[440,'#c4531a'],[360,'#e06f1f'],[284,'#f08f2a'],[212,'#f9b13c'],[142,'#ffd469']].forEach(([R,c])=>s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}"/>`);
 s+=`<circle cx="${cx}" cy="${cy}" r="90" fill="#fff0b8" opacity=".9"/>`;
 for(let i=0;i<6;i++)s+=`<rect x="0" y="${cy+4+i*26}" width="${W}" height="${4+i*2}" fill="#7a2a10" opacity=".55"/>`;
 // far city
 let x=40;while(x<W){const w=40+r()*70,h=50+r()*90;s+=`<rect x="${f(x)}" y="${f(470-h)}" width="${f(w)}" height="${f(h+200)}" fill="#8a3412"/>`;if(r()<.6)s+=`<path d="M${f(x+w/2)} ${f(470-h)}v-30m-14 8h28m-22 10h16" stroke="#8a3412" stroke-width="3"/>`;x+=w+4}
 // rooftop opposite
 s+=`<path d="M812 392H1090V376H1280V720H812Z" fill="#3b1508"/><rect x="800" y="388" width="300" height="12" fill="#3b1508"/>`;
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)if(r()<.7)s+=`<rect x="${834+i*52}" y="${420+j*48}" width="24" height="28" fill="#ffb648" opacity="${f(.45+r()*.45)}"/>`;
 s+=`<path d="M300 462H470V436H600V480H812V720H300Z" fill="#552010"/>`;
 // water tank
 s+=`<path d="M448 436L458 368H530L540 436M470 436V390M516 436V390" stroke="#552010" stroke-width="7" fill="none"/><rect x="452" y="318" width="84" height="66" rx="8" fill="#552010"/>`;
 // fighter in a bow stance, punching
 s+=`<circle cx="925" cy="300" r="110" fill="#fff0b8" opacity=".35" filter="url(#b30)"/><g transform="translate(925 390) scale(1.12)" fill="#1c0803">
 <path d="M-6 -86L-46 -70L-54 -46L-50 -8L-64 -3V0H-38L-36 -8L-36 -46L-30 -56L10 -64Z"/>
 <path d="M0 -92L24 -66L62 -10L60 0H82L80 -5L74 -10L40 -72L20 -96Z"/>
 <path d="M-14 -138Q2 -148 18 -138Q18 -110 22 -86Q4 -68 -12 -82Q-14 -110 -14 -138Z"/>
 <path d="M-8 -138L-44 -132L-84 -134L-84 -122L-44 -118L-6 -120Z"/><rect x="-100" y="-137" width="19" height="18" rx="5"/>
 <path d="M12 -136L40 -112L44 -100L16 -94L12 -104L28 -108L6 -122Z"/><rect x="2" y="-107" width="17" height="16" rx="5"/>
 <path d="M-4 -156h11v16h-11Z"/><ellipse cx="0" cy="-163" rx="13" ry="15"/><path d="M-12 -170Q-10 -186 7 -181Q20 -178 14 -161Q4 -174 -12 -170Z"/>
 <path d="M-14 -96L19 -100L21 -88L-12 -83Z" fill="#a8240e"/><path d="M16 -96Q40 -100 66 -114Q50 -88 20 -86Z" fill="#a8240e"/></g>`;
 // window surround
 const wd='#1e0c05';
 s+=`<path d="M0 0H1280V30H0Z M0 0H36V720H0Z M1248 0H1280V720H1248Z" fill="${wd}"/><path d="M340 0h16V560h-16Z" fill="${wd}"/><path d="M36 30Q60 250 36 560H190Q112 380 236 30Z" fill="#5c220c"/><path d="M70 30Q76 260 48 540M120 30Q112 270 90 530M176 30Q126 260 132 540" stroke="#a84a18" stroke-width="10" fill="none" opacity=".55"/>`;
 // sill / tabletop
 s+=`<rect y="558" width="${W}" height="162" fill="url(#sill)"/><rect y="554" width="${W}" height="9" fill="#e98a34"/>`;
 // turntable in three-quarter view
 s+=`<g><path d="M652 516H968L988 570H632Z" fill="#8c4a1e"/><rect x="632" y="570" width="356" height="42" fill="#4a2410"/><path d="M652 516H968" stroke="#ffc46a" stroke-width="4"/><path d="M632 570H988" stroke="#d98234" stroke-width="3"/>
 <ellipse cx="778" cy="540" rx="124" ry="30" fill="#140804"/>${[104,86,66,48].map(a=>`<ellipse cx="778" cy="540" rx="${a}" ry="${a*.242}" fill="none" stroke="#a5602c" stroke-width="1.4" opacity=".65"/>`).join('')}<path d="M690 522L748 535M866 558L808 546" stroke="#ffd08a" stroke-width="5" opacity=".45"/><ellipse cx="778" cy="540" rx="34" ry="9" fill="#f2a032"/><circle cx="778" cy="538" r="4" fill="#fff0c0"/>
 <circle cx="940" cy="530" r="10" fill="#e8d0a8"/><path d="M940 530Q944 560 866 546" fill="none" stroke="#f4ddb4" stroke-width="6" stroke-linecap="round"/><rect x="852" y="540" width="22" height="12" rx="3" fill="#f4ddb4" transform="rotate(10 863 546)"/>
 ${[668,708].map(a=>`<circle cx="${a}" cy="591" r="10" fill="#e8a24a"/>`).join('')}<rect x="800" y="584" width="150" height="14" rx="7" fill="#2a1208"/></g>`;
 // stacked radios
 const radio=(x,y,w,h,body)=>{let o=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${body}"/><rect x="${x+4}" y="${y+3}" width="${w-8}" height="4" rx="2" fill="#ffc46a" opacity=".8"/><rect x="${x+14}" y="${y+14}" width="${w*.48}" height="${h-28}" rx="8" fill="#2a1108"/>`;for(let k=y+22;k<y+h-18;k+=10)o+=`<path d="M${x+22} ${k}h${w*.48-16}" stroke="#d99248" stroke-width="3" opacity=".7"/>`;o+=`<rect x="${x+w*.6}" y="${y+14}" width="${w*.34}" height="${h*.3}" rx="4" fill="#ffd27a"/><path d="M${x+w*.73} ${y+16}v${h*.3-4}" stroke="#b02a12" stroke-width="3"/><circle cx="${x+w*.68}" cy="${y+h*.73}" r="${h*.13}" fill="#e8d0a8"/><circle cx="${x+w*.86}" cy="${y+h*.73}" r="${h*.13}" fill="#e8d0a8"/>`;return o};
 s+=`<path d="M1190 388L1228 222" stroke="#2a1108" stroke-width="5"/><circle cx="1228" cy="222" r="6" fill="#2a1108"/>`+radio(1018,484,220,84,'#6e2c10')+radio(1034,424,196,60,'#a44a18')+radio(1040,366,180,58,'#4e200c');
 // floating notes of light
 for(let i=0;i<70;i++)s+=`<circle cx="${f(380+r()*860)}" cy="${f(50+r()*470)}" r="${f(1+r()*3)}" fill="#ffe7a8" opacity="${f(.2+r()*.55)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1c0a"/><stop offset="1" stop-color="#8a3010"/></linearGradient><linearGradient id="sill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2e10"/><stop offset="1" stop-color="#1a0a04"/></linearGradient>`;
 return frame('era-70',s,{zh:'七十年代',en:'THE 1970s',seal:'旧时光',shade:'#140602'},defs)}
export default t();
