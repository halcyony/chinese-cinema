import {W,H,rng,f,ridge,poly,frame,roof} from '../lib.mjs';
function t(){
 const r=rng(31);let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><ellipse cx="900" cy="250" rx="360" ry="260" fill="#e89a80" opacity=".3" filter="url(#b70)"/>`;
 for(let i=0;i<130;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*330)}" r="${f(.6+r()*1.4)}" fill="#d8f4f2" opacity="${f(.2+r()*.6)}"/>`;
 s+=`<path d="${poly(ridge(12,420,120))}" fill="#1b5563" opacity=".75"/><path d="${poly(ridge(19,468,80))}" fill="#103d4a"/>`;
 const lantern=(x,y,k,o=1,a=0)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(k)})" opacity="${f(o)}"><circle r="62" fill="#ff9d70" opacity=".5" filter="url(#b30)"/><path d="M-30 -30Q-28 -48 0 -48Q28 -48 30 -30L22 34Q0 40 -22 34Z" fill="url(#lt)"/><path d="M-12 -46Q-18 -6 -10 36M12 -46Q18 -6 10 36" fill="none" stroke="#b0503c" stroke-width="1.6" opacity=".6"/><ellipse cy="34" rx="22" ry="5" fill="#7a2d22"/><ellipse cy="33" rx="9" ry="4" fill="#fff6c8"/></g>`;
 for(let i=0;i<46;i++){const x=360+r()*920,y=40+r()*340;if(Math.hypot(x-910,y-225)<130)continue;const k=.14+r()*.3;s+=lantern(x,y,k,.55+k,(r()-.5)*16)}
 for(let i=0;i<9;i++)s+=lantern(40+r()*380,40+r()*300,.1+r()*.12,.6,(r()-.5)*16);
 [[620,150,.62,-8],[1150,120,.72,7],[725,330,.45,5],[1085,318,.55,-6],[500,268,.34,4]].forEach(a=>s+=lantern(a[0],a[1],a[2],1,a[3]));
 s+=`<circle cx="905" cy="215" r="180" fill="#ffb184" opacity=".5" filter="url(#b70)"/>`+lantern(905,215,2.25,1,-5);
 // town
 const water=520;
 const house=(x,w,h,c,lit)=>{let o=`<rect x="${x}" y="${water-h}" width="${w}" height="${h+4}" fill="${c}"/>`+roof(x+w/2,water-h+4,w*.66,30,'#061c24');for(let i=0;i<Math.floor(w/30);i++)if(r()<lit)o+=`<rect x="${x+9+i*30}" y="${water-h+20}" width="13" height="18" fill="#ffc48a" opacity="${f(.5+r()*.45)}"/>`;return o};
 let town='';for(let x=-20,i=0;x<W;i++){const w=70+r()*60,mid=x>640&&x<1030;town+=house(x,w,mid?32+r()*20:58+r()*66,i%2?'#0c2e39':'#09252f',.7);x+=w+6}
 // bridge
 const br=`<path fill-rule="evenodd" d="M640 ${water}Q760 ${water-52} 860 ${water-108}Q920 ${water-132} 980 ${water-108}Q1080 ${water-52} 1200 ${water}ZM826 ${water}A94 90 0 0 1 1014 ${water}ZM722 ${water}A28 28 0 0 1 778 ${water}ZM1062 ${water}A28 28 0 0 1 1118 ${water}Z" fill="#051a22"/>`;
 let rail=`<path d="M640 ${water-16}Q760 ${water-68} 860 ${water-124}Q920 ${water-148} 980 ${water-124}Q1080 ${water-68} 1200 ${water-16}" fill="none" stroke="#051a22" stroke-width="6"/>`;
 for(let i=0;i<=20;i++){const x=660+i*26,u=Math.abs(x-920)/280,y=water-20-112*Math.max(0,1-u*u*.9-u*.1);rail+=`<path d="M${x} ${f(y-6)}v26" stroke="#051a22" stroke-width="4"/>`}
 const edge=`<path d="M826 ${water}A94 90 0 0 1 1014 ${water}" fill="none" stroke="#e7a68c" stroke-width="4" opacity=".85"/><path d="M640 ${water-16}Q760 ${water-68} 860 ${water-124}Q920 ${water-148} 980 ${water-124}Q1080 ${water-68} 1200 ${water-16}" fill="none" stroke="#e7a68c" stroke-width="2" opacity=".6"/>`;
 // tiny strollers on the bridge
 const man=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#04141b"><circle cy="-50" r="7"/><path d="M-9 -41Q0 -45 9 -41L12 -16L6 -16L5 0H1L0 -14L-2 0H-6L-7 -16L-12 -16Z"/></g>`;
 s+=town+`<rect y="${water}" width="${W}" height="${H-water}" fill="url(#wat)"/>`;
 s+=`<g transform="translate(0 ${water*2}) scale(1 -1)" opacity=".5">${town}${br}${edge}</g>`+br+rail+edge+man(893,water-130,.95)+man(922,water-132,.85);
 for(const[x,y] of[[690,water-44],[752,water-78],[1088,water-78],[1150,water-44]])s+=`<circle cx="${x}" cy="${y}" r="20" fill="#ff8a5c" opacity=".6" filter="url(#b10)"/><ellipse cx="${x}" cy="${y}" rx="7" ry="9" fill="#ffb27a"/>`;
 let rf='';for(let k=0;k<20;k++){const y=water+10+k*10,w=20+k*5*r()+r()*30;rf+=`<rect x="${f(905-w/2+(r()-.5)*40)}" y="${y}" width="${f(w)}" height="${f(2+k*.2)}" rx="2" fill="#ffbe95" opacity="${f(.8-k*.032)}"/>`}
 for(let i=0;i<150;i++){const y=water+6+r()*190;rf+=`<rect x="${f(r()*W)}" y="${f(y)}" width="${f(8+r()*40)}" height="2" fill="${r()<.35?'#ffb48c':'#5fb9bd'}" opacity="${f(.15+r()*.3)}"/>`}
 s+=rf+`<rect y="${water-30}" width="${W}" height="60" fill="#8fd0cf" opacity=".16" filter="url(#b10)"/>`;
 // boat
 s+=`<g transform="translate(1105 590)" fill="#031218"><path d="M-100 0Q0 34 110 -6Q80 34 0 36Q-70 34 -100 0Z"/><path d="M-30 12Q-30 -30 10 -30Q48 -30 50 10Z"/><circle cx="74" cy="-40" r="8"/><path d="M66 -30L82 -30L88 6H62Z"/><path d="M84 -18L42 44" stroke="#031218" stroke-width="4"/><circle cx="-62" cy="-8" r="26" fill="#ffa070" opacity=".6" filter="url(#b10)"/><ellipse cx="-62" cy="-6" rx="8" ry="10" fill="#ffc08a"/></g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#031822"/><stop offset=".45" stop-color="#0d4655"/><stop offset=".72" stop-color="#4b8589"/></linearGradient><linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5560"/><stop offset="1" stop-color="#03141b"/></linearGradient><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8796a"/><stop offset=".55" stop-color="#ffb488"/><stop offset="1" stop-color="#fff0b8"/></linearGradient>`;
 return frame('top-dramas',s,{zh:'高分剧集',en:'TOP RATED DRAMAS',seal:'口碑',shade:'#021016'},defs)}
export default t();
