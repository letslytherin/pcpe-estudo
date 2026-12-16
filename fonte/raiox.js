/* ---------- Raio-X da questão + vocabulário da prova ---------- */
(function(){
const $=id=>document.getElementById(id);
const RX=window.__raiox||[],VO=window.__vocab||[];
if(!$('raiox')||!$('vocab')||!window.__st)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hoje=()=>iso(new Date());
const mais=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d);};
const LET=['A','B','C','D','E'],ROM=['I','II','III','IV','V'];
const SIG={};VO.forEach(v=>SIG[v[0]]=v[1]);

/* ===== Raio-X ===== */
let st={},rid=null,resp=null,marc={},fase='ler',pronto=false;
const sdoc=window.__st.docStore('progresso/raiox',v=>{st=v||{};if(pronto&&!rid)lista();});
let disc='';
function atalho(){const a=$('rx-atalho');if(!a)return;const f=RX.filter(q=>st[q.q]).length,h=RX.filter(q=>st[q.q]&&st[q.q].d===hoje()).length;
  a.innerHTML=`<p><b>${f}</b> de ${RX.length} feitas. Hoje: <b>${h}</b> de 3.</p><button type="button" class="rev-go">Abrir o Raio-X</button>`;
  a.querySelector('button').addEventListener('click',()=>window.__tab('raiox'));}
