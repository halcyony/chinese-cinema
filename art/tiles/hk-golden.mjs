import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function hk(){
 const r=rng(21);const vx=700,vy=430;let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="${vx}" cy="${vy}" rx="260" ry="200" fill="#ff5fa2" opacity=".5" filter="url(#b70)"/><ellipse cx="${vx}" cy="${vy+20}" rx="110" ry="90" fill="#ffd0a0" opacity=".8" filter="url(#b30)"/>`;
 // buildings in perspective: side -1/+1, near->far drawn far first
 const X=(side,t)=>side<0?vx-40-(vx+60)*t:vx+40+(W-vx+40)*t; // t 0 far .. 1 near
 for(const side of[-1,1]){const st=[0,.08,.18,.32,.52,1.0];for(let i=0;i<st.length-1;i++){const a=st[i],b=st[i+1];const top=t=>vy-(120+ (260+((i*73+(side>0?40:0))%150))*Math.pow(t,.62)*1.9);const bot=t=>vy+18+300*t;const x0=X(side,a),x1=X(side,b);const tone=['#5b2a6b','#43205a','#321a4a','#22143a','#140d28'][i];
  const tA=top(a+.03),tB=top(b);s+=`<path d="M${f(x0)} ${f(tA)}L${f(x1)} ${f(tB)}L${f(x1)} ${f(bot(b))}L${f(x0)} ${f(bot(a))}Z" fill="${tone}"/>`;
  const cols=3+i*1,rows=9+i;for(let cc=0;cc<cols;cc++)for(let rr=0;rr<rows;rr++){if(r()<.42)continue;const u0=(cc+.2)/cols,u1=(cc+.72)/cols,v0=(rr+.22)/(rows+2),v1=(rr+.74)/(rows+2);const px=u=>x0+(x1-x0)*u,ty=u=>tA+(tB-tA)*u,by=u=>bot(a)+(bot(b)-bot(a))*u;const Y=(u,v)=>ty(u)+(by(u)-ty(u))*v;const col=['#ffd58a','#ffb36b','#8fe3e8','#ffe9b8','#f58fb8'][Math.floor(r()*5)];
   s+=`<path d="M${f(px(u0))} ${f(Y(u0,v0))}L${f(px(u1))} ${f(Y(u1,v0))}L${f(px(u1))} ${f(Y(u1,v1))}L${f(px(u0))} ${f(Y(u0,v1))}Z" fill="${col}" opacity="${f(.25+r()*.55)}"/>`}}}
 // road
 s+=`<path d="M${vx-46} ${vy+18}L${vx+46} ${vy+18}L${W+260} ${H}L-260 ${H}Z" fill="url(#road)"/>`;
 // neon signs
 const sign=(x,y,w,h,txt,c,fs,round=10)=>{const n=[...txt].length;return`<g><path d="M${x+(x<vx?-26:w)} ${y+18}h26M${x+(x<vx?-26:w)} ${y+h-18}h26" stroke="#120a22" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${c}" opacity=".55" filter="url(#b30)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="#150a26" stroke="${c}" stroke-width="${fs*.075+1}"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" rx="${round*.6}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.6"/>${[...txt].map((ch,i)=>`<g font-family="Noto Sans CJK SC" font-weight="900" font-size="${fs}" text-anchor="middle"><text x="${x+w/2}" y="${y+(i+.5)*(h/n)+fs*.36}" fill="${c}" filter="url(#b4)">${ch}</text><text x="${x+w/2}" y="${y+(i+.5)*(h/n)+fs*.36}" fill="#fff" fill-opacity=".92" stroke="${c}" stroke-width="1.4">${ch}</text></g>`).join('')}</g>`};
 s+=sign(596,232,34,104,'当铺','#ffb63d',26,6)+sign(770,210,36,132,'大酒店','#47e6ff',27,6)+sign(500,120,56,210,'茶餐厅','#ff3f8e',44)+sign(850,92,66,190,'麻将','#ff5a3c',52)+sign(958,140,60,220,'夜宵档','#5dffb0',46)+sign(1100,30,104,330,'金银楼','#ffc93d',80,16)+sign(300,26,96,250,'歌厅','#4fb8ff',76,16);
 // reflections
 const refl=[[548,'#ff3f8e'],[612,'#ffb63d'],[788,'#47e6ff'],[884,'#ff5a3c'],[990,'#5dffb0'],[1150,'#ffc93d'],[350,'#4fb8ff'],[700,'#ffd9b0']];
 s+=refl.map(([x,c],i)=>{let o='';for(let k=0;k<12;k++){const y=vy+50+k*22+r()*10,w=(16+k*7)*(0.6+r());o+=`<rect x="${f(x+(x-vx)*k*.035-w/2+(r()-.5)*14)}" y="${f(y)}" width="${f(w)}" height="${f(3+k*.6)}" rx="3" fill="${c}" opacity="${f(.55-k*.025)}"/>`}return`<g filter="url(#b4)">${o}</g>`}).join('');
 // tram
 s+=`<g transform="translate(660 372)"><rect x="0" y="0" width="84" height="104" rx="8" fill="#0e2a24"/><rect x="0" y="0" width="84" height="104" rx="8" fill="none" stroke="#2f7a5f" stroke-width="2"/><rect x="8" y="12" width="68" height="26" rx="3" fill="#ffe7a8"/><rect x="8" y="52" width="68" height="28" rx="3" fill="#ffd98a"/><path d="M42 12v26M42 52v28M25 12v26M59 12v26" stroke="#0e2a24" stroke-width="3"/><circle cx="16" cy="92" r="6" fill="#fff"/><circle cx="68" cy="92" r="6" fill="#fff"/><circle cx="16" cy="92" r="20" fill="#fff2c0" opacity=".6" filter="url(#b10)"/><circle cx="68" cy="92" r="20" fill="#fff2c0" opacity=".6" filter="url(#b10)"/><path d="M42 0v-60" stroke="#0e2a24" stroke-width="3"/></g>`;
 // couple under an umbrella
 s+=`<ellipse cx="905" cy="560" rx="150" ry="120" fill="#ff8fc0" opacity=".5" filter="url(#b30)"/><ellipse cx="905" cy="634" rx="120" ry="14" fill="#ffb7d4" opacity=".45" filter="url(#b10)"/><g transform="translate(905 630) scale(1.22)" fill="#0a0616"><path d="M-74 -170Q0 -248 74 -170Q56 -182 37 -170Q18 -182 0 -170Q-18 -182 -37 -170Q-56 -182 -74 -170Z"/><path d="M0 -218v112" stroke="#0a0616" stroke-width="4"/>
 <circle cx="-22" cy="-146" r="13"/><path d="M-42 -126Q-22 -138 -4 -126L-2 -66L-8 0H-20L-23 -58L-27 0H-39L-44 -66Z"/>
 <circle cx="22" cy="-138" r="12"/><path d="M12 -146Q8 -120 14 -112L32 -112Q38 -128 34 -146Z"/><path d="M8 -120Q22 -130 38 -118L34 -84L50 -34H38L36 0H27L25 -34H20L19 0H10L10 -34H-2L12 -84Z"/></g>`;
 s+=`<path d="M817 420Q905 328 994 420" fill="none" stroke="#ffb1d3" stroke-width="3" opacity=".95"/>`;
 // rain
 s+=`<g stroke="#dff3ff" stroke-width="1.3" opacity=".33">${Array.from({length:120},()=>{const x=r()*W,y=r()*H,l=14+r()*26;return`<path d="M${f(x)} ${f(y)}l${f(-l*.22)} ${f(l)}"/>`}).join('')}</g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150a33"/><stop offset=".6" stop-color="#6a1f6e"/><stop offset="1" stop-color="#c23a73"/></linearGradient><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b2a66"/><stop offset=".4" stop-color="#22123a"/><stop offset="1" stop-color="#0a0618"/></linearGradient>`;
 return frame('hk',s,{zh:'港片',en:'HONG KONG GOLDEN AGE',seal:'经典',shade:'#070312'},defs)}
export default hk();
