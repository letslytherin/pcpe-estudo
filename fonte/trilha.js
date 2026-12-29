/* ---------- TRILHA DE SUCESSO: cada tópico do edital em 3 degraus. Aula curta, bateria só daquele assunto, e o próximo só abre quando este firma ---------- */
(function(){
const $=id=>document.getElementById(id),host=$('trilha'),C=window.__crono,ST=window.__st,B=window.__banco,F=window.__folhas||{},Z=window.__zero||{},TR=window.__treinos||{},PT=window.__port||{};if(!host||!C||!ST||!B)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),seco=s=>String(s).replace(/\*\*/g,'');
const pl=(n,a,b)=>n+' '+(n===1?a:b),mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),pk=a=>a[Math.floor(Math.random()*a.length)];
const num=x=>{const r=Math.round(x*100)/100;return(r<0?'−':'')+Math.abs(r).toLocaleString('pt-BR');};
const dia=n=>{const d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');},ddmm=d=>d.slice(8,10)+'/'+d.slice(5,7);
const curto=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral',''),nome=c=>String(c.c).replace(/^\d+[ab]?\.\s*/,'');
/* Lógica: primeiro reconhecer o tipo (exercícios do texto), depois as contas e frases sorteadas */
Object.keys(PT).forEach(k=>TR[k]=PT[k].rl?PT[k].t.concat((TR[k]||[]).filter(t=>t.g||t.m)):PT[k].t);
const CAP={};C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'&&!CAP[i.id]&&Z[i.id])CAP[i.id]=i;}));
const D1=['Contabilidade Geral','Raciocínio Lógico','Estatística'],DS=[...new Set(Object.values(CAP).map(c=>c.d))].sort((a,b)=>(D1.includes(b)-D1.includes(a))||(D1.includes(a)?D1.indexOf(a)-D1.indexOf(b):a.localeCompare(b)));
const POR={};DS.forEach(d=>{POR[d]=Object.values(CAP).filter(c=>c.d===d).sort((a,b)=>parseFloat(a.c)-parseFloat(b.c)||a.c.localeCompare(b.c));});
/* Português e Lógica: a ordem do livro */
const OP=Object.keys(PT);DS.forEach(d=>{if(POR[d].every(c=>PT[c.id]))POR[d].sort((a,b)=>OP.indexOf(a.id)-OP.indexOf(b.id));});
const GR=['','Básico','Médio','Avançado'],TAM=[0,12,14,14],MIN=[0,.7,.75,.8],VOLTA=[2,7,15],KS='pcpe-trilha-sessao',LET='ABCDE';
const LIVRE=['w1-8','w9-8','w2-8','w8-10','w2-10'];
const INTRO={'Raciocínio Lógico':'A ordem e o jeito de pensar seguem os seus 12 PDFs do professor Pedro Campos: primeiro reconhecer o tipo do problema, só depois fazer a conta. As aulas e os exercícios foram escritos para o app. Razão e proporção e Lógica proposicional ficam sempre abertas.','Contabilidade Geral':'O jeito de pensar segue os seus PDFs do professor Claudio Zorzo: trate cada conta como uma pessoa e pergunte quem recebeu e quem entregou. As aulas e os exercícios foram escritos para o app. Patrimônio fica sempre aberto.','Estatística':'O jeito de fazer segue os seus PDFs do professor Thiago Cardoso: primeiro entender o que o número quer dizer, depois a conta em passos. As aulas e os exercícios foram escritos para o app.','Direito Penal':'A sequência segue os seus PDFs dos professores Douglas Vargas e Thiago Pacheco: primeiro a pergunta que separa um crime do outro, depois as formas mais graves, por fim as trocas da banca. As aulas e os exercícios foram escritos para o app, com as mudanças de 2025 e 2026.','Direito Processual Penal':'A sequência segue os seus PDFs dos professores Douglas Vargas e Thiago Pacheco: quem faz o quê, em que momento e em que prazo. As aulas e os exercícios foram escritos para o app, com as mudanças de 2025 e 2026.','Direito Constitucional':'A ordem segue os seus PDFs do professor Aragonê Fernandes: primeiro o que a regra diz, depois a exceção, por fim a palavra que a banca troca. As aulas e os exercícios foram escritos para o app. Poderes, administração pública e segurança pública não têm PDF seu e seguem a folha de revisão.','Direito Administrativo':'A ordem segue os seus PDFs do professor Diogo Surdi: primeiro a ideia, depois a comparação entre as figuras parecidas, por fim os prazos e as pegadinhas. As aulas e os exercícios foram escritos para o app.','Legislação Estadual':'A ordem segue os seus PDFs do professor Diogo Surdi: o estatuto geral, o estatuto do policial, a carreira e a Constituição de Pernambuco. As aulas e os exercícios foram escritos para o app.','Informática':'A ordem segue os seus PDFs do professor Fabrício Melo: primeiro para que serve, depois o que parece igual e não é, por fim os números e as pegadinhas. As aulas e os exercícios foram escritos para o app.','Português':'A ordem e o jeito de analisar seguem os livros da Flávia Rita: primeiro a palavra, depois a frase, depois o texto. As aulas e os exercícios foram escritos para o app. Colocação pronominal e Interpretação ficam sempre abertas.'};
let st={},ses=null,disc='',pronto=false,rodando=false;
const N=id=>(st.t||{})[id]||{n:0},vence=id=>{const x=N(id);return x.n>2&&!!x.v&&x.v<=dia();};
const doPlano=()=>{const P=window.__plano;if(!P)return[];const D=P.dia();return[...new Set(D.p.filter(p=>typeof p.c==='string'&&CAP[p.c]).map(p=>p.c))];};
function aberto(id){const L=POR[CAP[id].d],k=L.indexOf(CAP[id]);return k===0||LIVRE.includes(id)||N(L[k-1].id).n>2||N(id).n>0||!!N(id).c||doPlano().includes(id);}
const feitos=d=>POR[d].reduce((a,c)=>a+Math.min(3,N(c.id).n),0);
function salva(){try{ses?localStorage.setItem(KS,JSON.stringify(ses)):localStorage.removeItem(KS);}catch(e){}}
function put(id,o){doc.set({t:{...(st.t||{}),[id]:{...N(id),...o}}});}
/* ----- montar a bateria ----- */
/* a ordem de dificuldade é uma regra (tamanho, itens I/II/III, caso, tribunal), não uma estatística de erros */
function peso(q){const t=q.s.map(x=>typeof x==='string'?x:x.tab.flat().join(' ')).join(' '),o=q.o.join(' ');
  return(t.length+o.length)/500+(/\b(I|II|III)\b/.test(t)?1:0)+(/hipot[ée]tic|Considere que|Suponha/.test(t)?1:0)+(/STF|STJ|jurisprud|entendimento/i.test(t+o)?1:0)+(q.tx?.7:0)-(q.b?1:0);}
function reais(id,g){const V=B.Q().filter(q=>q.cap.id===id&&!q.ined).sort((a,b)=>peso(a)-peso(b)),n=V.length,a=Math.min(4,Math.floor(n/3)),b=a+Math.min(6,Math.ceil((n-a)/2));
  const L=g===1?V.slice(0,a):g===2?V.slice(a,b):V.slice(b),r=q=>((B.st().r||{})[q.id]||{t:''}).t;
  return L.map(q=>[r(q)===''?0:r(q).endsWith('x')?1:2,q]).sort((x,y)=>x[0]-y[0]).map(x=>({k:'rq',id:x[1].id}));}
const mc=(lab,e,certa,outras,c,tr)=>{const o=mix([certa,...mix([...new Set(outras)].filter(x=>x!==certa)).slice(0,4)]);return{k:'mc',lab,e,o,g:o.indexOf(certa),c,...(tr||{})};};
const ZE=id=>Z[id];
function certoErrado(id){return ZE(id).q.map(x=>({k:'mc',lab:'Certo ou errado?',e:x[1],o:['Certo','Errado'],g:x[0]?0:1,c:x[2],fx:1}));}
function palavras(id){const eu=ZE(id).p,d=POR[CAP[id].d].filter(c=>c.id!==id).flatMap(c=>ZE(c.id).p);return eu.map(p=>mc('O que quer dizer?',`“${p[0]}”`,p[1],[...eu.filter(x=>x!==p).map(x=>x[1]),...mix(d.filter(x=>x[0]!==p[0])).slice(0,2).map(x=>x[1])],`${p[0]}: ${p[1]}.`));}
const sig=s=>new Set(seco(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]{4,}/g)||[]);
function cartoes(id){const cs=F[id].cards;return cs.map(c=>{const pista=seco(c.key),P=sig(pista+' '+(c.pts[0]||'')),out=cs.filter(x=>{if(x===c)return false;const S=sig(x.t+' '+x.key+' '+x.pts.join(' '));return[...P].filter(w=>S.has(w)).length<P.size*.4;}).map(x=>x.t);
  return out.length>=3&&P.size>4&&![...sig(c.t)].some(w=>sig(pista+' '+c.pts[0]).has(w))?mc('De que estamos falando?',pista+(c.pts[0]?' '+seco(c.pts[0]):''),c.t,out,`É “${c.t}”. ${seco(c.ctx||'')}`):null;}).filter(Boolean);}
