// Nhạc nền và hiệu ứng. Nhạc tự nhỏ lại khi có lời giảng, to hơn khi học sinh làm bài
const Am=(()=>{const VONG=46.829268292682926,TEP=['nhac-nen','am-dung','am-sai','am-sao','am-giup','am-cham','am-ket'],MUC={giang:.055,hoi:.2,nghi:.16,tat:0},b={};
let c=null,g=null,muc='tat',src=null;const bat={nhac:true,hieu:true};try{Object.assign(bat,JSON.parse(localStorage.getItem('b50-am')||'{}'))}catch(e){}
function chay(){if(!c||src||!b['nhac-nen'])return;src=c.createBufferSource();src.buffer=b['nhac-nen'];src.loop=true;src.loopStart=1;src.loopEnd=1+VONG;src.connect(g);src.start()}
function chinh(){if(!g)return;const v=bat.nhac?MUC[muc]:0;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(v,c.currentTime,muc==='giang'?.25:.6)}
function mo(){if(c){if(c.state!=='running')c.resume().catch(()=>{});return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{c=new A()}catch(e){c=null;return}g=c.createGain();g.gain.value=0;g.connect(c.destination);
 TEP.forEach(t=>fetch(t+'.mp3').then(r=>r.arrayBuffer()).then(x=>new Promise((o,l)=>c.decodeAudioData(x,o,l))).then(x=>{b[t]=x;if(t==='nhac-nen'){chay();chinh()}}).catch(()=>{}));c.resume().catch(()=>{});chinh()}
document.addEventListener('visibilitychange',()=>{if(c&&document.hidden&&muc!=='giang')c.suspend();else if(c)c.resume().catch(()=>{})});
return{bat,mo,nen(m){muc=m;chinh()},keu(t){if(!c||!bat.hieu||!b[t])return;const s=c.createBufferSource(),v=c.createGain();v.gain.value=.55;s.buffer=b[t];s.connect(v);v.connect(c.destination);s.start()},doi(k){bat[k]=!bat[k];try{localStorage.setItem('b50-am',JSON.stringify(bat))}catch(e){}chinh()}}})();
