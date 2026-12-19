/* ---------- CONTAS PASSO A PASSO: gera questões, ensina o caminho e agenda a revisão ---------- */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const n=x=>(Math.round(x*100)/100).toLocaleString('pt-BR'),rs=x=>'R$ '+n(x);
const C=(a,b)=>{let r=1;for(let i=0;i<b;i++)r=r*(a-i)/(i+1);return Math.round(r);};
const COI=['inquéritos','ocorrências','mandados','laudos','boletins'];
/* passo: [pergunta, resposta, dica, por quê] · alt: [valor, armadilha] */
const S=[
{id:'prop',n:'Proporção',e:'Some as partes, ache quanto vale uma, multiplique.',k:'São saquinhos iguais: primeiro conte quantos saquinhos existem, depois veja quanto cabe em cada um.',g(){
  const a=R(1,4),b=a+R(1,4),u=R(3,12)*10,T=(a+b)*u,c=pick(COI);
  return{t:`${n(T)} ${c} foram divididos entre duas delegacias, na proporção ${a} e ${b}.`,q:`Quantos ${c} a segunda delegacia recebeu?`,
  s:[[`Quantas partes existem ao todo?`,a+b,`Some ${a} + ${b}.`,`${a} + ${b} = ${a+b} partes iguais.`],[`Quanto vale cada parte?`,u,`Divida o total pelas partes: ${n(T)} ÷ ${a+b}.`,`${n(T)} ÷ ${a+b} = ${u}.`],[`A segunda tem ${b} partes. Quantos ${c} ela recebeu?`,b*u,`Multiplique ${b} × ${u}.`,`${b} × ${u} = ${n(b*u)}.`]],
  alt:[[a*u,'Você achou o da primeira delegacia.'],[u,'Você parou no valor de uma parte só. Faltou multiplicar.'],[T/2,'Você dividiu ao meio, mas as partes não são iguais.']]};}},
{id:'pct',n:'Porcentagem',e:'Ache 10%, monte a porcentagem e veja se ele quer a parte ou o que sobra.',k:'Dividir por 10 dá 10%. Com 10% na mão você monta qualquer outra: 30% são três pedaços de 10%.',g(){
  const p=pick([20,30,40,60,70]),T=R(4,30)*20,c=pick(COI);
  return{t:`Uma equipe tem ${n(T)} ${c} e já concluiu ${p}% deles.`,q:`Quantos ${c} ainda faltam?`,
  s:[[`Quanto é 10% de ${n(T)}?`,T/10,`Divida por 10: corte um zero.`,`${n(T)} ÷ 10 = ${n(T/10)}.`],[`Quanto é ${p}%?`,T*p/100,`São ${p/10} pedaços de 10%: ${p/10} × ${n(T/10)}.`,`${p/10} × ${n(T/10)} = ${n(T*p/100)}. Esses já foram concluídos.`],[`Quantos faltam?`,T-T*p/100,`Total menos os concluídos.`,`${n(T)} − ${n(T*p/100)} = ${n(T-T*p/100)}.`]],
  alt:[[T*p/100,'Você achou os concluídos. Ele pediu os que FALTAM.'],[T/10,'Isso é só 10%.'],[T-p,'Você tirou o número da porcentagem direto do total. Primeiro transforme em quantidade.']]};}},
{id:'r3',n:'Regra de três',e:'Ache quanto vale UM, depois multiplique.',k:'Se 3 pães custam 6 reais, um custa 2. Sabendo o preço de um, você sabe o de qualquer quantidade.',g(){
  const a=R(2,6),v=R(3,12),b=a+R(2,6);
  return{t:`Trabalhando no mesmo ritmo, uma escrivã digita ${a*v} páginas em ${a} horas.`,q:`Quantas páginas ela digita em ${b} horas?`,
  s:[[`Quantas páginas em UMA hora?`,v,`Divida ${a*v} por ${a}.`,`${a*v} ÷ ${a} = ${v}.`],[`E em ${b} horas?`,v*b,`Multiplique ${v} × ${b}.`,`${v} × ${b} = ${v*b}. Mais horas, mais páginas: faz sentido crescer.`]],
  alt:[[v,'Isso é em uma hora só.'],[a*v+(b-a),'Você somou as horas a mais. Cada hora vale várias páginas.'],[a*v*b,'Você multiplicou sem achar antes quanto vale uma hora.']]};}},
{id:'eq',n:'Equação do "dobro menos"',e:'Chame o menor de x, escreva o outro usando x e some.',k:'Dê um apelido para o que você não sabe: x. O outro grupo é contado a partir dele.',g(){
  const x=R(12,40),m=R(2,9),T=3*x-m;
  return{t:`${T} procedimentos foram divididos entre os grupos A e B. O grupo A recebeu o dobro do grupo B, menos ${m}.`,q:`Quantos procedimentos o grupo A recebeu?`,
  s:[[`Se B tem x, A tem 2x − ${m}. Juntos, quantos x aparecem?`,3,`Um x de B mais dois x de A.`,`x + 2x = 3x. A conta fica 3x − ${m} = ${T}.`],[`Quanto é 3x?`,3*x,`Passe o ${m} para o outro lado, somando: ${T} + ${m}.`,`${T} + ${m} = ${3*x}.`],[`Quanto é x (o grupo B)?`,x,`Divida por 3.`,`${3*x} ÷ 3 = ${x}.`],[`E o grupo A?`,2*x-m,`Dobro de ${x}, menos ${m}.`,`2 × ${x} − ${m} = ${2*x-m}.`]],
  alt:[[x,'Você achou o grupo B. Ele pediu o A.'],[2*x,`Faltou tirar os ${m}.`],[2*x+m,`Você somou ${m} em vez de tirar.`]]};}},
{id:'media',n:'Média',e:'Some tudo e divida pela quantidade de números.',k:'É juntar todas as balas num pote e repartir igualmente entre as crianças.',g(){
  const m=R(10,25),d=[R(1,5),R(1,5)],v=[m-d[0]-1,m-d[1],m,m+d[1],m+d[0]+1].sort(()=>Math.random()-.5);
  return{t:`Em cinco dias, uma delegacia registrou: ${v.join(', ')} ocorrências.`,q:`Qual é a média por dia?`,
  s:[[`Quanto dá a soma?`,5*m,`Some um por um: ${v.join(' + ')}.`,`A soma é ${5*m}.`],[`Quantos números são?`,5,`Conte os dias.`,`São 5 dias.`],[`Qual é a média?`,m,`Divida ${5*m} por 5.`,`${5*m} ÷ 5 = ${m}.`]],
  alt:[[5*m,'Isso é a soma. Faltou dividir por 5.'],[m+2,'Confira a soma de novo.'],[m-1,'Confira a soma de novo.']]};}},
{id:'mediana',n:'Mediana',e:'Coloque em ordem e pegue o do meio. Se sobrarem dois no meio, faça a média deles.',k:'Todo mundo em fila por altura: a mediana é quem está bem no meio.',g(){
  const a=R(8,20),f=[a,a+R(1,3)];let x=f[1]+R(1,3),y=x+2*R(1,3);f.push(x,y);f.push(y+R(1,3));f.push(f[4]+R(2,6));const v=f.slice().sort(()=>Math.random()-.5);
  return{t:`Os tempos de seis atendimentos, em minutos, foram: ${v.join(', ')}.`,q:`Qual é a mediana?`,
  s:[[`Coloque em ordem. Qual é o 3º número da fila?`,x,`Em ordem: ${f.join(', ')}.`,`Em ordem: ${f.join(', ')}. O 3º é ${x}.`],[`E o 4º?`,y,`É o vizinho seguinte na fila.`,`O 4º é ${y}. Com 6 números, o meio são dois: o 3º e o 4º.`],[`Qual é a mediana?`,(x+y)/2,`Some os dois do meio e divida por 2.`,`(${x} + ${y}) ÷ 2 = ${(x+y)/2}.`]],
  alt:[[x,'Você pegou só um dos dois do meio.'],[y,'Você pegou só um dos dois do meio.'],[f[4],'Esse não está no meio. Coloque em ordem e conte dos dois lados.']]};}},
{id:'conj',n:'Conjuntos: exatamente um',e:'Tire de cada grupo quem está nos dois, depois some.',k:'Quem está nos dois grupos foi contado duas vezes. Para "só um", ele sai dos dois.',g(){
  const i=R(3,9)*5,a=i+R(3,12)*5,b=i+R(13,20)*5;
  return{t:`Numa pesquisa, ${a} policiais fizeram o curso de tiro, ${b} fizeram o de direção e ${i} fizeram os dois.`,q:`Quantos fizeram exatamente um dos cursos?`,
  s:[[`Quantos fizeram SÓ tiro?`,a-i,`Tire os ${i} que fizeram os dois: ${a} − ${i}.`,`${a} − ${i} = ${a-i}.`],[`Quantos fizeram SÓ direção?`,b-i,`${b} − ${i}.`,`${b} − ${i} = ${b-i}.`],[`Quantos fizeram exatamente um?`,a+b-2*i,`Some os dois "só".`,`${a-i} + ${b-i} = ${a+b-2*i}.`]],
  alt:[[a+b-i,'Isso é "pelo menos um": quem fez os dois ainda está aí dentro.'],[a+b,'Quem fez os dois foi contado duas vezes.'],[i,'Esses fizeram os DOIS.']]};}},
{id:'prob',n:'Probabilidade simples',e:'O que eu quero dividido pelo total.',k:'Num pote com 10 balas e 3 de morango, a chance de sair morango é 3 em 10, ou 30%.',g(){
  const T=pick([50,100,200]),p=R(2,15)*5+(T===50?0:0),q=T*p/100;if(q%1)return this.g();
  const o=T-q;return{t:`Um arquivo tem ${q} processos urgentes e ${o} comuns. Um será sorteado ao acaso.`,q:`Qual é a chance, em %, de sair um urgente?`,pc:1,
  s:[[`Quantos processos há ao todo?`,T,`Some ${q} + ${o}.`,`${q} + ${o} = ${T}.`],[`Quantos interessam (urgentes)?`,q,`Está no enunciado.`,`São ${q}.`],[`Qual é a chance em %?`,p,`${q} ÷ ${T} × 100.`,`${q} em ${T} é ${p}%.`]],
  alt:[[100-p,'Essa é a chance de sair um COMUM.'],[q,'Isso é a quantidade, não a porcentagem.'],[p+5,'Confira a divisão: urgentes ÷ total.'],[p+10,'Confira a divisão: urgentes ÷ total.']]};}},
{id:'cond',n:'Probabilidade "sabendo que"',e:'"Sabendo que" troca o total: divida só pelo grupo que ele citou.',k:'Se eu já sei que a pessoa é da turma A, esqueço a turma B. A turma A vira o mundo inteiro.',g(){
  const G=pick([100,200]),p=pick([40,60,70,80]),O=pick([100,200,300]),x=G*p/100,y=O*pick([20,30,50])/100;
  return{t:`Dos ${G} agentes que fizeram o curso, ${x} foram aprovados. Dos ${O} que não fizeram, ${y} foram aprovados.`,q:`Sabendo que o agente fez o curso, qual é a chance, em %, de ter sido aprovado?`,pc:1,
  s:[[`"Sabendo que fez o curso": qual é o novo total?`,G,`Só conta quem fez o curso.`,`O total agora é ${G}, e não ${G+O}.`],[`Desses, quantos foram aprovados?`,x,`Está no enunciado.`,`São ${x}.`],[`Qual é a chance em %?`,p,`${x} ÷ ${G} × 100.`,`${x} em ${G} é ${p}%.`]],
  alt:[[Math.round(x/(G+O)*100),'Você dividiu por todos. O "sabendo que" diminui o total.'],[100-p,'Essa é a chance de NÃO ser aprovado.'],[Math.round((x+y)/(G+O)*100),'Você misturou os dois grupos.']]};}},
{id:'pelo',n:'"Pelo menos um"',e:'Conte tudo e tire os casos em que não aparece nenhum.',k:'É mais fácil contar o que você NÃO quer. Tudo menos "nenhum" é igual a "pelo menos um".',g(){
  const a=R(3,6),b=R(2,4),T=a+b;
  return{t:`De um grupo com ${a} agentes e ${b} escrivães, será escolhida uma dupla.`,q:`Quantas duplas têm pelo menos um escrivão?`,
  s:[[`Quantas duplas existem ao todo, com ${T} pessoas?`,C(T,2),`${T} × ${T-1} ÷ 2. Divide por 2 porque Ana e Bia é a mesma dupla que Bia e Ana.`,`${T} × ${T-1} ÷ 2 = ${C(T,2)}.`],[`Quantas duplas só de agentes (nenhum escrivão)?`,C(a,2),`${a} × ${a-1} ÷ 2.`,`${a} × ${a-1} ÷ 2 = ${C(a,2)}.`],[`Quantas têm pelo menos um escrivão?`,C(T,2)-C(a,2),`Todas menos as sem escrivão.`,`${C(T,2)} − ${C(a,2)} = ${C(T,2)-C(a,2)}.`]],
  alt:[[C(a,2),'Essas são as duplas SEM escrivão.'],[C(T,2),'Essas são todas as duplas.'],[a*b,'Assim você contou só as com exatamente um escrivão.']]};}},
{id:'pa',n:'Sequência: qual é o dia?',e:'Veja quanto precisa cair, divida pelo ritmo e lembre que o 1º dia ainda não caiu nada.',k:'É uma escada: no primeiro degrau você ainda não subiu nada.',g(){
  const r=pick([20,25,30,40]),k=R(5,12),lim=R(5,15)*10,ini=lim+r*(k-1)+pick([5,10,15]);
  return{t:`No 1º dia havia ${ini} relatórios na fila. A cada dia a fila diminui ${r}.`,q:`Em que dia a fila fica, pela primeira vez, abaixo de ${lim}?`,
  s:[[`Quanto há acima de ${lim} no 1º dia?`,ini-lim,`${ini} − ${lim}.`,`${ini} − ${lim} = ${ini-lim}.`],[`Quantas quedas de ${r} são necessárias para passar disso?`,k,`${ini-lim} ÷ ${r} dá ${k-1} e sobra um resto. Precisa de mais uma.`,`${k-1} quedas não bastam (${ini-r*(k-1)}); com ${k}, sobram ${ini-r*k}.`],[`Então em que dia isso acontece?`,k+1,`A 1ª queda só aparece no 2º dia. Some 1.`,`${k} quedas + 1 = ${k+1}º dia.`]],
  alt:[[k,'Você contou as quedas, mas o 1º dia ainda não teve queda. Some 1.'],[k-1,'Com tão poucas quedas a fila ainda está acima do limite.'],[k+2,'Passou um dia.']]};}},
{id:'cmv',n:'Custo da mercadoria vendida',e:'Tinha + comprei − o que sobrou. Antes, limpe a compra.',k:'Tinha 10 balas, comprei 5, sobraram 3. Então saíram 12.',g(){
  const ei=R(5,20)*10,cb=R(20,40)*10,d=R(1,4)*10,i=R(1,5)*10,ef=R(2,4)*10,cl=cb-d-i;
  return{t:`Em milhares de reais: estoque inicial ${ei}; compras ${cb}; devolução de compras ${d}; impostos recuperáveis ${i}; estoque final ${ef}.`,q:`Qual é o CMV, em milhares?`,
  s:[[`Quanto são as compras líquidas?`,cl,`Compras menos a devolução e menos o imposto que a empresa recupera.`,`${cb} − ${d} − ${i} = ${cl}.`],[`Quanto havia para vender?`,ei+cl,`Some o estoque inicial.`,`${ei} + ${cl} = ${ei+cl}.`],[`Qual é o CMV?`,ei+cl-ef,`Tire o que sobrou (estoque final).`,`${ei+cl} − ${ef} = ${ei+cl-ef}.`]],
  alt:[[cl-ef,'Faltou somar o estoque inicial.'],[ei+cl,'Faltou tirar o estoque final.'],[ei+cb-ef,'Faltou limpar as compras: devolução e imposto recuperável saem.']]};}},
{id:'pl',n:'Balanço: achar o PL',e:'Ativo (o que tem) menos passivo (o que deve) é o PL.',k:'Tenho 100 na carteira e devo 30. Meu de verdade são 70.',g(){
  const c=R(2,9)*10,e=R(2,9)*10,m=R(15,30)*10,f=R(2,8)*10,p=R(2,8)*10;
  return{t:`Em milhares: caixa ${c}; estoques ${e}; imóveis ${m}; fornecedores a pagar ${f}; empréstimos a pagar ${p}.`,q:`Qual é o patrimônio líquido, em milhares?`,
  s:[[`Quanto é o ativo (bens e direitos)?`,c+e+m,`Some caixa, estoques e imóveis.`,`${c} + ${e} + ${m} = ${c+e+m}.`],[`Quanto é o passivo (dívidas)?`,f+p,`Tudo que tem "a pagar".`,`${f} + ${p} = ${f+p}.`],[`Qual é o PL?`,c+e+m-f-p,`Ativo menos passivo.`,`${c+e+m} − ${f+p} = ${c+e+m-f-p}.`]],
  alt:[[c+e+m,'Isso é o ativo. Faltou tirar as dívidas.'],[c+e+m+f+p,'As dívidas diminuem, não somam.'],[c+e+m-f,'Faltou o empréstimo, que também é dívida.']]};}},
{id:'amos',n:'Amostra por grupos',e:'Ache que parte do todo o grupo é e aplique na amostra.',k:'Se metade da escola é do 1º ano, metade dos escolhidos tem de ser do 1º ano.',g(){
  const p=pick([20,30,40,50]),T=R(1,6)*1000,A=R(1,6)*100;
  return{t:`Um órgão tem ${n(T)} servidores, sendo ${n(T*p/100)} da área administrativa. Será feita uma amostra estratificada proporcional de ${A} pessoas.`,q:`Quantas pessoas da área administrativa entram na amostra?`,
  s:[[`A área administrativa é quantos % do total?`,p,`${n(T*p/100)} ÷ ${n(T)} × 100.`,`${n(T*p/100)} em ${n(T)} é ${p}%.`],[`Quanto é ${p}% de ${A}?`,A*p/100,`10% é ${A/10}. Multiplique por ${p/10}.`,`${p/10} × ${A/10} = ${A*p/100}.`]],
  alt:[[A-A*p/100,'Essas são as pessoas das OUTRAS áreas.'],[A/2,'Só seria a metade se a área tivesse metade dos servidores.'],[p,'Isso é a porcentagem, não a quantidade de pessoas.'],[A/10,'Isso é só 10%.']]};}}
];
window.__contas=S;
const host=document.getElementById('contas');if(!host)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const INT=[1,3,7,16,30],LV=['Com a mão na mão','Sozinha, com ajuda se pedir','Como na prova'];
let st={},cur=null,ult='',local=false;
const iso=d=>{const x=new Date();x.setDate(x.getDate()+(d||0));return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const g=id=>({l:0,a:0,r:0,...(st[id]||{})});
const doc=window.__st.docStore('progresso/contas',v=>{st=v||{};if(!cur)home();});
function put(id,p){st={...st,[id]:{...g(id),...p}};doc.set({[id]:st[id]});}
function num(s){s=String(s).replace(/[R$\s%º]/g,'');if(!s)return NaN;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return Number(s);}
function prox(){
  const h=iso(),venc=S.filter(s=>g(s.id).l>2&&g(s.id).d<=h),ab=S.filter(s=>g(s.id).l<=2);
  const outros=f=>{const o=f.filter(s=>s.id!==ult);return o.length?o:f;};
  if(venc.length&&(Math.random()<.6||!ab.length))return pick(outros(venc));
  if(ab.length){/* até dois assuntos abertos ao mesmo tempo, alternando depois do nível guiado */
    const a=ab[0],b=ab[1];return g(a.id).l===0||!b?a:(ult===a.id&&Math.random()<.5?b:a);}
  return S.slice().sort((x,y)=>g(x.id).d<g(y.id).d?-1:1)[0];
}
function home(){
  cur=null;const dom=S.filter(s=>g(s.id).l>2).length,h=st['_'+'dia']||{},hj=h.d===iso()?h.n:0,p=S.find(s=>g(s.id).l<=2);
  host.innerHTML=`<p class="xsmall muted">Cada conta vem em passinhos. Você começa com a mão na mão, depois faz sozinha e só então como na prova. O que aprende volta dias depois, para não esquecer.</p>
  <div class="bar" role="img" aria-label="${dom} de ${S.length} assuntos dominados"><i style="width:${dom/S.length*100}%"></i></div>
  <p class="xsmall"><b>${dom} de ${S.length}</b> assuntos dominados · <b>${hj}</b> ${hj===1?'conta feita':'contas feitas'} hoje (meta: 5)</p>
  <button type="button" class="ct-go" data-ct="go">${hj?'Continuar':'Começar'}${p?': '+esc(p.n):' a revisão'}</button>
  <details class="xmore"><summary>Escolher o assunto</summary><div class="ct-l">${S.map(s=>{const x=g(s.id);return`<button type="button" data-ct="s" data-id="${s.id}"><b>${esc(s.n)}</b><small>${x.l>2?'dominado ✓ volta em '+x.d.slice(8)+'/'+x.d.slice(5,7):x.l||x.a||x.r?'nível '+(x.l+1)+' de 3':'novo'}</small></button>`;}).join('')}</div></details>`;
}
function nova(s){const lv=Math.min(g(s.id).l,2);ult=s.id;const q=s.g();cur={s,q,lv,i:0,aj:lv===0,er:0,ok:null,ops:null};
  if(lv===2){const c=q.s[q.s.length-1][1],o=[[c,'']];for(const a of q.alt)if(o.length<5&&a[0]>0&&!o.some(z=>z[0]===a[0]))o.push(a);
    let k=1;while(o.length<5){const d=Math.max(1,Math.round(c*.1))*k,v=c+(k%2?d:-d);if(v>0&&!o.some(z=>z[0]===v)&&(!q.pc||v<=100))o.push([v,'Esse número não sai da conta. Refaça os passos.']);k++;}
    cur.ops=o.sort((a,b)=>a[0]-b[0]);}
  draw();}
function feitos(k){return cur.q.s.slice(0,k).map(p=>`<p class="ct-ok">✓ ${esc(p[3])}</p>`).join('');}
function draw(msg,foco){
  const{s,q,lv,i}=cur,fim=cur.ok!==null,pc=q.pc?' %':'';
  let h=`<div class="ct-top"><b>${esc(s.n)}</b><small>${LV[lv]}${g(s.id).l>2?' · revisão':''}</small></div>`;
  if(lv===0&&!i&&!fim)h+=`<p class="ct-k">🧒 ${esc(s.k)}</p>`;
  h+=`<p class="ct-t">${esc(q.t)} <b>${esc(q.q)}</b></p>`;
  if(fim){h+=`<p class="ct-m ${cur.ok?'ct-bom':'ct-ruim'}">${msg}</p><p class="xsmall"><b>O caminho:</b></p>${feitos(q.s.length)}<p class="ct-r"><b>Guarde:</b> ${esc(s.e)}</p><button type="button" class="ct-go" data-ct="go">Próxima conta</button><button type="button" class="xbtn2" data-ct="fim">Parar por hoje</button>`;}
  else if(lv===2&&!cur.aj){h+=`<div class="ct-ops">${cur.ops.map((o,k)=>`<button type="button" data-ct="op" data-k="${k}"><b>${'ABCDE'[k]}</b> ${n(o[0])}${pc}</button>`).join('')}</div><button type="button" class="xbtn2" data-ct="aj">Não sei por onde começar</button>`;}
  else{const p=cur.aj?q.s[i]:null;h+=(cur.aj?feitos(i):'')+`<form class="ct-f"><label>${p?`<small>Passo ${i+1} de ${q.s.length}</small>${esc(p[0])}`:`Sua resposta${pc?' (em %)':''}`}<input inputmode="decimal" autocomplete="off" required></label><button type="submit">Conferir</button></form>${msg?`<p class="ct-m ct-ruim">${msg}</p>`:''}
    ${p?`<button type="button" class="xbtn2" data-ct="di">Me dá uma dica</button>`:`<button type="button" class="xbtn2" data-ct="aj">Não sei por onde começar</button>`}`;}
  if(!fim)h+=`<button type="button" class="ct-sai" data-ct="fim">Trocar de assunto</button>`;
  host.innerHTML=h;const f=host.querySelector('input');if(f&&foco)f.focus();
}
function acaba(ok,msg){
  const id=cur.s.id,x=g(id),rev=x.l>2,limpo=ok&&(cur.lv===0?cur.er<2:!cur.aj&&!cur.er);cur.ok=ok;
  const h=st._dia||{};const d={d:iso(),n:(h.d===iso()?h.n:0)+1};st={...st,_dia:d};doc.set({_dia:d});
  if(rev){if(limpo)put(id,{r:Math.min(x.r+1,4),d:iso(INT[Math.min(x.r+1,4)])});else put(id,{l:1,a:0,r:0});msg+=limpo?' Ela volta daqui a alguns dias.':' Vamos treinar este assunto de novo, com calma.';}
  else if(limpo){const a=x.a+1,meta=x.l===0?1:2;if(a>=meta){const l=x.l+1;put(id,l>2?{l,a:0,r:0,d:iso(1)}:{l,a:0});msg+=l>2?' 🎉 Assunto dominado! Amanhã ele volta para conferir.':` Você subiu de nível: agora é “${LV[l].toLowerCase()}”.`;}else{put(id,{a});msg+=' Mais uma assim e você sobe de nível.';}}
  else{const desce=!ok&&x.l===2;put(id,{a:0,...(desce?{l:1}:{})});}
  draw(msg);
}
host.addEventListener('submit',e=>{e.preventDefault();const v=num(e.target.querySelector('input').value),q=cur.q,ult=q.s.length-1;
  if(isNaN(v)){draw('Escreva só o número.',1);return;}
  const alvo=q.s[cur.aj?cur.i:ult][1],certo=Math.abs(v-alvo)<.006;
  if(certo){if(cur.aj&&cur.i<ult){cur.i++;draw('',1);}else acaba(true,cur.aj&&cur.lv?'Isso! Com os passos você chegou lá.':'Isso mesmo!');return;}
  cur.er++;
  if(cur.aj)draw(cur.er%2?'Ainda não. '+esc(q.s[cur.i][2]):'Quase. É assim: '+esc(q.s[cur.i][3])+' Escreva esse número e siga.',1);
  else{const a=q.alt.find(z=>Math.abs(z[0]-v)<.006);cur.aj=true;cur.i=0;draw((a?esc(a[1]):'Ainda não é esse.')+' Vamos fazer juntas, um passo por vez.',1);}
});
host.addEventListener('click',e=>{const b=e.target.closest('[data-ct]');if(!b)return;const a=b.dataset.ct;
  if(a==='go')nova(prox());else if(a==='s')nova(S.find(s=>s.id===b.dataset.id));else if(a==='fim')home();
  else if(a==='di')draw('Dica: '+esc(cur.q.s[cur.i][2]),1),cur.er++;
  else if(a==='aj'){cur.aj=true;cur.i=0;draw('',1);}
  else if(a==='op'){const o=cur.ops[+b.dataset.k],c=cur.q.s[cur.q.s.length-1][1];o[0]===c?acaba(true,'Isso mesmo!'):acaba(false,'Não é essa. '+esc(o[1]));}});
home();
})();
