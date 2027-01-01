let cx=-999,cyy=-999;
const layers=[...document.querySelectorAll('[data-s]')];
function par(){if(!calm)layers.forEach(l=>l.style.translate=`${mx*l.dataset.s*120}px ${scrollY*l.dataset.s}px`);
document.querySelectorAll('section>div').forEach(e=>{if(!calm&&!e.parentNode.classList.contains('hero'))e.style.translate=`0 ${(e.parentNode.getBoundingClientRect().top)*.12}px`})}
function type(el){const full=el.textContent,ch=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(full)].map(s=>s.segment):[...full];el.setAttribute('aria-label',full);let k=0;
const id=el.run=(el.run||0)+1;const tick=()=>{if(el.run!==id)return;k++;el.innerHTML='';const a=document.createElement('span'),b=document.createElement('span');a.textContent=ch.slice(0,k).join('');b.textContent=ch.slice(k).join('');b.style.opacity=0;if(k<ch.length){a.className='cur';el.append(a,b);setTimeout(tick,el.tagName==='P'?18:55)}else el.textContent=full};tick()}
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{const d=e.target;if(!e.isIntersecting){d.seen=false;return}if(d.seen||e.intersectionRatio<.3)return;d.seen=true;const[t,p]=e.target.children;type(t);clearTimeout(d.wait);p.run=(p.run||0)+1;d.wait=setTimeout(()=>{},t.textContent.length*55+150)}),{threshold:[0,.3]});document.querySelectorAll('section>div').forEach(d=>io.observe(d))}
addEventListener('resize',size);addEventListener('pointermove',e=>{cx=e.clientX;cyy=e.clientY;if(!calm){mx=e.clientX/W-.5;my=e.clientY/H-.5}});
const hi=['నమస్కారం','नमस्ते','வணக்கம்','নমস্কার','ನಮಸ್ಕಾರ','Hello'];let hn=0;if(!calm)setInterval(()=>{const e=document.getElementById('rot');e.classList.add('out');setTimeout(()=>{e.textContent=hi[hn=(hn+1)%6];e.classList.remove('out')},400)},2200);
