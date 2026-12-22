/* No Android, pede que o link do Gran abra no aplicativo; se ele não aceitar, o Chrome usa o endereço normal */
(function(){
const K='pcpe-gran',UA=navigator.userAgent,AND=(/Android/.test(UA)||(/Linux/.test(UA)&&navigator.maxTouchPoints>1))&&!/Firefox/.test(UA)&&window.top===window&&!/claude/.test(location.hostname);
const PK={'www.grancursosonline.com.br':'app.grancursosonline.com.br','questoes.grancursosonline.com.br':'br.com.grancursosonline.questoes.app'};
const le=()=>{try{return localStorage.getItem(K)||'app';}catch(e){return'app';}};
function link(u){
  let x;try{x=new URL(u);}catch(e){return u;}
  const p=PK[x.hostname];if(x.protocol!=='https:'||!p||!AND||le()!=='app')return u;
  x.hash='';
  return'intent://'+x.href.slice(8)+'#Intent;scheme=https;package='+p+';S.browser_fallback_url='+encodeURIComponent(x.href)+';end';
}
window.__granLink=link;
const ab=window.open.bind(window);
window.open=(u,...r)=>ab(typeof u==='string'?link(u):u,...r);
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]');
  if(a){const u=a.getAttribute('href'),n=link(u);if(n!==u){a.setAttribute('href',n);setTimeout(()=>a.setAttribute('href',u),800);}return;}
  const b=e.target.closest&&e.target.closest('[data-gran]');if(b){try{localStorage.setItem(K,b.dataset.gran);}catch(_){}pinta();}
},true);
function pinta(){document.querySelectorAll('[data-gran]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gran===le())));const c=document.getElementById('gran-card');if(c)c.hidden=!AND;}
document.addEventListener('DOMContentLoaded',pinta);
})();
