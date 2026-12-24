import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(81);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="770" cy="340" r="280" fill="#ffd060" opacity=".65" filter="url(#b70)"/><circle cx="770" cy="350" r="130" fill="url(#sun)"/>`;
 s+=[[340,170,440],[860,230,320],[1100,150,340]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="11" fill="#f6b050" opacity=".45" filter="url(#b10)"/>`).join('');
 // tin-mine hill with cut terraces
 s+=`<path d="M290 480L420 360L488 276L556 266L592 292L640 300L704 400L800 480Z" fill="#8a6a38" opacity=".9"/><path d="M478 292H578M452 320H652M428 348H672M404 376H690M376 404H710" stroke="#e8b060" stroke-width="5" opacity=".55"/>`;
 s+=`<path d="${poly(ridge(19,448,60))}" fill="#58782e" opacity=".85"/>`;
 // port cranes
 s+=`<g stroke="#2c4a26" stroke-width="5" fill="none">`+[[772,.95],[858,.7]].map(([x,k])=>`<path transform="translate(${x} 452) scale(${k})" d="M-16 0V-70M20 0V-70M-16 -34H20M-82 -70H40M-16 -70L2 -118L20 -70M2 -118L-80 -72M2 -118L38 -72M-56 -70v26M-66 -42h20"/>`).join('')+`</g>`;
 s+=`<rect y="420" width="${W}" height="80" fill="#f4c060" opacity=".32" filter="url(#b30)"/><path d="${poly(ridge(23,492,44))}" fill="#2f5c24"/>`;
 // rubber trees
 for(let i=0;i<26;i++){const x=-10+i*26+r()*14,h=78+r()*44,b=540;s+=`<path d="M${f(x)} ${b}q${f(r()*8-4)} ${f(-h/2)} ${f(r()*10-5)} ${f(-h)}" stroke="#1a3c18" stroke-width="${f(4+r()*3)}" fill="none"/>`;for(let k=0;k<12;k++)s+=`<ellipse cx="${f(x+r()*44-22)}" cy="${f(b-h+r()*40-18)}" rx="${f(12+r()*10)}" ry="${f(8+r()*6)}" fill="#1a3c18"/>`}
 s+=`<path d="M-20 520Q300 505 640 530T1300 525V720H-20Z" fill="#163414"/>`;
 // coconut palms
 const palm=(px,py,bx,by,k,c)=>{let o=`<path d="M${bx-10*k} ${by}Q${bx-4} ${(py+by)/2} ${px-4*k} ${py}L${px+5*k} ${py}Q${bx+14} ${(py+by)/2} ${bx+11*k} ${by}Z" fill="${c}"/><circle cx="${px-7*k}" cy="${py+11*k}" r="${9*k}" fill="${c}"/><circle cx="${px+9*k}" cy="${py+12*k}" r="${9*k}" fill="${c}"/>`;for(const[a,l]of[[-170,140],[-138,130],[-105,95],[-70,115],[-36,140],[-4,135],[196,105],[28,95]]){const A=a*Math.PI/180,ex=px+Math.cos(A)*l*k,ey=py+Math.sin(A)*l*k*.7+l*k*.35,mx=px+Math.cos(A)*l*k*.55,my=py+Math.sin(A)*l*k*.75-24*k;o+=`<path d="M${px} ${py}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}" fill="none" stroke="${c}" stroke-width="${5*k}"/>`;for(let u=.1;u<1;u+=.055){const X=(1-u)**2*px+2*u*(1-u)*mx+u*u*ex,Y=(1-u)**2*py+2*u*(1-u)*my+u*u*ey,L=36*k*(1-u*.55);o+=`<path d="M${f(X)} ${f(Y)}q${f(Math.cos(A)*9)} ${f(L*.5)} ${f(Math.cos(A)*16)} ${f(L)}M${f(X)} ${f(Y)}q${f(-Math.sin(A)*5)} ${f(-L*.2)} ${f(Math.cos(A)*14)} ${f(L*.1)}" stroke="${c}" stroke-width="${3.6*k}" fill="none" stroke-linecap="round"/>`}}return o};
 s+=palm(640,270,676,545,.8,'#153016')+palm(1172,150,1214,580,1.2,'#08200f')+palm(1078,255,1140,560,.85,'#0e2a14');
 // kampong house on stilts
 const c='#2a1a0c';
 s+=`<g>${[880,930,990,1056,1112,1150].map(x=>`<rect x="${x}" y="488" width="10" height="66" fill="${c}"/><rect x="${x-3}" y="548" width="16" height="9" fill="#c8b080"/>`).join('')}<rect x="868" y="392" width="300" height="102" fill="#5a3818"/>`;
 for(let x=880;x<1168;x+=14)s+=`<path d="M${x} 394v98" stroke="#3a2210" stroke-width="2"/>`;
 for(const x of[890,958,1076])s+=`<rect x="${x}" y="418" width="44" height="46" fill="#ffd070"/><path d="M${x+22} 418v46M${x} 434h44" stroke="#5a3818" stroke-width="3"/><path d="M${x} 418l-15 4v40l15 2zM${x+44} 418l15 4v40l-15 2z" fill="#2f7a50"/>`;
 s+=`<rect x="1022" y="412" width="36" height="82" fill="#ffc060"/><circle cx="1018" cy="380" r="0"/><path d="M834 404L930 312H1104L1204 404L1180 410H858Z" fill="${c}"/><path d="M930 312L896 404M1104 312L1140 404" stroke="#7a5228" stroke-width="4"/><path d="M930 312H1104" stroke="#e8b060" stroke-width="5"/>`;
 for(let x=950;x<1100;x+=19)s+=`<path d="M${x} 318L${x+(x-1017)*.5} 402" stroke="#6a4420" stroke-width="2.5" opacity=".8"/>`;
 s+=`<rect x="862" y="490" width="312" height="10" fill="${c}"/>`+[0,1,2,3,4].map(i=>`<rect x="${1010-i*6}" y="${500+i*12}" width="${60+i*12}" height="7" fill="#b08850"/>`).join('')+`</g>`;
 // red dirt road
 s+=`<path d="M-20 590Q400 560 760 566Q1060 570 1300 556V660Q900 640 620 668Q320 700 -20 720Z" fill="url(#road)"/><path d="M-20 634Q420 596 800 598T1300 584" stroke="#e8804a" stroke-width="3" fill="none" opacity=".5"/>`;
 // trishaw, facing left
 const k='#12100a',wh=(x,y,R)=>`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${k}" stroke-width="6"/>`+[0,30,60,90,120,150].map(a=>`<path d="M${x-R} ${y}h${2*R}" transform="rotate(${a} ${x} ${y})" stroke="${k}" stroke-width="1.6"/>`).join('');
 s+=`<ellipse cx="716" cy="622" rx="140" ry="10" fill="#1a0804" opacity=".55" filter="url(#b4)"/>${wh(650,590,30)}${wh(804,590,30)}
 <g stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M650 590L700 576H748L804 590M748 576L738 530M748 576L776 540L804 590M776 540V528M766 527h20M730 528l-18 -4"/></g>
 <g fill="${k}"><path d="M614 556H694L702 510H712L704 572H626Z"/><path d="M606 494Q650 454 712 474L710 512Q700 488 674 488Q636 486 606 500Z" fill="#c8402a"/><circle cx="666" cy="511" r="11"/><path d="M654 524Q668 518 680 525L686 556H650ZM654 544L622 552V574H631V560L666 556Z"/>
 <circle cx="741" cy="462" r="12"/><path d="M722 461Q742 438 763 461Z"/><path d="M732 476Q748 470 758 480L776 527L752 532L732 508Z"/><path d="M754 524L734 548L744 578H753L747 551L774 532Z"/><path d="M735 484L712 522L719 528L746 500Z"/></g>`;
 // foreground leaves and fireflies
 for(let i=0;i<70;i++){const x=1180+r()*120,y=600+r()*100;s+=`<path d="M${f(x)} 730Q${f(x-20)} ${f(y+20)} ${f(x-60+r()*90)} ${f(y-20)}Q${f(x+4)} ${f(y+10)} ${f(x+14)} 730Z" fill="#061608"/>`}
 for(let i=0;i<55;i++){const x=r()*W,y=300+r()*360,R=1.5+r()*2.5;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(R*4)}" fill="#d8ff70" opacity=".35" filter="url(#b4)"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(R)}" fill="#f8ffb0" opacity="${f(.5+r()*.5)}"/>`}
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e4030"/><stop offset=".25" stop-color="#4a7c34"/><stop offset=".45" stop-color="#e8a838"/><stop offset=".7" stop-color="#ffc858"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ffb83a"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4512a"/><stop offset="1" stop-color="#3a1408"/></linearGradient>`;
 return frame('lang-sgmy',s,{zh:'新马',en:'SINGAPORE &amp; MALAYSIA',seal:'南洋',shade:'#04140a'},defs)}
export default t();
