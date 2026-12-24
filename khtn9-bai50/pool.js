// Hồ gene, hộp bi: vẽ trực tiếp lên slide (toạ độ 1920x1080)
const Pool=(()=>{
const cv=document.getElementById('pool'),g=cv.getContext('2d'),calm=Anim.calm,C={B:'#4fd6c8',R:'#ff7465',Y:'#f8cf5a'};
let mode=null,page=0,step=0,ts=0,lt=0,L=null,Q=null,balls=null,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,now=()=>performance.now()/1000,ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const vi=x=>x.toFixed(2).replace('.',',');
function herd(f,bb,br,rr){const l=[];[['B','B',bb],['B','R',br],['R','R',rr]].forEach(([a,b,n])=>{for(let i=0;i<n;i++)l.push(one(f,a,b))});return l}
function one(f,a,b){const k=rnd()*6.28,v=14+rnd()*22;return{x:f.x+18+rnd()*(f.w-36),y:f.y+18+rnd()*(f.h-36),vx:Math.cos(k)*v,vy:Math.sin(k)*v,a,b,s:1,to:1,rot:rnd()*6.28,fl:0}}
const P={l:{x:159,y:534,w:738,h:264},r:{x:1018,y:534,w:766,h:264}};
const inner=p=>({x:p.x+16,y:p.y+16,w:p.w*.6,h:p.h-32});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function plan(){ // kịch bản biến đổi của khung bên phải
 const f=inner(P.r),q=Q.list,ev=[];
 if(page===32){const al=[];q.forEach(o=>{if(o.a==='B')al.push([o,'a']);if(o.b==='B')al.push([o,'b'])});shuffle(al).slice(0,17).forEach(([o,k],i)=>ev.push([1.2+i*.22,()=>{o[k]='Y';o.fl=1}]))}
 if(page===33)for(let i=0;i<26;i++)ev.push([.4+i*.11,()=>{const o=one(f,'R','R');o.x=f.x+f.w-8;o.vx=-60-rnd()*130;o.vy=(rnd()-.5)*50;o.fl=.6;q.push(o)}]);
 if(page===34){const rr=shuffle(q.filter(o=>o.a+o.b==='RR')).slice(0,10),br=shuffle(q.filter(o=>o.a+o.b==='BR')).slice(0,6);[...rr,...br].forEach((o,i)=>ev.push([.8+i*.2,()=>{o.to=0}]));for(let i=0;i<6;i++)ev.push([4+i*.3,()=>{const o=one(f,'B','B');o.s=0;o.fl=1;q.push(o)}])}
 if(page===35){const kp=new Set([...q.filter(o=>o.a+o.b==='BB').slice(0,1),...q.filter(o=>o.a+o.b==='BR').slice(0,2),...q.filter(o=>o.a+o.b==='RR').slice(0,7)]);Q.sweep=.6;q.forEach(o=>{if(!kp.has(o))ev.push([.6+1.6*(o.x-f.x)/f.w,()=>{o.to=0}])})}
 if(page===36)shuffle(q.filter(o=>o.a+o.b==='BR')).forEach((o,i)=>ev.push([3.5+i*.2,()=>{o.a=o.b=i%2?'R':'B';o.fl=1}]));
 return ev}
function set(p,s){const same=p===page;page=p;ts=now();const m=p>=32&&p<=36?'gene':p===30?'field':p===25&&(s===2||s===3)?'bi':null;
 if(m!==mode||!same){seed=7+p;if(m==='gene'){L={list:herd(inner(P.l),20,20,20)};Q={list:herd(inner(P.r),20,20,20),ev:[]}}if(m==='field')L={list:herd({x:855,y:276,w:570,h:276},20,20,20)};if(m==='bi')balls=shuffle([...Array(100)].map((_,i)=>({c:i<50?0:1,k:0})))}
 if(m==='bi'&&s===3){let n=0;balls.forEach(b=>{if(!b.c&&n<20){b.at=1+n*.12;n++}})}
 mode=m;if(m==='gene'&&s===1)Q.ev=plan();step=s;if(!m)cv.width=cv.width}
function move(l,f,dt){for(const o of l){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=Math.abs(o.vx)>40?.985:1;if(o.x<f.x+11){o.x=f.x+11;o.vx=Math.abs(o.vx)}if(o.x>f.x+f.w-11){o.x=f.x+f.w-11;o.vx=-Math.abs(o.vx)}if(o.y<f.y+11){o.y=f.y+11;o.vy=Math.abs(o.vy)}if(o.y>f.y+f.h-11){o.y=f.y+f.h-11;o.vy=-Math.abs(o.vy)}o.s+=(o.to-o.s)*Math.min(1,dt*3);o.fl=Math.max(0,o.fl-dt*.8);o.rot+=dt*.4}}
function dots(l,r=10){for(const o of l){if(o.s<.03)continue;const q=r*o.s;g.save();g.translate(o.x,o.y);g.rotate(o.rot);g.lineWidth=2;g.fillStyle=C[o.a];g.beginPath();g.arc(0,0,q,1.57,4.71);g.fill();g.fillStyle=C[o.b];g.beginPath();g.arc(0,0,q,-1.57,1.57);g.fill();g.strokeStyle='#eafffb99';g.beginPath();g.arc(0,0,q,0,6.3);g.stroke();if(o.fl>0){g.strokeStyle=`rgba(255,255,255,${o.fl})`;g.lineWidth=3;g.beginPath();g.arc(0,0,q+16*(1-o.fl)+3,0,6.3);g.stroke()}g.restore()}}
function box(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function panel(p,l){const f=inner(p);box(p.x,p.y,p.w,p.h,12,'#0b1d27');const gr=g.createLinearGradient(f.x,f.y,f.x+f.w,f.y+f.h);gr.addColorStop(0,'#12313b');gr.addColorStop(1,'#1c4a50');box(f.x,f.y,f.w,f.h,10,gr);
 g.save();g.beginPath();g.rect(f.x,f.y,f.w,f.h);g.clip();dots(l);
 if(l===Q?.list&&page===35&&step===1){const k=(now()-ts-.6)/1.6;if(k>-.1&&k<1.2){const x=f.x+k*f.w,w=g.createLinearGradient(x-90,0,x+40,0);w.addColorStop(0,'#ffb35a00');w.addColorStop(.8,'#ffb35acc');w.addColorStop(1,'#fff3');g.fillStyle=w;g.fillRect(x-90,f.y,130,f.h)}}g.restore();
 const v=l.filter(o=>o.to>0),n=v.length*2,fr={B:0,R:0,Y:0},ge={BB:0,BR:0,RR:0};v.forEach(o=>{fr[o.a]++;fr[o.b]++;ge[[o.a,o.b].sort().join('')]=(ge[[o.a,o.b].sort().join('')]||0)+1});
 const X=f.x+f.w+22,W=p.x+p.w-X-20;g.textBaseline='middle';g.textAlign='left';const F=(z,b=600)=>g.font=`${b} ${z}px "Public Sans",system-ui,sans-serif`;
 const row=(y,k,val,c)=>{F(25,700);g.fillStyle='#fff';g.fillText(k,X,y);g.textAlign='right';g.fillText(vi(val),X+W,y);g.textAlign='left';box(X,y+18,W,9,4,'#ffffff26');if(val>0)box(X,y+18,Math.max(9,W*val),9,4,c)};
 if(page===36){F(21);g.fillStyle='#bfe3df';g.fillText(`allele B ${vi(fr.B/n)} · R ${vi(fr.R/n)}`,X,p.y+34);row(p.y+84,'BB',ge.BB/v.length,C.B);row(p.y+146,'BR',ge.BR/v.length,'#c9a5a0');row(p.y+208,'RR',ge.RR/v.length,C.R)}
 else{F(21);g.fillStyle='#bfe3df';g.fillText('Tần số allele',X,p.y+34);row(p.y+84,'B',fr.B/n,C.B);row(p.y+146,'R',fr.R/n,C.R);if(page===32)row(p.y+208,'Y',fr.Y/n,C.Y);else{F(21);g.fillStyle='#bfe3df';g.fillText(`${v.length} cá thể`,X,p.y+214)}}}
function bi(t){g.shadowColor='#3b343355';g.shadowBlur=22;box(140,420,930,480,14,'#fff');g.shadowBlur=0;let x=0;balls.forEach((b,i)=>{const cx=196+(i%20)*43,cy=480+Math.floor(i/20)*48;let k=0;if(b.at&&step===3)k=calm?1:ez((t-ts-b.at)/.5);const red=b.c||k>.5;if(!red)x++;const w=Math.abs(Math.cos(k*3.1416));g.save();g.translate(cx,cy+(calm?0:Math.sin(t*2+i)*1.6));g.scale(Math.max(.08,b.at&&step===3?w:1),1);const gr=g.createRadialGradient(-5,-6,2,0,0,18);gr.addColorStop(0,red?'#ffb3a3':'#a9d8ff');gr.addColorStop(1,red?'#c8402f':'#2467a8');g.fillStyle=gr;g.beginPath();g.arc(0,0,17,0,6.3);g.fill();g.restore()});
 g.fillStyle='#3b3433';g.textAlign='left';g.textBaseline='middle';g.font='700 38px "Public Sans",system-ui,sans-serif';g.fillText(`Tỉ lệ bi xanh: ${vi(x/100)}`,180,770);box(180,812,850,24,12,'#e0c0b8');box(180,812,850*x/100,24,12,'#2467a8')}
function draw(){requestAnimationFrame(draw);if(!mode||document.hidden)return;const t=now(),dt=Math.min(.05,t-lt);lt=t;const w=Math.min(1920,Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2)));if(!w)return;const h=Math.round(w*9/16);if(cv.width!==w){cv.width=w;cv.height=h}
 g.setTransform(w/1920,0,0,h/1080,0,0);g.clearRect(0,0,1920,1080);const m=calm?0:dt;
 if(mode==='gene'){const f=inner(P.r);Q.ev=Q.ev.filter(([k,go])=>{if(t-ts>=k||calm){go();return false}return true});move(L.list,inner(P.l),m);move(Q.list,f,m);if(calm)Q.list.forEach(o=>o.s=o.to);panel(P.l,L.list);panel(P.r,Q.list)}
 if(mode==='field'){const f={x:855,y:276,w:570,h:276};move(L.list,f,m);box(f.x-3,f.y-3,f.w+6,f.h+6,8,'#17404a');dots(L.list,8)}
 if(mode==='bi')bi(t)}
requestAnimationFrame(draw);return{set}})();