function consertos(id){const p=F[id].peg;return p.map(x=>mc('Esta frase está errada. Qual é o conserto?',seco(x[0]),seco(x[1]),p.filter(y=>y!==x).map(y=>seco(y[1])),`O certo é: ${seco(x[1])}`));}
const simula=(id,a,b)=>F[id].sim.slice(a,b).map(q=>{const o=mix(q.alts);return{k:'mc',lab:'Questão de treino',e:seco(q.e),o:o.map(seco),g:o.indexOf(q.alts[q.g]),c:seco(q.com).replace(/\b([Aa])s? op(ção|ções) [A-E](( e|,) [A-E])*/g,(m,a)=>(a==='A'?'Uma':'uma')+' das opções'),sm:1};});
function treino(id,i){const t=TR[id][i];if(t.p){const x=pk(t.p),o=x[3]||mix([...new Set(t.p.map(y=>y[1]))]).filter(y=>y!==x[1]).slice(0,4);return{...mc(t.q,x[0],x[1],o,`${x[1].replace(/[.!?]$/,'')}. ${x[2]}`),tr:i};}
  if(t.m){const x=t.m();return{...mc(t.q,x[0],x[1],x[2],`${x[1].replace(/[.!?]$/,'')}. ${x[3]}`),tr:i};}
  const q=t.g(),L=q.s[q.s.length-1][1],it={k:'ct',tr:i,n:t.n,t:q.t,q:q.q,s:q.s,v:t.v,alt:(q.alt||[]).filter(a=>Math.abs(a[0]-L)>.006)};
  if(t.v>2){const o=[[L,'']];it.alt.forEach(a=>{if(o.length<5&&(a[0]>=0||L<0)&&!o.some(z=>num(z[0])===num(a[0])))o.push([a[0],a[1]]);});const pas=Number.isInteger(L)?Math.max(1,Math.round(Math.abs(L)*.1)):Math.max(.05,Math.round(Math.abs(L)*10)/100);let k=1;
    while(o.length<5&&k<40){const v=L+(k%2?1:-1)*pas*Math.ceil(k/2);if((v>=0||L<0)&&!o.some(z=>num(z[0])===num(v)))o.push([v,'Esse número não sai da conta. Veja o caminho.']);k++;}it.o=o.sort((a,b)=>a[0]-b[0]);}
  return it;}
