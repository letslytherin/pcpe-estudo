/* ---------- ANÁLISE DE CADA RODADA DE QUESTÕES ---------- */
(function(){
const ST=window.__st,C=window.__crono;if(!ST||!C)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const K={},CAPS=[];C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'&&!K[i.id]){K[i.id]=i;CAPS.push(i);}}));
const nome=c=>c.c.replace(/^\d+[ab]?\.\s*/,''),curto=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral','');
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const dm=i=>i.slice(8,10)+'/'+i.slice(5,7),META=78;
/* motivo: [botão, o que significa, o que fazer agora] */
const MO={
 c:['Não sabia a matéria','Faltou a regra, não a leitura.','Releia a folha de revisão deste capítulo e depois faça mais 5 questões.'],
 f:['Confundi coisas parecidas','Você sabe as peças, mas elas estão misturadas.','Pegue os dois nomes que confundiu e escreva uma frase para cada um: "é este quando...". Depois confira na folha.'],
 i:['Não entendi o enunciado','O problema foi a leitura, não a matéria.','Abra o Raio-X e treine dizer, com suas palavras, o que a questão pede antes de ver as letras.'],
 d:['Li rápido demais','Você sabia e o detalhe passou.','Na próxima rodada, sublinhe "incorreta", "apenas", "salvo" e "sempre" antes de responder.'],
 u:['Chutei','Acerto no chute não conta como aprendido.','Volte à folha antes de fazer mais questões. Chutar treina a sorte, não a memória.']};
let R={},form={};
const pc=r=>r.q?Math.round(r.a/r.q*100):0;
const lista=()=>Object.entries(R).map(([id,v])=>({id,...v})).sort((a,b)=>String(a.d).localeCompare(String(b.d))||a.id.localeCompare(b.id));
const mat=id=>{if(!id||!K[id])return'';const lv=window.__livros&&window.__livros.map[id],u=window.__gqUrl?window.__gqUrl(id):'';
  return`<div class="ps-b">${window.__folhas&&window.__folhas[id]?`<button type="button" class="xbtn2" data-folha="${id}">Folha de revisão</button>`:''}${lv?`<button type="button" class="xbtn2" data-livro="${lv[0]}:${lv[1]}">Capítulo do livro</button>`:''}${u?`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Mais questões no Gran ↗</a>`:''}</div>`;};
/* erros já conhecidos (caderno do Gran) deste capítulo, com o Raio-X quando existe */
function velhos(c){const E=window.__errApi;if(!E||!c)return[];return E.list().filter(e=>!e.ok&&e.chap&&e.chap.id===c).reverse();}
function analise(r){
  const c=K[r.c],p=pc(r),er=r.q-r.a,ant=lista().filter(x=>x.id!==r.id&&x.c===r.c&&r.c&&(x.d<r.d||(x.d===r.d&&x.id<r.id))).pop();
  const o=[`<h3>${r.a} de ${r.q} certas (${p}%)</h3>`];
  o.push(`<p>${r.q<5?'Foram poucas questões: o número ainda não diz muito.':p>=META?`Você passou da meta de ${META}%. Este assunto está ficando firme.`:p>=60?`Está perto da meta de ${META}%. Falta acertar os detalhes.`:`Ainda abaixo da meta de ${META}%. Hoje este é um ponto para reforçar, não para se culpar.`}${ant?` Na rodada anterior deste capítulo você fez ${pc(ant)}%: ${p>pc(ant)?'melhorou':p<pc(ant)?'desta vez caiu':'ficou igual'}.`:''}</p>`);
  if(er>0&&MO[r.m])o.push(`<p><b>Por que errou:</b> ${MO[r.m][1]}</p><p><b>O que fazer agora:</b> ${MO[r.m][2]}</p>`);
  const V=velhos(r.c),RX=window.__raiox||[];
  if(c&&V.length){o.push(`<p><b>Neste capítulo, você já tropeçou em:</b></p><ul>${V.slice(0,3).map(e=>`<li>${esc(e.a)}</li>`).join('')}</ul>${er>0?'<p class="xsmall">Algum erro de agora parece com estes? Então é o mesmo buraco: comece por ele.</p>':''}`);
    const x=V.filter(e=>RX.some(q=>q.q===e.q)).slice(0,3);if(x.length&&er>0)o.push(`<div class="ps-b">${x.map(e=>`<button type="button" class="xbtn2" data-rodrx="${esc(e.q)}">Raio-X: ${esc(RX.find(q=>q.q===e.q).t)}</button>`).join('')}</div>`);}
  if(c&&er>0)o.push(mat(r.c));
  if(!c&&er>0)o.push(`<div class="ps-b"><button type="button" class="xbtn2" data-rodtab="1">Ver o que você mais erra</button></div>`);
  return`<div class="rd-a" role="status">${o.join('')}</div>`;
}
/* formulário: k identifica o passo do dia ou 'avulsa' */
function campos(k,n,extra){const f=form[k]||(form[k]={q:n||'',a:'',m:''});
  return`<div class="rd-f" data-rod="${esc(k)}"><p><b>Terminou? Anote e receba a análise na hora.</b></p>${extra||''}
   <div class="rd-n"><label>Fiz <input type="number" data-rf="q" min="1" max="200" inputmode="numeric" value="${esc(f.q)}"></label><label>Acertei <input type="number" data-rf="a" min="0" max="200" inputmode="numeric" value="${esc(f.a)}"></label></div>
   <p>Se errou alguma, qual foi o motivo principal?</p><div class="rd-m" role="group" aria-label="Motivo principal">${Object.entries(MO).map(([i,m])=>`<button type="button" data-rm="${i}" aria-pressed="${f.m===i}">${m[0]}</button>`).join('')}</div>
   <p class="rd-er" role="alert" hidden></p><button type="button" class="ps-ok" data-rsalva="1">Analisar esta rodada</button></div>`;}
const doPasso=(d,i)=>lista().find(r=>r.d===d&&r.p===i);
window.__rod={
  passo(p,d){const r=doPasso(d,p.i),k=d+'/'+p.i;if(r)return analise(r)+`<button type="button" class="er-mais" data-rapaga="${r.id}">Corrigir os números</button>`;
    return campos(k,p.n||10);},
  tem:(d,i)=>!!doPasso(d,i),
  hoje(){const L=lista().filter(r=>r.d===hoje()&&r.a<r.q);return L.length?`<ul>${L.map(r=>`<li><b>${esc(tit(r))}</b>: ${r.q-r.a} ${r.q-r.a===1?'erro':'erros'}${MO[r.m]?'. '+MO[r.m][0]:''}</li>`).join('')}</ul>`:'';},
  erradas(id){return lista().filter(r=>r.c===id).slice(-3).reduce((a,r)=>a+r.q-r.a,0);},
  ultima(id){return lista().filter(r=>r.c===id).pop();}
};
const tit=r=>K[r.c]?curto(K[r.c].d)+': '+nome(K[r.c]):r.t||'Questões misturadas';
function geral(){
  const h=$('rod');if(!h)return;const L=lista(),U=L.slice(-5);let o='';
  if(!L.length)o+='<p>Ainda não há rodada anotada. Faça as questões no Gran, volte aqui e anote quantas acertou.</p>';
  else{
    const q=U.reduce((a,r)=>a+r.q,0),a=U.reduce((x,r)=>x+r.a,0),cont={};L.slice(-10).forEach(r=>{if(r.a<r.q&&MO[r.m])cont[r.m]=(cont[r.m]||0)+1;});
    const top=Object.entries(cont).sort((x,y)=>y[1]-x[1])[0];
    o+=`<p><b>${U.length===1?'Sua última rodada':`Suas últimas ${U.length} rodadas`}:</b> ${a} de ${q} certas (${Math.round(a/q*100)}%). Meta: ${META}%.</p>`;
    if(top&&top[1]>1)o+=`<p><b>O motivo que mais se repete:</b> ${MO[top[0]][0].toLowerCase()} (${top[1]} rodadas). ${MO[top[0]][2]}</p>`;
    const u=L[L.length-1];o+=`<p class="xsmall muted">Última análise · ${esc(tit(u))} · ${dm(u.d)}</p>${analise(u)}`;
  }
  const at=form.avulsa||(form.avulsa={q:'',a:'',m:'',c:''});
  const D=[...new Set(CAPS.map(c=>c.d))];
  o+=`<details class="xmore" id="rod-nova"${aberta?' open':''}><summary>Anotar uma rodada</summary><p class="xsmall muted">As dos passos do dia você anota no próprio passo, na aba Hoje. Aqui entram as que fizer por fora.</p>${campos('avulsa','',`<label>Assunto<select data-rf="c"><option value="">Questões misturadas</option>${D.map(d=>`<optgroup label="${esc(d)}">${CAPS.filter(c=>c.d===d).map(c=>`<option value="${c.id}"${at.c===c.id?' selected':''}>${esc(c.c)}</option>`).join('')}</optgroup>`).join('')}</select></label>`)}</details>`;
  if(L.length)o+=`<details class="xmore"><summary>Todas as rodadas (${L.length})</summary><ul class="rd-h">${L.slice().reverse().map(r=>`<li><span>${esc(tit(r))}<small>${dm(r.d)}${MO[r.m]&&r.a<r.q?' · '+MO[r.m][0]:''}</small></span><span><b>${r.a}/${r.q}</b> <button type="button" class="er-del" data-rapaga="${r.id}">Apagar</button></span></li>`).join('')}</ul></details>`;
  h.innerHTML=o;
}
let aberta=false;
document.addEventListener('toggle',e=>{if(e.target.id==='rod-nova')aberta=e.target.open;},true);
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-rod] [data-rf]');if(!i)return;const k=i.closest('[data-rod]').dataset.rod;(form[k]=form[k]||{})[i.dataset.rf]=i.value;});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.rodrx||D.rodtab){window.__tab('raiox');if(D.rodrx){const x=document.createElement('button');x.dataset.rxgo=D.rodrx;x.hidden=true;document.body.appendChild(x);x.click();x.remove();}return;}
  if(D.rapaga){const r=R[D.rapaga];if(!r)return;if(!confirm(r.p&&b.closest('#hoje')?'Apagar esta análise e anotar de novo?':'Apagar esta rodada?'))return;
    if(r.dq&&window.__dq)window.__dq.add(-r.q,r.d);S.del(D.rapaga);tudo();return;}
  const w=b.closest('[data-rod]');if(!w)return;const k=w.dataset.rod,f=form[k];
  if(D.rm){f.m=f.m===D.rm?'':D.rm;w.querySelectorAll('[data-rm]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rm===f.m));return;}
  if(!D.rsalva)return;
  const q=+f.q,a=f.a===''?NaN:+f.a,er=w.querySelector('.rd-er'),diz=t=>{er.textContent=t;er.hidden=false;};
  if(!Number.isInteger(q)||q<1||q>200)return diz('Escreva quantas questões você fez.');
  if(!Number.isInteger(a)||a<0)return diz('Escreva quantas você acertou.');
  if(a>q)return diz('Os acertos não podem passar do número de questões.');
  if(a<q&&!f.m)return diz('Escolha o motivo principal dos erros. É ele que guia a análise.');
  const o={d:hoje(),q,a,m:a<q?f.m:''};
  if(k==='avulsa'){o.c=f.c||'';o.dq=1;aberta=false;}
  else{const j=k.indexOf('/');o.d=k.slice(0,j);o.p=k.slice(j+1);const P=window.__plano&&window.__plano.dia().p.find(x=>x.i===o.p);o.c=P&&typeof P.c==='string'?P.c:'';if(P&&P.t==='treino')o.t='Português';}
  delete form[k];S.add(o);if(o.dq&&window.__dq)window.__dq.add(q);tudo();
  const alvo=k==='avulsa'?$('rod-card'):document.querySelector('#passos .rd-a');if(alvo)alvo.scrollIntoView({block:'nearest'});
});
function tudo(){geral();window.__errRender&&window.__errRender();window.__plano&&window.__plano.render();}
let S=null;S=ST.store('rodadas',v=>{R=v||{};if(S)tudo();});
$('tb-raiox').addEventListener('click',geral);
geral();setTimeout(geral,1500);
})();
