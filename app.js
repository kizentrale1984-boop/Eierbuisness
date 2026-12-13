/* Eierbusiness – App */
{
const EB = window.EB;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NF = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const NF0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
const eur = n => NF.format(Number(n) || 0);
const eurS = n => (n > 0 ? '+' : n < 0 ? '−' : '') + NF.format(Math.abs(Number(n) || 0));
const eurK = n => Math.abs(n) >= 1000 ? NF0.format(n) + ' €' : NF.format(n).replace(',00', '');
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const MONL = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const fdate = ds => { if (!ds) return ''; const [y, m, d] = ds.split('-'); return d + '.' + m + '.' + y; };
const fshort = ds => { const [, m, d] = ds.split('-'); return +d + '. ' + MON[+m - 1]; };
const today = () => EB.todayStr();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isFinite(n) ? Math.round(n * 100) / 100 : NaN; };
const numStr = n => (n == null || n === '' || isNaN(n)) ? '' : String(n).replace('.', ',');

const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M15.5 9.3A6 6 0 1 1 9.3 15.5"/>',
  papa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  chart: '<path d="M3 21h18"/><rect x="5" y="11" width="3" height="7" rx="1"/><rect x="10.5" y="6" width="3" height="12" rx="1"/><rect x="16" y="13" width="3" height="5" rx="1"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  egg: '<path d="M12 3c-3.6 0-6.5 5.4-6.5 10a6.5 6.5 0 0 0 13 0C18.5 8.4 15.6 3 12 3z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  bag: '<path d="M6 7h12l1 13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
  leaf: '<path d="M5 21c0-9 6-15 15-16-1 9-7 15-15 16z"/><path d="M5 21 14 12"/>',
  dots: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  check: '<path d="M5 12.5 10 17.5 19 7"/>',
  l: '<path d="M15 6l-6 6 6 6"/>', r: '<path d="M9 6l6 6-6 6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', ul: '<path d="M12 15V3M7 8l5-5 5 5M4 21h16"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  hist: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
  hen: '<path d="M7 20h10M9 20c-3 0-5-3-5-6 0-2 1-3 3-3l1-4a3 3 0 0 1 6 0v1l2 1-2 1c3 1 5 3 5 6 0 2-2 4-4 4"/>'
};
const ic = (k, cls) => `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24">${P[k]}</svg>`;
const CATS = [['Hühnerfutter', 'bag'], ['Einstreu', 'leaf'], ['Neue Hühner', 'egg'], ['Sonstige Ausgaben', 'dots']];
const catIcon = c => (CATS.find(x => x[0] === c) || CATS[3])[1];
const KIND = {
  bar: { t: 'Bargeld', ic: 'cash', cls: '', col: 'einnahmen' },
  paypal: { t: 'PayPal', ic: 'phone', cls: 'pp', col: 'einnahmen' },
  eigen: { t: 'Eigenverbrauch Familie', ic: 'egg', cls: 'gold', col: 'einnahmen' },
  kosten: { t: 'Ausgabe von Papa', ic: 'bag', cls: 'neg', col: 'papa' },
  entnahme: { t: 'Entnahme aus der Kasse', ic: 'down', cls: '', col: 'papa' },
  offen: { t: 'Offene Zahlung', ic: 'pin', cls: 'gold', col: 'offen' },
  hist: { t: 'Historischer Wochengewinn', ic: 'hist', cls: 'mute', col: 'historie' }
};

/* ---------- Speicher ---------- */
const COLS = { einnahmen: 'inc', papa: 'papa', offen: 'offen', oma: 'oma', historie: 'hist' };
const S = { inc: {}, papa: {}, offen: {}, oma: {}, hist: {}, cfg: {} };
const store = { mode: 'loading', db: null, ready: {}, stale: false, ro: false };
const LS = 'eierbuedchen-lokal-v1';
const PWA = !!window.EB_PWA;
const LB = 'eierbuedchen-letztes-backup';
const lastBackup = () => { try { return localStorage.getItem(LB) || ''; } catch (e) { return ''; } };
const markBackup = () => { try { localStorage.setItem(LB, today()); } catch (e) {} };
let persistAsked = false;

function seedLocal() {
  const h = [[41, 112.5], [42, 113.5], [43, 70.5], [44, 154.5], [45, 70], [46, 93], [47, 60.5], [48, 44]];
  h.forEach(([w, p]) => S.hist['2026-W' + w] = { id: '2026-W' + w, key: '2026-W' + w, profit: p });
  S.papa['start-huehnerfutter'] = { id: 'start-huehnerfutter', kind: 'kosten', cat: 'Hühnerfutter', note: 'Übertrag aus Google Sheets', amount: 1439, date: '2026-11-29', created: '2026-11-29T00:00:00Z' };
}
function loadLocal() {
  let ok = false;
  try { const d = JSON.parse(localStorage.getItem(LS) || 'null'); if (d) { Object.assign(S, d); ok = true; } } catch (e) {}
  if (!ok) { if (PWA) store.welcome = true; else { seedLocal(); saveLocal(); } }
}
function saveLocal() {
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { toast('Speichern auf dem Gerät fehlgeschlagen'); }
  if (!persistAsked && navigator.storage && navigator.storage.persist) { persistAsked = true; navigator.storage.persist().catch(() => {}); }
}

async function initStore() {
  let db = null;
  try { if (window.claude && typeof window.claude.use === 'function') db = await window.claude.use('db'); } catch (e) { db = null; }
  if (!db) { store.mode = 'local'; loadLocal(); renderAll(); return; }
  store.db = db; store.mode = 'db';
  const timer = setTimeout(() => { if (!allReady()) { store.stale = true; renderBanner(); } }, 10000);
  const done = () => { if (allReady()) { clearTimeout(timer); store.stale = false; } };
  for (const [col, key] of Object.entries(COLS)) {
    db.collection(col).onSnapshot(snap => {
      const m = {}; snap.docs.forEach(d => { m[d.id] = Object.assign({}, d.data(), { id: d.id }); });
      S[key] = m;
      if (!snap.metadata.fromCache) store.ready[col] = true;
      done(); scheduleRender();
    }, err => { store.ready[col] = true; store.err = err && err.code; done(); renderBanner(); });
  }
  db.doc('config/main').onSnapshot(snap => {
    S.cfg = snap.exists ? Object.assign({}, snap.data()) : {};
    if (!snap.metadata.fromCache) store.ready.config = true;
    done(); scheduleRender();
  }, () => { store.ready.config = true; done(); });
}
const allReady = () => [...Object.keys(COLS), 'config'].every(c => store.ready[c]);
let rq = 0;
function scheduleRender() { if (rq) return; rq = requestAnimationFrame(() => { rq = 0; renderAll(); }); }

async function put(col, obj) {
  obj = JSON.parse(JSON.stringify(obj));
  if (store.mode === 'db') {
    try { await store.db.collection(col).doc(obj.id).set(obj); return true; }
    catch (e) { return fail(e); }
  }
  S[COLS[col]][obj.id] = obj; saveLocal(); renderAll(); return true;
}
async function del(col, id) {
  if (store.mode === 'db') {
    try { await store.db.collection(col).doc(id).delete(); return true; }
    catch (e) { return fail(e); }
  }
  delete S[COLS[col]][id]; saveLocal(); renderAll(); return true;
}
async function putCfg(cfg) {
  if (store.mode === 'db') {
    try { await store.db.doc('config/main').set(cfg); return true; } catch (e) { return fail(e); }
  }
  S.cfg = cfg; saveLocal(); renderAll(); return true;
}
function fail(e) {
  const c = e && e.code;
  if (c === 'invalid_argument') { store.ro = true; toast('Keine Schreibrechte für diese App'); }
  else if (c === 'quota_exceeded') toast('Speicher voll – bitte alte Einträge löschen');
  else toast('Speichern fehlgeschlagen – bitte erneut versuchen');
  renderBanner(); return false;
}

/* ---------- Berechnung ---------- */
let R = null;
function calc() {
  R = EB.compute({
    inc: Object.values(S.inc), papa: Object.values(S.papa), offen: Object.values(S.offen),
    oma: S.oma, hist: Object.values(S.hist), cfg: S.cfg
  }, today());
  return R;
}
const weekOf = key => R.byKey[key] || Object.assign(EB.weekInfo(key), { bar: 0, paypal: 0, eigen: 0, oma: 0, hist: null, income: 0, profit: 0, entries: [], omaEligible: false, omaActive: false, omaDefault: R.cfg.omaAmount });
const wl = key => 'KW ' + EB.parseKey(key).w;
const wrange = key => { const r = EB.weekRange(key); return fshort(r.from) + ' – ' + fshort(r.to); };

