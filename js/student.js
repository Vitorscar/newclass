const learnState = {tab:null, salaTab:'Mural', salaClass:null};
const commState  = {tab:null};
const perfilState= {tab:null};
const salaCache  = { classId:null, stream:null, info:null, students:null, materials:null };

const CLASS_IDS = ['mat-3b','fis-3b','por-3b','his-3b'];

/* ============= HOME (mantém cronograma) ============= */
async function studentHome(){
  const homeData = await API.getStudentHome();
  const pend = mine().filter(a => ['Pendente','Atrasada'].includes(stt(a)));
  const nx   = pend.slice().sort((a,b) => a.dn - b.dn)[0];
  const en   = D.entries.find(e => e[0]==='Ana Souza' && vOk(e));
  const todayDom = 25;
  const fmtDn = dn => dn <= 30 ? `${dn}/11` : `${dn-30}/12`;
  const upcoming = [
    ...D.acts.filter(a => a.dn >= todayDom).map(a => ({dom:a.dn, date:fmtDn(a.dn), title:'Entrega: '+a.t, tone:'warn'})),
    ...D.bc.filter(c => c.dn >= todayDom).map(c => ({dom:c.dn, date:fmtDn(c.dn), title:c.t, tone:'info'}))
  ].sort((a,b)=>a.dom-b.dom).slice(0,4);

  return `<div class="grid g2">
    <div class="grid">
      <div class="hero"><h2 style="margin:0">Olá, Ana! 👋</h2><p style="margin:4px 0 0;opacity:.9">Seu espaço escolar · 3º Ano B · ${homeData.today.label}</p></div>
      <div class="grid g3">
        <div class="tile" style="background:#fde3ef" onclick="go('learn','Atividades')"><span>Atividades</span><b>${String(pend.length).padStart(2,'0')}</b><small>Pendentes</small></div>
        <div class="tile" style="background:#e9e4ff" onclick="go('learn','Minhas salas')"><span>Salas</span><b>${homeData.schedule.length}</b><small>Aulas hoje</small></div>
        <div class="tile" style="background:#dff0ff" onclick="go('com')"><span>Comunidade</span><b>${D.posts.length}</b><small>Publicações</small></div>
      </div>
      ${renderScheduleCard(homeData)}
      <div class="grid g11">
        <div class="card"><h3>Próxima atividade</h3>${nx?`<div class="row click" onclick="go('atvd',${nx.id})"><div class="gr"><b>${nx.t}</b><small>${nx.s} · entrega ${nx.due}</small></div>${chip('wn','Pendente')}</div>`:empty('Tudo em dia! 🎉')}</div>
        <div class="card"><h3>Meu progresso <div class="donut" style="--p:82">82%</div></h3><p class="sub" style="margin:0">Entregas no prazo · média 9,0</p><span class="btn sm gh" style="margin-top:8px" onclick="go('learn','Desempenho')">Ver desempenho</span></div>
      </div>
      <div class="card"><h3>Continue de onde parou</h3><div class="chk"><span class="btn sm gh" onclick="go('sala',0)">📚 Matemática</span><span class="btn sm gh" onclick="go('atvd',1)">📝 Lista de funções</span><span class="btn sm gh" onclick="go('learn','Materiais')">🗂️ Materiais</span></div></div>
    </div>
    <div class="grid">
      <div class="card"><h3>NEWCLASS ID ${chip('ok','Ativo')}</h3><div style="display:flex;gap:12px;align-items:center">${miniQ()}<div><b>Ana Souza</b><div class="sub">3º Ano B • CEMSO</div><div class="sub">Identificação escolar</div></div></div>${en?`<p class="sub" style="margin:8px 0 0">✓ Entrada registrada hoje às ${en[2]}</p>`:''}<p class="sub" style="font-size:11px;margin:6px 0">QR ilustrativo</p><span class="btn gh sm" onclick="idModal()">Ver identificação completa</span></div>
      <div class="card"><h3>Próximos compromissos</h3>${upcoming.length?upcoming.map(u=>`<div class="row"><b style="width:64px;font-size:12px">${u.date}</b><div class="gr">${u.title}</div>${chip(u.tone==='warn'?'wn':'pr',u.tone==='warn'?'Entrega':'Evento')}</div>`).join(''):empty('Sem compromissos próximos.')}</div>
      <div class="card"><h3>Avisos importantes</h3>${D.com.slice(0,2).map(c=>`<div class="row"><div class="gr"><b>${c[0]}</b><small>${c[1]}</small></div></div>`).join('')}</div>
    </div>
  </div>`;
}

