import {W,H,rng,f,ridge,poly,frame} from '../lib.mjs';
function scene(){
 const r=rng(55);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="880" cy="370" rx="420" ry="170" fill="#ffc3d3" opacity=".65" filter="url(#b70)"/>`;
 s+=`<path d="${poly(ridge(56,330,90))}" fill="#9fb4d8" opacity=".7"/>`;
 // hill with tower
 s+=`<path d="M330 480C460 440 540 268 668 264C800 262 900 370 1040 380C1140 388 1220 330 1320 320V500H330Z" fill="#6c81ad"/>`;
 s+=`<g transform="translate(-400 0)"><g fill="#48598a"><path d="M1056 268L1064 122H1072L1080 268Z"/><path d="M1042 126L1036 108Q1068 96 1100 108L1094 126Z"/><path d="M1046 108L1052 90H1084L1090 108Z"/><path d="M1064 90V62H1072V90Z"/><path d="M1068 62V14" stroke="#48598a" stroke-width="4"/></g><path d="M1042 116H1094" stroke="#ffd7a8" stroke-width="5" stroke-dasharray="6 4"/><circle cx="1068" cy="16" r="5" fill="#ff7fa0"/><circle cx="1068" cy="112" r="50" fill="#ffd0d8" opacity=".4" filter="url(#b30)"/></g>`;
 for(let i=0;i<260;i++){const x=560+r()*740,y=380+r()*90-(x<900?r()*30:0);s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(2+r()*3)}" height="${f(2+r()*3)}" fill="${['#ffe3a8','#ffc1cf','#fff'][i%3]}" opacity="${f(.4+r()*.6)}"/>`}
 for(let x=600;x<1300;x+=38+r()*24){const h=30+r()*70;s+=`<rect x="${f(x)}" y="${f(490-h)}" width="${f(28+r()*16)}" height="${f(h)}" fill="#3f5080"/>`;for(let y=498-h;y<480;y+=12)if(r()<.7)s+=`<rect x="${f(x+6+r()*14)}" y="${f(y)}" width="5" height="4" fill="#ffd9b0" opacity=".9"/>`}
 // snow ground and path
 s+=`<path d="M-20 470Q640 450 1300 480V740H-20Z" fill="url(#snow)"/><path d="M800 470C840 520 760 590 560 720H1150C1060 610 900 540 850 470Z" fill="#e9dcec" opacity=".65"/>`;
 // hanok wall, receding to the right
 const tl=(x)=>238+(x+20)*.232, bl=(x)=>660-(x+20)*.25, L=(x,t)=>tl(x)+(bl(x)-tl(x))*t, X1=720;
 s+=`<path d="M-20 ${tl(-20)}L${X1} ${f(tl(X1))}L${X1} ${f(bl(X1))}L-20 ${bl(-20)}Z" fill="url(#wall)"/>`;
 let x=-20,i=0;const xs=[];while(x<X1){xs.push(x);x+=Math.max(20,66-(x+20)*.052)}xs.push(X1);
 for(let row=0;row<4;row++){const a=.42+row*.145,b=a+.13;for(let j=0;j<xs.length-1;j++){const x0=xs[j]+(row%2?16:0)+3,x1=Math.min(xs[j+1]+(row%2?16:0)-3,X1-2);if(x1<=x0)continue;s+=`<path d="M${f(x0)} ${f(L(x0,a))}L${f(x1)} ${f(L(x1,a))}L${f(x1)} ${f(L(x1,b))}L${f(x0)} ${f(L(x0,b))}Z" fill="${['#5a6794','#4a5783','#6b76a3'][(j+row)%3]}"/>`}}
 s+=`<path d="M-20 ${f(L(-20,.38))}L${X1} ${f(L(X1,.38))}" stroke="#2a3560" stroke-width="7"/>`;
 // tiled cap with snow
 const cap=(x)=>56-(x+20)*.045;
 s+=`<path d="M-30 ${f(tl(-30)-cap(-30))}L${X1+14} ${f(tl(X1)-cap(X1))}Q${X1+26} ${f(tl(X1)-10)} ${X1+36} ${f(tl(X1)-4)}L${X1} ${f(tl(X1)+8)}L-30 ${f(tl(-30)+14)}Z" fill="#232d55"/>`;
 for(let j=0;j<xs.length;j++){const a=xs[j];s+=`<path d="M${f(a)} ${f(tl(a)-cap(a)+6)}L${f(a+8)} ${f(tl(a)+10)}" stroke="#4b588a" stroke-width="${f(Math.max(5,15-(a+20)*.011))}" stroke-linecap="round"/><circle cx="${f(a+8)}" cy="${f(tl(a)+11)}" r="${f(Math.max(3.5,10-(a+20)*.008))}" fill="#8e9ac4"/>`}
 s+=`<path d="M-30 ${f(tl(-30)-cap(-30))}L${X1+14} ${f(tl(X1)-cap(X1))}" stroke="#f4f6ff" stroke-width="15" stroke-linecap="round"/>`;
 // lamp post
 const lampost=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-262" r="120" fill="#ff9fba" opacity=".55" filter="url(#b30)"/><circle cy="-262" r="56" fill="#ffd9a8" opacity=".8" filter="url(#b10)"/><path d="M0 0V-236" stroke="#1a2247" stroke-width="10"/><path d="M-14 0h28" stroke="#1a2247" stroke-width="12" stroke-linecap="round"/><path d="M-20 -286L20 -286L15 -238H-15Z" fill="#fff0cf" stroke="#1a2247" stroke-width="5"/><path d="M-30 -286Q0 -316 30 -286Z" fill="#1a2247"/><path d="M-26 -292Q0 -316 26 -292" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
 s+=`<ellipse cx="1080" cy="584" rx="200" ry="46" fill="#ffb3c4" opacity=".75" filter="url(#b30)"/>`+lampost(1110,578,1.15)+lampost(770,492,.55);
 // couple under one umbrella
 s+=`<ellipse cx="916" cy="622" rx="120" ry="17" fill="#4a5488" opacity=".55" filter="url(#b4)"/>`;
 s+=`<g transform="translate(910 618) scale(1.08)">
 <path d="M-46 -90L-44 -4H-28L-22 -84L-14 -4H2L-6 -90Z" fill="#141a38"/><path d="M-50 -4h24v7h-24ZM-16 -4h24v7h-24Z" fill="#141a38"/>
 <path d="M-40 -186Q-54 -180 -56 -160L-62 -66Q-30 -56 6 -66L2 -150Q2 -178 -12 -186Z" fill="#1d2650"/><path d="M-50 -160L-58 -100" stroke="#3a477c" stroke-width="3" fill="none"/>
 <circle cx="-24" cy="-205" r="16" fill="#141a38"/><path d="M-42 -192Q-24 -180 -6 -192L-4 -180Q-24 -170 -44 -180Z" fill="#e8798f"/>
 <path d="M20 -72L21 -4H30L32 -72ZM38 -72L40 -4H49L50 -72Z" fill="#2a1c3a"/><path d="M16 -4h17v7H16ZM37 -4h17v7H37Z" fill="#2a1c3a"/>
 <path d="M22 -168Q8 -162 8 -140L-2 -60Q32 -48 68 -60L58 -140Q56 -166 40 -170Z" fill="#c4466f"/><path d="M33 -150L32 -58" stroke="#8f2d52" stroke-width="3"/>
 <circle cx="31" cy="-186" r="15" fill="#2a1c3a"/><path d="M17 -192Q30 -208 46 -192Q52 -176 52 -150Q40 -154 36 -170Z" fill="#2a1c3a"/><path d="M16 -170Q31 -160 46 -170L48 -159Q31 -150 14 -159Z" fill="#fbeaf0"/>
 <path d="M-6 -172Q14 -160 10 -138Q4 -124 -6 -132L-2 -146Q-4 -156 -14 -160Z" fill="#1d2650"/><circle cx="4" cy="-134" r="6" fill="#141a38"/>
 <path d="M5 -134V-262" stroke="#141a38" stroke-width="4"/>
 <path d="M-104 -238Q-70 -292 5 -296Q80 -292 114 -238Q96 -250 78 -238Q60 -250 42 -238Q24 -250 5 -238Q-14 -250 -32 -238Q-50 -250 -68 -238Q-86 -250 -104 -238Z" fill="url(#um)"/>
 ${[-68,-32,5,42,78].map(a=>`<path d="M5 -296Q${5+(a-5)*.75} -276 ${a} -238" fill="none" stroke="#9c3159" stroke-width="1.6"/>`).join('')}<path d="M-92 -256Q-54 -294 5 -298Q64 -294 102 -256Q60 -282 5 -282Q-50 -282 -92 -256Z" fill="#fff"/><path d="M5 -298v-12" stroke="#141a38" stroke-width="4"/></g>`;
 // bare snowy branches
 const br=(x,y,a,len,w,d)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;const mx=(x+x2)/2+(r()-.5)*len*.3,my=(y+y2)/2+(r()-.5)*len*.3;let o=`<path fill="none" d="M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}" stroke="#232d55" stroke-width="${f(w)}" stroke-linecap="round"/>`;if(w>4)o+=`<path fill="none" d="M${f(x)} ${f(y-w*.45)}Q${f(mx)} ${f(my-w*.45)} ${f(x2)} ${f(y2-w*.45)}" stroke="#f4f6ff" stroke-width="${f(w*.35)}" stroke-linecap="round"/>`;if(d>0)for(const k of[-.55,.45])o+=br(x2,y2,a+k+(r()-.5)*.4,len*.76,w*.62,d-1);return o};
 s+=br(1300,40,Math.PI*.96,88,16,4)+br(-20,60,.12,110,16,4);
 for(const[n,a,b,o,bl2]of[[240,1,2.4,.9,''],[50,3,4.5,.8,''],[14,7,12,.55,' filter="url(#b4)"']])s+=`<g fill="#fff"${bl2}>${Array.from({length:n},()=>`<circle cx="${f(r()*W)}" cy="${f(r()*H)}" r="${f(a+r()*(b-a))}" opacity="${f(o*(.5+r()*.5))}"/>`).join('')}</g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d74ac"/><stop offset=".35" stop-color="#b9caea"/><stop offset=".6" stop-color="#f6cddb"/></linearGradient><linearGradient id="snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4fa"/><stop offset=".4" stop-color="#a4b0da"/><stop offset="1" stop-color="#2c386a"/></linearGradient><linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b355f"/><stop offset="1" stop-color="#8f93bd"/></linearGradient><linearGradient id="um" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa3b8"/><stop offset="1" stop-color="#d44d77"/></linearGradient>`;
 return frame('tv-korean',s,{zh:'韩剧',en:'KOREAN DRAMAS',seal:'情深',shade:'#101838'},defs)}
export default scene();
