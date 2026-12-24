import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function t(){
 const r=rng(4),c='#2b1a12';let s=`<rect width="${W}" height="${H}" fill="#f0b323"/>`;
 const cx=850,cy=420;for(let i=0;i<28;i+=2){const a=i/28*Math.PI*2,b=(i+1)/28*Math.PI*2;s+=`<path d="M${cx} ${cy}L${f(cx+1200*Math.cos(a))} ${f(cy+1200*Math.sin(a))}L${f(cx+1200*Math.cos(b))} ${f(cy+1200*Math.sin(b))}Z" fill="#ffd25a"/>`}
 s+=`<circle cx="${cx}" cy="${cy-60}" r="230" fill="#fff0b8" opacity=".9" filter="url(#b70)"/>`;
 // far skyline
 for(let x=360;x<1100;x+=58){const h=70+r()*110;s+=`<rect x="${x}" y="${f(520-h)}" width="54" height="${f(h)}" fill="#d98a2a" opacity=".65"/>`;for(let y=530-h;y<500;y+=22)s+=`<path d="M${x+8} ${f(y)}h38" stroke="#ffd98a" stroke-width="6" stroke-dasharray="9 6" opacity=".55"/>`}
 // shopfronts
 const shop=(x,y,w,col,dk,awn,n)=>{let o=`<rect x="${x}" y="${y}" width="${w}" height="${590-y}" fill="${col}"/><rect x="${x-6}" y="${y-12}" width="${w+12}" height="16" fill="${dk}"/>`;
  for(let fl=y+24;fl<420;fl+=86){for(let i=0;i<n;i++){const wx=x+16+i*(w-24)/n;o+=`<rect x="${f(wx)}" y="${fl}" width="${f((w-24)/n-14)}" height="52" fill="${dk}"/><path d="M${f(wx+((w-24)/n-14)/2)} ${fl}v52" stroke="${col}" stroke-width="4"/>`}
   o+=`<rect x="${x}" y="${fl+52}" width="${w}" height="8" fill="${dk}"/><path d="M${x+4} ${fl+42}h${w-8}" stroke="${dk}" stroke-width="3"/>`;for(let k=x+8;k<x+w;k+=14)o+=`<path d="M${k} ${fl+42}v12" stroke="${dk}" stroke-width="2.5"/>`}
  o+=`<rect x="${x+12}" y="472" width="${w-24}" height="118" fill="#3a2416"/><rect x="${x+24}" y="490" width="${w-48}" height="100" fill="#ffd98a" opacity=".45"/>`;
  const sw=(w+12)/8;for(let i=0;i<8;i++)o+=`<path d="M${f(x-6+i*sw)} 440h${f(sw)}v34q${f(-sw/2)} 16 ${f(-sw)} 0z" fill="${i%2?'#fbeac0':awn}"/>`;return o};
 s+=shop(-10,130,250,'#1f7f7a','#0e3c3b','#c9481f',3)+shop(240,230,210,'#c4651f','#5a2a0c','#1f8f88',3)+shop(1100,150,200,'#2f9d94','#104845','#c9481f',2);
 const sg=(x,y,txt,bg,fg,fs)=>{const n=[...txt].length,w=fs+20,h=n*(fs+6)+18;return`<path d="M${x-22} ${y+14}h24M${x-22} ${y+h-14}h24" stroke="${c}" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${bg}" stroke="${fg}" stroke-width="4"/>${[...txt].map((ch,i)=>`<text x="${x+w/2}" y="${y+9+(i+.5)*(fs+6)+fs*.34}" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="900" font-size="${fs}" fill="${fg}">${ch}</text>`).join('')}`};
 s+=sg(232,60,'茶餐厅','#a92a18','#ffe9b0',44)+sg(452,170,'当铺','#12605c','#ffe9b0',34)+sg(1068,90,'书局','#a92a18','#ffe9b0',40)+sg(1186,230,'照相','#f7e2a8','#8c2414',36);
 // road
 s+=`<rect y="590" width="${W}" height="130" fill="#5a3a26"/><rect y="590" width="${W}" height="14" fill="#c99a55"/><path d="M420 680h120M640 680h120M860 680h120M1080 680h120" stroke="#f3d27c" stroke-width="7" opacity=".6"/>`;
 // tiny boxy car
 s+=`<g transform="translate(1085 530)"><ellipse cx="66" cy="76" rx="100" ry="9" fill="${c}" opacity=".45"/><path d="M-6 58V28Q-4 22 4 20L20 -14Q22 -20 30 -20H110Q118 -20 120 -13L130 22Q140 24 142 32V58Z" fill="#35b3ab" stroke="${c}" stroke-width="4"/><path d="M29 -10H62V18H16ZM72 -10H108L117 18H72Z" fill="#dff5ee" stroke="${c}" stroke-width="3"/><circle cx="22" cy="60" r="17" fill="${c}"/><circle cx="110" cy="60" r="17" fill="${c}"/><circle cx="22" cy="60" r="6" fill="#f7e2a8"/><circle cx="110" cy="60" r="6" fill="#f7e2a8"/><circle cx="-1" cy="38" r="6" fill="#fff2b0"/></g>`;
 // three strolling men; units: 100 = height
 const man=(x,h,shirt,pants,tie,hair)=>`<ellipse cx="${x}" cy="632" rx="${h*.24}" ry="8" fill="${c}" opacity=".5"/><g transform="translate(${x} 632) scale(${h/100})">
 <path d="M-9 -47L1 -47L-7 -24L-11 -13L-6 0H-25L-19 -14L-14 -27Z" fill="${pants}"/><path d="M-3 -47L10 -47L13 -27L19 -13L27 -1L8 0L8 -13L3 -27Z" fill="${pants}"/>
 <path d="M-25 0q2 -5 9 -4l10 1v3zM8 0l2 -5l13 2q5 1 4 3z" fill="${c}"/>
 <path d="M-12 -79Q-18 -77 -19 -68L-22 -50L-17 -49L-12 -64L-10 -45H11L12 -64L17 -49L22 -51L18 -70Q16 -78 10 -79Z" fill="${shirt}"/>
 <circle cx="-19.5" cy="-47" r="2.8" fill="${c}"/><circle cx="20" cy="-48" r="2.8" fill="${c}"/>
 <path d="M-3 -83h7v6h-7z" fill="#b9703c"/><path d="M-8 -79L0 -73L8 -79L4 -82H-4Z" fill="#fff4d6"/>${tie?`<path d="M0 -74l3 3l-2 17l-2 3l-2 -3l-1 -17z" fill="${tie}"/>`:''}
 <ellipse cx="1" cy="-89" rx="7.2" ry="8" fill="#b9703c"/><path d="${hair}" fill="${c}"/></g>`;
 s+=man(720,270,'#c9481f','#2b1a12','#fbeac0','M-7 -88Q-10 -100 2 -99Q11 -99 9 -88L7 -93Q0 -95 -4 -92L-5 -84Z')
  +man(852,214,'#fbeac0','#12605c','','M-9 -84Q-14 -101 1 -100Q16 -101 11 -83L8 -92Q1 -96 -6 -91Z')
  +man(968,244,'#1f8f88','#6b3214','#f0b323','M-7 -90Q-7 -98 2 -98Q9 -98 8 -91L4 -94Q-2 -94 -5 -88Z');
 for(let i=0;i<50;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*580)}" r="${f(1+r()*2.4)}" fill="#fff7d6" opacity="${f(.3+r()*.5)}"/>`;
 return frame('star-xuguanwen',s,{zh:'许冠文',en:'THE HUI BROTHERS',seal:'港味',shade:'#1c0e06'})}
export default t();
