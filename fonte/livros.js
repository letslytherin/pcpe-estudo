/* ---------- aba Livros: guias de estudo próprios, um capítulo por vez ---------- */
(function(){
const IDX=(window.__livros&&window.__livros.idx)||[];
const root=document.getElementById('livros');if(!root||!IDX.length)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PK='pcpe-livro-pref';
let pref={fs:18,tema:'app'};try{pref={...pref,...JSON.parse(localStorage.getItem(PK)||'{}')};}catch(e){}
const savePref=()=>{try{localStorage.setItem(PK,JSON.stringify(pref))}catch(e){}};
const cache={};let aberto=null,cap=0,tSave=0,ultimo='',pronto=false;
const menu=document.querySelector('[role=tablist]');
let st={p:{},last:''};
const norm=v=>({p:{},last:'',...(v||{}),p:{...((v&&v.p)||{})}});
const sdoc=window.__st?window.__st.docStore('progresso/livros',v=>{st=norm(v);if(pronto&&!aberto)lista();}):{set(o){st=norm({...st,...o});}};
function carrega(id){
  if(cache[id])return Promise.resolve(cache[id]);
  return fetch('livros/'+id+'.json').then(r=>{if(!r.ok)throw 0;return r.json();}).then(d=>cache[id]=d);
}
function pct(id){const b=IDX.find(x=>x.id===id),p=st.p[id];if(!b||!p)return 0;return Math.round(((p.c||0)+(p.y||0))/b.caps.length*100);}
function lista(){
  aberto=null;root.classList.remove('lv-lendo');
  const ult=st.last&&IDX.find(b=>b.id===st.last);
  let h='<p class="hint">Os seus guias de estudo, os mesmos do Kindle. O app guarda onde você parou em cada livro, no celular, no tablet e no computador.</p>';
  if(ult){const p=st.p[ult.id]||{};h+=`<button type="button" class="lv-cont" data-lv="${ult.id}" data-c="${p.c||0}"><small>Continuar lendo</small><b>${esc(ult.n)}</b><span>${esc(ult.caps[p.c||0]||'')}</span></button>`;}
  h+='<div class="lv-grid">'+IDX.map(b=>{const p=st.p[b.id],v=pct(b.id);
    return `<div class="lv-cx"><button type="button" class="lv-book" data-lv="${b.id}" data-c="${p?p.c||0:0}"><b>${esc(b.n)}</b><span>${p?`Capítulo ${(p.c||0)+1} de ${b.caps.length}`:`${b.caps.length} capítulos`}</span><i class="lv-bar"><i style="width:${v}%"></i></i></button><button type="button" class="lv-qb" data-temas="${b.id}" aria-label="Questões do Gran: ${esc(b.n)}">Questões do Gran</button></div>`;}).join('')+'</div>';
  root.innerHTML=h;
}
/* questões do Gran já filtradas para o tema de cada capítulo */
function granCap(id,c){
  const L=window.__livros.map||{},G=window.__gq||{},vi=new Set(),o=[];
  Object.keys(L).forEach(k=>{if(L[k][0]!==id||L[k][1]!==c||!window.__gqUrl)return;const u=window.__gqUrl(k);if(u&&!vi.has(u)){vi.add(u);o.push({u,nota:(G[k]||[])[3]||''});}});
  return o;
}
const semN=t=>t.replace(/^\d+\.\s*/,'');
function gFiltro(id){const p=window.__gqPref?window.__gqPref():{};return (id==='legislacao-estadual'?'Provas de qualquer banca':'Banca Cebraspe')+', de 2019 para cá'+(p.nr?', só as que você ainda não resolveu':'')+'.';}
function gFim(b){
  const g=granCap(b.id,cap);
  if(!g.length)return `<section class="lv-gr"><b>Hora de treinar</b><p>Escolha um tema deste livro e responda no Gran.</p><button type="button" class="lv-go" data-acao="temas">Ver questões por tema</button></section>`;
  return `<section class="lv-gr"><b>Leu? Agora responda</b><p>Questões do Gran só sobre ${esc(semN(b.caps[cap].t))}. ${gFiltro(b.id)}${g[0].nota?' '+esc(g[0].nota):''}</p>${g.map(x=>`<a class="lv-go" href="${esc(x.u)}" target="_blank" rel="noopener">Responder no Gran ↗</a>`).join('')}<button type="button" class="lv-ot" data-acao="temas">Outros temas do livro</button></section>`;
}
function temas(id){
  const b=IDX.find(x=>x.id===id);if(!b)return;grava(true);aberto=null;root.classList.add('lv-lendo');topo();
  root.innerHTML=`<div class="lv-top"><button type="button" class="lv-x" data-acao="voltar">‹ Livros</button><span class="lv-tt">${esc(b.n)}</span></div>
    <section class="lv-tm"><h2>Questões por tema</h2><p>${gFiltro(id)} Toque no nome para ler o capítulo ou em “Responder” para abrir o Gran.</p><ul>${b.caps.map((t,i)=>{const g=granCap(id,i);return g.length?`<li><button type="button" class="lv-tn" data-lv="${id}" data-c="${i}">${esc(t)}</button>${g.map(x=>`<a class="lv-go" href="${esc(x.u)}" target="_blank" rel="noopener" aria-label="Responder no Gran: ${esc(semN(t))}">Responder ↗</a>`).join('')}</li>`:'';}).join('')}</ul></section>`;
  window.scrollTo({top:Math.max(0,root.offsetTop-(+root.dataset.t||0)-8)});
}
function sumario(b){return `<details class="lv-sum"><summary>Sumário</summary><ol>${b.caps.map((c,i)=>`<li><button type="button" data-cap="${i}"${i===cap?' aria-current="true"':''}>${esc(c.t)}</button></li>`).join('')}</ol></details>`;}
function abre(id,c,y){
  root.classList.add('lv-lendo');topo();aberto=id;
  root.innerHTML='<p class="hint">Abrindo o livro…</p>';
  if(window.__tab&&document.getElementById('livros').hidden)window.__tab('livros');
  carrega(id).then(b=>{
    if(aberto!==id)return;
    topo();cap=Math.max(0,Math.min(c|0,b.caps.length-1));
    const k=b.caps[cap];
    root.innerHTML=`<div class="lv-top"><button type="button" class="lv-x" data-acao="voltar">‹ Livros</button><span class="lv-tt">${esc(b.n)}</span>
      <button type="button" class="lv-ic" data-acao="menos" aria-label="Diminuir letra">A−</button><button type="button" class="lv-ic" data-acao="mais" aria-label="Aumentar letra">A+</button>
      <button type="button" class="lv-ic" data-acao="tema" aria-label="Trocar cor do fundo">${pref.tema==='papel'?'☾':'☀'}</button></div>
      ${sumario(b)}${granCap(id,cap).slice(0,1).map(x=>`<a class="lv-ini" href="${esc(x.u)}" target="_blank" rel="noopener">Questões deste tema no Gran ↗</a>`).join('')}
      <article class="lv-txt lv-${pref.tema}" style="font-size:${pref.fs}px"><h1>${esc(k.t)}</h1>${k.h}</article>
      ${gFim(b)}
      <div class="lv-nav">${cap>0?`<button type="button" data-cap="${cap-1}">‹ ${esc(b.caps[cap-1].t)}</button>`:'<span></span>'}${cap<b.caps.length-1?`<button type="button" data-cap="${cap+1}">${esc(b.caps[cap+1].t)} ›</button>`:'<span></span>'}</div>`;
    const art=root.querySelector('.lv-txt');
    const alvo=y?art.offsetTop+(art.offsetHeight-innerHeight)*y:root.offsetTop-(+root.dataset.t||0)-8;
    window.scrollTo({top:Math.max(0,alvo)});
    grava(true);
  }).catch(()=>{if(aberto!==id)return;root.innerHTML='<p class="hint">Não consegui abrir o livro agora. Confira a internet e tente de novo; depois de aberto uma vez, ele fica salvo no aparelho.</p><button type="button" class="lv-x" data-acao="voltar">‹ Livros</button>';});
}
function posicao(){const a=root.querySelector('.lv-txt');if(!a)return 0;const h=a.offsetHeight-innerHeight;if(h<=0)return 1;
  return Math.max(0,Math.min(1,(scrollY-a.offsetTop)/h));}
function grava(agora){
  if(!aberto||root.hidden)return;
  const y=Math.round(posicao()*100)/100,ch=aberto+':'+cap+':'+y;
  if(ch===ultimo)return;
  const t=Date.now();if(!agora&&t-tSave<4000)return;
  tSave=t;ultimo=ch;
  sdoc.set({last:aberto,p:{...st.p,[aberto]:{c:cap,y,u:new Date().toISOString().slice(0,10)}}});
}
let rq=0;addEventListener('scroll',()=>{if(!aberto)return;clearTimeout(rq);rq=setTimeout(()=>grava(false),900);},{passive:true});
addEventListener('pagehide',()=>grava(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)grava(true);});
root.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.temas){temas(b.dataset.temas);return;}
  if(b.dataset.lv){const p=st.p[b.dataset.lv];abre(b.dataset.lv,+b.dataset.c,p&&p.c===+b.dataset.c?p.y:0);return;}
  if(b.dataset.cap!=null){abre(aberto,+b.dataset.cap,0);return;}
  const a=b.dataset.acao;
  if(a==='temas'){temas(aberto);return;}
  if(a==='voltar'){grava(true);lista();window.scrollTo({top:0});}
  else if(a==='mais'||a==='menos'){pref.fs=Math.max(14,Math.min(26,pref.fs+(a==='mais'?1:-1)));savePref();const t=root.querySelector('.lv-txt');if(t)t.style.fontSize=pref.fs+'px';}
  else if(a==='tema'){pref.tema=pref.tema==='papel'?'app':'papel';savePref();const t=root.querySelector('.lv-txt');if(t)t.className='lv-txt lv-'+pref.tema;b.textContent=pref.tema==='papel'?'☾':'☀';}
});
/* material dos erros: os pontos errados + o capítulo do livro com os trechos ligados marcados */
window.__livroMaterial=m=>{
  aberto=null;root.classList.add('lv-lendo');topo();
  if(window.__tab)window.__tab('livros');
  const sem=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const pinta=html=>{const d=document.createElement('div');d.innerHTML=html;let n=0;
    d.querySelectorAll('p,li,tr').forEach(el=>{if(el.closest('.lm-hit'))return;const t=sem(el.textContent);const k=m.palavras.filter(p=>t.includes(p)).length;if(k>=2||(k>=1&&m.palavras.length<=3)){el.classList.add('lm-hit');n++;}});
    return{h:d.innerHTML,n};};
  root.innerHTML=`<div class="lv-top"><button type="button" class="lv-x" data-acao="voltar">‹ Livros</button><span class="lv-tt">${esc(m.sub)}</span></div>
    <article class="lv-txt lv-${pref.tema}" style="font-size:${pref.fs}px"><h1>${esc(m.titulo)}</h1><p class="lm-sub">${esc(m.sub)}</p>${m.pts}<div id="lm-cap"><p class="hint">Carregando o capítulo do livro…</p></div></article>`;
  window.scrollTo({top:Math.max(0,root.offsetTop-(+root.dataset.t||0)-8)});
  const box=root.querySelector('#lm-cap');
  if(!m.lv){box.innerHTML='';return;}
  carrega(m.lv.id).then(b=>{const k=b.caps[m.lv.c];const r=pinta(k.h);
    box.innerHTML=`<h2 class="lm-h">No livro: ${esc(k.t)}</h2><p class="lm-sub">${r.n?`Os ${r.n} trechos em destaque são os que tratam dos seus erros. Leia esses primeiro e depois o capítulo inteiro.`:'Releia o capítulo com atenção aos pontos acima.'}</p><button type="button" class="lvlink" data-livro="${m.lv.id}:${m.lv.c}">Abrir no leitor ▸</button>${r.h}`;})
   .catch(()=>{box.innerHTML='<p class="hint">Não consegui abrir o livro agora.</p>';});
};
/* botão "Ler no livro" no cronograma */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-livro]');if(!b)return;ev.preventDefault();ev.stopPropagation();
  const [id,c]=b.dataset.livro.split(':');const p=st.p[id];abre(id,+c,p&&p.c===+c?p.y:0);},true);
/* a barra do livro para logo abaixo do menu, que muda de altura conforme a tela */
function topo(){if(!menu)return;const r=menu.getBoundingClientRect(),h=r.width>innerWidth*.6&&/sticky|fixed/.test(getComputedStyle(menu).position)?Math.ceil(r.height+(parseFloat(getComputedStyle(menu).top)||0)):0;root.style.setProperty('--lvt',h+'px');root.dataset.t=h;}
topo();addEventListener('resize',topo);if(menu&&window.ResizeObserver)new ResizeObserver(topo).observe(menu);
pronto=true;
lista();
})();
