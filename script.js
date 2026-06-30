const recordsEl   = document.getElementById('records');
const filtersEl   = document.getElementById('filters');
const searchEl    = document.getElementById('search');
const emptyEl     = document.getElementById('emptyState');
const countEl     = document.getElementById('resultCount');

let alleEintraege = [];
let aktiverFilter = 'Alle';

init();

async function init(){
  try{
    const res = await fetch('bans.json');
    const data = await res.json();
    alleEintraege = data.eintraege || [];
  }catch(err){
    recordsEl.innerHTML = `<p class="empty">Bann-Daten konnten nicht geladen werden. Prüfe, ob <code>bans.json</code> vorhanden ist.</p>`;
    console.error(err);
    return;
  }

  buildFilters();
  render();

  searchEl.addEventListener('input', render);
}

function buildFilters(){
  const kategorien = ['Alle', ...new Set(alleEintraege.map(e => e.kategorie))];
  filtersEl.innerHTML = '';
  kategorien.forEach(kat => {
    const btn = document.createElement('button');
    btn.className = 'chip';
    btn.type = 'button';
    btn.textContent = kat;
    btn.setAttribute('aria-pressed', kat === aktiverFilter ? 'true' : 'false');
    btn.addEventListener('click', () => {
      aktiverFilter = kat;
      [...filtersEl.children].forEach(c => c.setAttribute('aria-pressed', c === btn ? 'true' : 'false'));
      render();
    });
    filtersEl.appendChild(btn);
  });
}

function istAbgelaufen(eintrag){
  if (eintrag.dauer.toLowerCase() === 'permanent') return false;
  const tageMatch = eintrag.dauer.match(/(\d+)/);
  if (!tageMatch) return false;
  const tage = parseInt(tageMatch[1], 10);
  const start = new Date(eintrag.datum);
  const ende = new Date(start);
  ende.setDate(ende.getDate() + tage);
  return new Date() > ende;
}

function render(){
  const suchbegriff = searchEl.value.trim().toLowerCase();

  const gefiltert = alleEintraege.filter(e => {
    const matchKategorie = aktiverFilter === 'Alle' || e.kategorie === aktiverFilter;
    const matchSuche = !suchbegriff || [e.name, e.id, e.aktenzeichen, e.grund]
      .join(' ').toLowerCase().includes(suchbegriff);
    return matchKategorie && matchSuche;
  });

  countEl.textContent = `${gefiltert.length} ${gefiltert.length === 1 ? 'Akte' : 'Akten'} gefunden`;
  emptyEl.hidden = gefiltert.length !== 0;

  recordsEl.innerHTML = gefiltert.map(e => {
    const abgelaufen = istAbgelaufen(e);
    const stampClass = e.dauer.toLowerCase() === 'permanent' ? 'perma' : (abgelaufen ? 'expired' : 'temp');
    const stampText = e.dauer.toLowerCase() === 'permanent' ? 'Permanent' : (abgelaufen ? 'Abgelaufen' : e.dauer);

    return `
      <article class="record ${abgelaufen ? 'expired' : ''}">
        <div class="record-case">${escapeHtml(e.aktenzeichen)}</div>
        <div class="record-main">
          <h2 class="record-name">${escapeHtml(e.name)} <span class="record-id">${escapeHtml(e.id)}</span></h2>
          <p class="record-reason">${escapeHtml(e.grund)}</p>
          <div class="record-meta">
            <span><b>Datum:</b> ${escapeHtml(e.datum)}</span>
            <span><b>Admin:</b> ${escapeHtml(e.admin)}</span>
            <span><b>Kategorie:</b> ${escapeHtml(e.kategorie)}</span>
          </div>
        </div>
        <div class="record-stamp ${stampClass}">${escapeHtml(stampText)}</div>
      </article>
    `;
  }).join('');
}

function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}