function renderScheduleCard({today, schedule}){
  if(!schedule.length) return `<div class="card"><h3>Hoje na escola <span class="chip c-pr">${today.label}</span></h3><div class="tl-empty">Sem aulas hoje 🎉</div></div>`;
  return `<div class="card"><h3>Hoje na escola <span class="chip c-pr">${today.label}</span></h3><div class="timeline">
    ${schedule.map(s => `
      <div class="tl-item is-${s.status||'next'}">
        <div class="tl-time">${s.start}<small>${s.end}</small></div>
        <div class="tl-body">
          <div class="tl-head"><b>${s.subject}${s.badge||''}</b><small>${s.teacher} · ${s.room}</small></div>
          ${(s.notices||[]).map(n=>`<div class="tl-notice type-${n.type}"><span class="ni">${(NOTICE_TYPES[n.type]||{icon:'📌'}).icon}</span><div><b>${n.title}</b>${n.desc?`<small>${n.desc}</small>`:''}</div></div>`).join('')}
        </div>
      </div>`).join('')}
  </div></div>`;
}

/* ============= LEARN (agregação) ============= */
async function studentLearn(){
  if(!learnState.tab) learnState.tab = getTab('Minhas salas');
  const T = ['Minhas salas','Materiais','Atividades','Desempenho'];
  const tab = learnState.tab;
  let body = '';
  if(tab==='Minhas salas')      body = await learnSalas();
  else if(tab==='Materiais')    body = await learnMaterials();
  else if(tab==='Atividades')   body = studentAtv();
  else                          body = studentProg();
  return `<div class="tabs">${T.map(t=>`<span class="${tab===t?'on':''}" onclick="setLearnTab('${t}')">${t}</span>`).join('')}</div>` + body;
}
function setLearnTab(t){ learnState.tab = t; redrawPage(); }

async function learnSalas(){
  const classes = await API.getClasses();
  return `<div class="grid g3">
    ${classes.map((c,i)=>`
      <div class="class-card" style="--c:${c.color}" onclick="go('sala',${i})">
        <div class="class-card-head"><b>${c.subject}</b><small>${c.code} · ${c.class}</small></div>
        <div class="class-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:12px;color:var(--mu)">${c.teacher}</span>
            <span class="av" style="width:28px;height:28px;font-size:12px;background:${c.color}22;color:${c.color}">${c.teacher[5]||'P'}</span>
          </div>
          <small style="display:block;color:var(--mu);margin-top:6px;font-size:12px">${c.description}</small>
        </div>
      </div>`).join('')}
  </div>`;
}

async function learnMaterials(){
  const all = await API.getAllMaterials();
  cacheMaterials(all);
  const classes = await API.getClasses();
  const byId = Object.fromEntries(classes.map(c => [c.id, c]));
  const f = S.materialFilter || 'all';
  const filtered = all.filter(m => f === 'all' || m.type === f);
  return `<div class="card">
    <h3>Materiais das suas salas <span class="chip c-pr">${filtered.length}</span></h3>
    <div class="chk" style="margin-bottom:14px">
      ${[['all','Todos'],['video','📹 Vídeos'],['pdf','📄 PDFs'],['slide','📊 Slides'],['link','🔗 Links']]
        .map(([k,l])=>`<span class="btn sm ${f===k?'':'gh'}" onclick="setMatFilter('${k}')">${l}</span>`).join('')}
    </div>
    ${filtered.length
      ? `<div class="grid g3">${filtered.map(m=>`
          <div onclick="openMaterial('${m.id}')" class="card" style="cursor:pointer;padding:12px">
            ${materialThumbHtml(m)}
            <div style="margin-top:10px">
              <span class="chip" style="background:${byId[m.classId].color}22;color:${byId[m.classId].color};font-size:10px">${byId[m.classId].subject}</span>
              <b style="display:block;margin-top:6px;font-size:14px">${m.title}</b>
              <small style="color:var(--mu);font-size:12px">${m.teacher} · ${m.topic}</small>
            </div>
          </div>`).join('')}</div>`
      : empty('Nenhum material com esse filtro.')}
  </div>`;
}
function setMatFilter(f){ S.materialFilter = f; redrawPage(); }