function treinos(id,g,n){const L=(TR[id]||[]).map((t,i)=>[t,i]).filter(x=>x[0].v===g).map(x=>x[1]);if(!L.length)return[];const out=[],viu=new Set();let k=0;while(out.length<n&&k<n*8){const it=treino(id,L[k%L.length]),c=it.e||it.t+it.q;k++;if(viu.has(c))continue;viu.add(c);out.push(it);}return out;}
/* Português e Lógica: sem jogo de significado. Só o assunto, com o mesmo teste repetido em frases novas, e depois as questões de prova */
function bateriaPT(id,g){const R=reais(id,g).slice(0,[0,2,6,9][g]),t=treinos(id,g,Math.max(g===1?10:g===2?8:5,TAM[g]-R.length));return[...(g===1?t.sort((a,b)=>a.tr-b.tr):t),...R];}
function bateria(id,g){if(PT[id])return bateriaPT(id,g);const ex=!!TR[id],T=TAM[g],r=reais(id,g);let A=[];
  if(g===1){A=[...mix(certoErrado(id)),...mix(palavras(id)).slice(0,ex?1:3)];const R=r.slice(0,ex?2:4),fal=T-A.length-R.length;
    A.push(...(ex?treinos(id,1,Math.max(4,fal-1)).concat(simula(id,0,1)):mix(cartoes(id)).slice(0,Math.max(0,fal-2)).concat(simula(id,0,2))));A.push(...R);}
  else if(g===2){const R=r.slice(0,ex?4:6),S=simula(id,ex?1:2,4);A=[...mix(consertos(id)).slice(0,ex?3:8),...S];A.splice(ex?0:A.length,0,...(ex?treinos(id,2,Math.max(4,T-A.length-R.length)):[]));A.push(...R);if(A.length<T)A.unshift(...mix(cartoes(id)).slice(0,T-A.length));}
  else{const R=r.slice(0,10),S=simula(id,4,6),t=ex?treinos(id,3,Math.max(4,T-R.length-S.length)):[];A=[...t,...S,...R];if(A.length<T)A.unshift(...mix(consertos(id)).slice(0,T-A.length));}
  return A;}
const revisao=id=>PT[id]?[...mix(reais(id,3).concat(reais(id,2))).slice(0,3),...treinos(id,3,5)].slice(0,5):[...mix(reais(id,3).concat(reais(id,2))).slice(0,3),...treinos(id,3,2),...mix(consertos(id)),...simula(id,4,6)].slice(0,5);
/* errou: a mesma ideia volta com outros números ou em outra ordem */
function denovo(it){const t=it.tr!=null&&(TR[ses.c]||[])[it.tr];if(t&&(it.k==='ct'?t.g&&t.n===it.n:t.q===it.lab))return{...treino(ses.c,it.tr),rep:(it.rep||0)+1};if(it.k==='mc'&&!it.fx){const c=it.o[it.g],o=mix(it.o);return{...it,o,g:o.indexOf(c),rep:(it.rep||0)+1};}return{...it,rep:(it.rep||0)+1};}
/* ----- andamento ----- */
function comeca(id,g){if(ses&&ses.log.length&&!(ses.c===id&&ses.g===g)&&!ses.fim&&!confirm(`Você está no meio de “${nome(CAP[ses.c])}”. Trocar e perder essa bateria?`)){rodando=true;tela(true);return;}
  if(ses&&ses.c===id&&ses.g===g&&!ses.fim){rodando=true;tela(true);return;}
  const f=g==='r'?revisao(id):bateria(id,g);ses={c:id,g,tela:g==='r'?'q':'aula',f,tot:f.length,i:0,log:[],volta:[],ruim:0,a:0,p:1,er:0};if(!N(id).c)put(id,{c:dia()});rodando=true;salva();tela(true);}
