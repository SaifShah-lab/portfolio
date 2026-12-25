{
const $=i=>document.getElementById(i),INK='#10131c',RED='#ff5a3c',BLUE='#1b57dc',SKY='#cfe0ff';
const esc=s=>s.replace(/"/g,"'");
const LAT='Big Shoulders Display,Impact,sans-serif',URD='Gulzar,serif';

// ---------- posters ----------
const dome=(x,y,w,f)=>`<path fill="${f}" d="M${x-w} ${y}C${x-w*1.3} ${y-w*.8} ${x-w*.35} ${y-w*1.1} ${x} ${y-w*1.75}C${x+w*.35} ${y-w*1.1} ${x+w*1.3} ${y-w*.8} ${x+w} ${y}Z"/><path fill="${f}" d="M${x-1.5} ${y-w*2.1}h3v${w*.5}h-3z"/>`;
const minar=(x,f)=>`<path fill="${f}" d="M${x-8} 320L${x-6} 190h12l2 130zM${x-11} 186h22v7h-22z"/>${dome(x,186,7,f)}`;
const kite=(x,y,s,r,a,b)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill="${a}" d="M0-60L55 0 0 60-55 0Z"/><path fill="${b}" d="M0-60L55 0H0ZM0 60L-55 0H0Z"/><path fill="${a}" d="M0 60l-16 26h32z"/><path fill="none" stroke="${INK}" stroke-width="2.5" d="M0-60V60M-55 0Q0-44 55 0"/></g>`;
const wrap=(label,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-label="${label}">${b}</svg>`;
const P=[
['Old city',wrap('Poster of a mosque at sunset',`<defs><linearGradient id="g1" x2="0" y2="1"><stop stop-color="#ff5a3c"/><stop offset="1" stop-color="#ffc18a"/></linearGradient></defs><path fill="url(#g1)" d="M0 0h300v420H0z"/><circle cx="150" cy="190" r="82" fill="#ffe0b0"/><g>${minar(34,'#b0304a')}${minar(266,'#b0304a')}</g>${dome(92,262,32,'#fff1e2')}${dome(208,262,32,'#fff1e2')}${dome(150,252,44,'#ffffff')}<path fill="#8c1f3f" d="M52 256h196v72H52z"/><path fill="#5c1030" d="M126 328v-38q0-18 24-32 24 14 24 32v38zM68 328v-28q0-12 14-20 14 8 14 20v28zM204 328v-28q0-12 14-20 14 8 14 20v28z"/><path fill="#3a0a24" d="M0 326h300v94H0z"/><text x="24" y="392" font-family="${LAT}" font-weight="800" font-size="58" fill="#fff">LAHORE</text><text x="278" y="380" text-anchor="end" font-family="${URD}" font-size="34" fill="#ffc18a">لاہور</text>`)],
['Basant',wrap('Poster of kites',`<path fill="#ffc928" d="M0 0h300v420H0z"/><path fill="#ffb000" d="M0 300Q80 250 170 290T300 262V420H0z"/><path fill="none" stroke="${INK}" stroke-width="1.5" d="M196 128Q150 300 40 420M70 96Q60 240 20 420M238 262Q180 340 120 420"/>${kite(196,120,1.7,18,'#e3234f','#ffffff')}${kite(64,86,.72,-16,'#1b57dc','#9fc0ff')}${kite(240,262,.62,30,'#0e7c66','#ffffff')}<text x="22" y="392" font-family="${LAT}" font-weight="800" font-size="70" fill="${INK}">BASANT</text><text x="22" y="308" font-family="${URD}" font-size="42" fill="${INK}">بسنت</text>`)],
['Rickshaw',wrap('Poster of an auto rickshaw',`<path fill="#1b57dc" d="M0 0h300v420H0z"/><path fill="#123c9c" d="M0 318h300v102H0z"/><ellipse cx="156" cy="322" rx="112" ry="12" fill="#0b2766"/><path fill="${INK}" d="M66 284h26v38H66zM208 284h26v38h-26zM140 276h20v50h-20z"/><path fill="#ffc928" d="M62 144Q66 88 150 88t88 56l8 80H54z"/><path fill="#0e7c66" d="M54 214h192l-6 84H60z"/><path fill="#0a5e4d" d="M160 214h86l-6 84h-80z"/><path fill="#d6ecff" d="M78 148Q82 116 150 116t72 32l5 58H73z"/><path fill="#fff" d="M96 122l24-5-30 89H75z"/><path fill="#ffc928" d="M112 238h76l-10 60h-56z"/><circle cx="150" cy="256" r="15" fill="#fff"/><circle cx="82" cy="250" r="11" fill="#fff"/><circle cx="218" cy="250" r="11" fill="#fff"/><path fill="${RED}" d="M60 276h40v9H60zM200 276h40v9h-40z"/><path stroke="${RED}" stroke-width="6" stroke-dasharray="6 6" d="M74 108Q150 60 226 108" fill="none"/><text x="22" y="394" font-family="${LAT}" font-weight="800" font-size="56" fill="#fff">RICKSHAW</text><text x="278" y="58" text-anchor="end" font-family="${URD}" font-size="40" fill="#ffc928">رکشہ</text>`)],
['Chai',wrap('Poster of a cup of tea',`<path fill="#0e5c4d" d="M0 0h300v420H0z"/><path fill="#0a473b" d="M0 300h300v120H0z"/><g fill="none" stroke="#f7d9b5" stroke-width="11" stroke-linecap="round"><path d="M112 146q-24-26 0-52t0-52"/><path d="M152 146q-24-26 0-52t0-52"/><path d="M192 146q-24-26 0-52t0-52"/></g><ellipse cx="150" cy="306" rx="116" ry="20" fill="#f3e6d3"/><ellipse cx="156" cy="306" rx="70" ry="10" fill="#d3bfa3"/><path fill="none" stroke="#fff" stroke-width="15" d="M218 198q50-6 42 32t-56 34"/><path fill="#fff" d="M70 176h160q0 128-62 128h-36Q70 304 70 176z"/><path fill="#dfe5f0" d="M182 176h48q0 128-62 128h-18q34-40 32-128z"/><ellipse cx="150" cy="176" rx="80" ry="17" fill="#f3e6d3"/><ellipse cx="150" cy="178" rx="70" ry="12" fill="#b8692f"/><path fill="${RED}" d="M74 214h150l-3 14H77z"/><text x="22" y="394" font-family="${LAT}" font-weight="800" font-size="70" fill="#fff">CHAI</text><text x="278" y="388" text-anchor="end" font-family="${URD}" font-size="46" fill="#f7d9b5">چائے</text>`)]];
$('posters').innerHTML=P.map(p=>p[1]).join('');

// ---------- packaging ----------
const pack=(x,c,d,l,en,ur,art)=>`<g transform="translate(${x} 0)"><ellipse cx="108" cy="352" rx="104" ry="11" fill="#dba3b3"/><path fill="${c}" d="M14 40h180l-6 26q8 140 6 282H14q-2-142 6-282z"/><path fill="${d}" d="M150 66h38q8 140 6 282h-30q4-150-14-282z"/><path fill="${l}" d="M14 40h180l-6 26H20z"/><path stroke="${d}" stroke-width="2" stroke-dasharray="4 4" d="M20 58h168"/><circle cx="102" cy="164" r="66" fill="${l}"/>${art}<text x="102" y="270" text-anchor="middle" font-family="${URD}" font-size="40" fill="#fff">${ur}</text><text x="102" y="335" text-anchor="middle" font-family="${LAT}" font-weight="800" font-size="32" fill="#fff">${en}</text><text x="102" y="92" text-anchor="middle" font-family="${LAT}" font-weight="800" font-size="22" fill="#fff">RUNG</text></g>`;
const root='<path fill="#c96a00" d="M62 176q-8-24 18-28l8-24q12-8 18 6l-2 18 32-8q18 4 10 20l-26 10 8 26q-6 14-20 6l-14-22-18 8q-10 0-14-12z"/><path stroke="#ffd98a" stroke-width="4" d="M84 156l10 12M116 150l6 12M96 134l12 4"/>';
const chilli='<path fill="#c3122e" d="M72 126q46-10 62 24 12 28-2 60-10-34-34-46-26-12-26-38z"/><path fill="#ff6a5a" d="M82 134q30 0 42 26-20-14-38-14z"/><path fill="none" stroke="#1f7a43" stroke-width="8" stroke-linecap="round" d="M74 130q-10-4-10-20"/>';
const seeds=[[78,140,30],[104,130,-20],[128,148,50],[92,166,-40],[118,176,10],[76,186,60],[102,200,-15],[138,184,-50],[62,164,5]].map(s=>`<g transform="translate(${s[0]} ${s[1]}) rotate(${s[2]})"><ellipse rx="15" ry="5.5" fill="#6e4322"/><path stroke="#d9ab74" stroke-width="1.6" d="M-11 0h22"/></g>`).join('');
$('packs').innerHTML=pack(0,'#ee9b00','#c97d00','#ffe08a','TURMERIC','ہلدی',root)+pack(232,'#d61f3a','#a9142b','#ffc4bd','CHILLI','مرچ',chilli)+pack(464,'#8b5a2b','#6b421c','#ecd0aa','CUMIN','زیرہ',seeds);

// ---------- doodle network ----------
{
const S=16,L=['Circle','Square','Triangle','Star'],H=28,O=4,I=S*S,TOTAL=700;
const w1=new Float32Array((I+1)*H).map(()=>(Math.random()-.5)*.16),w2=new Float32Array((H+1)*O).map(()=>(Math.random()-.5)*.4),v1=new Float32Array(w1.length),v2=new Float32Array(w2.length);
// Both training shapes and visitor drawings pass through raster(), so they look alike to the network.
function raster(st){
  const all=st.flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),a=Math.min(...xs),b=Math.min(...ys),m=Math.max(Math.max(...xs)-a,Math.max(...ys)-b,1e-6),k=(S-3)/m,ox=(S-1-(Math.max(...xs)-a)*k)/2,oy=(S-1-(Math.max(...ys)-b)*k)/2,g=new Float32Array(I);
  for(const s of st)for(let i=0;i<Math.max(1,s.length-1);i++){
    const p=s[i],q=s[i+1]||p,x1=(p[0]-a)*k+ox,y1=(p[1]-b)*k+oy,x2=(q[0]-a)*k+ox,y2=(q[1]-b)*k+oy,dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1e-9;
    for(let y=Math.max(0,Math.floor(Math.min(y1,y2)-1.5));y<=Math.min(S-1,Math.max(y1,y2)+1.5);y++)for(let x=Math.max(0,Math.floor(Math.min(x1,x2)-1.5));x<=Math.min(S-1,Math.max(x1,x2)+1.5);x++){
      const t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/l)),d=Math.hypot(x-x1-t*dx,y-y1-t*dy),v=Math.max(0,1.4-d);g[y*S+x]=Math.max(g[y*S+x],Math.min(1,v))}}
  return g;
}
function shape(c){
  const r=()=>Math.random()-.5,rot=c===0?r()*6:r()*.6,sx=1+r()*.5,pts=[];let v;
  if(c===0)v=Array.from({length:25},(_,i)=>[Math.cos(i/24*6.283),Math.sin(i/24*6.283)]);
  if(c===1)v=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];
  if(c===2)v=[[0,-1],[1,.8],[-1,.8],[0,-1]];
  if(c===3){const star=i=>[Math.sin(i*1.2566),-Math.cos(i*1.2566)];v=Math.random()<.5?[0,2,4,1,3,0].map(star):Array.from({length:11},(_,i)=>{const q=i%2?.42:1;return [q*Math.sin(i*.6283),-q*Math.cos(i*.6283)]})}
  v=v.map((p,i)=>[p[0]+r()*(c?.24:.12),p[1]+r()*(c?.24:.12)]);
  for(const p of v)pts.push([(p[0]*Math.cos(rot)-p[1]*Math.sin(rot))*sx,p[0]*Math.sin(rot)+p[1]*Math.cos(rot)]);
  return raster([pts]);
}
const h=new Float32Array(H),o=new Float32Array(O);
function run(x){
  for(let j=0;j<H;j++){let s=w1[I*H+j];for(let i=0;i<I;i++)if(x[i])s+=x[i]*w1[i*H+j];h[j]=Math.tanh(s)}
  let m=0;for(let k=0;k<O;k++){let s=w2[H*O+k];for(let j=0;j<H;j++)s+=h[j]*w2[j*O+k];o[k]=Math.exp(s);m+=o[k]}for(let k=0;k<O;k++)o[k]/=m;return o;
}
let n=0,acc=0,live=false,strokes=[],down=false;
function learn(){
  const g1=new Float32Array(w1.length),g2=new Float32Array(w2.length),B=24;
  for(let b=0;b<B;b++){const c=b%O,x=shape(c);run(x);const e=Array.from(o,(p,k)=>(p-(k===c))/B);
    for(let j=0;j<H;j++){let d=0;for(let k=0;k<O;k++){g2[j*O+k]+=e[k]*h[j];d+=e[k]*w2[j*O+k]}d*=1-h[j]*h[j];g1[I*H+j]+=d;for(let i=0;i<I;i++)if(x[i])g1[i*H+j]+=d*x[i]}
    for(let k=0;k<O;k++)g2[H*O+k]+=e[k]}
  const r=.12;for(let i=0;i<w1.length;i++){v1[i]=.9*v1[i]-r*g1[i];w1[i]+=v1[i]}for(let i=0;i<w2.length;i++){v2[i]=.9*v2[i]-r*g2[i];w2[i]+=v2[i]}n++;
}
function show(){
  const has=strokes.some(s=>s.length>2),p=has?Array.from(run(raster(strokes))):[0,0,0,0],top=p.indexOf(Math.max(...p));
  $('odds').innerHTML=L.map((l,i)=>`<div><span>${l}</span><i style="width:${Math.max(1,p[i]*100)}%"></i><span>${Math.round(p[i]*100)}%</span></div>`).join('');
  $('guess').textContent=n<TOTAL?`Training: ${Math.round(n/TOTAL*100)}%`:!has?'Draw a shape in the box':p[top]<.6?'Not sure about that one':`That looks like a ${L[top].toLowerCase()}`;
  $('acc').textContent=n<TOTAL?'':`${acc}% correct on 400 computer-made shapes it had not trained on. It knows only these four shapes.`;
}
const cv=$('pad'),cx=cv.getContext('2d');
function paint(){const z=cv.width;cx.clearRect(0,0,z,z);cx.strokeStyle=INK;cx.lineWidth=z/38;cx.lineCap=cx.lineJoin='round';for(const s of strokes){cx.beginPath();s.forEach((p,i)=>i?cx.lineTo(p[0]*z,p[1]*z):cx.moveTo(p[0]*z,p[1]*z));cx.stroke()}}
const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
let sample=true;
cv.onpointerdown=e=>{if(sample){strokes=[];sample=false}down=true;cv.setPointerCapture(e.pointerId);strokes.push([at(e)]);paint()};
cv.onpointermove=e=>{if(down){strokes.at(-1).push(at(e));paint()}};
cv.onpointerup=cv.onpointercancel=()=>{down=false;show()};
$('wipe').onclick=()=>{strokes=[];sample=false;paint();show()};
strokes=[[0,2,4,1,3,0].map((i,k)=>[.5+.36*Math.sin(i*1.2566)+(k%2?.012:-.01),.53-.36*Math.cos(i*1.2566)])];
const rs=new ResizeObserver(()=>{cv.width=cv.height=Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2));paint()});rs.observe(cv);
function tick(){const t=performance.now();while(n<TOTAL&&performance.now()-t<10)learn();
  if(n>=TOTAL){let ok=0;for(let i=0;i<400;i++){run(shape(i%O));ok+=o.indexOf(Math.max(...o))===i%O}acc=Math.floor(ok/4)}
  show();if(n<TOTAL)requestAnimationFrame(tick)}
