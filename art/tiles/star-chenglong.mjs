import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(51),d='#0a1c3c',cx=985,cy=262;
 let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="520" cy="500" r="230" fill="#ffd27a" opacity=".85" filter="url(#b70)"/><circle cx="560" cy="500" r="74" fill="#fff0c2"/>`;
 const cloud=(x,y,k,c,o)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}" opacity="${o}"><ellipse rx="90" ry="20"/><ellipse cx="-20" cy="-14" rx="40" ry="26"/><ellipse cx="28" cy="-10" rx="34" ry="20"/></g>`;
 s+=cloud(230,150,1.2,'#eaf6ff',.75)+cloud(540,260,.9,'#ffe2bd',.8)+cloud(640,90,.6,'#eaf6ff',.6)+cloud(1220,120,.8,'#eaf6ff',.6)+cloud(120,380,1.5,'#ffd6a8',.6);
 // far hills, harbour
 s+=`<path d="${poly(ridge(53,520,120))}" fill="#5d86b8" opacity=".8"/><path d="${poly(ridge(57,575,70))}" fill="#2f568e"/><rect y="590" width="${W}" height="130" fill="#2a66a8"/>`;
 for(let i=0;i<90;i++){const x=r()*W,y=594+r()*70;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(8+r()*(Math.abs(x-560)<120?60:28))}" height="3" rx="1.5" fill="${Math.abs(x-560)<130?'#ffd58a':'#bfe0ff'}" opacity="${f(.3+r()*.5)}"/>`}
 for(const[x,y]of[[350,610],[640,630],[500,598]])s+=`<path d="M${x-22} ${y}h44l-8 9h-30ZM${x} ${y}v-28l18 24Z" fill="${d}" opacity=".85"/>`;
 for(let x=-10;x<760;){const w=18+r()*30,h=14+r()*52;s+=`<rect x="${f(x)}" y="${f(694-h)}" width="${f(w)}" height="${f(h+40)}" fill="#122d55"/>`;for(let k=0;k<3;k++)s+=`<rect x="${f(x+4+r()*(w-10))}" y="${f(698-h+r()*h*.6)}" width="4" height="4" fill="#ffd58a" opacity=".8"/>`;x+=w+3}
 // tower
 s+=`<rect x="790" y="40" width="390" height="700" fill="url(#brick)"/><rect x="1110" y="40" width="70" height="700" fill="#000" opacity=".22"/>`;
 for(let y=50;y<720;y+=18)for(let x=790+((y/18)%2)*20;x<1178;x+=40)if(r()<.45)s+=`<rect x="${x}" y="${y}" width="36" height="14" fill="${r()<.5?'#e2773c':'#8a3a1e'}" opacity="${f(.3+r()*.4)}"/>`;
 for(const[y,h]of[[32,26],[478,24],[510,12]])s+=`<rect x="766" y="${y}" width="438" height="${h}" fill="#f0c48a"/><rect x="778" y="${y+h}" width="414" height="8" fill="#5a2414" opacity=".8"/>`;
 s+=roof(985,32,260,90,d);
 for(const x of[850,955,1060])s+=`<path d="M${x} 700V585a32 32 0 0 1 64 0V700Z" fill="${d}" stroke="#f0c48a" stroke-width="8"/><path d="M${x+32} 556v144M${x} 620h64" stroke="#f0c48a" stroke-width="3"/>`;
 // clock
 s+=`<circle cx="${cx+10}" cy="${cy+10}" r="212" fill="#3a160c" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="210" fill="#f6b24a"/><circle cx="${cx}" cy="${cy}" r="192" fill="${d}"/><circle cx="${cx}" cy="${cy}" r="182" fill="url(#dial)"/>`;
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2,big=i%5==0;s+=`<path d="M${f(cx+Math.sin(a)*(big?146:164))} ${f(cy-Math.cos(a)*(big?146:164))}L${f(cx+Math.sin(a)*172)} ${f(cy-Math.cos(a)*172)}" stroke="${d}" stroke-width="${big?9:2.5}"/>`}
 // hands
 s+=`<path d="M${cx} ${cy}L1054 154" stroke="${d}" stroke-width="15" stroke-linecap="round"/><path d="M1030 275L985 ${cy-9}L762 236L750 244L762 252L985 ${cy+11}Z" fill="${d}"/><circle cx="${cx}" cy="${cy}" r="18" fill="${d}"/><circle cx="${cx}" cy="${cy}" r="7" fill="#f6b24a"/>`;
 // tiny man hanging by one hand at x~812
 const k='#10203f';
 s+=`<g>`+tap([[822,250,6],[840,292,8],[846,318,13]],k)+tap([[846,318,17],[858,372,15]],'#e8551a')+tap([[852,374,12],[830,416,8],[842,456,6]],k)+tap([[842,456,6],[826,462,5]],k)+tap([[864,372,12],[896,404,8],[884,448,6]],k)+tap([[884,448,6],[898,458,5]],k)
 +tap([[852,322,9],[890,338,7],[914,310,5]],'#e8551a')+`<circle cx="916" cy="306" r="6" fill="${k}"/><circle cx="866" cy="302" r="18" fill="${k}"/><circle cx="822" cy="248" r="9" fill="${k}"/></g>`;
 // swinging ladder
 let l=`<path d="M-24 0V250M24 0V250" stroke="${d}" stroke-width="10" stroke-linecap="round"/>`;for(let y=18;y<250;y+=30)l+=`<path d="M-24 ${y}H24" stroke="${d}" stroke-width="7"/>`;
 s+=`<g transform="translate(772 486) rotate(32)">${l}</g><path d="M792 499L752 474" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M626 628q4 34 34 58M604 640q4 26 24 44" stroke="#eaf6ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
 const bird=(x,y,k)=>`<path d="M${x-14*k} ${y}q${7*k} ${-9*k} ${14*k} 0q${7*k} ${-9*k} ${14*k} 0" fill="none" stroke="${d}" stroke-width="${3*k}" stroke-linecap="round"/>`;
 s+=bird(660,190,1.2)+bird(705,215,.8)+bird(420,300,.9)+bird(690,330,.7);
 for(let i=0;i<40;i++)s+=`<circle cx="${f(r()*780)}" cy="${f(r()*560)}" r="${f(1+r()*3)}" fill="#fff3d8" opacity="${f(.2+r()*.5)}"/>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f56b8"/><stop offset=".45" stop-color="#4aa2ec"/><stop offset=".72" stop-color="#ffc178"/><stop offset=".85" stop-color="#ff8a3d"/></linearGradient><linearGradient id="brick" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d96a32"/><stop offset="1" stop-color="#8f3a1f"/></linearGradient><radialGradient id="dial"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#ffdc9a"/></radialGradient>`;
 return frame('star-chenglong',s,{zh:'成龙',en:'JACKIE CHAN',seal:'特技',shade:'#04122e'},defs)}
export default art();