/* ============= SALA — estilo Google Classroom ============= */
async function studentSala(){
  const i = +(qs('i')||0);
  const classId = CLASS_IDS[i] || CLASS_IDS[0];
  if(salaCache.classId !== classId){
    salaCache.classId = classId;
    salaCache.stream = salaCache.info = salaCache.students = salaCache.materials = null;
    learnState.salaTab = 'Mural';
  }
  if(!salaCache.info){
    const [info, students, stream, materials] = await Promise.all([
      API.getClassInfo(classId),
      API.getClassStudents(classId),
      API.getClassStream(classId),
      API.getClassMaterials(classId)
    ]);
    salaCache.info = info;
    salaCache.students = students;
    salaCache.stream = stream;
    salaCache.materials = materials;
    cacheMaterials(materials);
  }
  return renderSalaPage();
}
function setSalaTab(t){ learnState.salaTab = t; redrawPage(); }

function renderSalaPage(){
  const info = salaCache.info;
  const tab = learnState.salaTab || 'Mural';
  const T = ['Mural','Atividades','Materiais','Pessoas','Notas'];
  let body = '';
  if(tab==='Mural')       body = salaMural();
  else if(tab==='Atividades') body = salaAtividades();
  else if(tab==='Materiais')  body = salaMateriais();
  else if(tab==='Pessoas')    body = salaPessoas();
  else                        body = salaNotas();
  return `<span class="btn sm gh" onclick="go('learn','Minhas salas')">← Salas</span>
    <div class="class-banner" style="--c:${info.color};margin-top:10px">
      <div>
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
          <h2 style="margin:0;font-size:22px">${info.subject}</h2>
          <span class="chip" style="background:rgba(255,255,255,.25);color:#fff">${info.code}</span>
        </div>
        <p style="margin:0;opacity:.92;font-size:13px">${info.teacher} · ${info.room} · ${info.class}</p>
        <p style="margin:4px 0 0;opacity:.85;font-size:12px">${info.description}</p>
      </div>
      <div class="av" style="width:56px;height:56px;font-size:22px;background:rgba(255,255,255,.2);color:#fff">${info.teacher[5]||'P'}</div>
    </div>
    <div class="tabs" style="margin-top:14px">${T.map(t=>`<span class="${tab===t?'on':''}" onclick="setSalaTab('${t}')">${t}</span>`).join('')}</div>
    ${body}`;
}

function salaMural(){
  const stream = salaCache.stream || [];
  return `<div class="card" style="background:var(--bg);border:0;padding:8px">
    <div class="card"><div class="ph" style="margin:0"><input class="fi" placeholder="Compartilhe algo com a turma…" disabled><span class="btn sm gh" onclick="toast('Avisos só pelo professor')">Comentar</span></div></div>
  </div>
  ${stream.length ? stream.map(p => p.kind==='material' ? materialStreamPost(p.data) : announcementStreamPost(p.data)).join('') : empty('Nenhuma publicação ainda.')}`;
}

function salaAtividades(){
  const materials = salaCache.materials || [];
  const info = salaCache.info;
  const acts = mine().filter(a => a.s === info.subject);
  const byTopic = {};
  materials.forEach(m => { (byTopic[m.topic] = byTopic[m.topic] || {mats:[],acts:[]}).mats.push(m); });
  acts.forEach(a => { (byTopic['Atividades'] = byTopic['Atividades'] || {mats:[],acts:[]}).acts.push(a); });
  const topics = Object.keys(byTopic).sort();
  return topics.length ? `<div class="grid">${topics.map(t => `
    <div class="card">
      <h3>📂 ${t}</h3>
      ${byTopic[t].mats.map(m => `
        <div class="classwork-item" onclick="openMaterial('${m.id}')">
          <span class="ci-icon" style="background:${MATERIAL_META[m.type].bg}">${MATERIAL_META[m.type].icon}</span>
          <div class="ci-body"><b>${m.title}</b><small>${MATERIAL_META[m.type].label} · ${m.teacher}</small></div>
          <span class="btn sm gh">Abrir</span>
        </div>`).join('')}
      ${byTopic[t].acts.map(a => { const s = stt(a); return `
        <div class="classwork-item" onclick="go('atvd',${a.id})">
          <span class="ci-icon" style="background:#eeecff">📝</span>
          <div class="ci-body"><b>${a.t}</b><small>Atividade · entrega ${a.due} · ${a.pts} pts</small></div>
          ${chip(CC[s],s)}
        </div>`; }).join('')}
    </div>`).join('')}</div>` : empty('Nada publicado nesta sala ainda.');
}

