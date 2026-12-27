// TRIFOLIO · motor lógico: mundo, hechos, resolutor exacto y razonador humano (pistas)
import { OBJ, AMB } from './datos.js';

export const azar = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };

// ---------- Mundo: 3 folios de N×N. Casilla global c = p·N² + f·N + k ----------
export function mundo(caso) {
  const N = caso.N, NN = N * N, C = 3 * NN, W = Math.ceil(C / 32);
  const m = { N, NN, C, W, pag: [], fil: [], col: [], zon: [], zonas: [], pisa: new Uint8Array(C), inst: new Int16Array(C).fill(-1), objs: [], ady: [], esq: new Uint8Array(C) };
  const amb = AMB[caso.a];
  caso.f.forEach((f, p) => {
    const base = m.zonas.length;
    f.zi.forEach(i => m.zonas.push({ p, n: amb.l[f.l].z[i].n, def: amb.l[f.l].z[i], cel: [] }));
    for (let i = 0; i < NN; i++) { const c = p * NN + i; m.pag[c] = p; m.fil[c] = i / N | 0; m.col[c] = i % N; m.zon[c] = base + f.z[i]; m.zonas[m.zon[c]].cel.push(c); m.pisa[c] = 1 }
    f.o.forEach(([k, r, q, w, h]) => {
      const id = m.objs.length; m.objs.push({ k, p, r, q, w, h });
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = p * NN + (r + y) * N + q + x; m.inst[c] = id; if (!OBJ[k].en) m.pisa[c] = 0 }
    });
  });
  const vec = (c, d) => { const f = m.fil[c], q = m.col[c]; return d == 0 ? (f ? c - N : -1) : d == 1 ? (q < N - 1 ? c + 1 : -1) : d == 2 ? (f < N - 1 ? c + N : -1) : (q ? c - 1 : -1) };
  m.vec = vec;
  for (let c = 0; c < C; c++) {
    const v = [0, 1, 2, 3].map(d => { const n = vec(c, d); return n >= 0 && m.zon[n] == m.zon[c] ? n : -1 });
    m.ady[c] = [...new Set(v.filter(n => n >= 0 && m.inst[n] >= 0 && m.inst[n] != m.inst[c]).map(n => m.objs[m.inst[n]].k))];
    m.esq[c] = (v[0] < 0 || v[2] < 0) && (v[1] < 0 || v[3] < 0) ? 1 : 0;
  }
  const mk = fn => { const b = new Int32Array(W); for (let c = 0; c < C; c++) if (m.pisa[c] && fn(c)) b[c >> 5] |= 1 << (c & 31); return b };
  m.mk = mk; m.todo = mk(() => 1);
  m.mPag = [0, 1, 2].map(p => mk(c => m.pag[c] == p));
  m.lin = []; // líneas: filas y columnas de cada folio
  for (let p = 0; p < 3; p++) for (let e = 0; e < 2; e++) for (let i = 0; i < N; i++) m.lin.push({ p, e, i, b: mk(c => m.pag[c] == p && (e ? m.col[c] : m.fil[c]) == i) });
  m.mZon = m.zonas.map((_, z) => mk(c => m.zon[c] == z));
  m.choque = []; for (let c = 0; c < C; c++) m.choque[c] = mk(d => m.pag[d] == m.pag[c] && (m.fil[d] == m.fil[c] || m.col[d] == m.col[c]));
  m.rel = {};
  return m;
}

