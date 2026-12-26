/* Filters on the homepage, and movement that starts when something scrolls into
   view. Every element is visible without this file; html.anim (set in BaseHead,
   never under reduced motion) is what hides things first. */
(()=>{
const $=q=>[...document.querySelectorAll(q)],moving=document.documentElement.classList.contains('anim'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const b=$('.flt button'),t=$('.tile');
b.forEach(x=>x.onclick=()=>{const was=new Map(t.filter(e=>!e.hidden).map(e=>[e,e.getBoundingClientRect()]));
b.forEach(y=>y.setAttribute('aria-pressed',y===x));t.forEach(e=>e.hidden=x.dataset.f!=='all'&&!e.dataset.k.split(' ').includes(x.dataset.f));
const s=document.getElementById('flt-status');if(s)s.textContent=`Showing ${t.filter(e=>!e.hidden).length} of ${t.length} projects`;
if(!moving)return;t.filter(e=>!e.hidden).forEach(e=>{const o=was.get(e),n=e.getBoundingClientRect();e.getAnimations().forEach(a=>a.cancel());
e.animate(o?[{transform:`translate(${o.left-n.left}px,${o.top-n.top}px)`},{transform:'none'}]:[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:o?380:260,easing:'cubic-bezier(.3,.8,.3,1)'})})});
if(moving){
const hero=document.querySelector('.hero'),L=$('.hey i');
if(hero)(async()=>{await Promise.race([document.fonts.ready,wait(600)]);await wait(350);
for(let i=0;i<L.length;i++){L[i].classList.add('on');await wait(i===2?170:85+(i*37)%60)}
hero.classList.add('ready')})();
const once=(els,cls,th)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(cls);o.unobserve(e.target)}}),{threshold:th});els.forEach(e=>o.observe(e))};
const parts=$('.hi,.quick,.talk');parts.forEach(e=>e.classList.add('see'));once(parts,'in',.25);
const bars=$('.bars');bars.forEach(e=>e.classList.add('see'));once(bars,'in',.4);
once($('.solved li'),'in',.7);
let turn=Promise.resolve();const cards=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cards.unobserve(e.target);turn=turn.then(()=>{e.target.classList.add('in');return wait(420)})}),{threshold:.3});$('.do .c li').forEach(e=>cards.observe(e));
const pics=$('.pic');once(pics,'play',.6);
$('.tile').forEach(e=>e.addEventListener('pointerenter',v=>{if(v.pointerType!=='mouse')return;const p=e.firstElementChild;if(p.getAnimations({subtree:true}).some(a=>a.playState==='running'))return;p.classList.remove('play');void p.offsetWidth;p.classList.add('play')}))}
})();
