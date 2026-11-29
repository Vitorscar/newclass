Object.assign(S,{pmap:false});
const BC=['Atrasado','Esta semana','Próximas','Concluído'];
const BCL={Atrasado:'#e5484d','Esta semana':'#e8960c','Próximas':'#5b4bf0','Concluído':'#1a9d5c'};
const TC={Atividade:'#5b4bf0',Prova:'#e5484d',Evento:'#0f9d8a',Plantão:'#e8960c',Lembrete:'#666e84'};
const bItems=()=>[...(S.role=='teacher'?D.acts:mine()).map(a=>({id:'a'+a.id,t:a.t,tp:'Atividade',dn:a.dn,due:a.due,s:a.s,act:a})),...D.bc];
const bDone=c=>c.act&&S.role!='teacher'&&sub(c.act);
const bCol=c=>D.mv[c.id]||(bDone(c)?'Concluído':c.dn<25?'Atrasado':c.dn<=32?'Esta semana':'Próximas');
const bCk=c=>D.chk[c.id]||(D.chk[c.id]=c.act?[['Ler as instruções',0],['Resolver',0],['Enviar',bDone(c)?1:0]]:[]);

const kcard=c=>{const ck=bCk(c),done=ck.filter(x=>x[1]).length,pc=ck.length?Math.round(done/ck.length*100):0;
  return `<div class="kd" draggable="true" data-id="${c.id}" style="border-left-color:${TC[c.tp]}"
    ondragstart="event.dataTransfer.setData('text/plain',this.dataset.id);this.style.opacity=.4"
    ondragend="this.style.opacity=1" onclick="kopen('${c.id}')">
    <div class="kl" style="background:${TC[c.tp]}"></div>
    <div class="kt">${c.t}</div>
    ${ck.length?`<div class="bar" style="height:5px;margin:6px 0"><i style="width:${pc}%;background:${pc==100?'#1a9d5c':TC[c.tp]}"></i></div>`:''}
    <div class="km"><span>🕒 ${c.due}</span>${c.s?`<span>📚 ${c.s}</span>`:''}${ck.length?`<span>☑ ${done}/${ck.length}</span>`:''}<span style="color:${TC[c.tp]}">● ${c.tp}</span></div>
  </div>`};

function board(){
  const all=bItems(),its=all.filter(c=>S.af=='Todos'||c.tp==S.af);
  const wk=all.filter(c=>c.dn>=26&&c.dn<=28&&bCol(c)!='Concluído').length;
  const done=all.filter(c=>bCol(c)=='Concluído').length;
  const pct=all.length?Math.round(done/all.length*100):0;
  return `
  <div class="bfilters">
    <b style="font-size:16px">🗂️ Quadro da Agenda</b>
    <span class="chip c-mu">${done}/${all.length} concluídos · ${pct}%</span>
    <span class="sp"></span>
    ${['Todos','Atividade','Prova','Evento','Plantão','Lembrete'].map(f=>`<span class="btn sm ${S.af==f?'':'gh'}" onclick="setAf('${f}')">${f}</span>`).join('')}
    <span class="btn sm gh" onclick="setAv('Calendário')">📅 Ver calendário</span>
  </div>
  ${wk>=3?`<div class="alert">⚠️ Sobrecarga: ${wk} compromissos entre 26 e 28/11. Arraste os cartões para redistribuir os prazos.</div>`:''}
  <div class="boardwrap"><div class="kb">
    ${BC.map(k=>{const l=its.filter(c=>bCol(c)==k).sort((a,b)=>a.dn-b.dn);
      return `<div class="kc" data-col="${k}"
        ondragover="event.preventDefault();this.classList.add('drop')"
        ondragleave="this.classList.remove('drop')"
        ondrop="event.preventDefault();this.classList.remove('drop');const id=event.dataTransfer.getData('text/plain');if(id)moveTo(id,'${k}')">
        <div class="kh" style="border-color:${BCL[k]}"><b>${k}</b><span class="ct">${l.length}</span></div>
        ${l.map(kcard).join('')||'<p class="sub" style="font-size:12px;text-align:center;padding:6px 0">Solte cartões aqui</p>'}
        ${S.addc==k?`<input class="fi" id="nc" placeholder="Título do cartão…" style="margin-top:6px" onkeydown="if(event.key=='Enter')addCard('${k}');if(event.key=='Escape'){setAddc(null)}"><div style="margin-top:6px;display:flex;gap:6px"><span class="btn sm" onclick="addCard('${k}')">Adicionar</span><span class="btn sm gh" onclick="setAddc(null)">✕</span></div>`:`<div class="ka" onclick="setAddc('${k}')">+ Adicionar cartão</div>`}
      </div>`;}).join('')}
  </div></div>`;
}
function calendar(){
  const days=['Seg 24','Ter 25','Qua 26','Qui 27','Sex 28'],h=['08h','09h','10h','14h','15h'];
  const E={'0-0':['Matemática','#e8e4ff'],'1-1':['PROVA Física','#fde0e1'],'2-3':['Plantão Mat.','#d9f5e6'],'3-0':['Entrega História','#fdecc8'],'4-0':['Entrega Lista 1','#fdecc8'],'4-2':['Simulado','#dff3ff'],'2-1':['Redação','#fdecc8']};
  return `<div class="bfilters"><b style="font-size:16px">📅 Calendário · Nov 2026</b><span class="sp"></span><span class="btn sm gh" onclick="setAv('Quadro')">🗂️ Ver quadro</span></div>
  <div class="card scroll"><div class="cal"><div></div>${days.map(d=>`<div class="d">${d}</div>`).join('')}${h.map((x,r)=>`<div class="t">${x}</div>${days.map((_,c)=>{const e=E[c+'-'+r];return `<div class="cell">${e?`<div class="ev" style="background:${e[1]}">${e[0]}</div>`:''}</div>`}).join('')}`).join('')}</div></div>`;
}
function agendaT(){return S.av=='Calendário'?calendar():board()}
function setAf(f){S.af=f;savePersist();redrawPage()}
function setAv(v){S.av=v;savePersist();redrawPage()}
function setAddc(k){S.addc=k;savePersist();redrawPage();if(k)setTimeout(()=>{const e=$('#nc');e&&e.focus()},0)}

