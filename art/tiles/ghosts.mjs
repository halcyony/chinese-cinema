import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function ghost(){
 const r=rng(33);const c='#04110f';let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="1010" cy="150" r="150" fill="#bfffe6" opacity=".35" filter="url(#b70)"/><circle cx="1040" cy="138" r="62" fill="#e9fff5" opacity=".92"/><path d="M880 168q90 -26 170 -6t180 -14q-60 34 -170 32t-180 -12z" fill="#0f3a34" opacity=".75" filter="url(#b4)"/>`;
 s+=`<path d="${poly(ridge(91,420,130))}" fill="#0f3b36" opacity=".8"/><ellipse cx="760" cy="520" rx="640" ry="60" fill="#7fffd0" opacity=".16" filter="url(#b30)"/>`;
 // gate
 s+=`<g transform="translate(60 0)">`;
 s+=`<g><rect x="560" y="330" width="400" height="330" fill="#071c19"/><path d="M660 660V430Q760 372 860 430V660Z" fill="url(#door)"/><ellipse cx="760" cy="560" rx="120" ry="150" fill="#8dffd2" opacity=".5" filter="url(#b30)"/>${roof(760,340,330,112,c)}<path d="M640 232h240l-14 -20h-212z" fill="${c}"/><rect x="668" y="352" width="184" height="44" rx="4" fill="#0b2a25" stroke="#2d6e5e" stroke-width="2"/><rect x="600" y="340" width="22" height="330" fill="${c}"/><rect x="898" y="340" width="22" height="330" fill="${c}"/></g>`;
 // ghost: robe with long sleeves and hair, hovering
 s+=`<g transform="translate(760 0)"><path d="M0 446C30 446 34 478 36 500C62 520 84 556 96 590C78 584 66 574 54 560C56 600 40 640 6 664C14 648 10 640 2 636C-8 646 -8 656 -22 662C-40 634 -56 600 -52 560C-66 576 -78 584 -96 590C-84 554 -62 520 -36 500C-34 478 -30 446 0 446Z" fill="#effff8" opacity=".55" filter="url(#b10)"/>
 <path d="M0 462C20 462 26 486 28 504C54 522 76 556 88 586C70 580 58 570 46 554C48 596 34 634 4 656C10 640 6 634 0 630C-8 640 -8 648 -20 654C-36 628 -48 596 -44 554C-58 572 -70 580 -88 586C-76 554 -54 522 -28 504C-26 486 -20 462 0 462Z" fill="#f4fffb"/>
 <path d="M0 436C20 436 25 454 24 476C24 508 32 540 26 566C18 548 15 530 14 508C8 514 -8 514 -14 508C-15 530 -18 548 -26 566C-32 540 -24 508 -24 476C-25 454 -20 436 0 436Z" fill="#071614"/><path d="M-8 468Q0 460 8 468Q9 488 0 496Q-9 488 -8 468Z" fill="#c9efe1"/><path d="M-5 476h3M2 476h3" stroke="#071614" stroke-width="2"/></g>`;
 // lanterns
 const lan=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="70" fill="#ff3a22" opacity=".55" filter="url(#b30)"/><path d="M0 -60V-34" stroke="${c}" stroke-width="3"/><ellipse rx="34" ry="30" fill="url(#lan)"/><path d="M-12 -29Q-20 0 -12 29M12 -29Q20 0 12 29M0 -30V30" stroke="#7a120a" stroke-width="1.6" fill="none"/><rect x="-14" y="-36" width="28" height="8" rx="2" fill="#2a0906"/><rect x="-14" y="28" width="28" height="8" rx="2" fill="#2a0906"/><path d="M0 36v34M-5 36v26M5 36v26" stroke="#d2301c" stroke-width="2.4"/></g>`;
 s+=lan(494,400,1.02)+lan(1026,400,1.02);
 s+='</g>';
 // tree: recursive branches
 let tr='';const br=(x,y,a,l,w,d)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;const mx=(x+x2)/2+(r()-.5)*l*.3,my=(y+y2)/2+(r()-.5)*l*.3;tr+=`<path d="M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}" stroke-width="${f(w)}"/>`;if(d===0||w<1)return;const n=d>4?2:2+(r()<.35?1:0);for(let i=0;i<n;i++)br(x2,y2,a+(i-(n-1)/2)*(.55+r()*.4)+(r()-.5)*.45,l*(.66+r()*.2),w*.64,d-1)};
 br(1262,740,-1.62,190,44,6);s+=`<g fill="none" stroke="#030c0b" stroke-linecap="round">${tr}</g>`;tr='';br(-20,330,-.5,140,24,6);s+=`<g fill="none" stroke="#030c0b" stroke-linecap="round">${tr}</g>`;
 // talismans
 const tal=(x,y,a,k)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-20" y="-50" width="40" height="100" fill="#ffd65a" opacity=".4" filter="url(#b10)"/><path d="M-18 -48Q0 -42 18 -48L20 46Q2 54 -20 48Z" fill="#f2c443"/><path d="M-10 -34H10M0 -34V-14M-10 -22Q0 -10 10 -22M-8 -6H8V8H-8ZM0 8V20M-10 18Q12 22 -6 32Q10 34 8 40" fill="none" stroke="#b3201a" stroke-width="3" stroke-linecap="round"/></g>`;
 s+=tal(420,190,-24,.95)+tal(560,108,16,.66)+tal(1150,330,28,.8)+tal(300,300,10,.6)+tal(690,170,-12,.46);
 // mist and fireflies
 s+=[[300,640,520,60,.2],[900,680,560,54,.24],[640,610,420,30,.18]].map(([x,y,a,b,o])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#a9ffe0" opacity="${o}" filter="url(#b30)"/>`).join('');
 s+=Array.from({length:26},()=>{const x=r()*W,y=240+r()*330;return`<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#8dffcf" opacity=".5" filter="url(#b4)"/><circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#eafff6"/>`}).join('');
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04161b"/><stop offset=".55" stop-color="#0f4a44"/><stop offset="1" stop-color="#1d6a5a"/></linearGradient><radialGradient id="door" cy=".6"><stop offset="0" stop-color="#d9fff0"/><stop offset=".6" stop-color="#49c39c"/><stop offset="1" stop-color="#0d3b32"/></radialGradient><radialGradient id="lan"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff5a2c"/><stop offset="1" stop-color="#a5160c"/></radialGradient>`;
 return frame('ghost',s,{zh:'灵异',en:'GHOSTS &amp; VAMPIRES',seal:'夜话',shade:'#020a09'},defs)}
export default ghost();
