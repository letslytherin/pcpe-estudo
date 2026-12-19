/* aplica a cor antes de desenhar a página; guarda só neste aparelho */
(function(){
const R=document.documentElement,K='pcpe-cor',orig=R.getAttribute('data-theme');
function ap(c){
  const pb=c==='branco'||c==='preto';
  if(pb){R.setAttribute('data-cor',c);R.setAttribute('data-theme',c==='preto'?'dark':'light');}
  else if(R.hasAttribute('data-cor')){R.removeAttribute('data-cor');if(orig)R.setAttribute('data-theme',orig);else R.removeAttribute('data-theme');}
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=c==='preto'?'#000000':c==='branco'?'#FFFFFF':'#0E1320';
  document.querySelectorAll('.cor [data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===(pb?c:'azul'))));
}
const le=()=>{try{return localStorage.getItem(K)||'azul';}catch(e){return'azul';}};
ap(le());
document.addEventListener('DOMContentLoaded',()=>ap(le()));
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cor [data-k]');if(!b)return;try{localStorage.setItem(K,b.dataset.k);}catch(_){}ap(b.dataset.k);});
})();
