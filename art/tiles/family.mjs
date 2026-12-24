import {W,H,rng,f,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(41);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 const fw=(x,y,R,c)=>{let o=`<circle cx="${x}" cy="${y}" r="${R*.8}" fill="${c}" opacity=".3" filter="url(#b30)"/>`;for(let i=0;i<26;i++){const a=i/26*6.283,k=.75+r()*.3;o+=`<path d="M${f(x+Math.cos(a)*R*.3)} ${f(y+Math.sin(a)*R*.3)}Q${f(x+Math.cos(a)*R*.75*k)} ${f(y+Math.sin(a)*R*.75*k)} ${f(x+Math.cos(a)*R*k)} ${f(y+Math.sin(a)*R*k+R*.14)}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" opacity=".85"/><circle cx="${f(x+Math.cos(a)*R*k)}" cy="${f(y+Math.sin(a)*R*k+R*.14)}" r="3" fill="#fff2c8"/>`}return o};
 s+=fw(250,170,120,'#ffc24a')+fw(455,82,66,'#ff7a5c')+fw(92,300,58,'#ff9d6a')+fw(1246,70,70,'#ffc24a');
 const town=(y,c,n,w)=>{let o='';for(let i=0;i<n;i++){const x=i*(W/(n-1)),h=y+r()*50;o+=roof(x,h,w,54,c)+`<rect x="${x-w*.7}" y="${h-2}" width="${w*1.4}" height="${H-h}" fill="${c}"/>`;for(let k=-1;k<2;k++)if(r()<.5)o+=`<rect x="${f(x+k*w*.4-6)}" y="${f(h+20)}" width="12" height="16" fill="#ffb648" opacity=".65"/>`}return o};
 s+=town(400,'#6a100f',9,100)+town(500,'#3a0707',7,130);
 // wall and window
 const X=540,Y=58,Wd=670,Hd=540;
 s+=`<rect x="${X-10}" y="${Y-10}" width="${Wd+20}" height="${Hd+20}" fill="#ffb14a" opacity=".7" filter="url(#b30)"/><rect x="${X}" y="${Y}" width="${Wd}" height="${Hd}" fill="url(#room)"/>`;
 let g=`<circle cx="875" cy="240" r="190" fill="#fff0c0" opacity=".65" filter="url(#b70)"/>`;
 // hanging lamp
 g+=`<path d="M875 58v52" stroke="#7a2410" stroke-width="4"/><path d="M825 142Q830 108 875 108Q920 108 925 142Z" fill="#a8321a"/><ellipse cx="875" cy="145" rx="44" ry="9" fill="#fff6d0"/>`;
 const c='#4a0f0a';
 const head=(x,y,k,st)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><ellipse rx="24" ry="28"/><path d="M-9 20H9V42H-9Z"/>${st==='bun'?'<circle cx="0" cy="-31" r="13"/>':st==='bob'?'<path d="M-24 -6Q-34 22 -30 32L-8 24H8L30 32Q34 22 24 -6Q20 -32 0 -32Q-20 -32 -24 -6Z"/>':st==='tail'?'<path d="M18 -16Q50 -10 38 30Q34 8 16 4Z"/>':''}</g>`;
 const body=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-58 170Q-60 62 -30 46Q-12 36 0 36Q12 36 30 46Q60 62 58 170Z" fill="${c}"/>`;
 const person=(x,y,k,st)=>body(x,y,k)+head(x,y,k,st);
 g+=person(690,262,1.05,'bun')+person(815,250,1.1,'')+person(945,254,1.05,'bob')+person(1070,266,1,'');
 // raised arms: chopsticks and toast
 g+=`<path d="M850 330Q870 372 898 352L918 326L904 316L884 340Q872 340 868 318Z" fill="${c}"/><path d="M908 322L938 362M915 318L948 356" stroke="${c}" stroke-width="3.5"/><path d="M1040 340Q1000 370 978 330L972 306L988 302L998 326Q1012 340 1032 310Z" fill="${c}"/><path d="M966 284h26l-4 22h-18Z" fill="#fff1c4" stroke="${c}" stroke-width="3"/>`;
 // table
 g+=`<path d="M845 470L830 598H920L905 470Z" fill="#3d0b07"/><path d="M616 420Q616 488 875 488Q1134 488 1134 420Z" fill="#8a1c10"/><ellipse cx="875" cy="420" rx="259" ry="54" fill="url(#top)"/><ellipse cx="875" cy="420" rx="259" ry="54" fill="none" stroke="#ffe0a0" stroke-width="3"/>`;
 const dish=(x,y,w,col)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.3}" fill="#fff1d2"/><ellipse cx="${x}" cy="${y-4}" rx="${w*.66}" ry="${w*.2}" fill="${col}"/>`;
 g+=dish(690,416,38,'#c8421c')+dish(755,447,40,'#5e7d2a')+dish(1062,416,38,'#d9812a')+dish(995,447,40,'#a82a18')+dish(775,392,32,'#d9a02a')+dish(975,390,32,'#6d8a30');
 g+=`<path d="M806 404Q808 446 875 446Q942 446 944 404Z" fill="#59140c"/><ellipse cx="875" cy="404" rx="69" ry="19" fill="#d08a3a"/><ellipse cx="875" cy="406" rx="58" ry="13" fill="#b82c14"/><path d="M806 412h-16M944 412h16" stroke="#59140c" stroke-width="9" stroke-linecap="round"/>`+[[850,404],[872,410],[896,403],[915,408],[862,399]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#f7d58a"/>`).join('');
 g+=`<g fill="none" stroke="#fffaf0" stroke-linecap="round" filter="url(#b10)" opacity=".85"><path d="M852 392C820 350 880 322 848 272C828 240 862 214 852 190" stroke-width="16"/><path d="M896 394C930 360 880 320 918 282C940 254 912 226 924 204" stroke-width="12"/></g>`;
 // child from behind, and two seated at the ends
 g+=`<g fill="#340a07"><path d="M716 598Q712 512 748 500Q762 494 764 484H790Q792 494 806 500Q842 512 838 598Z"/><ellipse cx="777" cy="462" rx="27" ry="30"/><circle cx="752" cy="438" r="12"/><circle cx="802" cy="438" r="12"/><path d="M962 598Q958 522 996 508Q1010 504 1012 492H1042Q1044 504 1058 508Q1096 522 1092 598Z"/><ellipse cx="1027" cy="466" rx="29" ry="32"/></g>`;
 s+=`<g clip-path="url(#win)">${g}</g>`;
 // frame, lattice and paper cuts
 s+=`<rect x="${X}" y="${Y}" width="${Wd}" height="${Hd}" fill="none" stroke="#2a0504" stroke-width="26"/><rect x="${X+20}" y="${Y+20}" width="${Wd-40}" height="${Hd-40}" fill="none" stroke="#2a0504" stroke-width="6"/>`;
 const corner=(x,y,sx,sy)=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><g fill="none" stroke="#2a0504" stroke-width="6"><path d="M0 108H34V70H70V34H108V0M34 108V140H0M108 34H140V0"/></g><g fill="#d8231a"><path d="M8 8H94Q76 22 82 36Q62 30 56 44Q70 58 56 70Q44 58 30 60Q38 80 22 86Q24 66 8 96Z"/><circle cx="36" cy="36" r="17"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${f(36+Math.cos(i*1.047)*20)}" cy="${f(36+Math.sin(i*1.047)*20)}" r="9"/>`).join('')}</g><circle cx="36" cy="36" r="7" fill="#ffd27a"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${f(36+Math.cos(i*1.047+.5)*15)}" cy="${f(36+Math.sin(i*1.047+.5)*15)}" r="3.4" fill="#ffd27a"/>`).join('')}</g>`;
 s+=corner(X+12,Y+12,1,1)+corner(X+Wd-12,Y+12,-1,1)+corner(X+12,Y+Hd-12,1,-1)+corner(X+Wd-12,Y+Hd-12,-1,-1);
 s+=`<rect x="${X-30}" y="${Y+Hd+10}" width="${Wd+60}" height="22" fill="#240403"/>`+roof(875,56,420,46,'#220403');
 s+=lan(505,135,.9)+lan(1240,235,.7);
 for(let i=0;i<60;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*520)}" r="${f(1+r()*2.4)}" fill="#ffd488" opacity="${f(.2+r()*.55)}"/>`;
 const defs=lanDef+`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c0509"/><stop offset=".6" stop-color="#981a14"/><stop offset="1" stop-color="#d0452a"/></linearGradient><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08c32"/><stop offset=".5" stop-color="#ffc766"/><stop offset="1" stop-color="#b84a1c"/></linearGradient><radialGradient id="top"><stop offset="0" stop-color="#ffcf78"/><stop offset="1" stop-color="#c8561f"/></radialGradient><clipPath id="win"><rect x="${540}" y="58" width="670" height="540"/></clipPath>`;
 return frame('family',s,{zh:'合家欢',en:'FAMILY FAVOURITES',seal:'团圆',shade:'#1a0203'},defs)}
export default t();