// ---------- Hechos ----------
// De una ficha: P folio, Z zona, S sobre objeto, L al lado de objeto, E esquina, F fila, C columna, y negados nP nZ nL nS
export const UNO = {
  P: (m, c, v) => m.pag[c] == v, Z: (m, c, v) => m.zon[c] == v, S: (m, c, v) => m.inst[c] >= 0 && m.objs[m.inst[c]].k == v,
  L: (m, c, v) => m.ady[c].includes(v), E: (m, c) => m.esq[c] == 1, F: (m, c, v) => m.fil[c] == v, C: (m, c, v) => m.col[c] == v,
  nP: (m, c, v) => m.pag[c] != v, nZ: (m, c, v) => m.zon[c] != v, nL: (m, c, v) => !m.ady[c].includes(v), nS: (m, c) => m.inst[c] < 0
};
// Entre dos fichas (a habla de b)
const mp = (m, a, b) => m.pag[a] == m.pag[b];
export const DOS = {
  mZ: (m, a, b) => m.zon[a] == m.zon[b], xZ: (m, a, b) => m.zon[a] != m.zon[b], mP: mp, xP: (m, a, b) => !mp(m, a, b),
  mF: (m, a, b) => !mp(m, a, b) && m.fil[a] == m.fil[b], mC: (m, a, b) => !mp(m, a, b) && m.col[a] == m.col[b],
  mK: (m, a, b) => !mp(m, a, b) && m.fil[a] == m.fil[b] && m.col[a] == m.col[b],
  F1: (m, a, b) => mp(m, a, b) && m.fil[a] == m.fil[b] - 1, F2: (m, a, b) => mp(m, a, b) && m.fil[a] == m.fil[b] + 1,
  C1: (m, a, b) => mp(m, a, b) && m.col[a] == m.col[b] - 1, C2: (m, a, b) => mp(m, a, b) && m.col[a] == m.col[b] + 1,
  aF: (m, a, b) => mp(m, a, b) && m.fil[a] < m.fil[b], bF: (m, a, b) => mp(m, a, b) && m.fil[a] > m.fil[b],
  aC: (m, a, b) => mp(m, a, b) && m.col[a] < m.col[b], bC: (m, a, b) => mp(m, a, b) && m.col[a] > m.col[b]
};
// De grupo: solo (nadie más en su zona), son k (k fichas en la zona), con (alguien más)
export const GRUPO = { solo: 1, son: 1, con: 1 };

function tabla(m, r) { // para cada casilla de a, casillas válidas de b; y al revés
  if (m.rel[r]) return m.rel[r];
  const ok = (a, b) => DOS[r](m, a, b) && !(mp(m, a, b) && (m.fil[a] == m.fil[b] || m.col[a] == m.col[b]));
  const ida = [], vta = [];
  for (let c = 0; c < m.C; c++) { ida[c] = m.mk(d => ok(c, d)); vta[c] = m.mk(d => ok(d, c)) }
  return m.rel[r] = { ida, vta };
}

const pop = x => { x -= x >>> 1 & 0x55555555; x = (x & 0x33333333) + (x >>> 2 & 0x33333333); return Math.imul(x + (x >>> 4) & 0x0F0F0F0F, 0x01010101) >>> 24 };
export const cuenta = (b, o, W) => { let n = 0; for (let i = 0; i < W; i++) n += pop(b[o + i]); return n };
export const bits = (b, o, W) => { const r = []; for (let i = 0; i < W; i++) { let x = b[o + i]; while (x) { const l = x & -x; r.push(i * 32 + 31 - Math.clz32(l)); x ^= l } } return r };

// Problema: pistas[t] = lista de hechos; las tres últimas fichas son víctima, botín y gato
export function problema(m, pistas) {
  const T = pistas.length, W = m.W, ini = new Int32Array(T * W), dos = [], gru = [];
  pistas.forEach((hs, t) => {
    for (let i = 0; i < W; i++) ini[t * W + i] = m.todo[i];
    hs.forEach(h => {
      if (UNO[h[0]]) { const b = m.mk(c => UNO[h[0]](m, c, h[1])); for (let i = 0; i < W; i++) ini[t * W + i] &= b[i] }
      else if (DOS[h[0]]) dos.push({ a: t, r: h[0], b: h[1], t: tabla(m, h[0]) });
      else gru.push({ t, g: h[0], k: h[1] });
    });
    if (t >= T - 3) gru.push({ t, g: 'par' });
  });
  return { m, T, W, ini, dos, gru, esp: T - 3 };
}

