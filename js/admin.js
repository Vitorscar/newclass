const adminInstsState={tab:null},adminOpsState={tab:null};

function adminHome(){
  return `<div class="grid g4">${stat('🏢','#eeecff',D.ins.length,'Instituições')}${stat('🎓','#dff3ff','2.550','Estudantes')}${stat('✅','#d9f5e6',D.ins.filter(i=>i[2]=='Ativa').length,'Ativas')}${stat('🛟','#fdecc8',3,'Chamados abertos')}</div><div class="card" style="margin-top:14px"><h3>Planos</h3>${['Pro','Básico','Trial'].map(p=>`<div class="row"><div class="gr">${p}</div><b>${D.ins.filter(i=>i[1]==p).length}</b></div>`).join('')}</div>`;
}
function adminInstsView(){
  if(!adminInstsState.tab)adminInstsState.tab=getTab('Lista');
  const T=['Lista','Nova instituição'],tab=adminInstsState.tab;
  let body='';
  if(tab=='Lista')body=`<div class="card"><h3>Instituições cadastradas</h3><div class="scroll"><table><tr><th>Nome</th><th>Plano</th><th>Situação</th><th>Alunos</th></tr>${D.ins.map((i,k)=>`<tr class="click" onclick="instDetail(${k})"><td><b>${i[0]}</b></td><td>${chip('pr',i[1])}</td><td>${chip(i[2]=='Ativa'?'ok':i[2]=='Suspensa'?'er':'wn',i[2])}</td><td>${i[3]}</td></tr>`).join('')}</table></div></div>`;
  else body=`<div class="card" style="max-width:560px"><h3>Cadastrar instituição</h3><label class="l">Nome</label><input class="fi" id="n1"><label class="l">Rede / cidade</label><input class="fi" id="n2"><label class="l">Plano</label><select class="fi" id="n3"><option>Trial</option><option>Básico</option><option>Pro</option></select><label class="l">E-mail do administrador</label><input class="fi" id="n4" type="email"><br><br><span class="btn" onclick="newInst()">Cadastrar</span></div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setAdminInstsTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setAdminInstsTab(t){adminInstsState.tab=t;redrawPage()}
function newInst(){const n=$('#n1').value.trim(),e=$('#n4').value;if(!n||!/\S+@\S+/.test(e))return toast('Informe nome e e-mail válido');D.ins.push([n,$('#n3').value,'Em implantação',0,$('#n2').value||'—','25/11/2026']);savePersist();toast('Instituição cadastrada ✅');go('insts','Lista')}
function adminOps(){
  if(!adminOpsState.tab)adminOpsState.tab=getTab('Suporte');
  const T=['Suporte','Monitoramento'],tab=adminOpsState.tab;
  let body='';
  if(tab=='Suporte')body=`<div class="card"><h3>Chamados</h3>${[['Importação de alunos falhou','Colégio Horizonte','wn','Aberto'],['Redefinir acesso de gestor','CEMSO','pr','Em andamento'],['Dúvida sobre plano Pro','Escola Vale Verde','ok','Resolvido']].map(c=>`<div class="row click" onclick="toast('Chamado aberto')"><div class="gr"><b>${c[0]}</b><small>${c[1]}</small></div>${chip(c[2],c[3])}</div>`).join('')}</div>`;
  else body=`<div class="card"><h3>Monitoramento</h3>${tbl(['Serviço','Disponibilidade','Estado'],[['API','99,98%',chip('ok','Operacional')],['Banco de dados','99,95%',chip('ok','Operacional')],['Armazenamento','62% usado',chip('wn','Atenção')]])}</div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setAdminOpsTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setAdminOpsTab(t){adminOpsState.tab=t;redrawPage()}
function adminFin(){const tot=D.ins.filter(i=>i[2]=='Ativa'&&i[1]!='Trial').reduce((a,i)=>a+i[3]*10,0);
  return `<div class="card"><h3>Planos e assinaturas</h3>${tbl(['Instituição','Plano','Alunos','Receita/ano (hipótese)'],D.ins.map(i=>[i[0],chip('pr',i[1]),i[3],i[1]=='Trial'?'—':'R$ '+(i[3]*10).toLocaleString('pt-BR')]))}<p class="sub">Total estimado (ativas, pagas): <b>R$ ${tot.toLocaleString('pt-BR')}</b>. Referência de R$ 10/aluno/ano.</p></div>`}
function adminCfg(){return `<div class="card"><h3>Configurações globais</h3>${['Isolamento de dados por instituição','Registro de ações administrativas','Política de retenção (LGPD)','Acessos administrativos da equipe'].map(c=>`<div class="row"><div class="gr">${c}</div>${chip('ok','Ativo')}<span class="btn sm gh" onclick="toast('Configuração salva')">Editar</span></div>`).join('')}</div>`}