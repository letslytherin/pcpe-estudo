/* ---------- MOTOR DO PLANO: decide os passos de cada dia, de hoje até a prova. Sem tela, para poder ser testado no node ---------- */
(function(raiz){
/* aulas do curso PC-PE Agente (Pós-Edital) do Gran por capítulo: [matéria, tópico, aula, título curto, minutos] */
const AULAS={
'w2-8':[['R',3,4,'Razão e Proporção',32],['R',3,5,'Razão e Proporção II',33],['R',1,4,'Dicas para simplificar cálculos',30],['R',3,6,'Regra de Três',32],['R',3,7,'Regra de Três II',30],['R',3,8,'Divisão Proporcional',33]],
'w2-9':[['R',3,1,'Porcentagem',31],['R',3,2,'Porcentagem II',30],['R',3,3,'Porcentagem III',29]],
'w8-10':[['R',8,9,'Negação dos Conectivos',31],['R',8,11,'Equivalências Lógicas',33]],
'w10-9':[['R',1,5,'Conjuntos',28],['R',1,6,'Conjuntos II',32]],
'w5-10':[['R',6,1,'Princípios de Contagem',33],['R',6,6,'Combinações Simples',34],['R',6,7,'Quando a ordem importa',31]],
'w10-8':[['R',6,13,'União e condicional',30],['R',6,14,'Eventos independentes',32]],
'w3-10':[['R',2,1,'Equação do 1º Grau',27],['R',2,2,'Equação do 1º Grau II',33],['R',2,7,'Sistemas do 1º Grau',31],['R',2,8,'Sistemas do 1º Grau II',36]],
'w9-10':[['R',8,15,'Quantificadores',30],['R',8,17,'Negação dos Quantificadores',29],['R',8,18,'Argumentos',34],['R',8,19,'Argumentos II',29]],
'w11-10':[['R',7,8,'Associações lógicas',32],['R',7,9,'Verdades e Mentiras',31]],
'w8-9':[['R',7,4,'Sequências com números',33],['R',5,1,'Progressão Aritmética',31]],
'w2-10':[['C',1,9,'Equação Fundamental do Patrimônio',33]],
'w2-11':[['C',2,1,'Contas Contábeis',31],['C',2,2,'Contas Contábeis II',32]],
'w3-11':[['C',3,1,'Escrituração Contábil',25],['C',3,2,'Escrituração Contábil II',26]],
'w4-11':[['C',3,11,'Atos e Fatos Administrativos',29],['C',3,12,'Fatos Permutativos',39],['C',3,15,'Regimes Contábeis',28],['C',3,16,'Regimes Contábeis II',29]],
'w5-11':[['C',4,28,'Estoques',28],['C',4,29,'Estoques II',31],['C',4,33,'Depreciação',30],['C',4,24,'Perdas estimadas com clientes',37]],
'w8-11':[['C',4,11,'Balancete de Verificação',36]],
'w9-11':[['C',4,15,'Balanço Patrimonial',37],['C',4,16,'Balanço Patrimonial II',33],['C',4,21,'Balanço Patrimonial: questões',29],['C',5,8,'Patrimônio Líquido',30]],
'w10-10':[['C',5,1,'Demonstração do Resultado',29],['C',5,2,'Demonstração do Resultado II',29],['C',5,5,'Demonstração do Resultado: questões',31]],
'w1-13':[['E',1,2,'Conceitos iniciais e frequência II',35]],
'w2-12':[['E',1,15,'Gráficos Estatísticos',39]],
'w3-12':[['E',1,4,'Média, mediana e moda',37],['E',1,5,'Média, mediana e moda II',32],['E',1,6,'Valores agrupados',33]],
'w5-12':[['E',2,1,'Probabilidade: definições',31],['E',2,2,'Probabilidade: exercícios',37],['E',2,3,'Probabilidade: definições (3ª aula)',40]],
'w8-12':[['E',1,8,'Medidas de Dispersão',35],['E',1,9,'Medidas de Dispersão II',25]],
'w9-12':[['E',3,1,'Tipos de Amostragem',32],['E',3,2,'Tipos de Amostragem II',21],['E',3,4,'Tamanho da Amostra',34]],
'w2-4':[['P',2,1,'Inquérito Policial I',34],['P',2,2,'Inquérito Policial II',23]],
'w4-4':[['P',3,1,'Exame de Corpo de Delito',29],['P',3,2,'Cadeia de Custódia',29]],
'w5-5':[['P',3,10,'Reconhecimento de Pessoas e Coisas',34],['P',3,12,'Busca e Apreensão',33]],
'w8-5':[['P',4,6,'Prisão em Flagrante',34],['P',4,7,'Prisão em Flagrante II',30]],
'w9-5':[['P',4,12,'Prisão Preventiva',36],['P',4,13,'Prisão Preventiva II',35]],
'w10-4':[['P',4,20,'Prisão Temporária',31]],
'w10-5':[['P',4,18,'Liberdade Provisória e Fiança',33]],
/* Penal com o professor Érico Palazzo, pedido dela em 22/12/2026 */
'w3-4':[['N',2,1,'Homicídio',28],['N',2,2,'Homicídio II',32],['N',2,3,'Homicídio III',30],['N',2,4,'Homicídio IV',32],['N',2,5,'Homicídio V',20],['N',2,6,'Feminicídio e Vicaricídio',39]],
'w4-3':[['N',3,1,'Furto',34],['N',3,2,'Furto II',35],['N',3,3,'Furto III',24],['N',3,4,'Furto IV',30],['N',3,5,'Furto V',35],['N',3,6,'Furto VI',31],['N',3,8,'Roubo',34],['N',3,9,'Roubo II',33],['N',3,10,'Roubo III',30],['N',3,11,'Roubo IV',36],['N',3,12,'Roubo V',25],['N',3,13,'Extorsão',29],['N',3,14,'Extorsão II',28]],
'w8-4':[['N',5,1,'Introdução e art. 327',37],['N',5,2,'Peculato',26],['N',5,3,'Peculato II',36],['N',5,4,'Arts. 313-A a 315',34],['N',5,5,'Concussão',31],['N',5,6,'Corrupção Passiva',33],['N',5,8,'Prevaricação',27]],
'w9-4':[['N',6,1,'Abuso de Autoridade',29],['N',6,2,'Abuso de Autoridade II',31],['N',6,3,'Abuso de Autoridade III',32],['N',6,4,'Abuso de Autoridade IV',38]]};
const SIMS=[['2027-01-09','w8-f0','Agente de Polícia Civil 2026, 1º Simulado'],['2027-01-23','w10-f0','Agente de Polícia 2024, 1º Simulado (refazer)'],['2027-02-06','w12-f2','Agente de Polícia 2024, 2º Simulado (o único inédito)'],['2027-02-20','w14-f0','60 questões novas, Cebraspe, múltipla escolha'],['2027-02-27','w15-f0','60 questões novas, Cebraspe, múltipla escolha']];
const PROVA='2027-03-07',FIM_NOVO='2027-02-20';
const EXA=['Raciocínio Lógico','Contabilidade Geral','Estatística'],PTI=['Português','Informática'];
/* prioridade B que é degrau para um capítulo A: entra junto com os A */
const DEGRAU=['w3-11','w2-12'];
const dt=i=>new Date(i+'T12:00:00'),dif=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const soma=(i,n)=>{const d=dt(i);d.setDate(d.getDate()+n);return iso(d);};
const ak=x=>x.slice(0,3).join('-'),vmin=x=>Math.round(x[4]/1.5);
const grupo=d=>EXA.includes(d)?0:PTI.includes(d)?2:1;
function ordena(caps){
  const nivel=c=>c.pr==='C'?2:c.pr==='A'||DEGRAU.includes(c.id)?0:1,out=[];
  [0,1,2].forEach(n=>{const L=[];[0,1,2].forEach(g=>{const G=caps.filter(c=>nivel(c)===n&&grupo(c.d)===g);G.forEach((c,i)=>L.push([(i+.5)/G.length,g,c]));});
    L.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);out.push(...L.map(x=>x[2]));});
  return out;
}
const tempo=()=>240; /* 4 horas todos os dias, escolha dela em 22/12/2026 */
const faltam=(c,S)=>(AULAS[c.id]||[]).filter(x=>!S.vis[ak(x)]);
/* aplica um passo ao estado, como se tivesse sido feito */
function aplica(p,S){
  if(p.t==='aula')p.a.forEach(k=>{S.vis[k]=1;});
  else if(p.t==='ler')S.lido[p.c]=1;
  else if(p.t==='q'){S.qf[p.c]=(+S.qf[p.c]||0)+p.n;if(p.f)S.done[p.c]=true;}
  else if(p.t==='sim')S.done[p.s]=true;
}
function gera(dia,T,S,fila,pula){
  pula=pula||[];const F=dif(dia,PROVA),w=dt(dia).getDay(),P=[];let R=T;
  const add=p=>{P.push(p);R-=p.m;aplica(p,S);},ok=t=>!pula.includes(t);
  if(F<=0)return P;
  if(F===1){add({t:'vesp',m:20});return P;}
  if(ok('rev'))add({t:'rev',m:10});
  const sim=(w===6||w===0)&&T>=180&&F>5&&ok('sim')&&SIMS.find(s=>s[0]<=dia&&!S.done[s[1]]);
  if(sim){add({t:'sim',s:sim[1],n:sim[2],m:180});add({t:'nota',m:30});return P;}
  if(w===0&&F>6){if(R>=50&&ok('disc'))add({t:'disc',m:50});if(R>=20&&ok('erros'))add({t:'erros',m:20});}
  const corr=T>=60&&ok('corr')&&R>=20?10:0,trei=T>=120&&w!==0&&ok('treino')?20:0;
  R-=corr+trei;const mats=[];
  /* segunda volta: folhas dos capítulos A e questões misturadas */
  const volta=()=>{
    const A=fila.filter(c=>c.pr==='A'),n=dif('2026-12-01',dia),k=Math.max(1,Math.min(6,Math.floor(R*.5/15)));
    if(R>=30&&A.length&&ok('folhas')){const L=[];for(let j=0;j<k;j++)L.push(A[(n*k+j)%A.length].id);add({t:'folhas',c:L,m:15*k});}
    if(R>=20&&ok('mix')){const q=Math.min(50,Math.floor(R/2));add({t:'mix',n:q,m:q*2});}
  };
  if(dia>FIM_NOVO)volta();
  else{
    let vid=0;
    for(const c of fila){
      if(R<10||mats.length>=4)break;if(S.done[c.id])continue;
      let L=faltam(c,S);const tem=!!(AULAS[c.id]||[]).length;let usou=false;
      if(L.length){
        const V=[];let m=0;for(const x of L){if(m+vmin(x)<=R-5&&vid+m+vmin(x)<=90){V.push(x);m+=vmin(x);}else break;}
        if(!V.length)continue;
        add({t:'aula',c:c.id,a:V.map(ak),m});vid+=m;usou=true;L=faltam(c,S);
        if(L.length){if(R>=10)add({t:'q',c:c.id,n:5,m:10});mats.push(c);continue;}
      }else if(!tem&&!S.lido[c.id]){if(R<30)continue;add({t:'ler',c:c.id,m:30});usou=true;}
      const falta=Math.max(5,c.q-(+S.qf[c.id]||0)),n=Math.min(falta,Math.floor(R/2));
      if(n>=5){add({t:'q',c:c.id,n,m:n*2,f:n===falta?1:0});usou=true;}
      if(usou)mats.push(c);
    }
    if(fila.every(c=>S.done[c.id]))volta();
  }
  R+=corr+trei;
  if(trei){const D=mats.map(c=>c.d);const tipo=D.some(d=>EXA.includes(d))?'port':D.some(d=>/Penal/.test(d))&&w%2?'casos':'contas';add({t:'treino',k:tipo,m:20});}
  if(corr)add({t:'corr',m:10});
  return P;
}
/* projeção de todos os dias, contando com o tempo padrão */
function projeta(de,S0,caps){
  const S=JSON.parse(JSON.stringify(S0)),fila=ordena(caps),dias=[];
  for(let d=de;d<PROVA;d=soma(d,1))dias.push({d,p:gera(d,tempo(d),S,fila)});
  return{dias,S,sobra:fila.filter(c=>!S.done[c.id])};
}
const M={AULAS,SIMS,PROVA,FIM_NOVO,ordena,tempo,gera,aplica,projeta,faltam,ak,vmin,dif,iso,soma,dt,EXA};
if(typeof module!=='undefined'&&module.exports)module.exports=M;else raiz.__motor=M;
})(typeof window!=='undefined'?window:globalThis);
