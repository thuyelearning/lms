{
const $=i=>document.getElementById(i),ov=$('ov'),seek=$('seek'),au=new Audio();au.preload='auto';
// ---------- Nội dung các hoạt động ----------
const ACT={
1:{kind:'vote',cap:'Em chọn một dự đoán ngay trên slide. Câu này không chấm điểm.'},
2:{kind:'dnd',hint:'Kéo thẻ vào ô theo đúng thứ tự',cap:'Kéo từng thẻ lên ô 1, 2, 3, 4. Em cũng có thể bấm vào thẻ để đưa lên ô trống tiếp theo.',
 cards:['Cổ ngắn, không ăn được lá trên cao','Vươn cổ lên cao','Biến đổi cổ vươn dài được di truyền','Hình thành loài hươu cổ cao'],mix:[2,0,3,1],zones:[['1',[0]],['2',[1]],['3',[2]],['4',[3]]],
 no:'Con hươu phải gặp khó khăn gì thì mới vươn cổ?'},
3:{kind:'pick',hint:'Câu sau đúng hay sai?',say:'“Bố tập thể hình có cơ bắp to thì con sinh ra cũng có sẵn cơ bắp to.”',opts:['Đúng','Sai'],ok:1,yes:'Chính xác! Cơ bắp do tập luyện mà có không truyền cho con',no:'Cơ bắp do tập luyện mà có. Người con không tập thì sao?'},
4:{kind:'dnd',zone:1,hint:'Câu nào của Lamarck, câu nào của Darwin?',cap:'Kéo mỗi câu vào đúng nhà khoa học. Bấm vào thẻ cũng được, bấm lần nữa để chuyển sang ô bên kia.',
 cards:['Mọi biến đổi trên cơ thể đều di truyền được','Các cá thể trong đàn vốn đã khác nhau từ khi sinh ra','Không có loài nào bị đào thải','Cá thể mang biến dị có lợi sống sót và sinh sản nhiều hơn'],mix:[1,0,3,2],zones:[['Lamarck',[0,2]],['Darwin',[1,3]]],
 no:'Mẹo nhỏ: Lamarck nói sinh vật tự thay đổi, Darwin nói môi trường chọn lọc',yes:'Chính xác! Em đã phân biệt được hai quan điểm'},
5:{kind:'pick',hint:'Nguồn biến dị nào là nguyên liệu chính cho tiến hoá?',opts:['Di – nhập gene','Đột biến và biến dị tổ hợp','Yếu tố ngẫu nhiên như thiên tai, cháy rừng'],ok:1,yes:'Chính xác! Cùng nghe lí do nhé',no:'Em tìm nguồn biến dị luôn phát sinh ngay bên trong quần thể nhé'},
6:{kind:'pick',hint:'Nhân tố nào không làm thay đổi tần số allele?',opts:['Đột biến','Di – nhập gene','Chọn lọc tự nhiên','Yếu tố ngẫu nhiên','Giao phối không ngẫu nhiên'],ok:4,yes:'Chính xác! Nó chỉ làm thay đổi tần số kiểu gene',no:'Ở nhân tố nào, allele B và R trước và sau đều bằng 0,5?'},
7:{kind:'dnd',hint:'Mỗi hình là nhân tố nào?',cap:'Kéo tên nhân tố vào ô dưới mỗi hình. Có ba thẻ không dùng đến.',
 cards:['Di – nhập gene','Giao phối không ngẫu nhiên','Đột biến','Chọn lọc tự nhiên','Yếu tố ngẫu nhiên'],mix:[2,1,3,0,4],zones:[['?',[0]],['?',[1]]],
 no:'Hình trái có hai quần thể trao đổi allele. Hình phải là hoa tự thụ phấn',yes:'Chính xác! Cùng nghe giải thích nhé'},
8:{kind:'pick',hint:'Câu sau đúng hay sai?',say:'“Hình dạng lá thay đổi theo môi trường nước như vậy được di truyền cho thế hệ sau.”',opts:['Đúng','Sai'],ok:1,yes:'Chính xác! Biến đổi này không di truyền',no:'Lá đổi hình dạng chỉ vì cây phản ứng với môi trường sống'},
9:{kind:'dnd',zone:1,hint:'Mỗi lời giải thích thuộc học thuyết nào?',cap:'Kéo mỗi lời giải thích lên đúng học thuyết.',
 cards:['Bướm trắng tự đổi sang màu đen cho hợp với thân cây','Đàn có sẵn bướm đen. Chim khó thấy chúng nên chúng sống sót nhiều hơn','Đột biến tạo ra allele thân đen, chọn lọc làm tần số allele này tăng'],mix:[2,0,1],zones:[['Lamarck',[0]],['Darwin',[1]],['Tổng hợp hiện đại',[2]]],
 no:'Em tìm từ khoá: “tự đổi”, “có sẵn” hay “allele”?',yes:'Chính xác! Cùng nghe từng cách giải thích nhé'},
12:{kind:'pick',cls:'r3',hint:'Theo Lamarck, vì sao hươu có cổ dài?',opts:['Con cổ ngắn bị đào thải hết','Cổ phải vươn thường xuyên nên dài ra','Đột biến tạo ra con cổ dài'],ok:1,yes:'Chính xác! Đó là cách Lamarck giải thích',no:'Em nhớ lại: theo Lamarck, con hươu đã làm gì để ăn được lá trên cao?'},
13:{kind:'dnd',cls:'q2',hint:'Sắp xếp câu chuyện của Darwin',cap:'Kéo từng thẻ lên ô 1, 2, 3, 4, hoặc bấm vào thẻ để đưa lên ô trống tiếp theo.',
 cards:['Đàn có sẵn con cổ ngắn, cổ dài','Lá thấp hết, con cổ ngắn chết đói','Con cổ dài sống sót, sinh sản','Hình thành loài hươu cổ dài'],mix:[3,1,0,2],zones:[['1',[0]],['2',[1]],['3',[2]],['4',[3]]],
 no:'Với Darwin, sự khác nhau trong đàn có trước, hay lá cây hết trước?'},
14:{kind:'pick',cls:'r3',hint:'Darwin khác Lamarck ở điểm nào?',opts:['Con vật tự biến đổi theo ý muốn','Mọi biến đổi trên cơ thể đều di truyền','Biến dị có sẵn, môi trường chọn lọc'],ok:2,yes:'Chính xác! Môi trường chọn lọc biến dị có sẵn',no:'Hai trong ba ý này là của Lamarck. Em loại chúng ra nhé'},
15:{kind:'pick',cls:'r3',hint:'Darwin chưa giải thích được điều gì?',opts:['Biến dị phát sinh do đâu','Vì sao con cổ dài sống sót','Vì sao con cổ ngắn bị đào thải'],ok:0,yes:'Chính xác! Thời đó người ta chưa biết đến gene',no:'Chọn lọc tự nhiên đã giải thích con nào sống, con nào chết. Vậy còn thiếu điều gì?'},
16:{kind:'tap',cls:'',hint:'Chạm vào con hươu cổ ngắn trong đàn ban đầu',yes:'Đúng rồi! Trong đàn vốn đã có con cổ ngắn, con cổ dài',no:'Đàn ban đầu là nhóm bên trái. Em tìm con thấp nhất nhé',cap:'Chạm thẳng vào hình trên slide.',
 // con hươu: trái, trên, rộng, cao (% slide), lời phản hồi ; con đầu tiên là đáp án
 spots:[[16.6,54,5,22,'Con hươu cổ ngắn, nhóm trái'],[9.8,46,6.4,30,'Con hươu cổ dài thứ nhất, nhóm trái','Con này cổ dài. Em tìm con thấp hơn nhé'],[21.4,46,4.8,30,'Con hươu cổ dài thứ hai, nhóm trái','Con này cổ dài. Em tìm con thấp hơn nhé'],[30.2,47,5.4,29,'Con hươu cổ dài, nhóm giữa','Con này cổ dài, lại ở nhóm giữa. Em nhìn sang nhóm bên trái'],[38.6,47,6.8,23,'Con hươu cổ dài thứ hai, nhóm giữa','Con này cổ dài, lại ở nhóm giữa. Em nhìn sang nhóm bên trái'],[34.6,70.6,8.2,7.6,'Con hươu nằm dưới đất','Con này đã chết vì thiếu thức ăn. Em tìm trong đàn ban đầu, bên trái'],[48.2,47,5.6,30,'Con hươu cổ dài, nhóm phải','Đây là đàn sau nhiều thế hệ, chỉ còn cổ dài'],[56.2,47,4.8,30,'Con hươu cổ dài thứ hai, nhóm phải','Đây là đàn sau nhiều thế hệ, chỉ còn cổ dài']]},
10:{kind:'link',href:'https://shark-m8s5fm.my.canva.site/mophongtienhoa',label:'Mở mô phỏng',cap:'Bấm “Mở mô phỏng” để thử năm nhân tố tiến hoá. Xong rồi, em quay lại đây và bấm “Em làm xong rồi”.'},
11:{kind:'link',href:'https://shark-m8s5fm.my.canva.site/tungtactienhoa',label:'Mở trò chơi',cap:'Bấm “Mở trò chơi” để làm 10 câu hỏi. Xong rồi, em quay lại đây và bấm “Em làm xong rồi”.'}};
const VOTE=['Sinh vật tự biến đổi cho hợp môi trường','Biến dị có sẵn, môi trường chọn lọc','Các loài từ xưa vốn đã như vậy'];
// khung khoanh: trang-bước -> trái, trên, rộng, cao (% của slide)
const R={'2-1':[7.2,44,27,45],'2-2':[36.4,44,27,45],'2-3':[65.6,44,27,45],'7-1':[8,15.5,57.5,11.5],'25-1':[7.6,39.5,46.5,10],'25-4':[7.6,53.5,47,18],'45-1':[30.4,10,62.6,23.6],'45-2':[30.4,37.2,62.6,23.6],'45-3':[30.4,64,62.6,25.8]};
const CUT=[100,75.6,57.6,28.2,0],CHAIN=['Đàn có sẵn con cổ ngắn, cổ dài','Lá non thấp hết','Cổ ngắn không có thức ăn','Cổ dài lấy được thức ăn trên cao','Hình thành loài hươu cổ cao'];
$('chain').innerHTML=CHAIN.map(x=>`<b>${x}</b>`).join('');
const calm=Anim.calm,fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let part=0,cues,qs,dur,cur=-1,open=null,started=false,raf=0,vote=null;
try{const v=localStorage.getItem('b50-du-doan');if(v!==null)vote=+v}catch(e){}
// ---------- Sao: đúng 3, mỗi lần sai trừ 1 (kho không âm); trả lời dự đoán 2; gợi ý tốn 1, trợ giúp tốn 2 ----------
// s: sao thưởng từng câu, u: sao đổi trợ giúp, l: sao bị trừ, m: số lần sai từng câu, k: sao trong kho, ud/ld: sao đổi và sao trừ của từng câu. Làm lại câu cũ thì xoá sao cũ của câu đó rồi tính lại
const TENHD={1:'Dự đoán ban đầu',2:'Hươu theo Lamarck',12:'Vì sao cổ dài',3:'Tập thể hình',16:'Tìm con hươu cổ ngắn',13:'Câu chuyện của Darwin',14:'Darwin khác Lamarck',15:'Điều Darwin còn thiếu',4:'Lamarck hay Darwin',5:'Nguyên liệu chính',6:'Nhân tố đặc biệt',7:'Nhận diện nhân tố',8:'Lá cây mác',9:'Bướm hoá đen'};
const DS=BAI.map(b=>b.qs.map(q=>q.id).filter(i=>TENHD[i])),TOIDA=i=>i===1?2:3,SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z"/></svg>';
const MOI=()=>({s:{},u:0,l:0,m:{},ud:{},ld:{},k:0});let kho=MOI();try{const k=JSON.parse(localStorage.getItem('b50-sao')||'null');if(k&&k.s)kho={s:k.s,u:+k.u||0,l:+k.l||0,m:k.m||{},ud:k.ud||{},ld:k.ld||{},k:k.k}}catch(e){}
const sum=l=>l.reduce((a,i)=>a+(+kho.s[i]||0),0),con=()=>kho.k,cau=i=>Math.max(0,(+kho.s[i]||0)-(+kho.m[i]||0)),luu=()=>{try{localStorage.setItem('b50-sao',JSON.stringify(kho))}catch(e){}};
if(typeof kho.k!=='number')kho.k=Math.max(0,sum(DS.flat())-kho.u-kho.l);
function xoa(ids){ids.forEach(i=>{const u=kho.ud[i]||0,l=kho.ld[i]||0;kho.k-=(+kho.s[i]||0)-u-l;kho.u-=u;kho.l-=l;[kho.s,kho.m,kho.ud,kho.ld].forEach(o=>delete o[i])});kho.k=Math.max(0,kho.k);if(!Object.keys(kho.s).length)kho=MOI();luu();hud()}
const dalam=n=>BAI[n].qs.filter(q=>q.id in kho.s);
function hud(){$('sao').innerHTML=SVG+`<b>${con()}</b>`;$('sao').setAttribute('aria-label',`Em có ${con()} sao. Mở bảng sao`)}
function tru(id){kho.m[id]=(kho.m[id]||0)+1;if(con()<1)return luu();kho.l++;kho.k--;kho.ld[id]=(kho.ld[id]||0)+1;luu();hud();
 const z=$('sao').getBoundingClientRect(),st=$('stage').getBoundingClientRect(),e=document.createElement('i');e.className='bay tru';e.innerHTML='−1'+SVG;$('stage').append(e);e.style.left=Math.min(z.left+z.width/2-st.left,st.width-e.offsetWidth*.63-4)+'px';e.style.top=z.bottom-st.top+'px';
 if(calm){e.style.transform='translate(-50%,.2em)';setTimeout(()=>e.remove(),2200);return}
 e.animate([{transform:'translate(-50%,0) scale(.4)',opacity:0},{transform:'translate(-50%,.3em) scale(1.25)',opacity:1,offset:.12},{transform:'translate(-50%,.3em)',opacity:1,offset:.75},{transform:'translate(-50%,2em) scale(.8)',opacity:0}],{duration:2200,easing:'ease-in',fill:'both'}).onfinish=()=>e.remove();
 $('sao').animate([0,-5,5,-4,3,0].map(x=>({transform:`translateX(${x}px)`})),380)}
function award(id,n,from){if(id in kho.s)return;kho.s[id]=n;kho.k+=n;luu();if(!n)return hud();
 const st=$('stage').getBoundingClientRect(),a=(from||$('stage')).getBoundingClientRect(),z=$('sao').getBoundingClientRect();if(calm){hud();return}
 for(let i=0;i<n;i++){const e=document.createElement('i');e.className='bay';e.innerHTML=SVG;e.style.left=a.left+a.width/2-st.left+'px';e.style.top=a.top+a.height/2-st.top+'px';$('stage').append(e);
  e.animate([{transform:'translate(-50%,-50%) scale(.3)'},{transform:`translate(calc(-50% + ${(i-(n-1)/2)*46}px),calc(-50% - 50px)) scale(1.5)`,offset:.4},{transform:`translate(${z.left+z.width/2-a.left-a.width/2}px,${z.top+z.height/2-a.top-a.height/2}px) scale(.6)`}],{duration:1050,delay:250+i*170,easing:'ease-in-out',fill:'both'}).onfinish=()=>{e.remove();Am.keu('am-sao');hud();$('sao').animate([{transform:'scale(1.25)'},{transform:'none'}],260)}}}
const at=t=>{let i=0;while(i+1<cues.length&&cues[i+1].t<=t+.02)i++;return i};

function load(n,go){au.pause();clear();part=n;({cues,qs,dur}=BAI[n]);au.src=BAI[n].src;au.playbackRate=V[vi];seek.max=dur;cur=-1;started=false;
 $('seekbox').querySelectorAll('b').forEach(b=>b.remove());qs.forEach(k=>{k.done=false;const b=document.createElement('b');b.style.left=`calc(8px + (100% - 16px)*${k.at/dur})`;$('seekbox').append(b)});
 [1,2].forEach(i=>$('phan'+i).setAttribute('aria-pressed',i===n+1));show(0);ui();const cu=dalam(n);$('bigt').textContent=cu.length?'Học lại từ đầu':n?'Bắt đầu phần 2':'Bắt đầu học';$('big').hidden=false;$('tiep').hidden=!cu.length;$('cap').textContent=cu.length?'“Học lại từ đầu” sẽ tính lại sao của phần này. “Học tiếp” giữ nguyên sao em đang có.':'Bấm “'+$('bigt').textContent+'” để nghe giảng.';
 if(go)play()}
function show(i){if(i===cur)return;const o=cues[cur],c=cues[i],r=R[c.p+'-'+c.s];cur=i;
 if(!o||o.p!==c.p||o.s!==c.s){const nx=[];for(let j=i+1;j<cues.length&&nx.length<2;j++)if(cues[j].p!==c.p&&!nx.includes(cues[j].p))nx.push(cues[j].p);Anim.set(c.p,c.s,nx);Pool.set(c.p,c.s)}
 $('still').alt=TEN[c.p]||'';$('o9').style.opacity=c.p===9?1:0;$('o9').style.clipPath=`inset(0 ${CUT[c.p===9?c.s:0]}% 0 0)`;
 $('chain').hidden=c.p!==18;[...$('chain').children].forEach((b,k)=>b.classList.toggle('on',c.p===18&&k<c.s));
 $('ring').classList.toggle('on',!!r);if(r)['left','top','width','height'].forEach((k,j)=>$('ring').style[k]=r[j]+'%');
 if(!open){const rc=c.p===4&&c.s===5;if(rc!==!!ov.querySelector('.xem'))rc?recall():clear()}
 $('cap').textContent=c.c}
function recall(){ov.className='q q1';ov.innerHTML=`<div class="vote xem">${VOTE.map((x,i)=>`<button disabled class="${i===1?'dung':''}" aria-pressed="${i===vote}">${x}</button>`).join('')}<p style="margin:0;font-weight:600">${vote===null?'Khung cam là câu trả lời.':vote===1?'Em đã dự đoán đúng từ đầu!':'Ô xanh là dự đoán của em, khung cam là câu trả lời.'}</p></div>`}
function ui(){seek.value=au.currentTime;$('time').textContent=fmt(au.currentTime)+' / '+fmt(dur);
 $('pi').setAttribute('d',au.paused?'M4 2l30 18L4 38z':'M4 2h10v36H4zM22 2h10v36H22z')}
function tick(){const t=au.currentTime,k=qs.find(k=>!k.done&&t>=k.at);
 if(k){k.done=true;au.pause();show(at(k.at));ask(k.id);ui();return}
 show(at(t));ui();if(!au.paused)raf=requestAnimationFrame(tick)}
async function play(){Am.mo();if(open){if(open!=='tk')nhac();return}if(au.ended||au.currentTime>=dur-.3)return lai();if(!started&&au.currentTime<.5&&dalam(part).length)xoa(BAI[part].qs.map(q=>q.id));$('tiep').hidden=true;
 try{await au.play();started=true;if(!au.ended){$('big').hidden=true;if(!ov.querySelector('.xem'))clear()}}catch(e){$('cap').textContent='Chưa phát được âm thanh. Em bấm lại nút phát nhé.'}}
function clear(){open=null;ov.className='';ov.innerHTML=''}
function jump(t,go){au.pause();clear();$('big').hidden=$('tiep').hidden=true;au.currentTime=t;qs.forEach(k=>k.done=k.at<t);cur=-1;show(at(t));ui();if(go)play();else if(!started)$('big').hidden=false}
function lai(){xoa(BAI[part].qs.map(q=>q.id));jump(0,true)}
// không cho vượt qua câu chưa trả lời: tua quá thì đưa về đúng câu đó
const thieuTruoc=t=>qs.find(k=>!(k.id in kho.s)&&k.at<t);
function nhac(){$('cap').textContent='Em cần trả lời câu hỏi này rồi mới xem tiếp được nhé.';seek.value=au.currentTime;if(!calm)ov.animate([0,-6,6,-4,3,0].map(x=>({transform:`translateX(${x}px)`})),360)}
function chan(t){const q=thieuTruoc(t);if(!q)return false;if(open!==q.id){jump(q.at,false);started=true;$('big').hidden=true;q.done=true;ask(q.id)}nhac();return true}
function next(){clear();play()}
au.onplay=()=>{cancelAnimationFrame(raf);Am.nen('giang');tick()};au.onpause=()=>{ui();if(!open)Am.nen('tat')};
au.onended=()=>{ui();tongket(true)};

// ---------- Bảng sao ----------
function tongket(het){const cuoi=het&&part===1,ds=cuoi||!het?DS.flat():DS[part],max=ds.reduce((a,i)=>a+TOIDA(i),0),duoc=ds.reduce((a,i)=>a+cau(i),0),muc=cuoi||!het?con():duoc,ti=muc/max,hang=ti>=.8?'Nhà tiến hoá học':ti>=.5?'Nhà khám phá':'Người quan sát',n5=muc?Math.max(1,Math.round(ti*5)):0,thieu=ds.filter(i=>!(i in kho.s)).length;
 open='tk';ov.className='q tk';ov.innerHTML=`<div class="bang"><h2>${cuoi?'Tổng kết cả bài':het?'Hết phần 1':'Bảng sao của em'}</h2><div class="nam" role="img" aria-label="${n5} trên 5">${[0,1,2,3,4].map(i=>`<span class="${i<n5?'co':''}" style="animation-delay:${.25+i*.22}s">${SVG}</span>`).join('')}</div>
 <p class="diem"><b>${muc}</b>/${max} sao${cuoi?`. Danh hiệu: <b>${hang}</b>`:''}</p><p class="nho">Tích được ${sum(DS.flat())} sao${kho.u?`, đã đổi ${kho.u} sao lấy trợ giúp`:''}${kho.l?`, bị trừ ${kho.l} sao vì trả lời sai`:''}${het&&!cuoi?`. Kho sao còn ${con()}`:''}${thieu?`. Còn ${thieu} câu chưa làm`:''}.</p>
 <ul>${ds.map(i=>`<li class="${i in kho.s?'':'chua'}"><span>${TENHD[i]}</span><span class="it" aria-label="${cau(i)} sao">${[...Array(TOIDA(i))].map((_,k)=>`<em class="${k<cau(i)?'co':''}">${SVG}</em>`).join('')}</span></li>`).join('')}</ul>
 <div class="nut">${het&&!part?'<button class="go" id="t1">Học tiếp phần 2</button>':''}${het?`<button id="t2">Học lại phần ${part+1}</button>`:'<button class="go" id="t3">Quay lại bài</button>'}<button id="t4">Làm lại từ đầu</button></div></div>`;
 if(het){Am.nen('nghi');Am.keu('am-ket');if(ti>=.5)party()}
 if($('t1'))$('t1').onclick=()=>go(1,true);if($('t2'))$('t2').onclick=lai;if($('t3'))$('t3').onclick=()=>{clear();cur=-1;show(at(au.currentTime));if(started)play();else{$('big').hidden=false;$('tiep').hidden=!dalam(part).length}};
 let xn=0;$('t4').onclick=()=>{if(!xn){xn=1;$('t4').textContent='Bấm lần nữa để xoá hết sao';return}kho=MOI();vote=null;luu();try{localStorage.removeItem('b50-du-doan')}catch(e){}hud();go(0)}}
$('tiep').onclick=()=>{const u=thieuTruoc(1e9),c=dalam(part).filter(q=>!u||q.at<u.at);started=true;jump(c.length?Math.min(dur-1,Math.max(...c.map(q=>q.at))+.05):0,true)};
$('sao').onclick=()=>{if(open)return;au.pause();$('big').hidden=$('tiep').hidden=true;tongket(false)};

// ---------- Hoạt động ----------
let soatGiup=null;
function ask(id){const a=ACT[id];const cu=id in kho.s;if(cu)xoa([id]);open=id;soatGiup=null;Am.nen('hoi');ov.className='q q'+id+' '+(a.cls||'')+(a.zone?' zone':'')+(a.kind==='tap'?' tap':'');$('cap').textContent=(cu?'Em đang làm lại câu này nên sao của câu được tính lại. ':'')+(a.cap||'Em chọn câu trả lời ngay trên slide.');({vote:poll,dnd,pick,link,tap:cham})[a.kind](a,id);if($('stage').clientWidth<=640)ov.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}
function poll(){ov.innerHTML=`<div class="vote">${VOTE.map((x,i)=>`<button aria-pressed="false" style="animation-delay:${i*.12}s">${x}</button>`).join('')}</div>`;const v=ov.firstChild,B=[...v.children];
 B.forEach((b,i)=>b.onclick=()=>{vote=i;try{localStorage.setItem('b50-du-doan',i)}catch(e){}B.forEach(x=>x.setAttribute('aria-pressed',x===b));$('cap').textContent='Đã lưu dự đoán của em. Cuối bài mình xem lại nhé!';Am.keu('am-cham');award(1,2,b);
  if(!v.querySelector('.go')){const g=document.createElement('button');g.className='go';g.textContent='Học tiếp';g.onclick=next;v.append(g)}})}
function link(a){ov.innerHTML=`<div class="links"><a href="${a.href}" target="_blank" rel="noopener">${a.label}</a><button id="xong">Em làm xong rồi</button></div>`;$('xong').onclick=()=>{kho.s[open]=0;luu();next()}}
// lời nhắn dưới câu hỏi trên băng tiêu đề
const nhan=(a,m)=>{$('hint').innerHTML=`${a.hint}${m?`<small>${m}</small>`:''}`};
const sai=(a,m)=>{Am.keu('am-sai');tru(open);soatGiup?.();nhan(a,m||a.no)};
const dung=(id,el)=>{Am.keu('am-dung');award(id,3,el)};
// hai nút đổi sao: gợi ý và trợ giúp
function giup(a,id,tro,ten){const h=document.createElement('div');h.className='giup';h.innerHTML=`<button data-g="1">Gợi ý <span>−1${SVG}</span></button>${tro?`<button data-g="2">${ten} <span>−2${SVG}</span></button>`:''}`;ov.prepend(h);
 const B=[...h.children],soat=()=>B.forEach(b=>{b.disabled=!!b.xong||con()<+b.dataset.g;b.title=b.disabled&&!b.xong?'Em chưa đủ sao':''});soat();
 B.forEach(b=>b.onclick=()=>{const g=+b.dataset.g;if(con()<g)return;if(g===2&&!tro())return;kho.u+=g;kho.k-=g;kho.ud[id]=(kho.ud[id]||0)+g;luu();hud();Am.keu('am-giup');if(g===1){b.xong=1;nhan(a,'Gợi ý: '+a.no)}soat()});soatGiup=soat}
function win(m,quiet){$('hint').textContent=m;ov.querySelector('.giup')?.remove();const c=ov.querySelector('.acts');c.className='acts';c.innerHTML='<button class="go">Học tiếp</button>';c.firstChild.onclick=next;if(!quiet)party()}
function pick(a,id){ov.innerHTML=`<p id="hint">${a.hint}</p>${a.say?`<p class="say">${a.say}</p>`:''}<div class="opts">${a.opts.map((x,i)=>`<button style="animation-delay:${i*.08}s">${x}</button>`).join('')}</div><div class="acts"></div>`;
 const B=[...ov.querySelectorAll('.opts button')];B.forEach((b,i)=>b.onclick=()=>{b.style.animationDelay='0s';if(i===a.ok){dung(id,b);b.classList.add('ok');B.forEach(x=>x.disabled=true);win(a.yes)}else{b.classList.add('bad');b.disabled=true;sai(a)}});
 giup(a,id,a.opts.length>2&&(()=>{const c=B.filter((b,i)=>i!==a.ok&&!b.disabled);if(c.length<2)return false;c[0].disabled=true;c[0].classList.add('bo');if(c.length<3)ov.querySelector('[data-g="2"]').xong=1;return true}),'Bớt 1 đáp án sai')}
function dnd(a,id){let miss=0,lock=false;
 ov.innerHTML=`<p id="hint">${a.hint}</p><div class="slots">${a.zones.map(z=>`<div class="slot" data-n="${z[0]}"></div>`).join('')}</div><div class="tray">${a.mix.map((c,i)=>`<button class="card" data-c="${c}" style="animation-delay:${i*.1}s">${a.cards[c]}</button>`).join('')}</div><div class="acts up"></div>`;
 const S=[...ov.querySelectorAll('.slot')],tray=ov.querySelector('.tray'),acts=ov.querySelector('.acts'),cap=s=>a.zones[S.indexOf(s)][1].length,has=s=>[...s.querySelectorAll('.card')],right=c=>a.zones[S.indexOf(c.parentNode)]?.[1].includes(+c.dataset.c);
 const full=()=>S.every(s=>has(s).length===cap(s));
 const put=(c,s)=>{const from=c.parentNode;if(s===from)return;if(s!==tray&&has(s).length>=cap(s)){const old=has(s).find(x=>!x.classList.contains('ok'));if(!old)return;from.append(old);old.classList.add('set')}s.append(c);Am.keu('am-cham');c.classList.add('set');c.classList.remove('bad');if(full())setTimeout(check,350)};
 const tap=c=>{if(lock||c.classList.contains('ok'))return;const i=S.indexOf(c.parentNode),s=S.slice(i+1).find(s=>has(s).length<cap(s));put(c,s||tray)};
 function check(){if(lock||!full())return;const all=S.flatMap(has),bad=all.filter(c=>!right(c));all.forEach(c=>c.classList.add(bad.includes(c)?'bad':'ok'));lock=true;
  if(!bad.length){tray.remove();dung(id,S[0]);return win(a.yes||'Chính xác! Cùng nghe lời giải thích nhé')}
  miss++;sai(a);setTimeout(()=>{if(open!==id)return;bad.forEach(c=>{c.classList.remove('bad');tray.append(c)});lock=false;
   if(miss>1&&!acts.children.length){const b=document.createElement('button');b.textContent='Xem đáp án';b.onclick=()=>{lock=true;const C=[...ov.querySelectorAll('.card')];a.zones.forEach((z,i)=>z[1].forEach(k=>{const c=C.find(c=>+c.dataset.c===k);S[i].append(c);c.className='card set ok'}));tray.remove();award(id,0);win('Đây là đáp án đúng. Cùng nghe giải thích nhé',true)};acts.append(b)}},1300)}
 const dat=()=>{if(lock)return false;const C=[...ov.querySelectorAll('.card')];for(let i=0;i<S.length;i++)for(const k of a.zones[i][1]){const c=C.find(c=>+c.dataset.c===k);if(c.classList.contains('ok'))continue;if(c.parentNode!==S[i]){if(has(S[i]).length>=cap(S[i])){const o=has(S[i]).find(x=>!right(x));tray.append(o)}S[i].append(c)}c.className='card set ok';if(full())setTimeout(check,350);return true}return false};
 giup(a,id,dat,'Đặt giúp 1 thẻ');
 ov.querySelectorAll('.card').forEach(c=>{let x,y,mv=false,dn=false,hot=null;
  c.onpointerdown=e=>{if(lock||c.classList.contains('ok'))return;dn=true;mv=false;x=e.clientX;y=e.clientY;c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(!dn)return;const p=e.clientX-x,q=e.clientY-y;if(!mv&&Math.hypot(p,q)<6)return;mv=true;c.classList.add('drag');c.style.transform=`translate(${p}px,${q}px) rotate(2deg)`;
   const h=document.elementsFromPoint(e.clientX,e.clientY).find(n=>n.classList?.contains('slot'))||null;if(h!==hot){hot?.classList.remove('hot');hot=h;hot?.classList.add('hot')}};
  const end=ok=>{if(!dn)return;dn=false;c.classList.remove('drag');c.style.transform='';const h=hot;hot?.classList.remove('hot');hot=null;if(mv&&ok)put(c,h||tray)};
  c.onpointerup=()=>end(true);c.onpointercancel=()=>end(false);c.onclick=()=>{if(mv){mv=false;return}tap(c)}})}
// chạm thẳng vào hình
function cham(a,id){ov.innerHTML=`<p id="hint">${a.hint}</p><div class="spots">${a.spots.map((s,i)=>`<button data-i="${i}" aria-label="${s[4]}" style="left:${s[0]}%;top:${s[1]}%;width:${s[2]}%;height:${s[3]}%"></button>`).join('')}</div><div class="acts"></div>`;
 const box=ov.querySelector('.spots'),B=[...box.children];let xong=false;
 box.onclick=e=>{if(xong)return;let i;if(e.detail===0)i=+e.target.dataset.i;else{const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
   const d=a.spots.map(s=>Math.hypot(Math.max(s[0]-x,0,x-s[0]-s[2])*1.78,Math.max(s[1]-y,0,y-s[1]-s[3])));i=d.indexOf(Math.min(...d));if(d[i]>7)return}
  const b=B[i];if(i===0){xong=true;b.className='trung';dung(id,b);win(a.yes)}else{b.classList.remove('truot');void b.offsetWidth;b.classList.add('truot');sai(a,a.spots[i][5])}};
 giup(a,id)}
function party(){if(calm)return;const C=['#c46a36','#40544a','#f0b429','#fff','#7fae5a'];
 for(let i=0;i<46;i++){const b=document.createElement('i');b.className='bit';b.style.cssText=`background:${C[i%5]};--x:${(Math.random()-.5)*90}cqw;--y:${(Math.random()-.6)*50}cqw;--r:${Math.random()*900-450}deg`;$('stage').append(b);setTimeout(()=>b.remove(),1600)}}

// ---------- Điều khiển ----------
const V=[.5,1,1.5,2];let vi=1;
function go(n,run){if(location.hash!=='#phan-'+(n+1))history.replaceState(null,'','#phan-'+(n+1));load(n,run)}
$('phan1').onclick=()=>go(0);$('phan2').onclick=()=>go(1);
$('big').onclick=()=>play();$('play').onclick=()=>au.paused?play():au.pause();$('pic').onclick=()=>{if(started&&!open)$('play').click()};
seek.oninput=()=>{const t=+seek.value;if(!chan(t))jump(t,!au.paused)};
// lùi, tới 10 giây: lùi không hỏi lại câu đã làm; tới thì dừng ở câu hỏi chưa làm
const nhay=d=>{const chay=!!open||!au.paused,t=Math.max(0,Math.min(dur-.5,au.currentTime+d));if(d>0&&chan(Math.max(t,open&&open!=='tk'?au.currentTime+.5:0)))return;
 const xong=qs.filter(k=>k.done&&k.id in kho.s);started=true;jump(t,false);xong.forEach(k=>k.done=true);$('big').hidden=true;if(chay)play()};
$('lui').onclick=()=>nhay(-10);$('toi').onclick=()=>nhay(10);
let hoi=0;const tenLai=()=>{clearTimeout(hoi);hoi=0;$('lai').textContent='Bắt đầu lại'};
$('lai').onclick=()=>{if(dalam(part).length&&!hoi){$('lai').textContent='Xoá sao, học lại?';hoi=setTimeout(tenLai,4000);return}tenLai();lai()};
$('rate').onclick=()=>{vi=(vi+1)%V.length;au.playbackRate=V[vi];$('rate').textContent=String(V[vi]).replace('.',',')+'×'};
$('cc').onclick=()=>{const h=$('cap').hidden=!$('cap').hidden;$('cc').setAttribute('aria-pressed',!h);$('cc').style.opacity=h?.55:1};
if(document.fullscreenEnabled){$('fs').hidden=false;$('fs').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():$('app').requestFullscreen()).catch(()=>{$('fs').hidden=true})};document.onfullscreenchange=()=>{const f=!!document.fullscreenElement,t=f?'Thu nhỏ':'Toàn màn hình';$('fs').title=t;$('fs').setAttribute('aria-label',t);$('fi').setAttribute('d',f?'M8 2v6H2M20 8h-6V2M14 20v-6h6M2 14h6v6':'M2 8V2h6M14 2h6v6M20 14v6h-6M8 20H2v-6')}}
const bat=(id,k)=>{const f=()=>{const on=Am.bat[k];$(id).setAttribute('aria-pressed',on);$(id).style.opacity=on?1:.55};f();$(id).onclick=()=>{Am.mo();Am.doi(k);f()}};bat('nhac','nhac');bat('hieu','hieu');
hud();
addEventListener('hashchange',()=>{const n=location.hash==='#phan-2'?1:0;if(n!==part)load(n)});
load(location.hash==='#phan-2'?1:0);
}