function moveTo(id,k){
  const c=bItems().find(x=>x.id==id);D.mv[id]=k;
  if(c&&!c.act){const dn={Atrasado:24,'Esta semana':28,'Próximas':36,'Concluído':25}[k];c.dn=dn;c.due=dn<=30?dn+'/11':String(dn-30).padStart(2,'0')+'/12';}
  if(c&&c.act&&S.role=='student'&&k=='Concluído'&&!sub(c.act))toast('Organização pessoal: a entrega continua pendente em Aprender');
  else toast('Cartão movido para "'+k+'" ✅');
  savePersist();redrawPage();
}
function addCard(k){
  const v=($('#nc')||{}).value;if(!v||!v.trim())return toast('Digite um título para o cartão');
  const dn={Atrasado:24,'Esta semana':28,'Próximas':36,'Concluído':25}[k]||36,id='c'+Date.now();
  D.bc.push({id,t:v.trim(),tp:'Lembrete',dn,due:dn<=30?dn+'/11':String(dn-30).padStart(2,'0')+'/12'});
  D.mv[id]=k;S.addc=null;savePersist();toast('Cartão criado ✅');redrawPage();
}
function kopen(id){
  const c=bItems().find(x=>x.id==id);if(!c)return;cm();
  const ck=bCk(c),p=ck.length?Math.round(ck.filter(x=>x[1]).length/ck.length*100):0;
  modal(`<div class="kl" style="background:${TC[c.tp]};width:100%"></div>
    <h3 style="display:block;margin:6px 0">${c.t}</h3>
    <p class="sub">${chip('pr',c.tp)} 🕒 ${c.due}${c.s?' · '+c.s:''} · coluna <b>${bCol(c)}</b></p>
    ${ck.length?`<div class="bar" style="margin:8px 0"><i style="width:${p}%"></i></div>`:''}
    ${ck.map((x,i)=>`<label class="kchk" style="cursor:pointer"><input type="checkbox" ${x[1]?'checked':''} onchange="tg('${id}',${i})"><span class="gr">${x[0]}</span></label>`).join('')}
    <div class="inp" style="padding:8px 0"><input id="ci2" placeholder="Novo item da checklist" onkeydown="if(event.key=='Enter')addCk('${id}')"><span class="btn sm" onclick="addCk('${id}')">+</span></div>
    <p class="sub">Mover para:</p>
    <div class="kmove">${BC.map(k=>`<span class="btn sm ${bCol(c)==k?'':'gh'}" onclick="cm();moveTo('${id}','${k}')">${k}</span>`).join('')}</div><br>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${c.act&&S.role=='student'?`<span class="btn" onclick="cm();go('atvd',${c.act.id})">Abrir atividade</span>`:''}
      ${!c.act?`<span class="btn er" onclick="delC('${id}')">Excluir</span>`:''}
      <span class="btn gh" onclick="cm()">Fechar</span>
    </div>`);
}
function tg(id,i){const c=bItems().find(x=>x.id==id),k=bCk(c);k[i][1]=k[i][1]?0:1;savePersist();redrawPage();kopen(id)}
function addCk(id){const v=$('#ci2').value.trim();if(!v)return toast('Digite o item');bCk(bItems().find(x=>x.id==id)).push([v,0]);savePersist();redrawPage();kopen(id)}
function delC(id){D.bc=D.bc.filter(x=>x.id!=id);savePersist();cm();toast('Cartão excluído');redrawPage()}