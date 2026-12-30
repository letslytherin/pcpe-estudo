/* ---------- caderno de erros ---------- */
(function(){
const ST=window.__st;if(!ST||!document.getElementById('err-list'))return;
const $=id=>document.getElementById(id);
let TEMAS=[];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SIM1='https://questoes.grancursosonline.com.br/aluno/simulado/30224117/resultado';
const DC='Direito Constitucional',DA='Direito Administrativo',DP='Direito Penal',PP='Direito Processual Penal',LE='Legislação Estadual',
      PT='Português',IN='Informática',RL='Raciocínio Lógico',CT='Contabilidade Geral',ES='Estatística';
/* [código Gran, disciplina, capítulo do cronograma, assunto] */
const G=[
['3138392',LE,'4.','Constituição de Pernambuco'],['3138394',LE,'2.','Estatuto do Policial Civil (Lei 6.425/1972)'],
['3138395',LE,'2.','Estatuto do Policial Civil (Lei 6.425/1972)'],['3138398',DC,'1.','Objetivos fundamentais da República (art. 3º)'],
['3138399',DC,'4.','Direitos individuais do art. 5º'],['3138400',DC,'12.','Delegação de atribuições do Presidente da República'],
['3138404',DA,'5.','Conceito e elementos do ato administrativo'],['3138407',DA,'10.','Responsabilidade civil do Estado'],
['3138985',DP,'9.','Crimes contra a dignidade sexual'],['3138989',PP,'2.','Lei processual penal no tempo e no espaço'],
['3138991',PP,'5.','Prazo do laudo pericial no CPP'],['3138993',PP,'9.','Prisão preventiva'],
['3139036',PT,'1.','Interpretação crítica do texto'],['3139039',PT,'1.','Tipologia textual'],
['3139040',PT,'7.','Orações subordinadas adverbiais conformativas'],['3139042',PT,'6.','Flexão verbal: modos'],
['3139043',PT,'3.','Sentido de um advérbio no texto'],['3139044',PT,'9.','Concordância verbal e nominal'],
['3139045',PT,'15.','Redação oficial'],['3139046',IN,'1.','Windows: configurações e atalhos'],
['3139048',IN,'8.','Planilha: fórmulas'],['3139049',IN,'10.','PowerPoint 365'],
['3139050',IN,'6.','Backup'],['3139056',IN,'3.','Mecanismos de busca'],
['3139091',RL,'7.','Combinatória: subconjuntos de letras'],['3139094',RL,'10.','Argumentação: o que se pode concluir'],
['3139099',RL,'9.','Negação de conjunção (e)'],['3139100',RL,'2.','Regra de três composta (patrulha)'],
['3139109',RL,'2.','Regra de três composta (policiais e máquinas)'],['3139119',CT,'1.','Objetivo da contabilidade'],
['3139120',CT,'3.','Conta redutora do patrimônio líquido'],['3139128',CT,'5.','Fato contábil: pagamento com juros'],
['3139129',CT,'7.','Balancete de verificação'],['3139131',CT,'8.','Classificação no balanço patrimonial'],
['3139138',CT,'4.','Fundamentos da escrituração'],['3139157',ES,'3.','Medidas de posição a partir de uma tabela'],
['3139162',ES,'9.','Probabilidade'],['3139164',ES,'9.','Probabilidade'],
['3139169',ES,'8.','Técnicas de amostragem'],['3139175',ES,'5.','Medidas de dispersão']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'1º simulado Gran (15/11)',url:SIM1}));
const GRAN2=[['3175835',RL,'2.','Regra de três: mutirão de agentes (prova PC-PE 2024)'],['3175840',RL,'3.','Porcentagem do que restou (prova PC-PE 2024)'],
['3175715',LE,'1a.','Reintegração do servidor (prova PC-PE 2024)'],['3175864',CT,'9.','Conteúdo da DRE (prova PC-PE 2024)'],
['3175767',PT,'2.','Conjunção: "no entanto" = "todavia" (prova PC-PE 2024)'],['3175721',DC,'14.','Greve vedada na segurança pública (prova PC-PE 2024)'],
['3175884',ES,'8.','Amostragem por conglomerados (prova PC-PE 2024)'],['3175781',PT,'15.','Redação oficial: impessoalidade (prova PC-PE 2024)'],
['3175747',DP,'10.','Corrupção passiva x concussão (prova PC-PE 2024)'],['3175852',RL,'9.','Equivalência do "se... então" (prova PC-PE 2024)'],
['3175858',CT,'4.','Lançamento com três contas devedoras (prova PC-PE 2024)'],['3175730',DA,'10.','Responsabilidade civil, dano nuclear (prova PC-PE 2024)'],
['3175751',PP,'4.','Dados cadastrais sem ordem judicial (prova PC-PE 2024)'],['3175719',DC,'8.','Perda da nacionalidade (prova PC-PE 2024)'],
['4452136',DC,'4.','Liberdade de pensamento e anonimato'],['3545179',DA,'1.','Administração extroversa x introversa'],
['3235156',DP,'13.','ECA: idade do adolescente'],['2485767',DP,'13.','ECA: advertência com indícios de autoria'],
['1881915',DA,'10.','Culpa concorrente da vítima'],['1881931',DC,'14.','Estado de sítio: conselhos não vinculam'],
['1881928',DC,'9.','Elegibilidade do militar alistável'],['1881701',PT,'13.','Vírgula de adjunto adverbial deslocado'],
['1881707',PT,'14.','Voz passiva analítica para sintética'],['435329',PT,'10.','Regência de "oferecer" (lhes)'],
['1741044',PT,'2.','"Apesar de" = "não obstante"'],['435396',RL,'13.','Juros simples: montante'],['3599833',PT,'1.','Interpretação: tom categórico']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (26/11)',url:''}));
G.push(...GRAN2);
const GRAN3=[['4380830',DC,'1.','Federação: união de Estados, Municípios e DF'],['4598797',DC,'1.','Pluralismo político, não pluripartidarismo'],
['4855068',DC,'1.','Fundamentos x objetivos x relações internacionais'],['4383573',DC,'1.','Prevalência dos direitos humanos (art. 4º)'],
['1881929',DC,'2.','Aplicação imediata dos direitos fundamentais'],['4371171',DC,'5.','Racismo imprescritível; tortura prescreve'],
['4428847',DC,'4.','STF e racismo estrutural'],['4576452',DC,'4.','Associação: suspensão x dissolução'],
['3615873',DA,'1.','Administração não tem soberania'],['3777520',DA,'1.','Administração em sentido amplo x estrito'],
['3858203',DA,'1.','Sentido formal x material'],['4427121',DA,'1.','Critério objetivo = atividade'],
['2070387',DA,'6.','Requisitos de ingresso: lei pode exigir outros'],['4177893',DP,'1.','Insignificância x crimes contra a Administração'],
['4775384',DP,'1.','Insignificância: tributo e descaminho até R$ 20 mil'],['4380778',DP,'1.','Insignificância no contrabando de cigarros'],
['4333674',DP,'1.','Individualização da pena'],['4775385',DP,'2.','Navio mercante em alto-mar'],
['4380921',DP,'2.','Súmula 711: crime continuado e permanente'],['3796111',DP,'2.','Tempo do crime no crime permanente'],
['2653213',DP,'13.','ECA: garantias do adolescente apreendido'],['2719265',DP,'13.','MP e ação de alimentos (Súmula 594)'],
['1954163',DP,'13.','ECA: prevenção ao uso de drogas'],['3717579',PT,'6.','"Muita": pronome indefinido'],
['4769844',PT,'6.','"Muito bem": advérbio de intensidade'],['4712732',PT,'7.','Oração final reduzida'],
['4810060',PT,'7.','Oração objetiva direta'],['4810067',PT,'7.','Voz passiva e sujeito paciente'],
['4712742',PT,'8.','Adjetiva restritiva x explicativa'],['4810066',PT,'2.','"Apesar de" = "a despeito de"'],
['4810070',PT,'14.','"Apesar de os": sem contração'],['1881668',PT,'1.','Palavras absolutas na interpretação'],
['538155',PT,'3.','Sentido de "benesses"']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (26/11, 2º lote)',url:''}));
G.push(...GRAN3);
const GRAN4=[['4869649',DC,'5.','Liberdade provisória e relaxamento da prisão ilegal'],['4316355',DC,'6.','Habeas data: dados de tributos do contribuinte'],
['4316162',DC,'7.','Licença-paternidade: ADCT já garante 5 dias'],['4869646',DC,'8.','Natos x naturalizados: rol fechado do art. 12'],
['3633205',DA,'1.','Estado, governo e administração'],['4253269',PT,'6.','"Como": conjunção, não advérbio']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (26/11, 3º lote)',url:''}));
G.push(...GRAN4);
const GRAN5=[['1954160',DP,'13.','ECA: não comunicar maus-tratos é infração administrativa'],['3175791',PT,'15.','Padrão ofício: cabeçalho e estrutura'],
['4082472',PT,'6.','"Quaisquer" e "própria": pronomes'],['4037444',PT,'7.','"Como cultura": predicativo do sujeito'],
['4712738',PT,'8.','"Que": relativo x conjunção integrante']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (27/11)',url:''}));
G.push(...GRAN5);
const GRAN6=[['4558956',DC,'6.','Mandado de injunção: falta de norma regulamentadora'],['1881931',DC,'14.','Estado de sítio: Conselhos só opinam'],
['1881928',DC,'9.','Militar alistável é elegível'],['1954163',DP,'13.','ECA art. 53-A: prevenção de drogas não é só da escola']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (01/12)',url:''}));
G.push(...GRAN6);
const GRAN7=[['4910325',PT,'15.','Pronomes de tratamento: ministro de Estado'],['4910295',LE,'2.','Remoção: vedação, claro de lotação e disciplina'],
['4558962',DA,'5.','Convalidação tem efeito retroativo']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (04/12)',url:''}));
G.push(...GRAN7);
const GRAN8=[['2979597',DC,'5.','Racismo é reclusão; 3T+H sem graça nem anistia'],
['3839255',DC,'5.','Inafiançável e imprescritível: racismo'],
['2979598',DC,'5.','Direitos do preso: juiz E família'],
['2979599',DC,'9.','Incapacidade absoluta suspende direitos políticos'],
['3839242',DC,'9.','Naturalização cancelada: perda'],
['3051010',DC,'9.','Partido não precisa de autorização'],
['3117381',DC,'9.','Filiação partidária do militar'],
['3077975',DC,'4.','Imagem do preso e identidade de gênero'],
['3180280',DC,'4.','Eficácia horizontal (PC-PE Delegado 2024)'],
['3180282',DC,'6.','HC só protege locomoção física (PC-PE Delegado 2024)'],
['3839240',DC,'6.','MS coletivo: entidade de classe x associação'],
['2979643',DA,'5.','Multa não tem autoexecutoriedade'],
['3077940',DA,'5.','Licença é ato vinculado'],
['3180349',DA,'5.','Autorização, permissão e licença (PC-PE Delegado 2024)'],
['3135843',DA,'5.','Atributos x elementos do ato'],
['3180319',DA,'5.','Atos que não se revogam (PC-PE Delegado 2024)'],
['3180326',DA,'11.','Delegação: o que é vedado (PC-PE Delegado 2024)']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (11/12)',url:''}));
G.push(...GRAN8);
const GRAN9=[['2228216',DP,'12.','Homicídio simples: só em grupo de extermínio'],
['2638163',DP,'12.','Arma de uso proibido é hedionda'],
['3180841',DP,'12.','Furto com explosivo: sem indulto'],
['4869696',DP,'14.','Tráfico privilegiado não é hediondo'],
['2489280',DP,'7.','Fuga por medo não é desistência voluntária'],
['2608177',DP,'6.','Perseguição: antes era contravenção'],
['3002883',DP,'6.','Perseguição exige reiteração'],
['4869680',DP,'6.','Perseguição: tentativa excepcional'],
['2846177',DP,'6.','Truck system: servidão por dívida'],
['2917341',DP,'6.','Trabalho escravo sem restrição física'],
['4591862',DP,'3.','Arrependimento posterior se comunica'],
['4869673',DP,'3.','Ordem manifestamente ilegal: não exclui culpa'],
['4591918',PP,'11.','Inafiançável não veda liberdade provisória'],
['4591895',DP,'14.','Medida protetiva: só o juiz revoga'],
['4869688',PP,'6.','Reconhecimento fotográfico precisa de outras provas'],
['4591790',DC,'14.','Chefe de polícia: delegado da classe final'],
['4869647',DC,'3.','PEC não tramita no estado de sítio'],
['4591769',DA,'3.','Empresa pública 100% da União'],
['4591772',DA,'4.','Avocação é temporária']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (14/12)',url:''}));
G.push(...GRAN9);
const GRAN10=[['4418339',DP,'1.','Princípios penais: o que cada nome quer dizer'],
['2719820',DP,'2.','Lei penal no tempo'],
['3051015',DP,'2.','Aplicação da lei penal'],
['2754194',DP,'2.','Crime fora do Brasil'],
['3323406',DP,'2.','Brasileiro que comete crime no exterior (PC-PE Escrivão 2024)'],
['2939630',DP,'1.','Legalidade e norma penal em branco'],
['3180353',DP,'1.','Insignificância e seus postulados (PC-PE Delegado 2024)'],
['3839287',DP,'1.','Quando a insignificância não vale'],
['4869669',DP,'1.','Analogia contra o réu'],
['3072125',DP,'3.','Legítima defesa'],
['3180355',DP,'4.','Homicídio qualificado (PC-PE Delegado 2024)'],
['3334727',DP,'4.','Homicídio: aumento, qualificadora e privilégio'],
['4869677',DP,'4.','Feminicídio'],
['3180486',DP,'5.','Morte que ninguém podia prever (PC-PE Delegado 2024)'],
['2719821',DP,'5.','Violência doméstica: itens'],
['4869698',DP,'13.','Vender bebida a adolescente (ECA)'],
['4869682',PP,'4.','Indiciamento e troca de delegado'],
['4869685',PP,'6.','Reconhecimento por foto feito errado'],
['4154512',DA,'3.','Organização administrativa: itens'],
['4869644',DA,'9.','Improbidade e Lei Anticorrupção'],
['4154146',DC,'8.','Brasileiro nascido no exterior'],
['4418254',DC,'9.','Idade mínima para cargos'],
['4558784',PT,'7.','"Mas também" não é oposição'],
['3135807',RL,'9.','Tabela-verdade: P e (Q se e somente se não R)'],
['3445074',CT,'6.','ICMS na compra de mercadoria para revenda'],
['4621428',CT,'6.','ICMS recuperável não entra no custo'],
['3445276',CT,'6.','Custo médio com IPI e ICMS'],
['3794037',CT,'10.','Menor entre custo e valor realizável líquido'],
['3416435',CT,'1.','O que é um ativo'],
['4153819',CT,'1.','Verificabilidade'],
['4307613',CT,'7.','O que o balancete não enxerga']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (15/12)',url:''}));
G.push(...GRAN10);
const GRAN11=[['2638119',DP,'2.','Lei penal no tempo: ação ou resultado?'],
['2605553',DP,'2.','Lei que morre antes de nascer'],
['2512975',DP,'2.','Crime lá fora, lei daqui'],
['2638116',DP,'1.','Os filhos da legalidade'],
['2604675',DP,'1.','Contravenção: a irmã menor do crime'],
['3323407',DP,'7.','Chantagem no trabalho (PC-PE Escrivão 2024)'],
['2509501',CT,'2.','Passivo a descoberto'],
['2677972',CT,'2.','Quanto sobra se pagar tudo?'],
['1141384',CT,'10.','Por quanto cada bem entra no livro'],
['2599492',IN,'5.','O vírus que pede resgate'],
['3175873',ES,'9.','Achar P(E1) com a fórmula da união (PC-PE 2024)'],
['3175876',ES,'9.','Tudo junto: multiplica (PC-PE 2024)'],
['3323505',RL,'11.','A letra esquecida da senha (PC-PE Escrivão 2024)'],
['3323507',RL,'8.','Triplica todo mês: o total (PC-PE Escrivão 2024)'],
['3444746',RL,'10.','A fila de dominós'],
['3323469',PT,'7.','O pai, o gibão e o poder (PC-PE Escrivão 2024)']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (16/12)',url:''}));
G.push(...GRAN11);
const GRAN12=[['4911070',LE,'2.','Tirou documento sem licença (Simulado PC-PE)'],
['4911071',LE,'1a.','Voltou pela porta da frente (Simulado PC-PE)'],
['4911075',DC,'3.','Poder constituinte e fundamentos (Simulado PC-PE)'],
['2599744',DC,'7.','Direito do trabalhador doméstico'],
['2599746',DC,'2.','Direito fundamental vale na hora'],
['2599751',DC,'7.','Idade para trabalhar'],
['2599752',DC,'6.','Ações que não custam nada'],
['2599754',DC,'7.','Prazo para cobrar o patrão'],
['2599776',DA,'2.','Princípio da especialidade'],
['2599779',DA,'4.','Decreto do Presidente'],
['2599794',DA,'3.','Teoria do órgão'],
['4911079',DA,'13.','Imóvel que só ele serve (Simulado PC-PE)'],
['4911080',DA,'4.','Multa em empresa contratada (Simulado PC-PE)'],
['1038993',DP,'2.','Lei que apaga o crime'],
['1141685',DP,'2.','Interpretação analógica pode piorar'],
['1181098',DP,'2.','LUTA: lugar e tempo do crime'],
['1237515',DP,'2.','Lei volta no tempo só para ajudar'],
['1237759',DP,'1.','Analogia só para ajudar'],
['1449625',DP,'1.','Crime de perigo sem vítima certa'],
['1449632',DP,'2.','Genocídio lá fora'],
['2010253',DP,'2.','Abolitio extingue a punibilidade'],
['2171679',DP,'2.','O que é abolitio criminis'],
['2175456',DP,'2.','Quem aplica a lei melhor depois da condenação'],
['2175563',DP,'2.','Lei temporária'],
['2485731',DP,'1.','"Qualquer outro meio"'],
['3072122',DP,'2.','Lei melhor passa por cima da condenação'],
['2599740',DP,'11.','Assumir contravenção dos outros'],
['3323401',DP,'12.','Proibir falar com o advogado (PC-PE Escrivão 2024)'],
['4911083',DP,'12.','Abuso, organização criminosa e drogas (Simulado PC-PE)'],
['4911084',DP,'14.','Maria da Penha x Henry Borel (Simulado PC-PE)'],
['2599732',PP,'8.','Perseguição sem parar'],
['2599734',PP,'3.','Delegado não arquiva'],
['4911085',PP,'11.','Fiança na delegacia (Simulado PC-PE)'],
['4911086',PP,'10.','Prisão temporária (Simulado PC-PE)'],
['4911087',PP,'12.','Juizado Especial Criminal (Simulado PC-PE)'],
['4911092',PT,'10.','Visar com sentido de querer (Simulado PC-PE)'],
['4911097',PT,'8.','O QUE depois de achar (Simulado PC-PE)'],
['2598309',PT,'7.','Porquanto = porque'],
['2582150',PT,'3.','Profundamente ligado'],
['2677926',PT,'3.','Desiderato'],
['2456083',PT,'1.','Texto que informa'],
['2598202',PT,'9.','Milhares é masculino'],
['2598428',RL,'9.','Negar sem trocar o sujeito'],
['2598458',RL,'8.','Lotes por semana'],
['4911106',RL,'2.','Divisão proporcional e porcentagem (Simulado PC-PE)'],
['4911107',RL,'11.','Pelo menos um (Simulado PC-PE)'],
['4911108',RL,'11.','Só imagem, sem digital (Simulado PC-PE)'],
['4911109',RL,'8.','Qual dia fica abaixo de 200 (Simulado PC-PE)'],
['4911110',RL,'4.','O dobro menos 8 (Simulado PC-PE)'],
['2598784',ES,'3.','Gráfico com média e mediana 3'],
['3175949',ES,'8.','Erro padrão de 4% (PC-PE Agente 2024)'],
['4911116',ES,'5.','Média, mediana e amplitude (Simulado PC-PE)'],
['4911117',ES,'7.','Assimetria e curtose (Simulado PC-PE)'],
['4911118',ES,'9.','Exatamente um programa (Simulado PC-PE)'],
['4911119',ES,'9.','Probabilidade condicional na tabela (Simulado PC-PE)'],
['2599491',IN,'5.','DMZ e firewall'],
['2599565',IN,'6.','Histórico de Arquivos'],
['4911100',IN,'1.','Arrastar para o pendrive (Simulado PC-PE)'],
['4911103',IN,'2.','Deep web e dark web (Simulado PC-PE)'],
['4911104',IN,'3.','Operador site: (Simulado PC-PE)'],
['4911105',IN,'6.','Backup incremental (Simulado PC-PE)'],
['2573123',CT,'2.','Situação líquida nula'],
['2599604',CT,'1.','As duas qualidades fundamentais'],
['2599637',CT,'3.','Contas de natureza credora'],
['2599642',CT,'4.','Compra de carro à vista'],
['3175857',CT,'5.','Atos e fatos (PC-PE Agente 2024)'],
['4911112',CT,'5.','Mercadoria vencida (Simulado PC-PE)'],
['4911113',CT,'6.','Custo da mercadoria vendida (Simulado PC-PE)'],
['4911114',CT,'8.','Ativo circulante (Simulado PC-PE)'],
['4911115',CT,'8.','Ativo não circulante (Simulado PC-PE)']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (17/12)',url:''}));
G.push(...GRAN12);
const GRAN13=[['4558969',DP,'7.','A violência veio depois de pegar'],
['2703333',DP,'7.','Prendeu a pessoa para pedir resgate'],
['3180500',DP,'11.','Fugiu da ordem de parada (PC-PE Delegado 2024)'],
['4591813',DP,'3.','Devolveu o quadro, mas tinha ameaçado'],
['3958599',DP,'7.','Cabo de vassoura é arma?'],
['2582248',DP,'7.','Atirou e a munição estava molhada'],
['2604638',DP,'7.','Furtou a loja da mãe de 60 anos'],
['2700781',DP,'7.','Pegou o carro só para dar uma volta'],
['2228102',DP,'8.','Enganou o relógio da luz'],
['3959022',DP,'8.','Fraude na falência tem nome próprio'],
['2582656',CT,'7.','Qual balancete mostra o saldo do período'],
['2599661',CT,'3.','Cada conta na sua gaveta'],
['2677974',CT,'3.','Contas de natureza devedora'],
['3959252',CT,'3.','Plano de contas não é livro'],
['2249357',PT,'8.','Cinco "que", só três são pronomes']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (22/12)',url:''}));
G.push(...GRAN13);
const GRAN14=[['1864498',DP,'7.','O falso sequestro da neta'],
['1864514',DP,'7.','Quando o roubo impróprio fica completo'],
['2070361',DP,'7.','Largou o carro longe, quatro horas depois'],
['2070531',DP,'7.','Cobrou a propina com ameaça'],
['2249563',DP,'7.','Hipnotizou para levar as coisas'],
['2289454',DP,'8.','O policial de férias e a fiança inventada'],
['2289469',DP,'8.','O aparelho esquecido no cinema'],
['2345908',DP,'7.','O dinheiro foi apreendido na porta do presídio'],
['2345965',DP,'7.','O que o Pacote Anticrime mudou no roubo'],
['2573569',DP,'7.','O ônibus vazio e outras quatro frases'],
['2582243',DP,'3.','A vítima correu e foi atropelada'],
['2582550',DP,'7.','Arrombou a casa do pai de 62 anos']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (23/12)',url:''}));
G.push(...GRAN14);
const GRAN15=[['1007002',DP,'8.','Guardou o dinheiro do INSS dos empregados'],
['1866771',DP,'8.','O ladrão escapou da pena. E quem comprou?'],
['1882363',DP,'7.','O roubo já valeu, mesmo com a vítima olhando'],
['2070362',DP,'8.','O aparelhinho que mexe no relógio da luz'],
['2070526',DP,'7.','Quebrou o vidro para levar o próprio carro'],
['4029415',DA,'10.','Risco integral no lugar do administrativo'],
['4558964',DA,'10.','A viatura bateu no carro de Pedro'],
['3910004',DA,'2.','Princípio só vale se estiver escrito?'],
['4029397',DC,'13.','O estado quis furar o teto do salário'],
['4591788',DC,'13.','Cargo em comissão e a previdência errada']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (24/12)',url:''}));
G.push(...GRAN15);
const GRAN16=[['2703406',DC,'14.','A exceção que sumiu da Polícia Civil'],
['3180285',DC,'14.','Três frases sobre as polícias (PC-PE Delegado 2024)'],
['3958590',DC,'14.','A Polícia Federal cuida só da União'],
['2866673',DC,'14.','O que é da Polícia Federal'],
['4558958',DC,'14.','Uma polícia na rua, outra no presídio'],
['4869648',DC,'14.','Cinco frases sobre quem faz o quê'],
['2866514',DC,'14.','Quem é a reserva do Exército'],
['3077944',DC,'14.','O que o militar não pode fazer'],
['3323379',DC,'11.','Quem faz a lei da Polícia Civil (PC-PE Escrivão 2024)'],
['948427',DP,'8.','A falsa namorada e o manobrista (PC-MA 2018)'],
['1189080',DP,'8.','A encomenda que chegou na pessoa errada'],
['905313',DP,'8.','Vendia celular roubado no quintal'],
['905312',DP,'8.','O cheque falso e a identidade falsa'],
['769438',DP,'8.','Precisa querer ficar com o dinheiro do INSS?'],
['905317',DP,'7.','Arma de brinquedo e nome falso'],
['1924900',DP,'7.','Assalto aos passageiros do ônibus (PC-MT 2017)'],
['4384776',PT,'1.','"Reparação" de quê? Olhe o que o texto falou'],
['4655500',PT,'2.','Repetiu "O Brasil". E daí?']
].map(g=>({id:'g'+g[0],q:g[0],disc:g[1],ch:g[2],a:g[3],o:'Questões erradas no Gran (29/12)',url:''}));
G.push(...GRAN16);
const DISCS=[DC,DA,DP,PP,LE,PT,IN,RL,CT,ES];
const MOT=['','Não sabia o conteúdo','Confundi conceitos','Interpretei errado','Desatenção','Chutei'];
let own={},stt={},filtro='prontas',fdisc='';
const sdoc=ST.docStore('progresso/erros',v=>{stt=v||{};render();});
const sown=ST.store('erros',v=>{own=v||{};render();});
window.__errRender=()=>render();
window.__errAdd=o=>sown.add(o);
window.__errApi={list:()=>all(),st:id=>stt[id]||{},set:(id,p)=>set(id,p)};
function chapter(e){
  const C=window.__crono;if(!C||!e.ch)return null;
  for(const wk of C.weeks)for(const it of wk.items)if(it.kind==='cap'&&it.d===e.disc&&String(it.c).startsWith(e.ch+' '))return{w:wk.w,id:it.id,c:it.c,feito:!!C.done[it.id],s:wk.s};
  return null;
}
function all(){
  const o=Object.entries(own).map(([id,v])=>({id:'u'+id,uid:id,q:v.q||'',disc:v.disc,ch:v.ch||'',a:v.a,f:v.f||'',o:v.o||'Registro seu',dt:v.d||'',url:''}));
  const b=window.__bancoErros?window.__bancoErros():[];
  return G.concat(o,b).map(e=>{const s=stt[e.id]||{};const ch=chapter(e);
    return{...e,s,chap:ch,ok:!!s.ok||!!e.bok,pronta:!s.ok&&!e.bok&&(!ch||ch.feito)};});
}
function set(id,patch){const cur=stt[id]||{};sdoc.set({[id]:{...cur,...patch}});}
function row(e){
  const ch=e.chap;
  const onde=ch?(ch.feito?`<span class="er-ok">Capítulo estudado</span> · Semana ${ch.w}, ${esc(ch.c)}`:`Estude antes: <b>semana ${ch.w}</b>, ${esc(ch.c)}`):'Sem capítulo ligado';
  const tent=(e.s.t||[]).map(x=>x==='x'?'✗':'✓').join(' ');
  const mot=`<select data-mot="${e.id}" aria-label="Motivo do erro">${MOT.map(m=>`<option value="${esc(m)}"${(e.s.m||'')===m?' selected':''}>${m||'Por que errou?'}</option>`).join('')}</select>`;
  const cod=e.q?`<button type="button" class="er-cod" data-cod="${esc(e.q)}" title="Copiar código">Q${esc(e.q)}</button>`:'';
  const abrir=e.url?`<a class="glink" href="${e.url}" target="_blank" rel="noopener">Ver no simulado ↗</a>`:'';
  const acts=e.ok?`<button type="button" class="xbtn2" data-undo="${e.id}">Voltar para pendentes</button>`:
    `<button type="button" class="xbtn2" data-acertei="${e.id}">Refiz e acertei</button><button type="button" class="xbtn2" data-errei="${e.id}">Errei de novo</button>`;
  return `<div class="er-row${e.pronta?' er-pronta':''}"><div class="er-top"><span class="er-disc">${esc(e.disc)}</span>${cod}${tent?`<span class="er-t" title="Tentativas">${tent}</span>`:''}</div>
    <p class="er-a">${esc(e.a)}</p><p class="muted xsmall">${onde} · ${esc(e.o)}</p>
    <div class="er-acts">${mot}${abrir}${acts}${e.uid?`<button type="button" class="er-del" data-del="${e.uid}" aria-label="Apagar">Apagar</button>`:''}</div></div>`;
}
/* temas com mais erros: disciplina + capítulo */

function livroDe(disc,ch){const I=(window.__livros&&window.__livros.idx)||[];const b=I.find(x=>x.n===disc);if(!b||!ch)return null;
  const n=parseInt(ch,10);const i=b.caps.findIndex(t=>parseInt(t,10)===n&&/^\d/.test(t));return i<0?null:{id:b.id,c:i,t:b.caps[i]};}
function temas(pend){const m={};pend.forEach(e=>{if(!e.ch)return;const k=e.disc+'|'+e.ch;(m[k]=m[k]||{disc:e.disc,ch:e.ch,id:e.chap&&e.chap.id,es:[]}).es.push(e);});
  /* capítulos com muitos erros nas últimas rodadas também entram, mesmo sem questão no caderno */
  const R=window.__rod;if(R&&window.__crono)window.__crono.weeks.forEach(w=>w.items.forEach(it=>{if(it.kind!=='cap')return;const n=R.erradas(it.id);if(n<2)return;const ch=String(it.c).split(' ')[0],k=it.d+'|'+ch;(m[k]=m[k]||{disc:it.d,ch,id:it.id,es:[]}).rn=n;}));
  const peso=t=>Math.max(t.es.length,t.rn||0);
  return Object.values(m).filter(t=>peso(t)>=2).sort((a,b)=>peso(b)-peso(a)||b.es.length-a.es.length).slice(0,6).map(t=>({...t,lv:livroDe(t.disc,t.ch)}));}
function alerta(n,curta){if(!TEMAS.length)return curta?'':'<p>Nenhum tema com dois erros ou mais por enquanto.</p>';
  const nomeT=t=>esc(t.lv?t.lv.t.replace(/^\d+[ab]?\.\s*/,''):'capítulo '+t.ch);
  return`<div class="er-alerta">${curta?'<b>O que você mais erra</b>':''}${TEMAS.slice(0,n).map((t,i)=>{
    const q=t.es.length,sub=[q?q+(q===1?' erro no caderno':' erros no caderno'):'',t.rn?t.rn+' nas últimas rodadas':''].filter(Boolean).join(' · ');
    const u=t.id&&window.__gqUrl?window.__gqUrl(t.id):'',folha=t.id&&window.__folhas&&window.__folhas[t.id];
    return`<div class="er-tm"><p><b>${i+1}. ${esc(t.disc.replace('Direito Processual Penal','Processo Penal').replace('Direito ',''))}: ${nomeT(t)}</b><small>${sub}</small></p>
      <div class="ps-b">${t.lv?`<button type="button" class="xbtn2" data-livro="${t.lv.id}:${t.lv.c}">Ir para o capítulo ▸</button>`:''}${q?`<button type="button" class="xbtn2" data-material="${i}">Só os meus erros ▸</button>`:''}${folha?`<button type="button" class="xbtn2" data-folha="${t.id}">Folha de revisão</button>`:''}${curta?'':(u?`<a class="ps-go" href="${esc(u)}" target="_blank" rel="noopener">Praticar no Gran ↗</a>`:'')}</div></div>`;}).join('')}</div>`;}
function material(t){
  const pts=t.es.map(e=>{const c=(window.__cards||{})[e.q];return`<div class="lm-pt"><div class="lm-a">${esc(e.a)}${e.q?` <small>Q${esc(e.q)}</small>`:''}</div>${c?`<p class="lm-q">${esc(c[0])}</p><p class="lm-r">${esc(c[1])}</p>`:`<p class="lm-r">Ainda sem explicação pronta: refaça a questão no Gran e leia o trecho marcado abaixo.</p>`}</div>`;}).join('');
  const palavras=[...new Set(t.es.flatMap(e=>(e.a+' '+(((window.__cards||{})[e.q]||[])[0]||'')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{6,}/g)||[]))];
  window.__livroMaterial&&window.__livroMaterial({titulo:'Seus pontos de erro',sub:t.disc+' · '+(t.lv?t.lv.t:'capítulo '+t.ch),pts,palavras,lv:t.lv});
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-material]');if(!b)return;const t=TEMAS[+b.dataset.material];if(t)material(t);});
function render(){
  if(!$('err-list'))return;
  const L=all();
  const pend=L.filter(e=>!e.ok),prontas=L.filter(e=>e.pronta),feitas=L.filter(e=>e.ok);
  window.__errChaps=new Set(pend.map(e=>e.chap&&e.chap.id).filter(Boolean));
  $('err-stats').innerHTML=`<div><b>${prontas.length}</b><span>prontas para refazer</span></div><div><b>${pend.length-prontas.length}</b><span>esperando o capítulo</span></div><div><b>${feitas.length}</b><span>refeitas e acertadas</span></div>`;
  const by={};pend.forEach(e=>{by[e.disc]=(by[e.disc]||0)+1;});
  $('err-top').textContent=pend.length?'Mais erros pendentes: '+Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([d,n])=>d+' ('+n+')').join(', ')+'.':'';
  TEMAS=temas(pend);$('err-alerta').innerHTML=alerta(6);
  let V=filtro==='prontas'?prontas:filtro==='todas'?pend:feitas;
  if(fdisc)V=V.filter(e=>e.disc===fdisc);
  V.sort((a,b)=>(a.chap?a.chap.w:99)-(b.chap?b.chap.w:99));
  $('err-list').innerHTML=V.length?V.map(row).join(''):`<p class="xempty">${filtro==='prontas'?'Nada pronto para refazer agora. Os erros entram aqui quando você marca o capítulo deles como feito no cronograma.':'Nada aqui.'}</p>`;
  document.querySelectorAll('#err-filt [data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filtro?'true':'false'));
  const h=$('h-err');
  if(h){h.hidden=!TEMAS.length;h.innerHTML=alerta(3,true)+'<button type="button" class="er-mais" id="h-err-go">Ver tudo na aba Erros</button>';}
  window.__revRender&&window.__revRender();window.__cadRender&&window.__cadRender();
  const go=$('h-err-go');if(go)go.addEventListener('click',()=>window.__tab&&window.__tab('raiox'));
}
$('err-filt').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filtro=b.dataset.f;render();});
$('err-disc').innerHTML='<option value="">Todas as disciplinas</option>'+DISCS.map(d=>`<option>${d}</option>`).join('');
$('err-disc').addEventListener('change',e=>{fdisc=e.target.value;render();});
$('err-fdisc').innerHTML=DISCS.map(d=>`<option>${d}</option>`).join('');
$('err-list').addEventListener('change',e=>{const s=e.target.closest('[data-mot]');if(s)set(s.dataset.mot,{m:s.value});});
$('err-list').addEventListener('click',e=>{const t=e.target;
  const hoje=window.__crono&&window.__crono.hojeISO?window.__crono.hojeISO():'';
  if(t.dataset.acertei){const id=t.dataset.acertei;const c=stt[id]||{};set(id,{ok:true,t:(c.t||[]).concat('v'),d:hoje});}
  else if(t.dataset.errei){const id=t.dataset.errei;const c=stt[id]||{};set(id,{t:(c.t||[]).concat('x'),d:hoje});}
  else if(t.dataset.undo){set(t.dataset.undo,{ok:false});}
  else if(t.dataset.del){if(confirm('Apagar este erro do caderno?'))sown.del(t.dataset.del);}
  else if(t.dataset.cod){const c=t.dataset.cod;try{navigator.clipboard.writeText(c);t.textContent='Copiado';setTimeout(()=>t.textContent='Q'+c,1200);}catch(_){}}
});
$('f-err').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
  const a=String(f.get('a')||'').trim();if(!a)return;
  sown.add({d:new Date().toISOString().slice(0,10),disc:f.get('disc'),ch:String(f.get('ch')||'').trim().replace(/\.?$/,'.').replace(/^\.$/,''),a,f:String(f.get('f')||'').trim(),q:String(f.get('q')||'').replace(/\D/g,''),o:String(f.get('o')||'').trim()});
  e.target.reset();});
const prev=window.__hoje;window.__hoje=()=>{prev&&prev();render();};
render();
})();
