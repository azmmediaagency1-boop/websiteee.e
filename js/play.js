/* العب مع بيجاسوس v9: شحن + عجلة + تشويق + صندوق هدية + تذكرة قابلة للحفظ + واتساب */
(function(){
const box=$("#wheelbox");if(!box)return;
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- الجوائز (w = الوزن) ---------- */
const PR=[
{l:"10%",s:"خصم",t:"خصم 10% على أول شهر لك مع بيجاسوس",w:24,c:"#6d28d9",r:"شائعة",n:10},
{l:"حظ أوفر",s:"المرة القادمة",t:"",w:30,c:"#2e1065",lose:1,r:"جرّب بكرة"},
{l:"15%",s:"خصم",t:"خصم 15% على أول شهر لك مع بيجاسوس",w:18,c:"#7c3aed",r:"جيدة",n:15},
{l:"30%",s:"خصم",t:"خصم 30% على أول شهر لك مع بيجاسوس",w:8,c:"#a21caf",r:"نادرة",n:30},
{l:"50%",s:"هوية + ملف",t:"هوية بصرية وملف تعريفي للشركة بخصم 50%",w:2,c:"#b45309",gold:1,r:"أسطورية",n:50},
{l:"20%",s:"خصم",t:"خصم 20% على أول شهر لك مع بيجاسوس",w:14,c:"#5b21b6",r:"مميزة",n:20}];
const N=PR.length,A=360/N;
/* ---------- بناء العجلة ---------- */
const P=(a,r)=>[200+r*Math.sin(a*Math.PI/180),200-r*Math.cos(a*Math.PI/180)];
let g="";PR.forEach((p,i)=>{const a0=i*A,a1=a0+A,[x0,y0]=P(a0,180),[x1,y1]=P(a1,180),m=a0+A/2,[tx,ty]=P(m,120);
g+=`<path d="M200 200L${x0} ${y0}A180 180 0 0 1 ${x1} ${y1}Z" fill="${p.c}" stroke="#f0d9ff" stroke-opacity=".45" stroke-width="2"/><g transform="translate(${tx} ${ty}) rotate(${m})" fill="${p.gold?"#fff3c4":"#fff"}" text-anchor="middle" font-family="Alexandria,sans-serif"><text y="-4" font-size="${p.lose?24:36}" font-weight="800">${p.l}</text><text y="22" font-size="13.5" opacity=".88">${p.s}</text></g>`});
let leds="";for(let i=0;i<24;i++){const[x,y]=P(i*15,192);leds+=`<circle class="led" style="animation-delay:${(i%2?0:.45)}s" cx="${x}" cy="${y}" r="4.2"/>`}
box.innerHTML=`<svg viewBox="0 0 400 400" aria-label="عجلة الحظ"><circle cx="200" cy="200" r="199" fill="#12041f" stroke="#c084fc" stroke-width="2"/><g class="rot" id="rot">${g}</g><g class="leds" id="leds">${leds}</g></svg><div class="hub"><img src="assets/pegasus-face.webp" alt=""></div><svg class="ptr" id="ptr" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50L4 14A18 18 0 1 1 36 14Z" fill="#fff3c4" stroke="#7c3aed" stroke-width="3"/><circle cx="20" cy="17" r="6" fill="#7c3aed"/></svg>`;
const rot=$("#rot"),ptr=$("#ptr"),btn=$("#spinbtn"),say=$("#say"),arena=$("#arena"),peg=$("#pegbox"),bub=$("#bubble"),pf=$("#pfill"),pl=$("#plbl"),quick=$("#quick"),myt=$("#myt"),chance=$("#chance"),streakEl=$("#streak b"),snd=$("#snd"),rwd=$("#rwd"),rin=$("#rwdin");
/* الرف */
const RAR={"شائعة":"c1","جرّب بكرة":"c0","جيدة":"c2","نادرة":"c3","أسطورية":"c5","مميزة":"c2"};
$("#shelf").innerHTML=PR.map((p,i)=>`<div class="sh ${RAR[p.r]}" data-i="${i}"><b>${p.lose?"🍀":p.gold?"👑":p.n+"%"}</b><span>${p.lose?"حظ أوفر":p.gold?"هوية + ملف":"خصم أول شهر"}</span><em>${p.r}</em></div>`).join("");
const tiles=$$("#shelf .sh");
/* ---------- الصوت ---------- */
let ac=null,on=true;try{on=localStorage.getItem("pg_snd")!=="0"}catch(e){}
const upSnd=()=>{snd.textContent=on?"🔊":"🔇";snd.setAttribute("aria-pressed",on)};upSnd();
snd.onclick=()=>{on=!on;upSnd();try{localStorage.setItem("pg_snd",on?"1":"0")}catch(e){}};
const AC=()=>{if(!on)return null;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();return ac}catch(e){return null}};
function tone(f,d=.1,type="sine",v=.12,when=0,slide){const c=AC();if(!c)return;const t=c.currentTime+when,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn).connect(c.destination);o.start(t);o.stop(t+d+.02)}
const sTick=()=>tone(880+rnd(-40,40),.05,"square",.05),sCharge=p=>tone(300+p*700,.09,"triangle",.1),sWhoosh=()=>tone(180,.9,"sawtooth",.05,0,900),
sDrum=()=>{for(let i=0;i<8;i++)tone(110,.12,"sine",.2,i*.11)},sWin=()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.28,"triangle",.14,i*.09)),sBig=()=>[523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.34,"triangle",.15,i*.08)),sLose=()=>{tone(330,.35,"sine",.12);tone(247,.5,"sine",.12,.28)};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
/* ---------- كلام بيجاسوس ---------- */
let bt=0;const talk=(t,ms=3200)=>{bub.textContent=t;bub.classList.add("on");clearTimeout(bt);if(ms)bt=setTimeout(()=>bub.classList.remove("on"),ms)};
const say_=t=>{say.style.opacity=0;setTimeout(()=>{say.textContent=t;say.style.opacity=1},140)};
/* ---------- الحفظ ---------- */
const K="pegasus_wheel_v2",KS="pegasus_streak_v1",day=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},sv=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
const ydy=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function streakNow(){const s=ld(KS);return s&&(s.d===day()||s.d===ydy())?s.n:0}
function bumpStreak(){const s=ld(KS);let n=1;if(s){if(s.d===day())n=s.n;else if(s.d===ydy())n=s.n+1}sv(KS,{d:day(),n});streakEl.textContent=n;return n}
streakEl.textContent=streakNow();
/* ---------- حالة العجلة ---------- */
let busy=false,cur=0,power=0,charging=false,lastTap=0,locked=false,cd=0;
const setR=a=>{cur=a;rot.style.transform=`rotate(${a}deg)`};
const idxAt=a=>Math.floor((((360-a)%360)+360)%360/A);
const stN=()=>{const t=new Date();t.setHours(24,0,0,0);const s=Math.max(0,t-Date.now());return{h:Math.floor(s/36e5),m:Math.floor(s%36e5/6e4)}};
function lock(){locked=true;btn.disabled=true;quick.hidden=true;$("#power").style.display="none";chance.className="pill";chance.textContent="⏳ لفّتك خلصت";
const u=()=>{const{h,m}=stN();btn.textContent=`ارجع بعد ${h} ساعة و ${m} دقيقة ⏳`};u();clearInterval(cd);cd=setInterval(()=>{if(ld(K)&&ld(K).d!==day()){clearInterval(cd);location.reload()}else u()},30000)}
/* ---------- الشحن ---------- */
const setP=v=>{power=Math.max(0,Math.min(1,v));pf.style.width=power*100+"%";arena.style.setProperty("--p",power);pl.textContent=power>.85?"جاهز للانطلاق! 🚀":power>.5?"كمّل كمّل! 🔥":power>0?"أسرع! ⚡":"اشحن جناحات بيجاسوس"};
let decay=0;function loopDecay(){cancelAnimationFrame(decay);let t=performance.now();(function f(n){if(busy||locked)return;const dt=(n-t)/1000;t=n;if(power>0&&n-lastTap>260)setP(power-dt*.34);if(power>0)decay=requestAnimationFrame(f);else charging=false})(t)}
const quips=["كمّل! 💪","جناحاتي بتسخن! 🔥","أسرع شوية! ⚡","قربنا! 😍","كمان كمان! 🚀"];
btn.addEventListener("click",()=>{if(busy||locked)return;AC();lastTap=performance.now();if(!charging){charging=true;peg.classList.add("charge");loopDecay();talk("يلا اشحنّي! اضغط بسرعة ⚡",2200)}
setP(power+.2);sCharge(power);buzz(12);peg.classList.remove("tap");void peg.offsetWidth;peg.classList.add("tap");if(power<1&&Math.random()<.3)talk(quips[Math.random()*quips.length|0],1400);if(power>=1)spin(1)});
quick.addEventListener("click",()=>{if(busy||locked)return;AC();spin(.55)});
/* ---------- الكونفيتي والألعاب النارية ---------- */
function confetti(n=150){if(rm)return;const c=document.createElement("canvas");c.id="confetti";document.body.appendChild(c);const x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,cl=["#a855f7","#f0d9ff","#fde68a","#fff","#7c3aed","#f472b6"],ps=Array.from({length:n},()=>({x:w/2+rnd(-70,70),y:h*.6,vx:rnd(-10,10),vy:rnd(-19,-6),s:rnd(5,11),r:rnd(0,6),vr:rnd(-.3,.3),c:cl[Math.random()*6|0]})),t0=performance.now();
(function f(t){const e=t-t0;x.clearRect(0,0,w,h);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.34;p.vx*=.992;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore()});e<3800?requestAnimationFrame(f):c.remove()})(t0)}
let fwRun=0;function fireworks(big){const c=$("#fwk"),x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,ps=[];if(rm)return;cancelAnimationFrame(fwRun);
const burst=()=>{const cx=rnd(w*.15,w*.85),cy=rnd(h*.1,h*.45),hue=[280,300,45,260,330][Math.random()*5|0];for(let i=0;i<46;i++){const a=i/46*6.283,s=rnd(2,6.5);ps.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:hue})}};
let k=0,t0=performance.now();(function f(n){x.fillStyle="rgba(10,2,20,.22)";x.fillRect(0,0,w,h);if(n-t0>k*(big?420:700)&&k<(big?9:4)){burst();k++}
ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.985;p.vy*=.985;p.l-=.012;x.fillStyle=`hsla(${p.h},95%,70%,${Math.max(p.l,0)})`;x.beginPath();x.arc(p.x,p.y,2.4,0,6.283);x.fill()});
for(let i=ps.length-1;i>=0;i--)if(ps[i].l<=0)ps.splice(i,1);
if(rwd.hidden){x.clearRect(0,0,w,h);return}fwRun=requestAnimationFrame(f)})(t0)}
/* ---------- اللفّة ---------- */
function spin(str){if(busy||locked)return;const old=ld(K);if(old&&old.d==day())return;
busy=true;btn.disabled=true;quick.hidden=true;setP(str);peg.classList.remove("charge");peg.classList.add("push");arena.classList.add("go");
let r=Math.random()*PR.reduce((a,p)=>a+p.w,0),i=0;for(;i<N;i++){r-=PR[i].w;if(r<=0)break}i=Math.min(i,N-1);
const turns=5+Math.round(str*3),dur=rm?700:4800+str*2200,from=cur%360,land=(360-(i*A+A/2+rnd(-A*.34,A*.34))),
target=from+360*turns+((land-from%360)+360)%360,over=rm?0:A*.46,total=target+over;
const lines=["3... 2... 1... انطلق! 🚀","بيجاسوس بيلفّ بكل قوته! 🦄","قلبي بيدق... 💓","هتكون 50%؟! 👑","ثانية واحدة... بتبطّأ... 😱","استنّى استنّى... 🤞"];
say_(lines[0]);sWhoosh();buzz([30,40,30]);
let k=1;const si=setInterval(()=>{say_(lines[Math.min(k++,lines.length-1)]);if(k==4)talk("😱 مش قادر أبص!",2400)},1100);
const t0=performance.now()+(rm?0:700);let last=idxAt(from),slowOn=false;
const ease=u=>1-Math.pow(1-u,3.6);
(function f(now){if(now<t0)return requestAnimationFrame(f);const u=Math.min(1,(now-t0)/dur),a=from+(total-from)*ease(u);setR(a);
const j=idxAt(cur);if(j!=last){last=j;ptr.classList.remove("tk");void ptr.offsetWidth;ptr.classList.add("tk");sTick();buzz(8)}
if(!slowOn&&u>.62){slowOn=true;arena.classList.add("tense")}
if(u<1)return requestAnimationFrame(f);
clearInterval(si);
/* ارتداد: العجلة ترجع من الحدّ للجايزة الحقيقية */
const b0=performance.now(),bd=rm?1:900;arena.classList.remove("go");
(function bk(n){const v=Math.min(1,(n-b0)/bd),e=1-Math.pow(1-v,3);setR(total-over*e);const jj=idxAt(cur);if(jj!=last){last=jj;ptr.classList.remove("tk");void ptr.offsetWidth;ptr.classList.add("tk");sTick()}
if(v<1)return requestAnimationFrame(bk);
arena.classList.remove("tense");peg.classList.remove("push");setR(target%360);
const d=new Date().toLocaleDateString("ar-EG"),code="PG-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+String(new Date().getDate()).padStart(2,"0");
sv(K,{d:day(),i,code,dt:d});bumpStreak();busy=false;lock();setP(0);
say_("استنّى... بيجاسوس بيفتح صندوق الهدية! 🎁");talk("🥁🥁🥁",1800);sDrum();
setTimeout(()=>reveal(i,code,d,true),rm?200:1300)})(performance.now())})(performance.now())}
/* ---------- صندوق الهدية ثم التذكرة ---------- */
function reveal(i,code,d,fresh){const p=PR[i];tiles.forEach((t,j)=>t.classList.toggle("hit",j==i));
rwd.hidden=false;document.documentElement.classList.add("rwd-open");
if(fresh&&!rm){rin.innerHTML=`<div class="giftbox"><div class="gb">🎁</div><p>بيجاسوس بيفتح الهدية...</p></div>`;sDrum();buzz([40,60,40,60,120]);
setTimeout(()=>showTicket(i,code,d,fresh),1500)}else showTicket(i,code,d,false)}
function showTicket(i,code,d,fresh){const p=PR[i];
if(p.lose){rin.innerHTML=`<div class="tk lose"><div class="tk-em">🍀</div><h3>حظ أوفر المرة القادمة</h3><p>بيجاسوس بيقولك: كل لفّة بتقرّبك من الجايزة الكبيرة. ارجع بكرة وجرّب تاني، ومعاك لفّة جديدة مجانية!</p><div class="tk-act"><a class="btn ghost" target="_blank" rel="noopener" href="${wa("هلا والله، لعبت مع بيجاسوس وما حالفني الحظ، أبغى أعرف عن عروضكم")}">كلمنا على واتساب</a><button class="btn" data-x="1" type="button">تمام، لعبة حلوة</button></div></div>`;
if(fresh){sLose();talk("ولا يهمك! بكرة أحسن 💜",4000);say_("حظ أوفر المرة القادمة 💜 ارجع بكرة")}else say_("لفّتك اليوم خلصت، ارجع بكرة لفرصة جديدة 💜");
return bindX()}
const msg=`هلا والله 🦄\nلعبت مع بيجاسوس وكسبت:\n${p.t}\n\nكود الجائزة: ${code}\nالتاريخ: ${d}\n\n📸 مرفق سكرين شوت إثبات الفوز`;
rin.innerHTML=`<div class="tk win ${p.gold?"gold":""}"><div class="tk-top"><img src="assets/logo-full.png" alt="Pegasus"><span>${p.r}</span></div>
<div class="tk-hero"><small>🎉 مبروك! كسبت</small><div class="tk-num" data-n="${p.n}">${p.n?"0%":"👑"}</div><b>${p.gold?"هوية بصرية + ملف تعريفي":"خصم على أول شهر"}</b></div>
<p class="tk-t">${p.t}</p><div class="tk-cut"><i></i><i></i></div>
<div class="tk-meta"><div><small>كود الجائزة</small><code>${code}</code></div><div><small>التاريخ</small><b>${d}</b></div></div>
<ol class="tk-steps"><li>صوّر الشاشة (سكرين شوت) أو اضغط «احفظ الصورة»</li><li>اضغط «أرسل على واتساب»</li><li>ارفق الصورة في المحادثة كإثبات</li></ol>
<div class="tk-act"><button class="btn ghost" id="savepic" type="button">📸 احفظ صورة الجائزة</button><a class="btn" id="claim" target="_blank" rel="noopener" href="${wa(msg)}">أرسل جايزتك على واتساب</a><button class="lnk" data-x="1" type="button">إغلاق</button></div></div>`;
const num=rin.querySelector(".tk-num");if(p.n){const t0=performance.now(),dd=rm?1:1400;(function f(n){const u=Math.min(1,(n-t0)/dd);num.textContent=Math.round(p.n*(1-Math.pow(1-u,3)))+"%";if(u<1)requestAnimationFrame(f)})(t0)}
if(fresh){(p.gold?sBig:sWin)();confetti(p.gold?260:160);fireworks(!!p.gold);buzz([80,60,80,60,200]);peg.classList.add("jump");setTimeout(()=>peg.classList.remove("jump"),2400);talk(["يا سلام! طرنا للسما! 🦄✨","كسبت! أنت محظوظ جدًا! 🔥","جايزة تستاهلها! 🎁"][Math.random()*3|0],4500);say_("🎉 مبروك! سكرين شوت وابعتها على واتساب")}
$("#savepic").onclick=()=>savePic(p,code,d);bindX()}
function bindX(){rin.querySelectorAll("[data-x]").forEach(b=>b.onclick=closeR);if(ld(K)&&ld(K).d==day()&&!PR[ld(K).i].lose)myt.hidden=false}
function closeR(){rwd.hidden=true;document.documentElement.classList.remove("rwd-open");const o=ld(K);if(o)myt.hidden=false;$("#arena").scrollIntoView({behavior:"smooth",block:"center"})}
rwd.addEventListener("click",e=>{if(e.target===rwd)closeR()});addEventListener("keydown",e=>{if(e.key==="Escape"&&!rwd.hidden)closeR()});
myt.onclick=()=>{const o=ld(K);if(o)reveal(o.i,o.code,o.dt,false)};
/* ---------- صورة الجائزة (إثبات) ---------- */
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
async function savePic(p,code,d){try{await document.fonts.load("800 60px Alexandria")}catch(e){}
const W=900,H=1200,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
const bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#3b0a6e");bg.addColorStop(1,"#12041f");x.fillStyle=bg;x.fillRect(0,0,W,H);
for(let i=0;i<70;i++){x.fillStyle=`rgba(240,217,255,${rnd(.1,.6)})`;x.beginPath();x.arc(rnd(0,W),rnd(0,H),rnd(1,3),0,6.283);x.fill()}
x.fillStyle="rgba(255,255,255,.08)";rr(x,60,60,W-120,H-120,48);x.fill();x.strokeStyle=p.gold?"#fde68a":"#c084fc";x.lineWidth=4;x.stroke();
const im=new Image();im.src="assets/logo-full.png";const pg=new Image();pg.src="assets/pegasus-fly.webp";await Promise.all([im.decode().catch(()=>{}),pg.decode().catch(()=>{})]);
try{x.drawImage(im,W/2-170,100,340,84)}catch(e){}try{x.drawImage(pg,W/2-150,190,300,295)}catch(e){}
x.textAlign="center";x.direction="rtl";x.fillStyle="#f0d9ff";x.font="600 36px Alexandria,Tahoma,sans-serif";x.fillText("🎉 مبروك! كسبت مع بيجاسوس",W/2,550);
x.fillStyle=p.gold?"#fde68a":"#fff";x.font="800 190px Alexandria,Tahoma,sans-serif";x.fillText(p.n+"%",W/2,730);
x.fillStyle="#fff";x.font="800 44px Alexandria,Tahoma,sans-serif";x.fillText(p.gold?"هوية بصرية + ملف تعريفي":"خصم على أول شهر",W/2,805);
x.fillStyle="#d8c3f0";x.font="500 32px Alexandria,Tahoma,sans-serif";const words=p.t.split(" ");let ln="",y=870;words.forEach(w=>{if(x.measureText(ln+" "+w).width>680){x.fillText(ln.trim(),W/2,y);y+=48;ln=w}else ln+=" "+w});x.fillText(ln.trim(),W/2,y);
x.setLineDash([14,12]);x.strokeStyle="rgba(255,255,255,.4)";x.lineWidth=3;x.beginPath();x.moveTo(110,y+50);x.lineTo(W-110,y+50);x.stroke();x.setLineDash([]);
x.fillStyle="#000";rr(x,W/2-210,y+80,420,84,20);x.fill();x.fillStyle="#f0d9ff";x.direction="ltr";x.font="800 44px Montserrat,Arial,sans-serif";x.fillText(code,W/2,y+138);
x.direction="rtl";x.fillStyle="#bba9d2";x.font="500 28px Alexandria,Tahoma,sans-serif";x.fillText("التاريخ: "+d,W/2,y+215);x.fillText("Pegasus Marketing Company",W/2,H-100);
c.toBlob(async b=>{const f=new File([b],`pegasus-prize-${code}.png`,{type:"image/png"});
try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"جايزتي من بيجاسوس",text:p.t});return}}catch(e){if(e&&e.name==="AbortError")return}
const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
const s=$("#savepic");if(s){s.textContent="✅ اتحفظت! ارفقها في واتساب";setTimeout(()=>s.textContent="📸 احفظ صورة الجائزة",3000)}},"image/png")}
/* ---------- بداية ---------- */
const o=ld(K);
if(o&&o.d==day()){setR(360*3+(360-(o.i*A+A/2)));lock();tiles.forEach((t,j)=>t.classList.toggle("hit",j==o.i));myt.hidden=false;say_(PR[o.i].lose?"لفّتك اليوم خلصت، ارجع بكرة لفرصة جديدة 💜":"لفّتك اليوم خلصت، تذكرتك محفوظة تحت 🎟️")}
else{say_("اضغط الزر واشحن بيجاسوس عشان يلفّ العجلة 🦄");setP(0)}
/* بيجاسوس يتفاعل لما القسم يظهر */
new IntersectionObserver(es=>{if(es[0].isIntersecting&&!busy&&!locked){setTimeout(()=>talk("أهلاً! جاهز نلعب؟ 🎡",3500),600)}},{threshold:.4}).observe(arena);
peg.addEventListener("click",()=>{if(busy)return;peg.classList.remove("tap");void peg.offsetWidth;peg.classList.add("tap");talk(["قلبي معاك! 💜","اضغط الزر واشحنّي ⚡","أنا بيجاسوس! 🦄","جاهز أطير بيك! ✨"][Math.random()*4|0],2400);buzz(10)});
})();