const see=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)&&!live){live=true;tick()}},{rootMargin:'300px'});see.observe(cv);show();
}

// ---------- palette from a picture ----------
{
let px=[],k=5,src=0;const img=$('shot');
const lin=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const lab=(r,g,b)=>{r=lin(r);g=lin(g);b=lin(b);const l=Math.cbrt(.4122*r+.5363*g+.0815*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return [.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]};
const dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
function cluster(){
  if(!px.length)return;let c=[px[0].l];
  while(c.length<k){let best=px[0],d=-1;for(const p of px){const q=Math.min(...c.map(x=>dist(p.l,x)));if(q>d){d=q;best=p}}c.push(best.l)}
  let g;for(let t=0;t<14;t++){g=c.map(()=>({n:0,l:[0,0,0],c:[0,0,0]}));for(const p of px){let b=0,d=9;c.forEach((x,i)=>{const q=dist(p.l,x);if(q<d){d=q;b=i}});const z=g[b];z.n++;for(let i=0;i<3;i++){z.l[i]+=p.l[i];z.c[i]+=p.c[i]}}c=g.map((z,i)=>z.n?z.l.map(v=>v/z.n):c[i])}
  g=g.filter(z=>z.n).sort((a,b)=>b.n-a.n);
  $('sw').innerHTML=g.map(z=>{const q=z.c.map(v=>Math.round(v/z.n)),hex='#'+q.map(v=>v.toString(16).padStart(2,'0')).join(''),Y=.2126*lin(q[0])+.7152*lin(q[1])+.0722*lin(q[2]);return `<button data-h="${hex}" aria-label="Copy ${hex}" style="flex:${Math.max(z.n/px.length,.13)};background:${hex};color:${Y>.18?'#000':'#fff'}">${hex}</button>`}).join('');
}
function load(url){img.onload=()=>{const c=document.createElement('canvas'),s=72;c.width=c.height=s;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(img,0,0,s,s);const d=q.getImageData(0,0,s,s).data;px=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>200){const v=[d[i],d[i+1],d[i+2]];px.push({c:v,l:lab(...v)})}cluster();$('pmsg').textContent='Select a colour to copy its code.'};img.onerror=()=>$('pmsg').textContent='That file could not be opened. Try a JPEG or PNG.';img.src=url}
const pick=i=>{src=i;document.querySelectorAll('#src button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(i>=0)load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(P[i][1].replace(/<text.*?<\/text>/g,'').replace('<svg ','<svg width="600" height="840" ')))};
$('src').innerHTML=P.map((p,i)=>`<button data-i="${i}">${p[0]}</button>`).join('');
$('src').onclick=e=>{if(e.target.dataset.i)pick(+e.target.dataset.i)};
$('photo').onchange=e=>{const f=e.target.files[0];if(f){pick(-1);const r=new FileReader();r.onload=()=>load(r.result);r.readAsDataURL(f)}};
$('kn').oninput=e=>{k=+e.target.value;$('kv').textContent=k;cluster()};
$('sw').onclick=async e=>{const h=e.target.dataset.h;if(h)try{await navigator.clipboard.writeText(h);$('pmsg').textContent=`Copied ${h}`}catch{$('pmsg').textContent=`Colour code: ${h}`}};
pick(0);
}

// ---------- star patterns (Hankin's polygons-in-contact method) ----------
const COL=[['#0f3796','#cfe0ff','#ffffff'],['#ff5a3c','#ffe3d6','#10131c'],['#0e5c4d','#f3e6d3','#ffc928'],['#10131c','#f7a9c8','#ffffff']];
let G={grid:2,ang:64,col:0};
function star(x,y,n,r,rot,deg){
  const R=r/Math.cos(Math.PI/n),h=r*Math.tan(Math.PI/n),t=deg*Math.PI/180,vp=h*Math.sin(t)/Math.sin(t+Math.PI/2-Math.PI/n),out=[];
  for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n,b=a+Math.PI/n;out.push([x+r*Math.cos(a),y+r*Math.sin(a)],[x+(R-vp)*Math.cos(b),y+(R-vp)*Math.sin(b)])}
  return 'M'+out.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
}
function pattern(g=G){
  const Q=Math.PI,Z=480,d=[],[a,b,c]=COL[g.col];
  if(g.grid===0){const s=96;for(let y=0;y<=Z+s;y+=s)for(let x=0;x<=Z+s;x+=s)d.push(star(x,y,4,s/2,0,g.ang))}
  if(g.grid===1){const r=52,dy=r*Math.sqrt(3);for(let j=-1,y=0;y<=Z+dy;y+=dy,j++)for(let x=j%2?0:r;x<=Z+2*r;x+=2*r)d.push(star(x,y,6,r,0,g.ang))}
  if(g.grid===2){const D=120,e=D/(1+Math.SQRT2);for(let y=0;y<=Z+D;y+=D)for(let x=0;x<=Z+D;x+=D){d.push(star(x,y,8,D/2,0,g.ang));d.push(star(x+D/2,y+D/2,4,e/2,Q/4,g.ang))}}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Z} ${Z}"><path fill="${b}" d="M0 0h${Z}v${Z}H0z"/><path fill="${a}" stroke="${c}" stroke-width="5" stroke-linejoin="round" d="${d.join('')}"/></svg>`;
}
function tileDraw(){$('tile').innerHTML=pattern();$('ang').value=G.ang;$('angv').textContent=G.ang+'°';for(const [id,key] of [['grid','grid'],['col','col']])document.querySelectorAll(`#${id} button`).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===G[key]))}
$('grid').innerHTML=['Squares','Hexagons','Octagons'].map((s,i)=>`<button data-i="${i}">${s}</button>`).join('');
$('col').innerHTML=['Blue','Coral','Green','Night'].map((s,i)=>`<button data-i="${i}">${s}</button>`).join('');
$('grid').onclick=e=>{if(e.target.dataset.i){G.grid=+e.target.dataset.i;tileDraw()}};$('col').onclick=e=>{if(e.target.dataset.i){G.col=+e.target.dataset.i;tileDraw()}};
$('ang').oninput=e=>{G.ang=+e.target.value;tileDraw()};
$('svgcopy').onclick=async e=>{try{await navigator.clipboard.writeText(pattern());e.target.textContent='Copied'}catch{e.target.textContent='Copy was blocked'}setTimeout(()=>$('svgcopy').textContent='Copy as SVG',1600)};
tileDraw();
window.workState=()=>G;window.workBoot=g=>{if(g){G=g;tileDraw()}};

