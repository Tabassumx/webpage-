addEventListener('scroll',()=>{c.style.opacity=Math.max(0,Math.min(1,($('first').getBoundingClientRect().top/innerHeight-.4)/.6))},{passive:true});
const items=[...document.querySelectorAll('.block>small,.block>h2,.block>p,.card')];
const see=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.05});
items.forEach(e=>{e.classList.add('fx');e.style.transitionDelay=([...e.parentNode.children].indexOf(e)%3)*.12+'s';see.observe(e)});
function float(){if(calm)return;document.querySelectorAll('.block').forEach(b=>{const d=(b.getBoundingClientRect().top)/innerHeight;b.querySelectorAll(':scope>h2').forEach(e=>e.style.translate=`${d*-60}px 0`);
if(innerWidth>760)b.querySelectorAll('.card').forEach((e,k)=>{const r=b.querySelector('.grid').getBoundingClientRect();e.style.setProperty('translate',`0 ${(r.top+r.height/2-innerHeight/2)/innerHeight*[20,60,35][k%3]}px`,'important')})})}
addEventListener('scroll',float,{passive:true});float();
