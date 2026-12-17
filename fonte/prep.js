/* ---------- NOTAS: preparação para os simulados de Agente ---------- */
(function(){
const P=window.__prep||[],host=document.getElementById('prep');if(!host||!P.length)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=0,tudo=false;
function cap(id){const C=window.__crono;if(!C)return null;for(const wk of C.weeks)for(const it of wk.items)if(it.id===id)return{w:wk.w,d:it.d,c:it.c,ok:!!C.done[id]};return null;}
function render(){
  const s=P[cur],L=s.l.map(x=>({n:x[1],a:x[2],id:x[0],k:cap(x[0])})).filter(x=>x.k);
  const tot=L.reduce((a,x)=>a+x.n,0),ok=L.reduce((a,x)=>a+(x.k.ok?x.n:0),0);
  const falta=L.filter(x=>!x.k.ok).sort((a,b)=>b.n-a.n||a.k.w-b.k.w),feitos=L.filter(x=>x.k.ok);
  const row=x=>`<div class="pp-row"><span><b>${esc(x.a)}</b><small>${esc(x.k.d)} · ${x.n} ${x.n>1?'questões':'questão'}</small></span>${x.k.ok?'<i class="pp-ok">estudado ✓</i>':`<button type="button" data-ppsem="${x.k.w}" data-ppid="${x.id}">Semana ${x.k.w} ▸</button>`}</div>`;
  const V=tudo?falta:falta.slice(0,6);
  host.innerHTML=`<div class="er-filt pp-tabs">${P.map((p,i)=>`<button type="button" data-pp="${i}" aria-pressed="${i===cur}">${esc(p.t)}</button>`).join('')}</div>
  <p class="pp-q"><b>Quando:</b> ${esc(s.q)}</p><p class="xsmall">${esc(s.s)}</p>
  <div class="bar" role="img" aria-label="${ok} de ${tot}"><i style="width:${tot?ok/tot*100:0}%"></i></div>
  <p class="xsmall"><b>${ok} de ${tot}</b> questões mapeadas são de capítulos que você já marcou como feitos.</p>
  ${falta.length?`<h3 class="pp-h">Falta estudar, do que mais cai para o que menos cai</h3>${V.map(row).join('')}${falta.length>6?`<button type="button" class="xbtn2" data-ppmais>${tudo?'Mostrar menos':'Ver os outros '+(falta.length-6)}</button>`:''}`:'<p>Você já estudou tudo o que foi mapeado aqui.</p>'}
  ${feitos.length?`<details class="xmore"><summary>Já estudados (${feitos.length})</summary>${feitos.map(row).join('')}</details>`:''}`;
}
host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pp!=null){cur=+b.dataset.pp;tudo=false;render();}
  else if('ppmais' in b.dataset){tudo=!tudo;render();}
  else if(b.dataset.ppsem){window.__tab('crono');const w=document.getElementById('semana-'+b.dataset.ppsem);if(w){w.open=true;const i=w.querySelector(`[data-id="${b.dataset.ppid}"]`)||w;requestAnimationFrame(()=>i.scrollIntoView({block:'center'}));}}});
document.getElementById('tb-notas').addEventListener('click',render);
render();setTimeout(render,1500);
})();
