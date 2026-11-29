const LIB=[['Apostila Funções.pdf','Matemática','PDF'],['Videoaula Cinemática','Física','Vídeo'],['Slides Era Vargas','História','Slides'],['Simulado ENEM 2025','ENEM','PDF'],['Lista OBM nível 2','Olimpíadas','PDF'],['Khan: Funções','Matemática','Link']];

function lib(){
  const l=LIB.filter(x=>(S.cat=='Todas'||x[1]==S.cat)&&(x[0]+x[1]).toLowerCase().includes(S.lib.toLowerCase()));
  return `<div class="card"><h3>Materiais <input class="fi" style="max-width:260px" placeholder="Buscar…" value="${S.lib}" oninput="setLib(this.value)"></h3>
  <div class="chk" style="margin-bottom:12px">${['Todas','Matemática','Física','História','ENEM','Olimpíadas'].map(c=>`<span class="btn sm ${S.cat==c?'':'gh'}" onclick="setCat('${c}')">${c}</span>`).join('')}</div>
  ${l.length?l.map((x,i)=>`<div class="row"><div>${{PDF:'📄',Vídeo:'🎬',Slides:'📊',Link:'🔗'}[x[2]]}</div><div class="gr">${x[0]}<small>${x[1]} · ${x[2]} · aberto há ${i+1} dia(s)</small></div><span class="btn sm gh" onclick="S.fav=!S.fav;toast('Favorito atualizado')">☆</span><span class="btn sm" onclick="toast('Abrindo material…')">Abrir</span></div>`).join(''):empty('Nenhum material encontrado.')}</div>`;
}
function setLib(v){S.lib=v;savePersist();redrawPage();const e=$('.fi');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}}
function setCat(c){S.cat=c;savePersist();redrawPage()}

/* Plantão / Connect */
function connectS(){
  const T=['Feed','Grupos','Mensagens','Plantão'];
  const tab=S.ctab||'Feed';
  return `<div class="tabs">${T.map(t=>`<span class="${tab==t?'on':''}" onclick="setCtab('${t}')">${t}</span>`).join('')}</div>`+
    (tab=='Plantão'?connectView():tab=='Grupos'?gruposView():tab=='Mensagens'?msgsView():feedView());
}
function setCtab(t){S.ctab=t;savePersist();redrawPage()}