// Propagación completa. Devuelve false si hay contradicción
function propaga(P, D) {
  const { m, T, W, dos, gru, esp } = P, N = m.N;
  const tam = new Int32Array(T);
  for (let vuelta = 0; ; vuelta++) {
    let cambio = false;
    for (let t = 0; t < T; t++) { const n = tam[t] = cuenta(D, t * W, W); if (!n) return false }
    // líneas ocupadas por una ficha obligada / líneas con una sola candidata
    for (const L of m.lin) {
      let quien = -1, n = 0, fijo = -1;
      for (let t = 0; t < T; t++) {
        let en = 0, fuera = 0; for (let i = 0; i < W; i++) { const x = D[t * W + i]; en |= x & L.b[i]; fuera |= x & ~L.b[i] }
        if (en) { n++; quien = t; if (!fuera) { if (fijo >= 0) return false; fijo = t } }
      }
      if (!n) return false;
      if (fijo >= 0) { if (n > 1) { for (let t = 0; t < T; t++) if (t != fijo) for (let i = 0; i < W; i++) { const x = D[t * W + i], y = x & ~L.b[i]; if (x != y) { D[t * W + i] = y; cambio = true } } } }
      else if (n == 1) { for (let i = 0; i < W; i++) D[quien * W + i] &= L.b[i]; cambio = true }
    }
    // aforo de cada folio
    for (let p = 0; p < 3; p++) {
      let min = 0, max = 0; const B = m.mPag[p], en = [], fu = [];
      for (let t = 0; t < T; t++) { let a = 0, b = 0; for (let i = 0; i < W; i++) { a |= D[t * W + i] & B[i]; b |= D[t * W + i] & ~B[i] } en[t] = a; fu[t] = b; if (a) { max++; if (!b) min++ } }
      if (min > N || max < N) return false;
      if (min == N && max > N) { for (let t = 0; t < T; t++) if (en[t] && fu[t]) for (let i = 0; i < W; i++) D[t * W + i] &= ~B[i]; cambio = true }
      else if (max == N && min < N) { for (let t = 0; t < T; t++) if (en[t] && fu[t]) for (let i = 0; i < W; i++) D[t * W + i] &= B[i]; cambio = true }
    }
    for (const d of dos) {
      for (let s = 0; s < 2; s++) {
        const a = (s ? d.b : d.a) * W, b = (s ? d.a : d.b) * W, tb = s ? d.t.vta : d.t.ida;
        for (let i = 0; i < W; i++) {
          let x = D[a + i];
          while (x) { const l = x & -x; x ^= l; const R = tb[i * 32 + 31 - Math.clz32(l)]; let ok = 0; for (let j = 0; j < W; j++) ok |= R[j] & D[b + j]; if (!ok) { D[a + i] &= ~l; cambio = true } }
        }
      }
    }
    if (gru.length) {
      const nz = m.zonas.length, min = new Int8Array(nz), max = new Int8Array(nz), en = new Uint8Array(T * nz); // 0 fuera,1 puede,2 seguro
      const zonas = () => { min.fill(0); max.fill(0); for (let z = 0; z < nz; z++) for (let t = 0; t < T; t++) { let a = 0, b = 0; for (let i = 0; i < W; i++) { a |= D[t * W + i] & m.mZon[z][i]; b |= D[t * W + i] & ~m.mZon[z][i] } const e = a ? b ? 1 : 2 : 0; en[t * nz + z] = e; if (e) max[z]++; if (e == 2) min[z]++ } };
      zonas();
      for (const g of gru) {
        const t = g.t;
        for (let z = 0; z < nz; z++) {
          const e = en[t * nz + z]; if (!e) continue;
          const lo = min[z] + (e == 1 ? 1 : 0), hi = max[z]; let malo = false;
          if (g.g == 'solo') malo = lo > 1; else if (g.g == 'con') malo = hi < 2;
          else { const k = g.g == 'par' ? 2 : g.k; malo = lo > k || hi < k; if (g.g == 'par') { for (let s = esp; s < T; s++) if (s != t && en[s * nz + z] == 2) malo = true; let per = 0; for (let s = 0; s < esp; s++) if (en[s * nz + z]) per++; if (!per) malo = true } }
          const Z = m.mZon[z];
          if (malo) { for (let i = 0; i < W; i++) D[t * W + i] &= ~Z[i]; cambio = true; zonas(); if (e == 2) return false; continue }
          if (e == 2) {
            const k = g.g == 'solo' ? 1 : g.g == 'par' ? 2 : g.g == 'son' ? g.k : 0;
            let toc = false;
            if (g.g == 'par') for (let s = esp; s < T; s++) if (s != t && en[s * nz + z] == 1) { for (let i = 0; i < W; i++) D[s * W + i] &= ~Z[i]; toc = true }
            if (k && min[z] == k && max[z] > k) { for (let s = 0; s < T; s++) if (en[s * nz + z] == 1) for (let i = 0; i < W; i++) D[s * W + i] &= ~Z[i]; toc = true }
            else if ((k && max[z] == k && min[z] < k) || (g.g == 'con' && max[z] == 2 && min[z] < 2)) { for (let s = 0; s < T; s++) if (en[s * nz + z] == 1) for (let i = 0; i < W; i++) D[s * W + i] &= Z[i]; toc = true }
            if (toc) { cambio = true; zonas() }
          }
        }
      }
    }
    if (!cambio) return true;
  }
}

