const C=[['Matemática','MAT','#5b4bf0','Prof. Carlos Lima'],['Física','FIS','#243049','Profa. Marta Reis'],['Língua Portuguesa','POR','#0f9d8a','Profa. Helena Dias'],['História','HIS','#8a6a52','Prof. Rui Alves']];

const D={
  acts:[
    {id:1,t:'Lista de funções do 2º grau',s:'Matemática',cl:['3º A','3º B'],dn:28,due:'28/11',pts:10,ty:'Exercícios',d:'Resolva as questões 1 a 8 e mostre o desenvolvimento.'},
    {id:2,t:'Relatório de laboratório',s:'Física',cl:['3º B'],dn:30,due:'30/11',pts:10,ty:'Relatório',d:'Relatório do experimento de queda livre.'},
    {id:3,t:'Resenha crítica',s:'Língua Portuguesa',cl:['3º B','3º C'],dn:24,due:'24/11',pts:10,ty:'Redação',d:'Resenha de 20 a 30 linhas sobre o livro lido.'},
    {id:4,t:'Questionário: Era Vargas',s:'História',cl:['3º B'],dn:22,due:'22/11',pts:5,ty:'Questionário',d:'Responda as 10 questões de múltipla escolha.'}
  ],
  subs:[
    {id:1,a:3,n:'Ana Souza',c:'3º B',tx:'Na resenha, destaco a construção da narradora…',st:'corrigida',g:9,fb:'Ótima análise! Cuide da conclusão.',h:['Entregue 23/11','Corrigida 24/11']},
    {id:2,a:1,n:'Bruno Lima',c:'3º A',tx:'Q1: x=2 ou x=3. Q2: delta=16…',st:'entregue',h:['Entregue 25/11']},
    {id:3,a:1,n:'Clara Mendes',c:'3º B',tx:'Resolvi por Bhaskara e por soma e produto.',st:'entregue',h:['Entregue 25/11']},
    {id:4,a:2,n:'Davi Rocha',c:'3º B',tx:'Valor de g encontrado: 9,7 m/s².',st:'entregue',h:['Entregue 24/11']}
  ],
  msgs:[['Prof. Carlos','Pessoal, lembrem de enviar dúvidas da lista até quarta.',0],['Clara','Professor, posso usar Bhaskara na questão 4?',0]],
  q:[],
  ins:[['CEMSO','Pro','Ativa',1240,'Prefeitura · Cons. Lafaiete','12/03/2026'],['Colégio Horizonte','Básico','Ativa',620,'Particular · BH','02/06/2026'],['Escola Vale Verde','Trial','Em implantação',210,'Estadual · Ouro Preto','10/11/2026'],['Instituto Aurora','Pro','Suspensa',480,'Particular · SP','20/01/2026']],
  stu:[['Ana Souza','3º B','2024-0421'],['Bruno Lima','3º A','2024-0388'],['Clara Mendes','3º B','2024-0402'],['Davi Rocha','3º B','2024-0417'],['Eva Martins','3º C','2024-0455'],['Felipe Alves','3º C','2024-0460']],
  tea:[['Carlos Lima','Matemática','3º A, 3º B, 3º C'],['Marta Reis','Física','3º B'],['Helena Dias','Língua Portuguesa','3º B, 3º C'],['Rui Alves','História','3º A, 3º B']],
  hist:[['Resenha crítica · Ana Souza','9/10','24/11']],
  me:{nick:'ana.souza',bio:'Estudante | Matemática, ciência e música 🎵',pv:{marca:1,busca:1,dm:1}},
  posts:[
    {id:1,u:'prof.carlos',n:'Prof. Carlos Lima',r:'Professor',sc:'Escola',tg:'Material',tx:'Material de revisão para o simulado de sábado já está na Biblioteca. Bons estudos!',e:'📘',g:'#5b4bf0,#0f9d8a',l:42,cm:[['clara.m','Valeu, professor!']]},
    {id:2,u:'clara.m',n:'Clara Mendes',r:'Estudante',sc:'Minha turma',tg:'Projeto',tx:'Nosso projeto de robótica ficou pronto para a Feira de Ciências! 🤖',e:'🤖',g:'#f59e0b,#ef4444',l:75,cm:[]},
    {id:3,u:'cemso',n:'CEMSO · Coordenação',r:'Instituição',sc:'Escola',tg:'Comunicado',tx:'Feira de Ciências: 12/12 às 9h, no pátio. Inscrições de projetos até sexta.',e:'🔬',g:'#0ea5e9,#6366f1',l:130,cm:[]},
    {id:4,u:'davi.r',n:'Davi Rocha',r:'Estudante',sc:'Grupos',tg:'Grupo',tx:'Revisão ENEM de Natureza na sexta, 14h. Quem vem?',e:'',g:'',l:18,cm:[]}
  ],
  groups:[['Olimpíada de Matemática',18,['geral','exercícios','encontros'],1],['Clube de Robótica',24,['geral','projetos'],0],['Revisão ENEM',41,['geral','natureza','humanas'],1],['Turma 3º B',28,['avisos','conversa'],1]],
  dm:{'clara.m':[['clara.m','Oi! Conseguiu fazer a lista?',0]],'davi.r':[['davi.r','Bora estudar sexta?',0]]},
  entries:[['Ana Souza','3º B','07:12','Portaria 1','Válido'],['Bruno Lima','3º A','07:09','Portaria 1','Válido']],
  audit:[['25/11 07:58','Gestão CEMSO','Login administrativo'],['25/11 08:03','Gestão CEMSO','Consulta de estudante']],
  gd:[['Mariana Souza','Ana Souza','Mãe','Validado'],['Roberto Mendes','Clara Mendes','Pai','Pendente'],['Lúcia Rocha','Davi Rocha','Mãe','Pendente']],
  com:[['Coordenação','Feira de Ciências: 12/12 às 9h no pátio.','25/11'],['Secretaria','Reunião de pais: 03/12 às 19h.','24/11'],['Prof. Carlos','Simulado ENEM sábado, 8h.','23/11']],
  mtg:[],
  notif:[['Atividade corrigida: Resenha crítica','há 1 dia'],['Novo comunicado: Feira de Ciências','há 2 dias'],['Plantão de Matemática aberto','hoje 14h'],['Clara comentou sua publicação','hoje']],
  pf:{a:1,b:1,c:0},
  rep:[['Comentário em publicação de @davi.r','Linguagem ofensiva'],['Foto em #geral','Conteúdo inadequado']],
  mv:{},chk:{},
  bc:[
    {id:'e1',t:'Prova de Física: Cinemática',tp:'Prova',dn:25,due:'25/11',s:'Física'},
    {id:'e2',t:'Plantão de Matemática',tp:'Plantão',dn:26,due:'26/11',s:'Matemática'},
    {id:'e6',t:'Redação: rascunho',tp:'Lembrete',dn:27,due:'27/11'},
    {id:'e3',t:'Simulado ENEM',tp:'Evento',dn:29,due:'29/11'},
    {id:'e4',t:'Reunião de pais',tp:'Evento',dn:33,due:'03/12'},
    {id:'e5',t:'Feira de Ciências',tp:'Evento',dn:42,due:'12/12'}
  ]
};

