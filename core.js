/* Eierbüdchen – Rechenkern (reine Funktionen, ohne DOM) */
(function (root) {
  const DEFAULT_CFG = { omaAmount: 4, packPrice: 4, omaStartWeek: '2026-W49' };
  const ct = x => Math.round((Number(x) || 0) * 100);
  const eu = c => c / 100;
  const pad = n => String(n).padStart(2, '0');

  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function isoWeek(ds) {
    const [y, m, d] = String(ds).split('-').map(Number);
    const t = new Date(Date.UTC(y, m - 1, d));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const yr = t.getUTCFullYear();
    const w = Math.ceil(((t - Date.UTC(yr, 0, 1)) / 864e5 + 1) / 7);
    return { y: yr, w, key: yr + '-W' + pad(w), month: yr + '-' + pad(t.getUTCMonth() + 1) };
  }
  function parseKey(key) {
    const m = /^(\d{4})-W(\d{2})$/.exec(key || '');
    return m ? { y: +m[1], w: +m[2] } : null;
  }
  function weekMonday(y, w) {
    const j4 = new Date(Date.UTC(y, 0, 4));
    const day = j4.getUTCDay() || 7;
    return new Date(Date.UTC(y, 0, 4 - (day - 1) + (w - 1) * 7));
  }
  const utcStr = t => t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
  function weekRange(key) {
    const p = parseKey(key);
    const mo = weekMonday(p.y, p.w);
    const su = new Date(mo.getTime() + 6 * 864e5);
    return { from: utcStr(mo), to: utcStr(su) };
  }
  function addWeeks(key, n) {
    const p = parseKey(key);
    const mo = weekMonday(p.y, p.w);
    return isoWeek(utcStr(new Date(mo.getTime() + n * 7 * 864e5))).key;
  }
  function weekInfo(key) {
    const p = parseKey(key);
    const r = weekRange(key);
    return Object.assign({ key, y: p.y, w: p.w }, r, { month: isoWeek(r.from).month });
  }
  function addDays(ds, n) {
    const [y, m, d] = ds.split('-').map(Number);
    return utcStr(new Date(Date.UTC(y, m - 1, d + n)));
  }

  /* Hauptberechnung.
     state = {inc:[], papa:[], offen:[], oma:{key:{skip,amount}}, hist:[], cfg:{}} */
  function compute(state, today) {
    const cfg = Object.assign({}, DEFAULT_CFG, state.cfg || {});
    const cur = isoWeek(today || todayStr()).key;
    const weeks = {};
    const W = key => weeks[key] || (weeks[key] = Object.assign(weekInfo(key), {
      bar: 0, paypal: 0, eigen: 0, oma: 0, hist: null, omaActive: false, omaSkipped: false, entries: [], profit: 0
    }));

    for (const h of state.hist || []) {
      const k = h.key || (h.year + '-W' + pad(h.week));
      if (!parseKey(k)) continue;
      W(k).hist = (W(k).hist || 0) + ct(h.profit);
    }
    for (const e of state.inc || []) {
      if (!e || !e.date) continue;
      const w = W(isoWeek(e.date).key);
      const c = ct(e.amount);
      if (e.kind === 'bar') w.bar += c;
      else if (e.kind === 'paypal') w.paypal += c;
      else if (e.kind === 'eigen') w.eigen += c;
      w.entries.push(e);
    }
    /* Oma: jede Woche ab Startwoche bis zur aktuellen Woche, außer Wochen mit historischem Gewinn (dort schon enthalten) */
    const start = parseKey(cfg.omaStartWeek) ? cfg.omaStartWeek : DEFAULT_CFG.omaStartWeek;
    if (start <= cur) {
      let k = start, guard = 0;
      while (k <= cur && guard++ < 600) { W(k); k = addWeeks(k, 1); }
    }
    const omaMap = state.oma || {};
    for (const k in weeks) {
      const w = weeks[k];
      const ov = omaMap[k] || {};
      w.omaDefault = ct(ov.amount != null && ov.amount !== '' ? ov.amount : cfg.omaAmount);
      w.omaEligible = w.hist == null && k >= start && k <= cur;
      w.omaSkipped = !!ov.skip;
      w.omaActive = w.omaEligible && !w.omaSkipped;
      w.oma = w.omaActive ? w.omaDefault : 0;
      w.income = w.bar + w.paypal + w.eigen;
      w.profit = (w.hist || 0) + w.income - w.oma;
    }

    /* Schulden bei Papa */
    let kosten = 0, entn = 0;
    const byCat = {};
    for (const p of state.papa || []) {
      const c = ct(p.amount);
      if (p.kind === 'entnahme') entn += c;
      else { kosten += c; const cat = p.cat || 'Sonstige Ausgaben'; byCat[cat] = (byCat[cat] || 0) + c; }
    }
    const papaSorted = (state.papa || []).slice().sort((a, b) => (a.date || '').localeCompare(b.date || '') || String(a.created || '').localeCompare(String(b.created || '')));
    let run = 0;
    const papaRun = papaSorted.map(p => { run += p.kind === 'entnahme' ? -ct(p.amount) : ct(p.amount); return { e: p, bal: eu(run) }; });

    let offenSum = 0, offenPacks = 0, offenCount = 0;
    for (const o of state.offen || []) if (!o.paid) { offenSum += ct(o.amount); offenPacks += Number(o.packs) || 0; offenCount++; }

    const list = Object.values(weeks).sort((a, b) => a.key.localeCompare(b.key));
    const out = list.map(w => Object.assign({}, w, {
      bar: eu(w.bar), paypal: eu(w.paypal), eigen: eu(w.eigen), oma: eu(w.oma), omaDefault: eu(w.omaDefault),
      hist: w.hist == null ? null : eu(w.hist), income: eu(w.income), profit: eu(w.profit)
    }));
    const byKey = {}; out.forEach(w => byKey[w.key] = w);
    return {
      cfg, cur, weeks: out, byKey,
      debt: { kosten: eu(kosten), entnahmen: eu(entn), saldo: eu(kosten - entn), byCat: Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, eu(v)])), history: papaRun },
      offen: { sum: eu(offenSum), packs: offenPacks, count: offenCount }
    };
  }

  /* Aggregation für ein Jahr: Monate (Zuordnung über den Donnerstag der KW) */
  function yearStats(res, year) {
    const months = [];
    for (let m = 1; m <= 12; m++) months.push({ key: year + '-' + pad(m), m, profit: 0, bar: 0, paypal: 0, eigen: 0, oma: 0, hist: 0, weeks: 0 });
    let profit = 0, bar = 0, paypal = 0, eigen = 0, oma = 0, hist = 0;
    const wk = res.weeks.filter(w => w.y === year);
    for (const w of wk) {
      const mo = months[+w.month.slice(5) - 1];
      if (w.month.slice(0, 4) !== String(year)) continue;
      mo.profit += ct(w.profit); mo.bar += ct(w.bar); mo.paypal += ct(w.paypal); mo.eigen += ct(w.eigen); mo.oma += ct(w.oma); mo.hist += ct(w.hist || 0); mo.weeks++;
      profit += ct(w.profit); bar += ct(w.bar); paypal += ct(w.paypal); eigen += ct(w.eigen); oma += ct(w.oma); hist += ct(w.hist || 0);
    }
    months.forEach(m => ['profit', 'bar', 'paypal', 'eigen', 'oma', 'hist'].forEach(f => m[f] = eu(m[f])));
    return { year, weeks: wk, months, profit: eu(profit), bar: eu(bar), paypal: eu(paypal), eigen: eu(eigen), oma: eu(oma), hist: eu(hist) };
  }

  const api = { DEFAULT_CFG, todayStr, isoWeek, parseKey, weekRange, addWeeks, addDays, weekInfo, compute, yearStats };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.EB = api;
})(typeof window !== 'undefined' ? window : globalThis);
