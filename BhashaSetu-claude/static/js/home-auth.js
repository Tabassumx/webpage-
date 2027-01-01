const $=id=>document.getElementById(id);let mode='up';
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>location.hash=b.dataset.open==='up'?'signup':'login');
function route(){const n=location.hash.slice(1);if(n!=='login'&&n!=='signup'){if(dlg.open)dlg.close();return}
const up=n==='signup';mode=up?'up':'in';$('kick').textContent=up?'Join The Platform':'Secure Sign-in';$('dt').textContent=up?'Create your account':'Sign in to your account';
$('intro2').textContent=up?'Complete your profile and select your classroom role.':'Enter your credentials to continue to your workspace.';
document.querySelectorAll('.pane .up').forEach(e=>e.hidden=!up);document.querySelectorAll('.pane .in').forEach(e=>e.hidden=up);
$('pw').placeholder=up?'Min. 8 characters':'Enter your password';$('pw').value=$('pw2').value=$('msg').textContent='';$('go').textContent=up?'Create Account':'Login';$('sw').textContent=up?'Already have an account? Sign in':'Don’t have an account? Create an account';$('sw').href=up?'#login':'#signup';if(!dlg.open)dlg.showModal()}
const home=()=>{history.replaceState(null,'',location.pathname+location.search);if(dlg.open)dlg.close()};
$('x').onclick=home;dlg.oncancel=home;addEventListener('hashchange',route);route();
$('forgot').onclick=()=>$('msg').textContent='Password reset isn’t connected yet.';
$('go').onclick=async()=>{const up=mode==='up',tell=t=>$('msg').textContent=t,email=$('em').value.trim(),password=$('pw').value,role=document.querySelector('[name=role]:checked');
if(up&&!role)return tell('Select your role.');if(up&&$('nm').value.trim().length<2)return tell('Enter your full name.');
if(!email||!$('em').checkValidity())return tell('Enter a valid email.');if(!password)return tell('Enter your password.');
if(up&&(password.length<8||!/[a-z]/i.test(password)||!/\d/.test(password)||!/[^a-z0-9]/i.test(password)))return tell('Use 8+ characters with letters, numbers and symbols.');
if(up&&password!==$('pw2').value)return tell('Passwords don’t match.');if(up&&!$('ok').checked)return tell('Please tick the notice box.');tell('Please wait…');
try{const r=await fetch('/api/auth/'+(up?'register':'login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(up?{fullName:$('nm').value.trim(),email,password,role:role.value}:{email,password,rememberMe:$('rem').checked})});const j=await r.json();
if(!r.ok)return tell(typeof j.detail==='string'?j.detail:j.message||'That didn’t work. Check your details.');
location.href='/static/'+(String((j.user||j).role).toLowerCase()==='teacher'?'teacher':'student')+'.html'}catch(e){tell('Can’t reach the server from this preview. Sign-in works inside the app.')}};
