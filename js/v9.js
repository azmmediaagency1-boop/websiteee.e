/* v9: لمسات لعب وحركة في الموقع كله (بدون ما تأثر على المحتوى) */
(function(){
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,rnd=(a,b)=>a+Math.random()*(b-a),touch=matchMedia("(hover:none)").matches;
/* ---------- عدّادات الأرقام ---------- */
const cnt=$$(".stats b");
if(cnt.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||"",d=rm?1:1400,t0=performance.now();
(function f(t){const u=Math.min(1,(t-t0)/d),v=Math.round(n*(1-Math.pow(1-u,3)));el.textContent=v+(u>=1?s:"");if(u<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});cnt.forEach(c=>so.observe(c));
$$(".stats>div").forEach((d,i)=>{d.classList.add("rv","z","stg");d.style.setProperty("--d",i);io.observe(d)})}
/* ---------- نجوم صغيرة مع كل لمسة ---------- */
if(!rm)document.addEventListener("pointerdown",e=>{if(e.target.closest("input,textarea,select,dialog,.rwd"))return;
const em=["✦","✨","⭐","💜"];for(let i=0;i<(touch?6:4);i++){const s=document.createElement("i"),a=rnd(0,6.283),d=rnd(26,64);s.className="tps";s.textContent=em[i%4];
s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-14}px;font-size:${rnd(10,18)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),760)}},{passive:true});
/* ---------- بيجاسوس في الهيرو: لمسة + ميلان مع الماوس ---------- */
const hm=$(".hero-mascot"),mas=$(".hero .mas");
if(hm&&mas){const b=document.createElement("div");b.className="hbub";mas.appendChild(b);
const L=["هلا والله! 🦄","جاهز تطير بعلامتك؟ ✨","اضغط على العب واكسب 🎡","أنا بيجاسوس، صاحب الشركة! 😎","لفّة مجانية كل يوم! 🎁","خلّنا نكبّر مشروعك 🚀"];let li=0,bto=0;
const say=t=>{b.textContent=t;b.classList.add("on");clearTimeout(bto);bto=setTimeout(()=>b.classList.remove("on"),2600)};
mas.addEventListener("click",()=>{hm.classList.remove("hop");void hm.offsetWidth;hm.classList.add("hop");say(L[li++%L.length]);
for(let i=0;i<8;i++){const h=document.createElement("i");h.className="hrt";h.textContent=["💜","✨","⭐"][i%3];h.style.cssText=`left:${rnd(25,75)}%;--x:${rnd(-70,70)}px;animation-delay:${i*.05}s`;mas.appendChild(h);setTimeout(()=>h.remove(),1500)}});
setTimeout(()=>say(L[0]),3600);
if(!touch&&!rm)mas.addEventListener("pointermove",e=>{const r=mas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;mas.style.setProperty("--rx",(-y*10)+"deg");mas.style.setProperty("--ry",(x*14)+"deg")}),mas.addEventListener("pointerleave",()=>{mas.style.setProperty("--rx","0deg");mas.style.setProperty("--ry","0deg")});
/* أيقونات تدور حوالين بيجاسوس */
const orb=document.createElement("div");orb.className="orbit";orb.setAttribute("aria-hidden","true");orb.innerHTML=["📈","💡","🎯","🎨","📱","✨"].map((e,i)=>`<i style="--k:${i/6}">${e}</i>`).join("");mas.appendChild(orb)}
/* ---------- أزرار مغناطيسية على الكمبيوتر ---------- */
if(!touch&&!rm)$$(".btn:not(.spin)").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+"px "+((e.clientY-r.top-r.height/2)*.25)+"px"});b.addEventListener("pointerleave",()=>b.style.translate="")});
/* ---------- نجوم عايمة قابلة للفرقعة في قسم اللعب ---------- */
const fl=$("#play .fl");
if(fl){fl.style.pointerEvents="none";fl.innerHTML=Array.from({length:(touch?10:16)},(_,i)=>`<i style="left:${rnd(3,95)}%;top:${rnd(3,95)}%;font-size:${rnd(16,34)}px;--t:${rnd(5,11)}s;--dl:${rnd(0,4)}s">${["✦","🎁","⭐","💜","🎡","✨","🍀","👑"][i%8]}</i>`).join("")}
/* ---------- رفيق بيجاسوس العايم ---------- */
const bd=document.createElement("a");bd.className="buddy";bd.href="#play";bd.setAttribute("aria-label","العب مع بيجاسوس");bd.innerHTML='<span class="h"></span><img src="assets/pegasus-face.webp" alt="" width="64" height="64">';document.body.appendChild(bd);
const bs=bd.firstChild,tips=["العب معايا واكسب خصم! 🎡","لفّة مجانية كل يوم 🎁","تعالى نلعب! 🦄","ممكن تكسب 50%! 👑"];let ti=0,bo=0;
const show=t=>{bs.textContent=t;bs.classList.remove("h");clearTimeout(bo);bo=setTimeout(()=>bs.classList.add("h"),3800)};
const pl=$("#play");let inPlay=false;if(pl)new IntersectionObserver(es=>{inPlay=es[0].isIntersecting;bd.classList.toggle("away",inPlay)},{threshold:.12}).observe(pl);
setInterval(()=>{if(document.hidden||inPlay||(window.rwdOpen))return;show(tips[ti++%4])},9000);setTimeout(()=>{if(!inPlay)show(tips[0])},7000);
/* ---------- ظهور عناوين الأقسام المتداخلة ---------- */
$$(".pg-head h2").forEach(h=>io.observe(h));
/* ---------- بطاقات العملاء: ظهور بنط ---------- */
$$("#grid .cl").forEach((c,i)=>{c.style.setProperty("--d",i%4)});
/* ---------- تظليل شريط التقدم بالنجوم: حركة خفيفة للأقسام عند الدخول ---------- */
if(!rm){const sec=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle("vis",e.isIntersecting)}),{threshold:.08});$$("section").forEach(s=>sec.observe(s))}
})();
