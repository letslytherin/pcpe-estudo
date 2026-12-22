/* ---------- aulas do Gran para ver em cada semana (levantadas no curso 211503 em 22/12/2026) ---------- */
(function(){
const host=document.getElementById('aulas');if(!host)return;
const URL='https://www.grancursosonline.com.br/aluno/curso/s/pc-pe-policia-civil-do-estado-de-pernambuco-agente-de-policia-diferenciais-exclusivos-pos-edital';
const M={R:'Raciocínio Lógico',C:'Contabilidade Geral',E:'Estatística',P:'Direito Processual Penal'};
/* [matéria, tópico, nº da aula, título curto, minutos] */
const A={
6:[['R',3,4,'Razão e Proporção',32],['R',3,5,'Razão e Proporção II',33],['R',1,4,'Dicas para simplificar cálculos',30],['R',3,6,'Regra de Três',32],['R',3,7,'Regra de Três II',30],['R',3,8,'Divisão Proporcional',33],['C',1,9,'Equação Fundamental do Patrimônio',33],['C',2,1,'Contas Contábeis',31],['C',2,2,'Contas Contábeis II',32]],
7:[['R',3,1,'Porcentagem',31],['R',3,2,'Porcentagem II',30],['R',3,3,'Porcentagem III',29],['C',3,1,'Escrituração Contábil',25],['C',3,2,'Escrituração Contábil II',26],['C',3,11,'Atos e Fatos Administrativos',29],['C',3,12,'Fatos Permutativos',39],['C',3,15,'Regimes Contábeis',28],['C',3,16,'Regimes Contábeis II',29]],
8:[['E',1,2,'Conceitos iniciais e frequência II',35],['E',1,4,'Tendência central, valores discretos',37],['E',1,5,'Tendência central, valores discretos II',32],['E',1,6,'Média, mediana e moda em valores agrupados',33],['E',1,15,'Gráficos Estatísticos',39],['R',8,9,'Negação dos Conectivos',31],['R',8,11,'Equivalências Lógicas',33],['C',4,11,'Balancete de Verificação',36],['C',4,15,'Balanço Patrimonial',37],['C',4,16,'Balanço Patrimonial II',33]],
9:[['E',2,1,'Probabilidade: definições e axiomas',31],['E',2,2,'Probabilidade: exercícios',37],['E',2,3,'Probabilidade: definições (3ª aula)',40],['E',1,8,'Medidas de Dispersão',35],['E',1,9,'Medidas de Dispersão II',25],['E',3,1,'Tipos de Amostragem',32],['E',3,2,'Tipos de Amostragem II',21],['R',6,1,'Princípios de Contagem',33],['R',6,6,'Combinações Simples',34],['R',6,7,'Quando a ordem importa',31],['P',2,1,'Inquérito Policial I',34],['P',2,2,'Inquérito Policial II',23]],
10:[['P',3,1,'Exame de Corpo de Delito',29],['P',3,2,'Cadeia de Custódia',29],['P',3,12,'Busca e Apreensão',33],['P',4,6,'Prisão em Flagrante',34],['P',4,7,'Prisão em Flagrante II',30],['P',4,12,'Prisão Preventiva',36],['P',4,13,'Prisão Preventiva II',35],['R',6,13,'Probabilidade: união e condicional',30],['R',6,14,'Probabilidade: eventos independentes',32],['C',5,1,'Demonstração do Resultado',29],['C',5,2,'Demonstração do Resultado II',29]],
11:[['R',2,1,'Equação do 1º Grau',27],['R',2,2,'Equação do 1º Grau II',33],['R',2,7,'Sistemas do 1º Grau',31],['R',2,8,'Sistemas do 1º Grau II',36],['P',4,20,'Prisão Temporária',31],['P',4,18,'Liberdade Provisória e Fiança',33],['P',3,10,'Reconhecimento de Pessoas e Coisas',34],['C',4,28,'Estoques',28],['C',4,29,'Estoques II',31],['C',4,33,'Depreciação',30]],
12:[['R',8,15,'Quantificadores',30],['R',8,17,'Negação dos Quantificadores',29],['R',8,18,'Argumentos',34],['R',8,19,'Argumentos II',29],['R',1,5,'Conjuntos',28],['R',1,6,'Conjuntos II',32],['C',5,8,'Patrimônio Líquido',30],['C',5,5,'Demonstração do Resultado: questões',31],['C',4,24,'Perdas estimadas com clientes',37],['E',3,4,'Tamanho da Amostra',34]],
13:[['R',7,8,'Associações lógicas',32],['R',7,9,'Verdades e Mentiras',31],['R',7,4,'Sequências com números',33],['R',5,1,'Progressão Aritmética',31],['C',4,21,'Balanço Patrimonial: questões',29]]};
const id=x=>x.slice(0,3).join('-'),soma=L=>L.reduce((a,x)=>a+x[4],0);
const h=m=>{m=Math.round(m);return m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');};
let st={},doc=null,abertas={};
const sem=()=>{const t=new Date();t.setHours(12,0,0,0);return Math.floor(Math.round((t-new Date(2026,10,16,12))/864e5)/7)+1;};
const li=x=>`<label class="au-i${st[id(x)]?' ok':''}"><input type="checkbox" data-au="${id(x)}"${st[id(x)]?' checked':''}><span><b>${x[3]}</b><small>${M[x[0]]} · Tópico ${x[1]}, aula ${x[2]} · ${x[4]} min (${Math.round(x[4]/1.5)} em 1,5x)</small></span></label>`;
function render(){
  const s=sem(),T=Object.values(A).flat(),f=T.filter(x=>st[id(x)]).length,at=A[s]||[],tras=Object.keys(A).filter(k=>+k<s).flatMap(k=>A[k]).filter(x=>!st[id(x)]),fal=at.filter(x=>!st[id(x)]);
  let o=`<p class="xsmall muted">${f} de ${T.length} aulas vistas. Só as que valem a pena, das 4 matérias mais difíceis.</p>`;
  if(at.length)o+=`<p><b>Semana ${s}</b>: ${fal.length?`faltam ${h(soma(fal)/1.5)} em 1,5x`:'tudo visto ✓'}</p><div class="au-l">${at.map(li).join('')}</div>`;
  else o+=`<p class="co-r">${s>13?'Acabaram as aulas novas. Agora é questão, revisão e simulado.':'As aulas começam na semana 6.'}</p>`;
  if(tras.length)o+=`<details class="xmore" data-k="tras"${abertas.tras?' open':''}><summary>Ficaram para trás (${tras.length})</summary><p class="xsmall muted">Não precisa compensar tudo. Veja só se errar questão do assunto.</p><div class="au-l">${tras.map(li).join('')}</div></details>`;
  o+=`<p class="xsmall muted"><b>Regra:</b> viu a aula, faça 5 questões dela no mesmo dia. Máximo de 1h30 de vídeo por dia.</p><p class="links"><a href="${URL}" target="_blank" rel="noopener">Abrir o curso no Gran</a></p>`;
  const px=Object.keys(A).filter(k=>+k>s);
  if(px.length)o+=`<details class="xmore" data-k="px"${abertas.px?' open':''}><summary>Próximas semanas</summary>${px.map(k=>`<p><b>Semana ${k}</b> · ${h(soma(A[k])/1.5)} em 1,5x</p><div class="au-l">${A[k].map(li).join('')}</div>`).join('')}</details>`;
  o+=`<details class="xmore" data-k="pu"${abertas.pu?' open':''}><summary>O que pular, e por quê</summary><ul class="rd-ul">
<li><b>Raciocínio Lógico:</b> logaritmo, exponencial e função do 2º grau (20 aulas), inequações e os simulados em vídeo. Muito tempo para pouca questão.</li>
<li><b>Contabilidade:</b> folha de pagamento, variação cambial, financiamentos, duplicatas e as 7 aulas de NBC. Use a folha de revisão.</li>
<li><b>Estatística:</b> assimetria e curtose (3 aulas). Basta a folha de revisão.</li>
<li><b>Processo Penal:</b> juiz das garantias, princípios e juizados. Lei seca, casos do app e questões ensinam mais rápido.</li>
<li><b>Outras matérias:</b> só abra um vídeo quando travar em um assunto.</li></ul></details>`;
  host.innerHTML=o;
}
host.addEventListener('change',e=>{const k=e.target.dataset.au;if(!k)return;st={...st,[k]:e.target.checked?1:0};if(doc)doc.set({[k]:st[k]});render();const n=host.querySelector('[data-au="'+k+'"]');if(n)n.focus({preventScroll:true});});
host.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)abertas[k]=e.target.open;},true);
window.__aulas=A;render();
doc=window.__st.docStore('progresso/aulas',v=>{st=v||{};render();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
})();