function chap(q){const C=window.__crono;if(!C)return null;for(const w of C.weeks)for(const it of w.items)if(it.kind==='cap'&&it.d===q.d&&String(it.c).startsWith(q.ch+' '))return it;return null;}
function lista(){
  rid=null;
  const feitas=RX.filter(q=>st[q.q]).length,prox=RX.find(q=>!st[q.q]&&(!disc||q.d===disc));
  const D=[...new Set(RX.map(q=>q.d))];
  const L=RX.filter(q=>!disc||q.d===disc);
  $('raiox').innerHTML=`<p class="xsmall muted">Cada questão que você errou, em português simples: o que ela pede, o que cada alternativa diz e onde está a armadilha. Depois, você pratica o mesmo assunto no Gran.</p>
    <p><b>${feitas}</b> de ${RX.length} feitas. Faça 3 por dia.</p>
    ${prox?`<button type="button" class="rev-go" data-rx="${prox.q}">${feitas?'Continuar':'Começar'}: ${esc(prox.t)}</button>`:'<p class="rev-ok">✓ Tudo feito nesta lista.</p>'}
    <details class="xmore"><summary>Ver todas as questões</summary>
      <select id="rx-disc" aria-label="Filtrar por disciplina"><option value="">Todas as disciplinas</option>${D.map(d=>`<option${d===disc?' selected':''}>${esc(d)}</option>`).join('')}</select>
      <div class="rx-list">${L.map(q=>`<button type="button" data-rx="${q.q}"><span>${st[q.q]?(st[q.q].ok?'✓':'↻'):'○'}</span> ${esc(q.t)}</button>`).join('')}</div></details>
    <details class="xmore"><summary>Como ler qualquer questão em 4 passos</summary><ol>
      <li><b>O que pede?</b> Leia primeiro a última frase do enunciado. Diga com suas palavras: "quer a certa", "quer a errada", "quer o crime".</li>
      <li><b>Circule a palavra que manda:</b> sempre, apenas, salvo, desde que, ainda que, dispensa, incapaz.</li>
      <li><b>Traduza cada alternativa</b> em uma frase curta, do jeito que você contaria a uma amiga.</li>
      <li><b>Compare as gêmeas.</b> Quando duas são quase iguais, a resposta costuma depender do detalhe que muda entre elas.</li></ol></details>`;
  atalho();
  $('rx-disc').addEventListener('change',e=>{disc=e.target.value;lista();const d=$('raiox').querySelector('details');if(d)d.open=true;});
}
function abre(id){rid=id;resp=null;marc={};fase='ler';mostra();$('raiox-card').scrollIntoView({block:'start'});}
function mostra(){
  const q=RX.find(x=>x.q===rid);if(!q)return lista();
  const it=chap(q),url=it&&window.__gqUrl?window.__gqUrl(it.id,{me:true,nr:true}):'',mais=url.includes('&tipo=')?window.__gqUrl(it.id,{me:false,nr:true}):'',item=q.tipo==='i',fim=fase==='fim';
  const ops=q.o.map((o,i)=>{const L=item?ROM[i]:LET[i];
    const cls=fim?(o.k?' certa':(!item&&resp===i?' errada':'')):'';
    const just=fim?`<span class="rx-pq"><b>${item?(o.k?'Certo.':'Errado.'):(o.k?'É a certa.':'Não é.')}</b> ${esc(o.w)}${item&&marc[i]!=null&&marc[i]!==o.k?' <i>(você marcou '+(marc[i]?'certo':'errado')+')</i>':''}</span>`:'';
    if(item)return `<div class="rx-op${cls}"><b>${L}</b><span>${esc(o.t)}${just}${fim?'':`<span class="rx-ce"><button type="button" data-i="${i}" data-v="1" aria-pressed="${marc[i]===true}">Certo</button><button type="button" data-i="${i}" data-v="0" aria-pressed="${marc[i]===false}">Errado</button></span>`}</span></div>`;
    return fim?`<div class="rx-op${cls}"><b>${L}</b><span>${esc(o.t)}${just}</span></div>`:`<button type="button" class="rx-op" data-op="${i}"><b>${L}</b><span>${esc(o.t)}</span></button>`;}).join('');
  const ok=item?q.o.every((o,i)=>marc[i]===o.k):resp!=null&&q.o[resp].k;
  $('raiox').innerHTML=`<div class="rev-box">
    <div class="rev-top"><span class="er-disc">${esc(q.d)}</span><button type="button" class="er-cod" data-cp="${q.q}" title="Copiar código">Q${q.q}</button></div>
    <p class="rev-f">${esc(q.t)}</p>
    ${q.s?`<div class="rx-b"><b>A história</b><p>${esc(q.s)}</p></div>`:''}
    <div class="rx-b pede"><b>O que a questão pede</b><p>${esc(q.p)}</p></div>
    <div class="rx-b"><b>A pista</b><p>${esc(q.c)}</p></div>
    <p class="rx-h">${fim?(ok?'✓ Você acertou.':'Veja o porquê de cada uma:'):item?'O que cada frase diz. Certo ou errado?':'O que cada alternativa diz. Qual você marca?'}</p>
    ${ops}
    ${fim&&q.x?`<div class="rx-b kid"><b>Explicando como para uma criança</b><p>${esc(q.x)}</p></div>`:''}
    ${fim?`<div class="rx-b prox"><b>Na próxima vez</b><p>${esc(q.n)}</p></div>
      <div class="rx-b"><b>Palavras desta questão</b><ul class="rx-v">${q.v.map(v=>`<li><b>${esc(v)}</b>: ${esc(SIG[v])}</li>`).join('')}</ul></div>
      ${url?`<div class="rx-b pratica"><b>Agora pratique</b><p>Faça 5 questões de ${esc(it.c.replace(/^\d+\.\s*/,''))}. Em cada uma, diga em voz alta o que ela pede antes de ler as alternativas.</p><a class="gq-go" href="${esc(url)}" target="_blank" rel="noopener">Praticar no Gran ↗</a><p class="xsmall muted">A lista só traz questões que você ainda não resolveu. Para a próxima vez ser diferente, clique em Responder em cada uma.${mais?` Se vier vazia ou curta, <a href="${esc(mais)}" target="_blank" rel="noopener">inclua as de Certo ou Errado ↗</a>.`:''}</p></div>`:''}
      <button type="button" class="rev-go" data-prox="1">Próxima questão</button>`:''}
  </div><button type="button" class="rev-sair" data-volta="1">Voltar à lista</button>`;
}
function termina(q,ok){fase='fim';sdoc.set({[q.q]:{d:hoje(),ok}});mostra();atalho();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rxgo]');if(b)abre(b.dataset.rxgo);});
$('raiox').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const q=RX.find(x=>x.q===rid);
  if(t.dataset.rx)return abre(t.dataset.rx);
  if(t.dataset.volta)return lista();
  if(t.dataset.cp){try{navigator.clipboard.writeText(t.dataset.cp);t.textContent='Copiado';}catch(x){}return;}
  if(t.dataset.op!=null){resp=+t.dataset.op;return termina(q,!!q.o[resp].k);}
  if(t.dataset.i!=null){marc[+t.dataset.i]=t.dataset.v==='1';if(Object.keys(marc).length===q.o.length)return termina(q,q.o.every((o,i)=>marc[i]===o.k));return mostra();}
  if(t.dataset.prox){const i=RX.indexOf(q),r=RX.slice(i+1).concat(RX.slice(0,i)).find(x=>!st[x.q]);return r?abre(r.q):lista();}
});