function salaMateriais(){
  const materials = salaCache.materials || [];
  const f = S.materialFilter || 'all';
  const filtered = materials.filter(m => f==='all' || m.type===f);
  return `<div class="chk" style="margin-bottom:14px">
    ${[['all','Todos'],['video','📹 Vídeos'],['pdf','📄 PDFs'],['slide','📊 Slides'],['link','🔗 Links']]
      .map(([k,l])=>`<span class="btn sm ${f===k?'':'gh'}" onclick="setMatFilter('${k}')">${l}</span>`).join('')}
  </div>
  ${filtered.length ? `<div class="grid g3">${filtered.map(m=>`
    <div class="card" style="cursor:pointer;padding:12px" onclick="openMaterial('${m.id}')">
      ${materialThumbHtml(m)}
      <div style="margin-top:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span class="chip" style="background:${MATERIAL_META[m.type].color}22;color:${MATERIAL_META[m.type].color}">${MATERIAL_META[m.type].label}</span>
          ${m.pinned?'<span class="chip c-wn">📌</span>':''}
        </div>
        <b style="display:block;font-size:14px">${m.title}</b>
        <small style="color:var(--mu);font-size:12px">${m.topic} · ${m.teacher}</small>
      </div>
    </div>`).join('')}</div>` : empty('Sem materiais deste tipo.')}`;
}

function salaPessoas(){
  const info = salaCache.info;
  const students = salaCache.students || [];
  return `<div class="grid g11">
    <div class="card">
      <h3>Professor(a)</h3>
      <div class="row"><div class="av" style="background:${info.color}22;color:${info.color}">${info.teacher[5]||'P'}</div><div class="gr"><b>${info.teacher}</b><small>Professor(a) de ${info.subject}</small></div></div>
    </div>
    <div class="card">
      <h3>Estudantes <span class="chip c-mu">${students.length}</span></h3>
      ${students.map(s=>`<div class="row"><div class="av">${s.name[0]}</div><div class="gr"><b>${s.name}</b><small>${s.class}</small></div></div>`).join('')}
    </div>
  </div>`;
}

function salaNotas(){
  const info = salaCache.info;
  const graded = D.subs.filter(s => s.n === 'Ana Souza' && s.st === 'corrigida' && (D.acts.find(a=>a.id===s.a)||{}).s === info.subject);
  return `<div class="card">
    <h3>Notas · ${info.subject}</h3>
    ${graded.length ? tbl(['Atividade','Nota','Feedback'], graded.map(s => [
      D.acts.find(a=>a.id===s.a).t, chip('ok', s.g+'/10'), s.fb
    ])) : empty('Sem notas lançadas.')}
  </div>`;
}

/* ============= ATIVIDADES (agregado) ============= */
function studentAtv(){
  const T = ['Todas','Pendente','Entregue','Corrigida','Atrasada'];
  const f = S.f1 || 'Todas';
  const l = mine().filter(a => f === 'Todas' || stt(a) === f);
  return `<div class="chk" style="margin-bottom:12px">${T.map(t=>`<span class="btn sm ${f===t?'':'gh'}" onclick="setF1('${t}')">${t}</span>`).join('')}</div>
  <div class="card">${l.length ? l.map(actRow).join('') : empty('Nenhuma atividade nesta situação.')}</div>`;
}
function setF1(f){ S.f1 = f; redrawPage(); }

function studentProg(){
  const p = [6.5,7,7.5,7,8.2,8.8,9];
  const chart = `<svg viewBox="0 0 300 110" style="width:100%"><polyline fill="none" stroke="#5b4bf0" stroke-width="3" points="${p.map((v,i)=>`${15+i*45},${100-v*9}`).join(' ')}"/>${p.map((v,i)=>`<circle cx="${15+i*45}" cy="${100-v*9}" r="4" fill="#5b4bf0"/>`).join('')}</svg>`;
  return `<div class="grid g2">
    <div class="card"><h3>Evolução das notas</h3>${chart}<p class="sub">Média atual 9,0 · alta de 2,5 pts em 7 semanas</p></div>
    <div class="card"><h3>Metas de estudo</h3>${['Revisar 3 listas','Ler 1 livro','2 plantões'].map((m,i)=>`<div class="row"><div class="gr">${m}<div class="bar" style="margin-top:6px"><i style="width:${[66,40,100][i]}%"></i></div></div></div>`).join('')}</div>
  </div>
  <div class="card" style="margin-top:14px"><h3>Por disciplina</h3>${['Matemática','Física','Português'].map((t,i)=>`<div class="row"><div class="gr">${t}</div><div style="width:50%"><div class="bar"><i style="width:${[88,76,90][i]}%"></i></div></div><b>${[8.8,7.6,9][i]}</b></div>`).join('')}</div>`;
}

