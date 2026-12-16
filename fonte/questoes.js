/* ---------- aba Questões: cada item do edital com link do Gran já filtrado ---------- */
(function(){
const $=id=>document.getElementById(id);
const GQ=window.__gq||{},C=window.__crono;if(!$('gq-list')||!C)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CURTO={'Direito Constitucional':'Constitucional','Direito Administrativo':'Administrativo','Direito Penal':'Penal','Direito Processual Penal':'Processo Penal','Legislação Estadual':'Leg. Estadual','Contabilidade Geral':'Contabilidade','Raciocínio Lógico':'Raciocínio Lógico'};
const ITEMS=[];const seen=new Set();
C.weeks.forEach(wk=>wk.items.forEach(it=>{if(it.kind!=='cap'||seen.has(it.id)||!GQ[it.id])return;seen.add(it.id);
  ITEMS.push({id:it.id,d:it.d,c:String(it.c||''),a:String(it.a||''),n:GQ[it.id][1]});}));
const DISC=[...new Set(ITEMS.map(i=>i.d))];
let st={f:{}},ready=false,ord='rank',disc='';
const sdoc=window.__st?window.__st.docStore('progresso/questoes',v=>{st={f:{},...(v||{})};if(ready)render();}):{set(o){st={...st,...o};}};
try{const v=JSON.parse(localStorage.getItem('pcpe-gq-view')||'{}');ord=v.o||ord;disc=v.d||'';}catch(e){}
const pref=()=>window.__gqPref?window.__gqPref():{me:true,pol:false,nr:true};
function savePref(){const p={v:2,me:$('gq-me').checked,pol:$('gq-pol').checked,nr:$('gq-nr').checked,hide:$('gq-hide').checked};try{localStorage.setItem('pcpe-gq-pref',JSON.stringify(p));}catch(e){}}
function row(it,rank,max){
  const url=window.__gqUrl?window.__gqUrl(it.id):'';const ok=!!st.f[it.id];
  const n=it.n,w=n==null?0:Math.max(3,Math.round(n/max*100));
  const lvl=n==null?'':n>=150?'muito':n>=50?'medio':'pouco';
  const lab=n==null?'sem contagem (o Gran não separa esse assunto)':`${n.toLocaleString('pt-BR')} ${n===1?'questão':'questões'} da Cebraspe na segurança pública`;
  return `<article class="gq-row${ok?' ok':''}" data-id="${it.id}">
    <div class="gq-n" aria-hidden="true">${rank}</div>
    <div class="gq-b">
      <div class="gq-meta">${esc(CURTO[it.d]||it.d)} · item ${esc(it.c.split(' ')[0].replace(/\.$/,''))}${lvl==='muito'?' <span class="gq-hot">cai muito</span>':''}</div>
      <div class="gq-t">${esc(it.c.replace(/^\d+\.\s*/,''))}</div>
      ${it.a?`<div class="gq-a">${esc(it.a)}</div>`:''}
      <div class="gq-bar ${lvl}" role="img" aria-label="${esc(lab)}"><span style="width:${w}%"></span></div>
      <div class="gq-c">${esc(lab)}</div>${GQ[it.id]&&GQ[it.id][3]?`<div class="gq-c">${esc(GQ[it.id][3])}</div>`:''}
      <div class="gq-acts">${url?`<a class="gq-go" href="${esc(url)}" target="_blank" rel="noopener">Resolver no Gran ↗</a>`:''}<button type="button" class="gq-ok" data-ok="${it.id}" aria-pressed="${ok}">${ok?'✓ Fiz em '+esc(String(st.f[it.id]).slice(8,10)+'/'+String(st.f[it.id]).slice(5,7)):'Marcar que fiz'}</button></div>
    </div></article>`;
}
function render(){
  document.querySelectorAll('#gq-seg [data-o]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===ord));
  $('gq-disc').innerHTML=['',...DISC].map(d=>`<button type="button" data-d="${esc(d)}" aria-pressed="${d===disc}">${d?esc(CURTO[d]||d):'Todas'}</button>`).join('');
  const hide=$('gq-hide').checked;
  let L=ITEMS.filter(i=>(!disc||i.d===disc)&&!(hide&&st.f[i.id]));
  const byN=(a,b)=>(b.n==null?-1:b.n)-(a.n==null?-1:a.n);
  let html='';const max=Math.max(1,...L.map(i=>i.n||0));
  if(ord==='rank'){L.sort(byN);html=L.map((it,k)=>row(it,k+1,max)).join('');}
  else{const tot=d=>L.filter(i=>i.d===d).reduce((s,i)=>s+(i.n||0),0);DISC.filter(d=>!disc||d===disc).sort((a,b)=>tot(b)-tot(a)).forEach(d=>{const G=L.filter(i=>i.d===d).sort(byN);if(!G.length)return;const tot=G.reduce((s,i)=>s+(i.n||0),0);
    html+=`<h3 class="gq-h">${esc(d)} <small>${tot.toLocaleString('pt-BR')} questões</small></h3>`+G.map((it,k)=>row(it,k+1,Math.max(1,...G.map(i=>i.n||0)))).join('');});}
  $('gq-list').innerHTML=html||'<p class="fd-empty">Nada para mostrar com esses filtros.</p>';
  const feitos=ITEMS.filter(i=>st.f[i.id]).length;
  $('gq-info').textContent=`${ITEMS.length} itens do edital · ${feitos} já feitos. Contagem tirada do Gran em 26/11/2026.`;
}
const p=pref();$('gq-me').checked=p.me;$('gq-pol').checked=p.pol;$('gq-nr').checked=p.nr;
try{$('gq-hide').checked=!!(JSON.parse(localStorage.getItem('pcpe-gq-pref')||'{}')||{}).hide;}catch(e){}
['gq-me','gq-pol','gq-nr','gq-hide'].forEach(k=>$(k).addEventListener('change',()=>{savePref();render();}));
const keepView=()=>{try{localStorage.setItem('pcpe-gq-view',JSON.stringify({o:ord,d:disc}));}catch(e){}};
$('gq-seg').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;ord=b.dataset.o;keepView();render();});
$('gq-disc').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;disc=b.dataset.d;keepView();render();});
$('gq-list').addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(!b)return;const id=b.dataset.ok,f={...st.f};
  if(f[id])delete f[id];else{const d=new Date();f[id]=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  st={...st,f};sdoc.set({f});render();});
ready=true;render();
})();