// Comprueba una solución completa contra todas las reglas y pistas (sin propagación)
export function valida(m, pistas, s) {
  const T = pistas.length, esp = T - 3, lin = new Set();
  for (let t = 0; t < T; t++) { if (!m.pisa[s[t]]) return false; const a = 'f' + m.pag[s[t]] + m.fil[s[t]], b = 'c' + m.pag[s[t]] + m.col[s[t]]; if (lin.has(a) || lin.has(b)) return false; lin.add(a); lin.add(b) }
  const enZ = z => s.reduce((n, c) => n + (m.zon[c] == z), 0);
  for (let t = 0; t < T; t++) {
    const c = s[t], n = enZ(m.zon[c]);
    for (const h of pistas[t]) { if (UNO[h[0]] ? !UNO[h[0]](m, c, h[1]) : DOS[h[0]] ? !DOS[h[0]](m, c, s[h[1]]) : h[0] == 'solo' ? n != 1 : h[0] == 'con' ? n < 2 : n != h[1]) return false }
    if (t >= esp) { if (n != 2) return false; for (let u = esp; u < T; u++) if (u != t && m.zon[s[u]] == m.zon[c]) return false }
  }
  return true;
}

// Busca hasta `lim` soluciones. evita = solución conocida que no hay que devolver
export function resolver(m, pistas, lim = 2, tope = 60000) {
  const P = problema(m, pistas), { T, W } = P, sols = []; let nodos = 0;
  const baja = D => {
    if (++nodos > tope) return;
    if (!propaga(P, D)) return;
    let mt = -1, mn = 999; for (let t = 0; t < T; t++) { const n = cuenta(D, t * W, W); if (n > 1 && n < mn) { mn = n; mt = t } }
    if (mt < 0) { const s = []; for (let t = 0; t < T; t++) s.push(bits(D, t * W, W)[0]); if (valida(m, pistas, s)) sols.push(s); return }
    for (const c of bits(D, mt * W, W)) { const E = D.slice(); for (let i = 0; i < W; i++) E[mt * W + i] = 0; E[mt * W + (c >> 5)] = 1 << (c & 31); baja(E); if (sols.length >= lim || nodos > tope) return }
  };
  baja(P.ini.slice());
  return { sols, nodos, agotado: nodos > tope };
}