/* ---------- UI-Zustand ---------- */
const TABS = [['start', 'Start', 'home'], ['einnahmen', 'Einnahmen', 'coins'], ['papa', 'Papa', 'papa'], ['kunden', 'Kunden', 'pin'], ['auswertung', 'Statistik', 'chart']];
const ui = { tab: 'start', mode: '8w', week: null, year: null, filter: 'all', month: 'all', lastTab: null };
function route() {
  const h = location.hash.slice(1);
  ui.tab = [...TABS.map(t => t[0]), 'einstellungen'].includes(h) ? h : 'start';
  renderAll(true);
}
function go(tab) { if (location.hash.slice(1) === tab) { route(); } else location.hash = tab; window.scrollTo({ top: 0 }); }

/* ---------- Diagramme ---------- */
const charts = new Map();
const chartObs = new ResizeObserver(es => es.forEach(e => { const f = charts.get(e.target); if (f) f(); }));
function mountChart(el, draw) {
  let w = el.clientWidth;
  charts.set(el, () => { if (el.clientWidth !== w) { w = el.clientWidth; draw(el); } });
  chartObs.observe(el); draw(el);
}

function barChart(svg, items, opt) {
  opt = opt || {};
  const W = svg.clientWidth || 320, H = svg.clientHeight || 220;
  const padT = 24, padB = 26, n = items.length || 1;
  const max = Math.max(1, ...items.map(i => i.v)), min = Math.min(0, ...items.map(i => i.v));
  const span = max - min || 1, ih = H - padT - padB;
  const y = v => padT + (max - v) / span * ih;
  const gap = W / n, bw = Math.max(6, Math.min(46, gap * .62));
  const showVal = n <= 12;
  let s = `<defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ff0b8"/><stop offset="1" stop-color="#12a874" stop-opacity=".55"/></linearGradient><linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d58a"/><stop offset="1" stop-color="#c79a32" stop-opacity=".6"/></linearGradient><linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a7a" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a7a"/></linearGradient></defs>`;
  [max, max / 2].forEach(v => { if (v > 0) s += `<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(160,190,255,.08)" stroke-dasharray="3 5"/>`; });
  s += `<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="rgba(160,190,255,.22)"/>`;
  items.forEach((it, i) => {
    const cx = gap * i + gap / 2, y0 = y(0), yv = y(it.v);
    const h = Math.max(2, Math.abs(y0 - yv)), top = it.v >= 0 ? y0 - h : y0;
    const fill = it.v < 0 ? 'url(#gN)' : it.hi ? 'url(#gH)' : 'url(#gA)';
    s += `<rect class="bar${it.v < 0 ? ' n' : ''}" data-k="${esc(it.k || '')}" x="${cx - bw / 2}" y="${top}" width="${bw}" height="${h}" rx="${Math.min(8, bw / 3)}" fill="${fill}" style="animation-delay:${i * 30}ms"><title>${esc(it.l)}: ${esc(eur(it.v))}</title></rect>`;
    if (it.k) s += `<rect data-k="${esc(it.k)}" x="${gap * i}" y="0" width="${gap}" height="${H}" fill="transparent" class="bar-hit" style="cursor:pointer"/>`;
    if (showVal && (gap > 34 || i % 2 === 0) || it.hi) s += `<text class="val" x="${cx}" y="${it.v >= 0 ? top - 6 : y0 - 6}" text-anchor="middle">${esc(eurK(it.v))}</text>`;
    const every = Math.ceil(n / Math.max(1, Math.floor(W / 40)));
    if (i % every === 0 || i === n - 1) s += `<text x="${cx}" y="${H - 6}" text-anchor="middle"${it.cur ? ' style="fill:#3ee0a1;font-weight:600"' : ''}>${esc(it.l)}</text>`;
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = s;
}
function lineChart(svg, items) {
  const W = svg.clientWidth || 320, H = svg.clientHeight || 220, padT = 26, padB = 26, padX = 8, n = items.length;
  if (!n) { svg.innerHTML = ''; return; }
  const max = Math.max(1, ...items.map(i => i.v)), min = Math.min(0, ...items.map(i => i.v)), span = max - min || 1;
  const x = i => n === 1 ? W / 2 : padX + i * (W - 2 * padX - 40) / (n - 1);
  const y = v => padT + (max - v) / span * (H - padT - padB);
  const pts = items.map((it, i) => [x(i), y(it.v)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  let s = `<defs><linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ee0a1" stop-opacity=".35"/><stop offset="1" stop-color="#3ee0a1" stop-opacity="0"/></linearGradient></defs>`;
  s += `<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="rgba(160,190,255,.22)"/>`;
  s += `<path d="${d} L${pts[n - 1][0]} ${y(0)} L${pts[0][0]} ${y(0)} Z" fill="url(#gL)"/>`;
  s += `<path d="${d}" fill="none" stroke="#3ee0a1" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const every = Math.ceil(n / Math.max(1, Math.floor(W / 46)));
  items.forEach((it, i) => {
    s += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${i === n - 1 ? 5 : 3}" fill="${i === n - 1 ? '#3ee0a1' : '#0d1527'}" stroke="#3ee0a1" stroke-width="2"/>`;
    if (it.k) s += `<rect data-k="${esc(it.k)}" x="${pts[i][0] - 14}" y="0" width="28" height="${H}" fill="transparent" style="cursor:pointer"/>`;
    if (i % every === 0 || i === n - 1) s += `<text x="${pts[i][0]}" y="${H - 6}" text-anchor="middle">${esc(it.l)}</text>`;
  });
  s += `<text class="val" x="${pts[n - 1][0]}" y="${pts[n - 1][1] - 10}" text-anchor="middle">${esc(eurK(items[n - 1].v))}</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = s;
}

/* ---------- Bausteine ---------- */
function rowHTML(e, kind) {
  const K = KIND[kind];
  let title = K.t, sub = fdate(e.date) + ' · ' + wl(EB.isoWeek(e.date).key), amt = eur(e.amount), cls = 'pos', icn = K.ic, icls = K.cls;
  if (kind === 'eigen') sub = (e.packs || 0) + ' × ' + eur(e.price) + ' · ' + sub;
  if (kind === 'kosten') { title = e.cat || 'Ausgabe'; icn = catIcon(e.cat); amt = '+' + eur(e.amount); cls = 'negc'; }
  if (kind === 'entnahme') { title = 'Entnahme aus der Kasse'; amt = '−' + eur(e.amount); cls = 'pos'; }
  if (e.note) sub = e.note + ' · ' + sub;
  return `<button class="row" data-edit="${esc(kind)}" data-id="${esc(e.id)}"><span class="ic ${icls}">${ic(icn)}</span><span class="t"><b>${esc(title)}</b><span>${esc(sub)}</span></span><span class="a ${cls}">${esc(amt)}</span></button>`;
}
function stmtHTML(w, interactive) {
  const omaLine = w.hist != null
    ? `<div class="sl"><span class="n">${ic('hist')}Gewinn laut Google Sheets</span><span class="v">${esc(eur(w.hist))}</span></div>`
    : '';
  const oma = w.omaEligible || w.omaSkipped
    ? `<div class="sl${w.omaActive ? '' : ' off'}"><span class="n">${ic('gift')}Oma-Paket${w.omaActive ? '' : ' (ausgesetzt)'}</span><span class="v negc">−${esc(eur(w.omaDefault))}</span></div>`
    : (w.hist != null ? '' : `<div class="sl off"><span class="n">${ic('gift')}Oma-Paket (noch nicht fällig)</span><span class="v">${esc(eur(0))}</span></div>`);
  return `<div class="stmt">${omaLine}
    <div class="sl"><span class="n">${ic('cash')}Bargeld</span><span class="v">${esc(eur(w.bar))}</span></div>
    <div class="sl"><span class="n">${ic('phone')}PayPal</span><span class="v">${esc(eur(w.paypal))}</span></div>
    <div class="sl"><span class="n">${ic('egg')}Eigenverbrauch Familie</span><span class="v">${esc(eur(w.eigen))}</span></div>
    ${oma}
  </div>
  <div class="total${w.profit < 0 ? ' neg' : ''}"><span>WOCHENGEWINN</span><b class="${w.profit < 0 ? 'negc' : 'pos'}">${esc(eur(w.profit))}</b></div>
  ${interactive && (w.omaEligible || w.omaSkipped) ? `<div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="minibtn" data-oma="${esc(w.key)}">Oma-Paket anpassen</button></div>` : ''}
  ${w.hist != null ? '<p class="note">Historische Woche: Der Gewinn stammt aus der Tabelle und enthält das Oma-Paket bereits. Neue Buchungen in dieser Woche werden addiert.</p>' : ''}`;
}

/* ---------- Seiten ---------- */
function vStart() {
  const cur = weekOf(R.cur), prev = weekOf(EB.addWeeks(R.cur, -1));
  const Y = EB.isoWeek(today()).y, ys = EB.yearStats(R, Y);
  const d = Math.round((cur.profit - prev.profit) * 100) / 100;
  return `
  <section class="card hero" data-week="${esc(cur.key)}" style="cursor:pointer">
    <div class="glow"></div>
    <div class="lbl">Wochengewinn · ${esc(wl(cur.key))} · ${esc(wrange(cur.key))}</div>
    <div class="big num ${cur.profit < 0 ? 'negc' : ''}">${esc(eur(cur.profit))}</div>
    <span class="pill${d < 0 ? ' neg' : ''}">${ic(d < 0 ? 'down' : 'trend')}${esc(eurS(d))} ggü. ${esc(wl(prev.key))}</span>
    <div class="chips">
      <div class="chip">Bar<b>${esc(eur(cur.bar))}</b></div>
      <div class="chip">PayPal<b>${esc(eur(cur.paypal))}</b></div>
      <div class="chip">Familie<b>${esc(eur(cur.eigen))}</b></div>
      <div class="chip">Oma<b>−${esc(eur(cur.oma))}</b></div>
    </div>
  </section>
  <div class="grid">
    <button class="tile" data-go="auswertung"><span class="ic">${ic('trend')}</span><span class="lbl">Jahresgewinn ${Y}</span><span class="v">${esc(eur(ys.profit))}</span><span class="s">${ys.weeks.length} Wochen</span></button>
    <button class="tile" data-go="einnahmen"><span class="ic">${ic('cash')}</span><span class="lbl">Bargeld ${Y}</span><span class="v">${esc(eur(ys.bar))}</span><span class="s">Woche: ${esc(eur(cur.bar))}</span></button>
    <button class="tile" data-go="einnahmen"><span class="ic pp">${ic('phone')}</span><span class="lbl">PayPal ${Y}</span><span class="v">${esc(eur(ys.paypal))}</span><span class="s">Woche: ${esc(eur(cur.paypal))}</span></button>
    <button class="tile" data-go="kunden"><span class="ic gold">${ic('pin')}</span><span class="lbl">Offene Kundenschulden</span><span class="v">${esc(eur(R.offen.sum))}</span><span class="s">${R.offen.count} offen · ${R.offen.packs} Pakete</span></button>
    <button class="tile wide" data-go="papa"><span class="ic neg">${ic('papa')}</span><span style="flex:1;display:flex;flex-direction:column"><span class="lbl">Schulden bei Papa</span><span class="s">Ausgaben ${esc(eur(R.debt.kosten))} − zurückgezahlt ${esc(eur(R.debt.entnahmen))}</span></span><span class="v negc">${esc(eur(R.debt.saldo))}</span></button>
  </div>
  <section class="card">
    <div class="hd"><h2>Gewinnentwicklung</h2>
      <div class="seg" role="tablist">${[['8w', '8 Wochen'], ['m', 'Monate'], ['y', 'Jahr']].map(([k, t]) => `<button data-mode="${k}" class="${ui.mode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    </div>
    <svg class="chart" id="mainChart"></svg>
    <div class="sum3" id="mainSum"></div>
    <p class="note">Tippe auf einen Balken, um die Wochenabrechnung zu sehen.</p>
  </section>
  <section class="card"><div class="hd"><h2>Letzte Buchungen</h2><button class="minibtn" data-go="einnahmen">Alle</button></div>
    <div class="list">${recent(6) || '<div class="empty">Noch keine Buchungen. Tippe auf +, um zu starten.</div>'}</div>
  </section>`;
}
function recent(n) {
  const all = [...Object.values(S.inc).map(e => [e, e.kind]), ...Object.values(S.papa).map(e => [e, e.kind === 'entnahme' ? 'entnahme' : 'kosten'])];
  all.sort((a, b) => (b[0].date || '').localeCompare(a[0].date || '') || String(b[0].created || '').localeCompare(String(a[0].created || '')));
  return all.slice(0, n).map(([e, k]) => rowHTML(e, k)).join('');
}
function drawMain() {
  const svg = $('#mainChart'); if (!svg) return;
  const Y = EB.isoWeek(today()).y, ys = EB.yearStats(R, Y);
  let items = [], sum = '';
  if (ui.mode === '8w') {
    for (let i = 7; i >= 0; i--) { const k = EB.addWeeks(R.cur, -i), w = weekOf(k); items.push({ k, l: 'KW' + EB.parseKey(k).w, v: w.profit, cur: i === 0 }); }
    const tot = items.reduce((a, b) => a + b.v, 0), best = items.reduce((a, b) => b.v > a.v ? b : a, items[0]);
    items.forEach(i => i.hi = i === best && best.v > 0);
    sum = `<div>Summe<b>${esc(eur(tot))}</b></div><div>Ø Woche<b>${esc(eur(tot / 8))}</b></div><div>Beste<b>${esc(best.l.replace('KW', 'KW '))}</b></div>`;
    mountChart(svg, el => barChart(el, items));
  } else if (ui.mode === 'm') {
    const ms = ys.months.filter(m => m.weeks);
    items = ms.map(m => ({ k: 'm:' + m.key, l: MON[m.m - 1], v: m.profit }));
    const best = items.reduce((a, b) => (!a || b.v > a.v) ? b : a, null);
    if (best) best.hi = true;
    sum = `<div>Monate<b>${ms.length}</b></div><div>Ø Monat<b>${esc(eur(ms.length ? ys.profit / ms.length : 0))}</b></div><div>Bester<b>${esc(best ? best.l : '–')}</b></div>`;
    mountChart(svg, el => barChart(el, items));
  } else {
    let run = 0;
    items = ys.weeks.map(w => { run += w.profit; return { k: w.key, l: 'KW' + w.w, v: Math.round(run * 100) / 100 }; });
    sum = `<div>Jahr ${Y}<b>${esc(eur(ys.profit))}</b></div><div>Wochen<b>${ys.weeks.length}</b></div><div>Ø Woche<b>${esc(eur(ys.weeks.length ? ys.profit / ys.weeks.length : 0))}</b></div>`;
    mountChart(svg, el => lineChart(el, items));
  }
  $('#mainSum').innerHTML = sum;
}

function vEinnahmen() {
  if (!ui.week) ui.week = R.cur;
  const w = weekOf(ui.week);
  const Y = EB.isoWeek(today()).y, ys = EB.yearStats(R, Y);
  const tot = ys.bar + ys.paypal, pb = tot ? ys.bar / tot * 100 : 50;
  const months = [...new Set(Object.values(S.inc).map(e => e.date.slice(0, 7)))].sort().reverse();
  let list = Object.values(S.inc).filter(e => (ui.filter === 'all' || e.kind === ui.filter) && (ui.month === 'all' || e.date.slice(0, 7) === ui.month));
  list.sort((a, b) => b.date.localeCompare(a.date) || String(b.created || '').localeCompare(String(a.created || '')));
  const lsum = list.reduce((a, e) => a + Math.round(e.amount * 100), 0) / 100;
  const entries = w.entries.slice().sort((a, b) => a.date.localeCompare(b.date));
  return `
  <section class="card">
    <div class="hd" style="margin-bottom:4px"><h2>Wochenabrechnung</h2>${ui.week !== R.cur ? '<button class="minibtn" data-wk="now">Aktuelle Woche</button>' : ''}</div>
    <div class="wnav"><button class="iconbtn" data-wk="-1" aria-label="Vorherige Woche">${ic('l')}</button><div class="k"><b>${esc(wl(w.key))} · ${w.y}</b><span>${esc(wrange(w.key))}</span></div><button class="iconbtn" data-wk="1" aria-label="Nächste Woche">${ic('r')}</button></div>
    ${stmtHTML(w, true)}
    ${entries.length ? `<details style="margin-top:12px"><summary>${entries.length} Buchung${entries.length > 1 ? 'en' : ''} in dieser Woche ›</summary><div class="list">${entries.map(e => rowHTML(e, e.kind)).join('')}</div></details>` : ''}
  </section>
  <div class="btns" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <button class="btn" data-new="bar">${ic('cash')}Bar</button>
    <button class="btn" data-new="paypal">${ic('phone')}PayPal</button>
    <button class="btn" data-new="eigen">${ic('egg')}Familie</button>
  </div>
  <section class="card">
    <div class="hd"><h2>Bargeld vs. PayPal ${Y}</h2><span class="pill mute">Gesamt ${esc(eur(tot + ys.eigen))}</span></div>
    <div class="kpi" style="margin-top:0"><div>Bargeld<b>${esc(eur(ys.bar))}</b></div><div>PayPal<b style="color:var(--pp)">${esc(eur(ys.paypal))}</b></div><div>Eigenverbrauch<b style="color:var(--gold)">${esc(eur(ys.eigen))}</b></div><div>Oma-Pakete<b class="negc">−${esc(eur(ys.oma))}</b></div></div>
    <div class="ratio">${tot ? `<i style="width:${pb}%;background:var(--acc)"></i><i style="width:${100 - pb}%;background:var(--pp)"></i>` : ''}</div>
    <div class="legend"><span><i class="dot" style="background:var(--acc)"></i>Bar ${tot ? Math.round(pb) : 0} %</span><span><i class="dot" style="background:var(--pp)"></i>PayPal ${tot ? 100 - Math.round(pb) : 0} %</span></div>
    <p class="note">Ohne historische Wochen KW 41–48 (dort gibt es keine Aufteilung).</p>
  </section>
  <section class="card">
    <div class="hd"><h2>Buchungen</h2><span class="lbl">${list.length} · ${esc(eur(lsum))}</span></div>
    <div class="filters">${[['all', 'Alle'], ['bar', 'Bargeld'], ['paypal', 'PayPal'], ['eigen', 'Familie']].map(([k, t]) => `<button class="fchip${ui.filter === k ? ' on' : ''}" data-filter="${k}">${t}</button>`).join('')}
      <select class="fsel" id="monthSel" aria-label="Monat"><option value="all">Alle Monate</option>${months.map(m => `<option value="${esc(m)}"${ui.month === m ? ' selected' : ''}>${esc(MONL[+m.slice(5) - 1] + ' ' + m.slice(0, 4))}</option>`).join('')}</select></div>
    <div class="list">${list.map(e => rowHTML(e, e.kind)).join('') || '<div class="empty">Keine Einträge für diesen Filter.</div>'}</div>
  </section>`;
}

function vPapa() {
  const D = R.debt, max = Math.max(1, ...Object.values(D.byCat), D.entnahmen);
  const hist = D.history.slice().reverse();
  return `
  <section class="card hero" style="background:radial-gradient(120% 120% at 100% 0%,rgba(255,122,122,.18),transparent 55%),linear-gradient(160deg,#2a1420,#0c1a2c 60%,#0b1424);border-color:rgba(255,122,122,.2)">
    <div class="lbl">Schulden bei Papa</div>
    <div class="big num">${esc(eur(D.saldo))}</div>
    <span class="pill mute">Ausgaben ${esc(eur(D.kosten))} − Rückzahlungen ${esc(eur(D.entnahmen))}</span>
  </section>
  <div class="btns">
    <button class="btn red" data-new="kosten">${ic('up')}Papa hat bezahlt</button>
    <button class="btn pri" data-new="entnahme">${ic('down')}Geld aus Kasse</button>
  </div>
  <section class="card">
    <div class="hd"><h2>So setzt sich die Schuld zusammen</h2></div>
    ${CATS.map(([c, k]) => { const v = D.byCat[c] || 0; return `<div class="hbar"><span>${esc(c.replace(' Ausgaben', ''))}</span><span class="tr"><i style="width:${v / max * 100}%;background:var(--neg)"></i></span><span class="vv">${esc(eur(v))}</span></div>`; }).join('')}
    <div class="hbar"><span>Entnahmen</span><span class="tr"><i style="width:${D.entnahmen / max * 100}%;background:var(--acc)"></i></span><span class="vv pos">−${esc(eur(D.entnahmen))}</span></div>
    <div class="total neg" style="margin-top:12px"><span>OFFENE SCHULD</span><b>${esc(eur(D.saldo))}</b></div>
    <p class="note">Papas Ausgaben erhöhen die Schuld. Geld, das Papa aus der Eierkasse nimmt, ist eine Rückzahlung und senkt sie. Beides ändert den Wochengewinn nicht.</p>
  </section>
  <section class="card">
    <div class="hd"><h2>Verlauf</h2><span class="lbl">${hist.length} Buchungen</span></div>
    <div class="list">${hist.map(({ e, bal }) => {
      const k = e.kind === 'entnahme' ? 'entnahme' : 'kosten';
      return rowHTML(e, k).replace('</span></button>', `<small>Stand ${esc(eur(bal))}</small></span></button>`);
    }).join('') || '<div class="empty">Noch keine Buchungen.</div>'}</div>
  </section>`;
}

function vKunden() {
  const all = Object.values(S.offen).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const open = all.filter(o => !o.paid), done = all.filter(o => o.paid);
  const row = o => `<div class="row" style="cursor:default"><span class="badge">${esc(o.addr || '?')}</span><button class="t" data-edit="offen" data-id="${esc(o.id)}" style="text-align:left"><b>${esc((o.packs || 0) + ' Paket' + ((o.packs || 0) == 1 ? '' : 'e'))} · ${esc(eur(o.amount))}</b><span>${esc(fdate(o.date))}${o.note ? ' · ' + esc(o.note) : ''}${o.paid && o.paidDate ? ' · bezahlt am ' + esc(fdate(o.paidDate)) : ''}</span></button>
    ${o.paid ? `<button class="minibtn" data-paid="${esc(o.id)}" data-v="0">Wieder offen</button>` : `<button class="btn pri" style="min-height:40px;border-radius:12px;font-size:14px" data-paid="${esc(o.id)}" data-v="1">${ic('check')}Bezahlt</button>`}</div>`;
  return `
  <section class="card hero" style="background:radial-gradient(120% 120% at 100% 0%,rgba(233,196,106,.2),transparent 55%),linear-gradient(160deg,#2a2412,#0c1a2c 60%,#0b1424);border-color:rgba(233,196,106,.2)">
    <div class="lbl">Offene Kundenzahlungen</div>
    <div class="big num">${esc(eur(R.offen.sum))}</div>
    <span class="pill mute">${R.offen.count} offen · ${R.offen.packs} Pakete</span>
  </section>
  <button class="btn pri full" data-new="offen" style="margin-bottom:14px">${ic('pin')}Offene Zahlung eintragen</button>
  <section class="card"><div class="hd"><h2>Offen</h2></div><div class="list">${open.map(row).join('') || '<div class="empty">Alles bezahlt. Sehr gut!</div>'}</div></section>
  ${done.length ? `<section class="card"><details><summary>Erledigt (${done.length}) ›</summary><div class="list">${done.map(row).join('')}</div></details></section>` : ''}
  <p class="note">Wenn eine offene Zahlung beglichen wird, landet das Geld normalerweise in der Kasse und wird beim nächsten Zählen als Bargeld erfasst. „Bezahlt“ markiert den Eintrag nur als erledigt.</p>`;
}

function vAuswertung() {
  const years = [...new Set(R.weeks.map(w => w.y))].sort();
  if (!ui.year || !years.includes(ui.year)) ui.year = years[years.length - 1] || EB.isoWeek(today()).y;
  const ys = EB.yearStats(R, ui.year), ms = ys.months.filter(m => m.weeks);
  const bestW = ys.weeks.reduce((a, b) => (!a || b.profit > a.profit) ? b : a, null);
  const bestM = ms.reduce((a, b) => (!a || b.profit > a.profit) ? b : a, null);
  const maxBP = Math.max(1, ...ms.map(m => m.bar + m.paypal));
  return `
  ${years.length > 1 ? `<div class="filters">${years.map(y => `<button class="fchip${ui.year === y ? ' on' : ''}" data-year="${y}">${y}</button>`).join('')}</div>` : ''}
  <section class="card hero">
    <div class="glow"></div>
    <div class="lbl">Gesamtgewinn ${ui.year}</div>
    <div class="big num">${esc(eur(ys.profit))}</div>
    <div class="kpi">
      <div>Ø pro Woche<b>${esc(eur(ys.weeks.length ? ys.profit / ys.weeks.length : 0))}</b></div>
      <div>Wochen<b>${ys.weeks.length}</b></div>
      <div>Beste Woche<b>${bestW ? esc(wl(bestW.key) + ' · ' + eur(bestW.profit)) : '–'}</b></div>
      <div>Bester Monat<b>${bestM ? esc(MON[bestM.m - 1] + ' · ' + eur(bestM.profit)) : '–'}</b></div>
    </div>
  </section>
  <section class="card"><div class="hd"><h2>Gewinn nach Kalenderwochen</h2></div><div class="scrollx"><svg class="chart" id="wChart" style="min-width:${Math.max(280, ys.weeks.length * 30)}px"></svg></div><p class="note">Tippe auf eine Woche für die Abrechnung. Gold = beste Woche.</p></section>
  <section class="card"><div class="hd"><h2>Gewinn nach Monaten</h2></div><svg class="chart" id="mChart" style="height:190px"></svg>
    <table><thead><tr><th>Monat</th><th class="r">Gewinn</th><th class="r">ggü. Vormonat</th></tr></thead><tbody>
    ${ms.map((m, i) => { const pv = i ? ms[i - 1].profit : null, d = pv == null ? null : Math.round((m.profit - pv) * 100) / 100; return `<tr><td>${esc(MONL[m.m - 1])}</td><td class="r num">${esc(eur(m.profit))}</td><td class="r ${d == null ? '' : d < 0 ? 'negc' : 'pos'}">${d == null ? '–' : esc(eurS(d))}</td></tr>`; }).join('') || '<tr><td colspan="3" class="empty">Keine Daten</td></tr>'}
    </tbody></table></section>
  <section class="card"><div class="hd"><h2>Bargeld und PayPal je Monat</h2></div>
    ${ms.map(m => `<div class="hbar"><span>${esc(MON[m.m - 1])}</span><span class="tr"><i style="width:${m.bar / maxBP * 100}%;background:var(--acc);border-radius:99px 0 0 99px"></i><i style="width:${m.paypal / maxBP * 100}%;background:var(--pp);border-radius:0 99px 99px 0"></i></span><span class="vv">${esc(eur(m.bar + m.paypal))}</span></div>`).join('')}
    <div class="legend" style="margin-top:8px"><span><i class="dot" style="background:var(--acc)"></i>Bar ${esc(eur(ys.bar))}</span><span><i class="dot" style="background:var(--pp)"></i>PayPal ${esc(eur(ys.paypal))}</span></div>
    <p class="note">Historische Wochen (KW 41–48) haben keine Aufteilung in Bar und PayPal und erscheinen hier mit 0 €.</p>
  </section>
  <section class="card"><div class="hd"><h2>Kumulierter Gewinn</h2></div><svg class="chart" id="cChart" style="height:190px"></svg></section>`;
}
function drawAusw() {
  const ys = EB.yearStats(R, ui.year), ms = ys.months.filter(m => m.weeks);
  const bestW = ys.weeks.reduce((a, b) => (!a || b.profit > a.profit) ? b : a, null);
  const wi = ys.weeks.map(w => ({ k: w.key, l: 'KW' + w.w, v: w.profit, hi: bestW && w.key === bestW.key && w.profit > 0, cur: w.key === R.cur }));
  const bestM = ms.reduce((a, b) => (!a || b.profit > a.profit) ? b : a, null);
  const mi = ms.map(m => ({ k: 'm:' + m.key, l: MON[m.m - 1], v: m.profit, hi: m === bestM && m.profit > 0 }));
  let run = 0; const ci = ys.weeks.map(w => { run += w.profit; return { k: w.key, l: 'KW' + w.w, v: Math.round(run * 100) / 100 }; });
  const a = $('#wChart'), b = $('#mChart'), c = $('#cChart');
  if (a) mountChart(a, el => barChart(el, wi));
  if (b) mountChart(b, el => barChart(el, mi));
  if (c) mountChart(c, el => lineChart(el, ci));
}

function vEinstellungen() {
  const c = R.cfg;
  const hist = Object.values(S.hist).sort((a, b) => a.key.localeCompare(b.key));
  const hsum = hist.reduce((a, h) => a + Math.round(h.profit * 100), 0) / 100;
  const st = store.mode === 'db'
    ? `<div class="banner ok">${ic('cloud')}<span>Deine Daten liegen in der Datenbank dieses Claude-Artifacts. Sie bleiben beim Schließen erhalten und sind auf jedem Gerät gleich, auf dem du mit deinem Claude-Konto angemeldet bist.</span></div>`
    : PWA ? `<div class="banner ok">${ic('cloud')}<span>Deine Daten liegen sicher auf diesem Handy und funktionieren auch ohne Internet. Sie gehen verloren, wenn die App deinstalliert oder der Speicher gelöscht wird. Mach deshalb jede Woche ein Backup${lastBackup() ? ' (zuletzt am ' + esc(fdate(lastBackup())) + ')' : ''}.</span></div>`
    : `<div class="banner">${ic('cloud')}<span>Lokaler Modus: Die Daten liegen nur in diesem Browser. Öffne die App in Claude, damit sie sicher in der Datenbank gespeichert werden, und mach regelmäßig ein Backup.</span></div>`;
  return `
  <section class="card"><div class="hd"><h2>Einstellungen</h2></div>
    <form id="cfgForm">
      <div class="two"><div class="fld"><label for="cOma">Oma-Paket pro Woche (€)</label><input id="cOma" inputmode="decimal" value="${esc(numStr(c.omaAmount))}"></div>
      <div class="fld"><label for="cPrice">Preis pro Eierpaket (€)</label><input id="cPrice" inputmode="decimal" value="${esc(numStr(c.packPrice))}"></div></div>
      <div class="fld"><label for="cStart">Oma-Paket automatisch ab Woche</label><input id="cStart" type="week" value="${esc(c.omaStartWeek)}"><span class="lbl">Wochen davor stammen aus der Tabelle und enthalten das Oma-Paket schon.</span></div>
      <button class="btn pri full" type="submit">Einstellungen speichern</button>
    </form>
  </section>
  <section class="card"><div class="hd"><h2>Speicher und Datensicherung</h2></div>
    ${st}
    <div class="btns" style="margin-bottom:10px">
      <button class="btn" id="exDl">${ic('dl')}Backup laden</button>
      <button class="btn" id="exCopy">${ic('copy')}Backup kopieren</button>
    </div>
    ${PWA && navigator.canShare ? `<button class="btn pri full" id="exShare" style="margin-bottom:14px">${ic('ul')}Backup teilen (Drive, WhatsApp, Mail)</button>` : ''}
    <div class="fld"><label for="imFile">Backup wiederherstellen (JSON-Datei)</label><input id="imFile" type="file" accept="application/json,.json"></div>
    <div class="fld"><label for="imText">… oder Backup-Text einfügen</label><textarea id="imText" placeholder='{"app":"eierbuedchen", …}'></textarea></div>
    <button class="btn full" id="imGo">${ic('ul')}Prüfen und wiederherstellen</button>
    <p class="note">Beim Wiederherstellen werden alle aktuellen Daten durch das Backup ersetzt. Vorher wird angezeigt, was im Backup steckt.</p>
  </section>
  <section class="card"><div class="hd"><h2>Historische Wochengewinne</h2><span class="lbl">Summe ${esc(eur(hsum))}</span></div>
    <div class="list">${hist.map(h => `<button class="row" data-edit="hist" data-id="${esc(h.id)}"><span class="ic mute">${ic('hist')}</span><span class="t"><b>${esc(wl(h.key))} · ${esc(h.key.slice(0, 4))}</b><span>${esc(wrange(h.key))}</span></span><span class="a">${esc(eur(h.profit))}</span></button>`).join('') || '<div class="empty">Keine historischen Daten.</div>'}</div>
    <button class="btn full ghost" data-new="hist" style="margin-top:8px">${ic('hist')}Historische Woche hinzufügen</button>
    <p class="note">Diese Werte stammen aus Google Sheets. Sie zählen nur für Gewinn und Diagramme, nicht als Bargeld- oder PayPal-Einnahmen.</p>
  </section>
  <section class="card"><div class="hd"><h2>So rechnet die App</h2></div>
    <p style="margin:0;color:#c9d3e4;font-size:15px">Wochengewinn = Bargeld + PayPal + Eigenverbrauch − Oma-Paket. Kalenderwochen nach ISO 8601 (Montag bis Sonntag). Eine Woche zählt zu dem Monat, in dem ihr Donnerstag liegt.</p>
  </section>`;
}

/* ---------- Erster Start (installierte App) ---------- */
function vWelcome() {
  return `<section class="card hero"><div class="glow"></div>
    <div class="lbl">Willkommen</div><div class="big num" style="font-size:34px">Eierbusiness</div>
    <p style="margin:0;color:#c9d3e4">Übernimm deine Daten mit einem Backup aus der bisherigen Version, oder starte leer.</p></section>
  <section class="card"><div class="hd"><h2>Backup übernehmen</h2></div>
    <div class="fld"><label for="wFile">Backup-Datei (.json) wählen</label><input id="wFile" type="file" accept="application/json,.json"></div>
    <div class="fld"><label for="wText">… oder Backup-Text einfügen</label><textarea id="wText"></textarea></div>
    <button class="btn pri full" id="wGo">${ic('ul')}Backup übernehmen</button></section>
  <button class="btn full ghost" id="wEmpty">Ohne Daten starten</button>`;
}
function bindWelcome() {
  $('#wFile').onchange = ev => { const f = ev.target.files[0]; if (f) f.text().then(t => { $('#wText').value = t; toast('Datei geladen'); }); };
  $('#wGo').onclick = async () => {
    let b; try { b = JSON.parse($('#wText').value); } catch (e) { return toast('Das ist kein gültiges Backup'); }
    if (!b || b.app !== 'eierbuedchen' || !b.data) return toast('Das ist kein Eierbusiness-Backup');
    store.welcome = false; await doImport(b.data);
  };
  $('#wEmpty').onclick = () => { store.welcome = false; S.cfg = Object.assign({}, EB.DEFAULT_CFG); saveLocal(); renderAll(true); };
}

/* ---------- Rendern ---------- */
function renderTabs() {
  $('#tabs').innerHTML = TABS.map(([k, t, i]) => `<button data-go="${k}" class="${ui.tab === k ? 'on' : ''}" aria-label="${t}">${ic(i)}<span>${t}</span></button>`).join('');
}
let installEv = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; renderBanner(); });
window.addEventListener('appinstalled', () => { installEv = null; renderBanner(); toast('Eierbusiness wurde installiert'); });
function renderBanner() {
  let h = '';
  if (PWA && installEv) {
    $('#banner').innerHTML = `<button class="banner ok" id="instBtn" style="width:100%;text-align:left">${ic('dl')}<span><b>Als App installieren</b> – tippe hier, dann erscheint Eierbusiness mit eigenem Icon auf dem Startbildschirm.</span></button>`;
    $('#instBtn').onclick = async () => { const ev = installEv; installEv = null; ev.prompt(); try { await ev.userChoice; } catch (e) {} renderBanner(); };
    return;
  }
  if (store.mode === 'local' && PWA) {
    const lb = lastBackup(), days = lb ? Math.round((Date.parse(today()) - Date.parse(lb)) / 864e5) : null;
    const hasData = Object.keys(S.inc).length + Object.keys(S.papa).length + Object.keys(S.hist).length > 0;
    if (!store.welcome && hasData && (days == null || days >= 7) && ui.tab !== 'einstellungen') h = `<button class="banner" data-go="einstellungen" style="width:100%;text-align:left">${ic('dl')}<span>${days == null ? 'Noch kein Backup gemacht.' : 'Letztes Backup vor ' + days + ' Tagen.'} Tippe hier und sichere deine Daten.</span></button>`;
  }
  else if (store.mode === 'local') h = `<div class="banner">${ic('cloud')}<span>Lokaler Modus: Daten nur in diesem Browser. Für sichere Speicherung die App in Claude öffnen.</span></div>`;
  else if (store.stale) h = `<div class="banner">${ic('cloud')}<span>Die Datenbank antwortet gerade nicht. Angezeigte Werte sind evtl. nicht aktuell.</span></div>`;
  else if (store.ro) h = `<div class="banner">${ic('cloud')}<span>Nur Ansicht: Mit diesem Zugang können keine Änderungen gespeichert werden.</span></div>`;
  $('#banner').innerHTML = h;
}
let lastTab = null;
function renderAll(force) {
  renderTabs(); renderBanner();
  if (store.mode === 'loading' || (store.mode === 'db' && !allReady() && !store.stale && !Object.keys(S.hist).length && !Object.keys(S.papa).length)) return;
  if (store.welcome) { $('#view').innerHTML = vWelcome(); bindWelcome(); return; }
  calc();
  const cw = EB.isoWeek(today());
  $('#topsub').textContent = wl(R.cur) + ' · ' + wrange(R.cur) + ' ' + cw.y;
  const v = { start: vStart, einnahmen: vEinnahmen, papa: vPapa, kunden: vKunden, auswertung: vAuswertung, einstellungen: vEinstellungen }[ui.tab];
  const view = $('#view');
  // Eingaben in Einstellungen nicht überschreiben, während getippt wird
  if (ui.tab === 'einstellungen' && !force && view.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  charts.forEach((f, el) => chartObs.unobserve(el)); charts.clear();
  view.innerHTML = v();
  view.classList.toggle('anim', lastTab !== ui.tab);
  lastTab = ui.tab;
  if (ui.tab === 'start') drawMain();
  if (ui.tab === 'auswertung') drawAusw();
  if (ui.tab === 'einstellungen') bindSettings();
}

/* ---------- Sheet / Formulare ---------- */
let sheetState = null;
function openSheet(html, after) {
  const box = document.createElement('div');
  box.innerHTML = html;
  $('#sheetBody').replaceChildren(box);
  $('#scrim').classList.add('on'); $('#sheet').classList.add('on');
  $('#sheet').scrollTop = 0;
  if (after) after(box);
}
function closeSheet() { $('#scrim').classList.remove('on'); $('#sheet').classList.remove('on'); sheetState = null; }

function quickSheet() {
  const q = [['bar', 'Bargeld', 'Kasse gezählt', 'cash', ''], ['paypal', 'PayPal', 'Zahlung erhalten', 'phone', 'pp'], ['eigen', 'Familie', 'Eier entnommen', 'egg', 'gold'], ['offen', 'Offen', 'Nicht bezahlt', 'pin', 'gold'], ['kosten', 'Papa bezahlt', 'Schuld steigt', 'up', 'neg'], ['entnahme', 'Aus der Kasse', 'Schuld sinkt', 'down', '']];
  openSheet(`<h3>Neue Buchung</h3><p class="hint">Was möchtest du eintragen?</p><div class="quick">${q.map(([k, t, s, i, c]) => `<button data-new="${k}"><span class="ic ${c}">${ic(i)}</span><span>${t}<small>${s}</small></span></button>`).join('')}</div>`);
}

function formSheet(kind, id) {
  const K = KIND[kind], col = K.col;
  const src = id ? (col === 'einnahmen' ? S.inc : col === 'papa' ? S.papa : col === 'offen' ? S.offen : S.hist)[id] : null;
  const e = src ? Object.assign({}, src) : { date: today(), kind };
  const edit = !!src;
  if (kind === 'eigen' && !edit) { e.packs = 1; e.price = R.cfg.packPrice; e.amount = e.packs * e.price; }
  if (kind === 'kosten' && !edit) e.cat = 'Hühnerfutter';
  if (kind === 'offen' && !edit) { e.packs = 1; e.amount = R.cfg.packPrice; }
  if (kind === 'hist' && !edit) e.key = EB.addWeeks(Object.keys(S.hist).sort().pop() || R.cur, Object.keys(S.hist).length ? 1 : 0);
  sheetState = { kind, e, edit, autoAmt: !edit };
  const titles = { bar: 'Bargeld eintragen', paypal: 'PayPal-Zahlung', eigen: 'Eigenverbrauch Familie', kosten: 'Papa hat bezahlt', entnahme: 'Geld aus der Kasse', offen: 'Offene Zahlung', hist: 'Historische Woche' };
  const hints = { bar: 'Den gezählten Betrag aus der Kasse eintragen.', paypal: 'Einen PayPal-Eingang eintragen.', eigen: 'Eier, die wir selbst verbraucht und den Kindern bezahlt haben.', kosten: 'Erhöht die Schulden bei Papa.', entnahme: 'Rückzahlung an Papa. Senkt die Schulden, ist keine Betriebsausgabe.', offen: 'Ein Kunde hat noch nicht bezahlt.', hist: 'Gewinn einer Woche aus der alten Tabelle.' };
  let f = '';
  const dateF = `<div class="fld"><label for="fDate">Datum</label><input id="fDate" type="date" value="${esc(e.date)}" required><span class="help" id="kwHelp"></span></div>`;
  const amtF = (lbl) => `<div class="fld amt"><label for="fAmt">${lbl || 'Betrag (€)'}</label><input id="fAmt" inputmode="decimal" placeholder="0,00" value="${esc(numStr(e.amount))}" autocomplete="off"></div>`;
  const noteF = (lbl) => `<div class="fld"><label for="fNote">${lbl || 'Beschreibung (optional)'}</label><input id="fNote" value="${esc(e.note || '')}" maxlength="120"></div>`;
  const stepF = (lbl) => `<div class="fld"><label for="fPacks">${lbl}</label><div class="step"><button type="button" data-step="-1" aria-label="weniger">−</button><input id="fPacks" inputmode="numeric" value="${esc(e.packs)}"><button type="button" data-step="1" aria-label="mehr">+</button></div></div>`;
  if (kind === 'bar' || kind === 'paypal') f = amtF() + dateF + noteF();
  if (kind === 'eigen') f = stepF('Anzahl Eierpakete') + `<div class="two"><div class="fld"><label for="fPrice">Preis pro Paket (€)</label><input id="fPrice" inputmode="decimal" value="${esc(numStr(e.price))}"></div><div class="fld"><label>Gesamtbetrag</label><input id="fTotal" readonly tabindex="-1" style="font-family:'Inter Tight',Inter,sans-serif;font-weight:700;color:var(--acc)"></div></div>` + dateF + noteF();
  if (kind === 'kosten') f = `<div class="fld"><label>Kategorie</label><div class="cats">${CATS.map(([c, i]) => `<button type="button" class="cat${e.cat === c ? ' on' : ''}" data-cat="${esc(c)}">${ic(i)}${esc(c)}</button>`).join('')}</div></div>` + amtF() + noteF('Beschreibung') + dateF;
  if (kind === 'entnahme') f = amtF('Entnommener Betrag (€)') + `<div class="banner ok" id="prev" style="margin-top:-4px"></div>` + dateF + noteF();
  if (kind === 'offen') f = `<div class="fld"><label for="fAddr">Straße und Hausnummer</label><input id="fAddr" value="${esc(e.addr || '')}" placeholder="z. B. K-6" maxlength="40" autocapitalize="characters"></div>` + stepF('Offene Eierpakete') + amtF('Offener Betrag (€)') + dateF + noteF('Notiz (optional)');
  if (kind === 'hist') f = `<div class="fld"><label for="fWeek">Kalenderwoche</label><input id="fWeek" type="week" value="${esc(e.key)}"></div>` + amtF('Wochengewinn (€)');
  openSheet(`<h3>${edit ? esc(titles[kind].replace(' eintragen', '')) + ' bearbeiten' : titles[kind]}</h3><p class="hint">${hints[kind]}</p>
    <form id="eForm" novalidate>${f}
      ${kind === 'offen' && edit ? `<button type="button" class="tog${e.paid ? ' on' : ''}" id="fPaid">Bezahlt<span class="sw"></span></button>` : ''}
      <button class="btn pri full" type="submit">${ic('check')}${edit ? 'Änderungen speichern' : 'Speichern'}</button>
      ${edit ? `<button class="btn red full" type="button" id="fDel" style="margin-top:10px">${ic('trash')}Löschen</button>` : ''}
    </form>`, root => {
    const upd = () => {
      const d = root.querySelector('#fDate');
      if (d && d.value) { const k = EB.isoWeek(d.value).key; root.querySelector('#kwHelp').textContent = '→ ' + wl(k) + ' · ' + wrange(k); }
      if (kind === 'eigen') { const t = (num(root.querySelector('#fPacks').value) || 0) * (num(root.querySelector('#fPrice').value) || 0); root.querySelector('#fTotal').value = eur(t); }
      if (kind === 'entnahme') { const a = num(root.querySelector('#fAmt').value) || 0; const base = R.debt.saldo + (edit ? src.amount : 0); root.querySelector('#prev').innerHTML = `${ic('down')}<span>Schulden: ${esc(eur(base))} → <b>${esc(eur(base - a))}</b></span>`; }
    };
    root.addEventListener('input', ev => {
      if (kind === 'offen' && ev.target.id === 'fAmt') sheetState.autoAmt = false;
      if (kind === 'offen' && ev.target.id === 'fPacks' && sheetState.autoAmt) root.querySelector('#fAmt').value = numStr((num(ev.target.value) || 0) * R.cfg.packPrice);
      upd();
    });
    root.addEventListener('click', ev => {
      const st = ev.target.closest('[data-step]');
      if (st) { const i = root.querySelector('#fPacks'); i.value = Math.max(0, (parseInt(i.value) || 0) + +st.dataset.step); i.dispatchEvent(new Event('input', { bubbles: true })); }
      const ct = ev.target.closest('[data-cat]');
      if (ct) { sheetState.e.cat = ct.dataset.cat; root.querySelectorAll('.cat').forEach(b => b.classList.toggle('on', b === ct)); }
      if (ev.target.closest('#fPaid')) { sheetState.e.paid = !sheetState.e.paid; root.querySelector('#fPaid').classList.toggle('on', sheetState.e.paid); }
      const dl = ev.target.closest('#fDel');
      if (dl) {
        if (dl.dataset.sure) { del(col, id).then(ok => { if (ok) { toast('Gelöscht'); closeSheet(); } }); }
        else { dl.dataset.sure = '1'; dl.innerHTML = ic('trash') + 'Wirklich löschen? Nochmal tippen'; }
      }
    });
    root.querySelector('#eForm').addEventListener('submit', ev => { ev.preventDefault(); saveForm(root); });
    upd();
    const first = root.querySelector('#fAmt, #fAddr');
    if (first && !edit && kind !== 'eigen' && kind !== 'offen' && window.matchMedia('(pointer:fine)').matches) first.focus();
  });
}

async function saveForm(root) {
  const { kind, e, edit } = sheetState;
  const g = s => root.querySelector(s);
  const out = Object.assign({}, e);
  if (!out.id) out.id = kind === 'hist' ? null : uid();
  if (!out.created) out.created = new Date().toISOString();
  if (kind !== 'hist') {
    out.date = g('#fDate').value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(out.date)) return toast('Bitte ein Datum wählen');
    out.note = (g('#fNote') && g('#fNote').value.trim()) || '';
  }
  if (kind === 'eigen') {
    out.packs = parseInt(g('#fPacks').value) || 0; out.price = num(g('#fPrice').value);
    if (!(out.packs > 0) || !(out.price >= 0)) return toast('Bitte Anzahl und Preis prüfen');
    out.amount = Math.round(out.packs * out.price * 100) / 100;
  } else {
    out.amount = num(g('#fAmt').value);
    if (kind === 'hist') { if (isNaN(out.amount)) return toast('Bitte einen Betrag eingeben'); }
    else if (!(out.amount > 0)) return toast('Bitte einen Betrag über 0 eingeben');
  }
  if (kind === 'kosten') { out.cat = e.cat || 'Sonstige Ausgaben'; if (!out.note) return toast('Bitte eine kurze Beschreibung eingeben'); }
  if (kind === 'offen') {
    out.addr = g('#fAddr').value.trim().toUpperCase(); out.packs = parseInt(g('#fPacks').value) || 0;
    if (!out.addr) return toast('Bitte Straße/Hausnummer eingeben');
    out.paid = !!e.paid; if (out.paid && !out.paidDate) out.paidDate = today(); if (!out.paid) delete out.paidDate;
  }
  if (kind === 'hist') {
    const k = g('#fWeek').value; if (!EB.parseKey(k)) return toast('Bitte eine Kalenderwoche wählen');
    if (edit && e.id !== k) await del('historie', e.id);
    out.id = k; out.key = k; out.profit = out.amount; delete out.amount; delete out.date; delete out.kind; delete out.created;
  }
  if (KIND[kind].col !== 'historie') out.kind = kind;
  const ok = await put(KIND[kind].col, out);
  if (ok) { toast(edit ? 'Gespeichert' : 'Gebucht · ' + (out.date ? wl(EB.isoWeek(out.date).key) : wl(out.key))); closeSheet(); }
}

function omaSheet(key) {
  const w = weekOf(key), ov = S.oma[key] || {};
  sheetState = { oma: key, skip: !!ov.skip };
  openSheet(`<h3>Oma-Paket · ${esc(wl(key))}</h3><p class="hint">Oma bekommt jede Woche ein Paket gratis. Hier kannst du es für diese Woche aussetzen oder den Wert ändern.</p>
    <button type="button" class="tog${ov.skip ? ' on' : ''}" id="oSkip">Diese Woche aussetzen<span class="sw"></span></button>
    <div class="fld amt"><label for="oAmt">Wert des Pakets (€)</label><input id="oAmt" inputmode="decimal" value="${esc(numStr(ov.amount != null ? ov.amount : R.cfg.omaAmount))}"></div>
    <button class="btn pri full" id="oSave">${ic('check')}Speichern</button>
    ${S.oma[key] ? `<button class="btn full ghost" id="oReset" style="margin-top:10px">Auf Standard zurücksetzen (${esc(eur(R.cfg.omaAmount))})</button>` : ''}`, root => {
    root.querySelector('#oSkip').onclick = () => { sheetState.skip = !sheetState.skip; root.querySelector('#oSkip').classList.toggle('on', sheetState.skip); };
    root.querySelector('#oSave').onclick = async () => {
      const a = num(root.querySelector('#oAmt').value);
      if (isNaN(a) || a < 0) return toast('Bitte einen gültigen Betrag eingeben');
      const doc = { id: key, key, skip: sheetState.skip };
      if (a !== R.cfg.omaAmount) doc.amount = a;
      if (!doc.skip && doc.amount == null) { if (S.oma[key]) await del('oma', key); }
      else if (!(await put('oma', doc))) return;
      toast('Oma-Paket gespeichert'); closeSheet();
    };
    const r = root.querySelector('#oReset'); if (r) r.onclick = async () => { if (await del('oma', key)) { toast('Zurückgesetzt'); closeSheet(); } };
  });
}

function weekSheet(key) {
  const w = weekOf(key);
  openSheet(`<h3>${esc(wl(key))} · ${w.y}</h3><p class="hint">${esc(wrange(key))}</p>${stmtHTML(w, false)}
    ${w.entries.length ? `<div class="list" style="margin-top:12px">${w.entries.map(e => rowHTML(e, e.kind)).join('')}</div>` : ''}
    <button class="btn full" style="margin-top:14px" data-openweek="${esc(key)}">Zur Wochenabrechnung</button>`);
}
function monthSheet(mk) {
  const [y, m] = mk.split('-').map(Number), ys = EB.yearStats(R, y), mo = ys.months[m - 1];
  const wk = ys.weeks.filter(w => w.month === mk);
  openSheet(`<h3>${esc(MONL[m - 1])} ${y}</h3><p class="hint">${wk.length} Kalenderwochen</p>
    <div class="list">${wk.map(w => `<button class="row" data-week="${esc(w.key)}"><span class="ic ${w.hist != null ? 'mute' : ''}">${ic(w.hist != null ? 'hist' : 'coins')}</span><span class="t"><b>${esc(wl(w.key))}</b><span>${esc(wrange(w.key))}</span></span><span class="a ${w.profit < 0 ? 'negc' : 'pos'}">${esc(eur(w.profit))}</span></button>`).join('')}</div>
    <div class="total${mo.profit < 0 ? ' neg' : ''}"><span>MONATSGEWINN</span><b>${esc(eur(mo.profit))}</b></div>`);
}

/* ---------- Einstellungen & Backup ---------- */
function backupObj() {
  const strip = o => { const c = Object.assign({}, o); return c; };
  return {
    app: 'eierbuedchen', version: 1, exported: new Date().toISOString(),
    data: {
      einnahmen: Object.values(S.inc).map(strip), papa: Object.values(S.papa).map(strip), offen: Object.values(S.offen).map(strip),
      oma: Object.values(S.oma).map(strip), historie: Object.values(S.hist).map(strip), config: Object.assign({}, R.cfg)
    }
  };
}
function bindSettings() {
  const f = $('#cfgForm');
  f.onsubmit = async ev => {
    ev.preventDefault();
    const oma = num($('#cOma').value), pr = num($('#cPrice').value), st = $('#cStart').value;
    if (isNaN(oma) || oma < 0 || isNaN(pr) || pr < 0) return toast('Bitte gültige Beträge eingeben');
    if (!EB.parseKey(st)) return toast('Bitte eine Startwoche wählen');
    if (await putCfg({ omaAmount: oma, packPrice: pr, omaStartWeek: st })) { toast('Einstellungen gespeichert'); document.activeElement.blur(); renderAll(true); }
  };
  const fname = () => 'eierbusiness-backup-' + today() + '.json';
  $('#exDl').onclick = async () => {
    const txt = JSON.stringify(backupObj(), null, 2);
    let dl = null; try { dl = await window.claude.use('downloads'); } catch (e) {}
    if (dl) { try { await dl.save({ filename: fname(), data: txt }); markBackup(); toast('Backup gespeichert'); return; } catch (e) { toast('Download abgebrochen'); return; } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = fname(); a.click(); markBackup(); toast('Backup in „Downloads“ gespeichert'); renderBanner(); }
    catch (e) { toast('Download nicht möglich – nutze „Backup kopieren“'); }
  };
  const sh = $('#exShare');
  if (sh) sh.onclick = async () => {
    const file = new File([JSON.stringify(backupObj(), null, 2)], fname(), { type: 'application/json' });
    try {
      if (!navigator.canShare({ files: [file] })) throw new Error('nofiles');
      await navigator.share({ files: [file], title: 'Eierbusiness-Backup' }); markBackup(); toast('Backup geteilt'); renderBanner();
    } catch (e) { if (e && e.name !== 'AbortError') toast('Teilen nicht möglich – nutze „Backup laden“'); }
  };
  $('#exCopy').onclick = async () => {
    const txt = JSON.stringify(backupObj());
    try { await navigator.clipboard.writeText(txt); markBackup(); toast('Backup in die Zwischenablage kopiert'); }
    catch (e) { $('#imText').value = txt; $('#imText').select(); toast('Kopieren blockiert – Text unten markiert'); }
  };
  $('#imFile').onchange = ev => { const fl = ev.target.files[0]; if (!fl) return; fl.text().then(t => { $('#imText').value = t; toast('Datei geladen – jetzt prüfen'); }); };
  $('#imGo').onclick = () => {
    let b; try { b = JSON.parse($('#imText').value); } catch (e) { return toast('Das ist kein gültiges Backup (JSON)'); }
    const d = b && b.data;
    if (!d || b.app !== 'eierbuedchen') return toast('Das ist kein Eierbusiness-Backup');
    const cnt = k => Array.isArray(d[k]) ? d[k].length : 0;
    openSheet(`<h3>Backup wiederherstellen?</h3><p class="hint">Erstellt am ${esc(b.exported ? fdate(String(b.exported).slice(0, 10)) : 'unbekannt')}. Alle aktuellen Daten werden ersetzt.</p>
      <div class="kpi" style="margin-bottom:16px"><div>Einnahmen<b>${cnt('einnahmen')}</b></div><div>Papa-Buchungen<b>${cnt('papa')}</b></div><div>Offene Zahlungen<b>${cnt('offen')}</b></div><div>Historische Wochen<b>${cnt('historie')}</b></div></div>
      <button class="btn red full" id="imOk">${ic('ul')}Ja, Daten ersetzen</button><button class="btn full ghost" id="imNo" style="margin-top:10px">Abbrechen</button>`, root => {
      root.querySelector('#imNo').onclick = closeSheet;
      root.querySelector('#imOk').onclick = async () => { root.querySelector('#imOk').disabled = true; root.querySelector('#imOk').textContent = 'Wird wiederhergestellt …'; await doImport(d); closeSheet(); };
    });
  };
}
async function doImport(d) {
  const valid = o => o && typeof o === 'object' && typeof o.id === 'string' && o.id && /^[\w\-.~:@+]+$/.test(o.id);
  if (store.mode === 'db') {
    for (const [col, key] of Object.entries(COLS)) {
      const next = (Array.isArray(d[col]) ? d[col] : []).filter(valid);
      const keep = new Set(next.map(o => o.id));
      for (const id of Object.keys(S[key])) if (!keep.has(id)) { if (!(await del(col, id))) return; }
      for (const o of next) { if (!(await put(col, o))) return; }
    }
    if (d.config) await putCfg(Object.assign({}, EB.DEFAULT_CFG, d.config));
  } else {
    for (const [col, key] of Object.entries(COLS)) { S[key] = {}; (Array.isArray(d[col]) ? d[col] : []).filter(valid).forEach(o => S[key][o.id] = o); }
    S.cfg = Object.assign({}, EB.DEFAULT_CFG, d.config || {}); saveLocal(); renderAll(true);
  }
  toast('Backup wiederhergestellt');
}

/* ---------- Toast ---------- */
let tt = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); return false; }

