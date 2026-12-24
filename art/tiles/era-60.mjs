import {W,H,rng,f,ridge,poly,frame,roof,sign} from '../lib.mjs';
function t(){
 const r=rng(61);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="560" cy="230" r="270" fill="#ffe9cf" opacity=".65" filter="url(#b70)"/><circle cx="520" cy="214" r="96" fill="#fff1dc" opacity=".85"/>`;
 s+=`<path d="${poly(ridge(14,330,90))}" fill="#c99aa4" opacity=".75"/>`;
 // far shophouses
 for(let x=150,i=0;x<660;i++){const w=60+r()*30,h=90+r()*80,y=440-h,c=i%2?'#a97488':'#8f6c80';s+=`<rect x="${x}" y="${y}" width="${w}" height="${h+40}" fill="${c}"/>`+roof(x+w/2,y+3,w*.62,22,'#7a536a');for(let a=0;a<2;a++)for(let b=0;b<3;b++)s+=`<path d="M${x+10+a*(w/2-4)} ${y+40+b*34}v-14q8 -10 16 0v14Z" fill="#f4d9c4" opacity=".55"/>`;x+=w+2}
 s+=`<rect y="300" width="${W}" height="150" fill="#f3d3cc" opacity=".28" filter="url(#b30)"/>`;
 s+=`<path d="M180 112L1280 168" stroke="#3c1f33" stroke-width="2" opacity=".6"/>`;
 // picture house
 const mint='#8fc2ae',mintD='#5f998a',cream='#f6e3cc',ink='#3c1f33';
 s+=`<path d="M660 540V190H735V140H790V100H850V62H950V100H1010V140H1065V190H1140V540Z" fill="${mint}"/><path d="M850 62H950V330H850Z" fill="${cream}"/>`;
 s+=[668,700,1076,1108].map(x=>`<rect x="${x}" y="198" width="20" height="130" fill="${mintD}"/>`).join('');
 s+=[[735,140,55],[790,100,60],[1010,140,55],[950,100,60],[850,62,100],[660,190,75],[1065,190,75]].map(([x,y,w])=>`<rect x="${x-4}" y="${y-6}" width="${w+8}" height="12" fill="${cream}"/>`).join('');
 s+=`<circle cx="900" cy="62" r="14" fill="${cream}"/><path d="M900 50V16" stroke="${ink}" stroke-width="5"/><path d="M900 16l46 11l-46 13Z" fill="#c2556a"/>`;
 s+=`<rect x="866" y="88" width="68" height="150" rx="34" fill="#b9506a"/>`+['戏','院'].map((c,i)=>`<text x="900" y="${146+i*62}" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="900" font-size="46" fill="#fff0dc">${c}</text>`).join('');
 for(const x of[735,795,975,1035])s+=`<path d="M${x} 300V212q15 -26 30 0V300Z" fill="${ink}" opacity=".7"/><path d="M${x+15} 196V300M${x} 244h30" stroke="${cream}" stroke-width="3"/>`;
 // marquee
 s+=`<path d="M640 340H1160L1180 392H620Z" fill="#b9506a"/><rect x="620" y="390" width="560" height="22" fill="${cream}"/>`;
 for(let x=634;x<1180;x+=28)s+=`<circle cx="${x}" cy="401" r="9" fill="#ffd77a" opacity=".6" filter="url(#b4)"/><circle cx="${x}" cy="401" r="5" fill="#fff6d6"/>`;
 for(let x=660;x<1140;x+=40)s+=`<path d="M${x} 348l-5 40" stroke="#f1c3b8" stroke-width="10" opacity=".55"/>`;
 s+=`<rect x="670" y="412" width="460" height="130" fill="#5b3450"/>`+[700,810,920,1030].map(x=>`<rect x="${x}" y="424" width="70" height="118" fill="#f7c99a" opacity=".75"/><path d="M${x+35} 424v118" stroke="#5b3450" stroke-width="5"/>`).join('');
 s+=[0,1,2].map(i=>{const x=773+i*110,c=['#c96a6a','#d9a25a','#6f7fa8'][i];return`<rect x="${x}" y="436" width="34" height="58" fill="${c}" stroke="${cream}" stroke-width="3"/><circle cx="${x+18}" cy="454" r="7" fill="${cream}" opacity=".8"/><path d="M${x+3} 492l11 -20l8 10l9 -14v24Z" fill="${ink}" opacity=".65"/>`}).join('');
 // street
 s+=`<rect y="535" width="${W}" height="185" fill="url(#road)"/><path d="M0 538H${W}" stroke="#e7bcb0" stroke-width="4" opacity=".6"/><path d="M210 720L520 540M360 720L548 540" stroke="#d9a8a4" stroke-width="4" opacity=".45"/>`;
 // tram
 s+=`<g transform="translate(470 302)"><path d="M64 0L40 -178" stroke="${ink}" stroke-width="3"/><rect width="128" height="232" rx="22" fill="#3f6f66"/><rect x="-4" y="108" width="136" height="12" fill="${cream}"/><rect x="10" y="26" width="108" height="66" rx="10" fill="#f8dcb4"/><rect x="10" y="134" width="108" height="54" rx="6" fill="#f3cfa4"/><path d="M46 26v66M82 26v66M46 134v54M82 134v54" stroke="#3f6f66" stroke-width="6"/><g fill="${ink}" opacity=".75"><circle cx="28" cy="66" r="9"/><path d="M16 92q12 -26 26 0Z"/><circle cx="96" cy="60" r="9"/><path d="M82 92q14 -34 28 0Z"/></g><circle cx="64" cy="208" r="9" fill="#fff1c0"/><rect x="14" y="228" width="100" height="10" fill="${ink}"/></g>`;
 s+=`<ellipse cx="880" cy="560" rx="320" ry="100" fill="#ffd9b8" opacity=".45" filter="url(#b30)"/><g transform="translate(0 -26)">`;
 // ladies with parasols
 const lady=(x,y,k,dress,para,flip)=>`<g transform="translate(${x} ${y}) scale(${k*flip} ${k})"><path d="M8 -150L-18 -214" stroke="${ink}" stroke-width="3.5"/><path d="M-92 -200Q-74 -262 -14 -262Q48 -260 62 -200Q44 -212 24 -200Q6 -214 -14 -202Q-34 -214 -52 -200Q-72 -212 -92 -200Z" fill="${para}"/><path d="M-14 -262Q-48 -236 -52 -200M-14 -262V-202M-14 -262Q22 -240 24 -200" stroke="#fff0dc" stroke-width="2" fill="none" opacity=".7"/><circle cx="-14" cy="-264" r="4" fill="${ink}"/>
 <path d="M-12 -40L-10 -3H-17V1H-2L-1 -40ZM4 -40L8 -3H4V1H18L14 -40Z" fill="${ink}"/>
 <path d="M-9 -150Q-20 -142 -18 -122Q-10 -102 -12 -92Q-24 -76 -18 -52L-16 -34H20Q22 -62 20 -80Q18 -94 12 -102Q20 -118 18 -136Q16 -150 6 -153Z" fill="${dress}"/>
 <path d="M14 -142Q28 -122 22 -104L8 -92L5 -99L16 -110L10 -132Z M-12 -142Q-24 -128 -12 -116L8 -146L2 -150L-10 -130Z" fill="${ink}"/>
 <path d="M-4 -162h9v13h-9Z" fill="${ink}"/><path d="M-13 -176Q-14 -192 2 -192Q18 -191 16 -172Q22 -164 14 -159Q8 -162 8 -166Q-4 -156 -10 -166Z" fill="${ink}"/></g>`;
 s+=`<ellipse cx="740" cy="652" rx="110" ry="12" fill="#1d0c1a" opacity=".4"/>`+lady(700,650,1.02,'#8a2f4c','#c2556a',1)+lady(792,646,.95,'#2f5f57','#9fd0ba',-1);
 // rickshaw with puller, heading left
 s+=`<ellipse cx="1040" cy="655" rx="170" ry="13" fill="#1d0c1a" opacity=".45"/><g transform="translate(1040 652)" fill="${ink}">
 <path d="M70 -84Q62 -200 108 -204Q142 -202 140 -168Q114 -180 104 -150Q96 -120 100 -84Z" fill="#9c3553"/><path d="M106 -202Q84 -176 82 -90M126 -198Q104 -170 96 -110" stroke="#f1c3b8" stroke-width="2.5" fill="none"/><path d="M36 -90H122V-72H36Z"/><circle cx="56" cy="-158" r="15"/><path d="M40 -142Q66 -148 72 -126L74 -90H44L22 -90L18 -52H8L12 -102L42 -106Z"/>
 <path d="M50 -76L-118 -96" stroke="${ink}" stroke-width="6" fill="none"/>
 <circle cx="82" cy="-56" r="56" fill="none" stroke="${ink}" stroke-width="9"/>${[0,1,2,3,4,5].map(i=>`<path d="M82 -56l${f(Math.cos(i*1.047)*52)} ${f(Math.sin(i*1.047)*52)}" stroke="${ink}" stroke-width="3.5"/>`).join('')}<circle cx="82" cy="-56" r="10"/>
 <path d="M-142 -156Q-128 -162 -114 -148L-92 -102Q-90 -90 -102 -86L-124 -90L-140 -132Z"/><path d="M-116 -92L-132 -52L-160 -8L-172 -6L-170 0L-150 0L-118 -48L-100 -88Z"/><path d="M-108 -92L-84 -54L-82 -4L-92 0H-68L-70 -52L-92 -96Z"/><path d="M-130 -140L-112 -106L-86 -92L-90 -84L-120 -96L-138 -126Z"/><circle cx="-144" cy="-168" r="14"/><path d="M-174 -172L-146 -196L-116 -174Q-146 -182 -174 -172Z"/></g>`;
 s+=`</g>`;
 // shop eave and bird cages
 s+=`<path d="M0 0H360Q332 34 300 38H0Z" fill="#3c1f33"/><path d="M0 38H300" stroke="#b9506a" stroke-width="7"/><rect x="0" y="0" width="34" height="720" fill="#3c1f33"/>`;
 const cage=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 ${-(y-38)/k}V-72" stroke="#3c1f33" stroke-width="3"/><circle cy="-76" r="6" fill="none" stroke="#3c1f33" stroke-width="3"/><path d="M-46 44V-20Q-46 -70 0 -70Q46 -70 46 -20V44" fill="none" stroke="#3c1f33" stroke-width="4"/>${[-30,-15,0,15,30].map(a=>`<path d="M${a} 44V-20Q${a} -56 0 -70" fill="none" stroke="#3c1f33" stroke-width="2.4"/>`).join('')}<path d="M-48 -18H48M-30 18H30" stroke="#3c1f33" stroke-width="3"/><path d="M-8 18Q-18 2 -2 0Q0 -12 12 -8L20 -6L12 -2Q16 14 2 16L-18 28Z" fill="#3c1f33"/><rect x="-52" y="42" width="104" height="11" rx="4" fill="#3c1f33"/></g>`;
 s+=cage(108,190,1.05)+cage(244,142,.8)+cage(345,108,.55);
 for(let i=0;i<70;i++)s+=`<ellipse cx="${f(r()*W)}" cy="${f(r()*560)}" rx="${f(2+r()*4)}" ry="${f(1.4+r()*2.4)}" transform="" fill="${r()<.5?'#ffe3e0':'#d4f0e2'}" opacity="${f(.25+r()*.5)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5c78"/><stop offset=".35" stop-color="#cc8a94"/><stop offset=".65" stop-color="#eec4b8"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9707e"/><stop offset="1" stop-color="#452238"/></linearGradient>`;
 return frame('era-60',s,{zh:'六十年代',en:'THE 1960s',seal:'旧时光',shade:'#200c1c'},defs)}
export default t();
