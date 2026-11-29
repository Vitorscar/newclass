const $=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2400)};
const modal=h=>{document.body.insertAdjacentHTML('beforeend',`<div class="modalbg" id="mb" onclick="if(event.target.id=='mb')cm()"><div class="modal">${h}</div></div>`)};
const cm=()=>{const m=$('#mb');m&&m.remove()};

const S={open:false,room:'geral',cat:'Todas',lib:'',ctab:'Feed',ff:'Para você',dmu:'clara.m',f1:'Todas',f2:'Todas',sel:null,av:'Quadro',af:'Todos',addc:null,kid:0,et:'Leitura',cal:'Semana',drafts:{},att:0};

(function loadPersist(){try{
  const s=JSON.parse(localStorage.getItem('nc_S')||'{}');for(const k in s)if(k in S)S[k]=s[k];
  const d=JSON.parse(localStorage.getItem('nc_D')||'{}');for(const k in d)if(k in D)D[k]=d[k];
}catch(e){}})();

function savePersist(){try{
  localStorage.setItem('nc_S',JSON.stringify(S));
  localStorage.setItem('nc_D',JSON.stringify({mv:D.mv,chk:D.chk,subs:D.subs,acts:D.acts,com:D.com,gd:D.gd,rep:D.rep,entries:D.entries,audit:D.audit,mtg:D.mtg,q:D.q,msgs:D.msgs,posts:D.posts,me:D.me,bc:D.bc,notif:D.notif,pf:D.pf}));
}catch(e){}}