function connectView(){
  const t=S.role=='teacher',rooms=['geral','matemática','dúvidas','estudo-enem'];
  const mineQ=D.q.filter(q=>!q.r);
  return `<div class="card" style="padding:0;overflow:hidden">
    <div class="plant ${S.open?'open':'closed'}"><span>${S.open?'🟢 Prof. Carlos disponível · plantão aberto até 15h':'🟡 Prof. Carlos fora do plantão · próximo: Qua, 13h. Perguntas entram na fila.'}</span>${t?`<span class="btn sm gh" onclick="toggleOpen()">${S.open?'Fechar':'Abrir'} plantão</span>`:''}</div>
    <div class="chat"><div class="ch"><b style="font-size:11px;color:var(--mu)">CANAIS · 3º B</b>${rooms.map(r=>`<div class="${r==S.room?'on':''}" onclick="setRoom('${r}')"># ${r}</div>`).join('')}<br><b style="font-size:11px;color:var(--mu)">PLANTÕES</b><div style="font-size:12px">Seg 14–15h<br>Qua 13–14h<br>Sex 15–16h</div><br><span style="font-size:11px;color:var(--mu)">🔒 Mensagens moderadas pela escola. Denuncie pelo menu ⋯</span></div>
      <div><div class="ml" id="ml">${D.msgs.map(m=>`<div class="m ${m[2]?'me':''}"><small>${m[0]} <a href="#" style="color:inherit" onclick="toast('Denúncia enviada à moderação');return false">⋯ denunciar</a></small>${m[1]}</div>`).join('')}${!t&&mineQ.length?`<div class="m me" style="opacity:.8"><small>Na fila · posição ${mineQ.length}</small>${mineQ[mineQ.length-1].tx}</div>`:''}</div>
        <div class="inp"><input id="mi" placeholder="${S.open||t?'Escreva em #'+S.room:'Plantão fechado: sua pergunta irá para a fila'}" onkeydown="if(event.key=='Enter')sendMsg()"><span class="btn" onclick="sendMsg()">Enviar</span></div></div></div></div>
    ${t?`<div class="card" style="margin-top:14px"><h3>Fila de dúvidas ${chip(mineQ.length?'wn':'ok',mineQ.length+' aberta(s)')}</h3>${mineQ.length?mineQ.map(q=>`<div class="row"><div class="av">${q.n[0]}</div><div class="gr"><b>${q.n}</b><small>${q.tx}</small></div><span class="btn sm" onclick="${S.open?`ansQ(${q.id})`:`toast('Abra o plantão para responder')`}">Responder</span></div>`).join(''):empty('Fila vazia. Bom trabalho!')}</div>`:''}`;
}
function toggleOpen(){S.open=!S.open;savePersist();toast(S.open?'Plantão aberto':'Plantão fechado');redrawPage()}
function setRoom(r){S.room=r;savePersist();redrawPage()}
function sendMsg(){const i=$('#mi');if(!i||!i.value.trim())return toast('Digite uma mensagem');const n=S.role=='teacher'?'Prof. Carlos':'Ana';
  if(S.role=='student'&&!S.open){D.q.push({id:Date.now(),n:'Ana Souza',tx:i.value,r:0});toast('Plantão fechado: pergunta adicionada à fila')}
  else{D.msgs.push([n,i.value,1]);toast('Mensagem enviada')}
  savePersist();redrawPage();}
function ansQ(id){modal(`<h3>Responder pergunta</h3><p class="sub">${D.q.find(q=>q.id==id).tx}</p><textarea class="fi" id="ar" rows="4" placeholder="Sua resposta…"></textarea><br><br><span class="btn" onclick="doans(${id})">Enviar resposta</span> <span class="btn gh" onclick="cm()">Cancelar</span>`)}
function doans(id){const v=$('#ar').value.trim();if(!v)return toast('Escreva a resposta');const q=D.q.find(x=>x.id==id);q.r=v;D.msgs.push([q.n,q.tx,0],['Prof. Carlos',v,1]);savePersist();cm();toast('Resposta enviada ao estudante ✅');redrawPage()}

/* Feed / Grupos / Mensagens */
const postH=p=>`<div class="card post" style="margin-bottom:14px"><div class="ph"><div class="av">${ini(p.n)}</div><div style="flex:1"><b>${p.n}</b> ${chip(p.r=='Estudante'?'pr':'ok',p.r)}<small style="display:block;color:var(--mu)">@${p.u} · ${p.sc}</small></div>${chip('mu',p.tg)}<span style="cursor:pointer" onclick="toast('Denúncia enviada à moderação')">⋯</span></div><div>${p.tx}</div>${p.e?`<div class="pimg" style="background:linear-gradient(135deg,${p.g})">${p.e}</div>`:''}<div class="acts"><span class="${p.lk?'on':''}" onclick="lk(${p.id})">${p.lk?'❤️':'🤍'} ${p.l}</span><span onclick="cmt(${p.id})">💬 ${p.cm.length}</span><span onclick="toast('Compartilhado internamente')">↗ Compartilhar</span><span style="margin-left:auto" onclick="sv(${p.id})">${p.sv?'🔖':'📑'}</span></div></div>`;
function feedView(){const F=['Para você','Minha turma','Escola','Grupos'],l=D.posts.filter(p=>S.ff=='Para você'||p.sc==S.ff);
  return `<div class="grid g2"><div><div class="stories">${['Você','Prof. Carlos','Clara','Davi','Eva','3º B'].map(x=>`<div onclick="toast('Story de ${x}')"><div class="ring"><i>${x[0]}</i></div>${x.split(' ')[0]}</div>`).join('')}</div>
  <div class="card"><div class="ph" style="margin:0"><input class="fi" id="np" placeholder="Compartilhe algo com a escola…"><select class="sel" id="ns"><option>Escola</option><option>Minha turma</option><option>Grupos</option></select><span class="btn" onclick="postNew()">Publicar</span></div><p class="sub" style="margin:6px 0 0;font-size:11px">🔒 Visível só para a CEMSO · moderação ativa</p></div>
  <div class="chk" style="margin:12px 0">${F.map(f=>`<span class="btn sm ${S.ff==f?'':'gh'}" onclick="setFf('${f}')">${f}</span>`).join('')}</div>
  ${l.length?l.map(postH).join(''):empty('Sem publicações nesta categoria.')}</div>
  <div><div class="card"><h3>Em alta na escola</h3>${['#FeiraDeCiências','#SimuladoENEM','#Olimpíadas'].map(t=>`<div class="row"><div class="gr">${t}<small>${20+t.length} publicações</small></div></div>`).join('')}</div>
  <div class="card" style="margin-top:14px"><h3>Grupos sugeridos</h3><div class="row"><div class="gr">Clube de Robótica<small>24 membros</small></div><span class="btn sm" onclick="setCtab('Grupos')">Ver</span></div></div></div></div>`}
function setFf(f){S.ff=f;savePersist();redrawPage()}
function lk(id){const p=D.posts.find(x=>x.id==id);p.lk=!p.lk;p.l+=p.lk?1:-1;savePersist();redrawPage()}
function sv(id){const p=D.posts.find(x=>x.id==id);p.sv=!p.sv;savePersist();toast(p.sv?'Publicação salva':'Removida dos salvos');redrawPage()}
function postNew(){const t=$('#np').value.trim();if(!t)return toast('Escreva algo para publicar');D.posts.unshift({id:Date.now(),u:D.me.nick,n:'Ana Souza',r:'Estudante',sc:$('#ns').value,tg:'Publicação',tx:t,e:'',g:'',l:0,cm:[]});savePersist();toast('Publicado ✅ (moderação automática ativa)');redrawPage()}
function cmt(id){const p=D.posts.find(x=>x.id==id);cm();modal(`<h3>Comentários</h3>${p.cm.map(c=>`<div class="row"><div class="av">${ini(c[0])}</div><div class="gr"><b>@${c[0]}</b><small>${c[1]}</small></div></div>`).join('')||empty('Seja o primeiro a comentar.')}<div class="inp" style="padding:12px 0 0"><input id="ci" placeholder="Escreva um comentário…"><span class="btn" onclick="addc(${id})">Enviar</span></div>`)}
function addc(id){const v=$('#ci').value.trim();if(!v)return toast('Digite um comentário');D.posts.find(x=>x.id==id).cm.push([D.me.nick,v]);savePersist();cmt(id);redrawPage();cmt(id)}
function gruposView(){return `<div class="grid g3">${D.groups.map((g,i)=>`<div class="card"><h3>${g[0]} ${chip(g[3]?'ok':'mu',g[3]?'Membro':'Aberto')}</h3><p class="sub">${g[1]} membros · moderado pela escola</p><div class="chk" style="margin:8px 0">${g[2].map(c=>`<span class="chip c-pr" style="cursor:pointer" onclick="chan(${i},'${c}')"># ${c}</span>`).join('')}</div><span class="btn sm ${g[3]?'gh':''}" onclick="tgGroup(${i})">${g[3]?'Sair':'Entrar'}</span></div>`).join('')}</div>`}
function tgGroup(i){D.groups[i][3]=D.groups[i][3]?0:1;savePersist();toast(D.groups[i][3]?'Você entrou no grupo':'Você saiu do grupo');redrawPage()}
function chan(i,c){const g=D.groups[i];if(!g[3])return toast('Entre no grupo para ver o canal');modal(`<h3>${g[0]} · # ${c}</h3><div class="ml" style="height:200px"><div class="m"><small>davi.r</small>Alguém resolveu o exercício 3?</div><div class="m"><small>clara.m</small>Sim! Posto a resolução aqui.</div></div><div class="inp"><input placeholder="Mensagem em # ${c}"><span class="btn" onclick="toast('Mensagem enviada')">Enviar</span></div><p class="sub" style="font-size:11px">Canal moderado · denúncias vão para a coordenação.</p>`)}
function msgsView(){const us=Object.keys(D.dm),t=D.dm[S.dmu]||[];return `<div class="card chat"><div class="ch"><b style="font-size:11px;color:var(--mu)">CONVERSAS</b>${us.map(u=>`<div class="${u==S.dmu?'on':''}" onclick="setDmu('${u}')">@${u}</div>`).join('')}</div><div><div class="alert" style="margin:10px;font-size:12px">🛡️ Conversas privadas apenas entre estudantes da CEMSO. Com professores, use canais e plantões institucionais.</div><div class="ml" style="height:260px">${t.map(m=>`<div class="m ${m[2]?'me':''}"><small>${m[0]}</small>${m[1]}</div>`).join('')}</div><div class="inp"><input id="dmi" placeholder="Mensagem para @${S.dmu}" onkeydown="if(event.key=='Enter')dms()"><span class="btn" onclick="dms()">Enviar</span><span class="btn er sm" onclick="toast('Usuário bloqueado')">Bloquear</span><span class="btn gh sm" onclick="toast('Denúncia enviada')">Denunciar</span></div></div></div>`}
function setDmu(u){S.dmu=u;savePersist();redrawPage()}
function dms(){const v=$('#dmi').value.trim();if(!v)return toast('Digite uma mensagem');D.dm[S.dmu].push([D.me.nick,v,1]);savePersist();redrawPage()}

/* NEWCLASS ID */
function qr(w){let x=w*7919+13;const r=()=>(x=(x*9301+49297)%233280)/233280;let s='';for(let i=0;i<25;i++)for(let j=0;j<25;j++){const c=(i<7&&j<7)||(i<7&&j>17)||(i>17&&j<7),a=i%18,b=j%18,on=c?(a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5)):r()>.52;if(on)s+=`<rect x="${j}" y="${i}" width="1" height="1"/>`}return `<svg class="qr" viewBox="0 0 25 25" shape-rendering="crispEdges" fill="#161b2e">${s}</svg>`}
function idv(){const w=Math.floor(Date.now()/45000);return `<div class="card idc"><div class="hd"><b>NEWCLASS ID</b><div style="font-size:12px;opacity:.9">Apresente este código na entrada da escola</div></div><div style="padding:16px"><div class="av" style="width:64px;height:64px;margin:0 auto 6px;font-size:24px">A</div><h3 style="justify-content:center;margin:0">Ana Souza</h3><div class="sub">CEMSO · 3º B</div><div class="sub">Matrícula: <span id="mt">2024-••21</span> <a href="#" onclick="$('#mt').textContent=$('#mt').textContent.includes('•')?'2024-0421':'2024-••21';return false">mostrar/ocultar</a></div><div id="qrb">${qr(w)}</div><div class="bar"><i id="qbar" style="width:100%"></i></div><p class="sub">Renova em <b id="qc">45</b>s ${chip('ok','Identificação ativa')}</p><p class="sub" style="font-size:11px">Código ilustrativo, não válido para leitura.</p></div></div>`}
function qrStart(){clearInterval(window.qi);let lw=Math.floor(Date.now()/45000);window.qi=setInterval(()=>{const n=Date.now(),w=Math.floor(n/45000),s=45-Math.floor(n/1000)%45,q=$('#qc');if(!q)return clearInterval(window.qi);q.textContent=s;const b=$('#qbar');if(b)b.style.width=(s/45*100)+'%';if(w!=lw){lw=w;const r=$('#qrb');if(r)r.innerHTML=qr(w)}},1000)}
const miniQ=()=>qr(Math.floor(Date.now()/45000)).replace('class="qr"','style="width:96px;height:96px;display:block"');
function idModal(){modal(idv()+'<div style="text-align:center;margin-top:10px"><span class="btn gh" onclick="cm()">Fechar</span></div>');qrStart()}

/* Controle de entrada */
function entrada(){
  const T=['Leitura','Histórico','Inválidas'];if(!T.includes(S.et))S.et='Leitura';
  const ok=D.entries.filter(vOk),bad=D.entries.filter(e=>!vOk(e)),q=(S.lib||'').toLowerCase();let b='';
  if(S.et=='Leitura')b=`<div class="grid g11"><div class="card"><h3>Terminal · Portaria 1</h3><div class="stat" style="margin-bottom:12px"><div class="ic" style="background:#d9f5e6">🚪</div><div><b>${ok.length}</b><span>entradas hoje · ${bad.length} tentativas inválidas</span></div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="btn" onclick="scan('ok')">📷 Ler QR válido</span><span class="btn gh" onclick="scan('exp')">QR expirado</span><span class="btn gh" onclick="scan('dup')">QR reutilizado</span></div><p class="sub" style="font-size:11px">O registro não substitui a frequência oficial.</p></div><div class="card"><h3>Consulta manual</h3><input class="fi" placeholder="Buscar estudante sem celular…" value="${S.lib}" oninput="setLib(this.value)">${D.stu.filter(s=>q&&s[0].toLowerCase().includes(q)).map(s=>`<div class="row"><div class="gr">${s[0]}<small>${s[1]}</small></div><span class="btn sm" onclick="man(${D.stu.indexOf(s)})">Registrar</span></div>`).join('')||'<p class="sub">Digite um nome para buscar.</p>'}</div></div>`;
  if(S.et=='Histórico')b=`<div class="card">${tbl(['Estudante','Turma','Hora','Terminal','Resultado'],ok.map(e=>[e[0],e[1],e[2],e[3],chip('ok',e[4])]))}</div>`;
  if(S.et=='Inválidas')b=`<div class="card">${tbl(['Estudante','Hora','Terminal','Motivo'],bad.map(e=>[e[0],e[2],e[3],chip('er',e[4])]))}</div>`;
  return `<div class="tabs">${T.map(t=>`<span class="${S.et==t?'on':''}" onclick="setEt('${t}')">${t}</span>`).join('')}</div>`+b;
}
function setEt(t){S.et=t;savePersist();redrawPage()}
function scan(k){const n=hm();
  if(k=='ok'){const s=D.stu.find(s=>!D.entries.some(e=>e[0]==s[0]&&vOk(e)));if(!s)return toast('Todos os estudantes já registraram entrada');D.entries.unshift([s[0],s[1],n,'Portaria 1','Válido']);lg('Entrada registrada: '+s[0]);toast('✅ '+s[0]+' · entrada às '+n)}
  else if(k=='exp'){D.entries.unshift(['—','—',n,'Portaria 1','Expirado']);toast('❌ QR expirado: leitura recusada')}
  else{D.entries.unshift(['Ana Souza','3º B',n,'Portaria 1','Reutilizado']);toast('⚠️ Código já utilizado: leitura recusada')}
  savePersist();redrawPage();}
function man(i){const s=D.stu[i];if(D.entries.some(e=>e[0]==s[0]&&vOk(e)))return toast('Entrada já registrada hoje');D.entries.unshift([s[0],s[1],hm(),'Consulta manual','Manual']);lg('Entrada manual: '+s[0]);savePersist();toast('Entrada manual registrada ✅');redrawPage()}

/* Responsáveis */
function resp(){return `<div class="card"><h3>Responsáveis e vínculos</h3><p class="sub">O responsável só vê o estudante após validação da escola.</p>${tbl(['Responsável','Estudante','Relação','Vínculo',''],D.gd.map((g,i)=>[g[0],g[1],g[2],chip(g[3]=='Validado'?'ok':'wn',g[3]),`<span class="btn sm ${g[3]=='Validado'?'er':''}" onclick="gv(${i})">${g[3]=='Validado'?'Revogar':'Validar'}</span>`]))}</div>`}
function gv(i){const g=D.gd[i];g[3]=g[3]=='Validado'?'Pendente':'Validado';lg((g[3]=='Validado'?'Vínculo validado: ':'Vínculo revogado: ')+g[0]);savePersist();toast('Vínculo atualizado');redrawPage()}

/* Auditoria */
function audit(){return `<div class="card"><h3>Auditoria de operações</h3>${tbl(['Quando','Quem','Ação'],D.audit)}</div>`}

/* Comunicados */
function comunicados(){
  const canPub=S.role=='teacher'||S.role=='inst';
  return `<div class="grid g11">${canPub?`<div class="card"><h3>Novo comunicado</h3><textarea class="fi" id="cn" rows="3" placeholder="Escreva o comunicado…"></textarea><br><br><span class="btn" onclick="pubC()">Publicar</span></div>`:''}<div class="card"><h3>Publicados</h3>${D.com.map(c=>`<div class="row"><div class="gr"><b>${c[0]}</b><small>${c[1]} · ${c[2]}</small></div></div>`).join('')}</div></div>`;
}
function pubC(){const v=$('#cn').value.trim();if(!v)return toast('Escreva o comunicado');D.com.unshift([S.role=='inst'?'Coordenação':'Prof. Carlos',v,'25/11']);lg('Comunicado publicado');savePersist();toast('Comunicado publicado; responsáveis serão notificados ✅');redrawPage()}

/* Notificações / Preferências */
const notifs=()=>`<div class="card"><h3>Notificações <span class="btn sm gh" onclick="clearNotifs()">Marcar como lidas</span></h3>${D.notif.map(n=>`<div class="row"><div>🔔</div><div class="gr">${n[0]}<small>${n[1]}</small></div></div>`).join('')||empty('Você está em dia.')}</div>`;
function clearNotifs(){D.notif=[];savePersist();redrawPage()}
const pref=()=>`<div class="card"><h3>Preferências</h3>${[['a','Lembretes de prazo'],['b','Alertas de mensagens'],['c','Resumo semanal por e-mail']].map(x=>`<div class="row"><div class="gr">${x[1]}</div><span class="btn sm ${D.pf[x[0]]?'':'gh'}" onclick="tgPref('${x[0]}')">${D.pf[x[0]]?'Ativado':'Desativado'}</span></div>`).join('')}</div>`;
function tgPref(k){D.pf[k]=D.pf[k]?0:1;savePersist();redrawPage()}

/* Perfil */
function perfilView(){
  const mp=D.posts.filter(p=>p.u==D.me.nick),pv=D.me.pv;
  return `<div class="card" style="padding:0;overflow:hidden"><div class="bnr"></div><div class="pav">A</div><div style="padding:10px 20px 20px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><h2 style="margin:0">Ana Souza</h2><div class="sub">@${D.me.nick} · 3º B ${chip('ok','Identidade verificada')}</div></div><span class="btn gh" onclick="editProfile()">Editar perfil</span></div><p>${D.me.bio}</p><div style="display:flex;gap:24px;flex-wrap:wrap"><span><b>${mp.length}</b> publicações</span><span><b>128</b> conexões</span><span><b>${D.groups.filter(g=>g[3]).length}</b> grupos</span></div><div class="chk" style="margin-top:12px">${['🏅 Olímpica de Matemática','⭐ 10 entregas no prazo','📚 Leitora do mês'].map(c=>`<span class="chip c-wn">${c}</span>`).join('')}</div></div></div>
  <div class="grid g11" style="margin-top:14px"><div class="card"><h3>Privacidade</h3>${[['marca','Permitir que colegas me marquem'],['busca','Aparecer na busca da escola'],['dm','Receber mensagens de colegas']].map(x=>`<div class="row"><div class="gr">${x[1]}</div><span class="btn sm ${pv[x[0]]?'':'gh'}" onclick="tgPv('${x[0]}')">${pv[x[0]]?'Ativado':'Desativado'}</span></div>`).join('')}<p class="sub" style="font-size:11px">Seu nome real fica vinculado ao cadastro institucional.</p></div><div class="card"><h3>Minhas publicações</h3>${mp.length?mp.map(p=>`<div class="row"><div class="gr">${p.tx}<small>${p.sc}</small></div></div>`).join(''):empty('Você ainda não publicou.')}</div></div>`;
}
function tgPv(k){D.me.pv[k]=!D.me.pv[k];savePersist();redrawPage()}
function editProfile(){modal(`<h3>Editar perfil</h3><label class="l">Nickname exclusivo na escola</label><input class="fi" id="ek" value="${D.me.nick}"><label class="l">Biografia</label><textarea class="fi" id="eb" rows="3">${D.me.bio}</textarea><p class="sub" style="font-size:11px">Foto e capa passam por moderação antes de aparecer.</p><span class="btn" onclick="saveProfile()">Salvar</span> <span class="btn gh" onclick="cm()">Cancelar</span>`)}
function saveProfile(){const k=$('#ek').value.trim().toLowerCase();if(!/^[a-z0-9._]{3,20}$/.test(k))return toast('Nickname inválido (3–20: letras, números, . e _)');if(['clara.m','davi.r','prof.carlos','cemso'].includes(k))return toast('Esse nickname já está em uso na escola');D.posts.forEach(p=>{if(p.u==D.me.nick)p.u=k});D.me.nick=k;D.me.bio=$('#eb').value;savePersist();cm();toast('Perfil atualizado ✅');redrawPage()}

/* Detalhe de atividade / ação de entrega */
function askDeliver(id){const t=$('#rs').value.trim();if(!t&&!S.att)return toast('Escreva uma resposta ou anexe um arquivo');S.drafts[id]=t;savePersist();modal(`<h3>Confirmar entrega?</h3><p class="sub">Você poderá acompanhar a correção na atividade.</p><span class="btn" onclick="deliver(${id})">Confirmar envio</span> <span class="btn gh" onclick="cm()">Voltar</span>`)}
function deliver(id){D.subs.push({id:Date.now(),a:id,n:'Ana Souza',c:'3º B',tx:S.drafts[id]||'(arquivo anexado)',st:'entregue',h:['Entregue 25/11 · agora']});S.att=0;savePersist();cm();modal(`<div class="ok">✓</div><h3 style="text-align:center">Atividade entregue!</h3><p class="sub" style="text-align:center">Protocolo NC-${String(id).padStart(4,'0')}</p><div style="text-align:center"><span class="btn" onclick="cm();redrawPage()">Ver atividade</span></div>`)}

/* Modal de estudante (instituição) */
function stud(i){const s=D.stu[i];modal(`<h3>${s[0]}</h3><p class="sub">Matrícula ${s[2]} · Turma ${s[1]} · Manhã</p><div class="row"><div class="gr">Professores responsáveis<small>${D.tea.filter(t=>t[2].includes(s[1])).map(t=>t[0]+' ('+t[1]+')').join(' · ')}</small></div></div><br><span class="btn" onclick="cm()">Fechar</span>`)}

/* Modal de instituição (admin) */
function instDetail(k){const i=D.ins[k];modal(`<h3>${i[0]}</h3><p class="sub">${i[4]}</p><div class="row"><div class="gr">Plano</div>${chip('pr',i[1])}</div><div class="row"><div class="gr">Situação</div>${chip(i[2]=='Ativa'?'ok':'wn',i[2])}</div><div class="row"><div class="gr">Estudantes</div><b>${i[3]}</b></div><div class="row"><div class="gr">Cliente desde</div>${i[5]}</div><p class="sub" style="font-size:11px">🔒 A administração central não acessa dados acadêmicos privados.</p><br><span class="btn" onclick="toast('Acesso registrado em log');cm()">Acessar painel</span> <span class="btn gh" onclick="cm()">Fechar</span>`)}
/* ================= COMPONENTES DE MATERIAL ================= */
const MATERIAL_META = {
  video: {icon:'📹', label:'Vídeo', color:'#e5484d', bg:'linear-gradient(135deg,#fde0e1,#fbc9cb)'},
  pdf:   {icon:'📄', label:'PDF',   color:'#e8960c', bg:'linear-gradient(135deg,#fdecc8,#fbd98a)'},
  link:  {icon:'🔗', label:'Link',  color:'#5b4bf0', bg:'linear-gradient(135deg,#eeecff,#d9d2ff)'},
  slide: {icon:'📊', label:'Slides',color:'#0f9d8a', bg:'linear-gradient(135deg,#d9f5e6,#a8e8ca)'}
};

function extractYouTubeId(url){
  if(!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function materialThumbHtml(m){
  const meta = MATERIAL_META[m.type] || MATERIAL_META.link;
  const ytId = m.type==='video' ? extractYouTubeId(m.url) : null;
  if(ytId){
    return `<div class="material-thumb" style="background:#000">
      <img src="https://img.youtube.com/vi/${ytId}/hqdefault.jpg" alt="" style="width:100%;height:100%;object-fit:cover;opacity:.9" onerror="this.style.display='none'">
      <div class="play-btn">▶</div>
      ${m.duration?`<span class="material-duration">${m.duration}</span>`:''}
    </div>`;
  }
  const sub = m.pages?`${m.pages} páginas` : m.slides?`${m.slides} slides` : m.duration||(m.type==='link'?'Link externo':'Material');
  return `<div class="material-thumb" style="background:${meta.bg}">
    <span style="font-size:52px;opacity:.9">${meta.icon}</span>
    <span class="material-duration">${sub}</span>
  </div>`;
}

function materialCardHtml(m, opts={}){
  const meta = MATERIAL_META[m.type] || MATERIAL_META.link;
  return `<div class="material-card" onclick="openMaterial('${m.id}')">
    ${materialThumbHtml(m)}
    <div class="material-info">
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px">
        <span class="chip" style="background:${meta.color}22;color:${meta.color}">${meta.icon} ${meta.label}</span>
        ${m.pinned?'<span class="chip c-wn">📌 Fixado</span>':''}
      </div>
      <b>${m.title}</b>
      <small>${m.description || '—'}</small>
      <div class="material-meta">
        <span>👤 ${m.teacher}</span>
        <span>🏷️ ${m.topic}</span>
        <span>👁️ ${m.views||0}</span>
      </div>
    </div>
  </div>`;
}

function materialStreamPost(m){
  const meta = MATERIAL_META[m.type] || MATERIAL_META.link;
  return `<div class="stream-post">
    <div class="sp-head">
      <div class="av" style="background:${meta.color}22;color:${meta.color}">${(m.teacher||'P')[5]||'P'}</div>
      <div style="flex:1;min-width:0">
        <b>${m.teacher}</b>
        <small>publicou um material · ${timeAgo(m.createdAt)}</small>
      </div>
      ${m.pinned?'<span class="chip c-wn">📌 Fixado</span>':''}
      <span class="chip" style="background:${meta.color}22;color:${meta.color}">${meta.icon} ${meta.label}</span>
    </div>
    <div class="sp-body">
      <h3 style="margin:0 0 4px;font-size:16px">${m.title}</h3>
      <p style="margin:0 0 10px;color:var(--mu);font-size:13px">${m.description||''}</p>
      <div class="sp-attachment" onclick="openMaterial('${m.id}')">
        ${materialThumbHtml(m)}
        <div style="flex:1;min-width:0">
          <b>${m.title}</b>
          <small style="display:block;color:var(--mu);font-size:12px;margin-top:2px">${m.topic} · ${m.type==='video'?m.duration||'vídeo':m.pages?m.pages+' páginas':m.slides?m.slides+' slides':'abrir'}</small>
        </div>
        <span class="btn sm">Abrir</span>
      </div>
    </div>
    <div class="sp-actions">
      <span>👁️ ${m.views||0} visualizações</span>
      <span>💬 ${(m.comments||[]).length} comentários</span>
    </div>
  </div>`;
}

function announcementStreamPost(a){
  return `<div class="stream-post">
    <div class="sp-head">
      <div class="av">${(a.teacher||'P')[5]||'P'}</div>
      <div style="flex:1"><b>${a.teacher}</b><small>publicou um aviso · ${timeAgo(a.createdAt)}</small></div>
      <span class="chip c-pr">📢 Aviso</span>
    </div>
    <div class="sp-body"><p style="margin:0;font-size:14px">${a.text}</p></div>
    <div class="sp-actions"><span>💬 ${(a.comments||[]).length} comentários</span></div>
  </div>`;
}

function timeAgo(ts){
  if(!ts) return 'agora';
  const diff = Date.now() - ts;
  const m = Math.floor(diff/60000);
  if(m<1) return 'agora';
  if(m<60) return m+' min atrás';
  const h = Math.floor(m/60);
  if(h<24) return h+' h atrás';
  const d = Math.floor(h/24);
  return d===1?'ontem':d+' dias atrás';
}

const _matCache = new Map();
function cacheMaterials(list){ list.forEach(m => _matCache.set(m.id, m)); }

function openMaterial(id){
  const m = _matCache.get(id);
  if(!m) return toast('Material não encontrado');
  modal(materialViewerHtml(m));
}

function materialViewerHtml(m){
  const meta = MATERIAL_META[m.type] || MATERIAL_META.link;
  let player = '';
  if(m.type==='video'){
    const ytId = extractYouTubeId(m.url);
    if(ytId){
      player = `<div class="video-frame"><iframe src="https://www.youtube.com/embed/${ytId}" title="${m.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    } else if(/\.(mp4|webm|ogg)$/i.test(m.url)){
      player = `<div class="video-frame"><video src="${m.url}" controls style="width:100%;height:100%"></video></div>`;
    } else {
      player = `<div class="video-frame video-demo"><div>${materialThumbHtml(m)}</div></div>`;
    }
  } else if(m.type==='pdf' || m.type==='slide'){
    player = `<div class="doc-preview" style="background:${meta.bg}">
      <div style="text-align:center"><div style="font-size:64px">${meta.icon}</div>
      <b style="display:block;margin-top:8px">${meta.label} · ${m.pages?m.pages+' páginas':m.slides?m.slides+' slides':'documento'}</b>
      <small style="color:var(--mu);font-size:12px">Pré-visualização de demonstração</small></div>
    </div>`;
  } else {
    player = `<div class="doc-preview" style="background:${meta.bg}">
      <div style="text-align:center"><div style="font-size:48px">🔗</div>
      <b style="display:block;margin-top:8px">${(m.url||'').replace(/^https?:\/\//,'').split('/')[0]||'Link externo'}</b>
      <a href="${m.url}" target="_blank" class="btn sm" style="margin-top:12px">Abrir link</a></div>
    </div>`;
  }
  return `<div style="margin:-24px -24px 0;padding:24px 24px 0">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <span class="chip" style="background:${meta.color}22;color:${meta.color}">${meta.icon} ${meta.label}</span>
      <span style="cursor:pointer;color:var(--mu);font-size:20px" onclick="cm()">✕</span>
    </div>
    ${player}
    <h3 style="margin:16px 0 4px;font-size:18px">${m.title}</h3>
    <p class="sub" style="margin:0 0 4px">${m.teacher} · ${m.topic} · ${m.views||0} visualizações</p>
    <p style="margin:8px 0 16px">${m.description||''}</p>
    ${(m.comments&&m.comments.length)?`<div style="border-top:1px solid var(--bd);padding-top:12px">
      <b style="font-size:13px">Comentários (${m.comments.length})</b>
      ${m.comments.map(c=>`<div class="row"><div class="av">${c.author[0]}</div><div class="gr"><b>${c.author}</b><small>${c.text} · ${c.date}</small></div></div>`).join('')}
    </div>`:''}
    <div class="inp" style="padding:12px 0 0;border:0"><input id="mc" placeholder="Adicionar comentário…" onkeydown="if(event.key=='Enter')sendMatComment('${m.id}')"><span class="btn sm" onclick="sendMatComment('${m.id}')">Enviar</span></div>
  </div>`;
}

async function sendMatComment(id){
  const v = ($('#mc')||{}).value;
  if(!v || !v.trim()) return toast('Digite um comentário');
  try{
    const updated = await API.addMaterialComment(id, D.me.nick, v.trim());
    _matCache.set(id, updated);
    toast('Comentário enviado ✅');
    cm(); modal(materialViewerHtml(updated));
  }catch(e){ toast('Erro ao comentar'); }
}

/* ================= COMPOSER (teacher) ================= */
function materialComposerModal(classId, opts={}){
  const cls = opts.classObj;
  modal(`
    <h3>Novo material${cls?' · '+cls.subject:''}</h3>
    <label class="l">Tipo</label>
    <div class="chk" style="margin-bottom:8px">
      ${Object.entries(MATERIAL_META).map(([k,v],i)=>`
        <label style="cursor:pointer">
          <input type="radio" name="mtype" value="${k}" ${i===0?'checked':''} onchange="updateComposerHint()">
          ${v.icon} ${v.label}
        </label>`).join('')}
    </div>
    <label class="l">Título</label>
    <input class="fi" id="mt" placeholder="Ex.: Funções do 2º grau — aula completa">
    <label class="l">Descrição</label>
    <textarea class="fi" id="md" rows="2" placeholder="O que o estudante vai encontrar?"></textarea>
    <label class="l">URL do material</label>
    <input class="fi" id="mu" placeholder="https://youtube.com/watch?v=…">
    <p class="sub" style="font-size:11px;margin-top:4px" id="mhint">Cole o link do YouTube, Vimeo ou URL do arquivo.</p>
    <div class="grid g11">
      <div><label class="l">Tópico</label><input class="fi" id="mtp" placeholder="Ex.: Funções" value="Geral"></div>
      <div><label class="l">Fixar no topo?</label>
        <label style="display:flex;gap:8px;align-items:center;padding:10px;background:var(--bg);border-radius:10px;cursor:pointer">
          <input type="checkbox" id="mpin"> <span>📌 Sim</span>
        </label>
      </div>
    </div>
    <br>
    <span class="btn" onclick="saveMaterial('${classId}')">Publicar material</span>
    <span class="btn gh" onclick="cm()">Cancelar</span>
  `);
}
function updateComposerHint(){
  const t = (document.querySelector('input[name=mtype]:checked')||{}).value || 'video';
  const hint = {
    video:'Cole o link do YouTube ou URL direta (.mp4).',
    pdf:'Cole a URL do PDF hospedado.',
    link:'Cole a URL externa (Khan Academy, artigo etc).',
    slide:'Cole a URL da apresentação (Google Slides, PDF).'
  }[t];
  const el = $('#mhint'); if(el) el.textContent = hint;
}
async function saveMaterial(classId){
  const type = (document.querySelector('input[name=mtype]:checked')||{}).value || 'video';
  const title = $('#mt').value.trim();
  const description = $('#md').value.trim();
  const url = $('#mu').value.trim();
  const topic = $('#mtp').value.trim() || 'Geral';
  const pinned = $('#mpin').checked;
  if(!title) return toast('Dê um título ao material');
  if((type==='video'||type==='link') && !url) return toast('Cole a URL do material');
  try{
    const m = await API.createMaterial({classId,type,title,description,url,topic,pinned,teacher:'Prof. Carlos Lima'});
    cacheMaterials([m]);
    cm();
    toast('Material publicado ✅');
    redrawPage();
  }catch(e){ toast('Erro ao publicar'); }
}