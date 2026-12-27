/* ---------- folhas de revisão por item do edital ---------- */
(function(){
const F=window.__folhas||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const L='ABCDE';
const KEY='pcpe-folha-lida';
function lidas(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function marca(id){const o=lidas();if(!o[id]){o[id]=new Date().toISOString().slice(0,10);try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}return o[id];}
const dm=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');};

function miolo(m){
  if(m.tipo==='tabela')return `<div class="fo-box"><h3>${md(m.t)}</h3><div class="fo-tw"><table class="fo-tab"><thead><tr>${m.cab.map(c=>`<th>${md(c)}</th>`).join('')}</tr></thead><tbody>${m.lin.map(r=>`<tr>${r.map(c=>`<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  if(m.tipo==='fluxo')return `<div class="fo-box"><h3>${md(m.t)}</h3><div class="fo-q">${md(m.q)}</div><div class="fo-br">${m.ramos.map(r=>`<div class="fo-b ${r.ok?'fo-yes':'fo-no'}"><b>${md(r.r)}</b>${md(r.txt)}${r.pts?`<ul>${r.pts.map(p=>`<li>${md(p)}</li>`).join('')}</ul>`:''}</div>`).join('')}</div></div>`;
  if(m.tipo==='passos')return `<div class="fo-box"><h3>${md(m.t)}</h3><ol class="fo-passos">${m.lin.map(p=>`<li>${md(p)}</li>`).join('')}</ol></div>`;
  if(m.tipo==='linha')return `<div class="fo-box"><h3>${md(m.t)}</h3>${m.lin.map(r=>`<div class="fo-tl"><span>${md(r[0])}</span><div>${md(r[1])}</div></div>`).join('')}</div>`;
  if(m.tipo==='regua')return `<div class="fo-box"><h3>${md(m.t)}</h3><div class="fo-regua">${m.lin.map(r=>`<div><b>${md(r[0])}</b><span>${md(r[1])}</span></div>`).join('')}</div></div>`;
  if(m.tipo==='macete')return `<div class="fo-box fo-mac"><h3>${md(m.t)}</h3><p>${md(m.txt)}</p></div>`;
  return '';
}
function render(id){
  const f=F[id];const lida=marca(id);
  const nq=f.sim.length;
  return `<div class="fo-sheet">
  <header class="fo-top">
    <div class="fo-kick">${esc(f.area.toUpperCase())} · PC-PE</div>
    <h1>${md(f.titulo)}</h1>
    <p class="fo-lead">${md(f.lead)}</p>
    <div class="fo-badges"><span class="fo-badge fo-gold">Cebraspe · Agente</span><span class="fo-badge">${f.cards.length} cartões · ${nq} questões · ${f.peg.length} pegadinhas</span><span class="fo-badge fo-ok">Conferido na fonte oficial em ${esc(f.conferido)}</span></div>
  </header>
  <div class="fo-pad">
  <section><div class="fo-label">O caminho da revisão</div><ol class="fo-trilha">${f.trilha.map(t=>`<li><strong>${md(t[0])}</strong><span>${md(t[1])}</span></li>`).join('')}</ol></section>
  <section class="fo-seg"><div class="fo-big">Em 30 segundos<small>os 4 números que mais decidem questão</small></div><div class="fo-nums">${f.nums.map(n=>`<div><b>${md(n[0])}</b><span>${md(n[1])}</span></div>`).join('')}</div></section>
  <section><h2 class="fo-h">O que mudou</h2>${f.mudou.length?f.mudou.map(m=>`<div class="fo-mud"><div><span class="fo-lbl">Antes</span><span class="fo-risc">${md(m.antes)}</span></div><div><span class="fo-lbl">Agora</span><span class="fo-agora">${md(m.agora)}</span></div><div><span class="fo-lbl">Como cai</span>${md(m.cobra)}</div></div>`).join(''):''}${f.mudou_nota?`<p class="fo-nota">${md(f.mudou_nota)}</p>`:''}</section>
  <section><h2 class="fo-h">Cartões de revisão</h2><div class="fo-cards">${f.cards.map((c,i)=>`<article class="fo-card">${c.novo?'<span class="fo-novo">NOVO</span>':''}<div class="fo-bar"><span>${String(i+1).padStart(2,'0')}</span>${md(c.t)}</div><div class="fo-body"><div class="fo-ctx">${md(c.ctx)}</div><div class="fo-key">${md(c.key)}</div><ul>${c.pts.map(p=>`<li>${md(p)}</li>`).join('')}</ul>${c.mac?`<div class="fo-macl">Macete: ${md(c.mac)}</div>`:''}<div class="fo-fonte"><b>Fonte:</b> ${md(c.fonte)}</div></div></article>`).join('')}</div></section>
  <section><h2 class="fo-h">Nível avançado</h2><p class="fo-sub">O que mais derruba quem já estudou</p><div class="fo-av">${f.avancado.map((a,i)=>`<div><b>${i+1} · ${md(a[0])}</b><p>${md(a[1])}</p></div>`).join('')}</div></section>
  <section><h2 class="fo-h">Para comparar</h2><div class="fo-miolo">${f.miolo.map(miolo).join('')}</div></section>
  <section><h2 class="fo-h">Pegadinhas da banca</h2><div class="fo-pegs">${f.peg.map(p=>`<div class="fo-peg"><span class="fo-falso">“${md(p[0])}”</span> <span class="fo-verd">Errado.</span> ${md(p[1])}</div>`).join('')}</div></section>
  <section><h2 class="fo-h">Fecho de 1 minuto</h2><div class="fo-fecho"><h3>Repita antes de dormir</h3><ol>${f.fecho.map(x=>`<li>${md(x)}</li>`).join('')}</ol></div>
    <div class="fo-rev"><div><b>D+1 · ${dm(lida,1)}</b><span>Releia o “Em 30 segundos” e o fecho.</span></div><div><b>D+7 · ${dm(lida,7)}</b><span>Refaça o simulado sem olhar o gabarito.</span></div><div><b>D+30 · ${dm(lida,30)}</b><span>Leia só os cartões e as pegadinhas.</span></div></div></section>
  <section><h2 class="fo-h">Simulado · ${nq} questões</h2><p class="fo-sub">Toque na alternativa. O comentário aparece depois.</p><div class="fo-sim">${f.sim.map((q,i)=>`<div class="fo-qq" data-g="${q.g}"><span class="fo-tag">${esc(q.orig||'Inédita, no estilo Cebraspe')}</span><p><b>${i+1}.</b> ${md(q.e)}</p><div class="fo-alts">${q.alts.map((a,k)=>`<button type="button" data-k="${k}"><b>${L[k]})</b> ${md(a)}</button>`).join('')}</div><div class="fo-com" hidden><b>Gabarito: ${L[q.g]}.</b> ${md(q.com)}${q.card?` <span class="fo-cref">Cartão ${esc(q.card)}</span>`:''}</div></div>`).join('')}</div></section>
  ${f.conferir&&f.conferir.length?`<section><h2 class="fo-h">A conferir antes da prova</h2><ul class="fo-conf">${f.conferir.map(x=>`<li>${md(x)}</li>`).join('')}</ul></section>`:''}
  <section><h2 class="fo-h">Fontes</h2><div class="fo-fontes">${f.fontes.map(x=>`<div><span>${esc(x[0])}</span><div>${x[2]?`<a href="${esc(x[2])}" target="_blank" rel="noopener">${md(x[1])} ↗</a>`:md(x[1])}</div></div>`).join('')}</div></section>
  </div>
  <footer class="fo-foot"><div>Estudo <b>PC-PE</b> · Agente</div><div>Material próprio · texto de lei conferido no Planalto em ${esc(f.conferido)}</div></footer>
  </div>`;
}
let ov=null,ultimoFoco=null;
function abre(id){
  if(!F[id])return;
  ultimoFoco=document.activeElement;
  if(!ov){ov=document.createElement('div');ov.id='folha';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Folha de revisão');document.body.appendChild(ov);
    ov.addEventListener('click',ev=>{
      if(ev.target.closest('.fo-x')){fecha();return;}
      const b=ev.target.closest('.fo-alts button');if(!b)return;
      const q=b.closest('.fo-qq');if(q.classList.contains('feito'))return;
      const g=+q.dataset.g,k=+b.dataset.k;q.classList.add('feito');
      q.querySelectorAll('.fo-alts button').forEach((x,j)=>{x.disabled=true;if(j===g)x.classList.add('certa');else if(j===k)x.classList.add('errada');});
      q.querySelector('.fo-com').hidden=false;
    });
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&ov&&!ov.hidden)fecha();});
  }
  ov.innerHTML=`<button type="button" class="fo-x" aria-label="Fechar a folha">✕ Fechar</button>`+render(id);
  ov.hidden=false;ov.scrollTop=0;document.documentElement.classList.add('fo-aberta');
  ov.querySelector('.fo-x').focus();
  try{history.pushState({folha:id},'')}catch(e){}
}
function fecha(fromPop){if(!ov||ov.hidden)return;ov.hidden=true;document.documentElement.classList.remove('fo-aberta');if(ultimoFoco&&ultimoFoco.focus)ultimoFoco.focus();if(!fromPop){try{if(history.state&&history.state.folha)history.back()}catch(e){}}}
window.addEventListener('popstate',()=>fecha(true));
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-folha]');if(!b)return;ev.preventDefault();ev.stopPropagation();abre(b.dataset.folha);},true);
window.__folhaAbre=abre;window.__folhaPecas={miolo};
})();