/* ---------- Ereignisse ---------- */
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-go],[data-new],[data-edit],[data-mode],[data-wk],[data-oma],[data-k],[data-week],[data-filter],[data-year],[data-paid],[data-openweek]');
  if (!t) return;
  const d = t.dataset;
  if (store.mode === 'loading') return;
  if (d.go) return go(d.go);
  if (d.new) { if (!R || store.welcome) return; return formSheet(d.new); }
  if (d.edit) return formSheet(d.edit, d.id);
  if (d.mode) { ui.mode = d.mode; return renderAll(true); }
  if (d.wk) { ui.week = d.wk === 'now' ? R.cur : EB.addWeeks(ui.week || R.cur, +d.wk); return renderAll(true); }
  if (d.oma) return omaSheet(d.oma);
  if (d.k) { if (d.k.startsWith('m:')) return monthSheet(d.k.slice(2)); return weekSheet(d.k); }
  if (d.week) return weekSheet(d.week);
  if (d.openweek) { ui.week = d.openweek; closeSheet(); return go('einnahmen'); }
  if (d.filter) { ui.filter = d.filter; return renderAll(true); }
  if (d.year) { ui.year = +d.year; return renderAll(true); }
  if (d.paid) {
    const o = Object.assign({}, S.offen[d.paid]); o.paid = d.v === '1';
    if (o.paid) o.paidDate = today(); else delete o.paidDate;
    put('offen', o).then(ok => ok && toast(o.paid ? 'Als bezahlt markiert' : 'Wieder offen'));
  }
});
document.addEventListener('change', ev => { if (ev.target.id === 'monthSel') { ui.month = ev.target.value; renderAll(true); } });
$('#fab').onclick = () => { if (R && !store.welcome) quickSheet(); };
$('#gear').onclick = () => go('einstellungen');
$('#scrim').onclick = closeSheet;
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeSheet(); });
window.addEventListener('hashchange', route);
// Datumswechsel (App bleibt über Nacht offen)
let lastDay = today();
setInterval(() => { if (today() !== lastDay) { lastDay = today(); renderAll(true); } }, 60000);

route();
initStore();
}
