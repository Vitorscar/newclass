// js/schedule.js — utilidades de cronograma
const DOW_LABELS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const NOTICE_TYPES = {
  avaliacao: {icon:'📝', label:'Avaliação'},
  trabalho:  {icon:'📋', label:'Trabalho'},
  material:  {icon:'📚', label:'Material'},
  evento:    {icon:'🎯', label:'Evento'},
  lembrete:  {icon:'🔔', label:'Lembrete'}
};

function isoToDow(iso){
  const [y,m,d] = iso.split('-').map(Number);
  const dow = new Date(y, m-1, d).getDay();
  return dow === 0 ? 7 : dow;
}
function fmtISO(iso){
  const [y,m,d] = iso.split('-').map(Number);
  const dt = new Date(y, m-1, d);
  return `${DOW_LABELS[dt.getDay()]}, ${String(d).padStart(2,'0')}/${String(m).padStart(2,'0')}`;
}
function nextDates(n=7, fromISO){
  const base = fromISO ? new Date(...fromISO.split('-').map((v,i)=>i===1?+v-1:+v)) : new Date();
  const out=[];
  for(let i=0;i<n;i++){
    const dt = new Date(base); dt.setDate(dt.getDate()+i);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
    out.push({iso, label: fmtISO(iso), dow: isoToDow(iso)});
  }
  return out;
}

// "Hoje" — no protótipo é fixo para os dados fictícios baterem.
// Em produção use new Date().
const NC_TODAY = (()=>{
  const iso = '2026-11-25';
  return {iso, dow: isoToDow(iso), label: fmtISO(iso), now: '08:00'};
})();
function makeToday(iso){ return {iso, dow: isoToDow(iso), label: fmtISO(iso), now: new Date().toTimeString().slice(0,5)}; }

function classStatus(s, now=NC_TODAY.now){
  if(now < s.start) return 'next';
  if(now >= s.start && now < s.end) return 'now';
  return 'past';
}