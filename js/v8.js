/* v8: عجلة بيجاسوس + رفيق + حركات لعب */
(function(){
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- الحركات العامة ---------- */
$$(".why-grid article,.p,.sites a.sc,.mv>div,.portfolio-links article,.vals>div").forEach((e,i)=>{e.classList.add("rv","stg");e.style.setProperty("--d",i%4);if(i%3==1)e.classList.add("z");if(i%3==2)e.classList.add("f");io.observe(e)});
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".btn");if(!b||rm)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement("i");i.className="rip";i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),650)});
let lastS=0;addEventListener("pointermove",e=>{if(rm||performance.now()-lastS<70)return;lastS=performance.now();const s=document.createElement("i");s.className="spk";s.textContent="✦";s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${rnd(-30,30)}px;--y:${rnd(14,48)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),900)},{passive:true});
})();
