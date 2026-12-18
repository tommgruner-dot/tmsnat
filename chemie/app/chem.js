// Chemie-Engine: Molekülgraph aus dem Baukasten bauen und nach IUPAC (deutsch) benennen.
// Läuft im Browser (window.Chem) und in Node (module.exports) für Tests.
(function (root) {
  'use strict';

  // Atommassen wie im TMSnat/HAM-Nat-Testheft angegeben (Cl = 35 laut Testheft)
  const MASS = { H: 1, C: 12, N: 14, O: 16, F: 19, S: 32, Cl: 35, Br: 80, I: 127 };
  const VALENCE = { C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, I: 1, S: 2 };
  const HAL = { F: 'fluor', Cl: 'chlor', Br: 'brom', I: 'iod' };
  const STEM = ['', 'meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec',
    'undec', 'dodec', 'tridec', 'tetradec', 'pentadec', 'hexadec', 'heptadec', 'octadec', 'nonadec', 'icos',
    'henicos', 'docos', 'tricos', 'tetracos'];
  const MULT = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
  const MULT_C = ['', '', 'bis', 'tris', 'tetrakis', 'pentakis'];

  // Bausteine, die man an ein C-Atom der Kette hängen kann
  const GROUPS = {
    CH3: { label: 'CH₃', name: 'Methyl', val: 1 },
    C2H5: { label: 'C₂H₅', name: 'Ethyl', val: 1 },
    C3H7: { label: 'C₃H₇', name: 'Propyl', val: 1 },
    iPr: { label: 'CH(CH₃)₂', name: 'Isopropyl', val: 1 },
    OH: { label: 'OH', name: 'Hydroxy', val: 1 },
    O: { label: 'O', name: 'Oxo (=O)', val: 2 },
    NH2: { label: 'NH₂', name: 'Amino', val: 1 },
    OCH3: { label: 'O–CH₃', name: 'Methoxy', val: 1 },
    OC2H5: { label: 'O–C₂H₅', name: 'Ethoxy', val: 1 },
    F: { label: 'F', name: 'Fluor', val: 1 },
    Cl: { label: 'Cl', name: 'Chlor', val: 1 },
    Br: { label: 'Br', name: 'Brom', val: 1 },
    I: { label: 'I', name: 'Iod', val: 1 }
  };
  const HETERO = ['OH', 'O', 'NH2', 'OCH3', 'OC2H5'];
  const HALS = ['F', 'Cl', 'Br', 'I'];

  // ---------- Hilfen ----------
  function slotsFor(i, n) { return n === 1 ? 4 : (i === 0 || i === n - 1) ? 3 : 2; }
  function usedValence(st, i) {
    let v = 0;
    if (i > 0) v += st.bonds[i - 1];
    if (i < st.n - 1) v += st.bonds[i];
    for (const g of st.subs[i]) v += GROUPS[g].val;
    return v;
  }
  // Darf Gruppe g an C-Atom i? Gibt null oder eine Begründung zurück.
  function canAdd(st, i, g) {
    const subs = st.subs[i];
    if (subs.length >= slotsFor(i, st.n)) return 'An diesem C-Atom ist kein Platz mehr.';
    if (usedValence(st, i) + GROUPS[g].val > 4) return 'Kohlenstoff ist vierbindig: Dieses C hätte sonst mehr als 4 Bindungen.';
    const het = subs.filter(s => HETERO.includes(s));
    const hal = subs.some(s => HALS.includes(s));
    if (HETERO.includes(g)) {
      if (hal) return 'Halogen und O/N-Gruppe am selben C kommen im TMS nicht vor.';
      if (het.length) {
        const pair = het.concat(g);
        const ok = pair.length === 2 && pair.includes('O') && pair.some(s => s !== 'O');
        if (!ok) return 'Diese Kombination am selben C ist instabil oder kein TMS-Stoff. Erlaubt: =O zusammen mit OH (Säure), NH₂ (Amid) oder O–R (Ester).';
        if (pair.includes('O') && st.n > 1 && i !== 0 && i !== st.n - 1 && pair.length === 2) {
          // =O plus OH etc. braucht ein endständiges C
          return 'Säure-, Amid- und Estergruppen sitzen immer an einem Kettenende.';
        }
      }
    }
    if (HALS.includes(g) && het.length) return 'Halogen und O/N-Gruppe am selben C kommen im TMS nicht vor.';
    return null;
  }
  function canBond(st, i, order) { // Bindung zwischen C(i) und C(i+1)
    const old = st.bonds[i];
    const d = order - old;
    if (usedValence(st, i) + d > 4 || usedValence(st, i + 1) + d > 4) return 'Zu viele Bindungen: Kohlenstoff ist vierbindig.';
    return null;
  }

  // ---------- Graph ----------
  // atoms: {el, ref:{c:index, s:subIndex}|null}, bonds: [a,b,order]
  function buildGraph(st) {
    const atoms = [], bonds = [];
    const add = (el, ref) => (atoms.push({ el, ref }), atoms.length - 1);
    for (let i = 0; i < st.n; i++) add('C', { c: i, s: -1 });
    for (let i = 0; i < st.n - 1; i++) bonds.push([i, i + 1, st.bonds[i]]);
    st.subs.forEach((subs, i) => subs.forEach((g, s) => {
      const ref = { c: i, s };
      const b = (x, y, o) => bonds.push([x, y, o || 1]);
      if (g === 'CH3') b(i, add('C', ref));
      else if (g === 'C2H5') { const a = add('C', ref), c = add('C', ref); b(i, a); b(a, c); }
      else if (g === 'C3H7') { const a = add('C', ref), c = add('C', ref), d = add('C', ref); b(i, a); b(a, c); b(c, d); }
      else if (g === 'iPr') { const a = add('C', ref), c = add('C', ref), d = add('C', ref); b(i, a); b(a, c); b(a, d); }
      else if (g === 'OH') b(i, add('O', ref));
      else if (g === 'O') b(i, add('O', ref), 2);
      else if (g === 'NH2') b(i, add('N', ref));
      else if (g === 'OCH3') { const o = add('O', ref), c = add('C', ref); b(i, o); b(o, c); }
      else if (g === 'OC2H5') { const o = add('O', ref), c = add('C', ref), d = add('C', ref); b(i, o); b(o, c); b(c, d); }
      else if (HAL[g]) b(i, add(g, ref));
    }));
    const nb = atoms.map(() => []);
    for (const [a, b, o] of bonds) { nb[a].push({ to: b, o }); nb[b].push({ to: a, o }); }
    atoms.forEach((at, k) => { at.h = VALENCE[at.el] - nb[k].reduce((s, x) => s + x.o, 0); });
    return { atoms, bonds, nb };
  }

  function formula(G) {
    const cnt = {};
    G.atoms.forEach(a => { cnt[a.el] = (cnt[a.el] || 0) + 1; cnt.H = (cnt.H || 0) + a.h; });
    const order = ['C', 'H'].concat(Object.keys(cnt).filter(e => e !== 'C' && e !== 'H').sort());
    const sub = d => String(d).replace(/\d/g, x => '₀₁₂₃₄₅₆₇₈₉'[x]);
    let text = '', mass = 0;
    for (const e of order) if (cnt[e]) { text += e + (cnt[e] > 1 ? sub(cnt[e]) : ''); mass += MASS[e] * cnt[e]; }
    return { text, mass, cnt };
  }

  // Eigenschaften je C-Atom (nur C-Nachbarn zählen als Gerüst)
  function analyse(G) {
    const { atoms, nb } = G;
    const info = atoms.map((a, k) => {
      if (a.el !== 'C') return null;
      const r = { k, cN: [], oxo: 0, oh: 0, nh2: 0, or: [], hal: [], cls: null };
      for (const { to, o } of nb[k]) {
        const t = atoms[to];
        if (t.el === 'C') r.cN.push({ to, o });
        else if (t.el === 'O' && o === 2) r.oxo++;
        else if (t.el === 'O') {
          if (t.h === 1) r.oh++;
          else { const other = nb[to].find(x => x.to !== k); r.or.push({ o: to, c: other.to }); }
        } else if (t.el === 'N') r.nh2++;
        else if (HAL[t.el]) r.hal.push(t.el);
      }
      if (r.oxo && r.oh) r.cls = 'acid';
      else if (r.oxo && r.or.length) r.cls = 'ester';
      else if (r.oxo && r.nh2) r.cls = 'amide';
      else if (r.oxo) r.cls = r.cN.length <= 1 ? 'aldehyde' : 'ketone';
      else if (r.oh) r.cls = 'alcohol';
      else if (r.nh2) r.cls = 'amine';
      return r;
    });
    return info;
  }

  const PRIORITY = ['acid', 'ester', 'amide', 'aldehyde', 'ketone', 'alcohol', 'amine'];
  const SUFFIX = { acid: 'säure', ester: 'oat', amide: 'amid', aldehyde: 'al', ketone: 'on', alcohol: 'ol', amine: 'amin' };
  const TERMINAL = { acid: 1, ester: 1, amide: 1, aldehyde: 1 };
  const CLASSNAME = {
    acid: 'Carbonsäure', ester: 'Ester', amide: 'Amid', aldehyde: 'Aldehyd', ketone: 'Keton',
    alcohol: 'Alkohol', amine: 'Amin'
  };

  function cmpArr(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i] === undefined) return -1;
      if (b[i] === undefined) return 1;
      if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
    }
    return 0;
  }
  function pathBetween(adj, s, t) {
    const prev = new Map([[s, -1]]); const q = [s];
    while (q.length) { const x = q.shift(); if (x === t) break; for (const y of adj[x]) if (!prev.has(y)) { prev.set(y, x); q.push(y); } }
    const p = []; let c = t; while (c !== -1) { p.unshift(c); c = prev.get(c); } return p;
  }
  const alphaKey = s => s.replace(/^(tert|sec)-/, '').replace(/[^a-zäöü]/gi, '').toLowerCase()
    .replace(/^(bis|tris|tetrakis)/, '');

  // Präfix-Liste [{name, loc}] -> "2,3-dimethyl-4-ethyl..." (alphabetisch)
  function prefixString(list, omitLoc) {
    const by = new Map();
    for (const p of list) { if (!by.has(p.name)) by.set(p.name, []); by.get(p.name).push(p.loc); }
    const names = [...by.keys()].sort((a, b) => alphaKey(a) < alphaKey(b) ? -1 : alphaKey(a) > alphaKey(b) ? 1 : 0);
    return names.map(nm => {
      const locs = by.get(nm).sort((a, b) => a - b);
      const complex = nm[0] === '(';
      const m = locs.length > 1 ? (complex ? MULT_C[locs.length] : MULT[locs.length]) : '';
      const body = m + nm;
      return (omitLoc ? '' : locs.join(',') + '-') + body;
    }).join('-');
  }
  function join(parts) { // fügt Bindestriche zwischen Buchstabe und Ziffer ein
    let out = '';
    for (const p of parts) {
      if (!p) continue;
      if (out && /[a-zäöü)]$/i.test(out) && /^\d/.test(p)) out += '-';
      out += p;
    }
    return out;
  }
  function cap(s) {
    const m = s.match(/^((?:[\d,]+-)*(?:\(|tert-|sec-)?)([a-zäöü])/i);
    if (!m) return s;
    return s.slice(0, m[1].length) + m[2].toUpperCase() + s.slice(m[1].length + 1);
  }

  // ---------- Benennung ----------
  function nameMolecule(st) {
    const G = buildGraph(st);
    const info = analyse(G);
    const { atoms } = G;
    const adj = atoms.map(() => []);
    for (const [a, b] of G.bonds) if (atoms[a].el === 'C' && atoms[b].el === 'C') { adj[a].push(b); adj[b].push(a); }
    const bondOrder = (a, b) => { for (const x of G.nb[a]) if (x.to === b) return x.o; return 0; };
    // Komponente der gezeichneten Kette
    const comp = new Set([0]); { const q = [0]; while (q.length) { const x = q.shift(); for (const y of adj[x]) if (!comp.has(y)) { comp.add(y); q.push(y); } } }
    const carbons = [...comp];
    let ptype = null;
    for (const p of PRIORITY) if (carbons.some(c => info[c].cls === p)) { ptype = p; break; }

    // Alkylname für O-R (Ester/Ether): R ist eine eigene C-Komponente (Methyl/Ethyl)
    const alkylOf = (c, from) => {
      let size = 0; const seen = new Set([c]); const q = [c];
      while (q.length) { const x = q.shift(); size++; for (const y of adj[x]) if (!seen.has(y) && y !== from) { seen.add(y); q.push(y); } }
      return STEM[size] + 'yl';
    };

    // Präfixe an einem C-Atom der Kette (ohne Hauptgruppe)
    function atomPrefixes(c, isPrincipal) {
      const r = info[c], out = [];
      if (!isPrincipal) {
        for (let i = 0; i < r.oxo; i++) out.push('oxo');
        for (let i = 0; i < r.oh; i++) out.push('hydroxy');
        for (let i = 0; i < r.nh2; i++) out.push('amino');
        for (const x of r.or) out.push(alkylOf(x.c).replace(/yl$/, '') + 'oxy');
      } else if (r.cls === 'ester') {
        // Alkylrest des Esters wird vorangestellt, nicht als Präfix
      }
      if (isPrincipal && r.cls !== 'ester') for (const x of r.or) out.push(alkylOf(x.c).replace(/yl$/, '') + 'oxy');
      for (const h of r.hal) out.push(HAL[h]);
      return out;
    }

    // Substituentenname für einen Ast (Wurzel root, hängt an parent)
    function branchName(root, parent) {
      const sub = new Set([root]); { const q = [root]; while (q.length) { const x = q.shift(); for (const y of adj[x]) if (!sub.has(y) && y !== parent) { sub.add(y); q.push(y); } } }
      const r0 = info[root];
      if (sub.size === 1) {
        if (r0.oxo && r0.oh) return 'carboxy';
        if (r0.oxo && r0.nh2) return 'carbamoyl';
        if (r0.oxo && r0.or.length) return alkylOf(r0.or[0].c).replace(/yl$/, '') + 'oxycarbonyl';
        if (r0.oxo) return 'formyl';
      }
      const subAdj = x => adj[x].filter(y => sub.has(y) && y !== parent);
      let best = null;
      for (const t of sub) {
        const path = pathBetween(atoms.map((_, k) => sub.has(k) ? subAdj(k) : []), root, t);
        const cand = describeChain(path, true, parent);
        if (!best || cand.score > best.score || (cand.score === best.score && cmpArr(cand.key, best.key) < 0) ||
          (cand.score === best.score && cmpArr(cand.key, best.key) === 0 && cand.name < best.name)) best = cand;
      }
      let nm = best.name;
      if (nm === '1-methylethyl') return 'isopropyl';
      if (nm === '1,1-dimethylethyl') return 'tert-butyl';
      return best.pre.length ? '(' + nm + ')' : nm;
    }

    // Kette beschreiben (für Haupt- oder Seitenkette)
    function describeChain(path, isBranch, parent) {
      const inChain = new Set(path);
      const L = path.length;
      const loc = new Map(path.map((c, i) => [c, i + 1]));
      const princ = [], dbl = [], tpl = [], pre = [];
      for (let i = 0; i < L - 1; i++) {
        const o = bondOrder(path[i], path[i + 1]);
        if (o === 2) dbl.push(i + 1); else if (o === 3) tpl.push(i + 1);
      }
      for (const c of path) {
        const r = info[c];
        const isP = !isBranch && ptype && r.cls === ptype;
        if (isP) princ.push(loc.get(c));
        for (const p of atomPrefixes(c, isP)) pre.push({ name: p, loc: loc.get(c) });
        for (const y of adj[c]) if (!inChain.has(y) && y !== parent) pre.push({ name: branchName(y, c), loc: loc.get(c) });
      }
      const multi = dbl.concat(tpl).sort((a, b) => a - b);
      const preLocs = pre.map(p => p.loc).sort((a, b) => a - b);
      const alpha = pre.slice().sort((a, b) => alphaKey(a.name) < alphaKey(b.name) ? -1 : alphaKey(a.name) > alphaKey(b.name) ? 1 : a.loc - b.loc).map(p => p.loc);
      const key = isBranch ? multi.concat([99], preLocs, [99], alpha) : princ.concat([99], multi, [99], dbl, [99], preLocs, [99], alpha);
      // Score: Hauptgruppen, Mehrfachbindungen, Länge, Doppelbindungen, Substituenten
      const score = isBranch ? (L * 1000 + pre.length) :
        princ.length * 1e8 + multi.length * 1e6 + L * 1e3 + dbl.length * 1e2 + Math.min(pre.length, 99);
      const name = assemble(L, dbl, tpl, princ, pre, isBranch);
      return { path, L, dbl, tpl, princ, pre, key, score, name: name.name, parts: name };
    }

    function unsatPart(L, dbl, tpl, omit) {
      if (!dbl.length && !tpl.length) return { str: 'an', a: '' };
      const first = dbl.length ? dbl : tpl;
      let s = (first.length > 1 ? 'a' : '');
      const seg = (locs, w) => (omit ? '' : '-' + locs.join(',') + '-') + MULT[locs.length] + w;
      if (dbl.length) s += seg(dbl, 'en');
      if (tpl.length) s += seg(tpl, 'in');
      return { str: s, a: first.length > 1 ? 'a' : '' };
    }

    function assemble(L, dbl, tpl, princ, pre, isBranch) {
      const stem = STEM[L] || ('C' + L);
      if (isBranch) {
        const omitU = L <= 2;
        const u = unsatPart(L, dbl, tpl, omitU);
        const core = stem + (u.str === 'an' ? '' : u.str) + 'yl';
        return { name: join([prefixString(pre, L === 1), core]) };
      }
      const k = princ.length;
      const omitU = L <= 2;
      const omitS = L <= 1 || (ptype && TERMINAL[ptype]) || (L === 2 && k === 1);
      const totalSubs = pre.length;
      const omitP = L === 1 || (L === 2 && totalSubs === 1 && !k && pre.every(p => true));
      const u = unsatPart(L, dbl, tpl, omitU);
      let suffix = '';
      if (ptype && k) {
        suffix = (omitS ? '' : '-' + princ.join(',') + '-') + MULT[k] + SUFFIX[ptype];
      }
      const pstr = prefixString(pre, omitP);
      let body = stem + u.str + suffix;
      // "an" + "-2-ol" bleibt; ungesättigt ohne Suffix-Lokant: "prop-2-en" + "säure"
      let esterAlk = '';
      if (ptype === 'ester' && k) {
        const alks = [];
        for (const c of carbons) if (info[c].cls === 'ester' && princ.includes(0) === false) { }
        return { name: null, stem, u, suffix, pstr };
      }
      return { name: join([pstr, body]), stem, u, suffix, pstr };
    }

    // Alle Ketten (Pfade zwischen zwei C-Atomen) durchprobieren
    let best = null;
    for (let i = 0; i < carbons.length; i++) for (let j = i; j < carbons.length; j++) {
      const p = pathBetween(adj, carbons[i], carbons[j]);
      for (const path of i === j ? [p] : [p, p.slice().reverse()]) {
        const c = describeChain(path, false, -1);
        const nm = c.name || '';
        if (!best || c.score > best.score || (c.score === best.score && (cmpArr(c.key, best.key) < 0 ||
          (cmpArr(c.key, best.key) === 0 && nm < (best.name || ''))))) best = c;
      }
    }

    // Ester: Alkylreste der O-R-Gruppen der Hauptgruppen-C voranstellen
    let name = best.name, esterAlt = null;
    if (ptype === 'ester') {
      const alks = best.path.filter(c => info[c].cls === 'ester').map(c => alkylOf(info[c].or[0].c));
      const u = best.parts.u;
      const counts = {};
      alks.forEach(a => counts[a] = (counts[a] || 0) + 1);
      const alkStr = Object.keys(counts).sort().map(a => MULT[counts[a]] + a).join('');
      const k = best.princ.length;
      const acidBody = best.parts.stem + u.str;
      const oat = (k > 1 ? (u.str === 'an' ? '' : '') + MULT[k] : '') + 'oat';
      name = join([alkStr, best.parts.pstr ? '-' + best.parts.pstr : '', acidBody + oat]).replace(/^([a-z]+)-([a-z])/i, '$1$2');
      if (k === 1) esterAlt = cap(join([best.parts.pstr, acidBody + 'säure' + alks[0] + 'ester']));
    }

    name = cap(name);
    // ältere Schreibweise (z. B. 2-Butanol, 1-Buten)
    let old = null;
    if (ptype !== 'ester') {
      const L = best.L, k = best.princ.length;
      const omitU = L <= 2, omitS = L <= 1 || (ptype && TERMINAL[ptype]) || (L === 2 && k === 1);
      const hasU = best.dbl.length || best.tpl.length;
      const sufWord = ptype && k ? MULT[k] + SUFFIX[ptype] : '';
      let core;
      if (hasU && !omitU) {
        const first = best.dbl.length ? best.dbl : best.tpl;
        let w = STEM[L] + (first.length > 1 ? 'a' : '') + MULT[first.length] + (best.dbl.length ? 'en' : 'in');
        let s = first.join(',') + '-' + w;
        if (best.dbl.length && best.tpl.length) s += '-' + best.tpl.join(',') + '-' + MULT[best.tpl.length] + 'in';
        core = s + (sufWord ? (omitS ? sufWord : '-' + best.princ.join(',') + '-' + sufWord) : '');
      } else if (sufWord && !omitS) {
        core = best.princ.join(',') + '-' + STEM[L] + (hasU ? best.parts.u.str : 'an') + sufWord;
      } else core = null;
      if (core) old = cap(join([best.parts.pstr, core]));
      if (old === name) old = null;
      if (ptype === 'amine' && k === 1 && best.princ[0] === 1 && !best.pre.length && !hasU) old = cap(STEM[L] + 'ylamin');
    }

    const f = formula(G);
    const chainSet = new Set(best.path);
    // Nummerierung für die Zeichnung: Kettenatome -> Locant
    const locOf = {};
    best.path.forEach((c, i) => { locOf[c] = i + 1; });
    const drawnChainIsMain = best.path.length === st.n && best.path.every(c => c < st.n);

    return {
      name, old, esterAlt, ptype, formula: f.text, mass: f.mass, cnt: f.cnt,
      chain: best.path, chainSet, locOf, atoms, info, L: best.L, dbl: best.dbl, tpl: best.tpl,
      princ: best.princ, pre: best.pre, drawnChainIsMain, G, carbons
    };
  }

  // ---------- Stoffklassen + Erklärungen ----------
  const TRIVIAL = {
    'Methan': 'Erdgas, Sumpfgas', 'Ethen': 'Ethylen', 'Ethin': 'Acetylen', 'Prop-1-en': 'Propylen',
    'Methanol': 'Holzgeist', 'Ethanol': 'Trinkalkohol', 'Propan-2-ol': 'Isopropanol',
    'Ethan-1,2-diol': 'Glykol', 'Propan-1,2,3-triol': 'Glycerin', 'Methanal': 'Formaldehyd', 'Ethanal': 'Acetaldehyd',
    'Propan-2-on': 'Aceton', 'Methansäure': 'Ameisensäure (Anion: Formiat)', 'Ethansäure': 'Essigsäure (Anion: Acetat)',
    'Propansäure': 'Propionsäure (Anion: Propionat)', 'Butansäure': 'Buttersäure (Anion: Butyrat)',
    'Hexadecansäure': 'Palmitinsäure (C16:0)', 'Octadecansäure': 'Stearinsäure (C18:0)',
    'Octadec-9-ensäure': 'Ölsäure (C18:1, ω-9; in der Natur cis)',
    'Octadeca-9,12-diensäure': 'Linolsäure (C18:2, ω-6)', 'Octadeca-9,12,15-triensäure': 'α-Linolensäure (C18:3, ω-3)',
    'Icosa-5,8,11,14-tetraensäure': 'Arachidonsäure (C20:4, ω-6)',
    'Ethandisäure': 'Oxalsäure', 'Propandisäure': 'Malonsäure', 'Butandisäure': 'Bernsteinsäure (Succinat, Citratzyklus)',
    'But-2-endisäure': 'Fumarsäure (trans) bzw. Maleinsäure (cis); Fumarat im Citratzyklus',
    'Prop-2-ensäure': 'Acrylsäure', '2-Hydroxypropansäure': 'Milchsäure (Anion: Lactat)',
    '2-Oxopropansäure': 'Brenztraubensäure (Anion: Pyruvat, Ende der Glykolyse)',
    '2-Hydroxybutandisäure': 'Äpfelsäure (Malat, Citratzyklus)', '2-Oxobutandisäure': 'Oxalessigsäure (Oxalacetat, Citratzyklus)',
    '2-Oxopentandisäure': 'α-Ketoglutarsäure (α-Ketoglutarat, Citratzyklus)', '3-Oxobutansäure': 'Acetessigsäure (Ketonkörper)',
    '3-Hydroxybutansäure': 'β-Hydroxybuttersäure (Ketonkörper)', '3-Carboxy-3-hydroxypentandisäure': 'Citronensäure (Citrat)',
    '2-Aminoethansäure': 'Glycin (Gly, G)', '2-Aminopropansäure': 'Alanin (Ala, A)', '2-Amino-3-hydroxypropansäure': 'Serin (Ser, S)',
    '2-Amino-3-methylbutansäure': 'Valin (Val, V)', '2-Amino-4-methylpentansäure': 'Leucin (Leu, L)',
    '2-Amino-3-methylpentansäure': 'Isoleucin (Ile, I)', '2-Aminobutandisäure': 'Asparaginsäure (Asp, D)',
    '2-Aminopentandisäure': 'Glutaminsäure (Glu, E)', '2-Amino-3-hydroxybutansäure': 'Threonin (Thr, T)',
    '2,6-Diaminohexansäure': 'Lysin (Lys, K)', '4-Aminobutansäure': 'GABA (γ-Aminobuttersäure, Neurotransmitter)',
    '2,3-Dihydroxypropanal': 'Glycerinaldehyd (Triose, Aldose)', '1,3-Dihydroxypropan-2-on': 'Dihydroxyaceton (Triose, Ketose)',
    '2,3,4,5,6-Pentahydroxyhexanal': 'Glucose / Galactose / Mannose (offenkettig; unterscheiden sich nur räumlich)',
    '1,3,4,5,6-Pentahydroxyhexan-2-on': 'Fructose (offenkettig)', '2,3,4,5-Tetrahydroxypentanal': 'Ribose (offenkettig)',
    '2-Methylpropan': 'Isobutan', '2,2-Dimethylpropan': 'Neopentan', '2-Methylbuta-1,3-dien': 'Isopren',
    'Trichlormethan': 'Chloroform', 'Tetrachlormethan': 'Tetrachlorkohlenstoff', 'Dichlormethan': 'Methylenchlorid',
    'Ethylethanoat': 'Essigsäureethylester (Lösungsmittel)', 'Methoxymethan': 'Dimethylether', 'Ethoxyethan': 'Diethylether',
    'Methanamin': 'Methylamin', 'Ethanamid': 'Acetamid', 'Methanamid': 'Formamid', 'Chlorethen': 'Vinylchlorid (Baustein von PVC)',
    'Methylpropanoat': 'Propansäuremethylester', 'Ethylbutanoat': 'Buttersäureethylester (Ananasaroma)',
    'Methylethanoat': 'Essigsäuremethylester'
  };

  function classify(R) {
    const { info, carbons, G, dbl, tpl } = R;
    const out = [];
    const cl = t => carbons.filter(c => info[c].cls === t);
    const all = c => info[c];
    const hasHal = carbons.some(c => all(c).hal.length);
    const ethers = carbons.filter(c => all(c).or.length && all(c).cls !== 'ester');
    const nC = R.cnt.C;
    let anyD = false, anyT = false;
    for (const [a, b, o] of G.bonds) if (G.atoms[a].el === 'C' && G.atoms[b].el === 'C') { if (o === 2) anyD = true; if (o === 3) anyT = true; }
    const onlyCH = Object.keys(R.cnt).every(e => e === 'C' || e === 'H');
    const add = (title, text) => out.push({ title, text });

    if (onlyCH) {
      if (anyT) add('Alkin', 'Kohlenwasserstoff mit mindestens einer C≡C-Dreifachbindung (Endung „-in“). Allgemeine Formel bei einer Dreifachbindung: CₙH₂ₙ₋₂. Ungesättigt, reagiert durch Addition.');
      else if (anyD) add('Alken', 'Kohlenwasserstoff mit mindestens einer C=C-Doppelbindung (Endung „-en“). Allgemeine Formel bei einer Doppelbindung: CₙH₂ₙ. Ungesättigt: Brom oder H₂ werden an die Doppelbindung addiert. Um die Doppelbindung ist keine freie Drehung möglich → cis/trans-Isomerie möglich.');
      else add('Alkan', 'Gesättigter Kohlenwasserstoff, nur C–C-Einfachbindungen (Endung „-an“). Allgemeine Formel: CₙH₂ₙ₊₂. Unpolar, hydrophob, nur Van-der-Waals-Kräfte: Siedepunkt steigt mit der Kettenlänge, Verzweigung senkt ihn.');
    } else if (anyD || anyT) add('Ungesättigt', 'Enthält zusätzlich ' + (anyD ? 'C=C-Doppel' : 'C≡C-Dreifach') + 'bindung(en). Kann Wasserstoff oder Brom addieren.');

    if (hasHal) add('Halogenalkan', 'Ein oder mehrere H-Atome sind durch Halogene (F, Cl, Br, I) ersetzt. Präfix „Fluor-, Chlor-, Brom-, Iod-“. Die C–Halogen-Bindung ist polar.');

    const alc = cl('alcohol');
    if (alc.length) {
      const deg = alc.map(c => all(c).cN.length);
      const kind = deg.map(d => d <= 1 ? 'primär' : d === 2 ? 'sekundär' : 'tertiär');
      const uniq = [...new Set(kind)];
      add(alc.length > 1 ? 'Mehrwertiger Alkohol (' + alc.length + ' OH)' : 'Alkohol (' + uniq[0] + ')',
        'Hydroxygruppe –OH (Endung „-ol“, als Nebengruppe „Hydroxy-“). Primär = OH-C hat 1 C-Nachbarn, sekundär = 2, tertiär = 3. ' +
        'Oxidation: primär → Aldehyd → Carbonsäure, sekundär → Keton, tertiär → keine Oxidation ohne C–C-Bruch. ' +
        'Bildet Wasserstoffbrücken → höherer Siedepunkt als gleich große Alkane, kurze Alkohole sind gut wasserlöslich.');
    }
    if (cl('aldehyde').length) add('Aldehyd', 'Carbonylgruppe C=O am Kettenende (–CHO, Endung „-al“). Entsteht durch Oxidation eines primären Alkohols und lässt sich weiter zur Carbonsäure oxidieren (reduzierend, z. B. Fehling-Probe).');
    if (cl('ketone').length) add('Keton', 'Carbonylgruppe C=O mitten in der Kette (Endung „-on“, als Nebengruppe „Oxo-“). Entsteht durch Oxidation eines sekundären Alkohols, lässt sich nicht weiter oxidieren. Polar, aber keine H-Brücken untereinander.');
    const acids = cl('acid');
    if (acids.length) {
      add(acids.length > 1 ? 'Dicarbonsäure' : 'Carbonsäure', 'Carboxygruppe –COOH (Endung „-säure“; das C der COOH-Gruppe zählt zur Kette!). Schwache Säure (pKs ≈ 4–5): gibt H⁺ ab → Carboxylat-Anion R–COO⁻ (Endung „-at“, z. B. Acetat). Bildet starke H-Brücken (Dimere).');
      const unbranched = R.L === nC && acids.length === 1 && !R.pre.length;
      if (unbranched && nC >= 4) {
        const n = nC, k = dbl.length;
        const omega = k ? (n - Math.max(...dbl)) : null;
        add('Fettsäure', `Unverzweigte Monocarbonsäure: C${n}:${k}` + (k ? ` (Δ${dbl.join(',')}; ω-${omega}: vom Methyl-Ende gezählt liegt die letzte Doppelbindung bei C${omega})` : ' (gesättigt)') +
          '. ' + (k ? 'Ungesättigt: Doppelbindungen in der Natur meist cis → Knick → niedrigerer Schmelzpunkt (Öle).' : 'Gesättigt: gerade Kette, packt dicht → höherer Schmelzpunkt (feste Fette).') +
          ' Drei Fettsäuren + Glycerin → Triglycerid (Fett) über Esterbindungen.');
      }
    }
    if (cl('ester').length) add('Ester', 'Entsteht aus Carbonsäure + Alkohol unter Wasserabspaltung (Kondensation/Veresterung): R–COO–R′. Rückreaktion = Hydrolyse, mit Lauge = Verseifung. Name: Alkylrest + Säurestamm + „-oat“ oder „…säure…ester“. Fette sind Ester des Glycerins.');
    if (cl('amide').length) add('Amid', 'Säureamid R–CO–NH₂ (Endung „-amid“). Die Amidbindung –CO–NH– ist dieselbe Bindung wie die Peptidbindung in Proteinen; sie ist durch Mesomerie planar und kaum basisch.');
    const amines = cl('amine');
    if (amines.length) add('Amin', 'Aminogruppe –NH₂ (Endung „-amin“, als Nebengruppe „Amino-“). Schwache Base wie Ammoniak: nimmt H⁺ auf → –NH₃⁺.');
    if (ethers.length) add('Ether', 'Sauerstoff zwischen zwei C-Resten: R–O–R′ („Alkoxy-“, z. B. Methoxy-). Keine H-Brücken untereinander → niedriger Siedepunkt, wenig reaktiv.');

    // Kombinationen aus der Biochemie
    const aa = carbons.filter(c => all(c).nh2 && !all(c).oxo);
    if (acids.length && aa.length) {
      const alpha = aa.some(c => all(c).cN.some(x => all(x.to) && all(x.to).cls === 'acid'));
      add(alpha ? 'α-Aminosäure' : 'Aminosäure', (alpha ? 'NH₂ sitzt am C-Atom direkt neben der COOH-Gruppe (α-C) – so sind alle proteinogenen Aminosäuren gebaut. ' : 'NH₂ sitzt nicht am α-C (keine proteinogene Aminosäure). ') +
        'Ampholyt: in Wasser als Zwitterion H₃N⁺–…–COO⁻. Zwei Aminosäuren verknüpfen sich unter Wasserabspaltung zur Peptidbindung.');
    }
    if (acids.length && alc.length) add('Hydroxycarbonsäure', 'Carbonsäure mit zusätzlicher OH-Gruppe (z. B. Milchsäure, Äpfelsäure, Citronensäure).');
    if (acids.length && carbons.some(c => all(c).cls === 'ketone')) add('Ketocarbonsäure', 'Carbonsäure mit zusätzlicher Ketogruppe (z. B. Pyruvat, Oxalacetat, α-Ketoglutarat).');
    const carbonyl = cl('aldehyde').length + cl('ketone').length;
    if (carbonyl === 1 && alc.length >= 2 && nC >= 3 && nC === R.L && alc.length === nC - 1)
      add(cl('aldehyde').length ? 'Kohlenhydrat: Aldose' : 'Kohlenhydrat: Ketose', `Zucker (offenkettige Form): ${nC} C-Atome → ${['', '', '', 'Triose', 'Tetrose', 'Pentose', 'Hexose', 'Heptose'][nC] || nC + '-C-Zucker'}, Summenformel Cₙ(H₂O)ₙ. ` +
        (cl('aldehyde').length ? 'Aldehydgruppe → Aldose.' : 'Ketogruppe → Ketose.') + ' Pentosen und Hexosen liegen in Wasser überwiegend als Ring (Halbacetal) vor.');

    // Polarität / Löslichkeit (Faustregel)
    const polar = alc.length * 1 + acids.length * 1.3 + amines.length + cl('amide').length * 1.3 + cl('aldehyde').length * .7 + cl('ketone').length * .7 + cl('ester').length * .6 + ethers.length * .5;
    if (!onlyCH) {
      const ratio = polar ? nC / polar : 99;
      const txt = ratio <= 3.2 ? 'gut wasserlöslich (hydrophil)' : ratio <= 5 ? 'mäßig wasserlöslich' : 'kaum wasserlöslich (hydrophob überwiegt)';
      add('Löslichkeit (Faustregel)', `${nC} C-Atome auf ${Math.round(polar * 10) / 10} „polare Einheiten“ → ${txt}. Je länger der unpolare Kohlenwasserstoffrest, desto hydrophober.`);
    }
    return out;
  }

  // Schritt-für-Schritt-Erklärung der Benennung
  function steps(R) {
    const s = [];
    const L = R.L;
    s.push(`Hauptkette: ${L} C-Atom${L > 1 ? 'e' : ''} → Stamm „${cap(STEM[L])}-“.` + (R.drawnChainIsMain ? '' : ' Achtung: Die längste bzw. wichtigste Kette ist nicht die gezeichnete Reihe – sie ist farbig markiert.'));
    if (R.ptype) s.push(`Wichtigste Gruppe: ${CLASSNAME[R.ptype]} → Endung „-${SUFFIX[R.ptype]}“. Rangfolge: Carbonsäure > Ester > Amid > Aldehyd > Keton > Alkohol > Amin. Die Hauptkette muss diese Gruppe(n) enthalten.`);
    if (R.dbl.length || R.tpl.length) s.push(`Mehrfachbindungen: ${R.dbl.length ? 'C=C bei ' + R.dbl.join(', ') + ' → „-en“' : ''}${R.dbl.length && R.tpl.length ? '; ' : ''}${R.tpl.length ? 'C≡C bei ' + R.tpl.join(', ') + ' → „-in“' : ''}. Die Zahl nennt das erste C der Bindung.`);
    else s.push('Nur Einfachbindungen in der Hauptkette → „-an“.');
    if (R.pre.length) s.push('Seitengruppen (Präfixe), alphabetisch sortiert, mit Position: ' + [...new Set(R.pre.map(p => cap(p.name)))].join(', ') + '. Gleiche Gruppen mehrfach → di-, tri-, tetra- (zählen beim Sortieren nicht).');
    s.push('Nummerierung: so, dass zuerst die Hauptgruppe, dann die Mehrfachbindungen, dann alle Seitengruppen möglichst kleine Zahlen bekommen.');
    return s;
  }

  const api = { GROUPS, HETERO, HALS, MASS, slotsFor, usedValence, canAdd, canBond, buildGraph, nameMolecule, classify, steps, TRIVIAL, formula };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Chem = api;
})(this);
