/* ---------- HOJE em ordem de afazeres + aba Plano. As contas de cada dia ficam em plano_motor.js ---------- */
(function(){
const M=window.__motor,C=window.__crono,host=document.getElementById('passos'),plano=document.getElementById('plano');if(!M||!C||!host)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CURSO='https://www.grancursosonline.com.br/aluno/curso/s/pc-pe-policia-civil-do-estado-de-pernambuco-agente-de-policia-diferenciais-exclusivos-pos-edital';
const caps=[],K={};C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'){caps.push(i);K[i.id]=i;}}));
const FILA=M.ordena(caps),AK={};Object.entries(M.AULAS).forEach(([c,L])=>L.forEach(x=>{AK[M.ak(x)]=x;}));
const MAT={R:'Raciocínio Lógico',C:'Contabilidade Geral',E:'Estatística',P:'Direito Processual Penal',N:'Direito Penal, professor Érico Palazzo'};
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const hoje=()=>M.iso(window.__hojeTeste?new Date(window.__hojeTeste):new Date());
const dm=i=>i.slice(8,10)+'/'+i.slice(5,7);
const h=m=>{m=Math.max(0,Math.round(m));return m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');};
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const curto=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral','');
const nome=c=>c.c.replace(/^\d+[ab]?\.\s*/,'');
let au={},st={},dAu=null,dSt=null,aberto=null,forca='';
const estado=()=>JSON.parse(JSON.stringify({done:C.done||{},vis:au,lido:st.lido||{},qf:st.qf||{},v3:st.v3||{}}));

/* ---------- o dia: calculado na hora; vira fixo no primeiro toque ---------- */
/* dia já montado com o passo antigo do 3D: o que não foi feito vira trilha, sem mexer no resto */
function sem3d(D){
  if(!D.p.some(p=>p.t==='t3d'&&!D.ok[p.i]))return D;const p=[];
  D.p.forEach(x=>{if(x.t!=='t3d'||D.ok[x.i]){p.push({...x});return;}
    if(!D.p.some(y=>y.t==='ler'&&y.c===x.c))p.push({...x,t:'ler'});});
  return{...D,p};
}
function dia(){
  const d=hoje();if(st.dia&&st.dia.d===d)return sem3d(st.dia);
  const T=M.tempo(d);return{d,T,p:M.gera(d,T,estado(),FILA).map((p,i)=>({...p,i:p.t+i})),ok:{}};
}
function grava(D,mais){dSt.set({dia:D,...(mais||{})});}
function refaz(T,somar){
  const D=dia(),feitos=D.p.filter(p=>D.ok[p.i]),gasto=feitos.reduce((a,p)=>a+p.m,0),nT=somar?gasto+somar:T;
  const pula=feitos.map(p=>p.t).filter(t=>!['q','aula','ler','t3d'].includes(t));if(somar)pula.push('rev','treino','corr','disc','erros','sim');
  let novos=somar||nT-gasto>=10||!feitos.length?M.gera(D.d,Math.max(nT-gasto,10),estado(),FILA,pula):[];
  const n=(D.n||0)+1;novos=novos.map((p,i)=>({...p,i:p.t+i+'v'+n}));
  aberto=null;grava({d:D.d,T:nT,n,p:feitos.concat(novos),ok:{...D.ok}});
}
function marca(id,v){
  const D=dia(),p=D.p.find(x=>x.i===id);if(!p||!!D.ok[id]===v)return;
  const ok={...D.ok};if(v)ok[id]=1;else delete ok[id];
  const qf={...(st.qf||{})},lido={...(st.lido||{})},v3={...(st.v3||{})},ativo={...(st.ativo||{})};if(v)ativo[D.d]=1;
  if(p.t==='q')qf[p.c]=Math.max(0,(+qf[p.c]||0)+(v?p.n:-p.n));
  if(p.t==='ler')lido[p.c]=v?1:0;if(p.t==='t3d')v3[p.c]=v?1:0;
  const hist={};Object.keys(st.hist||{}).sort().slice(-14).forEach(k=>{hist[k]=st.hist[k];});hist[D.d]=[D.p.filter(x=>ok[x.i]).length,D.p.length];
  aberto=null;grava({...D,ok},{qf,lido,v3,ativo,hist});
  if(p.t==='aula'){const o={};p.a.forEach(k=>{o[k]=v?1:0;});dAu.set(o);}
  const n=p.t==='q'||p.t==='mix'?p.n:p.t==='treino'&&p.k==='port'?10:p.t==='sim'?60:0;
  if(n&&window.__dq)window.__dq.add(v?n:-n);
  if(p.t==='q'&&p.f)C.save(p.c,v);if(p.t==='sim')C.save(p.s,v);
  render();
}

/* ---------- textos e botões de cada passo ---------- */
const bt=(a,t,cls)=>`<button type="button" class="${cls||'xbtn2'}" ${a}>${t}</button>`;
const lk=(u,t)=>`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
/* 3D do capítulo: abre só as cenas dele, uma depois da outra. O 3D guarda no mesmo aparelho o que já foi visto */
const DENTRO=/github\.io$|^(localhost|127\.0\.0\.1)$/.test(location.hostname),CH3={contabilidade:'contab',estatistica:'estat',logica:'logica',penal:'penal',processo:'processo',constitucional:'consti',administrativo:'adm','legislacao-estadual':'leg','informatica':'info',portugues:'portugues'};
const vistas=id=>{const[a,L]=M.T3[id];try{const s=JSON.parse(localStorage.getItem('pcpe3d-'+CH3[a])||'{}').cenas||{};return L.filter(x=>s[x]).length;}catch(e){return 0;}};
const bt3=(id,t,cls)=>M.T3[id]?`<a class="${cls||'xbtn2'}" href="${DENTRO?'':'https://letslytherin.github.io/pcpe-estudo/'}3d-${M.T3[id][0]}.html#r=${M.T3[id][1].join(',')}"${DENTRO?'':' target="_blank" rel="noopener"'}>${t}</a>`:'';
function leitura(id){
  const lv=window.__livros&&window.__livros.map[id];
  return(window.__folhas&&window.__folhas[id]?bt(`data-folha="${id}"`,'Folha de revisão'):'')+(lv?bt(`data-livro="${lv[0]}:${lv[1]}"`,'Capítulo do livro'):'')+(window.__pod&&window.__pod[id]?bt(`data-pod="${id}"`,'Ouvir o podcast'):'');
}
function passo(p){
  const c=p.c&&!Array.isArray(p.c)?K[p.c]:null,cab=c?`${curto(c.d)}: ${nome(c)}`:'';
  switch(p.t){
  case'rev':return{t:'Revisar erros antigos',d:'Responda de cabeça e só depois vire o cartão. Passou de 10 minutos, pare: o resto volta amanhã.',peca:'rev'};
  case'aula':return{t:`Assistir ${pl(p.a.length,'aula','aulas')} no Gran`,s:cab,d:/^[NP]/.test(p.a[0])?'Veja em 1,5x. No fim de cada aula, pause e explique em voz alta, como se fosse para uma criança. Onde travar, volte.':'Veja em 1,5x, com papel na mão. Quando o professor começar uma conta, pause e tente antes.',
    x:`<ul class="ps-l">${p.a.map(k=>{const x=AK[k];return`<li><b>${esc(x[3])}</b><small>${MAT[x[0]]} · Tópico ${x[1]}, aula ${x[2]} · ${M.vmin(x)} min em 1,5x</small></li>`;}).join('')}</ul>${lk(CURSO,'Abrir o curso no Gran ↗')}`};
  case't3d':{const n=M.T3[p.c][1].length,v=vistas(p.c);return{t:'Ver o assunto em 3D',s:cab,d:'Dê o seu palpite, veja a cena acontecer e leia a frase em voz alta. É o começo do capítulo: o resto fica mais fácil depois.',
    x:`<div class="ps-b">${bt3(p.c,v&&v<n?'Continuar no 3D':'Abrir as cenas em 3D','ps-go')}</div><p class="xsmall muted">${pl(n,'cena','cenas')}${v?`, ${pl(v,'já vista','já vistas')}`:''}. Passou do tempo? Pare onde está e marque como feito: as cenas ficam guardadas.</p>`};}
  case'ler':return{t:'Aprender pela trilha',s:cab,d:M.AULAS[p.c]?'Comece do zero: aula curta e as questões do Básico. Depois disso, a videoaula fica bem mais fácil.':'Comece pela aula da trilha, que explica do zero. Ficou dúvida? Aí sim abra a folha ou o capítulo do livro.',x:`<div class="ps-b">${bt(`data-tri="${p.c}"`,'Abrir na trilha','ps-go')}${leitura(p.c)}</div>`};
  case'q':{const u=window.__gqUrl?window.__gqUrl(p.c):'';return{t:`Fazer ${p.n} questões`,s:cab,d:p.f?'Leia a última frase do enunciado antes de tudo. Ao terminar, este capítulo fica concluído.':'Só do assunto que você acabou de ver, para fixar.',
    x:`${window.__bancoCap?`<p><b>Pela trilha:</b> aula curta e uma bateria só deste assunto, no degrau em que você está. Terminou a bateria? Pode marcar como feito.</p><div class="ps-b">${bt(`data-tri="${p.c}"`,'Abrir na trilha','ps-go')}${bt(`data-fx="${p.c}"`,'Só questões de prova')}</div>`:''}<div class="ps-b">${u?lk(u,'Abrir no Gran, já filtrado ↗'):''}${leitura(p.c)}</div>`};}
  case'treino':return p.k==='port'?{t:'Fazer 10 questões de Português',d:'É a sua melhor matéria: mantenha quente para garantir esses pontos.',x:`<div class="ps-b"><a class="ps-go" href="#" data-gqdyn="w8-dia0">Abrir no Gran, já filtrado ↗</a></div>`}
    :p.k==='casos'?{t:'Resolver 3 casos de Direito',d:'Siga os passos sem pular nenhum. Três casos bastam.',peca:'direito'}
    :{t:'Fazer 3 contas passo a passo',d:'Uma conta por vez, escrevendo cada passo. Três bastam.',peca:'contas'};
  case'corr':return{t:'Entender o que você errou hoje',d:'Para cada erro, escreva uma frase no papel: "Errei porque...". Não errou nada? Marque como feito.',x:`<div class="ps-b">${bt('data-ir="raiox"','Abrir o Raio-X')}</div>`};
  case'disc':return{t:'Escrever a discursiva da semana',d:'Um tema, até 30 linhas. O passo a passo leva você pela mão.',x:`<div class="ps-b">${bt('data-ir="red"','Abrir a Redação')}</div>`};
  case'erros':return{t:'Refazer os erros da semana',d:'Abra o caderno e refaça as questões prontas, sem olhar o gabarito.',x:`<div class="ps-b">${bt('data-ir="erros"','Abrir o caderno de erros')}</div>`};
  case'sim':return{t:'Fazer o simulado',s:p.n,d:'60 questões em até 3 horas, sem consulta e sem celular. Comece por Português, deixe as contas longas para o fim.',x:`<p class="xsmall muted">No Gran Questões, entre em Simulados e busque "PC PE". ${/novas/.test(p.n)?'Se não houver simulado novo, monte um com 60 questões da Cebraspe que você nunca resolveu.':''}</p>${lk('https://questoes.grancursosonline.com.br/','Abrir o Gran Questões ↗')}`};
  case'nota':return{t:'Anotar a nota do simulado',d:'Registre os acertos da P1 e da P2. Hoje não precisa corrigir tudo: os erros entram na revisão.',x:`<div class="ps-b">${bt('data-ir="notas"','Abrir Notas')}</div>`};
  case'folhas':return{t:`Reler ${pl(p.c.length,'folha','folhas')} de revisão`,d:'Cubra a resposta, tente lembrar, confira. Não é para decorar tudo.',x:`<div class="ps-b">${p.c.map(i=>bt(`data-folha="${i}"`,esc(curto(K[i].d)+': '+nome(K[i])))).join('')}</div>`};
  case'mix':return{t:`Fazer ${p.n} questões misturadas`,d:'De assuntos que você já estudou, como na prova.',x:`<div class="ps-b"><a class="ps-go" href="#" data-mix="1">Abrir no Gran, já filtrado ↗</a></div>`};
  case'vesp':return{t:'Preparar a prova e descansar',d:'Separe documento com foto e caneta preta transparente, confira o local e o horário. Nada de matéria nova. Durma cedo.'};
  }
  return{t:'Estudar',d:''};
}
const FR=['Um passo por vez. Comece pelo número 1.','Você não precisa estudar tudo hoje. Só esta lista.','Errar aqui é barato. Cada erro de agora é um a menos na prova.','Pouco todo dia chega longe.','Se travar, diminua o passo, mas não pare.','Entender devagar ainda é entender.','Ninguém vê o seu treino de hoje, mas ele aparece na prova.'];
function frase(D){
  const F=M.dif(D.d,M.PROVA),A=Object.keys(st.ativo||{}).filter(x=>st.ativo[x]&&x<D.d).sort().pop();
  if(F===1)return'Você chegou até aqui. Hoje o trabalho é descansar.';
  if(!A)return'Plano novo, começando agora. Nada ficou atrasado.';
  if(M.dif(A,D.d)>=2)return'Que bom que você voltou. O plano já se ajustou: não tem atraso para pagar.';
  return FR[M.dif('2026-12-01',D.d)%FR.length];
}
/* dias que não deram certo: mostra que nada se acumulou e até onde o plano ainda cabe, em cada ritmo */
let fK='',fH='';
function faltas(D){
  const pri=Object.keys(st.ativo||{}).filter(x=>st.ativo[x]).sort()[0];if(!pri||pri>=D.d||M.dif(D.d,M.FIM_NOVO)<1)return'';
  const ruim=[1,2,3].map(n=>M.soma(D.d,-n)).filter(d=>{if(d<pri)return false;const x=(st.hist||{})[d];return x?x[0]<x[1]/2:!(st.ativo||{})[d];});
  if(!ruim.length)return'';
  const S=estado(),k=D.d+ruim+JSON.stringify(S);if(k===fK)return fH;
  const L=[240,180,120].map(T=>{const r=M.projeta(D.d,S,caps,T),A=r.sobra.filter(c=>c.pr==='A').length;let u='';r.dias.forEach(x=>x.p.forEach(p=>{if(p.f)u=x.d;}));
    return`<li><b>${T/60}h por dia:</b> ${!r.sobra.length?`dá tempo de ver tudo${u?', até '+dm(u):''}.`:A?`${pl(A,'capítulo que cai muito fica','capítulos que caem muito ficam')} de fora.`:`dá tempo de tudo que mais cai. ${pl(r.sobra.length,'capítulo menos cobrado fica','capítulos menos cobrados ficam')} só na folha de revisão.`}</li>`;});
  fK=k;return fH=`<div class="ps-falta"><p><b>Dias que não deram certo?</b> Você não precisa pagar: a lista de hoje já é a certa. Contando de hoje até a prova:</p><ul>${L.join('')}</ul><p class="xsmall">Dia pesado? Escolha 1h aí em cima e faça só o que aparecer.</p></div>`;
}
function provas(){const P=['No simulado, você foi de 20 para 26 acertos em um mês.','Em Português, você foi de 5 para 10 acertos em 12.'],n=caps.filter(c=>C.done[c.id]).length,d=Object.values(st.ativo||{}).filter(Boolean).length;
  if(n>1)P.push(`Você já fechou ${n} capítulos do edital.`);if(d>1)P.push(`Você já seguiu o plano em ${d} dias.`);return P[(M.dif('2026-12-01',hoje())+P.length)%P.length];}

/* ---------- tela HOJE ---------- */
const PECAS={rev:'rev',contas:'contas-card',direito:'direito-card'};
function guarda(){Object.values(PECAS).forEach(i=>{const e=$(i);if(e)$('pecas').appendChild(e);});const t=$('h-treino');if(t)$('pecas').appendChild(t);}
function render(){
  const D=dia(),F=M.dif(D.d,M.PROVA),fe=D.p.filter(p=>D.ok[p.i]).length,falta=D.p.filter(p=>!D.ok[p.i]).reduce((a,p)=>a+p.m,0);
  const w=M.dt(D.d).getDay();
  let t=`<h2>${DIAS[w]}, ${dm(D.d)}</h2>`;
  if(F<=0){t+=`<p class="ps-f">${F===0?'É hoje. Leia a última frase primeiro, respire entre uma questão e outra e deixe a difícil para o fim. Você treinou para isto.':'Você chegou até o fim. Descanse antes de conferir qualquer gabarito.'}</p>`;}
  else{
    t+=`<p class="muted">${F===1?'Falta 1 dia':`Faltam ${F} dias`} para a prova</p><p class="ps-f">${esc(frase(D))}</p>`;
    if(F>1)t+=`<p class="ps-q"><b>Quanto tempo você tem hoje?</b></p><div class="ps-t" role="group" aria-label="Tempo de hoje">${[[30,'30 min'],[60,'1h'],[120,'2h'],[180,'3h'],[240,'4h']].map(([m,x])=>`<button type="button" data-tempo="${m}" aria-pressed="${D.T===m}">${x}</button>`).join('')}</div><p class="xsmall muted">Dia difícil? Escolha 30 min. Conta como dia cumprido.</p>`;
    t+=`<div class="bar" aria-hidden="true"><i style="width:${D.p.length?fe/D.p.length*100:0}%"></i></div><p class="xsmall" aria-live="polite"><b>${fe} de ${D.p.length}</b> passos feitos${falta?` · faltam ${h(falta)}`:''}</p>`;
  }
  if(F>1)t+=faltas(D);
  const topo=$('ps-topo');if(topo._h!==t){topo._h=t;topo.innerHTML=t;}
  const at=D.p.find(p=>!D.ok[p.i]),abre=aberto===null?(at?at.i:'fisico'):aberto,vis=[];
  let o='<ol class="ps">';
  D.p.forEach((p,n)=>{const x=passo(p),ok=!!D.ok[p.i],on=abre===p.i,agora=at&&at.i===p.i;if(on&&x.peca)vis.push([p.i,PECAS[x.peca]]);
    o+=`<li class="ps-i${ok?' ok':''}${agora?' ag':''}"><button type="button" class="ps-h" data-abre="${p.i}" aria-expanded="${on}"><span class="ps-n" aria-hidden="true">${ok?'✓':n+1}</span><span class="ps-x"><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><span class="ps-m">${agora?'<em>AGORA</em>':''}${ok?'feito':p.m+' min'}</span></button>`;
    const rod=(p.t==='q'||p.t==='mix'||(p.t==='treino'&&p.k==='port'))&&window.__rod;
    if(on)o+=`<div class="ps-c"><p>${esc(x.d)}</p>${x.x||''}${rod?rod.passo(p,D.d):p.t==='corr'&&window.__rod?window.__rod.hoje():''}<div data-slot="${p.i}"></div>${ok?bt(`data-des="${p.i}"`,'Desmarcar'):rod&&!rod.tem(D.d,p.i)?bt(`data-ok="${p.i}"`,'Concluir sem análise','er-mais'):bt(`data-ok="${p.i}"`,'Feito, próximo passo','ps-ok')}</div>`;
    o+='</li>';});
  if(F>1){const on=abre==='fisico';o+=`<li class="ps-i ps-fis"><button type="button" class="ps-h" data-abre="fisico" aria-expanded="${on}"><span class="ps-n" aria-hidden="true">+</span><span class="ps-x"><b>Treino do TAF</b><small>Em outro horário, fora do tempo de estudo</small></span></button>${on?'<div class="ps-c"><div data-slot="fisico"></div></div>':''}</li>`;if(on)vis.push(['fisico','h-treino']);}
  o+='</ol>';
  if(F>1&&!at&&D.p.length)o+=`<div class="ps-fim"><b>Estudo de hoje concluído ✓</b><p>${esc(provas())}</p><p>Pode parar sem culpa. Descansar também faz parte.</p>${bt('data-mais="30"','Quero fazer mais 30 min')}</div>`;
  if(host._h!==o){host._h=o;guarda();host.innerHTML=o;vis.forEach(([i,e])=>{const s=host.querySelector(`[data-slot="${i}"]`),k=$(e);if(s&&k)s.appendChild(k);});}
  if(window.__dq)window.__dq.meta(D.p.reduce((a,p)=>a+(p.t==='q'||p.t==='mix'?p.n:p.t==='treino'&&p.k==='port'?10:p.t==='sim'?60:0),0));
  if(!$('tab-crono').hidden)rPlano();
  if(window.__plano)mud.forEach(f=>f());
}
$('hoje').addEventListener('click',e=>{const b=e.target.closest('[data-tempo],[data-abre],[data-ok],[data-des],[data-ir],[data-mais],[data-mix]');if(!b)return;const d=b.dataset;
  if(b.closest('#pecas,#rev,#contas-card,#direito-card'))return;
  if(d.tempo)refaz(+d.tempo);
  else if(d.mais)refaz(0,+d.mais);
  else if(d.abre){const a=b.getAttribute('aria-expanded')==='true';aberto=a?'':d.abre;render();const n=host.querySelector(`[data-abre="${d.abre}"]`);if(n)n.focus({preventScroll:true});}
  else if(d.ok){marca(d.ok,true);const n=host.querySelector('.ps-i.ag .ps-h')||host.querySelector('.ps-fim');if(n){n.closest('li,div').scrollIntoView({block:'center'});if(n.focus)n.focus({preventScroll:true});}}
  else if(d.des)marca(d.des,false);
  else if(d.mix){e.preventDefault();const L=FILA.filter(c=>c.pr==='A'&&C.done[c.id]&&(window.__gq||{})[c.id]);const c=L[M.dif('2026-12-01',hoje())%Math.max(1,L.length)];window.open(L.length?mixUrl(L):window.__gqUrl(c?c.id:'w8-10'),'_blank','noopener');}
  else if(d.ir){window.__tab(d.ir==='erros'?'raiox':d.ir);if(d.ir==='erros')setTimeout(()=>$('err-card').scrollIntoView({block:'start'}),50);}
});
function mixUrl(L){const cs=new Set(),k=M.dif('2026-12-01',hoje());L.map((c,i)=>L[(i*7+k)%L.length]).slice(0,12).forEach(c=>{const g=window.__gq[c.id];if(g[0][0]!=='D'&&g[2]!==1)g[0].split(',').forEach(x=>cs.add(x));});
  return'https://questoes.grancursosonline.com.br/aluno/filtro/concursos?tiposProva=1&banca=27&tipo=multipla+escolha&nivel=1&anos=2026%2C2025%2C2024%2C2023%2C2022%2C2021%2C2020%2C2019&resolucao=NAORESOLVI&assunto='+[...cs].join('%2C')+'&desatualizada=0&anulada=0';}

/* ---------- aba PLANO ---------- */
let pH='';const ab={};
function rPlano(){
  const D=dia(),S=estado();D.p.forEach(p=>{if(!D.ok[p.i])M.aplica(p,S);});
  const R=M.projeta(M.soma(D.d,1),S,caps),dias=[{d:D.d,p:D.p}].concat(R.dias);
  const SM=[];dias.forEach(x=>{const w=(M.dt(x.d).getDay()+6)%7,k=M.soma(x.d,-w);let s=SM.find(y=>y.k===k);if(!s)SM.push(s={k,dias:[]});s.dias.push(x);});
  const fe=caps.filter(c=>C.done[c.id]),nfe=caps.filter(c=>!C.done[c.id]),fut=caps.filter(c=>!C.done[c.id]&&R.S.done[c.id]),sob=caps.filter(c=>!R.S.done[c.id]);
  let ultA='',ultN='';dias.forEach(x=>x.p.forEach(p=>{if(p.f){ultN=x.d;if(K[p.c].pr==='A')ultA=x.d;}}));const ate=sob.length||!ultN?M.FIM_NOVO:ultN;const sobA=sob.filter(c=>c.pr==='A').length;
  const chk=c=>`<label class="pn-c"><input type="checkbox" data-cap="${c.id}"${C.done[c.id]?' checked':''}><span><b>${esc(nome(c))}</b><small>${esc(curto(c.d))}${c.pr==='A'?' · cai muito':''}</small></span></label>`;
  const det=(k,t,b)=>`<details class="xmore" data-k="${k}"${ab[k]?' open':''}><summary>${t}</summary>${b}</details>`;
  const porMat=L=>[...new Set(L.map(c=>c.d))].map(d=>`<h3>${esc(curto(d))}</h3>${L.filter(c=>c.d===d).map(chk).join('')}`).join('');
  let o=`<section class="card"><h2>De hoje até a prova</h2><p><b>${fe.length} de ${caps.length}</b> capítulos fechados.</p><div class="bar" aria-hidden="true"><i style="width:${fe.length/caps.length*100}%"></i></div>
   <ol class="pn-f"><li><b>Até ${dm(ate)}: aprender.</b> Primeiro o que mais cai${sobA?`. No ritmo atual, ${pl(sobA,'capítulo importante fica','capítulos importantes ficam')} de fora: veja a lista no fim desta página.`:ultA?`, que termina por volta de ${dm(ultA)}.`:'.'}</li><li><b>Depois, até 05/03: segunda volta.</b> Folhas de revisão, questões misturadas e simulados.</li><li><b>06/03: descansar.</b> Prova no domingo, 07/03.</li></ol>
   <p class="xsmall muted">Conta com 4h todos os dias. Pulou um dia? O plano se refaz sozinho.</p>
   ${det('ja','Já estudei algum destes? Marque aqui',`<p class="xsmall muted">Marque só o que você já estudou de verdade. Sai do plano na hora.</p>${porMat(nfe)}`)}</section>`;
  o+=`<section class="card"><h2>Semana a semana</h2>${SM.map((s,i)=>{
    const cs=[...new Set(s.dias.flatMap(x=>x.p.filter(p=>p.c&&!Array.isArray(p.c)).map(p=>p.c)))],fim=new Set(s.dias.flatMap(x=>x.p.filter(p=>p.f).map(p=>p.c)));
    const nA=s.dias.reduce((a,x)=>a+x.p.reduce((b,p)=>b+(p.t==='aula'?p.m:0),0),0),nQ=s.dias.reduce((a,x)=>a+x.p.reduce((b,p)=>b+(p.t==='q'||p.t==='mix'?p.n:p.k==='port'?10:0),0),0),sm=s.dias.flatMap(x=>x.p.filter(p=>p.t==='sim').map(p=>`<li><b>Simulado em ${dm(x.d)}</b>: ${esc(p.n)}</li>`)),di=s.dias.some(x=>x.p.some(p=>p.t==='disc'));
    const ult=s.dias[s.dias.length-1].d;
    return det('s'+s.k,`${i===0?'Esta semana':dm(s.k)+' a '+dm(ult)}<small>${cs.length?pl(cs.length,'capítulo','capítulos'):'segunda volta'}${sm.length?' · simulado':''}</small>`,
     `<ul class="pn-l">${cs.map(c=>`<li${C.done[c]?' class="ok"':''}><b>${esc(nome(K[c]))}</b><small>${esc(curto(K[c].d))}${fim.has(c)?'':' · continua na próxima'}</small></li>`).join('')}${cs.length?'':'<li>Folhas de revisão e questões misturadas</li>'}${sm.join('')}${di?'<li><b>Discursiva</b> no domingo</li>':''}</ul><p class="xsmall muted">Cerca de ${nQ} questões${nA?` e ${h(nA)} de aula em 1,5x`:''}.</p>`);}).join('')}</section>`;
  const ref=fe.filter(c=>M.faltam(c,{vis:au}).length);
  o+=`<section class="card"><h2>O que ficou de fora, de propósito</h2>
   ${sob.length?det('fora',`Só pela folha de revisão (${sob.length})`,`<p class="xsmall muted">Leia a folha se sobrar tempo, toque para abrir.</p><div class="ps-b">${sob.map(c=>bt(`data-folha="${c.id}"`,esc(curto(c.d)+': '+nome(c)))).join('')}</div>`):''}
   ${det('aulas','Aulas do Gran para pular',`<ul class="rd-ul"><li><b>Raciocínio Lógico:</b> logaritmo, exponencial, função do 2º grau e simulados em vídeo.</li><li><b>Contabilidade:</b> folha de pagamento, variação cambial, financiamentos, duplicatas e as 7 aulas de NBC.</li><li><b>Estatística:</b> assimetria e curtose.</li><li><b>Processo Penal:</b> juiz das garantias, princípios e juizados.</li><li><b>Penal:</b> honra, periclitação da vida, licitações e aplicação da lei penal no espaço.</li><li><b>Outras matérias:</b> vídeo só quando travar em um assunto.</li></ul>`)}
   ${ref.length?det('ref',`Aulas de reforço de capítulos já fechados (${ref.reduce((a,c)=>a+M.faltam(c,{vis:au}).length,0)})`,`<p class="xsmall muted">Só se você errar questão desses assuntos.</p><ul class="ps-l">${ref.map(c=>M.faltam(c,{vis:au}).map(x=>`<li><b>${esc(x[3])}</b><small>${MAT[x[0]]} · Tópico ${x[1]}, aula ${x[2]} · ${M.vmin(x)} min em 1,5x</small></li>`).join('')).join('')}</ul>`):''}
   ${fe.length?det('fe',`Capítulos fechados (${fe.length})`,porMat(fe)):''}</section>`;
  if(o!==pH){pH=o;plano.innerHTML=o;}
}
plano.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k){ab[k]=e.target.open;pH='';}},true);
plano.addEventListener('change',e=>{const k=e.target.dataset.cap;if(!k)return;const y=scrollY;C.save(k,e.target.checked);
  const D=dia();if(st.dia&&st.dia.d===D.d&&D.p.some(p=>p.c===k&&!D.ok[p.i]))refaz(D.T);render();window.scrollTo(0,y);});
$('tb-crono').addEventListener('click',()=>rPlano());

document.addEventListener('visibilitychange',()=>{if(!document.hidden){aberto=null;render();}});
dAu=window.__st.docStore('progresso/aulas',v=>{au=v||{};if(dSt)render();});
dSt=window.__st.docStore('progresso/plano',v=>{st=v||{};if(dSt)render();});
const ant=window.__hoje;window.__hoje=()=>{ant&&ant();render();};
/* um passo feito pelo widget num dia em que o app não foi aberto: entra no progresso, sem mexer na lista de hoje */
function efeito(d,w,v){
  const c=typeof w.c==='string'?'w'+w.c:'',e3=/^t3d/.test(w.i||''),qf={...(st.qf||{})},lido={...(st.lido||{})},v3={...(st.v3||{})},ativo={...(st.ativo||{})};
  if(v)ativo[d]=1;if(w.t==='q'&&K[c])qf[c]=Math.max(0,(+qf[c]||0)+(v?w.n:-w.n));if(w.t==='ler'&&K[c])(e3?v3:lido)[c]=v?1:0;
  if(w.t==='aula'&&K[c]){const L=(M.AULAS[c]||[]).map(M.ak),X=v?L.filter(k=>!au[k]).slice(0,w.n):L.filter(k=>au[k]).slice(-w.n),o={};X.forEach(k=>{o[k]=v?1:0;});dAu.set(o);}
  dSt.set({qf,lido,v3,ativo});
  const n=w.t==='q'||w.t==='mix'?w.n:w.t==='treino'&&w.k==='port'?10:w.t==='sim'?60:0;if(n&&window.__dq)window.__dq.add(v?n:-n,d);
  if(w.t==='q'&&w.f&&K[c])C.save(c,!!v);if(w.t==='sim'&&M.SIMS[w.s])C.save(M.SIMS[w.s][1],!!v);
  render();
}
const mud=[];
render();window.__plano={render,dia,rPlano,marca,efeito,estado,guardado:d=>st.dia&&st.dia.d===d?st.dia:null,aoMudar:f=>mud.push(f)};
})();