// ---------- shortest path ----------
{
const C=24,Rw=14,N=C*Rw,A=C*7+2,E=C*6+21,cv=$('maze'),cx=cv.getContext('2d');let wall=new Uint8Array(N),smart=true,set=1,down=false,res;
const near=i=>[i%C?i-1:-1,i%C<C-1?i+1:-1,i-C,i+C].filter(j=>j>=0&&j<N&&!wall[j]);
const far=i=>Math.abs(i%C-E%C)+Math.abs((i/C|0)-(E/C|0));
function search(guide){
  const g=new Float64Array(N).fill(1e9),from=new Int16Array(N).fill(-1),done=new Uint8Array(N),open=[A];g[A]=0;let seen=0;
  while(open.length){let b=0;for(let i=1;i<open.length;i++){const f=g[open[i]]+(guide?far(open[i]):0),q=g[open[b]]+(guide?far(open[b]):0);if(f<q||f===q&&guide&&far(open[i])<far(open[b]))b=i}
    const c=open.splice(b,1)[0];if(done[c])continue;done[c]=1;seen++;if(c===E)break;for(const j of near(c))if(g[c]+1<g[j]){g[j]=g[c]+1;from[j]=c;open.push(j)}}
  const path=[];if(done[E])for(let i=E;i!==-1;i=from[i])path.push(i);return {done,seen,path};
}
function solve(){const a=search(true),d=search(false);res=smart?a:d;
  $('msg').textContent=res.path.length?`The shortest route is ${a.path.length-1} steps. A* checked ${a.seen} squares to find it; Dijkstra checked ${d.seen}.`:'No way through. Remove a wall.';
  $('astar').setAttribute('aria-pressed',smart);$('dijk').setAttribute('aria-pressed',!smart);draw()}
function draw(){const s=cv.width/C;cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
  for(let i=0;i<N;i++){cx.fillStyle=wall[i]?INK:res.done[i]?'#a9c4ff':'#eef2fb';cx.fillRect(i%C*s+1,(i/C|0)*s+1,s-2,s-2)}
  cx.strokeStyle=RED;cx.lineWidth=s*.34;cx.lineCap=cx.lineJoin='round';cx.beginPath();res.path.forEach((i,k)=>cx[k?'lineTo':'moveTo']((i%C+.5)*s,((i/C|0)+.5)*s));cx.stroke();
  for(const [i,f] of [[A,BLUE],[E,RED]]){cx.fillStyle=f;cx.beginPath();cx.arc((i%C+.5)*s,((i/C|0)+.5)*s,s*.46,0,7);cx.fill()}}
const cell=e=>{const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*C),y=Math.floor((e.clientY-r.top)/r.height*Rw);return x<0||y<0||x>=C||y>=Rw?-1:y*C+x};
const put=e=>{const i=cell(e);if(i>=0&&i!==A&&i!==E&&wall[i]!==set){wall[i]=set;solve()}};
cv.onpointerdown=e=>{const i=cell(e);if(i<0)return;set=wall[i]?0:1;down=true;cv.setPointerCapture(e.pointerId);put(e)};cv.onpointermove=e=>down&&put(e);cv.onpointerup=cv.onpointercancel=()=>down=false;
const rooms=()=>{wall.fill(0);for(const [x,a,b] of [[6,0,9],[11,4,13],[16,0,8],[19,3,13]])for(let y=a;y<=b;y++)wall[y*C+x]=1;for(let x=7;x<10;x++)wall[9*C+x]=1};
$('rooms').onclick=()=>{rooms();solve()};$('open').onclick=()=>{wall.fill(0);solve()};
$('rand').onclick=()=>{let t=0;do{for(let i=0;i<N;i++)wall[i]=i!==A&&i!==E&&Math.random()<.3?1:0}while(!search(true).path.length&&++t<200);solve()};
$('astar').onclick=()=>{smart=true;solve()};$('dijk').onclick=()=>{smart=false;solve()};
rooms();solve();const rm=new ResizeObserver(()=>{const w=Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2));if(w){cv.width=w;cv.height=Math.round(w*Rw/C);draw()}});rm.observe(cv);
}

