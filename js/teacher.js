const planState={tab:null},connectState={tab:null},maisState={tab:null};

function teacherHome(){
  const p=D.subs.filter(s=>s.st=='entregue').length;
  return `<div class="grid g4">${stat('🏫','#eeecff',3,'Turmas')}${stat('🎓','#dff3ff',84,'Estudantes')}${stat('📥','#fdecc8',p,'Para corrigir')}${stat('❓','#d9f5e6',D.q.filter(q=>!q.r).length,'Dúvidas na fila')}</div>
  <div class="card" style="margin-top:14px"><h3>Ações rápidas</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="btn" onclick="go('plan','Criar atividade')">Criar atividade</span><span class="btn gh" onclick="go('plan','Correções')">Corrigir entregas</span><span class="btn gh" onclick="go('plan','Avisos de aula')">📝 Aviso de aula</span></div></div>
  <div class="card" style="margin-top:14px"><h3>Entregas recentes</h3>${D.subs.slice().reverse().map(s=>`<div class="row click" onclick="S.sel=${s.id};savePersist();go('plan','Correções')"><div class="av">${s.n[0]}</div><div class="gr">${s.n}<small>${D.acts.find(a=>a.id==s.a).t} · ${s.c}</small></div>${chip(s.st=='corrigida'?'ok':'wn',s.st)}</div>`).join('')}</div>`;
}

/* ✅ teacherPlan agora é ASYNC e usa AWAIT no teacherAvisos */
async function teacherPlan(){
  if(!planState.tab) planState.tab = getTab('Criar atividade');
  const T = ['Criar atividade','Correções','Materiais','Avisos de aula'];
  const tab = planState.tab;
  let body = '';
  if(tab==='Criar atividade')      body = planCriar();
  else if(tab==='Correções')       body = planCorr();
  else if(tab==='Materiais')       body = lib();
  else                             body = await teacherAvisos();
  return `<div class="tabs">${T.map(t=>`<span class="${tab===t?'on':''}" onclick="setPlanTab('${t}')">${t}</span>`).join('')}</div>` + body;
}
function setPlanTab(t){planState.tab=t;redrawPage()}

function planCriar(){
  return `<div class="grid g2"><div class="card"><h3>Nova atividade</h3>
    <label class="l">Título</label><input class="fi" id="t"><label class="l">Descrição</label><textarea class="fi" id="ds" rows="3"></textarea>
    <div class="grid g11"><div><label class="l">Tipo</label><select class="fi" id="ty"><option>Exercícios</option><option>Redação</option><option>Prova</option><option>Projeto</option></select></div><div><label class="l">Pontuação</label><input class="fi" id="pt" type="number" value="10"></div><div><label class="l">Publicação</label><input class="fi" id="pb" type="date" value="2026-11-25"></div><div><label class="l">Prazo</label><input class="fi" id="du" type="date"></div></div>
    <label class="l">Turmas</label><div class="chk">${['3º A','3º B','3º C'].map((t,i)=>`<label><input type="checkbox" name="tm" value="${t}" ${i<2?'checked':''}>${t}</label>`).join('')}</div><br>
    <span class="btn gh" onclick="planPrev()">Pré-visualizar</span> <span class="btn" onclick="planPub()">Publicar</span></div>
    <div class="card"><h3>Publicadas</h3>${D.acts.map(a=>`<div class="row"><div class="gr">${a.t}<small>${a.cl.join(', ')} · ${a.due}</small></div></div>`).join('')}</div></div>`;
}
function planForm(){return{tm:[...document.querySelectorAll('[name=tm]:checked')].map(x=>x.value),t:$('#t').value.trim(),du:$('#du').value,d:$('#ds').value,pts:+$('#pt').value||10,ty:$('#ty').value}}
function planPrev(){const f=planForm();modal(`<h3>Pré-visualização do aluno</h3><div class="card"><b>${f.t||'(sem título)'}</b><p class="sub">${f.ty} · ${f.pts} pts · turmas: ${f.tm.join(', ')||'—'}</p><p>${f.d||'Sem instruções.'}</p></div><br><span class="btn" onclick="cm()">Fechar</span>`)}
function planPub(){const f=planForm();if(!f.t||!f.du||!f.tm.length)return toast('Preencha título, prazo e ao menos uma turma');const [y,m,d]=f.du.split('-').map(Number);D.acts.unshift({id:Date.now(),t:f.t,s:'Matemática',cl:f.tm,dn:(m-11)*30+d,due:`${String(d).padStart(2,'0')}/${String(m).padStart(2,'0')}`,pts:f.pts,ty:f.ty,d:f.d||'Veja as instruções em sala.'});savePersist();toast(`Publicada em ${f.tm.length} turma(s) ✅`);redrawPage()}
function planCorr(){
  const l=D.subs.filter(s=>(S.f1=='Todas'||s.c==S.f1)&&(S.f2=='Todas'||s.st==S.f2)),x=D.subs.find(s=>s.id==S.sel);
  return `<div class="grid g2"><div class="card"><h3>Entregas</h3><div style="display:flex;gap:8px;margin-bottom:10px"><select class="sel" onchange="S.f1=this.value;savePersist();redrawPage()">${['Todas','3º A','3º B','3º C'].map(o=>`<option ${o==S.f1?'selected':''}>${o}</option>`)}</select><select class="sel" onchange="S.f2=this.value;savePersist();redrawPage()">${['Todas','entregue','corrigida'].map(o=>`<option ${o==S.f2?'selected':''}>${o}</option>`)}</select></div>${l.length?l.map(s=>`<div class="row click" onclick="S.sel=${s.id};savePersist();redrawPage()"><div class="av">${s.n[0]}</div><div class="gr">${s.n}<small>${D.acts.find(a=>a.id==s.a).t} · ${s.c}</small></div>${chip(s.st=='corrigida'?'ok':'wn',s.st)}</div>`).join(''):empty('Nenhuma entrega com esses filtros.')}</div>
    <div class="card">${x?`<h3>${x.n} ${chip(x.st=='corrigida'?'ok':'wn',x.st)}</h3><p class="sub">${D.acts.find(a=>a.id==x.a).t}</p><div class="card" style="background:var(--bg)">${x.tx}</div>
    ${x.st=='corrigida'?`<h3 style="margin-top:12px">Nota ${x.g}/10</h3><p>${x.fb}</p>`:`<h3 style="margin-top:12px">Rubrica</h3>${[['Correção',4],['Raciocínio',3],['Apresentação',3]].map((r,i)=>`<label class="l">${r[0]} (0–${r[1]})</label><input class="fi rb" type="number" min="0" max="${r[1]}" value="${r[1]-1}" oninput="planTot()">`).join('')}<b id="tt" style="display:block;margin:10px 0">Total: 7/10</b><label class="l">Feedback</label><textarea class="fi" id="fb" rows="3"></textarea><br><span class="btn" onclick="planRet(${x.id})">Devolver atividade</span>`}`:empty('Selecione uma entrega.')}</div></div>`;
}
function planTot(){const v=[...document.querySelectorAll('.rb')].reduce((a,i)=>a+Math.min(+i.max,+i.value||0),0);$('#tt').textContent='Total: '+v+'/10'}
function planRet(id){const s=D.subs.find(x=>x.id==id),g=[...document.querySelectorAll('.rb')].reduce((a,i)=>a+Math.min(+i.max,+i.value||0),0),fb=$('#fb').value.trim();if(!fb)return toast('Escreva um feedback antes de devolver');s.st='corrigida';s.g=g;s.fb=fb;s.h.push('Corrigida 25/11');D.hist.unshift([D.acts.find(a=>a.id==s.a).t+' · '+s.n,g+'/10','25/11']);savePersist();toast('Atividade devolvida com feedback ✅');redrawPage()}

