const API_CONFIG = { baseUrl:'/api', latency:150 };
const API = (() => {
  const LS_KEY = 'nc_api_v2';
  const wait = (ms=API_CONFIG.latency) => new Promise(r => setTimeout(r, ms));

  function seed(){
    const teacherOf = {'Matemática':'Prof. Carlos Lima','Física':'Profa. Marta Reis','Língua Portuguesa':'Profa. Helena Dias','História':'Prof. Rui Alves'};
    const day = (dow, subs) => subs.map((s,i)=>({
      id:`s${dow}_${i+1}`, dow,
      start:['07:30','08:20','09:10','10:20'][i],
      end:  ['08:20','09:10','10:00','11:10'][i],
      subject:s, teacher:teacherOf[s], room:'Sala 3B'
    }));
    return {
      schedule:[
        ...day(1,['Matemática','Física','Língua Portuguesa','História']),
        ...day(2,['História','Matemática','Física','Língua Portuguesa']),
        ...day(3,['Matemática','Física','Língua Portuguesa','História']),
        ...day(4,['Língua Portuguesa','História','Matemática','Física']),
        ...day(5,['Física','Língua Portuguesa','História','Matemática'])
      ],
      notices:[
        {id:'n1',date:'2026-11-25',scheduleId:'s3_1',type:'avaliacao',title:'Atividade avaliativa',
         desc:'Prova sobre funções do 2º grau (cap. 4)',teacher:'Prof. Carlos Lima',createdAt:Date.now()},
        {id:'n2',date:'2026-11-25',scheduleId:'s3_4',type:'material',title:'Trazer caderno',
         desc:'Não esqueça o caderno de anotações',teacher:'Prof. Rui Alves',createdAt:Date.now()},
        {id:'n3',date:'2026-11-26',scheduleId:'s4_4',type:'trabalho',title:'Relatório em grupo',
         desc:'Entregar relatório do laboratório de queda livre',teacher:'Profa. Marta Reis',createdAt:Date.now()},
        {id:'n4',date:'2026-11-27',scheduleId:'s5_1',type:'avaliacao',title:'Questionário rápido',
         desc:'10 questões de múltipla escolha',teacher:'Profa. Marta Reis',createdAt:Date.now()}
      ],
      classes:[
        {id:'mat-3b',subject:'Matemática',code:'MAT-3B',color:'#5b4bf0',teacher:'Prof. Carlos Lima',room:'Sala 3B',class:'3º B',description:'Funções, geometria e trigonometria'},
        {id:'fis-3b',subject:'Física',code:'FIS-3B',color:'#243049',teacher:'Profa. Marta Reis',room:'Sala 3B',class:'3º B',description:'Mecânica, cinemática e dinâmica'},
        {id:'por-3b',subject:'Língua Portuguesa',code:'POR-3B',color:'#0f9d8a',teacher:'Profa. Helena Dias',room:'Sala 3B',class:'3º B',description:'Literatura, gramática e redação'},
        {id:'his-3b',subject:'História',code:'HIS-3B',color:'#8a6a52',teacher:'Prof. Rui Alves',room:'Sala 3B',class:'3º B',description:'Brasil República e Era Vargas'}
      ],
      materials:[
        {id:'m1',classId:'mat-3b',type:'video',title:'Funções do 2º grau — aula completa',
         description:'Explicação detalhada de funções quadráticas: forma canônica, raízes, vértice e gráfico.',
         url:'https://www.youtube.com/watch?v=WUvTyaaNkzM',topic:'Funções',teacher:'Prof. Carlos Lima',
         duration:'42:18',createdAt:Date.now()-86400000*2,pinned:true,views:45,
         comments:[{author:'Clara Mendes',text:'Muito boa a explicação!',date:'24/11'}]},
        {id:'m2',classId:'mat-3b',type:'pdf',title:'Apostila — Funções Quadráticas',
         description:'Material completo com teoria e exercícios resolvidos.',
         url:'#',topic:'Funções',teacher:'Prof. Carlos Lima',pages:24,
         createdAt:Date.now()-86400000*5,pinned:false,views:38,comments:[]},
        {id:'m3',classId:'mat-3b',type:'link',title:'Khan Academy — Funções',
         description:'Exercícios interativos sobre funções do 2º grau.',
         url:'https://pt.khanacademy.org',topic:'Funções',teacher:'Prof. Carlos Lima',
         createdAt:Date.now()-86400000*7,pinned:false,views:22,comments:[]},
        {id:'m4',classId:'mat-3b',type:'slide',title:'Revisão para a prova',
         description:'Slides com os principais pontos do bimestre.',
         url:'#',topic:'Geral',teacher:'Prof. Carlos Lima',slides:18,
         createdAt:Date.now()-86400000*1,pinned:false,views:31,comments:[]},
        {id:'m5',classId:'fis-3b',type:'video',title:'Cinemática — conceitos básicos',
         description:'Introdução aos movimentos, velocidade e aceleração.',
         url:'https://www.youtube.com/watch?v=aircAruvnKk',topic:'Cinemática',teacher:'Profa. Marta Reis',
         duration:'28:45',createdAt:Date.now()-86400000*3,pinned:false,views:29,comments:[]},
        {id:'m6',classId:'fis-3b',type:'pdf',title:'Lista — Queda livre',
         description:'15 exercícios com gabarito comentado.',
         url:'#',topic:'Cinemática',teacher:'Profa. Marta Reis',pages:8,
         createdAt:Date.now()-86400000*4,pinned:false,views:41,comments:[]},
        {id:'m7',classId:'por-3b',type:'slide',title:'Figuras de linguagem',
         description:'Apresentação sobre metáfora, metonímia, ironia e mais.',
         url:'#',topic:'Literatura',teacher:'Profa. Helena Dias',slides:22,
         createdAt:Date.now()-86400000*2,pinned:false,views:19,comments:[]},
        {id:'m8',classId:'por-3b',type:'pdf',title:'Dom Casmurro — análise',
         description:'Resumo e análise literária da obra.',
         url:'#',topic:'Literatura',teacher:'Profa. Helena Dias',pages:15,
         createdAt:Date.now()-86400000*6,pinned:false,views:27,comments:[]},
        {id:'m9',classId:'his-3b',type:'pdf',title:'Era Vargas — resumo',
         description:'Síntese do período 1930–1945.',
         url:'#',topic:'Brasil República',teacher:'Prof. Rui Alves',pages:10,
         createdAt:Date.now()-86400000*3,pinned:false,views:33,comments:[]},
        {id:'m10',classId:'his-3b',type:'link',title:'Brasil Escola — Era Vargas',
         description:'Artigo complementar com cronologia e contexto.',
         url:'https://brasilescola.uol.com.br',topic:'Brasil República',teacher:'Prof. Rui Alves',
         createdAt:Date.now()-86400000*8,pinned:false,views:15,comments:[]}
      ],
      announcements:[
        {id:'an1',classId:'mat-3b',teacher:'Prof. Carlos Lima',text:'Simulado sábado 8h. Levem documento e calculadora.',createdAt:Date.now()-3600000*3,comments:[]},
        {id:'an2',classId:'fis-3b',teacher:'Profa. Marta Reis',text:'Laboratório na quinta — tragam o jaleco.',createdAt:Date.now()-3600000*20,comments:[]},
        {id:'an3',classId:'por-3b',teacher:'Profa. Helena Dias',text:'Leitura do cap. 5 para próxima semana.',createdAt:Date.now()-86400000*1,comments:[]}
      ],
      seq:100
    };
  }
  function db(){ try{ const raw=localStorage.getItem(LS_KEY); if(raw) return JSON.parse(raw);}catch(e){} return seed(); }
  function save(d){ localStorage.setItem(LS_KEY, JSON.stringify(d)); }

  return {
    async getSchedule(){ await wait(); return db().schedule; },
    async getScheduleForDate(iso){ await wait(); const dow=isoToDow(iso); return db().schedule.filter(s=>s.dow===dow).sort((a,b)=>a.start.localeCompare(b.start)); },
    async getClassNoticesForDate(iso){ await wait(); return db().notices.filter(n=>n.date===iso); },
    async getAllClassNotices(){ await wait(); return db().notices.slice().sort((a,b)=>b.createdAt-a.createdAt); },
    async createClassNotice(p){ await wait(); const d=db();
      const n={id:'n'+(++d.seq),date:p.date,scheduleId:p.scheduleId,type:p.type||'lembrete',title:p.title,desc:p.desc||'',teacher:p.teacher||'Prof. Carlos Lima',createdAt:Date.now()};
      d.notices.push(n); save(d); return n; },
    async deleteClassNotice(id){ await wait(); const d=db(); d.notices=d.notices.filter(n=>n.id!==id); save(d); return {ok:true}; },

    async getStudentHome(){ await wait(); const d=db(); const dow=NC_TODAY.dow, iso=NC_TODAY.iso;
      const slots=d.schedule.filter(s=>s.dow===dow).sort((a,b)=>a.start.localeCompare(b.start));
      const notices=d.notices.filter(n=>n.date===iso);
      let markedNext=false;
      const schedule=slots.map(s=>{
        const st=classStatus(s); let badge='';
        if(st==='now') badge='<span class="tl-badge now">Agora</span>';
        else if(st==='next'&&!markedNext){badge='<span class="tl-badge next">Próxima</span>';markedNext=true;}
        return {...s,status:st,badge,notices:notices.filter(n=>n.scheduleId===s.id)};
      });
      return { today:NC_TODAY, schedule, notices };
    },

    /* ====== CLASSES ====== */
    async getClasses(){ await wait(); return db().classes; },
    async getClassInfo(id){ await wait(); return db().classes.find(c=>c.id===id)||null; },
    async getClassStudents(classId){ await wait();
      return ['Ana Souza','Bruno Lima','Clara Mendes','Davi Rocha','Eva Martins','Felipe Alves'].map((n,i)=>({name:n,class:'3º B'}));
    },

    /* ====== MATERIALS ====== */
    async getClassMaterials(classId){ await wait();
      return db().materials.filter(m=>m.classId===classId)
        .sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0) || b.createdAt-a.createdAt);
    },
    async getAllMaterials(){ await wait(); return db().materials.slice().sort((a,b)=>b.createdAt-a.createdAt); },
    async createMaterial(p){ await wait(); const d=db();
      const m={id:'m'+(++d.seq),classId:p.classId,type:p.type,title:p.title,description:p.description||'',url:p.url||'#',topic:p.topic||'Geral',teacher:p.teacher||'Prof. Carlos Lima',duration:p.duration,pages:p.pages,slides:p.slides,pinned:!!p.pinned,views:0,comments:[],createdAt:Date.now()};
      d.materials.push(m); save(d); return m;
    },
    async deleteMaterial(id){ await wait(); const d=db(); d.materials=d.materials.filter(m=>m.id!==id); save(d); return {ok:true}; },
    async addMaterialComment(id, author, text){ await wait(); const d=db();
      const m=d.materials.find(x=>x.id===id); if(!m) throw new Error('material não encontrado');
      m.comments=m.comments||[]; m.comments.push({author,text,date:'hoje'}); save(d); return m;
    },

    /* ====== ANNOUNCEMENTS ====== */
    async getClassAnnouncements(classId){ await wait();
      return db().announcements.filter(a=>a.classId===classId).sort((a,b)=>b.createdAt-a.createdAt);
    },
    async createAnnouncement(p){ await wait(); const d=db();
      const a={id:'an'+(++d.seq),classId:p.classId,teacher:p.teacher||'Prof. Carlos Lima',text:p.text,createdAt:Date.now(),comments:[]};
      d.announcements.push(a); save(d); return a;
    },

    /* ====== STREAM ====== */
    async getClassStream(classId){ await wait(); const d=db();
      const mats=d.materials.filter(m=>m.classId===classId).map(m=>({kind:'material',data:m,ts:m.createdAt}));
      const anns=d.announcements.filter(a=>a.classId===classId).map(a=>({kind:'announcement',data:a,ts:a.createdAt}));
      return [...mats,...anns].sort((a,b)=>b.ts-a.ts);
    },

    async reset(){ localStorage.removeItem(LS_KEY); await wait(50); return {ok:true}; }
  };
})();