const chip=(c,t)=>`<span class="chip c-${c}">${t}</span>`;
const stat=(i,b,n,l)=>`<div class="card stat"><div class="ic" style="background:${b}">${i}</div><div><b>${n}</b><span>${l}</span></div></div>`;
const empty=t=>`<div class="empty">📭<br>${t}</div>`;
const sub=(a,n='Ana Souza')=>D.subs.find(s=>s.a==a.id&&s.n==n);
const stt=a=>{const s=sub(a);return s?(s.st=='corrigida'?'Corrigida':'Entregue'):(a.dn<25?'Atrasada':'Pendente')};
const CC={Pendente:'wn',Entregue:'pr',Corrigida:'ok',Atrasada:'er'};
const mine=()=>D.acts.filter(a=>a.cl.includes('3º B'));
const actRow=a=>{const s=stt(a);return `<div class="row click" onclick="go('atvd',${a.id})"><div class="gr"><b>${a.t}</b><small>${a.s} · entrega ${a.due} · ${a.pts} pts</small></div>${chip(CC[s],s)}</div>`};
const getTab=d=>new URLSearchParams(location.search).get('tab')||d;
const qs=k=>new URLSearchParams(location.search).get(k);
const ini=n=>n[0].toUpperCase();
const vOk=e=>e[4]=='Válido'||e[4]=='Manual';
const lg=a=>{D.audit.unshift(['25/11 agora','Gestão CEMSO',a]);savePersist()};
const hm=()=>{const m=430+D.entries.length;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const tbl=(h,r)=>`<div class="scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(c=>`<tr>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')||`<tr><td colspan=${h.length}>${empty('Nenhum registro.')}</td></tr>`}</table></div>`;

/* ============ RENDER (sync + async) ============ */
let PAGE_RENDER = null;
const loadingHtml = () => `<div class="loading"><div class="spinner"></div><div>Carregando…</div></div>`;
const errorHtml = (e) => `<div class="error-box"><b>Algo deu errado.</b><br><small>${(e&&e.message)||e}</small><br><br><span class="btn sm gh" onclick="redrawPage()">Tentar de novo</span></div>`;

async function renderView(fn, ...args){
  // ✅ BUG FIX 1: guarda a função para redrawPage funcionar em clicks de aba
  if(typeof fn !== 'function'){
    console.error('❌ renderView recebeu:', fn);
    $('#view').innerHTML = `<div class="error-box"><b>View não encontrada</b><br><small>Verifique se o .js da tela carregou</small></div>`;
    return;
  }
  PAGE_RENDER = fn;
  $('#view').innerHTML = loadingHtml();
  try{
    const html = await fn(...args);
    if(typeof html === 'string'){
      $('#view').innerHTML = html;
    } else if(html === undefined){
      // função legada que setou innerHTML direto — não sobrescrever
      console.warn('renderView: view não retornou string (modo legado)');
    } else {
      console.error('renderView: retorno inválido:', typeof html, html);
      $('#view').innerHTML = errorHtml('A view não retornou HTML');
    }
  }catch(e){
    console.error('renderView erro:', e);
    $('#view').innerHTML = errorHtml(e);
  }
}
function setPageRender(fn){ PAGE_RENDER = fn; redrawPage(); }
function redrawPage(){ if(PAGE_RENDER) renderView(PAGE_RENDER); }

/* ============ NAVEGAÇÃO ============ */
const PAGE={
  student:{home:'home.html',learn:'learn.html',com:'community.html',agenda:'agenda.html',perfil:'perfil.html',sala:'sala.html',atvd:'atvd.html',id:'id.html'},
  teacher:{home:'home.html',turmas:'turmas.html',plan:'plan.html',connect:'connect.html',agenda:'agenda.html',mais:'mais.html'},
  inst:{home:'home.html',pessoas:'pessoas.html',estr:'estr.html',com:'com.html',rel:'rel.html',adm:'adm.html'},
  family:{home:'home.html',est:'est.html',acomp:'acomp.html',agenda:'agenda.html',com:'com.html',perfil:'perfil.html'},
  admin:{home:'home.html',insts:'insts.html',ops:'ops.html',fin:'fin.html',cfg:'cfg.html'}
};
const TABALIAS={
  student:{lib:['learn','Materiais'],prog:['learn','Desempenho'],salas:['learn','Minhas salas'],atv:['learn','Atividades']},
  teacher:{lib:['plan','Materiais'],criar:['plan','Criar atividade'],corr:['plan','Correções'],acomp:['mais','Acompanhamento']},
  inst:{entrada:['adm','NEWCLASS ID'],resp:['adm','Responsáveis'],audit:['adm','Auditoria'],turmas:['estr','Turmas']},
  family:{atv:['acomp','Atividades'],prog:['acomp','Desempenho'],entrada:['acomp','Entrada']},
  admin:{sup:['ops','Suporte'],novo:['insts','Nova instituição']}
};
function go(page,param){
  const role=document.body.dataset.role;
  if(TABALIAS[role]&&TABALIAS[role][page]){const [p,t]=TABALIAS[role][page];page=p;if(param==null)param=t}
  const url=(PAGE[role]&&PAGE[role][page])||page+'.html';
  if(page=='sala'){window.location.href=url+'?i='+(param||0);return}
  if(page=='atvd'){window.location.href=url+'?id='+(param||1);return}
  window.location.href=url+(param?'?tab='+encodeURIComponent(param):'');
}
function switchRole(r){window.location.href='../'+r+'/home.html'}

function shell(role,active,title){
  document.body.dataset.role=role;
  const r=R[role];
  document.getElementById('sidebar').innerHTML=`
    <div class="logo"><div class="lg">N</div><div><b>NEWCLASS</b><small>${role=='admin'?'Administração central':'CEMSO · piloto'}</small></div></div>
    <nav class="nav">${r.m.map(m=>`<a href="${m[3]}" class="${active==m[0]?'on':''}"><span>${m[1]}</span>${m[2]}</a>`).join('')}</nav>
    <div class="foot"><a href="../index.html">Sair</a></div>`;
  const it=r.m.find(x=>x[0]==active);
  document.getElementById('topbar').innerHTML=`
    <div><h1>${title||(it?it[2]:'NEWCLASS')}</h1><p class="sub">${r.u} · ${r.n}</p></div>
    <div class="who"><select class="sel" onchange="switchRole(this.value)">${Object.entries(R).map(([k,v])=>`<option value="${k}" ${k==role?'selected':''}>${v.n}</option>`).join('')}</select><div class="av">${r.u[0]}</div></div>`;
}