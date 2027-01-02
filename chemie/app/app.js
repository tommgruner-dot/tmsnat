{
'use strict';
const C = window.Chem;
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SUBD = '₀₁₂₃₄₅₆₇₈₉', SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = n => String(n).replace(/\d/g, d => SUBD[d]);
const sup = n => String(n).replace(/\d/g, d => SUPD[d]).replace('-', '⁻').replace('+', '⁺');
const lg = Math.log10;
function fmt(x, digits = 3) {
  if (!isFinite(x)) return '–';
  if (x !== 0 && (Math.abs(x) < 0.001 || Math.abs(x) >= 1e6)) {
    const e = Math.floor(lg(Math.abs(x))); const m = x / 10 ** e;
    return (Math.abs(m - 1) < 1e-9 ? '' : fmt(m, 2) + ' · ') + '10' + sup(e);
  }
  return x.toLocaleString('de-DE', { maximumFractionDigits: digits });
}
function parseNum(s) {
  s = String(s).trim().replace(/\s/g, '').replace(/,/g, '.').replace(/−/g, '-');
  s = s.replace(/^\+/, '');
  s = s.replace(/[·x*]10\^?\(?(-?\d+)\)?$/i, 'e$1').replace(/^10\^\(?(-?\d+)\)?$/, '1e$1');
  const v = Number(s);
  return s === '' ? NaN : v;
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3200); }
const store = {
  get(k, d) { try { const v = localStorage.getItem('chemTMS.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('chemTMS.' + k, JSON.stringify(v)); } catch (e) { } if (['stats', 'rt', 'time', 'srs', 'csr', 'plan', 'fl', 'cnotes'].includes(k) && typeof markDirty === 'function') markDirty(); }
};
let stats = store.get('stats', {});
function addStat(ch, ok, alt) {
  const s = stats[ch] || (stats[ch] = { r: 0, n: 0 }); s.n++; if (ok) s.r++;
  if (alt) { const x = stats._alt || (stats._alt = { r: 0, n: 0 }); x.n++; if (ok) x.r++; }
  store.set('stats', stats);
  if (typeof TIME !== 'undefined') { const d = TIME.days[dayStr()] || (TIME.days[dayStr()] = { c: 0, m: 0 }); d.q = (d.q || 0) + 1; if (ok) d.qr = (d.qr || 0) + 1; if (ch === 'm-tmsnat') { d.ts = (d.ts || 0) + 1; if (ok) d.tsr = (d.tsr || 0) + 1; } store.set('time', TIME); }
  const pe = document.getElementById('tmprog'); if (pe) pe.innerHTML = tmProg();
}

// ================= Molekül-Zeichnung =================
const empty = n => ({ n, bonds: Array(Math.max(n - 1, 0)).fill(1), subs: Array.from({ length: n }, () => []) });
function P(n, b, s) { const st = empty(n); (b || []).forEach(([i, o]) => st.bonds[i] = o); Object.entries(s || {}).forEach(([i, g]) => st.subs[i] = g.slice()); return st; }
const clone = st => JSON.parse(JSON.stringify(st));
const elClass = g => (g === 'OH' || g === 'O' || g === 'OCH3' || g === 'OC2H5') ? 'O' : g === 'NH2' ? 'N' : C.HALS.includes(g) ? 'X' : '';
function slotList(i, n) { return n === 1 ? ['up', 'down', 'left', 'right'] : i === 0 ? ['up', 'down', 'left'] : i === n - 1 ? ['up', 'down', 'right'] : ['up', 'down']; }

function molSVG(st, R, o = {}) {
  const n = st.n, sp = 66, x0 = 78, y0 = 112;
  const W = Math.max(220, x0 * 2 + (n - 1) * sp), H = 226;
  const X = i => x0 + i * sp;
  const hcount = i => R.atoms[i].h;
  const clab = i => 'C' + (hcount(i) ? 'H' + (hcount(i) > 1 ? sub(hcount(i)) : '') : '');
  let bg = '', fg = '', hit = '';
  // Locants von Seitenketten-Atomen in der Hauptkette
  const subLoc = {};
  if (o.showMain !== false) R.chain.forEach(a => { const r = R.atoms[a].ref; if (r && r.s >= 0) { const k = r.c + ',' + r.s; (subLoc[k] = subLoc[k] || []).push(R.locOf[a]); } });
  for (let i = 0; i < n - 1; i++) {
    const a = X(i) + 22, b = X(i + 1) - 22, ord = st.bonds[i];
    const offs = ord === 1 ? [0] : ord === 2 ? [-3.5, 3.5] : [-5, 0, 5];
    offs.forEach(d => fg += `<line class="bd" x1="${a}" y1="${y0 + d}" x2="${b}" y2="${y0 + d}"/>`);
    if (o.interactive) hit += `<rect class="hit" data-b="${i}" x="${a - 2}" y="${y0 - 20}" width="${b - a + 4}" height="40" rx="6"><title>Bindung ändern</title></rect>`;
  }
  for (let i = 0; i < n; i++) {
    const x = X(i), inMain = o.showMain !== false && R.chainSet.has(i);
    if (inMain) bg += `<rect class="hl" x="${x - 24}" y="${y0 - 17}" width="48" height="34" rx="8"/>`;
    if (o.sel === i) bg += `<rect class="sel" x="${x - 26}" y="${y0 - 19}" width="52" height="38" rx="9"/>`;
    fg += `<text class="lab" x="${x}" y="${y0 + 6}" text-anchor="middle">${clab(i)}</text>`;
    if (inMain && o.locants !== false) fg += `<text class="loc" x="${x + 20}" y="${y0 + 29}" text-anchor="middle">${R.locOf[i]}</text>`;
    const slots = slotList(i, n);
    st.subs[i].forEach((g, s) => {
      const sl = slots[s], G = C.GROUPS[g], cls = elClass(g), dbl = G.val === 2;
      const k = i + ',' + s, hl = subLoc[k];
      let lx, ly, anchor = 'middle', b1, b2;
      if (sl === 'up' || sl === 'down') {
        const d = sl === 'up' ? -1 : 1; lx = x; ly = y0 + d * 64 + 6;
        b1 = [x, y0 + d * 15]; b2 = [x, y0 + d * 46];
      } else {
        const d = sl === 'left' ? -1 : 1; lx = x + d * 50; ly = y0 + 6; anchor = d < 0 ? 'end' : 'start';
        b1 = [x + d * 22, y0]; b2 = [x + d * 46, y0];
      }
      const vert = b1[0] === b2[0];
      (dbl ? [-3.5, 3.5] : [0]).forEach(dd => fg += `<line class="bd" x1="${b1[0] + (vert ? dd : 0)}" y1="${b1[1] + (vert ? 0 : dd)}" x2="${b2[0] + (vert ? dd : 0)}" y2="${b2[1] + (vert ? 0 : dd)}"/>`);
      const tw = G.label.length * 10 + 10;
      const rx = anchor === 'middle' ? lx - tw / 2 : anchor === 'end' ? lx - tw + 4 : lx - 4;
      if (hl) bg += `<rect class="hl" x="${rx}" y="${ly - 22}" width="${tw}" height="30" rx="7"/>`;
      fg += `<text class="lab ${cls}" x="${lx}" y="${ly}" text-anchor="${anchor}">${G.label}</text>`;
      if (hl && o.locants !== false) fg += `<text class="loc" x="${rx + tw + 2}" y="${ly + 12}">${hl.join(',')}</text>`;
      if (o.interactive) hit += `<rect class="hit" data-s="${i},${s}" x="${rx - 4}" y="${ly - 26}" width="${tw + 8}" height="38" rx="6"><title>Gruppe entfernen</title></rect>`;
    });
    if (o.interactive) hit += `<circle class="hit" data-c="${i}" cx="${x}" cy="${y0}" r="24"><title>C-Atom auswählen</title></circle>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Strukturformel ${esc(R.name)}">${bg}${fg}${hit}</svg>`;
}

// Skelettformel (Zickzack): Ecken = C-Atome, H am C werden nicht gezeichnet
function skelSVG(st, R, o = {}) {
  const n = st.n;
  if (n === 1) return molSVG(st, R, o);
  const sp = 46, amp = 14, x0 = 100, y0 = 104, L = 40;
  const W = x0 * 2 + (n - 1) * sp, H = 208;
  const pt = i => [x0 + i * sp, y0 + (i % 2 ? amp : -amp)];
  const norm = ([x, y]) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const rot = ([x, y], a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
  const add = (p, u, k) => [p[0] + u[0] * k, p[1] + u[1] * k];
  const line = (a, b, cls = 'bd') => `<line class="${cls}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  let bg = '', fg = '', hit = '';
  const showLoc = o.locants !== false && o.showMain !== false && R.drawnChainIsMain;
  for (let i = 0; i < n - 1; i++) {
    const a = pt(i), b = pt(i + 1), ord = st.bonds[i], d = norm([b[0] - a[0], b[1] - a[1]]), pp = [-d[1], d[0]];
    if (o.showMain !== false && R.chainSet.has(i) && R.chainSet.has(i + 1)) bg += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--hi)" stroke-width="14" stroke-linecap="round"/>`;
    fg += line(a, b);
    const inner = (i % 2 ? -1 : 1); // zur Mitte hin
    if (ord >= 2) fg += line(add(add(a, d, 6), pp, 5 * inner * (i % 2 ? -1 : 1)), add(add(b, d, -6), pp, 5 * inner * (i % 2 ? -1 : 1)));
    if (ord === 3) fg += line(add(add(a, d, 6), pp, -5 * inner * (i % 2 ? -1 : 1)), add(add(b, d, -6), pp, -5 * inner * (i % 2 ? -1 : 1)));
    if (o.interactive) hit += `<line class="hit hitl" data-b="${i}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
  }
  const lab = (p, text, cls) => `<text class="lab ${cls}" x="${p[0].toFixed(1)}" y="${(p[1] + 6).toFixed(1)}" text-anchor="middle">${text}</text>`;
  for (let i = 0; i < n; i++) {
    const p = pt(i), out = [0, i % 2 ? 1 : -1];
    if (o.sel === i) bg += `<circle class="sel" cx="${p[0]}" cy="${p[1]}" r="13"/>`;
    if (showLoc && R.chainSet.has(i)) fg += `<text class="loc" x="${p[0]}" y="${p[1] - out[1] * 15 + 4}" text-anchor="middle">${R.locOf[i]}</text>`;
    const subs = st.subs[i], k = subs.length;
    let dirs;
    if (i > 0 && i < n - 1) dirs = k === 1 ? [out] : [rot(out, -0.7), rot(out, 0.7)];
    else {
      const nb = pt(i === 0 ? 1 : n - 2), vv = pt(i === 0 ? -1 : n);
      const cont = norm([vv[0] - p[0], vv[1] - p[1]]), dch = norm([nb[0] - p[0], nb[1] - p[1]]);
      const third = norm([-(dch[0] + cont[0]), -(dch[1] + cont[1])]);
      dirs = k === 1 ? [cont] : k === 2 ? [third, cont] : [third, cont, norm([-(dch[0] + third[0]) , -(dch[1] + third[1])])];
      if (k === 3) dirs[2] = rot(cont, i === 0 ? 1.3 : -1.3);
    }
    subs.forEach((g, s) => {
      const u = dirs[s] || out, e = add(p, u, L), zig = rot(u, (u[0] >= 0 ? -1 : 1) * Math.PI / 3), zig2 = rot(zig, (u[0] >= 0 ? 1 : -1) * Math.PI / 3 * 2);
      const left = u[0] < -0.3;
      const cls = elClass(g);
      let endP = e;
      if (g === 'CH3') fg += line(p, e);
      else if (g === 'C2H5') { const f = add(e, zig, L); fg += line(p, e) + line(e, f); endP = f; }
      else if (g === 'C3H7') { const f = add(e, zig, L), h = add(f, rot(zig, (u[0] >= 0 ? 1 : -1) * Math.PI / 3 * 2), L); fg += line(p, e) + line(e, f) + line(f, h); endP = f; }
      else if (g === 'iPr') { fg += line(p, e) + line(e, add(e, rot(u, -1.05), L * .9)) + line(e, add(e, rot(u, 1.05), L * .9)); }
      else if (g === 'OCH3' || g === 'OC2H5') {
        fg += line(p, add(p, u, L - 11)) + lab(e, 'O', 'O');
        const f = add(e, zig, L); fg += line(add(e, zig, 11), f);
        if (g === 'OC2H5') { const h = add(f, zig2, L); fg += line(f, h); }
      } else {
        const t = g === 'O' ? 'O' : g === 'OH' ? (left ? 'HO' : 'OH') : g === 'NH2' ? (left ? 'H₂N' : 'NH₂') : g;
        const stop = add(p, u, L - 12), pp = [-u[1], u[0]];
        if (g === 'O') fg += line(add(p, pp, 3), add(stop, pp, 3)) + line(add(p, pp, -3), add(stop, pp, -3));
        else fg += line(p, stop);
        fg += lab(add(p, u, L + (t.length > 2 ? 6 : 2)), t, cls);
      }
      if (o.interactive) hit += `<circle class="hit" data-s="${i},${s}" cx="${endP[0].toFixed(1)}" cy="${endP[1].toFixed(1)}" r="16"><title>Gruppe entfernen</title></circle>`;
    });
    if (o.interactive) hit += `<circle class="hit" data-c="${i}" cx="${p[0]}" cy="${p[1]}" r="17"><title>C-Atom auswählen</title></circle>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Skelettformel ${esc(R.name)}">${bg}${fg}${hit}</svg>`;
}
const drawMol = (st, R, o) => (o && o.skel ? skelSVG : molSVG)(st, R, o);

// ================= Zufallsmoleküle =================
function tryAdd(st, i, g) { if (!C.canAdd(st, i, g)) { st.subs[i].push(g); return true; } return false; }
function randomMol(level = 2) {
  for (let t = 0; t < 50; t++) {
    const n = rnd(2, level > 1 ? 6 : 5), st = empty(n);
    if (n > 1 && Math.random() < .35) { const i = rnd(0, n - 2); st.bonds[i] = Math.random() < .25 ? 3 : 2; }
    const kinds = Math.random() < .55 ? 1 : rnd(0, 2);
    const pool = ['CH3', 'CH3', 'CH3', 'C2H5', 'Cl', 'Br', 'OH', 'OH', 'O', 'NH2', 'acid', 'acid', 'F'].concat(level > 1 ? ['ester', 'OCH3', 'iPr'] : []);
    let k = 0;
    for (let tries = 0; tries < 12 && k < kinds + 1; tries++) {
      const g = pick(pool);
      if (g === 'acid' || g === 'ester') {
        const i = Math.random() < .5 ? 0 : n - 1;
        if (st.subs[i].length || st.bonds[i ? i - 1 : 0] > 1) continue;
        if (!C.canAdd(st, i, 'O')) { st.subs[i].push('O'); if (!tryAdd(st, i, g === 'acid' ? 'OH' : 'OCH3')) st.subs[i].pop(); else k++; }
      } else if (tryAdd(st, rnd(0, n - 1), g)) k++;
    }
    const R = C.nameMolecule(st);
    if (R.L >= 2 && (k || R.dbl.length || R.tpl.length)) return st;
  }
  return P(4, [], { 1: ['CH3'] });
}
function mutate(st0) {
  const st = clone(st0), n = st.n, op = rnd(0, 4);
  const withSub = st.subs.map((s, i) => s.length ? i : -1).filter(i => i >= 0);
  if (op === 0 && withSub.length) { // Gruppe verschieben
    const i = pick(withSub), s = st.subs[i].length - 1, g = st.subs[i][s];
    st.subs[i].splice(s, 1); const j = rnd(0, n - 1); if (j === i || C.canAdd(st, j, g)) return null; st.subs[j].push(g);
  } else if (op === 1) { // Kette länger/kürzer
    if (Math.random() < .5 && n > 2 && !st.subs[n - 1].length) { st.n--; st.subs.pop(); st.bonds.pop(); }
    else { st.n++; st.subs.push([]); st.bonds.push(1); }
  } else if (op === 2 && n > 2) { // Mehrfachbindung verschieben / hinzufügen
    const i = st.bonds.findIndex(b => b > 1), j = rnd(0, n - 2);
    const o = i >= 0 ? st.bonds[i] : 2; if (i >= 0) st.bonds[i] = 1; st.bonds[j] = o;
    for (let c = 0; c < n; c++) if (C.usedValence(st, c) > 4) return null;
  } else if (op === 3 && withSub.length) { // Gruppe austauschen
    const swap = { CH3: 'C2H5', C2H5: 'CH3', Cl: 'Br', Br: 'Cl', F: 'Cl', OH: 'NH2', NH2: 'OH', OCH3: 'OC2H5', iPr: 'C3H7', C3H7: 'iPr' };
    const i = pick(withSub), s = rnd(0, st.subs[i].length - 1), g = st.subs[i][s];
    if (!swap[g]) return null; st.subs[i][s] = swap[g];
  } else if (op === 4 && withSub.length) { // zusätzliche gleiche Gruppe
    const i = pick(withSub), g = st.subs[i][0]; if (!['CH3', 'Cl', 'Br', 'OH'].includes(g)) return null;
    const j = rnd(0, n - 1); if (C.canAdd(st, j, g)) return null; st.subs[j].push(g);
  } else return null;
  return st;
}
function nameOptions(st, correct) {
  const set = new Set([correct]);
  for (let t = 0; t < 100 && set.size < 5; t++) { const m = mutate(st); if (m) set.add(C.nameMolecule(m).name); }
  while (set.size < 5) set.add(C.nameMolecule(randomMol()).name);
  return shuffle([...set]);
}

// ================= Üben (Aufgaben-Engine) =================
// Aufgabe: {type:'mc'|'num'|'coef', q, o, a, ans, tol, abs, unit, sol, svg}
const NONE = 'Keine der genannten Antworten';
function fromQuiz(list) { return () => { const it = srPick(list, x => 'qz|' + hsh(x.q)); const order = shuffle(it.o.map((t, i) => i)); const o = order.map(i => it.o[i]); if (o.length === 4) o.push(NONE); return { type: 'mc', q: it.q, o, a: order.indexOf(it.a), sol: it.e, alt: !!it.alt, lvl: it.lvl, _ik: 'qz|' + hsh(it.q) }; }; }
function mc(q, right, wrongs, sol, extra) { const o = shuffle([right].concat(wrongs.filter((w, i, a) => w !== right && a.indexOf(w) === i)).slice(0, 4)); return Object.assign({ type: 'mc', q, o: o.slice(), a: o.indexOf(right), sol }, extra || {}); }
// mc() mischt, aber nimmt die richtige Antwort sicher mit:
function mc4(q, right, wrongs, sol, extra) { const w = shuffle(wrongs.filter(x => x !== right)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4); const o = shuffle([right].concat(w)); if (o.length < 5 && o.length > 2) o.push(NONE); return Object.assign({ type: 'mc', q, o, a: o.indexOf(right), sol }, extra || {}); }

// ================= KI fragen (Claude direkt in der Aufgabe) =================
let samplerP = null;
const getSampler = () => samplerP || (samplerP = (window.claude?.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null)));
const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<sup>/gi, '^').replace(/<\/?(sub|sup)>/gi, ''); d.querySelectorAll('svg').forEach(s => s.remove()); return d.textContent.replace(/[ \t]+/g, ' ').trim(); };
function askContext(q, st) {
  const L = 'ABCDE';
  let s = `Aufgabe: ${plain(q.q)}\n`;
  if (q.mol) s += `(Das gezeichnete Molekül ist: ${plain(q.mol)})\n`;
  if (q.type === 'mc') s += 'Antwortmöglichkeiten:\n' + q.o.map((o, i) => `${L[i]}) ${plain(o)}`).join('\n') + '\n';
  if (st.answered) {
    s += q.type === 'mc' ? `Richtige Antwort: ${L[q.a]}) ${plain(q.o[q.a])}\n` : q.type === 'num' ? `Richtige Lösung: ${fmt(q.ans, 4)} ${q.unit || ''}\n` : q.c ? `Richtige Koeffizienten: ${q.c.join(' : ')}\n` : '';
    if (st.picked != null && q.type === 'mc') s += `Tom hat ${L[st.picked]}) gewählt – das war ${st.ok ? 'richtig' : 'falsch'}.\n`;
    else s += `Tom lag ${st.ok ? 'richtig' : 'falsch'}.\n`;
    if (q.sol) s += `Musterlösung der Plattform: ${plain(q.sol)}\n`;
  } else s += 'Tom hat die Aufgabe noch NICHT beantwortet. Verrate die Lösung nicht, außer er verlangt sie ausdrücklich; gib lieber einen Denkanstoß.\n';
  return s;
}
const ASK_SYS = 'Du bist ein geduldiger Tutor für den TMSnat (deutscher Medizinertest, Teil Naturwissenschaften und Mathe, ohne Taschenrechner). Antworte auf Deutsch, kurz (höchstens ca. 120 Wörter), in einfachen Sätzen, Schritt für Schritt, mit Kopfrechen-Tricks und Überschlag wo passend. Schreibe Formeln als einfachen Text (z. B. 10^-3, H2O), kein LaTeX, keine Tabellen. Wenn die Musterlösung der Plattform falsch wirkt, sag das ehrlich.';
function attachAsk(card, getQ, getState) {
  const bar = document.createElement('div'); bar.className = 'askbar';
  bar.innerHTML = '<button class="chip askbtn" type="button">✦ KI fragen</button>';
  card.appendChild(bar);
  getSampler().then(s => { if (!s) bar.remove(); });
  let hist = [], panel = null, ctrl = null;
  bar.querySelector('.askbtn').addEventListener('click', () => {
    if (panel) { panel.hidden = !panel.hidden; if (!panel.hidden) chipsFor(); return; }
    panel = document.createElement('div'); panel.className = 'askpanel';
    panel.innerHTML = `<div class="asklog" aria-live="polite"></div><div class="askq"></div><form class="askform"><input type="text" placeholder="Eigene Frage zur Aufgabe …" aria-label="Frage an die KI" autocomplete="off"><button class="btn p">Fragen</button></form><p class="muted">Antworten kommen von Claude und können Fehler enthalten.</p>`;
    bar.after(panel);
    chipsFor();
    $('.askform', panel).addEventListener('submit', e => { e.preventDefault(); const i = $('input', panel); const t = i.value.trim(); if (t) { i.value = ''; send(t); } });
  });
  function chipsFor() {
    const quick = getState().answered ? ['Warum ist das die richtige Antwort?', 'Erklär mir den Rechenweg Schritt für Schritt.', 'Was war meine Denkfalle?', 'Gib mir eine ähnliche Übungsaufgabe.'] : ['Gib mir einen Tipp, ohne die Lösung zu verraten.', 'Welche Formel oder Regel brauche ich hier?'];
    const qd = $('.askq', panel); qd.textContent = ''; quick.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = t; b.onclick = () => send(t); qd.appendChild(b); });
  }
  async function send(text) {
    const s = await getSampler(); if (!s) return;
    if (ctrl) ctrl.abort(); ctrl = new AbortController();
    const log = $('.asklog', panel);
    const me = document.createElement('div'); me.className = 'askme'; me.textContent = text; log.appendChild(me);
    const ai = document.createElement('div'); ai.className = 'askai'; ai.textContent = '…'; log.appendChild(ai);
    const first = hist.length === 0;
    const userMsg = (first ? ASK_SYS + '\n\n' + askContext(getQ(), getState()) + '\nFrage von Tom: ' : (getState().answered && !hist.answeredSent ? 'Info: Tom hat die Aufgabe inzwischen beantwortet.\n' + askContext(getQ(), getState()) + '\nFrage: ' : '')) + text;
    if (getState().answered) hist.answeredSent = true;
    const msgs = hist.concat([{ role: 'user', content: userMsg }]);
    try {
      const r = await s(msgs, { cache: false, signal: ctrl.signal, onText: ({ text: t }) => { ai.textContent = t; } });
      ai.textContent = r.text; hist = msgs.concat([{ role: 'assistant', content: r.text }]); hist.answeredSent = getState().answered;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      ai.textContent = e && e.code === 'not_granted' ? 'Die KI ist hier nicht freigegeben.' : e && e.code === 'rate_limited' ? 'Gerade zu viele Anfragen – versuch es in einer Minute nochmal.' : 'Das hat nicht geklappt. Versuch es bitte nochmal.';
      if (e && e.code === 'not_granted') bar.remove();
    }
  }
}

// ===== Lernrhythmus: Spaced Repetition für Aufgabenarten und Wissensfragen =====
// Jede Aufgabenart (Generator) und jede feste Wissensfrage hat eine Box 0–6. Richtig → nächste Box (später wieder),
// falsch → Box 0 und kommt nach wenigen anderen Aufgaben mit neuen Zahlen zurück. Gleiche Art nie direkt hintereinander.
const hsh = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
let SRS = store.get('srs', {}), RECENT = store.get('recent', []), srLast = [];
const SR_IV = [0, 10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 14 * 864e5, 30 * 864e5];
function srW(k) { const r = SRS[k], now = Date.now(); if (!r) return 1.5; if (r.due <= now) return r.b === 0 ? 4 : 2; return r.b <= 1 ? 0.6 : 0.25; }
function srPick(list, keyOf, base) {
  let cand = list.filter(x => !srLast.includes(keyOf(x))); if (!cand.length) cand = list;
  const w = cand.map(x => (base ? base(x) : 1) * srW(keyOf(x))), t = w.reduce((p, q) => p + q, 0); let r = Math.random() * t;
  for (let i = 0; i < cand.length; i++) { r -= w[i]; if (r < 0) return cand[i]; } return cand[cand.length - 1];
}
function srUpdate(k, ok) {
  if (!k) return; const r = SRS[k] || (SRS[k] = { b: 0, n: 0, w: 0, due: 0 }); r.n++;
  if (ok) r.b = Math.min(r.b + 1, SR_IV.length - 1); else { r.w++; r.b = 0; }
  r.due = Date.now() + (ok ? SR_IV[r.b] : 3 * 60e3); store.set('srs', SRS);
}
const srNote = k => { if (k) srLast = [k].concat(srLast).slice(0, 3); };
const srRep = k => { const r = SRS[k]; return !!(r && r.b === 0 && r.w > 0); };
const srBase = x => (x.w || 1) * (x.alt ? 3 : 1);
function genFresh(gen) { let q, sg; for (let i = 0; i < 8; i++) { q = gen(); sg = hsh((q.q || '') + '|' + (q.o || []).slice().sort().join('|')); if (!RECENT.includes(sg)) break; } RECENT.unshift(sg); RECENT.length = Math.min(RECENT.length, 80); store.set('recent', RECENT); return q; }
// Wrapper für gemischte Modi: wählt die Aufgabenart innerhalb eines Kapitels nach Lernrhythmus
const srGen = (ch, list) => () => { const s = srPick(list, x => ch + '|' + x.label, srBase); srNote(ch + '|' + s.label); const q = s.gen(); q._k = q._k || ch + '|' + s.label; q.alt = q.alt || s.alt; q.ch = q.ch || ch; return q; };

// ===== Merkkarten mit Bewertung (Nochmal / Schwer / Gut / Leicht) =====
let CSR = store.get('csr', {});
const DAY = 864e5;
function deckOf(id) {
  const hand = (CARDS[id] || []).map(c => ({ f: c[0], b: c[1] }));
  const qz = ((window.QUIZ || {})[id] || (window.PQUIZ || {})[id] || (window.BQUIZ || {})[id] || []).map(it => {
    const opts = /nicht|trifft|Aussage|richtig|falsch|kein/i.test(it.q) || /^(keine|alle)/i.test(it.o[it.a]) ? `<ol class="copts">${it.o.map(o => `<li>${o}</li>`).join('')}</ol>` : '';
    return { f: it.q + opts, b: `<b>${it.o[it.a]}</b>${it.e ? `<span class="cexp">${it.e}</span>` : ''}`, alt: it.alt };
  });
  return hand.concat(qz).map(c => Object.assign(c, { id: id + ':' + hsh(c.f + '|' + c.b), deck: id }));
}
const cState = id => { const c = CSR[id]; if (!c) return 'neu'; if (c.due <= Date.now()) return 'fällig'; return c.iv >= 21 ? 'sicher' : 'lernend'; };
function cNext(id, r) {
  const c = Object.assign({ iv: 0, e: 2.5, n: 0 }, CSR[id] || {});
  if (r === 0) return { iv: 0, e: Math.max(1.3, c.e - 0.2), due: Date.now() + 60e3 };
  const iv = r === 1 ? Math.max(1, c.iv * 1.2) : r === 2 ? (c.iv ? c.iv * c.e : 1) : (c.iv ? c.iv * c.e * 1.3 : 4);
  return { iv, e: r === 1 ? Math.max(1.3, c.e - 0.15) : r === 3 ? c.e + 0.15 : c.e, due: Date.now() + iv * DAY };
}
function cRate(id, r) { const c = CSR[id] || { n: 0 }; CSR[id] = Object.assign({}, c, cNext(id, r), { n: (c.n || 0) + 1 }); store.set('csr', CSR); }
const ivTxt = id => r => { const x = cNext(id, r); return r === 0 ? '1 min' : x.iv < 1.5 ? '1 Tag' : x.iv < 30 ? Math.round(x.iv) + ' Tage' : Math.round(x.iv / 30) + ' Mon.'; };
const deckCount = cards => { const o = { neu: 0, 'fällig': 0, lernend: 0, sicher: 0 }; cards.forEach(c => o[cState(c.id)]++); return o; };
// Eigene Fragen an die KI pro Merkkarte: Frage + Antwort werden gespeichert und erscheinen bei jeder Wiederholung
let CNOTES = store.get('cnotes', {});
const cnSave = () => store.set('cnotes', CNOTES);
const cnStrip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
function cardNotes(box, c) {
  const list = () => CNOTES[c.id] || [];
  const render = () => {
    const L = list();
    box.innerHTML = `${L.length ? `<div class="cnl"><b class="cnh">Deine Fragen dazu</b>${L.map((n, i) => `<div class="cn"><div class="cnq">${esc(n.q)}</div><div class="cna">${esc(n.a)}</div><button type="button" class="cndel" data-cn="${i}" aria-label="Frage löschen">×</button></div>`).join('')}</div>` : ''}
      <form class="cnform"><input type="text" placeholder="Frage zu dieser Karte …" aria-label="Frage an die KI zu dieser Karte" autocomplete="off"><button class="btn sm p">✦ Fragen</button></form>`;
    box.querySelectorAll('[data-cn]').forEach(b => b.onclick = e => { e.stopPropagation(); const L2 = list().slice(); L2.splice(+b.dataset.cn, 1); CNOTES = Object.assign({}, CNOTES, { [c.id]: L2 }); if (!L2.length) delete CNOTES[c.id]; cnSave(); render(); });
    box.querySelector('.cnform').onsubmit = async e => {
      e.preventDefault(); const inp = box.querySelector('input'), q = inp.value.trim(); if (!q) return;
      const s = await getSampler(); if (!s) { toast('Die KI ist hier nicht verfügbar.'); return; }
      inp.value = ''; inp.disabled = true;
      const live = document.createElement('div'); live.className = 'cn'; live.innerHTML = `<div class="cnq">${esc(q)}</div><div class="cna">…</div>`; box.prepend(live);
      const prev = list().map(n => `Frühere Frage: ${n.q}\nAntwort: ${n.a}`).join('\n');
      const msg = `${ASK_SYS}\n\nTom lernt mit einer Merkkarte.\nVorderseite: ${cnStrip(c.f)}\nRückseite (Lösung): ${cnStrip(c.b)}\n${prev ? prev + '\n' : ''}Frage von Tom: ${q}`;
      try {
        const r = await s([{ role: 'user', content: msg }], { cache: false, onText: ({ text: t }) => { live.querySelector('.cna').textContent = t; } });
        CNOTES = Object.assign({}, CNOTES, { [c.id]: list().concat([{ q, a: r.text.trim(), ts: Date.now() }]) }); cnSave();
        if (box.isConnected) render();
      } catch (err) { live.querySelector('.cna').textContent = err && err.code === 'rate_limited' ? 'Gerade zu viele Anfragen, bitte gleich nochmal.' : 'Das hat nicht geklappt. Bitte nochmal versuchen.'; inp.disabled = false; }
    };
  };
  box.addEventListener('click', e => e.stopPropagation());
  render();
}
function cardSession(el, cards, opts = {}) {
  const NEW_MAX = opts.newMax || 20;
  const due = cards.filter(c => cState(c.id) === 'fällig').sort((a, b) => CSR[a.id].due - CSR[b.id].due);
  const fresh = shuffle(cards.filter(c => cState(c.id) === 'neu')).slice(0, NEW_MAX);
  let queue = shuffle(due.concat(fresh)), back = false, free = false, doneN = 0;
  function draw() {
    if (!queue.length) {
      const n = deckCount(cards);
      el.innerHTML = `<div class="cdone"><b>${doneN ? 'Geschafft für heute!' : 'Gerade ist nichts fällig.'}</b><p class="muted">${doneN ? doneN + ' Karten wiederholt. ' : ''}${n.neu ? n.neu + ' neue Karten warten noch. ' : ''}Die nächsten Karten kommen, wenn sie fällig sind.</p>
        <div class="row">${n.neu ? '<button class="btn a sm" data-c="more">20 neue Karten</button>' : ''}<button class="btn sm" data-c="free">Trotzdem alle gemischt üben</button></div></div>`;
      el.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === 'more') queue = shuffle(cards.filter(c => cState(c.id) === 'neu')).slice(0, NEW_MAX); else { free = true; queue = shuffle(cards.slice()); } draw(); };
      return;
    }
    const c = queue[0], st = cState(c.id), iv = ivTxt(c.id), dn = opts.deckName && c.deck ? opts.deckName(c.deck) : '';
    el.innerHTML = `<div class="row" style="justify-content:space-between"><span class="muted">${free ? 'Freies Üben' : 'Noch ' + queue.length + (queue.length === 1 ? ' Karte' : ' Karten')}${dn ? ' · ' + dn : ''}</span><span class="cst s-${st}">${st}</span></div>
      <button class="mcard${back ? ' back' : ''}" data-c="flip">${back ? `<span class="cfront">${c.f}</span><span class="cback">${c.b}</span>` : `<span class="cfront">${c.f}</span><span class="muted">Erst selbst überlegen, dann tippen</span>`}</button>
      ${back ? '<div class="cnotes"></div>' : (CNOTES[c.id] || []).length ? `<p class="muted cnhint">✦ ${(CNOTES[c.id]).length} eigene Frage${CNOTES[c.id].length > 1 ? 'n' : ''} zu dieser Karte, nach dem Umdrehen sichtbar</p>` : ''}
      ${back ? `<div class="rate">${['Nochmal', 'Schwer', 'Gut', 'Leicht'].map((t, r) => `<button class="btn sm r${r}" data-r="${r}"><b>${t}</b><small>${iv(r)}</small></button>`).join('')}</div>` : '<div class="row"><button class="btn a sm" data-c="flip">Umdrehen</button></div>'}`;
    const cnb = el.querySelector('.cnotes'); if (cnb) cardNotes(cnb, c);
    el.onclick = e => {
      const b = e.target.closest('[data-c],[data-r]'); if (!b) return;
      if (b.dataset.c === 'flip') { back = !back; draw(); return; }
      if (b.dataset.r != null) {
        const r = +b.dataset.r; cRate(c.id, r); queue.shift(); doneN++;
        if (r === 0) queue.splice(Math.min(queue.length, 3 + rnd(0, 2)), 0, c); else if (free && r === 1) queue.splice(Math.min(queue.length, 8), 0, c);
        back = false; draw(); if (opts.onRate) opts.onRate();
      }
    };
  }
  draw();
}
function toolCards(deck) { return b => { const cards = deckOf(deck); b.innerHTML = '<div class="csess"></div><p class="muted" style="margin-top:8px">Alle Merkkarten aller Kapitel findest du auch im Bereich <a href="#karten">Merkkarten</a>.</p>'; cardSession($('.csess', b), cards); }; }
const CARD_GROUPS = () => [['Chemie', CHAPTERS.filter(c => c.id !== 'baukasten' && deckOf(c.id).length)], ['Physik', PCHAPTERS.filter(c => c.id !== 'p-mix' && deckOf(c.id).length)], ['Biologie', BCHAPTERS.filter(c => c.id !== 'b-mix' && deckOf(c.id).length)], ['Quanti & AP', MCHAPTERS.filter(c => c.id !== 'm-mix' && deckOf(c.id).length)]];
function cardsDue() { let n = 0; CARD_GROUPS().forEach(([, l]) => l.forEach(c => deckOf(c.id).forEach(k => { if (cState(k.id) === 'fällig') n++; }))); return n; }
function kartenView() {
  $('#crumb').textContent = 'Merkkarten';
  const groups = CARD_GROUPS(), all = [], nm = id => chInfo(id).name;
  groups.forEach(([, l]) => l.forEach(c => all.push(...deckOf(c.id))));
  const t = deckCount(all);
  const row = c => { const d = deckOf(c.id), n = deckCount(d), pct = Math.round((n.sicher + n.lernend * 0.5) / d.length * 100);
    return `<div class="deck"><div><b>${c.name}</b><small>${d.length} Karten · ${n["fällig"] ? `<span class="s-fällig">${n["fällig"]} fällig</span>` : "0 fällig"} · ${n.neu} neu · ${n.sicher} sicher</small><i class="pbar"><i style="width:${pct}%"></i></i></div><div class="row"><button class="btn a sm" data-learn="${c.id}">Lernen</button><button class="btn sm" data-list="${c.id}">Übersicht</button></div></div>`; };
  view.innerHTML = `<div class="chap-h"><div class="mini" style="--t:var(--c4)">Mk</div><div><h1>Merkkarten</h1><p>Alle Karten aus allen Kapiteln, mit Lernrhythmus</p></div></div>
    <div class="kpis"><div><span>Fällig</span><b>${t['fällig']}</b></div><div><span>Neu</span><b>${t.neu}</b></div><div><span>Lernend</span><b>${t.lernend}</b></div><div><span>Sicher</span><b>${t.sicher}</b></div></div>
    <p class="muted" style="max-width:65ch">So funktioniert es: Karte ansehen, selbst antworten, umdrehen, dann ehrlich bewerten. <b>Nochmal</b> kommt in derselben Runde wieder, <b>Schwer</b> bald, <b>Gut</b> und <b>Leicht</b> erst nach Tagen oder Wochen. Pro Runde kommen höchstens 20 neue Karten dazu.</p>
    <div class="row" style="margin:8px 0 16px"><button class="btn p" data-mix="all">Alle fälligen + neue mischen</button>${groups.map(([g]) => `<button class="btn sm" data-mix="${g}">${g} gemischt</button>`).join('')}</div>
    <div id="csess"></div>
    ${groups.map(([g, l]) => `<h2>${g}</h2><div class="decks">${l.map(row).join('')}</div>`).join('')}`;
  const sess = $('#csess', view);
  const open = (cards, title) => { sess.innerHTML = `<div class="box"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${title}</h3><button class="btn sm" data-close="1">Schließen</button></div><div class="cs"></div></div>`; cardSession($('.cs', sess), cards, { deckName: nm }); sess.scrollIntoView({ block: 'start' }); };
  view.onclick = e => {
    const b = e.target.closest('[data-mix],[data-learn],[data-list],[data-close]'); if (!b) return;
    if (b.dataset.close) { kartenView(); return; }
    if (b.dataset.mix) { const g = b.dataset.mix; const cards = g === 'all' ? all : groups.find(x => x[0] === g)[1].flatMap(c => deckOf(c.id)); open(cards, g === 'all' ? 'Alle Fächer gemischt' : g + ' gemischt'); }
    else if (b.dataset.learn) open(deckOf(b.dataset.learn), nm(b.dataset.learn));
    else if (b.dataset.list) { const d = deckOf(b.dataset.list); sess.innerHTML = `<div class="box"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Übersicht: ${nm(b.dataset.list)}</h3><button class="btn sm" data-close="1">Schließen</button></div><div class="clist">${d.map(c => `<details><summary><span class="cst s-${cState(c.id)}">${cState(c.id)}</span> ${c.f.replace(/<ol[\s\S]*<\/ol>/, '')}</summary><div>${c.b}${(CNOTES[c.id] || []).map(n => `<div class="cn"><div class="cnq">${esc(n.q)}</div><div class="cna">${esc(n.a)}</div></div>`).join('')}</div></details>`).join('')}</div></div>`; sess.scrollIntoView({ block: 'start' }); }
  };
}

// Countdown pro Aufgabe wie im TMSnat (Natwiss 60 min für 40 Fragen ≈ 1:30, Quanti 2:30)
const Q_TIME = 90; let cdT = null, cdStart = 0;
const mmss = sec => { sec = Math.round(sec); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
function practice(el, sources, chap) {
  const QT = /^(n-|m-tmsnat|m-formel|m-quantitext)/.test(chap) ? 150 : Q_TIME; // Quanti: 50 min für 20 Aufgaben = 2:30
  let cur = null, srcIdx = -1, done = false, streak = 0, ast = {};
  el.innerHTML = `<div class="chips"></div><div class="qwrap"></div>`;
  const chips = $('.chips', el), wrap = $('.qwrap', el);
  const hasAlt = sources.some(s => s.alt);
  chips.innerHTML = [['Alles gemischt', -1]].concat(hasAlt ? [['★ Altfragen-Themen', -2]] : []).concat(sources.map((s, i) => [s.label, i]).filter(([, i]) => !sources[i].hide)).map(([l, i]) => `<button class="chip${i === -1 ? ' on' : ''}${i === -2 ? ' altchip' : ''}" data-i="${i}">${esc(l)}</button>`).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; srcIdx = +b.dataset.i; chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b)); next(); });
  function next() {
    const keyOf = x => chap + '|' + x.label;
    const s = srcIdx === -1 ? srPick(sources, keyOf, srBase) : srcIdx === -2 ? srPick(sources.filter(x => x.alt), keyOf) : sources[srcIdx];
    srNote(keyOf(s)); cur = genFresh(s.gen); cur._k = cur._k || keyOf(s); srNote(cur._k); srNote(cur._ik); cur.rep = srRep(cur._ik || cur._k); if (cur.type === 'num' && !store.get('typeIn', false)) cur = toMC(cur); cur.ch = s.ch || chap; cur.alt = cur.alt || s.alt; done = false; draw();
  }
  function draw() {
    const q = cur; const st = stats[cur.ch] || { r: 0, n: 0 };
    let body = '';
    if (q.type === 'mc') body = `<div class="opts">${q.o.map((t, i) => `<button data-o="${i}"><span class="abc">${'ABCDE'[i]}</span>${t}</button>`).join('')}</div>`;
    else if (q.type === 'num') body = `<form class="numin"><input type="text" inputmode="decimal" id="ans-${chap}" autocomplete="off" aria-label="Antwort" placeholder="Zahl"><span>${q.unit || ''}</span><button class="btn p">Prüfen</button></form><p class="muted">Komma oder Punkt; Zehnerpotenz als 1e-3 oder 10^-3.</p>`;
    else if (q.type === 'coef') body = `<form><div class="coef">${q.sp.map((s, i) => (i === q.left ? '<span>→</span>' : i ? '<span>+</span>' : '') + `<input type="text" inputmode="numeric" data-k="${i}" aria-label="Koeffizient ${i + 1}" value=""><span>${s}</span>`).join('')}</div><p class="muted">Leeres Feld zählt als 1.</p><button class="btn p">Prüfen</button></form>`;
    wrap.innerHTML = `<div class="qcard"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span class="score">${st.n ? `${st.r} von ${st.n} richtig` : 'Noch keine Aufgabe gelöst'}${streak > 1 ? ` · ${streak} in Folge` : ''}</span><span class="cdown" role="timer" aria-label="Restzeit für diese Aufgabe">${mmss(QT)}</span></div>
      <div class="row" style="margin:-2px 0 6px"><button class="chip tmode">${store.get('typeIn', false) ? 'Modus: selbst eintippen' : 'Modus: 5 Antworten wie im Test'}</button></div>
      ${q.lvl ? `<span class="lvbadge l${q.lvl}">Schwierigkeit ${q.lvl}</span>` : ''}${q.alt ? '<span class="altbadge">Altfragen-Thema</span>' : ''}${q.rep ? '<span class="altbadge repbadge">Wiederholung: letztes Mal falsch</span>' : ''}${q.svg ? `<div class="molwrap" style="margin:8px 0">${q.svg}</div>` : ''}<div class="q">${q.q}</div>${body}<div class="fbw"></div></div>`;
    const card = $('.qcard', wrap);
    card.addEventListener('click', e => { if (e.target.closest('.tmode')) { store.set('typeIn', !store.get('typeIn', false)); toast(store.get('typeIn', false) ? 'Rechenaufgaben: Ergebnis selbst eintippen' : 'Rechenaufgaben: 5 Antworten wie im TMSnat'); next(); return; } const b = e.target.closest('[data-o]'); if (b && !done) answer(+b.dataset.o); });
    const f = $('form', card); if (f) f.addEventListener('submit', e => { e.preventDefault(); if (!done) answer(); });
    ast = {}; attachAsk(card, () => cur, () => ast);
    clearInterval(cdT); cdStart = Date.now(); const cd = $('.cdown', card);
    const tick = () => { if (!cd.isConnected) return clearInterval(cdT); const left = QT - (Date.now() - cdStart) / 1000; cd.textContent = left >= 0 ? mmss(left) : '+' + mmss(-left); cd.classList.toggle('warn', left <= 20 && left > 0); cd.classList.toggle('over', left <= 0); };
    tick(); cdT = setInterval(tick, 250);
  }
  function answer(o) {
    const q = cur; let ok;
    if (q.type === 'mc') { ok = o === q.a; wrap.querySelectorAll('[data-o]').forEach((b, i) => { if (i === q.a) b.classList.add('right'); else if (i === o) b.classList.add('wrong'); }); }
    else if (q.type === 'num') { const v = parseNum($('input', wrap).value); if (isNaN(v)) { toast('Bitte eine Zahl eingeben.'); return; } ok = q.abs != null ? Math.abs(v - q.ans) <= q.abs : Math.abs(v - q.ans) <= Math.abs(q.ans) * (q.tol || 0.02) + 1e-12; }
    else if (q.type === 'coef') {
      const v = [...wrap.querySelectorAll('[data-k]')].map(i => i.value.trim() === '' ? 1 : parseInt(i.value, 10));
      if (v.some(x => !(x > 0))) { toast('Nur positive ganze Zahlen.'); return; }
      const r = v[0] / q.c[0]; ok = v.every((x, i) => Math.abs(x / q.c[i] - r) < 1e-9);
      const g = v.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; });
      if (ok && g > 1) q.sol = 'Stimmt – aber kürze noch durch ' + g + '. ' + q.sol;
    }
    clearInterval(cdT); const used = (Date.now() - cdStart) / 1000; const cdx = $('.cdown', wrap); if (cdx) { cdx.textContent = mmss(used); cdx.classList.add('stop'); }
    done = true; addStat(q.ch, ok, q.alt); srUpdate(q._k, ok); srUpdate(q._ik, ok); streak = ok ? streak + 1 : 0; ast.answered = true; ast.ok = ok; ast.picked = o;
    $('.fbw', wrap).innerHTML = `<div class="fb"><b class="${ok ? 'ok' : 'bad'}">${ok ? 'Richtig!' : 'Leider falsch.'} <span class="tused">${mmss(used)} min${used > QT ? ' · über ' + mmss(QT) : ''}</span></b>${q.type === 'num' ? `Lösung: <b>${fmt(q.ans, 4)} ${q.unit || ''}</b><br>` : ''}${q.type === 'coef' ? `Lösung: <b>${q.c.join(' : ')}</b><br>` : ''}${q.sol || ''}</div><div class="row" style="margin-top:10px"><button class="btn a nx">Nächste Aufgabe</button></div>`;
    $('.nx', wrap).addEventListener('click', next);
    $('.nx', wrap).focus({ preventScroll: true });
  }
  next();
}

// ================= Aufgaben-Generatoren =================
const SYMS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf'.split(' ');
const Zof = s => SYMS.indexOf(s) + 1;
const nuc = (A, s) => `<span class="f">${sup(A)}${s}</span>`;
const G = {};
G.isotope = () => {
  const list = [['C', 12], ['C', 14], ['O', 16], ['O', 18], ['Na', 23], ['Cl', 35], ['Cl', 37], ['K', 40], ['Fe', 56], ['I', 131], ['U', 235], ['U', 238], ['H', 3], ['N', 15], ['Co', 60], ['Sr', 90]];
  const [s, A] = pick(list), Z = Zof(s), t = rnd(0, 2);
  if (t === 0) return { type: 'num', q: `Wie viele <b>Neutronen</b> hat ${nuc(A, s)}? (Ordnungszahl ${Z})`, ans: A - Z, abs: 0, sol: `Neutronen = A − Z = ${A} − ${Z} = ${A - Z}.` };
  if (t === 1) return { type: 'num', q: `Wie viele <b>Protonen</b> hat ${nuc(A, s)}? (Ordnungszahl ${Z})`, ans: Z, abs: 0, sol: `Protonen = Ordnungszahl = ${Z}. Die Massenzahl ${A} ist für die Protonen egal.` };
  const ions = [['Na', 23, 1], ['Mg', 24, 2], ['Cl', 35, -1], ['O', 16, -2], ['Ca', 40, 2], ['Al', 27, 3], ['S', 32, -2], ['K', 39, 1], ['F', 19, -1]];
  const [s2, A2, q2] = pick(ions), Z2 = Zof(s2), ch = q2 > 0 ? (q2 > 1 ? q2 : '') + '+' : (q2 < -1 ? -q2 : '') + '-';
  return { type: 'num', q: `Wie viele <b>Elektronen</b> hat das Ion <span class="f">${s2}${sup(ch)}</span>? (Ordnungszahl ${Z2})`, ans: Z2 - q2, abs: 0, sol: `Neutral: ${Z2} e⁻. Ladung ${q2 > 0 ? '+' : '−'}${Math.abs(q2)} heißt ${Math.abs(q2)} Elektron(en) ${q2 > 0 ? 'weniger' : 'mehr'} → ${Z2 - q2}.` };
};
G.half = () => {
  const iso = pick([['¹³¹I', 8, 'Tage'], ['⁹⁹ᵐTc', 6, 'Stunden'], ['¹⁴C', 5730, 'Jahre'], ['¹⁸F', 110, 'Minuten'], ['³²P', 14, 'Tage'], ['⁶⁰Co', 5, 'Jahre']]);
  const dat = { Jahre: 'Jahren', Tage: 'Tagen' }[iso[2]] || iso[2], k = rnd(1, 5), N0 = pick([800, 640, 1600, 320, 1000, 512]);
  if (Math.random() < .5) return { type: 'num', q: `${iso[0]} hat eine Halbwertszeit von ${fmt(iso[1])} ${dat}. Von ${N0} mg sind nach ${fmt(iso[1] * k)} ${dat} noch wie viele mg übrig?`, ans: N0 / 2 ** k, unit: 'mg', sol: `${fmt(iso[1] * k)} ÷ ${fmt(iso[1])} = ${k} Halbwertszeiten → ${N0} · (½)${sup(k)} = ${N0} ÷ ${2 ** k} = ${fmt(N0 / 2 ** k)} mg.` };
  return { type: 'num', q: `Nach wie vielen ${iso[2]} ist von ${iso[0]} (T½ = ${fmt(iso[1])} ${iso[2]}) nur noch 1/${2 ** k} der Anfangsmenge vorhanden?`, ans: iso[1] * k, unit: iso[2], sol: `1/${2 ** k} = (½)${sup(k)} → ${k} Halbwertszeiten · ${fmt(iso[1])} = ${fmt(iso[1] * k)} ${iso[2]}.` };
};
G.decay = () => {
  const d = pick([['U', 238, 'α'], ['Ra', 226, 'α'], ['Rn', 222, 'α'], ['Po', 210, 'α'], ['Th', 232, 'α'], ['Pu', 239, 'α'], ['C', 14, 'β⁻'], ['I', 131, 'β⁻'], ['Co', 60, 'β⁻'], ['Sr', 90, 'β⁻'], ['K', 40, 'β⁻'], ['Cs', 137, 'β⁻'], ['H', 3, 'β⁻'], ['P', 32, 'β⁻'], ['F', 18, 'β⁺'], ['Na', 22, 'β⁺']]);
  const [s, A, t] = d, Z = Zof(s);
  const res = (dz, da) => nuc(A + da, SYMS[Z + dz - 1]);
  const right = t === 'α' ? res(-2, -4) : t === 'β⁻' ? res(1, 0) : res(-1, 0);
  const wr = [[-2, -4], [1, 0], [-1, 0], [2, 4], [0, -1], [-1, -4], [1, -4]].filter(([dz]) => SYMS[Z + dz - 1]).map(([dz, da]) => res(dz, da));
  return mc4(`Welcher Kern entsteht beim ${t}-Zerfall von ${nuc(A, s)} (Z = ${Z})?`, right, wr, t === 'α' ? 'α: Z − 2, A − 4 (He-Kern geht weg).' : t === 'β⁻' ? 'β⁻: n → p + e⁻, also Z + 1, A bleibt.' : 'β⁺: p → n + e⁺, also Z − 1, A bleibt.');
};

// PSE-Daten: Z, Symbol, Name, Masse, EN (Schulwerte), Hauptgruppe, Periode, Typ m/h/n/e
const PSE = [
  [1, 'H', 'Wasserstoff', 1, 2.1, 1, 1, 'n'], [2, 'He', 'Helium', 4, null, 8, 1, 'e'],
  [3, 'Li', 'Lithium', 7, 1.0, 1, 2, 'm'], [4, 'Be', 'Beryllium', 9, 1.5, 2, 2, 'm'], [5, 'B', 'Bor', 11, 2.0, 3, 2, 'h'], [6, 'C', 'Kohlenstoff', 12, 2.5, 4, 2, 'n'], [7, 'N', 'Stickstoff', 14, 3.0, 5, 2, 'n'], [8, 'O', 'Sauerstoff', 16, 3.5, 6, 2, 'n'], [9, 'F', 'Fluor', 19, 4.0, 7, 2, 'n'], [10, 'Ne', 'Neon', 20, null, 8, 2, 'e'],
  [11, 'Na', 'Natrium', 23, 0.9, 1, 3, 'm'], [12, 'Mg', 'Magnesium', 24, 1.2, 2, 3, 'm'], [13, 'Al', 'Aluminium', 27, 1.5, 3, 3, 'm'], [14, 'Si', 'Silicium', 28, 1.8, 4, 3, 'h'], [15, 'P', 'Phosphor', 31, 2.1, 5, 3, 'n'], [16, 'S', 'Schwefel', 32, 2.5, 6, 3, 'n'], [17, 'Cl', 'Chlor', 35.5, 3.0, 7, 3, 'n'], [18, 'Ar', 'Argon', 40, null, 8, 3, 'e'],
  [19, 'K', 'Kalium', 39, 0.8, 1, 4, 'm'], [20, 'Ca', 'Calcium', 40, 1.0, 2, 4, 'm'], [31, 'Ga', 'Gallium', 70, 1.6, 3, 4, 'm'], [32, 'Ge', 'Germanium', 73, 1.8, 4, 4, 'h'], [33, 'As', 'Arsen', 75, 2.0, 5, 4, 'h'], [34, 'Se', 'Selen', 79, 2.4, 6, 4, 'n'], [35, 'Br', 'Brom', 80, 2.8, 7, 4, 'n'], [36, 'Kr', 'Krypton', 84, null, 8, 4, 'e'],
  [37, 'Rb', 'Rubidium', 85, 0.8, 1, 5, 'm'], [38, 'Sr', 'Strontium', 88, 1.0, 2, 5, 'm'], [49, 'In', 'Indium', 115, 1.7, 3, 5, 'm'], [50, 'Sn', 'Zinn', 119, 1.8, 4, 5, 'm'], [51, 'Sb', 'Antimon', 122, 1.9, 5, 5, 'h'], [52, 'Te', 'Tellur', 128, 2.1, 6, 5, 'h'], [53, 'I', 'Iod', 127, 2.5, 7, 5, 'n'], [54, 'Xe', 'Xenon', 131, null, 8, 5, 'e']
].map(([z, s, nm, m, en, g, p, t]) => ({ z, s, nm, m, en, g, p, t }));
const el = s => PSE.find(e => e.s === s);
function bondType(a, b) {
  if (a.t === 'e' || b.t === 'e') return { t: 'keine Bindung', why: 'Edelgase gehen praktisch keine Bindungen ein (volle Außenschale).' };
  const d = Math.round(Math.abs(a.en - b.en) * 10) / 10;
  const metal = x => x.t === 'm';
  if (metal(a) && metal(b)) return { d, t: 'Metallbindung', why: 'Zwei Metalle: Metallkationen in einem „Elektronengas“.' };
  if (metal(a) !== metal(b)) return { d, t: 'Ionenbindung', why: `Metall + Nichtmetall, ΔEN = ${fmt(d)}${d > 1.7 ? ' > 1,7' : ''}: Das Metall gibt Elektronen ab, es entstehen Ionen.` };
  if (d < 0.5) return { d, t: 'unpolare kovalente Bindung', why: `Zwei Nichtmetalle, ΔEN = ${fmt(d)} < 0,5: Elektronenpaare werden fast gleichmäßig geteilt.` };
  return { d, t: 'polare kovalente Bindung', why: `Zwei Nichtmetalle, ΔEN = ${fmt(d)}: Das Elektronenpaar ist zum ${a.en > b.en ? a.nm : b.nm} (δ⁻) verschoben.` + (d > 1.7 ? ' (Trotz ΔEN > 1,7 kovalent, weil kein Metall beteiligt ist, z. B. H–F.)' : '') };
}
G.bond = () => {
  const pairs = [['H', 'H'], ['Cl', 'Cl'], ['C', 'H'], ['H', 'Cl'], ['O', 'H'], ['N', 'H'], ['C', 'O'], ['Na', 'Cl'], ['K', 'F'], ['Mg', 'O'], ['Ca', 'Cl'], ['Li', 'F'], ['S', 'O'], ['C', 'Cl'], ['Na', 'Na'], ['K', 'Br'], ['O', 'O'], ['H', 'F'], ['C', 'N'], ['Al', 'O']];
  const [a, b] = pick(pairs), r = bondType(el(a), el(b));
  return mc4(`Welche Bindung liegt zwischen <b>${el(a).nm}</b> (EN ${fmt(el(a).en)}) und <b>${el(b).nm}</b> (EN ${fmt(el(b).en)}) vor?`, r.t, ['Ionenbindung', 'polare kovalente Bindung', 'unpolare kovalente Bindung', 'Metallbindung'], r.why);
};
G.imf = () => {
  const list = [['Methan (CH₄)', 'Van-der-Waals-Kräfte'], ['Octan (C₈H₁₈)', 'Van-der-Waals-Kräfte'], ['Kohlendioxid (CO₂)', 'Van-der-Waals-Kräfte'], ['Iod (I₂)', 'Van-der-Waals-Kräfte'], ['Wasser (H₂O)', 'Wasserstoffbrücken'], ['Ammoniak (NH₃)', 'Wasserstoffbrücken'], ['Methanol (CH₃OH)', 'Wasserstoffbrücken'], ['Fluorwasserstoff (HF)', 'Wasserstoffbrücken'], ['Chlorwasserstoff (HCl)', 'Dipol-Dipol-Kräfte'], ['Aceton (Propanon)', 'Dipol-Dipol-Kräfte'], ['Chlormethan (CH₃Cl)', 'Dipol-Dipol-Kräfte'], ['Natriumchlorid (NaCl)', 'Ionenbindung (Gitter)'], ['Kaliumbromid (KBr)', 'Ionenbindung (Gitter)']];
  const [s, a] = pick(list);
  const why = { 'Van-der-Waals-Kräfte': 'Unpolares Molekül (auch CO₂: symmetrisch) → nur Van-der-Waals-Kräfte.', 'Wasserstoffbrücken': 'H sitzt an N, O oder F → H-Brücken.', 'Dipol-Dipol-Kräfte': 'Polares Molekül ohne O–H/N–H/F–H → Dipol-Dipol.', 'Ionenbindung (Gitter)': 'Salz: Ionen werden im Gitter durch elektrostatische Anziehung gehalten.' }[a];
  return mc4(`Welche Kraft hält die Teilchen von <b>${s}</b> hauptsächlich zusammen?`, a, ['Van-der-Waals-Kräfte', 'Wasserstoffbrücken', 'Dipol-Dipol-Kräfte', 'Ionenbindung (Gitter)'], why);
};
const RX = [
  [['H₂', 'O₂'], ['H₂O'], [2, 1, 2]], [['CH₄', 'O₂'], ['CO₂', 'H₂O'], [1, 2, 1, 2]], [['C₃H₈', 'O₂'], ['CO₂', 'H₂O'], [1, 5, 3, 4]],
  [['C₆H₁₂O₆', 'O₂'], ['CO₂', 'H₂O'], [1, 6, 6, 6]], [['N₂', 'H₂'], ['NH₃'], [1, 3, 2]], [['Fe', 'O₂'], ['Fe₂O₃'], [4, 3, 2]],
  [['Al', 'O₂'], ['Al₂O₃'], [4, 3, 2]], [['Na', 'Cl₂'], ['NaCl'], [2, 1, 2]], [['Na', 'H₂O'], ['NaOH', 'H₂'], [2, 2, 2, 1]],
  [['C₂H₅OH', 'O₂'], ['CO₂', 'H₂O'], [1, 3, 2, 3]], [['H₂SO₄', 'NaOH'], ['Na₂SO₄', 'H₂O'], [1, 2, 1, 2]], [['CaCO₃', 'HCl'], ['CaCl₂', 'H₂O', 'CO₂'], [1, 2, 1, 1, 1]],
  [['H₃PO₄', 'NaOH'], ['Na₃PO₄', 'H₂O'], [1, 3, 1, 3]], [['Mg', 'HCl'], ['MgCl₂', 'H₂'], [1, 2, 1, 1]], [['C₂H₆', 'O₂'], ['CO₂', 'H₂O'], [2, 7, 4, 6]],
  [['KClO₃'], ['KCl', 'O₂'], [2, 2, 3]], [['Fe₂O₃', 'CO'], ['Fe', 'CO₂'], [1, 3, 2, 3]], [['Zn', 'HCl'], ['ZnCl₂', 'H₂'], [1, 2, 1, 1]]
];
G.balance = () => { const [l, r, c] = pick(RX); return { type: 'coef', q: 'Gleiche die Reaktionsgleichung aus (kleinste ganze Zahlen):', sp: l.concat(r), left: l.length, c, sol: 'Zähle jede Atomsorte links und rechts. Tipp: O und H zuletzt ausgleichen, mit dem kompliziertesten Molekül anfangen.' }; };
G.chatelier = () => {
  const eq = pick([['N₂ + 3 H₂ ⇌ 2 NH₃', -1, 4, 2], ['2 SO₂ + O₂ ⇌ 2 SO₃', -1, 3, 2], ['N₂O₄ ⇌ 2 NO₂', 1, 1, 2], ['CaCO₃(s) ⇌ CaO(s) + CO₂(g)', 1, 0, 1], ['H₂ + I₂ ⇌ 2 HI (alle gasförmig)', -1, 2, 2]]);
  const [f, dH, gl, gr] = eq;
  const ch = pick(['T↑', 'T↓', 'p↑', 'p↓', 'cat', 'prod', 'ed']);
  let ans, why;
  if (ch === 'T↑' || ch === 'T↓') { const endoRight = dH > 0; const up = ch === 'T↑'; ans = (up === endoRight) ? 'nach rechts' : 'nach links'; why = `Hinreaktion ist ${dH > 0 ? 'endotherm' : 'exotherm'}. Temperatur ${up ? 'erhöhen' : 'senken'} begünstigt die ${up ? 'endotherme' : 'exotherme'} Richtung.`; }
  else if (ch === 'p↑' || ch === 'p↓') { if (gl === gr) { ans = 'keine Verschiebung'; why = 'Links und rechts gleich viele Gasteilchen → Druck ändert nichts.'; } else { const fewerRight = gr < gl; const up = ch === 'p↑'; ans = (up === fewerRight) ? 'nach rechts' : 'nach links'; why = `Gasteilchen: links ${gl}, rechts ${gr}. Druck ${up ? 'erhöhen → Seite mit weniger' : 'senken → Seite mit mehr'} Gasteilchen.`; } }
  else if (ch === 'cat') { ans = 'keine Verschiebung'; why = 'Ein Katalysator beschleunigt Hin- und Rückreaktion gleich, die Lage bleibt.'; }
  else if (ch === 'prod') { ans = 'nach rechts'; why = 'Produkt wird entfernt → System bildet nach.'; }
  else { ans = 'nach rechts'; why = 'Mehr Edukt → wird verbraucht → nach rechts.'; }
  const txt = { 'T↑': 'die Temperatur erhöht', 'T↓': 'die Temperatur gesenkt', 'p↑': 'der Druck erhöht', 'p↓': 'der Druck gesenkt', cat: 'ein Katalysator zugegeben', prod: 'das Produkt laufend entfernt', ed: 'mehr vom ersten Edukt zugegeben' }[ch];
  return mc4(`<span class="f">${f}</span>, ΔH ${dH < 0 ? '< 0' : '> 0'}. Wohin verschiebt sich das Gleichgewicht, wenn ${txt} wird?`, ans, ['nach rechts', 'nach links', 'keine Verschiebung', 'Das hängt nur von der Reaktionsgeschwindigkeit ab'], why);
};
G.rgt = () => { const k = rnd(1, 4), f = pick([2, 3]); return { type: 'num', q: `Die Temperatur steigt um ${k * 10} K. Um welchen Faktor wird die Reaktion schneller, wenn sie sich pro 10 K ${f === 2 ? 'verdoppelt' : 'verdreifacht'}?`, ans: f ** k, abs: 0, sol: `${k} · 10 K → ${f}${sup(k)} = ${f ** k}.` }; };
G.mwg = () => {
  const v = [0.1, 0.2, 0.5, 1, 2, 4]; const a = pick(v), b = pick(v), c = pick(v);
  return { type: 'num', q: `A + B ⇌ 2 C. Im Gleichgewicht: [A] = ${fmt(a)} mol/l, [B] = ${fmt(b)} mol/l, [C] = ${fmt(c)} mol/l. Wie groß ist K?`, ans: c * c / (a * b), tol: 0.02, sol: `K = [C]² / ([A]·[B]) = ${fmt(c)}² / (${fmt(a)} · ${fmt(b)}) = ${fmt(c * c)} / ${fmt(a * b)} = ${fmt(c * c / (a * b))}.` };
};
G.gibbs = () => {
  if (Math.random() < .5) {
    const h = pick([-120, -80, -50, 40, 60, 100]), s = pick([-200, -100, 100, 150, 200, 300]), T = pick([200, 300, 400, 500]);
    const g = h - T * s / 1000;
    return { type: 'num', q: `ΔH = ${h} kJ/mol, ΔS = ${s} J/(mol·K), T = ${T} K. Berechne ΔG in kJ/mol.`, ans: g, abs: 0.5, unit: 'kJ/mol', sol: `ΔG = ΔH − T·ΔS = ${h} − ${T} · ${fmt(s / 1000)} = ${h} − ${fmt(T * s / 1000)} = ${fmt(g)} kJ/mol (J in kJ umrechnen!). ${g < 0 ? 'Exergon.' : 'Endergon.'}` };
  }
  const c = pick([[-1, 1, 'immer exergon'], [1, -1, 'nie exergon'], [-1, -1, 'nur bei tiefer Temperatur exergon'], [1, 1, 'nur bei hoher Temperatur exergon']]);
  return mc4(`ΔH ${c[0] < 0 ? '< 0' : '> 0'} und ΔS ${c[1] < 0 ? '< 0' : '> 0'}. Die Reaktion ist …`, c[2], ['immer exergon', 'nie exergon', 'nur bei tiefer Temperatur exergon', 'nur bei hoher Temperatur exergon'], 'ΔG = ΔH − T·ΔS. Haben ΔH und −T·ΔS verschiedene Vorzeichen, entscheidet die Temperatur.');
};
const SUBST = [['Wasser', 'H₂O', 18, 1], ['Natriumchlorid', 'NaCl', 58, 2], ['Glucose', 'C₆H₁₂O₆', 180, 1], ['Natriumhydroxid', 'NaOH', 40, 2], ['Kaliumchlorid', 'KCl', 74, 2], ['Calciumchlorid', 'CaCl₂', 110, 3], ['Kohlendioxid', 'CO₂', 44, 1], ['Ammoniak', 'NH₃', 17, 1], ['Schwefelsäure', 'H₂SO₄', 98, 3], ['Calciumcarbonat', 'CaCO₃', 100, 2], ['Ethanol', 'C₂H₅OH', 46, 1], ['Harnstoff', 'CH₄N₂O', 60, 1], ['Natriumsulfat', 'Na₂SO₄', 142, 3], ['Saccharose', 'C₁₂H₂₂O₁₁', 342, 1]];
const NN = [0.1, 0.2, 0.25, 0.5, 2, 3, 4, 5, 1.5];
G.molar = () => {
  const [nm, f, M] = pick(SUBST), n = pick(NN), m = n * M, t = rnd(0, 1);
  if (t === 0) return { type: 'num', q: `Wie viel mol sind ${fmt(m)} g ${nm} (${f}, M = ${M} g/mol)?`, ans: n, unit: 'mol', sol: `n = m / M = ${fmt(m)} g ÷ ${M} g/mol = ${fmt(n)} mol.` };
  return { type: 'num', q: `Wie viel Gramm wiegen ${fmt(n)} mol ${nm} (${f}, M = ${M} g/mol)?`, ans: m, unit: 'g', sol: `m = n · M = ${fmt(n)} · ${M} = ${fmt(m)} g.` };
};
G.conc = () => {
  const [nm, f, M] = pick(SUBST), n = pick([0.05, 0.1, 0.2, 0.5, 1]), V = pick([0.1, 0.25, 0.5, 2]), m = n * M;
  if (Math.random() < .5) return { type: 'num', q: `${fmt(m)} g ${nm} (M = ${M} g/mol) werden zu ${fmt(V * 1000)} ml Lösung gelöst. Konzentration in mol/l?`, ans: n / V, unit: 'mol/l', sol: `n = ${fmt(m)} ÷ ${M} = ${fmt(n)} mol; c = n / V = ${fmt(n)} ÷ ${fmt(V)} l = ${fmt(n / V)} mol/l.` };
  const c = n / V;
  return { type: 'num', q: `Wie viel Gramm ${nm} (M = ${M} g/mol) brauchst du für ${fmt(V * 1000)} ml einer ${fmt(c)}-molaren Lösung?`, ans: m, unit: 'g', sol: `n = c · V = ${fmt(c)} · ${fmt(V)} = ${fmt(n)} mol; m = n · M = ${fmt(m)} g.` };
};
G.dilute = () => {
  const c1 = pick([0.5, 1, 2, 5, 10]), V1 = pick([10, 20, 25, 50, 100]), V2 = pick([100, 200, 250, 500, 1000]);
  if (V2 <= V1) return G.dilute();
  if (Math.random() < .5) return { type: 'num', q: `${V1} ml einer ${fmt(c1)} mol/l Lösung werden auf ${V2} ml aufgefüllt. Neue Konzentration?`, ans: c1 * V1 / V2, unit: 'mol/l', sol: `c₂ = c₁ · V₁ / V₂ = ${fmt(c1)} · ${V1} / ${V2} = ${fmt(c1 * V1 / V2)} mol/l.` };
  const c2 = c1 * V1 / V2;
  return { type: 'num', q: `Du brauchst ${V2} ml einer ${fmt(c2)} mol/l Lösung und hast eine ${fmt(c1)} mol/l Stammlösung. Wie viel ml Stammlösung nimmst du?`, ans: V1, unit: 'ml', sol: `V₁ = c₂ · V₂ / c₁ = ${fmt(c2)} · ${V2} / ${fmt(c1)} = ${V1} ml.` };
};
G.osmo = () => {
  const s = pick(SUBST.filter(x => ['NaCl', 'C₆H₁₂O₆', 'KCl', 'CaCl₂', 'CH₄N₂O', 'Na₂SO₄', 'C₁₂H₂₂O₁₁'].includes(x[1]))), c = pick([50, 100, 150, 200, 300]);
  return { type: 'num', q: `Osmolarität einer Lösung mit ${c} mmol/l ${s[0]} (${s[1]}), vollständig dissoziiert?`, ans: c * s[3], unit: 'mosmol/l', sol: `${s[1]} zerfällt in ${s[3]} Teilchen → ${c} · ${s[3]} = ${c * s[3]} mosmol/l.` };
};
G.particles = () => { const n = pick([0.5, 2, 3, 0.25, 0.1, 5]); return { type: 'num', q: `Wie viele Moleküle sind in ${fmt(n)} mol? Gib die Zahl in Einheiten von 10²³ an.`, ans: n * 6, unit: '· 10²³', sol: `N = n · Nₐ = ${fmt(n)} · 6 · 10²³ = ${fmt(n * 6)} · 10²³.` }; };
G.gas = () => { const g = pick([['CO₂', 44], ['O₂', 32], ['N₂', 28], ['NH₃', 17], ['CH₄', 16], ['H₂', 2]]), n = pick([0.5, 1, 2, 0.25, 3]); return { type: 'num', q: `Welches Volumen nehmen ${fmt(n * g[1])} g ${g[0]} bei 0 °C und Normaldruck ein?`, ans: n * 22.4, unit: 'l', sol: `n = ${fmt(n * g[1])} ÷ ${g[1]} = ${fmt(n)} mol; V = n · 22,4 l/mol = ${fmt(n * 22.4)} l.` }; };
G.stoich = () => {
  const r = pick([['Glucose', 180, 'CO₂', 44, 6, 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O'], ['Glucose', 180, 'H₂O', 18, 6, 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O'], ['Methan', 16, 'CO₂', 44, 1, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], ['Methan', 16, 'H₂O', 18, 2, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], ['Wasserstoff', 2, 'H₂O', 18, 1, '2 H₂ + O₂ → 2 H₂O'], ['Calciumcarbonat', 100, 'CO₂', 44, 1, 'CaCO₃ → CaO + CO₂'], ['Natrium', 23, 'H₂', 2, 0.5, '2 Na + 2 H₂O → 2 NaOH + H₂'], ['Propan', 44, 'CO₂', 44, 3, 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O']]);
  const n = pick([0.5, 1, 2, 0.25, 0.1]), m = n * r[1], mp = n * r[4] * r[3];
  return { type: 'num', q: `<span class="f">${r[5]}</span><br>Wie viel Gramm ${r[2]} entstehen aus ${fmt(m)} g ${r[0]}? (M: ${r[0]} ${r[1]}, ${r[2]} ${r[3]} g/mol)`, ans: mp, unit: 'g', sol: `n(${r[0]}) = ${fmt(m)} ÷ ${r[1]} = ${fmt(n)} mol → Verhältnis 1 : ${fmt(r[4])} → ${fmt(n * r[4])} mol ${r[2]} · ${r[3]} g/mol = ${fmt(mp)} g.` };
};
G.percent = () => {
  if (Math.random() < .5) { const p = pick([0.9, 5, 10, 2, 20]); return { type: 'num', q: `Wie viel Gramm Stoff enthält 1 l einer ${fmt(p)} %igen wässrigen Lösung (Dichte ≈ 1 g/ml)?`, ans: p * 10, unit: 'g', sol: `${fmt(p)} % = ${fmt(p)} g pro 100 ml = ${fmt(p * 10)} g pro Liter.` }; }
  const m = pick([5, 10, 20, 25]), tot = pick([100, 200, 250, 500]); return { type: 'num', q: `${m} g Zucker werden in Wasser gelöst, die Lösung wiegt ${tot} g. Massenanteil in %?`, ans: m / tot * 100, unit: '%', sol: `w = ${m} ÷ ${tot} · 100 % = ${fmt(m / tot * 100)} %.` };
};
// Säure-Base
G.phStrong = () => {
  const k = rnd(1, 5), t = rnd(0, 3);
  if (t === 0) return { type: 'num', q: `pH-Wert einer Salzsäure mit c = ${fmt(10 ** -k, 6)} mol/l?`, ans: k, abs: 0.05, sol: `Starke Säure: pH = −lg c = −lg 10${sup(-k)} = ${k}.` };
  if (t === 1) return { type: 'num', q: `pH-Wert einer Natronlauge mit c = ${fmt(10 ** -k, 6)} mol/l?`, ans: 14 - k, abs: 0.05, sol: `Starke Base: pOH = −lg c = ${k} → pH = 14 − ${k} = ${14 - k}.` };
  if (t === 2) { const kk = Math.min(k, 4); return { type: 'num', q: `pH-Wert einer Schwefelsäure mit c = ${fmt(5 * 10 ** -(kk + 1), 6)} mol/l (beide Protonen vollständig abgegeben)?`, ans: kk, abs: 0.05, sol: `[H⁺] = 2 · c = ${fmt(10 ** -kk, 6)} mol/l → pH = ${kk}.` }; }
  return { type: 'num', q: `In einer Lösung ist [OH⁻] = 10${sup(-k)} mol/l. pH-Wert?`, ans: 14 - k, abs: 0.05, sol: `pOH = ${k}, pH = 14 − pOH = ${14 - k}.` };
};
G.phWeak = () => {
  if (Math.random() < .35) return { type: 'num', q: 'pH-Wert einer Essigsäure mit c = 0,1 mol/l (pKs = 4,75)?', ans: 2.875, abs: 0.06, sol: 'Schwache Säure: pH = ½ · (pKs − lg c) = ½ · (4,75 + 1) = 2,875 ≈ 2,9.' };
  const p = rnd(3, 8), m = rnd(0, 3);
  return { type: 'num', q: `Eine schwache Säure HA (pKs = ${p}) hat c = ${fmt(10 ** -m, 4)} mol/l. pH-Wert?`, ans: (p + m) / 2, abs: 0.05, sol: `pH = ½ · (pKs − lg c) = ½ · (${p} + ${m}) = ${fmt((p + m) / 2)}.` };
};
G.buffer = () => {
  const p = pick([4.75, 6.4, 7.2, 9.25, 4, 5]), r = pick([10, 1, 0.1, 100, 0.01]);
  if (Math.random() < .6) return { type: 'num', q: `Puffer mit pKs = ${fmt(p)}, [A⁻] : [HA] = ${fmt(r)} : 1. pH-Wert?`, ans: p + lg(r), abs: 0.05, sol: `Henderson-Hasselbalch: pH = pKs + lg([A⁻]/[HA]) = ${fmt(p)} + lg ${fmt(r)} = ${fmt(p + lg(r))}.` };
  return { type: 'num', q: `Puffer (pKs = ${fmt(p)}) soll pH ${fmt(p + lg(r))} haben. Welches Verhältnis [A⁻] : [HA] brauchst du? (Zahl x für x : 1)`, ans: r, tol: 0.03, sol: `lg([A⁻]/[HA]) = pH − pKs = ${fmt(lg(r))} → Verhältnis = 10${sup(Math.round(lg(r)))} = ${fmt(r)}.` };
};
G.neutral = () => {
  const acid = pick([['HCl', 1], ['HNO₃', 1], ['H₂SO₄', 2]]), c1 = pick([0.1, 0.2, 0.5, 1]), V1 = pick([10, 20, 25, 50]), c2 = pick([0.1, 0.2, 0.5, 1]);
  const V2 = c1 * V1 * acid[1] / c2;
  return { type: 'num', q: `Wie viel ml Natronlauge (c = ${fmt(c2)} mol/l) neutralisieren ${V1} ml ${acid[0]} (c = ${fmt(c1)} mol/l)?`, ans: V2, unit: 'ml', sol: `n(H⁺) = ${fmt(c1)} · ${V1} ml${acid[1] > 1 ? ' · 2 (zweiprotonig)' : ''} = ${fmt(c1 * V1 * acid[1])} mmol = n(OH⁻) → V = ${fmt(c1 * V1 * acid[1])} ÷ ${fmt(c2)} = ${fmt(V2)} ml.` };
};
G.phDil = () => {
  const a = rnd(1, 3), k = rnd(1, 3);
  if (Math.random() < .5) return { type: 'num', q: `Salzsäure mit pH ${a} wird 1 : ${fmt(10 ** k)} mit Wasser verdünnt. Neuer pH?`, ans: a + k, abs: 0.05, sol: `[H⁺] sinkt um Faktor 10${sup(k)} → pH steigt um ${k}: ${a + k}.` };
  const b = a + k; return { type: 'num', q: `Um welchen Faktor ist [H₃O⁺] bei pH ${a} größer als bei pH ${b}?`, ans: 10 ** k, tol: 0.001, sol: `Jede pH-Stufe = Faktor 10 → 10${sup(k)} = ${fmt(10 ** k)}.` };
};
const PAIRS = [['HCl', 'Cl⁻'], ['H₂SO₄', 'HSO₄⁻'], ['HSO₄⁻', 'SO₄²⁻'], ['HNO₃', 'NO₃⁻'], ['H₃PO₄', 'H₂PO₄⁻'], ['H₂PO₄⁻', 'HPO₄²⁻'], ['HPO₄²⁻', 'PO₄³⁻'], ['H₂CO₃', 'HCO₃⁻'], ['HCO₃⁻', 'CO₃²⁻'], ['NH₄⁺', 'NH₃'], ['H₂O', 'OH⁻'], ['H₃O⁺', 'H₂O'], ['CH₃COOH', 'CH₃COO⁻'], ['HF', 'F⁻'], ['H₂S', 'HS⁻']];
G.conj = () => {
  const [a, b] = pick(PAIRS), askBase = Math.random() < .5;
  const all = [...new Set(PAIRS.flat())];
  return askBase ? mc4(`Was ist die konjugierte <b>Base</b> von <span class="f">${a}</span>?`, b, all.filter(x => x !== a), `Konjugierte Base = Säure minus ein H⁺: ${a} → ${b}.`) : mc4(`Was ist die konjugierte <b>Säure</b> von <span class="f">${b}</span>?`, a, all.filter(x => x !== b), `Konjugierte Säure = Base plus ein H⁺: ${b} → ${a}.`);
};
// Redox
const OXZ = [['H₂SO₄', 'S', 6, '2·(+1) + S + 4·(−2) = 0'], ['SO₂', 'S', 4, 'S + 2·(−2) = 0'], ['H₂S', 'S', -2, '2·(+1) + S = 0'], ['SO₄²⁻', 'S', 6, 'S + 4·(−2) = −2'], ['KMnO₄', 'Mn', 7, '+1 + Mn + 4·(−2) = 0'], ['MnO₂', 'Mn', 4, 'Mn + 2·(−2) = 0'], ['K₂Cr₂O₇', 'Cr', 6, '2·(+1) + 2·Cr + 7·(−2) = 0'], ['Fe₂O₃', 'Fe', 3, '2·Fe + 3·(−2) = 0'], ['FeO', 'Fe', 2, 'Fe + (−2) = 0'], ['HNO₃', 'N', 5, '+1 + N + 3·(−2) = 0'], ['NH₃', 'N', -3, 'N + 3·(+1) = 0'], ['NO₂', 'N', 4, 'N + 2·(−2) = 0'], ['N₂O', 'N', 1, '2·N + (−2) = 0'], ['NH₄⁺', 'N', -3, 'N + 4·(+1) = +1'], ['NO₂⁻', 'N', 3, 'N + 2·(−2) = −1'], ['H₃PO₄', 'P', 5, '3·(+1) + P + 4·(−2) = 0'], ['HClO₄', 'Cl', 7, '+1 + Cl + 4·(−2) = 0'], ['ClO⁻', 'Cl', 1, 'Cl + (−2) = −1'], ['Cl₂', 'Cl', 0, 'Element → 0'], ['H₂O₂', 'O', -1, 'Peroxid: 2·(+1) + 2·O = 0'], ['CH₄', 'C', -4, 'C + 4·(+1) = 0'], ['CH₃OH', 'C', -2, 'C + 4·(+1) + (−2) = 0'], ['HCHO (Methanal)', 'C', 0, 'C + 2·(+1) + (−2) = 0'], ['HCOOH', 'C', 2, 'C + 2·(+1) + 2·(−2) = 0'], ['CO₂', 'C', 4, 'C + 2·(−2) = 0'], ['CO', 'C', 2, 'C + (−2) = 0'], ['CO₃²⁻', 'C', 4, 'C + 3·(−2) = −2'], ['NaH', 'H', -1, 'Metallhydrid: Na +1 → H −1'], ['O₂', 'O', 0, 'Element → 0']];
G.oxz = () => { const [f, e, v, s] = pick(OXZ); return { type: 'num', q: `Oxidationszahl von <b>${e}</b> in <span class="f">${f}</span>?`, ans: v, abs: 0, sol: `${s} → ${e} = ${v > 0 ? '+' : ''}${v}.` }; };
const SR = [['Li', 'Li⁺', 1, -3.04], ['K', 'K⁺', 1, -2.93], ['Ca', 'Ca²⁺', 2, -2.87], ['Na', 'Na⁺', 1, -2.71], ['Mg', 'Mg²⁺', 2, -2.37], ['Al', 'Al³⁺', 3, -1.66], ['Zn', 'Zn²⁺', 2, -0.76], ['Fe', 'Fe²⁺', 2, -0.44], ['Ni', 'Ni²⁺', 2, -0.25], ['Pb', 'Pb²⁺', 2, -0.13], ['H₂', '2 H⁺', 2, 0], ['Cu', 'Cu²⁺', 2, 0.34], ['Ag', 'Ag⁺', 1, 0.80], ['Au', 'Au³⁺', 3, 1.50]];
G.galv = () => {
  const ms = SR.filter(x => x[0] !== 'H₂'); let a = pick(ms), b = pick(ms); while (a === b) b = pick(ms);
  const [an, ka] = a[3] < b[3] ? [a, b] : [b, a];
  if (Math.random() < .5) return mc4(`Galvanisches Element aus ${a[0]} und ${b[0]}. Welches Metall wird oxidiert (Minuspol)?`, an[0], [a[0], b[0], 'Beide Metalle', 'Keines der beiden', 'Das hängt nur von der Konzentration ab'], `${an[0]} ist unedler (E° = ${fmt(an[3])} V < ${fmt(ka[3])} V) → gibt Elektronen ab.`);
  return { type: 'num', q: `Zellspannung des galvanischen Elements ${a[0]}/${a[1]} ‖ ${b[0]}/${b[1]}? (E°: ${a[0]} ${fmt(a[3])} V, ${b[0]} ${fmt(b[3])} V)`, ans: ka[3] - an[3], abs: 0.011, unit: 'V', sol: `U = E°(Kathode) − E°(Anode) = ${fmt(ka[3])} − (${fmt(an[3])}) = ${fmt(ka[3] - an[3])} V.` };
};
G.redoxWho = () => {
  const r = pick([['Zn + Cu²⁺ → Zn²⁺ + Cu', 'Zn', 'Cu²⁺'], ['2 Na + Cl₂ → 2 NaCl', 'Na', 'Cl₂'], ['Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 'CO', 'Fe₂O₃'], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄', 'O₂'], ['Mg + 2 H⁺ → Mg²⁺ + H₂', 'Mg', 'H⁺'], ['Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag', 'Cu', 'Ag⁺']]);
  return mc4(`<span class="f">${r[0]}</span><br>Welcher Stoff wird <b>oxidiert</b> (ist das Reduktionsmittel)?`, r[1], [r[1], r[2]].concat(r[0].split(/[+→]/).map(s => s.trim().replace(/^\d+\s*/, '')).filter(s => s !== r[1] && s !== r[2])), `${r[1]} gibt Elektronen ab (Oxidationszahl steigt), ${r[2]} nimmt sie auf und wird reduziert.`);
};
// Organik mit Molekül-Engine
G.nameMol = () => { const st = randomMol(), R = C.nameMolecule(st); return { type: 'mc', ...(() => { const o = nameOptions(st, R.name); return { o, a: o.indexOf(R.name) }; })(), q: 'Wie heißt dieses Molekül nach IUPAC?', mol: R.name + ', Summenformel ' + R.formula, svg: drawMol(st, R, { showMain: false, skel: Math.random() < .7 }), sol: C.steps(R).join('<br>') }; };
G.classMol = () => {
  let st, R; do { st = randomMol(); R = C.nameMolecule(st); } while (!R.ptype && Math.random() < .7);
  const cls = C.classify(R).filter(c => !/Löslichkeit|Ungesättigt/.test(c.title));
  const right = cls.length ? cls[0].title.replace(/ \(.*/, '') : 'Alkan';
  const all = ['Alkan', 'Alken', 'Alkin', 'Alkohol', 'Aldehyd', 'Keton', 'Carbonsäure', 'Ester', 'Amin', 'Amid', 'Ether', 'Halogenalkan'];
  const main = { acid: 'Carbonsäure', ester: 'Ester', amide: 'Amid', aldehyde: 'Aldehyd', ketone: 'Keton', alcohol: 'Alkohol', amine: 'Amin' }[R.ptype] || right;
  return mc4(`Zu welcher Stoffklasse gehört <b>${R.name}</b> (wichtigste Gruppe)?`, main, all, C.classify(R).filter(c => c.title.startsWith(main.slice(0, 5)))[0]?.text || '', { mol: R.name + ', Summenformel ' + R.formula, svg: drawMol(st, R, { showMain: false, skel: Math.random() < .7 }) });
};
// Biomoleküle
const AA = [
  ['Gly', 'G', 'Glycin', 'H', 'unpolar', 75], ['Ala', 'A', 'Alanin', 'CH₃', 'unpolar', 89], ['Val', 'V', 'Valin', 'CH(CH₃)₂', 'unpolar', 117], ['Leu', 'L', 'Leucin', 'CH₂CH(CH₃)₂', 'unpolar', 131],
  ['Ile', 'I', 'Isoleucin', 'CH(CH₃)CH₂CH₃', 'unpolar', 131], ['Pro', 'P', 'Prolin', 'Ring (C₃H₆) zum N', 'unpolar', 115], ['Phe', 'F', 'Phenylalanin', 'CH₂–C₆H₅', 'unpolar, aromatisch', 165], ['Trp', 'W', 'Tryptophan', 'CH₂–Indol', 'unpolar, aromatisch', 204],
  ['Met', 'M', 'Methionin', 'CH₂CH₂–S–CH₃', 'unpolar, S-haltig', 149], ['Ser', 'S', 'Serin', 'CH₂OH', 'polar', 105], ['Thr', 'T', 'Threonin', 'CH(OH)CH₃', 'polar', 119], ['Cys', 'C', 'Cystein', 'CH₂SH', 'polar, S-haltig', 121],
  ['Tyr', 'Y', 'Tyrosin', 'CH₂–C₆H₄–OH', 'polar, aromatisch', 181], ['Asn', 'N', 'Asparagin', 'CH₂CONH₂', 'polar', 132], ['Gln', 'Q', 'Glutamin', 'CH₂CH₂CONH₂', 'polar', 146],
  ['Asp', 'D', 'Asparaginsäure', 'CH₂COOH', 'sauer', 133], ['Glu', 'E', 'Glutaminsäure', 'CH₂CH₂COOH', 'sauer', 147], ['Lys', 'K', 'Lysin', '(CH₂)₄NH₂', 'basisch', 146],
  ['Arg', 'R', 'Arginin', '(CH₂)₃–NH–C(NH)NH₂', 'basisch', 174], ['His', 'H', 'Histidin', 'CH₂–Imidazol', 'basisch', 155]
].map(([k3, k1, nm, R, cls, M]) => ({ k3, k1, nm, R, cls, M }));
const YL = { Glycin: 'Glycyl', Alanin: 'Alanyl', Valin: 'Valyl', Leucin: 'Leucyl', Isoleucin: 'Isoleucyl', Prolin: 'Prolyl', Phenylalanin: 'Phenylalanyl', Tryptophan: 'Tryptophyl', Methionin: 'Methionyl', Serin: 'Seryl', Threonin: 'Threonyl', Cystein: 'Cysteinyl', Tyrosin: 'Tyrosyl', Asparagin: 'Asparaginyl', Glutamin: 'Glutaminyl', Asparaginsäure: 'Aspartyl', Glutaminsäure: 'Glutamyl', Lysin: 'Lysyl', Arginin: 'Arginyl', Histidin: 'Histidyl' };
const mainCls = c => c.split(',')[0];
G.aaClass = () => { const a = pick(AA); return mc4(`Zu welcher Gruppe gehört <b>${a.nm}</b> (${a.k3}, Seitenkette –${a.R})?`, mainCls(a.cls), ['unpolar', 'polar', 'sauer', 'basisch'], `${a.nm}: ${a.cls}. Sauer = zusätzliche COOH (Asp, Glu); basisch = zusätzliche N-Gruppe (Lys, Arg, His).`); };
G.peptide = () => {
  const t = rnd(0, 1);
  if (t === 0) { const n = rnd(3, 12); return { type: 'num', q: `Ein Peptid aus ${n} Aminosäuren entsteht durch Kondensation. Wie viele Wassermoleküle werden dabei frei?`, ans: n - 1, abs: 0, sol: `n Aminosäuren → n − 1 Peptidbindungen → ${n - 1} H₂O.` }; }
  const a = pick(AA), b = pick(AA); return { type: 'num', q: `Molare Masse des Dipeptids ${a.k3}-${b.k3}? (${a.nm} ${a.M} g/mol, ${b.nm} ${b.M} g/mol)`, ans: a.M + b.M - 18, abs: 0.5, unit: 'g/mol', sol: `${a.M} + ${b.M} − 18 (Wasser) = ${a.M + b.M - 18} g/mol.` };
};
const FA = [['Buttersäure', 4, []], ['Palmitinsäure', 16, []], ['Stearinsäure', 18, []], ['Ölsäure', 18, [9]], ['Linolsäure', 18, [9, 12]], ['α-Linolensäure', 18, [9, 12, 15]], ['Arachidonsäure', 20, [5, 8, 11, 14]], ['Palmitoleinsäure', 16, [9]]];
const faM = f => 12 * f[1] + (2 * f[1] - 2 * f[2].length) + 32;
G.fatty = () => {
  const f = pick(FA.filter(x => x[2].length)), om = f[1] - Math.max(...f[2]);
  if (Math.random() < .5) return { type: 'num', q: `${f[0]} ist C${f[1]}:${f[2].length} mit Doppelbindungen bei Δ${f[2].join(',')}. Zu welcher ω-Familie gehört sie? (Zahl)`, ans: om, abs: 0, sol: `ω = Kettenlänge − Position der letzten Doppelbindung (vom COOH-Ende) = ${f[1]} − ${Math.max(...f[2])} = ${om} → ω-${om}.` };
  return { type: 'num', q: `Wie viele H-Atome hat ${f[0]} (C${f[1]}:${f[2].length}, eine Carbonsäure)?`, ans: 2 * f[1] - 2 * f[2].length, abs: 0, sol: `Gesättigte Fettsäure CₙH₂ₙO₂ → ${2 * f[1]} H; jede Doppelbindung −2 H → ${2 * f[1] - 2 * f[2].length}.` };
};

// ================= TMSnat-Stil: Säure-Base & Rechnen =================
// Aufgaben mit 5 Antworten, Zahlenangaben in M / mM / µM, Massen im Aufgabentext, typische Fehler als falsche Antworten.
const MM = Object.assign({ He: 4, Li: 7, Be: 9, B: 11, Ne: 20, Mg: 24, Al: 27, Si: 28, P: 31, Ar: 40, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 64, Zn: 65, Ag: 108, Ba: 137, Pb: 207, Hg: 201, Au: 197, Cr: 52, Pt: 195, K: 39, Ca: 40, Na: 23, Br: 80, I: 127 }, C.MASS);
function parseFormula(s) {
  s = s.replace(/\s/g, '').replace(/[₀-₉]/g, d => SUBD.indexOf(d));
  const tot = {};
  for (let p of s.split(/[·*.]/)) {
    let mult = 1; const m0 = p.match(/^(\d+)(.*)$/); if (m0) { mult = +m0[1]; p = m0[2]; }
    const stack = [{}]; let i = 0;
    while (i < p.length) {
      const ch = p[i];
      if (ch === '(') { stack.push({}); i++; }
      else if (ch === ')') { i++; let num = ''; while (/\d/.test(p[i] || '')) num += p[i++]; if (stack.length < 2) throw new Error('Klammern passen nicht'); const t = stack.pop(), k = +(num || 1); for (const e in t) stack[stack.length - 1][e] = (stack[stack.length - 1][e] || 0) + t[e] * k; }
      else { const m = p.slice(i).match(/^([A-Z][a-z]?)(\d*)/); if (!m) throw new Error('Unbekanntes Zeichen bei „' + p.slice(i) + '“'); if (!MM[m[1]]) throw new Error('Element „' + m[1] + '“ nicht in der Tabelle'); const t = stack[stack.length - 1]; t[m[1]] = (t[m[1]] || 0) + +(m[2] || 1); i += m[0].length; }
    }
    if (stack.length !== 1) throw new Error('Klammern passen nicht');
    for (const e in stack[0]) tot[e] = (tot[e] || 0) + stack[0][e] * mult;
  }
  return tot;
}
const massOf = f => { const t = parseFormula(f); return Object.keys(t).reduce((s, e) => s + t[e] * MM[e], 0); };
const subF = f => f.replace(/\d/g, d => SUBD[d]);
const nice = x => Math.abs(x - Number(x.toPrecision(2))) < 1e-9 * Math.max(1, Math.abs(x));
function fmtC(c) { // Konzentration wie im Test: M, mM oder µM
  if (c >= 0.1 && Math.random() < .8) return fmt(c) + ' M';
  if (c >= 1e-4) return fmt(c * 1000) + ' mM';
  return fmt(c * 1e6) + ' µM';
}
const fmtV = ml => ml >= 1000 && ml % 1000 === 0 ? fmt(ml / 1000) + ' l' : fmt(ml) + ' ml';
// Zahl-Aufgabe in 5 Antworten umwandeln (typische Fehler zuerst)
function toMC(q) {
  const show = x => fmt(x, 4) + (q.unit ? ' ' + q.unit : '');
  const right = show(q.ans);
  let cands = (q.wrong || []).filter(x => isFinite(x) && x >= 0 || (q.abs != null && isFinite(x)));
  if (q.abs != null) cands = cands.concat([q.ans + 1, q.ans - 1, q.ans + 2, q.ans - 2, q.ans + 0.5, q.ans + 3]);
  else cands = cands.concat([q.ans * 10, q.ans / 10, q.ans * 2, q.ans / 2, q.ans * 100, q.ans / 100, q.ans * 3]);
  if (q.abs != null && q.ans >= 0) cands = cands.filter(x => x >= 0);
  if (q.abs == null && q.ans > 0) cands = cands.filter(x => x > 0);
  const seen = new Set([right]), w = [];
  for (const x of cands) { const s = show(x); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length >= 4) break; }
  let o = shuffle([right].concat(w)), a = o.indexOf(right);
  if (Math.random() < .1) { o[a] = NONE; o = o.filter(x => x !== NONE).concat([NONE]); a = o.length - 1; return Object.assign({}, q, { type: 'mc', o, a, sol: 'Richtig wäre ' + right + '. Diese Zahl stand nicht zur Auswahl → „Keine der genannten Antworten“. ' + (q.sol || '') }); }
  return Object.assign({}, q, { type: 'mc', o, a });
}

const PARTNER = { acid: [['NaOH', 1], ['KOH', 1], ['NaOH', 1]], base: [['HCl', 1], ['HNO₃', 1], ['H₂SO₄', 2]] };
const VOLS = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150, 200, 250, 300];
function comboFor(n, kind, exclude) { // n in mmol, liefert "V ml c M Formel"
  for (let t = 0; t < 80; t++) {
    const [f, z] = pick(PARTNER[kind]), V = pick(VOLS), c = n / (V * z);
    if (c > 0 && c <= 6 && nice(c * 1000) && c * 1000 >= 0.5) { const s = `${fmtV(V)} ${fmtC(c)} ${f}`; if (!exclude || !exclude.has(s)) return s; }
  }
  return null;
}
G.neutCompare = () => {
  const T = pick([['Salzsäure', 'HCl', 1, 'acid'], ['Salpetersäure', 'HNO₃', 1, 'acid'], ['Schwefelsäure', 'H₂SO₄', 2, 'acid'], ['Natronlauge', 'NaOH', 1, 'base'], ['Magnesiumhydroxid-Lösung (wenn es vollständig löslich wäre)', 'Mg(OH)₂', 2, 'base']]);
  const V = pick([20, 25, 40, 50, 60, 100]), c = pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), n = V * c * T[2];
  const partnerKind = T[3] === 'acid' ? 'acid' : 'base';
  const seen = new Set(), right = comboFor(n, partnerKind, seen); if (!right) return G.neutCompare(); seen.add(right);
  const wr = [];
  for (const f of shuffle([0.5, 2, 10, 0.1, 1.5, 3, 0.25, 4])) { const s = comboFor(n * f, partnerKind, seen); if (s) { seen.add(s); wr.push(s); } if (wr.length === 4) break; }
  const ion = T[3] === 'acid' ? 'H⁺' : 'OH⁻', other = T[3] === 'acid' ? 'OH⁻' : 'H⁺';
  return mc4(`Womit lassen sich ${V} ml einer ${fmtC(c)} ${T[0]} (${T[1]}) neutralisieren?`, right, wr, `Neutral heißt n(${ion}) = n(${other}). Hier: ${V} ml · ${fmt(c)} mol/l${T[2] > 1 ? ' · 2' : ''} = ${fmt(n)} mmol ${ion}. Rechne für jede Antwort V · c · (Zahl der H⁺ bzw. OH⁻ pro Teilchen) aus – nur ${right} ergibt ebenfalls ${fmt(n)} mmol. Achtung: mM = mmol/l, H₂SO₄ gibt 2 H⁺ ab.`);
};
G.mixPH = () => {
  const V = pick([10, 20, 25, 50, 100]), c2 = pick([0.1, 0.2, 0.3, 0.4, 0.5]), k = rnd(1, 2), acidEx = Math.random() < .6;
  const ex = 2 * 10 ** -k; // Überschuss vor dem Mischen (mol/l), nach Verdopplung des Volumens 10^-k
  const cA = acidEx ? c2 + ex : c2, cB = acidEx ? c2 : c2 + ex;
  if (!nice(cA) || !nice(cB)) return G.mixPH();
  const pH = acidEx ? k : 14 - k;
  const wrong = acidEx ? [-lg(ex), -lg(cA), 14 - k, 7, k + 1] : [14 + lg(ex), 14 + lg(cB), k, 7, 13 - k];
  return { type: 'num', q: `${V} ml Salzsäure (${fmtC(cA)}) und ${V} ml Natronlauge (${fmtC(cB)}) werden gemischt. Welchen pH-Wert hat die Mischung?`, ans: pH, abs: 0.05, wrong,
    sol: `H⁺ und OH⁻ neutralisieren sich 1 : 1. Überschuss: ${fmt(Math.abs(cA - cB))} mol/l · ${V} ml = ${fmt(ex * V)} mmol ${acidEx ? 'H⁺' : 'OH⁻'}. Das Volumen verdoppelt sich auf ${2 * V} ml → c = 10${sup(-k)} mol/l → ${acidEx ? 'pH = ' + k : 'pOH = ' + k + ', pH = ' + (14 - k)}. Häufiger Fehler: das neue Gesamtvolumen vergessen.` };
};
G.addWater = () => {
  const acid = Math.random() < .55, V0 = pick([0.5, 1, 2, 40, 100]), unitL = V0 < 10;
  const Vtxt = unitL ? fmt(V0) + ' l' : V0 + ' ml', u = unitL ? 'l' : 'ml';
  if (acid && Math.random() < .15) {
    const a = rnd(3, 5), b = rnd(8, 9), F = 10 ** (b - a);
    const o = shuffle([...new Set([V0 * (F - 1), V0 * F, V0 * (b - a), V0 * 10, V0 * (F + 1), V0 * 100].map(x => fmt(x) + ' ' + u))].slice(0, 4)).concat([NONE]);
    return { type: 'mc', q: `Wie viel Wasser musst du ${Vtxt} Salzsäure mit pH ${a} hinzufügen, um pH ${b} zu erhalten?`, o, a: 4, sol: `Falle: Durch Verdünnen einer Säure kommt der pH-Wert der 7 nur beliebig nahe, wird aber nie basisch (das Wasser selbst liefert 10⁻⁷ mol/l H⁺). Also: keine der Zahlen.` };
  }
  if (Math.random() < .35) {
    // krumme pH-Schritte wie im Kurs: lg 2 ≈ 0,3, lg 4 ≈ 0,6, lg 5 ≈ 0,7
    const [dd, F] = pick([[0.3, 2], [0.6, 4], [0.7, 5], [1.3, 20], [0.9, 8]]), stoff = pick(acid ? ['Salpetersäure-Lösung', 'Salzsäure', 'Bromwasserstoffsäure-Lösung'] : ['Natronlauge', 'Kalilauge']);
    const a = acid ? pick([1, 1.4, 2, 2.3]) : pick([12, 12.6, 11.7]), b = +(acid ? a + dd : a - dd).toFixed(1);
    return LV({ type: 'num', q: `Der pH-Wert von ${Vtxt} ${stoff} beträgt ${fmt(a)}. Wie viel Wasser muss in etwa hinzugegeben werden, um eine Lösung mit dem pH-Wert ${fmt(b)} zu erhalten?`, ans: V0 * (F - 1), unit: u, wrong: [V0 * F, V0, V0 * (F + 1), V0 * dd * 10, V0 * 10],
      sol: `pH-Änderung ${fmt(dd)} → Verdünnungsfaktor 10${sup(fmt(dd))} ≈ ${F} (Merke: lg 2 ≈ 0,3, lg 4 ≈ 0,6, lg 5 ≈ 0,7, lg 8 ≈ 0,9). Endvolumen ${fmt(V0)} · ${F} = ${fmt(V0 * F)} ${u}, hinzufügen: ${fmt(V0 * (F - 1))} ${u}.` }, { lvl: 3 });
  }
  const d = rnd(1, 3), a = acid ? rnd(1, 4 - (d > 2 ? 1 : 0)) : rnd(11, 13), b = acid ? a + d : a - d;
  if ((acid && b >= 7) || (!acid && b <= 7)) return G.addWater();
  const F = 10 ** d, ans = V0 * (F - 1);
  return { type: 'num', q: `${Vtxt} ${acid ? 'Salzsäure' : 'Natronlauge'} mit pH ${a} sollen durch Zugabe von Wasser auf pH ${b} gebracht werden. Wie viel Wasser muss man hinzufügen?`, ans, unit: u, wrong: [V0 * F, V0 * (F + 1), V0 * d, V0 * F / 10 - V0, V0 * 2 * d],
    sol: `${d} pH-Stufe(n) = Verdünnung um 10${sup(d)} = ${fmt(F)}. Endvolumen: ${fmt(V0)} · ${fmt(F)} = ${fmt(V0 * F)} ${u}. Hinzufügen muss man nur die Differenz: ${fmt(V0 * F)} − ${fmt(V0)} = ${fmt(ans)} ${u}. (Gerne als Falle: das Endvolumen statt der zugegebenen Menge.)` };
};
const SALTS = [['Calciumnitrat', 'Ca(NO3)2', 1, 2, 'Ca²⁺', 'NO₃⁻'], ['Natriumphosphat', 'Na3PO4', 3, 1, 'Na⁺', 'PO₄³⁻'], ['Magnesiumchlorid', 'MgCl2', 1, 2, 'Mg²⁺', 'Cl⁻'], ['Kaliumsulfat', 'K2SO4', 2, 1, 'K⁺', 'SO₄²⁻'], ['Aluminiumsulfat', 'Al2(SO4)3', 2, 3, 'Al³⁺', 'SO₄²⁻'], ['Calciumchlorid', 'CaCl2', 1, 2, 'Ca²⁺', 'Cl⁻'], ['Ammoniumsulfat', '(NH4)2SO4', 2, 1, 'NH₄⁺', 'SO₄²⁻'], ['Natriumcarbonat', 'Na2CO3', 2, 1, 'Na⁺', 'CO₃²⁻']];
G.saltIons = () => {
  const [nm, f, a, b, ca, an] = pick(SALTS), t = rnd(0, 2), c = pick([0.005, 0.01, 0.02, 0.05, 0.1, 0.2]);
  if (t === 0) return { type: 'num', q: `Welche Gesamtionenkonzentration hat eine ${fmtC(c)} ${nm}-Lösung (${subF(f)}, vollständig dissoziiert)?`, ans: c * (a + b), unit: 'mol/l', wrong: [c, c * a, c * b, c * (a + b + 1), c * 2],
    sol: `${subF(f)} → ${a > 1 ? a + ' ' : ''}${ca} + ${b > 1 ? b + ' ' : ''}${an}: ${a + b} Ionen pro Formeleinheit → ${fmt(c)} · ${a + b} = ${fmt(c * (a + b))} mol/l.` };
  const V = pick([100, 200, 250, 400, 500]);
  if (t === 1) { const ca_ = c * b; return { type: 'num', q: `In ${V} ml einer ${nm}-Lösung beträgt die Anionenkonzentration (${an}) ${fmt(ca_)} mol/l. Welche Stoffmenge ${nm} ist gelöst?`, ans: c * V, unit: 'mmol', wrong: [ca_ * V, ca_ * V * b, c * V * (a + b), c, ca_ * V / (a + b)],
    sol: `Pro ${subF(f)} entstehen ${b} ${an}. c(Salz) = ${fmt(ca_)} ÷ ${b} = ${fmt(c)} mol/l. n = c · V = ${fmt(c)} mol/l · ${V} ml = ${fmt(c * V)} mmol.` }; }
  return { type: 'num', q: `Wie groß ist die Konzentration der Kationen (${ca}) in einer ${fmtC(c)} ${nm}-Lösung?`, ans: c * a, unit: 'mol/l', wrong: [c, c * (a + b), c * b, c * a * 2], sol: `Pro Formeleinheit ${a} ${ca} → ${fmt(c)} · ${a} = ${fmt(c * a)} mol/l.` };
};
const MMQ = [['Acetat', 'CH3COO', 'CH₃COO⁻'], ['Ammoniumnitrat', 'NH4NO3'], ['Phosphorsäure', 'H3PO4'], ['Magnesiumphosphat', 'Mg3(PO4)2'], ['Calciumcarbonat', 'CaCO3'], ['Natriumhydrogencarbonat', 'NaHCO3'], ['Kaliumsulfat', 'K2SO4'], ['Ammoniumsulfat', '(NH4)2SO4'], ['Dinatriumhydrogenphosphat', 'Na2HPO4'], ['Kaliumdihydrogenphosphat', 'KH2PO4'], ['Calciumnitrat', 'Ca(NO3)2'], ['Lactat', 'C3H5O3', 'C₃H₅O₃⁻ (Milchsäure-Anion)'], ['Hydrogencarbonat', 'HCO3', 'HCO₃⁻'], ['Schwefelsäure', 'H2SO4'], ['Aluminiumsulfat', 'Al2(SO4)3']];
G.molarStem = () => {
  const [nm, f, disp] = pick(MMQ), M = massOf(f), els = Object.keys(parseFormula(f));
  const extra = shuffle(['H', 'C', 'N', 'O', 'Na', 'S', 'P', 'K', 'Cl', 'Ca', 'Mg'].filter(e => !els.includes(e))).slice(0, 3);
  const given = shuffle(els.concat(extra)).map(e => `${e}: ${MM[e]}`).join(', ');
  const noPar = f.includes('(') ? massOf(f.replace(/\)(\d)/, ')')) : M + 16;
  const n = Math.random() < .35 ? pick([2, 3, 0.5]) : 1;
  const ans = M * n;
  return { type: 'num', q: n === 1 ? `Wie groß ist die molare Masse von ${nm}${disp ? ' (' + disp + ')' : ''}?<br><span class="muted">Molare Massen in g/mol: ${given}</span>` : `Welche Masse haben ${fmt(n)} mol ${nm}?<br><span class="muted">Molare Massen in g/mol: ${given}</span>`,
    ans, unit: n === 1 ? 'g/mol' : 'g', abs: 0.5, wrong: [noPar * n, (M + 1) * n, (M - 1) * n, M, (M + 16) * n, (M - 16) * n],
    sol: `${disp || subF(f)}: ${Object.entries(parseFormula(f)).map(([e, k]) => `${k > 1 ? k + '·' : ''}${MM[e]} (${e})`).join(' + ')} = ${fmt(M)} g/mol${n !== 1 ? ` → · ${fmt(n)} mol = ${fmt(ans)} g` : ''}. ${f.includes('(') ? 'Index hinter der Klammer gilt für alles in der Klammer!' : ''}${disp && /⁻/.test(disp) ? ' Das abgegebene H⁺ fehlt im Anion (z. B. Acetat 59 statt Essigsäure 60).' : ''}` };
};
G.ionCount = () => {
  const p = rnd(2, 6), V = pick([['1 µl', 1e-6], ['1 ml', 1e-3], ['10 µl', 1e-5], ['1 l', 1]]), N = 10 ** -p * V[1] * 6e23;
  return { type: 'num', q: `Wie viele H⁺-Ionen enthält ${V[0]} einer Lösung mit pH ${p}?`, ans: N, tol: 0.01, wrong: [10 ** -p, N * 1000, N / 1000, 10 ** -p * V[1], N * 10],
    sol: `[H⁺] = 10${sup(-p)} mol/l · ${fmt(V[1])} l = ${fmt(10 ** -p * V[1])} mol · 6 · 10²³ /mol = ${fmt(N)} Ionen.` };
};
G.weakBase = () => {
  const c = pick([0.1, 0.01, 0.001]), m = -lg(c);
  if (Math.random() < .5) {
    const pKs = pick([9.2, 9.25]), pKb = 14 - pKs, pOH = (pKb + m) / 2, pH = 14 - pOH;
    return { type: 'num', q: `Welchen pH-Wert hat eine Ammoniaklösung mit c = ${fmtC(c)}? (pKs von NH₄⁺ = ${fmt(pKs)})`, ans: pH, abs: 0.06, wrong: [pOH, (pKs + m) / 2, 14 - m, pKs, (pKs - m) / 2],
      sol: `NH₃ ist eine schwache Base: erst pKb = 14 − pKs = ${fmt(pKb)}. pOH = ½ · (pKb − lg c) = ½ · (${fmt(pKb)} + ${m}) = ${fmt(pOH)}. pH = 14 − pOH = ${fmt(pH)}.` };
  }
  const pKb = pick([4.75, 4.8]), pKs = 14 - pKb, pH = (pKs + m) / 2;
  return { type: 'num', q: `Der pKB-Wert von NH₃ beträgt ${fmt(pKb)}. Welchen pH-Wert hat eine ${fmtC(c)} NH₄⁺-Lösung (z. B. NH₄Cl)?`, ans: pH, abs: 0.06, wrong: [(pKb + m) / 2, 14 - (pKb + m) / 2, pKs, pKb, m],
    sol: `NH₄⁺ ist die konjugierte schwache Säure: pKs = 14 − ${fmt(pKb)} = ${fmt(pKs)}. pH = ½ · (pKs − lg c) = ½ · (${fmt(pKs)} + ${m}) = ${fmt(pH)}.` };
};
const ratioTxt = e => e >= 0 ? `1 : ${fmt(10 ** e)}` : `${fmt(10 ** -e)} : 1`; // Säure : Base, Base/Säure = 10^e
G.bufferPKB = () => {
  const pKs = rnd(3, 9), e = rnd(-3, 3), pH = pKs + e, pKb = 14 - pKs;
  const right = ratioTxt(e), wr = [ratioTxt(-e), ratioTxt(pH - pKb), ratioTxt(e + 1), ratioTxt(e - 1), ratioTxt(-(pH - pKb))];
  return mc4(`Ein Puffer soll pH ${pH} haben. Der pKB-Wert der konjugierten Base beträgt ${pKb}. Welches Verhältnis braucht man? (Säure : konjugierte Base)`, right, wr,
    `Erst umrechnen: pKs = 14 − pKB = ${pKs}. Henderson-Hasselbalch: lg([A⁻]/[HA]) = pH − pKs = ${e} → [A⁻]/[HA] = 10${sup(e)} → Säure : Base = ${right}. Fallen: pKB direkt einsetzen oder das Verhältnis umdrehen.`);
};
const BUFS = [['Methansäure / Formiat', 3.75], ['Essigsäure / Acetat', 4.75], ['Kohlensäure / Hydrogencarbonat', 6.4], ['Dihydrogenphosphat / Hydrogenphosphat', 7.2], ['Ammonium / Ammoniak', 9.25], ['Hydrogencarbonat / Carbonat', 10.3]];
G.bufferChoice = () => {
  const t = pick(BUFS), target = Math.round(t[1]), asKb = Math.random() < .5;
  if (BUFS.filter(b => Math.abs(b[1] - target) <= Math.abs(t[1] - target)).length > 1) return G.bufferChoice();
  const lab = b => asKb ? `${b[0]} (pKB der Base = ${fmt(14 - b[1])})` : `${b[0]} (pKs = ${fmt(b[1])})`;
  return mc4(`Welcher Puffer eignet sich am besten, um eine Lösung bei pH ${target} zu halten?`, lab(t), BUFS.filter(b => b !== t).map(lab),
    `Ein Puffer wirkt am besten bei pH ≈ pKs (± 1). ${asKb ? 'Gegeben ist pKB, also erst pKs = 14 − pKB rechnen. ' : ''}${t[0]}: pKs = ${fmt(t[1])} liegt am nächsten an ${target}.`);
};
const SALTPH = [['K₃PO₄', 3, 'Phosphat ist eine recht starke Base'], ['Na₂CO₃', 2.5, 'Carbonat ist eine starke Base'], ['K₂CO₃', 2.5, 'Carbonat ist eine starke Base'], ['CH₃COONa', 1.5, 'Acetat ist eine schwache Base'], ['NaHCO₃', 1, 'Hydrogencarbonat wirkt schwach basisch'], ['Na₂HPO₄', 1, 'Hydrogenphosphat wirkt schwach basisch'], ['NaCl', 0, 'Na⁺ und Cl⁻ reagieren nicht mit Wasser'], ['KCl', 0, 'neutral'], ['Na₂SO₄', 0, 'Sulfat ist eine extrem schwache Base: neutral'], ['KNO₃', 0, 'neutral'], ['NH₄Cl', -1.5, 'NH₄⁺ ist eine schwache Säure'], ['NaH₂PO₄', -1, 'Dihydrogenphosphat wirkt schwach sauer'], ['KHSO₄', -2.5, 'Hydrogensulfat ist eine recht starke Säure'], ['NaHSO₄', -2.5, 'Hydrogensulfat ist eine recht starke Säure']];
G.saltPH = () => {
  const mode = pick(['max', 'min', 'zero']);
  for (let t = 0; t < 40; t++) {
    const five = shuffle(SALTPH).slice(0, 5), key = s => mode === 'max' ? -s[1] : mode === 'min' ? s[1] : Math.abs(s[1]);
    const sorted = five.slice().sort((a, b) => key(a) - key(b));
    if (key(sorted[0]) === key(sorted[1])) continue;
    const q = { max: 'Welches Salz erhöht bei gleicher Konzentration den pH-Wert einer wässrigen Lösung am stärksten?', min: 'Welches Salz senkt bei gleicher Konzentration den pH-Wert am stärksten?', zero: 'Welches Salz verändert den pH-Wert von Wasser am wenigsten?' }[mode];
    return mc4(q, sorted[0][0], five.map(s => s[0]), five.map(s => `${s[0]}: ${s[2]}`).join('; ') + '. Regel: Anion einer schwachen Säure → basisch, Kation einer schwachen Base (NH₄⁺) oder Hydrogensulfat → sauer, Ionen starker Säuren/Basen → neutral.');
  }
  return G.saltPH();
};
const CATS = [['Na', 1], ['K', 1], ['Ca', 2], ['Mg', 2], ['Al', 3], ['NH4', 1]], ANS = [['Cl', 1], ['NO3', 1], ['SO4', 2], ['CO3', 2], ['PO4', 3], ['HCO3', 1], ['H2PO4', 1], ['HPO4', 2], ['NO2', 1], ['OH', 1]];
const poly = s => /[A-Z].*[A-Z]|\d/.test(s);
const saltF = (c, a, x, y) => (x > 1 ? (poly(c) ? `(${c})${x}` : c + x) : c) + (y > 1 ? (poly(a) ? `(${a})${y}` : a + y) : a);
G.saltFormula = () => {
  const pairs = []; while (pairs.length < 5) { const c = pick(CATS), a = pick(ANS); if (c[1] === a[1] && Math.random() < .5) continue; if (!pairs.some(p => p[0] === c && p[1] === a)) pairs.push([c, a]); }
  const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const correct = ([c, a]) => { const l = c[1] * a[1] / g(c[1], a[1]); return saltF(c[0], a[0], l / c[1], l / a[1]); };
  const wrongF = ([c, a]) => { const x = l => saltF(c[0], a[0], ...l); const ok = correct([c, a]); for (const v of shuffle([[1, 1], [a[1], c[1]], [1, 2], [2, 1], [1, 3], [3, 2], [2, 3]])) { const s = x(v); if (s !== ok) return s; } return x([2, 2]); };
  const o = pairs.map((p, i) => i === 0 ? correct(p) : wrongF(p));
  const right = subF(o[0]), opts = shuffle(o.map(subF));
  return { type: 'mc', q: 'Welche Verbindung ist am ehesten richtig formuliert?', o: opts, a: opts.indexOf(right), sol: `Ladungen müssen sich aufheben. ${pairs.map(([c, a]) => `${c[0]}${sup((c[1] > 1 ? c[1] : '') + '+')} + ${a[0]}${sup((a[1] > 1 ? a[1] : '') + '-')} → ${subF(correct([c, a]))}`).join('; ')}.` };
};
const ACIDSALT = [['Salpetersäure', 'NO3', 1], ['salpetrigen Säure', 'NO2', 1], ['Schwefelsäure', 'SO4', 2], ['schwefligen Säure', 'SO3', 2], ['Kohlensäure', 'CO3', 2], ['Phosphorsäure', 'PO4', 3], ['Salzsäure', 'Cl', 1]];
G.saltOfAcid = () => {
  const t = pick(ACIDSALT), cat = pick([['Na', 1], ['K', 1], ['Ca', 2]]);
  const mk = (an, z) => { const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }; const l = cat[1] * z / g(cat[1], z); return subF(saltF(cat[0], an, l / cat[1], l / z)); };
  const right = mk(t[1], t[2]), wr = ACIDSALT.filter(x => x !== t && x[1] !== t[1]).map(x => mk(x[1], x[2]));
  return mc4(`Was ist ein Salz der ${t[0]}?`, right, wr, 'Endungen: -säure → -at (Nitrat, Sulfat, Carbonat, Phosphat), -ige Säure → -it (Nitrit, Sulfit), Salzsäure → Chlorid. Nitrat NO₃⁻ vs. Nitrit NO₂⁻: ein O weniger.');
};
G.strongest = () => {
  const ps = shuffle([-3, -1, 1, 2, 3, 4, 5, 7, 9, 10, 12]).slice(0, 5), min = Math.min(...ps);
  const lab = p => Math.random() < .5 ? `pKs = ${p}` : `Ks = 10${sup(-p)} mol/l`;
  const o = ps.map(lab), right = o[ps.indexOf(min)];
  return { type: 'mc', q: 'Welche Säure ist am stärksten?', o, a: o.indexOf(right), sol: `pKs = −lg Ks. Je größer Ks bzw. je kleiner pKs, desto stärker. Umgerechnet: ${ps.map(p => 'pKs ' + p).join(', ')} → am kleinsten: ${min}.` };
};
const AMPH = ['H₂O', 'HCO₃⁻', 'H₂PO₄⁻', 'HPO₄²⁻', 'HSO₄⁻', 'HS⁻', 'Glycin (Aminosäure)'], NOAMPH = ['H₃O⁺', 'PO₄³⁻', 'CO₃²⁻', 'NH₄⁺', 'CH₃COO⁻', 'Cl⁻', 'H₃PO₄', 'OH⁻', 'Na⁺'];
G.ampholyt = () => {
  const neg = Math.random() < .5;
  const right = neg ? pick(NOAMPH) : pick(AMPH), wr = shuffle(neg ? AMPH : NOAMPH).slice(0, 4);
  const listForm = Math.random() < .4;
  const q = neg ? 'Was ist in Wasser <b>kein</b> Ampholyt?' : 'Welcher Stoff ist am ehesten ein Ampholyt?';
  const why = 'Ampholyt = kann H⁺ abgeben UND aufnehmen. Das sind Wasser, Aminosäuren und die Zwischenstufen mehrprotoniger Säuren (HCO₃⁻, H₂PO₄⁻, HPO₄²⁻, HSO₄⁻, HS⁻). H₃O⁺/H₃PO₄ können nur abgeben, PO₄³⁻/CO₃²⁻/OH⁻/Acetat nur aufnehmen.';
  if (!listForm) return mc4(q, right, wr, why);
  const items = shuffle([right].concat(wr)), L = 'ABCDE';
  return { type: 'mc', q: q + '<br>' + items.map((x, i) => `${L[i]}: ${x}`).join('<br>'), o: [...L], a: items.indexOf(right), sol: why };
};
G.bronsted = () => {
  const bases = ['Lactat', 'Acetat', 'NH₃', 'CO₃²⁻', 'OH⁻', 'F⁻', 'HPO₄²⁻'], acids = ['NH₄⁺', 'H₂CO₃', 'HNO₂', 'H₂SO₄', 'HCl', 'CH₃COOH', 'H₃PO₄', 'Milchsäure'];
  const askBase = Math.random() < .6;
  return mc4(`Was ist am ehesten eine ${askBase ? 'Base' : 'Säure'} nach Brønsted?`, pick(askBase ? bases : acids), askBase ? acids : bases, 'Base = nimmt H⁺ auf (meist Anionen schwacher Säuren, NH₃, OH⁻; Namen auf -at wie Lactat, Acetat). Säure = gibt H⁺ ab (H-haltige Säuren, NH₄⁺).');
};
G.bufferPair = () => {
  const good = [['NaH₂PO₄ und Na₂HPO₄', 'H₂PO₄⁻/HPO₄²⁻'], ['NH₄Cl und NH₃', 'NH₄⁺/NH₃'], ['CH₃COOH und CH₃COONa', 'Essigsäure/Acetat'], ['H₂CO₃ und NaHCO₃', 'Kohlensäure/Hydrogencarbonat'], ['KH₂PO₄ und K₂HPO₄', 'Dihydrogen-/Hydrogenphosphat']];
  const bad = ['HCl und NaCl', 'HNO₃ und KNO₃', 'NaOH und NaCl', 'H₂SO₄ und Na₂SO₄', 'Essigsäure und Ethansäure', 'KCl und HCl', 'NaCl und KCl', 'H₃PO₄ und Na₃PO₄'];
  const g = pick(good);
  return mc4('Welche Kombination ist am ehesten ein Säure-Base-Puffersystem?', g[0], bad, `Puffer = schwache Säure + ihre konjugierte Base (${g[1]}). Starke Säuren (HCl, HNO₃, H₂SO₄) mit ihrem Salz puffern nicht. Falle: „Essigsäure und Ethansäure“ ist zweimal derselbe Stoff.`);
};
QUIZ.saeure.push(
  { q: 'Wie ändern sich molare Masse und Elektronenzahl, wenn eine Base ein H⁺ aufnimmt und zu ihrer konjugierten Säure wird?', o: ['Masse +1 g/mol, Elektronenzahl gleich', 'Masse +1 g/mol, Elektronen +1', 'Masse +1 g/mol, Elektronen −1', 'Masse −1 g/mol, Elektronen gleich', 'Masse gleich, Elektronen +1'], a: 0, e: 'H⁺ ist ein nacktes Proton: bringt 1 u Masse, aber kein Elektron mit. Nur die Ladung steigt um +1.' },
  { q: 'Welcher Anteil der Wassermoleküle ist durch Autoprotolyse dissoziiert?', o: ['weniger als 0,00001 %', 'etwa 0,1 %', 'etwa 1 %', 'etwa 7 %', 'etwa 50 %'], a: 0, e: '[H₃O⁺] = 10⁻⁷ mol/l bei ca. 55 mol/l Wasser → etwa 2 · 10⁻⁹ ≈ 0,0000002 %.' },
  { q: 'Was gilt für eine dreiprotonige Säure wie H₃PO₄?', o: ['pKs1 < pKs2 < pKs3', 'pKs1 > pKs2 > pKs3', 'pKs1 = pKs2 = pKs3', 'Ks1 < Ks2 < Ks3', 'Ks1 = Ks2 = Ks3'], a: 0, e: 'Jedes weitere H⁺ muss von einem negativeren Teilchen weg → schwerer → pKs steigt (2,1 → 7,2 → 12,3).' },
  { q: 'Was trifft auf starke Säuren NICHT zu?', o: ['Ihre Anionen sind starke Basen', 'Sie liegen in Wasser fast vollständig dissoziiert vor', 'Sie können Salze bilden', 'Ihr pKs-Wert ist klein', 'pH = −lg c gilt näherungsweise'], a: 0, e: 'Starke Säure ↔ sehr schwache konjugierte Base (Cl⁻, NO₃⁻ nehmen praktisch kein H⁺ auf).' },
  { q: 'Welche Ionen bestimmen am ehesten die Wasserhärte?', o: ['Mg²⁺', 'Na⁺', 'K⁺', 'Cl⁻', 'NO₃⁻'], a: 0, e: 'Härte = Ca²⁺ und Mg²⁺. HCO₃⁻ bestimmt nur die „temporäre“ (Carbonat-)Härte mit.' },
  { q: 'Welches Wasser hat am ehesten die größte Härte?', o: ['Brunnenwasser aus Kalkgestein', 'Regenwasser', 'destilliertes Wasser', 'Gletscherschmelzwasser', 'Infusionslösung (NaCl)'], a: 0, e: 'Grundwasser löst Ca²⁺/Mg²⁺ aus dem Gestein. Regen und Destillat sind fast ionenfrei.' },
  { q: 'Was passiert beim Erhitzen von Wasser mit Calciumhydrogencarbonat?', o: ['Die HCO₃⁻-Konzentration sinkt (Kalk fällt aus)', 'CO₂ löst sich besser', 'Es entsteht mehr Kohlensäure', 'Die Ca²⁺-Konzentration steigt', 'Die Härte nimmt zu'], a: 0, e: 'Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂↑. CO₂ entweicht beim Erwärmen, das Gleichgewicht verschiebt sich, Kalk fällt aus (temporäre Härte sinkt).' },
  { q: 'Was ist am ehesten eine Kalkseife?', o: ['Calciumstearat', 'Calciumcarbonat', 'Calciumchlorid', 'Calciumoxalat', 'Calciumnitrat'], a: 0, e: 'Kalkseife = schwerlösliches Calciumsalz einer Fettsäure (Stearat, Palmitat). Entsteht, wenn Seife auf hartes Wasser trifft.' },
  { q: 'Wie viele Esterbindungen kann Phosphorsäure (H₃PO₄) höchstens ausbilden?', o: ['3', '1', '2', '4', '5'], a: 0, e: 'Drei OH-Gruppen → bis zu drei Esterbindungen. In der DNA bildet Phosphat zwei (Phosphodiester).' },
  { q: 'Welches Ion trägt eine stärkere negative Ladung als Sulfat (SO₄²⁻)?', o: ['Phosphat', 'Nitrat', 'Carbonat', 'Sulfit', 'Nitrit'], a: 0, e: 'PO₄³⁻ ist dreifach negativ. Carbonat und Sulfit sind wie Sulfat zweifach, Nitrat/Nitrit einfach negativ.' }
);

// ================= Organik im TMSnat-Stil (eigene Aufgaben) =================
const ROM = n => n === 0 ? '0' : (n < 0 ? '−' : '+') + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][Math.abs(n)];
G.molFacts = () => {
  let st, R, cls;
  for (let t = 0; t < 30; t++) { st = randomMol(); R = C.nameMolecule(st); cls = C.classify(R).map(c => c.title).filter(x => !/Löslichkeit|Ungesättigt/.test(x)).sort((x, y) => /Halogen/.test(x) - /Halogen/.test(y)); if (cls.length && R.cnt.C >= 3) break; }
  const nC = R.cnt.C, unsat = st.bonds.some(b => b > 1), polar = (R.cnt.O || 0) + (R.cnt.N || 0) > 0;
  const fH = (h) => R.formula.replace(/H(?![a-z])[₀-₉]*/, h === 1 ? 'H' : 'H' + sub(h));
  const allCls = ['Alkan', 'Alken', 'Alkin', 'Alkohol (primär)', 'Alkohol (sekundär)', 'Alkohol (tertiär)', 'Aldehyd', 'Keton', 'Carbonsäure', 'Ester', 'Amin', 'Ether', 'Halogenalkan'];
  const T = [`Es enthält ${nC} C-Atome`, `Die Summenformel ist ${R.formula}`, `Die molare Masse beträgt ${R.mass} g/mol`, `Es gehört zur Stoffklasse ${cls[0]}`, unsat ? 'Es enthält mindestens eine Mehrfachbindung' : 'Es ist gesättigt (nur Einfachbindungen)'];
  if (polar) T.push('Es kann mit Wasser Wasserstoffbrücken bilden');
  const F = [`Es enthält ${nC + pick([1, -1, 2])} C-Atome`, `Die Summenformel ist ${fH(R.cnt.H > 2 ? R.cnt.H + pick([2, -2]) : R.cnt.H + 2)}`, `Die molare Masse beträgt ${R.mass + pick([14, -14, 2, 16])} g/mol`, `Es gehört zur Stoffklasse ${pick(allCls.filter(c => !cls.includes(c) && !cls.some(x => x.startsWith(c.slice(0, 6)))))}`, unsat ? 'Es ist gesättigt (nur Einfachbindungen)' : 'Es enthält mindestens eine Mehrfachbindung'];
  if (!polar) F.push('Es löst sich gut in Wasser');
  const not = Math.random() < .55;
  const right = not ? pick(F) : pick(T), wrongs = shuffle(not ? T : F).slice(0, 4);
  const o = shuffle([right, ...wrongs]);
  return { type: 'mc', q: `Was trifft auf das abgebildete Molekül ${not ? '<b>nicht</b> ' : ''}zu?`, o, a: o.indexOf(right), mol: R.name + ', ' + R.formula, svg: drawMol(st, R, { showMain: false, skel: Math.random() < .7 }), sol: `Das Molekül ist <b>${R.name}</b> (${R.formula}, ${R.mass} g/mol), Stoffklasse: ${cls.join(', ')}.` };
};
const ISO = [['C₄H₁₀', 2, 'Butan, 2-Methylpropan'], ['C₅H₁₂', 3, 'Pentan, 2-Methylbutan, 2,2-Dimethylpropan'], ['C₆H₁₄', 5, 'Hexan, 2- und 3-Methylpentan, 2,2- und 2,3-Dimethylbutan'], ['C₇H₁₆', 9, 'Heptan, 2-/3-Methylhexan, 3-Ethylpentan, vier Dimethylpentane, 2,2,3-Trimethylbutan'], ['C₂H₆O', 2, 'Ethanol und Dimethylether'], ['C₃H₈O', 3, 'Propan-1-ol, Propan-2-ol, Ethylmethylether'], ['C₄H₁₀O', 7, '4 Alkohole (Butan-1-ol, Butan-2-ol, 2-Methylpropan-1-ol, 2-Methylpropan-2-ol) + 3 Ether'], ['C₃H₇Cl', 2, '1-Chlorpropan, 2-Chlorpropan'], ['C₄H₉Cl', 4, '1-/2-Chlorbutan, 1-Chlor-2-methylpropan, 2-Chlor-2-methylpropan'], ['C₂H₄Cl₂', 2, '1,1- und 1,2-Dichlorethan']];
G.isoCount = () => { const [f, n, e] = pick(ISO); return mc4(`Wie viele Konstitutionsisomere gibt es mit der Summenformel ${f}?`, String(n), shuffle(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].filter(x => +x !== n && Math.abs(+x - n) <= 4)).slice(0, 4), `${n}: ${e}. Tipp: systematisch vorgehen – erst die längste Kette, dann eine Kette kürzer mit einem Ast, dann zwei Äste. Bei O: Alkohole UND Ether zählen.`); };
const OXC = [['im Methan (CH₄)', -4], ['im Methanol (CH₃OH)', -2], ['im Formaldehyd (HCHO)', 0], ['in der Methansäure (HCOOH)', 2], ['im Kohlendioxid', 4], ['der Methylgruppe von Ethanol', -3], ['der CH₂OH-Gruppe von Ethanol', -1], ['der Aldehydgruppe von Ethanal', 1], ['der Carboxygruppe von Essigsäure', 3], ['der Methylgruppe von Essigsäure', -3], ['im Benzol', -1], ['im Ethen', -2], ['im Ethin', -1], ['der C=O-Gruppe von Aceton', 2], ['im Tetrachlormethan (CCl₄)', 4], ['im Chloroform (CHCl₃)', 2], ['im Harnstoff (H₂N–CO–NH₂)', 4], ['im Ethan', -3]];
G.oxNumC = () => { const [w, z] = pick(OXC); return mc4(`Welche Oxidationszahl hat das C-Atom ${w}?`, ROM(z), [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter(x => x !== z && Math.abs(x - z) <= 4).map(ROM), `${ROM(z)}. Regel: Jede Bindung zu H zählt −I für C, jede Bindung zu O, N oder Halogen +I, Bindungen zu C zählen 0 (Doppelbindung zu O = +II).`); };
G.oxHighest = () => { const s = shuffle(OXC).slice(0, 5); const best = s.reduce((a, b) => b[1] > a[1] ? b : a); if (s.filter(x => x[1] === best[1]).length > 1) return G.oxHighest(); const hi = Math.random() < .6; const pickOne = hi ? best : s.reduce((a, b) => b[1] < a[1] ? b : a); if (s.filter(x => x[1] === pickOne[1]).length > 1) return G.oxHighest(); const o = s.map(x => 'C-Atom ' + x[0]); return { type: 'mc', q: `Welches C-Atom hat die ${hi ? 'höchste' : 'niedrigste'} Oxidationszahl?`, o, a: s.indexOf(pickOne), sol: s.map(x => `${x[0]}: ${ROM(x[1])}`).join('<br>') }; };
const HYB = [['Ethan', 'sp³', '109,5°', 'tetraedrisch'], ['Methan', 'sp³', '109,5°', 'tetraedrisch'], ['Ethen', 'sp²', '120°', 'trigonal-planar'], ['Benzol', 'sp²', '120°', 'trigonal-planar'], ['Ethin', 'sp', '180°', 'linear'], ['der Carbonyl-C von Aceton', 'sp²', '120°', 'trigonal-planar'], ['der mittlere C von Propadien (CH₂=C=CH₂)', 'sp', '180°', 'linear'], ['das C im CO₂', 'sp', '180°', 'linear'], ['der C der Carboxygruppe', 'sp²', '120°', 'trigonal-planar'], ['die Methylgruppe von Toluol', 'sp³', '109,5°', 'tetraedrisch']];
G.hybrid = () => {
  const t = rnd(0, 2), h = pick(HYB);
  if (t === 0) return mc4(`Welche Hybridisierung hat ${/^der|^die|^das/.test(h[0]) ? h[0] : 'ein C-Atom im ' + h[0]}?`, h[1], ['sp', 'sp²', 'sp³', 'sp³d', 's'], `${h[1]}: ${h[3]}, Bindungswinkel ${h[2]}. Merke: 4 Einfachbindungen → sp³, eine Doppelbindung → sp², Dreifach- oder zwei Doppelbindungen → sp.`);
  if (t === 1) { const hy = pick(['sp', 'sp²', 'sp³']), ang = { 'sp': '180°', 'sp²': '120°', 'sp³': '109,5°' }[hy]; return mc4(`Welcher Winkel liegt zwischen den Bindungspartnern eines ${hy}-hybridisierten C-Atoms?`, ang, ['90°', '104,5°', '109,5°', '120°', '180°'], `sp³ = 109,5° (Tetraeder), sp² = 120° (Dreieck in der Ebene), sp = 180° (linear). 104,5° ist der Winkel im Wasser (freie Elektronenpaare drücken).`); }
  const want = pick(['sp', 'sp³']);
  const mols = { 'sp': ['Ethin', 'Propin', 'Propadien', 'Blausäure (HCN)', 'Acetonitril'], 'sp³': ['Ethanol', 'Toluol', 'Propen', 'Aceton', 'Cyclohexan'] }[want];
  const no = { 'sp': ['Benzol', 'Ethen', 'Ethan', 'Methanol', 'Essigsäure', 'Formaldehyd', 'Buta-1,3-dien'], 'sp³': ['Benzol', 'Ethen', 'Ethin', 'Formaldehyd', 'Buta-1,3-dien', 'Methansäure', 'Kohlendioxid'] }[want];
  const r = pick(mols); return mc4(`In welchem Molekül kommt ein C-Atom mit ${want}-Hybridisierung vor?`, r, shuffle(no).slice(0, 4), `${r} enthält ${want === 'sp' ? 'eine Dreifachbindung oder ein C mit zwei Doppelbindungen' : 'ein C mit vier Einfachbindungen (z. B. eine CH₃-Gruppe)'}. Ameisensäure, Formaldehyd und Ethen haben nur sp²-C${want === 'sp³' ? ', Ethin nur sp-C' : ''}.`);
};
const COND = [['CH₃CH₂CHO', 'Propanal'], ['CH₃COCH₃', 'Propanon'], ['CH₃CH₂CH₂COCH₃', 'Pentan-2-on'], ['CH₂CHCHCH₂', 'Buta-1,3-dien'], ['CH₃CH₂CH₂COOH', 'Butansäure'], ['CH₃CH₂OCH₃', 'Ethylmethylether'], ['CH₃COOCH₂CH₃', 'Ethylethanoat'], ['CH₃CH(OH)CH₃', 'Propan-2-ol'], ['CH₃CH₂NH₂', 'Ethanamin'], ['HCOOH', 'Methansäure'], ['CH₃CONH₂', 'Ethanamid'], ['HC≡CCH₃', 'Propin'], ['CH₂CHCH₂OH', 'Prop-2-en-1-ol'], ['CH₃CH(NH₂)COOH', '2-Aminopropansäure (Alanin)'], ['CH₃CH₂CH₂CH₂OH', 'Butan-1-ol'], ['CH₃CH₂COCH₂CH₃', 'Pentan-3-on'], ['CH₃CHO', 'Ethanal']];
const STEMS = { 'Propanal': ['Propanol', 'Propanon', 'Propansäure', 'Propen'], 'Propanon': ['Propanal', 'Propanol', 'Propansäure', 'Dimethylether'], 'Pentan-2-on': ['Pentanal', 'Pentan-2-ol', 'Ethylpropylether', 'Pentan-3-on'], 'Buta-1,3-dien': ['Buta-1,4-dien', 'Buta-2,3-dien', 'But-1-in', 'Butan'], 'Butansäure': ['Butanal', 'Butanon', 'Propansäure', 'Butan-1-ol'], 'Ethylmethylether': ['Propanol', 'Propanon', 'Diethylether', 'Propanal'], 'Ethylethanoat': ['Methylpropanoat', 'Butansäure', 'Ethylmethanoat', 'Diethylether'], 'Propan-2-ol': ['Propan-1-ol', 'Propanon', 'Propanal', 'Ethylmethylether'], 'Ethanamin': ['Ethanamid', 'Methanamin', 'Ethanol', 'Dimethylamin'], 'Methansäure': ['Methanal', 'Methanol', 'Ethansäure', 'Kohlensäure'], 'Ethanamid': ['Ethanamin', 'Ethansäure', 'Ethanal', 'Methylamin'], 'Propin': ['Propen', 'Propan', 'Propadien', 'Ethin'], 'Prop-2-en-1-ol': ['Propan-1-ol', 'Prop-1-en-1-ol', 'Propanal', 'Propen'], '2-Aminopropansäure (Alanin)': ['3-Aminopropansäure', 'Glycin', '2-Aminopropanal', 'Propanamid'], 'Butan-1-ol': ['Butan-2-ol', 'Butanal', 'Diethylether', 'Butansäure'], 'Pentan-3-on': ['Pentan-2-on', 'Pentanal', 'Pentan-3-ol', 'Diethylether'], 'Ethanal': ['Ethanol', 'Ethansäure', 'Methanal', 'Propanon'] };
G.condensed = () => { const [f, n] = pick(COND); if (Math.random() < .5) return mc4(`Für welches Molekül steht die Strukturformel <span class="f">${f}</span>?`, n, STEMS[n], `${f} = ${n}. Lies die Gruppen: CHO = Aldehyd, CO in der Kette = Keton, COOH = Carbonsäure, O zwischen C = Ether, COO zwischen C = Ester.`); const o = shuffle(COND.filter(x => x[1] !== n)).slice(0, 4).map(x => x[0]); return mc4(`Welche Strukturformel gehört zu <b>${n}</b>?`, f, o, `${n} = ${f}.`); };
const ORX = [['Ethen → Ethanol', 'Hydratisierung (Addition von Wasser)'], ['Propen → Propan', 'Hydrierung'], ['Butan → But-2-en', 'Dehydrierung'], ['Propan-2-ol → Propanon', 'Oxidation'], ['Butan-1-ol → Butanal', 'Oxidation'], ['Ethanol → Ethen + Wasser', 'Eliminierung'], ['Ester + Wasser → Carbonsäure + Alkohol', 'Hydrolyse'], ['Carbonsäure + Alkohol → Ester + Wasser', 'Kondensation'], ['Fett + Natronlauge → Glycerin + Seife', 'Verseifung'], ['2 Aminosäuren → Dipeptid + Wasser', 'Kondensation'], ['Methan + Cl₂ → Chlormethan + HCl', 'Substitution'], ['Ethen + Br₂ → 1,2-Dibromethan', 'Addition'], ['2 Ethanol → Diethylether + Wasser', 'Kondensation'], ['Butanon → Butan-2-ol', 'Reduktion']];
G.rxType = () => {
  if (Math.random() < .5) { const [r, t] = pick(ORX); const types = [...new Set(ORX.map(x => x[1]))]; return mc4(`Welche Reaktion liegt vor? <span class="f">${r}</span>`, t, shuffle(types.filter(x => x !== t && !(t.startsWith('Oxid') && x === 'Dehydrierung') && !(t === 'Dehydrierung' && x === 'Oxidation') && !(t === 'Hydrierung' && x === 'Reduktion') && !(t === 'Reduktion' && x === 'Hydrierung'))).slice(0, 4), `${r}: ${t}. Dehydrierung (H₂ wird abgegeben) ist formal eine Oxidation, Hydrierung eine Reduktion.`); }
  const s = shuffle(ORX).slice(0, 5), k = rnd(0, 4), wrongT = { 'Hydrierung': 'Dehydrierung', 'Dehydrierung': 'Hydrierung', 'Oxidation': 'Reduktion', 'Reduktion': 'Oxidation', 'Hydrolyse': 'Kondensation', 'Kondensation': 'Hydrolyse', 'Eliminierung': 'Addition', 'Addition': 'Eliminierung', 'Substitution': 'Addition', 'Verseifung': 'Veresterung', 'Hydratisierung (Addition von Wasser)': 'Eliminierung' };
  const o = s.map((x, i) => `${x[0]}: ${i === k ? wrongT[x[1]] : x[1].replace(' (Addition von Wasser)', '')}`);
  return { type: 'mc', q: 'Welche Zuordnung ist <b>nicht</b> korrekt?', o, a: k, sol: `Richtig wäre: ${s[k][0]} = ${s[k][1]}.` };
};
const ALC = [['Propan-1-ol', 'primär', 'Propanal', ['Propanon', 'Propen', 'Propan-2-ol', 'Ethylmethylether'], 'Propansäure'], ['Butan-1-ol', 'primär', 'Butanal', ['Butanon', 'But-1-en', 'Butan-2-ol', 'Diethylether'], 'Butansäure'], ['Ethanol', 'primär', 'Ethanal', ['Ethen', 'Dimethylether', 'Methanol', 'Propanon'], 'Essigsäure'], ['Propan-2-ol', 'sekundär', 'Propanon', ['Propanal', 'Propansäure', 'Propen', 'Propan-1-ol']], ['Butan-2-ol', 'sekundär', 'Butanon', ['Butanal', 'Butansäure', 'But-2-en', 'Butan-1-ol']], ['Pentan-3-ol', 'sekundär', 'Pentan-3-on', ['Pentanal', 'Pentansäure', 'Pent-2-en', 'Pentan-2-on']], ['2-Methylpropan-2-ol', 'tertiär', null, ['2-Methylpropanal', '2-Methylpropansäure', 'Butanon', 'Butanal']], ['2-Methylbutan-2-ol', 'tertiär', null, ['2-Methylbutanal', 'Pentan-2-on', '2-Methylbutansäure', 'Pentanal']]];
G.alcOx = () => {
  const [n, d, p, wr, acid] = pick(ALC);
  const right = p || NONE, o = shuffle([...(p ? [p] : []), ...shuffle(wr).slice(0, p ? 3 : 4)]).concat([NONE]);
  if (p) o[o.length - 1] = Math.random() < .5 ? NONE : (acid || wr[3]);
  const oo = [...new Set(o)]; while (oo.length < 5) oo.splice(oo.length - 1, 0, pick(['Kohlendioxid und Wasser', 'Ein Ester'].filter(x => !oo.includes(x))));
  return { type: 'mc', q: `Was entsteht bei der milden Oxidation von <b>${n}</b>?`, o: oo, a: oo.indexOf(right), sol: d === 'tertiär' ? `${n} ist ein tertiärer Alkohol: Am C mit der OH-Gruppe sitzt kein H mehr, deshalb lässt er sich nicht ohne Zerstörung des C-Gerüsts oxidieren → Keine der genannten Antworten.` : `${n} ist ein ${d}er Alkohol → ${p}${acid ? ` (bei weiterer Oxidation ${acid})` : ''}. Primär → Aldehyd → Carbonsäure, sekundär → Keton, tertiär → keine Oxidation.` };
};
const BP = [[['Propan', -42], ['Dimethylether', -24], ['Ethanal', 20], ['Ethanol', 78], ['Ethansäure', 118]], [['Butan', -1], ['Propanal', 48], ['Propanon', 56], ['Propan-1-ol', 97], ['Propansäure', 141]], [['Pentan', 36], ['Diethylether', 35], ['Butanal', 75], ['Butan-1-ol', 118], ['Butansäure', 164]], [['Methan', -162], ['Ammoniak', -33], ['Methanol', 65], ['Wasser', 100], ['Methansäure', 101]], [['Propen', -48], ['Propan', -42], ['Propanal', 48], ['Propanon', 56], ['Propan-1-ol', 97]], [['Ethan', -89], ['Chlormethan', -24], ['Methanol', 65], ['Ethanol', 78], ['Wasser', 100]]];
G.boil = () => { const s = shuffle(pick(BP)), hi = Math.random() < .6, x = s.reduce((a, b) => (hi ? b[1] > a[1] : b[1] < a[1]) ? b : a); return { type: 'mc', q: `Welcher Stoff hat den ${hi ? 'höchsten' : 'niedrigsten'} Siedepunkt?`, o: s.map(y => y[0]), a: s.indexOf(x), sol: s.slice().sort((a, b) => b[1] - a[1]).map(y => `${y[0]} ${y[1]} °C`).join(' · ') + '. Reihenfolge bei ähnlicher Masse: Carbonsäure > Alkohol > Aldehyd/Keton > Ether > Alkan/Alken. Grund: H-Brücken > Dipol-Dipol > Van-der-Waals.' }; };
const CHI = { yes: [['Butan-2-ol', 1], ['Milchsäure', 1], ['Alanin', 1], ['Glycerinaldehyd', 1], ['2-Chlorbutan', 1], ['3-Methylhexan', 1], ['Glucose', 4], ['Serin', 1], ['Lactat', 1], ['Fructose', 3], ['Threonin', 2]], no: [['Glycin', 0], ['Glycerin', 0], ['Propan-2-ol', 0], ['Pentan-3-ol', 0], ['3-Methylpentan', 0], ['Essigsäure', 0], ['Ethanol', 0], ['2-Methylbutan', 0], ['Pyruvat', 0], ['Propanon', 0], ['Dihydroxyaceton', 0]] };
G.chiral = () => {
  const t = rnd(0, 2);
  if (t === 0) { const r = pick(CHI.yes), o = [r[0], ...shuffle(CHI.no).slice(0, 4).map(x => x[0])]; const oo = shuffle(o); return { type: 'mc', q: 'Welche Verbindung ist optisch aktiv?', o: oo, a: oo.indexOf(r[0]), sol: `${r[0]} hat ${r[1]} chirale(s) C-Atom(e) (vier verschiedene Reste). Glycin (zwei H), Glycerin (zwei CH₂OH), Pentan-3-ol (zwei Ethyl) sind achiral.` }; }
  if (t === 1) { const r = pick(CHI.no), o = shuffle([r[0], ...shuffle(CHI.yes).slice(0, 4).map(x => x[0])]); return { type: 'mc', q: 'Welche Substanz ist <b>nicht</b> optisch aktiv?', o, a: o.indexOf(r[0]), sol: `${r[0]} hat kein C-Atom mit vier verschiedenen Resten.` }; }
  const it = pick([['Glucose (offenkettig)', 4], ['Glucose (Ringform, Pyranose)', 5], ['Fructose (offenkettig)', 3], ['Ribose (offenkettig)', 3], ['Desoxyribose (offenkettig)', 2], ['Glycerinaldehyd', 1], ['Threonin', 2], ['Isoleucin', 2], ['Glycin', 0]]);
  return mc4(`Wie viele chirale C-Atome hat ${it[0]}?`, String(it[1]), ['0', '1', '2', '3', '4', '5', '6'].filter(x => +x !== it[1]), `${it[1]}. Bei Aldosen sind alle C außer C1 (CHO) und dem letzten (CH₂OH) chiral, bei Ketosen zusätzlich nicht C2 (C=O). Beim Ringschluss wird C1 der Glucose neu chiral (α/β).`);
};
const ORGM = [['Aceton (C₃H₆O)', 58, 3], ['Ethanol (C₂H₆O)', 46, 2], ['Glucose (C₆H₁₂O₆)', 180, 6], ['Essigsäure (C₂H₄O₂)', 60, 2], ['Formaldehyd (CH₂O)', 30, 1], ['Methan (CH₄)', 16, 1], ['Glycin (C₂H₅NO₂)', 75, 2], ['Maltose (C₁₂H₂₂O₁₁)', 342, 12], ['Harnstoff (CH₄N₂O)', 60, 1], ['Ethin (C₂H₂)', 26, 2], ['Benzol (C₆H₆)', 78, 6]];
G.orgCalc = () => {
  const t = rnd(0, 3);
  if (t === 0) { const [n, M] = pick(ORGM); return { type: 'num', q: `Wie groß ist die molare Masse von ${n.replace(/ \(.*/, '')}?<br><span class="muted">C = 12, H = 1, O = 16, N = 14 g/mol</span>`, ans: M, abs: 0, unit: 'g/mol', wrong: [M + 14, M - 2, M + 16, M + 6], sol: `${n}: ${M} g/mol.` }; }
  if (t === 1) { const [n, M, c] = pick(ORGM.filter(x => !/Maltose|Glycin/.test(x[0]))); const p = 12 * c / M * 100; return { type: 'num', q: `Welchen Massenanteil hat Kohlenstoff in ${n}?<br><span class="muted">C = 12, H = 1, O = 16, N = 14 g/mol</span>`, ans: p, abs: 0.6, unit: '%', wrong: [p + 10, p - 10, c / (M / 12) * 50, 100 - p], sol: `${c} · 12 = ${12 * c} g C pro ${M} g → ${fmt(p, 1)} %. Glucose und Formaldehyd haben beide 40 % (gleiche Verhältnisformel CH₂O).` }; }
  if (t === 2) { const nmol = pick([2, 3, 5, 0.5]), [n, , , O] = pick([['Maltose', 0, 0, 11], ['Glucose', 0, 0, 6], ['Ethanol', 0, 0, 1], ['Essigsäure', 0, 0, 2]]); const v = nmol * O * 6e23; return { type: 'num', q: `Wie viele Sauerstoffatome sind ungefähr in ${fmt(nmol)} mol ${n} enthalten?<br><span class="muted">N<sub>A</sub> ≈ 6 · 10²³ /mol</span>`, ans: v, tol: 0.03, wrong: [nmol * O, nmol * 6e23, v * 10, v / O * 2], sol: `${fmt(nmol)} mol · ${O} O-Atome · 6 · 10²³ = ${fmt(v)}.` }; }
  const V = pick([22.4, 44.8, 67.2, 134.4, 89.6]), nO2 = V / 22.4, m = nO2 / 6 * 180;
  return { type: 'num', q: `Wie viel Glucose kann mit ${fmt(V)} l Sauerstoff (Normalbedingungen) vollständig verbrannt werden?<br><span class="muted">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; 1 mol Gas = 22,4 l</span>`, ans: m, tol: 0.02, unit: 'g', wrong: [nO2 * 180, m * 2, m / 2, nO2 * 32], sol: `${fmt(V)} l : 22,4 = ${fmt(nO2)} mol O₂ → ${fmt(nO2)} : 6 = ${fmt(nO2 / 6, 3)} mol Glucose · 180 g/mol = ${fmt(m)} g.` };
};
QUIZ.organik.push(
  { q: 'Wie verhalten sich zwei mesomere Grenzformeln zueinander?', o: ['Sie beschreiben dasselbe Molekül, die echte Struktur liegt dazwischen', 'Sie wandeln sich ständig ineinander um (Gleichgewicht)', 'Sie sind Bild und Spiegelbild', 'Sie sind Konstitutionsisomere'], a: 0, e: 'Der Doppelpfeil ↔ ist kein Gleichgewicht. Es gibt nur ein reales Molekül mit delokalisierten Elektronen.', alt: 1 },
  { q: 'Wie viele π-Elektronen hat ein aromatisches Ringsystem nach der Hückel-Regel im einfachsten Fall?', o: ['6', '4', '8', '3'], a: 0, e: 'Hückel: 4n + 2 π-Elektronen (n = 0, 1, 2 …) → 2, 6, 10. Benzol hat 6.', alt: 1 },
  { q: 'In welchem Molekül liegen alle Atome in einer Ebene?', o: ['Buta-1,3-dien', 'Propen', 'Methylbenzol', 'Ammoniak'], a: 0, e: 'Nur sp²/sp-C und keine CH₃-Gruppe. Propen und Toluol haben eine sp³-CH₃, NH₃ ist pyramidal.', alt: 1 },
  { q: 'Welche C–C-Bindung ist am kürzesten?', o: ['Die Dreifachbindung im Ethin', 'Die Bindung im Benzol', 'Die Doppelbindung im Ethen', 'Die Einfachbindung im Ethan'], a: 0, e: 'Je mehr Bindungen, desto kürzer: Ethin (120 pm) < Ethen (134) < Benzol (139) < Ethan (154).', alt: 1 },
  { q: 'Was unterscheidet Enantiomere nicht voneinander?', o: ['Siedepunkt und Summenformel', 'Drehrichtung von polarisiertem Licht', 'Wirkung an Enzymen', 'Räumliche Anordnung am chiralen Zentrum'], a: 0, e: 'Enantiomere haben gleiche physikalische Eigenschaften (außer der Drehrichtung) und gleiche Summenformel, werden aber von Enzymen unterschiedlich erkannt.' },
  { q: 'Was sind 2-Methylhexan und 3-Methylhexan zueinander?', o: ['Konstitutionsisomere', 'Enantiomere', 'Konformationsisomere', 'Gleiche Verbindung'], a: 0, e: 'Gleiche Summenformel C₇H₁₆, andere Verknüpfung der Atome.' },
  { q: 'Wie kann man einen Ether herstellen?', o: ['Kondensation zweier Alkohole', 'Oxidation eines sekundären Alkohols', 'Kondensation von Alkohol und Carbonsäure', 'Hydrierung eines Ketons'], a: 0, e: 'R–OH + HO–R → R–O–R + H₂O. Alkohol + Säure gibt einen Ester.' },
  { q: 'Welches Produkt entsteht hauptsächlich bei der Hydratisierung von Propen?', o: ['Propan-2-ol', 'Propanal', 'Propan', 'Propanon'], a: 0, e: 'Wasser addiert an die Doppelbindung, das H geht an das C mit mehr H (Markownikow) → OH am mittleren C.' },
  { q: 'Bei welcher Reaktion entsteht ein chirales Molekül?', o: ['Reduktion von Butanon', 'Hydrierung von Pentan-3-on', 'Oxidation von Propan-2-ol', 'Hydrierung von Propen'], a: 0, e: 'Butanon → Butan-2-ol: am C2 sitzen H, OH, CH₃ und C₂H₅. Pentan-3-ol hat zwei gleiche Ethylreste.' },
  { q: 'In welchem Lösungsmittel löst sich ein Fett am besten?', o: ['Hexan', 'Wasser', 'Methanol', 'Essigsäure'], a: 0, e: 'Ähnliches löst sich in Ähnlichem: unpolare Triglyceride lösen sich in unpolaren Lösungsmitteln wie Hexan oder Toluol.', alt: 1 }
);
QUIZ.bio.push(
  { q: 'Welche Bindungen bilden die Primärstruktur eines Proteins?', o: ['Peptidbindungen', 'Wasserstoffbrücken', 'Disulfidbrücken', 'Ionenbindungen'], a: 0, e: 'Primärstruktur = Reihenfolge der Aminosäuren, verknüpft durch kovalente Peptidbindungen. H-Brücken stabilisieren die Sekundärstruktur.' },
  { q: 'Warum ist die Peptidbindung nicht frei drehbar?', o: ['Mesomerie gibt der C–N-Bindung teilweise Doppelbindungscharakter', 'Weil sie eine Esterbindung ist', 'Weil der Stickstoff ein tertiäres Amin ist', 'Wegen Disulfidbrücken'], a: 0, e: 'Das freie Elektronenpaar des N ist mit der C=O-Gruppe delokalisiert → planar und starr.', alt: 1 },
  { q: 'Welche Proteinstruktur bleibt beim Erhitzen oder in starker Säure am ehesten erhalten?', o: ['Primärstruktur', 'Sekundärstruktur', 'Tertiärstruktur', 'Quartärstruktur'], a: 0, e: 'Denaturierung zerstört nicht-kovalente Wechselwirkungen. Die kovalenten Peptidbindungen bleiben (meist) intakt.' },
  { q: 'Welche Monosaccharide entstehen, wenn Lactase Milchzucker spaltet?', o: ['Glucose und Galactose', 'Glucose und Glucose', 'Glucose und Fructose', 'Galactose und Fructose'], a: 0, e: 'Lactose = Glc + Gal, Maltose = Glc + Glc, Saccharose = Glc + Fru.' },
  { q: 'Welche Summenformel hat Saccharose?', o: ['C₁₂H₂₂O₁₁', 'C₁₂H₂₄O₁₂', 'C₆H₁₂O₆', 'C₁₂H₂₀O₁₀'], a: 0, e: '2 × C₆H₁₂O₆ minus H₂O (Kondensation) = C₁₂H₂₂O₁₁. Gilt für alle Disaccharide aus Hexosen.', alt: 1 },
  { q: 'Wodurch unterscheiden sich α- und β-Glucose?', o: ['Stellung der OH-Gruppe am C1 (anomeres C)', 'Stellung der OH-Gruppe am C4', 'Sie sind Enantiomere', 'Anzahl der C-Atome'], a: 0, e: 'α und β sind Anomere: Sie unterscheiden sich nur am C1, das beim Ringschluss neu chiral wird.' },
  { q: 'Was trifft auf Fructose nicht zu?', o: ['Sie ist das Enantiomer von Glucose', 'Sie ist eine Ketohexose', 'Sie hat die gleiche Summenformel wie Glucose', 'Sie kann Fünf- und Sechsringe bilden'], a: 0, e: 'Fructose und Glucose sind Konstitutionsisomere (Ketose vs. Aldose), keine Enantiomere.' },
  { q: 'Welche Aussage zu Fettsäuren ist am ehesten falsch?', o: ['ω-3-Fettsäuren haben genau drei Doppelbindungen', 'Natürliche ungesättigte Fettsäuren sind meist cis-konfiguriert', 'Mehr Doppelbindungen senken den Schmelzpunkt', 'Hydrierung von Doppelbindungen ist eine Reduktion'], a: 0, e: 'ω-3 heißt: die erste Doppelbindung liegt am 3. C vom Kettenende aus gezählt. Die Anzahl kann variieren.' },
  { q: 'Warum kann der Mensch L-Glucose kaum verwerten?', o: ['Enzyme sind chiral und passen nur zu D-Zuckern', 'L-Glucose ist nicht wasserlöslich', 'L-Glucose hat eine andere Summenformel', 'L-Glucose ist giftig'], a: 0, e: 'Enzyme erkennen die räumliche Form. In der Natur dominieren D-Zucker und L-Aminosäuren.', alt: 1 },
  { q: 'Warum gilt die RGT-Regel im Körper nur eingeschränkt?', o: ['Enzyme denaturieren bei höheren Temperaturen', 'Enzyme werden bei der Reaktion verbraucht', 'Hormone stoppen alle Reaktionen', 'Der Körper hat immer genau 37 °C'], a: 0, e: 'Bis zum Temperaturoptimum steigt die Geschwindigkeit, darüber verlieren Enzyme ihre Raumstruktur.' },
  { q: 'Welche funktionelle Gruppe besitzt Methionin in der Seitenkette?', o: ['Thioether (–S–)', 'Thiol (–SH)', 'Amid', 'Hydroxy'], a: 0, e: 'Methionin: CH₃–S–CH₂–CH₂–. Cystein hat die Thiolgruppe –SH (Disulfidbrücken).' },
  { q: 'Was zeigt sich an der Oberfläche wasserlöslicher Proteine bevorzugt?', o: ['Geladene und polare Aminosäurereste', 'Unpolare Reste wie Leucin', 'Freie Fettsäuren', 'Esterbindungen'], a: 0, e: 'Polare und geladene Reste zeigen zum Wasser, unpolare liegen im Inneren (hydrophober Effekt).', alt: 1 }
);

// ================= Redox im TMSnat-Stil (eigene Aufgaben, Altfragen-Themen) =================
const HC = [['Li', 'Li⁺ + e⁻ ⇌ Li', -3.04, 'Lithium'], ['K', 'K⁺ + e⁻ ⇌ K', -2.93, 'Kalium'], ['Na', 'Na⁺ + e⁻ ⇌ Na', -2.71, 'Natrium'], ['Mg', 'Mg²⁺ + 2 e⁻ ⇌ Mg', -2.37, 'Magnesium'], ['Ti', 'Ti²⁺ + 2 e⁻ ⇌ Ti', -1.63, 'Titan'], ['Al', 'Al³⁺ + 3 e⁻ ⇌ Al', -1.66, 'Aluminium'], ['Mn', 'Mn²⁺ + 2 e⁻ ⇌ Mn', -1.18, 'Mangan'], ['Zn', 'Zn²⁺ + 2 e⁻ ⇌ Zn', -0.76, 'Zink'], ['Fe', 'Fe²⁺ + 2 e⁻ ⇌ Fe', -0.44, 'Eisen'], ['Ni', 'Ni²⁺ + 2 e⁻ ⇌ Ni', -0.23, 'Nickel'], ['Sn', 'Sn²⁺ + 2 e⁻ ⇌ Sn', -0.14, 'Zinn'], ['Pb', 'Pb²⁺ + 2 e⁻ ⇌ Pb', -0.13, 'Blei'], ['Cu', 'Cu²⁺ + 2 e⁻ ⇌ Cu', 0.35, 'Kupfer'], ['Ag', 'Ag⁺ + e⁻ ⇌ Ag', 0.80, 'Silber'], ['Hg', 'Hg²⁺ + 2 e⁻ ⇌ Hg', 0.85, 'Quecksilber'], ['Pd', 'Pd²⁺ + 2 e⁻ ⇌ Pd', 0.85, 'Palladium'], ['Pt', 'Pt²⁺ + 2 e⁻ ⇌ Pt', 1.20, 'Platin'], ['Au', 'Au³⁺ + 3 e⁻ ⇌ Au', 1.50, 'Gold']];
const HAL = [['I', 'I₂ + 2 e⁻ ⇌ 2 I⁻', 0.53, 'Iod', 'iodid'], ['Br', 'Br₂ + 2 e⁻ ⇌ 2 Br⁻', 1.07, 'Brom', 'bromid'], ['Cl', 'Cl₂ + 2 e⁻ ⇌ 2 Cl⁻', 1.36, 'Chlor', 'chlorid']];
const eV = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v), 2).replace(/^(\d),(\d)$/, '$1,$20') + ' V';
const tbl = rows => `<table class="pot">${rows.map(r => `<tr><td>${r[1]}</td><td>${eV(r[2])}</td></tr>`).join('')}</table>`;
const twoHC = () => { let a = pick(HC), b = pick(HC); while (a[2] === b[2]) b = pick(HC); return a[2] < b[2] ? [a, b] : [b, a]; };
G.cellU = () => {
  const [an, ka] = twoHC(), U = Math.round((ka[2] - an[2]) * 100) / 100, sum = Math.round(Math.abs(ka[2] + an[2]) * 100) / 100;
  return mc4(`Welche Spannung liefert eine galvanische Zelle aus diesen Halbzellen unter Standardbedingungen?${tbl(shuffle([an, ka]))}`, eV(U), [eV(-U), eV(sum === U ? U + 0.5 : sum), eV(Math.round(U * 50) / 100), eV(Math.round((U + 0.3) * 100) / 100), eV(-sum)], `ΔE = E(Kathode) − E(Anode) = ${eV(ka[2])} − (${eV(an[2])}) = ${eV(U)}. Die Spannung einer freiwillig laufenden Zelle ist immer positiv.`);
};
G.cellMax = () => {
  const s = shuffle(HC).slice(0, 4).sort((a, b) => a[2] - b[2]); if (s[0][2] === s[1][2] || s[2][2] === s[3][2]) return G.cellMax();
  const best = `${s[0][3]} und ${s[3][3]}`, pairs = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (!(i === 0 && j === 3)) pairs.push(`${s[i][3]} und ${s[j][3]}`);
  const big = Math.random() < .7;
  if (big) return mc4(`Eine galvanische Zelle aus welchen Metallen liefert die größte Spannung?${tbl(shuffle(s))}`, best, pairs, `Größte Spannung = edelstes minus unedelstes Metall: ${eV(s[3][2])} − (${eV(s[0][2])}) = ${eV(Math.round((s[3][2] - s[0][2]) * 100) / 100)}.`);
  let mi = null, mv = 9; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const d = s[j][2] - s[i][2]; if (d < mv) { mv = d; mi = `${s[i][3]} und ${s[j][3]}`; } }
  const all = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) all.push(`${s[i][3]} und ${s[j][3]}`);
  return mc4(`Welche Kombination liefert die kleinste Spannung?${tbl(shuffle(s))}`, mi, all.filter(x => x !== mi), `Die Potenziale, die am nächsten beieinander liegen: ΔE = ${eV(Math.round(mv * 100) / 100)}.`);
};
G.cellFacts = () => {
  const [an, ka] = twoHC(), U = Math.round((ka[2] - an[2]) * 100) / 100;
  const T = [`${an[3]} wird oxidiert`, `${ka[3]}-Ionen werden reduziert`, `${an[3]} ist das Reduktionsmittel`, `${ka[3]}-Ionen sind das Oxidationsmittel`, `Elektronen fließen von der ${an[3]}- zur ${ka[3]}-Halbzelle`, `Die Spannung beträgt ${eV(U)}`, `${ka[3]} ist edler als ${an[3]}`, `Die ${an[3]}-Elektrode ist der Minuspol (Anode)`];
  const F = [`${ka[3]} wird oxidiert`, `${an[3]}-Ionen werden reduziert`, `${ka[3]} ist das Reduktionsmittel`, `Elektronen fließen von der ${ka[3]}- zur ${an[3]}-Halbzelle`, `Die Spannung beträgt ${eV(Math.round(Math.abs(ka[2] + an[2]) * 100) / 100 === U ? U + 0.4 : Math.round(Math.abs(ka[2] + an[2]) * 100) / 100)}`, `${an[3]} ist edler als ${ka[3]}`, `Die Reduktion von ${an[3]}-Ionen durch ${ka[3]} läuft freiwillig ab`, `Mit einem Katalysator kann ${ka[3]} die ${an[3]}-Ionen reduzieren`];
  const not = Math.random() < .5, right = not ? pick(F) : pick(T), o = shuffle([right, ...shuffle(not ? T : F).slice(0, 4)]);
  return { type: 'mc', q: `Was trifft auf eine galvanische Zelle aus diesen Halbzellen ${not ? '<b>nicht</b> ' : ''}zu?${tbl([an, ka])}`, o, a: o.indexOf(right), sol: `${an[3]} ist unedler (${eV(an[2])}) → wird oxidiert, gibt Elektronen ab (Anode, Minuspol). ${ka[3]}-Ionen nehmen sie auf (Kathode). ΔE = ${eV(U)}. Ein Katalysator ändert nichts daran, ob eine Reaktion freiwillig abläuft; dafür bräuchte man Elektrolyse.` };
};
G.decomp = () => {
  const m = pick(HC.filter(x => ['Zn', 'Cu', 'Ni', 'Pb', 'Sn', 'Ag', 'Fe'].includes(x[0]))), h = pick(HAL), U = Math.round((h[2] - m[2]) * 100) / 100;
  const salt = { Zn: 'Zink', Cu: 'Kupfer(II)', Ni: 'Nickel(II)', Pb: 'Blei(II)', Sn: 'Zinn(II)', Ag: 'Silber', Fe: 'Eisen(II)' }[m[0]] + h[4];
  return mc4(`Das Standardpotenzial von ${m[1].replace(/ \+.*⇌ /, '/')} beträgt ${eV(m[2])}, das von ${h[1].replace(/ \+.*⇌ /, '/')} ${eV(h[2])}. Wie groß ist die Zersetzungsspannung einer ${salt}-Lösung (Standardbedingungen, ohne Überspannung)?`, eV(U), [eV(-U), eV(Math.round(Math.abs(h[2] + m[2]) * 100) / 100), eV(Math.round(-Math.abs(h[2] + m[2]) * 100) / 100), eV(Math.round((U + 0.2) * 100) / 100), eV(Math.round(U * 200) / 100)], `Bei der Elektrolyse muss man mindestens die Spannung der umgekehrten galvanischen Zelle anlegen: ${eV(h[2])} − (${eV(m[2])}) = ${eV(U)}.`);
};
const RXO = [['2 MnO₄⁻ + 6 H⁺ + 5 NO₂⁻ → 2 Mn²⁺ + 3 H₂O + 5 NO₃⁻', 'MnO₄⁻', 'NO₂⁻', ['H⁺', 'Mn²⁺', 'H₂O', 'NO₃⁻']], ['Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O', 'Cr₂O₇²⁻', 'Fe²⁺', ['H⁺', 'Cr³⁺', 'Fe³⁺', 'H₂O']], ['2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe', 'Fe₂O₃', 'Al', ['Al₂O₃', 'Fe', 'O²⁻']], ['Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂', 'Cl₂', 'Br⁻', ['Cl⁻', 'Br₂']], ['Zn + Cu²⁺ → Zn²⁺ + Cu', 'Cu²⁺', 'Zn', ['Zn²⁺', 'Cu']], ['2 H₂O₂ → 2 H₂O + O₂', 'H₂O₂', 'H₂O₂', ['H₂O', 'O₂']], ['CuO + H₂ → Cu + H₂O', 'CuO', 'H₂', ['Cu', 'H₂O']], ['2 Na + Cl₂ → 2 NaCl', 'Cl₂', 'Na', ['NaCl', 'Na⁺', 'Cl⁻']], ['C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O', 'O₂', 'C₆H₁₂O₆', ['CO₂', 'H₂O']]];
G.oxAgent = () => {
  const [eq, ox, red, other] = pick(RXO.filter(x => x[1] !== x[2])), askOx = Math.random() < .6;
  return mc4(`Es läuft folgende Redoxreaktion ab:<br><span class="f">${eq}</span><br>Welcher Stoff ist das ${askOx ? 'Oxidationsmittel' : 'Reduktionsmittel'}?`, askOx ? ox : red, [askOx ? red : ox, ...other], `Oxidationsmittel = wird selbst reduziert (nimmt e⁻ auf): ${ox}. Reduktionsmittel = wird selbst oxidiert (gibt e⁻ ab): ${red}. Produkte wie ${other[0]} sind weder noch.`);
};
const NOREDOX = ['K⁺ + Cl⁻ → KCl', 'KOH + HF → KF + H₂O', 'P₄O₁₀ + 6 H₂O → 4 H₃PO₄', 'H₂CO₃ → H₂O + CO₂', 'CaCO₃ → CaO + CO₂', 'Ag⁺ + Cl⁻ → AgCl', 'NH₃ + HCl → NH₄Cl', 'SO₃ + H₂O → H₂SO₄', 'CuSO₄ + 5 H₂O → CuSO₄ · 5 H₂O', 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl'];
const YESREDOX = [['C₃H₈O → C₃H₆O + H₂', 'Dehydrierung: C wird oxidiert, H⁺ zu H₂ reduziert.'], ['Zn + 2 HCl → ZnCl₂ + H₂', 'Zn 0 → +II, H +I → 0.'], ['2 H₂ + O₂ → 2 H₂O', 'H 0 → +I, O 0 → −II.'], ['Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 'Fe +III → 0, C +II → +IV.'], ['2 KI + Cl₂ → 2 KCl + I₂', 'I −I → 0, Cl 0 → −I.'], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'C −IV → +IV.'], ['2 Mg + O₂ → 2 MgO', 'Mg 0 → +II.']];
G.isRedox = () => { const [r, e] = pick(YESREDOX), w = shuffle(NOREDOX).slice(0, 4); const o = shuffle([r, ...w]); return { type: 'mc', q: 'Welche der Reaktionen ist eine Redoxreaktion?', o, a: o.indexOf(r), sol: `${r}: ${e} Bei den anderen ändert sich keine Oxidationszahl (Fällung, Säure-Base, Zerfall oder Hydratation).` }; };
const OXS = [['O', 'Sauerstoffdifluorid (OF₂)', 2, 'F ist elektronegativer als O, also F −I → O +II'], ['H', 'Calciumhydrid (CaH₂)', -1, 'In Metallhydriden ist H −I'], ['H', 'Natriumhydrid (NaH)', -1, 'In Metallhydriden ist H −I'], ['Cl', 'Chlorfluorid (ClF)', 1, 'F ist immer −I, also Cl +I'], ['O', 'Wasserstoffperoxid (H₂O₂)', -1, 'Peroxid: O–O-Bindung, O −I'], ['Cr', 'CrO₂Cl₂', 6, '2 · (−II) + 2 · (−I) = −6 → Cr +VI'], ['Mn', 'Mn₂O₇', 7, '7 · (−II) = −14, verteilt auf 2 Mn → +VII'], ['Mn', 'KMnO₄', 7, '+I + x + 4 · (−II) = 0 → +VII'], ['Cr', 'K₂Cr₂O₇', 6, '2 · (+I) + 2x + 7 · (−II) = 0 → +VI'], ['Cl', 'Perchlorat (ClO₄⁻)', 7, 'x + 4 · (−II) = −1 → +VII'], ['S', 'Thiosulfat (S₂O₃²⁻)', 2, '2x + 3 · (−II) = −2 → +II (Mittelwert)'], ['N', 'Ammonium (NH₄⁺)', -3, 'x + 4 = +1 → −III'], ['Fe', 'K₄[Fe(CN)₆]', 2, '4 · (+I) + x + 6 · (−I) = 0 → +II'], ['O', 'Ozon (O₃)', 0, 'Elementar → 0']];
G.oxSpecial = () => { const [el, c, z, e] = pick(OXS); return mc4(`Wie lautet die Oxidationszahl von ${{ O: 'Sauerstoff', H: 'Wasserstoff', Cl: 'Chlor', Cr: 'Chrom', Mn: 'Mangan', S: 'Schwefel', N: 'Stickstoff', Fe: 'Eisen' }[el]} in ${c}?`, ROM(z), [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== z && Math.abs(x - z) <= 3).map(ROM), e + '. Merke die Ausnahmen: F immer −I, H in Metallhydriden −I, O in Peroxiden −I und in OF₂ +II.'); };
const OXSER = { Pd: [['PdCl₂', 2], ['PdSO₄', 2], ['Pd(NO₃)₂', 2], ['PdO₂', 4], ['Pd', 0]], Mn: [['MnO₂', 4], ['MnSO₄', 2], ['KMnO₄', 7], ['Mn₂O₃', 3], ['K₂MnO₄', 6]], Fe: [['FeO', 2], ['Fe₂O₃', 3], ['FeCl₂', 2], ['K₂FeO₄', 6], ['Fe', 0]], N: [['NH₃', -3], ['N₂O', 1], ['NO', 2], ['NO₂', 4], ['HNO₃', 5]], S: [['H₂S', -2], ['S₈', 0], ['SO₂', 4], ['H₂SO₄', 6], ['Na₂S₂O₃', 2]], Cl: [['HCl', -1], ['Cl₂', 0], ['HClO', 1], ['ClO₂', 4], ['HClO₄', 7]] };
G.oxHighestEl = () => { const k = pick(Object.keys(OXSER)), s = shuffle(OXSER[k]), hi = Math.random() < .7, x = s.reduce((a, b) => (hi ? b[1] > a[1] : b[1] < a[1]) ? b : a); if (s.filter(y => y[1] === x[1]).length > 1) return G.oxHighestEl(); return { type: 'mc', q: `In welcher Verbindung hat ${k} die ${hi ? 'höchste' : 'niedrigste'} Oxidationsstufe?`, o: s.map(y => y[0]), a: s.indexOf(x), sol: s.map(y => `${y[0]}: ${ROM(y[1])}`).join(' · ') }; };
G.gasWork = () => {
  const [met, z, nm] = pick([['Magnesium', 2, 'Mg + 2 HCl → MgCl₂ + H₂'], ['Zink', 2, 'Zn + 2 HCl → ZnCl₂ + H₂'], ['Natrium', 1, '2 Na + 2 HCl → 2 NaCl + H₂']]), n = pick([2, 4, 6, 10, 20]), T = pick([273, 298]), nH2 = n / 2, W = Math.round(nH2 * 8.31 * T / 100) / 10;
  return { type: 'num', q: `${n} mol gelöste Salzsäure reagieren vollständig mit ${met}. Welche Volumenarbeit verrichtet das entstehende Gas ungefähr bei Normaldruck und ${T === 273 ? '0 °C' : '25 °C'}?<br><span class="muted">R ≈ 8,31 J/(mol·K)</span>`, ans: W, tol: 0.03, unit: 'kJ', wrong: [W * 2, Math.round(W * 5) / 10, Math.round(n * 8.31 * (T - 273 || 25) / 100) / 10, Math.round(W * 16) / 10], sol: `${nm}: aus ${n} mol HCl entstehen ${nH2} mol H₂. W = p · ΔV = n · R · T = ${nH2} · 8,31 · ${T} J ≈ ${fmt(W, 1)} kJ. Falle: Mol HCl ≠ Mol Gas.` };
};
G.electroMetal = () => { const ok = pick(['Platin', 'Kupfer', 'Silber', 'Gold']); const bad = shuffle(['Kalium', 'Natrium', 'Lithium', 'Calcium', 'Magnesium', 'Aluminium']).slice(0, 4); const o = shuffle([ok, ...bad]); const rev = Math.random() < .35; if (rev) { const nb = pick(['Kalium', 'Natrium', 'Lithium', 'Calcium', 'Aluminium']); const goods = shuffle(['Platin', 'Kupfer', 'Silber', 'Gold', 'Nickel']).slice(0, 4); const o2 = shuffle([nb, ...goods]); return { type: 'mc', q: 'Welches Metall lässt sich <b>nicht</b> durch Elektrolyse einer wässrigen Lösung seines Salzes abscheiden?', o: o2, a: o2.indexOf(nb), sol: `${nb} ist so unedel, dass an der Kathode stattdessen Wasser zu H₂ reduziert wird. Man braucht eine Schmelzflusselektrolyse.` }; } return { type: 'mc', q: 'Welches Metall kann durch Elektrolyse aus einer wässrigen Lösung seines Salzes gewonnen werden?', o, a: o.indexOf(ok), sol: `${ok} ist edler als Wasserstoff und wird an der Kathode vor dem Wasser reduziert. Alkali-, Erdalkalimetalle und Aluminium sind zu unedel: Statt Metall entsteht H₂.` }; };
const CORR = [['Ein Eisennagel und eine oxidierte Kupfermünze liegen zusammen in Essig', 'Der Eisennagel löst sich auf und die Münze bekommt einen Kupferüberzug', ['Die Kupfermünze löst sich auf', 'Beide bleiben unverändert', 'Die Kupfermünze bekommt einen Eisenüberzug', 'Nur die Kupfermünze rostet'], 'Cu²⁺ aus der Oxidschicht geht in Lösung und oxidiert das unedlere Eisen: Fe + Cu²⁺ → Fe²⁺ + Cu. Kupfer scheidet sich wieder ab.'], ['Ein verzinktes Stahlblech wird an einer Stelle zerkratzt', 'Das Zink korrodiert, das Eisen bleibt geschützt', ['Das Eisen rostet sofort an der Kratzstelle', 'Zink und Eisen bleiben beide unverändert', 'Das Eisen überzieht das Zink', 'Das Zink wird reduziert'], 'Zink ist unedler (−0,76 V) als Eisen (−0,44 V) und opfert sich (Opferanode).'], ['Weißblech (verzinntes Eisen) wird an einer Stelle beschädigt', 'Das Eisen rostet an der Schadstelle verstärkt', ['Das Zinn korrodiert und schützt das Eisen', 'Nichts passiert, Zinn schützt immer', 'Das Eisen überzieht das Zinn', 'Das Zinn wird oxidiert und löst sich auf'], 'Zinn ist edler als Eisen: Jetzt ist Eisen die Anode und korrodiert schneller als ohne Zinn.'], ['Ein Magnesiumblock ist leitend mit einem Stahlrohr im feuchten Boden verbunden', 'Das Magnesium löst sich mit der Zeit auf', ['Das Stahlrohr rostet schneller', 'Das Magnesium wird reduziert', 'Das Stahlrohr löst sich auf', 'Beide rosten gleich schnell'], 'Magnesium ist viel unedler als Eisen und wird als Opferanode oxidiert.']];
G.corrosion = () => { const [s, r, w, e] = pick(CORR); return mc4(`${s}. Was passiert am ehesten?`, r, w, e); };
QUIZ.redox.push(
  { q: 'Ein Bakterium soll in einer Halbzelle Elektronen aus seinem Stoffwechsel an eine Elektrode abgeben. In der anderen Halbzelle wird Sauerstoff reduziert. Was ist am ehesten nötig?', o: ['In der Bakterien-Halbzelle darf kein Sauerstoff sein', 'Das Bakterium muss Photosynthese betreiben', 'Das Bakterium muss beweglich sein', 'Das Bakterium braucht ein positiveres Redoxpotenzial als O₂'], a: 0, e: 'Sonst gibt das Bakterium seine Elektronen direkt an O₂ ab (aerobe Atmung) statt an die Elektrode.', alt: 1 },
  { q: 'Was ist der Unterschied zwischen galvanischer Zelle und Elektrolyse?', o: ['Galvanisch läuft freiwillig und liefert Strom, Elektrolyse wird durch angelegte Spannung erzwungen', 'Bei der Elektrolyse entsteht Strom', 'Nur die galvanische Zelle hat eine Anode', 'Es gibt keinen Unterschied'], a: 0, e: 'In beiden Fällen: Anode = Oxidation, Kathode = Reduktion. Nur die Pole sind vertauscht (Elektrolyse: Anode = Pluspol).' },
  { q: 'Wie hängen ΔG und die Zellspannung zusammen?', o: ['ΔG = −z · F · ΔE', 'ΔG = z · F · ΔE', 'ΔG = −R · T · ΔE', 'ΔG = ΔE / (z · F)'], a: 0, e: 'Positive Spannung → negatives ΔG → exergon, freiwillig.' },
  { q: 'Was bedeutet „Opferanode“?', o: ['Ein unedleres Metall wird absichtlich oxidiert und schützt so das edlere', 'Ein edles Metall schützt ein unedles durch Überzug', 'Die Anode wird reduziert', 'Die Kathode löst sich auf'], a: 0, e: 'z. B. Zink oder Magnesium an Schiffsrümpfen und Rohren.', alt: 1 },
  { q: 'Welche Bezugselektrode hat per Definition das Potenzial 0 V?', o: ['Die Standard-Wasserstoffelektrode', 'Die Kupferelektrode', 'Die Kalomelelektrode', 'Die Zinkelektrode'], a: 0, e: 'Pt-Blech, umspült von H₂ (1 bar) in Säure mit [H⁺] = 1 mol/l.' },
  { q: 'Thermitreaktion: 2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe. Was trifft zu?', o: ['Aluminium ist das Reduktionsmittel und unedler als Eisen', 'Eisen gibt Elektronen ab', 'Eisen ist das Reduktionsmittel', 'Aluminium wird reduziert'], a: 0, e: 'Al 0 → +III (oxidiert), Fe +III → 0 (reduziert).', alt: 1 },
  { q: 'Was passiert an der Kathode bei der Elektrolyse von Natriumchlorid-Lösung?', o: ['Wasser wird zu Wasserstoff reduziert', 'Natrium wird abgeschieden', 'Chlorid wird oxidiert', 'Sauerstoff entsteht'], a: 0, e: 'Na⁺ ist zu unedel. Natrium bekommt man nur aus der Schmelze.', alt: 1 }
);

// ================= Chemisches Rechnen im TMSnat-Stil (lange Aufgaben, Altfragen) =================
const MMline = els => '<br><span class="muted">Molare Massen: ' + els.map(e => `${e} = ${MM[e]} g/mol`).join(', ') + '</span>';
const r3 = x => Number(x.toPrecision(3));
const LV = (q, extra) => Object.assign(q, extra);
const COMP = [['Glucose', 'C6H12O6'], ['Mannose', 'C6H12O6'], ['Galactose', 'C6H12O6'], ['Lactose', 'C12H22O11'], ['Saccharose', 'C12H22O11'], ['Ethanol', 'C2H6O'], ['Harnstoff', 'CH4N2O'], ['Kohlenmonoxid', 'CO'], ['Kohlendioxid', 'CO2'], ['Glycin', 'C2H5NO2'], ['Essigsäure', 'C2H4O2']];
G.rcElemMass = () => {
  const [n, f] = pick(COMP), t = parseFormula(f), els = Object.keys(t), X = pick(els), M = massOf(f);
  const mX = pick([1, 2, 3, 4, 6, 8, 12, 16, 24]), total = mX * M / (t[X] * MM[X]);
  if (Math.random() < .45) return LV({ type: 'num', q: `Eine ${n}-Probe (${subF(f)}) enthält ${mX} g ${{ C: 'Kohlenstoff', H: 'Wasserstoff', O: 'Sauerstoff', N: 'Stickstoff' }[X]}. Welche Masse hat die gesamte Probe?${MMline(els)}`, ans: r3(total), tol: 0.02, unit: 'g', wrong: [mX * t[X], r3(total / 2), r3(total * 1.2), r3(mX * M / MM[X])], sol: `Massenanteil ${X} = ${t[X]} · ${MM[X]} / ${M} → Probe = ${mX} g · ${M} / ${t[X] * MM[X]} ≈ ${fmt(total, 2)} g.` }, { lvl: 2, alt: 1 });
  let Y = pick(els.filter(e => e !== X)); const mY = mX * t[Y] * MM[Y] / (t[X] * MM[X]);
  return LV({ type: 'num', q: `Eine ${n}-Probe enthält ${mX} g ${{ C: 'Kohlenstoff', H: 'Wasserstoff', O: 'Sauerstoff', N: 'Stickstoff' }[X]}. Welche Masse ${{ C: 'Kohlenstoff', H: 'Wasserstoff', O: 'Sauerstoff', N: 'Stickstoff' }[Y]} enthält sie?${MMline(els)}`, ans: r3(mY), tol: 0.02, unit: 'g', wrong: [r3(mX * t[Y] / t[X]), r3(mY * 2), r3(mY / 2), r3(mX * MM[Y] / MM[X])], sol: `${subF(f)}: ${t[X]} ${X} (${t[X] * MM[X]} g) auf ${t[Y]} ${Y} (${t[Y] * MM[Y]} g) → ${mX} · ${t[Y] * MM[Y]} / ${t[X] * MM[X]} ≈ ${fmt(mY, 3)} g. Falle: nur die Atomzahlen ins Verhältnis setzen.` }, { lvl: 2, alt: 1 });
};
G.rcMix = () => {
  const c1 = pick([5, 10, 20, 50]), c2 = pick([10, 20, 30, 100]), V1 = pick([1, 2, 3]), V2 = pick([2, 4, 5]), Vw = pick([1, 2, 3]), sub2 = pick(['Glucose', 'NaCl', 'Harnstoff']);
  const c = (V1 * c1 + V2 * c2) / (V1 + V2 + Vw);
  return LV({ type: 'num', q: `Du mischst ${V1} dm³ einer ${c1} mM ${sub2}-Lösung mit ${V2} l einer ${c2} mM ${sub2}-Lösung und gibst ${Vw * 1000} cm³ Wasser hinzu. Wie hoch ist die ${sub2}-Konzentration danach?`, ans: r3(c), tol: 0.02, unit: 'mmol/l', wrong: [(c1 + c2) / 2, r3((V1 * c1 + V2 * c2) / (V1 + V2)), V1 * c1 + V2 * c2, r3(c * 1000) / 1000], sol: `Stoffmengen addieren: ${V1} · ${c1} + ${V2} · ${c2} = ${V1 * c1 + V2 * c2} mmol. Volumen: ${V1} + ${V2} + ${Vw} = ${V1 + V2 + Vw} l (1 dm³ = 1 l = 1000 cm³) → ${fmt(c, 2)} mmol/l.` }, { lvl: 1 });
};
const GASR = [['Methan', 'CH₄', '1 : 2', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], ['Ethan', 'C₂H₆', '2 : 7', '2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O'], ['Propan', 'C₃H₈', '1 : 5', 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'], ['Ethen', 'C₂H₄', '1 : 3', 'C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O'], ['Ethin', 'C₂H₂', '2 : 5', '2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O'], ['Wasserstoff', 'H₂', '2 : 1', '2 H₂ + O₂ → 2 H₂O'], ['Kohlenmonoxid', 'CO', '2 : 1', '2 CO + O₂ → 2 CO₂'], ['Butan', 'C₄H₁₀', '2 : 13', '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O']];
G.rcGasRatio = () => { const [n, f, r, eq] = pick(GASR); return LV(mc4(`Bei der Verbrennung von ${n} (${f}) entstehen Kohlendioxid und/oder Wasser. In welchem Volumenverhältnis müssen ${n} und Sauerstoff stehen, damit die Reaktion vollständig abläuft?`, r, ['1 : 1', '1 : 2', '1 : 3', '1 : 4', '1 : 5', '2 : 1', '2 : 5', '2 : 7', '2 : 13', '1 : 6'], `${eq}. Bei Gasen gilt (Avogadro): gleiche Stoffmenge = gleiches Volumen, also Volumenverhältnis = Koeffizientenverhältnis.`), { lvl: 1, alt: 1 }); };
G.rcSerial = () => {
  const v0 = pick([10, 20, 25, 50]), V1 = pick([1, 0.5]), add = pick([1, 0.5, 1.5]), a = pick([10, 20, 5]), rg = pick([10, 20, 15]), cm = pick([1, 2, 3, 4]);
  const f = (V1 * 1000 / v0) * ((V1 + add) / V1) * ((a + rg) / a), c0 = cm * f;
  return LV({ type: 'num', q: `${v0} cm³ Blutplasma werden mit Wasser auf ${fmt(V1)} l aufgefüllt. Danach gibt man noch ${fmt(add)} l Wasser dazu. Aus dem Gemisch werden ${a} ml entnommen und mit ${rg} cm³ Reagenz vermischt. In dieser Mischung misst man ${cm} mmol/l eines Stoffes. Wie hoch war seine Konzentration im Plasma?`, ans: r3(c0 / 1000), tol: 0.02, unit: 'mol/l', wrong: [r3(c0 / 1000 / ((a + rg) / a)), r3(c0), r3(cm * V1 * 1000 / v0 / 1000), r3(c0 / 1000 * 2)], sol: `Verdünnungsfaktoren multiplizieren: ${V1 * 1000}/${v0} · ${fmt(V1 + add)}/${fmt(V1)} · ${a + rg}/${a} = ${fmt(f, 3)}. ${cm} mmol/l · ${fmt(f, 3)} = ${fmt(c0, 3)} mmol/l = ${fmt(c0 / 1000, 3)} mol/l. Das Entnehmen von ${a} ml ändert die Konzentration nicht!` }, { lvl: 1, alt: 1 });
};
G.rcStory = () => {
  const m = pick([5, 10, 20]), V = pick([50, 100, 200]), R = pick([20, 25, 50]), c = pick([0.5, 1.5, 2, 3]), per = c * R / m;
  return LV({ type: 'num', q: `${m} g Zellen werden in ${V} ml Pufferlösung aufgenommen. Nach dem Zentrifugieren wird der Überstand verworfen und das Zellpellet mit ${R} ml eines Reagenzes gemischt, das die DNA freisetzt. Gemessen werden ${fmt(c)} mg DNA pro ml. Wie viel DNA enthält 1 g Zellen?`, ans: per, tol: 0.02, unit: 'mg', wrong: [c * V / m, c * R, per * 10, c * (V + R) / m], sol: `Die ${V} ml Puffer sind weg (Überstand verworfen) → Ablenkung! DNA gesamt = ${fmt(c)} mg/ml · ${R} ml = ${fmt(c * R)} mg in ${m} g Zellen → ${fmt(per)} mg pro g.` }, { lvl: 1, alt: 1 });
};
G.rcCharge = () => {
  const t = rnd(0, 2);
  if (t === 0) { const ca = pick([0.05, 0.1, 0.15]), cl = pick([0.3, 0.35, 0.4, 0.25]), na = cl - 2 * ca; if (na <= 0) return G.rcCharge(); return LV({ type: 'num', q: `Eine Lösung enthält nur Ca²⁺-, Na⁺- und Cl⁻-Ionen. c(Ca²⁺) = ${fmt(ca)} mol/l, c(Cl⁻) = ${fmt(cl)} mol/l. Wie hoch ist c(Na⁺)?`, ans: r3(na), tol: 0.01, unit: 'mol/l', wrong: [r3(cl - ca), r3(cl + ca), r3(cl - 2 * ca + 0.1), r3(ca)], sol: `Ladungen gleichen sich aus: 2 · ${fmt(ca)} + c(Na⁺) = ${fmt(cl)} → c(Na⁺) = ${fmt(na)} mol/l.` }, { lvl: 1, alt: 1 }); }
  if (t === 1) { const V = pick([0.5, 0.75, 0.25]), mg = pick([0.2, 0.4]), al = pick([0.2, 0.4]), so4 = (2 * mg + 3 * al) / 2 * V; return LV({ type: 'num', q: `In ${fmt(V * 1000)} ml Lösung sind nur Sulfat-, Magnesium- und Aluminium-Ionen. c(Mg²⁺) = ${fmt(mg)} mol/l, c(Al³⁺) = ${fmt(al)} mol/l. Wie viel Sulfat ist in der Lösung?`, ans: r3(so4), tol: 0.01, unit: 'mol', wrong: [r3((mg + al) * V), r3((2 * mg + 3 * al) * V), r3(so4 / V), r3((mg + al) / 2 * V)], sol: `Positive Ladung: 2 · ${fmt(mg)} + 3 · ${fmt(al)} = ${fmt(2 * mg + 3 * al)} mol/l. Sulfat trägt 2 − → ${fmt((2 * mg + 3 * al) / 2)} mol/l · ${fmt(V)} l = ${fmt(so4, 3)} mol.` }, { lvl: 2 }); }
  const V = pick([100, 200, 250]), no3 = pick([30, 45, 60]), n = no3 * V / 1000 / 3;
  return LV({ type: 'num', q: `Gleiche Stoffmengen Magnesiumnitrat und Lithiumnitrat werden in ${V} ml Wasser gelöst. Danach beträgt die Nitratkonzentration ${no3} mmol/l. Welche Stoffmenge wurde jeweils von beiden Salzen eingesetzt?`, ans: r3(n), tol: 0.01, unit: 'mmol', wrong: [r3(no3 * V / 1000), r3(no3 * V / 1000 / 2), r3(no3 / 3), r3(no3 * 5)], sol: `Mg(NO₃)₂ liefert 2, LiNO₃ 1 Nitrat → 3n Nitrat. Nitrat gesamt = ${no3} mmol/l · ${V / 1000} l = ${fmt(no3 * V / 1000)} mmol → n = ${fmt(n)} mmol.` }, { lvl: 2 });
};
G.rcEster = () => {
  if (Math.random() < .5) { const [fa, M] = pick([['Stearinsäure', 284], ['Palmitinsäure', 256], ['Ölsäure', 282]]), n = pick([0.6, 1.2, 1.5, 3]), g = n / 3 * 92; return LV({ type: 'num', q: `Wie viel Gramm Glycerin musst du abwiegen, um ${fmt(n)} mol ${fa} (${M} g/mol) vollständig zu Fett zu verestern?${MMline(['C', 'H', 'O'])}`, ans: r3(g), tol: 0.02, unit: 'g', wrong: [r3(n * 92), r3(n * 92 / 2), r3(g * M / 92 / 10), r3(n * 3 * 92)], sol: `Ein Glycerin (C₃H₈O₃, 92 g/mol) bindet 3 Fettsäuren → ${fmt(n)} / 3 = ${fmt(n / 3)} mol · 92 = ${fmt(g, 3)} g. Die molare Masse der Fettsäure ist Ablenkung.` }, { lvl: 1 }); }
  const M = 890, m = pick([445, 890, 1780, 222.5]), w = m / M * 3 * 18;
  return LV({ type: 'num', q: `Wie viel ml Wasser braucht man, um ${fmt(m)} g Tristearin (ein Fett, ${M} g/mol) vollständig zu hydrolysieren?`, ans: r3(w), tol: 0.02, unit: 'ml', wrong: [r3(m / M * 18), r3(m / M * 2 * 18), m, r3(w * 3)], sol: `${fmt(m)} / ${M} = ${fmt(m / M)} mol Fett. Jede der 3 Esterbindungen braucht 1 H₂O → ${fmt(3 * m / M)} mol · 18 g/mol = ${fmt(w)} g ≈ ${fmt(w)} ml.` }, { lvl: 2 });
};
G.rcGasLaw = () => {
  const t = rnd(0, 3);
  if (t === 0) { const V = pick([11.2, 22.4, 44.8]), p = pick([10, 20]), n = V * p / 22.4, [g, c, h] = pick([['Propan', 3, 8], ['Ethan', 2, 6], ['Butan', 4, 10]]); return LV(mc4(`Ein ${g}gasbehälter mit ${fmt(V)} l Volumen steht unter ${p} bar Druck bei 0 °C. Wie viele C- und H-Atome enthält er ungefähr (ideales Gas)?`, `${fmt(n * c * 6e23)} C-Atome und ${fmt(n * h * 6e23)} H-Atome`, [`${fmt(n * 6e23)} C-Atome und ${fmt(n * 6e23)} H-Atome`, `${fmt(n * c * 6e23 / p)} C-Atome und ${fmt(n * h * 6e23 / p)} H-Atome`, `${fmt(n * c * 6e23 * 10)} C-Atome und ${fmt(n * h * 6e23 * 10)} H-Atome`, `${fmt(n * h * 6e23)} C-Atome und ${fmt(n * c * 6e23)} H-Atome`], `Bei 0 °C und ≈1 bar nimmt 1 mol 22,4 l ein. Bei ${p} bar passt das ${p}-Fache hinein: ${fmt(V)} / 22,4 · ${p} = ${fmt(n)} mol ${g} → · ${c} bzw. · ${h} · 6 · 10²³.`), { lvl: 2 }); }
  if (t === 1) { const M = pick([28, 32, 44, 64, 71, 16]), V = pick([100, 224, 448]), m = M * V / 22400; return LV({ type: 'num', q: `Ein Gas wiegt ${fmt(m, 3)} g und nimmt bei 1 atm und 273 K ${V} ml ein (ideales Gas). Welche molare Masse hat es ungefähr?`, ans: M, tol: 0.03, unit: 'g/mol', wrong: [r3(m * 22.4 / V), r3(M / 2), r3(M * 1.5), r3(m / V * 1000)], sol: `n = ${V} ml / 22 400 ml/mol = ${fmt(V / 22400, 4)} mol → M = ${fmt(m, 3)} g / n = ${M} g/mol.` }, { lvl: 2 }); }
  if (t === 2) { const n = pick([1, 2, 3, 4]); return LV({ type: 'num', q: `Welches Volumen nehmen die Gase bei 273 K und 10⁵ Pa ein, die entstehen, wenn ${n} mol Ammoniak vollständig in die Elemente zerfallen?`, ans: n * 2 * 22.4, tol: 0.01, unit: 'l', wrong: [n * 22.4, n * 1.5 * 22.4, n * 4 * 22.4, n * 0.5 * 22.4], sol: `2 NH₃ → N₂ + 3 H₂: aus 2 mol werden 4 mol Gas. ${n} mol NH₃ → ${2 * n} mol Gas · 22,4 l = ${fmt(n * 2 * 22.4)} l.` }, { lvl: 2 }); }
  const g = pick([36, 72, 18, 90]); return LV({ type: 'num', q: `Welches Volumen hat der freigesetzte Sauerstoff, wenn man ${g} g Wasser bei 0 °C und 101 kPa vollständig in Wasserstoff und Sauerstoff spaltet?`, ans: g / 18 / 2 * 22.4, tol: 0.01, unit: 'l', wrong: [g / 18 * 22.4, g / 18 * 1.5 * 22.4, g / 18 / 2 * 22.4 * 2 + 22.4, g * 22.4 / 32], sol: `${g} g / 18 g/mol = ${g / 18} mol H₂O. 2 H₂O → 2 H₂ + O₂ → ${g / 36} mol O₂ · 22,4 l = ${fmt(g / 36 * 22.4)} l.` }, { lvl: 2 });
};
const EMP = [['N', 'O', [[2, 1], [1, 1], [2, 3], [1, 2], [2, 5]]], ['S', 'O', [[1, 2], [1, 3]]], ['C', 'O', [[1, 1], [1, 2]]], ['Fe', 'O', [[1, 1], [2, 3], [3, 4]]]];
G.rcFormula = () => {
  if (Math.random() < .3) { const x = pick([3, 5]), N = 1.2e18, m = N / 6e23 * (31 + 80 * x) * 1e6; return LV(mc4(`Eine Probe der Verbindung PBrₓ enthält 1,2 · 10¹⁸ Moleküle und wiegt ${fmt(m, 4)} µg. Welchen Wert hat x?${MMline(['P', 'Br'])}`, String(x), ['1', '2', '3', '4', '5', '6'].filter(v => +v !== x), `n = 1,2 · 10¹⁸ / 6 · 10²³ = 2 · 10⁻⁶ mol → M = ${fmt(m, 4)} µg / 2 µmol = ${31 + 80 * x} g/mol → (${31 + 80 * x} − 31) / 80 = ${x}.`), { lvl: 2, alt: 1 }); }
  const [A, B, list] = pick(EMP), [a, b] = pick(list), k = pick([0.5, 1, 2]), mA = a * MM[A] * k, mB = b * MM[B] * k;
  const name = (p, q) => `${A}${p > 1 ? sub(p) : ''}${B}${q > 1 ? sub(q) : ''}`;
  const opts = list.map(([p, q]) => name(p, q)).concat([name(b, a), name(a + 1, b), name(a, b + 1), name(a + 1, b + 2)]).filter((v, i, s) => s.indexOf(v) === i && v !== name(a, b));
  return LV(mc4(`Aus einer Verbindung aus ${A === 'N' ? 'Stickstoff' : A === 'S' ? 'Schwefel' : A === 'C' ? 'Kohlenstoff' : 'Eisen'} und Sauerstoff werden ${fmt(mA)} g ${A} und ${fmt(mB)} g ${B} freigesetzt. Wie lautet die Verhältnisformel?${MMline([A, B])}`, name(a, b), opts, `${fmt(mA)} / ${MM[A]} = ${fmt(mA / MM[A])} mol ${A}, ${fmt(mB)} / ${MM[B]} = ${fmt(mB / MM[B])} mol ${B} → Verhältnis ${a} : ${b}.`), { lvl: 2, alt: 1 });
};
G.rcKsp = () => {
  if (Math.random() < .55) { const [K, c] = pick([[1e-10, 1e-5], [4e-10, 2e-5], [2.5e-9, 5e-5], [1.6e-9, 4e-5]]), V = pick([1, 2, 5, 10]), mg = c * V * 108 * 1000; return LV({ type: 'num', q: `AgCl hat ein Löslichkeitsprodukt von ${fmt(K)} mol²/l². Wie viel Milligramm Silber sind ungefähr in ${V} l gesättigter AgCl-Lösung gelöst?<br><span class="muted">M(Ag) = 108 g/mol</span>`, ans: r3(mg), tol: 0.03, unit: 'mg', wrong: [r3(mg * 143.5 / 108), r3(K * V * 108 * 1000 * 1e5), r3(mg / V), r3(mg * 2)], sol: `c(Ag⁺) = √K<sub>L</sub> = ${fmt(c)} mol/l → · ${V} l = ${fmt(c * V)} mol · 108 g/mol = ${fmt(mg, 3)} mg.` }, { lvl: 2, alt: 1 }); }
  const V = pick([250, 500, 100]), mS = pick([240, 480, 96]), cS = mS / 1000 / 96 / (V / 1000), cBa = 1e-10 / cS, m = cBa * V / 1000 * 137 * 1e6;
  return LV({ type: 'num', q: `Eine ${V}-ml-Lösung aus Bariumsulfat und Kaliumsulfat enthält insgesamt ${mS} mg Sulfat und ist an BaSO₄ gesättigt (K<sub>L</sub> = 10⁻¹⁰ mol²/l²). Welche Masse Barium ist gelöst?${MMline(['O', 'S', 'K', 'Ba'])}`, ans: r3(m), tol: 0.03, unit: 'µg', wrong: [r3(m * 1000), r3(m / 1000), r3(1e-5 * V / 1000 * 137 * 1e6), r3(m * 233 / 137)], sol: `c(SO₄²⁻) = ${mS} mg / 96 g/mol / ${V / 1000} l = ${fmt(cS, 3)} mol/l. c(Ba²⁺) = 10⁻¹⁰ / ${fmt(cS, 3)} = ${fmt(cBa, 3)} mol/l → · ${V / 1000} l · 137 g/mol ≈ ${fmt(m, 3)} µg. Kaliumsulfat liefert fast das ganze Sulfat und drückt die BaSO₄-Löslichkeit (gleichioniger Zusatz).` }, { lvl: 3, alt: 1 });
};
G.rcSerialMol = () => {
  const c0 = pick([0.1, 0.2, 0.5]), k = pick([6, 8, 10]), V = pick([10, 50, 100]), c = c0 / 100 ** k, N = c * V / 1000 * 6e23;
  return LV({ type: 'num', q: `Eine ${fmt(c0)}-molare Lösung wird um den Faktor 100 verdünnt. Das wird so oft wiederholt, dass insgesamt ${k}-mal um den Faktor 100 verdünnt wurde. Wie viele Moleküle enthalten ${V} ml der Endlösung?`, ans: N, tol: 0.03, wrong: [N * 100, N / 100, c0 / 100 / k * V / 1000 * 6e23, N * 1000], sol: `c = ${fmt(c0)} · 10⁻${2 * k} mol/l = ${fmt(c)} mol/l → · ${V / 1000} l · 6 · 10²³ = ${fmt(N)}. (Homöopathie lässt grüßen: ab etwa 12 × 100 ist kein Molekül mehr da.)` }, { lvl: 2, alt: 1 });
};
G.rcMgdl = () => {
  const [s, M] = pick([['Glucose', 180], ['Harnstoff', 60], ['Kreatinin', 113], ['Ethanol', 46]]);
  if (Math.random() < .5) { const mm = pick([5, 5.5, 10, 15.5, 2.5]); const v = mm * M / 10; return LV({ type: 'num', q: `In einem Befund steht für ${s} (${M} g/mol) ${fmt(mm)} mmol/l. In der Klinik wird aber mg/dl verwendet. Welchem Wert entspricht das?`, ans: r3(v), tol: 0.02, unit: 'mg/dl', wrong: [r3(mm * M), r3(mm * M / 100), r3(mm / M * 10), r3(v * 2)], sol: `${fmt(mm)} mmol/l · ${M} mg/mmol = ${fmt(mm * M)} mg/l = ${fmt(v)} mg/dl (1 l = 10 dl).` }, { lvl: 2, alt: 1 }); }
  const mg = pick([30, 60, 90, 120, 180]), v = mg * 10 / M;
  return LV({ type: 'num', q: `Die ${s}-Konzentration im Blut einer Patientin beträgt ${mg} mg/dl. Welcher Konzentration in mmol/l entspricht das?<br><span class="muted">M(${s}) = ${M} g/mol</span>`, ans: r3(v), tol: 0.02, unit: 'mmol/l', wrong: [r3(mg / M), r3(mg * M / 10), r3(v * 10), r3(v / 10)], sol: `${mg} mg/dl = ${mg * 10} mg/l → / ${M} mg/mmol = ${fmt(v, 3)} mmol/l.` }, { lvl: 3, alt: 1 });
};
G.rcDrop = () => { const [f, ft] = pick([[0.25, 'Ein Viertel'], [0.5, 'Die Hälfte'], [1, 'Das gleiche Volumen'], [1 / 3, 'Ein Drittel']]), c = pick([100, 200, 150]), d = f / (1 + f) * 100; return LV({ type: 'num', q: `Eine KCl-Lösung mit ${c} mmol/l wird verdünnt: ${ft} des Anfangsvolumens Wasser wird zugegeben. Um wie viel Prozent sinkt die Konzentration?`, ans: r3(d), abs: 0.6, unit: '%', wrong: [r3(f * 100), r3(100 - d), r3(f * 100 / 2), r3(d + 10)], sol: `Volumen × ${fmt(1 + f, 3)} → Konzentration × ${fmt(1 / (1 + f), 3)} → Abnahme ${fmt(d, 1)} %. Falle: ${fmt(f * 100)} % mehr Volumen heißt nicht ${fmt(f * 100)} % weniger Konzentration.` }, { lvl: 2, alt: 1 }); };
const AAM = [['Leucin', 131], ['Glycin', 75], ['Alanin', 89], ['Lysin', 146], ['Serin', 105]];
G.rcProtein = () => {
  const kDa = pick([60, 72, 48, 96]), avg = 120, [aa, M] = pick(AAM), nmol = pick([5, 10, 2]), per = kDa * 1000 / avg / 20, ug = per * nmol * M / 1000;
  return LV({ type: 'num', q: `Ein Protein, das als Tumormarker gemessen wird, hat eine molare Masse von etwa ${kDa} kDa. Die mittlere Masse einer Aminosäure im Protein beträgt 120 Da, alle 20 proteinogenen Aminosäuren kommen gleich häufig vor. Wie viel ${aa} (${M} g/mol) steckt in ${nmol} nmol des Proteins?`, ans: r3(ug), tol: 0.03, unit: 'µg', wrong: [r3(ug * 20), r3(ug * 1000), r3(per * nmol * avg / 1000), r3(ug / 2)], sol: `${kDa} 000 / 120 = ${fmt(kDa * 1000 / avg)} Aminosäuren, davon 1/20 = ${fmt(per)} ${aa} pro Molekül → ${fmt(per * nmol)} nmol · ${M} g/mol = ${fmt(ug, 3)} µg.` }, { lvl: 2, alt: 1 });
};
const OSL = [['NaCl', 2], ['MgCl₂', 3], ['CaCl₂', 3], ['Glucose', 1], ['Saccharose', 1], ['Galactose', 1], ['Harnstoff', 1], ['Dipeptid', 1], ['KCl', 2], ['Na₂SO₄', 3]];
G.rcIsoton = () => {
  for (let t = 0; t < 50; t++) { const s = shuffle(OSL).slice(0, 5).map(([n, i]) => { const c = pick([0.01, 0.02, 0.03, 0.04, 0.06]); return [n, i, c, r3(i * c)]; }); const pairs = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) if (s[a][3] === s[b][3]) pairs.push([a, b]); if (pairs.length !== 1) continue; const [a, b] = pairs[0]; const right = `${s[a][0]} und ${s[b][0]}`; const wr = []; for (let x = 0; x < 5; x++) for (let y = x + 1; y < 5; y++) if (!(x === a && y === b)) wr.push(`${s[x][0]} und ${s[y][0]}`); return LV(mc4(`Welche der wässrigen Lösungen sind zueinander isoton?<br>${s.map(r => `${fmt(r[2])} M ${r[0]}`).join('<br>')}`, right, shuffle(wr).slice(0, 4), s.map(r => `${r[0]}: ${fmt(r[2])} · ${r[1]} = ${fmt(r[3])} osmol/l`).join('<br>') + '<br>Isoton = gleiche Osmolarität. Salze zerfallen in Ionen, Zucker und Peptide nicht.'), { lvl: 2, alt: 1 }); }
  return G.rcIsoton();
};
G.rcOsmoPct = () => {
  const [s, M, i] = pick([['NaCl', 58, 2], ['Natriumphosphat (Na₃PO₄)', 164, 4], ['CaCl₂', 110, 3], ['Glucose', 180, 1], ['MgCl₂', 94, 3]]), w = pick([0.5, 0.9, 1, 2, 5]), V = pick([2, 3, 5]), c = w * 10 / M, osm = c * i;
  return LV({ type: 'num', q: `Etwa welche Osmolarität hat eine ${V}-Liter-Lösung von ${fmt(w)} % (Masse pro Volumen) vollständig gelöstem ${s}?<br><span class="muted">${s === 'Glucose' ? 'C = 12, H = 1, O = 16 g/mol' : 'Na = 23, P = 31, O = 16, Cl = 35, Ca = 40, Mg = 24 g/mol'}</span>`, ans: r3(osm), tol: 0.06, unit: 'osmol/l', wrong: [r3(c), r3(osm * V), r3(osm * 10), r3(osm / 10)], sol: `${fmt(w)} % = ${fmt(w * 10)} g/l → / ${M} g/mol = ${fmt(c, 3)} mol/l · ${i} Teilchen = ${fmt(osm, 3)} osmol/l. Die ${V} Liter sind egal, Konzentration hängt nicht vom Volumen ab.` }, { lvl: 2, alt: 1 });
};
G.rcRotation = () => {
  if (Math.random() < .5) { const aD = pick([110, 52, 100]), x = pick([0.6, 0.7, 0.8, 0.9]), a = Math.round((2 * x - 1) * aD); const xx = (1 + a / aD) / 2; return LV({ type: 'num', q: `Eine 1-molare Lösung von D-Glucose dreht polarisiertes Licht um +${aD}°. Zu wie viel Prozent besteht eine insgesamt 1-molare Lösung aus D- und L-Glucose aus D-Glucose, wenn der Drehwinkel +${a}° beträgt?`, ans: r3(xx * 100), abs: 1, unit: '%', wrong: [r3(a / aD * 100), r3(100 - xx * 100), r3(a / aD * 50), 50], sol: `L-Glucose dreht genau entgegengesetzt (−${aD}°). Anteil D = x: x · ${aD} − (1 − x) · ${aD} = ${a} → x = (1 + ${a}/${aD}) / 2 = ${fmt(xx * 100, 1)} %.` }, { lvl: 3, alt: 1 }); }
  const aA = pick([22, 30, 40]), aB = pick([7, 10, -10]), x = pick([0.3, 0.5, 0.7]), a = r3(x * aA + (1 - x) * aB);
  return LV({ type: 'num', q: `Eine 1-molare Lösung von Stoff A dreht linear polarisiertes Licht um ${aA > 0 ? '+' : ''}${aA}°, eine 1-molare Lösung von Stoff B um ${aB > 0 ? '+' : ''}${aB}°. Eine Mischung aus beiden mit insgesamt 1 mol/l dreht um ${a > 0 ? '+' : ''}${fmt(a)}°. Wie hoch ist die Konzentration von A?`, ans: x, tol: 0.02, unit: 'mol/l', wrong: [r3(a / aA), r3(1 - x), r3((a - aB) / aA), 0.5], sol: `Mischungsregel: c(A) = (α − α<sub>B</sub>) / (α<sub>A</sub> − α<sub>B</sub>) = (${fmt(a)} − ${aB}) / (${aA} − ${aB}) = ${fmt(x)} mol/l.` }, { lvl: 3, alt: 1 });
};
G.rcPctDilute = () => {
  const [w1, w2, V, unit] = pick([[13.5, 0.9, 1, 'l'], [9, 0.9, 1, 'l'], [4.5, 0.9, 2, 'l'], [7, 5, 220, 'ml'], [10, 5, 300, 'ml'], [20, 5, 100, 'ml'], [2.7, 0.9, 500, 'ml']]), w = V * (w1 / w2 - 1);
  const sub3 = w2 === 0.9 ? 'Kochsalzlösung (isoton, 0,9 %)' : `Glucose-Lösung (${fmt(w2)} %)`;
  return LV({ type: 'num', q: `${fmt(V)} ${unit} einer ${fmt(w1)} %igen ${w2 === 0.9 ? 'NaCl' : 'Glucose'}-Lösung sollen zu einer ${sub3} verdünnt werden. Wie viel Wasser muss hinzugefügt werden?${w2 === 0.9 ? '<br><span class="muted">Na = 23 g/mol, Cl = 35 g/mol</span>' : ''}`, ans: r3(w), tol: 0.01, unit, wrong: [r3(V * w1 / w2), r3(V * w2 / w1), r3(w + V), r3(V * (w1 - w2))], sol: `Endvolumen = ${fmt(V)} · ${fmt(w1)} / ${fmt(w2)} = ${fmt(V * w1 / w2)} ${unit}. Wasser = Endvolumen − Anfangsvolumen = ${fmt(w)} ${unit}. Die molaren Massen braucht man gar nicht.` }, { lvl: w2 === 0.9 ? 2 : 1, alt: 1 });
};
const BURN = [['Glucose', 'C6H12O6', 6, 6, 6], ['Pentanal', 'C5H10O', 5, 5, 7], ['Propanol', 'C3H8O', 3, 4, 4.5], ['Hexenol', 'C6H12O', 6, 6, 8.5], ['Ölsäure', 'C18H34O2', 18, 17, 25.5], ['Methan', 'CH4', 1, 2, 2], ['Ethanol', 'C2H6O', 2, 3, 3], ['Octan', 'C8H18', 8, 9, 12.5], ['Palmitinsäure', 'C16H32O2', 16, 16, 23]];
G.rcBurn = () => {
  const [n, f, cC, cH, cO] = pick(BURN), M = massOf(f), mode = rnd(0, 2), byMol = Math.random() < .4, nmol = byMol ? pick([0.2, 0.5, 2, 3]) : null, mass = byMol ? null : pick([60, 90, 180, 700, 1000].filter(x => f !== 'C18H34O2' || x >= 282));
  const nm = byMol ? nmol : mass / M;
  const [pr, k, Mp, u] = [['CO₂', cC, 44, 'g'], ['Wasser', cH, 18, 'g'], ['Sauerstoff', cO, 32, 'g']][mode];
  const ans = nm * k * Mp, story = f === 'C18H34O2' ? 'Etwa die Hälfte der Fettsäuren im Körperfett ist Ölsäure, eine einfach ungesättigte Fettsäure mit 18 C-Atomen. ' : '';
  return LV({ type: 'num', q: `${story}Wie viel ${pr} ${mode === 2 ? 'wird benötigt' : 'entsteht'} bei der vollständigen Verbrennung (oxidativen Abbau) von ${byMol ? fmt(nmol) + ' mol' : fmt(mass) + ' g'} ${n}?${MMline(['C', 'H', 'O', 'N'])}`, ans: r3(ans), tol: 0.04, unit: mode === 1 ? 'g (≈ ml)' : u, wrong: [r3(nm * Mp), r3(ans * 2), r3(ans / 2), r3(nm * k * (mode === 1 ? 2 : Mp === 32 ? 16 : 12))], sol: `${subF(f)} + ${fmt(cO)} O₂ → ${cC} CO₂ + ${cH} H₂O. ${byMol ? '' : `${fmt(mass)} g / ${M} g/mol = ${fmt(nm, 3)} mol. `}${fmt(nm, 3)} mol · ${fmt(k)} · ${Mp} g/mol ≈ ${fmt(ans, 3)} g.` }, { lvl: mass && mass >= 700 ? 2 : 1, alt: mass >= 700 ? 1 : undefined });
};
G.rcCyl = () => {
  const c = pick([10, 20, 25]), h = pick([10, 20]), d = pick([4, 2]), V = 3 * (d / 2) ** 2 * h, m = pick([1.2, 1.8, 2.4]), have = m * 1000 / V, p = have / c * 100;
  return LV({ type: 'num', q: `Im Praktikum sollst du eine Natriumsulfat-Lösung mit ${c} mg/ml herstellen. In ein zylinderförmiges Gefäß mit ${h} cm Füllhöhe und ${d} cm Innendurchmesser hast du schon ${fmt(m)} g Natriumsulfat gegeben. Wie viel Prozent der gewünschten Konzentration erreichst du ungefähr, wenn das Gefäß bis zur Füllhöhe gefüllt ist? <span class="muted">(π ≈ 3)</span>`, ans: r3(p), abs: 3, unit: '%', wrong: [...new Set([r3(p / 4), r3(10000 / p), r3(p * 2), r3(p * 1.5), r3(p / 2), 100])].filter(v => v !== r3(p)).slice(0, 4), sol: `V = π · r² · h ≈ 3 · ${fmt((d / 2) ** 2)} · ${h} = ${fmt(V)} cm³ = ${fmt(V)} ml. ${fmt(m * 1000)} mg / ${fmt(V)} ml = ${fmt(have, 3)} mg/ml → ${fmt(p, 3)} % von ${c} mg/ml. Falle: Durchmesser statt Radius einsetzen.` }, { lvl: 1 });
};
G.rcAtoms = () => { const [n, f, at] = pick([['Ammoniak', 'NH3', 4], ['Wasser', 'H2O', 3], ['Methan', 'CH4', 5], ['Kohlendioxid', 'CO2', 3]]), M = massOf(f), k = pick([2, 3, 5]), m = k * M, N = k * at * 6e23; return LV({ type: 'num', q: `Wie viele Atome sind in ${m} g ${n} enthalten?${MMline(['O', 'C', 'H', 'N'])}`, ans: N, tol: 0.03, wrong: [k * 6e23, N / at * 2, m * 6e23, N * 2], sol: `${m} g / ${M} g/mol = ${k} mol Moleküle · ${at} Atome · 6 · 10²³ = ${fmt(N)}. Falle: Moleküle statt Atome zählen.` }, { lvl: 2 }); };
G.rcDrug = () => {
  const V0 = pick([5, 10]), w = pick([1, 2]), M = pick([500, 250]), cT = pick([0.8, 0.4, 1]), c0 = w * 10 / M * 1000, Vend = V0 * c0 / cT, add = Vend - V0;
  return LV({ type: 'num', q: `Aus ${V0} ml einer ${w} %igen wässrigen Medikamentenlösung (angenommene Molmasse ${M} g/mol) soll durch Wasserzugabe eine ${fmt(cT)}-millimolare Lösung werden. Wie viel Wasser muss hinzugefügt werden?`, ans: r3(add), tol: 0.01, unit: 'ml', wrong: [r3(Vend), r3(add / 10), r3(Vend * 2 - V0), r3(add * 2)], sol: `${w} % = ${w * 10} g/l → / ${M} = ${fmt(c0)} mmol/l. Endvolumen = ${V0} · ${fmt(c0)} / ${fmt(cT)} = ${fmt(Vend)} ml → Wasser = ${fmt(add)} ml.` }, { lvl: 2 });
};
G.rcFromOsm = () => { const [s, M, i] = pick([['Magnesiumchlorid', 94, 3], ['Natriumchlorid', 58, 2], ['Calciumchlorid', 110, 3]]), osm = pick([0.3, 0.6, 1.5, 0.9]), V = pick([1, 0.5, 2]), g = osm / i * M * V; return LV({ type: 'num', q: `Wie viel Gramm ${s} sind in ${fmt(V)} l einer ${s}-Lösung mit einer Osmolarität von ${fmt(osm)} osmol/l gelöst?<br><span class="muted">Mg = 24, Na = 23, Ca = 40, Cl = 35 g/mol</span>`, ans: r3(g), tol: 0.02, unit: 'g', wrong: [r3(osm * M * V), r3(g * i / 2), r3(g / V), r3(osm / 2 * M * V)], sol: `${s} zerfällt in ${i} Teilchen → c = ${fmt(osm)} / ${i} = ${fmt(osm / i, 3)} mol/l · ${fmt(V)} l · ${M} g/mol = ${fmt(g, 3)} g.` }, { lvl: 2 }); };
G.rcInulin = () => { const g = pick([5, 10, 3]), V = pick([5, 4, 6]), u = pick([200, 150]), uc = pick([8, 12]), c = g * 1000 / V / 10; return LV({ type: 'num', q: `Inulin wird in der Niere frei filtriert und eignet sich deshalb zur Messung der Nierenleistung. Einem Patienten werden ${g} g Inulin in die Vene gespritzt, es verteilt sich nur im Blutvolumen von ${V} l. Später misst man im frisch gebildeten Urin (${u} ml) eine Inulinkonzentration von ${uc} mg/ml. Wie hoch ist die Inulinkonzentration im Blut?`, ans: r3(c), tol: 0.02, unit: 'mg/dl', wrong: [r3(c * 10), uc * 100, r3((g * 1000 - u * uc) / V / 10), r3(c / 2)], sol: `${g} g = ${g * 1000} mg verteilt auf ${V} l = ${fmt(g * 1000 / V)} mg/l = ${fmt(c)} mg/dl. Die Urin-Angaben sind Ablenkung.` }, { lvl: 2 }); };
G.rcFraction = () => { const m = pick([45, 20, 60, 25]), Vw = pick([180, 80, 140, 100]), x = Vw / (m + Vw) * 100; return LV({ type: 'num', q: `${m} g Fructose (180 g/mol) werden in ${Vw} ml Wasser gelöst. Wie groß ist danach der Massenanteil von Wasser?`, ans: r3(x), abs: 0.6, unit: '%', wrong: [r3(m / (m + Vw) * 100), r3(Vw / (Vw - m) * 100), r3(100 - m / Vw * 100), 90], sol: `${Vw} ml Wasser = ${Vw} g. Gesamtmasse ${m + Vw} g → ${Vw} / ${m + Vw} = ${fmt(x, 1)} %. Die molare Masse ist Ablenkung.` }, { lvl: 1 }); };
QUIZ.rechnen.push(
  { q: 'Unter dem Mikroskop zittern winzige, unbelebte Teilchen in Wasser ruckartig hin und her. Woran liegt das?', o: ['Brownsche Molekularbewegung: Wassermoleküle stoßen ungleichmäßig gegen die Teilchen', 'Osmose', 'Verdunstung des Wassers', 'Fluoreszenz'], a: 0, e: 'Die Wärmebewegung der Moleküle ist unsichtbar, aber ihre zufälligen Stöße bewegen größere Teilchen sichtbar.', alt: 1 },
  { q: 'Welche Aussage ist richtig?', o: ['Molare Masse / 6 · 10²³ = Masse eines einzelnen Moleküls in Gramm', '1 u ist 1/12 von einem Mol', '1 mol jedes Stoffes wiegt gleich viel', '1 u ist 1/6 der Masse eines C-Atoms'], a: 0, e: '1 u = 1/12 der Masse eines ¹²C-Atoms ≈ 1,66 · 10⁻²⁴ g. 1 mol enthält immer gleich viele Teilchen, wiegt aber je nach Stoff unterschiedlich.' },
  { q: 'Was bedeutet „isoton“?', o: ['Gleiche Osmolarität wie die Vergleichslösung (z. B. Blutplasma)', 'Gleiche Stoffmengenkonzentration', 'Gleicher pH-Wert', 'Gleiche Masse gelöster Stoffe'], a: 0, e: '0,9 % NaCl ≈ 0,15 mol/l · 2 Ionen ≈ 0,3 osmol/l ≈ Plasma.' }
);

// ================= Atombau, Bindung, Zustände, Reaktionen im TMSnat-Stil (Übersichts-Set) =================
const ORB = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p'], ORBC = { s: 2, p: 6, d: 10 };
const TMN = { 21: 'Scandium', 22: 'Titan', 23: 'Vanadium', 24: 'Chrom', 25: 'Mangan', 26: 'Eisen', 27: 'Cobalt', 28: 'Nickel', 29: 'Kupfer', 30: 'Zink' };
const elName = Z => (PSE.find(e => e.z === Z) || {}).nm || TMN[Z] || SYMS[Z - 1];
function econfArr(N) { let left = N; const out = []; for (const o of ORB) { if (left <= 0) break; const c = Math.min(ORBC[o[1]], left); out.push([o, c]); left -= c; } if (N === 24 || N === 29) { out.find(x => x[0] === '4s')[1] = 1; out.find(x => x[0] === '3d')[1]++; } return out; }
function econfStr(N, core) { const arr = econfArr(N); const cores = [[18, 'Ar'], [10, 'Ne'], [2, 'He']]; let skip = 0, pre = ''; const cc = core === undefined ? cores.find(([z]) => N > z) : core; if (cc) { skip = cc[0]; pre = `[${cc[1]}] `; } let cnt = 0; const parts = []; for (const [o, c] of arr) { if (cnt < skip) { cnt += c; continue; } parts.push(o + sup(c)); } return pre + parts.join(' '); }
const shells = N => { const s = [0, 0, 0, 0]; econfArr(N).forEach(([o, c]) => s[+o[0] - 1] += c); return s; };
G.econf = () => {
  const t = rnd(0, 5);
  if (t <= 1) {
    const ions = [['O', -2], ['F', -1], ['Na', 1], ['Mg', 2], ['Cl', -1], ['S', -2], ['K', 1], ['Ca', 2], ['Al', 3], ['N', -3]];
    const atoms = [6, 7, 8, 11, 12, 14, 15, 16, 17, 19, 20, 25, 26];
    let label, N;
    if (t === 0) { const [s, q] = pick(ions); N = Zof(s) - q; label = `<span class="f">${s}${sup((Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-'))}</span>`; } else { const Z = pick(atoms); N = Z; label = `${elName(Z)} (Z = ${Z})`; }
    const right = econfStr(N), wr = [N - 2, N - 1, N + 1, N + 2].filter(x => x > 2 && x <= 36).map(x => econfStr(x)).concat([econfStr(N, N > 10 ? [2, 'He'] : [10, 'Ne'])]).filter(x => x !== right);
    return LV(mc4(`Welche Elektronenkonfiguration hat ${label}?`, right, wr, `${label} hat ${N} Elektronen → ${right}. Reihenfolge der Besetzung: 1s 2s 2p 3s 3p 4s 3d 4p. Bei Ionen erst die Ladung verrechnen (Anion: mehr e⁻, Kation: weniger).`), { lvl: t === 0 ? 1 : 2 });
  }
  if (t === 2) { const Z = pick([25, 26, 29, 30, 24, 33, 35, 20, 13, 16]); return LV(mc4(`Wie viele Elektronen hat ein neutrales ${elName(Z)}-Atom?`, String(Z), [Z + 5, Z - 2, Z * 2, Z + 30, shells(Z).filter(Boolean).pop(), Z + 1].map(String), `Neutral: Elektronen = Protonen = Ordnungszahl ${Z}. (Die Massenzahl spielt keine Rolle.)`), { lvl: 2 }); }
  if (t === 3) {
    for (let k = 0; k < 40; k++) { const Z = rnd(11, 30), n = Z > 18 ? 3 : 2, cnt = shells(Z)[n - 1]; const same = []; for (let z = 1; z <= 36; z++) if (shells(z)[n - 1] === cnt) same.push(z); if (same.length !== 1) continue;
      const right = elName(Z); const wr = [Z - 2, Z - 1, Z + 1, Z + 2, Z + 8].filter(z => z > 0 && z <= 36).map(elName);
      return LV(mc4(`Welches Atom hat im neutralen Zustand insgesamt ${cnt} Elektronen in der ${n === 3 ? 'dritten' : 'zweiten'} Schale?`, right, wr, `${right}: Schalenbesetzung ${shells(Z).filter(Boolean).join(', ')} (${econfStr(Z)}). Achtung: Ab Kalium wird erst 4s, dann 3d gefüllt, die 3. Schale wächst also nachträglich von 8 bis 18.`), { lvl: 2 }); }
  }
  const n = rnd(1, 4), sh = 'KLMN'[n - 1];
  if (Math.random() < .5) return LV(mc4(`Wie viele Atomorbitale gibt es in der ${sh}-Schale (n = ${n}) insgesamt?`, String(n * n), [...new Set([2 * n * n, 2 * n, n, n * n + 1, 8, n + 1, 3, 6].filter(x => x !== n * n))].slice(0, 4).map(String), `Zahl der Orbitale = n² = ${n * n} (${['1s', '2s + 3 × 2p', '3s + 3 × 3p + 5 × 3d', '4s + 3 × 4p + 5 × 4d + 7 × 4f'][n - 1]}). Jedes Orbital fasst 2 Elektronen.`), { lvl: 1 });
  return LV(mc4(`Wie viele Elektronen passen maximal in die ${['erste', 'zweite', 'dritte', 'vierte'][n - 1]} Schale?`, String(2 * n * n), [n * n, 8, 2 * n, 2 * n * n + 2, 18, 32].map(String), `Maximal 2n² = ${2 * n * n} Elektronen. Dass die äußerste Schale oft „nur 8“ hat (Oktett), ist kein Widerspruch.`), { lvl: 2 });
};
G.valence = () => { const e = pick(PSE.filter(x => x.z > 2 && x.g <= 8 && x.z < 55)); const v = e.g === 8 ? 8 : e.g; return LV(mc4(`Wie viele Außenelektronen hat ${e.nm} (Z = ${e.z})?`, String(v), [e.p, e.z, 8 - v || 2, v + 1, v - 1, e.z - v].filter(x => x > 0).map(String), `${e.nm} steht in der ${e.g}. Hauptgruppe → ${v} Valenzelektronen. Die Periode (${e.p}) gibt die Zahl der Schalen an.`), { lvl: 1 }); };
G.decayChain = () => {
  const t = rnd(0, 3);
  if (t === 0) { const [s, A] = pick([['C', 11], ['N', 13], ['O', 15], ['F', 18], ['Na', 22], ['K', 40]]), Z = Zof(s); const r = nuc(A, SYMS[Z - 2]); return LV(mc4(`Zu welchem Kern wird ${nuc(A, s)} (Z = ${Z}) nach einem β⁺-Zerfall?`, r, [nuc(A, SYMS[Z]), nuc(A - 4, SYMS[Z - 3]), nuc(A - 1, s), nuc(A, s), nuc(A + 1, SYMS[Z - 2])], 'β⁺: Ein Proton wird zum Neutron, ein Positron geht weg → Z − 1, A bleibt gleich.'), { lvl: 2 }); }
  if (t === 1) return LV(mc4('Was entsteht beim β⁻-Zerfall von Tritium (³H)?', `${nuc(3, 'He')} + Elektron (+ Antineutrino)`, [`${nuc(2, 'H')} + Neutron`, `${nuc(4, 'He')} + Elektron`, `${nuc(3, 'Li')} + Positron`, `${nuc(1, 'H')} + 2 Neutronen`], 'Im Kern wird ein Neutron zum Proton: Z 1 → 2 (Helium), A bleibt 3.'), { lvl: 2, alt: 1 });
  const start = pick([['Pu', 242], ['U', 238], ['Th', 232], ['Ra', 226], ['Rn', 222], ['Pu', 239], ['U', 235]]), Z0 = Zof(start[0]);
  const steps = shuffle(pick([['α', 'α'], ['α', 'β⁻'], ['β⁻', 'α'], ['α', 'α', 'β⁻'], ['α', 'β⁻', 'β⁻']]).slice());
  let Z = Z0, A = start[1]; steps.forEach(s => { if (s === 'α') { Z -= 2; A -= 4; } else Z += 1; });
  const right = nuc(A, SYMS[Z - 1]); const wr = [[Z - 2, A - 4], [Z + 1, A], [Z - 1, A], [Z + 2, A + 4], [Z, A - 4], [Z - 2, A], [Z + 2, A]].map(([z, a]) => nuc(a, SYMS[z - 1]));
  return LV(mc4(`${nuc(start[1], start[0])} (Ordnungszahl ${Z0}) zerfällt nacheinander durch ${steps.map(s => s + '-Zerfall').join(', dann ')}. Welcher Kern entsteht am Ende?`, right, wr, `${steps.map(s => s === 'α' ? 'α: Z − 2, A − 4' : 'β⁻: Z + 1, A gleich').join(' → ')}. Insgesamt Z = ${Z}, A = ${A} → ${SYMS[Z - 1]}-${A}.`), { lvl: 2, alt: steps.length > 1 ? 1 : 0 });
};
G.halfBack = () => {
  if (Math.random() < .45) { const k = rnd(1, 4), fr = 2 ** k, age = 5730 * k; return LV({ type: 'num', q: `Mit der Radiokarbonmethode wird das Alter von Fossilien bestimmt (Halbwertszeit von ¹⁴C: 5730 Jahre). Wie alt ist ein Fossil ungefähr, wenn sein ¹⁴C-Anteil nur noch ${k === 1 ? 'die Hälfte' : '1/' + fr} des ursprünglichen beträgt?`, ans: age, unit: 'Jahre', wrong: [...new Set([5730 * fr, 5730 * (k + 1), 5730 * fr / 2, 5730 * k / 2, 5730 * (k + 2)].filter(x => x !== age))].slice(0, 4), sol: `1/${fr} = (½)${sup(k)} → ${k} Halbwertszeiten · 5730 = ${fmt(age)} Jahre.` }, { lvl: 1, alt: 1 }); }
  const k = rnd(2, 5), T = pick([2, 4, 5, 8, 10]), t = k * T, N0 = pick([3, 5, 6, 1.5]) * 2 ** k, N = N0 / 2 ** k;
  return LV({ type: 'num', q: `Von ${fmt(N0)} mol einer radioaktiven Substanz sind nach ${t} Tagen nur noch ${fmt(N)} mol übrig. Wie groß ist die Halbwertszeit?`, ans: T, unit: 'Tage', wrong: [t / 2, t / (2 ** k), t, T * 2, t / (N0 / N) * 2].filter(x => x !== T), sol: `${fmt(N0)} → ${fmt(N)} ist 1/${2 ** k} = (½)${sup(k)}, also ${k} Halbwertszeiten in ${t} Tagen → T½ = ${t} / ${k} = ${T} Tage.` }, { lvl: 1 });
};
const ENV = { H: 2.1, C: 2.5, N: 3.0, O: 3.5, F: 4.0, Cl: 3.0, Br: 2.8, I: 2.5, S: 2.5, P: 2.1, Na: 0.9, K: 0.8, Li: 1.0 };
const MOLP = [['HF', 'H', 'F'], ['H₂O', 'O', 'H'], ['NH₃', 'N', 'H'], ['CH₄', 'C', 'H'], ['HCl', 'H', 'Cl'], ['HBr', 'H', 'Br'], ['HI', 'H', 'I'], ['H₂S', 'H', 'S'], ['PH₃', 'P', 'H'], ['CO₂', 'C', 'O'], ['CCl₄', 'C', 'Cl'], ['Cl₂', 'Cl', 'Cl'], ['OF₂', 'O', 'F'], ['CS₂', 'C', 'S']];
G.polarity = () => {
  const d = m => Math.round(Math.abs(ENV[m[1]] - ENV[m[2]]) * 10) / 10;
  const bond = Math.random() < .4;
  for (let k = 0; k < 50; k++) {
    const set = shuffle(MOLP).slice(0, 5), ds = set.map(d), mx = Math.max(...ds), mn = Math.min(...ds), hi = Math.random() < .7;
    const target = hi ? mx : mn; if (ds.filter(x => x === target).length !== 1) continue;
    const lab = m => bond ? `${m[1]}–${m[2]}` : m[0];
    const r = set[ds.indexOf(target)];
    return LV(mc4(bond ? `Welche Bindung hat das ${hi ? 'größte' : 'kleinste'} Dipolmoment?` : `Welches Molekül hat die ${hi ? 'stärkste' : 'schwächste'} Bindungspolarität?`, lab(r), set.filter(m => m !== r).map(lab), set.map(m => `${lab(m)}: ΔEN = ${fmt(d(m))}`).join(', ') + `. Bindungspolarität = EN-Differenz der Bindungspartner (H 2,1 · C 2,5 · S 2,5 · I 2,5 · Br 2,8 · N 3,0 · Cl 3,0 · O 3,5 · F 4,0).${!bond ? ' Gefragt ist die Bindung, nicht ob das ganze Molekül polar ist.' : ''}`), { lvl: 1 });
  }
};
G.unpolar = () => {
  const up = ['CO₂', 'CH₄', 'CCl₄', 'N₂', 'Cl₂', 'Hexan (C₆H₁₄)', 'BF₃', 'O₂'], po = ['H₂O', 'NH₃', 'HCl', 'Chlormethan (CH₃Cl)', 'Dichlormethan (CH₂Cl₂)', 'SO₂', 'H₂S', 'Ethanol', 'Aceton', 'HF'];
  const q = Math.random() < .6; const right = pick(q ? up : po);
  return LV(mc4(`Welcher Stoff ist ${q ? 'unpolar' : 'polar (Dipolmolekül)'}?`, right, shuffle(q ? po : up).slice(0, 4), q ? `${right} ist unpolar: entweder gleiche Atome/kaum EN-Unterschied oder symmetrischer Bau, bei dem sich die Teildipole aufheben (CO₂ linear, CCl₄/CH₄ tetraedrisch, BF₃ trigonal-planar).` : `${right} ist polar: polare Bindungen und unsymmetrischer (gewinkelter/pyramidaler) Bau, die Ladungsschwerpunkte fallen nicht zusammen.`), { lvl: 2 });
};
G.ionicOnly = () => {
  const ion = ['NaCl', 'KBr', 'MgO', 'CaF₂', 'LiF', 'MgCl₂', 'Na₂O', 'CaCl₂'], mixed = ['K₂HPO₄', 'Na₂SO₄', 'NH₄Cl', 'CaCO₃', 'NaOH', 'KNO₃', 'HCl', 'CO₂', 'CH₃COONa', 'Glucose'];
  const r = pick(ion);
  return LV(mc4('Welche Verbindung besteht nur aus Ionenbindungen?', r, shuffle(mixed).slice(0, 4), `${r} besteht nur aus einatomigen Ionen (Metall + Nichtmetall). Salze mit mehratomigen Ionen wie HPO₄²⁻, SO₄²⁻, NH₄⁺, CO₃²⁻, OH⁻ oder NO₃⁻ haben im Ion zusätzlich kovalente Bindungen; HCl und CO₂ sind rein kovalent.`), { lvl: 1 });
};
const PHASE = [['Schmelzen', 'fest', 'flüssig', 1], ['Erstarren', 'flüssig', 'fest', 0], ['Verdampfen', 'flüssig', 'gasförmig', 1], ['Kondensieren', 'gasförmig', 'flüssig', 0], ['Sublimieren', 'fest', 'gasförmig', 1], ['Resublimieren', 'gasförmig', 'fest', 0]];
G.phase = () => {
  const t = rnd(0, 2);
  if (t === 0) { const p = pick(PHASE); return LV(mc4(`Wie heißt der direkte Übergang von ${p[1]} zu ${p[2]}?`, p[0], PHASE.map(x => x[0]), `${p[1]} → ${p[2]} = ${p[0]}. Dabei wird Energie ${p[3] ? 'aufgenommen' : 'frei'}.`), { lvl: 1 }); }
  const free = t === 1, right = pick(PHASE.filter(x => x[3] === (free ? 0 : 1)));
  return LV(mc4(`Bei welchem Phasenübergang wird Energie ${free ? 'frei' : 'aufgenommen'}?`, `${right[0]} (${right[1]} → ${right[2]})`, PHASE.filter(x => x[3] === (free ? 1 : 0)).map(x => `${x[0]} (${x[1]} → ${x[2]})`), `Energie wird frei, wenn Teilchen enger zusammenrücken (gasförmig → flüssig → fest): Kondensieren, Erstarren, Resublimieren. Aufgenommen wird sie in die Gegenrichtung.`), { lvl: 1 });
};
const CHAT = [
  { f: 'CO + 3 H₂ ⇌ CH₄ + H₂O (alle gasförmig)', ed: ['Kohlenstoffmonoxid', 'Wasserstoff'], pr: ['Methan', 'Wasser'], exo: 1, gl: 4, gr: 2, ziel: 'die Methanausbeute' },
  { f: 'N₂ + 3 H₂ ⇌ 2 NH₃', ed: ['Stickstoff', 'Wasserstoff'], pr: ['Ammoniak'], exo: 1, gl: 4, gr: 2, ziel: 'die Ammoniakausbeute' },
  { f: '2 SO₂ + O₂ ⇌ 2 SO₃', ed: ['Schwefeldioxid', 'Sauerstoff'], pr: ['Schwefeltrioxid'], exo: 1, gl: 3, gr: 2, ziel: 'die SO₃-Ausbeute' },
  { f: 'CH₄ + H₂O ⇌ CO + 3 H₂ (alle gasförmig)', ed: ['Methan', 'Wasserdampf'], pr: ['Wasserstoff', 'Kohlenstoffmonoxid'], exo: 0, gl: 2, gr: 4, ziel: 'die Wasserstoffausbeute' },
  { f: 'H₂ + I₂ ⇌ 2 HI (alle gasförmig)', ed: ['Wasserstoff', 'Iod'], pr: ['Iodwasserstoff'], exo: 1, gl: 2, gr: 2, ziel: 'die HI-Ausbeute' }
];
G.chatelierMulti = () => {
  const r = pick(CHAT), help = [], no = [];
  (r.exo ? help : no).push('Senkung der Temperatur'); (r.exo ? no : help).push('Erhöhung der Temperatur');
  if (r.gl !== r.gr) { (r.gr < r.gl ? help : no).push('Erhöhung des Drucks'); (r.gr < r.gl ? no : help).push('Senkung des Drucks'); } else no.push('Erhöhung des Drucks');
  r.pr.forEach(p => help.push(`Ständiges Entfernen von ${p}`)); r.ed.forEach(e => help.push(`Erhöhung der Konzentration von ${e}`));
  no.push('Zugabe eines Katalysators');
  const neg = Math.random() < .6, right = pick(neg ? no : help);
  return LV(mc4(`Aus ${r.ed.join(' und ')} entsteht ${r.pr.join(' und ')}: <span class="f">${r.f}</span>. Die Hinreaktion ist ${r.exo ? 'exotherm' : 'endotherm'}. Was hilft ${neg ? '<b>nicht</b>' : ''}, ${r.ziel} zu erhöhen, also das Gleichgewicht nach rechts zu verschieben?`, right, neg ? help : no, `Le Chatelier: ${r.exo ? 'Exotherm → Kälte' : 'Endotherm → Wärme'} begünstigt die Hinreaktion. ${r.gl === r.gr ? 'Links und rechts gleich viele Gasteilchen → Druck ändert nichts.' : `Links ${r.gl}, rechts ${r.gr} Gasteilchen → ${r.gr < r.gl ? 'hoher' : 'niedriger'} Druck begünstigt rechts.`} Edukt zugeben oder Produkt entfernen schiebt nach rechts. Ein Katalysator beschleunigt nur die Einstellung, die Lage bleibt.`), { lvl: 1 });
};
const FUEL = [['C₄H₁₀O', 4, 10, 1, 'Butanol'], ['C₃H₈O', 3, 8, 1, 'Propanol'], ['C₂H₆O', 2, 6, 1, 'Ethanol'], ['C₃H₈', 3, 8, 0, 'Propan'], ['C₄H₁₀', 4, 10, 0, 'Butan'], ['C₅H₁₂', 5, 12, 0, 'Pentan'], ['C₆H₁₂O₆', 6, 12, 6, 'Glucose'], ['C₂H₂', 2, 2, 0, 'Ethin']];
G.balanceABC = () => {
  const [f, c, h, o] = pick(FUEL); let a = 2, b = 2 * c + h / 2 - o, C = 2 * c, D = h; const g = [a, b, C, D].reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; }); a /= g; b /= g; C /= g; D /= g;
  const k = pick([1, 2, 3]); const A = a * k, B = b * k, CC = C * k, DD = D * k;
  const s = (x, y, z) => `a = ${x}, c = ${y}, d = ${z}`;
  return LV(mc4(`Welche Koeffizienten müssen für a, c und d eingesetzt werden, damit die Gleichung stimmt?<br><span class="f">a ${f} + ${B} O₂ → c CO₂ + d H₂O</span>`, s(A, CC, DD), [s(A, CC, DD * 2), s(A, CC * 2, DD), s(A * 2, CC * 2, DD * 2), s(A, DD, CC), s(A + 1, CC + c, DD + h / 2)], `Pro ${f}: ${c} CO₂ und ${h / 2} H₂O, Sauerstoffbedarf ${fmt(b / a)} O₂ pro Molekül. ${B} O₂ ÷ ${fmt(b / a)} = ${A} → a = ${A}, c = ${A} · ${c} = ${CC}, d = ${A} · ${h / 2} = ${DD}. Probe O: ${2 * B} = ${2 * CC} + ${DD}${o ? ' − ' + A * o + ' (O im Brennstoff)' : ''}.`), { lvl: 1 });
};
QUIZ.atombau.push(
  { q: 'Warum ähneln sich die chemischen Eigenschaften der Elemente einer Hauptgruppe?', o: ['Sie haben gleich viele Valenzelektronen', 'Sie haben die gleiche Atommasse', 'Sie haben gleich viele Schalen', 'Sie haben gleich viele Neutronen'], a: 0, e: 'Chemie spielt sich in der Außenschale ab. Gleiche Hauptgruppe = gleich viele Außenelektronen = ähnliches Reaktionsverhalten.' },
  { q: 'Wonach sind die Elemente im Periodensystem geordnet?', o: ['Nach steigender Ordnungszahl (Protonenzahl)', 'Nach steigender Atommasse', 'Nach steigender Elektronegativität', 'Nach Häufigkeit in der Erdkruste'], a: 0, e: 'Die Ordnungszahl (Zahl der Protonen) bestimmt den Platz. Die Masse steigt meist mit, aber nicht immer (Ar 40 vor K 39).' },
  { q: 'Was gibt bei Hauptgruppenelementen die Zahl der Außenelektronen an?', o: ['Die Hauptgruppennummer', 'Die Periodennummer', 'Die Ordnungszahl', 'Die Massenzahl'], a: 0, e: 'Hauptgruppe = Valenzelektronen, Periode = Zahl der Schalen.' },
  { q: 'Was passiert, wenn man aus dem Kern eines Kohlenstoffatoms ein Proton entfernt?', o: ['Es entsteht ein Atom eines anderen Elements (Bor)', 'Es entsteht ein anderes Kohlenstoff-Isotop', 'Es entsteht ein C⁻-Ion', 'Es entsteht Stickstoff'], a: 0, e: 'Die Protonenzahl legt das Element fest: 6 → 5 Protonen = Bor. (Neutronen ändern nur das Isotop, Elektronen nur die Ladung.)' },
  { q: 'Fluoreszenz: Ein Stoff nimmt Lichtenergie auf und …', o: ['gibt sie kurz darauf als Licht mit größerer Wellenlänge (energieärmer) wieder ab', 'gibt sie als Licht mit kleinerer Wellenlänge (energiereicher) ab', 'speichert sie dauerhaft im Kern', 'gibt sie als radioaktive Strahlung ab'], a: 0, e: 'Elektronen werden angeregt und fallen über Zwischenstufen zurück. Ein Teil der Energie geht als Wärme verloren, das ausgesandte Licht ist energieärmer (längerwellig, z. B. UV → sichtbar). Spätes Nachleuchten heißt Phosphoreszenz.', alt: 1, lvl: 3 },
  { q: 'Was bestimmt die Form eines Atomorbitals (kugelförmig, hantelförmig …)?', o: ['Die Nebenquantenzahl l', 'Die Hauptquantenzahl n', 'Die Spinquantenzahl s', 'Die Zahl der Neutronen'], a: 0, e: 'n = Schale/Größe und Energie, l = Form (s, p, d, f), m = Ausrichtung im Raum, s = Spin.', alt: 1, lvl: 3 },
  { q: 'Wie viele Neutronen hat Tritium (³H)?', o: ['2', '1', '3', '0'], a: 0, e: 'Wasserstoff hat 1 Proton, Massenzahl 3 → 2 Neutronen. Deuterium (²H) hat 1 Neutron.' }
);
QUIZ.bindung.push(
  { q: 'Van-der-Waals-Kräfte gehören am ehesten zu den …', o: ['zwischenmolekularen Kräften', 'Ionenbindungen', 'Elektronenpaarbindungen', 'Metallbindungen'], a: 0, e: 'Sie wirken zwischen Molekülen (kurzzeitige Dipole) und sind die schwächste Wechselwirkung.' },
  { q: 'Welche Ladung tragen in Wasser gelöste Erdalkalimetall-Ionen?', o: ['2+', '1+', '2−', '3+'], a: 0, e: '2. Hauptgruppe → 2 Valenzelektronen werden abgegeben → Mg²⁺, Ca²⁺, Ba²⁺.' },
  { q: 'Was trifft auf die Elemente der 2. Hauptgruppe am ehesten zu?', o: ['Sie geben leicht 2 Elektronen ab und bilden zweifach positive Ionen', 'Sie nehmen 2 Elektronen auf', 'Sie sind reaktionsträge Gase', 'Sie bilden bevorzugt kovalente Bindungen untereinander'], a: 0, e: 'Erdalkalimetalle: unedle Metalle, geben 2 e⁻ ab (Oktett), bilden mit Nichtmetallen Salze.' },
  { q: 'In K₂HPO₄ liegen vor …', o: ['Ionenbindungen (K⁺ ↔ HPO₄²⁻) und polare kovalente Bindungen im Phosphat-Ion', 'nur Ionenbindungen', 'nur kovalente Bindungen', 'Metallbindungen und Ionenbindungen'], a: 0, e: 'Zwischen Kalium-Kationen und dem Hydrogenphosphat-Anion herrscht Ionenbindung. Innerhalb von HPO₄²⁻ sind P–O und O–H kovalent (polar).', alt: 1 },
  { q: 'Zwischen welchen Elementen bilden sich am ehesten Ionenbindungen?', o: ['1./2. Hauptgruppe mit 6./7. Hauptgruppe', '4. mit 4. Hauptgruppe', 'Zwischen zwei Halogenen', 'Zwischen Edelgasen'], a: 0, e: 'Großer EN-Unterschied (> 1,7): Metalle links geben Elektronen ab, Nichtmetalle rechts nehmen sie auf.' },
  { q: 'Wie viele Natrium-Ionen berühren im NaCl-Kristallgitter ein Chlorid-Ion direkt?', o: ['6', '4', '8', '12', '2'], a: 0, e: 'Kochsalzgitter: Jedes Ion ist oktaedrisch von 6 Gegenionen umgeben (Koordinationszahl 6).', alt: 1, lvl: 2 },
  { q: 'Welche Wechselwirkung ist am stärksten?', o: ['Ionenbindung', 'Wasserstoffbrücke', 'Dipol-Dipol-Wechselwirkung', 'Van-der-Waals-Kraft'], a: 0, e: 'Ionenbindung ≫ H-Brücke > Dipol-Dipol > Van-der-Waals.', lvl: 2 }
);
QUIZ.zustand = [
  { q: 'Du füllst flüssigen Stickstoff (Siedepunkt −196 °C) aus einem Druckbehälter in ein offenes Gefäß. Er zischt und brodelt. Was passiert?', o: ['Er siedet, weil die Umgebung viel wärmer ist als sein Siedepunkt', 'Er reagiert mit dem Sauerstoff der Luft', 'Er sublimiert', 'Er erstarrt'], a: 0, e: 'Raumtemperatur liegt ~220 K über dem Siedepunkt: Der Stickstoff nimmt Wärme auf und verdampft heftig.' },
  { q: 'Was geschieht, während Eis bei 0 °C zu Wasser schmilzt?', o: ['Es wird Energie aufgenommen, die Temperatur bleibt gleich', 'Es wird Energie frei', 'Die Temperatur steigt gleichmäßig an', 'Die Wassermoleküle zerfallen in H und O'], a: 0, e: 'Die Schmelzwärme löst die Gitterordnung, die Temperatur steigt erst, wenn alles geschmolzen ist.' },
  { q: 'Was trifft auf den Übergang gasförmig → fest zu?', o: ['Er heißt Resublimation, dabei wird Energie frei', 'Er heißt Sublimation, dabei wird Energie aufgenommen', 'Er heißt Kondensation', 'Er ist nur bei Wasser möglich'], a: 0, e: 'Sublimation = fest → gasförmig (z. B. Trockeneis). Die Gegenrichtung (Resublimation, z. B. Raureif) setzt Energie frei.' },
  { q: 'Wo liegt der Siedepunkt von Wasser (H₂O) bei einem Luftdruck von etwa 100 000 Pa?', o: ['bei etwa 100 °C', 'bei etwa 0 °C', 'bei etwa 373 °C', 'bei etwa 80 °C'], a: 0, e: '100 000 Pa = 1 bar ≈ Normaldruck → ca. 100 °C (373 K, nicht 373 °C!). Bei niedrigerem Druck (Gebirge) siedet Wasser früher.', alt: 1 },
  { q: 'Was ist ein Beispiel für eine Suspension?', o: ['Schlammwasser (feste Erde in Wasser)', 'Milch', 'Salzwasser', 'Nebel', 'Luft'], a: 0, e: 'Suspension = fest in flüssig. Milch = Emulsion (flüssig in flüssig), Salzwasser = echte Lösung, Nebel = Aerosol (flüssig in Gas), Luft = Gasgemisch.', alt: 1 },
  { q: 'Wobei wird Energie frei?', o: ['Wenn Wasserdampf kondensiert', 'Wenn Eis schmilzt', 'Wenn Wasser verdampft', 'Wenn Trockeneis sublimiert'], a: 0, e: 'Kondensieren, Erstarren, Resublimieren geben Energie ab (Teilchen rücken zusammen).' },
  { q: 'Was ist Sublimation?', o: ['Direkter Übergang von fest zu gasförmig', 'Übergang von flüssig zu gasförmig', 'Übergang von gasförmig zu fest', 'Übergang von fest zu flüssig'], a: 0, e: 'Beispiel: Trockeneis (festes CO₂) bei Normaldruck, Iod beim Erwärmen.' }
];
QUIZ.reaktion.push(
  { q: 'Eine Stoffwechselreaktion hat unter Standardbedingungen ΔG°′ = +24 kJ/mol, läuft in der Zelle aber trotzdem ab. Was ist am ehesten der Grund?', o: ['Die Produkte werden laufend weiterverbraucht, so bleibt ihre Konzentration klein und das tatsächliche ΔG wird negativ', 'Bei der Reaktion werden 24 kJ/mol frei', 'Das Enzym macht ΔG°′ negativ', 'Bei 37 °C wird jede Reaktion exergon', 'Die Reaktion ist exotherm'], a: 0, e: 'Entscheidend ist ΔG = ΔG°′ + R·T·ln([Produkte]/[Edukte]). Ist das Verhältnis klein (Produkte werden abgezogen), wird ΔG < 0. Enzyme ändern ΔG nicht.', alt: 1, lvl: 3 }
);

// ---- Auswendig-Wissen Organik & Biomoleküle (Textbook-Struktur) ----
const FG = [['Alkohol', '–OH', '-ol', 'CH₃–CH₂–OH'], ['Aldehyd', '–CHO (endständig)', '-al', 'CH₃–CHO'], ['Keton', 'C–CO–C', '-on', 'CH₃–CO–CH₃'], ['Carbonsäure', '–COOH', '-säure', 'CH₃–COOH'], ['Ester', 'R–COO–R′', '-ester', 'CH₃–COO–CH₂–CH₃'], ['Ether', 'R–O–R′', '-ether', 'CH₃–O–CH₃'], ['Amin', '–NH₂', '-amin', 'CH₃–NH₂'], ['Amid', 'R–CO–NH₂', '-amid', 'CH₃–CO–NH₂'], ['Thiol', '–SH', '-thiol', 'CH₃–CH₂–SH'], ['Halogenalkan', '–Cl, –Br …', 'Chlor- …', 'CH₃–Cl']];
const TRIV = [['Methanal', 'Formaldehyd'], ['Ethanal', 'Acetaldehyd'], ['Methansäure', 'Ameisensäure'], ['Ethansäure', 'Essigsäure'], ['Propansäure', 'Propionsäure'], ['Butansäure', 'Buttersäure'], ['Propanon', 'Aceton'], ['Propan-1,2,3-triol', 'Glycerin'], ['Methylbenzol', 'Toluol'], ['Hydroxybenzol', 'Phenol'], ['Aminobenzol', 'Anilin']];
const SUG = [['Saccharose', 'Glucose + Fructose', 'α,β-1,2-glykosidisch'], ['Lactose', 'Glucose + Galactose', 'β-1,4-glykosidisch'], ['Maltose', 'Glucose + Glucose', 'α-1,4-glykosidisch'], ['Isomaltose', 'Glucose + Glucose', 'α-1,6-glykosidisch'], ['Amylose', 'viele Glucose', 'α-1,4-glykosidisch'], ['Amylopektin', 'viele Glucose', 'α-1,4 und α-1,6'], ['Glykogen', 'viele Glucose', 'α-1,4 und α-1,6'], ['Cellulose', 'viele Glucose', 'β-1,4-glykosidisch']];
G.groupMem = () => {
  const f = pick(FG), m = rnd(0, 2), others = FG.filter(x => x !== f);
  if (m === 0) return mc4(`Zu welcher Stoffklasse gehört <span class="f">${f[3]}</span>?`, f[0], others.map(x => x[0]), `${f[3]}: ${f[0]}, erkennbar an ${f[1]}, Endung ${f[2]}.`);
  if (m === 1) return mc4(`Welche funktionelle Gruppe hat ein <b>${f[0]}</b>?`, f[1], others.map(x => x[1]), `${f[0]} = ${f[1]}, Endung ${f[2]}, z. B. ${f[3]}.`);
  return mc4(`Welche Namensendung zeigt ein <b>${f[0]}</b> an?`, f[2], others.map(x => x[2]), `${f[0]} → ${f[2]}. Merke: -ol Alkohol, -al Aldehyd, -on Keton, -säure Carbonsäure, -amin Amin.`);
};
G.trivial = () => {
  const t = pick(TRIV), o = TRIV.filter(x => x !== t);
  return Math.random() < .5 ? mc4(`Wie lautet der Trivialname von <b>${t[0]}</b>?`, t[1], o.map(x => x[1]), `${t[0]} = ${t[1]}.`) : mc4(`Welcher systematische Name gehört zu <b>${t[1]}</b>?`, t[0], o.map(x => x[0]), `${t[1]} = ${t[0]}.`);
};
G.sugarMem = () => {
  const s = pick(SUG), o = SUG.filter(x => x !== s), poly = s[1] === 'viele Glucose';
  if (!poly && Math.random() < .5) return mc4(`Aus welchen Bausteinen besteht <b>${s[0]}</b>?`, s[1], ['Glucose + Fructose', 'Glucose + Galactose', 'Glucose + Glucose', 'Fructose + Galactose', 'Galactose + Galactose'], `${s[0]} = ${s[1]}, ${s[2]}.`);
  const alt = s[0] === 'Amylose';
  return mc4(`Wie sind die Bausteine in <b>${s[0]}</b> verknüpft?`, s[2], [...new Set(o.map(x => x[2]))], `${s[0]}: ${s[1]}, ${s[2]}.${s[0] === 'Cellulose' ? ' β-1,4 kann der Mensch nicht spalten.' : ''}`, alt ? { alt: 1 } : null);
};
const PLAN = [['Ethen', 1], ['Benzol', 1], ['Methanal', 1], ['Buta-1,3-dien', 1], ['Ethan', 0, 'beide C haben 4 Reste'], ['Toluol', 0, 'die CH₃-Gruppe hat 4 Reste'], ['Propen', 0, 'das CH₃-Ende hat 4 Reste'], ['Ammoniak', 0, 'N hat 3 Partner + 1 freies Paar'], ['Methan', 0, 'C hat 4 Reste'], ['Cyclohexan', 0, 'jedes C hat 4 Reste'], ['Ethanol', 0, 'die C haben 4 Reste']];
G.planar = () => {
  const yes = Math.random() < .6, r = pick(PLAN.filter(x => !!x[1] === yes)), w = shuffle(PLAN.filter(x => !!x[1] !== yes)).slice(0, 4);
  const o = shuffle([r, ...w]);
  return { type: 'mc', q: `Welches Molekül ist ${yes ? '' : '<b>nicht</b> '}planar?`, o: o.map(x => x[0]), a: o.indexOf(r), alt: 1, sol: yes ? `${r[0]}: Jedes Zentralatom hat höchstens 3 Reste (sp²) → platt. Die anderen enthalten ein Atom mit 4 Resten (${w.map(x => x[0] + ': ' + x[2]).join('; ')}).` : `${r[0]}: ${r[2]} → räumlich. Planar sind ${w.map(x => x[0]).join(', ')} (nur Atome mit höchstens 3 Resten).` };
};
const RESTE = [['das C in CH₄', 4, '4 H'], ['ein C in Ethen (H₂C=CH₂)', 3, '2 H + 1 C (Doppelbindung = 1 Rest)'], ['ein C in Ethin (HC≡CH)', 2, '1 H + 1 C'], ['das C in CO₂', 2, '2 O (zwei Doppelbindungen)'], ['das O in H₂O', 4, '2 H + 2 freie Elektronenpaare'], ['das N in NH₃', 4, '3 H + 1 freies Elektronenpaar'], ['das C in Methanal (H₂C=O)', 3, '2 H + 1 O'], ['der Carbonyl-C in Aceton', 3, '2 C + 1 O'], ['der mittlere C in Propadien (H₂C=C=CH₂)', 2, '2 C'], ['das C der CH₃-Gruppe in Toluol', 4, '3 H + 1 C'], ['ein Ring-C in Benzol', 3, '1 H + 2 C']];
G.reste = () => {
  const [w, n, why] = pick(RESTE), hy = GEO[n], m = rnd(0, 1);
  if (m === 0) return mc4(`Wie viele Reste (Bindungspartner + freie Elektronenpaare) hat ${w}?`, String(n), ['1', '2', '3', '4', '5'], `${why} = ${n} Reste → ${hy[0]}, ${hy[1]}, ${hy[2]}.`);
  const geo = { 4: n === 4 && /H₂O/.test(w) ? 'gewinkelt' : /NH₃/.test(w) ? 'trigonal-pyramidal' : 'tetraedrisch', 3: 'trigonal-planar', 2: 'linear' }[n];
  return mc4(`Welche Anordnung der Reste ergibt sich um ${w}?`, geo, ['tetraedrisch', 'trigonal-planar', 'linear', 'gewinkelt', 'trigonal-pyramidal'], `${why} = ${n} Reste${n === 4 && geo !== 'tetraedrisch' ? ', davon freie Paare unsichtbar' : ''} → ${geo}.`);
};
const AROM = [['Toluol', 'Methylbenzol', 'C₆H₅–CH₃'], ['Phenol', 'Hydroxybenzol', 'C₆H₅–OH'], ['Anilin', 'Aminobenzol', 'C₆H₅–NH₂'], ['Thiophenol', 'Benzolthiol', 'C₆H₅–SH'], ['Benzaldehyd', 'Benzol mit CHO', 'C₆H₅–CHO'], ['Chlorbenzol', 'Benzol mit Cl', 'C₆H₅–Cl']];
G.aromMem = () => { const a = pick(AROM), o = AROM.filter(x => x !== a); return mc4(`Welcher Name gehört zu <span class="f">${a[2]}</span>?`, a[0], o.map(x => x[0]), `${a[2]} = ${a[0]} (${a[1]}).${a[0] === 'Toluol' ? ' Unpolar, löst Fette (Altfrage). Wegen der CH₃ nicht planar.' : ''}`, a[0] === 'Toluol' ? { alt: 1 } : null); };
// Merkkarten: Vorderseite → Rückseite
const CARDS = {
  organik: [...FG.map(f => [`Stoffklasse mit <b>${f[1]}</b>?`, `${f[0]} · Endung ${f[2]} · z. B. ${f[3]}`]), ...TRIV.map(t => [`Trivialname von <b>${t[0]}</b>?`, t[1]]),
    ['4 Reste am Zentralatom?', 'sp³ · Tetraeder · 109,5°'], ['3 Reste am Zentralatom?', 'sp² · trigonal-planar (platt) · 120°'], ['2 Reste am Zentralatom?', 'sp · linear · 180°'], ['Wann ist ein Molekül planar?', 'Wenn jedes Zentralatom höchstens 3 Reste hat (freie Paare mitgezählt)'],
    ['Primärer Alkohol oxidiert zu …', 'Aldehyd → weiter zur Carbonsäure'], ['Sekundärer Alkohol oxidiert zu …', 'Keton (dann Schluss)'], ['Tertiärer Alkohol oxidiert zu …', 'gar nicht'],
    ['Alkane / Alkene / Alkine Summenformel?', 'CₙH₂ₙ₊₂ / CₙH₂ₙ / CₙH₂ₙ₋₂'], ['Isomere von C₄, C₅, C₆, C₇ (Alkane)?', '2, 3, 5, 9'], ['Toluol: polar oder unpolar?', 'unpolar (nur C und H), löst Fette, nicht planar'],
    ['Enantiomere?', 'Bild und Spiegelbild, drehen Licht gleich weit in entgegengesetzte Richtung'], ['Racemat?', '1:1-Gemisch von Enantiomeren, optisch inaktiv'], ['Epimere?', 'unterscheiden sich an genau einem chiralen C (Glucose/Mannose)'], ['Anomere?', 'unterscheiden sich am anomeren C nach Ringschluss (α/β-Glucose)']],
  bio: [...SUG.map(s => [`<b>${s[0]}</b>?`, `${s[1]} · ${s[2]}`]), ['Welches Enzym spaltet Stärke?', 'Amylase (Hydrolyse)'], ['Glucose vs. Fructose?', 'Aldose vs. Ketose, Strukturisomere, beide C₆H₁₂O₆'],
    ['Aromatische Aminosäuren?', 'Phenylalanin, Tyrosin, Tryptophan'], ['Saure Aminosäuren?', 'Glutaminsäure, Asparaginsäure'], ['Basische Aminosäuren?', 'Lysin, Arginin (Histidin)'], ['Schwefelhaltige Aminosäuren?', 'Cystein (–SH), Methionin'], ['Einzige achirale Aminosäure?', 'Glycin'],
    ['C : N im Proteinrückgrat?', '2 : 1'], ['Warum ist die Peptidbindung starr?', 'Resonanz → partieller Doppelbindungscharakter'], ['Was stabilisiert die Tertiärstruktur?', 'H-Brücken, Ionenbindungen, Van-der-Waals, Dipol-Dipol, Disulfidbrücken'], ['Säure/Base-Denaturierung stört vor allem …', 'Ionenbindungen'],
    ['Gesättigte Fettsäuren (Namen)?', 'Palmitinsäure (C16), Stearinsäure (C18)'], ['Linolsäure?', 'C18, 2 Doppelbindungen, ω-6'], ['Fett =', 'Glycerin + 3 Fettsäuren (Esterbindungen)'], ['Kernseife / Schmierseife?', 'mit NaOH (fest) / mit KOH (flüssig)'], ['Transfette?', 'trans-Doppelbindungen, beim Härten entstanden, ungesund']]
};
// ===== Chemie-Textbook: Säuren & Basen, Puffer, Titration, Wasserhärte, Redox, Osmose, Löslichkeit =====
const ACID_S = ['HCl', 'HBr', 'HI', 'HNO₃', 'H₂SO₄'], ACID_W = ['HF', 'H₃PO₄', 'CH₃COOH', 'HCOOH', 'H₂CO₃', 'NH₄⁺', 'H₂PO₄⁻', 'HCO₃⁻'];
const BASE_S = ['NaOH', 'KOH', 'OH⁻'], BASE_W = ['NH₃', 'CH₃COO⁻', 'HCO₃⁻', 'CO₃²⁻', 'HPO₄²⁻', 'F⁻'];
G.sbStrong = () => {
  const m = rnd(0, 3);
  if (m === 0) { const r = pick(ACID_S); return mc4('Welche Säure zählt nach der Einteilung „stark / schwach“ zu den <b>starken</b> Säuren?', r, shuffle(ACID_W).slice(0, 4), `Stark (gibt praktisch alle H⁺ ab, pH = −lg c): nur HCl, HBr, HI, HNO₃, H₂SO₄. Alles andere gilt als schwach, auch HF, H₃PO₄ und Essigsäure.`); }
  if (m === 1) { const r = pick(ACID_W); return mc4('Für welche Säure muss man den pH-Wert mit der Formel für <b>schwache</b> Säuren berechnen?', r, shuffle(ACID_S).slice(0, 4), `${r} gibt nur einen Teil seiner Protonen ab → pH = ½ · (pKs − lg c). Falle: HF steht in manchen Tabellen unter „stark“, rechnet sich aber wie eine schwache Säure.`); }
  if (m === 2) { const r = pick(BASE_S.slice(0, 2)); return mc4('Welche Base ist eine <b>starke</b> Base?', r, shuffle(BASE_W).slice(0, 4), 'Stark: NaOH und KOH (geben komplett OH⁻ ab, pOH = −lg c). NH₃, Acetat, Carbonat usw. rechnet man als schwache Basen.'); }
  const r = pick(['Cl⁻', 'NO₃⁻', 'I⁻', 'Br⁻']); return mc4('Welches Teilchen hat praktisch <b>keine</b> Basenwirkung?', r, ['CH₃COO⁻', 'NH₃', 'CO₃²⁻', 'HCO₃⁻', 'F⁻', 'HPO₄²⁻'], `${r} ist die konjugierte Base einer starken Säure. Je stärker die Säure, desto schwächer ihre konjugierte Base. Deshalb taugen solche Paare nie als Puffer.`);
};
G.kwTemp = () => {
  const m = rnd(0, 2);
  if (m === 0) { const n = pick([12, 13, 15, 16]), p = n / 2; const dir = n < 14 ? 'höher (wärmer)' : 'niedriger (kälter)'; return mc4(`Bei einer anderen Temperatur beträgt das Ionenprodukt des Wassers 10${sup(-n)} mol²/l². Welchen pH-Wert hat reines Wasser dann?`, fmt(p), [fmt(7), fmt(14 - p + (n < 14 ? 1 : -1)), fmt(n), fmt(p + 1), fmt(p - 1)].filter(x => x !== fmt(p)), `[H₃O⁺] = [OH⁻] = √10${sup(-n)} = 10${sup(-p)} mol/l → pH = pOH = ${fmt(p)}. Das Wasser ist trotzdem neutral, nur pH + pOH = ${n} statt 14. Temperatur ${dir} als 25 °C.`, { alt: 1 }); }
  if (m === 1) { const warm = Math.random() < .6; const T = warm ? pick([30, 37, 40, 50]) : pick([0, 5, 10]); const hi = ['1,5 · 10⁻¹⁴', '2,4 · 10⁻¹⁴', '3 · 10⁻¹⁴', '5,5 · 10⁻¹⁴'], lo = ['0,1 · 10⁻¹⁴', '0,3 · 10⁻¹⁴', '0,7 · 10⁻¹⁴', '1 · 10⁻¹⁵', '1 · 10⁻¹⁶'];
    const r = warm ? pick(hi) : pick(lo), w = warm ? shuffle(lo).slice(0, 4) : shuffle(hi).slice(0, 4);
    return mc4(`Welcher Wert passt am ehesten zum Ionenprodukt von reinem Wasser bei ${T} °C (in mol²/l²)?`, r, w, `Die Autoprotolyse ist endotherm. Wärmer → mehr H₃O⁺ und OH⁻ → Ionenprodukt <b>über</b> 10⁻¹⁴, kälter → darunter. Achtung bei Exponenten: 10⁻¹³ ist größer als 10⁻¹⁴.`, { alt: 1 }); }
  const p = pick(['6,5', '6,1', '6,8']); return mc4(`Reines Wasser hat bei 60 °C einen pH-Wert von ${p}. Was trifft zu?`, 'Es ist neutral, weil [H₃O⁺] = [OH⁻]', ['Es ist leicht sauer', 'Es ist leicht basisch', 'pH + pOH ergibt 14', 'Das Ionenprodukt ist kleiner als bei 25 °C'], `Neutral heißt gleich viele H₃O⁺ wie OH⁻, nicht pH 7. Bei 60 °C ist das Ionenprodukt größer, deshalb liegt der neutrale pH unter 7 und pH + pOH < 14.`, { alt: 1 });
};
G.sbTitr = () => {
  const m = rnd(0, 3);
  if (m === 0) { const [stoff, tit] = pick([['Ammoniak', 'Salzsäure'], ['Natriumacetat', 'Salzsäure'], ['Natriumhydrogencarbonat', 'Salzsäure'], ['Essigsäure', 'Natronlauge']]);
    const c = pick([0.1, 0.2, 0.05]), V = pick([10, 15, 20, 25, 30, 40]), rest = c * V, start = rest + pick([1, 2, 3, 4, 5]), used = start - rest;
    return mc4(`Für einen Versuch werden ${fmt(start)} mmol ${stoff} eingesetzt. Danach wird der Rest mit ${fmt(c)}-molarer ${tit} titriert. Der Äquivalenzpunkt ist nach ${V} ml erreicht. Wie viel ${stoff} hat im Versuch reagiert?`, `${fmt(used)} mmol`, [`${fmt(rest)} mmol`, `${fmt(start + rest)} mmol`, `${fmt(used * 10)} mmol`, `${fmt(rest / 2)} mmol`, `${fmt(start)} mmol`].filter(x => x !== `${fmt(used)} mmol`), `Titrant: n = c · V = ${fmt(c)} mol/l · ${V} ml = ${fmt(rest)} mmol. Am Äquivalenzpunkt ist genau so viel ${stoff} übrig gewesen. Verbraucht: ${fmt(start)} − ${fmt(rest)} = ${fmt(used)} mmol.`); }
  if (m === 1) { const di = Math.random() < .4, z = di ? 2 : 1, acid = di ? 'Schwefelsäure' : pick(['Salzsäure', 'Salpetersäure', 'Essigsäure']);
    const Va = pick([10, 20, 25, 50]), cb = pick([0.1, 0.2, 0.5]), Vb = pick([10, 20, 25, 40]), ca = cb * Vb / (Va * z);
    const r = fmtC(ca); return mc4(`${Va} ml ${acid} unbekannter Konzentration werden mit ${fmt(cb)}-molarer Natronlauge titriert. Der Äquivalenzpunkt liegt bei ${Vb} ml. Wie hoch war die Konzentration der ${acid}?`, r, [fmtC(ca * z * (di ? 1 : 2)), fmtC(cb * Va / Vb), fmtC(ca * 10), fmtC(ca / 10), fmtC(cb)].filter(x => x !== r), `n(NaOH) = ${fmt(cb)} · ${Vb} ml = ${fmt(cb * Vb)} mmol.${di ? ' Schwefelsäure gibt 2 H⁺ ab, braucht also die doppelte Menge Base: n(Säure) = ' + fmt(cb * Vb / 2) + ' mmol.' : ' Einprotonig: n(Säure) = n(Base).'} c = n / V = ${fmt(cb * Vb / z)} mmol / ${Va} ml = ${r}.`); }
  if (m === 2) { const pKs = pick(['4,75', '3,8', '9,25', '6,4', '7,2']); return mc4(`Eine schwache Säure (pKs = ${pKs}) wird mit Natronlauge titriert. Welcher pH-Wert herrscht am Halbäquivalenzpunkt?`, pKs, ['7', '14 − ' + pKs, '½ · ' + pKs, '0', '1'], `Am Halbäquivalenzpunkt ist die Hälfte der Säure umgesetzt: [HA] = [A⁻]. Henderson-Hasselbalch: pH = pKs + lg 1 = pKs = ${pKs}. Dort ist auch die Pufferkapazität am größten.`); }
  const ca = pick([0.05, 0.1, 0.2]), Va = pick([10, 20, 40]), cb = pick([0.1, 0.2]), di = Math.random() < .5, Vb = ca * Va * (di ? 2 : 1) / cb;
  const acid = di ? 'Schwefelsäure' : 'Salzsäure';
  return mc4(`Wie viel ml ${fmt(cb)}-molare Natronlauge braucht man, um ${Va} ml ${fmt(ca)}-molare ${acid} genau zu neutralisieren?`, `${fmt(Vb)} ml`, [`${fmt(Vb * (di ? .5 : 2))} ml`, `${fmt(Vb * 10)} ml`, `${fmt(Va)} ml`, `${fmt(Vb / 10)} ml`].filter(x => x !== `${fmt(Vb)} ml`), `n(H⁺) = ${fmt(ca)} · ${Va} ml${di ? ' · 2' : ''} = ${fmt(ca * Va * (di ? 2 : 1))} mmol. V(NaOH) = n / c = ${fmt(Vb)} ml.${di ? ' Zweiprotonige Säure → doppelte Menge Base.' : ''}`);
};
G.phLimit = () => {
  if (Math.random() < .5) { const n = pick([4, 5, 3]); return mc4(`Welchen pH-Wert hat eine Schwefelsäure-Lösung mit c = 5 · 10${sup(-(n + 1))} mol/l (am ehesten)?`, fmt(n), [fmt(n + 1), fmt(n + 0.3), fmt(n - 1), fmt(n + 2)], `In verdünnter Lösung gibt H₂SO₄ beide Protonen ab: [H₃O⁺] = 2 · 5 · 10${sup(-(n + 1))} = 10${sup(-n)} mol/l → pH ${n}.`); }
  const k = pick([8, 9, 10]); return mc4(`Salzsäure wird so stark verdünnt, dass c(HCl) = 10${sup(-k)} mol/l. Welcher pH-Wert stellt sich ungefähr ein?`, 'knapp unter 7', [fmt(k), '1', `${14 - k}`, 'genau 7,5'], `Wasser bringt durch Autoprotolyse schon 10⁻⁷ mol/l H₃O⁺ mit. Die paar H⁺ aus der Säure fallen kaum ins Gewicht. Eine Säure macht eine Lösung nie basisch, also nicht pH ${k}. Die einfache Formel gilt nur bis etwa 10⁻⁶ mol/l.`);
};
const ANIONS = [['Sulfat', 'SO₄²⁻'], ['Sulfit', 'SO₃²⁻'], ['Sulfid', 'S²⁻'], ['Hydrogensulfat', 'HSO₄⁻'], ['Nitrat', 'NO₃⁻'], ['Nitrit', 'NO₂⁻'], ['Carbonat', 'CO₃²⁻'], ['Hydrogencarbonat', 'HCO₃⁻'], ['Phosphat', 'PO₄³⁻'], ['Hydrogenphosphat', 'HPO₄²⁻'], ['Dihydrogenphosphat', 'H₂PO₄⁻'], ['Chlorid', 'Cl⁻'], ['Acetat', 'CH₃COO⁻'], ['Formiat', 'HCOO⁻'], ['Hydroxid', 'OH⁻'], ['Ammonium', 'NH₄⁺']];
G.anion = () => { const a = pick(ANIONS), o = ANIONS.filter(x => x !== a); if (Math.random() < .5) return mc4(`Welche Formel hat <b>${a[0]}</b>?`, a[1], shuffle(o).slice(0, 8).map(x => x[1]), `${a[0]} = ${a[1]}. Merke: -at = mehr O (SO₄²⁻), -it = ein O weniger (SO₃²⁻), -id = gar kein O (S²⁻). „Hydrogen-“ = ein H⁺ dran, Ladung eins weniger negativ.`); return mc4(`Wie heißt das Ion <span class="f">${a[1]}</span>?`, a[0], shuffle(o).slice(0, 8).map(x => x[0]), `${a[1]} = ${a[0]}.`); };
const HARD = [
  ['Hartes Wasser wird erhitzt. Was passiert mit der (temporären) Wasserhärte?', 'Sie sinkt, weil Calciumcarbonat ausfällt', ['Sie steigt, weil Wasser verdampft', 'Sie bleibt gleich', 'Sie steigt, weil sich mehr CO₂ löst', 'Sie sinkt, weil Ca²⁺ verdampft'], 'Beim Erwärmen entweicht CO₂ → weniger Kohlensäure → Ca²⁺ + 2 HCO₃⁻ werden zu unlöslichem CaCO₃ (Kalk). Gelöste Ionen weniger → Härte sinkt.', 1],
  ['Warum findet man auf Waschmitteln „kationische“ oder „nichtionische“ Tenside?', 'Ihr Kopf ist nicht negativ, sie bilden mit Ca²⁺ keine Kalkseife', ['Sie sind billiger als Seife', 'Sie machen das Wasser sauer', 'Sie lösen sich nur in Fett', 'Sie binden Sauerstoff'], 'Klassische Seife (Fettsäure-Anionen) bildet mit Ca²⁺/Mg²⁺ schwer lösliche Kalkseife. Tenside mit positivem oder neutralem Kopf tun das nicht.', 1],
  ['Wodurch entsteht der größte Teil der Wasserhärte?', 'CO₂-haltiges Wasser löst Kalk (CaCO₃) aus dem Boden', ['Salz aus dem Meer', 'Natrium-Ionen aus dem Gestein', 'Chlor aus der Kläranlage', 'Sauerstoff aus der Luft'], 'H₂O + CO₂ ⇌ H₂CO₃; H₂CO₃ + CaCO₃ ⇌ Ca²⁺ + 2 HCO₃⁻. Das nennt man Carbonathärte (temporäre Härte).', 0],
  ['Welches Wasser ist am weichsten?', 'Regenwasser bzw. destilliertes Wasser', ['Brunnenwasser', 'Quellwasser aus Kalkgebirge', 'Mineralwasser', 'Leitungswasser in Kalkgegenden'], 'Weich = kaum gelöste Ca²⁺/Mg²⁺-Ionen. Regen- und destilliertes Wasser enthalten fast keine Ionen.', 0],
  ['Wie entfernt man Kalk aus dem Wasserkocher?', 'Mit einer Säure, z. B. Essig', ['Mit Natronlauge', 'Mit Kochsalz', 'Mit kaltem Wasser', 'Mit Seife'], '2 HA + CaCO₃ → Ca²⁺ + 2 A⁻ + H₂O + CO₂ (schäumt). Deshalb auch kein Essigreiniger auf Marmor.', 0],
  ['Was ist „permanente“ Härte?', 'Gelöste Ca²⁺/Mg²⁺ z. B. aus Sulfat, die beim Erhitzen nicht ausfallen', ['Härte durch Kalk', 'Härte, die beim Kochen verschwindet', 'Härte durch Natrium', 'Härte durch CO₂'], 'Calciumsulfat oder -phosphat fallen beim Erwärmen nicht aus, ihre Härte bleibt.', 0],
  ['Mit welchem Verfahren kann man Wasser enthärten?', 'Ionenaustauscher oder Destillation', ['Kochsalz zugeben', 'Kräftig schütteln', 'CO₂ einleiten', 'Seife zugeben und filtern ist unmöglich'], 'Ionenaustauscher tauschen Ca²⁺/Mg²⁺ gegen Na⁺ bzw. H⁺. Destillation lässt die Ionen zurück.', 0],
  ['Was ist Kalkseife?', 'Schwer lösliches Salz aus Ca²⁺ und zwei Fettsäure-Anionen', ['Seife mit Kalk als Duftstoff', 'Ein Tensid ohne Ladung', 'Seife aus KOH', 'Gelöstes Calciumcarbonat'], 'Ca(Fettsäure-Anion)₂ fällt aus, die Seife wäscht nicht mehr und lagert sich auf Textilien ab.', 0]
];
G.hardness = () => { const h = pick(HARD); return mc4(h[0], h[1], h[2], h[3], h[4] ? { alt: 1 } : {}); };
const NOBLE = [['Magnesium', 'Mg', 'Mg²⁺', -2.37], ['Zink', 'Zn', 'Zn²⁺', -0.76], ['Eisen', 'Fe', 'Fe²⁺', -0.44], ['Blei', 'Pb', 'Pb²⁺', -0.13], ['Kupfer', 'Cu', 'Cu²⁺', 0.35], ['Silber', 'Ag', 'Ag⁺', 0.8]];
G.metalSol = () => {
  let [a, b] = shuffle(NOBLE).slice(0, 2); if (Math.random() < .55 && a[3] > b[3]) [a, b] = [b, a];
  const go = a[3] < b[3], yes = `${b[0]} scheidet sich auf dem Blech ab, ${a[0]} geht als ${a[2]} in Lösung`, no = 'Es passiert nichts';
  return mc4(`Ein ${a[0]}blech wird in eine Lösung mit ${b[2]}-Ionen getaucht. Was passiert?`, go ? yes : no, [go ? no : yes, `${a[0]} scheidet sich als Überzug ab`, 'Es bildet sich Wasserstoffgas', `${b[0]}-Ionen werden oxidiert`], `Das unedlere Metall gibt Elektronen an die Ionen des edleren ab. ${a[0]} (${fmt(a[3])} V) ist ${go ? 'unedler' : 'edler'} als ${b[0]} (${fmt(b[3])} V).${go ? ` Also: ${a[1]} + ${b[2]} → ${a[2]} + ${b[1]}. Klassiker: Zink- oder Eisenblech in Kupfersulfatlösung bekommt einen Kupferüberzug.` : ' Die Ionen sind schon oxidiert und das Blech ist edel genug, nichts reagiert.'}`, { alt: 1 });
};
G.osmoDir = () => {
  const S = [['NaCl', 2], ['Glucose', 1], ['CaCl₂', 3], ['Harnstoff', 1], ['KCl', 2]];
  let A, B, ca, cb, oa, ob; do { [A, B] = shuffle(S).slice(0, 2); ca = pick([0.05, 0.1, 0.15, 0.2, 0.3]); cb = pick([0.05, 0.1, 0.15, 0.2, 0.3]); oa = ca * A[1]; ob = cb * B[1]; } while (Math.abs(oa - ob) < 1e-9 && Math.random() < .7);
  const r = oa > ob ? 'Wasser wandert nach links' : oa < ob ? 'Wasser wandert nach rechts' : 'Kein Netto-Wasserfluss';
  return mc4(`Eine semipermeable Membran trennt links ${fmt(ca)} mol/l ${A[0]} von rechts ${fmt(cb)} mol/l ${B[0]}. Was passiert?`, r, ['Wasser wandert nach links', 'Wasser wandert nach rechts', 'Kein Netto-Wasserfluss', `${A[0]} wandert nach rechts`, `${B[0]} wandert nach links`].filter(x => x !== r), `Es zählt die Teilchenzahl (osmotisch wirksame Teilchen), nicht die Art. Links ${fmt(ca)} · ${A[1]} = ${fmt(oa)} osmol/l, rechts ${fmt(cb)} · ${B[1]} = ${fmt(ob)} osmol/l. Wasser fließt zur höheren Teilchenkonzentration, die gelösten Stoffe können die Membran nicht passieren.`);
};
G.tonic = () => {
  const [s, osm] = pick([['0,9 %ige NaCl-Lösung', 300], ['destilliertes Wasser', 0], ['3 %ige NaCl-Lösung', 1000], ['5 %ige Glucoselösung', 280], ['0,45 %ige NaCl-Lösung', 150], ['Meerwasser', 1100]]);
  const r = osm > 330 ? 'Sie schrumpfen (hypertone Lösung)' : osm < 250 ? 'Sie schwellen an und können platzen (hypotone Lösung)' : 'Sie bleiben unverändert (isotone Lösung)';
  return mc4(`Rote Blutkörperchen (innen ca. 290 mosmol/l) kommen in ${s}. Was passiert am ehesten?`, r, ['Sie schrumpfen (hypertone Lösung)', 'Sie schwellen an und können platzen (hypotone Lösung)', 'Sie bleiben unverändert (isotone Lösung)', 'Salz wandert in die Zellen, bis sie platzen'].filter(x => x !== r), `Wasser fließt dorthin, wo mehr gelöste Teilchen sind. ${s} ≈ ${osm} mosmol/l. Mehr als in der Zelle → Wasser strömt aus (Stechapfelform), weniger → Wasser strömt ein.`);
};
const KSPS = [[2, ['AgCl', 'BaSO₄', 'PbSO₄', 'CaCO₃', 'AgBr']], [3, ['CaF₂', 'PbCl₂', 'Mg(OH)₂', 'BaF₂', 'Ag₂SO₄']], [4, ['Al(OH)₃', 'Fe(OH)₃', 'Ag₃PO₄']]];
G.kspUnit = () => {
  const m = rnd(0, 2);
  if (m === 0) { const g = pick(KSPS), r = pick(g[1]), others = KSPS.filter(x => x !== g).flatMap(x => x[1]); return mc4(`Ein schwer lösliches Salz hat das Löslichkeitsprodukt ${pick(['1,7', '3,2', '8', '5'])} · 10${sup(-pick([8, 10, 11, 12, 33]))} mol${sup(g[0])}/l${sup(g[0])}. Welches Salz kann das sein?`, r, shuffle(others).slice(0, 4), `Die Einheit verrät, wie viele Ionen pro Formeleinheit entstehen: mol²/l² → 2 Ionen (AB), mol³/l³ → 3 Ionen (AB₂ oder A₂B), mol⁴/l⁴ → 4 Ionen (AB₃). ${r} zerfällt in ${g[0]} Ionen.`, { alt: 1 }); }
  if (m === 1) { const a = pick([6, 8, 10]), b = pick([1, 2, 3]).valueOf(), x = a - b; const r = `10${sup(-x)} mol/l`;
    return mc4(`Eine Lösung enthält AB (schwer löslich, K<sub>L</sub> = 10${sup(-a)} mol²/l²) und das gut lösliche Salz AC. Die A⁺-Konzentration beträgt 10${sup(-b)} mol/l, die Lösung ist an AB gesättigt. Wie hoch ist [B⁻]?`, r, [`10${sup(-a / 2)} mol/l`, `10${sup(-b)} mol/l`, `10${sup(-(a + b))} mol/l`, `10${sup(-(x + 1))} mol/l`, `10${sup(-(x - 1))} mol/l`].filter(y => y !== r), `[B⁻] = K<sub>L</sub> / [A⁺] = 10${sup(-a)} / 10${sup(-b)} = 10${sup(-x)} mol/l. Das ist weniger als ohne AC (√K<sub>L</sub> = 10${sup(-a / 2)}): Fremdionen drücken die Löslichkeit.`, { alt: 1 }); }
  const [s, K, c] = pick([['PbSO₄', '10⁻⁸', '10⁻⁴'], ['BaSO₄', '10⁻¹⁰', '10⁻⁵'], ['AgCl', '10⁻¹⁰', '10⁻⁵'], ['CaCO₃', '10⁻⁸', '10⁻⁴'], ['AgBr', '10⁻¹²', '10⁻⁶']]);
  return mc4(`${s} hat ein Löslichkeitsprodukt von ${K} mol²/l². Wie hoch ist die Kationen-Konzentration in genau gesättigter Lösung (nur ${s} gelöst)?`, `${c} mol/l`, [`${K} mol/l`, '10⁻² mol/l', '10⁻³ mol/l', '10⁻⁷ mol/l', '10⁻⁸ mol/l', '10⁻⁹ mol/l'].filter((y, i, arr) => y !== `${c} mol/l` && arr.indexOf(y) === i), `Bei AB entstehen gleich viele Kationen wie Anionen: [A⁺] = [B⁻] = √K<sub>L</sub> = ${c} mol/l.`, { alt: 1 });
};
G.rxOrder = () => {
  const m = rnd(0, 2);
  if (m === 0) { const k = pick([0.002, 0.005, 0.01, 0.02]), t = pick([30, 60, 100, 120]), c0 = pick([2, 3, 5]), d = k * t, r = `${fmt(c0 - d)} mol/l`;
    return mc4(`Eine Reaktion 0. Ordnung hat die Geschwindigkeitskonstante k = ${fmt(k)} mol/(l·s). Startkonzentration ${c0} mol/l. Wie hoch ist die Konzentration nach ${t} s?`, r, [`${fmt(c0 * Math.exp(-k * t))} mol/l`, `${fmt(d)} mol/l`, `${fmt(c0 - d / 2)} mol/l`, `${fmt(c0 / 2)} mol/l`, `${fmt(c0 + d)} mol/l`].filter(x => x !== r), `0. Ordnung: Die Geschwindigkeit hängt nicht von der Konzentration ab, pro Sekunde wird immer gleich viel umgesetzt. Umsatz = k · t = ${fmt(d)} mol/l → ${c0} − ${fmt(d)} = ${fmt(c0 - d)} mol/l.`, { alt: 1 }); }
  if (m === 1) { const h = pick([5, 10, 20]), n = pick([2, 3, 4]), r = `${fmt(100 / 2 ** n)} %`;
    return mc4(`Eine Reaktion 1. Ordnung hat eine Halbwertszeit von ${h} min. Wie viel Prozent des Edukts sind nach ${h * n} min noch übrig?`, r, [`${fmt(100 - 100 / 2 ** n)} %`, `${fmt(100 / (2 * n))} %`, `${fmt(100 - 50 * n / 2)} %`, `${fmt(100 / 2 ** (n + 1))} %`].filter(x => x !== r), `1. Ordnung: konstante Halbwertszeit. ${n} Halbwertszeiten → (½)${sup(n)} = ${r}.`); }
  const [o, r] = pick([['0.', 'v = k (unabhängig von der Konzentration)'], ['1.', 'v = k · c(A)'], ['2.', 'v = k · c(A)² bzw. k · c(A) · c(B)']]);
  return mc4(`Welches Geschwindigkeitsgesetz gehört zu einer Reaktion ${o} Ordnung?`, r, ['v = k (unabhängig von der Konzentration)', 'v = k · c(A)', 'v = k · c(A)² bzw. k · c(A) · c(B)', 'v = k · c(A)³', 'v = c(A) / k'].filter(x => x !== r), 'Die Ordnung ist die Summe der Exponenten der Konzentrationen im Geschwindigkeitsgesetz.');
};
// ===== Merkkarten aus dem Chemie-Textbook (per Texterkennung gelesen; eigene Zusammenfassung) =====
CARDS.atombau = [
  ['Wie groß ist der Kern im Vergleich zum Atom?', 'Winzig (Erdnuss im Fußballstadion), trägt aber über 99,9 % der Masse'],
  ['Was bestimmt, welches Element ein Atom ist?', 'Nur die Protonenzahl (= Ordnungszahl = Kernladungszahl)'],
  ['Isotope?', 'Gleiche Protonenzahl, andere Neutronenzahl → gleiches Element, andere Masse'],
  ['Neutronenzahl berechnen?', 'Massenzahl − Ordnungszahl'],
  ['1 u ist definiert als …', '1/12 der Masse von C-12 (≈ Masse eines Protons oder Neutrons). Auch Dalton (Da) oder amu'],
  ['Warum hat Chlor im PSE 35,45 u?', 'Durchschnitt der natürlichen Isotope (Cl-35 und Cl-37), nicht wegen Elektronen'],
  ['Kation / Anion?', 'Kation = positiv (Elektronen abgegeben), Anion = negativ (Elektronen aufgenommen)'],
  ['Schalen K, L, M: wie viele Elektronen?', 'K: 2, L: 8, M: zunächst 8 (insgesamt bis 18). Allgemein 2n²'],
  ['Valenzelektronen?', 'Elektronen der äußersten Schale, nie mehr als 8; bestimmen die Chemie. Hauptgruppennummer = Zahl der Valenzelektronen (außer He: 2)'],
  ['Fluoreszenz: welche Frequenz hat das abgegebene Licht?', 'Gleich oder kleiner als das eingestrahlte (nie energiereicher); endet sofort nach der Bestrahlung'],
  ['Periode / Gruppe im PSE?', 'Periode (Zeile) = Zahl der Schalen. Gruppe (Spalte) = gleiche Valenzelektronen, ähnliche Chemie'],
  ['Namen der Hauptgruppen 1, 2, 7, 8?', '1: Alkalimetalle (ohne H), 2: Erdalkalimetalle, 7: Halogene, 8: Edelgase'],
  ['Wasserstoff-Isotope?', 'Protium (1 p), Deuterium D (1 p + 1 n), Tritium T (1 p + 2 n, radioaktiv)'],
  ['Orbital?', 'Raum, in dem das Elektron mit ca. 90 % Wahrscheinlichkeit ist'],
  ['Form und Plätze: s, p, d?', 's: kugelförmig, 1 Orbital, 2 e⁻. p: hantelförmig, 3 Orbitale, 6 e⁻. d: 5 Orbitale, 10 e⁻'],
  ['Besetzungsreihenfolge der Orbitale?', '1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p … (4s vor 3d!)'],
  ['Erstes Element mit d-Elektronen?', 'Scandium (nach Calcium)'],
  ['s-, p-, d-, f-Block?', 's: HG 1, 2 und He. p: übrige Hauptgruppen. d: Nebengruppen. f: Lanthanoide (4f) und Actinoide (5f)'],
  ['Die 4 Quantenzahlen?', 'n: Schale. l: Orbitalform (s = 0, p = 1, d = 2). m: welches Orbital (−l … +l). s: Spin ±½'],
  ['Welche Quantenzahl bestimmt die Form eines Orbitals? (Altfrage)', 'Die Nebenquantenzahl l'],
  ['Pauli-Prinzip?', 'Zwei Elektronen eines Atoms stimmen nie in allen 4 Quantenzahlen überein → im selben Orbital entgegengesetzter Spin'],
  ['Hundsche Regel?', 'Gleichwertige Orbitale erst einzeln mit parallelem Spin besetzen, dann doppelt (wie Viererplätze in der U-Bahn)'],
  ['Kurzschreibweise Chlor?', '[Ne] 3s² 3p⁵'],
  ['α-Zerfall?', 'He-Kern (2 p + 2 n) geht weg: Masse −4, Ordnungszahl −2. Vor allem bei schweren Kernen'],
  ['β⁻-Zerfall?', 'Neutron → Proton + Elektron (+ Antineutrino): Masse gleich, Ordnungszahl +1. Bei Neutronenüberschuss'],
  ['β⁺-Zerfall?', 'Proton → Neutron + Positron (+ Neutrino): Masse gleich, Ordnungszahl −1. Selten'],
  ['γ-Strahlung?', 'Elektromagnetische Strahlung aus angeregtem Kern: Masse und Ordnungszahl bleiben'],
  ['Abschirmung α, β, γ?', 'α: Papier, oberste Hautschicht. β: Aluminiumblech, Plexiglas. γ: dickes Blei, Beton (Buchseite, Buch, Bibliothek)'],
  ['Ist α-Strahlung harmlos?', 'Nur von außen. Eingeatmet oder im Blut ist sie bei gleicher Dosis ca. 20-mal schädlicher als β oder γ'],
  ['Welche EM-Strahlung ist ionisierend?', 'UV, Röntgen und Gamma'],
  ['Massendefekt?', 'E = m · c²: Bruchstücke bei Kernspaltung sind ca. 0,1 % leichter, die fehlende Masse ist die freigesetzte Energie'],
  ['Wie lange bis noch ca. 1,5 % übrig sind?', '6 Halbwertszeiten (1/64)'],
  ['Radiokarbonmethode?', 'C-14 (HWZ ca. 5700 Jahre, β⁻-Strahler) wird nach dem Tod nicht mehr aufgenommen. ¼ übrig = 2 HWZ ≈ 11 400 Jahre'],
  ['Warum schätzt man junge Proben seit der Industrialisierung zu alt? (Altfrage)', 'Fossile Brennstoffe liefern CO₂ ohne C-14 → C-14-Anteil sinkt. Kernwaffentests würden dagegen jünger wirken lassen'],
  ['1 Becquerel?', '1 Zerfall pro Sekunde. Die Aktivität halbiert sich mit jeder Halbwertszeit (Altfrage)'],
];
CARDS.bindung = [
  ['Elektronegativität im PSE?', 'Steigt nach rechts und nach oben (von links unten nach rechts oben). Edelgase zählen nicht'],
  ['Elemente mit der höchsten EN?', 'F > O > Cl > N. Fluor hat die höchste aller Elemente'],
  ['Ionisierungsenergie?', 'Energie, um ein Außenelektron abzulösen. Gleicher Trend wie EN, aber Edelgase zählen mit'],
  ['Höchste Ionisierungsenergie? (Altfrage)', 'Helium (ganz oben rechts)'],
  ['Warum sinkt die EN nach unten?', 'Mehr Schalen → Außenelektronen weiter vom Kern → schwächer angezogen'],
  ['Oktettregel?', 'Atome streben 8 Außenelektronen an (H und He: 2), also Edelgaskonfiguration'],
  ['Ab welcher EN-Differenz Ionenbindung?', 'ab ca. 1,7. 0,4 bis 1,7: polar kovalent. unter 0,4: unpolar'],
  ['Typische Ionenbindungen?', 'Alkali- oder Erdalkalimetall + Halogen, z. B. NaCl, MgF₂'],
  ['Wie viele Bindungen gehen H, O, N, C ein?', 'H: 1, O: 2, N: 3, C: 4 (je fehlendes Elektron eine Bindung)'],
  ['Doppel- und Dreifachbindung, Beispiele?', 'O₂ hat eine Doppelbindung, N₂ eine Dreifachbindung'],
  ['Welche Elemente kommen zweiatomig vor?', 'H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂ („BrINClHOF“ oder „7. Hauptgruppe beim HNO-Arzt“)'],
  ['CO₂: polar? Dipol?', 'Die Bindungen sind polar, das lineare Molekül ist aber symmetrisch → kein Dipol'],
  ['Wasser: Dipol?', 'Ja: gewinkelt durch 2 freie Elektronenpaare am O → Ladungsschwerpunkte fallen nicht zusammen'],
  ['Eigenschaften von Salzen?', 'Ionengitter (NaCl: jedes Ion von 6 Gegenionen umgeben), spröde, hohe Schmelz- und Siedepunkte, in Wasser löslich, Schmelze und Lösung leiten'],
  ['Hydrathülle?', 'Wasserdipole umhüllen gelöste Ionen'],
  ['Koordinative Bindung?', 'Beide Bindungselektronen kommen von einem Partner (Donator, z. B. freies Elektronenpaar von NH₃) → Akzeptor'],
  ['Metallbindung?', 'Frei bewegliche Elektronen („Elektronengas“) → Metalle leiten Strom und Wärme'],
  ['Wasserstoffbrücken?', 'Besonders starke Dipol-Dipol-Kraft: H an O, N oder F zieht freies Elektronenpaar von O, N, F an. Z. B. Wasser, DNA-Basen'],
  ['Van-der-Waals-Kräfte?', 'Kurzzeitige, induzierte Dipole, auch bei unpolaren Molekülen. Sehr schwach (Gecko an der Decke)'],
  ['Warum ist Butter fest, Öl flüssig?', 'Gesättigte Fettsäuren sind gerade → große Kontaktfläche → mehr Van-der-Waals-Kräfte. Ungesättigte haben einen Knick'],
  ['Reihenfolge der Stärke?', 'Ionen- und kovalente Bindung > H-Brücken > andere Dipol-Dipol-Kräfte > Van-der-Waals'],
  ['Kann eine Verbindung ionisch und kovalent zugleich sein?', 'Ja, z. B. CaSO₄: Ionenbindung Ca²⁺/SO₄²⁻, im Sulfat kovalent'],
  ['Gleiches löst sich in Gleichem?', 'Polar in polar (hydrophil), unpolar in unpolar (lipophil). Amphiphil = beides (Seife, Emulgatoren)'],
  ['Homogen vs. heterogen?', 'Homogen: einheitlich auf Teilchenebene (Lösung, Luft, Legierung). Heterogen: Emulsion (Milch), Suspension (Blut), Gemenge (Sand)'],
];
CARDS.reaktion = [
  ['Index vs. Koeffizient?', 'Index (tief) gilt nur für das Element davor. Koeffizient (vorn) gilt für das ganze Molekül und darf beim Ausgleichen verändert werden'],
  ['Reihenfolge beim Ausgleichen?', 'Erst C, dann H, zuletzt O'],
  ['Glucose-Verbrennung?', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O'],
  ['Stöchiometrie: Anzahl oder Masse?', 'Immer ein Anzahl- (Mol-) Verhältnis, nie ein Massenverhältnis'],
  ['Exotherm / endotherm?', 'Exotherm: gibt Wärme ab (ΔH < 0, z. B. Verbrennung, Gips). Endotherm: nimmt Wärme auf (ΔH > 0, z. B. Photosynthese, Kältepack)'],
  ['Einheit der Reaktionsenthalpie?', 'J/mol (kJ/mol)'],
  ['Entropie?', 'Maß der Unordnung (S, J/(K·mol)). Große Moleküle spalten → Entropie steigt'],
  ['Gibbs-Helmholtz?', 'ΔG = ΔH − T · ΔS (T in Kelvin!). ΔG < 0: exergon, läuft freiwillig. ΔG > 0: endergon'],
  ['Exotherm und Entropie steigt?', 'Immer exergon'],
  ['Endotherm und Entropie sinkt?', 'Nie freiwillig (immer endergon)'],
  ['Endotherm, aber Entropie steigt?', 'Läuft erst ab einer bestimmten Temperatur freiwillig'],
  ['Wie kann eine Reaktion mit ΔG°′ = +20 kJ im Körper trotzdem ablaufen? (Altfrage)', 'Wenn die Produktkonzentration niedriger ist als die der Edukte (Produkt wird sofort weiterverarbeitet)'],
  ['ΔG im Gleichgewicht?', 'ΔG = 0, Hin- und Rückreaktion gleich schnell'],
  ['Wie laufen endergone Reaktionen im Körper ab?', 'Kopplung an eine stark exergone Reaktion, meist ATP-Spaltung'],
  ['Offenes, geschlossenes, isoliertes System?', 'Offen: Stoff- und Energieaustausch. Geschlossen: nur Energie. Isoliert: nichts'],
  ['Massenwirkungsgesetz?', 'K = [Produkte]^Koeff. / [Edukte]^Koeff. K > 1: Gleichgewicht auf Produktseite. Gilt bei konstanter T im geschlossenen System'],
  ['Le Chatelier: Produkt wird entfernt?', 'Hinreaktion läuft verstärkt. K bleibt gleich'],
  ['Le Chatelier: Temperatur steigt?', 'Die endotherme Richtung wird begünstigt. K ändert sich (nur durch Temperatur!)'],
  ['Le Chatelier: Druck steigt?', 'Die Seite mit weniger Gasteilchen wird begünstigt (Haber-Bosch: N₂ + 3 H₂ ⇌ 2 NH₃)'],
  ['Was macht ein Katalysator?', 'Senkt die Aktivierungsenergie, beschleunigt Hin- und Rückreaktion. ΔG, Gleichgewicht und K bleiben gleich, er wird nicht verbraucht'],
  ['Was erhöht die Reaktionsgeschwindigkeit?', 'Temperatur, Oberfläche (Pulver), Konzentration bzw. Druck, Katalysator'],
  ['RGT-Regel?', '+10 °C → etwa doppelt so schnell. +30 °C → etwa 8-mal'],
  ['Reaktion 0. Ordnung?', 'Geschwindigkeit unabhängig von der Konzentration, z. B. Alkoholabbau ca. 0,1 Promille pro Stunde'],
  ['Reaktion 1. Ordnung?', 'Hängt von einem Edukt ab, z. B. radioaktiver Zerfall'],
  ['Reaktion 2. Ordnung?', 'Zwei Teilchen müssen sich treffen (bimolekularer Stoß), häufigster Fall'],
  ['0. Ordnung rechnen: 0,2 mol/(l·s), Start 0,5 mol/l. Wann 0,2 mol/l?', 'Nach 1,5 s (Abnahme 0,3 mol/l ÷ 0,2 mol/(l·s))'],
  ['Feste, flüssige, gasförmige Teilchen?', 'Fest: schwingen am Platz. Flüssig: frei beweglich, aber zusammengehalten. Gas: keine Anziehung mehr. Dazu Plasma (Ionen + freie Elektronen)'],
  ['Sublimation / Resublimation?', 'Fest → gas (Wäsche trocknet im Frost) / gas → fest'],
  ['Dichteanomalie des Wassers? (Altfrage)', 'Höchste Dichte bei ca. 4 °C, Eis ist leichter → Seen frieren nicht vom Boden her zu'],
  ['Ei auf dem Mount Everest?', 'Wasser siedet schon bei ca. 70 °C und wird nicht heißer → das Ei braucht länger'],
  ['Warum kühlt Verdunsten?', 'Die schnellsten Teilchen verlassen die Flüssigkeit → mittlere Energie sinkt. Bei 100 % Luftfeuchte klappt Schwitzen nicht'],
  ['Schmelz- und Verdampfungswärme von Wasser?', '333 kJ/kg und 2260 kJ/kg. c(Eis) ≈ 2, c(Wasser) ≈ 4,2 kJ/(kg·K). Während des Phasenübergangs bleibt die Temperatur gleich'],
  ['Alkohol-Wasser-Gemisch erhitzen? (Altfrage)', 'Temperatur bleibt beim niedrigeren Siedepunkt (≈ 78 °C), bis der Alkohol verdampft ist, dann steigt sie bis 100 °C'],
  ['Kolligative Eigenschaften?', 'Gefrierpunkterniedrigung, Siedepunkterhöhung, Dampfdruckerniedrigung, osmotischer Druck: hängen nur von der Teilchenzahl ab (NaCl zählt doppelt)'],
  ['Tripelpunkt / kritischer Punkt?', 'Tripelpunkt: alle 3 Phasen gleichzeitig. Kritischer Punkt: flüssig und gasförmig nicht mehr unterscheidbar'],
];
// Physik-Merkkarten: eigene Zusammenfassung des Textbooks inkl. Altfragen-Details
CARDS['p-groessen'] = [
  ['Die 7 SI-Basiseinheiten?', 'm, kg, s, A, K, mol, cd (Ampere ist Basis, Coulomb ist abgeleitet: 1 C = 1 A·s)'],
  ['Newton in Basiseinheiten?', '1 N = 1 kg·m/s²'],
  ['Joule in Basiseinheiten?', '1 J = 1 N·m = 1 kg·m²/s² = 1 W·s'],
  ['Watt in Basiseinheiten?', '1 W = 1 J/s = 1 kg·m²/s³'],
  ['Pascal?', '1 Pa = 1 N/m²; 1 bar = 10⁵ Pa; Luftdruck ≈ 1 bar'],
  ['Bogenmaß: 180° = ?', 'π rad; 1 rad ≈ 57°'],
  ['Präfixe µ, n, p?', 'µ = 10⁻⁶, n = 10⁻⁹, p = 10⁻¹²'],
  ['Präfixe k, M, G, T?', 'k = 10³, M = 10⁶, G = 10⁹, T = 10¹²'],
  ['km/h ↔ m/s?', 'm/s × 3,6 = km/h (36 km/h = 10 m/s)'],
  ['1 l in m³ und cm³?', '1 l = 1 dm³ = 10⁻³ m³ = 1000 cm³ (1 ml = 1 cm³)'],
];
CARDS['p-bewegung'] = [
  ['Gleichförmig beschleunigt: s(t)?', 's = ½·a·t² (+ v₀·t)'],
  ['v ohne Zeit?', 'v² = v₀² + 2·a·s'],
  ['Freier Fall: g?', 'g ≈ 10 m/s² (TMS rechnet meist mit 10); Masse spielt keine Rolle (ohne Luft)'],
  ['Fallhöhe verdoppelt → Endgeschwindigkeit?', 'v ~ √h → ×√2 ≈ 1,41'],
  ['Waagerechter Wurf?', 'Horizontal gleichförmig, vertikal freier Fall; Flugzeit hängt nur von der Höhe ab'],
  ['Impuls?', 'p = m·v (kg·m/s), bleibt im abgeschlossenen System erhalten'],
  ['Altfrage: unelastischer Stoß?', 'Körper bewegen sich danach gemeinsam: v = (m₁v₁ + m₂v₂)/(m₁+m₂); Impuls erhalten, kinetische Energie nicht'],
  ['Elastischer Stoß?', 'Impuls UND kinetische Energie bleiben erhalten'],
];
CARDS['p-kraft'] = [
  ['Newton 1, 2, 3?', 'Trägheit; F = m·a; actio = reactio'],
  ['Gewichtskraft?', 'F = m·g (1 kg ≈ 10 N)'],
  ['Hooke (Feder)?', 'F = D·s (D = Federkonstante in N/m)'],
  ['Federn in Reihe / parallel?', 'Reihe: 1/D = 1/D₁ + 1/D₂ (weicher); parallel: D = D₁ + D₂ (härter)'],
  ['Arbeit?', 'W = F·s (nur Kraftanteil in Wegrichtung; senkrecht zur Bewegung → W = 0)'],
  ['Potentielle / kinetische Energie?', 'Epot = m·g·h; Ekin = ½·m·v² (v verdoppelt → Ekin ×4)'],
  ['Spannenergie Feder?', 'E = ½·D·s²'],
  ['Leistung?', 'P = W/t = F·v'],
  ['Wirkungsgrad?', 'η = Nutzen/Aufwand, immer < 1; mehrere Stufen → multiplizieren'],
  ['Reibung?', 'F_R = µ·F_N; Haftreibung > Gleitreibung'],
  ['Schiefe Ebene?', 'Hangabtrieb = m·g·sin α, Normalkraft = m·g·cos α'],
  ['Druck?', 'p = F/A; Hydraulik: F₁/A₁ = F₂/A₂ (Kraft gewonnen, Weg verloren)'],
  ['Schweredruck in Flüssigkeit?', 'p = ρ·g·h → pro 10 m Wasser ca. +1 bar'],
];
CARDS['p-hebel'] = [
  ['Hebelgesetz?', 'F₁·l₁ = F₂·l₂ (Drehmoment M = F·l)'],
  ['Goldene Regel der Mechanik?', 'Was an Kraft gespart wird, muss an Weg zugelegt werden; Arbeit bleibt gleich'],
  ['Altfrage: Flaschenzug?', 'Kraft = Last / Anzahl tragender Seilstücke; Seilweg × Anzahl'],
  ['Feste vs. lose Rolle?', 'Feste Rolle ändert nur die Richtung; lose Rolle halbiert die Kraft'],
];
CARDS['p-dichte'] = [
  ['Dichte?', 'ρ = m/V; Wasser 1 g/cm³ = 1000 kg/m³ = 1 kg/l'],
  ['Auftrieb (Archimedes)?', 'F_A = ρ_Flüssigkeit · g · V_verdrängt'],
  ['Wann schwimmt ein Körper?', 'Wenn seine mittlere Dichte kleiner ist als die der Flüssigkeit'],
  ['Eintauchanteil beim Schwimmen?', 'V_unter/V = ρ_Körper/ρ_Flüssigkeit (Eis in Wasser ≈ 90 % unter Wasser)'],
  ['Schmilzt schwimmendes Eis, steigt der Wasserspiegel?', 'Nein, er bleibt gleich'],
];
CARDS['p-kreis'] = [
  ['Zentripetalkraft?', 'F = m·v²/r = m·ω²·r'],
  ['Bahn- und Winkelgeschwindigkeit?', 'v = ω·r; ω = 2π·f = 2π/T'],
  ['v verdoppelt → Zentripetalkraft?', '×4'],
  ['Zahnräder?', 'Gleiche Bahngeschwindigkeit am Rand: Drehzahl umgekehrt proportional zum Radius/Zähnezahl'],
];
CARDS['p-vektor'] = [
  ['Zwei senkrechte Kräfte addieren?', 'Pythagoras: F = √(F₁² + F₂²) (3 N + 4 N senkrecht = 5 N)'],
  ['Gleiche / entgegengesetzte Richtung?', 'Addieren / subtrahieren'],
  ['Zerlegung unter Winkel α?', 'Fx = F·cos α, Fy = F·sin α'],
];
CARDS['p-wellen'] = [
  ['Frequenz und Periode?', 'f = 1/T (Einheit Hz = 1/s)'],
  ['Amplitude?', 'Maximale Auslenkung aus der Ruhelage, NICHT der Abstand Berg–Tal (der ist 2× Amplitude)'],
  ['Wellengleichung?', 'c = λ·f'],
  ['Federpendel: T?', 'T = 2π·√(m/D) (Masse ×4 → T ×2)'],
  ['Fadenpendel: T?', 'T = 2π·√(l/g); unabhängig von der Masse'],
  ['Transversal vs. longitudinal?', 'Transversal: Schwingung ⟂ Ausbreitung (Licht). Longitudinal: Schwingung ∥ Ausbreitung (Schall)'],
  ['Was ändert sich beim Wechsel ins andere Medium?', 'c und λ ändern sich, die Frequenz bleibt gleich'],
  ['Gedämpfte Schwingung?', 'Amplitude nimmt ab, Frequenz bleibt (nahezu) gleich'],
  ['Resonanz?', 'Anregung mit der Eigenfrequenz → Amplitude wird maximal'],
];
CARDS['p-em'] = [
  ['Altfrage: Wie stehen E, B und Ausbreitung zueinander?', 'Alle drei stehen senkrecht aufeinander'],
  ['Brauchen EM-Wellen ein Medium?', 'Nein, sie laufen auch im Vakuum mit c = 3·10⁸ m/s'],
  ['Spektrum von langwellig nach kurzwellig?', 'Radio → Mikrowelle → Infrarot → sichtbar → UV → Röntgen → Gamma'],
  ['Sichtbares Licht: Wellenlänge?', 'ca. 400 nm (violett) bis 700–800 nm (rot)'],
  ['Photonenenergie?', 'E = h·f = h·c/λ (kürzere Wellenlänge → mehr Energie)'],
  ['Welche Strahlung ist ionisierend?', 'Kurzwelliges UV, Röntgen, Gamma'],
];
CARDS['p-akustik'] = [
  ['Hörbereich des Menschen?', '20 Hz bis 20 kHz; darunter Infraschall, darüber Ultraschall'],
  ['Schallgeschwindigkeit Luft?', 'ca. 340 m/s; in Wasser und Festkörpern schneller'],
  ['Braucht Schall ein Medium?', 'Ja, im Vakuum kein Schall (Longitudinalwelle)'],
  ['Intensität ×10 → Pegel?', '+10 dB (×100 → +20 dB; ×2 → +3 dB)'],
  ['Schalldruck ×10 → Pegel?', '+20 dB (Schalldruck ×2 → +6 dB), weil Intensität ~ Druck²'],
  ['Zwei gleich laute Quellen?', 'Intensität verdoppelt → nur +3 dB, nicht doppelt so viele dB'],
  ['Tonhöhe und Lautstärke?', 'Tonhöhe = Frequenz, Lautstärke = Amplitude'],
  ['Doppler-Effekt?', 'Quelle kommt näher → höherer Ton, entfernt sich → tieferer Ton'],
  ['Intensität und Abstand?', 'I ~ 1/r² (doppelter Abstand → ¼)'],
];
CARDS['p-waerme'] = [
  ['Altfrage: Brownsche Bewegung?', 'Zitterbewegung kleiner Teilchen durch Stöße der Moleküle; Beleg für Teilchenmodell, stärker bei höherer Temperatur'],
  ['Celsius ↔ Kelvin?', 'T(K) = °C + 273; Temperaturdifferenzen sind in K und °C gleich'],
  ['Wärmemenge?', 'Q = c·m·ΔT; c(Wasser) ≈ 4,2 kJ/(kg·K)'],
  ['Kalorie?', '1 cal ≈ 4,2 J (erwärmt 1 g Wasser um 1 K)'],
  ['Drei Arten der Wärmeübertragung?', 'Wärmeleitung (Konduktion), Konvektion (Strömung), Wärmestrahlung (auch im Vakuum)'],
  ['Mischtemperatur gleicher Stoffe?', 'Gewichteter Mittelwert: T = (m₁T₁ + m₂T₂)/(m₁+m₂)'],
  ['Phasenübergang?', 'Temperatur bleibt beim Schmelzen/Sieden konstant, Energie geht in die Umwandlung'],
  ['Ideales Gas?', 'p·V = n·R·T; immer in Kelvin rechnen!'],
  ['Boyle-Mariotte / Gay-Lussac / Amontons?', 'T konst: p·V konst; p konst: V ~ T; V konst: p ~ T'],
  ['Beispiel: Ballon 6 l bei 27 °C wird 8 l (p konst)?', 'T = 300 K · 8/6 = 400 K = 127 °C'],
  ['1. Hauptsatz?', 'ΔU = Q + W (Energieerhaltung)'],
  ['2. Hauptsatz?', 'Wärme fließt von selbst nur von warm nach kalt; Entropie nimmt zu'],
  ['Wärmeausdehnung?', 'Δl = α·l·ΔT; Wasser hat bei 4 °C die größte Dichte (Anomalie)'],
];
CARDS['p-strom'] = [
  ['Elementarladung?', 'e = 1,6·10⁻¹⁹ C; 1 C ≈ 6,25·10¹⁸ Elektronen'],
  ['Stromstärke?', 'I = Q/t (1 A = 1 C/s)'],
  ['Altfrage: Was ist Elektronenvolt?', 'Eine Energieeinheit: 1 eV = 1,6·10⁻¹⁹ J (Ladung × Spannung = Energie)'],
  ['Ohmsches Gesetz?', 'U = R·I'],
  ['Leitwert?', 'G = 1/R, Einheit Siemens (S)'],
  ['Widerstand eines Drahts?', 'R = ρ·l/A (doppelte Länge → ×2, doppelter Durchmesser → ¼)'],
  ['Reihenschaltung?', 'R addieren; Strom überall gleich; Spannung teilt sich im Verhältnis der R'],
  ['Parallelschaltung?', '1/R = 1/R₁ + 1/R₂; Spannung gleich; Gesamtwiderstand kleiner als der kleinste'],
  ['Kirchhoff Knotenregel?', 'Summe der zufließenden = Summe der abfließenden Ströme'],
  ['Kirchhoff Maschenregel?', 'In jeder geschlossenen Masche ist die Summe der Spannungen 0'],
  ['Altfrage: Steckdosen im Haushalt?', 'Parallel geschaltet → jedes Gerät hat 230 V'],
  ['Amperemeter vs. Voltmeter?', 'Amperemeter in Reihe, sehr kleiner Widerstand; Voltmeter parallel, sehr großer Widerstand'],
  ['Altfrage: Voltmeter mit kleinem Widerstand?', 'Verfälscht die Messung, weil Strom am Bauteil vorbei durch das Messgerät fließt'],
  ['Coulomb-Kraft?', 'F ~ Q₁·Q₂/r² (doppelter Abstand → ¼)'],
  ['Altfrage: Feld im Plattenkondensator?', 'Homogen; E = U/d'],
  ['Kapazität?', 'C = Q/U (Farad); parallel addieren, in Reihe wie Widerstände parallel'],
  ['Kondensator laden: Zeitkonstante?', 'τ = R·C; nach etwa 5τ praktisch voll geladen'],
  ['Altfrage (HAM-Nat 2025): Ion fliegt im Magnetfeld auf Kreisbahn, warum?', 'Lorentzkraft F = q·v·B wirkt senkrecht zur Bewegung und zum Feld'],
];
CARDS['p-eleistung'] = [
  ['Elektrische Leistung?', 'P = U·I = I²·R = U²/R'],
  ['Elektrische Energie?', 'W = P·t; 1 kWh = 3,6·10⁶ J'],
  ['Altfrage: Glühbirnen – welche leuchtet heller?', 'Die mit der größeren umgesetzten Leistung. Parallel: kleineres R heller; in Reihe: größeres R heller'],
  ['Altfrage: idealer Transformator?', 'U₁/U₂ = N₁/N₂, Leistung bleibt gleich (U·I vorne = hinten) → I verhält sich umgekehrt'],
  ['Warum Hochspannung für Fernleitungen?', 'Bei gleicher Leistung kleiner Strom → Verlust I²·R viel kleiner'],
  ['Gleich- vs. Wechselstrom?', 'Wechselstrom ändert periodisch die Richtung (Netz 50 Hz); Trafo funktioniert nur mit Wechselstrom'],
  ['Effektivwert?', 'U_eff = U_max/√2 (230 V Netz → Spitze ca. 325 V)'],
];
CARDS['p-optik'] = [
  ['Reflexionsgesetz?', 'Einfallswinkel = Reflexionswinkel (zum Lot gemessen)'],
  ['Brechung (Snellius)?', 'n₁·sin α₁ = n₂·sin α₂; ins dichtere Medium zum Lot hin'],
  ['Altfrage: Strahl trifft senkrecht auf?', 'Er wird nicht gebrochen, läuft gerade weiter'],
  ['Altfrage: planparallele Platte?', 'Strahl tritt parallel versetzt aus, Richtung bleibt gleich'],
  ['Totalreflexion?', 'Nur vom dichteren ins dünnere Medium, oberhalb des Grenzwinkels (Glasfaser)'],
  ['Altfrage: Dispersion – welche Farbe wird am stärksten gebrochen?', 'Violett/blau (kurze Wellenlänge), Rot am wenigsten'],
  ['Brechkraft?', 'D = 1/f in Dioptrien (f in Metern); Linsen dicht hintereinander: D addieren'],
  ['Altfrage: Krümmungsradius +20 % → Brechkraft?', 'D ~ 1/r → D × 1/1,2 → etwa −16,7 %'],
  ['Sammel- vs. Zerstreuungslinse?', 'Konvex = Sammellinse (f > 0), konkav = Zerstreuungslinse (f < 0)'],
  ['Linsengleichung?', '1/f = 1/g + 1/b; Abbildungsmaßstab B/G = b/g'],
  ['Altfrage: Gegenstand bei g = 3f?', 'b = 1,5 f, Bild reell, umgekehrt, halb so groß (Maßstab 0,5)'],
  ['Gegenstand innerhalb f?', 'Virtuelles, aufrechtes, vergrößertes Bild (Lupe)'],
  ['Gegenstand bei 2f?', 'Bild bei 2f, gleich groß, umgekehrt, reell'],
  ['Altfrage: Wie heißt der brechende Teil des Auges?', 'Dioptrischer Apparat (Hornhaut, Kammerwasser, Linse, Glaskörper); Hornhaut bricht am stärksten'],
  ['Akkommodationsbreite?', 'A = 1/Nahpunkt − 1/Fernpunkt (in m⁻¹ = dpt)'],
  ['Kurzsichtig / weitsichtig – welche Brille?', 'Kurzsichtig: Zerstreuungslinse (−); weitsichtig: Sammellinse (+)'],
  ['Schatten?', 'Punktförmige Quelle: scharfer Kernschatten; ausgedehnte Quelle: Kern- und Halbschatten'],
  ['Lichtgeschwindigkeit im Medium?', 'c_Medium = c/n (Glas n ≈ 1,5 → 2·10⁸ m/s)'],
];

Object.assign(CARDS, window.BCARDS || {});
Object.assign(CARDS, window.MCARDS || {});
CARDS.saeure = [
  ['Starke Säuren (TMS-Einteilung)?', 'HCl, HBr, HI, HNO₃, H₂SO₄. Alles andere schwach (auch HF, H₃PO₄)'], ['Starke Basen?', 'NaOH, KOH (OH⁻). NH₃, Acetat, Carbonat = schwach'],
  ['pH starke Säure?', 'pH = −lg c(Säure)'], ['pH schwache Säure?', 'pH = ½ · (pKs − lg c)'], ['pOH schwache Base?', 'pOH = ½ · (pKB − lg c), danach pH = 14 − pOH'], ['pKs + pKB =', '14 (konjugiertes Paar)'],
  ['Henderson-Hasselbalch?', 'pH = pKs + lg([A⁻]/[HA])'], ['Größte Pufferkapazität?', 'bei pH = pKs, also [HA] : [A⁻] = 1 : 1'], ['Woraus besteht ein Puffer?', 'schwache Säure + ihre konjugierte (schwache) Base'],
  ['Äquivalenzpunkt?', 'n(Base) = n(Säure), Wendepunkt, größte Steigung'], ['Halbäquivalenzpunkt?', 'halbe Säure umgesetzt, geringste Steigung, pH = pKs'], ['pH am Äquivalenzpunkt Essigsäure + NaOH?', 'ca. 9 (Acetat wirkt basisch)'],
  ['Neutralisation heißt …', 'gleiche Stoffmengen Säure und Base, nicht unbedingt pH 7'], ['Zweiprotonige Säure neutralisieren?', 'doppelte Menge Base'], ['Isoelektrischer Punkt?', 'ein pH-Wert, bei dem eine Aminosäure nach außen neutral ist und im Feld nicht wandert'],
  ['Ionenprodukt Wasser bei 25 °C?', '10⁻¹⁴ mol²/l². Wärmer → größer, neutraler pH < 7'], ['Blut-pH?', '7,4 (arteriell). 7,0 oder 7,8 dauerhaft nicht mit dem Leben vereinbar'], ['Warum wandern H⁺ in Wasser so schnell?', 'Bindungen klappen zwischen H₂O-Molekülen um (Weitergabe statt Wandern)'],
  ['HCl 10⁻⁹ mol/l → pH?', 'knapp unter 7 (Wasser bringt schon 10⁻⁷ mit)'], ['Temporäre Härte beim Erhitzen?', 'sinkt, CaCO₃ fällt aus (Kalk)'], ['Kationische/nichtionische Tenside?', 'bilden mit Ca²⁺ keine Kalkseife'],
  ...ANIONS.map(a => [`Formel von <b>${a[0]}</b>?`, a[1]])
];
CARDS.redox = [
  ['Verzinktes Stahlblech wird zerkratzt. Was passiert und warum?', 'Zink ist unedler (−0,76 V) als Eisen (−0,44 V) und wird oxidiert: Zn → Zn²⁺ + 2 e⁻. Die Elektronen fließen durch das Eisen zum Sauerstoff: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. Das Eisen bleibt geschützt (Zink = Opferanode).<span class="cexp">Merkhilfe: Oxidation = Elektronenabgabe, Reduktion = Elektronenaufnahme. Das unedlere Metall opfert sich. Gegenbeispiel Weißblech (Zinn, edler als Eisen): Dort rostet das Eisen an der Kratzstelle sogar schneller.</span>'],
  ['Oxidation?', 'Elektronenabgabe, Oxidationszahl steigt'], ['Reduktion?', 'Elektronenaufnahme, Oxidationszahl sinkt'], ['Oxidationsmittel …', 'wird selbst reduziert'], ['Reduktionsmittel …', 'wird selbst oxidiert'],
  ['Hydrierung (H₂-Aufnahme) ist …', 'eine Reduktion'], ['Dehydrierung (H₂-Abgabe) ist …', 'eine Oxidation'], ['F, O, H, Alkali, Erdalkali?', 'F −I · O −II (Peroxid −I) · H +I (Metallhydrid −I) · Alkali +I · Erdalkali +II'],
  ['Zink- oder Eisenblech in Cu²⁺-Lösung?', 'Kupferüberzug, Zn bzw. Fe geht in Lösung'], ['Kupferblech in Zn²⁺-Lösung?', 'nichts passiert'], ['Anode / Kathode?', 'Anode = Oxidation, Kathode = Reduktion'],
  ['Elektrolyse?', 'erzwungene Redoxreaktion durch Strom (endergon)'], ['Zersetzungsspannung?', 'mindestens die Spannung der entsprechenden galvanischen Zelle'], ['NaCl-Lösung elektrolysieren, Kathode?', 'H₂ statt Natrium'], ['Welches Metall per Elektrolyse aus wässriger Lösung?', 'edle (Ag, Cu, Au), nicht Alkali-/Erdalkalimetalle'],
  ['Normal-Wasserstoffelektrode?', 'Bezug 0 V für alle Standardpotentiale'], ['Unedel, edel?', 'Alkali/Erdalkali sehr unedel · Zn, Fe, Pb unedel · Cu, Ag, Au, Pt edel · Halogene „edel“ (nehmen e⁻ auf)'], ['C + O₂ → CO₂ Redox?', 'ja: C 0 → +IV, O 0 → −II']
];
G.bufferPOH = () => {
  const P = pick([['HCO₃⁻', 'CO₃²⁻'], ['NH₄⁺', 'NH₃'], ['H₂PO₄⁻', 'HPO₄²⁻'], ['HA', 'A⁻']]);
  const pKs = pick([5, 6, 7, 8, 9, 10]), e = pick([-1, 1, 1, 2]), ca = pick([1, 0.1, 0.5]), cb = +(ca * 10 ** e).toPrecision(3);
  const pH = pKs + e, pOH = 14 - pH, ask = Math.random() < .7 ? 'pOH' : 'pH', r = ask === 'pOH' ? pOH : pH;
  const w = ['pOH = pKb', String(14 - pKs), String(pKs), String(ask === 'pOH' ? pH : pOH), String(r + 2 * (e > 0 ? -1 : 1) * Math.abs(e) ), String(pKs - e), String(14 - (pKs - e))].filter(x => x !== String(r));
  return LV(mc4(`Wie ist der ${ask}-Wert des folgenden Systems: ${P[0]} ⇌ ${P[1]} + H⁺, wenn K = 10${sup(-pKs)} mol/l, c(${P[0]}) = ${fmt(ca)} mol/l und c(${P[1]}) = ${fmt(cb)} mol/l?`, String(r), w,
    `Säure und konjugierte Base nebeneinander = Puffer, also Henderson-Hasselbalch. pKs = −lg K = ${pKs}. pH = pKs + lg(c(${P[1]}) / c(${P[0]})) = ${pKs} + lg ${fmt(cb / ca)} = ${pH}.${ask === 'pOH' ? ` pOH = 14 − pH = ${pOH}.` : ''} Fallen: Verhältnis umdrehen (${pKs - e}), pKs mit pKb verwechseln (${14 - pKs}), pH statt pOH angeben.`), { lvl: 2, alt: 1 });
};
G.photoArea = () => {
  const mol = pick([0.1, 0.2, 0.5, 1]), m = Math.round(mol * 180), E = pick([2800, 2800, 2870]), t = pick([10, 100, 1000]), I = pick([200, 280, 400, 560, 700, 1000]), eta = pick([1, 2, 5, 10]);
  const P = mol * E * 1000 / t, A = P / (I * eta / 100), ex = Math.round(Math.log10(A));
  const nice = A >= 1 ? +A.toPrecision(2) : +A.toPrecision(2);
  const opts = [-2, -1, 1, 2].map(k => +(nice * 10 ** k).toPrecision(2));
  return LV(mc4(`Die bei der Verbrennung von Glucose frei werdende Energie beträgt ca. ${E} kJ/mol. Welche Blattfläche braucht ein Baum, um ${m} g Glucose in ${t} Sekunden herzustellen, wenn die Sonnenstrahlung ${I} W/m² beträgt und ${eta} % davon für die Photosynthese genutzt werden? (M(Glucose) = 180 g/mol)`, fmt(nice) + ' m²', opts.map(x => fmt(x) + ' m²'),
    `Photosynthese braucht so viel Energie, wie die Verbrennung freisetzt. ${m} g = ${fmt(mol)} mol → ${fmt(mol * E)} kJ = ${fmt(mol * E * 1000)} J. Pro Sekunde: ${fmt(mol * E * 1000)} J / ${t} s = ${fmt(P)} W. Nutzbar pro m²: ${eta} % von ${I} W = ${fmt(I * eta / 100)} W/m². Fläche = ${fmt(P)} / ${fmt(I * eta / 100)} = ${fmt(nice)} m². Tipp: Zehnerpotenzen getrennt rechnen.`), { lvl: 2, alt: 1 });
};
// ===== Kurs-Abgleich 21.12.: fehlende Säure/Base- und Organik-Aufgabentypen (eigene Formulierungen) =====
const mmolT = n => n >= 1 ? fmt(n) + ' mmol' : fmt(n * 1000) + ' µmol';
G.sbMassNaOH = () => {
  const V = pick([200, 250, 400, 500, 800]), p = pick([1, 2, 2, 3]), B = pick([['Natriumhydroxid', 40, 'Na = 23'], ['Kaliumhydroxid', 56, 'K = 39']]);
  const n = V / 1000 * 10 ** -p, mg = n * B[1] * 1000, wr = [mg / 2, mg * 2, mg * 10, mg / 10, n * (B[1] - 17) * 1000, mg * 1.5].map(x => fmt(x) + ' mg');
  return LV(mc4(`Wie viel Milligramm ${B[0]} muss man zu ${V} ml Salzsäure mit pH ${p} geben, um sie genau zu neutralisieren? (${B[2]}, O = 16, H = 1 g/mol)`, fmt(mg) + ' mg', wr,
    `pH ${p} → c(H⁺) = 10${sup(-p)} mol/l. n = ${fmt(V / 1000)} l · 10${sup(-p)} mol/l = ${fmt(n * 1000)} mmol. Gleiche Stoffmenge Base: ${fmt(n * 1000)} mmol · ${B[1]} g/mol = ${fmt(mg)} mg. Falle: nur die Metallmasse (${B[1] - 17} g/mol) nehmen.`), { lvl: 2 });
};
G.sbStrongBase = () => {
  if (Math.random() < .5) {
    const c = pick([0.1, 0.01, 0.001]), V = pick([0.1, 0.5, 2]), pOH = -lg(c), pH = 14 - pOH;
    return LV(mc4(`Wie hoch ist die H₃O⁺-Konzentration in ${fmt(V)} l einer ${fmtC(c)} Natronlauge?`, `10${sup(-pH)} mol/l`, [`10${sup(-pOH)} mol/l`, `10${sup(-pH - 1)} mol/l`, `10${sup(-pH + 1)} mol/l`, `${fmt(V)} · 10${sup(-pH)} mol/l`, `10${sup(-14)} mol/l`],
      `NaOH ist stark: [OH⁻] = ${fmt(c)} mol/l → pOH = ${pOH} → pH = ${pH} → [H₃O⁺] = 10${sup(-pH)} mol/l. Das Volumen ist egal, gefragt ist eine Konzentration. Falle: [OH⁻] angeben.`), { lvl: 1 });
  }
  const V = pick([2, 4, 5, 0.5]), pH = pick([9, 10, 11, 12]), c = 10 ** (pH - 14), n = V * c;
  const f = x => fmt(x) + ' mol';
  return LV(mc4(`Wie viel NaOH muss man in ${fmt(V)} l Wasser lösen, damit der pH-Wert ${pH} beträgt?`, f(n), [f(c), f(V * 10 ** -pH), f(10 ** -pH), f(n * 10), f(n / 10)],
    `pH ${pH} → pOH = ${14 - pH} → [OH⁻] = 10${sup(pH - 14)} mol/l. In ${fmt(V)} l: n = ${fmt(V)} · 10${sup(pH - 14)} = ${f(n)}. Fallen: Volumen vergessen oder mit 10${sup(-pH)} (das ist [H₃O⁺]) rechnen.`), { lvl: 2 });
};
G.weakBaseAmount = () => {
  const pKs = pick([9.2, 9.0, 9.4]), pKB = +(14 - pKs).toFixed(1), e = pick([-2, -3, -4]), V = pick([2, 4, 5]);
  const pOH = +((pKB - e) / 2).toFixed(2), pH = +(14 - pOH).toFixed(2), n = V * 10 ** e * 1000;
  return LV(mc4(`Der pKs-Wert von Ammonium beträgt ${fmt(pKs)}. Wie viel Ammoniak muss man in ${V} l Wasser lösen, damit der pH-Wert ${fmt(pH)} beträgt?`, mmolT(n), [mmolT(n / V), mmolT(n * 10), mmolT(n / 10), mmolT(n * 100), mmolT(n * V)],
    `NH₃ ist eine schwache Base, pKB = 14 − ${fmt(pKs)} = ${fmt(pKB)}. pOH = 14 − ${fmt(pH)} = ${fmt(pOH)}. Formel: pOH = ½ (pKB − lg c) → lg c = pKB − 2 · pOH = ${fmt(pKB)} − ${fmt(2 * pOH)} = ${e} → c = 10${sup(e)} mol/l. In ${V} l: ${mmolT(n)}. Falle: Volumen vergessen (${mmolT(n / V)}).`), { lvl: 3 });
};
G.bufferScale = () => {
  const S = pick([['Dihydrogenphosphat', 'Hydrogenphosphat', 7.2], ['Essigsäure', 'Acetat', 4.8], ['Ammonium', 'Ammoniak', 9.2]]);
  const R = pick([[3, 1, -0.5], [1, 3, 0.5], [10, 1, -1], [1, 10, 1], [1, 1, 0]]), u = pick([3, 6, 9]);
  const ca = R[0] * u, cb = R[1] * u, pH0 = +(S[2] + R[2]).toFixed(1);
  let ca2, cb2, pH1;
  if (Math.random() < .65) { const f = pick([4 / 3, 2, 5 / 3]); ca2 = ca * f; cb2 = cb * f; pH1 = pH0; }
  else { const up = Math.random() < .5; ca2 = up ? ca : ca * 10; cb2 = up ? cb * 10 : cb; pH1 = +(pH0 + (up ? 1 : -1)).toFixed(1); }
  const o = [pH1, pH0 + 1, pH0 - 1, pH0 + 0.5, pH0 - 0.3, S[2]].map(x => fmt(+x.toFixed(1)));
  return LV(mc4(`In einem ${S[0]}/${S[1]}-Puffer mit c(${S[0]}) = ${fmt(ca)} mmol/l und c(${S[1]}) = ${fmt(cb)} mmol/l herrscht ein pH-Wert von ca. ${fmt(pH0)}. Welcher pH-Wert stellt sich ein, wenn ${S[0]} auf ${fmt(ca2)} mmol/l und ${S[1]} auf ${fmt(cb2)} mmol/l gebracht wird? (pKs = ${fmt(S[2])})`, fmt(pH1), o,
    `Beim Puffer zählt nur das Verhältnis: pH = pKs + lg(c(Base)/c(Säure)). Vorher ${fmt(cb)} : ${fmt(ca)}, nachher ${fmt(cb2)} : ${fmt(ca2)}${pH1 === pH0 ? ' = dasselbe Verhältnis → pH bleibt ' + fmt(pH0) + '. Nur die Pufferkapazität steigt.' : ' → Verhältnis ändert sich um den Faktor 10 → pH ändert sich um 1 auf ' + fmt(pH1) + '.'}`), { lvl: 2 });
};
G.bufferAmounts = () => {
  const S = pick([['Essigsäure', 'Acetat', 4.8], ['Ammonium', 'Ammoniak', 9.2], ['Dihydrogenphosphat', 'Hydrogenphosphat', 7.2]]);
  const k = pick([-2, -1, 1, 2]), pH = +(S[2] + k).toFixed(1), base = pick([0.1, 0.2, 0.3, 0.5, 1, 2]);
  const pair = r => { const b = r >= 1 ? base : base * r, a = r >= 1 ? base / r : base; return `${fmt(b)} mol ${S[1]} und ${fmt(a)} mol ${S[0]}`; };
  const right = pair(10 ** k), wr = [k + 1, k - 1, -k, 0, k + 2 * Math.sign(k)].filter(x => x !== k).map(x => pair(10 ** x));
  return LV(mc4(`Welche Stoffmengen muss 1 l eines Puffers enthalten, damit er einen pH-Wert von ${fmt(pH)} hat? (pKs von ${S[0]} = ${fmt(S[2])})`, right, wr,
    `pH − pKs = ${fmt(pH)} − ${fmt(S[2])} = ${k} → c(${S[1]}) / c(${S[0]}) = 10${sup(k)}${k > 0 ? ' (mehr Base)' : ' (mehr Säure)'}. Nur dieses Verhältnis zählt, nicht die absolute Menge.`), { lvl: 2 });
};
G.acidMix = () => {
  const pKs = 4.75, Va = 20, ca = pick([0.5, 0.2, 0.1]), na = Va * ca; // mmol
  const mixPH = (nOH, nB, nH, Vadd) => {
    const V = (Va + Vadd) / 1000; let a = na, b = nB;
    a -= nOH; b += nOH; if (a < 0) return 14 + lg(-a / 1000 / V);
    b -= nH; a += nH; if (b < 0) return -lg(-b / 1000 / V);
    if (a > 0 && b > 0) return pKs + lg(b / a);
    if (b === 0) return (pKs - lg(a / 1000 / V)) / 2;
    return 14 - (14 - pKs - lg(b / 1000 / V)) / 2;
  };
  const pool = [];
  const add = (txt, nOH, nB, nH, V) => pool.push([txt, mixPH(nOH, nB, nH, V)]);
  [[40, 0.1], [20, 0.1], [10, 0.2], [20, 0.25], [50, 0.1], [30, 0.1]].forEach(([v, c]) => { if (v * c < na) add(`${v} ml NaOH (${fmt(c)} M)`, v * c, 0, 0, v); });
  add(`${Va} ml Kaliumacetat (${fmt(ca)} M)`, 0, na, 0, Va); add(`${Va} ml Natriumacetat (${fmt(ca * 2)} M)`, 0, na * 2, 0, Va);
  add(`20 ml KCl (1 M)`, 0, 0, 0, 20); add(`20 ml HCl (${fmt(ca)} M)`, 0, 0, 20 * ca, 20); add('20 ml Wasser', 0, 0, 0, 20);
  if (Math.random() < .3) add(`20 ml NaOH (${fmt(ca * 2)} M)`, 20 * ca * 2, 0, 0, 20);
  let opts; for (let t = 0; t < 50; t++) { opts = shuffle(pool).slice(0, 5).sort((x, y) => y[1] - x[1]); if (opts[0][1] - opts[1][1] > 0.12) break; }
  const best = opts[0];
  return LV(mc4(`Zu ${Va} ml ${fmtC(ca)} Essigsäure (pKs = 4,75) gibt man jeweils eine der folgenden Lösungen. Welche Mischung hat danach den höchsten pH-Wert?`, best[0], opts.slice(1).map(x => x[0]),
    `Stoffmengen vergleichen: Essigsäure = ${fmt(na)} mmol. ${opts.map(x => `${x[0]} → pH ≈ ${fmt(+x[1].toFixed(1))}`).join('; ')}. Merke: NaOH im Unterschuss erzeugt einen Puffer mit weniger Acetat als Säure (pH < pKs). Gleich viel Acetat dazu gibt pH = pKs. Mehr Base als Säure (Überschuss) macht stark basisch.`), { lvl: 3 });
};
G.colaBlood = () => {
  const pHc = pick([2.5, 3]), Vc = pick([50, 50, 500]), Vb = 5;
  const c = 10 ** -pHc * Vc / (Vc + Vb * 1000), pH = +(-lg(c)).toFixed(1);
  const o = [pH, 7.4, 7.3, pHc, pH + 1, pH - 1, +(7.4 - (7.4 - pH) / 2).toFixed(1)].map(x => fmt(+x.toFixed(1)));
  return LV(mc4(`Ein Getränk hat einen pH-Wert von ca. ${fmt(pHc)}. Auf welchen Wert würde der Blut-pH (7,4) ungefähr fallen, wenn ${Vc} ml davon direkt ins Blut gelangten und es keine Puffer gäbe? (Blutvolumen ca. ${Vb} l)`, fmt(pH), o,
    `Ohne Puffer werden die H⁺ einfach verdünnt: ${Vc} ml in ca. ${fmt(Vb * 1000 + Vc)} ml → Faktor ≈ ${fmt(Math.round((Vb * 1000 + Vc) / Vc))}. Pro Faktor 10 steigt der pH um 1: ${fmt(pHc)} + lg ${fmt(Math.round((Vb * 1000 + Vc) / Vc))} ≈ ${fmt(pH)}. Die 10⁻⁷·⁴ mol/l H⁺ im Blut sind dagegen vernachlässigbar. Genau deshalb braucht das Blut den Kohlensäure-Hydrogencarbonat-Puffer.`), { lvl: 2 });
};
G.aaPOH = () => {
  const A = pick([['Phenylalanin', 1.9, 9.1], ['Glycin', 2.3, 9.6], ['Alanin', 2.3, 9.7], ['Valin', 2.3, 9.6]]);
  const hi = Math.random() < .6, k = (k0 => !hi && k0 === -2 ? 2 : k0)(pick([0, 0, 1, -1, 2, -2])), c1 = pick([2, 5, 10]), c2 = c1 * 10 ** k;
  // Kurs-Falle: verschiedene Einheiten (dmol/l = 100 mmol/l)
  const u2 = Math.abs(k) === 2 ? (k > 0 ? [`${fmt(c1)} mmol/l`, `${fmt(c1)} dmol/l`] : [`${fmt(c1)} dmol/l`, `${fmt(c1)} mmol/l`]) : null;
  const F = hi ? ['das Zwitterion (–NH₃⁺ und –COO⁻)', 'das Anion (–NH₂ und –COO⁻)', A[2]] : ['das Kation (–NH₃⁺ und –COOH)', 'das Zwitterion (–NH₃⁺ und –COO⁻)', A[1]];
  const pH = +(F[2] + k).toFixed(1), pOH = +(14 - pH).toFixed(1), ask = Math.random() < .6 ? 'pOH' : 'pH', r = ask === 'pOH' ? pOH : pH;
  const o = [r, ask === 'pOH' ? pH : pOH, hi ? A[1] : A[2], +(14 - (hi ? A[1] : A[2])).toFixed(1), +((A[1] + A[2]) / 2).toFixed(1), +(r + 1).toFixed(1), +(r - 1).toFixed(1)].map(x => fmt(x));
  return LV(mc4(`In einer Lösung liegt ${A[0]} als ${F[0]} mit ${u2 ? u2[0] : fmt(c1) + ' mmol/l'} und als ${F[1]} mit ${u2 ? u2[1] : fmt(c2) + ' mmol/l'} vor. pKs₁ = ${fmt(A[1])} (Carboxygruppe), pKs₂ = ${fmt(A[2])} (Aminogruppe). Welchen ${ask}-Wert hat die Lösung?`, fmt(r), o,
    `Beide Formen unterscheiden sich um ein H⁺, an der ${hi ? 'Aminogruppe → pKs₂' : 'Carboxygruppe → pKs₁'} = ${fmt(F[2])}. Das ist ein Puffer: pH = ${fmt(F[2])} + lg(${u2 ? (k > 0 ? '100' : '1/100') + ' (1 dmol/l = 100 mmol/l!)' : fmt(c2) + '/' + fmt(c1)}) = ${fmt(pH)}.${ask === 'pOH' ? ` pOH = 14 − ${fmt(pH)} = ${fmt(pOH)}.` : ''} Falle: den isoelektrischen Punkt (${fmt((A[1] + A[2]) / 2)}) nehmen, der gilt nur, wenn fast alles als Zwitterion vorliegt.`), { lvl: 3 });
};
G.saponBack = () => {
  let cK, VK, cH, VH, nK, nH, nT;
  for (let t = 0; t < 200; t++) {
    cK = pick([20, 30, 40, 50]); VK = pick([100, 150, 200, 250]); cH = pick([10, 20, 40, 50]); VH = pick([10, 20, 25, 30, 40]);
    nK = cK * VK / 1000; nH = cH * VH / 1000; nT = (nK - nH) / 3;
    if (nT > 0 && Math.abs(nT * 100 - Math.round(nT * 100)) < 1e-9) break;
  }
  const f = x => fmt(+x.toPrecision(2)) + ' · 10⁻³ mol';
  return LV(mc4(`Ein Fett (Triglycerid) wird mit ${VK} ml ${cK}-millimolarer Kalilauge vollständig verseift. Die übrige Kalilauge wird anschließend mit ${VH} ml ${cH}-millimolarer Salzsäure zurücktitriert. Welche Stoffmenge an Triglycerid wurde verseift?`, f(nT), [f(nK - nH), f(nK / 3), f((nK + nH) / 3), f(nH / 3), f((nK - nH) / 2), f(nT * 10)],
    `KOH insgesamt: ${VK} ml · ${cK} mM = ${fmt(nK)} mmol. Davon übrig (= HCl): ${VH} ml · ${cH} mM = ${fmt(nH)} mmol. Verbraucht: ${fmt(nK - nH)} mmol. Ein Triglycerid hat drei Esterbindungen und braucht drei OH⁻ → ${fmt(nK - nH)} / 3 = ${fmt(nT)} mmol. Falle: das Teilen durch 3 vergessen.`), { lvl: 3 });
};
QUIZ.saeure.push(
  { q: 'Eine Base nimmt ein Proton auf und wird zu ihrer konjugierten Säure. Was passiert mit ihrer molaren Masse und ihrer Elektronenzahl?', o: ['+1 g/mol, Elektronenzahl bleibt gleich', '+1 g/mol, ein Elektron mehr', '+1 g/mol, ein Elektron weniger', '−1 g/mol, ein Elektron weniger', 'Beides bleibt gleich'], a: 0, e: 'H⁺ ist ein Proton ohne Elektron: Masse ≈ 1 g/mol, aber 0 Elektronen. Die Base bindet es mit einem eigenen freien Elektronenpaar. Nur die Ladung wird um 1 positiver.' },
  { q: 'Welche Aussage über Dikaliumhydrogenphosphat (K₂HPO₄) ist am ehesten falsch?', o: ['Seine wässrige Lösung reagiert sauer', 'Es ist ein Salz', 'Seine molare Masse liegt bei etwa 174 g/mol', 'Es kann als Ampholyt reagieren', 'Es entsteht aus Phosphorsäure und Kalilauge'], a: 0, e: 'HPO₄²⁻ ist Ampholyt, aber die Basenwirkung überwiegt (pKB ≈ 6,8, pKs ≈ 12,3) → Lösung leicht basisch. M = 2 · 39 + 1 + 31 + 4 · 16 = 174 g/mol.' },
  { q: 'Ein Polypeptid bildet bei pH 10 eine α-Helix, bei pH 7 ist es ungeordnet. Was erklärt das am ehesten?', o: ['Bei pH 7 sind die Aminogruppen der Seitenketten positiv geladen und stoßen sich ab', 'Bei pH 7 stoßen sich die negativ geladenen Carboxylatgruppen ab', 'Polypeptide sind bei pH 7 unlöslich', 'Bei pH 10 werden Peptidbindungen gespalten und neu geknüpft', 'Bei pH 10 stabilisieren H⁺-Ionen die Helix'], a: 0, e: 'Z. B. Polylysin: Die Seitenketten-NH₂ (pKs ≈ 10,5) sind bei pH 7 fast alle als NH₃⁺ protoniert. Gleiche Ladungen stoßen sich ab, die Helix kann sich nicht bilden. Bei pH 10 sind viele ungeladen. Carboxylatgruppen sind bei pH 7 und pH 10 gleich geladen, sie erklären den Unterschied nicht.', lvl: 3 }
);
QUIZ.organik.push(
  { q: 'Butan wird zu Buten dehydriert. Was trifft NICHT zu?', o: ['Es handelt sich um eine Reduktion', 'Das Produkt ist ein Alken', 'Zwischen zwei C-Atomen entsteht eine Doppelbindung', 'Zwei C-Atome verlieren je eine Bindung zu H', 'Die Oxidationszahl von zwei C-Atomen steigt um je 1'], a: 0, e: 'Dehydrierung = Abgabe von H₂ = Oxidation. Aus zwei C–H werden eine zusätzliche C–C-Bindung, jedes beteiligte C steigt um +1 (z. B. −II → −I).' },
  { q: 'Was beschreibt Kohlenhydrate (Zucker) am besten?', o: ['Mehrwertige Alkohole mit einer Aldehyd- oder Ketogruppe (oder daraus aufgebaut)', 'Alle besitzen eine Aldehydgruppe', 'Alle haben die Summenformel CₙHₙOₙ', 'Sie sind alle achiral', 'Alle Zucker haben dieselben chemischen Eigenschaften'], a: 0, e: 'Aldosen (Aldehyd, z. B. Glucose) und Ketosen (Keto, z. B. Fructose). Meist Cₙ(H₂O)ₙ = CₙH₂ₙOₙ. Fast alle haben Stereozentren.' },
  { q: 'Welche Hybridisierung haben die drei C-Atome von Pyruvat (CH₃–CO–COO⁻) von links nach rechts?', o: ['sp³, sp², sp²', 'sp², sp², sp³', 'sp³, sp², sp', 'sp³, sp, sp', 'sp³, sp³, sp²'], a: 0, e: 'CH₃: 4 Reste → sp³. Keto-C: 3 Reste (C, C, =O) → sp². Carboxylat-C: 3 Reste → sp². Eine Mehrfachbindung zählt als ein Rest.', alt: 1 },
  { q: 'Was trifft auf Ethin (HC≡CH) im Vergleich zu Ethan (H₃C–CH₃) zu?', o: ['Keine der genannten Antworten', 'Es ist chemisch stabiler (reaktionsträger)', 'Es hat einen stärkeren Dipol', 'Seine C-Atome sind freier drehbar', 'Seine C-Atome haben mehr Hybridorbitale'], a: 0, e: 'Die Dreifachbindung ist reaktiver (Additionen). Beide Moleküle sind symmetrisch und unpolar. Um eine Mehrfachbindung gibt es keine Drehung. sp hat 2 Hybridorbitale pro C, sp³ hat 4. Ethin hat also weniger.', alt: 1 },
  { q: 'Welche Verbindung ist ein Isomer von Pentenol?', o: ['Pentanal', 'Pentanol', 'Pentensäure', '2-Methylbutan-1-ol', 'Pentenal'], a: 0, e: 'Isomere haben dieselbe Summenformel. Pentenol (eine C=C, eine OH) = C₅H₁₀O. Pentanal und Pentanon haben eine C=O statt der C=C → ebenfalls C₅H₁₀O. Pentanol und Methylbutanol haben 2 H mehr, Pentenal 2 H weniger, Pentensäure ein O mehr.' },
  { q: 'Welche Aussage über ein Triglycerid trifft zu?', o: ['Es ist ein dreifacher Ester des Glycerins', 'Es enthält drei Ketogruppen', 'Es enthält freie Carboxygruppen', 'Es ist gut wasserlöslich', 'Es hat höchstens 6 C-Atome'], a: 0, e: 'Glycerin (3 C) + 3 Fettsäuren über Esterbindungen. Die C=O gehören zu Estergruppen, nicht zu Ketonen. Das kleinste denkbare Triglycerid hat schon 6 C, echte Fette haben viel mehr.' },
  { q: 'Zwei mol einer zweifach ungesättigten Fettsäure werden jeweils einmal dehydriert. Was ist am ehesten falsch?', o: ['Es handelt sich um eine Reduktion', 'Es entsteht eine dreifach ungesättigte Fettsäure', 'Insgesamt werden 4 g Wasserstoff frei', 'Die molare Masse sinkt um 2 g/mol', 'Es ist eine Eliminierung'], a: 0, e: 'Pro Molekül geht ein H₂ (2 g/mol) ab → 2 mol · 2 g/mol = 4 g H₂. Abgabe von H₂ = Oxidation, nicht Reduktion.' },
  { q: 'Verbindet man in CCl₄ die vier Cl-Atome gedanklich miteinander, welche Form entsteht?', o: ['Tetraeder (dreiseitige Pyramide)', 'Quadrat', 'Rechteck', 'Raute', 'gleichseitiges Dreieck'], a: 0, e: 'Das C ist sp³ mit vier gleichen Resten → Tetraederwinkel 109,5°. Die Cl-Atome sitzen an den vier Ecken eines Tetraeders.' }
);
G.unedel = () => {
  const EL = [['Lithium', -3.04], ['Kalium', -2.93], ['Natrium', -2.71], ['Magnesium', -2.37], ['Aluminium', -1.66], ['Zink', -0.76], ['Eisen', -0.44], ['Blei', -0.13], ['Kupfer', 0.35], ['Silber', 0.80], ['Gold', 1.50], ['Chlor', 1.36], ['Fluor', 2.87]];
  const most = Math.random() < .65, set = shuffle(EL).slice(0, 5).sort((a, b) => a[1] - b[1]), r = most ? set[0] : set[4];
  return LV(mc4(`Welches Element ist am ${most ? 'unedelsten' : 'edelsten'}?`, r[0], set.map(x => x[0]),
    `Edel = großes (positives) Standardpotenzial, nimmt gern Elektronen auf. Unedel = sehr negatives Potenzial, gibt leicht Elektronen ab. Hier: ${set.map(x => `${x[0]} ${x[1] > 0 ? '+' : '−'}${fmt(Math.abs(x[1]), 2)} V`).join(', ')}. Falle: Halogene wie Chlor und Fluor gelten als sehr „edel“, weil sie stark Elektronen anziehen.`), { lvl: 1 });
};
G.ionMetal = () => {
  const s = shuffle(HC.filter(h => !['Hg', 'Ti'].includes(h[0]))).slice(0, 3).sort((a, b) => a[2] - b[2]);
  const [lo, mid, hi] = s, ion = h => h[1].split(" + ")[0], met = h => h[0];
  const right = `${ion(hi)} und ${met(lo)}`;
  const wr = [`${ion(hi)} und ${ion(lo)}`, `${met(hi)} und ${met(lo)}`, `${ion(lo)} und ${met(hi)}`, `${ion(mid)} und ${met(lo)}`, `${ion(hi)} und ${met(mid)}`];
  return LV(mc4(`Welche Kombination liefert bei gleichen Stoffmengen und Standardbedingungen die größte Spannung?<br>${s.map(h => h[1] + ' ' + (h[2] > 0 ? '+' : '−') + fmt(Math.abs(h[2]), 2) + ' V').join('<br>')}`, right, wr,
    `Es braucht immer einen Elektronenspender (Metall = reduzierte Form) und einen Elektronenempfänger (Ion = oxidierte Form). Zwei Ionen oder zwei Metalle reagieren gar nicht. Am meisten Spannung: das Ion des edelsten Metalls (${ion(hi)}, ${fmt(hi[2], 2)} V) mit dem unedelsten Metall (${met(lo)}, ${fmt(lo[2], 2)} V) → ΔE = ${fmt(hi[2] - lo[2], 2)} V. ${ion(lo)} mit ${met(hi)} läuft nicht freiwillig ab.`), { lvl: 2, alt: 1 });
};
QUIZ.redox.push(
  { q: 'Gegeben: Cu²⁺ + 2 e⁻ ⇌ Cu (+0,35 V) und Zn²⁺ + 2 e⁻ ⇌ Zn (−0,76 V). Welche Aussage ist richtig?', o: ['Zink reduziert Cu²⁺-Ionen freiwillig (exergon)', 'Die Reduktion von Cu²⁺ durch Zink ist endergon', 'Kupfer reduziert Zn²⁺-Ionen freiwillig', 'Mit einem Katalysator kann Kupfer Zn²⁺ freiwillig reduzieren', 'Kupfer ist das stärkere Reduktionsmittel'], a: 0, e: 'Zink ist unedler und gibt Elektronen an Cu²⁺ ab: ΔE = +1,11 V > 0 → ΔG < 0 (exergon). Die Gegenrichtung ist endergon, sie geht nur erzwungen per Elektrolyse. Ein Katalysator beschleunigt nur, er ändert nie, ob eine Reaktion freiwillig abläuft.' },
  { q: 'Welche Oxidationszahlen haben die drei C-Atome der Milchsäure (CH₃–CH(OH)–COOH) von links nach rechts?', o: ['−III, 0, +III', '+III, 0, −III', '−III, +I, +III', '−II, 0, +II', '−I, 0, +I'], a: 0, e: 'Jede Bindung zu H zählt −1, zu O +1 (Doppelbindung +2), C–C zählt 0. CH₃: 3 H → −III. CH(OH): 1 H, 1 O → 0. COOH: =O und –OH → +III.' },
  { q: 'Welche Oxidationszahl hat das C1-Atom (Carboxylat-C) von Pyruvat (CH₃–CO–COO⁻)?', o: ['+III', '+II', '−III', '+IV', '0'], a: 0, e: 'C1 hat drei Bindungen zu O (eine Doppel-, eine Einfachbindung) und eine zu C → +III. Zum Vergleich: C2 (Keto-C) = +II, C3 (Methyl) = −III.' },
  { q: 'Welche Oxidationszahl hat das mittlere C-Atom (C2) von Pyruvat (CH₃–CO–COO⁻)?', o: ['+II', '+III', '0', '−II', '+I'], a: 0, e: 'C2 ist ein Keto-C: Doppelbindung zu O (+2) und zwei Bindungen zu C (0) → +II.' }
);
G.rcParticlesGL = () => {
  const S = pick([['Glucose', 180], ['Saccharose', 342], ['Harnstoff', 60]]), V = pick([100, 200, 250, 500]), n0 = pick([0.01, 0.02, 0.05, 0.1]), c = +(n0 * S[1] / (V / 1000)).toPrecision(3), n = c * V / 1000 / S[1], N = n * 6e23;
  return LV(mc4(`Wie viele ${S[0]}-Moleküle enthalten ${V} ml einer ${S[0]}-Lösung mit ${fmt(c)} g/l? (M(${S[0]}) = ${S[1]} g/mol, N_A ≈ 6 · 10²³ /mol)`, fmt(N), [fmt(N * 10), fmt(N / 10), fmt(c / S[1] * 6e23), fmt(N * S[1] / 100), fmt(n * 1e23)],
    `Masse in ${V} ml: ${fmt(c)} g/l · ${fmt(V / 1000)} l = ${fmt(c * V / 1000)} g. n = ${fmt(c * V / 1000)} g / ${S[1]} g/mol = ${fmt(n)} mol. N = ${fmt(n)} · 6 · 10²³ = ${fmt(N)}. Falle: Volumen vergessen (das wäre pro Liter).`), { lvl: 1, alt: 1 });
};
G.osmoRank = () => {
  const P = [['NaCl', 2], ['KCl', 2], ['MgCl₂', 3], ['CaCl₂', 3], ['Na₂SO₄', 3], ['AlCl₃', 4], ['Glucose', 1], ['Saccharose', 1], ['Harnstoff', 1]];
  let set; for (let t = 0; t < 50; t++) { set = shuffle(P).slice(0, 5).map(x => [x[0], x[1], pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.1])]); const o = set.map(x => x[1] * x[2]).sort((a, b) => b - a); if (o[0] - o[1] > 1e-9) break; }
  const best = set.reduce((a, b) => a[1] * a[2] >= b[1] * b[2] ? a : b), L = x => `${fmt(x[2])} M ${x[0]}`;
  return LV(mc4(`Welche dieser wässrigen Lösungen hat die höchste Osmolarität?`, L(best), set.filter(x => x !== best).map(L),
    `Osmolarität = c · Anzahl gelöster Teilchen pro Formeleinheit. ${set.map(x => `${L(x)} → ${x[1]} · ${fmt(x[2])} = ${fmt(x[1] * x[2])} osmol/l`).join('; ')}. Zucker und Harnstoff zerfallen nicht.`), { lvl: 1 });
};
G.rgtStory = () => {
  const v = pick([0, 1, 2, 3]);
  if (v === 0) { const T = pick([38, 48, 55, 60, 70]), k = pick([2, 3]), f = 2 ** k, r = T - 10 * k;
    return LV(mc4(`Eine Reaktion läuft bei ${T} °C ab. Bei welcher Temperatur wäre sie nach der RGT-Regel nur noch etwa 1/${f} so schnell?`, `${r} °C`, [`${T - 10 * f} °C`, `${T - 10 * (k + 1)} °C`, `${T - 10 * (k - 1)} °C`, `${Math.round(T / f)} °C`, `${r - 273} °C`], `RGT: pro 10 K ändert sich die Geschwindigkeit etwa um den Faktor 2. 1/${f} = (1/2)${sup(k)} → ${k} · 10 K kälter → ${r} °C. Falle: durch ${f} teilen.`), { lvl: 2 }); }
  if (v === 1) { const T1 = pick([0, 2, 5]), d = pick([20, 30, 40]), T2 = T1 + d, f = 2 ** (d / 10);
    return LV(mc4(`Im Winter fällt im Labor die Heizung aus (${T1} °C), im Sommer die Klimaanlage (${T2} °C). Wie viel länger dauern die Reaktionen im kalten Labor ungefähr?`, `${f}-mal so lange`, [`${d / 10}-mal so lange`, `${2 * f}-mal so lange`, `${d}-mal so lange`, `${Math.round(T2 / Math.max(T1, 1))}-mal so lange`, `${f / 2}-mal so lange`], `Unterschied ${d} K = ${d / 10} · 10 K → Faktor 2${sup(d / 10)} = ${f}. Langsamer heißt: dauert ${f}-mal so lange.`), { lvl: 1 }); }
  if (v === 2) { const T1 = pick([5, 10, 20]), T2 = T1 * 10, k = (T2 - T1) / 10, f = 2 ** k;
    return LV(mc4(`Die Temperatur in °C wird von ${T1} °C auf ${T2} °C verzehnfacht. Um welchen Faktor steigt die Reaktionsgeschwindigkeit nach der RGT-Regel etwa?`, `ca. ${fmt(f)}`, [`10`, `ca. ${k}`, `100`, `ca. ${fmt(f / 4)}`, `ca. ${fmt(2 * k)}`], `Nicht der Faktor 10 zählt, sondern die Differenz: ${T2 - T1} K = ${k} · 10 K → 2${sup(k)} = ${fmt(f)}. Achtung: °C-Werte darf man nie als Verhältnis nehmen.`), { lvl: 2, alt: 1 }); }
  const D = pick([6, 8, 12, 16]), T1 = pick([4, 5, 6]), d = pick([10, 20]), T2 = T1 + d, r = D / 2 ** (d / 10);
  return LV(mc4(`Ein Essen verdirbt im Kühlschrank (${T1} °C) nach etwa ${D} Tagen. Nach wie vielen Tagen verdirbt es am ehesten bei ${T2} °C auf dem Tisch?`, `nach ${fmt(r)} Tagen`, [`nach ${fmt(D / 2)} Tagen`, `nach ${fmt(D / (d / 10 + 1))} Tagen`, `nach ${fmt(r / 2)} Tagen`, `nach ${fmt(D * 2)} Tagen`, `nach ${fmt(D - d / 10)} Tagen`].filter(x => x !== `nach ${fmt(r)} Tagen`), `Verderben = Reaktionen. ${d} K wärmer → 2${sup(d / 10)} = ${2 ** (d / 10)}-mal so schnell → ${D} / ${2 ** (d / 10)} = ${fmt(r)} Tage.`), { lvl: 1 });
};
QUIZ.reaktion.push(
  { q: 'Löst man Harnstoff in Wasser, kühlt die Lösung ab (endotherm). Wann kann ein solcher Vorgang trotzdem freiwillig ablaufen?', o: ['Wenn die Entropie so stark zunimmt, dass T · ΔS größer als ΔH ist', 'Wenn ein Katalysator vorhanden ist', 'Wenn die Entropie gleich bleibt', 'Wenn die Entropie abnimmt und T · ΔS kleiner als ΔH ist', 'Nie, endotherme Vorgänge laufen nie freiwillig ab'], a: 0, e: 'ΔG = ΔH − T · ΔS. Mit ΔH > 0 wird ΔG nur negativ, wenn ΔS > 0 und T · ΔS > ΔH. Beim Lösen nimmt die Unordnung stark zu.' },
  { q: 'Was trifft auf Katalysatoren zu?', o: ['Sie ändern den Reaktionsweg (Mechanismus)', 'Sie beschleunigen nur die Hinreaktion, die Rückreaktion bleibt gleich', 'Sie verschieben das Gleichgewicht zur Produktseite', 'Sie erhöhen die Aktivierungsenergie', 'Sie machen ΔG negativer'], a: 0, e: 'Ein Katalysator öffnet einen anderen Weg mit niedrigerer Aktivierungsenergie. Hin- und Rückreaktion werden gleich stark beschleunigt, das Gleichgewicht stellt sich nur schneller ein. ΔG bleibt gleich.', alt: 1 }
);
QUIZ.atombau.push(
  { q: 'Was trifft auf die Elemente der 2. Hauptgruppe (Erdalkalimetalle) zu?', o: ['Sie haben zwei Valenzelektronen und bilden zweifach positive Ionen', 'Sie bilden einfach negative Ionen', 'Sie haben zwei Elektronenschalen', 'Sie sind Edelgase', 'Sie reagieren nicht mit Wasser'], a: 0, e: 'Be, Mg, Ca, Sr, Ba: zwei Außenelektronen → geben sie ab → M²⁺. Die Hauptgruppe gibt die Zahl der Außenelektronen an, die Periode die Zahl der Schalen.' },
  { q: 'Wie lautet das Elementsymbol von Iod (Jod)?', o: ['I', 'J', 'Io', 'Jo', 'Id'], a: 0, e: 'Iod = I (Ordnungszahl 53, ein Halogen). Ein Element mit dem Symbol J gibt es nicht.' }
);
const SOURCES = {
  atombau: [{ label: 'Teilchen zählen', gen: G.isotope }, { label: 'Elektronenkonfiguration & Schalen', gen: G.econf }, { label: 'Außenelektronen', gen: G.valence }, { label: 'Halbwertszeit', gen: () => pick([G.half, G.halfBack])() }, { label: 'Radiokarbon & Zerfallsreihen', gen: () => pick([G.halfBack, G.decayChain])(), alt: 1 }, { label: 'Zerfälle', gen: () => pick([G.decay, G.decayChain])() }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.atombau) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.atombau.filter(x => x.alt)), alt: 1, hide: 1 }],
  bindung: [{ label: 'Bindungsart', gen: G.bond }, { label: 'Bindungspolarität', gen: G.polarity }, { label: 'Polar oder unpolar?', gen: G.unpolar }, { label: 'Ionenverbindungen', gen: G.ionicOnly }, { label: 'Kräfte zwischen Teilchen', gen: G.imf }, { label: 'Zustandsformen & Gemische', gen: () => Math.random() < .5 ? G.phase() : fromQuiz(QUIZ.zustand)() }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.bindung) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.bindung.concat(QUIZ.zustand).filter(x => x.alt)), alt: 1, hide: 1 }],
  reaktion: [{ label: 'Reaktionsordnung', gen: G.rxOrder }, { label: 'Ausgleichen', gen: () => Math.random() < .5 ? G.balance() : G.balanceABC() }, { label: 'Le Chatelier', gen: () => Math.random() < .5 ? G.chatelier() : G.chatelierMulti() }, { label: 'MWG', gen: G.mwg }, { label: 'ΔG', gen: G.gibbs }, { label: 'RGT-Regel', gen: G.rgt }, { label: 'RGT-Geschichten', gen: G.rgtStory }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.reaktion) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.reaktion.filter(x => x.alt)), alt: 1, hide: 1 }],
  rechnen: [{ label: 'Osmose: Wohin fließt Wasser?', gen: () => Math.random() < .5 ? G.osmoDir() : G.tonic() }, { label: 'Löslichkeitsprodukt: Einheit & Fremdionen', gen: G.kspUnit, alt: 1 }, { label: 'n = m/M', gen: G.molar }, { label: 'Konzentration', gen: () => pick([G.conc, G.rcFraction, G.rcCyl])() }, { label: 'Mischen', gen: G.rcMix }, { label: 'Ionen & Ladungsbilanz', gen: () => pick([G.saltIons, G.rcCharge, G.rcCharge])(), alt: 1 }, { label: 'Molare Massen & Elementmassen', gen: () => pick([G.molarStem, G.rcElemMass, G.rcElemMass])(), alt: 1 }, { label: 'Verdünnen & Verdünnungsreihen', gen: () => pick([G.dilute, G.rcPctDilute, G.rcSerial, G.rcDrop, G.rcDrug, G.rcSerialMol])(), alt: 1 }, { label: 'Osmolarität & isoton', gen: () => pick([G.osmo, G.rcOsmoPct, G.rcIsoton, G.rcFromOsm])(), alt: 1 }, { label: 'Verbrennung & Stöchiometrie', gen: () => pick([G.stoich, G.rcBurn, G.rcBurn, G.rcEster])() }, { label: 'Gase', gen: () => pick([G.gas, G.rcGasLaw, G.rcGasRatio])() }, { label: 'Teilchenzahl', gen: () => pick([G.particles, G.rcAtoms, G.rcParticlesGL])() }, { label: 'Welche Lösung hat die höchste Osmolarität?', gen: G.osmoRank }, { label: 'Verhältnisformel', gen: G.rcFormula, alt: 1 }, { label: 'Löslichkeitsprodukt', gen: G.rcKsp, alt: 1 }, { label: 'Klinik: mg/dl, Proteine, Inulin', gen: () => pick([G.rcMgdl, G.rcProtein, G.rcInulin])(), alt: 1 }, { label: 'Drehwinkel-Mischungen', gen: G.rcRotation, alt: 1 }, { label: 'Lange Textaufgaben', gen: () => pick([G.rcSerial, G.rcStory, G.rcInulin, G.rcProtein, G.rcCyl, G.rcBurn])(), alt: 1 }, { label: 'Prozent', gen: G.percent }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.rechnen) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.rechnen.filter(x => x.alt)), alt: 1, hide: 1 }],
  saeure: [{ label: 'Stark oder schwach?', gen: G.sbStrong }, { label: 'Titration', gen: G.sbTitr }, { label: 'Ionenprodukt & Temperatur', gen: G.kwTemp, alt: 1 }, { label: 'Grenzfälle: H₂SO₄ & sehr verdünnt', gen: G.phLimit }, { label: 'Anionen-Namen', gen: G.anion }, { label: 'Wasserhärte & Seifen', gen: G.hardness }, { label: 'pH stark', gen: G.phStrong }, { label: 'pH schwach & Basen', gen: () => Math.random() < .5 ? G.phWeak() : G.weakBase() }, { label: 'Puffer', gen: () => pick([G.buffer, G.bufferPKB, G.bufferChoice, G.bufferPair])() }, { label: 'Puffer: pH/pOH aus K und Konzentrationen', gen: G.bufferPOH, alt: 1 }, { label: 'Puffer: Verhältnis & Stoffmengen', gen: () => pick([G.bufferScale, G.bufferAmounts])() }, { label: 'Puffer im Körper: Blut & Aminosäuren', gen: () => pick([G.colaBlood, G.aaPOH])() }, { label: 'Essigsäure + welche Lösung?', gen: G.acidMix }, { label: 'Starke Base: Stoffmenge & H₃O⁺', gen: () => pick([G.sbStrongBase, G.sbMassNaOH])() }, { label: 'Ammoniak: Menge für pH', gen: G.weakBaseAmount }, { label: 'Neutralisation', gen: () => pick([G.neutral, G.neutCompare, G.neutCompare])() }, { label: 'Mischen', gen: G.mixPH }, { label: 'Wasser zugeben', gen: () => Math.random() < .7 ? G.addWater() : G.phDil() }, { label: 'Salze & Ionen', gen: () => pick([G.saltIons, G.saltPH, G.saltFormula, G.saltOfAcid])() }, { label: 'Molare Massen', gen: G.molarStem }, { label: 'Teilchen zählen', gen: G.ionCount }, { label: 'Brønsted & Ampholyte', gen: () => pick([G.conj, G.ampholyt, G.bronsted, G.strongest])() }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.saeure) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.saeure.filter(x => x.alt)), alt: 1, hide: 1 }],
  redox: [{ label: 'Metallblech in Salzlösung', gen: G.metalSol, alt: 1 }, { label: 'Oxidationszahlen', gen: () => pick([G.oxz, G.oxSpecial, G.oxHighestEl])() }, { label: 'Galvanisches Element', gen: () => pick([G.galv, G.cellU, G.cellMax, G.cellFacts])() }, { label: 'Wer wird oxidiert?', gen: G.redoxWho }, { label: 'Oxidations- & Reduktionsmittel', gen: G.oxAgent, alt: 1 }, { label: 'Ist das Redox?', gen: G.isRedox, alt: 1 }, { label: 'Zersetzungsspannung', gen: G.decomp, alt: 1 }, { label: 'Elektrolyse & Korrosion', gen: () => pick([G.electroMetal, G.corrosion])(), alt: 1 }, { label: 'Volumenarbeit', gen: G.gasWork, alt: 1 }, { label: 'Edel oder unedel?', gen: G.unedel }, { label: 'Ion + Metall: größte Spannung', gen: G.ionMetal, alt: 1 }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.redox) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.redox.filter(x => x.alt)), alt: 1, hide: 1 }],
  organik: [{ label: 'Gruppen auswendig', gen: G.groupMem }, { label: 'Trivialnamen', gen: G.trivial }, { label: 'Planar? Reste zählen', gen: () => Math.random() < .5 ? G.planar() : G.reste(), alt: 1 }, { label: 'Aromaten', gen: G.aromMem }, { label: 'Moleküle benennen', gen: G.nameMol }, { label: 'Stoffklasse erkennen', gen: G.classMol }, { label: 'Was trifft zu?', gen: G.molFacts }, { label: 'Strukturformeln lesen', gen: G.condensed }, { label: 'Isomere zählen', gen: G.isoCount }, { label: 'Chiralität', gen: G.chiral }, { label: 'Reaktionstypen', gen: () => Math.random() < .6 ? G.rxType() : G.alcOx() }, { label: 'Oxidationszahlen am C', gen: () => Math.random() < .6 ? G.oxNumC() : G.oxHighest(), alt: 1 }, { label: 'Hybridisierung & Winkel', gen: G.hybrid, alt: 1 }, { label: 'Siedepunkte', gen: G.boil }, { label: 'Rechnen mit Molekülen', gen: G.orgCalc }, { label: 'Energie: Glucose & Photosynthese', gen: G.photoArea, alt: 1 }, { label: 'Verseifung & Rücktitration', gen: G.saponBack }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.organik) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.organik.filter(x => x.alt)), alt: 1, hide: 1 }],
  bio: [{ label: 'Zucker & Verknüpfungen', gen: G.sugarMem }, { label: 'Aminosäure-Gruppen', gen: G.aaClass }, { label: 'Peptide', gen: G.peptide }, { label: 'Fettsäuren', gen: G.fatty }, { label: 'Wissensfragen', gen: fromQuiz(QUIZ.bio) }, { label: 'Altfragen-Wissen', gen: fromQuiz(QUIZ.bio.filter(x => x.alt)), alt: 1, hide: 1 }]
};

// ================= Physik (eigene Aufgaben nach dem Textbook-Stoff) =================
const PG = {};
const U = (x, unit) => fmt(r3(x)) + (unit ? ' ' + unit : '');
const uniq = (right, arr, x, unit) => { const o = arr.filter(y => y !== right).filter((y, i, a) => a.indexOf(y) === i); if (x !== undefined) for (const f of [1.5, 3, 0.25, 2.5, 0.75, 4]) { if (o.length >= 4) break; const y = U(x * f, unit); if (y !== right && !o.includes(y)) o.push(y); } return o; };
const NAMES = ['Lena', 'Jonas', 'Mira', 'Paul', 'Sara', 'Tim', 'Emma', 'Noah'];
PG.kmh = () => {
  const v = pick([5, 10, 15, 20, 25, 30, 40, 50]);
  if (Math.random() < .5) {
    const r = U(v * 3.6, 'km/h');
    return LV(mc4(`Ein Rettungshubschrauber fliegt mit konstant ${v} m/s. Welcher Geschwindigkeit in km/h entspricht das?`, r, uniq(r, [U(v / 3.6, 'km/h'), U(v * 36, 'km/h'), U(v * 6, 'km/h'), U(v * 0.36, 'km/h'), U(v * 60, 'km/h')]), `m/s → km/h: <b>mal 3,6</b>. ${v} · 3,6 = ${U(v * 3.6, 'km/h')}.`), { lvl: 1 });
  }
  const k = v * 3.6, r = U(v, 'm/s'), nm = pick(NAMES);
  return LV(mc4(`${nm} fährt mit dem Rad zur Uni, braucht dafür 20 Minuten und hat ein Tempo von ${fmt(k)} km/h auf dem Tacho. Die Strecke führt an einem Park vorbei, in dem gerade ein Lauf mit 400 Teilnehmenden stattfindet. Wie schnell ist ${nm} in m/s?`, r, uniq(r, [U(k * 3.6, 'm/s'), U(k / 36, 'm/s'), U(k / 60, 'm/s'), U(k / 6, 'm/s'), U(k * 1000 / 60, 'm/s')]), `km/h → m/s: durch 3,6. ${fmt(k)} / 3,6 = ${fmt(v)} m/s. Fahrzeit und Lauf sind nur Ablenkung.`), { lvl: 2 });
};
PG.temp = () => {
  const t = pick([-73, -23, 27, 77, 127, 227]), K = t + 273;
  const mode = rnd(0, 2);
  if (mode === 0) { const r = U(K, 'K'); return mc4(`Welcher Temperatur in Kelvin entsprechen ${fmt(t)} °C?`, r, uniq(r, [U(t - 273, 'K'), U(t, 'K'), U(-K, 'K'), U(t + 237, 'K')]), `°C + 273 = K: ${fmt(t)} + 273 = ${K} K.`); }
  if (mode === 1) { const r = U(t, '°C'); return mc4(`Ein Gas hat eine Temperatur von ${K} K. Wie viel Grad Celsius sind das?`, r, uniq(r, [U(K + 273, '°C'), U(K, '°C'), U(-t, '°C'), U(K - 237, '°C')]), `K − 273 = °C: ${K} − 273 = ${fmt(t)} °C.`); }
  const f = pick([2, 3]), nk = K * f, r = U(nk - 273, '°C');
  return LV(mc4(`Die absolute Temperatur eines Gases bei ${fmt(t)} °C soll ${f === 2 ? 'verdoppelt' : 'verdreifacht'} werden. Auf welche Temperatur muss man es bringen?`, r, uniq(r, [U(t * f, '°C'), U(nk, '°C'), U(t + f * 273, '°C'), U((t + 273) * f + 273, '°C')]), `Absolute Temperatur heißt Kelvin: ${fmt(t)} °C = ${K} K. Mal ${f} = ${nk} K = ${fmt(nk - 273)} °C. Mit °C multiplizieren ist die Falle.`), { lvl: 2 });
};
const UNITS = [['Kraft', 'kg·m/s²', 'N'], ['Energie', 'kg·m²/s²', 'J'], ['Leistung', 'kg·m²/s³', 'W'], ['Druck', 'kg/(m·s²)', 'Pa'], ['Impuls', 'kg·m/s', 'N·s'], ['Beschleunigung', 'm/s²', ''], ['Ladung', 'A·s', 'C']];
PG.units = () => {
  const [g, si, n] = pick(UNITS), others = UNITS.filter(x => x[0] !== g);
  if (Math.random() < .5) return mc4(`Welche Größe hat die Einheit <b>${si}</b>?`, g, others.map(x => x[0]), `${si}${n ? ' = ' + n : ''} ist die Einheit der ${g}. Zerlegen hilft: N = kg·m/s², J = N·m, W = J/s, Pa = N/m².`);
  return mc4(`Wie lässt sich die Einheit der ${g} in SI-Basiseinheiten schreiben?`, si, others.map(x => x[1]), `${g}: ${si}${n ? ' (= ' + n + ')' : ''}. Über die Formel herleiten, zum Beispiel P = W/t → J/s → kg·m²/s³.`);
};
PG.unitTrick = () => {
  const E = pick([2, 4, 5, 8]) * 1000, q = pick([2, 4, 5]) * 1e-3, F = E * q;
  const r = U(F, 'N');
  return LV(mc4(`Eine geladene Kugel mit der Ladung ${fmt(q * 1000)} mC befindet sich in einem elektrischen Feld der Stärke ${fmt(E)} N/C. Welche Kraft wirkt auf sie? (Tipp: nur über die Einheiten lösbar.)`, r, uniq(r, [U(E / q, 'N'), U(q / E, 'N'), U(E * q * 1000, 'N'), U(E * q / 1000, 'N')]), `N/C · C = N, also F = ${fmt(E)} · ${fmt(q)} C = ${U(F, 'N')}. Achtung: mC = 10⁻³ C.`), { lvl: 2 });
};
PG.rad = () => {
  const m = rnd(0, 2);
  if (m === 0) { const [num, den] = pick([[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [1, 1], [3, 2]]); const d = 180 * num / den, r = U(d, '°'); return mc4(`Welchem Winkel in Grad entspricht ${num === 1 ? '' : num}π${den === 1 ? '' : '/' + den} rad?`, r, uniq(r, [U(d / 2, '°'), U(d * 2, '°'), U(360 * num / den * 2, '°'), U(90 * num / den, '°'), U(d + 90, '°')]), `π rad = 180°. Also ${num === 1 ? '' : num}π${den === 1 ? '' : '/' + den} = ${fmt(d)}°.`); }
  if (m === 1) { const d = pick([30, 45, 60, 90, 120, 180, 270]); const L = { 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 180: 'π', 270: '3π/2' }, all = Object.values(L); return mc4(`Wie viel rad sind ${d}°?`, L[d] + ' rad', all.filter(x => x !== L[d]).map(x => x + ' rad'), `Grad · π/180: ${d}° = ${L[d]} rad.`); }
  const us = pick([2, 3, 4, 5, 10]), w = Math.round(us * 2 * Math.PI), r = 'etwa ' + us + ' Umdrehungen pro Sekunde';
  return mc4(`Eine Zentrifuge dreht mit ${w} rad/s. Wie viele Umdrehungen pro Sekunde sind das ungefähr?`, r, uniq(r, [w, Math.round(w / 3.14), us * 2, Math.round(w * 6.3), Math.round(us * 60)].map(x => 'etwa ' + x + ' Umdrehungen pro Sekunde')), `Eine Umdrehung = 2π ≈ 6,3 rad. ${w} / 6,3 ≈ ${us}.`);
};
PG.accel = () => {
  const t = pick([4, 5, 6, 8, 10, 12]), a = pick([2, 3, 4, 5]), v = a * t, s = a * t * t / 2, nm = pick(['Ein Sportwagen', 'Ein Zug', 'Eine Motorradfahrerin', 'Ein Flugzeug auf der Startbahn']);
  const m = rnd(0, 2);
  if (m === 0) { const r = U(s, 'm'); return LV(mc4(`${nm} beschleunigt gleichmäßig aus dem Stand und erreicht nach ${t} s eine Geschwindigkeit von ${v} m/s. Welche Strecke wurde dabei zurückgelegt?`, r, uniq(r, [U(v * t, 'm'), U(s / 2, 'm'), U(v * t * 2, 'm'), U(v / t, 'm'), U(a * t, 'm')]), `Mittlere Geschwindigkeit = ${v}/2 = ${v / 2} m/s. s = ${v / 2} · ${t} = ${fmt(s)} m. ${v} · ${t} = ${v * t} m wäre die Falle.`), { lvl: 1 }); }
  if (m === 1) { const r = U(a, 'm/s²'); return mc4(`${nm} kommt in ${t} s von 0 auf ${fmt(v * 3.6)} km/h. Wie groß ist die mittlere Beschleunigung?`, r, uniq(r, [U(v * 3.6 / t, 'm/s²'), U(a * 2, 'm/s²'), U(a / 2, 'm/s²'), U(t / v, 'm/s²'), U(v, 'm/s²')]), `Erst umrechnen: ${fmt(v * 3.6)} km/h / 3,6 = ${v} m/s. a = ${v} / ${t} = ${a} m/s².`); }
  const r = U(s, 'm'); return LV(mc4(`${nm} bremst gleichmäßig mit ${a} m/s² von ${v} m/s bis zum Stillstand. Wie lang ist der Bremsweg?`, r, uniq(r, [U(v * t, 'm'), U(s * 2, 'm'), U(v * v / a, 'm'), U(v / a, 'm'), U(s / 2, 'm')]), `Bremszeit t = ${v}/${a} = ${t} s. Bremsweg = mittlere Geschwindigkeit · t = ${v / 2} · ${t} = ${fmt(s)} m (oder v²/(2a)).`), { lvl: 2 });
};
PG.fall = () => {
  const t = pick([1, 2, 3, 4, 5, 6]), h = 5 * t * t, v = 10 * t, m = rnd(0, 2);
  if (m === 0) { const r = U(h, 'm'); return mc4(`Ein Stein fällt ${t} s lang frei (g = 10 m/s², ohne Luftwiderstand). Welche Strecke legt er zurück?`, r, uniq(r, [U(10 * t * t, 'm'), U(v, 'm'), U(5 * t, 'm'), U(10 * t * t * t / 2, 'm'), U(h / 2, 'm')], h, 'm'), `h = ½·g·t² = 5 · ${t * t} = ${h} m.`); }
  if (m === 1) { const r = U(v, 'm/s'); return mc4(`Ein Apfel fällt aus ${h} m Höhe. Mit welcher Geschwindigkeit kommt er unten an (g = 10 m/s², ohne Luftwiderstand)?`, r, uniq(r, [U(h, 'm/s'), U(2 * h, 'm/s'), U(v / 2, 'm/s'), U(v * 2, 'm/s'), U(Math.sqrt(h) * 10, 'm/s')]), `v = √(2·g·h) = √(${20 * h}) = ${v} m/s. Oder: Fallzeit aus h = 5t² ist ${t} s, v = 10 · ${t}.`); }
  const r = U(t, 's'); return mc4(`Ein Schlüssel fällt aus ${h} m Höhe vom Balkon. Wie lange dauert der Fall (g = 10 m/s², ohne Luftwiderstand)?`, r, uniq(r, [U(h / 10, 's'), U(Math.sqrt(h), 's'), U(t * 2, 's'), U(h / 5, 's'), U(t * t, 's')], t, 's'), `h = 5·t² → t = √(${h}/5) = ${t} s.`);
};
PG.impulse = () => {
  const m1 = pick([1, 2, 3, 4]), m2 = pick([1, 2, 3, 5]), v1 = pick([2, 3, 4, 6]), v2 = pick([1, 2, 3, 4]);
  const p1 = m1 * v1, p2 = m2 * v2;
  if (Math.random() < .5) {
    const tot = p1 - p2, r = tot === 0 ? '0 kg·m/s' : U(Math.abs(tot), 'kg·m/s') + (tot > 0 ? ' in Richtung von Wagen A' : ' in Richtung von Wagen B');
    const w = [U(p1 + p2, 'kg·m/s') + ' in Richtung von Wagen A', U(p1 + p2, 'kg·m/s') + ' in Richtung von Wagen B', U(Math.abs(tot), 'kg·m/s') + (tot > 0 ? ' in Richtung von Wagen B' : ' in Richtung von Wagen A'), '0 kg·m/s', U(Math.abs(tot) / 2, 'kg·m/s') + ' in Richtung von Wagen A'];
    return LV(mc4(`Auf einer Luftkissenbahn fahren zwei Wagen frontal aufeinander zu. Wagen A (${m1} kg) fährt mit ${v1} m/s, Wagen B (${m2} kg) mit ${v2} m/s. Wie groß ist der Gesamtimpuls des Systems?`, r, uniq(r, w), `p<sub>A</sub> = ${p1}, p<sub>B</sub> = ${p2} kg·m/s. Gegenläufig: ein Vorzeichen negativ. ${p1} − ${p2} = ${tot}. ${tot === 0 ? 'Die Impulse heben sich auf.' : 'Der größere Impuls gibt die Richtung vor.'}`), { alt: 1, lvl: 2 });
  }
  const vn = p1 / (m1 + m2), r = U(vn, 'm/s');
  return LV(mc4(`Ein Wagen (${m1} kg) rollt mit ${v1} m/s auf einen stehenden Wagen (${m2} kg) und koppelt an. Wie schnell rollen beide danach weiter?`, r, uniq(r, [U(v1, 'm/s'), U(v1 / 2, 'm/s'), U(p1 / m2, 'm/s'), U(v1 * m2 / (m1 + m2), 'm/s'), U(p1, 'm/s')], vn, 'm/s'), `Impulserhaltung: ${m1} · ${v1} = (${m1} + ${m2}) · v → v = ${p1}/${m1 + m2} = ${U(vn, 'm/s')}.`), { alt: 1 });
};
PG.avg = () => {
  const [a, b] = pick([[30, 60], [40, 60], [60, 120], [20, 30], [50, 75]]), hm = 2 * a * b / (a + b), r = U(hm, 'km/h');
  return LV(mc4(`Ein Lieferwagen fährt eine Strecke hin mit ${a} km/h und auf derselben Strecke zurück mit ${b} km/h. Wie hoch ist die Durchschnittsgeschwindigkeit für Hin- und Rückweg?`, r, uniq(r, [U((a + b) / 2, 'km/h'), U(b - a, 'km/h'), U(a + b, 'km/h'), U(Math.sqrt(a * b), 'km/h')]), `Gleiche Strecken, aber verschiedene Zeiten. Beispiel Strecke ${fmt(a * b / 10)} km: Zeiten ${fmt(b / 10)} h und ${fmt(a / 10)} h, zusammen ${fmt(2 * a * b / 10)} km in ${fmt((a + b) / 10)} h = ${U(hm, 'km/h')}. Einfach mitteln (${fmt((a + b) / 2)}) ist falsch, weil man länger langsam fährt.`), { lvl: 3 });
};
PG.force = () => {
  const m = pick([2, 5, 10, 20, 50, 80, 1200]), a = pick([0.5, 2, 3, 4]), F = m * a;
  if (Math.random() < .5) { const r = U(F, 'N'); return mc4(`Welche Kraft ist nötig, um einen Körper der Masse ${fmt(m)} kg mit ${fmt(a)} m/s² zu beschleunigen?`, r, uniq(r, [U(m / a, 'N'), U(m * 10, 'N'), U(F * 10, 'N'), U(a / m, 'N'), U(m + a, 'N')]), `F = m · a = ${fmt(m)} · ${fmt(a)} = ${U(F, 'N')}.`); }
  const r = U(m * 10, 'N'); return mc4(`Wie groß ist ungefähr die Gewichtskraft eines Körpers mit ${fmt(m)} kg auf der Erde?`, r, uniq(r, [U(m, 'N'), U(m / 10, 'N'), U(m * 100, 'N'), U(m * 9.81 * 10, 'N')]), `F<sub>G</sub> = m · g ≈ ${fmt(m)} · 10 = ${U(m * 10, 'N')}.`);
};
PG.energy = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const f = pick([2, 3, 4, 0.5]), r = '×' + fmt(f * f); return mc4(`Die Geschwindigkeit eines Fahrzeugs ${f < 1 ? 'halbiert' : 'wird ' + f + '-mal so groß'}. Um welchen Faktor ändert sich seine Bewegungsenergie?`, r, uniq(r, ['×' + fmt(f), '×' + fmt(f * 2), '×' + fmt(f * f * f), '×' + fmt(Math.sqrt(f)), '×1']), `E<sub>kin</sub> = ½·m·v². Faktor ${fmt(f)} im Quadrat: ${fmt(f * f)}.`); }
  if (mode === 1) { const v = pick([2, 4, 6, 10, 20]), h = v * v / 20, r = U(h, 'm'); return LV(mc4(`Eine Schaukel ist unten ${v} m/s schnell. Wie hoch schwingt sie über den tiefsten Punkt, wenn man Reibung vernachlässigt (g = 10 m/s²)? Das Kind auf der Schaukel wiegt 30 kg.`, r, uniq(r, [U(v / 10, 'm'), U(v * v / 10, 'm'), U(h * 30, 'm'), U(v / 2, 'm'), U(v * v, 'm')]), `m·g·h = ½·m·v² → h = v²/(2g) = ${v * v}/20 = ${U(h, 'm')}. Die Masse kürzt sich, die 30 kg sind Ablenkung.`), { lvl: 2 }); }
  const m = pick([2, 4, 10, 50]), v = pick([2, 4, 6, 10]), E = m * v * v / 2, r = U(E, 'J');
  return mc4(`Welche Bewegungsenergie hat ein Körper mit ${m} kg bei ${v} m/s?`, r, uniq(r, [U(m * v, 'J'), U(m * v * v, 'J'), U(m * v / 2, 'J'), U(E * 10, 'J')]), `E = ½ · ${m} · ${v * v} = ${U(E, 'J')}.`);
};
PG.power = () => {
  const m = pick([100, 150, 200, 250, 300]), h = pick([2, 3, 4, 5]), t = pick([2, 4, 5, 10]), eta = pick([0.4, 0.5, 0.6, 0.8]);
  const W = m * 10 * h, P = W / t, Pin = P / eta, mode = rnd(0, 2);
  if (mode === 0) { const r = U(Pin, 'W'); return LV(mc4(`Eine Hebebühne hebt ein Motorrad mit ${m} kg in ${t} s um ${h} m an. Ihr Wirkungsgrad beträgt ${fmt(eta * 100)} %. Wie groß ist ihre Aufnahmeleistung?`, r, uniq(r, [U(P, 'W'), U(P * eta, 'W'), U(W, 'W'), U(W / eta, 'W'), U(Pin / 10, 'W')]), `Hubarbeit ${m}·10·${h} = ${fmt(W)} J, Hubleistung ${fmt(W)}/${t} = ${U(P, 'W')}. Das ist <b>nach</b> der Umwandlung. Aufnahme · ${fmt(eta)} = ${fmt(P)} → Aufnahme = ${U(Pin, 'W')}.`), { lvl: 2 }); }
  if (mode === 1) { const Pi = Math.round(Pin / 100) * 100, e2 = P / Pi; const r = fmt(Math.round(e2 * 100)) + ' %'; return LV(mc4(`Ein Kran mit ${fmt(Pi)} W Aufnahmeleistung hebt ${m} kg in ${t} s um ${h} m. Welchen Wirkungsgrad hat er?`, r, uniq(r, [fmt(Math.round(100 - e2 * 100)) + ' %', fmt(Math.round(Pi / P * 100)) + ' %', fmt(Math.round(W / Pi * 100)) + ' %', fmt(Math.round(e2 * 50)) + ' %', fmt(Math.round(e2 * 100) + 10) + ' %', fmt(Math.round(e2 * 100) - 10) + ' %']), `Hubleistung = ${m}·10·${h}/${t} = ${U(P, 'W')}. η = ${fmt(P)}/${fmt(Pi)} ≈ ${r}.`), { lvl: 2 }); }
  const lps = pick([2, 5, 10]), d = pick([4, 6, 8, 10]), Pw = lps * 10 * d, Pe = Pw / eta, r = U(Pe, 'W');
  return LV(mc4(`Eine Pumpe mit einem Wirkungsgrad von ${fmt(eta * 100)} % fördert jede Sekunde ${lps} l Wasser aus einem ${d} m tiefen Brunnen. Welche elektrische Leistung nimmt sie auf?`, r, uniq(r, [U(Pw, 'W'), U(Pw * eta, 'W'), U(Pe * 10, 'W'), U(lps * d / eta, 'W'), U(Pe / 10, 'W')]), `${lps} l Wasser = ${lps} kg. Hubleistung = ${lps}·10·${d} = ${U(Pw, 'W')} (nach der Umwandlung). Elektrisch: ${fmt(Pw)}/${fmt(eta)} = ${U(Pe, 'W')}.`), { lvl: 2 });
};
PG.pressure = () => {
  if (Math.random() < .5) { const m = pick([50, 60, 80, 100]), A = pick([0.02, 0.05, 0.1, 0.2]), p = m * 10 / A, r = U(p, 'Pa'); return mc4(`Eine Person mit ${m} kg steht auf Skiern mit zusammen ${fmt(A * 1e4)} cm² Auflagefläche. Welchen Druck übt sie auf den Schnee aus?`, r, uniq(r, [U(m / A, 'Pa'), U(m * 10 * A, 'Pa'), U(p / 100, 'Pa'), U(p * 100, 'Pa'), U(m * 10 / (A * 1e4), 'Pa')]), `F = ${m * 10} N, A = ${fmt(A * 1e4)} cm² = ${fmt(A)} m². p = ${m * 10}/${fmt(A)} = ${U(p, 'Pa')}.`); }
  const d = pick([10, 20, 30, 40, 50]), tot = d / 10 + 1, r = U(tot, 'bar');
  return LV(mc4(`Eine Taucherin ist in ${d} m Tiefe. Wie groß ist dort der Gesamtdruck ungefähr (Luftdruck 1 bar)?`, r, uniq(r, [U(d / 10, 'bar'), U(d, 'bar'), U(tot + 1, 'bar'), U(d / 100 + 1, 'bar')]), `Alle 10 m Wasser ≈ 1 bar: ${d / 10} bar + 1 bar Luft = ${U(tot, 'bar')}.`), { lvl: 1 });
};
PG.lever = () => {
  const m1 = pick([30, 40, 50, 60]), m2 = pick([20, 25, 40, 75, 80]), r1 = pick([1, 1.2, 1.5, 2]);
  if (m1 === m2) return PG.lever();
  const r2 = m1 * r1 / m2, r = U(r2, 'm');
  if (Math.random() < .6) return mc4(`Auf einer Wippe sitzt ein Kind mit ${m1} kg ${fmt(r1)} m vom Drehpunkt entfernt. Wie weit vom Drehpunkt muss sich ein Kind mit ${m2} kg auf die andere Seite setzen, damit die Wippe im Gleichgewicht ist?`, r, uniq(r, [U(m2 * r1 / m1, 'm'), U(r1, 'm'), U(r1 + r2, 'm'), U(r2 * 2, 'm'), U(m1 / m2, 'm')]), `F₁·r₁ = F₂·r₂ → ${m1}·${fmt(r1)} = ${m2}·r₂ → r₂ = ${U(r2, 'm')}. g kürzt sich heraus.`);
  const L = pick([20, 25, 40, 50]), F = pick([20, 40, 50, 100]), M = F * L / 100, r3_ = U(M, 'N·m');
  return mc4(`Mit einem ${L} cm langen Schraubenschlüssel zieht man am Ende senkrecht mit ${F} N. Welches Drehmoment entsteht an der Schraube?`, r3_, uniq(r3_, [U(F * L, 'N·m'), U(F / L, 'N·m'), U(M * 10, 'N·m'), U(M / 2, 'N·m')]), `M = F·r = ${F} N · ${fmt(L / 100)} m = ${r3_}.`);
};
PG.pulley = () => {
  const n = pick([2, 2, 3, 4]), m = pick([20, 40, 50, 60, 80, 120]), F = m * 10 / n, extra = Math.random() < .5;
  if (Math.random() < .55) {
    const r = U(F, 'N');
    const desc = n === 2 ? 'einer festen Rolle an der Decke und einer losen Rolle, an der die Last hängt' : `${n === 3 ? 'drei' : 'vier'} Seilstücken, an denen die lose Rollenkombination mit der Last hängt`;
    return LV(mc4(`Ein Flaschenzug besteht aus ${desc}.${extra ? ' Das Zugseil wird zusätzlich über eine feste Rolle am Boden umgelenkt, damit man nach oben ziehen kann.' : ''} Welche Kraft braucht man, um eine Last von ${m} kg langsam anzuheben (g = 10 m/s², Rollen masselos)?`, r, uniq(r, [U(m * 10, 'N'), U(m * 10 / (n + 1), 'N'), U(m * 10 / (n * 2), 'N'), U(m * 10 * n, 'N'), U(m / n, 'N')]), `Die Last hängt an ${n} Seilstücken → ${m * 10} N / ${n} = ${r}.${extra ? ' Die Umlenkrolle am Boden ändert nur die Richtung, nicht die Kraft.' : ''} Nicht die Rollen zählen, sondern die tragenden Seilstücke.`), { alt: 1, lvl: extra ? 2 : 1 });
  }
  const s = pick([20, 30, 40, 60, 80]), up = s / n, r = U(up, 'cm');
  return LV(mc4(`Bei einem Flaschenzug, der die Kraft auf 1/${n} verringert, wird das Zugseil um ${s} cm nach unten gezogen. Um welche Strecke hebt sich die Last?`, r, uniq(r, [U(s * n, 'cm'), U(s, 'cm'), U(s / (n + 1), 'cm'), U(s / (2 * n), 'cm')]), `Kraft geteilt durch ${n} heißt Seilweg mal ${n}. Umgekehrt hebt sich die Last nur ${s}/${n} = ${r}.`), { alt: 1, lvl: 2 });
};
PG.density = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const V = pick([1, 2, 4, 5]), frac = pick([0.3, 0.4, 0.6, 0.7, 0.8]), m = V * frac, r = fmt(frac * 100) + ' %'; return mc4(`Ein Holzklotz hat ein Volumen von ${V} l und eine Masse von ${fmt(m * 1000)} g. Welcher Anteil seines Volumens liegt beim Schwimmen in Wasser unter der Oberfläche?`, r, uniq(r, [fmt(100 - frac * 100) + ' %', fmt(frac * 50) + ' %', '100 %', fmt(m * 100) + ' %', fmt(Math.min(99, frac * 100 + 20)) + ' %']), `ρ = ${fmt(m)} kg / ${V} l = ${fmt(frac)} kg/l. Eintauchanteil = ρ<sub>Holz</sub>/ρ<sub>Wasser</sub> = ${r}.`); }
  if (mode === 1) { const m = pick([70, 75, 80, 90]), V = m - pick([3, 5, 8, 10]), net = (m - V) * 10, r = U(net, 'N'); return LV(mc4(`Ein Taucher mit ${m} kg Masse (inklusive Ausrüstung) hat ein Volumen von ${V} l. Welche Kraft zieht ihn im Wasser insgesamt nach unten?`, r, uniq(r, [U(m * 10, 'N'), U(V * 10, 'N'), U(m - V, 'N'), U((m + V) * 10, 'N'), U(net / 10, 'N')]), `Gewicht ${m * 10} N, Auftrieb = Gewicht von ${V} l Wasser = ${V * 10} N. Netto ${r} nach unten.`), { lvl: 2 }); }
  const V = pick([100, 200, 250, 500]), rho = pick([2.7, 4.5, 7.9, 8.9]), m = V * rho, shown = (m - V) / 1000 * 10, r = U(shown, 'N');
  return LV(mc4(`Ein Metallstück mit ${V} cm³ Volumen und einer Dichte von ${fmt(rho)} g/cm³ hängt an einer Federwaage und wird vollständig in Wasser getaucht. Was zeigt die Federwaage an (g = 10 m/s²)?`, r, uniq(r, [U(m / 1000 * 10, 'N'), U(V / 1000 * 10, 'N'), U((m + V) / 1000 * 10, 'N'), U(shown * 10, 'N'), U(m / 1000, 'N')]), `Masse = ${fmt(V)} · ${fmt(rho)} = ${fmt(m)} g → ${U(m / 100, 'N')}. Auftrieb: ${V} cm³ Wasser = ${V} g → ${U(V / 100, 'N')}. Anzeige = ${r}.`), { lvl: 3 });
};
PG.centri = () => {
  const mode = rnd(0, 2);
  if (mode === 0) {
    const fm = pick([1, 2, 3]), fv = pick([0.5, 1, 2, 3]), fr = pick([0.25, 0.5, 2, 4]), tot = fm * fv * fv / fr, r = '×' + fmt(tot);
    if (fm === 1 && fv === 1) return PG.centri();
    const d = x => x === 1 ? null : x < 1 ? (x === 0.5 ? 'halbiert' : 'geviertelt') : (x === 2 ? 'verdoppelt' : x === 3 ? 'verdreifacht' : 'vervierfacht');
    const parts = [d(fm) && `die Masse ${d(fm)}`, d(fv) && `die Geschwindigkeit ${d(fv)}`, d(fr) && `der Radius ${d(fr)}`].filter(Boolean);
    return LV(mc4(`Wie ändert sich die Zentripetalkraft, wenn sich gleichzeitig ${parts.join(', ').replace(/, ([^,]*)$/, ' und $1')}?`, r, uniq(r, ['×' + fmt(fm * fv / fr), '×' + fmt(fm * fv * fv * fr), '×' + fmt(fm * fv * fv), '×' + fmt(tot * 2), '×' + fmt(tot / 2)]), `F = m·v²/r → ${fmt(fm)} · ${fmt(fv)}² / ${fmt(fr)} = ${fmt(tot)}.`), { lvl: 2 });
  }
  const m = pick([50, 60, 80]), v = pick([10, 15, 20]), dia = pick([10, 20, 40]), rad = dia / 2, F = m * v * v / rad, useKmh = mode === 2;
  const r = U(F, 'N');
  return LV(mc4(`Ein Achterbahnwagen fährt durch einen kreisförmigen Looping mit ${dia} m <b>Durchmesser</b>, oben mit ${useKmh ? fmt(v * 3.6) + ' km/h' : v + ' m/s'}. Wie groß ist die Zentripetalkraft auf eine ${m} kg schwere Person?`, r, uniq(r, [U(m * v * v / dia, 'N'), U(m * v / rad, 'N'), U(F * 2, 'N'), useKmh ? U(m * (v * 3.6) ** 2 / rad, 'N') : U(m * v * v, 'N'), U(v * v / rad, 'N')]), `${useKmh ? `${fmt(v * 3.6)} km/h / 3,6 = ${v} m/s. ` : ''}Radius = ${dia}/2 = ${rad} m. F = ${m} · ${v * v} / ${rad} = ${r}.`), { lvl: useKmh ? 3 : 2 });
};
PG.vector = () => {
  const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), mode = rnd(0, 1);
  if (mode === 0) { const r = U(c, 'N'); return mc4(`Zwei Hunde ziehen an einem Spielzeug: einer mit ${a} N nach Norden, der andere mit ${b} N nach Osten. Wie groß ist die resultierende Kraft?`, r, uniq(r, [U(a + b, 'N'), U(b - a, 'N'), U(a * b, 'N'), U((a + b) / 2, 'N')]), `Rechter Winkel → Pythagoras: √(${a * a} + ${b * b}) = ${c} N.`); }
  const F1 = pick([10, 12, 20]), F2 = pick([4, 5, 6]), F3 = pick([2, 3, 4]), res = F1 - F2 - F3, r = U(res, 'N') + ' nach vorn';
  return mc4(`Ein Schlitten wird mit ${F1} N nach vorn gezogen. Gleichzeitig bremsen Reibung mit ${F2} N und Gegenwind mit ${F3} N, beide genau entgegen der Fahrtrichtung. Wie groß ist die resultierende Kraft?`, r, uniq(r, [U(F1 + F2 + F3, 'N') + ' nach vorn', U(F1 - F2, 'N') + ' nach vorn', U(res, 'N') + ' nach hinten', U(F2 + F3, 'N') + ' nach hinten']), `Auf einer Linie: Gegenrichtung abziehen. ${F1} − ${F2} − ${F3} = ${res} N nach vorn.`);
};
PG.throw = () => {
  if (Math.random() < .6) { const t = pick([2, 3, 4, 5]), h = 5 * t * t, v = pick([5, 10, 15, 20]), x = v * t, r = U(x, 'm'); return LV(mc4(`Von einer ${h} m hohen Klippe wird ein Stein waagerecht mit ${v} m/s weggeworfen. In welcher Entfernung vom Fuß der Klippe schlägt er auf (g = 10 m/s², ohne Luftwiderstand)?`, r, uniq(r, [U(v * h / 10, 'm'), U(h, 'm'), U(v * t * 2, 'm'), U(v * Math.sqrt(h), 'm'), U(x / 2, 'm')]), `Fallzeit nur aus der Höhe: ${h} = 5·t² → t = ${t} s. Weite = ${v} · ${t} = ${r}.`), { lvl: 2 }); }
  const v = pick([10, 20, 30, 40]), h = v * v / 20, r = U(h, 'm');
  return mc4(`Ein Ball wird mit ${v} m/s senkrecht nach oben geworfen. Welche Höhe erreicht er (g = 10 m/s², ohne Luftwiderstand)?`, r, uniq(r, [U(v * v / 10, 'm'), U(v, 'm'), U(v / 10, 'm'), U(h * 2, 'm'), U(v * v, 'm')]), `½·v² = g·h → h = ${v * v}/20 = ${r}. Steigzeit wäre ${v / 10} s.`);
};
// --- Physik Teil 2: Wellen, Strahlung, Akustik, Wärme, Strom, Optik ---
PG.period = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const f = pick([2, 4, 5, 8, 20, 25, 50]), r = U(1000 / f, 'ms'); return mc4(`Eine Stimmgabel schwingt mit ${f} kHz. Wie lange dauert eine Schwingung?`, r, uniq(r, [U(f, 'ms'), U(1 / f, 'ms'), U(1000 * f, 'ms'), U(100 / f, 'ms')], 1000 / f, 'ms'), `T = 1/f = 1/(${f}·10³ Hz) = ${fmt(r3(1 / f))}·10⁻³ s = ${r}.`); }
  if (mode === 1) { const T = pick([2, 4, 5, 8, 10, 20, 25, 40]), r = U(1000 / T, 'Hz'); return mc4(`Eine Membran braucht für eine volle Schwingung ${T} ms. Wie groß ist ihre Frequenz?`, r, uniq(r, [U(T, 'Hz'), U(1 / T, 'Hz'), U(T * 1000, 'Hz'), U(100 / T, 'Hz')], 1000 / T, 'Hz'), `f = 1/T = 1/(${T}·10⁻³ s) = ${r}. Millisekunden erst in Sekunden umrechnen.`); }
  const f = pick([170, 340, 680, 850, 1700]), c = 340, r = U(c / f, 'm');
  return LV(mc4(`Ein Ton mit ${f} Hz breitet sich in Luft aus (c = ${c} m/s). Ein Mikrofon steht 12 m entfernt, der Raum ist 20 °C warm. Wie groß ist die Wellenlänge?`, r, uniq(r, [U(f / c, 'm'), U(c * f, 'm'), U(12 * f / c, 'm'), U(c / f / 2, 'm')], c / f, 'm'), `λ = c/f = ${c}/${f} = ${r}. Abstand und Temperatur sind Ablenkung.`), { lvl: 2 });
};
PG.spring = () => {
  const D = pick([100, 200, 250, 400, 500]), m = pick([2, 4, 5, 8, 10]), F = m * 10, s = F / D;
  if (Math.random() < .5) { const r = U(s * 100, 'cm'); return mc4(`An eine Feder mit der Federkonstante ${D} N/m wird ein ${m} kg schwerer Körper gehängt (g = 10 m/s²). Um wie viel dehnt sich die Feder?`, r, uniq(r, [U(m / D * 100, 'cm'), U(D / F * 100, 'cm'), U(s * 10, 'cm'), U(s * 1000, 'cm')], s * 100, 'cm'), `F = m·g = ${F} N. s = F/D = ${F}/${D} = ${fmt(r3(s))} m = ${r}.`); }
  const s2 = pick([2, 4, 5, 10]), D2 = F / (s2 / 100), r = U(D2, 'N/m');
  return mc4(`Ein Gewicht von ${m} kg dehnt eine Feder um ${s2} cm (g = 10 m/s²). Wie groß ist die Federkonstante?`, r, uniq(r, [U(F / s2, 'N/m'), U(m / (s2 / 100), 'N/m'), U(F * s2 / 100, 'N/m'), U(D2 * 10, 'N/m')], D2, 'N/m'), `D = F/s = ${F} N / ${fmt(s2 / 100)} m = ${r}. cm in m umrechnen!`);
};
const NM = [[400, 'violett'], [500, 'grün'], [600, 'orange'], [750, 'rot (Grenze zu IR)'], [300, 'UV']];
PG.light = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const [l] = pick(NM), f = 3e8 / (l * 1e-9), m = f / 1e14, r = fmt(r3(m)) + '·10¹⁴ Hz'; const d = [fmt(r3(m * 10)) + '·10¹⁴ Hz', fmt(r3(m / 10)) + '·10¹⁴ Hz', fmt(r3(l / 3)) + '·10¹⁴ Hz', fmt(r3(m)) + '·10⁹ Hz', fmt(r3(m * 2)) + '·10¹⁴ Hz']; return LV(mc4(`Ein Laserpointer sendet Licht mit ${l} nm Wellenlänge aus (c = 3·10⁸ m/s). Welche Frequenz hat das Licht?`, r, uniq(r, d), `f = c/λ = 3·10⁸ / (${l}·10⁻⁹) = ${r}. Nanometer = 10⁻⁹ m.`), { lvl: 2 }); }
  if (mode === 1) { const k = pick([2, 3, 4]), up = Math.random() < .5, r = up ? 'auf das ' + k + '-Fache' : 'auf 1/' + k; const all = ['auf das ' + k + '-Fache', 'auf 1/' + k, 'bleibt gleich', 'auf das ' + k * k + '-Fache', 'auf 1/' + k * k]; return mc4(`Die ${up ? 'Wellenlänge' : 'Frequenz'} einer elektromagnetischen Welle wird ${up ? 'auf 1/' + k + ' verkleinert' : 'durch ' + k + ' geteilt'}. Wie ändert sich die Energie eines Photons?`, r, all.filter(x => x !== r), `E = h·f = h·c/λ. ${up ? 'λ kleiner → f größer → E größer, ' : 'f kleiner → E kleiner, '}linear: ${r}.`); }
  const order = ['Radiowellen', 'Mikrowellen', 'Infrarot', 'sichtbares Licht', 'UV-Strahlung', 'Röntgenstrahlung', 'Gammastrahlung'];
  const i = rnd(0, 5), j = rnd(i + 1, 6), hi = Math.random() < .5;
  const set = shuffle(order.slice()).filter(x => x !== order[i] && x !== order[j]).slice(0, 3);
  const cand = [order[i], order[j], ...set], best = cand.reduce((a, b) => (order.indexOf(b) > order.indexOf(a)) === hi ? b : a);
  return mc4(`Welche dieser Strahlungen hat die ${hi ? 'höchste Frequenz' : 'größte Wellenlänge'}?`, best, cand.filter(x => x !== best), `Reihenfolge nach steigender Frequenz (fallender Wellenlänge): ${order.join(' → ')}.`);
};
PG.pegel = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const [k, dB] = pick([[10, 10], [100, 20], [1000, 30], [2, 3], [10000, 40]]), r = '+' + dB + ' dB'; return mc4(`Die Schallintensität einer Maschine steigt auf das ${k}-Fache. Um wie viel steigt der Schallpegel?`, r, uniq(r, ['+' + dB * 2 + ' dB', '+' + k + ' dB', '+' + (dB / 2) + ' dB', '+' + k * 10 + ' dB']), `Intensität: Faktor 10 = +10 dB, Faktor 2 = +3 dB. ${k}-fach → ${r}.`); }
  if (mode === 1) { const [k, dB] = pick([[10, 20], [100, 40], [2, 6]]), r = '+' + dB + ' dB'; return LV(mc4(`Der Schall<b>druck</b> an einem Konzertplatz steigt auf das ${k}-Fache. Um wie viel steigt der Pegel?`, r, uniq(r, ['+' + dB / 2 + ' dB', '+' + k + ' dB', '+' + dB * 2 + ' dB', '+' + k * 10 + ' dB']), `Schalldruck zählt doppelt (Intensität ~ Druck²): Faktor 10 im Druck = +20 dB, Faktor 2 = +6 dB. → ${r}.`), { lvl: 2 }); }
  const L = pick([60, 70, 80, 90]), [n, dB] = pick([[10, 10], [100, 20], [1000, 30], [2, 3]]), r = U(L + dB, 'dB');
  return LV(mc4(`Ein Sänger erreicht ${L} dB. Wie laut sind ${n} gleich laut singende Personen zusammen?`, r, uniq(r, [U(L * n, 'dB'), U(L + n, 'dB'), U(L + 2 * dB, 'dB'), U(L, 'dB')]), `Gleiche Quellen: Intensitäten addieren sich. ${n}-fache Intensität = +${dB} dB → ${r}. Pegel nie einfach multiplizieren.`), { alt: 1, lvl: 2 });
};
PG.medium = () => {
  const f = pick([200, 400, 500, 1000]), lw = 1500 / f, r = U(lw, 'm');
  return LV(mc4(`Ein Ton mit ${f} Hz tritt aus der Luft (340 m/s) ins Wasser (1500 m/s) über. Wie groß ist die Wellenlänge im Wasser?`, r, uniq(r, [U(340 / f, 'm'), U(f / 1500, 'm'), U(1500 * f, 'm'), U(lw * 340 / 1500, 'm')], lw, 'm'), `Beim Übergang bleibt die <b>Frequenz</b> gleich, nur c und λ ändern sich. λ = 1500/${f} = ${r}.`), { lvl: 2 });
};
PG.heat = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const m = pick([0.5, 1, 2, 4]), dT = pick([10, 20, 25, 50]), Q = 4.2 * m * dT, r = U(Q, 'kJ'); return mc4(`Wie viel Wärme braucht man, um ${fmt(m)} kg Wasser von ${20} °C auf ${20 + dT} °C zu erwärmen (c = 4,2 kJ/(kg·K))?`, r, uniq(r, [U(4.2 * m * (20 + dT), 'kJ'), U(4.2 * dT, 'kJ'), U(Q * 1000, 'kJ'), U(Q / m / m, 'kJ')], Q, 'kJ'), `Q = c·m·ΔT = 4,2 · ${fmt(m)} · ${dT} = ${r}. ΔT in °C und K ist gleich.`); }
  if (mode === 1) { const m = pick([2, 4, 5]), c = pick([400, 500, 800]), Q = pick([4, 8, 10]) * 1000, dT = Q / (c * m), r = U(dT, 'K'); return mc4(`Einem ${m} kg schweren Metallblock (c = ${c} J/(kg·K)) werden ${fmt(Q / 1000)} kJ Wärme zugeführt. Um wie viel steigt seine Temperatur?`, r, uniq(r, [U(Q / c, 'K'), U(Q / m, 'K'), U(c * m / Q, 'K'), U(dT * 1000, 'K')], dT, 'K'), `ΔT = Q/(c·m) = ${fmt(Q)} / (${c}·${m}) = ${r}.`); }
  const P = pick([1000, 2000]), m = pick([1, 2]), dT = pick([60, 80]), eta = pick([0.8, 1]), Q = 4200 * m * dT, t = Q / (P * eta), r = U(t, 's');
  return LV(mc4(`Ein Wasserkocher mit ${P} W erhitzt ${m} l Wasser um ${dT} K. ${eta < 1 ? 'Nur 80 % der Leistung kommen im Wasser an.' : 'Verluste werden vernachlässigt.'} Wie lange dauert das (c = 4200 J/(kg·K))?`, r, uniq(r, [U(Q / P, 's'), U(Q * eta / P, 's'), U(Q / P / 60, 's'), U(t * 2, 's')], t, 's'), `Q = 4200·${m}·${dT} = ${fmt(Q)} J. t = Q/(P${eta < 1 ? '·0,8' : ''}) = ${r}.`), { lvl: eta < 1 ? 3 : 2 });
};
PG.gas = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const d = pick([10, 20, 30, 40]), p = 1 + d / 10, V = pick([0.5, 1, 2]), r = U(V * p, 'l'); return LV(mc4(`Ein Taucher füllt in ${d} m Tiefe einen Ballon mit ${fmt(V)} l Luft und lässt ihn aufsteigen. Welches Volumen hat er an der Oberfläche (Temperatur konstant, 10 m Wasser ≈ 1 bar)?`, r, uniq(r, [U(V * d / 10, 'l'), U(V / p, 'l'), U(V * (d + 1), 'l'), U(V, 'l')], V * p, 'l'), `In ${d} m herrschen ${fmt(p)} bar (1 bar Luft + ${d / 10} bar Wasser). Boyle: p·V = konst. → ${fmt(V)} · ${fmt(p)} = ${r}.`), { lvl: 2 }); }
  if (mode === 1) { const T1 = pick([27, 127, -73]), K1 = T1 + 273, V1 = pick([2, 3, 6]), K2 = K1 * pick([1.5, 2]), V2 = V1 * K2 / K1, r = U(V2, 'l'); return LV(mc4(`Ein Gas nimmt bei ${T1} °C und konstantem Druck ${V1} l ein. Es wird auf ${fmt(K2 - 273)} °C erwärmt. Welches Volumen hat es dann?`, r, uniq(r, [U(V1 * (K2 - 273) / T1, 'l'), U(V1 * K1 / K2, 'l'), U(V1 + (K2 - K1) / 100, 'l'), U(V1, 'l')], V2, 'l'), `Isobar: V/T = konst., T in Kelvin! ${T1} °C = ${K1} K, ${fmt(K2 - 273)} °C = ${fmt(K2)} K. V = ${V1} · ${fmt(K2)}/${K1} = ${r}.`), { lvl: 2 }); }
  const p1 = pick([1, 2, 3]), k = pick([2, 3, 4]), r = U(p1 * k, 'bar');
  return mc4(`Eine Spritze mit ${p1} bar wird bei gleicher Temperatur auf 1/${k} ihres Volumens zusammengedrückt. Wie groß ist der Druck dann?`, r, uniq(r, [U(p1 / k, 'bar'), U(p1 + k, 'bar'), U(p1 * k * k, 'bar'), U(p1, 'bar')], p1 * k, 'bar'), `Boyle-Mariotte: p·V = konst. Volumen 1/${k} → Druck ×${k} = ${r}.`);
};
PG.ohm = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const R = pick([2, 3, 4, 5, 8]), I = pick([2, 3, 6]), r = U(R * I, 'V'); return mc4(`Durch einen Widerstand von ${R} Ω fließen ${I} A. Welche Spannung liegt an?`, r, uniq(r, [U(R / I, 'V'), U(I / R, 'V'), U(R + I, 'V'), U(R * I * I, 'V')], R * I, 'V'), `U = R·I = ${R} · ${I} = ${r}.`); }
  if (mode === 1) { const n = pick([500, 2000, 5000]), t = pick([2, 4, 5]), I = n * 1.6e-19 / t, m = I / 1e-17, r = fmt(r3(m)) + '·10⁻¹⁷ A'; return LV(mc4(`In ${t} s fließen ${n} Elektronen durch einen Leiterquerschnitt (e = 1,6·10⁻¹⁹ C). Wie groß ist die Stromstärke?`, r, uniq(r, [fmt(r3(m * t * t)) + '·10⁻¹⁷ A', fmt(r3(m * 10)) + '·10⁻¹⁷ A', fmt(r3(n / t)) + ' A', fmt(r3(m / 10)) + '·10⁻¹⁷ A', fmt(r3(m * 2)) + '·10⁻¹⁷ A']), `I = Q/t = ${n} · 1,6·10⁻¹⁹ C / ${t} s = ${r}.`), { lvl: 2 }); }
  const U0 = pick([6, 12, 24]), R = pick([2, 3, 4, 6]), k = pick([2, 3]), r = U(U0 * k / R, 'A');
  return mc4(`An einem ohmschen Widerstand liegen ${U0} V, es fließen ${fmt(r3(U0 / R))} A. Die Spannung wird ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. Welcher Strom fließt jetzt?`, r, uniq(r, [U(U0 / R, 'A'), U(U0 / R / k, 'A'), U(U0 * k * k / R, 'A'), U(U0 * k, 'A')], U0 * k / R, 'A'), `Ohmscher Widerstand: R bleibt gleich (${R} Ω). I ~ U → ×${k} = ${r}.`);
};
PG.circuit = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const a = pick([2, 4, 5, 10]), b = pick([3, 6, 8, 12]), c = pick([1, 4, 7]), r = U(a + b + c, 'Ω'); return mc4(`Drei Widerstände mit ${a} Ω, ${b} Ω und ${c} Ω sind in Reihe geschaltet. Wie groß ist der Gesamtwiderstand?`, r, uniq(r, [U(1 / (1 / a + 1 / b + 1 / c), 'Ω'), U(a * b * c, 'Ω'), U((a + b + c) / 3, 'Ω')], a + b + c, 'Ω'), `Reihe: einfach addieren. ${a} + ${b} + ${c} = ${r}.`); }
  const [a, b] = pick([[12, 6], [6, 3], [20, 30], [10, 10], [4, 12], [60, 30]]), par = a * b / (a + b);
  if (mode === 1) { const s = pick([4, 6, 10]), R = par + s, r = U(R, 'Ω'); return LV(mc4(`Zwei Widerstände (${a} Ω und ${b} Ω) sind parallel geschaltet; dazu liegt ein ${s}-Ω-Widerstand in Reihe. Wie groß ist der Gesamtwiderstand?`, r, uniq(r, [U(a + b + s, 'Ω'), U(1 / (1 / a + 1 / b + 1 / s), 'Ω'), U((a + b) / 2 + s, 'Ω'), U(par, 'Ω')], R, 'Ω'), `Parallel: ${a}·${b}/(${a}+${b}) = ${fmt(r3(par))} Ω. Plus ${s} Ω in Reihe = ${r}.`), { lvl: 2 }); }
  const U0 = pick([12, 24, 40, 60]), Ia = U0 / a, Ib = U0 / b, r = U(Ia + Ib, 'A');
  return LV(mc4(`An eine ${U0}-V-Quelle sind ${a} Ω und ${b} Ω parallel angeschlossen. Wie groß ist der Strom aus der Quelle?`, r, uniq(r, [U(U0 / (a + b), 'A'), U(Ia, 'A'), U(U0 / ((a + b) / 2), 'A'), U(Ib, 'A')], Ia + Ib, 'A'), `Parallel liegt an jedem Zweig die volle Spannung. ${U0}/${a} + ${U0}/${b} = ${fmt(r3(Ia))} + ${fmt(r3(Ib))} = ${r} (Knotenregel).`), { lvl: 2 });
};
PG.epower = () => {
  const mode = rnd(0, 3);
  if (mode === 0) { const U0 = 230, P = pick([460, 1150, 2300]), r = U(P / U0, 'A'); return mc4(`Ein Föhn hat ${P} W und hängt an ${U0} V. Welcher Strom fließt?`, r, uniq(r, [U(P * U0, 'A'), U(U0 / P, 'A'), U(P / U0 * 2, 'A'), U(P / 100, 'A')], P / U0, 'A'), `P = U·I → I = P/U = ${P}/${U0} = ${r}.`); }
  if (mode === 1) { const k = pick([2, 3]), r = '×' + k * k; return mc4(`Durch einen Heizdraht fließt der ${k === 2 ? 'doppelte' : 'dreifache'} Strom, R bleibt gleich. Wie ändert sich die Wärmeleistung?`, r, uniq(r, ['×' + k, '×' + 1 / k, 'gleich', '×' + k * k * k]), `P = I²·R → (${k})² = ${k * k}-fach.`); }
  if (mode === 2) { const P = pick([1000, 2000, 1500]), h = pick([2, 3, 4]), kWh = P / 1000 * h, r = U(kWh * 3.6, 'MJ'); return LV(mc4(`Eine Heizung mit ${P} W läuft ${h} Stunden. Wie viel Energie ist das in Megajoule?`, r, uniq(r, [U(kWh, 'MJ'), U(kWh * 36, 'MJ'), U(kWh * 0.36, 'MJ'), U(P * h, 'MJ')], kWh * 3.6, 'MJ'), `${fmt(P / 1000)} kW · ${h} h = ${fmt(kWh)} kWh. 1 kWh = 3,6 MJ → ${r}.`), { lvl: 2 }); }
  const Ue = pick([230, 120, 10]), r = U(Ue * Math.SQRT2, 'V');
  return mc4(`Eine Wechselspannung hat den Effektivwert ${Ue} V. Wie groß ist der Scheitelwert (Spitzenwert)?`, r, uniq(r, [U(Ue / Math.SQRT2, 'V'), U(Ue * 2, 'V'), U(Ue, 'V'), U(Ue / 2, 'V')], Ue * Math.SQRT2, 'V'), `U_eff = U_max/√2 → U_max = ${Ue} · 1,41 ≈ ${r}.`);
};
PG.trafo = () => {
  const n1 = pick([500, 1000, 1200, 2300]), n2 = pick([50, 100, 120, 200]), U1 = 230, U2 = U1 * n2 / n1, I1 = pick([0.5, 1, 2]), r = U(U2, 'V');
  if (Math.random() < .6) return LV(mc4(`Ein Transformator hat ${n1} Windungen auf der Primär- und ${n2} auf der Sekundärseite. Primär liegen ${U1} V Wechselspannung an. Welche Spannung liefert er (ideal)?`, r, uniq(r, [U(U1 * n1 / n2, 'V'), U(U1, 'V'), U(U1 * n2 / n1 / 2, 'V'), U(U1 - n2, 'V')], U2, 'V'), `U₂/U₁ = n₂/n₁ → ${U1} · ${n2}/${n1} = ${r}.`), { alt: 1, lvl: 2 });
  const I2 = I1 * n1 / n2, r2 = U(I2, 'A');
  return LV(mc4(`Ein idealer Transformator (${n1} : ${n2} Windungen) nimmt primär ${fmt(I1)} A auf. Welcher Strom fließt sekundär?`, r2, uniq(r2, [U(I1 * n2 / n1, 'A'), U(I1, 'A'), U(I2 * 2, 'A'), U(I2 / 2, 'A')], I2, 'A'), `Leistung bleibt gleich: U·I konstant. Weniger Windungen → weniger Spannung, mehr Strom: I₂ = ${fmt(I1)} · ${n1}/${n2} = ${r2}.`), { alt: 1, lvl: 3 });
};
PG.lens = () => {
  const mode = rnd(0, 2);
  if (mode === 0) { const [f, g, b] = pick([[10, 15, 30], [10, 20, 20], [20, 30, 60], [4, 12, 6], [6, 12, 12], [5, 30, 6]]), r = U(b, 'cm'); return mc4(`Ein Gegenstand steht ${g} cm vor einer Sammellinse mit f = ${f} cm. In welcher Entfernung entsteht das Bild?`, r, uniq(r, [U(g - f, 'cm'), U(g + f, 'cm'), U(f * g / (g + f), 'cm'), U(f, 'cm')], b, 'cm'), `1/b = 1/f − 1/g = 1/${f} − 1/${g} → b = ${r}.`); }
  if (mode === 1) { const a = pick([10, 20, 25]), b = pick([-50, 20, 100, 25]), D = 100 / a + 100 / b, r = U(D, 'dpt'); return LV(mc4(`Zwei dünne Linsen mit f₁ = ${a} cm und f₂ = ${b} cm liegen direkt hintereinander. Welche Gesamtbrechkraft haben sie?`, r, uniq(r, [U(1 / a + 1 / b, 'dpt'), U(100 / (a + b), 'dpt'), U(100 / a - 100 / b, 'dpt'), U(-D, 'dpt')], D, 'dpt'), `D = 1/f in Metern: ${fmt(100 / a)} dpt + (${fmt(100 / b)} dpt) = ${r}. Brechkräfte addieren sich.`), { lvl: 2 }); }
  const fp = pick([0.4, 0.5, 0.25, 2]), D = -1 / fp, r = U(D, 'dpt');
  return LV(mc4(`Eine kurzsichtige Person sieht ohne Brille nur bis ${fmt(fp * 100)} cm scharf. Welche Brechkraft braucht ihre Brille (ungefähr)?`, r, uniq(r, [U(-D, 'dpt'), U(-fp, 'dpt'), U(-fp * 10, 'dpt'), U(D * 2, 'dpt')], D, 'dpt'), `Kurzsichtig → Zerstreuungslinse (negativ). D = −1/Fernpunkt = −1/${fmt(fp)} m = ${r}.`), { lvl: 2 });
};
PG.refract = () => {
  const cases = [['von Luft in Wasser', 'zum Lot hin', 'Wasser ist optisch dichter.'], ['von Glas in Luft', 'vom Lot weg', 'Luft ist optisch dünner.'], ['von Wasser in Glas', 'zum Lot hin', 'Glas (n ≈ 1,5) ist dichter als Wasser (n ≈ 1,33).'], ['senkrecht von Luft in Glas', 'gar nicht, er geht gerade durch', 'Bei 0° zum Lot gibt es keine Ablenkung.']];
  const [w, r, e] = pick(cases), all = ['zum Lot hin', 'vom Lot weg', 'gar nicht, er geht gerade durch', 'er wird vollständig reflektiert', 'zum Lot hin, mit höherer Frequenz'];
  return mc4(w.startsWith('senkrecht') ? 'Ein Lichtstrahl trifft genau senkrecht aus der Luft auf eine Glasplatte. Wie wird er an der Grenzfläche gebrochen?' : `Ein Lichtstrahl geht schräg ${w}. Wie wird er gebrochen?`, r, all.filter(x => x !== r), `${e} Ins dichtere Medium: zum Lot hin; ins dünnere: vom Lot weg. Die Frequenz ändert sich nie.`);
};
const PQ = id => fromQuiz(PQUIZ[id]), PQA = id => fromQuiz(PQUIZ[id].filter(x => x.alt));
// ===== Physik: Aufgaben im Stil der Kursaufgaben (eigene Texte & Zahlen) =====
const PK = {};
const mcU = (q, x, unit, wr, sol, lvl, alt) => { const r = U(x, unit); return LV(mc4(q, r, uniq(r, wr.map(w => U(w, unit)), x, unit), sol), { lvl, alt: alt ? 1 : undefined }); };
// Größen
PK.siUnit = () => { const [q, r, w, e] = pick([
  ['Welche Einheit gehört <b>nicht</b> zum SI-System (auch nicht abgeleitet)?', 'Kalorie', ['Joule', 'Pascal', 'Watt', 'Kelvin', 'Newton'], 'Die Kalorie (1 cal ≈ 4,2 J) ist eine alte Einheit. Alle anderen sind SI-Basis- oder abgeleitete SI-Einheiten.'],
  ['Welche ist <b>keine</b> SI-Basiseinheit?', 'Newton', ['Kilogramm', 'Ampere', 'Kelvin', 'Mol', 'Candela', 'Sekunde'], 'Die 7 Basiseinheiten: m, kg, s, A, K, mol, cd. Newton = kg·m/s² ist abgeleitet.'],
  ['Beschleunigung · Masse · Weg ergibt die Einheit …', 'Joule (= Wattsekunde)', ['Newton', 'Watt', 'Pascal', 'Impuls', 'm/s'], 'm/s² · kg · m = kg·m²/s² = N·m = J = W·s.'],
  ['Kraft · Geschwindigkeit ergibt …', 'Leistung', ['Impuls', 'Arbeit', 'Energie', 'Beschleunigung', 'Druck'], 'N · m/s = J/s = W.'],
  ['Wie lässt sich Watt in SI-Basiseinheiten schreiben?', 'kg·m²·s⁻³', ['kg·m²·s⁻²', 'kg·m·s⁻²', 'kg·m⁻¹·s⁻²', 'kg²·m²·s²'], 'W = J/s = (kg·m²/s²)/s. kg·m²·s⁻² wäre Joule, kg·m·s⁻² Newton, kg·m⁻¹·s⁻² Pascal.'],
  ['Der Ruck ist die zeitliche Änderung der Beschleunigung. Seine SI-Einheit ist …', 'm·s⁻³', ['m·s⁻²', 'kg·m·s⁻²', 'm²·s⁻²', 's²·m⁻¹'], '(m/s²)/s = m/s³.']]);
  return mc4(q, r, w, e); };
PK.convert = () => { if (Math.random() < .5) { const k = pick([0.003, 0.006, 0.012, 0.024]); const x = k * 1e5 / 60; return mcU(`Eine Weinbergschnecke kriecht mit ${fmt(k)} km/h. Wie viele Zentimeter pro Minute sind das?`, x, 'cm/min', [x * 10, x / 10, k * 1e5, x * 60, x * 3.6], `${fmt(k)} km/h = ${fmt(k * 1e5)} cm pro 60 min → ${fmt(x)} cm/min. km → cm: · 100 000.`, 1); }
  const v = pick([8, 10, 12, 15]), s = pick([3600, 4800, 5400, 7200]), h = s * 1000 / v / 3600, d = Math.floor(h / 24), hr = Math.round(h - d * 24); const r = `${d} Tage, ${hr} Stunden`;
  return LV(mc4(`Ein Segelschiff fährt mit ${v} m/s über eine ${fmt(s)} km lange Strecke. Wie lange ist es unterwegs?`, r, [`${d + 2} Tage, ${(hr + 6) % 24} Stunden`, `${Math.max(d - 1, 1)} Tage, ${(hr + 15) % 24} Stunden`, `${d + 1} Tage, ${hr} Stunden`, `${Math.max(d - 2, 1)} Tage, ${(hr + 8) % 24} Stunden`], `t = s / v = ${fmt(s * 1000)} m / ${v} m/s = ${fmt(Math.round(s * 1000 / v))} s ≈ ${fmt(Math.round(h))} h = ${r}.`), { lvl: 1 }); };
// Mechanik
PK.pressMany = () => { const m = pick([60, 80, 90, 100]), n = pick([500, 1000, 2000]), a = pick([0.1, 0.2, 0.5]), A = n * a * 1e-6, p = m * 10 / A;
  return mcU(`Ein Artist mit ${m} kg liegt auf einem Brett mit ${n} Nägeln, das Gewicht verteilt sich gleichmäßig. Jede Nagelspitze hat ${fmt(a)} mm² Fläche. Wie groß ist der Druck?`, p / 1e6, 'MPa', [p / 1e9, p / 1e3, p / 1e5, m / A / 1e6, p / 1e6 * 100], `F = ${m * 10} N, A = ${n} · ${fmt(a)} · 10⁻⁶ m² = ${fmt(A)} m² → p = ${fmt(p / 1e6)} MPa. mm² → m²: · 10⁻⁶.`, 1); };
PK.diver = () => { const d = pick([10, 20, 30, 40]), V = pick([10, 12, 15]), p0 = pick([200, 300]), p = d / 10 + 1, L = V * p0 / p;
  if (Math.random() < .5) return mcU(`Eine ${V}-Liter-Pressluftflasche ist mit ${p0} bar gefüllt. Wie viel Liter Luft stehen in ${d} m Wassertiefe zum Atmen zur Verfügung?`, L, 'l', [V * p0, V * p0 / (d / 10), L / 2, V * p0 / (p + 1)], `Boyle: p·V bleibt gleich. ${V} l · ${p0} bar = ${fmt(V * p0)} bar·l. In ${d} m herrschen ${p} bar (${d / 10} bar Wasser + 1 bar Luft) → ${fmt(L)} l. Falle: den Luftdruck vergessen.`, 2, 1);
  const ve = pick([0.5, 1]), f = pick([10, 12, 15]), min = L / (ve * f), r = `${Math.floor(min / 60)} h ${Math.round(min % 60)} min`;
  return LV(mc4(`${V} l Flasche, ${p0} bar. Eine Taucherin ist in ${d} m Tiefe, atmet ${f}-mal pro Minute je ${fmt(ve)} l. Wie lange reicht die Luft?`, r, [V * p0 / (ve * f), V * p0 / (d / 10) / (ve * f), min / 2, min * 1.5].map(m => `${Math.floor(m / 60)} h ${Math.round(m % 60)} min`), `Verfügbar in ${d} m (${p} bar): ${fmt(V * p0)} / ${p} = ${fmt(L)} l. Verbrauch ${fmt(ve * f)} l/min → ${fmt(Math.round(min))} min = ${r}.`), { lvl: 2, alt: 1 }); };
PK.syringe = () => { const F = pick([50, 100, 150]), d = pick([1, 2]), A = Math.PI * (d / 200) ** 2, p = F / A;
  return mcU(`Mit ${F} N wird auf den Kolben einer Spritze gedrückt (Innendurchmesser ${d} cm). Die Nadel (Innendurchmesser 0,6 mm) ist verschlossen. Welcher Druck herrscht in der Nadelspitze?`, p / 1e6, 'MPa', [F / (Math.PI * 3e-4 ** 2) / 1e6, F / (Math.PI * (d / 100) ** 2) / 1e6, p / 1e5, p * 4 / 1e6], `Pascal: Der Druck ist in der eingeschlossenen Flüssigkeit überall gleich. Also nur die Kolbenfläche zählt: A = π · (${fmt(d / 2)} cm)² ≈ ${fmt(A * 1e4)} cm² → p = ${F} N / ${fmt(A)} m² ≈ ${fmt(p / 1e6)} MPa. Der Nadeldurchmesser ist ein Ablenker.`, 3, 1); };
PK.hydraulic = () => { const k = pick([10, 20, 25]), s = pick([20, 40, 50]), a = pick([5, 10, 20]), h = pick([1, 2]), A2 = k * a, V = A2 * h * 100, n = V / (a * s);
  return mcU(`Eine Hebebühne vergrößert die Pumpkraft um den Faktor ${k}. Der Pumpkolben hat ${a} cm² Fläche und ${s} cm Hub. Wie oft muss man pumpen, um ein 4 m × 2 m großes Auto um ${h} m anzuheben?`, n, 'Mal', [n * 2, n / 2, n / k, h * 100 / s], `Kraft ×${k} → Arbeitskolben ${k}·${a} = ${A2} cm². Volumen bis ${h} m: ${A2} · ${h * 100} = ${fmt(V)} cm³. Pro Hub ${a} · ${s} = ${a * s} cm³ → ${fmt(n)}-mal. Die Automaße sind Ablenker.`, 3, 1); };
PK.dynLift = () => { const F = pick([300, 330, 360, 400]), m = pick([20, 25]), t = pick([2, 3]), a = (F - m * 10) / m, v = a * t;
  return mcU(`Eine Drohne zieht mit ${F} N ein ${m} kg schweres Paket aus der Ruhe senkrecht nach oben. Welche Geschwindigkeit hat es nach ${t} s?`, v, 'm/s', [F / m * t, (F - m * 10) * t, a, v * 2], `Netto-Kraft = ${F} − ${m * 10} (Gewicht) = ${F - m * 10} N → a = ${fmt(a)} m/s² → v = a · t = ${fmt(v)} m/s. Falle: die Gewichtskraft vergessen.`, 2, 1); };
PK.slope = () => { const p = pick([5, 6, 8, 10]), s = pick([80, 100, 120, 200]), a = p / 100 * 10, v = Math.sqrt(2 * a * s);
  return mcU(`Ein Auto rollt ohne Reibung eine Straße mit ${p} % Gefälle hinab. Welche Geschwindigkeit hat es nach ${s} m?`, v * 3.6, 'km/h', [v, Math.sqrt(2 * 10 * s) * 3.6, v * 3.6 * 2, Math.sqrt(a * s) * 3.6], `${p} % Gefälle: auf ${s} m geht es ${fmt(p * s / 100)} m bergab. v = √(2·g·h) = √(2 · 10 · ${fmt(p * s / 100)}) ≈ ${fmt(v)} m/s ≈ ${fmt(v * 3.6)} km/h.`, 3, 1); };
PK.brake = () => { const v1 = pick([50, 60, 80, 100, 120]), k = pick([2, 3, 4]), r = (k * k - 1) * 100;
  return LV(mc4(`Ein Zug bremst immer mit derselben maximalen Verzögerung. Um wie viel Prozent wird der Bremsweg länger, wenn er mit ${v1 * k} km/h statt ${v1} km/h fährt?`, `${r} %`, [`${(k - 1) * 100} %`, `${k * k * 100} %`, `${k * 100} %`, `${(k * k + 1) * 100} %`], `Bremsweg s = v²/(2a) ∝ v². ${k}-fache Geschwindigkeit → ${k * k}-facher Weg → <b>um</b> ${r} % länger (nicht „auf“ ${k * k * 100} %).`), { lvl: 2, alt: 1 }); };
PK.ekinScale = () => { const v1 = pick([40, 50, 60]), f = pick([1.2, 1.5, 2]), E = pick([100, 80, 200]), r = E * f * f;
  if (Math.random() < .5) return mcU(`Ein Ball hat bei ${v1} m/s eine kinetische Energie von ${E} J. Welche hätte er bei ${fmt(v1 * f)} m/s?`, r, 'J', [E * f, E * f * 2, E + (f - 1) * v1, E * f ** 3], `E ∝ v². Faktor ${fmt(f)} in v → ${fmt(f * f)} in E → ${fmt(r)} J.`, 2);
  return LV(mc4('Ein Ball ist ein Zehntel so schwer wie ein anderer, aber doppelt so schnell. Wie verhalten sich die kinetischen Energien?', 'Der leichte hat 2,5-mal weniger', ['Der leichte hat 5-mal weniger', 'Der leichte hat 4-mal weniger', 'Beide gleich', 'Der leichte hat doppelt so viel'], 'E = ½ m v²: 0,1 · 2² = 0,4 → 1/0,4 = 2,5-mal kleiner.'), { lvl: 1 }); };
PK.buoyScale = () => { const G = pick([400, 500, 600, 800]), Gw = pick([0.25, 0.5, 0.6, 0.75]) * G, rho = G / (G - Gw);
  return mcU(`Eine Federwaage zeigt für einen Körper ${G} cN. Ganz in Wasser getaucht zeigt sie nur noch ${fmt(Gw)} cN. Welche Dichte hat der Körper?`, rho, 'g/cm³', [G / Gw, Gw / G, (G - Gw) / G, rho * 2], `Auftrieb = ${G} − ${fmt(Gw)} = ${fmt(G - Gw)} cN = Gewicht des verdrängten Wassers. Dichte = G / Auftrieb · 1 g/cm³ = ${fmt(rho)} g/cm³.`, 2, 1); };
PK.zeroWork = () => LV(mc4(pick(['Ein Bakterium (Dichte 1 g/ml) schwimmt in einem See 50 cm senkrecht nach oben. Welche Energie braucht es dafür, wenn man die Reibung vernachlässigt?', 'Ein Fisch, dessen Dichte genau der des Wassers entspricht, steigt reibungsfrei 2 m auf. Welche Hubarbeit verrichtet er?']), '0 J', ['1 pJ', '10 nJ', 'm·g·h mit seiner Masse', 'Unendlich viel'], 'Die Dichte gleicht der des Wassers: Auftrieb und Gewichtskraft heben sich auf. Ohne Reibung kostet das Steigen keine Energie. Typische Falle mit „echten“ Rechenwerten als Ablenker.'), { lvl: 2, alt: 1 });
PK.centrif = () => { const rpm = pick([6000, 12000, 18000]), t = pick([1, 2]), w = rpm * 2 * Math.PI / 60, al = w / (t * 60);
  return mcU(`Eine Laborzentrifuge beschleunigt in ${t} min gleichmäßig auf ${fmt(rpm)} Umdrehungen pro Minute. Die gegenüberliegenden Proben sind 40 cm voneinander entfernt. Wie groß ist die Winkelbeschleunigung?`, al, 'rad/s²', [rpm / (t * 60), w, al * 2, rpm / 60 / (t * 60)], `ω = ${fmt(rpm)} · 2π / 60 s ≈ ${fmt(w)} rad/s. α = ω / t = ${fmt(w)} / ${t * 60} s ≈ ${fmt(al)} rad/s². Der Abstand ist Ablenker.`, 2, 1); };
PK.wheel = () => { const v = pick([72, 90, 108, 270]), d = pick([0.4, 0.5, 0.6]), w = v / 3.6 / (d / 2);
  if (Math.random() < .5) return mcU(`Ein Auto (1200 kg) fährt ${v} km/h, der Reifen hat ${fmt(d * 100)} cm Durchmesser und wiegt 20 kg. Welche Winkelgeschwindigkeit hat der Reifen?`, w, 'rad/s', [v / (d / 2), w / 2, w * 2, v / 3.6 / d / (2 * Math.PI)], `ω = v / r = ${fmt(v / 3.6)} m/s / ${fmt(d / 2)} m = ${fmt(w)} rad/s. Massen sind Ablenker; Durchmesser → Radius halbieren!`, 2, 1);
  const f = v / 3.6 / (Math.PI * d); return mcU(`Mit welcher Frequenz dreht sich ein Reifen mit ${fmt(d * 100)} cm Durchmesser bei ${v} km/h?`, f, 'Hz', [f * 2, v / 3.6 / d, w, f * 3.6], `Pro Umdrehung rollt das Rad π · d = ${fmt(Math.PI * d)} m. f = ${fmt(v / 3.6)} / ${fmt(Math.PI * d)} ≈ ${fmt(f)} Hz.`, 2); };
PK.gears = () => { const turns = pick([1, 2, 3]), h = pick([1, 2]), z1 = pick([60, 96, 120]), z2 = pick([12, 24, 30]), w1 = turns * 360 / (h * 3600), w2 = w1 * z1 / z2;
  return mcU(`Ein Drehrestaurant (50 m Durchmesser) dreht sich in ${h} h ${turns}-mal ganz herum. Es hängt an einem Zahnrad mit ${z1} Zähnen, angetrieben von einem Rad mit ${z2} Zähnen. Winkelgeschwindigkeit des Antriebsrads?`, w2, '°/s', [w1, w1 * z2 / z1, w2 * 2, w2 / 10], `Restaurant: ${turns * 360}° in ${h * 3600} s = ${fmt(w1)} °/s. Das kleine Rad dreht sich ${z1}/${z2} = ${fmt(z1 / z2)}-mal schneller → ${fmt(w2)} °/s. Der Durchmesser ist Ablenker.`, 3, 1); };
PK.springs2 = () => { const k = pick([2000, 4000, 5000]), m = pick([0.2, 0.5, 1]), x = m * 10 / 2 / (k / 1000 / 100) / 10;
  return mcU(`Ein ${fmt(m * 1000)}-g-Gewicht hängt symmetrisch an zwei gleichen Federn (je ${fmt(k)} mN/cm). Wie weit wird jede Feder ausgelenkt?`, x, 'mm', [x * 2, x / 10, x * 10, x / 2], `Jede Feder trägt die Hälfte: ${fmt(m * 5)} N. D = ${fmt(k)} mN/cm = ${fmt(k / 1000)} N/cm → s = ${fmt(m * 5)} / ${fmt(k / 1000)} cm = ${fmt(x)} mm.`, 2, 1); };
PK.machine = () => { const n = pick([120, 240, 300]), V = pick([5, 10]), rho = pick([2.5, 2.7, 3]), h = pick([20, 25]), eta = pick([0.5, 0.75]), E = n * V * rho * 10 * h / eta / 3.6e6;
  return mcU(`Ein Kran hebt ${n} Säcke (je ${V} l, Dichte ${fmt(rho)} g/cm³) ${h} m hoch. Wirkungsgrad ${fmt(eta * 100)} %. Wie viel Strom verbraucht er?`, E, 'kWh', [E * eta * eta, E * eta, E * 10, E / 10], `m = ${n} · ${V} l · ${fmt(rho)} kg/l = ${fmt(n * V * rho)} kg. E = m·g·h = ${fmt(n * V * rho * 10 * h)} J, durch η = ${fmt(n * V * rho * 10 * h / eta)} J. 1 kWh = 3,6 · 10⁶ J → ${fmt(E)} kWh.`, 2, 1); };
PK.ultra = () => { const v = 1500, t = pick([0.1, 0.2, 0.08]), d = v * t / 1000 / 2;
  if (Math.random() < .5) return mcU(`Ein Ultraschallkopf sendet und empfängt. Das Echo von einem Organ kommt nach ${fmt(t)} ms zurück (Schall im Gewebe 1500 m/s). Wie tief liegt das Organ?`, d * 100, 'cm', [d * 200, d * 10, d * 1000, d * 50], `s = v · t = 1500 · ${fmt(t / 1000)} = ${fmt(d * 2 * 100)} cm für Hin- <b>und</b> Rückweg → halbieren: ${fmt(d * 100)} cm.`, 1, 1);
  const f = pick([20, 40]), D = pick([5, 7.5, 10]), n = D / 100 / (v / (f * 1e6)); return mcU(`Ultraschall mit ${f} MHz (1500 m/s im Gewebe). Wie viele Wellenlängen passen in ein ${fmt(D)} cm großes Organ?`, n, '', [n / 2, n * 10, n / 10, n * 2], `λ = v/f = 1500 / ${f}·10⁶ = ${fmt(v / f / 1e6 * 1e6)} µm. ${fmt(D)} cm / λ = ${fmt(n)}.`, 2, 1); };
PK.pyth = () => { const [a, c] = pick([[6, 10], [3, 5], [9, 15], [12, 20]]), b = Math.sqrt(c * c - a * a), t = pick([2, 4]), v = b / t;
  return mcU(`Ein Vogel fliegt geradlinig im rechten Winkel zur Blickrichtung einer Person, ${a} m vor ihr. Nach ${t} s ist er ${c} m von ihr entfernt. Wie schnell ist er?`, v * 3.6, 'km/h', [c / t * 3.6, (c - a) / t * 3.6, v, (c + a) / t * 3.6], `Pythagoras: Flugstrecke = √(${c}² − ${a}²) = ${fmt(b)} m. v = ${fmt(b)} / ${t} = ${fmt(v)} m/s = ${fmt(v * 3.6)} km/h.`, 1, 1); };
// Wellen & Akustik
PK.dbCount = () => { const d = pick([10, 20, 30]), k = 10 ** (d / 10);
  if (Math.random() < .5) return LV(mc4(`Eine Schallquelle erzeugt 20 dB. Wie viele gleiche Quellen braucht man für ${20 + d} dB?`, fmt(k), [...new Set([fmt(d), fmt(2 * d), fmt(k * 2), fmt(k / 2), fmt(d / 10 + 1), fmt(d * 5)])].filter(x => x !== fmt(k)).slice(0, 4), `+10 dB = Faktor 10 in der Intensität. +${d} dB → ${fmt(k)} Quellen.`), { lvl: 2, alt: 1 });
  const n = Math.round(Math.log2(k)); return LV(mc4(`Wie oft muss man die Schallintensität ungefähr verdoppeln, damit der Pegel um ${d} dB steigt?`, `${n}-mal`, [`${fmt(r3(d / 1.5))}-mal`, `${d}-mal`, `${d / 10}-mal`, `${n * 2}-mal`].filter(x => x !== `${n}-mal`), `+${d} dB = Faktor ${fmt(k)}. 2¹⁰ ≈ 1000, also braucht man rund ${n} Verdopplungen (jede ≈ +3 dB).`), { lvl: 2 }); };
PK.pendulum = () => { if (Math.random() < .5) { const L = pick([1, 2.5, 5, 10]), f = Math.sqrt(10 / L) / (2 * Math.PI); return mcU(`Eine 3 kg schwere Kugel hängt an einem ${fmt(L)} m langen Faden und wird um 30° ausgelenkt. Wie groß ist die Frequenz?`, f, 'Hz', [1 / f, f * 2, Math.sqrt(L / 10) / (2 * Math.PI), f * 3], `f = 1/(2π) · √(g/l) = 1/6,28 · √(10/${fmt(L)}) ≈ ${fmt(f)} Hz. Masse und Auslenkung spielen keine Rolle.`, 3); }
  const k = pick([4, 9, 16]); return LV(mc4(`Die Masse eines Fadenpendels wird verdoppelt, die Auslenkung verdreifacht, die Fadenlänge ver-${k}-facht. Wie ändert sich die Frequenz?`, `Sie wird ${fmt(Math.sqrt(k))}-mal kleiner`, [`Sie wird ${fmt(Math.sqrt(k))}-mal größer`, `Sie wird ${k}-mal kleiner`, 'Sie bleibt gleich', `Sie wird ${fmt(k * 6)}-mal kleiner`], `Nur die Länge zählt: f ∝ 1/√l → √${k} = ${fmt(Math.sqrt(k))}.`), { lvl: 3 }); };
PK.waveMed = () => { const m = rnd(0, 2);
  if (m === 0) { const lam = pick([500, 600, 750]), n = pick([1.33, 1.5]), f = 3e8 / (lam * 1e-9); return LV(mc4(`Licht mit ${lam} nm geht von Luft in ein Medium mit n = ${fmt(n)} über. Welche Frequenz hat es dort?`, `${fmt(f / 1e12)} · 10¹² Hz`, [`${fmt(f / n / 1e12)} · 10¹² Hz`, `${fmt(f * n / 1e12)} · 10¹² Hz`, `${fmt(lam / n)} Hz`, '4 Hz'], `Die Frequenz bleibt beim Übergang <b>immer</b> gleich. f = c/λ = 3·10⁸ / ${lam}·10⁻⁹ = ${fmt(f / 1e12)} · 10¹² Hz. Es ändern sich nur Geschwindigkeit und Wellenlänge.`), { lvl: 3, alt: 1 }); }
  if (m === 1) { const f = pick([400, 500, 600]), n = 1.33, lam = 3e8 / (f * 1e12) / n * 1e9; return mcU(`Welche Wellenlänge hat Licht mit ${f} THz unter Wasser (n = 1,33)?`, lam, 'nm', [lam * n, lam * n * n, lam / 2, lam * 1.5], `In Luft: λ = 3·10⁸ / ${f}·10¹² = ${fmt(lam * n)} nm. Im Wasser langsamer, f gleich → λ / 1,33 = ${fmt(lam)} nm.`, 2, 1); }
  return LV(mc4('Eine Schallwelle geht von Luft in Wasser über. Was trifft zu?', 'Die Frequenz bleibt gleich, Geschwindigkeit und Wellenlänge steigen', ['Die Frequenz steigt', 'Der Schall wird langsamer', 'Die Wellenlänge wird kleiner', 'Schall kann nicht ins Wasser übertreten'], 'Schall ist in Wasser ca. 1500 m/s schnell (Luft 340 m/s). f bleibt, also wird λ = v/f größer. Bei Licht ist es umgekehrt: im Wasser langsamer.'), { lvl: 2 }); };
PK.waveTrick = () => { const m = rnd(0, 2);
  if (m === 0) { const t = pick([200, 250, 300]), f = 1000 / t; return LV(mc4(`Ein Aktionspotenzial inklusive Refraktärzeit dauert ${t} ms. Wie hoch ist die theoretisch maximale Frequenz?`, `${fmt(f)} Hz`, [`${fmt(f * 60)} Hz`, `${fmt(t / 100)} Hz`, `${fmt(f * 2)} Hz`, `${fmt(1 / t)} Hz`], `f = 1/T = 1 / ${t / 1000} s = ${fmt(f)} Hz (= ${fmt(f * 60)} pro Minute: das ist die Falle).`), { lvl: 1 }); }
  if (m === 1) { const A = pick([2, 4, 6]); return LV(mc4(`Eine Welle schwingt im Diagramm zwischen 0 m und ${A} m Auslenkung. Wie groß ist die Amplitude?`, `${A / 2} m`, [`${A} m`, `${A * 2} m`, '0 m', `${A / 4} m`], `Amplitude = Abstand von der Mittellage (${A / 2} m) bis zum Maximum. Hier liegt die Nulllinie nicht in der Mitte!`), { lvl: 1 }); }
  const f = pick([20, 25, 50]), ph = pick([[0.5, 'π/2'], [1, 'π'], [1.5, '3/2 π']]), dt = ph[0] / 2 / f * 1000; return mcU(`Zwei Schwingungen mit je ${f} Hz sind um ${ph[1]} phasenverschoben. Um welche Zeit sind sie verschoben?`, dt, 'ms', [dt * 2, dt / 2, 1000 / f, ph[0] * 1000 / f], `T = 1/${f} s = ${fmt(1000 / f)} ms. 2π entspricht einer ganzen Periode → ${ph[1]} = ${fmt(ph[0] / 2)} · T = ${fmt(dt)} ms.`, 2); };
PK.sineWall = () => { const n = pick([10, 20, 30]), t = pick([4, 5, 6]), d = pick([0.5, 1]), v = n * 2 * d / t;
  return mcU(`Jemand fährt mit dem Rad an einer Wand entlang und spritzt eine Sinuskurve darauf. In ${t} s entstehen ${n} Wellenlängen, der Abstand zweier Nulldurchgänge ist ${fmt(d)} m. Wie schnell war er?`, v * 3.6, 'km/h', [n * d / t * 3.6, v, v * 3.6 * 2, n * 4 * d / t * 3.6], `Zwischen zwei Nulldurchgängen liegt nur eine <b>halbe</b> Wellenlänge → λ = ${fmt(2 * d)} m. Weg = ${n} · ${fmt(2 * d)} = ${fmt(n * 2 * d)} m in ${t} s → ${fmt(v)} m/s ≈ ${fmt(v * 3.6)} km/h.`, 2, 1); };
PK.lambert = () => { const E = pick([1, 2, 1.3, 0.5]), T = 10 ** -E, r = `ca. ${Math.round((1 - T) * 100)} %`;
  return LV(mc4(`Nach Lambert-Beer gilt E = lg(I₀/I₁). Um wie viel Prozent nimmt die Intensität ab, wenn die Extinktion ${fmt(E)} beträgt?`, r, shuffle(['ca. 10 %', 'ca. 13 %', 'ca. 50 %', 'ca. 68 %', 'ca. 90 %', 'ca. 95 %', 'ca. 99 %', 'ca. 32 %'].filter(x => x !== r)).slice(0, 4), `I₁/I₀ = 10^(−${fmt(E)}) ≈ ${fmt(r3(T * 100))} % kommen durch → Abnahme ${r}. Merke: E = 1 → 90 %, E = 2 → 99 %.`), { lvl: 2, alt: 1 }); };
// Wärme
PK.kelvin = () => { const T1 = pick([20, 27, 7]), V1 = pick([10, 20]), V2 = V1 * pick([1.2, 1.25, 1.5]), T2 = (T1 + 273) * V2 / V1 - 273;
  return mcU(`Ein Gas nimmt bei ${T1} °C ${V1} l ein. Auf welche Temperatur muss man es bei gleichem Druck erwärmen, damit es ${fmt(V2)} l einnimmt?`, Math.round(T2), '°C', [T1 * V2 / V1, Math.round(T2 + 273), T1 + V2 - V1, Math.round(T2 / 2)], `V/T konstant, aber <b>in Kelvin</b>: ${T1 + 273} K · ${fmt(V2)}/${V1} = ${fmt(Math.round(T2 + 273))} K = ${fmt(Math.round(T2))} °C. Falle: mit °C rechnen.`, 1); };
PK.pVol = () => { const p = pick([10, 20, 25, 50]), x = 1 / (1 - p / 100) - 1, r = `Es steigt um ${fmt(Math.round(x * 1000) / 10)} %`;
  return LV(mc4(`Der Druck in einem Gasbehälter sinkt bei gleicher Temperatur um ${p} %. Wie verändert sich das Volumen?`, r, [`Es steigt um ${p} %`, `Es sinkt um ${p} %`, `Es sinkt um ${fmt(Math.round(x * 1000) / 10)} %`, 'Es bleibt gleich'], `p·V = konst. → V₂ = V₁ / ${fmt(1 - p / 100)} = ${fmt(1 + x)} · V₁.`), { lvl: 2 }); };
PK.heatPow = () => { const L = pick([100, 200, 50]), dT = pick([10, 20, 15]), t = pick([1, 2]), P = L * 4200 * dT / (t * 3600);
  return mcU(`Ein Tauchsieder soll ${L} l Wasser in ${t} h um ${dT} K erwärmen (c = 4,2 kJ/(kg·K)). Welche Leistung braucht er?`, P, 'W', [P * 1000, P * 60, L * 4.2 * dT / t, P / t / 2], `Q = c·m·ΔT = 4200 · ${L} · ${dT} = ${fmt(L * 4200 * dT)} J. P = Q/t = ${fmt(L * 4200 * dT)} / ${t * 3600} s ≈ ${fmt(P)} W.`, 2, 1); };
PK.heatRatio = () => { let k, m1, d1, m2, d2, fr; do { k = pick([2, 3, 4]); m1 = pick([2, 4, 6]); d1 = pick([20, 30, 40]); m2 = pick([1, 2, 3, 4]); fr = pick([[2, 'Die Hälfte'], [3, 'Ein Drittel'], [4, 'Ein Viertel'], [6, 'Ein Sechstel'], [8, 'Ein Achtel']]); d2 = k * m1 * d1 / fr[0] / m2; } while (d2 !== Math.round(d2) || d2 < 5 || d2 > 90);
  return LV(mc4(`Stoff A hat die ${k}-fache spezifische Wärmekapazität von Stoff B. ${m1} kg A werden mit der Wärme Q um ${d1} K erwärmt. Welcher Anteil von Q reicht, um ${m2} kg B um ${d2} K zu erwärmen?`, fr[1], shuffle(['Die Hälfte', 'Ein Drittel', 'Ein Viertel', 'Ein Sechstel', 'Ein Achtel', 'Das Doppelte'].filter(x => x !== fr[1])).slice(0, 4), `Q ∝ c·m·ΔT: (1 · ${m2} · ${d2}) / (${k} · ${m1} · ${d1}) = ${fmt(m2 * d2)} / ${fmt(k * m1 * d1)} = 1/${fr[0]}.`), { lvl: 2, alt: 1 }); };
PK.mixT = () => { const m1 = pick([10, 20, 30]), T1 = pick([80, 90, 100]), m2 = pick([30, 40, 50]), T2 = pick([10, 20, 30]), T = (m1 * T1 + m2 * T2) / (m1 + m2);
  return mcU(`Zwei Stücke desselben Stoffes berühren sich im isolierten System: ${m1} kg mit ${T1} °C und ${m2} kg mit ${T2} °C. Welche Temperatur stellt sich ein?`, T, '°C', [(T1 + T2) / 2, (m2 * T1 + m1 * T2) / (m1 + m2), T1 - T2, T + 10], `Massegewichteter Mittelwert: (${m1}·${T1} + ${m2}·${T2}) / ${m1 + m2} = ${fmt(T)} °C.`, 2); };
PK.beam = () => { const I0 = pick([1, 2]), I = pick([1e5, 2e5]), V = 1, dT = pick([60, 80]), Q = V * 4.2 * dT, t = Q / (I * 1e-4);
  return mcU(`Licht wird auf ${fmt(I / 1e5)} · 10⁵ W/m² gebündelt (vorher ${I0} W/m²) und trifft ${V} ml Wasser, das auf 1 cm² ausgebreitet ist. Wie lange dauert es, das Wasser um ${dT} K zu erwärmen?`, t, 's', [t * 10, t / 10, Q / (I0 * 1e-4), t * 4.2], `P = I · A = ${fmt(I)} · 10⁻⁴ m² = ${fmt(I * 1e-4)} W. Q = 4,2 J/(g·K) · 1 g · ${dT} K = ${fmt(Q)} J → t = ${fmt(t)} s.`, 2, 1); };
// Optik
PK.lensAdd = () => { const f1 = pick([5, 10, 12.5]), D2 = pick([-2, -4, -5]), D = 100 / f1 + D2, f = 100 / D;
  return mcU(`Eine Sammellinse (f = ${fmt(f1)} cm) und eine Zerstreuungslinse (${D2} dpt) liegen direkt hintereinander. Welche Brennweite hat das System?`, f, 'cm', [f1 - 100 / D2, Math.abs(f1 + 100 / D2), 100 / (100 / f1 - D2), f * 2, f / 2], `Brechkräfte addieren: ${fmt(100 / f1)} dpt + (${D2}) dpt = ${fmt(D)} dpt → f = 1/D = ${fmt(f)} cm. Brennweiten nie direkt addieren.`, 2); };
PK.imageType = () => { const f = pick([0.5, 1, 2, 4, 8]), g = pick([1, 2, 4, 5]), D = 1 / f;
  const r = g > 2 * f ? 'reell, umgekehrt, verkleinert' : g === 2 * f ? 'reell, umgekehrt, gleich groß' : g > f ? 'reell, umgekehrt, vergrößert' : g === f ? 'kein Bild (Strahlen parallel)' : 'virtuell, aufrecht, vergrößert';
  return LV(mc4(`Ein Gegenstand steht ${g} m vor einer Sammellinse mit ${fmt(D)} dpt. Wie ist das Bild?`, r, ['reell, umgekehrt, verkleinert', 'reell, umgekehrt, vergrößert', 'virtuell, aufrecht, vergrößert', 'reell, aufrecht, vergrößert', 'reell, umgekehrt, gleich groß', 'kein Bild (Strahlen parallel)'].filter(x => x !== r), `f = 1/D = ${fmt(f)} m. Regeln: g > 2f verkleinert, g = 2f gleich groß, f < g < 2f vergrößert (alle reell, umgekehrt), g = f kein Bild, g < f virtuell, aufrecht, vergrößert (Lupe).`), { lvl: 2, alt: 1 }); };
PK.radius = () => { if (Math.random() < .5) { const p = pick([20, 30, 50]), D = 1 / (1 - p / 100), r = Math.round((D - 1) * 100); return LV(mc4(`Die Krümmungsradien einer bikonvexen Linse werden um ${p} % kleiner. Wie ändert sich die Brechkraft?`, `Sie steigt um ${r} %`, [`Sie steigt um ${p} %`, `Sie sinkt um ${p} %`, `Sie sinkt um ${r} %`, `Sie steigt um ${p * 2} %`], `f ∝ r, D = 1/f ∝ 1/r: 1/${fmt(1 - p / 100)} = ${fmt(D)} → +${r} %.`), { lvl: 3, alt: 1 }); }
  const r1 = pick([10, 14, 20]), f1 = r1 * 1.5, dr = r1 / 2; return mcU(`Bei einer Konvexlinse ist die Brennweite proportional zum Krümmungsradius. r = ${r1} cm, f = ${fmt(f1)} cm. Wie groß ist f, wenn r um ${fmt(dr)} cm steigt?`, f1 * (r1 + dr) / r1, 'cm', [f1 + dr, f1 * r1 / (r1 + dr), r1 + dr, f1 * 2], `f/r = ${fmt(f1 / r1)} → (${r1} + ${fmt(dr)}) · ${fmt(f1 / r1)} = ${fmt(f1 * (r1 + dr) / r1)} cm.`, 2, 1); };
PK.snell = () => { const n2 = pick([1.3, 1.33, 1.5]), [a, b, sa, sb] = pick([[30, 45, 0.5, 0.707], [30, 60, 0.5, 0.866], [45, 60, 0.707, 0.866]]), n1 = n2 * sb / sa;
  return mcU(`Ein Strahl geht aus Glas in ein Medium mit n = ${fmt(n2)}. Einfallswinkel ${a}°, Ausfallswinkel ${b}°. Welchen Brechungsindex hat das Glas? (sin 30° = 0,5; sin 45° ≈ 0,71; sin 60° ≈ 0,87)`, n1, '', [n2 * sa / sb, n2, n1 + 0.3, n1 - 0.3], `Snellius: n₁ · sin ${a}° = n₂ · sin ${b}° → n₁ = ${fmt(n2)} · ${fmt(sb)} / ${fmt(sa)} ≈ ${fmt(n1)}. Plausibel: Strahl wird vom Lot weg gebrochen → Glas optisch dichter.`, 2, 1); };
PK.optFacts = () => { const [q, r, w, e] = pick([
  ['Ein Lichtstrahl trifft schräg auf eine planparallele Glasplatte. Was passiert?', 'Er tritt parallel verschoben aus', ['Er tritt ungebrochen aus', 'Er tritt zum Lot gebrochen aus', 'Er wird totalreflektiert', 'Er wird gestreut'], 'Rein: zum Lot, raus: genauso weit vom Lot weg → gleiche Richtung, nur seitlich versetzt.'],
  ['Licht geht von Medium A in B über, n(A) > n(B). Was trifft zu?', 'Der Ausfallwinkel ist größer als der Einfallswinkel', ['Der Strahl wird zum Lot gebrochen', 'Totalreflexion ist unmöglich', 'Das Licht wird langsamer', 'Die Frequenz ändert sich'], 'Von dicht nach dünn: vom Lot weg, schneller, Totalreflexion ab dem Grenzwinkel möglich.'],
  ['Was beschreibt das Auflösungsvermögen?', 'Den kleinsten Abstand zweier gerade noch trennbarer Punkte', ['Den maximalen Leseabstand', 'Die Fähigkeit zur Akkommodation', 'Die Stärke einer Brille', 'Die Helligkeit eines Bildes'], 'Je kleiner dieser Abstand, desto besser die Auflösung.'],
  ['Was passiert mit der Brennweite des Auges bei Nahakkommodation?', 'Sie nimmt ab (Brechkraft steigt)', ['Sie nimmt zu', 'Sie bleibt gleich', 'Sie ist maximal', 'Ihr Kehrwert sinkt'], 'Ziliarmuskel spannt sich, Zonulafasern erschlaffen, Linse wird runder → stärker brechend.'],
  ['Im Alter wird die Linse starrer. Welche Folge hat das?', 'Alterssichtigkeit: Nahes wird unscharf (ähnlich Weitsichtigkeit)', ['Kurzsichtigkeit', 'Grauer Star', 'Rot-Grün-Schwäche', 'Erhöhte Lichtempfindlichkeit'], 'Die Linse kann sich nicht mehr rund machen → Nahakkommodation fehlt, Lesebrille (Sammellinse).'],
  ['Wie weit ist die Netzhaut von der Linse entfernt, wenn das fernakkommodierte Auge vereinfacht 60 dpt hat?', 'ca. 16,7 mm', ['ca. 33 mm', 'ca. 6,7 mm', 'ca. 60 mm', 'ca. 1,7 mm'], 'f = 1/60 m ≈ 16,7 mm. Parallele Strahlen treffen sich in der Brennebene = Netzhaut.'],
  ['Wo muss ein Gegenstand vor einer Sammellinse stehen, damit das Bild reell, gleich groß und umgekehrt ist?', 'In doppelter Brennweite (g = 2f)', ['In der Brennweite', 'In halber Brennweite', 'In vierfacher Brennweite', 'Beliebig weit weg'], 'Dann gilt auch b = 2f.'],
  ['Sortiere nach abnehmender Wellenlänge.', 'Infrarot, orange, gelb, blau, UV', ['UV, blau, gelb, orange, Infrarot', 'Gelb, orange, blau, UV, Infrarot', 'Infrarot, UV, blau, gelb, orange', 'Orange, gelb, Infrarot, blau, UV'], 'Rot ca. 700 nm, Violett ca. 400 nm. IR liegt darüber, UV darunter.']]);
  return LV(mc4(q, r, w, e), { lvl: 2, alt: /planparallel|Auflösung|doppelter|abnehmender/.test(q) ? 1 : undefined }); };
// Elektrizität
PK.serial = () => { const Rs = shuffle([5, 10, 15, 20, 25, 30]).slice(0, 4).sort((a, b) => a - b), Ux = pick([2, 3, 4]), I = Ux / Rs[0], Ug = I * Rs.reduce((a, b) => a + b);
  return mcU(`Vier Widerstände (${Rs.join(', ')} Ω) liegen in Reihe. Am kleinsten fallen ${Ux} V ab. Welche Spannung liefert die Quelle?`, Ug, 'V', [Ux * 4, Ug - Ux, Ug * 2, Ux * Rs[3] / Rs[0]], `I = ${Ux} V / ${Rs[0]} Ω = ${fmt(I)} A, überall gleich. R_ges = ${Rs.reduce((a, b) => a + b)} Ω → U = ${fmt(Ug)} V.`, 1); };
PK.mixedR = () => { const R0 = pick([2, 4, 5]), n = pick([3, 4, 6]), R = pick([12, 18, 24]), Rt = R0 + R / n, U0 = Rt * pick([5, 10]), I = U0 / Rt;
  return mcU(`Ein ${R0}-Ω-Widerstand liegt in Reihe vor ${n} parallelen Widerständen mit je ${R} Ω. Die Spannung ist ${U0} V. Welcher Strom fließt?`, I, 'A', [U0 / (R0 + R * n), U0 / R0, U0 / (R0 + R), I * n], `Parallel: ${R} / ${n} = ${fmt(R / n)} Ω. Gesamt ${R0} + ${fmt(R / n)} = ${fmt(Rt)} Ω → I = ${fmt(I)} A.`, 1, 1); };
PK.meter = () => { const [q, r, w, e] = pick([
  ['Wie schaltet man ein Spannungsmessgerät, und welchen Innenwiderstand sollte es haben?', 'Parallel zum Verbraucher, Widerstand möglichst groß', ['In Reihe, Widerstand möglichst groß', 'In Reihe, möglichst klein', 'Parallel, möglichst klein', 'Egal, Hauptsache angeschlossen'], 'So fließt kaum Strom durchs Messgerät und die Schaltung bleibt unverändert. Amperemeter: in Reihe, Widerstand möglichst klein.'],
  ['Was gilt bei Wechselspannung an einem ohmschen Widerstand?', 'Spannung und Strom haben gleichzeitig Nulldurchgänge', ['Der Strom ist konstant', 'Der Strom ist maximal, wenn U = 0', 'Der Strom ist maximal, wenn U minimal', 'Strom und Spannung sind 90° verschoben'], 'Am ohmschen Widerstand gilt in jedem Moment I = U/R: beide sind in Phase.'],
  ['Eine Lampe und ein Potentiometer liegen in Reihe an konstanter Spannung. Der Widerstand des Potentiometers wird verringert. Was passiert?', 'Strom und Spannung an der Lampe werden größer', ['Der Strom wird kleiner', 'Der Strom bleibt konstant', 'Die Spannung an der Lampe sinkt', 'Die Leistung der Lampe nimmt ab'], 'R_ges sinkt → I steigt → U_Lampe = I · R_L steigt → P_Lampe steigt.'],
  ['Eine Lampe wird so geschaltet, dass sie ihre eigene Energie über eine Solarzelle zurück in den Akku speist. Was gilt?', 'Sie leuchtet nur etwas länger, nie unendlich', ['Sie leuchtet unendlich lange', 'Sie leuchtet kürzer', 'Der Akku lädt sich immer weiter auf', 'Es fließt kein Strom'], 'Kein Perpetuum mobile: Es kommt nur ein Bruchteil (Wirkungsgrad · Wirkungsgrad) zurück.']]);
  return LV(mc4(q, r, w, e), { lvl: 2, alt: 1 }); };
PK.coulomb = () => { const a = pick([[20, 4], [10, 2], [30, 10], [12, 3]]), k = (a[0] / a[1]) ** 2;
  if (Math.random() < .5) return LV(mc4(`Der Abstand zweier Punktladungen sinkt von ${a[0]} mm auf ${a[1]} mm. Wie ändert sich die Kraft?`, `${fmt(k)}-mal so groß`, [`${fmt(a[0] / a[1])}-mal so groß`, `1/${fmt(k)} so groß`, `1/${fmt(a[0] / a[1])} so groß`, `${fmt(k * 2)}-mal so groß`], `F ∝ 1/r². Abstand ÷${fmt(a[0] / a[1])} → Kraft ×${fmt(k)}.`), { lvl: 1 });
  const q = pick([0.5, 2]), r = pick([0.5, 2]), f = q / r / r; return LV(mc4(`Eine Ladung wird ${q === 2 ? 'verdoppelt' : 'halbiert'}, die andere bleibt, und der Abstand wird ${r === 2 ? 'verdoppelt' : 'halbiert'}. Um welchen Faktor ändert sich die Kraft?`, f === 1 ? 'Sie bleibt gleich' : f > 1 ? `Sie steigt um den Faktor ${fmt(f)}` : `Sie sinkt um den Faktor ${fmt(1 / f)}`, ['Sie bleibt gleich', 'Sie steigt um den Faktor 2', 'Sie sinkt um den Faktor 2', 'Sie steigt um den Faktor 8', 'Sie sinkt um den Faktor 8', 'Sie steigt um den Faktor 4'], `F ∝ q₁·q₂/r²: ${fmt(q)} / ${fmt(r * r)} = ${fmt(f)}.`), { lvl: 2 }); };
PK.dose = () => { const r1 = pick([1, 2, 3]), r2 = pick([4, 5, 6]), D1 = pick([375, 500, 900]), D2 = D1 * (r1 / r2) ** 2;
  return mcU(`Die Strahlendosis sinkt mit dem Quadrat des Abstands. In ${r1} m Abstand misst man ${D1} µSv. Wie viel wären es in ${r2} m?`, D2, 'µSv', [D1 * r1 / r2, D1 - (r2 - r1) * 100, D2 * 2, D1 * (r1 / r2) ** 3], `D ∝ 1/r²: ${D1} · (${r1}/${r2})² = ${fmt(D2)} µSv.`, 2, 1); };
PK.heatWire = () => { const rl = pick([0.5, 0.75, 1]), L = pick([2, 4]), P = pick([150, 200, 400]), R = rl * L, I = Math.sqrt(P / R);
  if (Math.random() < .5) return mcU(`Ein Heizdraht hat ${fmt(rl)} Ω pro Meter. Welcher Strom muss fließen, damit ${L} m Draht ${P} W leisten?`, I, 'A', [P / R, Math.sqrt(P / rl), I * 2, P / (R * 10)], `R = ${fmt(R)} Ω. P = I²·R → I = √(${P}/${fmt(R)}) ≈ ${fmt(I)} A.`, 1, 1);
  const eta = 0.75, Pa = pick([1280, 1600]), Rr = 20, Ii = Math.sqrt(Pa / Rr); return mcU(`Ein Lastenaufzug (Wirkungsgrad 75 %) nimmt ${Pa} W auf, sein Widerstand ist ${Rr} Ω. Welcher Strom fließt?`, Ii, 'A', [Math.sqrt(Pa * eta / Rr), Pa / Rr, Ii * 2, Math.sqrt(Pa / eta / Rr)], `Die <b>Aufnahme</b>leistung ist entscheidend: I = √(P/R) = √(${Pa}/${Rr}) = ${fmt(Ii)} A. Der Wirkungsgrad ist hier Ablenker.`, 2, 1); };
PK.charge = () => { const m = rnd(0, 2);
  if (m === 0) { const U0 = pick([12, 24, 74.4]), R = pick([20, 62, 48]) * 1000, t = 3600, Q = U0 / R * t; return mcU(`Welche Ladung fließt in einer Stunde durch einen ${fmt(R / 1000)}-kΩ-Widerstand bei ${U0} V?`, Q, 'C', [Q * 1000, Q / 60, U0 / R * 60, Q * 2], `I = ${U0} / ${fmt(R)} = ${fmt(U0 / R * 1000)} mA. Q = I · t = ${fmt(U0 / R)} A · 3600 s = ${fmt(Q)} C.`, 2, 1); }
  if (m === 1) { const I = pick([2, 4, 8]), t = pick([1, 2]), N = I * 1e-12 * t * 1e-3 / 1.6e-19; return LV(mc4(`Während eines ${t} ms langen Aktionspotenzials fließen ${I} pA durch einen Ionenkanal. Wie viele einwertige Ionen sind das? (e = 1,6 · 10⁻¹⁹ C)`, `${fmt(N / 10 ** Math.floor(Math.log10(N)))} · 10${sup(Math.floor(Math.log10(N)))}`, [`${fmt(N / 10 ** Math.floor(Math.log10(N)))} · 10${sup(Math.floor(Math.log10(N)) + 3)}`, `${fmt(N / 10 ** Math.floor(Math.log10(N)))} · 10${sup(Math.floor(Math.log10(N)) - 3)}`, `${fmt(I * t * 1.6)} · 10⁻⁴`, '10⁵'], `Q = I · t = ${I}·10⁻¹² · ${t}·10⁻³ = ${fmt(I * t)}·10⁻¹⁵ C. N = Q/e ≈ ${fmt(N)}.`), { lvl: 2, alt: 1 }); }
  const C = pick([1, 2]), U0 = pick([10, 70, 90]); return LV(mc4(`Nervenmembranen haben eine Kapazität von ${C} µF/cm². Welche Ladung ist bei ${U0} mV pro cm² getrennt?`, `${fmt(C * U0)} nC/cm²`, [`${fmt(C * U0)} µC/cm²`, `${fmt(C * U0)} pC/cm²`, `${fmt(C / U0 * 1000)} nC/cm²`, `${fmt(C * U0 / 100)} nC/cm²`], `Q = C · U = ${C}·10⁻⁶ F · ${U0}·10⁻³ V = ${fmt(C * U0)}·10⁻⁹ C = ${fmt(C * U0)} nC (= nA·s) pro cm².`), { lvl: 2, alt: 1 }); };
PK.capPar = () => { const a = pick([280, 400, 100]), b = pick([20, 50]), c = pick([0.6, 0.2, 1]), T = a + b + c * 1000;
  return mcU(`Drei Kondensatoren mit ${fmt(a * 1000)} nF, ${b} µF und ${fmt(c)} mF werden parallel geschaltet. Gesamtkapazität?`, T, 'µF', [a + b + c, 1 / (1 / a + 1 / b + 1 / (c * 1000)), T * 7, (a + b) * 10 + c], `Parallel: Kapazitäten addieren. ${fmt(a * 1000)} nF = ${a} µF, ${fmt(c)} mF = ${fmt(c * 1000)} µF → ${fmt(T)} µF. (In Reihe wäre es umgekehrt wie bei Widerständen.)`, 2, 1); };
PK.nResist = () => { const R = pick([10, 14, 20]), U0 = pick([22, 24, 30]), Imax = pick([0.1, 0.11, 0.15]), n = Math.ceil(U0 / Imax / R - 1e-9);
  return LV(mc4(`Mindestens wie viele Widerstände à ${R} Ω braucht man in Reihe, damit bei ${U0} V höchstens ${fmt(Imax * 1000)} mA fließen?`, fmt(n), [fmt(n - 2), fmt(n - 1), fmt(n + 1), fmt(n + 2)], `R_ges ≥ ${U0} / ${fmt(Imax)} = ${fmt(U0 / Imax)} Ω → ${fmt(U0 / Imax)} / ${R} = ${fmt(U0 / Imax / R)} → aufrunden: ${n}.`), { lvl: 2, alt: 1 }); };
PK.field = () => { const d = pick([2, 5, 10]), E = pick([100, 250, 500]), q = pick([2, 4, 8]), W = q * 1e-3 * E * d / 100;
  return mcU(`Zwei Kondensatorplatten (${d} cm Abstand) erzeugen ${E} N/C. Wie viel Energie braucht man, um +${q} mC von der negativen zur positiven Platte zu bringen?`, W * 1000, 'mJ', [W * 1e6, W * 1e5, q * E, W * 1e4], `W = q · E · d = ${q}·10⁻³ C · ${E} N/C · ${fmt(d / 100)} m = ${fmt(W * 1000)} mJ.`, 2, 1); };
PK.shunt = () => { const Ri = pick([2, 4, 5]), Im = pick([0.1, 0.2]), It = pick([10, 16, 20]), Rs = Ri * Im / (It - Im);
  return mcU(`Ein Amperemeter (Innenwiderstand ${Ri} Ω, Messbereich ${fmt(Im * 1000)} mA) soll mit einem Parallelwiderstand bis ${It} A messen. Wie groß muss dieser sein?`, Rs * 1000, 'mΩ', [Ri * Im / It * 1000, Ri / It * 1000, Rs * 2000, Rs * 500], `Am Messgerät liegen ${Ri} · ${fmt(Im)} = ${fmt(Ri * Im)} V. Durch den Shunt fließen ${It} − ${fmt(Im)} = ${fmt(It - Im)} A → R = ${fmt(Ri * Im)} / ${fmt(It - Im)} ≈ ${fmt(Rs * 1000)} mΩ.`, 3, 1); };
PK.voltLoad = () => { const R1 = 500, R2 = pick([100, 200]), R3 = pick([300, 200]), Rv = pick([50, 100]), U0 = 20, Rp = R2 * Rv / (R2 + Rv), Uv = U0 * Rp / (R1 + Rp + R3);
  return mcU(`R1 = ${R1} kΩ, R2 = ${R2} kΩ und R3 = ${R3} kΩ liegen an ${U0} V in Reihe. Ein Voltmeter mit ${Rv} kΩ Innenwiderstand misst an R2. Was zeigt es ungefähr?`, Uv, 'V', [U0 * R2 / (R1 + R2 + R3), U0, U0 / 3, Uv * 3], `Das Voltmeter liegt parallel zu R2: ${R2} ∥ ${Rv} = ${fmt(Rp)} kΩ. Gesamt ${fmt(R1 + Rp + R3)} kΩ → U = ${U0} · ${fmt(Rp)} / ${fmt(R1 + Rp + R3)} ≈ ${fmt(Uv)} V. Ohne Belastung wären es ${fmt(U0 * R2 / (R1 + R2 + R3))} V.`, 3, 1); };
PK.cost = () => { const fl = pick([3, 4, 5]), l = pick([2, 3]), P = pick([60, 80, 100]), ct = pick([25, 30, 40]), kWh = fl * l * P * 24 * 30 / 1000, e = kWh * ct / 100;
  return mcU(`Im Treppenhaus brennen auf ${fl} Etagen je ${l} Lampen mit ${P} W rund um die Uhr (230 V). Strompreis ${ct} ct/kWh. Kosten pro Monat (30 Tage)?`, e, '€', [e * 2, e / 2, kWh, e * 230 / 100], `${fl}·${l}·${P} W = ${fmt(fl * l * P)} W · 720 h = ${fmt(kWh)} kWh · ${fmt(ct / 100)} € ≈ ${fmt(e)} €. Die Spannung ist Ablenker.`, 1, 1); };
PK.trafoP = () => { const E = pick([3000, 5000]), eta = pick([0.9, 0.8]), U1 = 36, U2 = pick([324, 360]), P = E * eta;
  return mcU(`Ein Wasserkraftwerk wandelt pro Sekunde ${fmt(E)} J mit ${fmt(eta * 100)} % in elektrische Energie (${U1} V). Ein idealer Trafo erhöht auf ${U2} V. Welche Leistung kommt maximal heraus?`, P / 1000, 'kW', [P * U2 / U1 / 1000, E / 1000, P * U1 / U2 / 1000, P / 100], `Ein idealer Transformator ändert U und I, aber nicht die Leistung: ${fmt(E)} W · ${fmt(eta)} = ${fmt(P / 1000)} kW.`, 3, 1); };

// ===== Physik Kursaufgaben Teil 2 (nach Texterkennung aller Videos; eigene Texte & Zahlen) =====
const fq = (list, lvl, alt) => { const [q, r, w, e] = pick(list); return LV(mc4(q, r, w, e), { lvl, alt: alt ? 1 : undefined }); };
// Mechanik: Proportionalitäten
PK.propMech = () => fq([
  ['Eine Bewegung startet aus dem Stand mit konstanter Beschleunigung. Wie viel länger braucht sie für den doppelten Weg?', 'ca. 1,4-mal so lange', ['doppelt so lange', 'viermal so lange', 'ca. 1,1-mal so lange', 'ca. 1,7-mal so lange'], 's = ½ a t² → t ∝ √s. √2 ≈ 1,41.'],
  ['Wann vervierfacht sich der Weg einer aus dem Stand gleichmäßig beschleunigten Bewegung?', 'Wenn die Beschleunigung gleich bleibt und die Zeit verdoppelt wird', ['Wenn a und t verdoppelt werden', 'Wenn a geviertelt und t vervierfacht wird', 'Wenn a halbiert und t verdoppelt wird', 'Wenn a verachtfacht und t halbiert wird'], 's ∝ a·t². t ×2 → t² ×4. Prüfe jede Option: a·t² muss 4 ergeben (a/4 · 16 = 4 wäre auch richtig, daher immer alle Optionen nachrechnen!).'],
  ['Um wie viel Prozent muss man einen Ball schneller machen, damit sich seine kinetische Energie verdoppelt?', 'ca. 41 %', ['ca. 50 %', '100 %', 'ca. 141 %', 'ca. 25 %'], 'E ∝ v² → v ×√2 ≈ 1,41 → +41 %.'],
  ['Die Bahngeschwindigkeit einer Kreisbewegung wird verdreifacht, der Radius bleibt. Was passiert mit der Radialbeschleunigung?', 'Sie verneunfacht sich', ['Sie verdreifacht sich', 'Sie wird gedrittelt', 'Sie versechsfacht sich', 'Sie bleibt konstant'], 'a = v²/r → 3² = 9.'],
  ['Wie müssen sich Masse und Geschwindigkeit ändern, damit die kinetische Energie um den Faktor 20 steigt?', 'Masse fünfteln, Geschwindigkeit verzehnfachen', ['Masse halbieren, Geschwindigkeit vervierfachen', 'Masse verfünffachen, Geschwindigkeit vervierfachen', 'Masse zehnteln, Geschwindigkeit verfünffachen', 'Masse vierteln, Geschwindigkeit verfünffachen'], 'E ∝ m·v²: 1/5 · 100 = 20. (½·16 = 8; 5·16 = 80; 1/10·25 = 2,5; ¼·25 = 6,25)'],
  ['Zwei Klippenspringer (100 kg und 70 kg) springen aus 20 m ins Wasser. Wie schnell sind sie beim Eintauchen (ohne Luftreibung)?', 'Beide ca. 72 km/h', ['Beide ca. 50 km/h', 'Der schwerere 72 km/h, der leichtere 50 km/h', 'Beide ca. 100 km/h', 'Der leichtere ist schneller'], 'v = √(2gh) = √400 = 20 m/s = 72 km/h. Die Masse kürzt sich heraus.'],
  ['Was ist kein Skalar?', 'Kraft', ['Masse', 'Zeit', 'Temperatur', 'Energie'], 'Kraft hat eine Richtung → Vektor. Ebenso Geschwindigkeit, Beschleunigung, Impuls.'],
  ['Wie verhält sich die Geschwindigkeit im freien Fall ohne Luftreibung?', 'Sie steigt linear', ['Sie steigt exponentiell', 'Sie bleibt konstant', 'Sie steigt bis zu einem Maximalwert', 'Sie steigt, solange die Beschleunigung steigt'], 'v = g·t, g ist konstant. Ein Maximalwert entsteht nur mit Luftwiderstand.'],
  ['In welche Richtung wirkt die Reibungskraft auf einen bewegten Körper?', 'Entgegen der Bewegungsrichtung', ['In Bewegungsrichtung', 'Radial zur Bewegung', 'Senkrecht zur Bewegung', 'Nach der Drei-Finger-Regel'], 'Reibung bremst immer.'],
  ['Was gilt für potenzielle und kinetische Energie bei einem Fadenpendel ohne Reibung?', 'Ihre Summe ist zu jeder Zeit gleich', ['Am tiefsten Punkt sind beide maximal', 'Am höchsten Punkt sind beide null', 'Am höchsten Punkt sind beide maximal', 'Am tiefsten Punkt ist Epot maximal'], 'Energieerhaltung: oben Epot max, Ekin 0; unten Ekin max, Epot min.'],
  ['Ein s-t-Diagramm zeigt eine Gerade (Weg steigt gleichmäßig mit der Zeit). Wie groß ist die Beschleunigung?', '0 m/s²', ['Sie ist gleich der Steigung', '10 m/s²', 'Sie nimmt zu', 'Sie ist negativ'], 'Gerade im s-t-Diagramm = konstante Geschwindigkeit → a = 0. Eine Parabel bedeutet Beschleunigung.'],
], 2, 1);
PK.unitsMech = () => fq([
  ['Was ist keine Einheit für Kraft?', 'Pa · m', ['kg · m/s²', 'N', 'J/m', 'W · s/m'], 'Pa · m² wäre N. Pa · m = N/m.'],
  ['Welche Einheit für Dichte ist nicht möglich?', 'Alle genannten sind möglich', ['kg/m³', 'g/dl', 'g/dm³', 'ng/mm³'], 'Jede Masse durch jedes Volumen ist eine Dichte-Einheit.'],
  ['Was ist keine Maßeinheit für Energie?', 'Watt', ['Kalorie', 'Joule', 'Elektronenvolt', 'Newtonmeter'], 'Watt ist Leistung (J/s). Kilowattstunde wäre wieder Energie.'],
  ['Welche Größe ergibt Coulomb · Volt?', 'Arbeit (Energie)', ['Leistung', 'Stromstärke', 'Widerstand', 'Kraft'], 'W = Q · U → C · V = J.'],
  ['Welche ist eine SI-Basisgröße?', 'Stromstärke (Ampere)', ['Spannung (Volt)', 'Kraft (Newton)', 'Ladung (Coulomb)', 'Energie (Joule)'], 'Basis: m, kg, s, A, K, mol, cd. Coulomb = A·s ist abgeleitet.'],
  ['50 g Nudeln haben 250 kJ. Das sind ungefähr …', '60 kcal', ['1050 kcal', '1050 Kalorien', '500 kcal', '120 kcal'], '1 kcal ≈ 4,2 kJ → 250 / 4,2 ≈ 60 kcal.'],
], 1, 1);
PK.float = () => { const m = rnd(0, 2);
  if (m === 0) { const mp = pick([50, 60, 70]), md = pick([10, 20]), A = pick([2, 1.5]), t = (mp + md) / (A * 1000) * 1000; return mcU(`Eine Person (${mp} kg) rettet sich auf eine schwimmende Holzplatte (${fmt(A)} m² Fläche, 5 cm dick, ${md} kg). Wie tief taucht die Platte ein?`, t, 'mm', [mp / (A * 1000) * 1000, t * 2, t / 2, t * 10], `Verdrängtes Wasser = Gesamtmasse ${mp + md} kg = ${fmt((mp + md) / 1000)} m³. Tiefe = ${fmt((mp + md) / 1000)} / ${fmt(A)} m² = ${fmt(t)} mm. Falle: Plattenmasse vergessen.`, 2); }
  if (m === 1) { const a = pick([10, 20]), out = pick([0.3, 0.4, 0.6]) * a, rho = (a - out) / a * 1000; return mcU(`Ein Würfel mit ${a} cm Kantenlänge schwimmt im Wasser und ragt ${fmt(out)} cm heraus. Welche Dichte hat er?`, rho, 'kg/m³', [out / a * 1000, 1000 - out * 10, rho / 2, 1000], `Eingetauchter Anteil = Dichteverhältnis: ${fmt(a - out)}/${a} = ${fmt(rho / 1000)} → ${fmt(rho)} kg/m³.`, 2); }
  const A = pick([10, 15, 20]), F = pick([6, 12, 9]), h = F / 10 / A * 1000; return mcU(`Bis zu welcher Höhe ist ein zylindrischer Messbecher (Grundfläche ${A} cm²) mit Wasser gefüllt, wenn das Wasser mit ${F} N auf den Boden drückt?`, h, 'cm', [h / 10, h * 10, F / A * 100, h * 2], `${F} N ≙ ${fmt(F / 10)} kg = ${fmt(F * 100)} cm³ Wasser. Höhe = ${fmt(F * 100)} / ${A} = ${fmt(h)} cm.`, 2); };
PK.kinStory = () => { const m = rnd(0, 6);
  if (m === 0) { const t = pick([40, 50, 60]), h = 40000 - 5 * t * t; return mcU(`Ein Fallschirmspringer springt aus 40 km Höhe. Auf welcher Höhe wäre er nach ${t} s, wenn der Luftwiderstand keine Rolle spielte?`, h, 'm', [40000 - 10 * t * t, 40000 - 10 * t, 5 * t * t, 40000 - 5 * t], `s = ½ g t² = 5 · ${t}² = ${fmt(5 * t * t)} m → ${fmt(h)} m Höhe.`, 2); }
  if (m === 1) { const t = pick([2, 2.5, 3]), d = 3e5 * t / 2; return mcU(`Ein Laserpuls wird zum Mond geschickt und kommt nach ${fmt(t)} s zurück. Wie weit ist der Mond entfernt?`, d, 'km', [d * 2, d / 1000, d / 2, d * 1.5], `s = c · t / 2 = 300 000 km/s · ${fmt(t)} s / 2 = ${fmt(d)} km. Hin- und Rückweg!`, 1, 1); }
  if (m === 2) { const v = pick([12, 16, 20]), a = pick([2, 4]), s = v * v / (2 * a); return mcU(`Ein Radfahrer rollt aus dem Stand mit ${a} m/s² bergab, bis er ${v} m/s erreicht. Welche Strecke legt er zurück?`, s, 'm', [v * v / a, v / a, s / 2, v * a], `s = v²/(2a) = ${v * v} / ${2 * a} = ${fmt(s)} m.`, 2); }
  if (m === 3) { const s1 = pick([20, 30]), v = pick([180, 270]), s2 = pick([60, 90]), t = s1 / (v / 2) + s2 / v, va = (s1 + s2) / t; return mcU(`Ein Zug beschleunigt aus dem Stand gleichmäßig ${s1} km lang auf ${v} km/h und fährt dann ${s2} km mit dieser Geschwindigkeit. Durchschnittsgeschwindigkeit?`, va, 'km/h', [(v / 2 + v) / 2, v, va - 18, v * 0.9], `Beschleunigungsphase mit Ø ${v / 2} km/h: ${fmt(s1 / (v / 2) * 60)} min. Danach ${fmt(s2 / v * 60)} min. ${s1 + s2} km / ${fmt(t)} h ≈ ${fmt(va)} km/h.`, 2, 1); }
  if (m === 4) { const v = pick([144, 180, 216]), M = pick([4, 5]), t = pick([20, 40]), F = M * 1000 * v / 3.6 / t; return mcU(`Eine Magnetschwebebahn (${M} t) fährt ${v} km/h und soll in ${t} s anhalten. Welche Kraft ist nötig?`, F / 1000, 'kN', [M * v / t, F / 100, F / 1000 * 3.6, F / 1e6], `a = ${fmt(v / 3.6)} m/s / ${t} s = ${fmt(v / 3.6 / t)} m/s². F = m·a = ${fmt(M * 1000)} kg · ${fmt(v / 3.6 / t)} = ${fmt(F / 1000)} kN.`, 2); }
  if (m === 5) { const P = pick([100, 125, 150]), mm = pick([1, 1.2, 1.5]), v = pick([72, 90, 108]), t = 0.5 * mm * 1000 * (v / 3.6) ** 2 / (P * 1000); return mcU(`Ein Auto (${fmt(mm)} t) wird mit ${P} kW mechanischer Leistung beschleunigt. Nach welcher Zeit erreicht es ${v} km/h (ohne Reibung)?`, t, 's', [t * 2, mm * 1000 * v / 3.6 / (P * 1000), t / 2, t * 3.6], `Ekin = ½ · ${fmt(mm * 1000)} · ${fmt(v / 3.6)}² = ${fmt(0.5 * mm * 1000 * (v / 3.6) ** 2)} J. t = E/P = ${fmt(t)} s.`, 2, 1); }
  const v = pick([30, 40, 50]), h = (v * Math.SQRT1_2) ** 2 / 20; return mcU(`Eine Kugel wird unter 45° mit ${v} m/s abgeschossen. Welche maximale Höhe erreicht sie (ohne Luftwiderstand)?`, h, 'm', [v * v / 20, h / 2, v, h * 1.5], `Nur der senkrechte Anteil zählt: v_y = v · sin 45° ≈ ${fmt(v * 0.707)} m/s → h = v_y²/(2g) = ${fmt(h)} m (= halbe Höhe des senkrechten Wurfs).`, 3, 1); };
PK.circStory = () => { const m = rnd(0, 2);
  if (m === 0) { const U0 = pick([100, 125, 150]), g = pick([4, 8, 10]), r = U0 / (2 * 3), v = Math.sqrt(g * 10 * r); return mcU(`Eine Astronauten-Zentrifuge hat eine Kreisbahn von ${U0} m Umfang (π ≈ 3). Welche Bahngeschwindigkeit braucht man für ${g} g?`, v * 3.6, 'km/h', [v, g * 10 * r * 3.6 / 10, Math.sqrt(g * 10 * U0) * 3.6, v * 3.6 * 1.4], `r = U/(2π) ≈ ${fmt(r)} m. a = v²/r = ${g * 10} m/s² → v = √(${g * 10} · ${fmt(r)}) ≈ ${fmt(v)} m/s ≈ ${fmt(v * 3.6)} km/h.`, 3); }
  if (m === 1) { const d = pick([40, 50, 60]), v = pick([20, 30]), n = v / (Math.PI * d / 100) * 60; return mcU(`Eine Zentrifuge hat ${d} cm Durchmesser. Bei welcher Drehzahl bewegen sich die Proben außen mit ${v} m/s?`, Math.round(n / 10) * 10, 'U/min', [Math.round(n / 20) * 10, Math.round(n / 60), Math.round(n * 2 / 10) * 10, Math.round(v / (d / 100) * 60)], `Pro Umdrehung π · d = ${fmt(Math.PI * d / 100)} m. ${v} m/s / ${fmt(Math.PI * d / 100)} m = ${fmt(n / 60)} U/s ≈ ${fmt(Math.round(n / 10) * 10)} U/min.`, 2); }
  const v = pick([18, 36, 54]), d = pick([10, 20]), mm = pick([600, 800, 1000]), F = mm * (v / 3.6) ** 2 / (d / 2); return mcU(`Ein ${mm}-kg-Auto fährt mit ${v} km/h durch eine Kurve mit ${d} m Kreis<b>durchmesser</b>. Zentripetalkraft?`, F, 'N', [F / 2, mm * (v / 3.6) ** 2 / d / 2, mm * v * v / (d / 2), F * 3.6], `F = m·v²/r mit r = ${d / 2} m: ${mm} · ${fmt(v / 3.6)}² / ${d / 2} = ${fmt(F)} N. Falle: Durchmesser statt Radius.`, 2, 1); };
PK.collide = () => { const M = pick([400, 300]), mw = pick([40, 60, 80]), v1 = pick([18, 36]), v2 = v1 * 0.75, p = M * (v1 - v2), vw = p * 0.1 / mw;
  return mcU(`Ein Zug (${M} t) rammt mit ${v1} km/h einen stehenden Wagen (${mw} t). Danach fährt der Zug ${fmt(v2)} km/h. 90 % des übertragenen Impulses gehen in Verformung. Wie schnell ist der Wagen danach?`, vw, 'km/h', [p / mw, vw * 9, vw * 2, p * 0.9 / mw], `Übertragener Impuls: ${M} t · ${fmt(v1 - v2)} km/h = ${fmt(p)} t·km/h. Nur 10 % davon bewegen den Wagen: ${fmt(p * 0.1)} / ${mw} = ${fmt(vw)} km/h.`, 3, 1); };
PK.energyStory = () => { const m = rnd(0, 3);
  if (m === 0) { const mp = pick([70, 75, 80]), mb = pick([10, 15]), h = pick([20, 30]), eta = 1 / 3, kJ = (mp + mb) * 10 * h / eta / 1000, n = kJ / 300; return mcU(`Muskeln haben ca. 33 % Wirkungsgrad. Wie viele Schokoriegel (je 300 kJ) verbraucht eine ${mp}-kg-Person zusätzlich, die mit ${mb} kg Büchern ${h} m hoch Treppen steigt?`, n, 'Riegel', [n / 3, mp * 10 * h * 3 / 1000 / 300, n * 2, n / 10], `E = (${mp}+${mb}) · 10 · ${h} = ${fmt((mp + mb) * 10 * h)} J, durch 1/3 = ${fmt(kJ)} kJ → ${fmt(n)} Riegel. Bücher nicht vergessen!`, 2); }
  if (m === 1) { const L = pick([1, 2, 5]), v = Math.sqrt(20 * L); return mcU(`Ein Fadenpendel (${L} m) wird aus 90° Auslenkung bei gestrecktem Faden losgelassen. Maximale Geschwindigkeit?`, v, 'm/s', [Math.sqrt(10 * L), 2 * Math.PI * L * 0.35, v * 2, v / 2], `Fallhöhe = Fadenlänge ${L} m. v = √(2gh) = √(${20 * L}) ≈ ${fmt(v)} m/s. Frequenzangaben wären Ablenker.`, 2); }
  if (m === 2) { const Q = pick([[10, 15, 10], [10, 10, 20]]), rho = 8000, h = pick([0.4, 0.5]), mm = Q[0] * Q[1] * Q[2] / 1e6 * rho, E = mm * 10 * h; return mcU(`Ein Uhrgewicht (Quader ${Q.join(' cm × ')} cm, Dichte 8000 kg/m³) sinkt ${fmt(h * 100)} cm ab. Welche potenzielle Energie gibt es ab?`, E, 'J', [E * 2, E / 2, mm * h, E * 10], `V = ${fmt(Q[0] * Q[1] * Q[2])} cm³ = ${fmt(Q[0] * Q[1] * Q[2] / 1e6)} m³ → m = ${fmt(mm)} kg. E = m·g·h = ${fmt(E)} J.`, 2); }
  const kW = pick([400, 544 / 1.36]), mm = pick([1800, 2000]), v = pick([100, 180]), eta = 0.9375, E = 0.5 * mm * (v / 3.6) ** 2, t = E / (kW * 1000 * eta), s = v / 3.6 / 2 * t; return mcU(`Ein E-Auto (${mm} kg) beschleunigt aus dem Stand mit ${fmt(kW)} kW, davon werden 93,75 % in Beschleunigung umgesetzt. Ungefähr nach welcher Strecke erreicht es ${v} km/h (Annahme: gleichmäßige Beschleunigung)?`, s, 'm', [s * 2, s / 2, s * 1.5, v / 3.6 * t], `E = ½ m v² = ${fmt(E)} J. t = E/P = ${fmt(t)} s. Bei gleichmäßiger Beschleunigung: s = v/2 · t = ${fmt(s)} m.`, 3, 1); };
PK.leverStory = () => { if (Math.random() < .5) { const F = pick([200, 225, 250]), L = pick([20, 24]), d = pick([4, 8]), Fn = F * L / d; return mcU(`Mit ${F} N drückt man am Ende eines ${L} cm langen Nussknackers. Die Nuss liegt ${d} cm vom Gelenk entfernt. Kraft auf die Nuss?`, Fn, 'N', [F * L / (L - d), F * d / L, F + L, Fn / 2], `Einarmiger Hebel: F · ${L} = F_Nuss · ${d} → ${fmt(Fn)} N. Achtung, ob der Abstand von der Hand oder vom Gelenk gemessen ist!`, 2); }
  const me = 80, de = 2, mm = 50, d1 = pick([1.5, 2, 2.5]), d2 = (me * de - mm * d1) / mm; return mcU(`Wippe: Du (${me} kg) sitzt 2 m vom Drehpunkt. Gegenüber sitzt ein Kind (50 kg) ${fmt(d1)} m entfernt. Wo muss ein zweites Kind (50 kg) auf derselben Seite sitzen?`, d2, 'm', [me * de / mm, d2 * 2, de - d1, d1 / 2], `${me} · 2 = 50 · ${fmt(d1)} + 50 · x → x = ${fmt(d2)} m.`, 2); };
PK.misc = () => { const m = rnd(0, 2);
  if (m === 0) { const V = pick([200, 280, 400]), rho = 703, g = V * rho / 1000; return mcU(`Wie schwer sind ${V} cm³ Oktan (Dichte 703 kg/m³)?`, g, 'g', [g * 10, g / 10, V, g * 1.4], `703 kg/m³ = 0,703 g/cm³ → ${V} · 0,703 ≈ ${fmt(g)} g.`, 1); }
  if (m === 1) { const mm = pick([36, 48]), p = pick([300, 400]) * 1000, A = mm * 10 / p, d = Math.sqrt(A / 3 * 4) * 100; return mcU(`Ein ${mm} kg schwerer Zylinder übt ${fmt(p / 1000)} kPa auf seine Grundfläche aus. Welchen Durchmesser hat er (π ≈ 3)?`, d, 'cm', [d / 2, d * 10, d * d, d * 2], `A = F/p = ${mm * 10} / ${fmt(p)} = ${fmt(A * 1e4)} cm². A = π d²/4 → d = √(4A/3) ≈ ${fmt(d)} cm.`, 3); }
  const P = pick([60, 50, 80]), h = pick([1, 2]); return mcU(`Wie viel Energie verbraucht eine ${P}-W-Glühbirne in ${h} h?`, P * 3.6 * h, 'kJ', [P * h, P * 60 * h / 1000, P * 3.6 * h * 2, P * 3600 * h], `${P} W · ${h * 3600} s = ${fmt(P * 3600 * h)} J = ${fmt(P * 3.6 * h)} kJ.`, 1); };
// Wellen
PK.wavesFacts = () => fq([
  ['Welche Aussage zu elektromagnetischen Wellen ist falsch?', 'Je größer die Frequenz, desto kleiner die Energie', ['Je kleiner die Wellenlänge, desto größer die Energie', 'Sie sind Transversalwellen', 'Sie breiten sich auch im Vakuum aus', 'Blaues Licht hat eine höhere Frequenz als rotes'], 'E = h·f: höhere Frequenz → mehr Energie.'],
  ['Was trifft auf eine elektromagnetische Welle nicht zu?', 'Die Summe aus E-Feld und B-Feld ist stets null', ['E-Feld, B-Feld und Ausbreitungsrichtung stehen senkrecht zueinander', 'Sie breitet sich mit Lichtgeschwindigkeit aus', 'Ihre Energie hängt nur von der Frequenz ab', 'Sie kann beim Menschen Krebs verursachen'], 'E und B schwingen in Phase und senkrecht zueinander, sie heben sich nicht auf. UV, Röntgen, Gamma können Krebs auslösen.'],
  ['Bei welcher Phasenverschiebung zweier gleicher Wellen wird das Interferenzmuster am schwächsten?', '3π', ['2π', '3/4 π', 'π/2', '4π'], 'Auslöschung bei ungeraden Vielfachen von π (π, 3π, 5π …). Gerade Vielfache verstärken.'],
  ['Um welchen Faktor unterscheiden sich der tiefste und der höchste hörbare Ton etwa?', 'ca. 1000 (20 Hz bis 20 kHz)', ['ca. 10', 'ca. 100', 'ca. 10 000', 'ca. 1 000 000'], 'Hörbereich etwa 20 Hz bis 20 kHz.'],
  ['Wie lang ist die Zeit zwischen zwei Nulldurchgängen der Netzspannung in Europa (50 Hz)?', '10 ms', ['20 ms', '50 ms', '25 ms', '230 ms'], 'Periode 20 ms, pro Periode 2 Nulldurchgänge → 10 ms.'],
  ['Elektromagnetische Strahlen welcher Wellenlänge kann der Mensch sehen?', 'ca. 400 bis 750 nm', ['ca. 200 m', 'ca. 4 bis 7,5 µm', 'ca. 40 bis 75 nm', 'ca. 0,4 bis 0,75 mm'], 'Sichtbares Licht: violett ~400 nm bis rot ~750 nm.'],
  ['Warum schillern CDs bunt?', 'Weil sie wie ein Mehrfachspalt (Gitter) wirken', ['Weil sie unter dem Lack bunt sind', 'Durch unterschiedliche Brechung im Lack', 'Durch chromatische Aberration', 'Weil sie farbige Folienschichten enthalten'], 'Die dichten Spuren beugen das Licht; jede Farbe wird unter anderem Winkel verstärkt.'],
  ['Ein Propeller mit 3 Flügeln dreht sich mit 3000 Umdrehungen pro Minute. Welche Frequenz hat der Schall?', '150 Hz', ['50 Hz', '180 kHz', '9000 Hz', '1 Hz'], '3000/60 = 50 U/s, jeder der 3 Flügel erzeugt einen Druckstoß → 150 Hz.'],
], 2, 1);
PK.waveCalc = () => { const m = rnd(0, 4);
  if (m === 0) { const f = pick([90, 100, 104]), l = 300 / f; return mcU(`Ein Radiosender sendet mit ${f} MHz. Wellenlänge?`, l, 'm', [l * 10, l / 10, f / 300, 300 * f / 1000], `λ = c/f = 3·10⁸ / ${f}·10⁶ = ${fmt(l)} m.`, 1); }
  if (m === 1) { const b = pick([60, 72, 90, 120]), T = 60 / b; return mcU(`Ein Herzschrittmacher ist auf ${b} Schläge pro Minute eingestellt. Periodendauer?`, T, 's', [b / 60, T * 2, 1 / b, T / 2], `T = 60 s / ${b} = ${fmt(T)} s.`, 1); }
  if (m === 2) { const f = pick([1000, 1397, 2000]), l = 340 / (f / 2); return mcU(`Ein Ton hat ${fmt(f)} Hz. Wie groß ist die Wellenlänge des Tons eine Oktave tiefer in Luft (340 m/s)?`, l, 'm', [340 / f, 340 / (f * 2), l * 2, f / 340], `Eine Oktave tiefer = halbe Frequenz ${fmt(f / 2)} Hz → λ = 340 / ${fmt(f / 2)} ≈ ${fmt(l)} m.`, 2); }
  if (m === 3) { const D = pick([400, 800]), mm = pick([200, 400]), x = mm / 1000 * 10 / D * 100; return mcU(`Eine Feder (D = ${D} N/m) wird mit ${mm} g belastet. Wie weit dehnt sie sich?`, x, 'cm', [x * 10, x / 10, mm / D, x * 2], `F = ${fmt(mm / 100)} N → s = F/D = ${fmt(mm / 100 / D)} m = ${fmt(x)} cm.`, 1); }
  const n = pick([10, 12, 20]), k = pick([[0.25, 4, 0.25], [4, 0.25, 4], [2, 2, 1]]); return LV(mc4(`Ein Federpendel schafft ${n} Schwingungen in 10 s. Wie viele schafft es, wenn die Federkonstante ${k[0] === 0.25 ? 'geviertelt' : k[0] === 4 ? 'vervierfacht' : 'verdoppelt'} und die Masse ${k[1] === 4 ? 'vervierfacht' : k[1] === 0.25 ? 'geviertelt' : 'verdoppelt'} wird?`, fmt(n * Math.sqrt(k[0] / k[1])), [fmt(n * k[0] / k[1]), fmt(n), fmt(n * 2), fmt(n / 2), fmt(n * 4)].filter(x => x !== fmt(n * Math.sqrt(k[0] / k[1]))), `f ∝ √(D/m) → Faktor √(${fmt(k[0])}/${fmt(k[1])}) = ${fmt(Math.sqrt(k[0] / k[1]))}.`), { lvl: 2 }); };
PK.photonMol = () => { const l = pick([400, 500, 600]), E = 6.6e-34 * 3e8 / (l * 1e-9) * 6e23 / 1000; return mcU(`Ein „Einstein“ ist 1 mol Photonen. Welche Energie hat 1 Einstein Licht mit ${l} nm (h = 6,6·10⁻³⁴ Js, N_A = 6·10²³)?`, E, 'kJ', [E * 2, E / 1000 * 1000 / 10, E * 1.5, E / 2], `E = h·c/λ = 6,6·10⁻³⁴ · 3·10⁸ / ${l}·10⁻⁹ = ${fmt(E / 6e23 * 1000)} J pro Photon. · 6·10²³ ≈ ${fmt(E)} kJ.`, 3); };
PK.damp = () => { const k = pick([[100, 20], [1000, 30], [800, 29], [10, 10]]); return mcU(`Das Dämpfungsmaß ist 10 dB · lg(P_ein / P_aus). Wie groß ist es bei einer Dämpfung auf 1/${k[0]} der Eingangsleistung?`, k[1], 'dB', [k[1] * 2, k[1] / 10, k[0] / 10, k[1] + 10], `lg ${k[0]} ≈ ${fmt(Math.log10(k[0]))} → ${fmt(k[1])} dB. (lg 8 ≈ 0,9 → 800 ≈ 2,9.)`, 2, 1); };
// Wärme
PK.gasFacts = () => fq([
  ['Ein ideales Gas ist in einem Würfel. Die Kantenlänge wird verdoppelt (T und n gleich). Wie ändert sich der Druck?', 'Auf ein Achtel', ['Auf die Hälfte', 'Auf ein Viertel', 'Auf das Achtfache', 'Auf ein Sechzehntel'], 'Volumen ∝ Kante³ → ×8. p·V konstant → p ÷ 8.'],
  ['Wozu ist die Temperatur eines Gases direkt proportional?', 'Zur mittleren kinetischen Energie der Teilchen', ['Zur Ionisierungsenergie', 'Zur Elektronegativität', 'Zum Volumen der Atome', 'Zur Dichte'], 'Temperatur ist ein Maß für die Teilchenbewegung (in Kelvin).'],
  ['Welche Kurve zeigt p gegen V für ein ideales Gas bei konstanter Temperatur?', 'Eine Hyperbel (p ∝ 1/V)', ['Eine steigende Gerade', 'Eine fallende Gerade', 'Eine Parabel', 'Eine Exponentialkurve'], 'Boyle-Mariotte: p·V = konst.'],
], 1, 1);
PK.heatStory = () => { const m = rnd(0, 2);
  if (m === 0) { const mm = pick([10, 20]), dT = pick([15, 20]), e = 0.05, Q = mm * (0.95 * 4.2 + e * 2.4) * dT; return mcU(`Ein Bierfass (${mm} kg, 5 % Ethanol, Rest Wasser) soll um ${dT} K gekühlt werden. c(Wasser) = 4,2, c(Ethanol) = 2,4 kJ/(kg·K). Wie viel Wärme muss man entziehen?`, Q, 'kJ', [mm * 4.2 * dT, mm * 2.4 * dT, Q * 0.5, mm * 3.3 * dT], `${fmt(mm * 0.95)} kg · 4,2 · ${dT} + ${fmt(mm * 0.05)} kg · 2,4 · ${dT} = ${fmt(Q)} kJ.`, 2, 1); }
  if (m === 1) { const P = pick([200, 400]), mm = 1, t = pick([1, 2]), dT = 10, c = P * t * 60 / (mm * 1000 * dT); return mcU(`Ein ${P}-W-Heizgerät erwärmt 1 kg einer Flüssigkeit in ${t} min um ${dT} K. Spezifische Wärmekapazität?`, c, 'J/(g·K)', [c * 10, c / 10, P / dT, c * 60], `Q = P·t = ${P} · ${t * 60} = ${fmt(P * t * 60)} J. c = Q/(m·ΔT) = ${fmt(P * t * 60)} / (1000 g · ${dT} K) = ${fmt(c)} J/(g·K).`, 2); }
  const L = pick([2, 5, 10]), dT = pick([50, 60]), a = 11.8e-6, dL = a * L * dT * 1000; return mcU(`Eisen dehnt sich um α = 11,8·10⁻⁶ pro K aus. Um wie viel wird ein ${L} m langes Rohr länger, wenn es um ${dT} K wärmer wird?`, dL, 'mm', [dL * 10, dL / 10, dL * 2, a * dT * 1000], `ΔL = α · L · ΔT = 11,8·10⁻⁶ · ${L} · ${dT} = ${fmt(dL)} mm.`, 2); };
// Optik
PK.lensMore = () => { const m = rnd(0, 2);
  if (m === 0) { const k = pick([3, 4, 5]), p = Math.round((1 - 1 / (k - 1)) * 100); return LV(mc4(`Eine Sammellinse bildet einen Gegenstand ab, der in ${k}-facher Brennweite steht. Um wie viel Prozent ist das Bild kleiner als der Gegenstand?`, `${p} %`, [`${Math.round(100 / k)} %`, `${Math.round(100 - 100 / k)} %`, `${Math.round(100 / (k - 1))} %`, '50 %', '25 %', '75 %', '80 %'].filter((x, i, a) => x !== `${p} %` && a.indexOf(x) === i).slice(0, 4), `1/f = 1/g + 1/b → b = ${k}f/${k - 1}. Abbildungsmaßstab b/g = 1/${k - 1} → Bild ${p} % kleiner.`), { lvl: 3, alt: 1 }); }
  if (m === 1) { const f1 = pick([5, 10]), D2 = pick([-5, -10, -20]), D = 100 / f1 + D2, r = D > 0 ? `Sie sammeln sich ${fmt(100 / D)} cm hinter den Linsen` : D === 0 ? 'Sie verlaufen weiter parallel' : 'Sie laufen auseinander'; return LV(mc4(`Eine Sammellinse (f = ${f1} cm) und eine Streulinse (${D2} dpt) liegen direkt hintereinander. Was passiert mit parallelen Lichtstrahlen?`, r, ['Sie laufen auseinander', 'Sie verlaufen weiter parallel', `Sie sammeln sich ${f1} cm hinter den Linsen`, `Sie sammeln sich ${fmt(f1 * 2)} cm hinter den Linsen`, `Sie sammeln sich ${fmt(f1 * 4)} cm hinter den Linsen`].filter(x => x !== r), `D = ${fmt(100 / f1)} + (${D2}) = ${fmt(D)} dpt. Positiv = sammelnd, negativ = zerstreuend, null = parallel.`), { lvl: 2 }); }
  return fq([['Der Schatten eines Gegenstands fällt auf eine Wand. Was trifft zu?', 'Ein ausgedehnter Leuchtstab erzeugt einen anderen Schatten als eine Punktquelle', ['Die Größe bleibt bei jeder Entfernung der Lichtquelle gleich', 'Der Schatten ist spiegelverkehrt', 'Die Form ändert sich mit dem Abstand einer Punktquelle', 'Halbschatten entsteht nur bei einer Punktquelle'], 'Punktquelle: scharfer Kernschatten. Ausgedehnte Quelle oder mehrere Quellen: Halbschatten.'],
    ['Welche zwei Linsen ergeben zusammen eine Brennweite von 30 cm?', 'Sammellinse 20 cm + Streulinse −60 cm', ['Sammellinse 20 cm + Sammellinse 50 cm', 'Sammellinse 10 cm + Sammellinse 50 cm', 'Sammellinse 10 cm + Streulinse −60 cm', 'Sammellinse 15 cm + Sammellinse 15 cm'], '5 dpt − 1,67 dpt = 3,33 dpt → 30 cm. Immer in Dioptrien umrechnen!']], 2, 1); };
// Elektrizität
PK.elecFacts = () => fq([
  ['Zwei Ladungen +q und −q ziehen sich an. Was ist richtig?', 'Verdoppelt man beide Ladungen, wird die Kraft 4-mal so groß', ['Die positive zieht die negative stärker an', 'Bei doppeltem Abstand wird die Kraft 4-mal so groß', 'Die Kraft ist proportional zum Abstand', 'Die Kraft wirkt nur bei gleichen Ladungen'], 'Actio = Reactio, F ∝ q₁q₂/r².'],
  ['In einem Stromkreis ist ein ohmscher Widerstand von 40 Ω. Die Spannung wird verfünffacht. Welchen Wert hat der Widerstand dann?', '40 Ω', ['200 Ω', '8 Ω', '10 Ω', '1,6 Ω'], 'Ein ohmscher Widerstand ist konstant; nur der Strom ändert sich.'],
  ['Zwei Widerstände (10 Ω und 20 Ω) liegen parallel. Gesamtwiderstand?', 'ca. 6,7 Ω', ['30 Ω', '15 Ω', '10 Ω', '0,15 Ω'], '1/R = 1/10 + 1/20 = 3/20 → 6,67 Ω. Parallel ist immer kleiner als der kleinste.'],
  ['Vier Widerstände (5, 10, 20, 40 Ω) liegen parallel. Am kleinsten liegen 12 V. Welche Spannung hat die Quelle?', '12 V', ['900 V', '960 V', '300 V', '48 V'], 'Parallel: überall dieselbe Spannung.'],
  ['Welcher Strom fließt durch einen 6-kΩ-Widerstand an 15 V, der parallel zu einem 3-kΩ-Widerstand liegt?', '2,5 mA', ['2500 A', '7,5 mA', '5 mA', '1,7 mA'], 'Parallel liegt jeder Zweig an voller Spannung: 15 V / 6 kΩ = 2,5 mA. Der andere Widerstand ist Ablenker.'],
  ['Was gilt für die Kraft zwischen zwei Punktladungen?', 'Sie ist umgekehrt proportional zum Quadrat des Abstands', ['Sie ist umgekehrt proportional zum Produkt der Ladungen', 'Sie ist proportional zum Quadrat der Ladungen', 'Sie ist proportional zum Abstand', 'Sie wirkt nur bei gleichen Ladungen'], 'Coulomb: F = k · q₁q₂ / r².'],
], 1, 1);
PK.elecCalc = () => { const m = rnd(0, 6);
  if (m === 0) { const P = pick([1200, 2300, 920]), I = P / 230; return mcU(`Ein ${P}-W-Gerät hängt an einer deutschen Haushaltssteckdose. Welcher Strom fließt?`, I, 'A', [P / 100, I * 2, 230 / P, P / 230 / 1.41], `U = 230 V (muss man wissen!). I = P/U = ${fmt(I)} A.`, 1); }
  if (m === 1) { const R = pick([30, 20, 40]), U0 = pick([240, 120]), I = U0 / (R / 1000); return mcU(`Welcher Strom fließt durch ${R} mΩ bei ${U0} V?`, I, 'A', [U0 / R, I * 10, I / 1000, R / U0], `${R} mΩ = ${fmt(R / 1000)} Ω → I = ${U0} / ${fmt(R / 1000)} = ${fmt(I)} A. Auf die Vorsilbe achten!`, 1); }
  if (m === 2) { const I = pick([10, 20, 30]), R = pick([5, 10]), P = (I / 1000) ** 2 * R * 1000; return mcU(`Welche Wärmeleistung hat ein Heizdraht mit ${R} kΩ bei ${I} mA?`, P, 'W', [P / 1000, I * R, P * 1000, I * R / 1000], `P = I²·R = (${fmt(I / 1000)} A)² · ${R * 1000} Ω = ${fmt(P)} W.`, 1); }
  if (m === 3) { const U0 = pick([400, 230]), P = pick([50, 100]), R = U0 * U0 / P; return mcU(`Welchen Widerstand hat ein Gerät, das bei ${U0} V ${P} W aufnimmt?`, R / 1000, 'kΩ', [U0 / P / 1000, P / U0, R / 100, U0 * P / 1000], `P = U²/R → R = ${U0}² / ${P} = ${fmt(R)} Ω = ${fmt(R / 1000)} kΩ.`, 1); }
  if (m === 4) { const U1 = pick([4, 5]), P1 = pick([3.2, 2, 5]), U2 = U1 * pick([1.5, 2]), P2 = P1 * (U2 / U1) ** 2; return mcU(`An einem ohmschen Verbraucher ergibt sich bei ${U1} V eine Leistung von ${fmt(P1)} W. Welche Leistung bei ${fmt(U2)} V?`, P2, 'W', [P1 * U2 / U1, P2 * 2, P1 + U2 - U1, P1 * (U2 / U1) ** 3], `P = U²/R ∝ U²: (${fmt(U2)}/${U1})² = ${fmt((U2 / U1) ** 2)} → ${fmt(P2)} W.`, 2, 1); }
  if (m === 5) { const U0 = pick([24, 32]), R = 16, n = 4, P = U0 * U0 / R; return mcU(`Ein Akku (${U0} V) versorgt ${n} Lampen (je ${R} Ω), die parallel geschaltet sind. Welche Leistung nimmt jede auf, wenn alle leuchten?`, P, 'W', [P / n, P * n, U0 * U0 / (R * n), P / 2], `Parallel: jede Lampe an vollen ${U0} V → P = U²/R = ${fmt(P)} W, unabhängig davon, wie viele leuchten.`, 2, 1); }
  const R1 = pick([2.5, 5]), R2 = pick([12.5, 20]), U1 = pick([10, 15]), Ug = U1 * (R1 + R2) / R1; return mcU(`R1 = ${fmt(R1)} Ω und R2 = ${fmt(R2)} Ω liegen in Reihe. An R1 misst man ${U1} V. Welche Spannung misst ein Voltmeter über R1 und R2 zusammen?`, Ug, 'V', [U1 * R2 / R1, Ug * 2, U1 + R2, U1 * (R1 + R2)], `I = ${U1}/${fmt(R1)} = ${fmt(U1 / R1)} A. U = I · (R1+R2) = ${fmt(Ug)} V.`, 2, 1); };
PK.divider = () => { const R2 = pick([85.5, 45, 90]), k = pick([-1, 1]), R1 = k < 0 ? R2 / 10 : R2 * 10; return mcU(`Spannungsteiler: Welchen Wert hat R1, wenn R2 = ${fmt(R2)} kΩ und lg(U1/U2) = ${k}?`, R1, 'kΩ', [k < 0 ? R2 * 10 : R2 / 10, R2, R1 / 10, R1 * 100], `In Reihe gilt U1/U2 = R1/R2. lg = ${k} → Verhältnis ${k < 0 ? '1/10' : '10'} → R1 = ${fmt(R1)} kΩ.`, 2, 1); };
PK.bulbCharge = () => { const P = pick([55, 60, 100]), U0 = pick([220, 230]), Q = P / U0 * 3600; return mcU(`Eine Glühbirne hat die Kenndaten ${P} W / ${U0} V. Welche Ladung fließt in einer Stunde durch sie?`, Q, 'C', [P / U0 * 60, Q / 1.6e-19 / 1e22, Q * 2, P * U0], `I = P/U = ${fmt(P / U0)} A. Q = I · t = ${fmt(P / U0)} · 3600 s ≈ ${fmt(Q)} C.`, 2); };

// ===== Kurs-Abgleich 21.12.: Physik-Lücken (eigene Formulierungen) =====
PK.leverLift = () => {
  const m = pick([20, 30, 40, 50, 60]), L = pick([1.5, 2, 2.4, 3]), a = pick([0.3, 0.4, 0.5, 0.6]), G = m * 10;
  if (Math.random() < .6) { const F = G * a / (L - a);
    return mcU(`Eine Kiste (${m} kg) soll mit einer ${fmt(L)} m langen Stange angehoben werden. Ein Keil unter der Stange dient als Drehpunkt, die Kiste liegt ${fmt(a * 100)} cm vom Keil entfernt auf dem einen Stangenende. Mit welcher Kraft muss man das andere Ende mindestens herunterdrücken? (g = 10 m/s²)`, F, 'N', [G * a / L, G * L / a, G, F / 10, G * (L - a) / a], `Hebelgesetz: Last · Lastarm = Kraft · Kraftarm. Kraftarm = ${fmt(L)} m − ${fmt(a)} m = ${fmt(L - a)} m (nicht die ganze Stange!). F = ${G} N · ${fmt(a)} m / ${fmt(L - a)} m = ${fmt(F)} N.`, 2, 1); }
  const F = pick([100, 150, 200, 250]); const x = F * L / (G + F);
  return mcU(`Eine Kiste (${m} kg) soll mit einer ${fmt(L)} m langen Stange als zweiarmigem Hebel angehoben werden. Am anderen Ende drückt man mit ${F} N. Wie weit darf die Kiste höchstens vom Keil (Drehpunkt) entfernt liegen? (g = 10 m/s²)`, x * 100, 'cm', [F * L / G * 100, L * 100 / 2, (L - x) * 100, x * 1000, x * 10], `G · x = F · (L − x) → x = F · L / (G + F) = ${F} · ${fmt(L)} / (${G} + ${F}) = ${fmt(x, 3)} m. Falle: Kraftarm = ganze Stange setzen.`, 3, 1);
};
PK.radTime = () => {
  const f = pick([0.5, 1, 2, 4, 5]), t = pick([0.1, 0.25, 0.5, 0.75, 1, 1.5]), k = 2 * f * t; // Winkel = k·π
  const P = x => (Math.abs(x - 1) < 1e-9 ? 'π' : fmt(x) + 'π') + ' rad';
  return LV(mc4(`Ein Körper kreist mit der Frequenz ${fmt(f)} Hz. Welchen Winkel (im Bogenmaß) überstreicht er in ${fmt(t)} s?`, P(k), [P(k / 2), P(k * 2), P(f * t), P(k + 1), P(k * 4)].filter(x => x !== P(k)),
    `ω = 2π · f = ${P(2 * f).replace(' rad', '')} rad/s. Winkel = ω · t = ${P(2 * f).replace(' rad', '')} · ${fmt(t)} s = ${P(k)}. Eine volle Umdrehung = 2π.`), { lvl: 2 });
};
PK.torqueAngle = () => {
  const m = pick([2, 4, 5, 10]), r = pick([0.5, 1, 1.2, 2]), A = pick([[25, 0.42, 0.9], [30, 0.5, 0.87], [60, 0.87, 0.5], [37, 0.6, 0.8]]), F = m * 10, M = F * r * A[2];
  return mcU(`Ein ${fmt(r)} m langer, einarmiger Hebel ist um ${A[0]}° gegen die Waagerechte nach oben geneigt. Am Ende hängt eine Last von ${m} kg senkrecht nach unten. Welches Drehmoment bewirkt sie ungefähr? (g = 10 m/s², sin ${A[0]}° ≈ ${fmt(A[1])}, cos ${A[0]}° ≈ ${fmt(A[2])})`, M, 'N·m', [F * r * A[1], F * r, m * r * A[2], F * r / A[2], M * 10], `Drehmoment = Kraft · senkrechter Abstand zur Wirkungslinie. Die Gewichtskraft wirkt senkrecht, wirksam ist daher der waagerechte Anteil des Hebelarms: r · cos α = ${fmt(r)} · ${fmt(A[2])} = ${fmt(r * A[2])} m. M = ${F} N · ${fmt(r * A[2])} m = ${fmt(M)} N·m. Falle: sin statt cos nehmen. Skizze machen!`, 3);
};
PK.railgun = () => {
  const s = pick([5, 10, 20, 2]), t = pick([0.01, 0.02, 0.005, 0.004]), v = 2 * s / t;
  return mcU(`Ein Geschoss wird aus der Ruhe auf einer Strecke von ${s} m innerhalb von ${fmt(t * 1000)} ms gleichmäßig beschleunigt. Mit welcher Geschwindigkeit verlässt es die Beschleunigungsstrecke?`, v, 'm/s', [s / t, s / (2 * t), v * 2, v / 10, 2 * s / (t * t)], `Gleichmäßig aus der Ruhe: Durchschnittsgeschwindigkeit = v/2. s = (v/2) · t → v = 2 s / t = 2 · ${s} / ${fmt(t)} = ${fmt(v)} m/s. Falle: s/t ist nur der Durchschnitt.`, 2);
};
PK.expand = () => {
  const M = pick([['Eisen', 11.8], ['Kupfer', 16.5], ['Aluminium', 23.1]]), L = pick([2, 5, 10, 20]), T1 = pick([10, 20]), T2 = pick([60, 80, 100]), dT = T2 - T1, dL = M[1] * 1e-6 * L * dT * 1000;
  return mcU(`Der Längenausdehnungskoeffizient α gibt die relative Längenänderung ΔL/L pro Kelvin an. ${M[0]} hat α ≈ ${fmt(M[1])} · 10⁻⁶ K⁻¹. Um wie viel verlängert sich ein ${L} m langes ${M[0]}rohr, wenn es von ${T1} °C auf ${T2} °C erwärmt wird?`, dL, 'mm', [dL * 10, dL / 10, M[1] * 1e-6 * L * T2 * 1000, M[1] * 1e-6 * L * (T2 + 273) * 1000, dL * 2], `ΔL = α · L · ΔT = ${fmt(M[1])} · 10⁻⁶ · ${L} m · ${dT} K = ${fmt(dL / 1000, 4)} m = ${fmt(dL)} mm. Nur die Temperatur-Differenz zählt (Kelvin oder °C ist dabei egal).`, 2);
};
PK.bodyHeat = () => {
  const E = pick([1800, 2000, 2400, 3000]), use = pick([[1, 3], [1, 4], [1, 5]]), m = pick([60, 70, 80]), c = pick([2, 3, 3.5]), dT = pick([2, 3, 4]);
  const Pw = E * (1 - use[0] / use[1]), Q = m * c * dT, tmin = Q / Pw * 60;
  return mcU(`Ein Radfahrer setzt pro Stunde ${E} kJ um. Nur ${use[0]}/${use[1]} davon dient der Fortbewegung, der Rest wird zu Wärme. Nach wie vielen Minuten stiege seine Körpertemperatur um ${dT} K, wenn er keine Wärme abgeben könnte? (Masse ${m} kg, Wärmekapazität ${fmt(c)} kJ/(kg·K))`, Math.round(tmin), 'min', [Math.round(Q / E * 60), Math.round(Q / (E * use[0] / use[1]) * 60), Math.round(tmin / 2), Math.round(tmin * 1.6), Math.round(tmin / 60 * 100)], `Nötige Wärme Q = m · c · ΔT = ${m} · ${fmt(c)} · ${dT} = ${fmt(Q)} kJ. Abwärme pro Stunde: ${use[1] - use[0]}/${use[1]} von ${E} kJ = ${fmt(Pw)} kJ. Zeit = ${fmt(Q)} / ${fmt(Pw)} h = ${fmt(Q / Pw, 3)} h ≈ ${Math.round(tmin)} min. Falle: mit dem gesamten Umsatz rechnen.`, 3);
};
const PSOURCES = {
  'p-groessen': [{ label: 'Kurs: Einheiten-Fragen', gen: PK.unitsMech, alt: 1 }, { label: 'Kurs: Dichte & Masse', gen: PK.misc }, { label: 'Kurs: SI-Einheiten & Einheitentricks', gen: PK.siUnit }, { label: 'Kurs: Umrechnen', gen: PK.convert }, { label: 'km/h und m/s', gen: PG.kmh }, { label: 'Celsius und Kelvin', gen: PG.temp }, { label: 'Einheiten zerlegen', gen: PG.units }, { label: 'Rechnen mit Einheiten', gen: PG.unitTrick }, { label: 'Bogenmaß', gen: PG.rad }, { label: 'Wissensfragen', gen: PQ('p-groessen') }],
  'p-bewegung': [{ label: 'Kurs: Proportionalitäten', gen: PK.propMech, alt: 1 }, { label: 'Kurs: Bewegungs-Geschichten', gen: PK.kinStory, alt: 1 }, { label: 'Kurs: Zusammenstoß', gen: PK.collide, alt: 1 }, { label: 'Kurs: Bremsweg ∝ v²', gen: PK.brake, alt: 1 }, { label: 'Kurs: Gefälle', gen: PK.slope, alt: 1 }, { label: 'Kurs: Ultraschall-Echo', gen: PK.ultra, alt: 1 }, { label: 'Kurs: Vogel & Pythagoras', gen: PK.pyth, alt: 1 }, { label: 'Kurs: Beschleunigungsstrecke', gen: PK.railgun }, { label: 'Beschleunigen & Bremsen', gen: PG.accel }, { label: 'Freier Fall', gen: PG.fall }, { label: 'Impuls & Stöße', gen: PG.impulse, alt: 1 }, { label: 'Durchschnittsgeschwindigkeit', gen: PG.avg }, { label: 'Wissensfragen', gen: PQ('p-bewegung') }, { label: 'Altfragen-Wissen', gen: PQA('p-bewegung'), alt: 1, hide: 1 }],
  'p-kraft': [{ label: 'Kurs: Energie-Geschichten', gen: PK.energyStory }, { label: 'Kurs: Druck & Flächen', gen: PK.pressMany }, { label: 'Kurs: Taucherflasche', gen: PK.diver, alt: 1 }, { label: 'Kurs: Spritze (Pascal)', gen: PK.syringe, alt: 1 }, { label: 'Kurs: Hebebühne', gen: PK.hydraulic, alt: 1 }, { label: 'Kurs: Drohne hebt Last', gen: PK.dynLift, alt: 1 }, { label: 'Kurs: Ekin skaliert', gen: PK.ekinScale }, { label: 'Kurs: Kran & Wirkungsgrad', gen: PK.machine, alt: 1 }, { label: 'Kurs: zwei Federn', gen: PK.springs2, alt: 1 }, { label: 'F = m·a', gen: PG.force }, { label: 'Energie', gen: PG.energy }, { label: 'Leistung & Wirkungsgrad', gen: PG.power }, { label: 'Druck', gen: PG.pressure }, { label: 'Wissensfragen', gen: PQ('p-kraft') }],
  'p-hebel': [{ label: 'Kurs: Nussknacker & Wippe', gen: PK.leverStory }, { label: 'Kurs: Kiste mit Stange anheben', gen: PK.leverLift, alt: 1 }, { label: 'Kurs: Drehmoment am schrägen Hebel', gen: PK.torqueAngle }, { label: 'Hebel & Drehmoment', gen: PG.lever }, { label: 'Flaschenzug', gen: PG.pulley, alt: 1 }, { label: 'Wissensfragen', gen: PQ('p-hebel') }, { label: 'Altfragen-Wissen', gen: PQA('p-hebel'), alt: 1, hide: 1 }],
  'p-dichte': [{ label: 'Kurs: Schwimmen & Eintauchen', gen: PK.float }, { label: 'Kurs: Dichte mit Federwaage', gen: PK.buoyScale, alt: 1 }, { label: 'Kurs: Schweben = 0 J', gen: PK.zeroWork, alt: 1 }, { label: 'Dichte, Auftrieb, Eintauchen', gen: PG.density }, { label: 'Wissensfragen', gen: PQ('p-dichte') }],
  'p-kreis': [{ label: 'Kurs: Zentrifuge & Kurve', gen: PK.circStory, alt: 1 }, { label: 'Kurs: Zentrifuge', gen: PK.centrif, alt: 1 }, { label: 'Kurs: Reifen ω & f', gen: PK.wheel, alt: 1 }, { label: 'Kurs: Zahnräder', gen: PK.gears, alt: 1 }, { label: 'Zentripetalkraft', gen: PG.centri }, { label: 'Bogenmaß & Umdrehungen', gen: PG.rad, w: 0.5 }, { label: 'Kurs: Winkel aus Frequenz & Zeit', gen: PK.radTime }, { label: 'Wissensfragen', gen: PQ('p-kreis') }],
  'p-vektor': [{ label: 'Kräfte addieren', gen: PG.vector }, { label: 'Würfe', gen: PG.throw, w: 0.6 }, { label: 'Wissensfragen', gen: PQ('p-vektor') }],
  'p-wellen': [{ label: 'Kurs: Wellen-Rechnen', gen: PK.waveCalc }, { label: 'Kurs: Wellen-Wissen', gen: PK.wavesFacts, alt: 1 }, { label: 'Kurs: Pendel', gen: PK.pendulum }, { label: 'Kurs: Wellen-Fallen', gen: PK.waveTrick }, { label: 'Kurs: Sinus an der Wand', gen: PK.sineWall, alt: 1 }, { label: 'Periode, Frequenz, Wellenlänge', gen: PG.period }, { label: 'Federn', gen: PG.spring }, { label: 'Wissensfragen', gen: PQ('p-wellen') }],
  'p-em': [{ label: 'Kurs: Photonen pro Mol', gen: PK.photonMol }, { label: 'Kurs: Medienwechsel', gen: PK.waveMed, alt: 1 }, { label: 'Kurs: Lambert-Beer', gen: PK.lambert, alt: 1 }, { label: 'Licht & Photonen', gen: PG.light }, { label: 'Wissensfragen', gen: PQ('p-em') }],
  'p-akustik': [{ label: 'Kurs: Dämpfungsmaß', gen: PK.damp, alt: 1 }, { label: 'Kurs: Dezibel zählen', gen: PK.dbCount, alt: 1 }, { label: 'Schallpegel (dB)', gen: PG.pegel }, { label: 'Schall in Luft & Wasser', gen: PG.medium }, { label: 'Wissensfragen', gen: PQ('p-akustik') }],
  'p-waerme': [{ label: 'Kurs: Gas-Wissen', gen: PK.gasFacts, alt: 1 }, { label: 'Kurs: Wärme-Geschichten', gen: PK.heatStory, alt: 1 }, { label: 'Kurs: Kelvin-Falle', gen: PK.kelvin }, { label: 'Kurs: Druck ↔ Volumen in %', gen: PK.pVol }, { label: 'Kurs: Heizleistung', gen: PK.heatPow, alt: 1 }, { label: 'Kurs: Wärme-Verhältnis', gen: PK.heatRatio, alt: 1 }, { label: 'Kurs: Mischtemperatur', gen: PK.mixT }, { label: 'Kurs: gebündeltes Licht', gen: PK.beam, alt: 1 }, { label: 'Kurs: Längenausdehnung', gen: PK.expand }, { label: 'Kurs: Abwärme im Körper', gen: PK.bodyHeat }, { label: 'Wärmemenge Q = c·m·ΔT', gen: PG.heat }, { label: 'Gasgesetze', gen: PG.gas }, { label: 'Temperatur in Kelvin', gen: PG.temp, w: 0.4 }, { label: 'Wissensfragen', gen: PQ('p-waerme') }, { label: 'Altfragen-Wissen', gen: PQA('p-waerme'), alt: 1, hide: 1 }],
  'p-strom': [{ label: 'Kurs: Strom-Wissen', gen: PK.elecFacts, alt: 1 }, { label: 'Kurs: Strom-Rechnen', gen: PK.elecCalc, alt: 1 }, { label: 'Kurs: Spannungsteiler', gen: PK.divider, alt: 1 }, { label: 'Kurs: Ladung einer Glühbirne', gen: PK.bulbCharge }, { label: 'Kurs: Reihenschaltung', gen: PK.serial }, { label: 'Kurs: gemischte Schaltung', gen: PK.mixedR, alt: 1 }, { label: 'Kurs: Messgeräte & Schaltungsfragen', gen: PK.meter, alt: 1 }, { label: 'Kurs: Coulomb', gen: PK.coulomb }, { label: 'Kurs: Ladung & Ionen', gen: PK.charge, alt: 1 }, { label: 'Kurs: Kondensatoren parallel', gen: PK.capPar, alt: 1 }, { label: 'Kurs: Wie viele Widerstände?', gen: PK.nResist, alt: 1 }, { label: 'Kurs: Feld-Arbeit W = qEd', gen: PK.field, alt: 1 }, { label: 'Kurs: Shunt', gen: PK.shunt, alt: 1 }, { label: 'Kurs: Voltmeter belastet', gen: PK.voltLoad, alt: 1 }, { label: 'Ohmsches Gesetz & Ladung', gen: PG.ohm }, { label: 'Schaltungen', gen: PG.circuit }, { label: 'Wissensfragen', gen: PQ('p-strom') }, { label: 'Altfragen-Wissen', gen: PQA('p-strom'), alt: 1, hide: 1 }],
  'p-eleistung': [{ label: 'Kurs: Heizdraht & Strom', gen: PK.heatWire, alt: 1 }, { label: 'Kurs: Stromkosten', gen: PK.cost, alt: 1 }, { label: 'Kurs: idealer Trafo', gen: PK.trafoP, alt: 1 }, { label: 'Kurs: Strahlendosis 1/r²', gen: PK.dose, alt: 1 }, { label: 'Leistung, Energie, Effektivwert', gen: PG.epower }, { label: 'Transformator', gen: PG.trafo, alt: 1 }, { label: 'Wissensfragen', gen: PQ('p-eleistung') }, { label: 'Altfragen-Wissen', gen: PQA('p-eleistung'), alt: 1, hide: 1 }],
  'p-optik': [{ label: 'Kurs: Linsen & Schatten', gen: PK.lensMore, alt: 1 }, { label: 'Kurs: Linsen addieren', gen: PK.lensAdd }, { label: 'Kurs: Bildarten', gen: PK.imageType, alt: 1 }, { label: 'Kurs: Krümmungsradius', gen: PK.radius, alt: 1 }, { label: 'Kurs: Snellius', gen: PK.snell, alt: 1 }, { label: 'Kurs: Optik-Wissen', gen: PK.optFacts }, { label: 'Brechung', gen: PG.refract }, { label: 'Linsen, Brillen, Dioptrien', gen: PG.lens }, { label: 'Wissensfragen', gen: PQ('p-optik') }, { label: 'Altfragen-Wissen', gen: PQA('p-optik'), alt: 1, hide: 1 }]
};

// ================= Biologie: Generatoren =================
const BQ = id => fromQuiz(BQUIZ[id]), BQA = id => fromQuiz(BQUIZ[id].filter(x => x.alt));
const BG = {};
const SPEC = [['Mensch', 46], ['Hund', 78], ['Fruchtfliege', 8], ['Erbse', 14], ['Katze', 38], ['Maus', 40], ['Kartoffel', 48], ['Pferd', 64], ['Roggen', 14]];
BG.ploidy = () => {
  const [sp, d] = pick(SPEC), h = d / 2, m = rnd(0, 5);
  const T = [
    [`Wie viele Chromatiden enthält eine Körperzelle (${sp}, 2n = ${d}) in der Metaphase der Mitose?`, 2 * d, `Vor der Mitose wurde in der S-Phase verdoppelt: ${d} Zwei-Chromatid-Chromosomen = ${2 * d} Chromatiden.`],
    [`Wie viele Chromosomen hat jede Tochterzelle nach einer Mitose (${sp}, 2n = ${d})?`, d, `Mitose erhält den Chromosomensatz: wieder ${d} (als Ein-Chromatid-Chromosomen).`],
    [`Wie viele Chromosomen enthält eine reife Keimzelle (${sp}, 2n = ${d})?`, h, `Meiose halbiert: 1n = ${h}.`],
    [`Wie viele Chromatiden hat eine Zelle (${sp}, 2n = ${d}) direkt nach der Meiose I?`, d, `Nach Meiose I: ${h} Chromosomen, jedes noch mit 2 Chromatiden = ${d} Chromatiden (1n 2C).`],
    [`Wie viele Chromatiden hat eine Körperzelle (${sp}, 2n = ${d}) in der G1-Phase?`, d, `G1: noch nicht verdoppelt, ${d} Ein-Chromatid-Chromosomen (2n 2C).`],
    [`Wie viele Chromatiden hat eine Körperzelle (${sp}, 2n = ${d}) in der G2-Phase?`, 2 * d, `Nach der S-Phase: ${d} · 2 = ${2 * d} Chromatiden (2n 4C).`]
  ][m];
  return mc4(T[0], String(T[1]), [h, d, 2 * d, 4 * d, d / 4, d + 2].filter(x => x !== T[1] && Number.isInteger(x)).map(String), T[2], { lvl: 2 });
};
BG.combos = () => {
  const [sp, d] = pick(SPEC.filter(s => s[1] <= 16)), h = d / 2, k = 2 ** h;
  return mc4(`Bei einer Art mit 2n = ${d} (${sp}): Wie viele genetisch verschiedene Keimzellen sind allein durch die zufällige Verteilung der Chromosomen in der Meiose I möglich (ohne Crossing-over)?`, String(k), [String(2 * h), String(h * h), String(2 ** d), String(k / 2), String(d)], `Jedes der ${h} Paare hat 2 Möglichkeiten: 2^${h} = ${k}.`, { lvl: 2 });
};
BG.nC = () => {
  const P = [['G1-Phase einer Körperzelle', '2n 2C'], ['G2-Phase einer Körperzelle', '2n 4C'], ['Metaphase der Mitose', '2n 4C'], ['Tochterzelle direkt nach der Mitose', '2n 2C'], ['Zelle direkt nach der Meiose I', '1n 2C'], ['reife Keimzelle nach der Meiose II', '1n 1C'], ['Metaphase der Meiose II', '1n 2C']];
  const [p, r] = pick(P);
  return mc4(`Welcher Chromosomensatz liegt beim Menschen in der ${p} vor?`, r, ['2n 2C', '2n 4C', '1n 2C', '1n 1C', '4n 4C'], `n = Varianten jedes Chromosoms, C = Chromatiden pro Chromosomen-Typ. ${p}: ${r}.`);
};
BG.proEu = () => {
  const L = [['Zellkern', 'nur Eukaryoten'], ['Mitochondrien', 'nur Eukaryoten'], ['Golgi-Apparat', 'nur Eukaryoten'], ['Endoplasmatisches Retikulum', 'nur Eukaryoten'], ['Lysosomen', 'nur Eukaryoten'], ['Zentrosom', 'nur Eukaryoten'], ['echtes Zytoskelett', 'nur Eukaryoten'], ['80S-Ribosomen im Zytoplasma', 'nur Eukaryoten'], ['Mitose', 'nur Eukaryoten'], ['Zellwand aus Murein', 'nur Prokaryoten'], ['Kernäquivalent (Nukleoid)', 'nur Prokaryoten'], ['70S-Ribosomen frei im Zytoplasma als einzige Ribosomen', 'nur Prokaryoten'], ['Ribosomen', 'bei beiden'], ['Zellmembran aus Phospholipiden', 'bei beiden'], ['DNA als Erbsubstanz', 'bei beiden'], ['Zytoplasma', 'bei beiden']];
  const [s, r] = pick(L);
  return mc4(`Wo kommt das vor: ${s}?`, r, ['nur Eukaryoten', 'nur Prokaryoten', 'bei beiden', 'nur bei Viren'], r === 'nur Eukaryoten' ? 'Membranumhüllte Organellen, Kern, Zytoskelett und Mitose gibt es nur bei Eukaryoten.' : r === 'nur Prokaryoten' ? 'Typisch für Bakterien und Archaeen.' : 'Grundausstattung jeder Zelle.');
};
BG.organelle = () => {
  const L = [['Abbau endozytierter Makromoleküle durch Hydrolyse', 'Lysosom'], ['Sortieren und Ausschleusen von Exportproteinen', 'Golgi-Apparat'], ['Synthese von Steroidhormonen und Phospholipiden', 'glattes ER'], ['Translation von Export- und Membranproteinen', 'raues ER'], ['Citratzyklus und Atmungskette', 'Mitochondrium'], ['Abbau von H₂O₂ durch Katalase', 'Peroxisom'], ['Bildung der Ribosomen', 'Nukleolus'], ['Organisation des Spindelapparats', 'Zentrosom'], ['Photosynthese', 'Chloroplast']];
  const [f, r] = pick(L);
  return mc4(`Welche Struktur ist hauptsächlich zuständig für: ${f}?`, r, L.map(x => x[1]), `${f} → ${r}.`);
};
BG.phase = () => {
  const L = [['Chromosomen kondensieren, Zentrosomen wandern zu den Polen, Spindel bildet sich', 'Prophase'], ['Alle Chromosomen stehen in der Äquatorialebene', 'Metaphase'], ['Schwester-Chromatiden werden zu den Polen gezogen', 'Anaphase'], ['Kernhülle bildet sich neu, Chromosomen entspiralisieren', 'Telophase'], ['Die DNA wird verdoppelt', 'S-Phase'], ['Zelle ruht dauerhaft und teilt sich nicht mehr', 'G0-Phase']];
  const [d, r] = pick(L);
  return mc4(`In welcher Phase passiert das? „${d}“`, r, L.map(x => x[1]), `${r}. Merke: Metaphase = alle in der Mitte; danach wird getrennt.`);
};
BG.hemm = () => {
  const L = [['Der Hemmstoff bindet im aktiven Zentrum.', 'kompetitiv'], ['Mehr Substrat hebt die Hemmung auf.', 'kompetitiv'], ['Die Maximalgeschwindigkeit bleibt erreichbar.', 'kompetitiv'], ['Der Hemmstoff bindet allosterisch.', 'nicht-kompetitiv'], ['Die Maximalgeschwindigkeit sinkt.', 'nicht-kompetitiv'], ['Mehr Substrat hilft nicht.', 'nicht-kompetitiv'], ['Die Reaktionsgeschwindigkeit sinkt bei mittlerer Substratkonzentration.', 'beide']];
  const [s, r] = pick(L);
  return mc4(`„${s}“ Zu welcher Hemmung passt die Aussage?`, r, ['kompetitiv', 'nicht-kompetitiv', 'beide', 'keine von beiden'], 'Kompetitiv: aktives Zentrum, Substrat verdrängt, v_max gleich. Nicht-kompetitiv: andere Stelle, v_max sinkt.');
};
BG.atmCalc = () => {
  const m = rnd(0, 4);
  if (m === 0) { const n = pick([0.5, 1, 2, 3, 5, 6, 10]), g = n * 180, ans = 2 * n; return mcU(`Wie viel Mol Pyruvat entstehen bei der Glykolyse von ${fmt(g)} g Glucose? (M = 180 g/mol)`, ans, 'mol', [n, ans * 2, g / 90 / 10, n * 3], `${fmt(g)} g : 180 g/mol = ${fmt(n)} mol Glucose. Jede Glucose → 2 Pyruvat → ${fmt(ans)} mol.`, 1); }
  if (m === 1) { const n = pick([1, 2, 3, 5]), ery = Math.random() < 0.5, ans = ery ? 2 * n : 32 * n; return mcU(ery ? `Wie viel Mol ATP gewinnt ein Erythrozyt aus ${n} mol Glucose?` : `Wie viel Mol ATP gewinnt eine Leberzelle unter Sauerstoff aus ${n} mol Glucose höchstens (ca.)?`, ans, 'mol', ery ? [n, 4 * n, 32 * n, 36 * n] : [2 * n, 38 * n, 4 * n, 16 * n], ery ? 'Erythrozyten haben keine Mitochondrien → nur Glykolyse: 2 ATP pro Glucose.' : 'Aerob ca. 30–32 ATP pro Glucose (Prokaryoten 36–38).', 1); }
  if (m === 2) { const n = pick([1, 2, 3, 4]), w = pick(['Citratzyklus', 'gesamte Zellatmung', 'Pyruvatdehydrogenase']), per = { 'Citratzyklus': 4, 'gesamte Zellatmung': 6, 'Pyruvatdehydrogenase': 2 }[w], ans = per * n; return mcU(`Wie viele CO₂-Moleküle entstehen aus ${n} Glucose-Molekül${n > 1 ? 'en' : ''} in der ${w === 'gesamte Zellatmung' ? 'gesamten Zellatmung' : w}?`, ans, '', [2 * n, 4 * n, 6 * n, n, 12 * n].filter(x => x !== ans), 'PDH: 1 CO₂ pro Pyruvat (2 pro Glucose). Citratzyklus: 2 pro Umlauf, 2 Umläufe (4 pro Glucose). Zusammen 6.', 1); }
  if (m === 3) { const [nm, f, M] = pick([['Pyruvat', 'C₃H₃O₃⁻', 87], ['Brenztraubensäure', 'C₃H₄O₃', 88], ['Laktat', 'C₃H₅O₃⁻', 89], ['Milchsäure', 'C₃H₆O₃', 90], ['Glucose', 'C₆H₁₂O₆', 180]]); return mcU(`Wie groß ist die molare Masse von ${nm} (${f})? (C = 12, H = 1, O = 16)`, M, 'g/mol', [M - 30, M + 5, M - 20, M + 10, M * 2], `${f}: Atommassen addieren. Die Ladung ändert die Masse (praktisch) nicht.`, 1); }
  const n = pick([1, 2, 3]), what = pick([['NADH', 10], ['FADH₂', 2], ['Elektronen', 24]]); return mcU(`Wie viele ${what[0]} werden aus ${n} Glucose für die Atmungskette bereitgestellt?`, what[1] * n, '', [what[1] * n * 2, 12 * n, 2 * n, 8 * n].filter(x => x !== what[1] * n), 'Pro Glucose: 10 NADH + 2 FADH₂ = 12 Transporter × 2 Elektronen = 24 Elektronen.', 1);
};
BG.atmOrt = () => {
  const L = [['Glykolyse (Mensch)', 'Zytoplasma'], ['Citratzyklus (Mensch)', 'Mitochondrienmatrix'], ['Pyruvatdehydrogenase (Mensch)', 'Mitochondrienmatrix'], ['Atmungskette (Mensch)', 'innere Mitochondrienmembran'], ['Atmungskette (Bakterium)', 'Zellmembran'], ['Citratzyklus (Bakterium)', 'Zytoplasma'], ['Citratzyklus (Erythrozyt)', 'findet nicht statt'], ['Laktatbildung', 'Zytoplasma']];
  const [s, r] = pick(L);
  return mc4(`Wo findet das statt: ${s}?`, r, ['Zytoplasma', 'Mitochondrienmatrix', 'innere Mitochondrienmembran', 'äußere Mitochondrienmembran', 'Zellmembran', 'findet nicht statt'], 'Glykolyse im Zytoplasma, Citratzyklus und PDH in der Matrix, Atmungskette in der inneren Membran. Prokaryoten: Zytoplasma und Zellmembran. Erythrozyten: nur Glykolyse.');
};
BG.chromSet = () => {
  const L = [['ein Spermium', ['22 Autosomen + X', '22 Autosomen + Y']], ['eine reife Eizelle', ['22 Autosomen + X']], ['eine weibliche Leberzelle in G1', ['44 Autosomen + XX']], ['eine männliche Nervenzelle', ['44 Autosomen + XY']], ['ein reifer Erythrozyt', ['keine Chromosomen']]];
  const [c, r] = pick(L), right = pick(r);
  return mc4(`Welche Chromosomenausstattung kann ${c} haben?`, right, ['22 Autosomen + X', '22 Autosomen + Y', '44 Autosomen + XX', '44 Autosomen + XY', '23 Autosomen + X', 'keine Chromosomen', '46 Autosomen + XY'].filter(x => !r.includes(x)), 'Keimzellen haploid: 22 + 1 Gonosom. Körperzellen diploid: 44 + XX/XY. Erythrozyten haben keinen Kern.');
};
BG.apPhase = () => {
  const L = [['Na⁺-Einstrom über spannungsgesteuerte Kanäle', 'Depolarisation'], ['K⁺-Ausstrom über spannungsgesteuerte Kanäle', 'Repolarisation'], ['Membran kurz negativer als in Ruhe', 'Hyperpolarisation'], ['Membran fast nur für K⁺ durchlässig, ca. −70 mV', 'Ruhepotenzial'], ['Kein AP auslösbar, egal wie stark der Reiz', 'absolute Refraktärzeit'], ['AP nur mit stärkerem Reiz als normal', 'relative Refraktärzeit']];
  const [d, r] = pick(L);
  if (Math.random() < 0.5) return mc4(`Welche Phase oder welcher Zustand passt? „${d}“`, r, L.map(x => x[1]), 'Ruhe (K⁺) → Schwelle → Depolarisation (Na⁺ rein) → Repolarisation (K⁺ raus) → Hyperpolarisation; Refraktärzeit, weil Na⁺-Kanäle erst wieder bereit werden müssen.');
  const I = [['Na⁺-Einstrom', 'positiver (Depolarisation)'], ['K⁺-Ausstrom', 'negativer'], ['Cl⁻-Einstrom', 'negativer'], ['Ca²⁺-Einstrom', 'positiver (Depolarisation)'], ['Cl⁻-Ausstrom', 'positiver (Depolarisation)'], ['K⁺-Einstrom', 'positiver (Depolarisation)']];
  const [ion, eff] = pick(I);
  return mc4(`Wie verändert ein ${ion} das Membranpotenzial der Zelle?`, eff, ['positiver (Depolarisation)', 'negativer', 'gar nicht', 'erst positiver, dann sofort negativer'], 'Positive Ladung hinein oder negative hinaus → positiver. Positive hinaus oder negative hinein → negativer.');
};
BG.eye = () => {
  const L = [['Sehen in der Dunkelheit', 'Stäbchen'], ['Farbsehen', 'Zapfen'], ['Ort des schärfsten Sehens', 'gelber Fleck'], ['Austritt des Sehnervs, keine Photorezeptoren', 'Papille'], ['Nur Zapfen, Umschaltung 1:1', 'Fovea'], ['Gibt das Signal der Photorezeptoren an Ganglienzellen weiter', 'Bipolarzelle'], ['Ihre Axone bilden den Sehnerv', 'Ganglienzelle'], ['Blende, steuert den Lichteinfall', 'Iris'], ['Höchste Empfindlichkeit für grünes Licht', 'Stäbchen']];
  const [d, r] = pick(L);
  if (Math.random() < 0.6) return mc4(`Welche Struktur passt am ehesten? „${d}“`, r, [...new Set(L.map(x => x[1]))], 'Stäbchen: Nacht, grau, sehr empfindlich. Zapfen: Tag, Farbe. Makula/gelber Fleck: schärfstes Sehen, Fovea in der Mitte. Papille: blinder Fleck.');
  const P = [['Amphetamin', 'weit'], ['Kokain', 'weit'], ['Heroin', 'eng'], ['Morphin (Opiat)', 'eng'], ['eine Stresssituation', 'weit'], ['helles Licht', 'eng'], ['Dunkelheit', 'weit']];
  const [x, e] = pick(P);
  return mc4(`Wie verändern sich die Pupillen am ehesten durch ${x}?`, e, ['weit', 'eng', 'gar nicht', 'ungleich (eine weit, eine eng)'], 'Aktivierend und Stress, Dunkelheit → weit. Opiate und helles Licht → eng.');
};
BG.ear = () => {
  const v = pick([0, 0, 1, 2]);
  if (v === 0) { const L = [['Überträgt die Schwingung auf das ovale Fenster', 'Steigbügel'], ['Wird als Erstes vom Schall in Schwingung versetzt', 'Trommelfell'], ['Luftgefüllter Raum des Mittelohrs', 'Paukenhöhle'], ['Verbindet Mittelohr und Rachen', 'Tuba auditiva'], ['Wandelt Schwingung in elektrische Signale um (Hören)', 'Haarzellen der Cochlea'], ['Misst Drehbeschleunigung', 'Bogengänge'], ['Misst Linearbeschleunigung und Kopfhaltung', 'Maculaorgane'], ['Leitet Signale des Gleichgewichtsorgans ans Gehirn', 'Nervus vestibularis'], ['Membran zwischen Mittelohr und Cochlea', 'ovales Fenster']];
    const [d, r] = pick(L); return mc4(`Welche Struktur passt am ehesten? „${d}“`, r, [...new Set(L.map(x => x[1]))], 'Äußeres Ohr → Trommelfell → Hammer, Amboss, Steigbügel (Mittelohr) → ovales Fenster → Cochlea (Haarzellen) → Hörnerv. Gleichgewicht: Bogengänge (Drehung), Maculaorgane (linear).'); }
  if (v === 1) { const C = [['Trommelfellriss', 'Luftleitung reduziert, Knochenleitung normal'], ['Mittelohrentzündung', 'Luftleitung reduziert, Knochenleitung normal'], ['Lärmschaden der Haarzellen', 'Luft- und Knochenleitung reduziert'], ['Schädigung des Hörnervs', 'Luft- und Knochenleitung reduziert'], ['Verlegter äußerer Gehörgang', 'Luftleitung reduziert, Knochenleitung normal']];
    const [c, r] = pick(C); return mc4(`Welcher Hörtest-Befund passt am ehesten zu: ${c}?`, r, ['Luftleitung reduziert, Knochenleitung normal', 'Luft- und Knochenleitung reduziert', 'Knochenleitung reduziert, Luftleitung normal', 'Beide normal'], 'Leitungsstörung (außen, Mittelohr): nur Luftleitung schlechter, denn die Knochenleitung erreicht das intakte Innenohr direkt. Empfindungsstörung (Innenohr, Nerv): beides schlechter.'); }
  const M = [['Ein Karussell dreht sich seit einer Minute gleichmäßig, Augen geschlossen', 'Keine Bewegung'], ['Ein Aufzug fährt plötzlich an', 'Linearbeschleunigung (Maculaorgane)'], ['Man dreht den Kopf schnell zur Seite', 'Drehbeschleunigung (Bogengänge)'], ['Ein Flugzeug fliegt ruhig mit konstanter Geschwindigkeit', 'Keine Bewegung'], ['Man neigt den Kopf und hält ihn schräg', 'Kopfhaltung (Maculaorgane)'], ['Ein Auto bremst stark', 'Linearbeschleunigung (Maculaorgane)']];
  const [m, r] = pick(M); return mc4(`Was registriert das Gleichgewichtsorgan am ehesten? ${m}.`, r, [...new Set(M.map(x => x[1]))], 'Nur Beschleunigungen werden wahrgenommen. Bogengänge: Drehung. Maculaorgane (Utriculus, Sacculus): geradlinig und, über die Erdbeschleunigung, die Kopfhaltung.');
};
BG.mono = () => {
  // eigene Organismen und Merkmale; monohybride Kreuzungen
  const ORG = [['Erbsen', 'Blütenfarbe', 'violett', 'weiß', 'rosa'], ['Mäusen', 'Fellfarbe', 'schwarz', 'weiß', 'grau'], ['Löwenmäulchen', 'Blütenfarbe', 'rot', 'gelb', 'orange'], ['Schafen', 'Fellfarbe', 'weiß', 'schwarz', 'grau'], ['Tomaten', 'Fruchtfarbe', 'rot', 'gelb', 'orange'], ['Hühnern', 'Gefiederfarbe', 'schwarz', 'weiß', 'blaugrau']];
  const [org, mk, D, r, mix] = pick(ORG), inter = Math.random() < .35, t = rnd(0, 4);
  const mode = inter ? `intermediär (Mischform ${mix})` : `dominant-rezessiv (${D} dominant)`;
  if (t === 0) { const right = inter ? `${D} : ${mix} : ${r} = 1 : 2 : 1` : `${D} : ${r} = 3 : 1`; return mc4(`Bei ${org} wird die ${mk} ${mode} vererbt. Reinerbig ${D} × reinerbig ${r}, dann F1 × F1. Wie verteilen sich die Phänotypen in der F2?`, right, [inter ? `${D} : ${r} = 3 : 1` : `${D} : ${mix} : ${r} = 1 : 2 : 1`, `alle ${inter ? mix : D}`, `${D} : ${r} = 1 : 1`, `${D} : ${r} = 1 : 3`, `${D} : ${r} = 9 : 7`], `F1 alle heterozygot. F1 × F1: Genotypen 1 : 2 : 1. ${inter ? 'Heterozygote sehen anders aus → Phänotypen ebenfalls 1 : 2 : 1.' : 'AA und Aa sehen gleich aus → 3 : 1.'}`); }
  if (t === 1) return mc4(`Bei ${org} wird die ${mk} ${mode} vererbt. Reinerbig ${D} wird mit reinerbig ${r} gekreuzt. Wie sieht die F1 aus?`, inter ? `alle ${mix}` : `alle ${D}`, [inter ? `alle ${D}` : `alle ${mix}`, `${D} : ${r} = 3 : 1`, `${D} : ${r} = 1 : 1`, `alle ${r}`, '1 : 2 : 1'], 'Uniformitätsregel: Alle F1 sind Aa und sehen gleich aus.');
  if (t === 2) return mc4(`Bei ${org} wird die ${mk} ${mode} vererbt. Ein heterozygotes Individuum wird mit einem reinerbig ${r}en gekreuzt (Rückkreuzung). Welcher Anteil der Nachkommen ist ${r}?`, '50 %', ['25 %', '75 %', '0 %', '100 %', '12,5 %'], 'Aa × aa → Aa : aa = 1 : 1.');
  if (t === 3) return mc4(`Bei ${org} wird die ${mk} ${mode} vererbt. Zwei Heterozygote werden gekreuzt. Welcher Anteil der Nachkommen ist reinerbig ${D}?`, '25 %', ['50 %', '75 %', '33 %', '0 %', '100 %'], 'AA : Aa : aa = 1 : 2 : 1 → AA = 1/4.');
  if (inter) return mc4(`Bei ${org} wird die ${mk} intermediär vererbt (${D} × ${r} → ${mix}). Welcher Anteil der Nachkommen zweier ${mix}er Eltern ist ${mix}?`, '50 %', ['25 %', '75 %', '100 %', '0 %'], 'Mischform = heterozygot. Aa × Aa → Aa = 2/4.');
  return mc4(`Bei ${org} ist ${D} dominant über ${r}. Von den ${D}en Nachkommen zweier heterozygoter Eltern: Welcher Anteil davon ist heterozygot?`, '2/3', ['1/2', '3/4', '1/4', '1/3'], `Die ${D}en Nachkommen sind AA oder Aa (1 : 2) → 2 von 3 sind Aa. Falle: nicht 1/2, weil nur die ${D}en gezählt werden.`, { lvl: 2 });
};
BG.dihy = () => {
  const SETS = [['Kürbissen', ['weiß', 'gelb'], ['scheibenförmig', 'kugelig']], ['Meerschweinchen', ['schwarz', 'braun'], ['rau', 'glatt']], ['Erbsen', ['hoch', 'zwergwüchsig'], ['rund', 'runzelig']], ['Rindern', ['schwarz', 'rot'], ['ungescheckt', 'gescheckt']], ['Fliegen', ['graukörperig', 'schwarzkörperig'], ['langflügelig', 'stummelflügelig']]];
  const [org, [A, a], [B, b]] = pick(SETS), t = rnd(0, 3);
  const FR = { '9/16': '56,25 %', '3/16': '18,75 %', '1/16': '6,25 %', '6/16': '37,5 %', '4/16': '25 %', '12/16': '75 %' };
  const head = `Bei ${org} ist ${A} dominant über ${a} und ${B} dominant über ${b}. Die Gene liegen auf verschiedenen Chromosomen.`;
  if (t === 0) { const [ph, f] = pick([[`${A} und ${b}`, '3/16'], [`${a} und ${B}`, '3/16'], [`${a} und ${b}`, '1/16'], [`${A} und ${B}`, '9/16']]); return mc4(`${head} Zwei Individuen, für beide Merkmale heterozygot, werden gekreuzt. Welcher Anteil der Nachkommen ist ${ph}?`, FR[f], Object.values(FR).filter(x => x !== FR[f]), `Einzeln rechnen und multiplizieren: dominant 3/4, rezessiv 1/4 → ${f} = ${FR[f]}.`, { lvl: 2, alt: 1 }); }
  if (t === 1) return mc4(`${head} Reinerbig ${A}-${B} wird mit reinerbig ${a}-${b} gekreuzt. Wie ist das Verhältnis ${a}-${B} : ${A}-${b} : ${a}-${b} : ${A}-${B} in der F1?`, '0 : 0 : 0 : 1', ['9 : 3 : 3 : 1', '1 : 3 : 3 : 9', '3 : 3 : 1 : 9', '1 : 1 : 1 : 1'], 'Uniformitätsregel: F1 alle doppelt heterozygot → alle zeigen beide dominanten Merkmale. Achtung auf die Reihenfolge in der Frage!', { alt: 1 });
  if (t === 2) return mc4(`${head} Die F1 (doppelt heterozygot) wird untereinander gekreuzt. Wie viele verschiedene Phänotypen gibt es in der F2, und wie viele Keimzelltypen bildet ein F1-Individuum?`, '4 Phänotypen, 4 Keimzelltypen', ['9 Phänotypen, 4 Keimzelltypen', '4 Phänotypen, 2 Keimzelltypen', '16 Phänotypen, 4 Keimzelltypen', '3 Phänotypen, 2 Keimzelltypen'], 'Keimzellen AB, Ab, aB, ab. Phänotypen: beide dominant, je eins rezessiv (2), beide rezessiv = 4 (9 : 3 : 3 : 1). Genotypen wären 9.');
  return mc4(`${head} Ein doppelt heterozygotes Individuum wird mit einem für beide Merkmale reinerbig rezessiven gekreuzt. Welches Verhältnis der Phänotypen erwartet man?`, '1 : 1 : 1 : 1', ['9 : 3 : 3 : 1', '3 : 1', '1 : 2 : 1', 'alle gleich'], 'AaBb × aabb: Die 4 Keimzelltypen des einen Elternteils zeigen sich direkt → 1 : 1 : 1 : 1.', { lvl: 2 });
};
BG.pene = () => {
  const pen = pick([50, 60, 70, 80, 90]);
  if (Math.random() < .6) { const v = 0.75 * pen; return mc4(`Ein autosomal dominantes Allel hat eine Penetranz von ${pen} % (homo- wie heterozygot). Beide Eltern sind heterozygot. Wie wahrscheinlich zeigt ein Kind das Merkmal?`, `${fmt(v)} %`, [`${pen} %`, '75 %', `${fmt(pen / 2)} %`, `${fmt(pen / 4)} %`, `${fmt(100 - v)} %`], `Mindestens ein dominantes Allel: 3/4. Mal Penetranz: 0,75 · ${fmt(pen / 100)} = ${fmt(v / 100)}.`, { lvl: 2 }); }
  const v = pen / 2; return mc4(`Ein dominantes Allel hat eine Penetranz von ${pen} %. Ein Elternteil ist heterozygot, der andere trägt das Allel nicht. Wie wahrscheinlich zeigt ein Kind das Merkmal?`, `${fmt(v)} %`, [`${pen} %`, '50 %', `${fmt(v / 2)} %`, `${fmt(0.75 * pen)} %`, '25 %'], `Aa × aa → Aa mit 1/2, davon zeigen es ${pen} %: ${fmt(v)} %.`, { lvl: 2 });
};
// ===== Klassische Genetik Teil 2 (24.12.): Erbgänge, Stammbäume, Blutgruppen, Hardy-Weinberg, Beratung =====
// Stammbaum zeichnen: P = [{sex:'m'|'f', gen, x, fa, mo, aff, q (Fragezeichen)}]
function pedSVG(P) {
  const S = 46, R = 13, RH = 78, pad = 22, xs = P.map(p => p.x), mn = Math.min(...xs), mx = Math.max(...xs), gmax = Math.max(...P.map(p => p.gen));
  const X = p => pad + (p.x - mn) * S + S / 2, Y = g => pad + g * RH + R;
  const W = (mx - mn + 1) * S + 2 * pad, H = (gmax + 1) * RH + pad;
  let ln = '', sy = '';
  const L = (x1, y1, x2, y2) => { ln += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
  const fams = {};
  P.forEach((p, i) => { if (p.fa != null) (fams[p.fa + '-' + p.mo] = fams[p.fa + '-' + p.mo] || []).push(p); });
  const done = {};
  P.forEach((p, i) => { if (p.sp == null || done[i]) return; const s = P[p.sp]; done[i] = done[p.sp] = 1; const [l, r] = X(p) < X(s) ? [p, s] : [s, p]; L(X(l) + R, Y(p.gen), X(r) - R, Y(p.gen)); });
  Object.entries(fams).forEach(([k, kids]) => {
    const [f, m] = k.split('-').map(Number), cx = (X(P[f]) + X(P[m])) / 2, y0 = Y(P[f].gen), yb = Y(P[f].gen + 1) - R - 14;
    L(cx, y0, cx, yb); const kx = kids.map(X); L(Math.min(cx, ...kx), yb, Math.max(cx, ...kx), yb); kids.forEach(c => L(X(c), yb, X(c), Y(c.gen) - R));
  });
  P.forEach(p => {
    const x = X(p), y = Y(p.gen), fill = p.aff ? 'currentColor' : 'none', d = p.q ? ' stroke-dasharray="3 3"' : '';
    sy += p.sex === 'm' ? `<rect x="${x - R}" y="${y - R}" width="${2 * R}" height="${2 * R}" fill="${fill}"${d}/>` : `<circle cx="${x}" cy="${y}" r="${R}" fill="${fill}"${d}/>`;
    if (p.q) sy += `<text x="${x}" y="${y + 5}" font-size="15" font-weight="700" text-anchor="middle" stroke="none" fill="currentColor">?</text>`;
    if (p.lab) sy += `<text x="${x}" y="${y + R + 14}" font-size="12" text-anchor="middle" stroke="none" fill="currentColor">${p.lab}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%;height:auto;color:var(--ink)" role="img" aria-label="Stammbaum"><g stroke="currentColor" stroke-width="2">${ln}${sy}</g></svg>`;
}
const PED_LEG = '<span class="muted" style="font-size:.85em">○ Frau, □ Mann, ausgefüllt = phänotypisch krank</span>';
// Familie aufbauen: Generation I Paar, II 3–4 Kinder (die äußeren beiden verheiratet), III deren Kinder
function pedFamily(sexHint) {
  const P = [], add = (sex, gen, fa, mo) => { const p = { sex, gen, fa, mo, sp: null, i: P.length }; P.push(p); return p; };
  const a = add('m', 0, null, null), b = add('f', 0, null, null); a.sp = 1; b.sp = 0;
  const n2 = rnd(3, 4), G2 = [];
  for (let k = 0; k < n2; k++) G2.push(add(pick(['m', 'f']), 1, 0, 1));
  if (sexHint) { G2[0].sex = sexHint[0]; G2[n2 - 1].sex = sexHint[1]; }
  let s = 0; const K = [];
  G2.forEach((c, j) => {
    const mar = j === 0 || j === n2 - 1;
    if (!mar) { c.x = s; s += 1.2; return; }
    const sp = add(c.sex === 'm' ? 'f' : 'm', 1, null, null); sp.inlaw = 1; c.sp = sp.i; sp.sp = c.i;
    const nk = rnd(2, 3), w = Math.max(2, nk), cx = s + (w - 1) / 2;
    if (j === 0) { sp.x = cx - .5; c.x = cx + .5; } else { c.x = cx - .5; sp.x = cx + .5; }
    const fa = c.sex === 'm' ? c : sp, mo = c.sex === 'm' ? sp : c;
    for (let k = 0; k < nk; k++) { const kid = add(pick(['m', 'f']), 2, fa.i, mo.i); kid.x = cx - (nk - 1) / 2 + k; }
    s += w + .4;
  });
  const g2x = G2.map(c => c.x), m = (Math.min(...g2x) + Math.max(...g2x)) / 2; a.x = m - .5; b.x = m + .5;
  return P;
}
function pedNumber(P) { P.slice().sort((p, q) => p.gen - q.gen || p.x - q.x).forEach((p, k) => { p.lab = k + 1; }); }
// Vererbung simulieren. g = Zahl kranker Allele (autosomal), X: Mann 0/1, Frau 0/1/2, mito: 0/1
function pedSim(P, mode) {
  const inh = (g, max) => Math.random() < g / max ? 1 : 0;
  P.forEach(p => {
    if (p.fa == null) {
      if (p.inlaw) p.g = mode === 'AR' ? (Math.random() < .5 ? 1 : 0) : 0;
      else if (p.gen === 0) {
        if (mode === 'AD') p.g = 0; else if (mode === 'AR') p.g = 1; else if (mode === 'XR') p.g = p.sex === 'f' ? 1 : 0; else p.g = p.sex === 'f' ? 1 : 0;
      }
      return;
    }
    const f = P[p.fa], m = P[p.mo];
    if (mode === 'AD' || mode === 'AR') p.g = inh(f.g, 2) + inh(m.g, 2);
    else if (mode === 'XR') p.g = p.sex === 'm' ? inh(m.g, 2) : f.g + inh(m.g, 2);
    else p.g = m.g;
  });
  if (mode === 'AD') { const r = pick([0, 1]); P[r].g = 1; P.forEach(p => { if (p.fa != null) { const f = P[p.fa], m = P[p.mo]; p.g = inh(f.g, 2) + inh(m.g, 2); } }); }
  P.forEach(p => { p.aff = mode === 'AD' ? p.g >= 1 : mode === 'AR' ? p.g === 2 : mode === 'XR' ? (p.sex === 'm' ? p.g === 1 : p.g === 2) : p.g === 1; });
}
function pedOk(P, mode) {
  const aff = P.filter(p => p.aff), kidsOf = p => P.filter(c => c.fa === p.i || c.mo === p.i), par = p => p.fa == null ? null : [P[p.fa], P[p.mo]];
  if (aff.length < 2 || aff.length > P.length - 3) return false;
  if (mode === 'AD') {
    const fs = P.some(p => p.sex === 'm' && p.aff && kidsOf(p).some(c => c.sex === 'm' && c.aff));
    const fd = P.some(p => p.sex === 'm' && p.aff && kidsOf(p).some(c => c.sex === 'f' && !c.aff));
    return fs && fd && [0, 1, 2].every(g => aff.some(p => p.gen === g)) && aff.some(p => p.sex === 'f');
  }
  if (mode === 'AR') return aff.some(p => p.sex === 'f' && par(p) && !par(p)[0].aff && !par(p)[1].aff) && P.slice(0, 2).every(p => !p.aff);
  if (mode === 'XR') return aff.length >= 3 && aff.every(p => p.sex === 'm') && aff.some(p => p.gen === 2 && par(p) && !par(p)[1].aff && !par(p)[1].inlaw);
  // mito: kranker Sohn mit Kindern (alle gesund) und kranke Tochter mit Kindern (alle krank)
  return P.some(p => p.sex === 'm' && p.aff && kidsOf(p).length) && P.some(p => p.sex === 'f' && p.aff && p.gen === 1 && kidsOf(p).length);
}
function pedMake(mode) {
  for (let t = 0; t < 400; t++) { const P = pedFamily(mode === 'MI' ? shuffle(['m', 'f']) : null); pedSim(P, mode); if (pedOk(P, mode)) { pedNumber(P); return P; } }
  return null;
}
const PED_NAME = { AD: 'Autosomal-dominant', AR: 'Autosomal-rezessiv', XR: 'X-chromosomal-rezessiv', MI: 'Mitochondrial', XD: 'X-chromosomal-dominant', Y: 'Y-chromosomal' };
const PED_WHY = {
  AD: 'Jede kranke Person hat einen kranken Elternteil, die Krankheit ist in jeder Generation da, beide Geschlechter sind betroffen, und ein kranker Vater gibt sie an einen Sohn weiter (geht weder X-chromosomal noch mitochondrial).',
  AR: 'Ein krankes Kind hat zwei gesunde Eltern (die Krankheit überspringt eine Generation) → rezessiv. Eine kranke Tochter mit gesundem Vater schließt X-chromosomal-rezessiv aus → autosomal-rezessiv.',
  XR: 'Nur Männer sind krank, und sie haben gesunde Eltern: Die Mutter ist Konduktorin. Kein Vater gibt es an einen Sohn weiter → X-chromosomal-rezessiv.',
  MI: 'Kranke Mütter geben es an alle Kinder weiter, kranke Väter an kein Kind → mitochondrial (Mitochondrien stammen von der Eizelle).'
};
BG.pedi = () => {
  const mode = pick(['AD', 'AR', 'XR', 'MI', 'AD', 'AR', 'XR']), P = pedMake(mode);
  const svg = pedSVG(P), t = Math.random();
  if (t < .3 && (mode === 'AR' || mode === 'XR')) {
    const ar = mode === 'AR', kidsOf = p => P.filter(c => c.fa === p.i || c.mo === p.i);
    const sure = P.filter(p => !p.aff && (ar || p.sex === 'f') && (kidsOf(p).some(c => c.aff) || (p.fa != null && (ar ? (P[p.fa].aff || P[p.mo].aff) : P[p.fa].aff))));
    const maybe = P.filter(p => !p.aff && (ar || p.sex === 'f') && !sure.includes(p) && !p.inlaw);
    if (sure.length >= 2 && maybe.length) {
      const L = a => { const n = a.map(p => p.lab).sort((x, y) => x - y); return 'Nur ' + n.slice(0, -1).join(', ') + ' und ' + n[n.length - 1]; };
      const right = L(sure), W = new Set();
      maybe.forEach(m => W.add(L(sure.concat([m]))));
      sure.forEach(s => { const r = sure.filter(x => x !== s); if (r.length >= 2) W.add(L(r)); });
      const af = P.filter(p => p.aff); W.add(L(sure.slice(1).concat([pick(af)])));
      if (W.size >= 3) return mc4(`${ar ? 'Die Krankheit wird autosomal-rezessiv vererbt. Welche Personen sind <b>sicher</b> heterozygot (Anlageträger)?' : 'Die Krankheit wird X-chromosomal-rezessiv vererbt. Welche Frauen sind <b>sicher</b> Konduktorinnen?'}<br>${PED_LEG}`, right, [...W], ar ? 'Sicher heterozygot sind gesunde Personen mit einem kranken Kind (sie müssen ein krankes Allel weitergegeben haben) und gesunde Kinder eines kranken Elternteils (sie haben ein krankes Allel bekommen). Bei gesunden Geschwistern Kranker ist es nur wahrscheinlich (2/3), nicht sicher.' : 'Sicher Konduktorin: gesunde Mutter eines kranken Sohnes (er hat sein X von ihr) und jede Tochter eines kranken Vaters (sie bekommt sein X). Schwestern kranker Männer sind nur zu 50 % Konduktorin.', { svg, lvl: 2 });
    }
  }
  const opts = ['AD', 'AR', 'XR', 'MI', pick(['XD', 'Y'])].map(k => PED_NAME[k]);
  return mc4(`Welcher Erbgang liegt am ehesten vor?<br>${PED_LEG}`, PED_NAME[mode], opts, PED_WHY[mode] + ' Merke: Genotypen stehen nie im Stammbaum, man schließt nur aus den Phänotypen.', { svg });
};
// Paar mit Vorbelastung in beiden Familien (Fragezeichen-Kind)
BG.pedRisk = () => {
  const T = { sib: [2, 3, 'eine kranke Schwester bzw. einen kranken Bruder bei gesunden Eltern'], par: [1, 1, 'einen kranken Elternteil'], aff: [1, 1, 'ist selbst krank'] };
  const [A, B] = pick([['sib', 'sib'], ['sib', 'sib'], ['sib', 'par'], ['par', 'par'], ['aff', 'sib'], ['aff', 'par']]);
  const P = [], add = o => { const p = Object.assign({ sp: null, fa: null, mo: null, i: P.length }, o); P.push(p); return p; };
  const side = (type, x0, left) => {
    const f = add({ sex: 'm', gen: 0, x: x0 }), m = add({ sex: 'f', gen: 0, x: x0 + 1 }); f.sp = m.i; m.sp = f.i;
    if (type === 'par') pick([f, m]).aff = 1;
    const me = add({ sex: left ? 'm' : 'f', gen: 1, x: left ? x0 + 1 : x0, fa: f.i, mo: m.i, aff: type === 'aff' ? 1 : 0 });
    const sib = add({ sex: pick(['m', 'f']), gen: 1, x: left ? x0 : x0 + 1, fa: f.i, mo: m.i, aff: type === 'sib' ? 1 : 0 });
    return me;
  };
  const a = side(A, 0, true), b = side(B, 3, false); a.sp = b.i; b.sp = a.i;
  add({ sex: pick(['m', 'f']), gen: 2, x: 2, fa: a.i, mo: b.i, q: 1 });
  const pr = t => t === 'sib' ? [2, 3] : t === 'par' ? [1, 1] : [1, 1];
  const ca = A === 'aff' ? 1 : pr(A)[0] / pr(A)[1], cb = pr(B)[0] / pr(B)[1], tA = A === 'aff' ? 1 : 1 / 2, tB = 1 / 2;
  const v = ca * cb * tA * tB, FR = [[1, 9], [1, 6], [1, 4], [1, 3], [1, 16], [4, 9], [2, 3], [1, 2], [1, 12], [1, 18], [1, 8]];
  const fs = ([n, d]) => `${n}/${d} (≈ ${fmt(100 * n / d, 2)} %)`;
  const right = FR.find(([n, d]) => Math.abs(n / d - v) < 1e-9);
  const why = x => x === 'sib' ? 'gesund mit krankem Geschwister und gesunden Eltern (beide Aa): Anlageträger zu 2/3' : x === 'par' ? 'gesund mit krankem Elternteil (aa): sicher Anlageträger (1), gibt das Allel zu 1/2 weiter' : 'selbst krank (aa): gibt sicher ein krankes Allel weiter';
  return mc4(`Bei beiden Partnern ist in der Familie dieselbe autosomal-rezessive Krankheit aufgetreten (siehe Stammbaum). Wie groß ist die Wahrscheinlichkeit, dass das Kind mit „?“ erkrankt?<br>${PED_LEG}`, fs(right), FR.filter(f => f !== right).map(fs), `Linker Partner: ${why(A)}. Rechter Partner: ${why(B)}. Rechnung: ${[A === 'sib' ? '2/3' : '1', B === 'sib' ? '2/3' : '1', A === 'aff' ? '1' : '1/2', '1/2'].join(' · ')} = ${right[0]}/${right[1]}. Typische Falle: das 2/3 vergessen und mit 1/2 rechnen.`, { svg: pedSVG(P), lvl: 2, alt: 1 });
};
// Blutgruppen
const ABO_G = { A: ['AA', 'A0'], B: ['BB', 'B0'], AB: ['AB'], '0': ['00'] }, ABO = ['A', 'B', 'AB', '0'];
const aboPh = g => { const s = g.split('').sort().join(''); return s === '00' ? '0' : s.includes('A') && s.includes('B') ? 'AB' : s.includes('A') ? 'A' : 'B'; };
const aboKids = (p1, p2) => { const r = new Set(); ABO_G[p1].forEach(g1 => ABO_G[p2].forEach(g2 => g1.split('').forEach(x => g2.split('').forEach(y => r.add(aboPh(x + y)))))); return r; };
const BGNAME = x => x === '0' ? '0' : x;
BG.blood = () => {
  const t = rnd(0, 6);
  if (t === 0) {
    for (let k = 0; k < 40; k++) {
      const mo = pick(ABO), ch = pick(ABO), ok = ABO.filter(f => aboKids(mo, f).has(ch)); if (!ok.length) continue;
      const no = ABO.filter(f => !ok.includes(f)); if (no.length > 1) continue;
      return mc4(`Ein Kind hat Blutgruppe ${ch}, die Mutter hat Blutgruppe ${mo}. Welche Blutgruppe kann der Vater <b>nicht</b> haben?`, no.length ? no[0] : 'Der Vater kann alle Blutgruppen haben', [...ABO, 'Der Vater kann alle Blutgruppen haben'], `Mögliche Genotypen der Mutter: ${ABO_G[mo].join(' oder ')}. ${no.length ? `Mit Vater ${no[0]} (${ABO_G[no[0]].join('/')}) kann kein Kind mit ${ch} entstehen.` : 'Mit jedem Vater gibt es eine passende Kombination.'} A und B sind dominant über 0, zueinander kodominant.`);
    }
  }
  if (t === 1) {
    const p1 = pick(ABO), p2 = pick(ABO), k = aboKids(p1, p2), no = ABO.filter(x => !k.has(x));
    if (!no.length) return mc4(`Die Eltern haben Blutgruppe ${p1} und ${p2}. Welche Blutgruppe kann ein Kind haben?`, 'Alle vier Blutgruppen sind möglich', ['Nur A und B', 'Nur A, B und AB', 'Nur A und 0', 'Nur ' + p1], `${ABO_G[p1].join('/')} × ${ABO_G[p2].join('/')}: Sind beide heterozygot (A0 × B0), entstehen AB, A0, B0 und 00.`);
    const w = pick(no); const right = w;
    return mc4(`Die Eltern haben Blutgruppe ${p1} und ${p2}. Welche Blutgruppe kann ein gemeinsames Kind <b>nicht</b> haben?`, right, ABO.filter(x => !no.includes(x) || x === right).concat(['Alle sind möglich']), `Genotypen: ${ABO_G[p1].join(' oder ')} × ${ABO_G[p2].join(' oder ')}. Möglich sind nur: ${[...k].join(', ')}.${p1 === 'AB' || p2 === 'AB' ? ' Hat ein Elternteil AB, ist 0 beim Kind unmöglich.' : ''}`);
  }
  if (t === 2) {
    const PAIRS = []; ABO.forEach((a, i) => ABO.slice(i).forEach(b => PAIRS.push([a, b])));
    for (let k = 0; k < 60; k++) {
      const g1 = pick(['AA', 'A0', 'BB', 'B0', 'AB', '00']), g2 = pick(['AA', 'A0', 'BB', 'B0', 'AB', '00']);
      const kids = new Set(); g1.split('').forEach(x => g2.split('').forEach(y => kids.add(aboPh(x + y))));
      if (kids.size < 3) continue;
      const fit = PAIRS.filter(([a, b]) => [...kids].every(c => aboKids(a, b).has(c)));
      if (fit.length !== 1) continue;
      const lab = ([a, b]) => a === b ? `Beide ${a}` : `${a} und ${b}`;
      return mc4(`Ein Paar hat mehrere Kinder mit den Blutgruppen ${[...kids].join(', ')}. Welche Blutgruppen haben die Eltern?`, lab(fit[0]), PAIRS.map(lab), `Nur ${lab(fit[0])} kann alle diese Kinder hervorbringen${kids.has('0') ? '. Ein Kind mit 0 braucht von jedem Elternteil ein 0-Allel' : ''}${kids.has('AB') ? '. Ein Kind mit AB braucht ein A von einem und ein B vom anderen Elternteil' : ''}.`, { lvl: 2 });
    }
  }
  if (t === 3) {
    const ery = Math.random() < .6, r = pick(ABO);
    const can = d => ery ? (d === '0' || d === r || r === 'AB') : (d === 'AB' || d === r || r === '0');
    const ok = ABO.filter(can), lab = a => a.length === 1 ? `Nur ${a[0]}` : a.length === 4 ? 'Von allen' : 'Von ' + a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1];
    const W = [['A'], ['A', '0'], ['A', 'AB'], ['0'], ['AB'], ['B', '0'], ['B', 'AB'], ['A', 'B', 'AB', '0'], ['A', 'B', '0'], ['A', 'B', 'AB']].map(lab);
    return mc4(`Von welchen Blutgruppen darf ein Patient mit Blutgruppe ${r} <b>${ery ? 'Erythrozyten' : 'Blutplasma'}</b> bekommen?`, lab(ok), W, ery ? `Auf den Spender-Erythrozyten darf kein Antigen sein, gegen das der Empfänger Antikörper hat. 0 hat keine Antigene → Universalspender. AB hat keine Antikörper → Universalempfänger.` : `Im Plasma sind die Antikörper des Spenders. Sie dürfen nicht gegen die Erythrozyten des Empfängers gehen. AB-Plasma hat keine Antikörper → passt für alle. 0-Plasma hat Anti-A und Anti-B → nur für 0.`);
  }
  if (t === 4) {
    const d = pick(ABO), ery = Math.random() < .5;
    const hit = ABO.filter(r => ery ? !(d === '0' || d === r || r === 'AB') : !(d === 'AB' || d === r || r === '0'));
    const lab = a => a.length ? a.join(', ').replace(/, ([^,]*)$/, ' und $1') : 'Bei keiner';
    return mc4(`${ery ? 'Erythrozyten' : 'Das Blutplasma'} eines Spenders mit Blutgruppe ${d} ${ery ? 'führen' : 'führt'} zu einer Verklumpung bei Empfängern mit welcher Blutgruppe?`, lab(hit), [[], ['A', 'B'], ['AB'], ['A', 'B', 'AB'], ['A', 'B', 'AB', '0'], ['0'], ['B'], ['A']].map(lab), ery ? 'Verklumpung, wenn der Empfänger Antikörper gegen die Antigene auf den Spender-Erythrozyten hat.' : `Plasma enthält Antikörper: ${d === '0' ? 'Anti-A und Anti-B' : d === 'A' ? 'Anti-B' : d === 'B' ? 'Anti-A' : 'keine'}. Sie greifen die passenden Erythrozyten des Empfängers an.`);
  }
  if (t === 5) {
    for (let k = 0; k < 60; k++) {
      const mo = pick(ABO), ch = pick(ABO); const ok = ABO.filter(f => aboKids(mo, f).has(ch)); if (!ok.length || ok.length === 4) continue;
      const cand = shuffle([[pick(ok), '+'], [pick(ABO.filter(f => !ok.includes(f))), '+'], [pick(ok), '−'], [pick(ABO.filter(f => !ok.includes(f))), '−']]);
      const right = cand.find(c => c[1] === '+' && ok.includes(c[0]));
      const lab = c => `Blutgruppe ${c[0]}, Rhesus-${c[1] === '+' ? 'positiv' : 'negativ'}`;
      return mc4(`Die Mutter hat Blutgruppe ${mo} und ist Rhesus-negativ. Ihr Kind hat Blutgruppe ${ch} und ist Rhesus-positiv. Rhesus-positiv ist dominant und wird unabhängig von AB0 vererbt. Wer kann der Vater sein?`, lab(right), cand.map(lab), `Die Mutter ist dd, also muss das D (Rhesus-positiv) vom Vater kommen. Bei AB0 passt nur ein Vater mit ${ok.join(' oder ')}.`, { lvl: 2 });
    }
  }
  const K = [['Bei welcher Blutgruppe liegen die Gene mit Sicherheit heterozygot vor?', 'AB', ['A', 'B', '0', NONE], 'AB ist immer AB. A kann AA oder A0 sein, B kann BB oder B0 sein, 0 ist immer 00 (homozygot).'], ['Bei welcher Blutgruppe ist der Genotyp sicher homozygot?', '0', ['A', 'B', 'AB', NONE], '0 zeigt sich nur bei 00.'], ['Wer braucht eine Anti-D-Prophylaxe?', 'Rhesus-negative Schwangere mit Rhesus-positivem Partner', ['Rhesus-positive Schwangere mit Rhesus-negativem Partner', 'Jede Schwangere mit Blutgruppe 0', 'Schwangere mit Blutgruppe A und Partner mit B', 'Nur das Neugeborene'], 'Problem nur bei Mutter Rh− (dd) und Kind Rh+. Das D kann nur vom Vater kommen. Die künstlichen Antikörper fangen kindliche Rhesus-Erythrozyten weg, bevor die Mutter selbst Antikörper bildet.']];
  const [q, r, w, s] = pick(K); return mc4(q, r, w, s);
};
// X-chromosomal und mitochondrial: Wahrscheinlichkeiten
BG.xmito = () => {
  const t = rnd(0, 5), nm = pick(['Rot-Grün-Sehschwäche', 'Hämophilie', 'Muskeldystrophie Duchenne']);
  if (t <= 2) {
    const S = [['Konduktorin', 'gesunder Mann', [1, 0]], ['gesunde Frau (kein Allel)', 'kranker Mann', [0, 1]], ['Konduktorin', 'kranker Mann', [1, 1]], ['kranke Frau', 'gesunder Mann', [2, 0]]];
    const [mo, fa, [m, f]] = pick(S), pM = m / 2;
    const Q = [['ein Sohn krank ist', pM, 'Söhne bekommen das X der Mutter'], ['eine Tochter krank ist', f ? pM : 0, 'Töchter bekommen das X des Vaters und eins der Mutter'], ['ein Kind ein kranker Sohn ist', pM / 2, 'erst Sohn (1/2), dann krank'], ['eine Tochter Konduktorin ist', f ? 1 - pM : pM, 'Konduktorin = ein krankes, ein gesundes X']];
    const [txt, v, h] = pick(Q), P = x => fmt(100 * x, 3) + ' %';
    return mc4(`${nm[0].toUpperCase() + nm.slice(1)} wird X-chromosomal-rezessiv vererbt. Mutter: ${mo}, Vater: ${fa}. Wie wahrscheinlich ist es, dass ${txt}?`, P(v), ['0 %', '25 %', '50 %', '75 %', '100 %', '12,5 %'].filter(x => x !== P(v)), `${h}. Mutter gibt ein krankes X mit ${P(pM)} weiter, der Vater ${f ? 'gibt sein krankes X an alle Töchter, an keinen Sohn' : 'gibt ein gesundes X an Töchter und das Y an Söhne'}. Falle: „ein Sohn ist krank“ (nur Söhne zählen) ≠ „ein Kind ist ein kranker Sohn“ (alle Kinder zählen).`, { lvl: 2 });
  }
  if (t === 3) return mc4(`${nm[0].toUpperCase() + nm.slice(1)} wird X-chromosomal-rezessiv vererbt. Ein gesunder Mann (Vater krank, Mutter Konduktorin) hat eine gesunde Partnerin ohne Vorbelastung. Wie hoch ist sein Risiko für ein krankes Kind?`, 'Wie in der Allgemeinbevölkerung', ['50 % für Töchter, 0 % für Söhne', '25 %', '50 % für Söhne', '100 % für Töchter'], 'Ein gesunder Mann hat ein gesundes X, sonst wäre er krank. Er gibt also nichts Krankes weiter. Bleibt nur das normale Risiko über die Partnerin. Die Familie von ihm spielt keine Rolle.', { lvl: 2, alt: 1 });
  if (t === 4) { const m = pick([4, 5, 6, 8, 9, 10]), f = m * m / 100; return mc4(`Eine X-chromosomal-rezessive Krankheit betrifft ${m} % der Männer. Etwa wie viel Prozent der Frauen sind betroffen?`, fmt(f, 2) + ' %', [m + ' %', fmt(m / 2, 2) + ' %', fmt(2 * m, 2) + ' %', fmt(f * 10, 2) + ' %', '0 %'], `Männer zeigen direkt die Allelhäufigkeit: q = ${fmt(m / 100, 2)}. Frauen brauchen zwei kranke X: q² = ${fmt(m / 100, 2)}² ≈ ${fmt(f / 100, 3)} = ${fmt(f, 2)} %. Deshalb sind Männer viel häufiger betroffen.`, { lvl: 2 }); }
  const M = [['Ein Mann hat eine mitochondriale Erkrankung, seine Frau ist gesund. Wie wahrscheinlich bekommt ein Kind die Erkrankung von ihm?', '0 %', ['50 %', '25 %', '100 %', '50 % nur bei Söhnen'], 'Mitochondrien stammen fast nur aus der Eizelle. Väter geben mitochondriale Gene nicht weiter.'], ['Eine Frau hat eine mitochondriale Erkrankung. Was gilt für ihre Kinder am ehesten?', 'Alle können betroffen sein, aber unterschiedlich stark', ['Nur Söhne sind betroffen', 'Genau 50 % sind betroffen', 'Kein Kind ist betroffen', 'Nur Töchter sind betroffen'], 'Alle Kinder bekommen ihre Mitochondrien. Wie viele defekte Mitochondrien in welchem Gewebe landen, ist Zufall → unvollständige Penetranz und variable Expressivität.'], ['X-chromosomal-dominant: Ein kranker Vater, gesunde Mutter. Was gilt für die Kinder?', 'Alle Töchter krank, alle Söhne gesund', ['Alle Söhne krank, alle Töchter gesund', 'Je 50 % Söhne und Töchter krank', 'Alle Kinder krank', 'Alle Kinder gesund'], 'Töchter bekommen sein X (krank), Söhne sein Y.'], ['X-chromosomal-dominant: Eine heterozygot kranke Mutter, gesunder Vater. Was gilt für die Kinder?', 'Je 50 % der Töchter und Söhne krank', ['Alle Töchter krank, alle Söhne gesund', 'Alle Söhne krank', 'Nur Söhne zu 50 % krank', '25 % aller Kinder krank'], 'Jedes Kind bekommt mit 50 % ihr krankes X, egal ob Sohn oder Tochter.']];
  const [q, r, w, s] = pick(M); return mc4(q, r, w, s);
};
// Hardy-Weinberg
BG.hw = () => {
  const t = rnd(0, 6);
  if (t === 0) {
    const q = pick([.2, .3, .4, .5, .6, .7]), N = pick([100, 200, 400, 500, 1000]), rec = Math.round(q * q * N), [org, D, r] = pick([['Schafen', 'weiß', 'schwarz'], ['Rindern', 'gefleckt', 'ungefleckt'], ['Mäusen', 'grau', 'weiß'], ['Kaninchen', 'braun', 'weiß']]);
    const ask = pick(['p', 'q', 'het']), p = 1 - q;
    const val = ask === 'p' ? fmt(p, 2) : ask === 'q' ? fmt(q, 2) : String(Math.round(2 * p * q * N));
    const W = ask === 'het' ? [Math.round(p * p * N), N - rec, Math.round(q * N), Math.round(p * N), Math.round(2 * q * q * N)].map(String) : [fmt(1 - q * q, 2), fmt(q * q, 2), fmt(ask === 'p' ? q : p, 2), fmt((N - rec) / N, 2), fmt(Math.sqrt(1 - q * q), 2)];
    return mc4(`Bei ${org} ist ${D} dominant über ${r}. Von ${N} Tieren sind ${N - rec} ${D}. Die Population ist im Hardy-Weinberg-Gleichgewicht. ${ask === 'p' ? `Wie groß ist die Häufigkeit des ${D}en Allels?` : ask === 'q' ? `Wie groß ist die Häufigkeit des ${r}en Allels?` : `Wie viele Tiere sind heterozygot?`}`, val, W, `Sicher kennt man nur die Rezessiven: ${rec}/${N} = ${fmt(q * q, 2)} = q² → q = ${fmt(q, 2)}, p = 1 − q = ${fmt(p, 2)}. ${ask === 'het' ? `Heterozygot: 2pq = ${fmt(2 * p * q, 2)} → ${Math.round(2 * p * q * N)} Tiere.` : ''} Falle: ${N - rec}/${N} ist nicht p, denn unter den ${D}en sind auch Heterozygote.`, { lvl: 2, alt: 1 });
  }
  if (t === 1) {
    const x = pick([.1, .2, .3, .4, .6, .7, .8]), dom = Math.random() < .5, [D, r] = pick([['gefleckt', 'ungefleckt'], ['schwarz', 'braun'], ['rau', 'glatt']]);
    const p = dom ? x : 1 - x, q = 1 - p, ask = pick(['het', 'rec', 'domPh']), P = v => fmt(100 * v, 3) + ' %';
    const v = ask === 'het' ? 2 * p * q : ask === 'rec' ? q * q : 1 - q * q;
    return mc4(`${D[0].toUpperCase() + D.slice(1)} ist dominant über ${r}. ${fmt(100 * x, 2)} % aller Allele im Genpool sind die für ${dom ? D : r}. Hardy-Weinberg-Gleichgewicht. Welcher Anteil der Tiere ist ${ask === 'het' ? 'heterozygot' : ask === 'rec' ? r : D}?`, P(v), [P(p * p), P(q * q), P(2 * p * q), P(1 - q * q), P(x), P(1 - p * p)].filter(z => z !== P(v)), `p (${D}) = ${fmt(p, 2)}, q (${r}) = ${fmt(q, 2)}. p² = ${fmt(p * p, 3)}, 2pq = ${fmt(2 * p * q, 3)}, q² = ${fmt(q * q, 3)}. ${ask === 'domPh' ? `${D} = p² + 2pq = 1 − q².` : ''}`, { lvl: 2, alt: 1 });
  }
  if (t === 2) {
    const k = pick([20, 30, 40, 50, 70, 100, 150, 200, 300]), inc = k * k, c = k / 2;
    const one = n => '1 : ' + n.toLocaleString('de-DE');
    return mc4(`Eine autosomal-rezessive Krankheit tritt mit einer Häufigkeit von ${one(inc)} auf. Etwa wie groß ist die Wahrscheinlichkeit, heterozygoter Anlageträger zu sein?`, one(c), [one(k), one(2 * k), one(inc / 2), one(4 * k), one(Math.round(c / 2))].filter(x => x !== one(c)), `q² = 1/${inc} → q = 1/${k}. p ≈ 1. Heterozygot: 2pq ≈ 2 · 1/${k} = ${one(c)}. Probe: 1/${c} · 1/${c} · 1/4 = 1/${inc}.`, { lvl: 2, alt: 1 });
  }
  if (t === 3) {
    const c = pick([20, 25, 30, 50, 100]), inc = 4 * c * c, one = n => '1 : ' + n.toLocaleString('de-DE');
    return mc4(`Jeder ${c}. Mensch ist heterozygot für eine autosomal-rezessive Krankheit. Etwa wie häufig ist die Krankheit?`, one(inc), [one(c * c), one(2 * c * c), one(4 * c), one(8 * c * c), one(c * 2)], `Zwei Anlageträger müssen sich treffen: 1/${c} · 1/${c} = 1/${c * c}. Davon wird 1/4 krank → 1/${inc}.`, { lvl: 2 });
  }
  if (t === 4) {
    const k = pick([100, 200, 300, 400, 500, 700, 900, 1000]), inc = k * k, one = n => '1 : ' + n.toLocaleString('de-DE'), ask = Math.random() < .5;
    return mc4(`Eine autosomal-rezessive Krankheit hat die Häufigkeit ${one(inc)}. Ein kranker Mann und seine phänotypisch gesunde Frau kommen zur Beratung. ${ask ? 'Wie wahrscheinlich ist die Frau heterozygot?' : 'Wie wahrscheinlich erkrankt ein gemeinsames Kind?'}`, ask ? one(k / 2) : one(k), [one(k), one(k / 2), one(2 * k), one(4 * k), one(inc), '0 %'].filter(x => x !== (ask ? one(k / 2) : one(k))), `q = √(1/${inc}) = 1/${k}. Frau heterozygot: 2pq ≈ 2/${k} = ${one(k / 2)}. ${ask ? '' : `Kind: Der Mann gibt sicher a weiter. Die Frau ist zu 2/${k} Trägerin und gibt a zu 1/2 weiter → 2/${k} · 1/2 = ${one(k)}.`}`, { lvl: 2, alt: 1 });
  }
  if (t === 5) {
    const [org, [D1, r1], [D2, r2]] = pick([['Rindern', ['schwarz', 'braun'], ['ungescheckt', 'gescheckt']], ['Katzen', ['dunkel', 'hell'], ['kurzhaarig', 'langhaarig']], ['Hunden', ['schwarz', 'braun'], ['glatthaarig', 'lockig']]]);
    const q1 = pick([.3, .4, .5, .6, .7]), q2 = pick([.3, .4, .5, .6, .7]), a = pick([0, 1]), b = pick([0, 1]);
    const f1 = a ? q1 * q1 : 1 - q1 * q1, f2 = b ? q2 * q2 : 1 - q2 * q2, v = f1 * f2, P = x => Math.round(100 * x) + ' %';
    if (P(v) === P(q1 * q2) || P(v) === P((1 - q1) * (1 - q2))) return BG.hw();
    return mc4(`Bei ${org} ist ${D1} dominant über ${r1} und ${D2} dominant über ${r2}. Die Gene liegen auf verschiedenen Chromosomen. Allelhäufigkeit ${r1}: ${fmt(100 * q1, 2)} %, ${r2}: ${fmt(100 * q2, 2)} %. Etwa welcher Anteil ist ${a ? r1 : D1} und ${b ? r2 : D2}?`, P(v), [P(q1 * q2), P((a ? q1 : 1 - q1) * (b ? q2 : 1 - q2)), P(f1), P(f2), P((1 - q1 * q1) * (1 - q2 * q2)), P(q1 * q1 * q2 * q2)].filter(x => x !== P(v)), `Je Merkmal einzeln: rezessiver Phänotyp = q², dominanter = 1 − q². ${a ? r1 : D1}: ${fmt(f1, 3)}, ${b ? r2 : D2}: ${fmt(f2, 3)}. Multiplizieren: ≈ ${P(v)}. Falle: Allelhäufigkeit (q) mit Phänotyp verwechseln.`, { lvl: 3, alt: 1 });
  }
  const n1 = rnd(4, 16), n2 = rnd(4, 20), n3 = rnd(1, 9), N = n1 + n2 + n3, p = (2 * n1 + n2) / (2 * N);
  if (Math.abs(p * 100 - Math.round(p * 100)) > 1e-9) return BG.hw();
  return mc4(`In einer Gruppe sind ${n1} Individuen AA, ${n2} Aa und ${n3} aa. Wie groß ist die Häufigkeit des Allels A?`, fmt(p, 2), [fmt((n1 + n2) / N, 2), fmt(n1 / N, 2), fmt(1 - p, 2), fmt(Math.sqrt(n1 / N), 2), fmt((n1 + n2 / 2) / (N + n2), 2)].filter(x => x !== fmt(p, 2)), `Allele zählen: ${N} Individuen = ${2 * N} Allele. A: 2 · ${n1} + ${n2} = ${2 * n1 + n2} → ${2 * n1 + n2}/${2 * N} = ${fmt(p, 2)}.`, { lvl: 2 });
};
// Genetische Beratung (autosomal)
BG.berat = () => {
  const t = rnd(0, 6), one = n => '1 : ' + Math.round(n).toLocaleString('de-DE');
  const k = pick([30, 40, 50, 60, 100, 150, 200, 300]), inc = k * k;
  if (t === 0) { const v = 2 * k; return mc4(`Eine autosomal-rezessive Krankheit tritt mit ${one(inc)} auf. Ein gesundes Paar kommt zur Beratung. Die Mutter der Frau ist erkrankt, beim Mann ist nichts bekannt. Wie wahrscheinlich erkrankt ihr Kind?`, one(v), [one(k), one(4 * k), one(3 * k), one(inc), one(k / 2)], `Frau: gesund, Mutter aa → sie hat sicher ein a (Anlageträgerin = 1). Mann: Bevölkerungsrisiko 2pq ≈ 2/${k}. Kind: 1 · 2/${k} · 1/4 = ${one(v)}${v === 100 ? ' = 1 %' : ''}.`, { lvl: 3, alt: 1 }); }
  if (t === 1) { const v = 3 * k; return mc4(`Eine autosomal-rezessive Krankheit tritt mit ${one(inc)} auf. Ein gesundes Paar kommt zur Beratung. Ein Bruder des Mannes ist erkrankt, die Eltern des Mannes sind gesund. In der Familie der Frau ist nichts bekannt. Wie wahrscheinlich erkrankt ihr Kind?`, one(v), [one(2 * k), one(4 * k), one(k), one(6 * k), one(inc)], `Mann: Eltern beide Aa, er ist gesund → Anlageträger zu 2/3 (nicht 1/2!). Frau: 2pq ≈ 2/${k}. Kind: 2/3 · 2/${k} · 1/4 = ${one(v)}.`, { lvl: 3, alt: 1 }); }
  if (t === 2) { const g = Math.random() < .5; return mc4(`Chorea Huntington wird autosomal-dominant vererbt und bricht meist erst nach dem 40. Lebensjahr aus. Bei ${g ? 'dem Vater' : 'der Mutter'} eines gesunden 30-Jährigen wurde die Krankheit festgestellt (heterozygot). Wie wahrscheinlich trägt seine Tochter den Gendefekt, bevor er selbst getestet ist?`, '25 %', ['50 %', '0 %', '12,5 %', '75 %', '100 %'], 'Er selbst: 1/2 (Elternteil Aa). Gibt er A weiter: 1/2. Tochter: 1/2 · 1/2 = 1/4. Er kann trotz Gesundheit Träger sein, weil die Krankheit spät ausbricht.', { lvl: 2, alt: 1 }); }
  if (t === 3) { const S = [['Ein Partner ist an einer autosomal-rezessiven Krankheit erkrankt, der andere trägt das Allel nicht. Wie wahrscheinlich erkranken zwei geplante Kinder beide?', '0 %', 'aa × AA → alle Kinder Aa, gesund (aber Anlageträger).'], ['Ein Partner ist an einer autosomal-rezessiven Krankheit erkrankt, der andere ist Anlageträger. Wie wahrscheinlich erkranken zwei geplante Kinder beide?', '25 %', 'aa × Aa → jedes Kind 1/2 krank. Beide: 1/2 · 1/2 = 1/4.'], ['Beide Partner sind Anlageträger einer autosomal-rezessiven Krankheit. Wie wahrscheinlich erkranken zwei geplante Kinder beide?', '6,25 %', 'Jedes Kind 1/4. Beide: 1/16 = 6,25 %.'], ['Beide Partner sind Anlageträger einer autosomal-rezessiven Krankheit. Wie wahrscheinlich ist von zwei Kindern genau eins krank?', '37,5 %', 'krank/gesund oder gesund/krank: 2 · 1/4 · 3/4 = 6/16 = 37,5 %.']]; const [q, r, s] = pick(S); return mc4(q, r, ['0 %', '25 %', '6,25 %', '37,5 %', '50 %', '12,5 %', '100 %'].filter(x => x !== r), s, { lvl: 2 }); }
  if (t === 4) { const S = [['Beide Partner leiden an derselben autosomal-dominanten Krankheit (wie meist heterozygot). Wie wahrscheinlich ist ein Kind krank?', '75 %', 'Aa × Aa → AA, Aa, Aa krank, aa gesund → 3/4.'], ['Ein Partner ist homozygot an einer autosomal-dominanten Krankheit erkrankt, der andere gesund. Wie wahrscheinlich ist ein Kind krank?', '100 %', 'AA × aa → alle Aa → alle krank (Uniformität).'], ['Ein Partner ist heterozygot an einer autosomal-dominanten Krankheit erkrankt, der andere gesund. Die ersten drei Kinder sind alle krank. Wie groß ist das Risiko für das 4. Kind?', '50 %', 'Jedes Kind ist ein neuer Münzwurf. Frühere Kinder ändern nichts: Aa × aa → 1/2.']]; const [q, r, s] = pick(S); return mc4(q, r, ['25 %', '50 %', '75 %', '100 %', '0 %', '12,5 %'].filter(x => x !== r), s); }
  if (t === 5) return mc4('Beide Eltern sind Anlageträger einer autosomal-rezessiven Krankheit. Wie wahrscheinlich ist ein <b>gesundes</b> Kind ebenfalls Anlageträger?', '2/3 (≈ 67 %)', ['1/2 (50 %)', '1/4 (25 %)', '3/4 (75 %)', '1/3 (≈ 33 %)'], 'Kinder: AA, Aa, Aa, aa. Nur die 3 gesunden zählen: 2 von 3 sind Aa.', { lvl: 2 });
  return mc4('Zwei gesunde Eltern aus einer kleinen, abgeschieden lebenden Gemeinschaft haben 6 Kinder, davon 5 mit einer autosomal-rezessiven Krankheit. Warum sind so viele Kinder krank?', 'Zufall', ['Ein Elternteil ist homozygot krank', 'Mitochondriale Vererbung', 'Kodominanz', 'Die Eltern sind blutsverwandt, deshalb erkranken mehr Kinder'], 'Beide sind Aa, jedes Kind hat 1/4. Dass 5 von 6 krank sind, ist Zufall. Blutsverwandtschaft erklärt, warum beide Anlageträger sind, aber nicht, warum so viele Kinder krank sind. Ein homozygot kranker Elternteil wäre selbst krank.', { lvl: 2 });
};
// ===== Molekulargenetik Teil 1 (30.12.): DNA-Aufbau, Replikation, Reparatur =====
BG.hbond = () => {
  const t = rnd(0, 5);
  const n = rnd(10, 90) * (t === 0 || t === 1 ? 1 : 1), gc = rnd(Math.ceil(n * .2), Math.floor(n * .8)), at = n - gc, H = 2 * at + 3 * gc;
  const num = (r, w) => [String(r), w.filter(x => x > 0 && x !== r && Number.isInteger(x)).map(String)];
  if (t === 0) { const [r, w] = num(H, [2 * n, 3 * n, 2 * gc + 3 * at, H + gc, H - at, 4 * n]); return mc4(`Ein DNA-Doppelstrang enthält ${at} A–T-Paare und ${gc} G–C-Paare. Wie viele Wasserstoffbrücken hat er?`, r, w, `A–T: ${at} · 2 = ${2 * at}. G–C: ${gc} · 3 = ${3 * gc}. Summe ${H}.`); }
  if (t === 1) { const [r, w] = num(H, [2 * at + 3 * gc * 2, 4 * at + 3 * gc, 2 * (2 * n - gc) + 3 * gc, 3 * at + 2 * gc, 2 * n]); return mc4(`Wie viele Wasserstoffbrücken gibt es in einem DNA-Doppelstrang-Abschnitt mit ${gc} G–C-Paaren und insgesamt ${2 * n} Basen?`, r, w, `${2 * n} Basen = ${n} Paare (Falle: nicht ${2 * n} Paare). A–T = ${n} − ${gc} = ${at}. ${at} · 2 + ${gc} · 3 = ${H}.`, { lvl: 2 }); }
  if (t === 2) { const askAT = Math.random() < .5, r0 = askAT ? at : gc; const [r, w] = num(r0, [askAT ? gc : at, n - r0 + 5, H - 2 * n * 2, Math.round(H / 5), 2 * n - H / 3 | 0, r0 * 2, Math.round(r0 / 2)]); return mc4(`Ein DNA-Abschnitt besteht aus ${2 * n} Basen und hat ${H} Wasserstoffbrücken. Wie viele ${askAT ? 'A–T' : 'G–C'}-Paare enthält er?`, r, w, `${2 * n} Basen = ${n} Paare. Wären alle A–T: ${2 * n} H-Brücken. Jedes G–C bringt 1 mehr: G–C = ${H} − ${2 * n} = ${gc}, A–T = ${n} − ${gc} = ${at}.`, { lvl: 2 }); }
  if (t === 3) { const [r, w] = num(gc, [at, Math.round((H - at) / 3), Math.round(H / 3), gc * 2, n, Math.round((H - 2 * at) / 2)]); return mc4(`In einem DNA-Doppelstrang mit ${H} Wasserstoffbrückenbindungen kommt ${at}-mal die Base Adenin vor. Wie oft kommt Guanin vor?`, r, w, `${at} A → ${at} A–T-Paare = ${2 * at} H-Brücken. Rest ${H - 2 * at} : 3 = ${gc} G–C-Paare → ${gc}-mal Guanin.`, { lvl: 2 }); }
  if (t === 4) { const a = pick([10, 15, 20, 22, 24, 26, 28, 30, 32, 35, 38, 40]), g = 50 - a, base = pick(['Cytosin', 'Guanin', 'Thymin']), r0 = base === 'Thymin' ? a : g; return mc4(`Ein DNA-Doppelstrang enthält ${a} % Adenin. Wie hoch ist der Anteil an ${base}?`, `${r0} %`, [a, g, 100 - a, 2 * g, 100 - 2 * a, g / 2].filter(x => x !== r0 && x > 0 && x <= 100).map(x => `${fmt(x)} %`), `Basenpaarung: A = T = ${a} %, also ${2 * a} % A+T. Rest ${100 - 2 * a} % teilen sich G und C: je ${g} %.`); }
  const L = shuffle([['A', 'T'], ['G', 'C'], ['A', 'T'], ['G', 'C'], ['A', 'T'], ['G', 'C'], ['G', 'C'], ['A', 'T']]).slice(0, 3);
  const seqs = [0, 1, 2, 3].map(() => { const k = rnd(10, 30); const g = rnd(0, k); return { k, g, s: `${k} Paare, davon ${g} G–C` }; });
  const best = seqs.reduce((a, b) => b.g / b.k > a.g / a.k ? b : a); if (seqs.filter(x => x.g / x.k === best.g / best.k).length > 1) return BG.hbond();
  return mc4('Welcher DNA-Doppelstrang hat am ehesten die höchste Schmelztemperatur (pro Länge)?', best.s, seqs.filter(x => x !== best).map(x => x.s), seqs.map(x => `${x.s}: G–C-Anteil ${Math.round(100 * x.g / x.k)} %`).join('<br>') + '<br>Mehr G–C (3 H-Brücken) → stabiler.', { lvl: 2 });
};
const DNA_C = { A: 'T', T: 'A', G: 'C', C: 'G' };
BG.strand = () => {
  const s = Array.from({ length: rnd(6, 8) }, () => pick('ATGC'.split(''))).join('');
  const c = s.split('').map(b => DNA_C[b]).join(''), rc = c.split('').reverse().join('');
  if (rc === c || s === c || new Set(s).size < 3) return BG.strand();
  const t = rnd(0, 2);
  if (t === 0) {
    const r = `3′-${c}-5′`, w = [`5′-${c}-3′`, `3′-${c.replace(/T/g, 'U')}-5′`, `3′-${s}-5′`, `3′-${c.slice(0, 1) + { A: 'G', T: 'C', G: 'A', C: 'T' }[c[1]] + c.slice(2)}-5′`];
    return mc4(`Ein DNA-Strang lautet 5′-${s}-3′. Wie lautet der komplementäre Strang?`, r, w, `A–T, G–C, antiparallel: unter 5′ steht 3′. Gleichwertig: 5′-${rc}-3′. Falle: „5′-${c}-3′“ hat die falsche Richtung.`, { lvl: 2 });
  }
  if (t === 1) {
    const r = `5′-${rc}-3′`, w = [`5′-${c}-3′`, `5′-${s.split('').reverse().join('')}-3′`, `5′-${rc.replace(/T/g, 'U')}-3′`, `3′-${rc}-5′`].filter(x => x !== r);
    return mc4(`Ein DNA-Strang lautet 5′-${s}-3′. Wie lautet der Gegenstrang, in 5′ → 3′-Richtung geschrieben?`, r, w, `Erst paaren: 3′-${c}-5′. Dann umdrehen, damit 5′ vorne steht: 5′-${rc}-3′.`, { lvl: 3 });
  }
  const r = `3′-${c.replace(/T/g, 'U')}-5′`, w = [`3′-${c}-5′`, `5′-${c.replace(/T/g, 'U')}-3′`, `3′-${s.replace(/T/g, 'U')}-5′`, `3′-${c.replace(/A/g, 'U')}-5′`].filter(x => x !== r);
  return mc4(`An dem DNA-Strang 5′-${s}-3′ wird eine komplementäre RNA gebildet. Wie lautet sie?`, r, w, `In der RNA paart A mit U (statt T). Antiparallel: 3′-${c.replace(/T/g, 'U')}-5′.`, { lvl: 2 });
};
const REP_ENZ = [
  ['Topoisomerase', 'entwindet die DNA (spaltet und knüpft dabei Phosphodiesterbindungen)'],
  ['Helikase', 'trennt die Wasserstoffbrücken zwischen den Einzelsträngen'],
  ['Primase', 'setzt einen kurzen RNA-Primer als Startstück'],
  ['DNA-Polymerase', 'baut den neuen Strang in 5′ → 3′-Richtung'],
  ['DNA-Ligase', 'verbindet die Okazaki-Fragmente'],
  ['Telomerase', 'verlängert die Chromosomenenden mit eigener RNA-Vorlage'],
  ['Gyrase', 'entwindet bei Prokaryoten die DNA (eine Topoisomerase)']
];
BG.repEnz = () => {
  const t = rnd(0, 3);
  if (t <= 1) { const S = shuffle(REP_ENZ.filter(x => x[0] !== 'Gyrase')).slice(0, 5), [n, f] = S[0];
    return t === 0 ? mc4(`Welches Enzym ${f}?`, n, S.slice(1).map(x => x[0]), REP_ENZ.map(x => `<b>${x[0]}</b>: ${x[1]}`).join('<br>'))
      : mc4(`Was ist die Aufgabe der ${n}?`, f[0].toUpperCase() + f.slice(1), S.slice(1).map(x => x[1][0].toUpperCase() + x[1].slice(1)), REP_ENZ.map(x => `<b>${x[0]}</b>: ${x[1]}`).join('<br>')); }
  if (t === 2) { const S = pick([
    ['Welche Bindung spaltet die Helikase?', 'Wasserstoffbrücken', ['Phosphodiesterbindungen', 'N-glykosidische Bindungen', 'Peptidbindungen', 'Esterbindungen zwischen Zucker und Base'], 'Die Helikase trennt nur die Basenpaare, das Rückgrat bleibt heil.'],
    ['Welche Bindung knüpft die DNA-Ligase?', 'Phosphodiesterbindungen', ['Wasserstoffbrücken', 'N-glykosidische Bindungen', 'Peptidbindungen', 'Disulfidbrücken'], 'Sie schließt das Zucker-Phosphat-Rückgrat zwischen zwei Stücken.'],
    ['Welche Bindung spaltet und knüpft die Topoisomerase?', 'Phosphodiesterbindungen', ['Wasserstoffbrücken', 'N-glykosidische Bindungen', 'Ionenbindungen', 'Peptidbindungen'], 'Sie schneidet kurz, die DNA entspannt sich, dann verbindet sie wieder (Altfrage).'],
    ['Welche Bindung knüpft die DNA-Polymerase beim Einbau eines Nukleotids in den Strang?', 'Phosphodiesterbindungen', ['Wasserstoffbrücken', 'N-glykosidische Bindungen', 'Peptidbindungen', 'Phosphorsäureanhydridbindungen'], 'Sie hängt das Nukleotid an das 3′-OH des Strangs. Die H-Brücken zur Vorlage bilden sich von selbst.']
  ]); return mc4(S[0], S[1], S[2], S[3]); }
  const S = pick([
    ['Warum entstehen am Folgestrang Okazaki-Fragmente?', 'Die DNA-Polymerase kann nur in 5′ → 3′-Richtung bauen', ['Die Helikase arbeitet dort langsamer', 'Am Folgestrang fehlen Nukleotide', 'Die Ligase schneidet den Strang', 'Der Folgestrang ist aus RNA'], 'Am Folgestrang läuft sie entgegen der Gabel und muss immer neu ansetzen.'],
    ['Warum wird die DNA bei jeder Replikation am Ende etwas kürzer?', 'Für den letzten RNA-Primer fehlt am Ende ein Startstück zum Auffüllen', ['Die Ligase entfernt die Enden', 'Die Helikase zerstört die Enden', 'Die Topoisomerase schneidet die Enden ab', 'Die Polymerase arbeitet 3′ → 5′'], 'Die Polymerase braucht immer ein vorheriges Stück. Darum gibt es Telomere.'],
    ['Woraus besteht der Primer, an dem die DNA-Polymerase startet?', 'Aus RNA', ['Aus Protein', 'Aus DNA mit Uracil', 'Aus Histonen', 'Aus einem Okazaki-Fragment'], 'Ein kurzes RNA-Oligonukleotid von der Primase. Es wird später durch DNA ersetzt.'],
    ['In welcher Form liegen die Bausteine für die DNA-Polymerase vor?', 'Als Desoxynukleosidtriphosphate (z. B. dATP)', ['Als Nukleoside', 'Als Monophosphate', 'Als freie Basen', 'Als Ribonukleotide'], 'Zwei Phosphate werden abgespalten, die Energie treibt die Synthese an.']
  ]); return mc4(S[0], S[1], S[2], S[3], { lvl: 2 });
};
const NUC = [['Adenin', 'Adenosin', 'Purin'], ['Guanin', 'Guanosin', 'Purin'], ['Cytosin', 'Cytidin', 'Pyrimidin'], ['Thymin', 'Thymidin', 'Pyrimidin'], ['Uracil', 'Uridin', 'Pyrimidin']];
BG.nukName = () => {
  const t = rnd(0, 3), [b, ns, cls] = pick(NUC);
  if (t === 0) return mc4(`Wie heißt das Nukleosid aus ${b} und Ribose?`, ns, NUC.filter(x => x[0] !== b).map(x => x[1]).concat([b + 'phosphat']), NUC.map(x => `${x[0]} → ${x[1]}`).join('<br>'));
  if (t === 1) { const purin = Math.random() < .5, R = NUC.filter(x => x[2] === (purin ? 'Purin' : 'Pyrimidin')), W = NUC.filter(x => x[2] !== (purin ? 'Purin' : 'Pyrimidin'));
    return mc4(`Welche Base ist eine ${purin ? 'Purinbase (zwei Ringe)' : 'Pyrimidinbase (ein Ring)'}?`, pick(R)[0], W.map(x => x[0]).concat(['Ribose', 'Desoxyribose']), 'Pyrimidine (ein Ring): C, T, U. Purine (zwei Ringe): A, G.'); }
  if (t === 2) { const S = pick([[`Desoxy${ns.toLowerCase()}triphosphat`, 'Ein Nukleotid'], [`${ns}monophosphat`, 'Ein Nukleotid'], [ns, 'Ein Nukleosid'], [`Desoxy${ns.toLowerCase()}`, 'Ein Nukleosid'], [b, 'Eine Base']]);
    return mc4(`Was ist ${S[0]}?`, S[1], ['Ein Nukleotid', 'Ein Nukleosid', 'Eine Base', 'Ein Zucker', 'Ein Polynukleotid'].filter(x => x !== S[1]), 'Base + Zucker = Nukleosid (-osin, -idin). Mit Phosphat = Nukleotid (-phosphat).'); }
  const S = pick([
    ['Welche Bindung verbindet Base und Zucker?', 'N-glykosidische Bindung', ['Esterbindung', 'Phosphodiesterbindung', 'Wasserstoffbrücke', 'O-glykosidische Bindung']],
    ['Welche Bindung verbindet zwei Nukleotide im selben Strang?', 'Phosphodiesterbindung', ['N-glykosidische Bindung', 'Wasserstoffbrücke', 'Peptidbindung', 'Glykosidische Bindung zwischen zwei Zuckern']],
    ['Welche Bindung verbindet die Basen der beiden Stränge?', 'Wasserstoffbrücken', ['Phosphodiesterbindungen', 'N-glykosidische Bindungen', 'Kovalente Bindungen', 'Ionenbindungen']],
    ['An welchen C-Atomen der Desoxyribose hängen die Phosphatgruppen im Strang?', 'Am 3. und am 5. C-Atom', ['Am 1. und am 2. C-Atom', 'Am 2. und am 5. C-Atom', 'Nur am 1. C-Atom', 'Am 1. und am 4. C-Atom']],
    ['Was fehlt der Desoxyribose im Vergleich zur Ribose?', 'Das Sauerstoffatom am 2. C-Atom', ['Das 5. C-Atom', 'Die Phosphatgruppe', 'Ein Stickstoffatom', 'Das Sauerstoffatom am 3. C-Atom']]
  ]); return mc4(S[0], S[1], S[2], 'Base–Zucker: N-glykosidisch. Zucker–Phosphat–Zucker (C3/C5): Phosphodiester. Basenpaare: Wasserstoffbrücken. Desoxyribose: am C2 kein O.');
};
BG.meselson = () => {
  const n = rnd(1, 4), hy = 2 / 2 ** n, ask = Math.random() < .6 ? 'mittlere' : 'leichte', r0 = ask === 'mittlere' ? hy : 1 - hy;
  const P = x => `${fmt(Math.round(x * 1000) / 10)} %`;
  return mc4(`Bakterien wachsen lange in einem Medium mit schwerem Stickstoff (¹⁵N) und werden dann in ein Medium mit leichtem Stickstoff (¹⁴N) gebracht. Welcher Anteil der DNA-Doppelstränge hat nach ${n} Teilung${n > 1 ? 'en' : ''} ${ask} Dichte?`, P(r0), [0, .25, .5, .75, 1, .125, .875].filter(x => Math.abs(x - r0) > 1e-9).map(P), `Semikonservativ: Die 2 alten ¹⁵N-Stränge bleiben erhalten und stecken immer in genau 2 Hybrid-Doppelsträngen. Nach ${n} Teilung${n > 1 ? 'en' : ''}: ${2 ** n} Doppelstränge, davon 2 mittel (${P(hy)}), der Rest leicht (${P(1 - hy)}). Schwer: 0 %.`, { lvl: 2 });
};
// ===== Molekulargenetik Teil 2 (01.01.): Genom, Chromatin, Proteinbiosynthese =====
const CODE = (() => { const b = 'UCAG', aa = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', o = {}; let k = 0; for (const x of b) for (const y of b) for (const z of b) o[x + y + z] = aa[k++]; return o; })();
const AA3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'Stopp' };
const SENSE_CODONS = Object.keys(CODE).filter(c => CODE[c] !== '*' && c !== 'AUG');
const trans = m => { const r = []; for (let i = 0; i + 3 <= m.length; i += 3) { const a = CODE[m.slice(i, i + 3)]; if (a === '*') break; r.push(AA3[a]); } return r.join('-'); };
const codeTab = cods => `<div class="muted" style="font-size:.9em">Ausschnitt aus der Codesonne: ${[...new Set(cods)].sort().map(c => `${c} = ${AA3[CODE[c]]}`).join(', ')}</div>`;
BG.code = () => {
  const t = rnd(0, 4), n = rnd(3, 4);
  const cod = ['AUG'].concat(Array.from({ length: n - 1 }, () => pick(SENSE_CODONS)));
  const m = cod.join(''), right = trans(m);
  const shuffleAA = () => shuffle(right.split('-')).join('-');
  if (t === 0) {
    const w = [right.split('-').reverse().join('-'), trans('AUG' + m.slice(4) + 'A'), shuffleAA(), trans(m.replace(/^AUG/, 'AUG').slice(0, -3) + pick(SENSE_CODONS))];
    return mc4(`Eine mRNA lautet 5′-${m}-3′. Welche Aminosäurekette entsteht?` + codeTab(cod.concat(w.length ? [] : [])), right, w, `In Tripletts von 5′ nach 3′ lesen: ${cod.join(' ')} = ${right}.`, { lvl: 2 });
  }
  if (t === 1) {
    const dna = m.split('').map(b => ({ A: 'T', U: 'A', G: 'C', C: 'G' })[b]).join('');
    const wrongM = dna.replace(/T/g, 'U'), w = [trans(wrongM.length % 3 ? wrongM : wrongM) || 'Keine Aminosäure (kein Startcodon)', right.split('-').reverse().join('-'), shuffleAA(), trans(m.slice(0, -3) + pick(SENSE_CODONS))];
    const extra = []; for (let i = 0; i + 3 <= wrongM.length; i += 3) extra.push(wrongM.slice(i, i + 3));
    return mc4(`Der codogene Strang (Matrizenstrang) eines Gens lautet 3′-${dna}-5′. Welche Aminosäurekette entsteht?` + codeTab(cod.concat(extra.filter(c => CODE[c] !== '*'))), right, w, `mRNA ist komplementär zum codogenen Strang (U statt T): 5′-${m}-3′ → ${cod.join(' ')} = ${right}. Falle: den codogenen Strang direkt übersetzen.`, { lvl: 3 });
  }
  if (t === 2) {
    const pos = rnd(4, 5), mm = m.slice(0, pos) + m.slice(pos + 1) + 'A', c2 = []; for (let i = 0; i + 3 <= mm.length; i += 3) c2.push(mm.slice(i, i + 3));
    const r2 = trans(mm); if (r2 === right || !r2) return BG.code();
    return mc4(`Eine mRNA lautet 5′-${m}-3′. Durch eine Mutation geht die ${pos + 1}. Base verloren (danach folgt ein A). Welche Aminosäurekette entsteht jetzt?` + codeTab(cod.concat(c2.filter(c => CODE[c] !== '*'))), r2, [right, right.split('-').slice(0, -1).join('-'), shuffleAA(), 'Met'].filter(x => x !== r2), `Ohne Komma verschiebt sich das Leseraster: ${c2.join(' ')} = ${r2}${c2.some(c => CODE[c] === '*') ? ' (Stoppcodon beendet die Kette)' : ''}.`, { lvl: 3 });
  }
  if (t === 3) {
    const c = pick(SENSE_CODONS), ac = c.split('').map(b => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[b]).join('');
    const r = `5′-${c}-3′ (${AA3[CODE[c]]})`;
    const w = [`5′-${ac}-3′`, `5′-${ac.split('').reverse().join('')}-3′`, `5′-${c.split('').reverse().join('')}-3′`].filter(x => !x.includes(c)).map(x => { const cc = x.slice(3, 6); return CODE[cc] ? `${x} (${AA3[CODE[cc]]})` : x; });
    if (w.length < 3) return BG.code();
    return mc4(`Eine tRNA hat das Anticodon 3′-${ac}-5′. Welches Codon erkennt sie, welche Aminosäure bringt sie?` + codeTab([c].concat(w.map(x => x.slice(3, 6)).filter(x => CODE[x]))), r, w.concat([`5′-${c}-3′ (${AA3[CODE[pick(SENSE_CODONS)]]})`]).filter(x => x !== r), `Anticodon und Codon sind komplementär und antiparallel: 3′-${ac}-5′ paart mit 5′-${c}-3′ = ${AA3[CODE[c]]}.`, { lvl: 2 });
  }
  const S = pick([
    () => { const k = rnd(50, 400); return [`Ein Protein besteht aus ${k} Aminosäuren. Wie viele Nukleotide hat der codierende Teil der reifen mRNA mindestens (mit Stoppcodon)?`, String(3 * k + 3), [String(3 * k), String(k), String(2 * k), String(3 * k + 1), String(6 * k)], `${k} · 3 = ${3 * k}, plus 3 für das Stoppcodon = ${3 * k + 3}. (Das Startcodon ist schon Met, die 1. Aminosäure.)`]; },
    () => { const k = rnd(30, 300) * 3; return [`Der codierende Teil einer mRNA hat ${k + 3} Nukleotide (inklusive Stoppcodon). Aus wie vielen Aminosäuren besteht das Polypeptid?`, String(k / 3), [String(k / 3 + 1), String(k + 3), String((k + 3) / 2), String(k / 3 - 1)], `${k + 3} : 3 = ${(k + 3) / 3} Codons, das letzte ist Stopp → ${k / 3} Aminosäuren.`]; },
    () => ['Warum reicht ein Zweier-Code (Dubletts) nicht für die Aminosäuren?', 'Er ergibt nur 4² = 16 Kombinationen, es gibt aber 20 Aminosäuren', ['Er ergibt 64 Kombinationen, zu viele', 'Die Ribosomen können nur 3 Basen lesen, weil die tRNA 3 Arme hat', 'Dubletts würden sich überlappen', 'Es gibt nur 4 Aminosäuren'], '4 Basen: Dublett 16 < 20, Triplett 64 ≥ 20 (daher degeneriert).'],
    () => { const e = rnd(3, 6), el = Array.from({ length: e }, () => rnd(40, 200)), il = Array.from({ length: e - 1 }, () => rnd(100, 900)), s = el.reduce((a, b) => a + b, 0), si = il.reduce((a, b) => a + b, 0); return [`Ein Gen hat ${e} Exons mit zusammen ${s} Basenpaaren und ${e - 1} Introns mit zusammen ${si} Basenpaaren. Wie lang ist die reife mRNA ohne Cap und Poly(A)-Schwanz?`, `${s} Nukleotide`, [`${s + si} Nukleotide`, `${si} Nukleotide`, `${2 * s} Nukleotide`, `${s + si + 200} Nukleotide`], `Beim Spleißen fallen die Introns weg: nur die Exons bleiben (${s}).`]; }
  ])();
  return mc4(S[0], S[1], S[2], S[3], { lvl: 2 });
};
BG.pbs = () => {
  const t = rnd(0, 2);
  if (t === 0) { const S = pick([
    ['Wo findet die Transkription bei Eukaryoten statt?', 'Im Zellkern', ['Im Zytoplasma', 'An den Ribosomen', 'Am Golgi-Apparat', 'In den Lysosomen']],
    ['Wo findet die Translation statt?', 'An den Ribosomen', ['Im Zellkern', 'Im Nukleolus', 'Am Promotor', 'Im Spleißosom']],
    ['Welches Enzym führt die Transkription durch?', 'RNA-Polymerase', ['DNA-Polymerase', 'Reverse Transkriptase', 'Ligase', 'Helikase allein']],
    ['Woran setzt die RNA-Polymerase an?', 'Am Promotor', ['Am Startcodon AUG', 'Am Poly(A)-Schwanz', 'Am RNA-Primer', 'Am Telomer']],
    ['An welches Ende der mRNA kommt die Kappe (Cap)?', 'An das 5′-Ende', ['An das 3′-Ende', 'An beide Enden', 'In die Mitte', 'An das 5′-Ende der DNA']],
    ['An welches Ende der mRNA kommt der Poly(A)-Schwanz?', 'An das 3′-Ende', ['An das 5′-Ende', 'An das 3′-Ende der DNA', 'An beide Enden', 'An das Startcodon']],
    ['Was wird beim Spleißen entfernt?', 'Introns', ['Exons', 'Der Promotor', 'Das Startcodon', 'Die Kappe']],
    ['Was ist die hnRNA?', 'Die unreife prä-mRNA im Zellkern', ['Die reife mRNA im Zytoplasma', 'Die RNA der Ribosomen', 'Die tRNA', 'Die RNA des Spleißosoms']],
    ['Welche RNA bringt die Aminosäuren zum Ribosom?', 'tRNA', ['mRNA', 'rRNA', 'snRNA', 'hnRNA']],
    ['Welche Aminosäure codiert das Startcodon AUG?', 'Methionin', ['Glycin', 'Tryptophan', 'Cystein', 'Serin']],
    ['In welche Richtung liest das Ribosom die mRNA?', 'Von 5′ nach 3′', ['Von 3′ nach 5′', 'In beide Richtungen', 'Vom Stopp- zum Startcodon', 'Vom Poly(A)-Schwanz zur Kappe']],
    ['Welche Modifikation fehlt bei Prokaryoten?', 'Das Spleißen (auch Cap und Poly(A))', ['Die Transkription', 'Die Translation', 'Die Peptidbindung', 'Das Startcodon']]
  ]); return mc4(S[0], S[1], S[2], 'Transkription: Kern, RNA-Polymerase, Promotor. Reifung: Cap 5′, Poly(A) 3′, Introns raus. Translation: Ribosom, tRNA, 5′ → 3′, Start AUG = Met.'); }
  if (t === 1) { const P = [['universell', 'Für fast alle Lebewesen gelten dieselben Codons'], ['degeneriert', 'Mehrere Codons stehen für dieselbe Aminosäure'], ['nicht überlappend', 'Jede Base gehört zu genau einem Codon'], ['kommafrei', 'Zwischen den Codons gibt es keine Trennzeichen'], ['ein Triplett-Code', 'Drei Basen stehen für eine Aminosäure']];
    const [k, d] = pick(P); return Math.random() < .5 ? mc4(`Welche Eigenschaft des genetischen Codes beschreibt dieser Satz? „${d}.“`, k, P.filter(x => x[0] !== k).map(x => x[0]), P.map(x => `<b>${x[0]}</b>: ${x[1]}`).join('<br>'))
      : mc4(`Was bedeutet: Der genetische Code ist ${k}?`, d, P.filter(x => x[0] !== k).map(x => x[1]), P.map(x => `<b>${x[0]}</b>: ${x[1]}`).join('<br>')); }
  const S = pick([
    ['Warum bleibt die DNA im Zellkern und wird eine mRNA-Kopie gebildet?', 'Die DNA bleibt geschützt, die Kopie wandert zu den Ribosomen', ['Die DNA ist zu kurz für die Ribosomen', 'Ribosomen gibt es nur im Zellkern', 'Die mRNA ist doppelsträngig und stabiler', 'Die DNA enthält Uracil'], 'Die Ribosomen können die DNA nicht direkt lesen.'],
    ['Eine Punktmutation ändert die dritte Base eines Codons, das Protein bleibt gleich. Welche Eigenschaft des Codes erklärt das?', 'Er ist degeneriert', ['Er ist universell', 'Er ist kommafrei', 'Er ist nicht überlappend', 'Er ist ein Triplett-Code'], 'Stille Mutation: oft ist die 3. Base egal.'],
    ['Warum verändert der Verlust einer einzigen Base oft das ganze folgende Protein?', 'Der Code ist kommafrei, das Leseraster verschiebt sich', ['Der Code ist degeneriert', 'Der Code ist universell', 'Das Ribosom liest 3′ → 5′', 'Die tRNA hat dann kein Anticodon'], 'Leserastermutation: alle folgenden Tripletts ändern sich.'],
    ['Was unterscheidet Transkription und Translation grundsätzlich?', 'Transkription schreibt ab (DNA → RNA), Translation übersetzt (Triplett → Aminosäure)', ['Beide übersetzen in Aminosäuren', 'Transkription am Ribosom, Translation im Kern', 'Translation braucht keine RNA', 'Transkription braucht tRNA'], 'Bei der Transkription bleibt es bei Basen, bei der Translation wird übersetzt.'],
    ['Wie entsteht aus einer Kette von Aminosäuren ein funktionsfähiges Protein?', 'Durch Faltung und ggf. posttranslationale Modifikation', ['Durch Spleißen', 'Durch Anhängen eines Poly(A)-Schwanzes', 'Durch Transkription', 'Durch Bildung von Histonen'], 'Nach dem Stoppcodon wird das Polypeptid frei, faltet sich und kann noch verändert werden (z. B. geschnitten).'],
    ['Warum kann eine mRNA nicht ewig in der Zelle bleiben?', 'Sie wird von Enzymen (Exonukleasen) abgebaut, damit die Proteinmenge steuerbar bleibt', ['Sie wird in DNA zurückgeschrieben', 'Sie wird vom Ribosom verbraucht', 'Sie diffundiert aus der Zelle', 'Sie wird zu Histonen'], 'Der Poly(A)-Schwanz verzögert den Abbau.']
  ]); return mc4(S[0], S[1], S[2], S[3], { lvl: 2 });
};
BG.chromatin = () => {
  const S = pick([
    ['Was ist ein Nukleosom?', 'Acht Histone mit umwickelter DNA', ['Ein Nukleotid ohne Phosphat', 'Die DNA zwischen zwei Histonen', 'Ein Ribosom im Zellkern', 'Ein kondensiertes X-Chromosom']],
    ['Warum binden Histone die DNA?', 'Histone sind positiv, die DNA wegen der Phosphatgruppen negativ geladen', ['Über kovalente Bindungen', 'Über Peptidbindungen', 'Beide sind negativ geladen', 'Über Basenpaarung']],
    ['Welche Aussage zu Heterochromatin stimmt?', 'Es ist dicht gepackt und die Gene sind inaktiv', ['Es ist locker und gut ablesbar', 'Es kommt vor allem in der Interphase vor', 'Es entsteht durch Acetylierung', 'Man kann es nicht im Mikroskop sehen']],
    ['Was bewirkt die Acetylierung von Histonen meist?', 'Die DNA wird lockerer und das Gen aktiver', ['Die DNA wird dichter und das Gen stumm', 'Die Basenfolge ändert sich', 'Die DNA wird abgebaut', 'Die Histone werden positiver']],
    ['Wann sind Chromosomen im Lichtmikroskop am besten zu sehen?', 'In der Metaphase der Mitose', ['In der G1-Phase', 'In der S-Phase', 'In der Interphase allgemein', 'Nach der Zytokinese']],
    ['Welche Organismen haben Histone?', 'Eukaryoten, z. B. Hefe', ['Bakterien', 'Archaeen', 'Mitochondrien', 'Plastiden']],
    ['Was versteht man unter Epigenetik?', 'Vererbbare Änderungen der Genaktivität ohne Änderung der Basenfolge', ['Änderungen der Basenfolge durch Mutagene', 'Die Lehre von den Chromosomenzahlen', 'Das Spleißen der mRNA', 'Die Übertragung von Genen zwischen Bakterien']],
    ['Wie groß ist etwa der nicht codierende Anteil der menschlichen DNA?', 'Etwa 95 %', ['Etwa 5 %', 'Etwa 50 %', 'Etwa 20 %', '0 %']],
    ['Wie viele Autosomen hat eine menschliche Körperzelle?', '44', ['46', '22', '23', '2']],
    ['Was ist ein Barr-Körperchen?', 'Ein inaktiviertes X-Chromosom bei Frauen', ['Das Y-Chromosom bei Männern', 'Ein Nukleolus', 'Ein Histon-Oktamer', 'Ein Teil des Spleißosoms']],
    ['Was codiert ein Gen in der Regel?', 'Ein Polypeptid', ['Ein ganzes Chromosom', 'Alle Proteine einer Zelle', 'Nur eine Aminosäure', 'Ein Histon-Oktamer']]
  ]);
  return mc4(S[0], S[1], S[2], 'Nukleosom = 8 Histone + DNA. Histone positiv (basisch), DNA negativ. Euchromatin locker/aktiv, Heterochromatin dicht/inaktiv/sichtbar. Acetylierung lockert.');
};
const BSOURCES = {
  'b-molgen': [{ label: 'Kurs: DNA-Aufbau & Replikation', gen: fromQuiz(BQUIZ['b-molgen'].slice(0, 12)), alt: 1 }, { label: 'Wasserstoffbrücken & Basen zählen', gen: BG.hbond }, { label: 'Komplementärstrang', gen: BG.strand }, { label: 'Enzyme der Replikation', gen: BG.repEnz }, { label: 'Nukleotid, Nukleosid, Bindungen', gen: BG.nukName }, { label: 'Meselson-Stahl', gen: BG.meselson, alt: 1 }, { label: 'Kurs: Genom & Proteinbiosynthese', gen: fromQuiz(BQUIZ['b-molgen'].slice(window.BQ_MOL2, window.BQ_MOL2 + 8)), alt: 1 }, { label: 'Genetischer Code anwenden', gen: BG.code, alt: 1 }, { label: 'Transkription, Reifung, Translation', gen: BG.pbs }, { label: 'Chromatin & Genom', gen: BG.chromatin }, { label: 'Wissensfragen', gen: BQ('b-molgen') }, { label: 'Altfragen-Wissen', gen: BQA('b-molgen'), alt: 1, hide: 1 }],
  'b-genetik': [{ label: 'Mendel: eine Eigenschaft', gen: BG.mono }, { label: 'Zwei Merkmale (9 : 3 : 3 : 1)', gen: BG.dihy, alt: 1 }, { label: 'Penetranz', gen: BG.pene }, { label: 'Stammbaum: Erbgang erkennen', gen: BG.pedi }, { label: 'Stammbaum: Risiko für „?“', gen: BG.pedRisk, alt: 1 }, { label: 'X-chromosomal & mitochondrial', gen: BG.xmito }, { label: 'Blutgruppen & Rhesus', gen: BG.blood }, { label: 'Genetische Beratung', gen: BG.berat, alt: 1 }, { label: 'Hardy-Weinberg', gen: BG.hw, alt: 1 }, { label: 'Kurs: Erbgänge, Blut, Beratung', gen: fromQuiz(BQUIZ['b-genetik'].slice(window.BQ_GEN2 || 0)), alt: 1 }, { label: 'Wissensfragen', gen: BQ('b-genetik') }, { label: 'Altfragen-Wissen', gen: BQA('b-genetik'), alt: 1, hide: 1 }],
  'b-zelle': [{ label: 'Kurs: Cytologie-Altfragen', gen: fromQuiz(BQUIZ['b-zelle'].slice(17)), alt: 1 }, { label: 'Pro- oder Eukaryot?', gen: BG.proEu }, { label: 'Organell und Aufgabe', gen: BG.organelle }, { label: 'Wissensfragen', gen: BQ('b-zelle') }, { label: 'Altfragen-Wissen', gen: BQA('b-zelle'), alt: 1 }],
  'b-teilung': [{ label: 'Kurs: Zellteilung', gen: fromQuiz(BQUIZ['b-teilung'].slice(12)), alt: 1 }, { label: 'Chromosomenausstattung', gen: BG.chromSet }, { label: 'Chromosomen & Chromatiden zählen', gen: BG.ploidy, alt: 1 }, { label: 'n und C', gen: BG.nC }, { label: 'Phase erkennen', gen: BG.phase }, { label: 'Kombinationen 2ⁿ', gen: BG.combos }, { label: 'Wissensfragen', gen: BQ('b-teilung') }, { label: 'Altfragen-Wissen', gen: BQA('b-teilung'), alt: 1, hide: 1 }],
  'b-atmung': [{ label: 'Kurs: Rechnen (Pyruvat, ATP, CO₂)', gen: BG.atmCalc, alt: 1 }, { label: 'Wo läuft was ab?', gen: BG.atmOrt }, { label: 'Wissensfragen', gen: BQ('b-atmung') }, { label: 'Altfragen-Wissen', gen: BQA('b-atmung'), alt: 1, hide: 1 }],
  'b-sinne': [{ label: 'Kurs: Nerven & Hormone', gen: fromQuiz(BQUIZ['b-sinne'].slice(0, 8)), alt: 1 }, { label: 'Kurs: Auge', gen: fromQuiz(BQUIZ['b-sinne'].slice(14, 18)), alt: 1 }, { label: 'Ionen & Phasen', gen: BG.apPhase }, { label: 'Auge: Was passt?', gen: BG.eye }, { label: 'Kurs: Ohr & Gleichgewicht', gen: fromQuiz(BQUIZ['b-sinne'].slice(window.BQ_OHR, window.BQ_OHR + 5)), alt: 1 }, { label: 'Ohr: Was passt?', gen: BG.ear }, { label: 'Wissensfragen', gen: BQ('b-sinne') }, { label: 'Altfragen-Wissen', gen: BQA('b-sinne'), alt: 1, hide: 1 }],
  'b-viren': [{ label: 'Wissensfragen', gen: BQ('b-viren') }, { label: 'Altfragen-Wissen', gen: BQA('b-viren'), alt: 1 }],
  'b-stoff': [{ label: 'Kurs: ATP & Regulation', gen: fromQuiz(BQUIZ['b-stoff'].slice(11)), alt: 1 }, { label: 'Kompetitiv oder nicht?', gen: BG.hemm }, { label: 'Wissensfragen', gen: BQ('b-stoff') }, { label: 'Altfragen-Wissen', gen: BQA('b-stoff'), alt: 1, hide: 1 }]
};
const chInfo = id => CHAPTERS.find(x => x.id === id) || PCHAPTERS.find(x => x.id === id) || BCHAPTERS.find(x => x.id === id) || MCHAPTERS.find(x => x.id === id);

// ================= Werkzeuge =================
function toolPSE(box, pairMode) {
  let A = null, B = null;
  const colors = { m: 'light-dark(#dfe8ff,#1d2a4a)', h: 'light-dark(#fff0c2,#3a3112)', n: 'light-dark(#ffe1e2,#3d1a1c)', e: 'light-dark(#ece6fb,#2a2240)' };
  const cell = (g, p) => PSE.find(e => e.g === g && e.p === p);
  function draw() {
    let grid = '';
    for (let p = 1; p <= 5; p++) for (let g = 1; g <= 8; g++) {
      const e = cell(g, p);
      grid += e ? `<button data-s="${e.s}" class="${e === A || e === B ? 'on' : ''}" style="--pc:${colors[e.t]}" aria-label="${e.nm}"><span>${e.z}</span><b>${e.s}</b><span>${e.en ?? '–'}</span></button>` : '<span class="gap"></span>';
    }
    let info = '<p class="muted">Tippe auf ein Element' + (pairMode ? ', dann auf ein zweites: Du siehst, welche Bindung die beiden bilden.' : '.') + ' Unten links: Ordnungszahl, unten rechts: Elektronegativität.</p>';
    if (A) {
      const ion = A.t === 'e' ? 'keins (Edelgas)' : A.g <= 3 ? A.s + sup((A.g > 1 ? A.g : '') + '+') : A.g >= 5 ? A.s + sup((8 - A.g > 1 ? 8 - A.g : '') + '-') : 'bildet eher kovalente Bindungen';
      info = `<dl class="kv"><dt>Element</dt><dd>${A.nm} (${A.s})</dd><dt>Ordnungszahl</dt><dd>${A.z} → ${A.z} Protonen, ${A.z} Elektronen</dd><dt>Atommasse</dt><dd>${fmt(A.m)} u</dd><dt>Hauptgruppe / Periode</dt><dd>${A.g} / ${A.p} → ${A.t === 'e' && A.z === 2 ? 2 : A.g} Valenzelektronen, ${A.p} Schale(n)</dd><dt>Elektronegativität</dt><dd>${A.en ?? '–'}</dd><dt>Typisches Ion</dt><dd>${ion}</dd><dt>Art</dt><dd>${{ m: 'Metall', h: 'Halbmetall', n: 'Nichtmetall', e: 'Edelgas' }[A.t]}</dd></dl>`;
      if (B) { const r = bondType(A, B); info += `<div class="box" style="background:var(--bg)"><b>${A.s} + ${B.s}: ${r.t}</b><br>${r.why}</div>`; }
    }
    box.innerHTML = `<div class="pse">${grid}</div><div style="margin-top:12px">${info}</div><p class="muted">Farben: blau Metall, gelb Halbmetall, rot Nichtmetall, violett Edelgas. EN-Werte nach der in deutschen Schulbüchern üblichen Skala.</p>`;
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const x = el(b.dataset.s); if (!pairMode || !A || B) { A = x; B = null; } else B = x; draw(); });
  draw();
}
function toolMolmass(box) {
  box.innerHTML = `<label for="mm">Summenformel eingeben (z. B. C6H12O6, Ca(OH)2, CuSO4·5H2O)</label><div class="row" style="margin-top:6px"><input type="text" id="mm" value="C6H12O6" autocomplete="off" autocapitalize="off" spellcheck="false"></div><div id="mmo" style="margin-top:10px"></div><p class="muted">Massen wie im Testheft (Cl = 35).</p>`;
  const inp = $('#mm', box), out = $('#mmo', box);
  function run() {
    try {
      const t = parseFormula(inp.value), M = MM; const keys = Object.keys(t); if (!keys.length) { out.innerHTML = ''; return; }
      const sum = keys.reduce((s, e) => s + t[e] * M[e], 0);
      out.innerHTML = `<div class="res"><div class="name">${fmt(sum)} g/mol</div></div><table class="scroll"><tbody>${keys.map(e => `<tr><td>${e}</td><td>${t[e]} · ${M[e]}</td><td>= ${fmt(t[e] * M[e])}</td></tr>`).join('')}</tbody></table>`;
    } catch (err) { out.innerHTML = `<p class="bad">${esc(err.message)}</p>`; }
  }
  inp.addEventListener('input', run); run();
}
const ACIDS = [['Salzsäure', 'HCl', 'Cl⁻', -6], ['Schwefelsäure', 'H₂SO₄', 'HSO₄⁻', -3], ['Salpetersäure', 'HNO₃', 'NO₃⁻', -1.3], ['Oxonium-Ion', 'H₃O⁺', 'H₂O', -1.7], ['Phosphorsäure', 'H₃PO₄', 'H₂PO₄⁻', 2.1], ['Flusssäure', 'HF', 'F⁻', 3.2], ['Essigsäure', 'CH₃COOH', 'CH₃COO⁻', 4.75], ['Kohlensäure', 'H₂CO₃', 'HCO₃⁻', 6.4], ['Dihydrogenphosphat', 'H₂PO₄⁻', 'HPO₄²⁻', 7.2], ['Ammonium', 'NH₄⁺', 'NH₃', 9.25], ['Hydrogencarbonat', 'HCO₃⁻', 'CO₃²⁻', 10.3], ['Wasser', 'H₂O', 'OH⁻', 15.7]];
function toolAcidBase(box) {
  const bases = ACIDS.map(a => [a[2], a[1], a[3]]); // Base, konjugierte Säure, pKs der konj. Säure
  const opt = (list, f) => list.map((x, i) => `<option value="${i}">${f(x)}</option>`).join('');
  box.innerHTML = `<div class="row"><label>Säure <select id="ab-a">${opt(ACIDS, a => a[1] + ' – ' + a[0])}</select></label><label>Base <select id="ab-b">${opt(bases, b => b[0])}</select></label></div><div id="ab-o"></div>`;
  $('#ab-a', box).value = 6; $('#ab-b', box).value = 9;
  function run() {
    const a = ACIDS[$('#ab-a', box).value], b = bases[$('#ab-b', box).value];
    let html;
    if (a[1] === b[1] || a[2] === b[0]) html = '<p>Säure und Base sind dasselbe Paar – da passiert netto nichts. Wähle eine andere Base.</p>';
    else {
      const d = b[2] - a[3], right = d > 0;
      html = `<div class="eq"><span class="p1">${a[1]}</span> + <span class="p2">${b[0]}</span> ${right ? '⇌' : '⇌'} <span class="p1">${a[2]}</span> + <span class="p2">${b[1]}</span></div>
      <dl class="kv"><dt class="p1">Paar 1</dt><dd>${a[1]} / ${a[2]} (pKs ${fmt(a[3])})</dd><dt class="p2">Paar 2</dt><dd>${b[1]} / ${b[0]} (pKs ${fmt(b[2])})</dd></dl>
      <p><b>${right ? 'Gleichgewicht liegt rechts' : 'Gleichgewicht liegt links'}.</b> ${a[1]} gibt ein H⁺ an ${b[0]} ab. Die stärkere Säure (kleinerer pKs) ist <b>${right ? a[1] : b[1]}</b>; sie gibt ihr Proton bevorzugt ab. K ≈ 10${sup(Math.round(d))} (ΔpKs = ${fmt(Math.abs(d))}).</p>
      ${['OH⁻'].includes(b[0]) && a[3] < 0 ? '<p>Starke Säure + starke Base → praktisch vollständige Neutralisation: H₃O⁺ + OH⁻ → 2 H₂O.</p>' : ''}`;
    }
    $('#ab-o', box).innerHTML = html + '<p class="muted">Faustregel: Eine Säure kann jede Base protonieren, deren konjugierte Säure einen größeren pKs hat. pKs(H₂O) = 15,7 (manche Bücher: 14).</p>';
  }
  box.addEventListener('change', run); run();
}
function toolPH(box) {
  const ex = [[1.5, 'Magensaft'], [2.5, 'Zitronensaft'], [3, 'Cola'], [5, 'Kaffee'], [5.5, 'Haut'], [7, 'reines Wasser'], [7.4, 'Blut'], [8.3, 'Natron (NaHCO₃)'], [10, 'Seifenlauge'], [11.5, 'Ammoniaklösung'], [14, '1 M Natronlauge']];
  box.innerHTML = `<label for="phs">pH-Wert: <b id="phv">7</b></label><input type="range" id="phs" min="0" max="14" step="0.1" value="7" style="width:100%;min-height:44px"><div class="phbar"></div><div id="pho"></div>`;
  const s = $('#phs', box);
  function run() {
    const p = +s.value; $('#phv', box).textContent = fmt(p, 1);
    const near = ex.reduce((a, b) => Math.abs(b[0] - p) < Math.abs(a[0] - p) ? b : a);
    $('#pho', box).innerHTML = `<dl class="kv"><dt>[H₃O⁺]</dt><dd>${fmt(10 ** -p)} mol/l</dd><dt>[OH⁻]</dt><dd>${fmt(10 ** (p - 14))} mol/l</dd><dt>pOH</dt><dd>${fmt(14 - p, 1)}</dd><dt>Lösung ist</dt><dd>${p < 6.95 ? 'sauer' : p > 7.05 ? 'basisch' : 'neutral'}</dd><dt>Beispiel</dt><dd>${near[1]} (pH ≈ ${fmt(near[0])})</dd></dl>`;
  }
  s.addEventListener('input', run); run();
}
function toolGalv(box) {
  const opt = SR.map((x, i) => `<option value="${i}">${x[0]} / ${x[1]} (${x[3] > 0 ? '+' : ''}${fmt(x[3])} V)</option>`).join('');
  box.innerHTML = `<div class="bars">${SR.map(x => `<div><span style="width:3em">${x[0]}</span><i style="width:${(x[3] + 3.1) / 4.7 * 60 + 4}%;background:${x[3] < 0 ? 'var(--c2)' : 'var(--c3)'}"></i><span>${fmt(x[3])} V</span></div>`).join('')}</div>
   <div class="row" style="margin-top:10px"><label>Halbzelle 1 <select id="g1">${opt}</select></label><label>Halbzelle 2 <select id="g2">${opt}</select></label></div><div id="go"></div>`;
  $('#g1', box).value = 6; $('#g2', box).value = 11;
  const ion = (x, k) => x[0] === 'H₂' ? `${2 * k > 1 ? 2 * k + ' ' : ''}H⁺` : `${k > 1 ? k + ' ' : ''}${x[1]}`;
  const met = (x, k) => `${k > 1 ? k + ' ' : ''}${x[0]}`;
  function run() {
    const a = SR[$('#g1', box).value], b = SR[$('#g2', box).value];
    if (a === b) { $('#go', box).innerHTML = '<p>Zwei gleiche Halbzellen liefern keine Spannung (0 V).</p>'; return; }
    const [an, ka] = a[3] < b[3] ? [a, b] : [b, a];
    const l = an[2] * ka[2] / ((x, y) => { while (y) [x, y] = [y, x % y]; return x; })(an[2], ka[2]);
    const ka_k = l / ka[2], an_k = l / an[2];
    const ionA = x => x[0] === 'H₂' ? '2 H⁺' : x[1];
    $('#go', box).innerHTML = `<p><b>Anode (Minuspol, Oxidation):</b> ${an[0]} → ${ionA(an)} + ${an[2]} e⁻<br><b>Kathode (Pluspol, Reduktion):</b> ${ionA(ka)} + ${ka[2]} e⁻ → ${ka[0]}</p>
      <div class="eq">${met(an, an_k)} + ${ion(ka, ka_k)} → ${ion(an, an_k)} + ${met(ka, ka_k)}</div>
      <p><b>Zellspannung:</b> ${fmt(ka[3])} − (${fmt(an[3])}) = <b>${fmt(ka[3] - an[3])} V</b>. Elektronen fließen im Draht von ${an[0]} zu ${ka[0]}.</p>`;
  }
  box.addEventListener('change', run); run();
}
function toolPeptide(box) {
  let seq = ['Gly', 'Ala', 'Ser'];
  function draw() {
    const res = seq.map(k => AA.find(a => a.k3 === k));
    let chain = '';
    res.forEach((a, i) => {
      const first = i === 0, last = i === res.length - 1;
      chain += `<span class="r"><small>${a.R === 'H' ? 'H' : a.R}<br>|</small><span>${first ? 'H₂N–' : ''}CH${last ? '–COOH' : ''}</span></span>`;
      if (!last) chain += `<span>–</span><span class="pb">CO–NH</span><span>–</span>`;
    });
    const n = res.length, M = res.reduce((s, a) => s + a.M, 0) - 18 * (n - 1);
    const charge = res.reduce((s, a) => s + (a.cls === 'sauer' ? -1 : ['Lys', 'Arg'].includes(a.k3) ? 1 : 0), 0);
    const name = n === 1 ? res[0].nm : res.slice(0, -1).map((a, i) => i ? YL[a.nm].toLowerCase() : YL[a.nm]).join('-') + '-' + res[n - 1].nm.toLowerCase();
    let single = '';
    if (n === 1) { const a = res[0]; single = `<p><b>Ladungsformen von ${a.nm}</b> (Seitenkette ${a.cls}):</p><ul><li>pH 1: H₃N⁺–CH(R)–COOH → Kation</li><li>pH 7: H₃N⁺–CH(R)–COO⁻ → Zwitterion${a.cls === 'sauer' ? ', Seitenkette zusätzlich –COO⁻ (Nettoladung −1)' : ['Lys', 'Arg'].includes(a.k3) ? ', Seitenkette zusätzlich protoniert (+1)' : ''}</li><li>pH 13: H₂N–CH(R)–COO⁻ → Anion</li></ul>`; }
    box.innerHTML = `<p class="muted">Tippe Aminosäuren an (max. 6), um eine Kette zu bauen. Gelb = Peptidbindung.</p>
      <div class="chips">${AA.map(a => `<button class="chip" data-k="${a.k3}" title="${a.nm}">${a.k3}</button>`).join('')}</div>
      <div class="row"><button class="btn sm" id="pp-back">Letzte entfernen</button><button class="btn sm" id="pp-clr">Leeren</button></div>
      ${n ? `<div class="pep scroll">${chain}</div>
      <dl class="kv"><dt>Name</dt><dd>${name}</dd><dt>Sequenz</dt><dd>${res.map(a => a.k3).join('-')} (${res.map(a => a.k1).join('')})</dd><dt>Peptidbindungen</dt><dd>${n - 1} → ${n - 1} H₂O frei</dd><dt>Molare Masse</dt><dd>${M} g/mol (Summe − ${18 * (n - 1)})</dd><dt>Ladung bei pH 7</dt><dd>${charge > 0 ? '+' : ''}${charge} (Termini heben sich auf${res.some(a => a.k3 === 'His') ? '; His meist ungeladen' : ''})</dd><dt>Seitenketten</dt><dd>${res.map(a => a.k3 + ': ' + a.cls).join(' · ')}</dd></dl>${single}<p class="muted">Links N-Terminus (freie NH₂), rechts C-Terminus (freie COOH). Gelesen und benannt wird immer von N nach C.</p>` : '<p>Noch keine Aminosäure gewählt.</p>'}`;
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (b) { if (seq.length < 6) seq.push(b.dataset.k); else toast('Maximal 6 Aminosäuren.'); draw(); return; }
    if (e.target.id === 'pp-back') { seq.pop(); draw(); } if (e.target.id === 'pp-clr') { seq = []; draw(); }
  });
  draw();
}
function toolFat(box) {
  const opt = FA.map((f, i) => `<option value="${i}">${f[0]} (C${f[1]}:${f[2].length})</option>`).join('');
  box.innerHTML = `<div class="row">${[0, 1, 2].map(i => `<label>Fettsäure ${i + 1} <select id="fa${i}">${opt}</select></label>`).join('')}</div><div id="fao"></div>`;
  [1, 3, 4].forEach((v, i) => $('#fa' + i, box).value = v);
  function run() {
    const f = [0, 1, 2].map(i => FA[$('#fa' + i, box).value]);
    const M = 92 + f.reduce((s, x) => s + faM(x), 0) - 54;
    const unsat = f.reduce((s, x) => s + x[2].length, 0);
    const R = x => `C${sub(x[1] - 1)}H${sub(2 * x[1] - 1 - 2 * x[2].length)}`;
    $('#fao', box).innerHTML = `<div class="tg box" style="background:var(--bg)">H₂C–<span class="es">O–CO</span>–${R(f[0])} &nbsp;<span class="muted">${f[0][0]}</span><br>&nbsp;HC–<span class="es">O–CO</span>–${R(f[1])} &nbsp;<span class="muted">${f[1][0]}</span><br>H₂C–<span class="es">O–CO</span>–${R(f[2])} &nbsp;<span class="muted">${f[2][0]}</span></div>
      <dl class="kv"><dt>Bildung</dt><dd>Glycerin + 3 Fettsäuren → Triglycerid + 3 H₂O (rot: Esterbindungen)</dd><dt>Molare Masse</dt><dd>92 + ${f.map(faM).join(' + ')} − 3·18 = ${M} g/mol</dd><dt>Doppelbindungen</dt><dd>${unsat} → ${unsat === 0 ? 'gesättigt, eher fest (z. B. Butter, Talg)' : unsat <= 2 ? 'teilweise ungesättigt, weich bis flüssig' : 'mehrfach ungesättigt, flüssig (Öl)'}</dd><dt>Verseifung</dt><dd>+ 3 NaOH → Glycerin + 3 Natriumsalze der Fettsäuren (Seifen)</dd></dl>`;
  }
  box.addEventListener('change', run); run();
}

// ================= Baukasten =================
const PRESETS = [
  ['Ethanol', P(2, [], { 1: ['OH'] })], ['Essigsäure', P(2, [], { 1: ['O', 'OH'] })], ['Aceton', P(3, [], { 1: ['O'] })],
  ['Milchsäure', P(3, [], { 0: ['O', 'OH'], 1: ['OH'] })], ['Brenztraubensäure (Pyruvat)', P(3, [], { 0: ['O', 'OH'], 1: ['O'] })],
  ['Glycin', P(2, [], { 0: ['O', 'OH'], 1: ['NH2'] })], ['Alanin', P(3, [], { 0: ['O', 'OH'], 1: ['NH2'] })], ['Valin', P(4, [], { 0: ['O', 'OH'], 1: ['NH2'], 2: ['CH3'] })],
  ['Serin', P(3, [], { 0: ['O', 'OH'], 1: ['NH2'], 2: ['OH'] })], ['Glutaminsäure', P(5, [], { 0: ['O', 'OH'], 1: ['NH2'], 4: ['O', 'OH'] })], ['GABA', P(4, [], { 0: ['O', 'OH'], 3: ['NH2'] })],
  ['Glycerin', P(3, [], { 0: ['OH'], 1: ['OH'], 2: ['OH'] })], ['Glucose (offenkettig)', P(6, [], { 0: ['O'], 1: ['OH'], 2: ['OH'], 3: ['OH'], 4: ['OH'], 5: ['OH'] })],
  ['Fructose (offenkettig)', P(6, [], { 0: ['OH'], 1: ['O'], 2: ['OH'], 3: ['OH'], 4: ['OH'], 5: ['OH'] })], ['Oxalessigsäure', P(4, [], { 0: ['O', 'OH'], 1: ['O'], 3: ['O', 'OH'] })],
  ['Bernsteinsäure', P(4, [], { 0: ['O', 'OH'], 3: ['O', 'OH'] })], ['Ölsäure', P(18, [[8, 2]], { 17: ['O', 'OH'] })], ['Palmitinsäure', P(16, [], { 15: ['O', 'OH'] })],
  ['Isopren', P(4, [[0, 2], [2, 2]], { 1: ['CH3'] })], ['Essigsäureethylester', P(2, [], { 1: ['O', 'OC2H5'] })], ['Diethylether', P(2, [], { 1: ['OC2H5'] })],
  ['Chloroform', P(1, [], { 0: ['Cl', 'Cl', 'Cl'] })], ['Ethen', P(2, [[0, 2]])], ['Propen', P(3, [[0, 2]])], ['Ethanal (Acetaldehyd)', P(2, [], { 0: ['O'] })], ['Dimethylether', P(1, [], { 0: ['OCH3'] })], ['Fumarsäure (Fumarat)', P(4, [[1, 2]], { 0: ['O', 'OH'], 3: ['O', 'OH'] })], ['Äpfelsäure (Malat)', P(4, [], { 0: ['O', 'OH'], 1: ['OH'], 3: ['O', 'OH'] })], ['Stearinsäure', P(18, [], { 17: ['O', 'OH'] })], ['Methylamin', P(1, [], { 0: ['NH2'] })], ['Harnstoff-Verwandter: Acetamid', P(2, [], { 1: ['O', 'NH2'] })], ['2-Methylpropan-2-ol', P(3, [], { 1: ['OH', 'CH3'] })]
];
const TASKS = [P(4, [], { 1: ['CH3'] }), P(4, [], { 1: ['CH3'], 2: ['CH3'] }), P(5, [[1, 3]]), P(4, [[0, 2]], { 2: ['CH3'] }), P(3, [], { 1: ['Cl'] }), P(4, [], { 1: ['O'] }), P(5, [], { 4: ['O'] }),
  P(3, [], { 1: ['OH', 'CH3'] }), P(3, [], { 0: ['OH'], 2: ['OH'] }), P(4, [], { 0: ['O', 'OH'], 2: ['CH3'] }), P(1, [], { 0: ['O', 'OCH3'] }), P(4, [], { 0: ['NH2'] }), P(3, [], { 0: ['O', 'NH2'] }),
  P(4, [], { 0: ['O', 'OH'], 1: ['NH2'] }), P(2, [], { 0: ['Cl', 'Cl', 'Cl'] }), P(3, [], { 1: ['Br', 'CH3'] }), P(6, [[0, 2]], { 2: ['OH'] }), P(5, [], { 2: ['C2H5'] }), P(4, [[1, 2]], { 0: ['O', 'OH'], 3: ['O', 'OH'] }),
  P(3, [], { 0: ['O', 'OH'], 1: ['OH'] }), P(5, [[0, 2], [2, 2]]), P(4, [], { 0: ['O', 'OCH3'], 2: ['Cl'] }), P(3, [], { 0: ['OCH3'] }), P(6, [], { 1: ['CH3'], 3: ['CH3'] }), P(3, [], { 0: ['O'], 1: ['OH'], 2: ['OH'] })];
const ISOMERS = [['C₄H₁₀', 2, 'Alkane mit 4 C'], ['C₅H₁₂', 3, 'Alkane mit 5 C'], ['C₆H₁₄', 5, 'Alkane mit 6 C'], ['C₂H₆O', 2, 'Alkohol oder Ether?'], ['C₃H₈O', 3, 'Alkohole und Ether'], ['C₄H₁₀O', 7, 'Alkohole und Ether'], ['C₄H₈', 3, 'Kettenförmige Alkene (ohne cis/trans)'], ['C₅H₁₀', 5, 'Kettenförmige Alkene (ohne cis/trans)'], ['C₃H₆O', 2, 'Aldehyd oder Keton? (nur diese beiden)']];

let B = store.get('builder', null);
if (!B || !B.st || !Array.isArray(B.st.subs)) B = { st: P(4, [], { 1: ['CH3'] }), mode: 'frei' };
B.sel = -1; B.hist = []; B.task = B.task ?? null; B.iso = B.iso ?? 0; B.found = B.found || [];
const saveB = () => { store.set('builder', { st: B.st, skel: B.skel, mode: B.mode, task: B.task, iso: B.iso, found: B.found }); window.claude?.hot?.snapshot?.(() => ({ B: { st: B.st, mode: B.mode, task: B.task, iso: B.iso, found: B.found } })); };

// ---- Hybridisierung & Geometrie im Baukasten ----
const GEO = { 4: ['sp³', 'Tetraeder', '109,5°'], 3: ['sp²', 'trigonal-planar (platt)', '120°'], 2: ['sp', 'linear', '180°'] }, HYC = { 'sp³': 3, 'sp²': 2, 'sp': 1 };
function geoInfo(st) {
  const SUBN = { CH3: 'CH₃', C2H5: 'C₂H₅', C3H7: 'C₃H₇', iPr: 'CH(CH₃)₂', OH: 'OH', O: '=O', NH2: 'NH₂', OCH3: 'OCH₃', OC2H5: 'OC₂H₅', F: 'F', Cl: 'Cl', Br: 'Br', I: 'I' };
  const atoms = [];
  for (let i = 0; i < st.n; i++) {
    const p = [];
    if (i > 0) p.push(['–', '=', '≡'][st.bonds[i - 1] - 1] + 'C' + i);
    if (i < st.n - 1) p.push(['–', '=', '≡'][st.bonds[i] - 1] + 'C' + (i + 2));
    st.subs[i].forEach(g => p.push(SUBN[g] || g));
    const h = 4 - C.usedValence(st, i); for (let k = 0; k < h; k++) p.push('H');
    atoms.push({ i, p, r: p.length, hy: GEO[p.length] || GEO[4] });
  }
  const subs = st.subs.flat();
  const sp3 = atoms.filter(a => a.r === 4), sp2 = atoms.filter(a => a.r === 3), sp = atoms.filter(a => a.r === 2);
  const alkyl = subs.some(g => ['CH3', 'C2H5', 'C3H7', 'iPr', 'OCH3', 'OC2H5'].includes(g)), amine = subs.includes('NH2');
  let shape, why;
  if (sp3.length) { shape = 'nicht planar'; why = `C${sp3[0].i + 1} hat 4 Reste → Tetraeder. Ein Atom mit 4 Resten macht das Molekül räumlich.`; }
  else if (alkyl) { shape = 'nicht planar'; why = 'Die angehängte Alkylgruppe enthält ein C mit 4 Resten (Tetraeder), wie die CH₃-Gruppe im Toluol.'; }
  else if (amine) { shape = 'nicht planar'; why = 'Das N der NH₂-Gruppe hat 3 Bindungspartner + 1 freies Elektronenpaar = 4 Reste → pyramidal wie Ammoniak.'; }
  else if (sp.length && !sp2.length) { shape = 'linear'; why = 'Alle C haben nur 2 Reste → alles liegt auf einer Linie (180°).'; }
  else if (sp.length) { shape = 'schwer vorhersagbar'; why = 'Gemisch aus sp und sp²: ob das planar ist, geht über das TMSnat-Niveau hinaus.'; }
  else { shape = 'planar'; why = 'Jedes C hat höchstens 3 Reste → alles liegt in einer Ebene (wie Ethen oder Benzol).'; }
  return { atoms, shape, why };
}
function geoBox(st, open) {
  const G = geoInfo(st), cnt = {};
  G.atoms.forEach(a => cnt[a.hy[0]] = (cnt[a.hy[0]] || 0) + 1);
  const chips = ['sp³', 'sp²', 'sp'].filter(k => cnt[k]).map(k => `<span class="hy h${HYC[k]}">${cnt[k] > 1 ? cnt[k] + '× ' : ''}${k}</span>`).join('');
  return `<details class="geo"${open ? ' open' : ''}><summary>${chips}<b>${G.shape}</b></summary><div>
    <p class="muted" style="margin:0 0 6px">Reste = Bindungspartner + freie Elektronenpaare. Eine Doppel- oder Dreifachbindung zählt als <b>ein</b> Rest.</p>
    ${G.atoms.map(a => `<div class="gl"><b>C${a.i + 1}</b> ${a.r} Reste <span class="muted">(${a.p.join(', ')})</span> → <span class="hy h${HYC[a.hy[0]]}">${a.hy[0]}</span> ${a.hy[1]}, ${a.hy[2]}</div>`).join('')}
    <p style="margin:6px 0 0"><b>Gesamt: ${G.shape}.</b> ${G.why}</p>
    <p class="muted" style="margin:6px 0 0">4 Reste → sp³, Tetraeder 109,5° · 3 Reste → sp², platt 120° · 2 Reste → sp, linear 180°. O in OH hat 2 Partner + 2 freie Paare = 4 Reste (gewinkelt wie Wasser, 104,5°).</p></div></details>`;
}
function builderView(root) {
  const modes = [['frei', 'Frei bauen'], ['auftrag', 'Bau-Auftrag'], ['benennen', 'Benennen'], ['isomere', 'Isomere jagen']];
  root.innerHTML = `<div class="tabs" role="tablist">${modes.map(([k, l]) => `<button role="tab" data-m="${k}" class="${B.mode === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="bk"></div>`;
  root.querySelector('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; B.mode = b.dataset.m; B.sel = -1; saveB(); builderView(root); });
  const bk = $('#bk', root);
  if (B.mode === 'benennen') { bk.innerHTML = '<p class="muted">Ein Molekül, vier Namen: Welcher stimmt? Danach siehst du, wie der Name entsteht.</p><div id="bn"></div>'; practice($('#bn', bk), [{ label: 'Benennen', gen: G.nameMol }, { label: 'Stoffklasse', gen: G.classMol }], 'organik'); return; }
  let head = '';
  if (B.mode === 'auftrag') {
    if (!B.task) B.task = Math.random() < .6 ? clone(pick(TASKS)) : randomMol(1);
    head = `<div class="box"><div class="muted">Baue dieses Molekül:</div><div class="target" id="tg">${C.nameMolecule(B.task).name}</div><div class="row"><button class="btn sm" id="t-hint">Tipp</button><button class="btn sm" id="t-sol">Lösung zeigen</button><button class="btn sm" id="t-new">Neuer Auftrag</button></div><div id="t-fb"></div></div>`;
  }
  if (B.mode === 'isomere') {
    const I = ISOMERS[B.iso];
    head = `<div class="box"><label for="isosel" class="muted">Summenformel</label><div class="row"><select id="isosel">${ISOMERS.map((x, i) => `<option value="${i}" ${i === B.iso ? 'selected' : ''}>${x[0]} – ${x[2]}</option>`).join('')}</select></div>
      <p style="margin:.6em 0 0">Baue alle <b>${I[1]}</b> Konstitutionsisomere von <b>${I[0]}</b>. Jedes passende neue Molekül wird automatisch gespeichert.</p><div class="found" id="fnd"></div><div class="row"><button class="btn sm" id="iso-reset">Neu anfangen</button></div></div>`;
  }
  bk.innerHTML = head + `<div class="geowrap" id="geo"></div><div class="molwrap" id="mw"></div>
   <div class="row" style="margin-top:10px"><button class="btn sm" id="c-minus" aria-label="Kette kürzer">− C</button><b id="nc"></b><button class="btn sm" id="c-plus" aria-label="Kette länger">+ C</button>
   <button class="btn sm" id="undo">Rückgängig</button><button class="btn sm" id="clr">Leeren</button>
   <select id="pres" aria-label="Beispiel laden"><option value="">Beispiel laden …</option>${PRESETS.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('')}</select></div>
   <div class="row" style="margin-top:8px"><span class="muted">Darstellung:</span><button class="chip ${B.skel ? '' : 'on'}" id="v-half">Halbstrukturformel</button><button class="chip ${B.skel ? 'on' : ''}" id="v-skel">Skelettformel</button></div>
   <div class="pal" id="pal"></div><div class="res" id="res"></div>`;
  const mw = $('#mw', bk), pal = $('#pal', bk), res = $('#res', bk);
  const push = () => { B.hist.push(clone(B.st)); if (B.hist.length > 60) B.hist.shift(); };
  let RXL = []; B.lastRx = '';
  function draw() {
    const st = B.st, R = C.nameMolecule(st);
    mw.innerHTML = drawMol(st, R, { interactive: true, sel: B.sel, skel: B.skel });
    $('#geo', bk).innerHTML = geoBox(st, B.geoOpen);
    $('#geo details', bk).addEventListener('toggle', e => { B.geoOpen = e.target.open; saveB(); });
    $('#nc', bk).textContent = st.n + ' C in der Reihe';
    // Palette
    if (B.sel >= 0 && B.sel < st.n) {
      const i = B.sel, btn = g => `<button class="btn sm" data-g="${g}" ${C.canAdd(st, i, g) ? 'aria-disabled="true" style="opacity:.4"' : ''}>${C.GROUPS[g].label === 'O' ? '=O' : C.GROUPS[g].label}</button>`;
      const bondBtns = (j, lbl) => `<div class="lbl">${lbl}</div><div class="g">${[1, 2, 3].map(o => `<button class="btn sm ${st.bonds[j] === o ? 'on' : ''}" data-bo="${j},${o}">${['', 'Einfach –', 'Doppel =', 'Dreifach ≡'][o]}</button>`).join('')}</div>`;
      pal.innerHTML = `<div class="box"><b>Gezeichnetes C-Atom ${i + 1}</b> <span class="muted">(${st.subs[i].length} Gruppe(n), noch ${4 - C.usedValence(st, i)} freie Bindung(en) = H-Atome)</span>
        <div class="lbl">Alkylreste</div><div class="g">${['CH3', 'C2H5', 'C3H7', 'iPr'].map(btn).join('')}</div>
        <div class="lbl">Sauerstoff & Stickstoff</div><div class="g">${['OH', 'O', 'NH2', 'OCH3', 'OC2H5'].map(btn).join('')}</div>
        <div class="lbl">Halogene</div><div class="g">${['F', 'Cl', 'Br', 'I'].map(btn).join('')}</div>
        ${i < st.n - 1 ? bondBtns(i, 'Bindung nach rechts') : ''}${i > 0 && i === st.n - 1 ? bondBtns(i - 1, 'Bindung nach links') : ''}
        <div class="row"><button class="btn sm" id="sub-clr">Gruppen an C ${i + 1} entfernen</button><button class="btn sm" id="desel">Fertig</button></div></div>`;
    } else pal.innerHTML = '<p class="muted">Tippe auf ein <b>C-Atom</b>, um Gruppen anzuhängen. Tippe auf eine <b>Bindung</b>, um zwischen Einfach-, Doppel- und Dreifachbindung zu wechseln. Tippe auf eine <b>Gruppe</b>, um sie zu entfernen. Gelb markiert = Hauptkette mit IUPAC-Nummerierung.</p>';
    // Ergebnis
    const cls = C.classify(R), tri = C.TRIVIAL[R.name];
    RXL = rxList(st);
    res.innerHTML = `<div class="name">${R.name}</div>${[R.old && 'auch: ' + R.old, R.esterAlt && 'auch: ' + R.esterAlt, tri && 'Trivialname: ' + tri].filter(Boolean).map(t => `<div class="alt">${t}</div>`).join('')}
      <div class="meta"><span>${R.formula}</span><span>M = ${R.mass} g/mol</span></div>
      ${fmBox(st)}
      <div class="rxbox"><b>Reaktionen ausprobieren</b>${RXL.length ? `<div class="g">${RXL.map((r, k) => `<button class="btn sm" data-rx="${k}">${r.label}</button>`).join('')}</div>` : '<p class="muted" style="margin:4px 0 0">Für dieses Molekül gibt es hier keine Reaktion. Bau z. B. einen Alkohol, eine Säure oder eine Doppelbindung ein.</p>'}${B.lastRx ? `<div class="rxlog">${B.lastRx}</div>` : ''}</div>
      <div class="cls">${cls.map(c => `<div><b>${c.title}</b>${c.text}</div>`).join('')}</div>
      <details class="th" open><summary>So entsteht der Name</summary><div><ol>${C.steps(R).map(s => `<li>${s}</li>`).join('')}</ol></div></details>`;
    // Modus-Prüfung
    if (B.mode === 'auftrag') {
      const want = C.nameMolecule(B.task).name, fb = $('#t-fb', bk);
      fb.innerHTML = R.name === want ? '<p class="ok"><b>Richtig gebaut!</b> Tippe auf „Neuer Auftrag“.</p>' : '';
      if (R.name === want && !B.solved) { B.solved = true; addStat('baukasten', true); toast('Richtig gebaut!'); }
    }
    if (B.mode === 'isomere') {
      const I = ISOMERS[B.iso];
      if (R.formula === I[0] && !B.found.includes(R.name)) { B.found.push(R.name); toast(B.found.length >= I[1] ? 'Alle Isomere gefunden!' : 'Neues Isomer: ' + R.name); addStat('baukasten', true); }
      $('#fnd', bk).innerHTML = `<b>${B.found.length} / ${I[1]}</b>` + B.found.map(n => `<span>${n}</span>`).join('') + (B.found.length >= I[1] ? '<b class="ok">Alle gefunden!</b>' : '') + (R.formula !== I[0] ? `<span style="background:var(--card);color:var(--mut)">gerade: ${R.formula}</span>` : '');
    }
    saveB();
  }
  function oxTargetWrap() { return oxidizeTarget(B.st, C.nameMolecule(B.st)); }
  mw.addEventListener('click', e => {
    B.lastRx = '';
    const t = e.target.closest('[data-c],[data-b],[data-s]'); if (!t) return;
    if (t.dataset.c != null) { const i = +t.dataset.c; B.sel = B.sel === i ? -1 : i; }
    else if (t.dataset.b != null) {
      const i = +t.dataset.b; let o = B.st.bonds[i];
      for (let k = 0; k < 3; k++) { o = o % 3 + 1; if (!C.canBond(B.st, i, o)) break; }
      if (o === B.st.bonds[i] || C.canBond(B.st, i, o)) toast('Mehr geht hier nicht: Kohlenstoff ist vierbindig. Entferne erst Gruppen.');
      else { push(); B.st.bonds[i] = o; }
    } else { const [i, s] = t.dataset.s.split(',').map(Number); push(); B.st.subs[i].splice(s, 1); }
    draw();
  });
  pal.addEventListener('click', e => {
    B.lastRx = '';
    const g = e.target.closest('[data-g]'), bo = e.target.closest('[data-bo]');
    if (g) { const why = C.canAdd(B.st, B.sel, g.dataset.g); if (why) { toast(why); return; } push(); B.st.subs[B.sel].push(g.dataset.g); draw(); }
    if (bo) { const [j, o] = bo.dataset.bo.split(',').map(Number); const why = C.canBond(B.st, j, o); if (why) { toast(why); return; } push(); B.st.bonds[j] = o; draw(); }
    if (e.target.id === 'sub-clr') { push(); B.st.subs[B.sel] = []; draw(); }
    if (e.target.id === 'desel') { B.sel = -1; draw(); }
  });
  res.addEventListener('click', e => {
    const rb = e.target.closest('[data-rx]');
    if (rb) { const r = RXL[+rb.dataset.rx]; if (!r) return; const X = rxRun(B.st, r); push(); B.st = X.t; B.sel = -1; B.lastRx = `<div><span class="chip">${r.type}</span> <b>${X.a.name}</b> → <b>${X.b.name}</b></div><div>${X.eq}</div><div class="muted">Massen: ${X.mass} g/mol</div><p>${r.why}</p>`; draw(); }
  });
  $('#c-plus', bk).onclick = () => { if (B.st.n >= 24) return toast('Maximal 24 C in der Reihe.'); push(); B.st.n++; B.st.subs.push([]); B.st.bonds.push(1); draw(); const w = mw; w.scrollLeft = w.scrollWidth; };
  $('#c-minus', bk).onclick = () => { if (B.st.n <= 1) return; push(); B.st.n--; B.st.subs.pop(); B.st.bonds.pop(); if (B.sel >= B.st.n) B.sel = -1; for (let i = 0; i < B.st.n; i++) while (C.usedValence(B.st, i) > 4 && B.st.subs[i].length) B.st.subs[i].pop(); draw(); };
  $('#v-half', bk).onclick = () => { B.skel = false; saveB(); builderView(root); };
  $('#v-skel', bk).onclick = () => { B.skel = true; saveB(); builderView(root); };
  $('#undo', bk).onclick = () => { if (!B.hist.length) return toast('Nichts zum Rückgängigmachen.'); B.st = B.hist.pop(); B.sel = -1; draw(); };
  $('#clr', bk).onclick = () => { push(); B.st = empty(B.mode === 'auftrag' ? 1 : 3); B.sel = -1; draw(); };
  $('#pres', bk).onchange = e => { const v = e.target.value; if (v === '') return; push(); B.lastRx = ''; B.st = clone(PRESETS[v][1]); B.sel = -1; e.target.value = ''; draw(); };
  if (B.mode === 'auftrag') {
    $('#t-new', bk).onclick = () => { B.task = Math.random() < .6 ? clone(pick(TASKS)) : randomMol(1); B.solved = false; B.st = empty(1); B.sel = -1; builderView(root); };
    $('#t-sol', bk).onclick = () => { push(); B.st = clone(B.task); B.solved = true; draw(); };
    $('#t-hint', bk).onclick = () => { const R = C.nameMolecule(B.task); toast(`Hauptkette: ${R.L} C. ` + (R.ptype ? 'Wichtigste Gruppe ganz hinten im Namen. ' : '') + 'Zahlen = Position in der Kette.'); };
  }
  if (B.mode === 'isomere') {
    $('#isosel', bk).onchange = e => { B.iso = +e.target.value; B.found = []; builderView(root); };
    $('#iso-reset', bk).onclick = () => { B.found = []; draw(); };
  }
  draw();
}
function oxidizeTarget(st, R) {
  for (let i = 0; i < st.n; i++) {
    const inf = R.info[i]; if (!inf) continue;
    if (inf.cls === 'alcohol') {
      const deg = inf.cN.length;
      if (deg >= 3) continue;
      return { label: deg <= 1 ? 'Alkohol → Aldehyd' : 'Alkohol → Keton', msg: deg <= 1 ? 'Primärer Alkohol wurde zum Aldehyd oxidiert (−2 H).' : 'Sekundärer Alkohol wurde zum Keton oxidiert.', apply: s => { const k = s.subs[i].indexOf('OH'); s.subs[i][k] = 'O'; } };
    }
    if (inf.cls === 'aldehyde' && !C.canAdd(st, i, 'OH')) return { label: 'Aldehyd → Carbonsäure', msg: 'Aldehyd wurde zur Carbonsäure oxidiert (+O).', apply: s => s.subs[i].push('OH') };
  }
  return null;
}

// ===== Reaktionen am Molekül (Baukasten) + Formel Schritt für Schritt =====
const BYP = { 'H₂': 2, 'H₂O': 18, 'CO₂': 44, 'CH₃OH': 32, 'C₂H₅OH': 46, 'Br₂': 160, '[O]': 16, '2 H': 2 };
const freeH = (st, i) => 4 - C.usedValence(st, i);
function rxList(st) {
  const L = [], R = C.nameMolecule(st), n = st.n;
  const has = (i, g) => st.subs[i].includes(g);
  const isAcid = i => has(i, 'O') && has(i, 'OH'), isEster = i => has(i, 'O') && (has(i, 'OCH3') || has(i, 'OC2H5'));
  const isCarbonyl = i => has(i, 'O') && !has(i, 'OH') && !has(i, 'OCH3') && !has(i, 'OC2H5') && !has(i, 'NH2');
  const isAlc = i => has(i, 'OH') && !has(i, 'O');
  // Hydrierung
  const kb = st.bonds.findIndex(b => b > 1);
  if (kb >= 0) L.push({ k: 'hyd', label: 'Hydrierung (+ H₂)', type: 'Addition', plus: 'H₂', minus: '', apply: s => { s.bonds[kb]--; }, why: `H₂ wird an die ${st.bonds[kb] === 3 ? 'Dreifach' : 'Doppel'}bindung addiert: aus ${st.bonds[kb] === 3 ? 'C≡C wird C=C' : 'C=C wird C–C'}. Jede Hydrierung bringt 2 H mehr (+2 g/mol). Beispiel: Ölsäure → Stearinsäure (Fetthärtung).` });
  // Bromaddition und Hydratisierung an C=C
  const kd = st.bonds.findIndex(b => b === 2);
  if (kd >= 0) {
    const a = kd, b = kd + 1, t = clone(st); t.bonds[kd] = 1;
    if (!C.canAdd(t, a, 'Br') && (t.subs[a].push('Br'), !C.canAdd(t, b, 'Br'))) L.push({ k: 'br', label: 'Bromaddition (+ Br₂)', type: 'Addition', plus: 'Br₂', minus: '', apply: s => { s.bonds[kd] = 1; s.subs[a].push('Br'); s.subs[b].push('Br'); }, why: 'Br₂ addiert an die C=C-Doppelbindung, an jedes der beiden C ein Br. Das ist der klassische Nachweis für Doppelbindungen (Bromwasser wird entfärbt).' });
    const t2 = clone(st); t2.bonds[kd] = 1;
    const tgt = freeH(t2, a) <= freeH(t2, b) ? a : b;
    if (!C.canAdd(t2, tgt, 'OH')) L.push({ k: 'hydr', label: 'Wasser anlagern (+ H₂O)', type: 'Addition', plus: 'H₂O', minus: '', apply: s => { s.bonds[kd] = 1; s.subs[tgt].push('OH'); }, why: 'H₂O wird an die C=C-Doppelbindung addiert (Hydratisierung): Es entsteht ein Alkohol. Die OH-Gruppe geht an das C mit weniger H (Markownikow-Regel). Umkehrung der Dehydratisierung. Beispiel im Citratzyklus: Fumarat + H₂O → Malat.' });
  }
  for (let i = 0; i < n; i++) {
    // Dehydratisierung (Eliminierung)
    if (isAlc(i)) {
      const nbs = [i - 1, i + 1].filter(j => j >= 0 && j < n && st.bonds[Math.min(i, j)] === 1 && freeH(st, j) >= 1);
      if (nbs.length) { const j = nbs.sort((x, y) => freeH(st, x) - freeH(st, y))[0];
        L.push({ k: 'dehy', label: 'Wasser abspalten (− H₂O)', type: 'Eliminierung', plus: '', minus: 'H₂O', apply: s => { s.subs[i].splice(s.subs[i].indexOf('OH'), 1); s.bonds[Math.min(i, j)] = 2; }, why: 'Dehydratisierung = Eliminierung von Wasser: Die OH-Gruppe und ein H vom Nachbar-C gehen als H₂O weg, dazwischen entsteht eine C=C-Doppelbindung. Masse −18. Beispiel: Ethanol → Ethen.' }); }
    }
    // Reduktion
    if (isCarbonyl(i)) L.push({ k: 'red', label: (R.info[i] && R.info[i].cls === 'aldehyde' ? 'Aldehyd' : 'Keton') + ' reduzieren (+ 2 H)', type: 'Redox (Reduktion)', plus: '2 H', minus: '', apply: s => { const x = s.subs[i].indexOf('O'); s.subs[i][x] = 'OH'; }, why: 'Reduktion: Die C=O-Gruppe nimmt 2 H auf (z. B. von NADH) und wird zur OH-Gruppe. Aldehyd → primärer Alkohol, Keton → sekundärer Alkohol. Beispiel: Pyruvat + NADH → Lactat.' });
    // Decarboxylierung
    if (isAcid(i) && n > 1 && (i === 0 || i === n - 1)) L.push({ k: 'dec', label: 'Decarboxylierung (− CO₂)', type: 'Eliminierung', plus: '', minus: 'CO₂', apply: s => { if (i === 0) { s.subs.shift(); s.bonds.shift(); } else { s.subs.pop(); s.bonds.pop(); } s.n--; }, why: 'Decarboxylierung: Die COOH-Gruppe wird als CO₂ abgespalten, an ihre Stelle tritt ein H. Die Kette wird um 1 C kürzer, Masse −44. Beispiel: Pyruvat → Acetaldehyd (Ethanal) + CO₂ bei der alkoholischen Gärung.' });
    // Veresterung
    if (isAcid(i)) {
      L.push({ k: 'est1', label: 'Mit Methanol verestern (− H₂O)', type: 'Kondensation', plus: 'CH₃OH', minus: 'H₂O', apply: s => { const x = s.subs[i].indexOf('OH'); s.subs[i][x] = 'OCH3'; }, why: 'Veresterung = Kondensation: Säure + Alkohol → Ester + H₂O. Das OH der Säure und das H des Alkohols bilden das Wasser.' });
      L.push({ k: 'est2', label: 'Mit Ethanol verestern (− H₂O)', type: 'Kondensation', plus: 'C₂H₅OH', minus: 'H₂O', apply: s => { const x = s.subs[i].indexOf('OH'); s.subs[i][x] = 'OC2H5'; }, why: 'Veresterung = Kondensation: Säure + Ethanol → Ethylester + H₂O. Masse: M(Säure) + 46 − 18 = M(Säure) + 28.' });
      L.push({ k: 'acred', label: 'Säure reduzieren (+ 2 H, − H₂O)', type: 'Redox (Reduktion)', plus: 'H₂', minus: 'H₂O', apply: s => { s.subs[i].splice(s.subs[i].indexOf('OH'), 1); }, why: 'Carbonsäure → Aldehyd: Die Säure wird reduziert. Umkehrung der Oxidation Aldehyd → Säure.' });
    }
    // Esterhydrolyse
    if (isEster(i)) { const me = has(i, 'OCH3'); L.push({ k: 'hyl', label: 'Ester spalten (+ H₂O)', type: 'Hydrolyse', plus: 'H₂O', minus: me ? 'CH₃OH' : 'C₂H₅OH', apply: s => { const x = s.subs[i].indexOf(me ? 'OCH3' : 'OC2H5'); s.subs[i][x] = 'OH'; }, why: `Hydrolyse: Wasser spaltet den Ester in Säure + Alkohol (${me ? 'Methanol' : 'Ethanol'}). Umkehrung der Veresterung. Mit Lauge heißt das bei Fetten Verseifung.` }); }
  }
  const ox = oxidizeTarget(st, R);
  if (ox) { const toAcid = /Carbonsäure/.test(ox.label); L.unshift({ k: 'ox', label: 'Oxidieren: ' + ox.label, type: 'Redox (Oxidation)', plus: toAcid ? '[O]' : '', minus: toAcid ? '' : '2 H', apply: ox.apply, why: toAcid ? 'Aldehyd → Carbonsäure: Ein O-Atom kommt dazu (+16). Tertiäre Alkohole lassen sich nicht oxidieren.' : 'Oxidation = Abgabe von 2 H (an NAD⁺): primärer Alkohol → Aldehyd, sekundärer → Keton. Masse −2. Tertiäre Alkohole lassen sich so nicht oxidieren.' }); }
  return L;
}
function rxRun(st, r) { const a = C.nameMolecule(st), t = clone(st); r.apply(t); const b = C.nameMolecule(t); return { t, a, b, eq: `${a.formula}${r.plus ? ' + ' + r.plus : ''} → ${b.formula}${r.minus ? ' + ' + r.minus : ''}`, mass: `${a.mass}${r.plus ? ' + ' + BYP[r.plus] : ''} = ${b.mass}${r.minus ? ' + ' + BYP[r.minus] : ''}` }; }
function fmInfo(st) {
  const G = C.buildGraph(st), f = C.formula(G), c = f.cnt, nC = c.C || 0, nN = c.N || 0, nX = (c.F || 0) + (c.Cl || 0) + (c.Br || 0) + (c.I || 0);
  let cc2 = 0, cc3 = 0, co = 0; G.bonds.forEach(([a, b, o]) => { if (o === 2 && (G.atoms[a].el === 'O' || G.atoms[b].el === 'O')) co++; else if (o === 2) cc2++; else if (o === 3) cc3++; });
  const sat = 2 * nC + 2 + nN - nX, H = sat - 2 * (cc2 + co) - 4 * cc3;
  return { f, nC, nN, nX, cc2, cc3, co, sat, H, ok: H === (c.H || 0) };
}
function fmBox(st) {
  const I = fmInfo(st), c = I.f.cnt, order = ['C', 'H', 'N', 'O', 'S', 'F', 'Cl', 'Br', 'I'].filter(e => c[e]);
  const parts = [`gesättigt: 2·${I.nC} + 2 = ${2 * I.nC + 2} H`];
  if (I.nN) parts.push(`+${I.nN} je N`); if (I.nX) parts.push(`−${I.nX} je Halogen`);
  if (I.cc2) parts.push(`−${2 * I.cc2} für ${I.cc2}× C=C`); if (I.co) parts.push(`−${2 * I.co} für ${I.co}× C=O`); if (I.cc3) parts.push(`−${4 * I.cc3} für ${I.cc3}× C≡C`);
  return `<details class="th"><summary>Summenformel und molare Masse Schritt für Schritt</summary><div>
    <p><b>H zählen ohne Zeichnen:</b> ${parts.join(', ')} → <b>${I.H} H</b>. O ändert die H-Zahl nicht. Ein Ring zählt wie eine Doppelbindung (−2 H), ein Benzolring also −8 H (Ring + 3 C=C).</p>
    <p><b>Masse:</b> ${order.map(e => `${c[e]} · ${C.MASS[e]} (${e})`).join(' + ')} = <b>${I.f.mass} g/mol</b></p>
    <p class="muted">Merke: C 12 · H 1 · N 14 · O 16 · Cl 35. Jede zusätzliche Doppelbindung: −2 g/mol. Jedes CH₂ mehr in der Kette: +14 g/mol.</p></div></details>`;
}

// ===== Aufgaben dazu =====
const RXPOOL = () => [P(2, [], { 1: ['OH'] }), P(3, [], { 1: ['OH'] }), P(3, [], { 0: ['OH'] }), P(4, [], { 1: ['OH'] }), P(3, [], { 0: ['O', 'OH'], 1: ['O'] }), P(3, [], { 0: ['O', 'OH'], 1: ['OH'] }), P(2, [], { 1: ['O', 'OH'] }), P(3, [], { 0: ['O', 'OH'] }),
  P(3, [[0, 2]]), P(4, [[1, 2]]), P(2, [[0, 2]]), P(3, [], { 1: ['O'] }), P(2, [], { 0: ['O'] }), P(3, [], { 0: ['O'] }), P(2, [], { 1: ['O', 'OCH3'] }), P(2, [], { 1: ['O', 'OC2H5'] }), P(4, [[1, 2]], { 0: ['O', 'OH'], 3: ['O', 'OH'] }), P(4, [], { 0: ['O', 'OH'], 3: ['O', 'OH'] }), P(3, [[0, 3]])];
G.rxProduct = () => {
  for (let t = 0; t < 30; t++) {
    const st = pick(RXPOOL()), L = rxList(st); if (!L.length) continue;
    const r = pick(L), X = rxRun(st, r), right = X.b.name;
    const others = L.filter(x => x !== r).map(x => rxRun(st, x).b.name).concat([X.a.name], shuffle(RXPOOL()).slice(0, 6).map(s => C.nameMolecule(s).name)).filter(x => x !== right);
    if (Math.random() < .3) return mc4(`${X.a.name} (${X.a.formula}) reagiert zu ${right} (${X.b.formula}). Um welchen Reaktionstyp handelt es sich?`, r.type, ['Addition', 'Eliminierung', 'Redox (Oxidation)', 'Redox (Reduktion)', 'Kondensation', 'Hydrolyse', 'Substitution'], `${r.why}<br>Gleichung: ${X.eq} (Masse: ${X.mass}).`);
    return mc4(`Was entsteht bei dieser Reaktion? <b>${X.a.name}</b>: ${r.label.replace(/\s*\(.*\)$/, '')}${r.plus ? ' (+ ' + r.plus + ')' : ''}${r.minus ? ' (− ' + r.minus + ')' : ''}`, right, [...new Set(others)], `${r.why}<br>Gleichung: ${X.eq}. Massen: ${X.mass} g/mol.`);
  }
  return G.bondLen();
};
G.skelMass = () => {
  let st, R; for (let t = 0; t < 20; t++) { st = randomMol(2); R = C.nameMolecule(st); if (st.n >= 3) break; }
  const I = fmInfo(st), M = R.mass;
  return mc4('Welche molare Masse hat diese Verbindung? (C 12, H 1, N 14, O 16, F 19, Cl 35, Br 80)', M + ' g/mol', [M - 2, M + 2, M - 4, M + 14, M - 14, M + 4, M + 16].filter(x => x > 0).map(x => x + ' g/mol'),
    `Summenformel ${R.formula}. H ohne Abzählen: gesättigt 2·${I.nC} + 2 = ${2 * I.nC + 2}${I.nN ? ' + ' + I.nN + ' (N)' : ''}${I.nX ? ' − ' + I.nX + ' (Halogen)' : ''}${I.cc2 + I.co ? ' − ' + 2 * (I.cc2 + I.co) + ' (' + (I.cc2 + I.co) + '× Doppelbindung inkl. C=O)' : ''}${I.cc3 ? ' − ' + 4 * I.cc3 + ' (Dreifachbindung)' : ''} = ${I.H}. Masse: ${Object.entries(I.f.cnt).map(([e, k]) => k + '·' + C.MASS[e]).join(' + ')} = ${M} g/mol. In der Skelettformel ist jede Ecke und jedes Ende ein C.`,
    { svg: drawMol(st, R, { showMain: false, skel: true }), mol: R.name + ', ' + R.formula });
};
G.hCount = () => {
  const benz = Math.random() < .6, nC = benz ? 6 + rnd(3, 7) : rnd(5, 10), cc = rnd(0, 2), co = rnd(0, 2), oEx = co + rnd(0, 2), nN = Math.random() < .25 ? 1 : 0, ring = !benz && Math.random() < .3 ? 1 : 0;
  const dbe = (benz ? 4 : 0) + ring + cc + co, H = 2 * nC + 2 + nN - 2 * dbe, M = nC * 12 + H + oEx * 16 + nN * 14;
  const desc = [benz ? 'einen Benzolring' : '', ring ? 'einen gesättigten Ring (z. B. Cyclohexan-Ring)' : '', cc ? `${cc === 1 ? 'eine' : 'zwei'} C=C-Doppelbindung${cc > 1 ? 'en' : ''}${benz ? ' außerhalb des Rings' : ''}` : '', co ? `${co === 1 ? 'eine' : 'zwei'} C=O-Gruppe${co > 1 ? 'n' : ''}` : ''].filter(Boolean);
  const ask = Math.random() < .5;
  const stem = `Ein Molekül enthält ${nC} C-Atome, ${oEx ? oEx + ' O-Atom' + (oEx === 1 ? '' : 'e') : 'kein O-Atom'}${nN ? ', 1 N-Atom' : ''} und sonst nur H. Es hat ${desc.length ? desc.join(', ').replace(/, ([^,]*)$/, ' und $1') : 'keine Doppelbindungen und keinen Ring'}. Sonst nur Einfachbindungen.`;
  const sol = `Start gesättigt: 2·${nC} + 2 = ${2 * nC + 2}${nN ? ' + 1 (N)' : ''}. Abzug je „Ungesättigtheit“ 2 H: ${benz ? 'Benzolring = 4 (Ring + 3 C=C), ' : ''}${ring ? 'Ring = 1, ' : ''}${cc ? cc + '× C=C, ' : ''}${co ? co + '× C=O, ' : ''}zusammen ${dbe} → −${2 * dbe} H = <b>${H} H</b>.${ask ? '' : ` Masse: ${nC}·12 + ${H}·1 + ${oEx}·16${nN ? ' + 14' : ''} = ${M} g/mol.`}`;
  return ask ? mc4(stem + ' Wie viele H-Atome hat es?', String(H), [H + 2, H - 2, H + 4, H - 4, 2 * nC + 2, H + 6].filter(x => x > 0).map(String), sol) : mc4(stem + ' Welche molare Masse hat es?', M + ' g/mol', [M - 2, M + 2, M - 4, M + 4, M + 10].map(x => x + ' g/mol'), sol);
};
G.bondLen = () => {
  const CAT = [['Ethin', 'Propin'], ['Ethen', 'Propen', 'But-2-en'], ['Benzol'], ['Ethan', 'Ethanol', 'Hexan', 'Propan', '3-Pentanon', 'Essigsäure', 'Aceton', 'Cyclohexan']];
  if (Math.random() < .3) return mc4('Wie sind C–C-Bindungslängen geordnet (kurz → lang)?', 'C≡C < C=C < Benzol-Bindung < C–C', ['C–C < C=C < C≡C < Benzol-Bindung', 'C=C < C≡C < C–C < Benzol-Bindung', 'Benzol-Bindung < C≡C < C=C < C–C', 'C≡C < Benzol-Bindung < C=C < C–C'], 'Je mehr Bindungen, desto kürzer: C≡C ≈ 120 pm, C=C ≈ 134 pm, Benzol ≈ 140 pm (zwischen Einfach und Doppel, Mesomerie: „1,5-fach“), C–C ≈ 154 pm.');
  const top = Math.random() < .3 ? 0 : 1, right = pick(CAT[top]), wr = shuffle(CAT.slice(top + 1).flat()).slice(0, 4);
  return mc4('Bei welcher Verbindung findet sich der geringste Abstand zwischen zwei benachbarten C-Atomen?', right, wr, `${right} hat eine ${top === 0 ? 'Dreifach' : 'Doppel'}bindung zwischen zwei C. Reihenfolge: C≡C (120 pm) < C=C (134 pm) < Benzol (140 pm, mesomer „1,5-fach“, also länger als eine echte Doppelbindung) < C–C (154 pm). C=O zählt nicht, gefragt sind zwei C-Atome. Falle: Benzol sieht nach Doppelbindungen aus, ist aber mesomer.`, { alt: 1 });
};
const KNOWN = [
  ['Was entsteht bei der Decarboxylierung von Pyruvat (alkoholische Gärung)?', 'Acetaldehyd (Ethanal) + CO₂', ['Lactat', 'Ethanol + CO₂', 'Acetyl-CoA + NADH', 'Essigsäure + CO₂'], 'CH₃–CO–COOH → CH₃–CHO + CO₂. Danach wird Acetaldehyd mit NADH zu Ethanol reduziert.'],
  ['Was entsteht, wenn Pyruvat mit NADH reduziert wird (Muskel bei Sauerstoffmangel)?', 'Lactat (Milchsäure)', ['Acetaldehyd', 'Ethanol', 'Oxalacetat', 'Acetyl-CoA'], 'Die Keto-Gruppe (C=O) am C2 wird zur OH-Gruppe: 2-Oxopropansäure → 2-Hydroxypropansäure. Masse +2 (90 statt 88 g/mol).'],
  ['Was entsteht bei der oxidativen Decarboxylierung von Pyruvat in den Mitochondrien?', 'Acetyl-CoA + CO₂ + NADH', ['Lactat + NAD⁺', 'Acetaldehyd + CO₂', 'Oxalacetat + ATP', 'Glucose + O₂'], 'Pyruvat-Dehydrogenase: CO₂ wird abgespalten, der Acetylrest wird oxidiert und an Coenzym A gebunden.'],
  ['Welches Produkt entsteht, wenn Ethanol Wasser abspaltet (Dehydratisierung)?', 'Ethen', ['Ethanal', 'Ethin', 'Essigsäure', 'Diethylether'], 'Eliminierung von H₂O: CH₃–CH₂–OH → CH₂=CH₂ + H₂O. (Bei milderen Bedingungen aus 2 Ethanol: Diethylether, das ist eine Kondensation.)'],
  ['Was entsteht bei der Oxidation von Ethanol im Körper (Alkoholdehydrogenase)?', 'Ethanal (Acetaldehyd)', ['Essigsäure', 'Ethen', 'Methanol', 'Ethan'], 'Primärer Alkohol → Aldehyd (−2 H an NAD⁺), danach weiter zu Essigsäure.'],
  ['Was entsteht bei der vollständigen Hydrierung von Ölsäure (C18, eine C=C)?', 'Stearinsäure', ['Palmitinsäure', 'Linolsäure', 'Glycerin', 'Octadecanol'], 'H₂ an die Doppelbindung: C₁₈H₃₄O₂ (282) → C₁₈H₃₆O₂ (284). Jede Doppelbindung = 2 H weniger.'],
  ['Wie viele H-Atome hat eine gesättigte Fettsäure mit 18 C (Stearinsäure)?', '36', ['34', '32', '38', '18'], 'CₙH₂ₙO₂ für gesättigte Fettsäuren (C=O der Säure schon abgezogen): C₁₈H₃₆O₂. Ölsäure (1 C=C) hat 34, Linolsäure (2 C=C) 32.'],
  ['Was entsteht im Citratzyklus, wenn Fumarat Wasser anlagert?', 'Malat', ['Succinat', 'Oxalacetat', 'Citrat', 'Pyruvat'], 'Addition von H₂O an die C=C-Doppelbindung (Fumarase) → Alkohol (Malat). Danach Oxidation zu Oxalacetat.'],
  ['Welche Reaktion macht aus Succinat Fumarat?', 'Oxidation (Abgabe von 2 H an FAD)', ['Hydrierung', 'Hydrolyse', 'Decarboxylierung', 'Veresterung'], 'Succinat-Dehydrogenase: Aus C–C wird C=C, 2 H gehen auf FAD → FADH₂.'],
  ['Glycerin und drei Fettsäuren bilden ein Fett. Was wird dabei frei?', '3 H₂O', ['3 CO₂', '1 H₂O', '3 H₂', 'Glycerin'], 'Dreifache Veresterung = Kondensation: Je Esterbindung 1 H₂O. Masse Fett = Glycerin (92) + Fettsäuren − 3·18.'],
  ['Was entsteht bei der Verseifung eines Fetts mit Natronlauge?', 'Glycerin + Natriumsalze der Fettsäuren (Seife)', ['Glycerin + Fettsäureester', 'Ethanol + Fettsäuren', 'Glucose + Seife', 'Triglycerid + Wasser'], 'Esterspaltung (Hydrolyse) im Basischen: Die Fettsäuren liegen als Salze vor.'],
  ['Welche Gruppe enthält ein Ether?', 'R–O–R′ (O zwischen zwei C)', ['R–OH', 'R–CO–R′', 'R–COO–R′', 'R–CHO'], 'Ether: O mit zwei C-Nachbarn, kein H am O → keine H-Brücken untereinander, niedrigerer Siedepunkt als gleich schwere Alkohole. Isomer zum Alkohol (C₂H₆O: Ethanol und Dimethylether).'],
  ['Welche Formel hat Brenztraubensäure (Pyruvat in Säureform)?', 'CH₃–CO–COOH (C₃H₄O₃)', ['CH₃–CH(OH)–COOH (C₃H₆O₃)', 'CH₃–CHO (C₂H₄O)', 'HOOC–CH₂–COOH (C₃H₄O₄)', 'CH₃–CO–CH₃ (C₃H₆O)'], '2-Oxopropansäure: Keto-Gruppe am C2, Säuregruppe am C1. M = 88 g/mol. Lactat (Milchsäure) hat OH statt =O, also 2 H mehr (90).']
];
G.known = () => { const [q, r, w, e] = pick(KNOWN); return mc4(q, r, w, e); };
SOURCES.organik.push({ label: 'Reaktionen am Molekül', gen: G.rxProduct }, { label: 'Molmasse aus Skelettformel', gen: G.skelMass }, { label: 'H-Zahl und Molmasse ohne Zeichnung', gen: G.hCount }, { label: 'Bindungslängen C–C', gen: G.bondLen, alt: 1 }, { label: 'Bekannte Stoffe und ihre Reaktionen', gen: G.known });
// ================= Rechentrainer (Mathe nach TMSnat-Formelsammlung) =================
const R2 = (a, b) => rnd(a, b);
const frac = (n, d) => `${n}/${d}`;
const RT = {};
// Rechentrainer: Stufe des gerade geübten Moduls + Lernrhythmus pro Aufgabenart
let RTCUR = null, RTK = null, RT_FORCE = null;
const rtL = () => (RTCUR ? modState(RTCUR).lvl : 1);
function rtT(n, unlock = []) { if (RT_FORCE != null) { RTK = 'rtm|' + (RTCUR || '') + '|' + RT_FORCE; return RT_FORCE; } const L = rtL(), idx = Array.from({ length: n + 1 }, (_, i) => i).filter(i => (unlock[i] || 1) <= L); const k = srPick(idx, i => 'rt|' + RTCUR + '|' + i); RTK = 'rt|' + RTCUR + '|' + k; srNote(RTK); return k; }
RT.kopf = () => {
  const t = rtT(6);
  if (t === 0) { const L = rtL(), a = R2(13, Math.min(99, 29 + 8 * L)), b = R2(3, 9); return { type: 'num', q: `${a} · ${b} = ?`, ans: a * b, abs: 0, wrong: [a * (b + 1), a * (b - 1), a * b + 10, a * b - 10, a * b + b], sol: `Zerlegen: ${a} · ${b} = ${Math.floor(a / 10) * 10} · ${b} + ${a % 10} · ${b} = ${Math.floor(a / 10) * 10 * b} + ${(a % 10) * b}.` }; }
  if (t === 1) { const L = rtL(), a = R2(11, Math.min(49, 15 + 3 * L)), b = R2(11, Math.min(25, 13 + L)); return { type: 'num', q: `${a} · ${b} = ?`, ans: a * b, abs: 0, wrong: [a * b + 10, a * b - 10, a * (b - 1), a * b + a, a * b - b], sol: `${a} · ${b} = ${a} · 10 + ${a} · ${b - 10} = ${a * 10} + ${a * (b - 10)} = ${a * b}.` }; }
  if (t === 2) { const L = rtL(), b = R2(3, Math.min(19, 9 + L)), q = R2(12, Math.min(199, 49 + 15 * L)); return { type: 'num', q: `${b * q} : ${b} = ?`, ans: q, abs: 0, wrong: [q + 1, q - 1, q + 10, q - 10, q * 10], sol: `Probe: ${q} · ${b} = ${b * q}.` }; }
  if (t === 3) { const L = rtL(), a = R2(120, 400 + 500 * L), b = R2(110, 300 + 400 * L), plus = Math.random() < .5; const ans = plus ? a + b : a - b; return { type: 'num', q: `${a} ${plus ? '+' : '−'} ${b} = ?`, ans, abs: 0, wrong: [ans + 10, ans - 10, ans + 100, ans - 100, ans + 1], sol: 'Erst Hunderter, dann Zehner, dann Einer.' }; }
  if (t === 4) { const a = R2(11, Math.min(35, 17 + 2 * rtL())); return { type: 'num', q: `${a}² = ?`, ans: a * a, abs: 0, wrong: [a * a + a, a * a - a, a * a + 10, (a + 1) * (a + 1), (a - 1) * (a - 1)], sol: `(${a - a % 10} + ${a % 10})² = ${(a - a % 10) ** 2} + 2 · ${a - a % 10} · ${a % 10} + ${(a % 10) ** 2}. Quadrate bis 25² lohnen sich zum Auswendiglernen.` }; }
  if (t === 5) { const f = pick([[1, 8], [3, 8], [5, 8], [7, 8], [1, 16], [1, 20], [1, 25], [1, 40], [1, 50], [3, 4], [2, 5], [3, 20], [7, 20], [1, 125]]); return { type: 'num', q: `${frac(...f)} als Dezimalzahl?`, ans: f[0] / f[1], tol: 0.001, wrong: [f[0] / f[1] * 10, f[0] / f[1] / 10, f[1] / 100, (f[0] + 1) / f[1], f[0] / (f[1] * 2)], sol: `${frac(...f)} = ${fmt(f[0] / f[1], 4)} = ${fmt(f[0] / f[1] * 100, 2)} %.` }; }
  const a = pick([0.3, 0.4, 0.6, 1.2, 2.5, 0.8]), b = pick([0.04, 0.05, 0.2, 0.003, 0.6]);
  if (Math.random() < .5) return { type: 'num', q: `${fmt(a)} · ${fmt(b)} = ?`, ans: a * b, tol: 0.001, wrong: [a * b * 10, a * b / 10, a * b * 100], sol: `Ohne Komma rechnen, dann Nachkommastellen zählen: ${fmt(a * b, 5)}.` };
  return { type: 'num', q: `${fmt(a * b, 5)} : ${fmt(b)} = ?`, ans: a, tol: 0.001, wrong: [a * 10, a / 10, a * 100], sol: `Beide Zahlen gleich oft mit 10 malnehmen, bis der Teiler ganz ist.` };
};
RT.potenz = () => {
  const t = rtT(6), PL = Math.min(12, 3 + rtL()), a = R2(-PL, PL), b = R2(-PL, PL);
  if (t === 0) return { type: 'num', q: `10${sup(a)} · 10${sup(b)} = 10<sup>?</sup>`, ans: a + b, abs: 0, wrong: [a * b, a - b, b - a, a + b + 1, a + b - 1], sol: 'Multiplizieren → Exponenten addieren: xᵐ · xⁿ = xᵐ⁺ⁿ.' };
  if (t === 1) return { type: 'num', q: `10${sup(a)} : 10${sup(b)} = 10<sup>?</sup>`, ans: a - b, abs: 0, wrong: [a + b, b - a, a * b, a - b + 1, a - b - 1], sol: 'Dividieren → Exponenten subtrahieren: xᵐ / xⁿ = xᵐ⁻ⁿ.' };
  if (t === 2) { const c = R2(2, 4), d = R2(-4, 4) || 2; return { type: 'num', q: `(10${sup(d)})${sup(c)} = 10<sup>?</sup>`, ans: c * d, abs: 0, wrong: [c + d, d ** c, c * d + 1, -c * d], sol: 'Potenz einer Potenz → Exponenten multiplizieren.' }; }
  if (t === 3) { const m1 = pick([2, 3, 4, 5, 6, 8]), m2 = pick([2, 3, 4, 5, 1.5]), e1 = R2(-8, 6), e2 = R2(-8, 6), v = m1 * m2 * 10 ** (e1 + e2); return { type: 'num', q: `(${fmt(m1)} · 10${sup(e1)}) · (${fmt(m2)} · 10${sup(e2)}) = ?`, ans: v, tol: 0.001, wrong: [v * 10, v / 10, (m1 + m2) * 10 ** (e1 + e2), v * 100], sol: `Zahlen und Zehnerpotenzen getrennt: ${fmt(m1)} · ${fmt(m2)} = ${fmt(m1 * m2)}, 10${sup(e1)} · 10${sup(e2)} = 10${sup(e1 + e2)} → ${fmt(v)}.` }; }
  if (t === 4) { const m1 = pick([6, 8, 9, 12, 4.5]), m2 = pick([2, 3, 4]), e1 = R2(-6, 6), e2 = R2(-6, 6), v = m1 / m2 * 10 ** (e1 - e2); return { type: 'num', q: `(${fmt(m1)} · 10${sup(e1)}) : (${fmt(m2)} · 10${sup(e2)}) = ?`, ans: v, tol: 0.001, wrong: [v * 10, v / 10, v * 100, m1 / m2 * 10 ** (e1 + e2)], sol: `${fmt(m1)} : ${fmt(m2)} = ${fmt(m1 / m2)}, Exponenten: ${e1} − (${e2}) = ${e1 - e2} → ${fmt(v)}.` }; }
  if (t === 5) { const n = R2(1, 10); return { type: 'num', q: `2${sup(n)} = ?`, ans: 2 ** n, abs: 0, wrong: [2 * n, 2 ** (n + 1), 2 ** (n - 1), n * n], sol: `Merken: 2¹⁰ = 1024 ≈ 10³. ${n === 10 ? '' : '2' + sup(n) + ' = ' + 2 ** n + '.'}` }; }
  const m = pick([1, 4, 9, 16, 25, 36, 49, 64, 81]), e = 2 * R2(-5, 4), v = Math.sqrt(m) * 10 ** (e / 2);
  return { type: 'num', q: `√(${m === 1 ? '' : m + ' · '}10${sup(e)}) = ?`, ans: v, tol: 0.001, wrong: [v * 10, v / 10, m / 2 * 10 ** (e / 2), Math.sqrt(m) * 10 ** e], sol: `√${m} = ${Math.sqrt(m)}, √10${sup(e)} = 10${sup(e / 2)} (Exponent halbieren).` };
};
RT.log = () => {
  const L = rtL(), t = rtT(9, [1, 1, 1, 1, 1, 2, 2, 5, 3, 3]), R = Math.min(9, 3 + L), n = R2(-R, R) || 1;
  const M = [[2, 0.3, 'lg 2'], [3, 0.48, 'lg 3'], [4, 0.6, '2 · lg 2'], [5, 0.7, '1 − lg 2'], [8, 0.9, '3 · lg 2'], [6, 0.78, 'lg 2 + lg 3'], [9, 0.95, '2 · lg 3'], [1.5, 0.18, 'lg 3 − lg 2'], [2.5, 0.4, '1 − 2 · lg 2'], [7, 0.85, 'merken: lg 7 ≈ 0,85']];
  const mm = () => pick(M.slice(0, Math.min(M.length, 3 + L)));
  const hint = (m) => (L <= 4 ? '<br><span class="muted">lg 2 ≈ 0,3 · lg 3 ≈ 0,48</span>' : '') + (m && m[0] === 7 ? '<br><span class="muted">lg 7 ≈ 0,85</span>' : '');
  if (t === 0) { const v = n < 0 ? '0,' + '0'.repeat(-n - 1) + '1' : '1' + '0'.repeat(n); return { type: 'num', q: `lg(${n > 6 || n < -6 ? '10' + sup(n) : v}) = ?`, ans: n, abs: 0, wrong: [-n, n + 1, n - 1, 10 * n, n * 2], sol: `„10 hoch wie viel?“ → 10${sup(n)}, also lg = ${n}. Bei Dezimalzahlen: Stelle der 1 nach dem Komma = minus Exponent.` }; }
  if (t === 1) { const m = mm(); return { type: 'num', q: `lg(${fmt(m[0])} · 10${sup(n)}) ≈ ?${hint(m)}`, ans: n + m[1], abs: 0.051, wrong: [n - m[1], n + 1 - m[1], n * m[1], n + 1 + m[1], -(n + m[1])], sol: `lg(a · b) = lg a + lg b → lg ${fmt(m[0])} + ${n} ≈ ${fmt(m[1])} + ${n < 0 ? '(' + n + ')' : n} = ${fmt(n + m[1])}.${m[2] === 'lg ' + m[0] ? '' : ` (lg ${fmt(m[0])} = ${m[2]}.)`}` }; }
  if (t === 2) {
    const e = R2(2, L >= 3 ? 13 : 9), m = mm();
    if (L >= 4 && Math.random() < 0.4) { const pOH = e - m[1]; return { type: 'num', q: `[OH⁻] = ${fmt(m[0])} · 10${sup(-e)} mol/l (25 °C). pH ≈ ?${hint(m)}`, ans: 14 - pOH, abs: 0.051, wrong: [pOH, 14 - e, e + m[1], 14 - e - m[1]], sol: `pOH = −lg[OH⁻] = ${e} − ${fmt(m[1])} = ${fmt(pOH)}. pH = 14 − pOH = ${fmt(14 - pOH)}.` }; }
    return { type: 'num', q: `[H⁺] = ${fmt(m[0])} · 10${sup(-e)} mol/l. pH ≈ ?${hint(m)}`, ans: e - m[1], abs: 0.051, wrong: [e + m[1], e, e - 1 + m[1], 14 - e + m[1]], sol: `pH = −lg(${fmt(m[0])} · 10${sup(-e)}) = ${e} − ${fmt(m[1])} = ${fmt(e - m[1])}. Kontrolle: mehr H⁺ als 10${sup(-e)} → etwas saurer als pH ${e}.` };
  }
  if (t === 3) {
    const v = L >= 3 ? rnd(0, 2) : 0;
    if (v === 1) { const f = pick([2, 10, 100, 4, 1000, 20]), db = Math.round(20 * lg(f)); return { type: 'num', q: `Der Schalldruck steigt um den Faktor ${fmt(f)}. Um wie viel dB steigt der Pegel?`, ans: db, abs: 0.6, unit: 'dB', wrong: [db / 2, db * 2, db + 10, f * 10], sol: `Schalldruck: Δ = 20 · lg(${fmt(f)}) ≈ ${db} dB (Intensität ~ Druck², darum 20 statt 10).` }; }
    if (v === 2) { const [x, f] = pick([[10, 10], [20, 100], [30, 1000], [3, 2], [6, 4], [13, 20], [23, 200], [40, 1e4], [9, 8]]); return { type: 'num', q: `Der Schallpegel steigt um ${x} dB. Um welchen Faktor steigt die Schallintensität?`, ans: f, tol: 0.05, wrong: [x, f * 10, f / 10, x / 10, 2 * x], sol: `Faktor = 10^(${x}/10) = 10${sup(fmt(x / 10))} ≈ ${fmt(f)}. Merke: +3 dB ≈ ×2, +10 dB = ×10.` }; }
    const f = pick([2, 10, 100, 4, 1000, 8, 20, 0.5, 0.1, 40, 200, 1e6].slice(0, 4 + L)), db = Math.round(10 * lg(f));
    return { type: 'num', q: `Die Schallintensität ${f < 1 ? 'sinkt' : 'steigt'} um den Faktor ${fmt(f)}. Um wie viel dB ändert sich der Pegel?`, ans: db, abs: 0.6, unit: 'dB', wrong: [db * 2, db / 2, -db, db + 10, f * 10].filter(x => x !== db), sol: `Δ = 10 · lg(${fmt(f)}) ≈ ${db} dB. Faktor 2 ≈ 3 dB, Faktor 10 = 10 dB.` };
  }
  if (t === 4) { const m = mm(), x = R2(-R, R); return { type: 'num', q: `10<sup>${fmt(x + m[1])}</sup> ≈ ?${hint(m)}`, ans: m[0] * 10 ** x, tol: 0.03, wrong: [m[0] * 10 ** (x + 1), m[0] * 10 ** (x - 1), (10 - m[0]) * 10 ** x, m[1] * 10 ** x], sol: `${fmt(x + m[1])} = ${x} + ${fmt(m[1])} → 10${sup(x)} · 10${sup(fmt(m[1]))} ≈ ${fmt(m[0])} · 10${sup(x)}.` }; }
  if (t === 5) {
    const a = R2(1, 3 + L), b = R2(2, 4), v = rnd(0, 4);
    const T = [[`lg(√(10${sup(a)}))`, a / 2, `Wurzel = hoch ½ → ${a}/2 = ${fmt(a / 2)}.`], [`lg((10${sup(a)})${sup(b)})`, a * b, `lg(xᵏ) = k · lg x → ${b} · ${a} = ${a * b}.`], [`lg(10${sup(a)}) + lg(10${sup(-b)})`, a - b, `Einfach die Exponenten: ${a} + (−${b}) = ${a - b}.`], [`lg(1 / 10${sup(a)})`, -a, `lg(1/x) = −lg x → −${a}.`], [`lg(${b === 2 ? '' : b + ' · '}0,${'0'.repeat(a - 1)}1) ${b === 2 ? '' : '− lg ' + b}`, -a, `lg(${b} · x) − lg ${b} = lg x → ${-a}.`]][v];
    return { type: 'num', q: `${T[0]} = ?`, ans: T[1], abs: 0.01, wrong: [-T[1], T[1] + 1, T[1] - 1, T[1] * 2, a + b], sol: T[2] };
  }
  if (t === 6) { const [b, kmax] = pick([[2, Math.min(12, 4 + L)], [3, 6], [4, 5], [5, 5]]), k = R2(L >= 5 ? -3 : 1, kmax) || 2, x = b ** k; const sub = { 2: '₂', 3: '₃', 4: '₄', 5: '₅' }[b]; return { type: 'num', q: `log${sub}(${k < 0 ? '1/' + b ** -k : x}) = ?`, ans: k, abs: 0, wrong: [-k, k + 1, k - 1, x / b, b * k], sol: `„${b} hoch wie viel ergibt ${k < 0 ? '1/' + b ** -k : x}?“ → ${b}${sup(k)} = ${k < 0 ? '1/' + b ** -k : x}, also ${k}.` }; }
  if (t === 7) { const k = R2(1, 6); return { type: 'num', q: `ln(10${sup(k)}) ≈ ?<br><span class="muted">ln 10 ≈ 2,3</span>`, ans: 2.3 * k, abs: 0.051, wrong: [k, 2.3 + k, 10 * k, 2.3 * k + 1, 0.43 * k], sol: `ln x = ln 10 · lg x ≈ 2,3 · ${k} = ${fmt(2.3 * k)}. (Halbwertszeit: ln 2 ≈ 0,7.)` }; }
  if (t === 8) {
    const p = R2(1, 4), k = R2(1, 3);
    if (p + k >= 7) return mc4(`Eine starke Säure hat pH ${p}. Sie wird mit Wasser 1 : ${fmt(10 ** k)} verdünnt. Welcher pH stellt sich ungefähr ein?`, 'knapp unter 7', [String(p + k), String(p + k + 1), String(p), String(p - k)].filter(x => x !== 'knapp unter 7'), `Rechnerisch wäre es pH ${p + k}, aber eine Säure wird durch Verdünnen nie basisch: Das Wasser selbst liefert 10⁻⁷ mol/l H⁺ → knapp unter 7.`);
    return { type: 'num', q: `Eine starke Säure hat pH ${p}. Sie wird 1 : ${fmt(10 ** k)} mit Wasser verdünnt. Neuer pH?`, ans: p + k, abs: 0, wrong: [p - k, p * 10 ** k, p + 1, p + k + 1], sol: `Faktor 10 verdünnt → pH +1. Faktor ${fmt(10 ** k)} = 10${sup(k)} → pH ${p} + ${k} = ${p + k}.` };
  }
  const k = R2(2, L >= 4 ? 10 : 6), pc = 100 / 2 ** k;
  if (k >= 9) return { type: 'num', q: `Nach wie vielen Halbwertszeiten ist von einem Stoff nur noch etwa ${k === 10 ? '1/1000 (0,1 %)' : '0,2 %'} übrig?`, ans: k, abs: 0, wrong: [k - 3, 1000, k + 2, 100, 3], sol: `2¹⁰ = 1024 ≈ 1000 → nach 10 Halbwertszeiten bleibt ≈ 1/1000. ${k === 9 ? '2⁹ = 512 → 1/512 ≈ 0,2 %.' : ''}` };
  return { type: 'num', q: `Nach wie vielen Halbwertszeiten sind von einem radioaktiven Stoff noch ${fmt(pc, 3)} % übrig?`, ans: k, abs: 0, wrong: [k + 1, k - 1, Math.round(100 / pc), 2 * k], sol: `100 % → 50 → 25 → 12,5 … Jede Halbwertszeit halbiert: ${fmt(pc, 3)} % = 1/${2 ** k} = (1/2)${sup(k)} → ${k}.` };
};
const PREF = [['T', 12, 'Tera'], ['G', 9, 'Giga'], ['M', 6, 'Mega'], ['k', 3, 'Kilo'], ['h', 2, 'Hekto'], ['da', 1, 'Deka'], ['', 0, ''], ['d', -1, 'Dezi'], ['c', -2, 'Zenti'], ['m', -3, 'Milli'], ['µ', -6, 'Mikro'], ['n', -9, 'Nano'], ['p', -12, 'Piko'], ['f', -15, 'Femto']];
const VOLU = [['l', 1], ['dl', 0.1], ['cl', 0.01], ['ml', 1e-3], ['µl', 1e-6], ['hl', 100], ['m³', 1000], ['dm³', 1], ['cm³', 1e-3], ['mm³', 1e-6]];
RT.einheit = () => {
  const t = rtT(5);
  if (t <= 1) {
    const u = pick(['m', 'g', 'l', 's', 'mol', 'J', 'W', 'Pa', 'V', 'Hz']);
    let p1 = pick(PREF), p2 = pick(PREF); while (p1 === p2 || Math.abs(p1[1] - p2[1]) > 12) p2 = pick(PREF);
    const x = pick([1, 2, 5, 0.5, 250, 3, 40, 0.02, 7.5]), ans = x * 10 ** (p1[1] - p2[1]);
    return { type: 'num', q: `${fmt(x)} ${p1[0]}${u} = ? ${p2[0]}${u}`, ans, tol: 0.001, wrong: [ans * 10, ans / 10, ans * 1000, ans / 1000, x * 10 ** (p2[1] - p1[1])], sol: `${p1[0] || '(ohne)'}${p1[2] ? ' (' + p1[2] + ')' : ''} = 10${sup(p1[1])}, ${p2[0] || '(ohne)'}${p2[2] ? ' (' + p2[2] + ')' : ''} = 10${sup(p2[1])}. Faktor 10${sup(p1[1] - p2[1])} → ${fmt(ans)} ${p2[0]}${u}.` };
  }
  if (t === 2) {
    let a = pick(VOLU), b = pick(VOLU); while (a === b || a[1] === b[1] && Math.random() < .5) b = pick(VOLU);
    const x = pick([1, 2, 5, 0.5, 250, 0.25, 30, 1.5]), ans = x * a[1] / b[1];
    return { type: 'num', q: `${fmt(x)} ${a[0]} = ? ${b[0]}`, ans, tol: 0.001, wrong: [ans * 10, ans / 10, ans * 1000, ans / 1000, ans * 100], sol: `Merke: 1 l = 1 dm³, 1 ml = 1 cm³, 1 µl = 1 mm³, 1 m³ = 1000 l. ${fmt(x)} ${a[0]} = ${fmt(x * a[1])} l = ${fmt(ans)} ${b[0]}.` };
  }
  if (t === 3) {
    const A = [['km²', 6], ['m²', 0], ['dm²', -2], ['cm²', -4], ['mm²', -6]]; let a = pick(A), b = pick(A); while (a === b) b = pick(A);
    const x = pick([1, 2, 5, 0.5, 30]), ans = x * 10 ** (a[1] - b[1]);
    return { type: 'num', q: `${fmt(x)} ${a[0]} = ? ${b[0]}`, ans, tol: 0.001, wrong: [x * 10 ** ((a[1] - b[1]) / 2), ans * 10, ans / 10, ans * 100], sol: `Bei Flächen quadriert sich der Faktor: 1 m = 100 cm → 1 m² = 100² = 10⁴ cm². Faktor hier: 10${sup(a[1] - b[1])}.` };
  }
  if (t === 4) {
    if (Math.random() < .5) { const v = pick([36, 72, 108, 54, 90, 18]); return { type: 'num', q: `${v} km/h = ? m/s`, ans: v / 3.6, tol: 0.001, unit: 'm/s', wrong: [v * 3.6, v / 36, v / 60, v * 1000 / 60], sol: `km/h : 3,6 = m/s (1000 m / 3600 s). ${v} : 3,6 = ${fmt(v / 3.6)}.` }; }
    const h = pick([1.5, 2.25, 0.75, 0.2, 3.6]); return { type: 'num', q: `${fmt(h)} h = ? min`, ans: h * 60, tol: 0.001, unit: 'min', wrong: [h * 100, h * 3600, h * 60 + 10, h * 10], sol: `1 h = 60 min = 3600 s → ${fmt(h)} · 60 = ${fmt(h * 60)} min.` };
  }
  const ml = pick([250, 500, 1500, 20, 0.5]); return { type: 'num', q: `Wie viel wiegen ${fmt(ml)} ml Wasser?`, ans: ml, unit: 'g', tol: 0.001, wrong: [ml / 1000, ml * 1000, ml * 10], sol: '1 ml (= 1 cm³) Wasser wiegt 1 g, 1 l = 1 kg, 1 m³ = 1000 kg.' };
};
RT.prozent = () => {
  const t = rtT(6);
  if (t === 0) { const p = pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75, 120, 150, 0.5, 2.5]), G = pick([40, 80, 120, 200, 360, 450, 640, 1200]); return { type: 'num', q: `${fmt(p)} % von ${G} = ?`, ans: p * G / 100, tol: 0.001, wrong: [p * G / 10, p * G / 1000, G - p * G / 100, G + p * G / 100], sol: `${fmt(p)} % = ${fmt(p / 100)} → ${fmt(p / 100)} · ${G} = ${fmt(p * G / 100)}.` }; }
  if (t === 1) { const G = pick([40, 80, 120, 200, 250, 400, 800]), p = pick([5, 10, 15, 20, 25, 40, 60, 75, 2.5]), W = G * p / 100; return { type: 'num', q: `Wie viel Prozent sind ${fmt(W)} von ${G}?`, ans: p, unit: '%', tol: 0.001, wrong: [p * 10, p / 10, 100 - p, G / W], sol: `p = W / G · 100 % = ${fmt(W)} / ${G} · 100 = ${fmt(p)} %.` }; }
  if (t === 2) { const p = pick([5, 10, 20, 25, 40, 80, 12.5]), G = pick([60, 80, 120, 200, 400, 640]), W = G * p / 100; return { type: 'num', q: `${fmt(p)} % sind ${fmt(W)}. Wie groß ist das Ganze?`, ans: G, tol: 0.001, wrong: [W * p, G / 10, G * 10, W + p], sol: `G = W / p = ${fmt(W)} / ${fmt(p / 100)} = ${G}.` }; }
  if (t === 3) { const p = pick([10, 20, 25, 50]), ans = ((1 + p / 100) * (1 - p / 100) - 1) * 100; return { type: 'num', q: `Ein Wert steigt um ${p} % und sinkt danach um ${p} %. Um wie viel Prozent hat er sich insgesamt verändert?`, ans, abs: 0.05, unit: '%', wrong: [0, -p, p, -2 * p], sol: `Faktoren multiplizieren: ${fmt(1 + p / 100)} · ${fmt(1 - p / 100)} = ${fmt((1 + p / 100) * (1 - p / 100))} → ${fmt(ans)} %. Prozente nie einfach addieren!` }; }
  if (t === 4) { const a = pick([40, 50, 80, 120, 200, 250]), p = pick([10, 20, 25, 50, 75, -20, -25, -40]), b = a * (1 + p / 100); return { type: 'num', q: `Ein Wert ändert sich von ${a} auf ${fmt(b)}. Um wie viel Prozent?`, ans: p, unit: '%', abs: 0.05, wrong: [-p, (b - a) / b * 100, (b - a), p * 2], sol: `(neu − alt) / alt · 100 = (${fmt(b)} − ${a}) / ${a} · 100 = ${fmt(p)} %. Bezugswert ist immer der alte Wert.` }; }
  if (t === 5) { const pm = pick([0.5, 0.8, 1.2, 2]), V = pick([5, 6]); return { type: 'num', q: `Ein Mensch hat ${V} l Blut und ${fmt(pm)} ‰ Alkohol im Blut. Wie viel ml Alkohol sind das (als Volumenanteil gerechnet)?`, ans: pm / 1000 * V * 1000, unit: 'ml', tol: 0.001, wrong: [pm * V * 10, pm * V / 10, pm * V * 100], sol: `1 ‰ = 1/1000 → ${fmt(pm)}/1000 · ${V * 1000} ml = ${fmt(pm * V)} ml.` }; }
  const v1 = pick([100, 200, 300]), p1 = pick([5, 10, 20]), v2 = pick([100, 200, 300, 400]), p2 = pick([30, 40, 50]), ans = (v1 * p1 + v2 * p2) / (v1 + v2);
  return { type: 'num', q: `${v1} ml einer ${p1} %igen und ${v2} ml einer ${p2} %igen Lösung werden gemischt. Wie viel Prozent hat die Mischung?`, ans, unit: '%', abs: 0.05, wrong: [(p1 + p2) / 2, p1 + p2, ans + 5, ans - 5], sol: `Gewichteter Mittelwert: (${v1} · ${p1} + ${v2} · ${p2}) / ${v1 + v2} = ${fmt(ans)} %.` };
};
RT.geo = () => {
  const t = rtT(7), pi = '<span class="muted">Rechne mit π ≈ 3.</span>';
  if (t === 0) { const r = R2(2, 10); return { type: 'num', q: `Fläche eines Kreises mit r = ${r} cm? ${pi}`, ans: 3 * r * r, unit: 'cm²', abs: 0, wrong: [6 * r, 3 * r, 3 * 4 * r * r, 9 * r * r], sol: `A = π · r² ≈ 3 · ${r * r} = ${3 * r * r} cm².` }; }
  if (t === 1) { const d = R2(2, 20); return { type: 'num', q: `Umfang eines Kreises mit d = ${d} cm? ${pi}`, ans: 3 * d, unit: 'cm', abs: 0, wrong: [6 * d, 3 * d * d / 4, 1.5 * d, 3 * d * d], sol: `U = π · d ≈ 3 · ${d} = ${3 * d} cm (= 2 · π · r).` }; }
  if (t === 2) { const a = R2(2, 12), h = R2(2, 12); return { type: 'num', q: `Fläche eines rechtwinkligen Dreiecks mit den Katheten ${a} cm und ${h} cm?`, ans: a * h / 2, unit: 'cm²', abs: 0, wrong: [a * h, a + h, (a * h) / 3, 2 * a * h], sol: `A = a · b / 2 = ${a} · ${h} / 2 = ${a * h / 2} cm².` }; }
  if (t === 3) { const a = R2(2, 20), b = R2(2, 10), c = R2(2, 10), V = a * b * c; return { type: 'num', q: `Ein Quader ist ${a} cm × ${b} cm × ${c} cm groß. Wie viele Liter passen hinein?`, ans: V / 1000, unit: 'l', tol: 0.001, wrong: [V, V / 100, V / 10, V / 1e6], sol: `V = ${a} · ${b} · ${c} = ${V} cm³ = ${V} ml = ${fmt(V / 1000)} l.` }; }
  if (t === 4) { const r = pick([1, 2, 5, 10]), h = pick([2, 5, 10, 20]), V = 3 * r * r * h; return { type: 'num', q: `Volumen eines Zylinders mit r = ${r} cm und h = ${h} cm in ml? ${pi}`, ans: V, unit: 'ml', abs: 0, wrong: [V / 3, 2 * 3 * r * h, V * 2, 3 * r * h], sol: `V = π · r² · h ≈ 3 · ${r * r} · ${h} = ${V} cm³ = ${V} ml.` }; }
  if (t === 5) { const r = pick([1, 2, 3, 5, 10]), V = 4 * r ** 3; return { type: 'num', q: `Volumen einer Kugel mit r = ${r} cm? ${pi}`, ans: V, unit: 'cm³', abs: 0, wrong: [4 * r * r, 3 * V, V / 3, 12 * r ** 3], sol: `V = 4/3 · π · r³ ≈ 4/3 · 3 · ${r ** 3} = 4 · ${r ** 3} = ${V} cm³.` }; }
  if (t === 6) { const r = pick([1, 2, 3, 5]), h = pick([3, 6, 9, 12]), V = r * r * h; const kegel = Math.random() < .5; return kegel ? { type: 'num', q: `Volumen eines Kegels mit r = ${r} cm und h = ${h} cm? ${pi}`, ans: V, unit: 'cm³', abs: 0, wrong: [3 * V, V / 3, 2 * V, 3 * r * h], sol: `V = 1/3 · π · r² · h ≈ 1/3 · 3 · ${r * r} · ${h} = ${V} cm³ (π und 1/3 kürzen sich).` } : { type: 'num', q: `Volumen einer Pyramide mit quadratischer Grundfläche (Seite ${r * 2} cm) und Höhe ${h} cm?`, ans: 4 * r * r * h / 3, unit: 'cm³', abs: 0.01, wrong: [4 * r * r * h, 2 * r * h, 4 * r * r * h / 2], sol: `V = 1/3 · a · b · h = 1/3 · ${2 * r} · ${2 * r} · ${h} = ${fmt(4 * r * r * h / 3)} cm³.` }; }
  const k = pick([2, 3, 0.5, 10]), what = pick(['Volumen', 'Oberfläche']), f = what === 'Volumen' ? k ** 3 : k ** 2;
  return { type: 'num', q: `Der Radius einer Kugel wird ${k < 1 ? 'halbiert' : 'ver-' + (k === 2 ? 'doppelt' : k === 3 ? 'dreifacht' : 'zehnfacht')}. Um welchen Faktor ändert sich ihre ${what}?`, ans: f, tol: 0.001, wrong: [k, k ** 2 === f ? k ** 3 : k ** 2, 2 * k, k ** 4], sol: `Längen × ${fmt(k)} → Flächen × ${fmt(k)}² = ${fmt(k * k)}, Volumen × ${fmt(k)}³ = ${fmt(k ** 3)}.` };
};
RT.dreieck = () => {
  const t = rtT(3);
  if (t <= 1) { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), k = pick([1, 2, 3, 10]); const askC = Math.random() < .6; return askC ? { type: 'num', q: `Rechtwinkliges Dreieck mit den Katheten ${a * k} und ${b * k}. Wie lang ist die Hypotenuse?`, ans: c * k, abs: 0, wrong: [(a + b) * k, c * k + k, Math.round(Math.sqrt(a * a + b * b) * k * 1.2), (b - a + c) * k], sol: `c² = ${a * k}² + ${b * k}² = ${(a * k) ** 2 + (b * k) ** 2} → c = ${c * k}. Merke die Tripel 3-4-5, 5-12-13, 8-15-17.` } : { type: 'num', q: `Hypotenuse ${c * k}, eine Kathete ${a * k}. Wie lang ist die andere Kathete?`, ans: b * k, abs: 0, wrong: [(c - a) * k, (c + a) * k, b * k + k], sol: `b² = ${c * k}² − ${a * k}² = ${(c * k) ** 2 - (a * k) ** 2} → b = ${b * k}.` }; }
  if (t === 2) { const it = pick([['sin 30°', '0,5'], ['cos 60°', '0,5'], ['sin 90°', '1'], ['cos 0°', '1'], ['tan 45°', '1'], ['sin 0°', '0'], ['cos 90°', '0'], ['sin 45°', '≈ 0,71 (½√2)'], ['cos 30°', '≈ 0,87 (½√3)'], ['sin 60°', '≈ 0,87 (½√3)']]); return mc4(`${it[0]} = ?`, it[1], ['0,5', '1', '0', '≈ 0,71 (½√2)', '≈ 0,87 (½√3)', '2'], 'Merke: sin 0°, 30°, 45°, 60°, 90° = ½√0, ½√1, ½√2, ½√3, ½√4. Kosinus genau rückwärts.'); }
  const w = pick([['90°', 'π/2'], ['180°', 'π'], ['360°', '2π'], ['45°', 'π/4'], ['60°', 'π/3'], ['30°', 'π/6'], ['270°', '3π/2']]);
  return mc4(`${w[0]} im Bogenmaß (Radiant)?`, w[1], ['π/2', 'π', '2π', 'π/4', 'π/3', 'π/6', '3π/2'], '180° = π rad. Umrechnen: Grad · π / 180.');
};
RT.stat = () => {
  const t = rtT(6);
  if (t === 0) { const n = Array.from({ length: 4 }, () => R2(2, 25)); const s = n.reduce((a, b) => a + b, 0); n.push(5 - s % 5 + 5 * R2(0, 3)); const S = n.reduce((a, b) => a + b, 0), sorted = [...n].sort((a, b) => a - b); return { type: 'num', q: `Mittelwert von ${n.join(', ')}?`, ans: S / 5, abs: 0, wrong: [S / 4, sorted[2] === S / 5 ? S / 5 + 2 : sorted[2], S / 5 + 1, S / 5 - 1], sol: `Summe ${S} : 5 Werte = ${S / 5}.` }; }
  if (t === 1) { const n1 = pick([10, 20, 30]), m1 = pick([60, 70, 80]), n2 = pick([10, 30, 40]), m2 = pick([40, 50, 90]), ans = (n1 * m1 + n2 * m2) / (n1 + n2); return { type: 'num', q: `${n1} Personen haben im Mittel ${m1} kg, ${n2} andere im Mittel ${m2} kg. Mittelwert aller?`, ans, unit: 'kg', abs: 0.05, wrong: [(m1 + m2) / 2, ans + 5, ans - 5, m1 + m2], sol: `Gewichtet: (${n1} · ${m1} + ${n2} · ${m2}) / ${n1 + n2} = ${fmt(ans)} kg.` }; }
  if (t === 2) { const n = Array.from({ length: pick([5, 7]) }, () => R2(1, 30)); const s = [...n].sort((a, b) => a - b); return { type: 'num', q: `Median von ${n.join(', ')}?`, ans: s[(s.length - 1) / 2], abs: 0, wrong: [n[(n.length - 1) / 2], Math.round(n.reduce((a, b) => a + b, 0) / n.length), s[(s.length - 1) / 2 + 1], s[(s.length - 1) / 2 - 1]], sol: `Sortieren: ${s.join(', ')} → mittlerer Wert ${s[(s.length - 1) / 2]}.` }; }
  if (t === 3) { const it = pick([['Mit zwei Würfeln zweimal die 6', '1/36', ['1/6', '1/12', '2/6', '1/18']], ['Bei drei Münzwürfen dreimal Kopf', '1/8', ['1/6', '1/3', '1/2', '3/8']], ['Mit zwei Würfeln die Augensumme 7', '1/6', ['1/36', '7/36', '1/12', '1/7']], ['Mit einem Würfel eine gerade Zahl', '1/2', ['1/3', '1/6', '2/3', '3/5']], ['Bei zwei Münzwürfen genau einmal Kopf', '1/2', ['1/4', '3/4', '1/3', '1/8']], ['Aus 52 Karten ein Ass', '1/13', ['1/4', '1/52', '4/13', '1/26']]]); return mc4(`Wie groß ist die Wahrscheinlichkeit? ${it[0]}.`, it[1], it[2], 'Unabhängige Ereignisse: Wahrscheinlichkeiten multiplizieren. Mehrere Wege zum Ziel: Wahrscheinlichkeiten addieren (z. B. KZ und ZK).'); }
  if (t === 4) { const n = R2(3, 6), f = [1, 1, 2, 6, 24, 120, 720][n]; return { type: 'num', q: `Auf wie viele Arten kann man ${n} verschiedene Proben in eine Reihe stellen?`, ans: f, abs: 0, wrong: [n * n, 2 ** n, f / 2, n * (n - 1)], sol: `${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' · ')} = ${f}.` }; }
  if (t === 5) { const [n, k] = pick([[4, 2], [5, 2], [6, 2], [5, 3], [6, 3], [10, 2]]); let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return { type: 'num', q: `Wie viele Möglichkeiten gibt es, ${k} aus ${n} Personen auszuwählen (Reihenfolge egal)?`, ans: c, abs: 0, wrong: [c * (k === 2 ? 2 : 6), n * k, n ** k, c + n], sol: `(${n} über ${k}) = ${Array.from({ length: k }, (_, i) => n - i).join(' · ')} / ${k}! = ${c}. Mit Reihenfolge wären es ${c * (k === 2 ? 2 : 6)}.` }; }
  const q2 = pick([[1, 10000, 0.01], [1, 2500, 0.02], [1, 400, 0.05], [1, 100, 0.1]]), q = q2[2], het = 2 * (1 - q) * q;
  return { type: 'num', q: `Eine rezessive Erbkrankheit tritt bei 1 von ${fmt(q2[1])} Menschen auf (Hardy-Weinberg). Wie viel Prozent sind heterozygote Träger?`, ans: het * 100, unit: '%', abs: 0.05, wrong: [q * 100, q * q * 100, (1 - q) * 100, het * 50], sol: `q² = 1/${fmt(q2[1])} → q = ${fmt(q)}, p = ${fmt(1 - q)}. 2pq = 2 · ${fmt(1 - q)} · ${fmt(q)} ≈ ${fmt(het * 100, 2)} % (Faustregel ≈ 2q).` };
};
RT.dreisatz = () => {
  const t = rtT(5);
  if (t === 0) { const k = pick([3, 4, 5, 6]), p = pick([1.5, 2.4, 4.5, 7.2]), m = pick([7, 9, 10, 15]); return { type: 'num', q: `${k} kg kosten ${fmt(p)} €. Was kosten ${m} kg?`, ans: p / k * m, unit: '€', tol: 0.001, wrong: [p * m, p / m * k, p + m - k, p / k], sol: `1 kg = ${fmt(p)} / ${k} = ${fmt(p / k)} € → ${m} kg = ${fmt(p / k * m)} €.` }; }
  if (t === 1) { const a = pick([4, 6, 8, 12]), d = pick([3, 6, 9, 10]), b = pick([2, 3, 4, 24].filter(x => x !== a)); return { type: 'num', q: `${a} Pumpen leeren ein Becken in ${d} Stunden. Wie lange brauchen ${b} Pumpen?`, ans: a * d / b, unit: 'h', tol: 0.001, wrong: [b * d / a, d, a * d * b, d + a - b], sol: `Antiproportional: ${a} · ${d} = ${a * d} Pumpenstunden → ${a * d} / ${b} = ${fmt(a * d / b)} h.` }; }
  if (t === 2) { const V = pick([500, 1000, 1500]), h = pick([2, 4, 5, 8]); return { type: 'num', q: `Eine Infusion mit ${V} ml soll in ${h} h einlaufen. Wie viele ml pro Minute?`, ans: V / (h * 60), unit: 'ml/min', tol: 0.01, wrong: [V / h, V / (h * 100), V / (h * 3600), V * h / 60], sol: `${V} ml / (${h} · 60 min) = ${fmt(V / (h * 60), 2)} ml/min.` }; }
  if (t === 3) { const dose = pick([2, 5, 10, 15]), kg = pick([50, 60, 70, 80]), tab = pick([50, 100, 250]); return { type: 'num', q: `Dosis ${dose} mg pro kg Körpergewicht, Patient ${kg} kg, eine Tablette enthält ${tab} mg. Wie viele Tabletten?`, ans: dose * kg / tab, tol: 0.001, wrong: [dose * kg, tab / (dose * kg), dose * kg / tab * 2, kg / tab], sol: `${dose} · ${kg} = ${dose * kg} mg → ${dose * kg} / ${tab} = ${fmt(dose * kg / tab)} Tabletten.` }; }
  if (t === 4) { const v = pick([36, 54, 72, 90, 120]), min = pick([10, 20, 30, 40, 45]); return { type: 'num', q: `Ein Auto fährt ${v} km/h. Wie viele km schafft es in ${min} Minuten?`, ans: v * min / 60, unit: 'km', tol: 0.001, wrong: [v * min, v / min, v * min / 100, v * 60 / min], sol: `s = v · t = ${v} km/h · ${min}/60 h = ${fmt(v * min / 60)} km.` }; }
  const tr = pick([15, 20]), mlmin = pick([1, 2, 3]); return { type: 'num', q: `Es laufen ${mlmin} ml pro Minute ein, ${tr} Tropfen sind 1 ml. Wie viele Tropfen pro Sekunde?`, ans: mlmin * tr / 60, unit: 'Tropfen/s', tol: 0.01, wrong: [mlmin * tr, mlmin * tr / 10, mlmin * 60 / tr, tr / mlmin], sol: `${mlmin} · ${tr} = ${mlmin * tr} Tropfen/min : 60 = ${fmt(mlmin * tr / 60, 2)} Tropfen/s.` };
};
// Arithmetisches Problemlösen (Kurs-Kapitel Prozent, Proportionalität, Wahrscheinlichkeit & Kombinatorik; eigene Aufgaben)
RT.ap = () => {
  const t = rtT(10, [1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6]);
  if (t === 0) { const p = pick([10, 15, 20, 25, 30, 40]), G = pick([80, 120, 160, 240, 300, 450]), W = G * (1 - p / 100);
    return { type: 'num', q: `Eine Jacke kostet nach ${p} % Rabatt noch ${fmt(W)} €. Wie viel hat sie vorher gekostet?`, ans: G, unit: '€', tol: 0.001, wrong: [W * (1 + p / 100), W + p, W / (p / 100), G * 1.1], sol: `Nach dem Rabatt bleiben ${100 - p} %: ${fmt(W)} € = ${fmt((100 - p) / 100)} · G → G = ${fmt(W)} / ${fmt((100 - p) / 100)} = ${G} €. Falle: ${p} % auf den neuen Preis aufschlagen (${fmt(W * (1 + p / 100))} €).` }; }
  if (t === 1) { const a = pick([120, 160, 200, 240]), B = pick([[3, 2, 'anderthalbmal so viele'], [3, 4, 'drei Viertel so viele'], [2, 3, 'zwei Drittel so viele']]), C = pick([[2, 'halb so viele'], [3, 'ein Drittel so viele'], [4, 'ein Viertel so viele']]), b = a * B[0] / B[1], c = b / C[0];
    if (!Number.isInteger(b) || !Number.isInteger(c)) return RT.ap();
    return { type: 'num', q: `Klinik A hat ${a} Betten. Klinik B hat ${B[2]} Betten wie A, Klinik C ${C[1]} wie B. Wie viele Betten haben alle drei zusammen?`, ans: a + b + c, unit: 'Betten', abs: 0, wrong: [a + b, b + c, a + b + a / C[0], a * 3], sol: `B = ${B[0]}/${B[1]} · ${a} = ${b}. C = ${b} / ${C[0]} = ${c}. Summe = ${a} + ${b} + ${c} = ${a + b + c}. Falle: C auf A statt auf B beziehen.` }; }
  if (t === 2) { const N = pick([24, 36, 48, 60, 72]), f1 = pick([[1, 3], [1, 4], [1, 6]]), f2 = pick([[1, 2], [1, 3]]), a = N * f1[0] / f1[1], b = (N - a) * f2[0] / f2[1], r = N - a - b;
    if (!Number.isInteger(a) || !Number.isInteger(b)) return RT.ap();
    return { type: 'num', q: `In einem Obstkorb liegen ${N} Früchte. ${f1[0]}/${f1[1]} davon sind Äpfel, ${f2[0]}/${f2[1]} vom Rest sind Birnen, der Rest sind Orangen. Wie viele Orangen?`, ans: r, abs: 0, wrong: [N - a - N * f2[0] / f2[1], b, N * (1 - f1[0] / f1[1] - f2[0] / f2[1]) + 1, a], sol: `Äpfel ${a}. Rest ${N - a}. Birnen = ${f2[0]}/${f2[1]} von ${N - a} = ${b}. Orangen = ${N - a - b}. Falle: „vom Rest“ überlesen und vom Ganzen rechnen.` }; }
  if (t === 3) { const L = pick([60, 90, 120, 180]), f1 = pick([[1, 3], [2, 3], [1, 4], [3, 4]]), f2 = pick([[1, 2], [1, 3], [2, 5]]), x = L * f1[0] / f1[1] * f2[0] / f2[1];
    return { type: 'num', q: `Ein ${L} cm langer Stab wird geteilt: Das erste Stück ist ${f1[0]}/${f1[1]} der Gesamtlänge. Davon wird wiederum ${f2[0]}/${f2[1]} abgesägt. Wie lang ist das abgesägte Stück?`, ans: x, unit: 'cm', tol: 0.001, wrong: [L * f2[0] / f2[1], L * f1[0] / f1[1], L * (f1[0] / f1[1] - f2[0] / f2[1]), x * 2], sol: `Anteil vom Anteil = multiplizieren: ${f1[0]}/${f1[1]} · ${f2[0]}/${f2[1]} · ${L} = ${fmt(x)} cm.` }; }
  if (t === 4) { const h = pick([2, 3, 4]), n0 = h * pick([100, 150, 250]), k = pick([3, 5, 6].filter(x => x !== h)), n1 = n0 / h * k;
    return { type: 'num', q: `Eine Bakterienkultur bildet in ${h} Stunden ${n0} neue Zellen (gleichmäßig, linear). Wie viele neue Zellen bildet sie in ${k} Stunden?`, ans: n1, abs: 0, wrong: [n0 * k, n0 / k * h, n0 + k, n0 * 2 ** (k / h)], sol: `Proportional: pro Stunde ${fmt(n0 / h)} → ${k} h · ${fmt(n0 / h)} = ${fmt(n1)}. (Bei „verdoppelt sich alle …“ wäre es exponentiell, hier steht linear.)` }; }
  if (t === 5) { const p = pick([3, 4, 6]), m = pick([40, 60, 72, 90]), q = pick([2, 5, 8, 9].filter(x => x !== p));
    return { type: 'num', q: `${p} Personen schmieren ${m} Brötchen in einer bestimmten Zeit. Bei gleichem Tempo: Wie lange brauchen ${q} Personen für dieselben ${m} Brötchen, wenn ${p} Personen dafür 30 Minuten brauchen?`, ans: 30 * p / q, unit: 'min', tol: 0.01, wrong: [30 * q / p, 30, 30 + p - q, m / q], sol: `Umgekehrt proportional: Personen · Zeit = konstant = ${p} · 30 = ${30 * p} Personenminuten → ${30 * p} / ${q} = ${fmt(30 * p / q)} min.` }; }
  if (t === 6) { const W = pick([3, 4, 6]), d = pick([4, 6, 8]), help = pick([2, 4]), hf = pick([2]), total = W * d, perDay = W + help / hf;
    return { type: 'num', q: `${W} Handwerker brauchen ${d} Tage für eine Renovierung. Es kommen ${help} Helfer dazu, die jeweils nur halb so schnell arbeiten. Wie viele Tage dauert es jetzt?`, ans: total / perDay, unit: 'Tage', abs: 0.05, wrong: [total / (W + help), d / 2, d - help, total / perDay * 2], sol: `Arbeit = ${W} · ${d} = ${total} Handwerkertage. Neue Leistung pro Tag: ${W} + ${help} · ½ = ${fmt(perDay)} → ${total} / ${fmt(perDay)} = ${fmt(total / perDay, 2)} Tage.` }; }
  if (t === 7) { const T = pick([80, 60, 100, 120]), p = pick([25, 20, 50]), r = T / (1 + p / 100);
    return { type: 'num', q: `Eine Läuferin braucht für eine Runde ${T} s. Sie wird um ${p} % schneller. Wie lange braucht sie jetzt pro Runde?`, ans: r, unit: 's', abs: 0.05, wrong: [T * (1 - p / 100), T - p, T * (1 + p / 100), T / 2], sol: `Schneller heißt: Geschwindigkeit × ${fmt(1 + p / 100)}. Zeit ist umgekehrt proportional: ${T} / ${fmt(1 + p / 100)} = ${fmt(r)} s. Falle: Zeit um ${p} % kürzen (${fmt(T * (1 - p / 100))} s).` }; }
  if (t === 8) { const n = pick([5, 6, 8, 10, 12]);
    return { type: 'num', q: `${n} Gäste stoßen an, jeder mit jedem genau einmal. Wie oft klingen die Gläser?`, ans: n * (n - 1) / 2, abs: 0, wrong: [n * (n - 1), n * n, n * (n + 1) / 2, n * 2], sol: `Jeder mit ${n - 1} anderen → ${n} · ${n - 1}, aber jedes Paar doppelt gezählt → ${n} · ${n - 1} / 2 = ${n * (n - 1) / 2}.` }; }
  if (t === 9) { const n = pick([4, 5, 6, 8]), ord = Math.random() < .5, c = ord ? n * (n - 1) : n * (n - 1) / 2;
    return { type: 'num', q: ord ? `Aus ${n} Kandidaten werden eine Vorsitzende und eine Stellvertreterin gewählt. Wie viele Möglichkeiten gibt es?` : `Aus ${n} Kandidaten werden zwei gleichberechtigte Sprecher gewählt. Wie viele Möglichkeiten gibt es?`, ans: c, abs: 0, wrong: [ord ? c / 2 : c * 2, n * n, 2 ** n, n + 1], sol: ord ? `Reihenfolge zählt (verschiedene Ämter): ${n} · ${n - 1} = ${c}.` : `Reihenfolge egal: ${n} · ${n - 1} / 2 = ${c}. Mit verschiedenen Ämtern wären es ${c * 2}.` }; }
  const k = pick([2, 3, 4, 5]), p = 1 - Array.from({ length: k }, (_, i) => (365 - i) / 365).reduce((a, b) => a * b, 1);
  return mc4(`Wie groß ist die Wahrscheinlichkeit, dass von ${k} zufällig ausgewählten Personen mindestens zwei am selben Tag Geburtstag haben (365 Tage)?`, `1 − ${Array.from({ length: k }, (_, i) => `${365 - i}/365`).join(' · ')}`, [`${k}/365`, `${Array.from({ length: k }, (_, i) => `${365 - i}/365`).join(' · ')}`, `(1/365)${sup(k)}`, `1 − (364/365)${sup(k)}`], `Gegenereignis: alle haben verschiedene Geburtstage = ${Array.from({ length: k }, (_, i) => `${365 - i}/365`).join(' · ')}. „Mindestens zwei gleich“ = 1 minus das ≈ ${fmt(p * 100, 2)} %. „Mindestens“ → fast immer über das Gegenereignis.`);
};
// Quantitative & formale Probleme: Wie ändert sich eine Größe, wenn sich eine andere ändert?
const fracX = x => { for (const d of [1, 2, 3, 4, 8, 9, 16, 27, 81]) { const n = x * d; if (Math.abs(n - Math.round(n)) < 1e-9) return d === 1 ? String(Math.round(n)) : `${Math.round(n)}/${d}`; } return fmt(x, 3); };
RT.quanti = () => {
  const t = rtT(4, [1, 1, 2, 3, 4]);
  const F = [['r = f / √s', 's', 'r', (k) => 1 / Math.sqrt(k)], ['E = ½ · m · v²', 'v', 'E', (k) => k * k], ['F = k · q₁ · q₂ / r²', 'r', 'F', (k) => 1 / (k * k)], ['V = 4/3 · π · r³', 'r', 'V', (k) => k ** 3], ['T = 2π · √(l / g)', 'l', 'T', (k) => Math.sqrt(k)], ['P = U² / R', 'U', 'P', (k) => k * k], ['c = n / V', 'V', 'c', (k) => 1 / k], ['I = I₀ / d²', 'd', 'I', (k) => 1 / (k * k)]];
  const word = k => ({ 2: 'verdoppelt', 3: 'verdreifacht', 4: 'vervierfacht', 9: 'verneunfacht', 0.5: 'halbiert', 0.25: 'geviertelt' })[k];
  if (t <= 1) { const f = pick(F), k = /√/.test(f[0]) ? pick([4, 9, 0.25]) : pick([2, 3, 0.5]), r = f[3](k);
    return mc4(`Es gilt ${f[0]}. ${f[1]} wird ${word(k)}, alles andere bleibt gleich. Um welchen Faktor ändert sich ${f[2]}?`, fracX(r), [k, 1 / r, r * 2, Math.sqrt(k), r * r, 1 / k].map(fracX),  `${f[1]} → ${fmt(k)} · ${f[1]} einsetzen: ${f[2]} ändert sich um den Faktor ${fmt(r, 3)}. Trick: Nur den Teil der Formel betrachten, in dem ${f[1]} steht.`); }
  if (t === 2) { const p = pick([10, 20, 50, 100]), r = ((1 + p / 100) ** 2 - 1) * 100;
    return { type: 'num', q: `Bei einem Kreis wird der Radius um ${p} % vergrößert. Um wie viel Prozent wächst die Fläche?`, ans: r, unit: '%', abs: 0.05, wrong: [p, 2 * p, p * p / 100, r / 2], sol: `A ∝ r²: (${fmt(1 + p / 100)})² = ${fmt((1 + p / 100) ** 2)} → +${fmt(r)} %.` }; }
  if (t === 3) { const n = pick([100, 150, 200, 300]), pct = pick([2, 5, 8, 10]), m = pick([110, 120, 130]), L = n * pct / 100, mass = L * m / 1000;
    return { type: 'num', q: `Ein Protein besteht aus ${n} Aminosäuren, ${pct} % davon sind Leucin. Ein Leucinrest wiegt ca. ${m} g/mol. Wie viele kg Leucin stecken in 1 mol des Proteins?`, ans: mass, unit: 'kg', tol: 0.001, wrong: [mass * 1000, n * m / 1000, mass * 10, L], sol: `Leucinreste pro Molekül: ${pct} % von ${n} = ${fmt(L)}. Pro mol Protein: ${fmt(L)} mol · ${m} g/mol = ${fmt(L * m)} g = ${fmt(mass)} kg.` }; }
  const a = pick([2, 3]), b = pick([2, 4]), r = a * a / b;
  return { type: 'num', q: `Es gilt X = Y² / Z. Y wird ver${a === 2 ? 'doppelt' : 'dreifacht'}, Z wird ver${b === 2 ? 'doppelt' : 'vierfacht'}. Um welchen Faktor ändert sich X?`, ans: r, tol: 0.001, wrong: [a / b, a * a * b, a * b, r * 2], sol: `Faktoren einzeln einsetzen: ${a}² / ${b} = ${fmt(r)}.` };
};
// ===== Bereich „Quanti & AP“: Aufgaben aus den Rechentrainer-Generatoren je Untertyp + eigene Quanti-Generatoren =====
// ===== Natwiss-Mathe im Kursstil (Themenkatalog Mathematik: Potenzen/Log, Prozent, Flächen/Volumen, Wahrscheinlichkeit/Statistik) =====
RT.nat = () => {
  const t = rtT(17), P = x => fmt(x) + ' %', pi = Math.PI;
  if (t === 0) { // Massen mit Präfixen vergleichen
    const PF = [['kg', 3], ['g', 0], ['mg', -3], ['µg', -6], ['ng', -9], ['pg', -12], ['fg', -15], ['Mg', 6]], base = rnd(-1, 2), opts = shuffle(PF).slice(0, 5).map(([u, e], i) => { const v = base - e + (i === 0 ? 1 : rnd(-2, 0)); return [`8 · 10${sup(v)} ${u}`, v + e]; });
    const best = opts.reduce((a, b) => b[1] > a[1] ? b : a); if (opts.filter(o => o[1] === best[1]).length > 1) return RT.nat();
    return mc4('Was ist am schwersten?', best[0], opts.filter(o => o !== best).map(o => o[0]), `Alles in Gramm umrechnen (Exponent + Präfix): ${opts.map(o => `${o[0]} = 8 · 10${sup(o[1])} g`).join('; ')}.`);
  }
  if (t === 1) { // Median = Mittelwert
    const good = pick([[-4, 2, 8], [3, 7, 11, 15], [0, 5, 10], [-6, 0, 6], [2, 4, 9, 11]]), bad = [[5, 10, 20, 40], [0, 6, 9], [1, 2, 9], [-5, 1, 7, 30], [3, 4, 14]];
    return mc4('Bei welcher Zahlenreihe ist der Median gleich dem Mittelwert?', good.join(', '), shuffle(bad).slice(0, 4).map(x => x.join(', ')), 'Median = mittlerer Wert (bei gerader Anzahl Mittel der beiden mittleren). Gleich dem Mittelwert, wenn die Werte symmetrisch um die Mitte liegen.', { alt: 1 });
  }
  if (t === 2) { // Kegel/Zylinder rückwärts
    const h = pick([10, 12, 30]), r = pick([5, 8, 10]), V = pi * r * r * h / 3;
    return mc4(`Etwa welchen Radius hat die Grundfläche eines Kegels mit der Höhe ${h} cm und dem Volumen von ${fmt(Math.round(V / 10) / 100)} Liter?`, `${r} cm`, [`${fmt(r * 1.5)} cm`, `${r * 2} cm`, `${r - 2} cm`, `${r + 5} cm`], `V = π r² h / 3 → r² = 3V / (π h) = 3 · ${fmt(Math.round(V / 10) * 10)} / (3,14 · ${h}) ≈ ${r * r} → r ≈ ${r} cm. 1 l = 1000 cm³.`);
  }
  if (t === 3) { // log-Gleichungen
    const k = rnd(0, 3);
    if (k === 0) { const Y = rnd(2, 3), e = rnd(2, 6), X = 4 * Y - e; return mc4(`X = 4Y − lg(Z). Was ist Z, wenn X = ${X} und Y = ${Y}?`, fmt(10 ** e), [fmt(10 ** (e + 1)), fmt(10 ** (e - 1)), fmt(2 * 10 ** e), fmt(10 ** (-e))], `lg Z = 4Y − X = ${4 * Y} − ${X} = ${e} → Z = 10${sup(e)}.`); }
    if (k === 1) { const a = pick([16, 32, 64]), d = rnd(1, 3), x = a / 2 ** d; return mc4(`log₂(${a}) − log₂(X) = ${d}. Was ist X?`, String(x), [String(x * 2), String(x / 2), String(d), String(a - d)].filter(v => v !== String(x)), `log₂(${a}/X) = ${d} → ${a}/X = ${2 ** d} → X = ${x}.`); }
    if (k === 2) { const [b, e] = pick([[4, 3], [2, 6], [8, 2], [3, 4], [5, 3]]), v = b ** e; return mc4(`Der Logarithmus von 1/${v} zur Basis x ist −${e}. Was ist x?`, String(b), [String(-b), String(e), String(1 / b === 0 ? 0 : '1/' + b), String(b * 2)], `x⁻${e} = 1/${v} → x${sup(e)} = ${v} → x = ${b}.`); }
    const [n, e] = pick([[0.125, -3], [0.25, -2], [0.5, -1], [0.0625, -4]]); return mc4(`X = log₂(${fmt(n)}). Was ist X?`, String(e), [String(-e), String(e - 1), String(1 / n), '0,5'], `${fmt(n)} = 1/${1 / n} = 2${sup(e)}.`);
  }
  if (t === 4) { const f = pick([-5, -2, 3, 4]), e = pick([2, 3, 4]); return mc4(`${f} · lg(${fmt(10 ** -e)}) = ?`, String(-f * e), [String(f * e), String(f - e), fmt(f * 10 ** -e), String(-f * e + 1)], `lg(10${sup(-e)}) = −${e}; ${f} · (−${e}) = ${-f * e}.`); }
  if (t === 5) { // a^b = c^x, ungefähr
    const [a, b, c] = pick([[3, 2, 8], [2, 5, 8], [10, 2, 4], [5, 2, 3]]), x = b * Math.log(a) / Math.log(c); return mc4(`${a}${sup(b)} = ${c}<sup>x</sup>. Was ist x ungefähr?`, fmt(x, 2), [fmt(x + 0.5, 2), fmt(x * 1.4, 2), fmt(b, 2), fmt(c / a, 2)], `x = ${b} · lg ${a} / lg ${c} ≈ ${b} · ${fmt(Math.log10(a), 2)} / ${fmt(Math.log10(c), 2)} ≈ ${fmt(x, 2)}. Grenzen prüfen: ${c}¹ = ${c}, ${c}² = ${c * c}.`);
  }
  if (t === 6) { // Skalierung: Volumen → Umfang, Fläche → Radius
    const k = rnd(0, 2);
    if (k === 0) { const f = pick([8, 27, 64, 125]), l = Math.round(Math.cbrt(f)); return mc4(`Das Volumen einer Kugel steigt auf das ${f}-fache. Wie verändert sich ihr Umfang?`, `Er steigt auf das ${l}-fache`, [`Er steigt auf das ${l * l}-fache`, `Er steigt auf das ${f}-fache`, `Er steigt auf das ${f / 2}-fache`, `Er steigt auf das ${l + 1}-fache`], `Volumen ~ r³: r wächst um ∛${f} = ${l}. Umfang ~ r → ×${l}.`); }
    if (k === 1) { const [a, r] = pick([[91, 70], [75, 50], [64, 40], [36, 20], [19, 10]]); return mc4(`Die Fläche eines Kreises soll um ${a} % kleiner werden. Um wie viel Prozent muss der Radius kleiner werden?`, P(r), [P(a), P(a / 2), P(100 - r), P(Math.round(a / 1.5))], `Neue Fläche ${100 - a} % = Faktor ${fmt((100 - a) / 100)} → Radius-Faktor √${fmt((100 - a) / 100)} = ${fmt((100 - r) / 100)} → ${r} % kleiner.`); }
    const r1 = pick([20, 30, 40]), r2 = r1 + pick([10, 20]), U1 = r1 / 16; return mc4(`Wird der Radius eines Kreises von ${r1 / 2} cm auf ${r1} cm vergrößert, verdoppelt sich der Umfang von ${fmt(U1 / 2)} m auf ${fmt(U1)} m. Wie ändert sich der Umfang, wenn der Radius von ${r1} cm auf ${r2} cm wächst?`, `Von ${fmt(U1)} auf ${fmt(U1 * r2 / r1)} m`, [`Von ${fmt(U1)} auf ${fmt(U1 * 2)} m`, `Von ${fmt(U1)} auf ${fmt(U1 * (r2 / r1) ** 2)} m`, `Von ${fmt(U1)} auf ${fmt(U1 + 0.5)} m`, `Von ${fmt(U1)} auf ${fmt(U1 * 3)} m`], `Umfang ~ Radius: Faktor ${r2}/${r1} = ${fmt(r2 / r1)}.`, { alt: 1 });
  }
  if (t === 7) { // Seil um die Erde / Umfang +x
    const h = pick([1, 1.5, 2, 0.5]); if (Math.random() < .5) return mc4(`Ein Seil liegt straff um den Äquator (ca. 40 000 km). Wie viel länger müsste es sein, um die Erde überall in ${fmt(h)} m Höhe zu umspannen?`, `${fmt(2 * pi * h, 2)} m`, [`${fmt(h, 2)} m`, `${fmt(pi * h, 2)} m`, `${fmt(4 * pi * h, 2)} m`, `${fmt(2 * pi * h, 2)} km`], `ΔU = 2π · Δr = 2 · 3,14 · ${fmt(h)} m ≈ ${fmt(2 * pi * h, 2)} m. Der Erdradius spielt keine Rolle!`, { alt: 1 });
    const dU = pick([1, 2, 3]); return mc4(`Der Umfang eines Kreises wird um ${dU} m verlängert. Um wie viel wird der Durchmesser ungefähr größer?`, `${Math.round(dU / pi * 100)} cm`, [`${Math.round(dU / pi * 50)} cm`, `${dU} m`, `${fmt(dU / 2)} m`, `${Math.round(dU / (2 * pi) * 100) - 5} cm`], `U = π · d → Δd = ΔU / π = ${dU} / 3,14 ≈ ${fmt(dU / pi, 2)} m.`);
  }
  if (t === 8) { // Maßstab in Prozent
    const [mdl, real, su, txt] = pick([[2.5, 50, 'cm', 'Reifenradius 2,5 cm, das echte Auto Reifendurchmesser 0,5 m'], [22.5, 0.000375, 'cm', 'Ein Frisbee (Ø 45 cm) stellt einen Erythrozyten (r = 3,75 µm) dar'], [5, 0.001, '', 'Ein Modell (5 cm) zeigt eine Zelle von 10 µm']]);
    if (mdl === 2.5) return mc4('Ein Modellauto hat Reifen mit 2,5 cm Radius, das echte Auto hat einen Reifendurchmesser von 0,5 m. Auf wie viel Prozent der Modellgröße kommt das echte Auto?', '1000 %', ['10 %', '10 000 %', '2000 %', '200 %'], 'Durchmesser Modell 5 cm, echt 50 cm → Faktor 10 → 1000 %. Falle: Radius mit Durchmesser vergleichen (2000 %).');
    if (mdl === 22.5) return mc4('Ein Frisbee (Durchmesser 45 cm) dient als Modell für einen Erythrozyten (Radius 3,75 µm). Auf wie viel Prozent wird der Erythrozyt vergrößert?', '6 000 000 %', ['60 000 %', '600 000 %', '12 000 000 %', '6000 %'], '45 cm = 450 000 µm; Ery-Durchmesser 7,5 µm → Faktor 60 000 → 6 000 000 %.');
    return mc4('Eine Zelle mit 10 µm Durchmesser wird als Modell mit 5 cm Durchmesser gebaut. Auf wie viel Prozent ist sie vergrößert?', '500 000 %', ['5000 %', '50 000 %', '5 000 000 %', '500 %'], '5 cm = 50 000 µm → Faktor 5000 → 500 000 %.');
  }
  if (t === 9) { // Volumen-Einheiten
    const k = rnd(0, 3);
    if (k === 0) { const d = pick([40, 60, 20]), h = pick([75, 50, 100]), V = pi * (d / 200) ** 2 * h / 100; return mc4(`Ein zylindrischer Behälter hat einen Durchmesser von ${d} cm und eine Höhe von ${h} cm. Welches Volumen in m³ hat er?`, fmt(V, 3), [fmt(V * 10, 3), fmt(V * 4, 3), fmt(V / 10, 3), fmt(V * 100, 2)], `r = ${d / 200} m, h = ${h / 100} m → V = 3,14 · ${fmt((d / 200) ** 2)} · ${h / 100} ≈ ${fmt(V, 3)} m³. Falle: Durchmesser statt Radius (×4).`); }
    if (k === 1) { const a = pick([3, 2, 5]), b = pick([15, 20, 12]), c = pick([400, 300, 250]), V = a * 10 * (b / 10) * (c / 100); return mc4(`Ein Quader ist ${a} m lang, ${b} cm breit und ${c} mm hoch. Welchem Volumen in dm³ entspricht das?`, fmt(V), [fmt(V * 10), fmt(V / 10), fmt(V + 30), fmt(V * 1.2)], `In dm: ${a * 10} · ${fmt(b / 10)} · ${fmt(c / 100)} = ${fmt(V)} dm³ (= Liter).`); }
    if (k === 2) { const A = pick([8000, 4000, 2000]), V = pick([0.4, 0.2, 0.8]), d = V * 1000 / A * 1e4; return mc4(`In ein Planschbecken mit ${A} cm² Fläche wird ${fmt(V)} l Öl gekippt. Wie dick ist die Ölschicht?`, `${fmt(d)} µm`, [`${fmt(d)} nm`, `${fmt(d / 10)} mm`, `${fmt(d / 40)} µm`, `${fmt(d * 10)} µm`], `${fmt(V)} l = ${V * 1000} cm³; Dicke = ${V * 1000} / ${A} = ${fmt(V * 1000 / A)} cm = ${fmt(d)} µm.`); }
    const dc = pick([10, 20]), ml = pick([6, 8, 1]), n = ml * 1e12 / dc ** 3; return mc4(`Zellen mit einem Durchmesser von ${dc} µm verformen sich würfelförmig. Wie viele passen ungefähr in ${ml} ml?`, fmt(n), [fmt(n / 1000), fmt(n * 2), fmt(n / 2), fmt(n * 1000)], `1 ml = 1 cm³ = 10¹² µm³. Ein Würfel: ${dc}³ = ${dc ** 3} µm³ → ${ml} · 10¹² / ${dc ** 3} = ${fmt(n)}.`, { alt: 1 });
  }
  if (t === 10) { // Dichte, Masse
    const k = rnd(0, 2);
    if (k === 0) { const a = pick([20, 10, 40]), m = 1.25 * (a / 100) ** 3 * 1000; return mc4(`Luft hat eine Dichte von ca. 1,25 kg/m³. Wie schwer ist die Luft in einem Würfel mit ${a} cm Kantenlänge?`, `${fmt(m)} g`, [`${fmt(m * 10)} g`, `${fmt(m / 10)} g`, `${fmt(1.25 * a)} g`, `${fmt(m * 1.6)} g`], `V = (${a / 100} m)³ = ${fmt((a / 100) ** 3)} m³ → m = 1,25 · ${fmt((a / 100) ** 3)} kg = ${fmt(m)} g.`); }
    if (k === 1) { const A = 30, h = 16, m = pick([430, 400, 480]), rho = m / (A * h) * 1000; return mc4(`Ein Zylinder mit ${A} cm² Grundfläche und ${h} cm Höhe ist mit Öl gefüllt. Das Öl wiegt ${m} g. Wie groß ist etwa die Dichte?`, `${Math.round(rho / 50) * 50} g/l`, [`${Math.round(rho / 50) * 50 + 200} g/l`, `${Math.round(rho / 50) * 50 - 150} g/l`, `${fmt(rho / 1000, 2)} g/l`, `${Math.round(rho / 50) * 50 + 350} g/l`], `V = ${A} · ${h} = ${A * h} cm³ = ${fmt(A * h / 1000)} l → ρ = ${m} / ${fmt(A * h / 1000)} ≈ ${fmt(rho, 3)} g/l. Der Radius ist nur Ablenkung.`); }
    const [m, s] = pick([[6, 0.5], [3, 0.5], [12, 0.5], [1.5, 0.5]]), f = m / s ** 3; return mc4(`Zwei Stoffe liegen als Würfel vor. Würfel A ist ${fmt(m)}-mal so schwer wie B, seine Kantenlänge ist ${s === 1 ? 'gleich' : 'halb so groß'}. Wie viel mal so groß ist die Dichte von A?`, fmt(f), [fmt(m * 2), fmt(m / s), fmt(m), fmt(f * 2)], `Dichte = m/V, V ~ Kante³: ${fmt(m)} / ${fmt(s)}³ = ${fmt(f)}.`);
  }
  if (t === 11) { // Mittelwert ergänzen
    const k = rnd(0, 2);
    if (k === 0) { const n = pick([19, 9, 24]), m = pick([40, 30, 50]), x = pick([5, 10, 0]), M = (n * m + x) / (n + 1); return mc4(`Der Mittelwert von ${n} Messwerten ist ${m} ng/ml. Ein weiterer Wert ist ${x} ng/ml. Wie groß ist der Mittelwert aller ${n + 1} Werte?`, `${fmt(M, 3)} ng/ml`, [`${fmt((m + x) / 2)} ng/ml`, `${fmt(M - 1, 3)} ng/ml`, `${fmt(m - 0.5)} ng/ml`, `${fmt(M + 2, 3)} ng/ml`], `Summe: ${n} · ${m} + ${x} = ${n * m + x}; geteilt durch ${n + 1} = ${fmt(M, 3)}. Falle: einfach (${m} + ${x}) / 2.`); }
    if (k === 1) { const n = 27, m = 41, M = (n * m + 2 * 48 + 30) / 30; return mc4('27 Probanden haben im Mittel 41 cm Femurlänge. Zwei weitere haben je 48 cm, einer 30 cm. Wie groß ist der Mittelwert aller 30?', `${fmt(M, 3)} cm`, [`${fmt((41 + 48 + 30) / 3, 3)} cm`, '41 cm', `${fmt(M + 0.6, 3)} cm`, '40 cm'], `Summe 27 · 41 + 96 + 30 = ${n * m + 126} → / 30 = ${fmt(M, 3)} cm.`, { lvl: 2 }); }
    const n = 20, m1 = pick([17.6, 17.5]), Z = 18, x = n * Z - (n - 1) * m1; return mc4(`19 von 20 Probanden haben im Mittel ${fmt(m1)} µg/l Vitamin D. Welchen Wert pro ml bräuchte die 20. Person, damit der Mittelwert genau ${Z} µg/l ist?`, `${fmt(x)} ng`, [`${fmt(x)} µg`, `${fmt(Z + (Z - m1))} ng`, `${fmt(x / 10)} ng`, `${fmt(x * 10)} ng`], `Summe nötig: 20 · ${Z} = ${n * Z}; vorhanden 19 · ${fmt(m1)} = ${fmt((n - 1) * m1)} → ${fmt(x)} µg/l = ${fmt(x)} ng/ml (Einheit beachten: µg/l = ng/ml).`, { lvl: 2 });
  }
  if (t === 12) { // Wahrscheinlichkeit
    const k = rnd(0, 3);
    if (k === 0) { const n = pick([3, 4]); return mc4(`Wie groß ist die Wahrscheinlichkeit, mit ${n} Würfen eines Würfels ${n}-mal die gleiche Augenzahl zu werfen?`, `1/${6 ** (n - 1)}`, [`1/${6 ** n}`, `1/${6 * n}`, `1/${6 ** (n - 1) * 2}`, `${n}/6`], `Der erste Wurf ist egal, jeder weitere muss passen: (1/6)${sup(n - 1)} = 1/${6 ** (n - 1)}.`); }
    if (k === 1) { const a = pick([30, 20, 40]), b = pick([70, 50, 60]), p = 100 - (100 - a) * (100 - b) / 100; return mc4(`An ${a} % der Tage ist Person A in der Bibliothek, unabhängig davon an ${b} % der Tage Person B. Wie wahrscheinlich triffst du heute mindestens eine von beiden?`, P(p), [P(a * b / 100), P(a + b > 100 ? 100 : a + b), P((a + b) / 2), P(100 - a * b / 100)], `Gegenereignis: keine da = ${fmt((100 - a) / 100)} · ${fmt((100 - b) / 100)} = ${fmt((100 - a) * (100 - b) / 10000)} → 1 − das = ${P(p)}.`, { lvl: 2 }); }
    if (k === 2) { const s = pick(['GATTACA', 'TAGCAT', 'CCGATAG']), n = s.length; return mc4(`Wie wahrscheinlich ist ab einer bestimmten Position die Basenfolge „${s}“, wenn die Folge zufällig ist (4 Basen)?`, `1/${fmt(4 ** n)}`, [`1/${fmt(4 ** n / 2)}`, `1/${fmt(4 * n)}`, `1/${fmt(2 ** n)}`, `1/${fmt(4 ** (n - 1))}`], `${n} Stellen, je 1/4: (1/4)${sup(n)} = 1/${fmt(4 ** n)}.`); }
    return mc4('Du misst 6000 Kirschen (Median 4 cm, Standardabweichung 0,8 cm) und nimmst dann 6000 weitere derselben Sorte dazu. Wie ändert sich die Standardabweichung?', 'Sie bleibt ungefähr gleich (0,8 cm)', ['Sie halbiert sich (0,4 cm)', 'Sie verdoppelt sich (1,6 cm)', 'Sie sinkt um den Faktor √2', 'Sie wird 0'], 'Die Streuung beschreibt die Verteilung selbst. Mehr Werte derselben Verteilung ändern sie nicht (nur der Standardfehler des Mittelwerts würde kleiner).', { alt: 1 });
  }
  if (t === 13) { // Mischungen: Infusion, Temperatur, Isotope
    const k = rnd(0, 2);
    if (k === 0) { const [lo, hi, ziel] = pick([[10, 40, 16], [5, 20, 8], [10, 50, 20], [5, 40, 12]]), r = (hi - ziel) / (ziel - lo); return mc4(`Aus einer ${lo} %igen und einer ${hi} %igen Glucose-Lösung soll eine ${ziel} %ige Mischinfusion entstehen. Wie viel mal so schnell muss die ${lo} %ige laufen wie die ${hi} %ige?`, `${fmt(r)}x so schnell`, [`${fmt(1 / r, 2)}x so schnell`, `${fmt(r + 1)}x so schnell`, `${fmt(hi / lo)}x so schnell`, `${fmt(r * 2)}x so schnell`], `Mischungskreuz: (${hi} − ${ziel}) : (${ziel} − ${lo}) = ${hi - ziel} : ${ziel - lo} = ${fmt(r)} : 1.`); }
    if (k === 1) { const [v1, T1, v2, T2] = pick([[2, 12, 6, 60], [1, 20, 3, 80], [4, 10, 1, 60], [3, 30, 1, 90]]), T = (v1 * T1 + v2 * T2) / (v1 + v2); return mc4(`Welche Temperatur ergibt sich, wenn du ${v1 * 1000} cm³ Wasser mit ${T1} °C und ${v2} dm³ Wasser mit ${T2} °C mischst?`, `${fmt(T)} °C`, [`${fmt((T1 + T2) / 2)} °C`, `${fmt(T + 12)} °C`, `${fmt((v1 * T2 + v2 * T1) / (v1 + v2))} °C`, `${fmt(T - 6)} °C`], `Einheiten angleichen: ${v1} l und ${v2} l. Gewichtetes Mittel: (${v1} · ${T1} + ${v2} · ${T2}) / ${v1 + v2} = ${fmt(T)} °C. Kelvin ist nicht nötig.`); }
    const [m, r] = pick([[12.4, '1 : 4'], [12.5, '1 : 3'], [13, '1 : 1'], [12.2, '1 : 9']]); return mc4(`Eine Probe aus C-12 (12 u) und C-14 (14 u) hat die mittlere Atommasse ${fmt(m)} u. Wie ist das Verhältnis C-14 : C-12?`, r, ['1 : 4', '1 : 3', '1 : 1', '1 : 9', '2 : 3', '1 : 5'].filter(x => x !== r), `Anteil C-14 = (${fmt(m)} − 12) / 2 = ${fmt((m - 12) / 2)} → C-14 : C-12 = ${fmt((m - 12) / 2)} : ${fmt(1 - (m - 12) / 2)} = ${r}.`, { alt: 1 });
  }
  if (t === 14) { // exponentiell: Verdopplung, ln
    if (Math.random() < .5) { const d = pick([2, 3, 4]), A0 = 0.25, A = pick([1000, 250, 4000]), n = Math.round(Math.log2(A / A0)); return mc4(`Eine Seerosenfläche verdoppelt sich alle ${d} Tage. Ausgesetzt werden 100 cm × 25 cm. Nach etwa wie vielen Tagen sind ${A} m² bedeckt?`, String(n * d), [String((n - 2) * d), String((n + 3) * d), String(Math.round(A / A0 / 1000) * d), String(n)], `Start 0,25 m². Faktor ${fmt(A / A0)} ≈ 2${sup(n)} (2¹⁰ ≈ 1000) → ${n} Verdopplungen · ${d} Tage = ${n * d} Tage.`); }
    const [X, a, b] = pick([[20, 4, 5], [10, 2, 5], [8, 2, 4], [12, 3, 4]]), L = { 2: 0.7, 3: 1.1, 4: 1.4, 5: 1.6 }, v = L[a] + L[b]; return mc4(`Die Zeit, bis eine Menge um den Faktor X abgenommen hat, ist t = ln(X) · τ. Nach etwa welcher Zeit hat sie um den Faktor ${X} abgenommen? (ln 2 ≈ 0,7, ln 3 ≈ 1,1, ln 4 ≈ 1,4, ln 5 ≈ 1,6)`, `${fmt(v)} τ`, [`${fmt(L[a] * L[b], 2)} τ`, `${X} τ`, `${fmt(v / 2)} τ`, `${fmt(v + 1)} τ`], `ln(${X}) = ln(${a} · ${b}) = ln ${a} + ln ${b} ≈ ${fmt(L[a])} + ${fmt(L[b])} = ${fmt(v)}.`, { alt: 1 });
  }
  if (t === 15) { // Quadrat und Umkreis
    if (Math.random() < .5) return mc4('Wie berechnet sich die Fläche des Umkreises eines Quadrats aus der Fläche des Quadrats?', 'π · Fläche Quadrat / 2', ['π · Fläche Quadrat · 2', 'π² · Fläche Quadrat · 2', 'π · Fläche Quadrat²', 'Fläche Quadrat / π'], 'Umkreisradius = halbe Diagonale = a/√2 → r² = a²/2 → A = π · a²/2.');
    return mc4('Wie ist das Verhältnis der Fläche eines Quadrats zur Fläche seines Umkreises?', '2/π', ['π/2', '0,5', '1/π', '4/π'], 'a² : (π a²/2) = 2/π ≈ 0,64.');
  }
  if (t === 16) { // Wurzel, Periode, Potenzen
    const k = rnd(0, 2);
    if (k === 0) { const [a, b, z] = pick([[4, 5, 41], [2, 3, 7], [1, 6, 5]]); return mc4(`Was ergibt ${a},${b}${b}${b}… (${b} periodisch) als Bruch?`, `${a * 9 + b}/9`, [`${a * 10 + b}/10`, `${a * 9 + b}/99`, `${a * 10 + b}/9`, `${a}/${b}`], `0,${b}${b}… = ${b}/9 → ${a} + ${b}/9 = ${a * 9 + b}/9.`); }
    if (k === 1) { const [e, d] = pick([[3, 32], [2, 32], [2, 16]]), v = 64 ** e / d; return mc4(`Was ergibt 64${sup(e)} / ${d}?`, fmt(v), [fmt(v * 2), fmt(v / 4), fmt(64 * e / d * 10), fmt(2 ** (6 * e))], `64${sup(e)} = 2${sup(6 * e)}, ${d} = 2${sup(Math.log2(d))} → 2${sup(6 * e - Math.log2(d))} = ${fmt(v)}.`); }
    const D = pick([2, 4, 5]), e = rnd(-6, -3); return mc4(`Wie groß ist D⁻¹, wenn D = ${D} · 10${sup(e)}?`, `${fmt(1 / D)} · 10${sup(-e)}`, [`${D} · 10${sup(-e)}`, `${fmt(1 / D)} · 10${sup(e)}`, `10${sup(-e)}`, `${fmt(1 / D)} · 10${sup(-e - 1)}`], `1/(${D} · 10${sup(e)}) = (1/${D}) · 10${sup(-e)}.`);
  }
  // t === 17: Fliesen, Grundstück, Kegel-Kanten, Wärmeausdehnung, Gerade
  const k = rnd(0, 3);
  if (k === 0) { const A = pick([180, 90, 45]), [a, b] = pick([[30, 15], [20, 20], [25, 20]]), n = A * 1e4 / (a * b); return mc4(`Wie viele Fliesen (${a} cm × ${b} cm) brauchst du mindestens für ${A} m²?`, fmt(n), [fmt(n / 10), fmt(n * 10), fmt(A * 100 / (a + b)), fmt(n / 100)], `1 m² = 10 000 cm²: ${A} · 10 000 / ${a * b} = ${fmt(n)}.`); }
  if (k === 1) return mc4('Wie viele Kanten hat ein Kegel?', '1', ['0', '2', '3', 'unendlich viele'], 'Nur der Kreis, wo Mantel und Grundfläche zusammenstoßen, ist eine Kante. Die Spitze ist eine Ecke, keine Kante.');
  if (k === 2) { const f = pick([1.25, 1.2]), [a, b, c] = pick([[8, 16, 22], [10, 10, 20], [5, 12, 20]]), V = a * b * c * f ** 3 / 1000; return mc4(`Ein Eisenblock 20 cm × 40 cm × 18 cm wird durch Erwärmen zu ${20 * f} × ${40 * f} × ${fmt(18 * f)} cm. Welches Volumen hätte ein Block ${a} × ${b} × ${c} cm nach gleicher Erwärmung?`, `${fmt(V, 3)} Liter`, [`${fmt(a * b * c / 1000, 3)} Liter`, `${fmt(a * b * c * f / 1000, 3)} Liter`, `${fmt(V * 1.2, 3)} Liter`, `${fmt(a * b * c * f * f / 1000, 3)} Liter`], `Jede Kante ×${fmt(f)} → Volumen ×${fmt(f)}³ ≈ ${fmt(f ** 3, 3)}: ${a * b * c} cm³ · ${fmt(f ** 3, 3)} = ${fmt(V * 1000)} cm³.`); }
  const m = pick([0.25, 0.5]), b0 = pick([2, 1, 3]), xs = [-4, 0, 4, 8, 12], odd = rnd(0, 4), pts = xs.map((x, i) => [x, m * x + b0 + (i === odd ? 1 : 0)]);
  return mc4(`Welche der Punkte liegen auf einer Geraden? ${pts.map(p => `(${fmt(p[0])} | ${fmt(p[1])})`).join(', ')}`, `Alle außer (${fmt(pts[odd][0])} | ${fmt(pts[odd][1])})`, pts.filter((_, i) => i !== odd).slice(0, 3).map(p => `Alle außer (${fmt(p[0])} | ${fmt(p[1])})`).concat(['Alle']), `Steigung zwischen Nachbarn prüfen: überall ${fmt(m)}, nur am Punkt (${fmt(pts[odd][0])} | ${fmt(pts[odd][1])}) nicht.`, { lvl: 2 });
};
const RTW = (mod, k) => () => { RT_FORCE = k; try { return RT[mod](); } finally { RT_FORCE = null; } };
const MG = {};
MG.rearrange = () => {
  const F = pick([
    ['c = n / V', 'V', 'V = n / c', ['V = c / n', 'V = n · c', 'V = c − n']], ['c = n / V', 'n', 'n = c · V', ['n = c / V', 'n = V / c', 'n = c + V']],
    ['ρ = m / V', 'm', 'm = ρ · V', ['m = ρ / V', 'm = V / ρ', 'm = ρ − V']], ['P = W / t', 't', 't = W / P', ['t = P / W', 't = W · P', 't = P − W']],
    ['E = ½ · m · v²', 'v', 'v = √(2E / m)', ['v = 2E / m', 'v = √(E / 2m)', 'v = (2E / m)²']], ['F = k · q / r²', 'r', 'r = √(k · q / F)', ['r = k · q / F', 'r = √(F / (k · q))', 'r = (k · q / F)²']],
    ['T = 2π · √(l / g)', 'l', 'l = g · (T / 2π)²', ['l = g · T / 2π', 'l = (T / 2π)² / g', 'l = √(g · T / 2π)']], ['Q = c · m · ΔT', 'ΔT', 'ΔT = Q / (c · m)', ['ΔT = Q · c · m', 'ΔT = c · m / Q', 'ΔT = Q − c · m']],
    ['pH = pKs + lg(b / s)', 'b / s', 'b / s = 10^(pH − pKs)', ['b / s = pH − pKs', 'b / s = 10^(pKs − pH)', 'b / s = lg(pH − pKs)']]]);
  return mc4(`Stelle ${F[0]} nach <b>${F[1]}</b> um.`, F[2], F[3], `1. ${F[1]} einkreisen. 2. Was mit ${F[1]} multipliziert ist, auf die andere Seite teilen; was ${F[1]} teilt, rübermultiplizieren. 3. Quadrat ↔ Wurzel, lg ↔ 10ˣ zum Schluss. Ergebnis: ${F[2]}. Kontrolle: Einheiten einsetzen.`);
};
MG.dose = () => {
  const v = pick([0, 1, 2]);
  if (v === 0) { const d = pick([5, 10, 15, 20]), kg = pick([50, 60, 70, 80]), c = pick([25, 50, 100]), ml = d * kg / c;
    return { type: 'num', q: `Ein Medikament wird mit ${d} mg pro kg Körpergewicht dosiert. Die Patientin wiegt ${kg} kg, die Lösung enthält ${c} mg/ml. Wie viel ml werden gegeben?`, ans: ml, unit: 'ml', tol: 0.001, wrong: [d * kg, ml * 10, c / (d * kg), d * kg / c / 10], sol: `1. Dosis: ${d} mg/kg · ${kg} kg = ${d * kg} mg. 2. Volumen: ${d * kg} mg ÷ ${c} mg/ml = ${fmt(ml)} ml. Einheiten: mg ÷ (mg/ml) = ml.` }; }
  if (v === 1) { const V = pick([250, 500, 1000]), h = pick([2, 4, 5, 8]), tr = 20, r = V * tr / (h * 3600);
    return { type: 'num', q: `${V} ml Infusion sollen in ${h} Stunden einlaufen. 20 Tropfen entsprechen 1 ml. Wie viele Tropfen pro Sekunde?`, ans: r, unit: 'Tropfen/s', abs: 0.02, wrong: [V * tr / (h * 60), V / (h * 3600), r * 10, V * tr / h], sol: `1. Tropfen gesamt: ${V} · 20 = ${V * 20}. 2. Sekunden: ${h} · 3600 = ${h * 3600}. 3. ${V * 20} / ${h * 3600} ≈ ${fmt(r, 2)} Tropfen/s.` }; }
  const C0 = pick([2, 4, 8]), t12 = pick([2, 3, 4, 6]), n = pick([2, 3, 4]), r = C0 / 2 ** n;
  return { type: 'num', q: `Ein Wirkstoff hat im Blut eine Halbwertszeit von ${t12} h. Direkt nach der Gabe misst man ${C0} mg/l. Wie hoch ist die Konzentration nach ${n * t12} h?`, ans: r, unit: 'mg/l', tol: 0.001, wrong: [C0 / (2 * n), C0 - n, C0 / n, r * 2], sol: `${n * t12} h = ${n} Halbwertszeiten → ${C0} · (½)${sup(n)} = ${fmt(r)} mg/l. Falle: linear abziehen.` };
};
MG.pow10 = () => {
  const a = pick([2, 3, 4, 6, 8]), e1 = pick([-6, -3, 3, 4, 5]), b = pick([2, 3, 5]), e2 = pick([-9, -6, -2, 2, 6]), op = Math.random() < .5 ? '·' : ':';
  const val = op === '·' ? a * b * 10 ** (e1 + e2) : a / b * 10 ** (e1 - e2);
  return mc4(`Rechne ohne Taschenrechner: ${a} · 10${sup(e1)} ${op} (${b} · 10${sup(e2)})`, fmt(val), [val * 10, val / 10, op === '·' ? a * b * 10 ** (e1 - e2) : a / b * 10 ** (e1 + e2), val * 100].map(x => fmt(x)), `Zahlen und Zehnerpotenzen getrennt: ${a} ${op} ${b} = ${fmt(op === '·' ? a * b : a / b)}, 10${sup(e1)} ${op} 10${sup(e2)} = 10${sup(op === '·' ? e1 + e2 : e1 - e2)} (Exponenten ${op === '·' ? 'addieren' : 'subtrahieren'}). Ergebnis ${fmt(val)}.`);
};
// ===== Quanti im Stil der offiziellen TMS-Broschüre (02.01.) =====
MG.dim = () => {
  const S = pick([
    { q: 'Eine Kraft F soll aus Geschwindigkeit v (m/s), Masse m (kg) und Radius r (m) berechnet werden. Bei welcher Formel ergibt sich für F die Einheit kg · m/s²?', r: 'F = m · v² / r', w: ['F = r · v · m', 'F = v · r / (2m)', 'F = r · v² · m', 'F = m² · v · r'], e: 'kg · (m/s)² / m = kg · m²/s² / m = kg · m/s². Alle anderen ergeben falsche Einheiten (z. B. r · v · m = kg · m²/s).' },
    { q: 'Eine Energie E soll aus Masse m (kg), Höhe h (m) und Fallbeschleunigung g (m/s²) berechnet werden. Bei welcher Formel ergibt sich J = kg · m²/s²?', r: 'E = m · g · h', w: ['E = m · g / h', 'E = m · h / g', 'E = m · g · h²', 'E = g · h / m'], e: 'kg · m/s² · m = kg · m²/s².' },
    { q: 'Ein Druck p (Einheit N/m² = kg/(m · s²)) soll aus Kraft F (N = kg · m/s²) und Fläche A (m²) berechnet werden. Welche Formel passt?', r: 'p = F / A', w: ['p = F · A', 'p = A / F', 'p = F / A²', 'p = F² / A'], e: 'kg · m/s² : m² = kg/(m · s²).' },
    { q: 'Eine Leistung P (W = kg · m²/s³) soll aus Kraft F (kg · m/s²) und Geschwindigkeit v (m/s) berechnet werden. Welche Formel passt?', r: 'P = F · v', w: ['P = F / v', 'P = v / F', 'P = F · v²', 'P = F² · v'], e: 'kg · m/s² · m/s = kg · m²/s³.' },
    { q: 'Ein Volumenstrom Q (m³/s) soll aus Druckdifferenz Δp (kg/(m · s²)), Radius r (m), Länge l (m) und Viskosität η (kg/(m · s)) berechnet werden. Welche Formel ist von den Einheiten her möglich?', r: 'Q = Δp · r⁴ / (η · l)', w: ['Q = Δp · r² / (η · l)', 'Q = η · r⁴ / (Δp · l)', 'Q = Δp · r⁴ · η / l', 'Q = Δp · l / (η · r⁴)'], e: 'Δp/η hat 1/s. r⁴/l hat m³. Zusammen m³/s (Hagen-Poiseuille ohne Zahlenfaktor).', lvl: 3 },
    { q: 'Eine Größe X hat die Einheit 1/s. Sie wird aus Volumenstrom Q (ml/min) und Volumen V (ml) gebildet. Welche Formel passt am ehesten?', r: 'X = Q / V', w: ['X = Q · V', 'X = V / Q', 'X = Q² / V', 'X = Q · V²'], e: 'ml/min : ml = 1/min, also eine Rate pro Zeit. V/Q hätte die Einheit Zeit.' },
    { q: 'Was hat die Einheit einer Zeit? (c: Konzentration in mol/l, V: Volumen in l, ṅ: Stoffmengenstrom in mol/s)', r: 'c · V / ṅ', w: ['ṅ · V / c', 'c · ṅ / V', 'c / (V · ṅ)', 'ṅ / (c · V)'], e: 'c · V = mol. mol : (mol/s) = s.', lvl: 2 }
  ]);
  return mc4(S.q, S.r, S.w, S.e + ' Tipp: Einheiten wie Variablen kürzen, addieren darf man nur gleiche Einheiten.', { lvl: S.lvl || 2 });
};
MG.halfBack = () => {
  const t12 = pick([2, 3, 4, 5, 6, 8, 12]), n = rnd(2, 5), rest = pick([5, 10, 12, 15, 20, 25]), dose = rest * 2 ** n, T = t12 * n;
  if (Math.random() < .5) return mc4(`Ein Arzneistoff hat eine Plasma-Halbwertszeit von ${t12} Stunden. ${T} Stunden nach einer einmaligen Injektion sind noch ${rest} mg im Plasma. Wie viel mg wurden injiziert?`, `${fmt(dose)} mg`, [rest * n, rest * 2 * n, dose / 2, dose * 2, rest * (n + 1) * 2].filter(x => x !== dose).map(x => `${fmt(x)} mg`), `${T} h = ${n} Halbwertszeiten. Rückwärts jedes Mal verdoppeln: ${rest} · 2^${n} = ${fmt(dose)} mg.`, { lvl: 2 });
  const p = pick([1 / 8, 1 / 16, 1 / 32]), k = Math.round(Math.log2(1 / p));
  return mc4(`Von einem Arzneistoff sind ${t12 * k} Stunden nach der Gabe noch ${fmt(100 * p)} % im Plasma. Wie groß ist die Halbwertszeit?`, `${t12} Stunden`, [t12 * 2, t12 * k / 2, Math.round(t12 * k * p * 10) / 10, t12 * (k - 1)].filter(x => x !== t12 && x > 0).map(x => `${fmt(x)} Stunden`), `${fmt(100 * p)} % = 1/${1 / p} = (1/2)^${k} → ${k} Halbwertszeiten in ${t12 * k} h → ${t12} h.`, { lvl: 2 });
};
MG.energyChain = () => {
  const S = pick([
    () => { const kj = pick([4800, 6000, 7200, 9600, 8400]), fr = pick([[1, 5], [1, 4], [1, 3], [1, 2], [2, 5]]), gE = 16, unit = pick([10, 12, 15]); const g = kj * fr[0] / fr[1] / gE, be = g / unit; if (!Number.isInteger(be * 2)) return null;
      return [`Eine „Kohlenhydrateinheit“ sei die Nahrungsmenge, die ${unit} g Kohlenhydrate enthält. 1 g Kohlenhydrate liefert ${gE} kJ. Ein Patient soll täglich ${kj} kJ aufnehmen, davon ${fr[0]}/${fr[1]} als Kohlenhydrate. Wie viele Einheiten sind das pro Tag?`, `${fmt(be)} Einheiten`, [be * unit, be * 2, be / 2, kj / gE / unit, be * fr[1]].map(x => `${fmt(x)} Einheiten`), `Energie aus KH: ${kj} · ${fr[0]}/${fr[1]} = ${fmt(kj * fr[0] / fr[1])} kJ → : ${gE} = ${fmt(g)} g → : ${unit} = ${fmt(be)}.`]; },
    () => { const kcal = pick([2000, 2400, 1800, 2500]), pf = pick([10, 15, 20, 25]), pg = kcal * pf / 100 / 4; if (!Number.isInteger(pg)) return null;
      return [`Ein Mensch nimmt täglich ${kcal} kcal auf, ${pf} % davon aus Eiweiß. 1 g Eiweiß liefert 4 kcal. Wie viel g Eiweiß sind das?`, `${fmt(pg)} g`, [pg * 4, pg * 2, kcal * pf / 100, pg / 2, pg * 9 / 4].map(x => `${fmt(x)} g`), `${kcal} · ${pf} % = ${kcal * pf / 100} kcal → : 4 = ${pg} g.`]; },
    () => { const g = pick([20, 30, 40, 50, 60]), e = 38, kj = g * e, min = pick([10, 20, 30]), w = kj * 1000 / (min * 60);
      return [`1 g Fett liefert etwa 38 kJ. Ein Läufer verbrennt ${g} g Fett in ${min} Minuten. Welcher mittleren Leistung entspricht das?`, `${fmt(Math.round(w))} W`, [w * 60, w / 1000, w * 10, w / 60, kj].map(x => `${fmt(Math.round(x))} W`), `${g} · 38 = ${kj} kJ = ${kj * 1000} J. : ${min * 60} s = ${fmt(Math.round(w))} W (1 W = 1 J/s).`]; }
  ])();
  if (!S) return MG.energyChain();
  return mc4(S[0], S[1], S[2].filter(x => x !== S[1]), S[2] ? S[3] : '', { lvl: 2 });
};
MG.doubleProp = () => {
  const S = pick([
    () => { const I1 = pick([0.2, 0.4, 0.5, 0.8]), t1 = pick([10, 15, 20, 30]), m1 = pick([0.1, 0.12, 0.2, 0.3]), k = pick([2, 3, 0.5]), I2 = pick([1, 2, 0.5, 1.5]); const m2 = m1 * k, t2 = t1 * (m2 / m1) * (I1 / I2); if (!Number.isInteger(t2 * 2)) return null;
      return [`Bei einer Elektrolyse ist die abgeschiedene Metallmenge zur Stromstärke und zur Zeit direkt proportional. Bei ${fmt(I1)} A werden in ${t1} Minuten ${fmt(m1)} g abgeschieden. Wie lange dauert es, bei ${fmt(I2)} A ${fmt(m2)} g abzuscheiden?`, t2, [t1 * k * I2 / I1, t1 * k, t1 * I1 / I2, t2 * 2, t2 / 2], `M ~ I · t: t₂ = t₁ · (M₂/M₁) · (I₁/I₂) = ${t1} · ${fmt(k)} · ${fmt(I1)}/${fmt(I2)} = ${fmt(t2)} min. Falle: I-Verhältnis umdrehen.`, 'Minuten']; },
    () => { const a1 = pick([4, 5, 6, 8]), d1 = pick([6, 8, 10, 12]), a2 = pick([2, 3, 10, 12, 16].filter(x => x !== a1)), d2 = pick([3, 4, 5, 15]), W = pick([100, 120, 150, 200]); const w2 = W * (a2 / a1) * (d2 / d1); if (!Number.isInteger(w2 * 2)) return null;
      return [`${a1} Pflegekräfte versorgen in ${d1} Tagen ${W} Patienten. Wie viele Patienten versorgen ${a2} Pflegekräfte bei gleicher Arbeitsweise in ${d2} Tagen?`, w2, [W * (a2 / a1) * (d1 / d2), W * (a1 / a2) * (d2 / d1), W * a2 / a1, W * d2 / d1, w2 * 2], `Patienten ~ Kräfte · Tage: ${W} · ${a2}/${a1} · ${d2}/${d1} = ${fmt(w2)}.`, 'Patienten']; }
  ])();
  if (!S) return MG.doubleProp();
  const W = [...new Set(S[2].filter(x => x > 0 && Math.abs(x - S[1]) > 1e-9).map(x => `${fmt(x)} ${S[4]}`))];
  if (W.length < 3) return MG.doubleProp();
  return mc4(S[0], `${fmt(S[1])} ${S[4]}`, W, S[3], { lvl: 2 });
};
MG.overlap = () => {
  const a = rnd(55, 95), b = rnd(50, 95), mode = rnd(0, 3);
  const none = 100 - Math.max(a, b), both = Math.max(0, a + b - 100);
  if (mode === 0) return mc4(`Methode X erkennt ${a} % der Erkrankungen, Methode Y ${b} %. Wie viel Prozent der Erkrankungen werden höchstens von keiner der beiden erkannt?`, `höchstens ${none} %`, [`höchstens ${100 - a - b < 0 ? 0 : 100 - a - b} %`, `höchstens ${100 - Math.min(a, b)} %`, `höchstens ${Math.round((100 - a) * (100 - b) / 100)} %`, `höchstens ${200 - a - b} %`, '0 %'].filter(x => x !== `höchstens ${none} %`), `Ungünstigster Fall: Y erkennt nur Fälle, die X auch erkennt. Dann bleiben 100 − ${Math.max(a, b)} = ${none} % unerkannt. Falle: Multiplizieren setzt Unabhängigkeit voraus, die nicht gegeben ist.`, { lvl: 2 });
  if (mode === 1) { if (a + b <= 100) return MG.overlap(); return mc4(`Von einer Gruppe sind ${a} % geimpft und ${b} % waren schon einmal infiziert. Wie viel Prozent sind mindestens beides?`, `mindestens ${both} %`, [`mindestens ${Math.round(a * b / 100)} %`, `mindestens ${Math.min(a, b)} %`, `mindestens ${100 - both} %`, `mindestens ${Math.abs(a - b)} %`, '0 %'].filter(x => x !== `mindestens ${both} %`), `Die Gruppen überlappen am wenigsten, wenn sie möglichst getrennt liegen: ${a} + ${b} − 100 = ${both} %.`, { lvl: 2 }); }
  if (mode === 2) return mc4(`Methode X erkennt ${a} % der Erkrankungen, Methode Y ${b} %. Wie viel Prozent werden höchstens von beiden Methoden erkannt?`, `höchstens ${Math.min(a, b)} %`, [`höchstens ${Math.max(a, b)} %`, `höchstens ${both} %`, `höchstens ${Math.round(a * b / 100)} %`, `höchstens ${Math.min(100, a + b)} %`].filter(x => x !== `höchstens ${Math.min(a, b)} %`), `Maximal überlappen sie, wenn die kleinere Menge ganz in der größeren liegt: ${Math.min(a, b)} %.`, { lvl: 2 });
  return mc4(`Methode X erkennt ${a} % der Erkrankungen, Methode Y ${b} %. Die beiden Methoden arbeiten völlig unabhängig voneinander. Wie viel Prozent erkennt keine der beiden?`, `${fmt(Math.round((100 - a) * (100 - b)) / 100)} %`, [`${none} %`, `${Math.max(0, 100 - a - b)} %`, `${200 - a - b} %`, `${fmt(Math.round(a * b) / 100)} %`].filter(x => x !== `${fmt(Math.round((100 - a) * (100 - b)) / 100)} %`), `Nur bei Unabhängigkeit darf man multiplizieren: ${(100 - a) / 100} · ${(100 - b) / 100} = ${fmt((100 - a) * (100 - b) / 10000, 4)}.`, { lvl: 2 });
};
MG.table = () => {
  const R = [
    ['x ~ t', t => t, 'x/t konstant'], ['x ~ t²', t => t * t, 'x/t² konstant'], ['x² ~ t', t => Math.sqrt(t), 'x²/t konstant'],
    ['x ~ 1/t', t => 1 / t, 'x · t konstant'], ['x² ~ 1/t', t => 1 / Math.sqrt(t), 'x² · t konstant'], ['x³ ~ t', t => Math.cbrt(t), 'x³/t konstant']
  ];
  const i = rnd(0, 4), [name] = R[i];
  let rows;
  if (i === 2) { const k = pick([0.5, 2, 1]); rows = [1, 2, 3, 4, 5, 6].map(x => [x * x * k, x]); }
  else if (i === 0) { const k = pick([2, 3, 5]); rows = [1, 2, 3, 4, 5, 6].map(t => [t, t * k]); }
  else if (i === 1) { const k = pick([1, 2, 3]); rows = [1, 2, 3, 4, 5].map(t => [t, t * t * k]); }
  else if (i === 3) { const c = pick([60, 120, 360]); rows = [1, 2, 3, 4, 5, 6].map(t => [t, c / t]); }
  else { const c = pick([12, 6]); rows = [1, 4, 9, 16, 36].map(t => [t, c / Math.sqrt(t)]); }
  const tbl = `<table class="tbl"><tr><th>t</th>${rows.map(r => `<td>${fmt(r[0])}</td>`).join('')}</tr><tr><th>x</th>${rows.map(r => `<td>${fmt(r[1])}</td>`).join('')}</tr></table>`;
  return mc4(`Welche Beziehung zwischen x und t gilt für diese Messwerte?${tbl}`, name, R.filter((_, j) => j !== i).map(r => r[0]), `Prüfe mit zwei einfachen Wertepaaren, welcher Quotient bzw. welches Produkt gleich bleibt: ${R[i][2]}. Nimm zum Ausschließen am besten Werte, bei denen t sich vervierfacht.`, { lvl: 2 });
};
MG.solveFor = () => {
  const S = pick([
    ['Die Dichte ist ρ = m/V. Für eine Kugel gilt V = (4/3) · π · (d/2)³. Wie berechnet man den Durchmesser d aus ρ und m?', 'd = ∛(6m / (π · ρ))', ['d = 2 · ∛(3 / (4π · ρ · m))', 'd = ∛(3m / (4π · ρ))', 'd = 2 · ∛(4m / (3π · ρ))', 'd = ∛(3m · ρ / (4π))'], 'V = m/ρ = (π/6) · d³ → d³ = 6m/(π · ρ). Achtung: (d/2)³ = d³/8, und 4/3 · 1/8 = 1/6.'],
    ['Für einen Zylinder gilt V = π · r² · h und ρ = m/V. Wie berechnet man den Radius r aus m, ρ und h?', 'r = √(m / (π · ρ · h))', ['r = √(m · ρ / (π · h))', 'r = m / (π · ρ · h)', 'r = √(π · ρ · h / m)', 'r = ∛(m / (π · ρ))'], 'V = m/ρ = π · r² · h → r² = m/(π · ρ · h).'],
    ['Für die kinetische Energie gilt E = ½ · m · v². Wie berechnet man v?', 'v = √(2E / m)', ['v = √(E / (2m))', 'v = 2E / m', 'v = √(E · m / 2)', 'v = (2E / m)²'], 'v² = 2E/m.'],
    ['Nach dem Fallgesetz gilt s = ½ · g · t². Wie lange dauert ein Fall über die Strecke s?', 't = √(2s / g)', ['t = √(s / (2g))', 't = 2s / g', 't = √(g / (2s))', 't = (2s / g)²'], 't² = 2s/g.'],
    ['Für die Pendelschwingung gilt T = 2π · √(l/g). Wie berechnet man l?', 'l = g · T² / (4π²)', ['l = g · T / (2π)', 'l = 4π² · g / T²', 'l = T² / (4π² · g)', 'l = √(g · T) / (2π)'], 'T/(2π) = √(l/g) → quadrieren: T²/(4π²) = l/g.'],
    ['Die Gesamtbrennweite zweier dünner Linsen im Abstand d ist 1/f = 1/f₁ + 1/f₂ − d/(f₁ · f₂). Welche Aussage stimmt für zwei gleiche Sammellinsen (f₁ = f₂ = f₀ > 0)?', 'Für d = 2 · f₀ wird 1/f = 0 (das System bricht nicht mehr)', ['Für d = 0 ist f = 2 · f₀', 'Für jedes d ist das System sammelnd', 'Je größer d, desto größer 1/f', 'Für d = f₀ ist f = 0'], '1/f = 2/f₀ − d/f₀² = (2f₀ − d)/f₀². Für d = 0: f = f₀/2. Für d = 2f₀: 0. Für d > 2f₀: negativ (zerstreuend).', 3]
  ]);
  return mc4(S[0], S[1], S[2], S[3], { lvl: S[4] || 2 });
};
const MSOURCES = {
  'm-strategie': [{ label: 'Kopfrechnen', gen: () => RT.kopf() }, { label: 'Zehnerpotenzen', gen: MG.pow10 }],
  'm-formel': [{ label: 'Stil TMS-Broschüre: Einheiten prüfen', gen: MG.dim, alt: 1 }, { label: 'Stil TMS-Broschüre: Formel auflösen & deuten', gen: MG.solveFor, alt: 1 }, { label: 'Stil TMS-Broschüre: Gesetz aus Wertetabelle', gen: MG.table, alt: 1 }, { label: 'Faktor-Methode: Wie ändert sich …?', gen: RTW('quanti', 0) }, { label: 'Zwei Größen ändern sich', gen: RTW('quanti', 4) }, { label: 'Prozentänderung in Formeln', gen: RTW('quanti', 2) }, { label: 'Formeln umstellen', gen: MG.rearrange }, { label: 'Volumen & Fläche skalieren', gen: RTW('geo', 7) }],
  'm-quantitext': [{ label: 'Stil TMS-Broschüre: Halbwertszeit rückwärts', gen: MG.halfBack }, { label: 'Stil TMS-Broschüre: Energie- und Nährstoffketten', gen: MG.energyChain }, { label: 'Stil TMS-Broschüre: höchstens / mindestens', gen: MG.overlap, alt: 1 }, { label: 'Protein & Leucin', gen: RTW('quanti', 3) }, { label: 'Dosierung, Infusion, Halbwertszeit', gen: MG.dose }, { label: 'Zehnerpotenzen', gen: MG.pow10 }, { label: 'Einheiten', gen: () => RT.einheit() }, { label: 'Dreisatz Medizin', gen: () => pick([RTW('dreisatz', 2), RTW('dreisatz', 3), RTW('dreisatz', 5)])() }],
  'm-prozent': [{ label: 'Grundwert rückwärts (Rabatt)', gen: RTW('ap', 0) }, { label: 'Prozentwert, -satz, Grundwert', gen: () => pick([RTW('prozent', 0), RTW('prozent', 1), RTW('prozent', 2)])() }, { label: 'Mehrere Änderungen', gen: () => pick([RTW('prozent', 3), RTW('prozent', 4)])() }, { label: 'Anteil vom Rest', gen: RTW('ap', 2) }, { label: 'Anteil vom Anteil', gen: RTW('ap', 3) }, { label: 'Ketten (Klinikbetten)', gen: RTW('ap', 1) }, { label: 'Mischungen', gen: RTW('prozent', 6) }],
  'm-prop': [{ label: 'Stil TMS-Broschüre: doppelt proportional', gen: MG.doubleProp }, { label: 'Direkt proportional', gen: () => pick([RTW('ap', 4), RTW('dreisatz', 0), RTW('dreisatz', 4)])() }, { label: 'Umgekehrt proportional', gen: () => pick([RTW('ap', 5), RTW('dreisatz', 1)])() }, { label: 'Arbeiter & Helfer', gen: RTW('ap', 6) }, { label: 'Falle: schneller ≠ weniger Zeit', gen: RTW('ap', 7) }, { label: 'Gewichteter Mittelwert', gen: RTW('stat', 1) }],
  'm-komb': [{ label: 'Wahrscheinlichkeiten', gen: RTW('stat', 3) }, { label: 'Geburtstagsproblem', gen: RTW('ap', 10) }, { label: 'Anstoßen (jeder mit jedem)', gen: RTW('ap', 8) }, { label: 'Mit oder ohne Reihenfolge', gen: () => pick([RTW('ap', 9), RTW('stat', 5)])() }, { label: 'Anordnungen (n!)', gen: RTW('stat', 4) }]
};
// Quanti auf Testniveau: mehrere Schritte, Zehnerpotenzen, Einheiten, Formeln mit Potenzen
const mml = c => fmt(c * 1000) + " mmol/l";
const de = (x, d = 1) => { const f = 10 ** d; return String(Math.round(x * f) / f).replace(".", ","); };
MG.poiseuille = () => {
  const p = pick([10, 20, 50]), f = (1 - p / 100) ** 4, r = Math.round(f * 1000) / 10;
  if (Math.random() < .5) return mc4(`Der Volumenstrom durch ein Gefäß ist proportional zur vierten Potenz des Radius (bei gleichem Druck und gleicher Länge). Der Radius einer Arterie verringert sich durch Ablagerungen um ${p} %. Auf etwa wie viel Prozent des Ausgangswerts sinkt der Volumenstrom?`, `${de(r)} %`, [`${100 - p} %`, `${de(Math.round((1 - p / 100) ** 2 * 1000) / 10)} %`, `${100 - 4 * p} %`, `${de(Math.round((1 - p / 100) ** 3 * 1000) / 10)} %`], `Faktor ${fmt(1 - p / 100)} hoch 4: ${fmt(1 - p / 100)}² = ${fmt((1 - p / 100) ** 2)}, nochmal quadriert ≈ ${fmt(f)} → ${de(r)} %. Falle: ${p} % × 4 abziehen.`);
  const k = pick([2, 3]), need = k ** 4;
  return mc4(`Der Volumenstrom durch ein Rohr ist proportional zu r⁴ und umgekehrt proportional zur Länge l. Der Radius wird ver${k === 2 ? 'doppelt' : 'dreifacht'}. Um welchen Faktor muss man die Länge ändern, damit der Volumenstrom gleich bleibt?`, `× ${need}`, [`× ${k}`, `× ${k * k}`, `× ${k ** 3}`, `× 1/${need}`], `Strom ∝ r⁴ / l. r × ${k} → Strom × ${need}. Ausgleich: l × ${need}.`);
};
MG.fick = () => {
  const a = pick([2, 3]), d = pick([2, 4]), c = pick([0.5, 2]), f = a * c / d;
  return mc4(`Nach dem Fick'schen Gesetz gilt für die Diffusion durch eine Membran: J = D · A · Δc / d (A Fläche, Δc Konzentrationsdifferenz, d Dicke). Bei einer Lungenerkrankung wird die Membran ${d}-mal so dick, die Austauschfläche sinkt auf 1/${a} und die Konzentrationsdifferenz ${c > 1 ? 'verdoppelt' : 'halbiert'} sich. Um welchen Faktor ändert sich J?`, fmt(c / (a * d)), [fmt(a * c / d), fmt(c * d / a), fmt(1 / (a * d)), fmt(a * d * c)], `Jeden Faktor einzeln: A × 1/${a}, Δc × ${fmt(c)}, d × ${d} steht im Nenner → × 1/${d}. Zusammen: ${fmt(c)} / (${a} · ${d}) = ${fmt(c / (a * d))}.`);
};
MG.clearance = () => {
  const U = pick([5, 10, 15, 20]), V = pick([1, 1.5, 2]), P = pick([0.1, 0.2, 0.25]), C = U * V / P;
  return { type: 'num', q: `Die Clearance gibt an, wie viel Plasma pro Minute von einem Stoff befreit wird: C = U · V / P (U Konzentration im Urin, V Urinmenge pro Minute, P Konzentration im Plasma). Im Urin findet man ${fmt(U)} mg/ml, es werden ${fmt(V)} ml/min Urin gebildet, im Plasma misst man ${fmt(P)} mg/ml. Wie groß ist die Clearance?`, ans: C, unit: 'ml/min', tol: 0.001, wrong: [U * V * P, U / (V * P), C / 10, C * 10], sol: `${fmt(U)} · ${fmt(V)} / ${fmt(P)} = ${fmt(U * V)} / ${fmt(P)} = ${fmt(C)} ml/min. Durch 0,2 teilen = mal 5, durch 0,25 = mal 4.` };
};
MG.cells = () => {
  const e = pick([4, 5]), Vl = pick([4, 5, 6]), tot = e * Vl;
  return mc4(`Ein Mikroliter Blut enthält etwa ${e} · 10⁶ rote Blutkörperchen. Ein Mensch hat ${Vl} Liter Blut. Wie viele rote Blutkörperchen sind das insgesamt?`, `${fmt(tot / 10)} · 10¹³`, [`${fmt(tot / 10)} · 10¹⁰`, `${fmt(tot / 10)} · 10¹²`, `${fmt(tot / 10)} · 10¹⁶`, `${tot} · 10⁹`], `1 l = 10⁶ µl. ${e} · 10⁶ · ${Vl} · 10⁶ = ${tot} · 10¹² = ${fmt(tot / 10)} · 10¹³. Falle: 1 l = 10³ µl (das wäre ml).`);
};
MG.growth = () => {
  const t = pick([20, 30]), h = pick([2, 3]), n0 = pick([1, 2, 5]), k = h * 60 / t, N = n0 * 2 ** k;
  return mc4(`Eine Bakterienkultur verdoppelt sich alle ${t} Minuten. Zu Beginn enthält sie ${n0} · 10³ Zellen. Wie viele Zellen sind es nach ${h} Stunden?`, `${fmt(N)} · 10³`, [`${fmt(n0 * k * 2)} · 10³`, `${fmt(n0 * 2 ** (k - 1))} · 10³`, `${fmt(n0 * 2 ** (k + 1))} · 10³`, `${fmt(n0 * k)} · 10³`], `${h} h = ${h * 60} min = ${k} Verdopplungen. ${n0} · 2${sup(k)} = ${fmt(N)} → ${fmt(N)} · 10³. Falle: linear verdoppeln (${n0} · ${k} · 2).`);
};
MG.formel3 = () => {
  const a = pick([2, 3]), b = pick([4, 9]), c = pick([2, 4]), f = a * a * Math.sqrt(b) / c;
  return mc4(`Für eine Größe Q gilt: Q = k · x² · √y / z. Nun wird x ver${a === 2 ? 'doppelt' : 'dreifacht'}, y ver${b === 4 ? 'vierfacht' : 'neunfacht'} und z ver${c === 2 ? 'doppelt' : 'vierfacht'}. Um welchen Faktor ändert sich Q?`, fmt(f), [fmt(a * Math.sqrt(b) / c), fmt(a * a * b / c), fmt(a * a * Math.sqrt(b) * c), fmt(2 * f)], `Faktoren einzeln: x² → ${a}² = ${a * a}, √y → √${b} = ${Math.sqrt(b)}, z im Nenner → ÷ ${c}. ${a * a} · ${Math.sqrt(b)} / ${c} = ${fmt(f)}.`);
};
MG.verd = () => {
  const n = pick([2, 3]), last = pick([2, 4, 5]), c0 = pick([1, 2, 5]), cE = c0 / (10 ** n * last);
  return mc4(`Eine Stammlösung mit ${c0} mol/l wird ${n}-mal hintereinander 1 : 10 verdünnt und danach noch einmal 1 : ${last}. Welche Konzentration hat die Endlösung?`, mml(cE), [mml(c0 / (10 * n * last)), mml(cE * 10), mml(cE / 10), mml(cE * last)], `Verdünnungsfaktoren multiplizieren: 10${sup(n)} · ${last} = ${10 ** n * last}. ${c0} mol/l / ${10 ** n * last} = ${mml(cE)}.`);
};
MSOURCES['m-formel'].push({ label: 'Testniveau: drei Größen ändern sich', gen: MG.formel3, lvl: 2 }, { label: 'Testniveau: r⁴ (Gefäße)', gen: MG.poiseuille }, { label: 'Testniveau: Diffusion (Fick)', gen: MG.fick });
MSOURCES['m-quantitext'].push({ label: 'Testniveau: Clearance', gen: MG.clearance }, { label: 'Testniveau: Blutzellen & Zehnerpotenzen', gen: MG.cells }, { label: 'Testniveau: Wachstum', gen: MG.growth }, { label: 'Testniveau: Verdünnungsreihe', gen: MG.verd });
// Originalstil HAM-Nat (eigene Aufgaben nach Toms Probetests, ham-data.js): je Kapitel eine Quelle, Wiederholung über srPick
const HAMQ = {};
(window.HAM || []).forEach(([ch, q, r, w, e, lvl]) => { const o = [r].concat(w); (HAMQ[ch] = HAMQ[ch] || []).push({ q, o, a: 0, e, alt: 1, lvl: lvl || undefined }); });
Object.entries(HAMQ).forEach(([ch, list]) => {
  const tgt = ch === 'm-mix' ? MSOURCES['m-quantitext'] : (SOURCES[ch] || PSOURCES[ch] || BSOURCES[ch]);
  if (!tgt) return; // Kapitel noch nicht gelernt: erscheint automatisch, sobald es Aufgaben hat
  tgt.unshift({ label: 'Originalstil HAM-Nat', gen: fromQuiz(list), alt: 1 });
});
// Originalstil offizielle TMSnat-Plattform (tmsq-data.js, eigene Worte und Zahlen)
if (window.TMSQ) MSOURCES['m-quantitext'].unshift({ label: 'Originalstil TMSnat (offizielle Plattform)', gen: fromQuiz(window.TMSQ.map(([q, r, w, e, lvl]) => ({ q, o: [r].concat(w), a: 0, e, alt: 1, lvl }))), alt: 1 });
const FORMULAS = [
  ['Mathe', 'Umfang Kreis', 'U = 2 · π · r', ['U = π · r²', 'U = π · r', 'U = 4 · π · r']], ['Mathe', 'Fläche Kreis', 'A = π · r²', ['A = 2 · π · r', 'A = π · d²', 'A = 4 · π · r²']],
  ['Mathe', 'Fläche Dreieck (rechtwinklig)', 'A = a · b / 2', ['A = a · b', 'A = (a + b) / 2', 'A = a² + b²']], ['Mathe', 'Volumen Zylinder', 'V = π · r² · h', ['V = 1/3 · π · r² · h', 'V = 2 · π · r · h', 'V = π · r · h²']],
  ['Mathe', 'Volumen Kegel', 'V = 1/3 · π · r² · h', ['V = π · r² · h', 'V = 1/2 · π · r² · h', 'V = 4/3 · π · r³']], ['Mathe', 'Volumen Pyramide', 'V = 1/3 · a · b · h', ['V = a · b · h', 'V = 1/2 · a · b · h', 'V = 1/3 · a · b']],
  ['Mathe', 'Volumen Kugel', 'V = 4/3 · π · r³', ['V = 4 · π · r²', 'V = 1/3 · π · r³', 'V = 4/3 · π · r²']], ['Mathe', 'Satz des Pythagoras', 'a² + b² = c²', ['a + b = c', 'a² − b² = c²', 'a · b = c²']],
  ['Mathe', 'Sinus', 'Gegenkathete / Hypotenuse', ['Ankathete / Hypotenuse', 'Gegenkathete / Ankathete', 'Hypotenuse / Gegenkathete']], ['Mathe', 'Kosinus', 'Ankathete / Hypotenuse', ['Gegenkathete / Hypotenuse', 'Gegenkathete / Ankathete', 'Ankathete / Gegenkathete']],
  ['Mathe', 'Tangens', 'Gegenkathete / Ankathete', ['Ankathete / Gegenkathete', 'Gegenkathete / Hypotenuse', 'Ankathete / Hypotenuse']], ['Mathe', 'Potenzregel Multiplikation', 'xᵐ · xⁿ = xᵐ⁺ⁿ', ['xᵐ · xⁿ = xᵐⁿ', 'xᵐ · xⁿ = xᵐ⁻ⁿ', 'xᵐ · xⁿ = (2x)ᵐ⁺ⁿ']],
  ['Mathe', 'Hoch minus', 'x⁻ʸ = 1 / xʸ', ['x⁻ʸ = −xʸ', 'x⁻ʸ = 1 / x⁻ʸ', 'x⁻ʸ = y / x']], ['Mathe', 'Gewichteter Mittelwert', '(g₁ · w₁ + g₂ · w₂) / (g₁ + g₂)', ['(w₁ + w₂) / 2', '(g₁ · w₁ + g₂ · w₂) / 2', '(w₁ · w₂) / (g₁ + g₂)']],
  ['Physik', 'Geschwindigkeit', 'v = s / t', ['v = s · t', 'v = t / s', 'v = a · s']], ['Physik', 'Strecke bei Beschleunigung aus dem Stand', 's = ½ · a · t²', ['s = a · t', 's = ½ · a · t', 's = a · t²']],
  ['Physik', 'Kraft', 'F = m · a', ['F = m / a', 'F = m · v', 'F = ½ · m · a²']], ['Physik', 'Arbeit', 'W = F · s', ['W = F / s', 'W = m · s', 'W = F · t']],
  ['Physik', 'Potenzielle Energie', 'E = m · g · h', ['E = ½ · m · v²', 'E = m · h', 'E = m · g / h']], ['Physik', 'Kinetische Energie', 'E = ½ · m · v²', ['E = m · v²', 'E = m · g · h', 'E = ½ · m · v']],
  ['Physik', 'Leistung', 'P = W / t', ['P = W · t', 'P = F · s', 'P = t / W']], ['Physik', 'Druck', 'p = F / A', ['p = F · A', 'p = m / V', 'p = A / F']],
  ['Physik', 'Dichte', 'ρ = m / V', ['ρ = V / m', 'ρ = m · V', 'ρ = F / A']], ['Physik', 'Impuls', 'p = m · v', ['p = m · a', 'p = ½ · m · v²', 'p = m / v']],
  ['Physik', 'Frequenz', 'f = 1 / T', ['f = T', 'f = 2π / T', 'f = λ / T²']], ['Physik', 'Wellengeschwindigkeit', 'c = λ · f', ['c = λ / f', 'c = f / λ', 'c = h · f']],
  ['Physik', 'Ohmsches Gesetz', 'U = R · I', ['U = R / I', 'U = I / R', 'U = P · I']], ['Physik', 'Elektrische Leistung', 'P = U · I', ['P = U / I', 'P = R · I', 'P = U² · R']],
  ['Physik', 'Ladung', 'Q = I · t', ['Q = I / t', 'Q = U · t', 'Q = C · I']], ['Physik', 'Parallelschaltung', '1/R = 1/R₁ + 1/R₂', ['R = R₁ + R₂', 'R = R₁ · R₂', '1/R = R₁ + R₂']],
  ['Physik', 'Brechkraft', 'D = 1 / f', ['D = f', 'D = 1 / f²', 'D = g + b']], ['Physik', 'Linsengleichung', '1/f = 1/g + 1/b', ['f = g + b', '1/f = 1/g − 1/b', 'f = g · b']],
  ['Physik', 'Wärmemenge', 'ΔQ = c · m · ΔT', ['ΔQ = c / (m · ΔT)', 'ΔQ = m · ΔT', 'ΔQ = c · ΔT']], ['Physik', 'Allgemeine Gasgleichung', 'p · V = n · R · T', ['p · V = n · T', 'p / V = n · R · T', 'p · T = n · R · V']],
  ['Physik', 'Drehmoment (90°)', 'M = F · r', ['M = F / r', 'M = m · r', 'M = F · r²']], ['Physik', 'Zentripetalkraft', 'F = m · v² / r', ['F = m · v / r', 'F = m · v² · r', 'F = m · r / v²']],
  ['Chemie', 'Stoffmenge', 'n = m / M', ['n = m · M', 'n = M / m', 'n = c · m']], ['Chemie', 'Verdünnung', 'c₁ · V₁ = c₂ · V₂', ['c₁ / V₁ = c₂ / V₂', 'c₁ · c₂ = V₁ · V₂', 'c₁ + V₁ = c₂ + V₂']],
  ['Chemie', 'Henderson-Hasselbalch', 'pH = pKs + lg([A⁻]/[HA])', ['pH = pKs − lg([A⁻]/[HA])', 'pH = pKs · [A⁻]/[HA]', 'pH = ½ · (pKs − lg c)']], ['Chemie', 'Schwache Säure', 'pH = ½ · (pKs − lg c)', ['pH = −lg c', 'pH = pKs − lg c', 'pH = 14 − pKs']],
  ['Bio', 'Hardy-Weinberg', 'p² + 2pq + q² = 1', ['p² + q² = 1', 'p + 2pq + q = 1', 'p² + pq + q² = 1']]
];
RT.formeln = () => { const f = srPick(FORMULAS, x => 'rt|formeln|' + x[1]); RTK = 'rt|formeln|' + f[1]; srNote(RTK); return mc4(`<span class="muted">${f[0]}</span><br>Formel für <b>${f[1]}</b>?`, f[2], f[3].concat(shuffle(FORMULAS.filter(x => x[0] === f[0] && x !== f).map(x => x[2])).slice(0, 2)), `${f[1]}: ${f[2]}.`); };

const RTMODS = [
  ['kopf', 'Kopfrechnen', 'Ka', 20, 'Einmaleins, große Zahlen, Brüche, Dezimalzahlen'], ['potenz', 'Potenzen', 'Po', 30, 'Zehnerpotenzen, Potenzregeln, Wurzeln'],
  ['log', 'Logarithmus', 'Lg', 35, 'lg, pH, Dezibel, log₂, ln, Halbwertszeiten'], ['einheit', 'Einheiten & Präfixe', 'Ei', 25, 'Femto bis Tera, Liter ↔ m³, km/h'],
  ['prozent', 'Prozent', 'Pz', 40, 'Prozentwert, Zu-/Abnahme, Mischungen, Promille'], ['geo', 'Flächen & Volumen', 'Fv', 45, 'Kreis, Quader, Zylinder, Kegel, Kugel'],
  ['dreieck', 'Dreiecke & Winkel', 'Dr', 35, 'Pythagoras, sin/cos/tan, Radiant'], ['stat', 'Statistik & Wahrscheinlichkeit', 'St', 50, 'Mittelwert, Median, Kombinatorik, Hardy-Weinberg'],
  ['dreisatz', 'Dreisatz & Sachaufgaben', 'Ds', 50, 'Dosis, Infusion, Pumpen, Geschwindigkeit'], ['nat', 'Mathe im Natwiss-Teil', 'Nm', 60, 'Kurs-Aufgabentypen: Log, Skalierung, Volumen, Mittelwert, Wahrscheinlichkeit'], ['ap', 'Arithmetisches Problemlösen', 'Ap', 60, 'Prozent rückwärts, Anteile, Proportional, Kombinatorik'], ['quanti', 'Formeln verändern (Quanti)', 'Qf', 45, 'Wie ändert sich eine Größe, wenn …'], ['formeln', 'Formel-Karten', 'Fk', 15, 'Formeln aus der TMSnat-Formelsammlung']
].map(([id, name, sym, target, desc]) => ({ id, name, sym, target, desc, gen: RT[id] }));
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return dayStr(new Date(y, m - 1, d + n)); };
let RTS = store.get('rt', { mods: {}, days: {} });
const saveRT = () => store.set('rt', RTS);
function modState(id) { const s = RTS.mods[id] || { lvl: 1, seen: 0, ok: 0 }; if (!s.v) { s.lvl = Math.max(1, s.lvl || 0); s.v = 2; s.win = []; delete s.due; } if (!s.win) s.win = []; return s; }
const RT_MAX = 10, RT_WIN = 10;
const rtTarget = (m, lvl) => Math.round(m.target * (1.15 - 0.03 * lvl));
// Jede Antwort zählt: aus den letzten 10 Aufgaben einer Stufe ≥ 85 % richtig und im Zeitziel → nächste Stufe
function rtRecord(id, ok, sec) {
  const m = RTMODS.find(x => x.id === id), s = modState(id); RTS.mods[id] = s;
  s.seen = (s.seen || 0) + 1; if (ok) s.ok = (s.ok || 0) + 1; s.last = dayStr();
  s.win.push([ok ? 1 : 0, Math.round(sec)]); if (s.win.length > RT_WIN) s.win.shift();
  let ev = null;
  if (s.win.length >= RT_WIN) {
    const acc = s.win.reduce((a, w) => a + w[0], 0) / s.win.length, avg = s.win.reduce((a, w) => a + w[1], 0) / s.win.length;
    if (acc >= 0.85 && avg <= rtTarget(m, s.lvl) && s.lvl < RT_MAX) { s.lvl++; s.win = []; ev = 'up'; }
    else if (acc < 0.5 && s.lvl > 1) { s.lvl--; s.win = []; ev = 'down'; }
  }
  saveRT(); return ev;
}
function rtProgress(m) {
  const s = modState(m.id), n = s.win.length, acc = n ? Math.round(s.win.reduce((a, w) => a + w[0], 0) / n * 100) : 0, avg = n ? Math.round(s.win.reduce((a, w) => a + w[1], 0) / n) : 0;
  return { s, n, acc, avg, tgt: rtTarget(m, s.lvl) };
}
// Tagesplan: die 3 Themen, die am längsten nicht dran waren (bei Gleichstand die niedrigste Stufe)
function duePlan() {
  const list = RTMODS.filter(m => m.id !== 'kopf' && m.id !== 'formeln');
  return list.slice().sort((a, b) => (modState(a.id).last || '').localeCompare(modState(b.id).last || '') || modState(a.id).lvl - modState(b.id).lvl).slice(0, 3);
}
function streak() { let n = 0, d = dayStr(); if (!RTS.days[d]) d = addDays(d, -1); while (RTS.days[d]) { n++; d = addDays(d, -1); } return n; }
function runSession(el, steps, title, onDone) {
  // steps: [{mod, gen}] – nacheinander, mit Zeitmessung je Aufgabe
  let i = 0, t0 = 0, start = Date.now(); const log = [], lv0 = {}; RTMODS.forEach(m => lv0[m.id] = modState(m.id).lvl);
  function show() {
    if (i >= steps.length) return finish();
    const s = steps[i]; RTCUR = s.mod; RTK = null; let q = genFresh(s.gen); s.k = RTK; RTCUR = null; const rep = s.k && SRS[s.k] && SRS[s.k].b === 0; if (q.type === 'num' && !store.get('typeIn', false)) q = toMC(q);
    s.q = q; t0 = Date.now();
    el.innerHTML = `<div class="qcard"><div class="row" style="justify-content:space-between"><span class="score">${esc(title)} · ${i + 1} / ${steps.length}${RTMODS.find(m => m.id === s.mod).name === title ? '' : ' · ' + RTMODS.find(m => m.id === s.mod).name} · Stufe ${modState(s.mod).lvl}</span><span class="score" id="tmr">0 s</span></div>
      ${rep ? '<span class="altbadge repbadge">Wiederholung: letztes Mal falsch, neue Zahlen</span>' : ''}<div class="q">${q.q}</div>${q.type === 'mc' ? `<div class="opts">${q.o.map((t, k) => `<button data-o="${k}"><span class="abc">${'ABCDE'[k]}</span>${t}</button>`).join('')}</div>` : `<form class="numin"><input type="text" inputmode="decimal" id="rt-in" autocomplete="off" aria-label="Antwort"><span>${q.unit || ''}</span><button class="btn p">Prüfen</button></form>`}<div class="fbw"></div></div>`;
    const tm = setInterval(() => { const e = $('#tmr', el); if (!e) return clearInterval(tm); e.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
    const card = $('.qcard', el); const ast = {};
    const answer = o => {
      clearInterval(tm); const sec = (Date.now() - t0) / 1000; let ok;
      if (q.type === 'mc') { ok = o === q.a; card.querySelectorAll('[data-o]').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('right'); else if (k === o) b.classList.add('wrong'); }); }
      else { const v = parseNum($('#rt-in', el).value); if (isNaN(v)) { toast('Bitte eine Zahl eingeben.'); return; } ok = q.abs != null ? Math.abs(v - q.ans) <= q.abs : Math.abs(v - q.ans) <= Math.abs(q.ans) * (q.tol || 0.02) + 1e-12; }
      log.push({ mod: s.mod, ok, sec }); ast.answered = true; ast.ok = ok; ast.picked = o;
      const mm = RTMODS.find(m => m.id === s.mod), tgt = rtTarget(mm, modState(s.mod).lvl); if (s.k) srUpdate(s.k, ok); const ev = rtRecord(s.mod, ok, sec);
      $('.fbw', el).innerHTML = `<div class="fb"><b class="${ok ? 'ok' : 'bad'}">${ok ? 'Richtig' : 'Falsch'} · ${Math.round(sec)} s ${sec <= tgt ? '(im Zeitziel)' : `(Ziel ≤ ${tgt} s)`}</b>${q.type === 'num' ? `Lösung: <b>${fmt(q.ans, 4)} ${q.unit || ''}</b><br>` : ''}${q.sol || ''}</div>${ev === 'up' ? `<div class="lvup"><b>Stufe ${modState(s.mod).lvl} erreicht!</b> ${mm.name}: Ab jetzt etwas schwerere Zahlen und ein strengeres Zeitziel.</div>` : ev === 'down' ? `<div class="lvup down">${mm.name}: zurück auf Stufe ${modState(s.mod).lvl}, damit es wieder sitzt.</div>` : ''}<div class="row" style="margin-top:10px"><button class="btn a nx">${i + 1 < steps.length ? 'Weiter' : 'Auswertung'}</button></div>`;
      $('.nx', el).onclick = () => { i++; show(); }; $('.nx', el).focus({ preventScroll: true });
    };
    card.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b && !b.disabled && !$('.nx', el)) answer(+b.dataset.o); });
    const f = $('form', card); if (f) f.addEventListener('submit', e => { e.preventDefault(); if (!$('.nx', el)) answer(); });
    attachAsk(card, () => q, () => ast);
  }
  function finish() {
    const today = dayStr(), mins = Math.max(1, Math.round((Date.now() - start) / 60000));
    const by = {}; log.forEach(l => (by[l.mod] = by[l.mod] || []).push(l));
    const rows = [];
    for (const [id, ls] of Object.entries(by)) {
      const m = RTMODS.find(x => x.id === id), acc = ls.filter(l => l.ok).length / ls.length, avg = ls.reduce((s, l) => s + l.sec, 0) / ls.length, p = rtProgress(m);
      rows.push(`<tr><td data-l="Thema">${m.name}</td><td data-l="Treffer">${Math.round(acc * 100)} %</td><td data-l="Ø Zeit / Ziel">${Math.round(avg)} s / ${p.tgt} s</td><td data-l="Stufe">${lv0[id] === p.s.lvl ? 'Stufe ' + p.s.lvl : 'Stufe ' + lv0[id] + ' → ' + p.s.lvl}</td><td data-l="Bis zum Aufstieg">${p.s.lvl >= RT_MAX ? 'Höchste Stufe' : p.n + ' / ' + RT_WIN + ' Aufgaben gesammelt'}</td></tr>`);
    }
    const d = RTS.days[today] || { min: 0, n: 0, r: 0 }; d.min += mins; d.n += log.length; d.r += log.filter(l => l.ok).length; RTS.days[today] = d; saveRT();
    addStat('rechentrainer', true);
    el.innerHTML = `<div class="box"><h3>Geschafft: ${log.filter(l => l.ok).length} von ${log.length} richtig in ${mins} min</h3><table class="stack"><thead><tr><th>Thema</th><th>Treffer</th><th>Ø Zeit / Ziel</th><th>Stufe</th><th>Bis zum Aufstieg</th></tr></thead><tbody>${rows.join('')}</tbody></table>
      <p class="muted">Aufstieg: In den letzten 10 Aufgaben eines Themas mindestens 85 % richtig und im Schnitt im Zeitziel. Unter 50 % geht es eine Stufe zurück. Höhere Stufe = schwerere Zahlen, strengeres Zeitziel. Falsche Aufgabenarten kommen bald mit neuen Zahlen wieder.</p><div class="row"><button class="btn a" id="rt-back">Zur Übersicht</button></div></div>`;
    $('#rt-back', el).onclick = onDone;
  }
  show();
}
function trainerView(root) {
  const today = dayStr(), plan = duePlan(), doneToday = RTS.days[today];
  const cells = Array.from({ length: 28 }, (_, k) => { const d = addDays(today, k - 27), v = RTS.days[d]; const m = v ? v.min : 0; return `<i title="${d}: ${m} min" style="background:${m ? (m >= 15 ? 'var(--c2)' : m >= 5 ? 'color-mix(in srgb,var(--c2) 60%,transparent)' : 'color-mix(in srgb,var(--c2) 30%,transparent)') : 'var(--card)'}"></i>`; }).join('');
  const mods = RTMODS.map(m => { const p = rtProgress(m), s = p.s; return `<button class="rtm" data-m="${m.id}"><span class="row" style="justify-content:space-between;align-items:baseline"><b>${m.name}</b><span class="lvnum">Stufe ${s.lvl}</span></span><span class="muted">${m.desc}</span><span class="lv">${Array.from({ length: RT_MAX }, (_, k) => `<i class="${k < s.lvl ? 'on' : ''}"></i>`).join('')}</span><span class="muted">${s.lvl >= RT_MAX ? 'Höchste Stufe erreicht' : p.n ? `Letzte ${p.n}: ${p.acc} % richtig, Ø ${p.avg} s · Aufstieg: ${RT_WIN} Aufgaben, ≥ 85 %, Ø ≤ ${p.tgt} s` : `Aufstieg: ${RT_WIN} Aufgaben, ≥ 85 % richtig, Ø ≤ ${p.tgt} s`}</span></button>`; }).join('');
  root.innerHTML = `<div class="box today"><h3>Heute${doneToday ? ' – schon ' + doneToday.min + ' min trainiert' : ''}</h3>
    <ol><li>Aufwärmen: 8 × Kopfrechnen (Tempo)</li><li>Gemischt: ${plan.map(m => m.name).join(', ')} (12 Aufgaben, die Themen, die am längsten nicht dran waren)</li><li>5 Formel-Karten</li></ol>
    <div class="row"><button class="btn a" id="rt-go">Tagesplan starten (ca. 15 min)</button><span class="score">${streak()} Tag(e) am Stück</span></div>
    <div class="heat" aria-label="Trainingsminuten der letzten 28 Tage">${cells}</div><p class="muted">Letzte 28 Tage, dunkler = mehr Minuten. Dein Fortschritt wird automatisch gespeichert.</p></div>
    <h3>Einzelne Themen (jederzeit, 10 Aufgaben)</h3><div class="rtgrid">${mods}</div>
    <details class="th"><summary>So ist der Plan aufgebaut (Lernforschung)</summary><div><ul>
      <li><b>Kurz und täglich statt selten und lang:</b> Verteiltes Üben (Spacing) verankert Wissen deutlich besser als Pauken am Stück.</li>
      <li><b>Abrufen statt Nachlesen:</b> Jede Aufgabe zwingt dich, die Formel aus dem Kopf zu holen (Retrieval Practice).</li>
      <li><b>Gemischt statt geblockt:</b> Die Wiederholungsrunde mischt Themen (Interleaving) – genau wie im Test musst du erst erkennen, welcher Rechenweg passt.</li>
      <li><b>Stufen statt Pause:</b> Jedes Thema hat 10 Stufen. Mit 85 % richtig im Zeitziel steigst du auf, die Zahlen werden schwerer und das Zeitziel strenger. Du kannst jedes Thema jederzeit üben.</li><li><b>Fehler kommen zurück:</b> Eine Aufgabenart, die du falsch hattest, kommt nach wenigen Aufgaben mit neuen Zahlen wieder. Zweimal dieselbe Art direkt hintereinander gibt es nicht.</li>
      <li><b>Tempo zählt:</b> Im TMSnat hast du rund 90 Sekunden pro Aufgabe. Die Zeitziele hier sind strenger, damit im Test Luft bleibt. Kopfrechnen ist jeden Tag dabei, weil Automatisierung nur durch tägliche Wiederholung entsteht.</li></ul></div></details>
    <details class="th"><summary>Formeln: Mathe aus der Formelsammlung</summary><div>
      <table class="scroll"><tbody>${PREF.filter(p => p[0]).map(p => `<tr><td>${p[0]}</td><td>${p[2]}</td><td>10${sup(p[1])}</td></tr>`).join('')}</tbody></table>
      <p><b>Potenzen:</b> xᵐ · xⁿ = xᵐ⁺ⁿ · xᵐ / xⁿ = xᵐ⁻ⁿ · x⁰ = 1 · x⁻ʸ = 1/xʸ</p>
      <p><b>Flächen & Volumen:</b> U = 2πr = πd · A(Kreis) = πr² · A(Dreieck) = a·b/2 · V(Quader) = a·b·h · V(Zylinder) = πr²h · V(Kegel) = ⅓πr²h · V(Pyramide) = ⅓·a·b·h · V(Kugel) = 4/3·πr³</p>
      <p><b>Volumeneinheiten:</b> 1 l = 1 dm³ = 1/1000 m³ · 1 ml = 1 cm³ · 1 l Wasser = 1 kg · 1 cm³ Wasser = 1 g</p>
      <p><b>Dreiecke:</b> a² + b² = c² · sin = GK/H · cos = AK/H · tan = GK/AK</p>
      <p><b>Statistik:</b> Mittelwert = Summe / Anzahl · gewichtet = (g₁w₁ + g₂w₂) / (g₁ + g₂)</p></div></details>`;
  const back = () => trainerView(root);
  $('#rt-go', root).onclick = () => {
    const mix = plan;
    const steps = Array.from({ length: 8 }, () => ({ mod: 'kopf', gen: RT.kopf }))
      .concat(Array.from({ length: 12 }, (_, k) => { const m = mix[k % mix.length]; return { mod: m.id, gen: m.gen }; }).sort(() => Math.random() - .5))
      .concat(Array.from({ length: 5 }, () => ({ mod: 'formeln', gen: RT.formeln })));
    runSession(root, steps, 'Tagesplan', back); root.scrollIntoView();
  };
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const m = RTMODS.find(x => x.id === b.dataset.m); runSession(root, Array.from({ length: 10 }, () => ({ mod: m.id, gen: m.gen })), m.name, back); root.scrollIntoView(); });
}

// ================= Lernzeit & Statistik =================
let TIME = store.get('time', { days: {}, goal: 60, block: 25 });

// ---- Fortschritt dauerhaft speichern (Artifact-Datenbank, über Geräte und Versionen hinweg) ----
const SYNC = { db: null, ref: null, dirty: false, timer: null, ready: false };
function mergeMax(a = {}, b = {}, keys) { const o = Object.assign({}, a); for (const [d, v] of Object.entries(b || {})) { if (!o[d]) { o[d] = v; continue; } const m = Object.assign({}, o[d]); keys.forEach(k => { m[k] = Math.max(m[k] || 0, v[k] || 0); }); o[d] = m; } return o; }
function mergeAll(remote) {
  if (!remote) return;
  // Daten aus der Datenbank können eingefroren sein: tief kopieren, damit Bewertungen sie ändern dürfen
  try { remote = JSON.parse(JSON.stringify(remote)); } catch (e) { return; }
  const st = Object.assign({}, stats); for (const [k, v] of Object.entries(remote.stats || {})) if (!st[k] || (v.n || 0) > (st[k].n || 0)) st[k] = v; stats = st;
  const rr = remote.rt || {}, mods = Object.assign({}, RTS.mods); for (const [k, v] of Object.entries(rr.mods || {})) if (!mods[k] || (v.seen || 0) > (mods[k].seen || 0)) mods[k] = v;
  RTS = { mods, days: mergeMax(RTS.days, rr.days, ['min', 'n', 'r']) };
  const rt = remote.time || {}; TIME = { days: mergeMax(TIME.days, rt.days, ['c', 'm', 'q', 'qr', 'ts', 'tsr']), goal: TIME.goalSet ? TIME.goal : (rt.goal || TIME.goal), block: TIME.blockSet ? TIME.block : (rt.block || TIME.block) };
  const mrg = (a, b) => { const o = Object.assign({}, a); for (const [k, v] of Object.entries(b || {})) if (!o[k] || (v.n || 0) > (o[k].n || 0)) o[k] = v; return o; };
  SRS = mrg(SRS, remote.srs); CSR = mrg(CSR, remote.csr); store.set('srs', SRS); store.set('csr', CSR);
  if (remote.plan && remote.plan.days) { const pd = Object.assign({}, remote.plan.days); for (const [k, v] of Object.entries(DPLAN.days)) { const o = Object.assign({}, pd[k] || {}); for (const [i, x] of Object.entries(v)) o[i] = Math.max(o[i] || 0, x || 0); pd[k] = o; } DPLAN = { days: pd }; store.set('plan', DPLAN); }
  if (remote.cnotes) { const o = Object.assign({}, CNOTES); for (const [k, v] of Object.entries(remote.cnotes)) { const seen = new Set((o[k] || []).map(n => n.ts)); o[k] = (o[k] || []).concat((v || []).filter(n => !seen.has(n.ts))).sort((a, b) => a.ts - b.ts); } CNOTES = o; store.set('cnotes', CNOTES); }
  if (remote.fl && Array.isArray(remote.fl.hist)) {
    const seen = new Set(FLS.hist.map(h => h.ts)), hist = FLS.hist.concat(remote.fl.hist.filter(h => !seen.has(h.ts))).sort((a, b) => a.ts - b.ts);
    const lastL = FLS.hist.length ? FLS.hist[FLS.hist.length - 1].ts : 0, lastR = remote.fl.hist.length ? remote.fl.hist[remote.fl.hist.length - 1].ts : 0;
    FLS = { hist, img: Object.assign({}, remote.fl.img || {}, FLS.img || {}), lvl: lastR > lastL ? remote.fl.lvl : FLS.lvl, recent: (lastR > lastL ? remote.fl.recent : FLS.recent) || FLS.recent || remote.fl.recent || [] };
    store.set('fl', FLS);
  }
  store.set('stats', stats); store.set('rt', RTS); store.set('time', TIME);
}
function markDirty() { SYNC.dirty = true; if (!SYNC.timer) SYNC.timer = setTimeout(flushSync, 15000); }
async function flushSync() {
  clearTimeout(SYNC.timer); SYNC.timer = null;
  if (!SYNC.ready || !SYNC.ref || !SYNC.dirty) return;
  SYNC.dirty = false;
  try { await SYNC.ref.set({ v: 1, stats, srs: SRS, csr: CSR, rt: RTS, plan: DPLAN, fl: FLS, cnotes: CNOTES, time: { days: TIME.days, goal: TIME.goal, block: TIME.block }, at: Date.now() }); } catch (e) { SYNC.dirty = true; }
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSync(); });
addEventListener('pagehide', flushSync);
(async () => {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    SYNC.db = db; SYNC.ref = db.doc('data/users/' + id + '/progress');
    let snap = null;
    for (let i = 0; i < 6; i++) { snap = await SYNC.ref.get(); if (!snap.metadata?.fromCache) break; snap = null; await new Promise(r => setTimeout(r, 5000)); }
    if (!snap) return; // keine frische Antwort: lokal weiter, nichts überschreiben
    if (snap.exists) mergeAll(snap.data());
    SYNC.ready = true; SYNC.dirty = true; flushSync();
    if (['start', 'statistik', 'rechentrainer'].includes(curPage) && !document.querySelector('.qcard')) route();
  } catch (e) { /* ohne Datenbank: nur lokal */ }
})();
let lastAct = Date.now(), blockSec = 0, lastTick = Date.now(), pauseShown = false;
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => {
  const now = Date.now(), dt = Math.min(10, (now - lastTick) / 1000); lastTick = now;
  if (document.visibilityState !== 'visible' || now - lastAct > 90000) { if (now - lastAct > 300000) { blockSec = 0; pauseShown = false; } return; }
  const d = dayStr(), rec = TIME.days[d] || (TIME.days[d] = { c: 0, m: 0 });
  if (curPage === 'rechentrainer') rec.m += dt; else rec.c += dt;
  blockSec += dt; store.set('time', TIME);
  if (!pauseShown && blockSec >= TIME.block * 60) { pauseShown = true; showPause(); }
}, 5000);
function showPause() {
  let el = $('#pausebar'); if (!el) { el = document.createElement('div'); el.id = 'pausebar'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.innerHTML = `<b>${TIME.block} min am Stück gelernt – Zeit für 5 Minuten Pause.</b><span>Aufstehen, Wasser trinken, aus dem Fenster schauen. Nicht aufs Handy: Social Media stört das Abspeichern.</span><button class="btn" type="button">OK, Pause!</button>`;
  el.hidden = false; $('button', el).onclick = () => { el.hidden = true; blockSec = 0; pauseShown = false; };
}
const minsOf = r => r ? (r.c + r.m) / 60 : 0;
function statsView() {
  $('#crumb').textContent = 'Lernstatistik';
  const today = dayStr(), goal = TIME.goal;
  const days = Array.from({ length: 14 }, (_, k) => { const d = addDays(today, k - 13), r = TIME.days[d]; return { d, c: r ? r.c / 60 : 0, m: r ? r.m / 60 : 0, t: minsOf(r) }; });
  const last7 = days.slice(7), avg7 = last7.reduce((s, x) => s + x.t, 0) / 7, week = last7.reduce((s, x) => s + x.t, 0);
  let st = 0; { let d = today; if (minsOf(TIME.days[d]) < 1) d = addDays(d, -1); while (minsOf(TIME.days[d]) >= 1) { st++; d = addDays(d, -1); } }
  const hm = m => m >= 60 ? `${Math.floor(m / 60)} h ${Math.round(m % 60)} min` : `${Math.round(m)} min`;
  const wd = d => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][new Date(d + 'T12:00').getDay()];
  // Säulendiagramm (SVG)
  const W = 360, H = 200, pl = 34, pb = 26, pt = 10, maxV = Math.max(goal * 1.25, ...days.map(x => x.t), 10), ystep = maxV > 120 ? 60 : maxV > 60 ? 30 : 15;
  const y = v => pt + (H - pt - pb) * (1 - v / maxV), bw = (W - pl - 6) / 14;
  let svg = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Lernminuten der letzten 14 Tage, Ziel ${goal} Minuten">`;
  for (let v = 0; v <= maxV; v += ystep) svg += `<line x1="${pl}" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${pl - 6}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`;
  days.forEach((x, i) => {
    const X = pl + i * bw + 3, w = bw - 6, top = y(x.t), hh = Math.max(0, y(0) - top);
    if (x.t > 0) svg += `<path class="bar${x.t >= goal ? ' hit' : ''}" d="M${X},${y(0)} V${top + Math.min(4, hh)} q0,-4 4,-4 h${w - 8} q4,0 4,4 V${y(0)} Z"/>`;
    svg += `<rect class="hb" x="${pl + i * bw}" y="${pt}" width="${bw}" height="${H - pt - pb}" data-i="${i}"/>`;
    if (i % 2 === 1 || i === 13) svg += `<text x="${X + w / 2}" y="${H - 8}" class="ax" text-anchor="middle">${i === 13 ? 'heute' : wd(x.d)}</text>`;
  });
  svg += `<line x1="${pl}" x2="${W - 4}" y1="${y(goal)}" y2="${y(goal)}" class="goal"/><text x="${W - 6}" y="${y(goal) - 5}" class="ax gl" text-anchor="end">Ziel ${goal} min</text></svg>`;
  const chs = CHAPTERS.concat(PCHAPTERS, BCHAPTERS, MCHAPTERS).map(c => ({ c, s: stats[c.id] })).filter(x => x.s && x.s.n);
  const mods = RTMODS.map(m => ({ m, s: modState(m.id) })).filter(x => x.s.seen);
  view.innerHTML = `<div class="chap-h"><div class="mini" style="--t:var(--c5)">%</div><div><h1>Lernstatistik</h1><p>Wie viel du lernst, wie gut es sitzt und was sinnvoll ist</p></div></div>
  <div class="kpis"><div><span>Heute</span><b>${hm(minsOf(TIME.days[today]))}</b><i class="pbar"><i style="width:${Math.min(100, minsOf(TIME.days[today]) / goal * 100)}%"></i></i></div><div><span>Ø letzte 7 Tage</span><b>${hm(avg7)}</b></div><div><span>Diese Woche</span><b>${hm(week)}</b></div><div><span>Tage am Stück</span><b>${st}</b></div></div>
  ${standHTML()}
  <h2>Lernzeit pro Tag</h2><div class="chartwrap">${svg}<div class="tip" hidden></div></div>
  <p class="muted">Gezählt wird nur aktive Zeit in dieser Lernplattform (Seite offen und du tippst oder scrollst). Tippe auf eine Säule für Details. Grün = Tagesziel erreicht.</p>
  <details class="th"><summary>Als Tabelle</summary><div><table class="scroll"><thead><tr><th>Tag</th><th>Chemie</th><th>Mathe</th><th>Gesamt</th></tr></thead><tbody>${days.slice().reverse().map(x => `<tr><td>${wd(x.d)} ${x.d.slice(8)}.${x.d.slice(5, 7)}.</td><td>${Math.round(x.c)} min</td><td>${Math.round(x.m)} min</td><td>${Math.round(x.t)} min</td></tr>`).join('')}</tbody></table></div></details>
  <h2>Dein Ziel</h2><div class="box"><p>Tagesziel in dieser Plattform:</p><div class="row">${[30, 45, 60, 90].map(g => `<button class="chip${g === goal ? ' on' : ''}" data-goal="${g}">${g} min</button>`).join('')}</div>
  <p style="margin-top:12px">Pausen-Erinnerung nach:</p><div class="row">${[25, 45].map(b => `<button class="chip${b === TIME.block ? ' on' : ''}" data-block="${b}">${b} min</button>`).join('')}</div></div>
  <h2>Was ist optimal?</h2><div class="box rec">
  <p><b>Täglich statt am Wochenende pauken.</b> Viele kurze Einheiten über Monate bringen deutlich mehr als wenige lange (verteiltes Lernen, einer der am besten belegten Effekte der Lernforschung). Bis Mai sind es rund 5 Monate. Für diese Plattform sind <b>etwa 60 min am Tag</b> ein guter Richtwert: 15 min Rechentrainer und rund 40 min Tagesmix (30 Aufgaben), dazu kurz die schwächsten Kapitel. Die anderen TMS-Untertests kommen noch dazu.</p>
  <p><b>Pausen:</b> Nach 25 bis 45 min konzentriertem Lernen 5 min Pause, nach etwa 90 min eine längere von 15 bis 30 min. Kurze Pausen machen nachweislich wacher und weniger müde. Am besten bewegst du dich in der Pause und schaust nicht aufs Handy.</p>
  <p><b>Wann lernen?</b> Neues und Schweres dann, wenn du am wachsten bist. Der TMS läuft morgens, also mach Probe-Simulationen ab März auch morgens. Wiederholen klappt gut am Abend, weil Schlaf das Gelernte festigt. 7 bis 9 Stunden Schlaf sind Teil des Lernplans.</p>
  <p><b>Ein freier Tag pro Woche ist okay.</b> Die Wiederholungsabstände im Rechentrainer fangen das auf.</p></div>
  ${mods.length ? `<h2>Rechentrainer</h2><div class="acc">${mods.map(({ m, s }) => `<div><span>${m.name}</span><i class="pbar"><i style="width:${s.ok / s.seen * 100}%"></i></i><b>${Math.round(s.ok / s.seen * 100)} %</b><small>Stufe ${s.lvl}</small></div>`).join('')}</div>` : ''}`;
  const wrap = $('.chartwrap', view), tip = $('.tip', wrap);
  wrap.addEventListener('click', e => { const r = e.target.closest('[data-i]'); if (!r) { tip.hidden = true; return; } const x = days[+r.dataset.i]; tip.innerHTML = `<b>${wd(x.d)} ${x.d.slice(8)}.${x.d.slice(5, 7)}.</b><br>Chemie ${Math.round(x.c)} min · Mathe ${Math.round(x.m)} min<br>Gesamt ${Math.round(x.t)} min${x.t >= goal ? ' ✓ Ziel' : ''}`; tip.hidden = false; const bb = r.getBoundingClientRect(), wb = wrap.getBoundingClientRect(); tip.style.left = Math.min(wb.width - 170, Math.max(0, bb.left - wb.left + bb.width / 2 - 85)) + 'px'; });
  view.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { TIME.goal = +b.dataset.goal; TIME.goalSet = 1; store.set('time', TIME); statsView(); });
  view.querySelectorAll('[data-block]').forEach(b => b.onclick = () => { TIME.block = +b.dataset.block; TIME.blockSet = 1; store.set('time', TIME); statsView(); });
}


// ================= Tagesmix & Stand =================
const TM_GOAL = 30, TM_CH = ['atombau', 'bindung', 'reaktion', 'rechnen', 'saeure', 'redox', 'organik', 'bio'];
function chLevel(s) { if (!s || s.n < 10) return ['neu', 'Neu', 2]; const q = s.r / s.n; if (q >= .9 && s.n >= 30) return ['ok', 'Sicher', .6]; if (q >= .75) return ['mid', 'Fast', 1.4]; return ['low', 'Üben', 2.5]; }
function tmToday() { const d = TIME.days[dayStr()] || {}; return { q: d.q || 0, r: d.qr || 0 }; }
function tmProg() { const t = tmToday(), pct = Math.min(100, t.q / TM_GOAL * 100); return `<div class="tmrow"><b>${t.q} / ${TM_GOAL}</b> Aufgaben heute${t.q ? ` · ${Math.round(t.r / t.q * 100)} % richtig` : ''}${t.q >= TM_GOAL ? ' · <b>Tagesziel geschafft!</b>' : ''}</div><i class="pbar"><i style="width:${pct}%"></i></i>`; }
function tagesmixView() {
  const weak = TM_CH.map(id => ({ id, l: chLevel(stats[id]) })).sort((x, y) => y.l[2] - x.l[2]);
  view.innerHTML = `<div class="chap-h"><div class="mini" style="--t:var(--c5)">★</div><div><h1>Tagesmix</h1><p>${TM_GOAL} gemischte Aufgaben pro Tag, Schwächen und Altfragen öfter</p></div></div>
  <div class="box tmbox" id="tmprog">${tmProg()}</div>
  <p class="muted" style="max-width:65ch">Kapitel, in denen du noch unsicher bist, kommen öfter dran (gerade: ${weak.slice(0, 2).map(x => CHAPTERS.find(c => c.id === x.id).name).join(' und ')}). Altfragen-Themen zählen dreifach. Plane etwa 1,5 min pro Aufgabe ein, so viel Zeit hast du auch im Test.</p><div id="pm"></div>`;
  const wp = list => { const w = list.map(x => x.alt ? 3 : 1), t = w.reduce((p, q) => p + q, 0); let r = Math.random() * t; for (let i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) return list[i]; } return list[0]; };
  const src = TM_CH.map(id => ({ label: CHAPTERS.find(c => c.id === id).name, ch: id, w: chLevel(stats[id])[2], gen: srGen(id, SOURCES[id]) }));
  practice($('#pm'), src, 'mix');
}
function standHTML() {
  const rows = TM_CH.map(id => ({ c: CHAPTERS.find(x => x.id === id), s: stats[id], l: chLevel(stats[id]) }));
  const all = rows.reduce((t, x) => ({ r: t.r + (x.s ? x.s.r : 0), n: t.n + (x.s ? x.s.n : 0) }), { r: 0, n: stats.mix ? 0 : 0 });
  const alt = stats._alt, ready = rows.filter(x => x.l[0] === 'ok').length;
  const days = Object.values(TIME.days).filter(d => (d.q || 0) > 0 || (d.c || 0) > 60).length;
  const weak = rows.slice().sort((x, y) => y.l[2] - x.l[2] || ((x.s ? x.s.r / x.s.n : 0) - (y.s ? y.s.r / y.s.n : 0))).slice(0, 2);
  const t = tmToday();
  return `<h2>Dein Stand</h2>
  <div class="kpis"><div><span>Chemie gesamt</span><b>${all.n ? Math.round(all.r / all.n * 100) + ' %' : '–'}</b><small>${all.n} Aufgaben</small></div><div><span>Altfragen</span><b>${alt && alt.n ? Math.round(alt.r / alt.n * 100) + ' %' : '–'}</b><small>${alt ? alt.n : 0} Aufgaben</small></div><div><span>Kapitel sicher</span><b>${ready} / ${TM_CH.length}</b><small>ab 90 %, 30 Aufg.</small></div><div><span>Lerntage</span><b>${days}</b></div></div>
  <div class="acc stand">${rows.map(({ c, s, l }) => `<div><span>${c.name}</span><i class="pbar"><i style="width:${s && s.n ? s.r / s.n * 100 : 0}%"></i></i><b>${s && s.n ? Math.round(s.r / s.n * 100) + ' %' : '–'}</b><small><span class="lv ${l[0]}">${l[1]}</span> ${s ? s.n : 0}</small></div>`).join('')}</div>
  <p class="muted">Ziel für 90 % im Test: jedes Kapitel auf „Sicher“ (mindestens 90 % richtig bei mindestens 30 Aufgaben). Die Quote zählt alle Aufgaben seit Beginn.</p>
  <h2>Empfehlung für heute</h2><div class="box rec">
  <p><b>1. Rechentrainer-Tagesplan</b> (ca. 15 min) ${RTS.days[dayStr()] ? '✓ heute erledigt' : '· <a href="#rechentrainer" data-nav="rechentrainer">jetzt starten</a>'}</p>
  <p><b>2. Tagesmix: ${TM_GOAL} Aufgaben</b> (ca. 40 min) · heute ${t.q} / ${TM_GOAL} · <a href="#tagesmix" data-nav="tagesmix">${t.q ? 'weitermachen' : 'starten'}</a></p>
  <p><b>3. Gezielt nacharbeiten</b> (ca. 10 min): ${weak.map(x => `<a href="#${x.c.id}" data-nav="${x.c.id}">${x.c.name}</a>`).join(' und ')}. Erst „Verstehen“ lesen, dann dort üben.</p>
  <p class="muted">Zusammen etwa 65 min. An vollen Tagen reicht auch nur 1 + 2.</p></div>`;
}

// ================= Seiten =================
// ================= Tagesplan „Heute“ (Naturwissenschaften, Rechnen, Quanti/AP) =================
let DPLAN = store.get('plan', { days: {} });
const TMSQ_GOAL = 6;
const planSave = () => { const keep = Object.keys(DPLAN.days).sort().slice(-60); DPLAN.days = Object.fromEntries(keep.map(k => [k, DPLAN.days[k]])); store.set('plan', DPLAN); };
const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
function planPhase(d = dayStr()) { const m = +d.slice(5, 7), y = +d.slice(0, 4); if (y < 2027 || m <= 2) return ['grund', 'Grundlagen (bis Februar)']; if (m <= 4) return ['tempo', 'Tempo (März–April)']; return ['sim', 'Simulation (ab Mai)']; }
function planToday() {
  const d = dayStr(), w = new Date().getDay(), ph = planPhase(d)[0], items = [];
  const rtDone = !!RTS.days[d], tm = tmToday(), due = cardsDue();
  items.push({ id: 'rt', t: 'Rechentrainer', min: 15, href: '#rechentrainer', note: 'Kopfrechnen, Formeln, fällige Module', auto: rtDone });
  items.push({ id: 'nat', t: 'Naturwissenschaften: Tagesmix', min: 30, href: '#tagesmix', note: `${Math.min(tm.q, TM_GOAL)} / ${TM_GOAL} Aufgaben, Schwächen kommen öfter`, auto: tm.q >= TM_GOAL });
  if (due) items.push({ id: 'karten', t: 'Merkkarten', min: Math.min(15, Math.ceil(due / 4)), href: '#karten', note: `${due} Karten fällig`, auto: false });
  { const ts = (TIME.days[d] || {}).ts || 0; items.unshift({ id: 'tmsq', t: 'Quanti: Originalstil TMSnat', min: 15, href: '#m-tmsnat', note: `${Math.min(ts, TMSQ_GOAL)} / ${TMSQ_GOAL} Aufgaben, 2:30 pro Aufgabe wie im Test`, auto: ts >= TMSQ_GOAL }); }
  items.push({ id: 'qap', t: 'Quanti & AP: Testmodus', min: 10, href: '#m-mix', note: 'gemischte Quanti- und AP-Aufgaben mit Timer' });
  { const L = FL_LV[FLS.lvl]; items.push({ id: 'fakten', t: 'Fakten lernen', min: L[1] + 5, href: '#fakten', note: FLR ? 'Runde läuft: ' + ({ learn: 'Einprägen', wait: 'Ablenkung', quiz: 'Abfrage' })[FLR.phase] : `${L[0]} Personen, ${L[1]} min einprägen, ${L[2]} min Pause mit Rechentrainer, dann Abfrage`, auto: FLS.hist.some(h => !h.early && dayStr(new Date(h.ts)) === d) }); }
  if (w === 0) items.push({ id: 'week', t: 'Wochenrückblick', min: 20, href: '#statistik', note: 'Statistik anschauen: Welche Kapitel sind noch schwach?' });
  const man = DPLAN.days[d] || {};
  items.forEach(it => { it.done = !!(it.auto || man[it.id]); });
  return items;
}
function planBlock() {
  const items = planToday(), n = items.filter(x => x.done).length, mins = items.filter(x => !x.done).reduce((s, x) => s + x.min, 0);
  const d = new Date(), ph = planPhase()[1];
  return `<section class="today" aria-label="Plan für heute"><div class="tdh"><div><h2>Heute</h2><p>${WD[d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}. · Phase: ${ph}</p></div><div class="tdc"><b>${n} / ${items.length}</b><span>${mins ? 'noch ca. ' + mins + ' min' : 'alles geschafft'}</span></div></div>
    <div class="tdbar" aria-hidden="true"><i style="width:${items.length ? n / items.length * 100 : 0}%"></i></div>
    <ul class="tdl">${items.map(it => `<li class="${it.done ? 'done' : ''}"><button type="button" class="tck" data-pl="${it.id}" aria-pressed="${it.done}" ${it.auto ? 'disabled title="Wird automatisch abgehakt"' : ''} aria-label="${it.t} ${it.done ? 'erledigt' : 'offen'}">${it.done ? '✓' : ''}</button><div><b>${it.t}</b> <span class="tmin">${it.min} min</span><br><span class="tnote">${it.note}</span></div>${it.href ? `<a class="tgo" href="${it.href}">${it.link || 'Los'} →</a>` : ''}</li>`).join('')}</ul>
    <p class="tfoot">Grüne Haken bei Originalstil TMSnat, Rechentrainer, Tagesmix und Fakten lernen setzt die Plattform selbst. Den Rest hakst du ab, wenn du ihn gemacht hast.</p></section>`;
}
function home() {
  $('#crumb').textContent = '';
  const tileOf = c => {
    const s = stats[c.id]; const pr = s && s.n ? `${Math.round(s.r / s.n * 100)} %` : '';
    return `<a class="tile${c.id === 'baukasten' ? ' big' : ''}${c.soon ? ' soon' : ''}" href="#${c.id}" style="--t:${c.color}" ${c.color === 'var(--c3)' ? 'data-dark' : ''}><span class="nr">${c.nr}</span><span class="pr">${pr}</span><span class="sym">${c.sym}</span><span><span class="nm">${c.name}</span><br><span class="sh">${c.short}</span></span></a>`;
  };
  const tiles = CHAPTERS.map(tileOf).join(''), ptiles = PCHAPTERS.map(tileOf).join(''), btiles = BCHAPTERS.map(tileOf).join(''), mtiles = MCHAPTERS.map(tileOf).join('');
  const due = duePlan(), done = RTS.days[dayStr()];
  const rtBlock = `<a class="rtbanner" href="#rechentrainer"><span class="sym">∑</span><span><b>Rechentrainer${done ? ' · heute ' + done.min + ' min geschafft' : ' · Tagesplan offen'}</b><br><span>${done ? 'Stark! Morgen geht es weiter. ' : 'Ca. 15 min: Kopfrechnen, ' + (due.length ? due.map(m => m.name).join(', ') : 'gemischte Themen') + ', Formel-Karten. '}${streak()} Tag(e) am Stück.</span></span></a>`;
  const tm = minsOf(TIME.days[dayStr()]);
  const t7 = Array.from({ length: 7 }, (_, k) => { const d = addDays(dayStr(), k - 6); return { d, t: minsOf(TIME.days[d]) }; }), mx = Math.max(TIME.goal, ...t7.map(x => x.t));
  const avg = t7.reduce((s, x) => s + x.t, 0) / 7; let ser = 0; { let d = dayStr(); if (minsOf(TIME.days[d]) < 1) d = addDays(d, -1); while (minsOf(TIME.days[d]) >= 1) { ser++; d = addDays(d, -1); } }
  const stBlock = `<h2>Dein Fortschritt</h2><a class="stcard" href="#statistik" aria-label="Lernstatistik öffnen">
    <div class="stnums"><div><span>Heute</span><b>${Math.round(tm)}<small> / ${TIME.goal} min</small></b></div><div><span>Ø 7 Tage</span><b>${Math.round(avg)}<small> min</small></b></div><div><span>Serie</span><b>${ser}<small> ${ser === 1 ? 'Tag' : 'Tage'}</small></b></div></div>
    <div class="spark" aria-hidden="true">${t7.map((x, i) => `<i style="height:${Math.max(4, x.t / mx * 100)}%"${i === 6 ? ' class="now"' : ''}></i>`).join('')}</div>
    <span class="stgo">Lernstatistik öffnen →</span></a>`;
  const tmt = tmToday(); const tmBlock = `<a class="rtbanner tmb" href="#tagesmix"><span class="sym">★</span><span><b>Tagesmix Chemie · ${tmt.q >= TM_GOAL ? 'heute geschafft' : tmt.q + ' / ' + TM_GOAL + ' Aufgaben'}</b><br><span>${tmt.q >= TM_GOAL ? 'Super! Du kannst freiwillig weitermachen.' : 'Gemischt aus allen Kapiteln, Schwächen und Altfragen öfter'}</span></span></a>`;
  const cdue = cardsDue(); const kBlock = `<a class="rtbanner kb" href="#karten"><span class="sym">Mk</span><span><b>Merkkarten · ${cdue ? cdue + ' fällig' : 'nichts fällig'}</b><br><span>Alle Karten aus Chemie, Physik und Biologie, mit Lernrhythmus: schwere Karten kommen öfter.</span></span></a>`;
  const subj = store.get('subj', 'chemie');
  const SUBJ = [['bio', 'Biologie', 'Bi'], ['chemie', 'Chemie', 'Ch'], ['physik', 'Physik', 'Ph'], ['mathe', 'Quanti/AP', 'Qa']];
  const tabs = `<div class="subj" role="tablist" aria-label="Fach">${SUBJ.map(([id, nm]) => `<button type="button" role="tab" aria-selected="${id === subj}" data-subj="${id}">${nm}</button>`).join('')}</div>`;
  const soon = { physikX: ['Physik', 'Mechanik, Elektrizität, Optik, Wärme, Atom- und Kernphysik: mit Formel-Werkzeugen und langen Textaufgaben im TMSnat-Stil. Kommt, sobald du mir Aufgaben und Textbook schickst.'], bio: ['Biologie', 'Wächst Tag für Tag mit dem, was du gerade lernst: Zelle, Genetik, Stoffwechsel, Organsysteme. Schick mir einfach, was du heute gemacht hast.'] };
  const heroInner = subj === 'chemie' ? `<h1>Chemie verstehen</h1><p>Alle Chemie-Themen aus dem Themenkatalog „Naturwissenschaftliche Kenntnisse“ des TMSnat: bauen, ausprobieren, rechnen. Prozentzahl = deine Trefferquote.</p><div class="tiles">${tiles}</div>` : subj === 'physik' ? `<h1>Physik verstehen</h1><p>Alle Physik-Kapitel aus deinem Textbook: erst verstehen, dann rechnen. Viele Aufgaben haben extra Infos im Text, die du nicht brauchst. Prozentzahl = deine Trefferquote.</p><div class="tiles">${ptiles}</div><p class="muted" style="margin-top:12px">Radioaktivität findest du unter Chemie → Atombau. Die Physik-Aufgaben und Altfragen aus deinem Kurs kommen noch dazu.</p>` : subj === 'mathe' ? `<h1>Quanti & Arithmetisches Problemlösen</h1><p>Formeln verstehen und verändern, Prozent, Proportionalität, Wahrscheinlichkeit. Jede Aufgabe hat einen Rechenweg Schritt für Schritt. „Testniveau“ = so schwer wie im Test.</p><div class="tiles">${mtiles}</div>` : `<h1>Biologie verstehen</h1><p>Wächst Tag für Tag mit deinem Textbook-Stand. Alle Kapitel aus dem Themenkatalog sind schon angelegt, blasse Kacheln kommen, sobald du sie lernst. Prozentzahl = deine Trefferquote.</p><div class="tiles">${btiles}</div>`;
  const NAVS = [['#rechentrainer', '∑', 'Rechentrainer', done ? 'heute erledigt' : streak() + ' Tage Serie', 'var(--c2)'], ['#tagesmix', '★', 'Tagesmix', tmt.q >= TM_GOAL ? 'heute erledigt' : tmt.q + ' / ' + TM_GOAL, 'var(--c5)'], ['#karten', 'Mk', 'Merkkarten', cdue ? cdue + ' fällig' : 'nichts fällig', 'var(--c4)'], ['#baukasten', 'Mb', 'Baukasten', 'Moleküle bauen', '#0b6b4f'], ['#m-mix', 'Qa', 'Quanti & AP', 'Testmodus', 'var(--c1)'], ['#fakten', 'Fl', 'Fakten lernen', flNavSub(), '#7a3e9d'], ['#statistik', '▥', 'Statistik', Math.round(tm) + ' / ' + TIME.goal + ' min heute', '#3b4250']];
  const navBlock = `<nav class="qnav" aria-label="Bereiche">${NAVS.map(([h, sy, nm, sub, col]) => `<a href="${h}" style="--t:${col}"><span class="qs">${sy}</span><span><b>${nm}</b><br><small>${sub}</small></span></a>`).join('')}</nav>`;
  view.innerHTML = planBlock() + navBlock + `<section class="hero">${tabs}${heroInner}</section>
  <p class="muted" style="max-width:65ch">So lernst du am besten: im Kapitel erst <b>Verstehen</b>, dann <b>Werkzeug</b>, dann <b>Üben</b>. Kurz und täglich bringt mehr als selten und lang.</p>` + stBlock;
  view.querySelectorAll('[data-subj]').forEach(b => b.onclick = () => { store.set('subj', b.dataset.subj); home(); });
  view.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { const d = dayStr(), m = Object.assign({}, DPLAN.days[d] || {}); m[b.dataset.pl] = m[b.dataset.pl] ? 0 : 1; DPLAN.days = Object.assign({}, DPLAN.days, { [d]: m }); planSave(); const y = scrollY; home(); scrollTo(0, y); });
}
// ===== Fakten lernen: eigene Zufallspersonen, Stufen, Timer übersteht Neuladen =====
const FL_NAMES = [["Bauer", "Köhler", "Wagner", "Jäger", "Hirte", "Schäfer"], ["Esposito", "Ricci", "Marino", "Gallo", "Costa", "Fontana"], ["Kim", "Park", "Choi", "Jung", "Kang", "Yoon"], ["Wolf", "Fuchs", "Bär", "Luchs", "Dachs", "Hase"], ["Hernández", "Morales", "Castillo", "Romero", "Iglesias", "Serrano"], ["Virtanen", "Korhonen", "Mäkinen", "Nieminen", "Laine", "Heikkinen"], ["Novák", "Dvořák", "Svoboda", "Černý", "Procházka", "Kučera"], ["Apfel", "Birne", "Kirsch", "Pflaume", "Quitte", "Traube"], ["Stein", "Fels", "Kiesel", "Marmor", "Granit", "Schiefer"], ["Yilmaz", "Kaya", "Demir", "Şahin", "Çelik", "Aydın"], ["Hornberger", "Flöter", "Zither", "Lautner", "Orgler", "Paukner"], ["Bernard", "Petit", "Rousseau", "Mercier", "Bonnet", "Chevalier"], ["Sommer", "Winter", "Herbst", "Frühling", "Lenz", "Mai"], ["Andersen", "Nielsen", "Jensen", "Hansen", "Pedersen", "Christensen"], ["Silva", "Santos", "Oliveira", "Pereira", "Ferreira", "Carvalho"], ["König", "Kaiser", "Fürst", "Graf", "Herzog", "Prinz"], ["Ivanov", "Petrov", "Smirnov", "Volkov", "Sokolov", "Popov"], ["Brunnen", "Bach", "Quelle", "Teich", "See", "Meer"], ["O'Brien", "Murphy", "Kelly", "Walsh", "Byrne", "Ryan"], ["Hammer", "Zange", "Säge", "Hobel", "Feile", "Meißel"], ["Nakamura", "Kobayashi", "Yamamoto", "Watanabe", "Takahashi", "Hayashi"], ["Sonne", "Mond", "Stern", "Komet", "Wolke", "Blitz"], ["Papadopoulos", "Kostas", "Ioannou", "Karras", "Makris", "Spanos"], ["Rose", "Tulpe", "Nelke", "Lilie", "Veilchen", "Flieder"], ["Horváth", "Nagy", "Tóth", "Szabó", "Kovács", "Varga"], ["Brot", "Butter", "Käse", "Wurst", "Brezel", "Semmel"], ["De Vries", "Jansen", "Visser", "Smit", "Bakker", "Mulder"], ["Schuster", "Schneider", "Weber", "Gerber", "Färber", "Drechsler"], ["Singh", "Patel", "Sharma", "Gupta", "Kapoor", "Mehta"], ["Löwe", "Tiger", "Panther", "Leopard", "Jaguar", "Puma"], ["Popescu", "Ionescu", "Dumitru", "Stan", "Marin", "Tudor"], ["Feder", "Pinsel", "Tinte", "Kreide", "Griffel", "Papier"], ["Haas", "Huber", "Gruber", "Moser", "Hofer", "Egger"], ["Mantel", "Hut", "Schal", "Stiefel", "Handschuh", "Kragen"], ["Johansson", "Karlsson", "Eriksson", "Larsson", "Olsson", "Persson"], ["Silber", "Gold", "Kupfer", "Eisen", "Zinn", "Blei"], ["Nguyen", "Tran", "Le", "Pham", "Hoang", "Vu"], ["Kessel", "Pfanne", "Topf", "Löffel", "Kelle", "Krug"]];
const FL_JOBS = [[["Optiker", "Optikerin"], ["Augenarzt", "Augenärztin"], ["Hörakustiker", "Hörakustikerin"], ["Orthopäde", "Orthopädin"]], [["Zimmermann", "Zimmerin"], ["Tischler", "Tischlerin"], ["Glaser", "Glaserin"], ["Fliesenleger", "Fliesenlegerin"]], [["Kellner", "Kellnerin"], ["Barkeeper", "Barkeeperin"], ["Sommelier", "Sommelière"], ["Hotelier", "Hotelière"]], [["Banker", "Bankerin"], ["Steuerberater", "Steuerberaterin"], ["Buchhalter", "Buchhalterin"], ["Kassierer", "Kassiererin"]], [["Professor", "Professorin"], ["Bibliothekar", "Bibliothekarin"], ["Archivar", "Archivarin"], ["Dozent", "Dozentin"]], [["Lokführer", "Lokführerin"], ["Busfahrer", "Busfahrerin"], ["Taxifahrer", "Taxifahrerin"], ["Schaffner", "Schaffnerin"]], [["Schwimmer", "Schwimmerin"], ["Bergsteiger", "Bergsteigerin"], ["Boxer", "Boxerin"], ["Radrennfahrer", "Radrennfahrerin"]], [["Imker", "Imkerin"], ["Landwirt", "Landwirtin"], ["Fischwirt", "Fischwirtin"], ["Tierarzt", "Tierärztin"]], [["Journalist", "Journalistin"], ["Lektor", "Lektorin"], ["Schriftsteller", "Schriftstellerin"], ["Übersetzer", "Übersetzerin"]], [["Rettungsschwimmer", "Rettungsschwimmerin"], ["Bademeister", "Bademeisterin"], ["Surflehrer", "Surflehrerin"], ["Segellehrer", "Segellehrerin"]], [["Chemiker", "Chemikerin"], ["Physiker", "Physikerin"], ["Biologe", "Biologin"], ["Astronom", "Astronomin"]], [["Clown", "Clownin"], ["Zauberer", "Zauberin"], ["Akrobat", "Akrobatin"], ["Jongleur", "Jongleurin"]], [["Schlosser", "Schlosserin"], ["Schmied", "Schmiedin"], ["Schweißer", "Schweißerin"], ["Mechaniker", "Mechanikerin"]], [["Friseur", "Friseurin"], ["Kosmetiker", "Kosmetikerin"], ["Stylist", "Stylistin"], ["Visagist", "Visagistin"]], [["Soldat", "Soldatin"], ["Feuerwehrmann", "Feuerwehrfrau"], ["Wachmann", "Wachfrau"], ["Zöllner", "Zöllnerin"]], [["Apotheker", "Apothekerin"], ["Drogist", "Drogistin"], ["Laborant", "Laborantin"], ["Pharmazeut", "Pharmazeutin"]], [["Näher", "Näherin"], ["Modedesigner", "Modedesignerin"], ["Kürschner", "Kürschnerin"], ["Polsterer", "Polsterin"]], [["Postbote", "Postbotin"], ["Kurier", "Kurierin"], ["Spediteur", "Spediteurin"], ["Lagerist", "Lageristin"]], [["Pfarrer", "Pfarrerin"], ["Mönch", "Nonne"], ["Küster", "Küsterin"], ["Organist", "Organistin"]], [["Juwelier", "Juwelierin"], ["Goldschmied", "Goldschmiedin"], ["Uhrmacher", "Uhrmacherin"], ["Graveur", "Graveurin"]], [["Detektiv", "Detektivin"], ["Kommissar", "Kommissarin"], ["Staatsanwalt", "Staatsanwältin"], ["Gutachter", "Gutachterin"]], [["Bauarbeiter", "Bauarbeiterin"], ["Kranführer", "Kranführerin"], ["Baggerfahrer", "Baggerfahrerin"], ["Gerüstbauer", "Gerüstbauerin"]], [["Gitarrist", "Gitarristin"], ["Schlagzeuger", "Schlagzeugerin"], ["Trompeter", "Trompeterin"], ["Komponist", "Komponistin"]], [["Bürgermeister", "Bürgermeisterin"], ["Diplomat", "Diplomatin"], ["Minister", "Ministerin"], ["Botschafter", "Botschafterin"]], [["Destillateur", "Destillateurin"], ["Fleischer", "Fleischerin"], ["Käser", "Käserin"], ["Brauer", "Brauerin"]], [["Pfleger", "Pflegerin"], ["Sanitäter", "Sanitäterin"], ["Physiotherapeut", "Physiotherapeutin"], ["Logopäde", "Logopädin"]], [["Verkäufer", "Verkäuferin"], ["Händler", "Händlerin"], ["Makler", "Maklerin"], ["Auktionator", "Auktionatorin"]], [["Schornsteinfeger", "Schornsteinfegerin"], ["Installateur", "Installateurin"], ["Klempner", "Klempnerin"], ["Heizungsbauer", "Heizungsbauerin"]], [["Astronaut", "Astronautin"], ["Raketentechniker", "Raketentechnikerin"], ["Satellitenforscher", "Satellitenforscherin"], ["Meteorologe", "Meteorologin"]], [["Zoowärter", "Zoowärterin"], ["Hundetrainer", "Hundetrainerin"], ["Reitlehrer", "Reitlehrerin"], ["Tierpfleger", "Tierpflegerin"]], [["Töpfer", "Töpferin"], ["Korbflechter", "Korbflechterin"], ["Steinmetz", "Steinmetzin"], ["Restaurator", "Restauratorin"]], [["Psychologe", "Psychologin"], ["Sozialarbeiter", "Sozialarbeiterin"], ["Pädagoge", "Pädagogin"], ["Seelsorger", "Seelsorgerin"]], [["Bergmann", "Bergfrau"], ["Geologe", "Geologin"], ["Vermesser", "Vermesserin"], ["Sprengmeister", "Sprengmeisterin"]], [["Patissier", "Patissière"], ["Chocolatier", "Chocolatière"], ["Eisverkäufer", "Eisverkäuferin"], ["Caterer", "Catererin"]], [["Youtuber", "Youtuberin"], ["Grafiker", "Grafikerin"], ["Webdesigner", "Webdesignerin"], ["Spieleentwickler", "Spieleentwicklerin"]], [["Platzwart", "Platzwartin"], ["Gebäudereiniger", "Gebäudereinigerin"], ["Fensterputzer", "Fensterputzerin"], ["Pförtner", "Pförtnerin"]], [["Fährmann", "Fährfrau"], ["Lotse", "Lotsin"], ["Leuchtturmwärter", "Leuchtturmwärterin"], ["Werftarbeiter", "Werftarbeiterin"]]];
const FL_EIG = ["privat versichert", "sauer", "wütend", "eitel", "abergläubisch", "tollpatschig", "vergesslich", "eifersüchtig", "überheblich", "bescheiden", "melancholisch", "übermütig", "gesprächig", "wortkarg", "pingelig", "chaotisch", "gutgläubig", "sparsam", "verschwenderisch", "gehässig", "hilflos", "tapfer", "feige", "faul", "fleißig", "gierig", "höflich", "frech", "albern", "ernst", "zappelig", "schläfrig", "hungrig", "verliebt", "gestresst", "entspannt", "beleidigt", "stolz", "unsicher", "selbstbewusst", "pessimistisch", "optimistisch", "ungeduldig", "geduldig", "vornehm", "schlampig", "sportlich", "kränklich", "verwirrt", "wachsam", "romantisch", "sarkastisch", "ehrlich", "listig", "lustlos", "begeistert", "nachdenklich", "vorlaut", "zurückhaltend", "abenteuerlustig", "ordentlich", "gesetzlich versichert", "alleinstehend", "verheiratet", "kinderlos", "tierlieb", "humorvoll", "neidisch", "dankbar", "grimmig", "alleinerziehend", "ledig", "geschieden", "verwitwet", "impulsiv", "kontaktfreudig", "launisch", "schüchtern", "freundlich", "gehemmt", "furchtsam", "temperamentvoll", "konfrontativ", "übermüdet", "durchtrainiert", "schmächtig", "athletisch", "übergewichtig", "hochgewachsen", "breitschultrig", "kleinwüchsig", "blass", "braungebrannt",
  "graue Haare|mit grauen Haaren|hat graue Haare", "Locken|mit Locken|hat Locken", "Stupsnase|mit Stupsnase|hat eine Stupsnase", "Zahnlücke|mit Zahnlücke|hat eine Zahnlücke", "Sommersprossen|mit Sommersprossen|hat Sommersprossen", "Brille|mit Brille|trägt eine Brille", "Tattoo|mit Tattoo|hat ein Tattoo", "Narbe|mit Narbe|hat eine Narbe", "Segelohren|mit Segelohren|hat Segelohren", "Grübchen|mit Grübchen|hat Grübchen", "Glatze|mit Glatze|hat eine Glatze", "Zopf|mit Zopf|trägt einen Zopf"];
const FL_DIAG = ["Sodbrennen", "Heuschnupfen", "Neurodermitis", "Hexenschuss", "Bandscheibenvorfall", "Mittelohrentzündung", "Nasenbluten", "Schlafstörung", "Kreislaufschwäche", "Blinddarmentzündung", "Gallensteine", "Krampfadern", "Tennisarm", "Karpaltunnelsyndrom", "Lungenentzündung", "Blasenentzündung", "Bindehautentzündung", "Zahnfleischentzündung", "Hämorrhoiden", "Fußpilz", "Windpocken", "Masern", "Mumps", "Keuchhusten", "Scharlach", "Röteln", "Grippe", "Gehirnerschütterung", "Schleudertrauma", "Sonnenbrand", "Laktoseintoleranz", "Zöliakie", "Nesselsucht", "Akne", "Warzen", "Herpes", "Kurzsichtigkeit", "Weitsichtigkeit", "Hornhautverletzung", "Schwindel", "Ohnmacht", "Gelbsucht", "Leistenbruch", "Kreuzbandriss", "Knochenbruch", "Verstauchung", "Muskelkater", "Erkältung", "Lebensmittelvergiftung", "Magengeschwür", "Darmgrippe", "Kopfläuse", "Schilddrüsenknoten", "Eisenmangel", "Vitaminmangel", "Höhenangst", "Platzangst", "Stottern", "Schnarchen", "Reisekrankheit"];
const FL_IMG = { 'privat versichert': 'trägt eine Krone', 'wütend': 'explodiert, roter Kopf', 'sauer': 'beißt in eine Zitrone' };
// Stufen: Personen, Lernzeit (min), Ablenkung (min)
const FL_LV = [[6, 9, 30], [9, 9, 30], [9, 7, 30], [9, 5, 30], [12, 8, 50], [12, 6, 50], [15, 8, 50], [15, 6, 50]];
const FL_ATTR = { name: 'Name', age: 'Alter', job: 'Beruf', eig: 'Eigenschaft', diag: 'Diagnose' };
let FLS = store.get('fl', { lvl: 1, hist: [], img: {} });
if (!Array.isArray(FLS.hist)) FLS.hist = []; if (!FLS.img) FLS.img = {}; if (FLS.lvl == null) FLS.lvl = 1;
const flSave = () => { if (FLS.hist.length > 300) FLS.hist = FLS.hist.slice(-300); store.set('fl', FLS); };
let FLR = store.get('flrun', null); // laufende Runde (nur auf diesem Gerät)
const flRunSave = () => store.set('flrun', FLR);
const flImg = w => (FLS.img && FLS.img[w]) || FL_IMG[w] || '';

const FL_DIAG2 = ["Appendizitis", "Cholelithiasis", "Otitis media", "Epistaxis", "Pneumonie", "Zystitis", "Gingivitis", "Varizen", "Dermatitis", "Urtikaria", "Hepatitis", "Gastroenteritis", "Tachykardie", "Bradykardie", "Hyperglykämie", "Hypoglykämie", "Hyperkaliämie", "Hypokaliämie", "Myokarditis", "Perikarditis", "Arthritis", "Spondylose", "Tendinitis", "Neuralgie", "Meningitis", "Enzephalitis", "Laryngitis", "Pharyngitis", "Tonsillitis", "Rhinitis", "Nephritis", "Prostatitis", "Thrombose", "Embolie", "Aneurysma", "Stenose", "Insuffizienz", "Synkope", "Vertigo", "Dyspnoe", "Divertikulitis", "Kolonkarzinom", "Asbestose", "Schlafapnoe", "Lungenemphysem", "Laktoseintoleranz", "Duodenalgeschwür", "Lymphödem", "Hyperlipidämie", "Klappeninsuffizienz", "Pleuraerguss", "Leberzirrhose", "Pankreatitis", "Sarkoidose", "Osteoporose", "Glaukom", "Katarakt", "Psoriasis", "Gicht", "Sinusitis"];
// Wie im Test: Altersgruppen à 3, Namen und Berufe einer Gruppe ähnlich, einige Diagnosen und Eigenschaften doppelt (nie dreifach, nie in derselben Gruppe)
function flAssign(P, pool, key, nd) {
  const vals = shuffle(pool), free = P.map((_, i) => i);
  let v = 0;
  for (let k = 0; k < nd; k++) {
    const a = pick(free), opts = free.filter(i => i !== a && P[i].g !== P[a].g); if (!opts.length) break;
    const b = pick(opts); P[a][key] = P[b][key] = vals[v++];
    free.splice(free.indexOf(a), 1); free.splice(free.indexOf(b), 1);
  }
  free.forEach(i => P[i][key] = vals[v++]);
}
// Begriffe der letzten Runden kommen nicht wieder (FLS.recent, synchronisiert)
const FL_RECENT_N = 4;
function flRecent() { const r = (FLS.recent || []).slice(-FL_RECENT_N), s = new Set(); r.forEach(x => (x || []).forEach(w => s.add(w))); return s; }
function flFresh(pool, need, key, used) { const f = pool.filter(x => !used.has(key(x))); return f.length >= need ? f : f.concat(shuffle(pool.filter(x => !f.includes(x))).slice(0, need - f.length)); }
function flMakeSim(n, lvl, noRecord) {
  const g = n / 3, ages = [], used = flRecent();
  while (ages.length < g) { const a = rnd(19, 79); if (ages.every(x => Math.abs(x - a) >= 4)) ages.push(a); }
  ages.sort((a, b) => a - b);
  const nm = shuffle(flFresh(FL_NAMES, g, x => 'N:' + x[0], used)).slice(0, g), jb = shuffle(flFresh(FL_JOBS, g, x => 'J:' + x[0][0], used)).slice(0, g);
  const P = [];
  for (let k = 0; k < g; k++) {
    const names = shuffle(nm[k]).slice(0, 3), jobs = shuffle(jb[k]).slice(0, 3);
    for (let j = 0; j < 3; j++) { const f = Math.random() < .5 ? 1 : 0; P.push({ g: k, name: names[j], age: ages[k], f, job: jobs[j][f] }); }
  }
  const nd = Math.max(1, Math.round(n / 4)); // 6→2, 9→2, 12→3, 15→4 Doppelungen
  const need = n - nd, eigP = flFresh(FL_EIG, need, x => x, used);
  // ab Stufe 3 Fachbegriffe dazu (inkl. ähnlicher Paare wie Hypertonie/Hypotonie)
  const dpool = lvl >= 3 ? shuffle(flFresh(FL_DIAG, need, x => x, used)).slice(0, 25).concat(shuffle(flFresh(FL_DIAG2, need, x => x, used)).slice(0, 20)) : flFresh(FL_DIAG, need, x => x, used);
  flAssign(P, eigP, 'eig', nd); flAssign(P, dpool, 'diag', nd);
  if (!noRecord) {
    const rec = nm.map(x => 'N:' + x[0]).concat(jb.map(x => 'J:' + x[0][0]), P.map(p => p.eig), P.map(p => p.diag));
    FLS.recent = (FLS.recent || []).concat([[...new Set(rec)]]).slice(-FL_RECENT_N); flSave();
  }
  // selten (ab Stufe 5) steht eine Altersgruppe nicht in aufsteigender Reihenfolge, wie im Kurs beschrieben
  let order = [...Array(g).keys()];
  if (lvl >= 5 && Math.random() < .2) { const i = rnd(0, g - 2), j = g - 1; [order[i], order[j]] = [order[j], order[i]]; }
  return order.flatMap(k => P.filter(p => p.g === k));
}
const flWho = (p, neutral) => neutral ? 'Person' : p.f ? 'Frau' : 'Mann', flArt = (p, neutral) => neutral || p.f ? 'Die' : 'Der';
const flAdj = w => w === 'sauer' ? 'saure' : w.replace(/(\S+)$/, '$1e');
// Eigenschaft: Adjektiv ("launisch") oder Aussehen "Locken|mit Locken|hat Locken"
const flE = (v, m) => { const x = v.split('|'); if (x.length === 1) return m === 'pred' ? 'ist ' + v : v; return m === 'list' ? x[0] : m === 'with' ? x[1] : x[2]; };
const flDesc = (art, v, who, pre = '') => v.includes('|') ? `${art} ${pre}${who} ${flE(v, 'with')}` : `${art} ${pre}${flAdj(v)} ${who}`;
function flQuestions(P, nQ) {
  const Q = [], used = new Set(), ages = [...new Set(P.map(p => p.age))].sort((a, b) => a - b);
  const cnt = pred => P.filter(pred).length;
  const descs = p => {
    const D = [{ use: ['job'], t: `${flArt(p)} ${p.job}` }, { use: ['name'], t: `${p.f ? 'Frau' : 'Herr'} ${p.name}` }];
    for (const key of ['diag', 'eig']) {
      const v = p[key], all = P.filter(x => x[key] === v), sameG = all.filter(x => x.f === p.f);
      const mk = (neutral, pre = '') => key === 'diag' ? `${flArt(p, neutral)} ${pre}${flWho(p, neutral)} mit der Diagnose ${v}` : flDesc(flArt(p, neutral), v, flWho(p, neutral), pre);
      if (all.length === 1) D.push({ use: [key], t: mk(Math.random() < .5) });
      else {
        if (sameG.length === 1) D.push({ use: [key], t: mk(false), g: 1 }); // nur über das Geschlecht eindeutig
        const older = p.age === Math.max(...all.map(x => x.age));
        D.push({ use: [key, 'age'], t: key === 'diag' ? `Die ${older ? 'ältere' : 'jüngere'} der beiden Personen mit der Diagnose ${v}` : v.includes('|') ? `Die ${older ? 'ältere' : 'jüngere'} der beiden Personen ${flE(v, 'with')}` : `Die ${older ? 'ältere' : 'jüngere'} der beiden ${flAdj(v)}n Personen`, rel: 1 });
      }
    }
    if (cnt(x => x.eig === p.eig && x.diag === p.diag) === 1 && cnt(x => x.diag === p.diag) > 1) D.push({ use: ['eig', 'diag'], t: p.eig.includes('|') ? `${flArt(p)} ${flWho(p)} ${flE(p.eig, 'with')} und der Diagnose ${p.diag}` : `${flArt(p)} ${flAdj(p.eig)} ${flWho(p)} mit der Diagnose ${p.diag}` });
    if (cnt(x => x.age === p.age && x.f === p.f) === 1) D.push({ use: ['age'], t: `${flArt(p)} ca. ${p.age}-jährige ${flWho(p)}` });
    return D;
  };
  const optsFor = (p, attr, gend) => {
    const fmtV = v => attr === 'age' ? `ca. ${v} Jahre` : attr === 'eig' ? flE(v, 'pred') : v, right = fmtV(p[attr]);
    if (attr === 'age') { const o = ages.map(fmtV); return o.length >= 3 ? { o: shuffle(o).slice(0, 5).concat([]), right } : null; }
    // Falsche Antworten: erst aus derselben Gruppe und von „Doppelgängern“, dann aus dem Rest des Sets
    const near = shuffle(P.filter(x => x !== p && (x.g === p.g || x.diag === p.diag || x.eig === p.eig))).map(x => fmtV(x[attr]));
    const rest = shuffle(P.filter(x => x !== p)).map(x => fmtV(x[attr]));
    let pool = [...new Set(near.concat(rest))].filter(v => v !== right);
    // Beruf verrät das Geschlecht: bei „Patient/Herr“ nur männliche Berufe als Auswahl (sonst zu leicht)
    if (attr === 'job' && gend) { const g = pool.filter(v => P.some(x => x.job === v && x.f === p.f)); if (g.length >= 4) pool = g; }
    return pool.length >= 4 ? { o: shuffle([right].concat(pool.slice(0, 4))), right } : null;
  };
  const stem = (d, attr) => attr === 'job' ? `${d.t} ist von Beruf …` : attr === 'diag' ? `${d.t} hat die Diagnose …` : attr === 'eig' ? `${d.t} …` : attr === 'age' ? `${d.t} ist …` : `${d.t} heißt …`;
  const W = { job: 3, diag: 3, eig: 3, name: 3, age: 2 };
  const ord = shuffle(P); // jede Person ungefähr gleich oft
  for (let t = 0; t < 800 && Q.length < nQ; t++) {
    const p = ord[t % ord.length], D = descs(p);
    // Fallen (älter/jünger, nur übers Geschlecht eindeutig) kommen gezielt öfter
    const d = Math.random() < .45 && D.some(x => x.rel || x.g) ? pick(D.filter(x => x.rel || x.g)) : pick(D);
    const free = Object.keys(W).filter(a => !d.use.includes(a)).flatMap(a => Array(W[a]).fill(a));
    const attr = pick(free), key = P.indexOf(p) + '|' + attr;
    if (used.has(key)) continue;
    const op = optsFor(p, attr, !/^Die (ältere|jüngere|\S+ Person|Person)|Person /.test(d.t)); if (!op) continue;
    used.add(key);
    Q.push({ q: stem(d, attr), o: op.o, a: op.o.indexOf(op.right), attr, who: P.indexOf(p), trap: d.rel ? 'alt' : d.g ? 'sex' : '' });
  }
  return Q;
}
function flStart() {
  const L = FL_LV[FLS.lvl], P = flMakeSim(L[0], FLS.lvl), nQ = Math.round(20 * L[0] / 15);
  FLR = { lvl: FLS.lvl, P, Q: flQuestions(P, nQ), phase: 'learn', t0: Date.now(), learn: L[1] * 60, wait: L[2] * 60, ans: [], qT: Math.round(7 * 60 * nQ / 20) };
  flRunSave();
}
function flView() {
  $('#crumb').textContent = 'Fakten lernen';
  const L = FL_LV[FLS.lvl];
  view.innerHTML = `<div class="chap-h"><div class="mini" style="--t:var(--c5)">Fl</div><div><h1>Fakten lernen</h1><p>Personen einprägen, ablenken lassen, dann abfragen. Täglich eine Runde, die Stufe steigt mit dir.</p></div></div>
    <div id="flmain"></div>
    <h2>Dein Verlauf</h2><div id="flhist"></div>
    <details class="th"><summary>So verbildlichst du (Loci-Methode)</summary><div>
      <ol><li><b>5 feste Räume, je 3 feste Plätze.</b> Ein Raum pro Altersgruppe, immer in derselben Reihenfolge betreten (jüngste Gruppe = Raum 1). In jedem Raum 3 feste Plätze, z. B. Bett, Sofa, Schrank oder Badewanne. Die Person liegt, sitzt oder hockt dort. So weißt du später „älter/jünger“, ohne die Zahl zu kennen.</li>
      <li><b>Alter:</b> Die genaue Zahl brauchst du nicht. In der Abfrage kommen nur die Altersgruppen vor, die es im Set gibt. Wichtig ist nur der Raum. Prüf am Anfang kurz, ob die Gruppen wirklich aufsteigend sortiert sind, und sortiere sonst selbst.</li>
      <li><b>Eine Szene pro Person, alle Fakten verknüpft.</b> Aus dem Namen wird oft ein Klangbild (Fink = Vogel, Rossi = Ross), der Beruf zeigt sich über Werkzeug oder Kleidung, die Eigenschaft als Geste oder Gesicht, die Diagnose sichtbar am Körper. Am besten hängt alles zusammen: Wenn dir ein Teil einfällt, kommt der Rest mit.</li>
      <li><b>Geschlecht ins Bild.</b> Übertriebene Merkmale (dicker Schnurrbart, lange Wimpern). In der Abfrage heißt es oft „Patient“ oder „Patientin“: Das entscheidet dann, wer gemeint ist.</li>
      <li><b>Ähnliches unterscheiden.</b> Namen und Berufe einer Gruppe sind absichtlich ähnlich (gleiches Land, gleiche Branche). Bau gezielt den Unterschied ins Bild. Bei Fachbegriffen ein Klangbild nehmen (Hypo = Nilpferd, Hyper = Rakete). Du musst das Wort nur wiedererkennen, nicht aufschreiben.</li>
      <li><b>Doppelte Diagnosen und Eigenschaften.</b> Zwei Personen können dasselbe haben, nie drei. Dann fragt der Test „die jüngere Person mit …“ oder „die Patientin mit …“. Dafür brauchst du Raum und Geschlecht.</li>
      <li><b>Die drei im Raum spielen zusammen</b> (streiten, tanzen, lachen). Je verrückter, lauter und emotionaler, desto besser. Nimm den ersten Einfall, nicht den perfekten.</li>
      <li><b>Nach dem Einprägen</b> alle Räume 1–2-mal im Kopf durchgehen. <b>Notfall-Tipp:</b> Wird die Zeit knapp, lieber die vorletzte Person richtig als die letzten zwei halb. Viele Fragen zur letzten Person löst du dann übers Ausschlussprinzip.</li></ol>
      <p class="muted">Nach jeder Runde zeigt dir die Auswertung die Fehler pro Raum. Fehlen vor allem die letzten Räume, ist es ein Zeitproblem. Verteilen sich die Fehler, ist es ein Erinnerungsproblem.</p></div></details>
    <details class="th"><summary>Meine Bilderliste</summary><div id="flimg"></div></details>
    <details class="th"><summary>Stufen</summary><div><table class="tbl"><tr><th>Stufe</th><th>Personen</th><th>Lernzeit</th><th>Ablenkung</th></tr>${FL_LV.map((l, i) => `<tr${i === FLS.lvl ? ' style="font-weight:700"' : ''}><td>${i}</td><td>${l[0]}</td><td>${l[1]} min</td><td>${l[2]} min</td></tr>`).join('')}</table>
      <p>Aufstieg: an <b>3 verschiedenen Tagen ≥ 80 %</b> auf deiner Stufe. Unter <b>60 %</b> geht es eine Stufe zurück. Im Test: 15 Personen, 6 min Lernzeit, dazwischen 50 min Textverständnis. Die Pause ist darum nie kürzer als 30 min.</p></div></details>`;
  flMain(); flHist(); flImgView();
}
let flTimer = null;
function flMain() {
  clearInterval(flTimer);
  const el = $('#flmain'); if (!el) return;
  const L = FL_LV[FLS.lvl];
  if (!FLR) {
    el.innerHTML = `<div class="box"><p><b>Stufe ${FLS.lvl}:</b> ${L[0]} Personen, ${L[1]} min einprägen, ${L[2]} min Ablenkung, dann ${Math.round(20 * L[0] / 15)} Fragen.</p>
      <p class="muted">Nach dem Einprägen werden die Personen verdeckt und du landest im Rechentrainer. Die Abfrage öffnet sich erst nach der Pause. Der Timer läuft weiter, auch wenn du die Seite wechselst, neu lädst oder schließt.</p>
      <button class="btn a" type="button" id="flgo">Runde starten</button></div>`;
    $('#flgo').onclick = () => { flStart(); flMain(); };
    return;
  }
  const now = Date.now(), el0 = (now - FLR.t0) / 1000;
  if (FLR.phase === 'learn') {
    const rest = FLR.learn - el0;
    if (rest <= 0) { FLR.phase = 'wait'; FLR.t1 = FLR.t0 + FLR.learn * 1000; flRunSave(); return flToDistract(); }
    const groups = [...new Set(FLR.P.map(p => p.g))];
    const hints = FLR.lvl <= 2 && store.get('flhint', false);
    el.innerHTML = `<div class="box"><div class="row" style="justify-content:space-between"><b>Einprägen</b><span class="cdown" id="flcd">${mmss(rest)}</span></div>
      ${groups.map(g => `<table class="tbl fltbl">${FLR.P.filter(p => p.g === g).map(p => `<tr><td><b>${esc(p.name)}:</b> <span style="white-space:nowrap">ca. ${p.age} Jahre</span>, ${esc(p.job)}, ${esc(flE(p.eig, 'list'))} – ${esc(p.diag)}${hints ? `<div class="flh">${[p.eig, p.diag].map(w => flImg(w) ? esc(w) + ': ' + esc(flImg(w)) : '').filter(Boolean).join(' · ')}</div>` : ''}</td></tr>`).join('')}</table>`).join('')}
      ${FLR.lvl <= 2 ? `<label class="row muted" style="flex-wrap:nowrap"><input type="checkbox" id="flhint" ${hints ? 'checked' : ''}> Bild-Vorschläge aus meiner Bilderliste einblenden (nur auf den ersten Stufen; besser: eigener erster Einfall)</label>` : ''}
      <button class="btn" type="button" id="flend">Fertig eingeprägt</button></div>`;
    const hb = $('#flhint'); if (hb) hb.onchange = () => { store.set('flhint', hb.checked); flMain(); };
    $('#flend').onclick = () => { FLR.phase = 'wait'; FLR.t1 = Date.now(); FLR.used = Math.round((FLR.t1 - FLR.t0) / 1000); flRunSave(); flToDistract(); };
    flTimer = setInterval(() => { const r = FLR.learn - (Date.now() - FLR.t0) / 1000; const c = $('#flcd'); if (!c || r <= 0) { clearInterval(flTimer); if (r <= 0) flMain(); return; } c.textContent = mmss(r); }, 500);
    return;
  }
  if (FLR.phase === 'wait') {
    const rest = FLR.wait - (now - FLR.t1) / 1000;
    if (rest <= 0) { FLR.phase = 'quiz'; FLR.t2 = Date.now(); flRunSave(); return flMain(); }
    el.innerHTML = `<div class="box"><div class="row" style="justify-content:space-between"><b>Ablenkung</b><span class="cdown" id="flcd">${mmss(rest)}</span></div>
      <p><b>Zuerst 1–2 Minuten:</b> Geh alle Räume noch einmal im Kopf durch, Person für Person. Das machst du im Test auch, während die Hefte eingesammelt werden. Es bringt mehrere Punkte.</p><p>Danach mindestens bis zum Ende der Pause etwas ganz anderes machen, am besten Rechentrainer, so wie im Test (dort kommt Textverständnis, 50 min). Die Personen bleiben verdeckt.</p>
      <div class="row"><a class="btn a" href="#rechentrainer">Rechentrainer</a><a class="btn" href="#tagesmix">Tagesmix</a></div>
      <p class="muted" style="margin-top:12px">Die Abfrage öffnet sich erst, wenn die Pause um ist, auch wenn du die Seite zwischendurch schließt. Oben in der Leiste siehst du die Restzeit. <button class="btn sm" type="button" id="flstop">Runde abbrechen</button></p></div>`;
    $('#flstop').onclick = () => { if (!confirm('Runde wirklich abbrechen? Sie zählt dann nicht.')) return; FLR = null; flRunSave(); flMain(); flBar(); };
    flTimer = setInterval(() => { const r = FLR.wait - (Date.now() - FLR.t1) / 1000; const c = $('#flcd'); if (!c || r <= 0) { clearInterval(flTimer); if (r <= 0 && c) flMain(); return; } c.textContent = mmss(r); }, 1000);
    return;
  }
  if (FLR.phase === 'quiz') {
    const i = FLR.ans.length, q = FLR.Q[i];
    if (!q) return flFinish();
    const rest = FLR.qT - (now - FLR.t2) / 1000;
    el.innerHTML = `<div class="qcard"><div class="row" style="justify-content:space-between"><b>Frage ${i + 1} von ${FLR.Q.length}</b><span class="cdown${rest < 0 ? ' over' : ''}" id="flcd">${rest >= 0 ? mmss(rest) : '+' + mmss(-rest)}</span></div>
      <div class="q">${esc(q.q)}</div><div class="opts">${q.o.map((o, k) => `<button type="button" data-i="${k}"><b>${'ABCDE'[k]}</b><span>${esc(o)}</span></button>`).join('')}</div></div>`;
    el.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; FLR.ans.push(+b.dataset.i); flRunSave(); flMain(); };
    flTimer = setInterval(() => { const r = FLR.qT - (Date.now() - FLR.t2) / 1000; const c = $('#flcd'); if (!c) return clearInterval(flTimer); c.textContent = r >= 0 ? mmss(r) : '+' + mmss(-r); c.classList.toggle('over', r < 0); }, 500);
  }
}
function flDiag(room, rq, used, learn) {
  // Kurs-Tipp: Zeitproblem oder Erinnerungsproblem?
  const k = room.length, rate = r => rq[r] ? room[r] / rq[r] : 0, late = rate(k - 1), early = room.slice(0, k - 1).reduce((s, e) => s + e, 0) / Math.max(1, rq.slice(0, k - 1).reduce((s, e) => s + e, 0));
  if (room.every(e => !e)) return 'Kein Fehler, kein Raum fällt ab.';
  if (late >= .5 && late > early + .25) return 'Die letzten Personen fehlen dir: eher ein Zeitproblem. Nimm den ersten Einfall, wiederhole während des Einprägens weniger.';
  if (used < learn * .8) return 'Du warst früh fertig, aber Fehler verteilen sich: eher ein Erinnerungsproblem. Nutze die Zeit für lautere, verrücktere Bilder oder wiederhole am Ende jedes Raums kurz.';
  return 'Fehler verteilen sich über die Räume: eher ein Erinnerungsproblem. Mach die Bilder eindrücklicher und verknüpfe alle Fakten einer Person in einer Szene.';
}
window.__fl = { FL_LV, flMakeSim, flQuestions };
const flNavSub = () => FLR ? 'Runde läuft' : FLS.hist.some(h => !h.early && dayStr(new Date(h.ts)) === dayStr()) ? 'heute erledigt' : 'Stufe ' + FLS.lvl;
function flToDistract() {
  clearInterval(flTimer); toast(`Personen verdeckt. Jetzt ${Math.round(FLR.wait / 60)} min Ablenkung: Rechentrainer.`); go('rechentrainer'); flBar();
}
// Leiste auf allen Seiten: Restzeit der Ablenkung, dann Link zur Abfrage
function flBar() {
  let b = document.getElementById('flbar');
  const show = FLR && (FLR.phase === 'wait' || FLR.phase === 'quiz') && location.hash !== '#fakten';
  if (!show) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('a'); b.id = 'flbar'; b.href = '#fakten'; document.body.appendChild(b); }
  const rest = FLR.phase === 'wait' ? FLR.wait - (Date.now() - FLR.t1) / 1000 : 0;
  b.classList.toggle('ready', rest <= 0);
  b.textContent = rest > 0 ? `Fakten lernen: Ablenkung noch ${mmss(rest)}` : 'Fakten lernen: Abfrage ist bereit →';
  if (rest <= 0 && FLR.phase === 'wait' && !flBar.told) { flBar.told = 1; toast('Pause vorbei: Fakten-Abfrage ist bereit.'); }
}
setInterval(flBar, 1000); addEventListener('hashchange', flBar); setTimeout(flBar, 300);
function flDaysOk(lvl) { return new Set(FLS.hist.filter(h => h.lvl === lvl && !h.early && h.pct >= 80).map(h => dayStr(new Date(h.ts)))).size; }
function flFinish() {
  const R = FLR, n = R.Q.length, ok = R.Q.filter((q, i) => R.ans[i] === q.a).length, pct = Math.round(ok / n * 100);
  const err = {}; R.Q.forEach((q, i) => { if (R.ans[i] !== q.a) err[q.attr] = (err[q.attr] || 0) + 1; });
  const qsec = Math.round((Date.now() - R.t2) / 1000);
  const ages = [...new Set(R.P.map(p => p.age))].sort((a, b) => a - b), room = Array(ages.length).fill(0), rq = Array(ages.length).fill(0);
  R.Q.forEach((q, i) => { const r = ages.indexOf(R.P[q.who].age); rq[r]++; if (R.ans[i] !== q.a) room[r]++; });
  const trapErr = R.Q.filter((q, i) => q.trap && R.ans[i] !== q.a).length, trapN = R.Q.filter(q => q.trap).length;
  FLS.hist.push({ ts: Date.now(), lvl: R.lvl, n, ok, pct, err, room, early: R.early ? 1 : 0, qsec, used: R.used || R.learn, pause: Math.round(((R.t2 || Date.now()) - R.t1) / 60000) });
  let msg = '';
  if (!R.early && R.lvl === FLS.lvl) {
    if (pct < 60 && FLS.lvl > 0) { FLS.lvl--; msg = `Unter 60 %: Weiter mit Stufe ${FLS.lvl}, dort festigen.`; }
    else if (pct >= 80 && flDaysOk(FLS.lvl) >= 3 && FLS.lvl < FL_LV.length - 1) { FLS.lvl++; msg = `3 Tage über 80 %: Aufstieg auf Stufe ${FLS.lvl}!`; }
    else if (pct >= 80) msg = `Über 80 %! Tage mit über 80 % auf dieser Stufe: ${flDaysOk(FLS.lvl)} von 3.`;
  }
  flSave();
  const wrong = R.Q.map((q, i) => ({ q, i })).filter(x => R.ans[x.i] !== x.q.a);
  FLR = null; flRunSave();
  $('#flmain').innerHTML = `<div class="box"><h2 style="margin-top:0">${ok} von ${n} richtig (${pct} %)</h2>${msg ? `<p><b>${msg}</b></p>` : ''}${R.early ? '<p class="muted">Früh abgefragt: zählt als Übung, nicht für die Stufe.</p>' : ''}
    <p class="muted">Abfragezeit ${mmss(qsec)} (Ziel ${mmss(R.qT)}).${trapN ? ` Fallen (älter/jünger, nur übers Geschlecht eindeutig): ${trapN - trapErr} von ${trapN} richtig.` : ''}</p>
    <p><b>Fehler pro Raum</b> (Raum 1 = jüngste Gruppe): ${room.map((e, r) => `Raum ${r + 1}: ${e}/${rq[r]}`).join(' · ')}</p>
    <p class="muted">${flDiag(room, rq, R.used || R.learn, R.learn)}</p>
    ${wrong.length ? `<p><b>Das war falsch:</b></p>${wrong.map(({ q, i }) => { const p = R.P[q.who]; return `<div class="flw"><div>${esc(q.q)}</div><div>Deine Antwort: <s>${esc(q.o[R.ans[i]])}</s> · richtig: <b>${esc(q.o[q.a])}</b></div><div class="muted">${esc(p.name)}, ca. ${p.age}, ${esc(p.job)}, ${esc(flE(p.eig, 'list'))} – ${esc(p.diag)}</div></div>`; }).join('')}` : '<p>Alles richtig. Stark!</p>'}
    <details class="th"><summary>Alle Personen dieser Runde</summary><div><table class="tbl fltbl">${R.P.map(p => `<tr><td><b>${esc(p.name)}</b></td><td>ca. ${p.age}</td><td>${esc(p.job)}, ${esc(flE(p.eig, 'list'))} – ${esc(p.diag)}</td></tr>`).join('')}</table></div></details>
    <button class="btn a" type="button" id="flagain">Neue Runde</button></div>`;
  $('#flagain').onclick = () => { flMain(); };
  flHist();
}
function flHist() {
  const el = $('#flhist'); if (!el) return;
  const H = FLS.hist.filter(h => !h.early);
  if (!H.length) { el.innerHTML = '<p class="muted">Noch keine Runde. Hier siehst du danach deine Trefferquote pro Tag und welche Merkmale du am häufigsten vergisst.</p>'; return; }
  const last = H.slice(-14), err = {}; H.slice(-10).forEach(h => Object.entries(h.err || {}).forEach(([k, v]) => err[k] = (err[k] || 0) + v));
  const mx = Math.max(1, ...Object.values(err));
  el.innerHTML = `<div class="stnums"><div><span>Stufe</span><b>${FLS.lvl}</b></div><div><span>Letzte Runde</span><b>${last[last.length - 1].pct}<small> %</small></b></div><div><span>Tage ≥ 80 %</span><b>${flDaysOk(FLS.lvl)}<small> / 3</small></b></div></div>
    <div class="spark flspark" aria-label="Trefferquote der letzten Runden">${last.map(h => `<i style="height:${Math.max(4, h.pct)}%" title="${h.pct} %"></i>`).join('')}</div>
    <p><b>Fehler nach Merkmal</b> (letzte 10 Runden):</p><div class="dtbars">${Object.keys(FL_ATTR).map(k => `<div><span>${FL_ATTR[k]}</span><i style="width:${(err[k] || 0) / mx * 100}%"></i><b>${err[k] || 0}</b></div>`).join('')}</div>
    <table class="tbl"><tr><th>Datum</th><th>Stufe</th><th>Ergebnis</th></tr>${H.slice(-8).reverse().map(h => `<tr><td>${new Date(h.ts).toLocaleDateString('de-DE')}</td><td>${h.lvl}</td><td>${h.ok}/${h.n} (${h.pct} %)</td></tr>`).join('')}</table>`;
}
function flImgView() {
  const el = $('#flimg'); if (!el) return;
  const words = [...new Set(Object.keys(FL_IMG).concat(Object.keys(FLS.img || {})))].sort((a, b) => a.localeCompare(b, 'de'));
  el.innerHTML = `<p class="muted">Ein festes Bild pro Wort, immer dasselbe. Vorschläge kannst du überschreiben, eigene Wörter hinzufügen.</p>
    <div class="flimgl">${words.map(w => `<label><span>${esc(w)}</span><input type="text" data-w="${esc(w)}" value="${esc(flImg(w))}" placeholder="dein Bild"></label>`).join('')}</div>
    <div class="row"><input type="text" id="flnw" placeholder="Neues Wort, z. B. sauer"><input type="text" id="flni" placeholder="Bild, z. B. Zitrone"><button class="btn sm" type="button" id="fladd">Hinzufügen</button></div>`;
  el.addEventListener('change', e => { const t = e.target.closest('[data-w]'); if (!t) return; FLS.img[t.dataset.w] = t.value.trim(); flSave(); });
  $('#fladd').onclick = () => { const w = $('#flnw').value.trim(), i = $('#flni').value.trim(); if (!w) return; FLS.img[w] = i; flSave(); flImgView(); };
}

const TOOLS = {
  atombau: [['Periodensystem (Hauptgruppen)', b => toolPSE(b, false)]],
  bindung: [['Bindungs-Check: zwei Elemente wählen', b => toolPSE(b, true)]],
  rechnen: [['Molmassen-Rechner', toolMolmass]],
  saeure: [['Merkkarten: Säuren, Puffer, Titration', toolCards('saeure')], ['Säure-Base-Reaktion bauen', toolAcidBase], ['pH-Skala', toolPH]],
  redox: [['Merkkarten: Redox & Elektrochemie', toolCards('redox')], ['Spannungsreihe & galvanisches Element', toolGalv]],
  organik: [['Merkkarten: Gruppen, Namen, Geometrie', toolCards('organik')], ['Zum Molekül-Baukasten', b => { b.innerHTML = '<p>Im Baukasten baust du jede Kette mit Seitengruppen und funktionellen Gruppen und siehst sofort Name, Stoffklasse und Erklärung.</p><a class="btn a" href="#baukasten" style="display:inline-flex;align-items:center;text-decoration:none">Baukasten öffnen</a>'; }]],
  bio: [['Merkkarten: Zucker, Aminosäuren, Fette', toolCards('bio')], ['Peptid-Baukasten', toolPeptide], ['Fett-Baukasten (Triglycerid)', toolFat], ['Zucker & Aminosäuren als Moleküle', b => { b.innerHTML = '<p>Glucose, Fructose, Glycin, Alanin, Serin, Milchsäure, Pyruvat und Fettsäuren kannst du im Baukasten unter „Beispiel laden“ öffnen und verändern.</p><a class="btn a" href="#baukasten" style="display:inline-flex;align-items:center;text-decoration:none">Baukasten öffnen</a>'; }]]
};
function chapter(id) {
  const c = chInfo(id) || (['rechentrainer', 'statistik', 'tagesmix', 'karten', 'fakten'].includes(id) ? {} : null); if (!c) return home();
  if (id === 'fakten') { flView(); return; }
  $('#crumb').textContent = c.name;
  const headerHTML = `<div class="chap-h"><div class="mini" style="--t:${c.color};${c.color === 'var(--c3)' ? 'color:#15181d' : ''}">${c.sym}</div><div><h1>${c.name}</h1><p>${c.short}</p></div></div>`;
  if (id === 'statistik') { statsView(); return; }
  if (id === 'karten') { kartenView(); return; }
  if (id === 'tagesmix') { $('#crumb').textContent = 'Tagesmix'; tagesmixView(); return; }
  if (id === 'rechentrainer') {
    $('#crumb').textContent = 'Rechentrainer';
    view.innerHTML = `<div class="chap-h"><div class="mini" style="--t:var(--c2)">∑</div><div><h1>Rechentrainer</h1><p>Mathe für den TMSnat: täglich kurz, mit Zeitziel, nach der Formelsammlung</p></div></div><div id="rtv"></div>`;
    trainerView($('#rtv')); return;
  }
  if (id === 'baukasten') {
    view.innerHTML = headerHTML + '<div id="bv"></div>'; builderView($('#bv')); return;
  }
  if (id === 'p-mix') {
    view.innerHTML = headerHTML + '<p style="max-width:65ch">Physik-Aufgaben aus allen Kapiteln durcheinander, wie im Test. Altfragen-Themen kommen öfter.</p><div id="pm"></div>';
    const byCh = Object.keys(PSOURCES).map(ch => ({ label: chInfo(ch).name, gen: srGen(ch, PSOURCES[ch]), ch }));
    const alts = []; Object.entries(PSOURCES).forEach(([ch, list]) => list.forEach(s => { if (s.alt) alts.push({ label: s.label, gen: s.gen, ch }); }));
    byCh.push({ label: 'Altfragen Physik', gen: () => { const s = srPick(alts, x => x.ch + '|' + x.label); const q = s.gen(); q.alt = 1; q.ch = s.ch; q._k = s.ch + '|' + s.label; return q; }, alt: 1, hide: 1, ch: 'p-mix' });
    practice($('#pm'), byCh, 'p-mix'); return;
  }
  if (id === 'b-mix') {
    view.innerHTML = headerHTML + '<p style="max-width:65ch">Biologie-Aufgaben aus allen Kapiteln, die du schon gelernt hast, durcheinander. Altfragen-Themen kommen öfter.</p><div id="pm"></div>';
    const byCh = Object.keys(BSOURCES).map(ch => ({ label: chInfo(ch).name, gen: srGen(ch, BSOURCES[ch]), ch }));
    const alts = []; Object.entries(BSOURCES).forEach(([ch, list]) => list.forEach(s => { if (s.alt) alts.push({ label: s.label, gen: s.gen, ch }); }));
    byCh.push({ label: 'Altfragen Biologie', gen: () => { const s = srPick(alts, x => x.ch + '|' + x.label); const q = s.gen(); q.alt = 1; q.ch = s.ch; q._k = s.ch + '|' + s.label; return q; }, alt: 1, hide: 1, ch: 'b-mix' });
    practice($('#pm'), byCh, 'b-mix'); return;
  }
  if (id === 'm-tmsnat') {
    view.innerHTML = headerHTML + '<p style="max-width:65ch">Quanti-Aufgaben im Stil der offiziellen TMSnat-Lernplattform, in eigenen Worten und mit neuen Zahlen. Falsche kommen nach ein paar Minuten wieder. Stell oben rechts den Timer ein: im Test hast du 2,5 Minuten pro Aufgabe.</p><div id="pm"></div>';
    practice($('#pm'), [MSOURCES['m-quantitext'][0]].map(s => ({ label: s.label, gen: srGen('m-tmsnat', [s]), ch: 'm-tmsnat' })), 'm-tmsnat'); return;
  }
  if (id === 'm-mix') {
    view.innerHTML = headerHTML + '<p style="max-width:65ch">Quanti- und AP-Aufgaben aus allen Kapiteln durcheinander, wie im Test. Stell oben rechts den Timer ein und übe unter Zeitdruck.</p><div id="pm"></div>';
    const byCh = Object.keys(MSOURCES).filter(ch => ch !== 'm-strategie').map(ch => ({ label: chInfo(ch).name, gen: srGen(ch, MSOURCES[ch]), ch }));
    practice($('#pm'), byCh, 'm-mix'); return;
  }
  if (id === 'mix') {
    view.innerHTML = headerHTML + '<p style="max-width:65ch">Aufgaben aus allen Kapiteln durcheinander – so wie im Test. Wähle oben ein Kapitel, wenn du gezielt üben willst.</p><div id="pm"></div>';
    const all = []; Object.entries(SOURCES).forEach(([ch, list]) => list.forEach(s => all.push({ label: s.label, gen: s.gen, ch })));
    const byCh = Object.keys(SOURCES).map(ch => ({ label: CHAPTERS.find(x => x.id === ch).name, gen: srGen(ch, SOURCES[ch]), ch }));
    const alts = [];
    Object.values(SOURCES).forEach((list, k) => list.forEach(s => { if (s.alt) alts.push({ label: s.label, gen: s.gen, ch: Object.keys(SOURCES)[k], alt: 1 }); }));
    if (alts.length) byCh.push({ label: 'Altfragen aller Kapitel', gen: () => { const s = srPick(alts, x => x.ch + '|' + x.label); const q = s.gen(); q.ch = s.ch; q._k = s.ch + '|' + s.label; return q; }, alt: 1, hide: 1, ch: 'mix' });
    practice($('#pm'), byCh, 'mix'); return;
  }
  const th = THEORY[id] || [], tools = (TOOLS[id] || []).slice();
  if (!tools.some(t => /^Merkkarten/.test(t[0])) && deckOf(id).length) tools.unshift([`Merkkarten (${deckOf(id).length})`, toolCards(id)]);
  view.innerHTML = headerHTML + `<nav class="sec"><a href="#${id}" data-go="v">Verstehen</a>${tools.length ? `<a href="#${id}" data-go="w">Werkzeug</a>` : ''}<a href="#${id}" data-go="u">Üben</a></nav>
    <section id="s-v"><h2>Verstehen</h2>${th.map(([t, h], i) => `<details class="th" ${i === 0 ? 'open' : ''}><summary>${t}</summary><div>${h}</div></details>`).join('')}</section>
    ${tools.length ? `<section id="s-w"><h2>Werkzeug</h2>${tools.map(([t], i) => `<h3>${t}</h3><div class="box" id="tool${i}"></div>`).join('')}</section>` : ''}
    <section id="s-u"><h2>Üben</h2><div id="pr"></div></section>`;
  view.querySelector('nav.sec').addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault(); $('#s-' + a.dataset.go).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  tools.forEach(([, fn], i) => fn($('#tool' + i)));
  const src = SOURCES[id] || PSOURCES[id] || BSOURCES[id] || MSOURCES[id];
  if (src) practice($('#pr'), src, id); else $('#pr').innerHTML = '<p class="muted">Aufgaben kommen, sobald du dieses Kapitel gelernt hast.</p>';
}
let curPage = (location.hash.slice(1) || 'start');
function route() {
  const h = curPage;
  if (h === 'start') home(); else chapter(h);
  const back = $('#backbtn'); if (back) back.hidden = h === 'start';
  if (h !== 'start') { const b = document.createElement('div'); b.className = 'backrow'; b.innerHTML = '<button class="btn p" type="button" data-nav="start">← Zurück zum Hauptmenü</button>'; view.appendChild(b); }
  chNext(h);
  window.scrollTo(0, 0);
}
// Vor/Weiter zwischen den Themen eines Fachs (ohne Umweg übers Hauptmenü)
function chNext(h) {
  document.getElementById('chnext')?.remove();
  const list = [CHAPTERS, PCHAPTERS, BCHAPTERS, MCHAPTERS].map(L => L.filter(c => !c.soon && c.id !== 'baukasten')).find(L => L.some(c => c.id === h));
  if (!list || list.length < 2) return;
  const i = list.findIndex(c => c.id === h), nx = list[(i + 1) % list.length], pv = list[(i - 1 + list.length) % list.length];
  const f = document.createElement('div'); f.id = 'chnext';
  f.innerHTML = `<button type="button" class="chp" data-nav="${pv.id}" aria-label="Vorheriges Thema: ${pv.name}">←</button><button type="button" class="chn" data-nav="${nx.id}"><small>Nächstes Thema</small><b>${nx.name} →</b></button>`;
  document.body.appendChild(f);
}
// Navigation bleibt komplett in der Seite (kein Seitenwechsel, kein Zurück-Wischen nötig)
function go(h) { curPage = h || 'start'; try { history.replaceState(null, '', '#' + curPage); } catch (e) { } route(); }
document.addEventListener('click', e => {
  if (e.defaultPrevented) return;
  const n = e.target.closest('[data-nav]'); if (n) { e.preventDefault(); go(n.dataset.nav); return; }
  const a = e.target.closest('a[href^="#"]'); if (!a || a.closest('nav.sec')) return;
  e.preventDefault(); go(a.getAttribute('href').slice(1));
});
addEventListener('hashchange', () => { const h = location.hash.slice(1) || 'start'; if (h !== curPage) { curPage = h; route(); } });
function start(data) { if (data && data.B && data.B.st) Object.assign(B, data.B, { sel: -1, hist: [] }); route(); }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
window.__test = { MG, HAMQ, RTW, fmInfo, rxList, rtx: { get RTS() { return RTS; }, cur: v => { RTCUR = v; }, rtRecord }, PSOURCES, MSOURCES, RT, RTMODS, duePlan, mc4, toMC, C, randomMol, mutate, nameOptions, G, BG, BSOURCES, SOURCES, molSVG, P };
}
