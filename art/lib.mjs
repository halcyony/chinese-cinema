// Shared drawing kit for the Chinese collection tiles. Do not edit from a tile file.
export const W=1280,H=720;
export const rng=(s)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const f=(n)=>n.toFixed(1);
// ridge line by midpoint displacement
export function ridge(seed,y,amp,rough=0.55,n=8){const r=rng(seed);let p=[r()*amp-amp/2,r()*amp-amp/2];let a=amp;for(let i=0;i<n;i++){const q=[];for(let j=0;j<p.length-1;j++){q.push(p[j],(p[j]+p[j+1])/2+(r()-0.5)*a)}q.push(p.at(-1));p=q;a*=rough}
 return p.map((v,i)=>[i/(p.length-1)*(W+40)-20,y+v])}
export const poly=(pts)=>`M${pts.map(([x,y])=>f(x)+' '+f(y)).join('L')}L${W+20} ${H+20}L-20 ${H+20}Z`;
export const frame=(id,scene,{zh,en,seal,ink='#fff',shade='#000',sealC='#c3272b'},defs='')=>{const n=[...zh].length,fs=n<=2?190:n===3?164:140,k=fs/190,sx=n*fs*.99+22;return`<!doctype html><html><head><meta charset="utf8">
<link rel="stylesheet" href="../node_modules/@fontsource/ma-shan-zheng/index.css"><link rel="stylesheet" href="../node_modules/@fontsource/oswald/500.css">
<style>html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  .9 .9 .9 0 -1.05"/></filter>
<filter id="b4" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter><filter id="b70" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="70"/></filter>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${shade}" stop-opacity="0"/><stop offset="1" stop-color="${shade}" stop-opacity=".88"/></linearGradient>
<linearGradient id="shl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade}" stop-opacity=".55"/><stop offset=".6" stop-color="${shade}" stop-opacity="0"/></linearGradient>
${defs}</defs>
${scene}
<rect width="${W}" height="${H}" fill="url(#sh)"/><rect width="${W}" height="${H}" fill="url(#shl)"/>
<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".16" style="mix-blend-mode:overlay"/>
<g transform="translate(64 0)">
<text x="-6" y="590" font-family="Ma Shan Zheng" font-size="${fs}" fill="${ink}">${zh}</text>
<g transform="translate(${sx} ${590-138*Math.max(k,.82)}) scale(${Math.max(k,.82)})"><rect width="58" height="${seal.length*56+8}" rx="7" fill="${sealC}"/>${[...seal].map((c,i)=>`<text x="29" y="${48+i*56}" text-anchor="middle" font-family="Ma Shan Zheng" font-size="50" fill="#fff3e4">${c}</text>`).join('')}</g>
<text x="2" y="662" font-family="Oswald" font-weight="500" font-size="46" letter-spacing="5" fill="${ink}" fill-opacity=".92">${en}</text>
</g></svg></body></html>`};

// roof with upturned eaves: centre x, y of eave, half width, height
export const roof=(x,y,w,h,c)=>`<path fill="${c}" d="M${x-w} ${y-h*.28}Q${x-w*.86} ${y+2} ${x-w*.62} ${y}L${x+w*.62} ${y}Q${x+w*.86} ${y+2} ${x+w} ${y-h*.28}Q${x+w*.62} ${y-h*.24} ${x+w*.34} ${y-h*.86}L${x+w*.38} ${y-h}L${x-w*.38} ${y-h}L${x-w*.34} ${y-h*.86}Q${x-w*.62} ${y-h*.24} ${x-w} ${y-h*.28}Z"/>`;

export const bamboo=(x0,y0,x1,y1,w,c,seed)=>{const q=rng(seed);let o='';const cx=x0+(x1-x0)*.15,cy=y0+(y1-y0)*.62;const P=t=>[(1-t)**2*x0+2*(1-t)*t*cx+t*t*x1,(1-t)**2*y0+2*(1-t)*t*cy+t*t*y1];
  o+=`<path d="M${x0} ${y0}Q${f(cx)} ${f(cy)} ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  for(let t=.08;t<1;t+=.09){const[a,b]=P(t);o+=`<path d="M${f(a-w*.75)} ${f(b)}h${f(w*1.5)}" stroke="${c}" stroke-width="${w*.45}" stroke-linecap="round"/>`;
   if(t>.3)for(let k=0;k<4;k++){const an=(q()*150+15)*(q()<.5?1:-1)*Math.PI/180+Math.PI/2,L=46+q()*50;const ex=a+Math.cos(an)*L,ey=b+Math.abs(Math.sin(an))*L*.75;const nx=(ey-b)*.13,ny=(a-ex)*.13;o+=`<path d="M${f(a)} ${f(b)}Q${f((a+ex)/2+nx)} ${f((b+ey)/2+ny)} ${f(ex)} ${f(ey)}Q${f((a+ex)/2-nx)} ${f((b+ey)/2-ny)} ${f(a)} ${f(b)}" fill="${c}"/>`}}
  return o};
const vx=700;
export const sign=(x,y,w,h,txt,c,fs,round=10)=>{const n=[...txt].length;return`<g><path d="M${x+(x<vx?-26:w)} ${y+18}h26M${x+(x<vx?-26:w)} ${y+h-18}h26" stroke="#120a22" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${c}" opacity=".55" filter="url(#b30)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="#150a26" stroke="${c}" stroke-width="${fs*.075+1}"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" rx="${round*.6}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.6"/>${[...txt].map((ch,i)=>`<g font-family="Noto Sans CJK SC" font-weight="900" font-size="${fs}" text-anchor="middle"><text x="${x+w/2}" y="${y+(i+.5)*(h/n)+fs*.36}" fill="${c}" filter="url(#b4)">${ch}</text><text x="${x+w/2}" y="${y+(i+.5)*(h/n)+fs*.36}" fill="#fff" fill-opacity=".92" stroke="${c}" stroke-width="1.4">${ch}</text></g>`).join('')}</g>`};
export const lan=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="70" fill="#ff3a22" opacity=".55" filter="url(#b30)"/><path d="M0 -60V-34" stroke="#04110f" stroke-width="3"/><ellipse rx="34" ry="30" fill="url(#lan)"/><path d="M-12 -29Q-20 0 -12 29M12 -29Q20 0 12 29M0 -30V30" stroke="#7a120a" stroke-width="1.6" fill="none"/><rect x="-14" y="-36" width="28" height="8" rx="2" fill="#2a0906"/><rect x="-14" y="28" width="28" height="8" rx="2" fill="#2a0906"/><path d="M0 36v34M-5 36v26M5 36v26" stroke="#d2301c" stroke-width="2.4"/></g>`;
export const lanDef=`<radialGradient id="lan"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff5a2c"/><stop offset="1" stop-color="#a5160c"/></radialGradient>`;
export const limb=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
