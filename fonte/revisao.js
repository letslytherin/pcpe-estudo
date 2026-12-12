/* ---------- revisão diária dos erros (repetição espaçada) ---------- */
(function(){
const $=id=>document.getElementById(id);
const API=window.__errApi;if(!API||!$('rev'))return;
const CARDS=window.__cards||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const INT=[1,2,4,7,15,30];          /* dias até a próxima revisão, por caixa */
const SESSAO=20;                     /* cartões por dia, no máximo */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hoje=()=>iso(new Date());
const mais=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d);};
function card(e){
  const c=e.q&&CARDS[e.q];
  if(c)return{f:c[0],v:c[1]};
  if(e.f)return{f:e.a,v:e.f};
  return{f:`Refaça a questão${e.q?' Q'+e.q:''} no Gran sem olhar o gabarito: ${e.a}.`,v:'Conferiu? Leia o comentário do professor e escreva a regra numa frase em "O que fixar" quando anotar o erro.',refazer:true};
}
let fila=[],pos=0,virado=false,feitosHoje=0,ativo=false,conf='s';
function due(){
  const L=API.list(),h=hoje();
  const rev=[],novos=[];
  L.forEach(e=>{const r=API.st(e.id).r;if(!r)novos.push(e);else if(r.n<=h&&r.b<6)rev.push({e,r});});
  rev.sort((a,b)=>a.r.n.localeCompare(b.r.n));
  novos.sort((a,b)=>(card(a).refazer?1:0)-(card(b).refazer?1:0));
  const fixados=L.filter(e=>{const r=API.st(e.id).r;return r&&r.b>=5;}).length;
  const revHoje=L.filter(e=>{const r=API.st(e.id).r;return r&&r.u===h;}).length;
  return{rev:rev.map(x=>x.e),novos,fixados,total:L.length,revHoje};
}
function resumo(){
  const d=due();const livres=Math.max(0,SESSAO-d.revHoje);
  const nRev=Math.min(d.rev.length,livres),nNov=Math.min(d.novos.length,livres-nRev);
  if(!nRev&&!nNov){
    $('rev').innerHTML=`<p class="rev-ok">${d.revHoje?`✓ Revisão de hoje feita: ${d.revHoje} ${d.revHoje===1?'cartão':'cartões'}.`:'Nada para revisar hoje.'}</p><p class="muted xsmall">${d.fixados} de ${d.total} erros já fixados (30 dias sem esquecer). Amanhã tem mais.</p>`;
    return;}
  $('rev').innerHTML=`<p>Hoje: <b>${nRev+nNov}</b> ${nRev+nNov===1?'cartão':'cartões'}${nRev?` · ${nRev} para revisar`:''}${nNov?` · ${nNov} ${nNov===1?'novo':'novos'}`:''}.</p>
    <p class="muted xsmall">Você vê a pergunta, tenta lembrar e confere. Lembrou com certeza, o cartão volta em 2, 4, 7, 15 e 30 dias. Acertou inseguro, volta amanhã sem avançar. Esqueceu, volta amanhã. ${d.fixados} de ${d.total} erros já fixados.</p>
    <button type="button" class="rev-go" id="rev-start">Começar revisão</button>`;
  $('rev-start').addEventListener('click',()=>{fila=d.rev.slice(0,nRev).concat(d.novos.slice(0,nNov));pos=0;virado=false;feitosHoje=0;ativo=true;mostra();});
}
function mostra(){
  if(pos>=fila.length){ativo=false;$('rev').innerHTML=`<p class="rev-ok">✓ Pronto! ${feitosHoje} ${feitosHoje===1?'cartão revisado':'cartões revisados'} hoje.</p><p class="muted xsmall">Os que você esqueceu voltam amanhã.</p>`;setTimeout(()=>{if(!ativo)resumo();},2500);return;}
  const e=fila[pos],c=card(e);const r=API.st(e.id).r;
  $('rev').innerHTML=`<div class="rev-box">
    <div class="rev-top"><span class="er-disc">${esc(e.disc)}</span><span class="muted xsmall">${pos+1} de ${fila.length}${r?'':' · novo'}</span></div>
    <p class="rev-f">${esc(c.f)}</p>
    ${virado?`<div class="rev-v">${esc(c.v)}</div>
      <p class="muted xsmall">${esc(e.a)}${e.q?' · Q'+esc(e.q):''}</p>
      ${conf==='c'&&!c.refazer?`<div class="rev-acts" style="grid-template-columns:1fr"><button type="button" class="rev-no" data-r="0">Entendi, volta amanhã</button></div>`
        :`<div class="rev-acts"><button type="button" class="rev-no" data-r="0">${conf==='a'?'Errei':'Esqueci'}</button><button type="button" class="rev-yes" data-r="1">${c.refazer?'Refiz e entendi':conf==='a'?'Acertei, mas inseguro':'Lembrei'}</button></div>`}`
     :c.refazer?`<button type="button" class="rev-go" data-show="1">Ver a resposta</button>`:`<p class="rv-cq">Tente responder de cabeça. Você sabe?</p><div class="rv-conf"><button type="button" data-rc="s">Sei responder</button><button type="button" data-rc="a">Acho que sei</button><button type="button" data-rc="c">Não lembro</button></div>`}
  </div><button type="button" class="rev-sair" id="rev-sair">Parar por hoje</button>`;
}
$('rev').addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t||!ativo)return;
  if(t.id==='rev-sair'){ativo=false;resumo();return;}
  if(t.dataset.show){conf='s';virado=true;mostra();return;}
  if(t.dataset.rc){conf=t.dataset.rc;virado=true;mostra();return;}
  if(t.dataset.r!=null){const e=fila[pos],cur=API.st(e.id),r=cur.r||{b:-1},ok=t.dataset.r==='1';
    const firme=ok&&(conf==='s'||card(e).refazer);
    const b=firme?Math.min(r.b+1,5):ok?Math.max(r.b,0):0;const n=firme?mais(INT[b]):mais(1);
    API.set(e.id,{r:{b,n,u:hoje()},t:(cur.t||[]).concat(ok?'v':'x')});
    pos++;virado=false;conf='s';feitosHoje++;mostra();}
});
window.__revRender=()=>{if(!ativo)resumo();};
resumo();
})();