const it=()=>ses.f[ses.i];
function resp(ok,alt,msg){const x=it();if(ses.ok!=null)return;ses.ok=ok?1:0;ses.alt=alt;ses.msg=msg||'';ses.log.push(ok?1:0);if(ok){ses.ruim=0;if(!x.rep)ses.a++;}else{ses.ruim++;if((x.rep||0)<2)ses.volta.push([denovo(x),ses.log.length+3]);else ses.fraco=1;}
  if(x.k==='rq')B.grava(B.M()[x.id],alt);else if((x.k==='ct'||x.sm||x.tr!=null)&&window.__dq)window.__dq.add(1);
  salva();if(x.k==='rq'&&window.__errRender)window.__errRender();tela(false,'.bq-g');}
function anda(){ses.ok=null;ses.alt=null;ses.msg='';ses.p=1;ses.er=0;ses.aj=0;
  if(ses.g!=='r'&&ses.ruim>=2){ses.ruim=0;ses.tela='pausa';return;}
  const n=ses.log.length,k=ses.volta.findIndex(v=>v[1]<=n);
  if(k>=0&&ses.g!=='r'){ses.f.splice(ses.i+1,0,ses.volta.splice(k,1)[0][0]);ses.i++;return;}
  if(ses.i<ses.f.length-1){ses.i++;return;}
  if(ses.volta.length&&ses.g!=='r'){ses.f.push(ses.volta.shift()[0]);ses.i++;return;}
  acaba();}
const poucas=id=>B.Q().filter(q=>q.cap.id===id&&!q.ined).length<8;
function acaba(){const t=ses.a/ses.tot,id=ses.c;ses.fim=1;
  if(ses.g==='r'){const b=(N(id).b||0)+1;ses.tela=t>=.8?'manteve':'soltou';put(id,ses.tela==='manteve'?{b,v:b<VOLTA.length?dia(VOLTA[b]):''}:{b:0,v:dia(1)});return;}
  if(t<MIN[ses.g]){ses.tela='quase';return;}
  if(ses.g===3&&poucas(id)&&window.__gqUrl&&window.__gqUrl(id)){ses.tela='gran';ses.fim=0;return;}
  passa();}
function passa(){ses.fim=1;const id=ses.c,n=Math.max(N(id).n,ses.g);put(id,{n,...(ses.g===3?{f:dia(),b:0,v:dia(VOLTA[0])}:{})});ses.tela='passou';}
/* ----- telas da aula ----- */
const cartao=c=>`<div class="tr-c"><h4>${md(c.t)}</h4><p class="tr-k">${md(c.key)}</p>${c.pts.length?`<ul>${c.pts.map(p=>`<li>${md(p)}</li>`).join('')}</ul>`:''}${c.mac?`<p class="tr-m"><b>Para lembrar:</b> ${md(c.mac)}</p>`:''}</div>`;
function exemplo(id,g){const L=(TR[id]||[]).filter(t=>t.g&&t.v===g);if(!L.length)return'';if(!ses.ex){const q=pk(L).g();ses.ex=q;salva();}const q=ses.ex;return`<section class="card"><h3>Um exemplo, passo a passo</h3><p>${esc(q.t)} <b>${esc(q.q)}</b></p><ol class="tr-o">${q.s.map(p=>`<li><b>${esc(p[0])}</b><br>${esc(p[3])}</li>`).join('')}</ol></section>`;}
const passos=(id,g)=>`<ol class="tr-o">${PT[id].g[g].p.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`;
function aulaPT(id,g,bt){const c=CAP[id],p=PT[id],x=p.g[g],f=F[id],m=Math.ceil(f.cards.length/2);
  const mais=g===1?f.cards.slice(0,m).map(cartao).join(''):g===2?f.cards.slice(m).map(cartao).join(''):f.avancado.map(a=>`<div class="tr-c"><h4>${md(a[0])}</h4><p>${md(a[1])}</p></div>`).join('')+`<h3>As pegadinhas</h3><dl class="tr-pg">${f.peg.map(q=>`<div><dt>✗ ${md(q[0])}</dt><dd>✓ ${md(q[1])}</dd></div>`).join('')}</dl>`;
  return`<section class="card"><p class="bq-m">${esc(curto(c.d))} · ${GR[g]}</p><h2>${esc(nome(c))}</h2><p class="tr-z">${esc(x.a)}</p><h3>Faça nesta ordem</h3>${passos(id,g)}</section>
   <section class="card"><h3>Veja um caso</h3><p class="tr-z"><b>${esc(x.x[0])}</b></p><details class="xmore"><summary>Pense primeiro. Depois abra o raciocínio</summary><p>${esc(x.x[1])}</p></details></section>${p.rl?exemplo(id,g):''}
   <section class="card"><h3>Para gravar</h3><ul class="tr-o">${x.g.map(y=>`<li>${esc(y)}</li>`).join('')}</ul><p class="tr-m"><b>Sua ficha:</b> feche os olhos e diga os passos em voz alta. Se travar, volte ao começo da aula.</p><p class="xsmall muted">Quer ler mais? ${p.rl?esc(x.l)+(x.l.startsWith('PDF')&&!x.l.includes('folha')&&p.pr?`, d${/ e /.test(p.pr)?'os professores':'o professor'} ${esc(p.pr)}.`:'.'):`Português Descomplicado, da Flávia Rita: páginas ${esc(p.pg[0])}.${p.pg[1]?` Fichamento para preencher: ${/ /.test(p.pg[1])?'páginas':'página'} ${esc(p.pg[1])} do PDF.`:''}`}</p></section>
   <section class="card">${bt}</section><section class="card"><details class="xmore"><summary>Ver a regra completa</summary>${mais}</details></section>`;}
