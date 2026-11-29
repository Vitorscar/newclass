const acompState={tab:null},famComState={tab:null},famPerfilState={tab:null};
const KIDS=[['Ana Souza','3º B'],['Pedro Souza','6º A']];

function familyHome(){
  const k=S.kid||0;
  const switcher=`<div class="chk" style="margin-bottom:12px">${KIDS.map((x,i)=>`<span class="btn sm ${k==i?'':'gh'}" onclick="setKid(${i})">${x[0]}</span>`).join('')}</div>`;
  if(k==1)return switcher+`<div class="card"><b style="font-size:17px">Pedro Souza</b> ${chip('ok','Vinculado')}<br><span class="sub">CEMSO · 6º A · Tarde</span></div><div class="grid g4" style="margin-top:14px">${stat('✅','#d9f5e6',8,'Entregues')}${stat('⏳','#fdecc8',2,'Pendentes')}${stat('📅','#eeecff','02/12','Próxima avaliação')}${stat('📈','#dff3ff','8,4','Média')}</div>`;
  const as=mine(),en=D.entries.find(e=>e[0]=='Ana Souza'&&vOk(e));
  return switcher+`<div class="card" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="av" style="width:56px;height:56px;font-size:22px">A</div><div style="flex:1"><b style="font-size:17px">Ana Souza</b> ${chip('ok','Vinculado')}<br><span class="sub">CEMSO · 3º B · Manhã</span></div><div><span class="sub">Último registro</span><br><b>${en?'Hoje, '+en[2]:'—'}</b></div></div>
  <div class="grid g4" style="margin-top:14px">${stat('✅','#d9f5e6',as.filter(a=>sub(a)).length,'Entregues')}${stat('⏳','#fdecc8',as.filter(a=>!sub(a)).length,'Pendentes')}${stat('📅','#eeecff','28/11','Próxima avaliação')}${stat('📈','#dff3ff','9,0','Média atual')}</div>
  <div class="grid g11" style="margin-top:14px"><div class="card"><h3>Atividades</h3>${as.slice(0,4).map(a=>{const s=stt(a);return `<div class="row"><div class="gr"><b>${a.t}</b><small>${a.s} · ${a.due}</small></div>${chip(CC[s],s)}</div>`}).join('')}</div><div class="card"><h3>Comunicados</h3>${D.com.map(c=>`<div class="row"><div class="gr"><b>${c[0]}</b><small>${c[1]}</small></div></div>`).join('')}</div></div>`;
}
function setKid(i){S.kid=i;savePersist();redrawPage()}
function familyEst(){return `<div class="grid g3">${KIDS.map((x,i)=>`<div class="card"><h3>${x[0]} ${chip('ok','Vinculado')}</h3><p class="sub">${x[1]} · CEMSO</p><span class="btn sm ${(S.kid||0)==i?'':'gh'}" onclick="setKid(${i})">${(S.kid||0)==i?'Selecionado':'Acompanhar'}</span></div>`).join('')}</div><p class="sub">Vínculos validados pela escola.</p>`}
function familyAcomp(){
  if(!acompState.tab)acompState.tab=getTab('Atividades');
  const T=['Atividades','Desempenho','Entrada'],tab=acompState.tab;
  let body='';
  if(tab=='Atividades')body=`<div class="card"><h3>Atividades de Ana</h3>${mine().map(a=>{const s=stt(a);return `<div class="row"><div class="gr"><b>${a.t}</b><small>${a.s} · ${a.due} · ${a.pts} pts</small></div>${chip(CC[s],s)}</div>`}).join('')}<p class="sub" style="font-size:11px">Somente leitura.</p></div>`;
  else if(tab=='Desempenho')body=studentProg();
  else body=familyEntrada();
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setAcompTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setAcompTab(t){acompState.tab=t;redrawPage()}
function familyEntrada(){const l=D.entries.filter(e=>e[0]=='Ana Souza'&&vOk(e));return `<div class="card"><h3>Registros de entrada ${chip('ok','Habilitado')}</h3>${tbl(['Data','Hora','Local'],l.map(e=>['Hoje',e[2],e[3]]))}<p class="sub" style="font-size:11px">Não substitui o registro oficial de frequência.</p></div>`}
function familyComView(){
  if(!famComState.tab)famComState.tab=getTab('Comunicados');
  const T=['Comunicados','Contato'],tab=famComState.tab;
  let body='';
  if(tab=='Comunicados')body=`<div class="card"><h3>Comunicados</h3>${D.com.map(c=>`<div class="row"><div class="gr"><b>${c[0]}</b><small>${c[1]} · ${c[2]}</small></div></div>`).join('')}</div>`;
  else body=`<div class="card"><h3>Contato com a coordenação</h3><label class="l">Motivo</label><select class="fi" id="rm"><option>Acompanhamento pedagógico</option><option>Frequência</option><option>Outro assunto</option></select><label class="l">Data sugerida</label><input class="fi" id="rd" type="date"><br><br><span class="btn" onclick="reun()">Solicitar reunião</span>${D.mtg.map(m=>`<div class="row"><div class="gr">${m[0]}<small>${m[1]}</small></div>${chip('wn','Aguardando coordenação')}</div>`).join('')}</div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setFamComTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setFamComTab(t){famComState.tab=t;redrawPage()}
function reun(){const d=$('#rd').value;if(!d)return toast('Escolha uma data sugerida');D.mtg.push([$('#rm').value,d.split('-').reverse().join('/')]);savePersist();toast('Solicitação enviada ✅');redrawPage()}
function familyPerfil(){
  if(!famPerfilState.tab)famPerfilState.tab=getTab('Perfil');
  const T=['Perfil','Notificações','Preferências'],tab=famPerfilState.tab;
  let body='';
  if(tab=='Perfil')body=`<div class="card"><h3>Mariana Souza</h3><p class="sub">Responsável por ${KIDS.length} estudantes · CEMSO</p></div>`;
  else if(tab=='Notificações')body=notifs();
  else body=pref();
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setFamPerfilTab('${t}')">${t}</span>`).join('')}</div>`+body;
}
function setFamPerfilTab(t){famPerfilState.tab=t;redrawPage()}