// ---------- two-direction ticket ----------
const TK={en:['Your ticket','Lahore','Karachi','Leaves','Coach','Seat','Business class','Show to staff'],ur:['آپ کا ٹکٹ','لاہور','کراچی','روانگی','کوچ','نشست','بزنس کلاس','عملے کو دکھائیں']};
function ticket(l){const t=TK[l],u=l==='ur';$('phone').innerHTML=`<div class="scr" ${u?'lang="ur" dir="rtl"':''}><strong style="font-size:24px">${t[0]}</strong><div class="trip"><span>${t[1]}</span><svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="4" d="M1 10h29M21 2l9 8-9 8"/></svg><span>${t[2]}</span></div><div class="facts"><span>${t[3]}<b dir="ltr" style="text-align:${u?'right':'left'}">08:30</b></span><span>${t[4]}<b>5</b></span><span>${t[5]}<b>14</b></span></div><div class="stub"><span>${t[6]}<br>${t[7]}</span><svg width="64" height="64" viewBox="0 0 8 8" aria-hidden="true"><path fill="${INK}" d="M0 0h3v3H0zM5 0h3v3H5zM0 5h3v3H0zM4 0h1v2H4zM3 3h2v1H3zM5 4h1v2H5zM7 4h1v1H7zM4 6h1v2H4zM6 6h2v1H6zM1 3h1v1H1zM6 3h1v1H6z"/><path fill="#fff" d="M1 1h1v1H1zM6 1h1v1H6zM1 6h1v1H1z"/></svg></div></div>`;$('ten').setAttribute('aria-pressed',!u);$('tur').setAttribute('aria-pressed',u)}
$('ten').onclick=()=>ticket('en');$('tur').onclick=()=>ticket('ur');ticket('ur');

