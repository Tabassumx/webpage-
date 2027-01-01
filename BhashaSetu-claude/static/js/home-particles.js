const c=document.getElementById('c'),g=c.getContext('2d'),R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=innerWidth<760?1800:3600;let W,H,mx=0,my=0,S=[];
function size(){const d=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
function make(f){return Array.from({length:N},(_,i)=>f(i,i/N))}
function glyph(ch){const o=document.createElement('canvas');o.width=o.height=200;const x=o.getContext('2d');x.font="700 150px 'Noto Sans Telugu','Noto Sans Devanagari',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText(ch,100,105);
const d=x.getImageData(0,0,200,200).data,p=[];for(let y=0;y<200;y+=2)for(let i=0;i<200;i+=2)if(d[(y*200+i)*4+3]>128)p.push([(i-100)/75,(y-100)/75]);
return make(()=>{const q=p[R()*p.length|0]||[0,0];return[q[0]+R()*.02,q[1]+R()*.02,(R()-.5)*.3]})}
function build(){
S=[make((i)=>{const u=(i%450)/450*6.2832,v=(i/450|0)/(N/450)*6.2832+u*3,r=1+.45*Math.cos(3*u),tb=.2;
return[r*Math.cos(2*u)*.82+tb*Math.cos(v)*Math.cos(2*u),r*Math.sin(2*u)*.82+tb*Math.cos(v)*Math.sin(2*u),.5*Math.sin(3*u)+tb*Math.sin(v)]}),
make((i,t)=>{const r=Math.floor(i%30)/29-.5,x=((i/30|0)/(N/30))*3-1.5;return[x,Math.sin(x*5+r*4)*.45*Math.cos(x),r*1.6]}),
glyph('అ'),glyph('अ'),
make((i)=>{const k=i%10,s=k%2?.3:-.3,u=R(),x=u*3.2-1.6,cab=v=>Math.abs(v)<.8?.3-.95*(v/.8)**2:-.65+.95*Math.min(1,(Math.abs(v)-.8)/.8);
if(k<3)return[x,.3,s+(R()-.5)*.05];if(k<6)return[x,cab(x),s];if(k<8){const v=Math.round(x*9)/9;return[v,cab(v)+R()*(.3-cab(v)),s]}return[(R()<.5?-.8:.8)+(R()-.5)*.06,R()*1.3-.7,s]})]}
const stops=[[26,95,220],[214,55,75],[196,122,0],[20,135,75]];
const col=Array.from({length:48},(_,i)=>{const u=i/47*3,k=Math.min(2,u|0),f=u-k;return`rgb(${stops[k].map((v,j)=>Math.round(v+(stops[k+1][j]-v)*f))})`});
function draw(ms){if(innerWidth!==W||innerHeight!==H)size();
const sec=document.querySelectorAll('section'),mid=scrollY+H/2;let i=0;const m=[...sec].map(s=>s.offsetTop+s.offsetHeight/2);
while(i<S.length-2&&mid>m[i+1])i++;
let t=Math.max(0,Math.min(1,(mid-m[i])/(m[i+1]-m[i])));t=Math.max(0,Math.min(1,(t-.2)/.6));t=t*t*(3-2*t);
const a=S[i],b=S[i+1],burst=calm?0:Math.sin(t*Math.PI),time=calm?0:ms/1000;
const flat=(i+t>1.4),ang=(flat?Math.sin(time*.35)*.2:time*.1+i+t)+mx*.4,ca=Math.cos(ang),sa=Math.sin(ang);
const wide=W>760,side=[1,-1,1,-1,0],off=wide?(side[i]*(1-t)+side[i+1]*t)*W*.2:0,sc=Math.min(W*(wide?.19:.28),H*.26),cy=H*(!wide?(i+t<.5?.23:.34):i+t>3.5?.36:.5);
g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.globalCompositeOperation='source-over';par();
for(let n=0;n<N;n++){const p=a[n],q=b[n],j=Math.sin(n*12.9)*burst*.35;
let x=p[0]+(q[0]-p[0])*t+j*Math.cos(n),y=p[1]+(q[1]-p[1])*t+j*Math.sin(n*3),z=p[2]+(q[2]-p[2])*t+j;
if(!calm)y+=Math.sin(time*2+n)*.008;
const X=x*ca-z*sa,Z=x*sa+z*ca,f=3/(3+Z+my*y*.3),s=Math.max(.6,(1.9-Z)*f);
g.globalAlpha=Math.max(.15,Math.min(1,.75-Z*.3));let px=W/2+off+X*sc*f,py=cy+y*sc*f;const dx=px-cx,dy=py-cyy,d=Math.hypot(dx,dy);if(!calm&&d<110&&d>0){px+=dx/d*(110-d)*.5;py+=dy/d*(110-d)*.5}
g.fillStyle=col[Math.max(0,Math.min(47,(x+y*.4+1.3)/2.6*47|0))];g.beginPath();g.arc(px,py,Math.max(.6,s*.75),0,7);g.fill()}
if(i===0&&t<1){g.textAlign='center';g.textBaseline='middle';['అ','क','த','ব','ಕ','മ','ગ','A'].forEach((l,k)=>{const q=time*.22+k*.7854,z=Math.sin(q),x=W/2+off+Math.cos(q)*sc*1.55,y=cy+z*sc*.42+Math.cos(q)*sc*.3,r=(wide?30:17)*(1+z*.3);
g.globalAlpha=(1-t)*(.55+z*.4);g.fillStyle='#ffffffe6';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#1a5fdc55';g.stroke();g.fillStyle='#172033';g.font=r+"px 'Noto Sans Telugu','Noto Sans Devanagari',sans-serif";g.fillText(l,x,y)})}
g.globalAlpha=1;requestAnimationFrame(draw)}
