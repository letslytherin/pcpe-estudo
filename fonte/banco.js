/* ---------- banco de questões de provas: o arquivo das questões fica só no aparelho; aqui vai apenas o leitor ---------- */
(function(){
const $=id=>document.getElementById(id),C=window.__crono,ST=window.__st;if(!$('banco')||!C||!ST)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=(n,a,b)=>n+' '+(n===1?a:b),curto=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral','');
const dia=n=>{const d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const CAP={};C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'&&!CAP[i.id])CAP[i.id]=i;}));
const nome=c=>String(c.c).replace(/^\d+[ab]?\.\s*/,''),LET='ABCDE',KEY='pcpe-banco-q',KS='pcpe-banco-sessao',KC='pcpe-banco-chave',KV='pcpe-banco-versao',BV='__BANCO_V__';
const SALTO=[3,7],MEU='minhas';
let L={},Q=[],M={},TX={},st={},ses=null,msg='',cfg={d:'',m:'novas',n:10,o:'prova'},pronto=false;
function valida(p){if(!p||p.tipo!=='pcpe-banco'||!p.lote||!Array.isArray(p.q)||!p.q.length)return'Este arquivo não é o das questões.';
  return p.q.every(q=>q&&q.id&&CAP[q.cap]&&Array.isArray(q.s)&&Array.isArray(q.o)&&q.o.length>1&&q.g>=0&&q.g<q.o.length&&q.c)?'':'O arquivo parece incompleto. Baixe de novo e tente outra vez.';}
function carrega(){try{L=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){L={};}
  Q=[];M={};TX={};Object.values(L).sort((a,b)=>(a.lote===MEU)-(b.lote===MEU)).forEach(p=>{Object.assign(TX,Object.fromEntries(Object.entries(p.textos||{}).map(([k,v])=>[p.lote+k,v])));p.q.forEach(q=>{const x={...q,cap:CAP[q.cap],lote:p.lote,fonte:p.fonte};if(!x.cap||M[q.id])return;Q.push(x);M[q.id]=x;});});}
const R=id=>(st.r||{})[id]||{t:''};
const errou=id=>R(id).t.includes('x');
const seq=t=>t.length-1-t.lastIndexOf('x');            /* acertos seguidos depois do último erro */
const venceu=id=>errou(id)&&seq(R(id).t)>SALTO.length;
const devida=id=>errou(id)&&!(M[id]||{}).ined&&!venceu(id)&&(R(id).p||'')<=dia();
function grava(q,alt){const ok=alt===q.g,r=R(q.id),t=(r.t+(ok?'v':'x')).slice(-12),o={t,d:dia(),a:alt};
  if(t.includes('x')){const n=seq(t);if(n<=SALTO.length)o.p=dia(n?SALTO[n-1]:1);}
  doc.set({r:{...(st.r||{}),[q.id]:o}});if(window.__dq)window.__dq.add(1);}
/* erros do banco entram nos cadernos, no "que mais erro" e na leitura da noite */
window.__bancoErros=()=>Q.filter(q=>errou(q.id)).map(q=>({id:'b'+q.id,q:'',disc:q.cap.d,ch:String(q.cap.c).split(' ')[0],a:q.t,f:q.c,o:q.p+', questão '+q.n,dt:R(q.id).d||'',url:'',bok:R(q.id).t.endsWith('v'),rx:{x:q.k,tipo:''},bq:q.id}));
window.__bancoCap=id=>Q.filter(q=>q.cap.id===id&&!q.ined).length;
/* ordem: primeiro os assuntos em que você mais erra e os que a banca mais cobra */
function pesos(){const m={};if(window.__errApi)window.__errApi.list().forEach(e=>{if(!e.ok&&e.chap)m[e.chap.id]=(m[e.chap.id]||0)+1;});
  const g=window.__gq||{};return q=>(m[q.cap.id]||0)*3+Math.log(1+((g[q.cap.id]||[])[1]||0));}
function escolhe(c){let V=Q.filter(q=>(!c.d||q.cap.d===c.d)&&(!c.cap||q.cap.id===c.cap)&&(!c.o||(c.o==='ceb'?!q.ined&&!q.b&&!q.min:(c.o==='ined')===!!q.ined))&&(c.m==='novas'?!R(q.id).t:c.m==='refazer'?devida(q.id):true));
  const w=pesos();V=V.map(q=>[q,w(q)]).sort((a,b)=>b[1]-a[1]||(R(a[0].id).d||'').localeCompare(R(b[0].id).d||'')).map(x=>x[0]);
  if(!c.d&&!c.cap&&c.m!=='refazer'){const by={},o=[];V.forEach(q=>(by[q.cap.d]=by[q.cap.d]||[]).push(q));const G=Object.values(by);while(G.some(g=>g.length))G.forEach(g=>{if(g.length)o.push(g.shift());});V=o;}
  return c.n?V.slice(0,c.n):V;}
function salva(){try{ses?localStorage.setItem(KS,JSON.stringify(ses)):localStorage.removeItem(KS);}catch(e){}}
function comeca(c){const V=escolhe(c);if(!V.length)return;ses={ids:V.map(q=>q.id),i:0,r:{},t:0,tit:c.cap?nome(CAP[c.cap]):c.d||'Assuntos misturados'};salva();tela(true);}
function prova(p){const V=Q.filter(q=>q.p===p).sort((a,b)=>a.n-b.n);ses={ids:V.map(q=>q.id),i:0,r:{},sim:1,tit:p,ini:Date.now(),min:V.length*3};salva();tela(true);}
/* ----- peças ----- */
const bloco=x=>typeof x==='string'?`<p>${esc(x)}</p>`:`<div class="bq-tb"><table>${x.tab.map(l=>`<tr>${l.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
function comenta(q,alt){const ok=alt===q.g;if(q.min){const u=window.__gqUrl?window.__gqUrl(q.cap.id):'';return`<div class="bq-g ${ok?'v':'x'}" role="status" tabindex="-1"><b>${alt==null?'Você deixou em branco.':ok?'Certo!':'Errado. Você marcou '+LET[alt]+'.'}</b> Gabarito que você informou: ${LET[q.g]}.</div><p>Esta questão ainda não tem explicação. Na aba Questões, toque em “Copiar para o Claude comentar” e cole no chat.</p><div class="ps-b">${bFolha(q.cap.id)}${u?`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Este assunto no Gran ↗</a>`:''}</div>`;}
  const out=[`<div class="bq-g ${ok?'v':'x'}" role="status" tabindex="-1"><b>${alt==null?'Você deixou em branco.':ok?'Certo!':'Errado. Você marcou '+LET[alt]+'.'}</b> ${q.ined?'Gabarito':'Gabarito oficial'}: ${LET[q.g]}.</div>`];
  out.push(`<h4>Por que é a ${LET[q.g]}</h4><p>${esc(q.c)}</p>${q.base?`<p class="xsmall muted">Onde está na lei: ${esc(q.base)}.</p>`:''}`);
  if(q.it)out.push(`<h4>Item por item</h4><dl>${Object.entries(q.it).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`);
  if(q.w&&Object.keys(q.w).length){const g=[];Object.keys(q.w).sort().forEach(k=>{const l=g.find(x=>x[1]===q.w[k]);l?l[0].push(k):g.push([[k],q.w[k]]);});
    if(alt!=null&&!ok)g.sort((a,b)=>b[0].includes(LET[alt])-a[0].includes(LET[alt]));
    out.push(`<h4>Por que não são as outras</h4><dl>${g.map(([k,v])=>`<div${alt!=null&&!ok&&k.includes(LET[alt])?' class="sua"':''}><dt>${k.join(', ')}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`);}
  out.push(`<div class="bq-k"><h4>Como para uma criança</h4><p>${esc(q.k)}</p></div>`);
  if(q.nota)out.push(`<div class="bq-n"><h4>Atenção</h4><p>${esc(q.nota)}</p></div>`);
  const u=window.__gqUrl?window.__gqUrl(q.cap.id):'';
  out.push(`<div class="ps-b">${window.__folhas&&window.__folhas[q.cap.id]?`<button type="button" class="xbtn2" data-folha="${q.cap.id}">Folha de revisão</button>`:''}${u?`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Mais deste assunto no Gran ↗</a>`:''}</div>`);
  return out.join('');}
function questao(q,alt,ver){const tx=q.tx&&TX[q.lote+q.tx];
  return`<p class="bq-m">${esc(curto(q.cap.d))} · ${esc(nome(q.cap))}</p><p class="bq-f">${q.ined?`Inédita, no estilo da Cebraspe. Não caiu em prova.`:q.min?`Guardada por você · ${esc(q.p)}`:`${esc(q.b||'Cebraspe')} · ${esc(q.p)} · questão ${q.n}`}</p>
   ${tx?`<details class="bq-tx"${ver?'':' open'}><summary>Texto da questão</summary>${tx.map(bloco).join('')}</details>`:''}
   <div class="bq-s">${q.s.map(bloco).join('')}</div>
   <div class="bq-o" role="${ver?'list':'radiogroup'}" aria-label="Alternativas">${q.o.map((o,i)=>{const cl=ver?(i===q.g?' v':i===alt?' x':''):i===alt?' m':'';
     return ver?`<div role="listitem" class="bq-a${cl}"><b>${LET[i]}</b><span>${esc(o)}${i===q.g?' <em>certa</em>':i===alt?' <em>sua resposta</em>':''}</span></div>`:`<button type="button" role="radio" aria-checked="${i===alt}" class="bq-a${cl}" data-bqa="${i}"><b>${LET[i]}</b><span>${esc(o)}</span></button>`;}).join('')}</div>`;}
/* ----- fixar um tópico do edital: só questões que caíram em prova, uma atrás da outra, até acertar 4 seguidas.
   Dois erros seguidos param o treino. Tópico fixado volta em 2, 7 e 15 dias. ----- */
const META=4,TETO=15,VOLTA=[2,7,15],reais=id=>Q.filter(q=>q.cap.id===id&&!q.ined),FX=id=>(st.fx||{})[id]||{};
const fxVence=id=>{const f=FX(id);return!!(f.f&&f.v&&f.v<=dia());},fxDevidos=()=>Object.keys(st.fx||{}).filter(id=>CAP[id]&&fxVence(id));
const partes=c=>String(c.a||'').split(';').map(s=>s.trim()).filter(Boolean).join(', ');
const ddmm=d=>d.slice(8,10)+'/'+d.slice(5,7);
const bFolha=id=>window.__folhas&&window.__folhas[id]?`<button type="button" class="xbtn2" data-folha="${id}">Folha de revisão</button>`:'';
function fxComeca(id,rever){const V=reais(id),peso=q=>!R(q.id).t?0:errou(q.id)&&!R(q.id).t.endsWith('v')?1:2;
  const o=V.map((q,i)=>[q,peso(q),R(q.id).d||'',i]).sort((a,b)=>a[1]-b[1]||a[2].localeCompare(b[2])||a[3]-b[3]).map(x=>x[0].id);
  ses={fx:id,rever:rever?1:0,ids:o.slice(0,1),fila:o.slice(1),i:0,r:{},seg:0,ruim:0,volta:[],log:[],tit:nome(CAP[id]),tela:o.length?'q':'gran'};aberto=true;salva();tela(true);}
function fxGuarda(p){const id=ses.fx,f=FX(id);doc.set({fx:{...(st.fx||{}),[id]:{...f,...p}}});}
function fxFixou(){const b=ses.rever?Math.min((FX(ses.fx).b||0)+1,VOLTA.length):0;ses.b=b;fxGuarda({f:dia(),b,v:b<VOLTA.length?dia(VOLTA[b]):''});ses.tela='fixou';}
function fxResp(id,ok){const rep=ses.log.some(l=>l[0]===id);ses.log.push([id,ok?1:0]);
  if(ok){ses.ruim=0;if(!rep)ses.seg++;}else{ses.seg=0;ses.ruim++;ses.volta.push([id,ses.log.length+3]);}
  if(!FX(ses.fx).c)fxGuarda({c:dia()});}
function fxVai(id){delete ses.r[id];ses.ids.push(id);ses.i=ses.ids.length-1;ses.v='';ses.tela='q';}
function fxProx(){const n=ses.log.length,ult=ses.log[n-1]&&ses.log[n-1][0];
  if(ses.rever){if(ses.log.some(l=>!l[1])){fxGuarda({f:'',v:'',b:0});ses.rever=0;}else if(n>=3){fxFixou();return;}}
  if(!ses.rever&&ses.ruim>=2){ses.ruim=0;ses.tela='pausa';return;}
  if(!ses.rever&&ses.seg>=META&&!ses.volta.length){fxFixou();return;}
  if(n>=TETO){ses.tela='chega';return;}
  const k=ses.volta.findIndex(v=>v[1]<=n||(ses.seg>=META&&v[0]!==ult));
  if(k>=0){fxVai(ses.volta.splice(k,1)[0][0]);return;}
  if(ses.fila.length){fxVai(ses.fila.shift());return;}
  const j=ses.volta.findIndex(v=>v[0]!==ult);if(j>=0){fxVai(ses.volta.splice(j,1)[0][0]);return;}
  ses.tela='gran';}
/* depois da pausa, recomeça por uma que já acertou, para retomar o pé */
function fxVolta(){const feitas=ses.log.map(l=>l[0]),boa=reais(ses.fx).find(q=>R(q.id).t.endsWith('v')&&!feitas.slice(-2).includes(q.id)&&!ses.volta.some(v=>v[0]===q.id));
  if(boa){ses.fila=ses.fila.filter(x=>x!==boa.id);fxVai(boa.id);}else fxProx();}
const bolas=()=>`<div class="fx-b" role="img" aria-label="${ses.seg} de ${META} acertos seguidos">${Array.from({length:META},(_,i)=>`<i class="${i<ses.seg?'on':''}"></i>`).join('')}</div>`;
function fxHoje(){const P=window.__plano;if(!P)return'';const D=P.dia(),p=D.p.find(p=>p.t==='q'&&p.c===ses.fx&&!D.ok[p.i]);return p?`<button type="button" class="xbtn2" data-fxhoje="${esc(p.i)}">Marcar as questões de hoje como feitas</button>`:'';}
function fxCorre(){const c=CAP[ses.fx],a=ses.log.filter(l=>l[1]).length,n=ses.log.length,u=window.__gqUrl?window.__gqUrl(ses.fx):'';
  const top=`<div class="bq-top"><button type="button" data-bqgo="sai">‹ Sair</button><span>${ses.rever?'Rever':'Fixar'}</span><span>${n?a+' de '+n+' certas':''}</span></div>`;
  const cab=`<p class="bq-m">${esc(curto(c.d))} · ${esc(nome(c))}</p>`,saiu='<button type="button" class="xbtn2" data-bqgo="fecha">Parar por aqui</button>';
  if(ses.tela==='q'){const id=ses.ids[ses.i],q=M[id],alt=ses.r[id],ver=ses.v===id;
    return top+`<div class="fx-t">${ses.rever?`<p>Acerte 3 para manter o tópico fixado.</p>`:bolas()+`<p>${ses.seg?`${pl(ses.seg,'acerto seguido','acertos seguidos')}. ${ses.seg>=META?'Falta só repetir a que você errou.':'Faltam '+(META-ses.seg)+'.'}`:'Meta: 4 acertos seguidos.'}</p>`}</div><section class="card bq-c">${ses.log.some((l,i)=>l[0]===id&&i<ses.log.length-(ver?1:0))?'<p class="bq-n">Esta você já viu hoje. Tente explicar a regra antes de marcar.</p>':''}${questao(q,alt,ver)}
      ${ver?`<div class="bq-x">${comenta(q,alt)}</div><button type="button" class="ps-ok" data-bqgo="fxprox">Continuar</button>`:`<button type="button" class="ps-ok" data-bqgo="resp"${alt==null?' disabled':''}>Responder</button>`}</section>`;}
  if(ses.tela==='pausa'){const er=[...new Set(ses.log.slice(-2).map(l=>l[0]))].map(i=>M[i]).filter(Boolean);
    return top+`<section class="card">${cab}<h2>Pausa. Foram dois erros seguidos.</h2><p>Aqui é o ponto em que um erro puxa o outro. Não responda mais nada agora. Solte o ar devagar e leia as duas regras em voz alta:</p>
      ${er.map(q=>`<div class="bq-k"><h4>${esc(q.t)}</h4><p>${esc(q.k)}</p></div>`).join('')}
      <p>Ainda está confuso? Abra a folha e volte aqui. O treino fica guardado.</p><div class="ps-b">${bFolha(ses.fx)}</div>
      <button type="button" class="ps-ok" data-bqgo="fxvolta">Entendi, continuar</button>${saiu}</section>`;}
  if(ses.tela==='gran'){const m=ses.g;return top+`<section class="card">${cab}<h2>${m!=null?`${m} de 5 no Gran`:n?'As questões deste tópico no app acabaram':'Este tópico treina no Gran'}</h2>
      <p>${m!=null?(m<=2?'Ainda não. Releia a folha antes de tentar mais 5: fazer mais sem entender só repete o erro.':'Quase. Leia o comentário das que errou e faça mais 5.'):'O link abre só este tópico, com questões da Cebraspe que você ainda não resolveu.'}</p>
      ${m!=null&&m<=2?`<div class="ps-b">${bFolha(ses.fx)}</div>`:''}
      <p><b>1.</b> Faça 5 questões.</p><div class="ps-b">${u?`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Abrir este tópico no Gran ↗</a>`:''}</div>
      <p><b>2.</b> Quantas você acertou? Com 4 ou 5, o tópico fica fixado.</p><div class="fx-n" role="group" aria-label="Quantas acertou">${[0,1,2,3,4,5].map(i=>`<button type="button" data-fxg="${i}">${i}</button>`).join('')}</div>${saiu}</section>`;}
  if(ses.tela==='chega')return top+`<section class="card">${cab}<h2>Chega por hoje neste tópico</h2><p>Você fez ${n} questões e acertou ${a}. Ele ainda não fixou, e insistir com a cabeça cansada atrapalha. O sono ajuda a guardar: tente de novo amanhã, depois de ler a folha.</p><div class="ps-b">${bFolha(ses.fx)}</div>${fxHoje()}<button type="button" class="ps-ok" data-bqgo="fecha">Terminar</button></section>`;
  const f=FX(ses.fx);return top+`<section class="card">${cab}<h2>${ses.rever?'Continua fixado ✓':'Tópico fixado ✓'}</h2><p>${ses.rever?'Você lembrou dias depois. Isso é aprender de verdade.':n?`Foram ${pl(n,'questão','questões')} até aqui.`:'Boa rodada no Gran.'} ${f.v?`Ele volta em ${ddmm(f.v)}, com 3 questões, para você não esquecer.`:'Já passou por todas as revisões.'}</p>${fxHoje()}<button type="button" class="ps-ok" data-bqgo="fecha">Terminar</button></section>`;}
let fxD='';
function fxInicio(){const V=Q.filter(q=>!q.ined),virou=V.filter(q=>errou(q.id)&&R(q.id).t.endsWith('v')).length,caps=Object.values(CAP),dv=fxDevidos(),fix=caps.filter(c=>FX(c.id).f&&!fxVence(c.id));
  const P=window.__plano,D=P&&P.dia(),hj=D?[...new Set(D.p.filter(p=>p.t==='q'&&!D.ok[p.i]).map(p=>p.c))].filter(i=>CAP[i]&&!fix.includes(CAP[i])):[];
  const li=(c,t)=>{const f=FX(c.id),n=reais(c.id).length,p=partes(c),e=fxVence(c.id)?'Rever hoje':f.f?'Fixado ✓'+(f.v?' · volta '+ddmm(f.v):''):f.c?'Em treino':'';
    return`<li><button type="button" data-fx="${c.id}"${fxVence(c.id)?' data-rv="1"':''}><span><b>${esc(nome(c))}</b><small>${t?esc(curto(c.d))+' · ':''}${p&&p!==nome(c)?esc(p)+' · ':''}${n?pl(n,'questão de prova','questões de prova')+' aqui, depois Gran':'treino no Gran'}</small></span><em>${e||'Treinar ›'}</em></button></li>`;};
  const ds=[...new Set(caps.map(c=>c.d))].sort((a,b)=>a.localeCompare(b));
  return`<section class="card fx"><h2>Fixar um tópico do edital</h2><p>Um assunto só, com questões que já caíram, até acertar 4 seguidas. Errou duas seguidas? O treino para e explica.</p>
    ${virou||fix.length?`<p class="fx-p">${virou?`Você já acerta <b>${pl(virou,'questão que antes errava','questões que antes errava')}</b>. `:''}${fix.length?`<b>${pl(fix.length,'tópico fixado','tópicos fixados')}</b>.`:''}</p>`:''}
    ${dv.length?`<h3>Rever hoje</h3><ul class="fx-l">${dv.map(i=>li(CAP[i],1)).join('')}</ul>`:''}
    ${hj.length?`<h3>Do seu plano de hoje</h3><ul class="fx-l">${hj.map(i=>li(CAP[i],1)).join('')}</ul>`:''}
    <label class="bq-l">Escolher outro tópico<select id="fx-d"><option value="">Escolha a matéria</option>${ds.map(d=>`<option${fxD===d?' selected':''}>${esc(d)}</option>`).join('')}</select></label>
    ${fxD?`<ul class="fx-l">${caps.filter(c=>c.d===fxD).sort((a,b)=>parseFloat(a.c)-parseFloat(b.c)||a.c.localeCompare(b.c)).map(c=>li(c)).join('')}</ul>`:''}</section>`;}
function fxClique(D){
  if(D.fx){if(window.__fechaCad)window.__fechaCad();window.__tab('banco');if(ses&&!ses.fim&&!ses.fx&&!confirm('Há um treino aberto. Trocar por este tópico?')){aberto=true;tela(true);return true;}
    if(ses&&ses.fx===D.fx&&!['fixou','chega'].includes(ses.tela)){aberto=true;tela(true);}else fxComeca(D.fx,!!D.rv||fxVence(D.fx));return true;}
  if(D.fxg!=null&&ses&&ses.fx){ses.g=+D.fxg;if(window.__dq)window.__dq.add(5);if(ses.g>=4)fxFixou();else if(ses.rever){fxGuarda({f:'',v:'',b:0});ses.rever=0;}else if(!FX(ses.fx).c)fxGuarda({c:dia()});salva();tela(true);return true;}
  if(D.fxhoje){window.__plano.marca(D.fxhoje,true);tela();return true;}
  return false;}
/* ----- telas ----- */
function vazio(){return`<section class="card"><h2>Meu banco de questões</h2><p>Aqui você resolve questões que caíram em prova, com o gabarito oficial e explicação, sem sair do app. A maioria é da Cebraspe.</p>
   <p><b>Falta abrir o arquivo das questões neste aparelho.</b> É uma vez só. Ele fica guardado aqui e funciona sem internet.</p>${abrir('Abrir o arquivo')}
   <details class="xmore"><summary>Tenho o link das questões</summary>${colar()}</details></section>`;}
/* ----- trazer questões de fora: você cola, o app separa enunciado e alternativas. Fica só neste aparelho ----- */
let tz={t:'',d:'',c:'',p:'',L:null,msg:'',ab:false};
function separa(t){const out=[];let e=[],o=[],g=null,sol=null;const fecha=()=>{if(e.length&&(o.length>=4||(o.length===2&&/^certo$/i.test(o[0]))))out.push({s:e,o,g:g!=null&&g<o.length?g:null});e=[];o=[];g=null;sol=null;};
  String(t).replace(/\r/g,'').split('\n').forEach(l=>{l=l.replace(/\s+/g,' ').trim();if(!l)return;let m;
    if(m=l.match(/^(?:gabarito|resposta)(?: oficial| correta)?\s*[:\-–]?\s*(?:letra |alternativa )?\(?(certo|errado|[A-E])\b\)?/i)){if(o.length){const x=m[1].toLowerCase();g=x==='certo'?0:x==='errado'?1:o.length===2&&'ce'.includes(x)?'ce'.indexOf(x):'abcde'.indexOf(x);}return;}
    if((m=l.match(/^(?:\(?[A-E]\)?\s*[).\-–]?\s*)?(certo|errado)\.?$/i))&&e.length&&(o.length===0&&/certo/i.test(m[1])||o.length===1&&/errado/i.test(m[1]))){o.push(m[1][0].toUpperCase()+m[1].slice(1).toLowerCase());return;}
    if(sol!=null){o[sol]=l;sol=null;return;}
    if((m=l.match(/^\(?([A-Ea-e])\s*[).\-–:]\s*(.+)$/))&&'abcde'.indexOf(m[1].toLowerCase())===o.length&&e.length){o.push(m[2]);return;}
    if((m=l.match(/^\(?([A-E])\)?$/))&&'ABCDE'.indexOf(m[1])===o.length&&e.length){sol=o.length;o.push('');return;}
    if(o.length>=4||o.length===2&&/^certo$/i.test(o[0])){if(/^[a-zà-ú]/.test(l)&&g==null&&o.length>=4){o[o.length-1]+=' '+l;return;}fecha();}
    else if(o.length){o[o.length-1]+=' '+l;return;}
    e.push(l);});fecha();return out;}
const minhas=()=>((L[MEU]||{}).q||[]);
const hid=t=>{let h=5381;const s=t.toLowerCase().replace(/[^a-zà-ú0-9]/g,'');for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return'm-'+h.toString(36)+s.length.toString(36);};
function guardaMeu(q){const novo={...L};if(q.length)novo[MEU]={tipo:'pcpe-banco',lote:MEU,fonte:'Questões que você guardou',q};else delete novo[MEU];try{localStorage.setItem(KEY,JSON.stringify(novo));}catch(e){return false;}carrega();avisa();return true;}
function trazLe(){const v=i=>$(i)?$(i).value:null;if(v('mq-t')!=null)tz.t=v('mq-t');if(v('mq-d')!=null)tz.d=v('mq-d');if(v('mq-c')!=null)tz.c=v('mq-c');if(v('mq-p')!=null)tz.p=v('mq-p');}
function trazer(){const ds=[...new Set(Object.values(CAP).map(c=>c.d))].sort((a,b)=>a.localeCompare(b)),eu=minhas(),sem=eu.filter(q=>M[q.id]&&M[q.id].min).length;
  return`<section class="card" id="mq"><details class="xmore"${tz.ab?' open':''}><summary>Guardar questões de fora</summary><p>Achou uma questão boa no Gran, de qualquer banca? Copie, cole aqui e ela entra no seu treino e na trilha. Fica só neste aparelho.</p>
   ${tz.msg?`<p class="bq-msg" role="status">${esc(tz.msg)}</p>`:''}
   ${tz.L?`<p><b>${pl(tz.L.length,'questão encontrada','questões encontradas')}.</b> Confira o gabarito de cada uma.</p>${tz.L.map((q,i)=>`<div class="mq-q"><p>${esc(q.s.join(' ').slice(0,170))}…</p><label class="bq-l">Gabarito<select data-mqg="${i}"><option value="">Escolha</option>${q.o.map((o,k)=>`<option value="${k}"${q.g===k?' selected':''}>${LET[k]}: ${esc(o.slice(0,50))}</option>`).join('')}</select></label></div>`).join('')}<button type="button" class="ps-ok" data-mq="guarda">Guardar</button><button type="button" class="xbtn2" data-mq="volta">Voltar ao texto</button>`
   :`<label class="bq-l">Matéria<select id="mq-d"><option value="">Escolha</option>${ds.map(d=>`<option${tz.d===d?' selected':''}>${esc(d)}</option>`).join('')}</select></label>
   ${tz.d?`<label class="bq-l">Tópico<select id="mq-c"><option value="">Escolha</option>${Object.values(CAP).filter(c=>c.d===tz.d).sort((a,b)=>parseFloat(a.c)-parseFloat(b.c)).map(c=>`<option value="${c.id}"${tz.c===c.id?' selected':''}>${esc(nome(c))}</option>`).join('')}</select></label>`:''}
   <label class="bq-l">Banca e prova<input type="text" id="mq-p" class="mq-i" value="${esc(tz.p)}" placeholder="Ex.: FGV, PC-RJ 2022" autocomplete="off"></label>
   <label class="bq-l">Questões<textarea id="mq-t" class="mq-i" rows="8" placeholder="Enunciado, alternativas de A a E e, se tiver, “Gabarito: C”. Pode colar várias de uma vez.">${esc(tz.t)}</textarea></label>
   <button type="button" class="ps-ok" data-mq="le">Separar as questões</button>`}
   ${eu.length?`<p><b>${pl(eu.length,'questão guardada','questões guardadas')}</b> por você.${sem?` ${pl(sem,'está','estão')} sem explicação.`:''}</p>${sem?`<button type="button" class="xbtn2" data-mq="copia">Copiar para o Claude comentar</button>`:''}<button type="button" class="xbtn2" data-mq="desfaz">Apagar a última guardada</button>`:''}</details></section>`;}
function trazClique(D){const a=D.mq;tz.ab=true;tz.msg='';
  if(a==='le'){trazLe();if(!CAP[tz.c])tz.msg='Escolha a matéria e o tópico.';else{const L2=separa(tz.t);if(!L2.length)tz.msg='Não achei uma questão completa. Preciso do enunciado e das alternativas, cada uma em uma linha.';else tz.L=L2;}}
  else if(a==='volta')tz.L=null;
  else if(a==='guarda'){if(tz.L.some(q=>q.g==null))tz.msg='Falta escolher o gabarito de alguma questão.';
    else{const eu=minhas().slice(),tem=new Set([...eu.map(q=>q.id),...Q.map(q=>q.id)]);let n=0;tz.L.forEach(q=>{const id=hid(q.s.join(' ')+q.o.join(' '));if(tem.has(id))return;tem.add(id);n++;eu.push({id,p:tz.p.trim()||'prova não informada',n:0,cap:tz.c,t:q.s.join(' ').slice(0,60),s:q.s,o:q.o,g:q.g,c:'Sem explicação ainda.',k:'Leia a folha de revisão deste tópico.',min:1});});
      if(!guardaMeu(eu))tz.msg='Não coube na memória do aparelho.';else{tz.msg=n?pl(n,'questão guardada.','questões guardadas.'):'Essas você já tinha guardado.';tz.L=null;tz.t='';}}}
  else if(a==='desfaz'){if(!confirm('Apagar a última questão que você guardou?'))return;guardaMeu(minhas().slice(0,-1));tz.msg='Apagada.';}
  else if(a==='copia'){const t='Comente estas questões para o meu app (gabarito, por que as outras estão erradas e explicação simples):\n\n'+minhas().filter(q=>M[q.id]&&M[q.id].min).map(q=>`[${q.id}|${q.cap}] ${CAP[q.cap].d}: ${nome(CAP[q.cap])} (${q.p})\n${q.s.join('\n')}\n${q.o.map((o,i)=>LET[i]+') '+o).join('\n')}\nGabarito: ${LET[q.g]}`).join('\n\n');
    const ok=()=>{tz.msg='Copiado. Cole no chat com o Claude.';tela(false,'#mq');};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,()=>{tz.msg='O aparelho não deixou copiar.';tela(false,'#mq');});return;}
  tela(false,'#mq');}
const colar=()=>`<div class="xform" style="grid-template-columns:1fr"><label>Cole o link aqui<input type="text" id="bq-lk" autocomplete="off" spellcheck="false"></label><button type="button" data-bqgo="link">Baixar as questões</button></div>`;
const abrir=t=>`<label class="ps-ok bq-file">${t}<input type="file" id="bq-in"></label><p class="bq-msg" role="status">${esc(msg)}</p>`;
function placar(){const F=Q.filter(q=>R(q.id).t),ac=F.filter(q=>R(q.id).t[0]==='v').length,by={};
  Q.forEach(q=>{const b=by[q.cap.d]=by[q.cap.d]||{d:q.cap.d,n:0,f:0,a:0};b.n++;if(R(q.id).t){b.f++;if(R(q.id).t[0]==='v')b.a++;}});
  return{f:F.length,ac,by:Object.values(by).sort((a,b)=>b.n-a.n)};}
function inicio(){if(!Q.length)return vazio();
  const P=placar(),dv=Q.filter(q=>devida(q.id)).length,ds=[...new Set(Q.map(q=>q.cap.d))].sort((a,b)=>a.localeCompare(b)),n=escolhe({...cfg,n:0}).length;
  const ni=Q.filter(q=>q.ined).length,no=Q.filter(q=>q.b).length,nc=Q.filter(q=>!q.ined&&!q.b&&!q.min).length,pv=[...new Set(Q.filter(q=>!q.b).map(q=>q.p))].filter(p=>Q.filter(q=>q.p===p).length>=8),pin=pv.filter(p=>Q.some(q=>q.p===p&&q.ined)),bp=p=>{const c=Q.filter(q=>q.p===p).length;return`<button type="button" class="xbtn2" data-bqp="${esc(p)}">${esc(p.replace('Inéditas · ',''))}: ${c} questões, ${Math.floor(c*3/60)}h${String(c*3%60).padStart(2,'0')}</button>`;},SM=Object.values(st.sim||{}).sort((a,b)=>b.d.localeCompare(a.d));
  const seg=(k,v,t)=>`<button type="button" data-bqc="${k}:${v}" aria-pressed="${String(cfg[k])===String(v)}">${t}</button>`;
  return fxInicio()+`<section class="card"><h2>Meu banco de questões</h2><p class="bq-r">${P.f?`Você já fez <b>${P.f} de ${Q.length}</b> e acertou <b>${Math.round(P.ac/P.f*100)}%</b> na primeira vez. Meta: 78%.`:`<b>${Q.length} questões</b> com explicação.`}</p>${ni?`<p class="xsmall muted">${nc} são de provas da Cebraspe${no?` e ${no} de outras bancas (FGV, FCC e Vunesp) nos temas do seu edital`:''}, todas com gabarito oficial. Outras ${ni} são inéditas de Legislação Estadual: servem para decorar a lei, não imitam a prova, e só aparecem se você escolher.</p>`:`<p class="xsmall muted">${nc} são de provas da Cebraspe${no?` e ${no} de outras bancas`:''}, com gabarito oficial.</p>`}${msg?`<p class="bq-msg">${esc(msg)}</p>`:''}
    ${ses?`<button type="button" class="ps-ok" data-bqgo="volta">Continuar: ${esc(ses.tit)}${ses.fx?'':` (${ses.i+1} de ${ses.ids.length})`}</button>`:''}
    ${dv?`<button type="button" class="${ses?'xbtn2':'ps-ok'}" data-bqgo="refazer">Refazer ${pl(dv,'questão que errei','questões que errei')}</button>`:''}</section>
  <section class="card"><h2>Montar um treino</h2>
    <label class="bq-l">Matéria<select id="bq-d"><option value="">Todas, começando pelo que mais preciso</option>${ds.map(d=>`<option${cfg.d===d?' selected':''}>${esc(d)}</option>`).join('')}</select></label>
    <div class="bq-l">Quais<div class="bq-seg" role="group" aria-label="Quais questões">${seg('m','novas','Novas')}${seg('m','todas','Todas')}</div></div>
    ${ni||no?`<div class="bq-l">De onde<div class="bq-seg" role="group" aria-label="De onde vêm as questões">${seg('o','prova','Todas as bancas')}${no?seg('o','ceb','Só Cebraspe'):''}${ni?seg('o','ined','Só inéditas'):''}</div></div>`:''}
    <div class="bq-l">Quantas<div class="bq-seg" role="group" aria-label="Quantas questões">${seg('n',5,'5')}${seg('n',10,'10')}${seg('n',20,'20')}${seg('n',0,'Tudo')}</div></div>
    ${n?`<button type="button" class="ps-ok" data-bqgo="treino">Começar com ${pl(cfg.n?Math.min(cfg.n,n):n,'questão','questões')}</button>`:`<p>Nada novo aqui. Escolha <b>Todas</b> para repetir.</p>`}</section>
  <section class="card"><h2>Fazer a prova inteira</h2><p class="xsmall muted">Como no dia: a correção aparece só no fim. As anuladas e as matérias fora do seu edital já saíram.</p>
    ${pv.filter(p=>!pin.includes(p)).map(bp).join('')}
    ${pin.length?`<details class="xmore"><summary>Inéditas de Legislação Estadual</summary><p class="xsmall muted">Não caíram em prova e não imitam bem o jeito da banca. Use só para decorar a lei.</p>${pin.map(bp).join('')}</details>`:''}
    ${SM.length?`<ul class="rd-h">${SM.map(s=>`<li><span>${esc(s.p)}<small>${s.d.slice(8,10)}/${s.d.slice(5,7)} · ${s.min} min</small></span><b>${s.a}/${s.n} (${Math.round(s.a/s.n*100)}%)</b></li>`).join('')}</ul>`:''}</section>
  <section class="card"><h2>Como estou em cada matéria</h2><div class="bq-ds">${P.by.map(b=>`<button type="button" data-bqd="${esc(b.d)}"><span>${esc(curto(b.d))}</span><b>${b.f?Math.round(b.a/b.f*100)+'%':'–'}</b><small>${b.f} de ${b.n} feitas</small><i style="width:${b.f?Math.round(b.a/b.f*100):0}%"></i></button>`).join('')}</div>
    <p class="xsmall muted">A porcentagem conta a primeira resposta. Com poucas questões, ela ainda oscila muito.</p></section>
  ${trazer()}
  <section class="card"><details class="xmore"><summary>Arquivo das questões</summary>${Object.values(L).map(p=>`<p class="xsmall">${esc(p.fonte)} (${p.q.length} questões)</p>`).join('')}${guarda(KC)?'<p class="xsmall">As questões novas chegam sozinhas quando o app abre com internet.</p>':colar()}${abrir('Abrir outro arquivo')}</details></section>`;}
let rel=0;
function corre(){if(ses.fx)return fxCorre();const id=ses.ids[ses.i],q=M[id],alt=ses.r[id],ver=!ses.sim&&ses.v===id,n=ses.ids.length,fim=ses.i===n-1;
  return`<div class="bq-top"><button type="button" data-bqgo="sai">‹ Sair</button><span>${ses.i+1} de ${n}</span>${ses.sim?`<span id="bq-rel" class="bq-rel"></span>`:'<span></span>'}</div><div class="bq-bar"><i style="width:${Math.round(100*(ses.i+(ver?1:0))/n)}%"></i></div>
   <section class="card bq-c">${questao(q,alt,ver)}
    ${ver?`<div class="bq-x">${comenta(q,alt)}</div><button type="button" class="ps-ok" data-bqgo="prox">${fim?'Ver o resultado':'Próxima questão'}</button>`:ses.sim?`<div class="ps-b">${ses.i?'<button type="button" class="xbtn2" data-bqgo="ant">Anterior</button>':''}<button type="button" class="ps-ok" data-bqgo="prox">${fim?'Entregar a prova':alt==null?'Pular':'Próxima'}</button></div>`:`<button type="button" class="ps-ok" data-bqgo="resp"${alt==null?' disabled':''}>Responder</button>`}</section>`;}
function resultado(){const T=ses.ids.map(id=>M[id]),a=T.filter(q=>ses.r[q.id]===q.g).length,n=T.length,p=Math.round(a/n*100),by={};
  T.forEach(q=>{const b=by[q.cap.d]=by[q.cap.d]||[0,0];b[1]++;if(ses.r[q.id]===q.g)b[0]++;});const er=T.filter(q=>ses.r[q.id]!==q.g);
  return`<section class="card"><p class="bq-f">${esc(ses.tit)}</p><h2>${a} de ${n} certas (${p}%)</h2><p>${n<5?'Foram poucas questões: o número ainda não diz muito.':p>=78?'Passou da meta de 78%. Continue assim.':p>=60?'Está perto da meta de 78%. Falta acertar os detalhes.':'Abaixo da meta de 78%. É para isso que serve o treino: agora você sabe onde mexer.'}</p>
    ${er.length?`<p>${er.length===1?'O erro já entrou':'Os '+er.length+' erros já entraram'} no seu caderno. ${er.length===1?'A questão volta':'As questões voltam'} amanhã, para você tentar de novo.</p>`:''}
    <div class="ps-b"><button type="button" class="ps-ok" data-bqgo="fecha">Voltar ao banco</button></div></section>
   ${Object.keys(by).length>1?`<section class="card"><h2>Por matéria</h2><ul class="rd-h">${Object.entries(by).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1]).map(([d,b])=>`<li><span>${esc(curto(d))}</span><b>${b[0]}/${b[1]}</b></li>`).join('')}</ul></section>`:''}
   ${er.length?`<section class="card"><h2>${ses.sim?'Correção dos erros':'O que você errou'}</h2>${er.map(q=>`<details class="bq-e"><summary>${ses.sim?q.n+'. ':''}${esc(q.t)}</summary>${questao(q,ses.r[q.id],true)}<div class="bq-x">${comenta(q,ses.r[q.id]==null?null:ses.r[q.id])}</div></details>`).join('')}</section>`:''}`;}
function relogio(){clearInterval(rel);if(!ses||!ses.sim||ses.fim)return;const f=()=>{const e=$('bq-rel');if(!e||!ses){clearInterval(rel);return;}const r=ses.min*60-Math.floor((Date.now()-ses.ini)/1000);e.textContent=r>0?`${Math.floor(r/3600)}h${String(Math.floor(r%3600/60)).padStart(2,'0')}`:'tempo esgotado';};f();rel=setInterval(f,15000);}
let aberto=false;
function tela(sobe,foco){const h=$('banco');if(ses&&ses.ids.some(id=>!M[id]))ses=null;h.innerHTML=!aberto||!ses?inicio():ses.fim?resultado():corre();relogio();if(sobe)window.scrollTo({top:0});if(foco){const e=h.querySelector(foco);if(e){e.focus({preventScroll:true});e.scrollIntoView({block:'center'});}}cartao();}
function termina(){if(ses.sim){const r={...(st.r||{})};let a=0;ses.ids.forEach(id=>{const q=M[id],alt=ses.r[id],ok=alt===q.g;if(ok)a++;const t=((r[id]||{t:''}).t+(ok?'v':'x')).slice(-12),o={t,d:dia(),a:alt==null?-1:alt};if(t.includes('x')){const n=seq(t);if(n<=SALTO.length)o.p=dia(n?SALTO[n-1]:1);}r[id]=o;});
    doc.set({r,sim:{...(st.sim||{}),[Date.now().toString(36)]:{d:dia(),p:ses.tit,a,n:ses.ids.length,min:Math.max(1,Math.round((Date.now()-ses.ini)/6e4))}}});if(window.__dq)window.__dq.add(ses.ids.length);}
  ses.fim=1;avisa();try{localStorage.removeItem(KS);}catch(e){}tela(true);}
let ouve=null;const avisa=()=>{if(window.__errRender)window.__errRender();if(ouve)ouve();};
function cartao(){const c=$('bq-hoje');if(!c)return;const n=Q.filter(q=>devida(q.id)).length;c.hidden=!Q.length;if(!Q.length)return;const fd=fxDevidos();
  c.innerHTML=(fd.length?`<button type="button" class="bq-ir" data-fx="${fd[0]}" data-rv="1"><span><b>Rever ${pl(fd.length,'tópico fixado','tópicos fixados')}</b><small>${esc(nome(CAP[fd[0]]))}: 3 questões para não esquecer</small></span><i aria-hidden="true">›</i></button>`:'')+`<button type="button" class="bq-ir" data-bqgo="${n?'refazer':'aba'}"><span><b>${n?'Refazer '+pl(n,'questão que errei','questões que errei'):'Meu banco de questões'}</b><small>${n?'Do seu banco, com explicação':pl(Q.filter(q=>!q.ined&&!R(q.id).t).length,'questão nova','questões novas')+' com explicação'}</small></span><i aria-hidden="true">›</i></button>`;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.mq){trazClique(D);return;}
  if(D.bqcap){if(window.__fechaCad)window.__fechaCad();window.__tab('banco');aberto=true;comeca({cap:D.bqcap,m:'todas',n:0,o:'prova'});return;}
  if(D.bqa!=null&&ses){ses.r[ses.ids[ses.i]]=+D.bqa;salva();tela(false,`[data-bqa="${D.bqa}"]`);return;}
  if(D.bqc){const[k,v]=D.bqc.split(':');cfg[k]=k==='n'?+v:v;tela(false,`[data-bqc="${D.bqc}"]`);return;}
  if(D.bqd){cfg={...cfg,d:D.bqd};aberto=true;ses=null;comeca({d:D.bqd,m:escolhe({d:D.bqd,m:'novas',n:0,o:cfg.o}).length?'novas':'todas',n:cfg.n,o:cfg.o});return;}
  if(D.bqp){if(!confirm('Começar a prova inteira agora? O tempo começa a contar.'))return;aberto=true;prova(D.bqp);return;}
  if(fxClique(D))return;
  const g=D.bqgo;if(!g)return;
  if((g==='fxprox'||g==='fxvolta')&&ses&&ses.fx){g==='fxprox'?fxProx():fxVolta();salva();tela(true);return;}
  if(g==='link'){liga($('bq-lk').value);return;}
  if(g==='aba')window.__tab('banco');
  else if(g==='refazer'){window.__tab('banco');aberto=true;comeca({m:'refazer',n:0});}
  else if(g==='treino'){aberto=true;comeca(cfg);}
  else if(g==='volta'){aberto=true;tela(true);}
  else if(g==='sai'){aberto=false;tela(true);}
  else if(g==='fecha'){ses=null;aberto=false;salva();tela(true);}
  else if(g==='ant'){ses.i--;salva();tela(true);}
  else if(g==='resp'){const id=ses.ids[ses.i];if(ses.r[id]==null||ses.v===id)return;ses.v=id;salva();grava(M[id],ses.r[id]);if(ses.fx){fxResp(id,ses.r[id]===M[id].g);salva();}avisa();tela(false,'.bq-g');}
  else if(g==='prox'){if(ses.i<ses.ids.length-1){ses.i++;ses.v='';salva();tela(true);}
    else{if(ses.sim){const f=ses.ids.filter(id=>ses.r[id]==null).length;if(!confirm(f?`Faltam ${f} sem resposta. Entregar mesmo assim?`:'Entregar a prova e ver a correção?'))return;}termina();}}
});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.mqg!=null){tz.L[+e.target.dataset.mqg].g=e.target.value===''?null:+e.target.value;return;}
  if(e.target.id==='mq-d'){trazLe();tz.c='';tela(false,'#mq-d');return;}
  if(e.target.id==='fx-d'){fxD=e.target.value;tela(false,'#fx-d');return;}
  if(e.target.id==='bq-d'){cfg.d=e.target.value;tela(false,'#bq-d');return;}
  if(e.target.id!=='bq-in')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  f.text().then(t=>{let p=null;try{p=JSON.parse(t);}catch(_){}const er=valida(p);if(er){msg=er;tela();return;}
    const novo={...L,[p.lote]:p};try{localStorage.setItem(KEY,JSON.stringify(novo));}catch(_){msg='Não coube na memória do aparelho. Apague algo e tente de novo.';tela();return;}
    msg='Pronto: '+pl(p.q.length,'questão guardada','questões guardadas')+' neste aparelho.';carrega();avisa();tela(true);},()=>{msg='Não consegui ler o arquivo. Tente de novo.';tela();});});
/* questões trancadas no próprio site (banco.bin): a chave vem pelo link e fica só no aparelho */
function guarda(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v);}catch(e){}return'';}
let indo=false;
async function baixa(){const k=guarda(KC);if(!k||!BV||indo||guarda(KV)===BV&&Q.length)return;indo=true;const antes=Q.length;
  try{const res=await fetch('banco.bin?v='+BV);if(!res.ok)throw Error('rede');const b=new Uint8Array(await res.arrayBuffer());let P;
    try{const ch=await crypto.subtle.importKey('raw',Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
      const z=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},ch,b.slice(12));
      P=JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text());}catch(e){throw Error('chave');}
    if(!Array.isArray(P)||P.some(p=>valida(p)))throw Error('chave');
    const novo={...L};P.forEach(p=>novo[p.lote]=p);
    try{localStorage.setItem(KEY,JSON.stringify(novo));}catch(e){throw Error('cheio');}
    guarda(KV,BV);carrega();msg=Q.length>antes?'Pronto: '+pl(Q.length,'questão guardada','questões guardadas')+' neste aparelho.':'';avisa();
  }catch(e){if(e.message==='chave'){try{localStorage.removeItem(KC);}catch(_){}}
    msg=e.message==='chave'?'Este link não abriu as questões. Peça outro no chat.':e.message==='cheio'?'Não coube na memória do aparelho. Apague algo e tente de novo.':'Sem internet agora. Baixo as questões assim que ela voltar.';}
  finally{indo=false;if(!aberto)tela();}}
function liga(t){const k=(String(t).match(/banco=([\w-]{43})/)||[])[1];if(!k){msg='Esse link não parece o das questões.';tela();return;}
  guarda(KC,k);try{localStorage.removeItem(KV);}catch(e){}msg='Baixando as questões…';tela();baixa();}
function doLink(){if(!/^#banco=/.test(location.hash))return;const h=location.hash;history.replaceState(null,'',location.pathname+location.search);window.__tab('banco');liga(h);}
window.addEventListener('hashchange',doLink);window.addEventListener('online',baixa);
carrega();try{ses=JSON.parse(localStorage.getItem(KS)||'null');}catch(e){}
const doc=ST.docStore('progresso/banco',v=>{st=v||{};if(pronto&&!aberto)tela();});
pronto=true;tela();avisa();if(/^#banco=/.test(location.hash))doLink();else baixa();
window.__banco={separa,Q:()=>Q,M:()=>M,st:()=>st,ses:()=>ses,questao,comenta,grava,muda:f=>{ouve=f;}};
})();
