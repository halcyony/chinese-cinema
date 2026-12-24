import {W,H,rng,f,ridge,poly,frame,roof,lan,lanDef} from '../lib.mjs';
function t(){
 const r=rng(17),c='#1f1233';let s=`<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="560" cy="300" r="260" fill="#ffd0a8" opacity=".7" filter="url(#b70)"/><circle cx="560" cy="318" r="76" fill="#fff1d8"/>`;
 s+=`<g fill="#fff0f0" opacity=".45" filter="url(#b10)"><ellipse cx="320" cy="130" rx="200" ry="13"/><ellipse cx="640" cy="210" rx="170" ry="10"/><ellipse cx="180" cy="235" rx="130" ry="8"/></g>`;
 // headland and sea
 s+=`<path d="M-20 340V278Q70 250 130 282Q210 300 300 340Z" fill="#8d6fae" opacity=".85"/><rect y="340" width="${W}" height="380" fill="url(#sea)"/>`;
 for(let i=0;i<110;i++){const y=346+Math.pow(r(),1.3)*250,w=8+r()*40;s+=`<path d="M${f(560+(r()-.5)*(100+(y-340)*1.8)-w/2)} ${f(y)}h${f(w)}" stroke="#fff0d8" stroke-width="${f(1.5+r()*2)}" opacity="${f(.25+r()*.5)}" stroke-linecap="round"/>`}
 s+=`<path d="M250 340l30 -22v22zM284 340v-30l20 30z" fill="#4a3170"/>`;
 // hill
 s+=`<path d="M740 520C820 430 860 340 940 270C1010 190 1100 120 1180 110C1230 104 1270 120 1300 130V740H740Z" fill="#4a2d66"/>`;
 // houses climbing the hill
 const house=(x,y,w,h,col,rc)=>{let o=`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="${col}"/>${roof(x,y+4,w*.68,h*.55,rc)}`;for(let i=0;i<3;i++)o+=`<rect x="${f(x-w*.36+i*w*.28)}" y="${y+h*.3}" width="${f(w*.16)}" height="${f(h*.34)}" fill="#ffcf8a" opacity="${f(.55+r()*.45)}"/>`;return o};
 const rows=[[168,[1180,1262],78],[228,[1070,1140,1228],76],[296,[990,1062,1244,1160],84],[366,[930,1010,1096,1232],90],[440,[870,962,1146,1240],98]];
 for(const[y,xs,w]of rows)for(const x of xs.sort((a,b)=>a-b))s+=house(x,y+(r()-.5)*16,w,w*.66,['#6d4488','#5a3876','#7c4a80'][Math.floor(r()*3)],'#2c1846');
 // lantern stairs
 const path=[[1045,520],[1100,450],[1060,400],[1130,340],[1110,280],[1170,230],[1160,175]];
 let st='';for(let i=0;i<path.length-1;i++){const[a,b]=path[i],[d,e]=path[i+1];for(let k=0;k<8;k++){const u=k/8,x=a+(d-a)*u,y=b+(e-b)*u,w=44-(i*8+k)*.6;st+=`<path d="M${f(x-w/2)} ${f(y)}h${f(w)}" stroke="#ffc9a0" stroke-width="4"/>`}}
 s+=st;for(let i=0;i<path.length-1;i++){const[a,b]=path[i],[d,e]=path[i+1];for(const u of[.25,.75]){const x=a+(d-a)*u+(u<.5?-28:28),y=b+(e-b)*u-20,k=1-i*.08;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(22*k)}" fill="#ff5a3c" opacity=".7" filter="url(#b10)"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(8*k)}" ry="${f(10*k)}" fill="#ff6a3a"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(3.5*k)}" ry="${f(8*k)}" fill="#ffd090"/><path d="M${f(x)} ${f(y+10*k)}v${f(9*k)}" stroke="#ff6a3a" stroke-width="2"/>`}}
 s+=`<g transform="translate(0 -34)">`;
 // viaduct and train
 s+=`<g fill="${c}"><rect x="60" y="436" width="860" height="10"/>${Array.from({length:9},(_,i)=>`<path d="M${90+i*95} 446h16l5 86h-26z"/>`).join('')}</g>`;
 for(let i=0;i<4;i++){const x=470+i*104;s+=`<path d="M${x} 434V${i?398:420}Q${x+4} 394 ${x+(i?4:30)} 394H${x+100}V434Z" fill="#f08a6a"/><rect x="${x+(i?0:8)}" y="420" width="${i?100:92}" height="8" fill="#fff0d8"/>`;for(let k=i?0:1;k<4;k++)s+=`<rect x="${x+9+k*23}" y="401" width="16" height="14" rx="2" fill="#fff3c8"/>`;s+=`<circle cx="${x+22}" cy="434" r="5" fill="${c}"/><circle cx="${x+80}" cy="434" r="5" fill="${c}"/>`}
 s+=`</g>`;
 // foreground road
 s+=`<path d="M-20 668C300 660 520 646 800 646C1000 646 1150 610 1300 586V740H-20Z" fill="${c}"/><path d="M-20 668C300 660 520 646 800 646C1000 646 1150 610 1300 586" fill="none" stroke="#ffc0a0" stroke-width="3" opacity=".8"/>`;
 // scooter with couple, heading left
 const body=`<circle cx="-62" cy="-20" r="20"/><circle cx="60" cy="-20" r="20"/>
 <path d="M-68 -24L-56 -86L-42 -90L-34 -40Q-26 -30 -6 -30L4 -56Q30 -68 70 -58Q96 -46 92 -22Q70 -48 48 -36L36 -16H-32Q-46 -20 -50 -44L-58 -20Z"/>
 <path d="M-54 -84L-66 -96L-38 -96Z"/>
 <path d="M24 -64L-16 -66L-34 -30L-20 -25L-6 -50L24 -46Z"/><path d="M-4 -60C-12 -90 -6 -112 8 -119Q22 -122 28 -112L26 -60Z"/><path d="M6 -112L-18 -90L-46 -94L-46 -84L-14 -76L16 -96Z"/><circle cx="10" cy="-134" r="14"/>
 <path d="M28 -60C24 -86 26 -106 40 -111Q54 -112 58 -100C62 -82 60 -66 56 -54L30 -54L14 -34L4 -40L20 -62Z"/><circle cx="41" cy="-124" r="13"/><path d="M44 -136Q72 -134 86 -108Q66 -114 50 -110Z"/>`;
 s+=`<ellipse cx="800" cy="545" rx="150" ry="110" fill="#ffc0a0" opacity=".7" filter="url(#b30)"/><g transform="translate(800 646) scale(1.3)"><ellipse cy="2" rx="110" ry="8" fill="#000" opacity=".4"/><g fill="#ffd2b4" stroke="#ffd2b4" stroke-width="5" stroke-linejoin="round">${body}</g><g fill="${c}">${body}</g>
 <path d="M-4 -136a14 14 0 0 1 28 0z" fill="#ff8a6a"/><circle cx="-62" cy="-20" r="7" fill="#ffd2b4"/><circle cx="60" cy="-20" r="7" fill="#ffd2b4"/><circle cx="-66" cy="-74" r="6" fill="#fff3c8"/></g>`;
 for(let i=0;i<45;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*600)}" r="${f(1+r()*3)}" fill="#ffe0d0" opacity="${f(.2+r()*.45)}"/>`;
 s+=`<g fill="${c}" opacity=".9"><path d="M300 110q12 -12 22 0q10 -12 22 0q-12 -5 -22 6q-10 -11 -22 -6zM368 140q9 -9 17 0q8 -9 17 0q-9 -4 -17 5q-8 -9 -17 -5z"/></g>`;
 const defs=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5fa8"/><stop offset=".3" stop-color="#c99ac8"/><stop offset=".48" stop-color="#ffc2a0"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a8a4"/><stop offset=".45" stop-color="#9a72ac"/><stop offset="1" stop-color="#3a2458"/></linearGradient>`;
 return frame('tv-taiwan',s,{zh:'台剧',en:'TAIWANESE DRAMAS',seal:'宝岛',shade:'#160a2a'},defs)}
export default t();