function teacherConnect(){
  if(!connectState.tab)connectState.tab=getTab('Dúvidas');
  const T=['Dúvidas','Comunicados'],tab=connectState.tab;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setConnTab('${t}')">${t}</span>`).join('')}</div>`+(tab=='Dúvidas'?connectView():comunicados());
}
function setConnTab(t){connectState.tab=t;redrawPage()}

function teacherMais(){
  if(!maisState.tab)maisState.tab=getTab('Acompanhamento');
  const T=['Acompanhamento','Notificações','Perfil'],tab=maisState.tab;
  let body='';
  if(tab=='Acompanhamento')body=teacherAcomp();
  else if(tab=='Notificações')body=notifs();
  else body=`<div class="card"><h3>Prof. Carlos Lima</h3><p class="sub">Matemática · 3 turmas · CEMSO</p></div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setMaisTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setMaisTab(t){maisState.tab=t;redrawPage()}
function teacherAcomp(){return `<div class="card scroll"><h3>Dificuldades identificadas · 3º B</h3>${[['Funções do 2º grau','Delta e raízes',42],['Cinemática','Gráficos v×t',55],['Interpretação','Inferência',68]].map(x=>`<div class="row"><div class="gr"><b>${x[0]}</b><small>${x[1]}</small></div><div style="width:40%"><div class="bar"><i style="width:${x[2]}%;background:#e8960c"></i></div></div><b>${x[2]}%</b></div>`).join('')}<p class="sub">Indicadores de apoio pedagógico, sem ranking de estudantes.</p></div>`}

async function teacherAvisos(){
  const all = await API.getAllClassNotices();
  const sorted = all.slice().sort((a,b)=>a.date.localeCompare(b.date));
  return `<div class="grid g2">
    <div class="card">
      <h3>Avisos publicados <span class="btn sm" onclick="newNoticeModal()">+ Novo aviso</span></h3>
      ${sorted.length ? sorted.map(n => `
        <div class="notice-row">
          <span style="font-size:20px">${(NOTICE_TYPES[n.type]||{icon:'📌'}).icon}</span>
          <div class="nb">
            <b>${n.title}</b>
            <small>${fmtISO(n.date)} · ${n.desc || '—'}</small>
            <div class="nmeta">
              ${chip(n.type==='avaliacao'?'er':n.type==='trabalho'?'wn':'pr',(NOTICE_TYPES[n.type]||{label:n.type}).label)}
              <span class="chip c-mu">${n.teacher}</span>
            </div>
          </div>
          <span class="btn sm er" onclick="removeNotice('${n.id}')">Excluir</span>
        </div>`).join('') : empty('Nenhum aviso publicado ainda.')}
    </div>
    <div class="card">
      <h3>Como funciona</h3>
      <p class="sub">Os avisos aparecem no cronograma do dia dos estudantes, logo abaixo da aula correspondente.</p>
      <div class="chk" style="margin-top:12px">
        ${Object.entries(NOTICE_TYPES).map(([k,v])=>`<span class="chip type-${k}">${v.icon} ${v.label}</span>`).join('')}
      </div>
    </div>
  </div>`;
}
async function removeNotice(id){
  if(!confirm('Excluir este aviso?')) return;
  try{ await API.deleteClassNotice(id); toast('Aviso excluído'); redrawPage(); }
  catch(e){ toast('Erro ao excluir'); }
}
function newNoticeModal(){
  const dates = nextDates(7, NC_TODAY.iso);
  modal(`
    <h3>Novo aviso de aula</h3>
    <label class="l">Data</label>
    <select class="fi" id="nd" onchange="loadSlots()">
      ${dates.map(d => `<option value="${d.iso}">${d.label}</option>`).join('')}
    </select>
    <label class="l">Aula</label>
    <select class="fi" id="nslot"><option>Carregando…</option></select>
    <div class="grid g11">
      <div><label class="l">Tipo</label>
        <select class="fi" id="nty">${Object.entries(NOTICE_TYPES).map(([k,v])=>`<option value="${k}">${v.icon} ${v.label}</option>`).join('')}</select>
      </div>
      <div><label class="l">Título</label>
        <input class="fi" id="ntitle" placeholder="Ex.: Atividade avaliativa">
      </div>
    </div>
    <label class="l">Descrição (opcional)</label>
    <textarea class="fi" id="ndesc" rows="3" placeholder="Detalhe o que o estudante deve saber…"></textarea>
    <br>
    <span class="btn" onclick="saveNotice()">Publicar aviso</span>
    <span class="btn gh" onclick="cm()">Cancelar"
  `.replace('Cancelar"','Cancelar</span>'));
  loadSlots();
}
async function loadSlots(){
  const date = $('#nd').value;
  const sel = $('#nslot');
  if(!sel) return;
  sel.innerHTML = '<option>Carregando…</option>';
  try{
    const schedule = await API.getScheduleForDate(date);
    if(!schedule.length){ sel.innerHTML = '<option value="">Sem aulas nesta data</option>'; return; }
    sel.innerHTML = schedule.map(s => `<option value="${s.id}">${s.start}–${s.end} · ${s.subject} · ${s.room}</option>`).join('');
  }catch(e){ sel.innerHTML = '<option value="">Erro ao carregar</option>'; }
}
async function saveNotice(){
  const payload = {
    date: $('#nd').value,
    scheduleId: $('#nslot').value,
    type: $('#nty').value,
    title: $('#ntitle').value.trim(),
    desc: $('#ndesc').value.trim(),
    teacher: 'Prof. ' + (R.teacher?.u || 'Carlos Lima')
  };
  if(!payload.scheduleId) return toast('Escolha uma aula');
  if(!payload.title) return toast('Dê um título ao aviso');
  try{
    await API.createClassNotice(payload);
    cm();
    toast('Aviso publicado ✅');
    redrawPage();
  }catch(e){ toast('Erro ao publicar aviso'); }
}

/* Turmas com botão + Material */
function teacherTurmas(){
  const turmas = [
    {id:'mat-3b', subject:'Matemática', code:'MAT-3B', color:'#5b4bf0', teacher:'Prof. Carlos Lima', class:'3º B', n:30},
    {id:'mat-3a', subject:'Matemática', code:'MAT-3A', color:'#5b4bf0', teacher:'Prof. Carlos Lima', class:'3º A', n:28},
    {id:'mat-3c', subject:'Matemática', code:'MAT-3C', color:'#5b4bf0', teacher:'Prof. Carlos Lima', class:'3º C', n:26}
  ];
  return `<div class="grid g3">${turmas.map(t=>`
    <div class="card">
      <div style="background:${t.color};color:#fff;border-radius:12px;padding:16px;margin-bottom:12px">
        <small style="opacity:.85">${t.code}</small>
        <h3 style="margin:2px 0 0;font-size:18px">${t.subject}</h3>
        <p style="margin:4px 0 0;font-size:12px;opacity:.9">${t.class} · ${t.n} estudantes</p>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <span class="btn sm" onclick="materialComposerModal('${t.id}',{classObj:${JSON.stringify(t).replace(/"/g,'&quot;')}})">+ Material</span>
        <span class="btn sm gh" onclick="go('plan','Criar atividade')">+ Atividade</span>
      </div>
    </div>`).join('')}</div>`;
}