// ---------- Razonador humano ----------
// Parte de las fichas ya puestas y de lo descartado, y da el siguiente paso más sencillo con su motivo.
// nivel 1 pista directa · 2 única en su línea · 3 líneas o zonas reservadas · 4 parejas y pistas cruzadas · 5 suposición
export function razonador(m, pistas) {
  const P = problema(m, pistas), { T, W, esp } = P, nz = m.zonas.length, N = m.N;
  const quita = (D, t, B, dentro) => { let r = null; for (let i = 0; i < W; i++) { const x = D[t * W + i], y = dentro ? x & B[i] : x & ~B[i]; if (x != y) { r = r || []; let z = x & ~y; while (z) { const l = z & -z; r.push(i * 32 + 31 - Math.clz32(l)); z ^= l } } } return r };
  const dentro = (D, t, B) => { let a = 0, b = 0; for (let i = 0; i < W; i++) { a |= D[t * W + i] & B[i]; b |= D[t * W + i] & ~B[i] } return a ? b ? 1 : 2 : 0 };
  const saca = (D, el) => { for (const [t, cs] of el) for (const c of cs) D[t * W + (c >> 5)] &= ~(1 << (c & 31)) };
  // Estado básico: lee cada pista mirando solo las fichas ya colocadas
  const inicio = (puestas, desc = []) => {
    const D = P.ini.slice(), pon = puestas.slice();
    saca(D, desc);
    for (let t = 0; t < T; t++) if (pon[t] >= 0) coloca(D, pon, t, pon[t]);
    return { D, pon };
  };
  const coloca = (D, pon, t, c) => {
    pon[t] = c; for (let i = 0; i < W; i++) D[t * W + i] = 0; D[t * W + (c >> 5)] = 1 << (c & 31);
    const Q = m.choque[c]; for (let u = 0; u < T; u++) if (u != t && pon[u] < 0) for (let i = 0; i < W; i++) D[u * W + i] &= ~Q[i];
    for (const d of P.dos) if (d.a == t && pon[d.b] < 0) for (let i = 0; i < W; i++) D[d.b * W + i] &= d.t.ida[c][i]; else if (d.b == t && pon[d.a] < 0) for (let i = 0; i < W; i++) D[d.a * W + i] &= d.t.vta[c][i];
  };
  const grupos = (D, pon, soloPuestas) => { // descartes por «a solas», «éramos tres»…; con soloPuestas mira solo fichas colocadas
    const seg = (t, z) => soloPuestas ? pon[t] >= 0 && m.zon[pon[t]] == z ? 2 : dentro(D, t, m.mZon[z]) ? 1 : 0 : dentro(D, t, m.mZon[z]);
    for (const g of P.gru) for (let z = 0; z < nz; z++) {
      const e = seg(g.t, z); if (!e) continue;
      let min = 0, max = 0, esps = 0, pers = 0; const est = []; for (let t = 0; t < T; t++) { const x = est[t] = seg(t, z); if (x) max++; if (x == 2) { min++; if (t >= esp && t != g.t) esps++ } if (x && t < esp) pers++ }
      const lo = min + (e == 1 ? 1 : 0), k = g.g == 'solo' ? 1 : g.g == 'par' ? 2 : g.g == 'son' ? g.k : 0;
      if ((k && (lo > k || max < k)) || (g.g == 'con' && max < 2) || (g.g == 'par' && (esps || !pers))) { const q = quita(D, g.t, m.mZon[z]); if (q) return { t: g.t, z, g, por: lo > k ? 'lleno' : 'falta', el: [[g.t, q]] } }
      if (e == 2) {
        const el = [];
        if (g.g == 'par') for (let s = esp; s < T; s++) if (s != g.t && est[s] == 1) { const q = quita(D, s, m.mZon[z]); if (q) el.push([s, q]) }
        if (k && min == k) for (let s = 0; s < T; s++) if (est[s] == 1) { const q = quita(D, s, m.mZon[z]); if (q) el.push([s, q]) }
        if (el.length) return { t: g.t, z, g, por: 'cierra', el };
        if (((k && max == k) || (g.g == 'con' && max == 2)) && min < Math.max(k, 2)) for (let s = 0; s < T; s++) if (est[s] == 1) { const q = quita(D, s, m.mZon[z], true); if (q) el.push([s, q]) }
        if (el.length) return { t: g.t, z, g, por: 'completa', el };
      }
    }
    return null;
  };
  // Contradicción visible: una ficha sin casilla o una línea sin nadie
  const roto = (D, pon) => {
    for (let t = 0; t < T; t++) if (!cuenta(D, t * W, W)) return { sin: t };
    for (const L of m.lin) { let n = 0, f = 0; for (let t = 0; t < T; t++) { const e = dentro(D, t, L.b); if (e) n++; if (e == 2) f++ } if (!n) return { linea: L }; if (f > 1) return { doble: L } }
    return null;
  };
  const unica = (D, pon) => { let mejor = null; for (let t = 0; t < T; t++) if (pon[t] < 0 && cuenta(D, t * W, W) == 1) { const c = bits(D, t * W, W)[0]; const r = P.dos.filter(d => d.a == t || d.b == t).length; if (!mejor || r < mejor.r) mejor = { nivel: 1, tipo: 'directa', t, c, r } } return mejor };
  const linea = (D, pon) => {
    let r = null;
    for (const L of m.lin) {
      let n = 0, q = -1, ya = false; for (let t = 0; t < T; t++) { const e = dentro(D, t, L.b); if (e) { n++; q = t; if (pon[t] >= 0) ya = true } }
      if (ya || n != 1) continue; const el = quita(D, q, L.b, true), cs = bits(D, q * W, W).filter(c => L.b[c >> 5] >> (c & 31) & 1);
      if (cs.length == 1) return { nivel: 2, tipo: 'linea', t: q, c: cs[0], L }; if (el && !r) r = { nivel: 2, tipo: 'lineaEl', t: q, L, el: [[q, el]] };
    }
    return r;
  };
  const reserva = (D, pon) => {
    for (const L of m.lin) for (let t = 0; t < T; t++) if (pon[t] < 0 && dentro(D, t, L.b) == 2) { const el = []; for (let u = 0; u < T; u++) if (u != t && pon[u] < 0) { const q = quita(D, u, L.b); if (q) el.push([u, q]) } if (el.length) return { nivel: 3, tipo: 'reserva', t, L, el } }
    for (let p = 0; p < 3; p++) {
      const est = []; let min = 0, max = 0; for (let t = 0; t < T; t++) { est[t] = dentro(D, t, m.mPag[p]); if (est[t]) max++; if (est[t] == 2) min++ }
      if (min == N && max > N) { const el = []; for (let t = 0; t < T; t++) if (est[t] == 1) el.push([t, quita(D, t, m.mPag[p])]); return { nivel: 3, tipo: 'folioLleno', p, ts: est.map((e, t) => e == 2 ? t : -1).filter(t => t >= 0), el } }
      if (max == N && min < N) { const el = []; for (let t = 0; t < T; t++) if (est[t] == 1) el.push([t, quita(D, t, m.mPag[p], true)]); return { nivel: 3, tipo: 'folioJusto', p, el } }
    }
    const g = grupos(D, pon, false); return g && { nivel: 3, tipo: 'grupo', ...g };
  };
  const cruza = (D, pon) => {
    for (const d of P.dos) if (pon[d.a] < 0 || pon[d.b] < 0) for (let s = 0; s < 2; s++) {
      const a = s ? d.b : d.a, b = s ? d.a : d.b, tb = s ? d.t.vta : d.t.ida; if (pon[a] >= 0) continue;
      const q = bits(D, a * W, W).filter(c => { let ok = 0; for (let j = 0; j < W; j++) ok |= tb[c][j] & D[b * W + j]; return !ok });
      if (q.length) return { nivel: 4, tipo: 'cruce', t: a, u: b, dice: d.a, r: d.r, el: [[a, q]] };
    }
    for (let p = 0; p < 3; p++) for (let e = 0; e < 2; e++) {
      const Ls = m.lin.filter(L => L.p == p && L.e == e), lib = [];
      for (let t = 0; t < T; t++) if (pon[t] < 0) { if (dentro(D, t, m.mPag[p]) != 2) continue; const s = Ls.map((L, i) => dentro(D, t, L.b) ? i : -1).filter(i => i >= 0); if (s.length <= 3) lib.push({ t, s }) }
      for (let k = 2; k <= 3; k++) { // k fichas que se reparten k líneas
        const prueba = (i, ts, un) => {
          if (ts.length == k) { const el = []; for (let u = 0; u < T; u++) if (pon[u] < 0 && !ts.includes(u)) { const q = []; for (const x of un) { const y = quita(D, u, Ls[x].b); if (y) q.push(...y) } if (q.length) el.push([u, q]) } return el.length ? { nivel: 4, tipo: 'grupoLineas', ts, ls: [...un].map(x => Ls[x]), el } : null }
          for (; i < lib.length; i++) { const v = new Set([...un, ...lib[i].s]); if (v.size > k) continue; const r = prueba(i + 1, [...ts, lib[i].t], v); if (r) return r } return null
        };
        const r = prueba(0, [], new Set()); if (r) return r;
      }
      const vac = Ls.filter(L => !pon.some((c, t) => c >= 0 && m.pag[c] == p && (e ? m.col[c] : m.fil[c]) == L.i)); // k líneas que solo admiten k fichas
      for (let i = 0; i < vac.length; i++) for (let j = i + 1; j < vac.length; j++) {
        const ts = []; for (let t = 0; t < T; t++) if (dentro(D, t, vac[i].b) || dentro(D, t, vac[j].b)) ts.push(t); if (ts.length != 2) continue;
        const B = vac[i].b.map((x, q) => x | vac[j].b[q]), el = []; for (const t of ts) { const q = quita(D, t, B, true); if (q) el.push([t, q]) } if (el.length) return { nivel: 4, tipo: 'parOculto', ts, ls: [vac[i], vac[j]], el };
      }
    }
    return null;
  };
  const basico = (D, pon) => { // cierra consecuencias sencillas; devuelve la contradicción si aparece
    for (let k = 0; k < 400; k++) {
      let x = roto(D, pon); if (x) return x;
      const g = grupos(D, pon, true); if (g) { saca(D, g.el); continue }
      const s = unica(D, pon) || linea(D, pon) || reserva(D, pon); if (!s) return null;
      if (s.c >= 0) coloca(D, pon, s.t, s.c); else saca(D, s.el);
    }
    return null;
  };
  const supon = (D, pon) => {
    const ord = []; for (let t = 0; t < T; t++) if (pon[t] < 0) ord.push([cuenta(D, t * W, W), t]); ord.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    for (const [, t] of ord) for (const c of bits(D, t * W, W)) { const E = D.slice(), q = pon.slice(); coloca(E, q, t, c); const x = basico(E, q); if (x) return { nivel: 5, tipo: 'supon', t, x: c, choca: x, el: [[t, [c]]] } }
    return null;
  };
  // Da un paso. Aplica al estado las lecturas inmediatas de grupo (nivel 1)
  const paso = (E, max = 5) => {
    for (let k = 0; k < 60; k++) { const g = grupos(E.D, E.pon, true); if (!g) break; saca(E.D, g.el) }
    const s = unica(E.D, E.pon) || linea(E.D, E.pon) || (max > 2 && reserva(E.D, E.pon)) || (max > 3 && cruza(E.D, E.pon)) || (max > 4 && supon(E.D, E.pon)) || null;
    return s;
  };
  const aplica = (E, s) => { if (s.c >= 0) coloca(E.D, E.pon, s.t, s.c); else saca(E.D, s.el) };
  const resuelve = (max = 5) => { // resuelve entero y mide la dificultad
    const E = inicio(Array(T).fill(-1)), niv = [0, 0, 0, 0, 0, 0]; let n = 0;
    while (E.pon.some(c => c < 0)) { if (++n > 900 || roto(E.D, E.pon)) return null; const s = paso(E, max); if (!s) return { fin: false, niv, pon: E.pon, E }; niv[s.nivel]++; aplica(E, s) }
    return { fin: true, niv, pon: E.pon, max: niv.reduce((a, v, i) => v ? i : a, 0) };
  };
  return { inicio, paso, aplica, resuelve, T, esp, cand: (E, t) => bits(E.D, t * W, W) };
}
