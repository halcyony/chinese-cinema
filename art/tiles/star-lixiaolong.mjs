import {W,H,rng,f,frame} from '../lib.mjs';
import {tap} from './hk-comedy.mjs';
function art(){
 const r=rng(71),d='#0b0101',Y='#ffcc22';
 // fighter: origin between feet, facing left, about 360 tall
 const body=c=>tap([[-22,-170,25],[-86,-108,16],[-92,-20,9]],c)+tap([[18,-172,25],[62,-100,16],[118,-22,9]],c)+tap([[-92,-14,9],[-122,-5,6]],c)+tap([[118,-18,9],[130,-4,7]],c)+tap([[-4,-178,29],[0,-170,29]],c)
  +`<path fill="${c}" d="M-26 -186C-24 -214 -40 -236 -40 -262C-38 -280 -18 -288 -8 -292L-6 -304H16L20 -292C40 -286 50 -274 48 -258C40 -236 24 -214 26 -184Z"/>`
  +tap([[-30,-268,15],[-76,-240,12],[-84,-245,11],[-132,-268,7]],c)+tap([[-132,-268,9],[-144,-275,8]],c)+tap([[36,-266,15],[72,-226,12],[34,-214,7]],c)+tap([[34,-214,9],[22,-214,8]],c)
  +`<ellipse cx="2" cy="-322" rx="21" ry="25" fill="${c}"/><path d="M-20 -328Q-22 -356 6 -352Q32 -348 24 -312Q20 -334 4 -336Q-10 -334 -20 -328Z" fill="${c}"/>`;
 let s=`<rect width="${W}" height="${H}" fill="url(#bg)"/><ellipse cx="900" cy="300" rx="330" ry="300" fill="#e0241a" opacity=".6" filter="url(#b70)"/>`;
 // mirrors
 const mir=(x,y,w,h,k,o,flip)=>{const id='m'+x;let o2=`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#glass)"/><g clip-path="url(#${id})"><g opacity="${o}" transform="translate(${x+w/2} ${y+h-14}) scale(${flip*k} ${k})">${body(d)}</g><path d="M${x} ${y+h*.5}L${x+w*.7} ${y}h${w*.18}L${x} ${y+h*.72}Z" fill="#ffd0a0" opacity=".09"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#c98a14" stroke-width="5"/><rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="none" stroke="#2a0503" stroke-width="7"/>`;return o2};
 s+=mir(52,132,96,388,.42,.45,1)+mir(182,112,112,424,.5,.5,-1)+mir(328,90,130,464,.6,.55,1)+mir(492,64,156,512,.72,.65,-1)+mir(684,38,174,556,.8,.75,1)+mir(892,38,174,556,.8,.55,-1)+mir(1102,64,150,512,.72,.75,1);
 // floor
 s+=`<rect y="590" width="${W}" height="130" fill="url(#floor)"/>`;for(let x=-600;x<2400;x+=170)s+=`<path d="M${f(880+(x-880)*.45)} 590L${x} 720" stroke="#ffb21e" stroke-width="1.5" opacity=".28"/>`;
 s+=`<path d="M0 590H1280" stroke="#ffb21e" stroke-width="2" opacity=".5"/>`;
 s+=`<g opacity=".22" filter="url(#b4)" transform="translate(880 622) scale(1.08 -.5)">${body(d)}</g><ellipse cx="890" cy="622" rx="170" ry="12" fill="#000" opacity=".7" filter="url(#b10)"/>`;
 s+=`<g transform="translate(880 624) scale(1.16)"><ellipse cx="0" cy="-220" rx="130" ry="190" fill="#ffb01e" opacity=".34" filter="url(#b30)"/><g style="filter:drop-shadow(-4px -1px 0 ${Y}) drop-shadow(3px 0 0 #ff5a1e)">${body(d)}</g>`
  +`<path d="M-31 -198Q0 -190 31 -198L29 -181Q0 -173 -29 -181Z" fill="${Y}"/><path d="M0 -286V-214M-30 -258Q-16 -246 0 -256Q16 -246 34 -256" stroke="#8a2a10" stroke-width="2.5" fill="none" opacity=".8"/></g>`;
 // nunchaku arc: held stick at the leading hand, free stick swung overhead
 const hx=880-138*1.16,hy=624-272*1.16;
 const arc=(R,a0,a1)=>{const p=a=>`${f(hx+Math.cos(a)*R)} ${f(hy+Math.sin(a)*R)}`;return`M${p(a0)}A${R} ${R} 0 ${a1-a0>Math.PI?1:0} 1 ${p(a1)}`};
 let a='';for(let i=0;i<8;i++){const a0=2.7+i*.36;a+=`<path d="${arc(112,a0,a0+.42)}" stroke="${Y}" stroke-width="${f(6+i*4.2)}" opacity="${f(.08+i*.09)}" fill="none"/>`}
 s+=`<g filter="url(#b4)">${a}</g><path d="${arc(112,3.6,5.5)}" stroke="#fff3b0" stroke-width="3" fill="none" opacity=".8"/><path d="${arc(138,3.9,5.3)}" stroke="${Y}" stroke-width="2.5" fill="none" opacity=".6"/><path d="${arc(84,3.3,4.9)}" stroke="${Y}" stroke-width="2.5" fill="none" opacity=".6"/>`;
 const end=[hx+Math.cos(5.8)*150,hy+Math.sin(5.8)*150],n=[hx+Math.cos(5.8)*78,hy+Math.sin(5.8)*78];
 s+=`<path d="M${hx+3} ${hy+22}L${hx-6} ${hy-42}" stroke="${Y}" stroke-width="12" stroke-linecap="round"/><path d="M${hx-6} ${hy-42}Q${hx+20} ${hy-82} ${f(n[0])} ${f(n[1])}" stroke="#ffe9a0" stroke-width="3" fill="none" stroke-dasharray="7 4"/><path d="M${f(n[0])} ${f(n[1])}L${f(end[0])} ${f(end[1])}" stroke="${Y}" stroke-width="12" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="11" fill="${d}" stroke="${Y}" stroke-width="2"/>`;
 for(let i=0;i<80;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*640)}" r="${f(.8+r()*2.4)}" fill="#ffd060" opacity="${f(.12+r()*.45)}"/>`;
 const defs=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#130101"/><stop offset=".6" stop-color="#4a0604"/><stop offset="1" stop-color="#160101"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a0a07" stop-opacity=".75"/><stop offset=".55" stop-color="#d9361c" stop-opacity=".85"/><stop offset="1" stop-color="#7a1008" stop-opacity=".8"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a1a0c"/><stop offset="1" stop-color="#120101"/></linearGradient>`;
 return frame('star-lixiaolong',s,{zh:'李小龙',en:'BRUCE LEE',seal:'截拳道',shade:'#0c0000',sealC:'#b8860b'},defs)}
export default art();