const R={
  student:{n:'Estudante',u:'Ana Souza',m:[['home','🏠','Início','home.html'],['learn','📚','Aprender','learn.html'],['com','👥','Comunidade','community.html'],['agenda','📅','Agenda','agenda.html'],['perfil','👤','Perfil','perfil.html']]},
  teacher:{n:'Professor',u:'Carlos Lima',m:[['home','🏠','Início','home.html'],['turmas','🏫','Turmas','turmas.html'],['plan','🗓️','Planejamento','plan.html'],['connect','💬','Comunicação','connect.html'],['agenda','📅','Agenda','agenda.html'],['mais','⋯','Mais','mais.html']]},
  inst:{n:'Instituição',u:'Gestão CEMSO',m:[['home','🏠','Início','home.html'],['pessoas','🎓','Pessoas','pessoas.html'],['estr','🏫','Estrutura escolar','estr.html'],['com','📢','Comunicação','com.html'],['rel','📊','Relatórios','rel.html'],['adm','⚙️','Administração','adm.html']]},
  family:{n:'Responsável',u:'Mariana Souza',m:[['home','🏠','Início','home.html'],['est','👨‍👩‍👧','Estudantes','est.html'],['acomp','📈','Acompanhamento','acomp.html'],['agenda','📅','Agenda','agenda.html'],['com','📢','Comunicados','com.html'],['perfil','👤','Perfil','perfil.html']]},
  admin:{n:'JOVEMODERNO',u:'Equipe JOVEMODERNO',m:[['home','🌐','Dashboard','home.html'],['insts','🏢','Instituições','insts.html'],['ops','🛟','Operações','ops.html'],['fin','💳','Financeiro','fin.html'],['cfg','⚙️','Configurações','cfg.html']]}
};