/* ===== Vocabulário: 10 palavras por dia, com repetição espaçada ===== */
const INT=[1,3,7,15,30],DIA=10;
let vs={},fila=[],pos=0,ops=[],esc1=null,ativo=false,certas=0;
const vdoc=window.__st.docStore('progresso/vocab',v=>{vs=v||{};if(pronto&&!ativo)vres();});
const emb=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function vdue(){const h=hoje(),feitas=VO.filter(v=>vs[v[0]]&&vs[v[0]].u===h).length;
  const rev=VO.filter(v=>vs[v[0]]&&vs[v[0]].n<=h&&vs[v[0]].u!==h),nov=VO.filter(v=>!vs[v[0]]);
  return{feitas,l:rev.concat(nov).slice(0,Math.max(0,DIA-feitas))};}
function vres(){const d=vdue(),sab=VO.filter(v=>vs[v[0]]&&vs[v[0]].b>=2).length;
  $('vocab').innerHTML=`${d.l.length?`<p>Hoje: <b>${d.l.length}</b> ${d.l.length===1?'palavra':'palavras'}. Leia a frase e escolha o que a palavra quer dizer.</p><button type="button" class="rev-go" data-vgo="1">Treinar palavras</button>`:`<p class="rev-ok">✓ Palavras de hoje feitas.</p>`}
    <p class="muted xsmall">${sab} de ${VO.length} palavras já firmes. As que você errar voltam amanhã.</p>
    <details class="xmore"><summary>Ver o dicionário</summary><input type="search" id="vo-b" placeholder="Buscar palavra" aria-label="Buscar palavra"><div id="vo-l"></div></details>`;
  const dic=()=>{const f=$('vo-b').value.trim().toLowerCase();$('vo-l').innerHTML='<ul class="rx-v">'+VO.slice().sort((a,b)=>a[0].localeCompare(b[0],'pt')).filter(v=>!f||(v[0]+' '+v[1]).toLowerCase().includes(f)).map(v=>`<li><b>${esc(v[0])}</b>: ${esc(v[1])}<br><i>${esc(v[2])}</i></li>`).join('')+'</ul>';};
  $('vo-b').addEventListener('input',dic);dic();}
function vnova(){const v=fila[pos];esc1=null;ops=emb([v].concat(emb(VO.filter(x=>x[0]!==v[0])).slice(0,2)));vmos();}
function vmos(){
  if(pos>=fila.length){ativo=false;$('vocab').innerHTML=`<p class="rev-ok">✓ Pronto: ${certas} de ${fila.length} certas.</p>`;setTimeout(()=>{if(!ativo)vres();},2500);return;}
  const v=fila[pos],f=esc1!=null;
  $('vocab').innerHTML=`<div class="rev-box"><div class="rev-top"><span class="er-disc">Vocabulário</span><span class="muted xsmall">${pos+1} de ${fila.length}</span></div>
    <p class="rev-f">${esc(v[0])}</p><p class="rx-ex">${esc(v[2])}</p><p class="rx-h">O que quer dizer?</p>
    ${ops.map((o,i)=>f?`<div class="rx-op${o===v?' certa':i===esc1?' errada':''}"><span>${esc(o[1])}${o!==v&&i===esc1?`<span class="rx-pq">Isso é "${esc(o[0])}".</span>`:''}</span></div>`:`<button type="button" class="rx-op" data-vo="${i}"><span>${esc(o[1])}</span></button>`).join('')}
    ${f?'<button type="button" class="rev-go" data-vn="1">Próxima</button>':''}</div><button type="button" class="rev-sair" data-vs="1">Parar</button>`;}
$('vocab').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.vgo){fila=vdue().l;pos=0;certas=0;ativo=true;return vnova();}
  if(t.dataset.vs){ativo=false;return vres();}
  if(t.dataset.vn){pos++;return pos<fila.length?vnova():vmos();}
  if(t.dataset.vo!=null){esc1=+t.dataset.vo;const v=fila[pos],ok=ops[esc1]===v,b0=vs[v[0]]?vs[v[0]].b:-1,b=ok?Math.min(b0+1,4):0;if(ok)certas++;
    vdoc.set({[v[0]]:{b,n:mais(ok?INT[b]:1),u:hoje()}});vmos();}
});
pronto=true;lista();vres();
})();