function aula(){const id=ses.c,g=ses.g,c=CAP[id],f=F[id],z=ZE(id),m=Math.ceil(f.cards.length/2),P=window.__folhaPecas,bt=`<button type="button" class="ps-ok" data-tr="vai">${ses.log.length?'Voltar às questões':`Entendi. Praticar com ${pl(ses.tot,'questão','questões')}`}</button>`;
  if(PT[id])return aulaPT(id,g,bt);
  let h=`<section class="card"><p class="bq-m">${esc(curto(c.d))} · ${GR[g]}</p><h2>${esc(nome(c))}</h2>`;
  if(g===1)h+=`${z.z.map(p=>`<p class="tr-z">${esc(p)}</p>`).join('')}<h3>Palavras que vão aparecer</h3><dl class="tr-p">${z.p.map(p=>`<div><dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd></div>`).join('')}</dl></section>${exemplo(id,1)}<section class="card"><h3>O começo da regra</h3><p class="xsmall muted">Leia com calma. Não precisa decorar: as questões vão fixar.</p>${f.cards.slice(0,m).map(cartao).join('')}</section>`;
  else if(g===2)h+=`<p>Agora o resto da regra. Leia um cartão, cubra e diga com as suas palavras.</p></section>${exemplo(id,2)}<section class="card">${f.cards.slice(m).map(cartao).join('')}</section>${P?`<section class="card tr-f">${f.miolo.map(P.miolo).join('')}</section>`:''}`;
  else h+=`<p>Aqui estão os detalhes que a banca usa para derrubar quem só decorou.</p>${f.avancado.map(a=>`<div class="tr-c"><h4>${md(a[0])}</h4><p>${md(a[1])}</p></div>`).join('')}</section>${exemplo(id,3)}${f.mudou.length?`<section class="card"><h3>O que mudou</h3>${f.mudou.map(x=>`<div class="tr-c"><p><b>Antes:</b> ${md(x.antes)}</p><p><b>Agora:</b> ${md(x.agora)}</p></div>`).join('')}</section>`:''}<section class="card"><h3>As pegadinhas</h3><dl class="tr-pg">${f.peg.map(p=>`<div><dt>✗ ${md(p[0])}</dt><dd>✓ ${md(p[1])}</dd></div>`).join('')}</dl></section>`;
  return h+`<section class="card">${bt}</section>`;}
/* ----- telas das questões ----- */
const caminho=(x,k)=>x.s.slice(0,k).map(p=>`<p class="ct-ok">✓ ${esc(p[3])}</p>`).join('');
function conta(x){const fim=ses.ok!=null,passo=x.v===1||ses.aj,p=passo?x.s[ses.p-1]:null;
  let h=`<p class="bq-m">${esc(x.n)}</p><p class="bq-f">Exercício de treino para aprender. Não caiu em prova.</p><p class="ct-t">${esc(x.t)} <b>${esc(x.q)}</b></p>`;
  if(fim)return h+`<div class="bq-g ${ses.ok?'v':'x'}" role="status" tabindex="-1"><b>${ses.ok?'Certo!':'Ainda não.'}</b> ${esc(ses.msg)}</div><h4>O caminho</h4>${caminho(x,x.s.length)}<button type="button" class="ps-ok" data-tr="prox">Continuar</button>`;
  if(x.o&&!ses.aj)return h+`<div class="bq-o">${x.o.map((o,i)=>`<button type="button" class="bq-a" data-tro="${i}"><b>${LET[i]}</b><span>${num(o[0])}</span></button>`).join('')}</div><button type="button" class="xbtn2" data-tr="aj">Fazer passo a passo</button>`;
  h+=(passo?caminho(x,ses.p-1):'')+`<form class="ct-f"><label>${p?`<small>Passo ${ses.p} de ${x.s.length}</small>${esc(p[0])}`:'Sua resposta'}<input inputmode="text" autocomplete="off" required></label><button type="submit">Conferir</button></form>${ses.msg?`<p class="ct-m ct-ruim" role="status">${esc(ses.msg)}</p>`:''}`;
  return h+(p?`<button type="button" class="xbtn2" data-tr="dica">Me dá uma dica</button>`:`<button type="button" class="xbtn2" data-tr="aj">Fazer passo a passo</button>`);}
