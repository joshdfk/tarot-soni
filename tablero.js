// TRIFOLIO · monta cada folio una sola vez en un lienzo a la resolución del teléfono (luego no se vuelve a pintar)
import { AMB, OBJ } from './datos.js'; import { variante, VER } from './variantes.js';
export const RUTA = { o: 'img/o/', s: 'img/s/', m: 'img/m/', x: '.webp' + VER };
const cache = new Map();
export function imagen(u) { // carga y descodifica fuera del hilo principal
  if (cache.has(u)) { const p = cache.get(u); cache.delete(u); cache.set(u, p); return p }
  const p = new Promise(ok => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = u }); cache.set(u, p);
  if (cache.size > 90) cache.delete(cache.keys().next().value); return p;
}
export const suelta = () => cache.clear();
// ---- suelos: variante más parecida al color de la zona ----
const TON = { mad: ['#5a3a22', '#8a6238', '#6a5846', '#3d2517'], par: ['#7a5230', '#4a2d1b'], dam: ['#8f8a84', '#6e8380', '#98775f'], hid: ['#a89a82', '#7f9a98', '#b0986a'], mar: ['#b9b2a6', '#3a3a3e'], pie: ['#77716a', '#8a7860'], ado: ['#6a655e'], tie: ['#5f4630'], are: ['#b08f5c', '#a3875f'], hie: ['#3a5222', '#7a6c30'], nie: ['#c4d0da'], hlo: ['#7ba3b4'], moq: ['#4a1418', '#1c2b3c', '#1f3a30', '#3a2038'], tat: ['#8f8a55'], ros: ['#8a4a2e', '#7a5a42'] };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), tono = h => { const [r, g, b] = rgb(h), a = Math.max(r, g, b), c = a - Math.min(r, g, b); return [r - (g + b) / 2, g - (r + b) / 2, b - (r + g) / 2].map(x => x / (c + 40)).concat(a / 340) };
export function suelos(caso, p) { // clave de textura para cada zona del folio, sin repetir la misma entre vecinas si se puede
  const f = caso.f[p], def = AMB[caso.a].l[f.l].z, N = caso.N, us = [], vec = (a, b) => { for (let i = 0; i < N * N; i++) if (f.z[i] == a && ((i % N < N - 1 && f.z[i + 1] == b) || (i % N && f.z[i - 1] == b) || f.z[i + N] == b || f.z[i - N] == b)) return true; return false };
  f.zi.forEach((q, z) => { const d = def[q], t = tono(d.c), v = TON[d.s].map((c, i) => { const u = tono(c); let e = t.reduce((s, x, j) => s + (x - u[j]) ** 2, 0); us.forEach((o, y) => { if (o == d.s + i) e += vec(z, y) ? 3 : .4 }); return [e, i] }).sort((a, b) => a[0] - b[0]); us.push(d.s + v[0][1]) });
  return us;
}
export const urls = (caso, p) => { const f = caso.f[p], L = AMB[caso.a].l[f.l]; return [...new Set([...suelos(caso, p).map(s => RUTA.s + 's_' + s + RUTA.x), RUTA.m + 'm_' + L.lim + '_h' + RUTA.x, RUTA.m + 'm_' + L.lim + '_v' + RUTA.x, ...f.o.map(o => RUTA.o + ficha(o, caso.a) + RUTA.x)])] };
const ficha = ([k, , , w, h], a) => `${k}_${variante(k, a)}_${w}${h}`;
const LUZ = { hoguera: ['255,140,50', 1.7, .5], farola: ['255,190,110', 1.6, .42], candelabro: ['255,170,80', 1.35, .42], farolillo: ['255,150,70', 1.3, .42], lampara: ['255,190,120', 1.45, .42], chimenea: ['255,130,50', 1.6, .5], estufa: ['255,120,50', 1.1, .35], fogon: ['255,130,60', 1., .3], foco: ['255,236,200', 1.9, .4], ordenador: ['120,190,255', 1.1, .3], nevera: ['170,215,255', .9, .16], altar: ['255,180,90', 1.2, .3], caldero: ['255,130,60', .8, .2], meteorito: ['150,190,255', 1., .2] };
const FUERA = new Set(['calle', 'campo', 'mar', 'montes', 'desierto', 'oeste', 'ciudad', 'cerezos', 'canal', 'polo', 'sabana', 'arcos', 'cueva']);
export const MARGEN = .3; // franja de los números, en casillas
export async function pinta(cv, caso, p, px) {
  const N = caso.N, f = caso.f[p], L = AMB[caso.a].l[f.l], us = suelos(caso, p); await Promise.all(urls(caso, p).map(imagen));
  const c = px / (N + MARGEN + .2), M = MARGEN * c, zd = (r, q) => r < 0 || q < 0 || r >= N || q >= N ? -1 : f.z[r * N + q];
  cv.width = cv.height = Math.round(px); const g = cv.getContext('2d', { alpha: false }); g.imageSmoothingQuality = 'high'; g.fillStyle = '#0b0f0e'; g.fillRect(0, 0, px, px); g.save(); g.translate(M, M);
  const trazo = z => { g.beginPath(); for (let i = 0; i < N * N; i++) if (f.z[i] == z) g.rect((i % N) * c - .5, (i / N | 0) * c - .5, c + 1, c + 1) };
  for (let z = 0; z < f.zi.length; z++) {
    const im = await imagen(RUTA.s + 's_' + us[z] + RUTA.x), d = L.z[f.zi[z]]; const cs = f.z.map((v, i) => v == z ? i : -1).filter(i => i >= 0), r0 = Math.min(...cs.map(i => i / N | 0)), q0 = Math.min(...cs.map(i => i % N)), w = Math.max(...cs.map(i => i % N)) - q0 + 1, h = Math.max(...cs.map(i => i / N | 0)) - r0 + 1;
    g.save(); trazo(z); g.clip();
    if (im) { const S = 5 * c, dx = (z * .37 % 1) * Math.max(0, 5 - w), dy = (z * .61 % 1) * Math.max(0, 5 - h); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) if ((x < 1 || w > 5) && (y < 1 || h > 5)) { g.save(); g.translate((q0 - (x ? 0 : Math.floor(dx))) * c + x * 2 * S, (r0 - (y ? 0 : Math.floor(dy))) * c + y * 2 * S); g.scale(x ? -1 : 1, y ? -1 : 1); g.drawImage(im, 0, 0, S, S); g.restore() } } else { g.fillStyle = d.c; g.fillRect(0, 0, N * c, N * c) }
    g.globalCompositeOperation = 'soft-light'; g.globalAlpha = .55; g.fillStyle = d.c; g.fillRect(0, 0, N * c, N * c); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    for (const i of cs) { // sombra de contacto junto a los muros
      const r = i / N | 0, q = i % N, y = r * c, x = q * c, so = (x0, y0, x1, y1, a, X, Y, W, H) => { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, `rgba(4,7,8,${a})`); l.addColorStop(1, 'rgba(4,7,8,0)'); g.fillStyle = l; g.fillRect(X, Y, W, H) };
      if (zd(r - 1, q) != z) so(0, y, 0, y + c * .42, .62, x, y, c + 1, c * .42); if (zd(r, q - 1) != z) so(x, 0, x + c * .4, 0, .5, x, y, c * .4, c + 1); if (zd(r, q + 1) != z) so(x + c, 0, x + c * .86, 0, .32, x + c * .86, y, c * .14, c + 1); if (zd(r + 1, q) != z) so(0, y + c, 0, y + c * .8, .4, x, y + c * .8, c + 1, c * .2);
    }
    g.restore();
  }
  // cuadrícula fina
  const e = Math.max(1, Math.round(px / 620)); for (let i = 1; i < N; i++) for (let j = 0; j < N; j++) { if (zd(j, i) == zd(j, i - 1)) { g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(i * c, j * c, e, c); g.fillStyle = 'rgba(255,248,232,.26)'; g.fillRect(i * c - e, j * c, e, c) } if (zd(i, j) == zd(i - 1, j)) { g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(j * c, i * c, c, e); g.fillStyle = 'rgba(255,248,232,.26)'; g.fillRect(j * c, i * c - e, c, e) } }
  const mh = await imagen(RUTA.m + 'm_' + L.lim + '_h' + RUTA.x), mv = await imagen(RUTA.m + 'm_' + L.lim + '_v' + RUTA.x), ob = []; for (const o of f.o) ob.push([o, await imagen(RUTA.o + ficha(o, caso.a) + RUTA.x)]);
  const H = (r, q) => mh ? g.drawImage(mh, q * c, (r - .4) * c, c, .7 * c) : (g.fillStyle = L.muro, g.fillRect(q * c, (r - .3) * c, c, .34 * c)), V = (r, q) => mv ? g.drawImage(mv, (q - .25) * c, r * c, .7 * c, c) : (g.fillStyle = L.muro, g.fillRect((q - .05) * c, r * c, .1 * c, c));
  for (let r = 0; r <= N; r++) {
    for (let q = 0; q < N; q++) if (zd(r - 1, q) != zd(r, q)) H(r, q); if (r == N) break;
    for (let q = 0; q <= N; q++) if (zd(r, q - 1) != zd(r, q)) V(r, q);
    for (const [[k, y, x, w, h], im] of ob) if (y + h - 1 == r) { if (im) g.drawImage(im, (x - .14) * c, (y - .34) * c, (w + .5) * c, (h + .46) * c); else { g.fillStyle = '#0008'; g.fillRect((x + .15) * c, (y + .15) * c, (w - .3) * c, (h - .3) * c); g.fillStyle = '#fff'; g.font = `${c * .15}px sans-serif`; g.fillText(k, (x + .18) * c, (y + .5) * c) } }
  }
  // luz: penumbra general y focos cálidos
  g.restore(); const fu = FUERA.has(L.fondo); g.globalCompositeOperation = 'multiply'; g.fillStyle = fu ? '#b2bdd0' : '#d6cdc2'; g.fillRect(0, 0, px, px); const v = g.createRadialGradient(px * .46, px * .42, px * .22, px * .5, px * .5, px * .78); v.addColorStop(0, '#ffffff'); v.addColorStop(1, fu ? '#717e98' : '#7a6e66'); g.fillStyle = v; g.fillRect(0, 0, px, px);
  g.globalCompositeOperation = 'lighter'; for (const [k, y, x, w, h] of f.o) if (LUZ[k]) { const [col, R, a] = LUZ[k], X = M + (x + w / 2) * c, Y = M + (y + h / 2 - .1) * c, l = g.createRadialGradient(X, Y, 0, X, Y, R * c); l.addColorStop(0, `rgba(${col},${a * (fu ? 1.1 : .8)})`); l.addColorStop(.35, `rgba(${col},${a * .38})`); l.addColorStop(1, `rgba(${col},0)`); g.fillStyle = l; g.fillRect(X - R * c, Y - R * c, 2 * R * c, 2 * R * c) }
  g.globalCompositeOperation = 'source-over'; return { c, M };
}
