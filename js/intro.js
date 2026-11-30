/* إنترو v9: عبور سرعة الضوء ← بيجاسوس يطير ويحط ← اللوجو يظهر ← تحميل بالنسبة ← الشاشة تنقفل على لوجو الهيدر */
(function(){
const html=document.documentElement;if(!html.classList.contains("intro-on"))return;
const q=s=>document.querySelector(s),intro=q("#intro"),logo=q("#introLogo"),tag=q(".i-tag"),glow=q(".i-glow"),ring=q(".i-ring"),skip=q("#introSkip"),target=q("header img");
if(!intro||!logo||!target){html.classList.remove("intro-on");return}
let over=false;const rnd=(a,b)=>a+Math.random()*(b-a),vw=innerWidth,vh=innerHeight,mob=vw<700;
/* ---- القياسات ---- */
const M=Math.min(vh*(mob?.36:.44),vw*.84,360),W=Math.min(vw*.66,400),H=W*170/691;
const tot=M+14+H+46+44,T0=Math.max(18,(vh-tot)/2),cx=vw/2;
const mas=document.createElement("div");mas.className="i-mas";mas.innerHTML='<img src="assets/pegasus-fly.webp" alt="" decoding="async">';
Object.assign(mas.style,{width:M+"px",height:M+"px",left:(cx-M/2)+"px",top:T0+"px",opacity:0});document.body.appendChild(mas);
Object.assign(logo.style,{width:W+"px",height:H+"px",left:(cx-W/2)+"px",top:(T0+M+14)+"px",opacity:0});
tag.style.top=(T0+M+14+H+12)+"px";
const ld=document.createElement("div");ld.className="i-load";ld.innerHTML='<div class="trk"><b></b></div><span>0%</span>';ld.style.top=(T0+M+14+H+58)+"px";document.body.appendChild(ld);
const bar=ld.querySelector("b"),pct=ld.querySelector("span");
glow.style.top=(T0+M*.48)+"px";ring.style.top=(T0+M*.55)+"px";
/* الكلمات */
const words="نرفع علامتك لين تلامس السماء".split(" ");tag.innerHTML=words.map(w=>`<span>${w}</span>`).join(" ");
/* ---- نجوم سرعة الضوء ---- */
const cv=document.createElement("canvas");cv.className="i-cv";intro.prepend(cv);
const dpr=Math.min(devicePixelRatio||1,2);cv.width=vw*dpr;cv.height=vh*dpr;const x=cv.getContext("2d");x.scale(dpr,dpr);
const ox=vw/2,oy=T0+M*.5,R=Math.hypot(vw,vh);
const st=Array.from({length:mob?90:150},()=>({a:rnd(0,6.283),r:rnd(8,R*.7),s:rnd(.4,1.6),c:Math.random()<.22?"#f0d9ff":"#b98cf2"}));
let sp=34,raf=0,tl=performance.now();
(function loop(now){if(over)return;raf=requestAnimationFrame(loop);const dt=Math.min(40,now-tl)/16.7;tl=now;
x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.26)";x.fillRect(0,0,vw,vh);x.globalCompositeOperation="source-over";
for(const s of st){const pr=s.r;s.r+=s.s*sp*dt*(.35+s.r/R*1.2);if(s.r>R){s.r=rnd(6,60);s.a=rnd(0,6.283);continue}
const c=Math.cos(s.a),sn=Math.sin(s.a);x.strokeStyle=s.c;x.globalAlpha=Math.min(1,s.r/(R*.35))*.9;x.lineWidth=.6+s.r/R*2.2;
x.beginPath();x.moveTo(ox+c*pr,oy+sn*pr);x.lineTo(ox+c*s.r,oy+sn*s.r);x.stroke()}
x.globalAlpha=1})(tl);
/* تهدئة السرعة */
const slow=(to,d)=>{const f=sp,t=performance.now();(function k(n){if(over)return;const u=Math.min(1,(n-t)/d);sp=f+(to-f)*(1-Math.pow(1-u,3));if(u<1)requestAnimationFrame(k)})(t)};
setTimeout(()=>slow(2.4,1100),500);
/* ---- شرارات ---- */
function spark(px,py,dx,dy,s,d,col){const e=document.createElement("i");e.className="i-sp";e.style.cssText=`left:${px}px;top:${py}px;width:${s}px;height:${s}px${col?";background:"+col:""}`;document.body.appendChild(e);
e.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${dx}px,${dy}px) scale(0)`,opacity:0}],{duration:d,easing:"ease-out"}).onfinish=()=>e.remove()}
/* ---- 1) بيجاسوس يطير في قوس ---- */
const t0=performance.now();
(function trail(){if(over)return;const r=mas.getBoundingClientRect();
if(performance.now()-t0<1500&&r.width){for(let i=0;i<3;i++)spark(r.left+r.width*rnd(.1,.9),r.top+r.height*rnd(.4,.95),rnd(-50,50),rnd(30,130),rnd(3,8),rnd(500,900),Math.random()<.3?"#fde68a":"");requestAnimationFrame(trail)}})();
const fly=mas.animate([
{transform:`translate(${vw*.7}px,${vh*.8}px) rotate(24deg) scale(.15)`,opacity:0,filter:"blur(12px)"},
{transform:`translate(${vw*.28}px,${vh*.12}px) rotate(-16deg) scale(.7)`,opacity:1,filter:"blur(1px)",offset:.38},
{transform:`translate(${-vw*.22}px,${-vh*.07}px) rotate(10deg) scale(1.22)`,opacity:1,filter:"blur(0)",offset:.7},
{transform:`translate(${vw*.03}px,${vh*.03}px) rotate(-4deg) scale(1.06)`,opacity:1,offset:.88},
{transform:"translate(0,0) rotate(0) scale(1)",opacity:1,filter:"blur(0)"}],{duration:1500,easing:"cubic-bezier(.3,.7,.25,1)",fill:"forwards"});
glow.animate([{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"scale(1)"}],{duration:1500,delay:300,fill:"forwards",easing:"ease-out"});
mas.firstChild.animate([{transform:"scale(1,.94) rotate(-2deg)"},{transform:"scale(1.03,1.03) rotate(2deg)"}],{duration:230,iterations:7,direction:"alternate",easing:"ease-in-out"});
/* ---- 2) الهبوط: موجات + اللوجو + التحميل ---- */
fly.finished.then(()=>{if(over)return;
[0,180].forEach(d=>ring.animate([{opacity:.95,transform:"scale(.3)"},{opacity:0,transform:"scale(4.2)"}],{duration:1100,delay:d,easing:"ease-out"}));
mas.animate([{translate:"0 0"},{translate:"0 -12px"},{translate:"0 0"}],{duration:2200,iterations:3,easing:"ease-in-out"});
for(let i=0;i<22;i++){const g=i/22*6.283,d=rnd(60,150);spark(cx,T0+M*.9,Math.cos(g)*d,Math.sin(g)*d*.6-20,rnd(3,7),rnd(600,1000))}
logo.animate([{opacity:0,clipPath:"inset(0 100% 0 0)",transform:"scale(.9)",filter:"blur(8px)"},{opacity:1,clipPath:"inset(0 0 0 0)",transform:"none",filter:"blur(0)"}],{duration:900,fill:"forwards",easing:"cubic-bezier(.2,.8,.2,1)"}).finished.then(()=>{logo.style.clipPath="none";logo.querySelector(".shine").animate([{backgroundPosition:"150% 0"},{backgroundPosition:"-150% 0"}],{duration:1000})});
[...tag.children].forEach((s,i)=>s.animate([{opacity:0,transform:"translateY(16px) scale(.9)"},{opacity:1,transform:"none"}],{duration:520,delay:350+i*120,fill:"forwards",easing:"cubic-bezier(.2,.8,.2,1.2)"}));
tag.style.opacity=1;
ld.animate({opacity:[0,1]},{duration:300,fill:"forwards"});
const D=1900,ts=performance.now();(function p(n){if(over)return;const u=Math.min(1,(n-ts)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;bar.style.width=e*100+"%";pct.textContent=Math.round(e*100)+"%";if(u<1)requestAnimationFrame(p);else dock()})(ts)});
/* ---- 3) الإغلاق: العدسة تضيق على لوجو الهيدر ---- */
function dock(){if(over)return;
tag.animate({opacity:[1,0]},{duration:220,fill:"forwards"});ld.animate({opacity:[1,0]},{duration:220,fill:"forwards"});
mas.animate([{transform:"none",opacity:1},{transform:`translateY(${-vh*.35}px) scale(1.7) rotate(-6deg)`,opacity:0}],{duration:800,fill:"forwards",easing:"cubic-bezier(.5,0,.9,.4)"});
slow(40,700);
const r=logo.getBoundingClientRect(),t=target.getBoundingClientRect(),tx=t.left+t.width/2,ty=t.top+t.height/2,dx=tx-(r.left+r.width/2),dy=ty-(r.top+r.height/2),s=t.width/r.width;
const a=logo.animate([{transform:"none"},{transform:`translate(${dx*.45}px,${dy*.45-40}px) scale(${(1+s)/2})`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${s})`}],{duration:850,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"});
intro.animate([{clipPath:`circle(${R}px at ${tx}px ${ty}px)`},{clipPath:`circle(0px at ${tx}px ${ty}px)`}],{duration:900,delay:120,fill:"forwards",easing:"cubic-bezier(.65,0,.3,1)"});
a.finished.then(()=>land(true))}
function land(burst){if(over)return;over=true;cancelAnimationFrame(raf);
const t=target.getBoundingClientRect(),px=t.left+t.width/2,py=t.top+t.height/2;
html.classList.remove("intro-on");target.classList.add("land");
[intro,logo,skip,mas,ld].forEach(e=>e&&e.remove());document.querySelectorAll(".i-sp").forEach(e=>e.remove());
if(!burst)return;
const b=document.createElement("div");b.className="i-burst";b.style.cssText=`left:${px-30}px;top:${py-30}px;width:60px;height:60px`;document.body.appendChild(b);
b.animate([{transform:"scale(.3)",opacity:1},{transform:"scale(5)",opacity:0}],{duration:900,easing:"ease-out"}).onfinish=()=>b.remove();
for(let i=0;i<24;i++){const g=i/24*6.283,d=rnd(50,140);spark(px,py,Math.cos(g)*d,Math.sin(g)*d,rnd(3,7),rnd(600,1000),Math.random()<.3?"#fde68a":"")}}
skip.addEventListener("click",()=>land(false));
addEventListener("keydown",e=>{if(!over&&(e.key==="Escape"||e.key==="Enter"))land(false)});
setTimeout(()=>land(false),7000);
})();