function quest(x){const fim=ses.ok!=null;
  if(x.k==='ct')return conta(x);
  if(x.k==='rq'){const q=B.M()[x.id];return B.questao(q,ses.alt,fim).replace(/data-bqa="/g,'data-tra="')+(fim?`<div class="bq-x">${B.comenta(q,ses.alt)}</div><button type="button" class="ps-ok" data-tr="prox">Continuar</button>`:`<button type="button" class="ps-ok" data-tr="resp"${ses.alt==null?' disabled':''}>Responder</button>`);}
  return`<p class="bq-m">${esc(x.lab)}</p><p class="bq-f">Exercício de treino para aprender. Não caiu em prova.</p><div class="bq-s"><p>${esc(x.e)}</p></div><div class="bq-o">${x.o.map((o,i)=>{const cl=fim?(i===x.g?' v':i===ses.alt?' x':''):'';const m=x.o.length===2&&x.fx?'':`<b>${LET[i]}</b>`;
    return fim?`<div class="bq-a${cl}${m?'':' tr-ce'}">${m}<span>${esc(o)}${i===x.g?(m?' <em>certa</em>':' ✓'):i===ses.alt?' <em>sua resposta</em>':''}</span></div>`:`<button type="button" class="bq-a${m?'':' tr-ce'}" data-tro="${i}">${m}<span>${esc(o)}</span></button>`;}).join('')}</div>
   ${fim?`<div class="bq-g ${ses.ok?'v':'x'}" role="status" tabindex="-1"><b>${ses.ok?'Certo!':'Errado.'}</b> ${esc(x.c)}</div><button type="button" class="ps-ok" data-tr="prox">Continuar</button>`:''}`;}
function corre(){const id=ses.c,c=CAP[id],g=ses.g,feitas=ses.f.slice(0,ses.i+(ses.ok!=null?1:0)).filter(x=>!x.rep).length,u=window.__gqUrl?window.__gqUrl(id):'';
  const top=`<div class="bq-top"><button type="button" data-tr="sai">‹ Trilha</button><span>${g==='r'?'Revisão':GR[g]}</span><span>${ses.tela==='q'?`${Math.min(ses.tot,feitas+(ses.ok!=null?0:1))} de ${ses.tot}`:''}</span></div>`,cab=`<p class="bq-m">${esc(curto(c.d))} · ${esc(nome(c))}</p>`;
  if(ses.tela==='aula')return top+aula();
  if(ses.tela==='q'){const x=it();return top+`<div class="bq-bar"><i style="width:${Math.round(feitas/ses.tot*100)}%"></i></div><section class="card bq-c">${x.rep?'<p class="bq-n">Esta ideia voltou porque você errou antes. Diga a regra em voz alta e tente.</p>':''}${quest(x)}</section>${PT[id]&&g!=='r'&&x.k!=='rq'?`<details class="xmore card"><summary>Ver os passos</summary>${passos(id,g)}</details>`:''}${g!=='r'?'<button type="button" class="xbtn2" data-tr="aula">Reler a aula</button>':''}`;}
  if(ses.tela==='pausa')return top+`<section class="card">${cab}<h2>Pausa. Foram dois erros seguidos.</h2><p>É aqui que um erro puxa o outro. Solte o ar devagar e leia de novo, em voz alta:</p>${PT[id]?passos(id,g):ZE(id).z.map(p=>`<p class="tr-z">${esc(p)}</p>`).join('')}<button type="button" class="ps-ok" data-tr="volta">Entendi, continuar</button><button type="button" class="xbtn2" data-tr="aula">Reler a aula inteira</button><button type="button" class="xbtn2" data-tr="sai">Parar e voltar depois</button></section>`;
  if(ses.tela==='gran')return top+`<section class="card">${cab}<h2>Última prova: 5 questões no Gran</h2><p>O app ainda tem poucas questões reais deste tópico. O link abre só ele.</p><div class="ps-b"><a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Abrir este tópico no Gran ↗</a></div><p><b>Quantas você acertou?</b> Com 4 ou 5, o tópico fecha.</p>${ses.gr!=null?`<p class="bq-n">Foram ${ses.gr} de 5. Leia o comentário das que errou e faça mais 5.</p>`:''}<div class="fx-n" role="group" aria-label="Quantas acertou">${[0,1,2,3,4,5].map(i=>`<button type="button" data-trg="${i}">${i}</button>`).join('')}</div><button type="button" class="xbtn2" data-tr="sai">Fazer depois</button></section>`;
  const pct=Math.round(ses.a/ses.tot*100),nota=`<p>Você acertou <b>${ses.a} de ${ses.tot}</b> na primeira tentativa (${pct}%).</p>`,L=POR[c.d],px=L[L.indexOf(c)+1],voltar='<button type="button" class="xbtn2" data-tr="fecha">Voltar à trilha</button>';
  if(ses.tela==='quase')return top+`<section class="card">${cab}<h2>Quase. Falta firmar este degrau</h2>${nota}<p>Para subir, a meta é ${Math.round(MIN[g]*100)}%. Não é castigo: é a base ficando forte. Releia a aula e faça outra bateria. Os exercícios vêm diferentes.</p><button type="button" class="ps-ok" data-tr="refaz">Reler e tentar de novo</button>${voltar}</section>`;
  if(ses.tela==='passou')return top+`<section class="card">${cab}<h2>${g===3?'Tópico dominado ✓':`${GR[g]} firme ✓`}</h2>${nota}<p>${g===3?`Ele volta em ${ddmm(N(id).v)}, com 5 questões, para você não esquecer.${px?` O próximo tópico abriu: <b>${esc(nome(px))}</b>.`:' Você fechou a matéria inteira!'}`:`O degrau <b>${GR[g+1]}</b> abriu.`}</p>${g<3?`<button type="button" class="ps-ok" data-tri="${id}" data-g="${g+1}">Subir para o ${GR[g+1].toLowerCase()}</button>`:px?`<button type="button" class="ps-ok" data-tri="${px.id}" data-g="1">Começar o próximo tópico</button>`:''}${voltar}</section>`;
  return top+`<section class="card">${cab}<h2>${ses.tela==='manteve'?'Continua firme ✓':'Este soltou um pouco'}</h2>${nota}<p>${ses.tela==='manteve'?(N(id).v?`Volta em ${ddmm(N(id).v)}.`:'Você passou por todas as revisões.'):'Esquecer é normal. Releia as pegadinhas hoje. Ele volta amanhã, com 5 questões.'}</p>${voltar}</section>`;}
/* ----- mapa ----- */
function prox(d){const L=POR[d],a=L.find(c=>N(c.id).n<3&&N(c.id).c&&aberto(c.id))||L.find(c=>N(c.id).n<3&&aberto(c.id));return a;}
function mapa(){const d=disc&&POR[disc]?disc:'',rv=Object.keys(CAP).filter(vence),hj=doPlano().filter(i=>N(i).n<3),tot=Object.keys(CAP).length,dom=Object.keys(CAP).filter(i=>N(i).n>2).length;
  const bt=(id,g,t,s)=>`<li><button type="button" data-tri="${id}" data-g="${g}"><span><b>${t}</b><small>${s}</small></span><em>›</em></button></li>`,li=id=>{const n=N(id).n;return bt(id,n+1,esc(nome(CAP[id])),`${esc(curto(CAP[id].d))} · ${GR[n+1]}`);};
  let h=`<section class="card"><h2>Trilha de sucesso</h2><p>Um assunto por vez: aula curta, depois uma bateria só dele. Básico firme abre o médio. Médio firme abre o avançado.</p>
   ${dom?`<div class="bar" aria-hidden="true"><i style="width:${dom/tot*100}%"></i></div><p class="xsmall"><b>${dom} de ${tot}</b> tópicos dominados</p>`:''}
   ${ses&&!ses.fim?`<button type="button" class="ps-ok" data-tr="cont">Continuar: ${esc(nome(CAP[ses.c]))} (${ses.g==='r'?'revisão':GR[ses.g].toLowerCase()})</button>`:''}
   ${B.Q().length?'':'<p class="bq-n">As questões de prova ainda não estão neste aparelho. A trilha funciona, mas só com os exercícios de treino. Abra a aba Questões para colocá-las.</p>'}
   ${rv.length?`<h3>Rever hoje</h3><ul class="fx-l">${rv.map(i=>bt(i,'r',esc(nome(CAP[i])),esc(curto(CAP[i].d))+' · 5 questões')).join('')}</ul>`:''}
   ${hj.length?`<h3>Do seu plano de hoje</h3><ul class="fx-l">${hj.map(li).join('')}</ul>`:''}</section>`;
  h+=`<section class="card"><h2>Escolha a matéria</h2><div class="bq-ds">${DS.map(x=>{const n=feitos(x),t=POR[x].length*3;return`<button type="button" data-trd="${esc(x)}" aria-pressed="${x===d}"><span>${esc(curto(x))}</span><b>${Math.round(n/t*100)}%</b><small>${D1.includes(x)?'Prioridade · ':''}${POR[x].filter(c=>N(c.id).n>2).length} de ${POR[x].length} tópicos</small><i style="width:${n/t*100}%"></i></button>`;}).join('')}</div></section>`;
  if(d){const at=prox(d);h+=`<section class="card" id="tr-mapa"><h2>${esc(curto(d))}</h2>${INTRO[d]?`<p>${INTRO[d]}</p>`:''}<ol class="tr-l">${POR[d].map((c,k)=>{const x=N(c.id),ab=aberto(c.id),on=at&&at.id===c.id,n=B.Q().filter(q=>q.cap.id===c.id&&!q.ined).length;
    return`<li class="${x.n>2?'dom':on?'on':ab?'':'fec'}"><span class="tr-n" aria-hidden="true">${x.n>2?'✓':k+1}</span><div><b>${esc(nome(c))}</b><small>${x.n>2?`Dominado${x.v?` · volta ${ddmm(x.v)}`:''}`:ab?`${n?pl(n,'questão real','questões reais')+' no app':'questões reais no Gran'}`:`Abre quando você dominar o tópico ${k}`}</small>
     ${ab?`<div class="tr-g">${[1,2,3].map(g=>{const f=x.n>=g,l=g<=x.n+1;return`<button type="button" class="${f?'ok':l?'ag':''}" data-tri="${c.id}" data-g="${g}"${l?'':' disabled'}>${f?'✓ ':''}${GR[g]}</button>`;}).join('')}</div>`:''}</div></li>`;}).join('')}</ol></section>`;}
  return h+`<section class="card"><details class="xmore"><summary>Como a trilha funciona</summary><p>São cerca de 40 exercícios por tópico: 12 no básico, 14 no médio e 14 no avançado.</p><p>As questões de prova aparecem com o nome do concurso. Os outros são exercícios de treino, feitos para aprender, e trazem esse aviso.</p><p>A divisão das questões de prova em fáceis e difíceis é uma regra do app: tamanho, itens para julgar, caso para analisar. Não é estatística de erros.</p><p>O que você erra volta algumas questões depois. O tópico do seu plano de hoje fica sempre aberto.</p></details></section>`;}
function tela(sobe,foco){if(ses&&(!CAP[ses.c]||ses.f.some(x=>x.k==='rq'&&!B.M()[x.id]))){ses=null;rodando=false;}
  host.innerHTML=rodando&&ses?corre():mapa();if(sobe)window.scrollTo({top:0});if(foco){const e=host.querySelector(foco);if(e){e.focus({preventScroll:true});e.scrollIntoView({block:'center'});}}cartaoHoje();}
function cartaoHoje(){const c=$('tr-hoje');if(!c)return;const rv=Object.keys(CAP).filter(vence),a=ses&&!ses.fim?ses.c:'';
  c.innerHTML=`<button type="button" class="bq-ir" data-tr="${a?'cont':'aba'}"><span><b>${a?'Continuar a trilha':'Trilha de sucesso'}</b><small>${a?esc(nome(CAP[a]))+' · '+(ses.g==='r'?'revisão':GR[ses.g].toLowerCase()):rv.length?pl(rv.length,'tópico para rever hoje','tópicos para rever hoje'):'Do básico ao avançado, um assunto por vez'}</small></span><i aria-hidden="true">›</i></button>`;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const D=b.dataset,a=D.tr;
  if(D.tri){if(window.__fechaCad)window.__fechaCad();window.__tab('trilha');const g=D.g==='r'?'r':+D.g||Math.min(3,N(D.tri).n+1);disc=CAP[D.tri].d;comeca(D.tri,g);return;}
  if(D.trd){disc=D.trd;tela();const m=$('tr-mapa');if(m)m.scrollIntoView({block:'start',behavior:'smooth'});return;}
  if(D.tra!=null){ses.alt=+D.tra;salva();tela(false,`[data-tra="${D.tra}"]`);return;}
  if(D.tro!=null){const x=it(),i=+D.tro;if(x.k==='ct'){const o=x.o[i],L=x.s[x.s.length-1][1];resp(o[0]===L,i,o[1]);}else resp(i===x.g,i);return;}
  if(D.trg!=null){ses.gr=+D.trg;if(window.__dq)window.__dq.add(5);if(ses.gr>=4)passa();salva();tela(true);return;}
  if(!a)return;
  if(a==='aba'||a==='cont'){window.__tab('trilha');rodando=a==='cont'&&!!ses;tela(true);}
  else if(a==='vai'||a==='volta'){ses.tela='q';if(a==='volta'){anda();}salva();tela(true);}
  else if(a==='aula'){ses.tela='aula';if(ses.ok!=null)anda();if(ses.tela!=='q'&&!ses.fim)ses.tela='aula';salva();tela(true);}
  else if(a==='resp'){const q=B.M()[it().id];if(ses.alt!=null)resp(ses.alt===q.g,ses.alt);}
  else if(a==='prox'){anda();salva();tela(true);}
  else if(a==='aj'){ses.aj=1;ses.p=1;ses.er++;ses.msg='';salva();tela(false,'.ct-f input');}
  else if(a==='dica'){ses.msg='Dica: '+it().s[ses.p-1][2];ses.er++;salva();tela(false,'.ct-f input');}
  else if(a==='refaz'){const c=ses.c,g=ses.g;ses=null;comeca(c,g);}
  else if(a==='sai'){rodando=false;disc=CAP[ses.c].d;tela(true);}
  else if(a==='fecha'){disc=CAP[ses.c].d;ses=null;rodando=false;salva();tela(true);}
});
const leNum=v=>{let t=v.replace(/[R$\s%]/g,'').replace(/[−–]/g,'-');t=t.includes(',')?t.replace(/\./g,'').replace(',','.'):/^-?\d{1,3}(\.\d{3})+$/.test(t)?t.replace(/\./g,''):t;return t===''?NaN:Number(t);};
host.addEventListener('submit',e=>{e.preventDefault();const x=it(),v=leNum(e.target.querySelector('input').value),u=x.s.length,passo=x.v===1||ses.aj;
  if(isNaN(v)){ses.msg='Escreva só o número.';tela(false,'.ct-f input');return;}
  const p=x.s[(passo?ses.p:u)-1],certo=Math.abs(v-p[1])<.006;
  if(certo){if(passo&&ses.p<u){ses.p++;ses.msg='';salva();tela(false,'.ct-f input');}else resp(x.v===1?ses.er<2:!ses.er,null,ses.er?(x.v===1&&ses.er<2?'Com um tropeço no caminho, tudo bem.':'Você chegou lá com ajuda. Ela volta daqui a pouco para você tentar sem.'):'');return;}
  ses.er++;const a=!passo&&x.alt.find(z=>Math.abs(z[0]-v)<.006);
  if(passo)ses.msg=ses.er%2?'Ainda não. '+p[2]:'É assim: '+p[3]+' Escreva '+num(p[1])+' e siga.';else{ses.aj=1;ses.p=1;ses.msg=(a?a[1]:'Ainda não é esse.')+' Vamos por partes.';}
  salva();tela(false,'.ct-f input');});
const doc=ST.docStore('progresso/trilha',v=>{st=v||{};if(pronto&&!rodando)tela();});
try{ses=JSON.parse(localStorage.getItem(KS)||'null');}catch(e){}
pronto=true;tela();if(B.muda)B.muda(()=>{if(!rodando)tela();});if(window.__plano&&window.__plano.aoMudar)window.__plano.aoMudar(()=>{if(!rodando)tela();});
window.__trilha={treino,TR,bateria,ses:()=>ses,N,POR,aberto,revisao};
})();