// ---------- index covers ----------
const cov=(bg,b)=>`<svg viewBox="0 0 200 140" aria-hidden="true"><path fill="${bg}" d="M0 0h200v140H0z"/>${b}</svg>`;
const crop=(i,vb)=>P[i][1].replace('viewBox="0 0 300 420"',`viewBox="${vb}"`).replace(/role="img" aria-label="[^"]*"/,'aria-hidden="true"').replaceAll('g1','g9');
const man=(x,f)=>`<circle cx="${x}" cy="58" r="13" fill="${f}"/><path fill="${f}" d="M${x-20} 112V96a20 20 0 0 1 40 0v16z"/>`;
const IDX=[['Graphic design',[['naap-project','Naap identity',cov('#ffd3c9',`<use href="#naap" x="35" y="25" width="130" height="90" style="color:${INK};--tick:#fff;--dot:${RED}"/>`)],['lahore','Lahore posters',crop(0,'0 130 300 210')],['rung','Rung spices',cov('#f6cfd9',`<svg x="8" y="10" width="184" height="140" viewBox="100 30 470 340">${$('packs').innerHTML}</svg>`)]]],
['AI',[['letter','Network that writes',cov(BLUE,Array.from({length:98},(_,i)=>{const x=i%14,y=i/14|0,v=Math.max(0,1-Math.abs(Math.hypot(x-6.5,(y-3)*1.2)-3.4)/1.7);return `<circle cx="${9+x*14}" cy="${20+y*16.5}" r="${(1+v*7.4).toFixed(1)}" fill="#fff"/>`}).join(''))],['doodle','Doodle reader',cov('#ffc928',`<path fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round" d="M100 18l28 92-76-56 94-2-74 60z"/>`)],['palette','Palette finder',cov('#fff',['#3a0a24','#8c1f3f','#ff5a3c','#ff9a63','#ffe0b0'].map((c,i)=>`<path fill="${c}" d="M${i*40} 0h40v140h-40z"/>`).join(''))]]],
['Development',[['tailor','Measurement card',cov(RED,`<path fill="#fff" d="M82 22h36l22 10 34 66-20 9-24-42 6 66H64l6-66-24 42-20-9 34-66z"/><path stroke="${BLUE}" stroke-width="6" d="M68 70h64"/>`)],['tiles','Star pattern maker',`<svg viewBox="0 0 200 140" aria-hidden="true">${pattern({grid:2,ang:64,col:0}).replace('<svg ','<svg width="260" height="260" x="-30" y="-30" ')}</svg>`],['route','Route finder',cov(INK,`<path stroke="#46506b" stroke-width="16" d="M60 0v90M110 50v90M155 0v80"/><path fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round" d="M22 70v42h63V26h48v80h45V60"/><circle cx="22" cy="70" r="11" fill="#fff"/><circle cx="178" cy="60" r="11" fill="${RED}"/>`)]]],
['UX design',[['reader','Calmer reader',cov('#fff',`<path stroke="#c5cbd9" stroke-width="9" d="M30 26h140M30 46h110M30 112h130"/><path fill="#ffd3c9" d="M16 62h168v34H16z"/><path stroke="${INK}" stroke-width="9" d="M30 79h132"/>`)],['queue','End of the queue',cov(BLUE,man(34,'#fff')+man(78,'#a9c4ff')+man(122,'#a9c4ff')+man(166,RED))],['ticket','Two-way ticket',cov(SKY,`<path fill="#fff" d="M30 30h140v80H30z"/><path fill="${BLUE}" d="M30 30h140v30H30z"/><path stroke="${INK}" stroke-width="3" stroke-dasharray="6 5" d="M122 60v50"/><path fill="none" stroke="${RED}" stroke-width="7" d="M48 78h56M94 68l11 10-11 10M106 97H50M60 90l-10 7 10 8"/>`)]]]];
$('index').innerHTML=IDX.map(([c,l])=>`<div><h3>${c}</h3><div>${l.map(([id,t,s])=>`<a href="#${id}">${s}${t}</a>`).join('')}</div></div>`).join('');
}