/* ============= COMUNIDADE / PERFIL / ATVD (mantidos) ============= */
function studentCommunity(){
  if(!commState.tab) commState.tab = getTab('Feed');
  const T = ['Feed','Minha turma','Grupos','Dúvidas','Mensagens'];
  const tab = commState.tab;
  const body = tab==='Feed' ? feedView()
    : tab==='Minha turma' ? turmaView()
    : tab==='Grupos' ? gruposView()
    : tab==='Dúvidas' ? connectView()
    : msgsView();
  return `<div class="tabs">${T.map(t=>`<span class="${tab===t?'on':''}" onclick="setCommTab('${t}')">${t}</span>`).join('')}</div>` + body;
}
function setCommTab(t){ commState.tab = t; redrawPage(); }
function turmaView(){
  const l = D.posts.filter(p => p.sc === 'Minha turma');
  return `<div class="grid g2">
    <div>${l.map(postH).join('') || empty('Sem publicações da turma.')}</div>
    <div class="card"><h3>Discussões do 3º B</h3>${['Dúvida sobre a prova de Física','Material extra de Matemática','Organização da Feira de Ciências'].map((t,i)=>`<div class="row"><div class="gr"><b>${t}</b><small>${i+2} respostas</small></div></div>`).join('')}</div>
  </div>`;
}
function studentPerfil(){
  if(!perfilState.tab) perfilState.tab = getTab('Perfil');
  const T = ['Perfil','Notificações','Preferências'];
  const tab = perfilState.tab;
  const body = tab==='Perfil' ? perfilView() : tab==='Notificações' ? notifs() : pref();
  return `<div class="tabs">${T.map(t=>`<span class="${tab===t?'on':''}" onclick="setPerfilTab('${t}')">${t}</span>`).join('')}</div>` + body;
}
function setPerfilTab(t){ perfilState.tab = t; redrawPage(); }

function studentAtvd(){
  const id = +(qs('id')||1), a = D.acts.find(x => x.id === id), s = sub(a), st = stt(a);
  if(!a) return empty('Atividade não encontrada.');
  return `<span class="btn sm gh" onclick="go('learn','Atividades')">← Atividades</span>
    <div class="grid g2" style="margin-top:10px">
      <div class="card"><h3>${a.t} ${chip(CC[st],st)}</h3><p class="sub">${a.s} · ${a.ty} · entrega ${a.due} · ${a.pts} pontos</p><p>${a.d}</p>
        <div class="row"><div>📎</div><div class="gr">enunciado_${a.id}.pdf<small>Anexo do professor</small></div><span class="btn sm gh" onclick="toast('Download simulado')">Baixar</span></div>
        ${s ? `<h3 style="margin-top:16px">Sua entrega</h3><div class="card" style="background:var(--bg)">${s.tx}</div>${s.st==='corrigida'?`<div class="card" style="margin-top:12px;border-color:#9fe0bd"><h3>Feedback ${chip('ok',s.g+'/'+a.pts)}</h3>${s.fb}</div>`:'<p class="sub">Aguardando correção.</p>'}`
        : `<label class="l">Sua resposta</label><textarea class="fi" id="rs" rows="5">${S.drafts[a.id]||''}</textarea><div style="margin:10px 0"><span class="btn gh sm" onclick="S.drafts[${a.id}]=$('#rs').value;S.att=!S.att;savePersist();redrawPage()">${S.att?'✓ resposta.pdf anexado':'📎 Anexar arquivo'}</span></div><span class="btn" onclick="askDeliver(${a.id})">Enviar atividade</span>`}
      </div>
      <div class="card"><h3>Histórico de submissões</h3>${s ? s.h.map(h=>`<div class="row"><div class="gr">${h}</div></div>`).join('') : empty('Nenhuma submissão.')}</div>
    </div>`;
}

function studentId(){ return idv(); }