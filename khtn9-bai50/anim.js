// ---------- Hình động: bẻ cong nhẹ từng vùng của slide bằng WebGL ----------
const Anim=(()=>{
const N=22,cv=document.getElementById('gl'),still=document.getElementById('still');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// mỗi điểm: tâm x,y | bán kính x,y | biên độ x,y | nhịp (rad/s) | pha | sóng kx,ky (đơn vị px của slide 1920x1080)
const leaf=(m,a)=>[[310,190,230,120],[820,190,240,130],[1230,190,210,110],[1750,190,230,110]].map(([x,y,r,q],i)=>[...m(x,y),r*m.k,q*m.k,a,a*.35,1.3+i*.13,i*1.4,.004,0]);
const map=(X,Y,k)=>Object.assign((x,y)=>[X+x*k,Y+y*k],{k,X,Y});
const m6=map(427,585,.501),m7=map(113,401,.6175),m8=map(282,421,.678);
const NODES={
1:[[250,604,60,80,10,2,1.3,0],[380,636,60,80,-9,2,1.1,1],[300,716,45,60,6,2,1.6,2],[690,612,60,80,9,2,1.2,3],[800,604,60,80,-10,2,1.4,1.5],[1100,624,60,80,8,3,1.25,.6],[1200,620,60,80,-8,3,1.05,2.4],[1490,270,330,330,12,9,.8,0],[1380,570,110,110,8,10,1.5,1],[1760,910,170,150,9,9,1.2,0,.02,.02]],
2:[[1791,890,95,110,7,4,3,0],[225,960,170,50,3,9,1.6,0,.03,0]],
3:[[1620,190,260,250,14,10,1,0],[760,985,330,70,0,14,1.5,0,.012,0],[1480,960,300,90,0,12,1.3,2,.012,0],[220,465,120,110,8,6,1.7,0]],
4:[[1200,455,48,42,5,6,4.2,0,.05,.03],[1230,503,34,26,9,4,3,1],[1375,420,75,60,5,4,1.3,0],[1572,472,62,36,5,5,3.6,0,.07,.04],[1700,470,70,80,5,4,1.1,1],[1262,690,46,56,5,6,3.8,0,.04,.07],[1330,735,40,60,4,1,1.2,2],[1575,642,62,34,5,4,2.4,0,.03,0],[200,340,60,60,6,5,1.4,0],[1090,360,200,60,0,8,1.2,0,.01,0]],
6:[[555,783,50,60,7,2,1.3,0],[790,748,50,60,7,2,1.1,1],[1008,723,50,60,8,2,1.4,2],[1269,695,50,60,8,2,1.2,3],...leaf(m6,6),[1560,345,220,80,0,9,1.4,0,.02,0],[330,520,90,130,8,0,1.3,0,0,.02]],
7:[...leaf(m7,7),[1511,400,190,210,5,6,1.1,0],[1290,260,60,90,3,4,1.2,0]],
8:[...leaf(m8,8),[190,130,70,60,6,5,1.4,0]]};
NODES[5]=NODES[3];NODES[9]=NODES[8];
const kinh=[190,130,70,60,6,5,1.4,0],kinh2=[276,270,70,60,6,5,1.4,0],kinh3=[165,125,60,55,6,5,1.4,0];
for(const p of[10,11,12,13,14])NODES[p]=[...leaf(m8,8),kinh];
NODES[12]=[...leaf(m8,8),[390,480,170,130,8,8,1.1,0,.02,.02],[1790,690,90,90,7,7,.9,0]];
// đàn hươu của Darwin: con thấp ở giữa cây đầu tiên cố với lên
const dw=(X,Y)=>[[X+540,Y+588,55,75,8,3,1.2,0],[X+657,Y+597,50,70,-8,3,1.05,1],[X+585,Y+663,38,48,3,13,3.2,0],[X+882,Y+579,55,75,8,3,1.3,2],[X+1026,Y+597,55,75,-8,3,1.1,.7],[X+1260,Y+588,55,75,8,3,1.25,1.6],[X+1377,Y+588,55,75,-8,3,1,2.6],[X+600,Y+534,170,55,6,2,1.3,0,.006,0],[X+984,Y+534,170,55,6,2,1.45,1.4,.006,0],[X+1323,Y+534,170,55,6,2,1.2,2.6,.006,0]];
for(const p of[17,18,19,20,22,23])NODES[p]=[...dw(0,0),kinh];NODES[21]=[...dw(0,0),[390,480,170,130,8,8,1.1,0,.02,.02],[1790,690,90,90,7,7,.9,0]];
const day=[[1536,306,230,80,0,9,1.4,0,.02,0],[291,651,90,130,8,0,1.3,0,0,.02]];
NODES[15]=[[561,657,55,65,8,2,1.2,0],[666,669,50,65,-8,2,1.05,1],[600,732,36,45,3,9,3,0],[906,669,55,65,8,2,1.3,2],[1011,660,55,65,-8,2,1.1,.7],[1221,657,55,65,8,2,1.25,1.6],[1326,657,55,65,-8,2,1,2.6],...day];
NODES[16]=[[288,525,50,70,7,3,1.2,0],[423,540,50,70,-7,3,1,1],[342,606,36,45,3,11,3.1,0],[657,525,50,70,7,3,1.3,2],[777,540,50,70,-7,3,1.1,.7],[1017,531,50,70,7,3,1.25,1.6],[1128,531,50,70,-7,3,1,2.6],[351,486,160,50,5,2,1.3,0,.006,0],[717,486,160,50,5,2,1.4,1,.006,0],[1053,486,160,50,5,2,1.2,2,.006,0],[1533,390,190,210,5,6,1,0],[1610,600,100,90,7,3,1.5,0,0,.02],[1330,230,50,90,3,4,1.2,0]];
NODES[24]=day;
const buom=(l,r=27)=>l.map(([x,y],i)=>[x,y,r,r,5,6,5+i%3*.9,i*1.7]),chim=l=>l.map(([x,y],i)=>[x,y,42,36,6,4,1.9+i*.2,i*2]);
NODES[25]=[...buom([[1314,168],[1380,219],[1269,255],[1185,213],[1485,468],[1590,498],[1335,453],[1710,777],[1515,753],[1581,813]],30),...chim([[1341,297],[1545,567],[1719,828]])];
NODES[26]=[[1506,504,175,65,3,4,3.2,0,.09,.07],[1416,450,40,30,7,7,2.4,0]];
NODES[27]=NODES[28]=[[190,335,70,60,6,5,1.4,0]];
NODES[37]=NODES[38]=[kinh2,[1311,657,85,80,8,3,1.3,0,0,.01],[1476,633,85,80,8,3,1.1,1.5,0,.01],[657,489,60,35,12,3,1.8,0],[657,702,50,30,-12,3,1.8,0],[561,597,75,75,4,4,2,0,.06,.05],[741,597,75,75,4,4,2,2,.06,.05]];
NODES[102]=[kinh2];NODES[101]=[kinh];for(const p of[40,41,42,43])NODES[p]=[kinh2];
NODES[45]=[[393,453,70,130,9,3,1.2,0,0,.006],[130,770,120,120,5,5,1,0,.02,.02]];
NODES[46]=NODES[49]=NODES[56]=NODES[3];
NODES[50]=NODES[51]=[kinh3,[1173,745,55,90,11,0,1.5,0,0,.02],[1293,690,50,80,10,0,1.4,1,0,.02],[1407,640,55,70,9,0,1.3,2,0,.02],[1360,540,60,40,5,4,1.2,0],[1450,530,60,40,5,4,1.1,1],[1520,515,50,40,5,4,1.3,2],[1200,612,190,22,0,5,2,0,.06,0]];
NODES[52]=NODES[53]=NODES[54]=NODES[55]=[...buom([[636,720],[591,795],[699,774],[438,717],[513,747],[435,789],[507,843],[1113,735],[1023,789],[885,723],[930,795],[882,864],[1455,726],[1545,741],[1500,786],[1311,735],[1371,780],[1311,840]],24),...chim([[624,849],[1053,849],[1485,849]]),kinh3];
// màn che: hiện dần từng phần của slide (x0,y0,x1,y1,độ che)
const cay=y=>[[870,425,1665,y,1]];
const VEIL={'18-1':[[800,450,1150,910,.93],[1150,450,1510,910,.93]],'18-2':[[800,450,1150,910,.93],[1150,450,1510,910,.93]],'18-3':[[800,450,1150,910,0],[1150,450,1510,910,.93]],'18-4':[[800,450,1150,910,0],[1150,450,1510,910,.93]],
'40-0':cay(815),'41-1':cay(607),'41-2':cay(563),'41-3':cay(425),
'52-1':[[745,682,1174,918,.94],[1174,682,1610,918,.94]],'52-2':[[745,682,1174,918,0],[1174,682,1610,918,.94]]};
let che=[];
// máy quay: trang-bước -> tâm x,y, độ phóng
const CAM={'1-1':[720,700,1.3],'4-1':[1291,482,2],'4-2':[1262,690,2],'4-3':[1600,672,2],'7-2':[1511,470,1.55],'16-1':[1520,400,1.4],'26-1':[1506,480,2],'50-1':[1240,740,1.7],'50-2':[1430,600,1.7],'4-4':[1440,575,1.5]};
const GM={7:[113,401,.617,.6184],8:[282,421,.6775,.6792],9:[282,421,.6775,.6792]};for(const p of[10,11,12,13,14])GM[p]=GM[8];
const src=p=>p===7||p===8||p>9&&p<15?`t${p}.jpg`:p===9?'t8.jpg':`s${p}.jpg`;
let gl,U={},tx={},page=1,step=0,prev=1,tp=0,ts=0,cam=[960,540,1],full=false,lt=0,ready={};
const now=()=>performance.now()/1000,ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,H;uniform float mixv,T,amp,lid,hasG,glow;uniform vec3 cam;uniform vec4 na[${N}],nb[${N}];uniform vec2 nc[${N}];uniform vec4 gm;uniform vec4 gs[4];uniform vec4 va[3];uniform float vo[3];
vec4 beast(vec2 q,int k,vec4 st,vec4 box,vec2 b){ // st: độ dài cổ, độ hiện, pha, gật đầu
 vec2 r=q-b;float up=max(0.,-r.y);float h=up/260.;
 r.x-=sin(T*1.15+st.z)*7.*h*h*amp;r.y-=st.w*h*h*10.;
 float s=mix(1.,st.x,smoothstep(0.,70.,up));if(r.y<0.)r/=s;
 vec2 p=b+r;float tail=exp(-dot((p-vec2(box.x+12.,622.))/vec2(16.,46.),(p-vec2(box.x+12.,622.))/vec2(16.,46.)));
 p.x-=tail*sin(T*2.6+st.z)*7.*amp;
 if(p.x<box.x||p.x>box.y||p.y<box.z||p.y>714.)return vec4(0.);
 return texture2D(H,p/vec2(2000.,716.))*st.y;}
vec4 over(vec4 a,vec4 b){return b+a*(1.-b.a);}
void main(){vec2 p=cam.xy+(v*vec2(1920.,1080.)-vec2(960.,540.))/cam.z;vec2 d=vec2(0.);
 for(int i=0;i<${N};i++){vec2 e=(p-na[i].xy)/na[i].zw;float w=exp(-dot(e,e));d+=w*nb[i].xy*sin(T*nb[i].z+nb[i].w+dot(p,nc[i]));}
 vec2 q=p-d*amp;vec4 c=texture2D(A,q/vec2(1920.,1080.));
 if(lid>0.){for(int i=0;i<2;i++){vec2 e=q-(i==0?vec2(1507.,455.):vec2(1600.,455.));float l=dot(e/vec2(34.,17.),e/vec2(34.,17.));if(l<1.)c=vec4(1.,.79,.62,1.);if(l<1.&&abs(e.y-6.+e.x*e.x*.006)<2.6&&abs(e.x)<27.)c=vec4(.12,.09,.08,1.);}}
 if(glow>0.){vec2 e=(p-vec2(1791.,880.))/120.;c.rgb+=vec3(1.,.78,.25)*exp(-dot(e,e))*glow;}
 if(hasG>0.){vec2 g=(p-gm.xy)/gm.zw;
  c=over(c,beast(g,0,gs[0],vec4(60.,276.,372.,0.),vec2(180.,505.)));
  c=over(c,beast(g,1,gs[1],vec4(498.,752.,305.,0.),vec2(620.,495.)));
  c=over(c,beast(g,2,gs[2],vec4(922.,1202.,256.,0.),vec2(1040.,495.)));
  c=over(c,beast(g,3,gs[3],vec4(1422.,1724.,198.,0.),vec2(1545.,485.)));}
 for(int i=0;i<3;i++)if(vo[i]>0.&&p.x>va[i].x&&p.x<va[i].z&&p.y>va[i].y&&p.y<va[i].w)c.rgb=mix(c.rgb,vec3(.918,.902,.859),vo[i]);
 gl_FragColor=vec4(mix(texture2D(B,(vec2(960.,540.)+(v*vec2(1920.,1080.)-vec2(960.,540.)))/vec2(1920.,1080.)).rgb,c.rgb,mixv),1.);}`;
function tex(name){if(tx[name])return tx[name];const t=tx[name]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(name==='huou.png'?[0,0,0,0]:[234,230,219,255]));
 for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const m=new Image();m.onload=()=>{if(tx[name]!==t)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);ready[name]=1};m.src=name;return t}
function init(){gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return false;
 const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return false}gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const k of['A','B','H','mixv','T','amp','lid','hasG','glow','cam','na','nb','nc','gm','gs','va','vo'])U[k]=gl.getUniformLocation(pr,k);
 gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1i(U.H,2);
 tex(src(1));tex('huou.png');return true}
function giraffes(t){const s=t-ts,g=[];
 for(let k=0;k<4;k++){let len=1,al=1,nod=Math.max(0,Math.sin(t*2.1+k*1.7))**3*(calm?0:.7);
  if(page===9&&!full){const on=step>k;al=on?1:.16;
   if(step===k+1){al=.16+.84*ez(s/.6);if(k===0)len=1+.13*Math.max(0,Math.sin(s*2.6))*(calm?0:1);
    else len=calm?1:[1,.62,.7,.72][k]+(1-[1,.62,.7,.72][k])*ez((s-.4)/2.4)}}
  g.push(len,al,k*1.3,nod)}return g}
function draw(){requestAnimationFrame(draw);if(document.hidden)return;const t=now(),w=Math.min(1920,Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2)));
 if(!w)return;const h=Math.round(w*9/16);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
 const c=CAM[page+'-'+step]||[960,540,1],z=c[2],tx_=[Math.min(1920-960/z,Math.max(960/z,c[0])),Math.min(1080-540/z,Math.max(540/z,c[1])),z],k=calm?1:1-Math.exp(-Math.min(.1,t-lt)*3.4),dt=t-lt;lt=t;
 for(let i=0;i<3;i++)cam[i]+=(tx_[i]-cam[i])*k;
 const n=NODES[page]||[],a=new Float32Array(N*4),b=new Float32Array(N*4),q=new Float32Array(N*2);
 for(let i=0;i<N;i++){const e=n[i];a[i*4+2]=a[i*4+3]=1;if(!e){a[i*4]=-9999;continue}a.set(e.slice(0,4),i*4);b.set(e.slice(4,8),i*4);q[i*2]=e[8]||0;q[i*2+1]=e[9]||0}
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex(src(prev)));gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex('huou.png'));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex(src(page)));
 gl.uniform4fv(U.na,a);gl.uniform4fv(U.nb,b);gl.uniform2fv(U.nc,q);gl.uniform1f(U.T,t%6283);gl.uniform1f(U.amp,calm?0:ez((t-tp)/1.2));
 gl.uniform1f(U.mixv,src(prev)===src(page)?1:ez((t-tp)/.5));gl.uniform3fv(U.cam,cam);
 gl.uniform1f(U.lid,page===7&&!calm&&(t%3.7<.15||(t%11>6&&t%11<6.13))?1:0);gl.uniform1f(U.glow,page===2&&!calm?.16+.16*Math.sin(t*3):0);
 const m=GM[page];gl.uniform1f(U.hasG,m?1:0);if(m){gl.uniform4fv(U.gm,m);gl.uniform4fv(U.gs,giraffes(t))}
  const vt=VEIL[page+'-'+step]||[],va=new Float32Array(12),vo=new Float32Array(3);
 for(let i=0;i<3;i++){const g=vt[i];if(!g&&!che[i])continue;const e=che[i]||(che[i]=g.slice()),w=calm?1:1-Math.exp(-Math.min(.1,dt)*2.2);if(g)for(let j=0;j<5;j++)e[j]+=(g[j]-e[j])*w;else e[4]+=(0-e[4])*w;va.set(e.slice(0,4),i*4);vo[i]=e[4]<.01?0:e[4]}
 gl.uniform4fv(U.va,va);gl.uniform1fv(U.vo,vo);
 gl.drawArrays(gl.TRIANGLES,0,3)}
const ok=(()=>{try{return init()}catch(e){return false}})();if(ok)requestAnimationFrame(draw);else cv.hidden=true;
return{ok,calm,set(p,s,next=[]){
  if(p!==page){if(!(page===40&&p===41))che=[];prev=page;page=p;tp=now();cam=[960,540,1]}
  step=s;ts=now();still.src=`s${p===9?8:p}.jpg`;if(!ok)return;
  // chỉ giữ ảnh của các trang gần kề để nhẹ bộ nhớ điện thoại
  const keep=new Set([src(page),src(prev),'huou.png',...next.map(src)]);
  for(const k in tx)if(!keep.has(k)){gl.deleteTexture(tx[k]);delete tx[k]}
  keep.forEach(k=>tex(k))}}
})();
