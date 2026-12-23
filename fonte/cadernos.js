/* ---------- cadernos de erros por disciplina + leitura da noite ---------- */
(function(){
const $=id=>document.getElementById(id),CA=window.__cadernos||[],E=window.__errApi,C=window.__crono,F=window.__folhas||{};
if(!$('cad')||!$('noite')||!E||!C||!window.__st)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=(n,a,b)=>n+' '+(n===1?a:b),curto=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral','');
let RX=null;const raio=q=>{if(!RX||!RX.n){RX={n:(window.__raiox||[]).length,m:{}};(window.__raiox||[]).forEach(x=>{RX.m[x.q]=x;});}return RX.m[q];};
const hoje=()=>C.hojeISO?C.hojeISO():new Date().toISOString().slice(0,10);
const CAP={};C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap')CAP[i.d+'|'+String(i.c).split(' ')[0]]=i;}));
const nome=c=>String(c.c).replace(/^\d+[ab]?\.\s*/,'');
/* data do lote em que o erro entrou: "(22/12)" vira 2026-12-22 */
const quando=e=>{if(e.dt)return e.dt;const m=/(\d\d)\/(\d\d)/.exec(e.o||'');return m?(+m[2]>=9?'2026':'2027')+'-'+m[2]+'-'+m[1]:'';};
const dm=d=>d?d.slice(8)+'/'+d.slice(5,7):'';
let le={},pronto=false;
const doc=window.__st.docStore('progresso/leitura',v=>{le=v||{};if(pronto)cartoes();});
function erros(){const v={},rx=(()=>{try{return JSON.parse(localStorage.getItem('pcpe-progresso-raiox')||'{}')||{};}catch(e){return{};}})();
  E.list().forEach(e=>{const k=e.q||e.id,t=(e.s.t||[]);if(v[k])return;v[k]={...e,k,dt:quando(e),card:(window.__cards||{})[e.q],rx:e.rx||raio(e.q),denovo:!e.ok&&(t[t.length-1]==='x'||(rx[e.q]&&rx[e.q].ok===false))};});
  return Object.values(v);}
function caderno(d,T){const es=(T||erros()).filter(e=>e.disc===d),m={},R=CA.find(x=>x.d===d)||{r:[]};
  const pega=ch=>m[ch]=m[ch]||{ch,cap:CAP[d+'|'+ch],es:[],r:[],rn:0};
  es.forEach(e=>pega(e.ch||'').es.push(e));R.r.forEach((r,i)=>pega(r.ch).r.push({...r,k:d+'|'+r.t}));
  Object.values(m).forEach(c=>{c.pend=c.es.filter(e=>!e.ok).length;c.rn=c.cap&&window.__rod?window.__rod.erradas(c.cap.id):0;c.peso=c.pend+c.rn;c.es.sort((a,b)=>a.ok-b.ok||b.denovo-a.denovo||b.dt.localeCompare(a.dt));});
  return{d,w:R.w||'',es,pend:es.filter(e=>!e.ok).length,ult:es.map(e=>e.dt).sort().pop()||'',caps:Object.values(m).sort((a,b)=>b.peso-a.peso)};}
/* ----- peças da leitura ----- */
const bloco=r=>`<div class="cd-r"><h4>${esc(r.t)}</h4><p>${esc(r.x)}</p>${r.p?`<dl>${r.p.map(p=>`<div><dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd></div>`).join('')}</dl>`:''}</div>`;
function erro(e,aberto){const falsas=e.rx&&e.rx.tipo==='i'?e.rx.o.filter(o=>!o.k):[];
  const certo=e.card?e.card[1]:e.f||'';
  return`<article class="cd-e${e.ok?' ok':''}"><h4>${esc(e.a)}</h4>${e.ok?'<span class="cd-tag v">Já acertei depois</span>':e.denovo?'<span class="cd-tag">Errei de novo</span>':''}
    ${e.card?`<p class="cd-q">${esc(e.card[0])}</p>`:''}
    ${falsas.map(o=>`<p class="cd-x"><b>Parece certo, mas é errado</b><span>${esc(o.t)}</span>${esc(o.w)}</p>`).join('')}
    ${certo?`<p class="cd-c"><b>O correto</b>${esc(certo)}</p>`:'<p class="cd-q">Ainda sem explicação. Refaça a questão e leia a folha deste capítulo.</p>'}
    ${e.rx&&e.rx.x?(aberto?`<p class="cd-k"><b>Como para uma criança</b>${esc(e.rx.x)}</p>`:`<details><summary>Como para uma criança</summary><p>${esc(e.rx.x)}</p></details>`):''}</article>`;}
function acoes(cap){if(!cap)return'';const u=window.__gqUrl?window.__gqUrl(cap.id):'';
  return`<div class="cd-b">${F[cap.id]?`<button type="button" data-folha="${cap.id}">Folha de revisão</button>`:''}${window.__bancoCap&&window.__bancoCap(cap.id)?`<button type="button" data-bqcap="${cap.id}">Questões de prova (${window.__bancoCap(cap.id)})</button>`:''}${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Praticar no Gran ↗</a>`:''}</div>`;}
function pagina(d){const c=caderno(d),nov=c.es.filter(e=>!e.ok&&e.dt&&e.dt===c.ult).slice(0,5),max=Math.max(1,...c.caps.map(x=>x.peso));
  return`<header><p class="cd-kk">Caderno de erros</p><h2>${esc(d)}</h2><p class="cd-s">${pl(c.pend,'erro para vencer','erros para vencer')}${c.ult?' · último em '+dm(c.ult):''}</p></header>
   ${c.w?`<div class="cd-w"><b>Onde você mais escorrega</b><p>${esc(c.w)}</p></div>`:''}
   <nav class="cd-n" aria-label="Capítulos deste caderno">${c.caps.map((x,i)=>`<button type="button" data-cdir="${i}"><span>${esc(x.cap?nome(x.cap):'Outros')}</span><i style="width:${Math.round(100*x.peso/max)}%"></i><b>${x.peso}</b></button>`).join('')}</nav>
   ${nov.length?`<section><h3>Os mais novos</h3>${nov.map(e=>erro(e)).join('')}</section>`:''}
   ${c.caps.map((x,i)=>{const res=x.es.filter(e=>!nov.includes(e));return`<section id="cd-c${i}"><h3>${esc(x.cap?nome(x.cap):'Outros')}</h3><p class="cd-s">${pl(x.pend,'erro no caderno','erros no caderno')}${x.rn?' · '+x.rn+' nas últimas rodadas':''}</p>
     ${x.r.map(bloco).join('')}${acoes(x.cap)}
     ${res.length?`<details class="cd-t"${x.r.length?'':' open'}><summary>${x.r.length?'Ver erro por erro ('+res.length+')':'Erro por erro'}</summary>${res.map(e=>erro(e)).join('')}</details>`:''}</section>`;}).join('')}`;}
/* ----- leitura da noite: poucos blocos, começando pelo que foi estudado e pelo que mais erra ----- */
function escolhe(){const h=hoje();if(le.hoje&&le.hoje.d===h&&le.hoje.r)return le.hoje.r;
  const T=erros(),L=[],est=new Set();
  try{const D=window.__plano.dia();D.p.forEach(p=>{if(D.ok[p.i]&&typeof p.c==='string')est.add(p.c);});}catch(e){}
  CA.forEach(x=>caderno(x.d,T).caps.forEach(c=>c.r.forEach(r=>L.push({k:r.k,d:x.d,u:(le.lido||{})[r.k]||'',p:c.peso+(c.cap&&est.has(c.cap.id)?100:0)}))));
  L.sort((a,b)=>a.u.localeCompare(b.u)||b.p-a.p);
  const out=[],nd={};for(const x of L){if(out.length===4)break;if((nd[x.d]||0)>=2)continue;nd[x.d]=(nd[x.d]||0)+1;out.push(x.k);}
  return out;}
function noite(){const T=erros(),pend=T.filter(e=>!e.ok),ult=pend.map(e=>e.dt).sort().pop()||'';
  const n=Math.floor(Date.parse(hoje())/864e5),lote=pend.filter(e=>e.dt===ult&&(e.card||e.f)),dn=pend.filter(e=>e.denovo&&e.card&&e.dt!==ult);
  const gira=(a,q)=>a.length<=q?a:Array.from({length:q},(_,i)=>a[(n*q+i)%a.length]);
  const es=[...gira(lote,dn.length?2:3),...gira(dn,1)],ks=escolhe(),bl=[];
  ks.forEach(k=>CA.forEach(x=>x.r.forEach(r=>{if(x.d+'|'+r.t===k)bl.push({...r,d:x.d,k});})));
  return{es,bl,ult,feito:!!(le.hoje&&le.hoje.d===hoje()&&le.hoje.ok)};}
function minutos(N){const t=N.bl.map(r=>r.x+(r.p||[]).flat().join(' ')).join(' ')+N.es.map(e=>(e.card||[]).join(' ')+(e.rx&&e.rx.x||'')).join(' ');return Math.max(3,Math.round(t.split(/\s+/).length/150)+1);}
function pagNoite(){const N=noite();
  if(!le.hoje||le.hoje.d!==hoje())doc.set({hoje:{d:hoje(),r:N.bl.map(b=>b.k)}});
  const perg=N.es.filter(e=>e.card).slice(0,3);
  return`<header><p class="cd-kk">Antes de dormir · ${minutos(N)} min</p><h2>Leitura de hoje</h2><p class="cd-s">Só leia, com calma. Não precisa decorar nem marcar nada.</p></header>
   ${N.es.length?`<section><h3>Seus erros mais recentes</h3>${N.es.map(e=>`<p class="cd-d">${esc(curto(e.disc))}</p>`+erro(e,true)).join('')}</section>`:''}
   <section><h3>O que não confundir</h3>${N.bl.map(b=>`<p class="cd-d">${esc(curto(b.d))}</p>`+bloco(b)).join('')}</section>
   ${perg.length?`<section><h3>De olhos fechados</h3><p class="cd-s">Tente lembrar. Toque só se quiser conferir.</p>${perg.map(e=>`<details class="cd-p"><summary>${esc(e.card[0])}</summary><p>${esc(e.card[1])}</p></details>`).join('')}</section>`:''}
   <div class="cd-fim">${N.feito?'<p>Leitura de hoje feita. Boa noite.</p>':'<button type="button" data-cdfim="1">Terminei, boa noite</button>'}</div>`;}
/* ----- janela de leitura ----- */
let ov=null,foco=null,modo='';const TAM=[17,19,21,24];let tam=1;try{const t=localStorage.getItem('pcpe-letra');if(t!==null)tam=Math.min(3,Math.max(0,+t||0));}catch(e){}
function letra(){ov.style.setProperty('--cd-f',TAM[tam]+'px');ov.querySelector('[data-cdl="-1"]').disabled=tam===0;ov.querySelector('[data-cdl="1"]').disabled=tam===3;}
function abre(q){
  if(!ov){ov=document.createElement('div');ov.id='caderno';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);
    ov.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const s=b.dataset;
      if(s.cdx)fecha();
      else if(s.cdl){tam=Math.min(3,Math.max(0,tam+ +s.cdl));try{localStorage.setItem('pcpe-letra',tam);}catch(e){}letra();}
      else if(s.cdir){const e=$('cd-c'+s.cdir);if(e)e.scrollIntoView({block:'start'});}
      else if(s.cdfim){const l={...(le.lido||{})};((le.hoje||{}).r||[]).forEach(k=>{l[k]=hoje();});doc.set({lido:l,hoje:{...(le.hoje||{}),d:hoje(),ok:1}});cartoes();fecha();}});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!ov.hidden&&!document.documentElement.classList.contains('fo-aberta'))fecha();});}
  if(!modo)foco=document.activeElement;modo=q;const nt=q==='noite';ov.className=nt?'nt':'';ov.setAttribute('aria-label',nt?'Leitura de hoje':'Caderno de erros de '+q);
  ov.innerHTML=`<div class="cd-top"><button type="button" data-cdx="1">‹ Voltar</button><span><button type="button" data-cdl="-1" aria-label="Letra menor">A−</button><button type="button" data-cdl="1" aria-label="Letra maior">A+</button></span></div><div class="cd-p1">${nt?pagNoite():pagina(q)}</div>`;
  letra();ov.hidden=false;ov.scrollTop=0;document.documentElement.classList.add('cd-aberta');ov.querySelector('[data-cdx]').focus();
  try{history.pushState({cad:q},'');}catch(e){}
}
function fecha(pop){if(!ov||ov.hidden)return;ov.hidden=true;modo='';document.documentElement.classList.remove('cd-aberta');cartoes();if(foco&&foco.isConnected)foco.focus();if(!pop){try{if(history.state&&history.state.cad)history.back();}catch(e){}}}
window.addEventListener('popstate',ev=>{if(!(ev.state&&ev.state.cad))fecha(true);});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cad]');if(b){ev.preventDefault();abre(b.dataset.cad);}});
/* ----- cartões nas abas ----- */
function cartoes(){
  const N=noite(),T=erros(),D=CA.map(x=>caderno(x.d,T)).sort((a,b)=>b.pend-a.pend),max=Math.max(1,...D.map(d=>d.pend));
  const ir=`<button type="button" class="cd-ir" data-cad="noite"><span><b>Leitura antes de dormir</b><small>${N.feito?'Feita hoje. Toque para reler.':minutos(N)+' min · '+N.es.length+' erros recentes e '+N.bl.length+' assuntos para não confundir'}</small></span><i aria-hidden="true">${N.feito?'✓':'›'}</i></button>`;
  const h1=ir+'<button type="button" class="er-mais" id="cd-go">Ver os cadernos por disciplina</button>';
  if($('noite')._h!==h1){$('noite')._h=h1;$('noite').innerHTML=h1;$('cd-go').addEventListener('click',()=>{window.__tab('raiox');$('cad').scrollIntoView({block:'start'});});}
  const h2=ir+`<div class="cd-g">${D.map(d=>`<button type="button" data-cad="${esc(d.d)}"><b>${esc(curto(d.d))}</b><small>${pl(d.pend,'erro','erros')}${d.ult?' · último em '+dm(d.ult):''}</small><i style="width:${Math.round(100*d.pend/max)}%"></i></button>`).join('')}</div>`;
  if($('cad')._h!==h2){$('cad')._h=h2;$('cad').innerHTML=h2;}
}
function folhas(){const by={};C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'&&F[i.id])(by[i.d]=by[i.d]||[]).push(i);}));
  $('folhas').innerHTML=CA.filter(x=>by[x.d]).map(x=>`<details class="xmore"><summary>${esc(curto(x.d))} (${by[x.d].length})</summary><div class="cd-fl">${by[x.d].sort((a,b)=>parseInt(a.c)-parseInt(b.c)||String(a.c).localeCompare(b.c)).map(i=>`<button type="button" data-folha="${i.id}">${esc(i.c)}</button>`).join('')}</div></details>`).join('');}
const ant=window.__cadRender;pronto=true;cartoes();folhas();
window.__cadRender=()=>{ant&&ant();cartoes();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!modo)cartoes();});
window.__fechaCad=()=>fecha();
window.__cad={abre,noite,caderno,erros};
})();
