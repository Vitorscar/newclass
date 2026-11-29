const estrState={tab:null},instComState={tab:null},admState={tab:null};

function instHome(){
  return `<div class="grid g4">${stat('🎓','#eeecff','1.240','Estudantes')}${stat('👩‍🏫','#dff3ff',64,'Professores')}${stat('🏫','#d9f5e6',38,'Turmas')}${stat('📝','#fdecc8',D.acts.length+212,'Atividades publicadas')}</div>
  <div class="card" style="margin-top:14px"><h3>Uso da plataforma</h3><div class="bars">${[['Seg',70],['Ter',85],['Qua',92],['Qui',80],['Sex',60]].map(x=>`<div style="height:${x[1]*1.4}px"><span>${x[1]}%</span><em>${x[0]}</em></div>`).join('')}</div></div>`;
}
function instPessoas(){
  const q=(S.lib||'').toLowerCase();
  return `<div class="grid g11"><div class="card"><h3>Estudantes <span class="btn sm lm" onclick="toast('Importação fictícia: 24 estudantes ✅')">Importar CSV</span></h3><input class="fi" placeholder="Buscar por nome…" value="${S.lib}" oninput="setLib(this.value)"><table><tr><th>Nome</th><th>Turma</th></tr>${D.stu.filter(s=>s[0].toLowerCase().includes(q)).map(s=>`<tr class="click" onclick="stud(${D.stu.indexOf(s)})"><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')||`<tr><td colspan=2>${empty('Nenhum estudante encontrado.')}</td></tr>`}</table></div>
  <div class="card"><h3>Professores <span class="btn sm gh" onclick="toast('Convite enviado')">+ Convidar</span></h3><table><tr><th>Nome</th><th>Disciplina</th><th>Turmas</th></tr>${D.tea.map(t=>`<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join('')}</table></div></div>`;
}
function instEstr(){
  if(!estrState.tab)estrState.tab=getTab('Turmas');
  const T=['Turmas','Disciplinas','Matrículas'],tab=estrState.tab;
  let body='';
  if(tab=='Turmas')body=estrTurmas();
  else if(tab=='Disciplinas')body=`<div class="card"><h3>Disciplinas</h3>${tbl(['Disciplina','Código','Professor(a)'],C.map(c=>[c[0],c[1],c[3]]))}</div>`;
  else body=`<div class="card"><h3>Matrículas autorizadas <span class="btn sm lm" onclick="toast('Importação fictícia: 24 matrículas ✅')">Importar planilha</span></h3>${tbl(['Matrícula','Estudante','Turma','Situação'],D.stu.map(s=>[s[2],s[0],s[1],chip('ok','Ativa')]))}</div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setEstrTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setEstrTab(t){estrState.tab=t;redrawPage()}
function estrTurmas(){return `<div class="grid g3">${[['3º A','Manhã','Carlos Lima'],['3º B','Manhã','Marta Reis'],['3º C','Tarde','Helena Dias'],['2º A','Tarde','Rui Alves']].map(t=>`<div class="card"><h3>${t[0]} ${chip('pr',t[1])}</h3><p class="sub">Ensino Médio · coordenação: ${t[2]}</p><p>${D.stu.filter(s=>s[1]==t[0]).length+25} estudantes · 8 disciplinas</p><span class="btn sm gh" onclick="toast('Turma ${t[0]} aberta')">Gerenciar</span></div>`).join('')}</div>`}
function instComView(){
  if(!instComState.tab)instComState.tab=getTab('Comunicados');
  const T=['Comunicados','Moderação'],tab=instComState.tab;
  let body='';
  if(tab=='Comunicados')body=comunicados();
  else body=`<div class="card"><h3>Denúncias recebidas</h3>${D.rep.map((r,i)=>`<div class="row"><div class="gr"><b>${r[0]}</b><small>${r[1]}</small></div><span class="btn sm er" onclick="delRep(${i})">Remover</span><span class="btn sm gh" onclick="archRep(${i})">Manter</span></div>`).join('')||empty('Nenhuma denúncia pendente.')}</div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setInstComTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setInstComTab(t){instComState.tab=t;redrawPage()}
function delRep(i){D.rep.splice(i,1);lg('Conteúdo removido');savePersist();toast('Conteúdo removido');redrawPage()}
function archRep(i){D.rep.splice(i,1);savePersist();toast('Denúncia arquivada');redrawPage()}
function instRel(){return `<div class="grid g4">${stat('📈','#eeecff','91%','Uso semanal')}${stat('📥','#d9f5e6','87%','Entregas no prazo')}${stat('📝','#fdecc8','230','Atividades')}${stat('💬','#dff3ff','412','Mensagens/sem.')}</div><div class="card" style="margin-top:14px"><h3>Participação por turma</h3>${[['3º A',78],['3º B',86],['3º C',69]].map(x=>`<div class="row"><div class="gr">${x[0]}</div><div style="width:55%"><div class="bar"><i style="width:${x[1]}%"></i></div></div><b>${x[1]}%</b></div>`).join('')}<p class="sub">Relatórios agregados por turma.</p></div>`}
function instAdm(){
  if(!admState.tab)admState.tab=getTab('NEWCLASS ID');
  const T=['NEWCLASS ID','Responsáveis','Permissões','Auditoria'],tab=admState.tab;
  let body='';
  if(tab=='NEWCLASS ID')body=entrada();
  else if(tab=='Responsáveis')body=resp();
  else if(tab=='Permissões')body=`<div class="card"><h3>Permissões por perfil</h3>${tbl(['Perfil','Acesso','Publica','Entradas'],[['Estudante','Própria turma','Feed','—'],['Professor','Suas turmas','Atividades','—'],['Responsável','Vinculados','—','Habilitável'],['Gestão','Escola','Comunicados','Sim']])}</div>`;
  else body=audit();
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setAdmTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setAdmTab(t){admState.tab=t;redrawPage()}