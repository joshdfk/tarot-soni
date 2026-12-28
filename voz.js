import { VER } from './variantes.js';
// TRIFOLIO · sonido: voces grabadas por caso, música y efectos sintetizados
let ctx = null, sal, gVoz, gMus, gFx, fuente = null, turno = 0, mus = null, musId = '', aj = { voz: 1, test: 1, mus: 1, fx: 1 };
const bufs = new Map();
export const ajusta = a => { aj = a; if (!ctx) return; gVoz.gain.value = aj.voz ? 1 : 0; gFx.gain.value = aj.fx ? .55 : 0; gMus.gain.setTargetAtTime(aj.mus ? .3 : 0, ctx.currentTime, .3); if (!aj.voz) calla() };
export function despierta() {
  if (ctx) { if (ctx.state != 'running') ctx.resume().catch(() => { }); return ctx }
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch { }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }) } catch { return null }
  sal = ctx.createDynamicsCompressor(); sal.threshold.value = -14; sal.ratio.value = 3; sal.connect(ctx.destination); [gVoz, gMus, gFx] = [0, 0, 0].map(() => { const g = ctx.createGain(); g.connect(sal); return g }); gMus.gain.value = 0; ajusta(aj); if (musId) { const m = musId; musId = ''; musica(m) } return ctx;
}
document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { calla(); ctx.suspend().catch(() => { }) } else ctx.resume().catch(() => { }) });
const baja = async u => { const r = await fetch(u); if (!r.ok) throw r.status; const b = await r.arrayBuffer(); const o = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 24000); return await new Promise((ok, no) => { const p = o.decodeAudioData(b, ok, no); if (p && p.then) p.then(ok, no) }) };
export function carga(id) { if (!bufs.has(id)) { const p = baja(`voz/${id}.mp3${VER}`); p.catch(() => bufs.delete(id)); bufs.set(id, p); while (bufs.size > 4) bufs.delete(bufs.keys().next().value) } return bufs.get(id) }
let tiempos = null; export const conTiempos = t => tiempos = t;
export function calla() { turno++; if (fuente) { try { fuente.onended = null; fuente.stop() } catch { } fuente = null } try { window.speechSynthesis && speechSynthesis.cancel() } catch { } if (ctx && aj.mus) gMus.gain.setTargetAtTime(.3, ctx.currentTime, .5); if (alCallar) { const f = alCallar; alCallar = null; f(false) } }
let alCallar = null; const espera = ms => new Promise(r => setTimeout(r, ms));
// Dice el fragmento i de la pista id. Devuelve true si terminó y false si se interrumpió
export async function di(id, i, texto, tipo = 'voz') {
  calla(); if (!aj.voz || (tipo == 'test' && !aj.test)) return true; const yo = turno; if (!despierta()) return true;
  let b = null; try { b = await Promise.race([carga(id), espera(9000).then(() => null)]) } catch { } if (yo != turno) return false; const t = tiempos && tiempos[id];
  if (aj.mus) gMus.gain.setTargetAtTime(.11, ctx.currentTime, .25);
  return new Promise(ok => {
    alCallar = ok; const fin = () => { if (yo != turno) return; alCallar = null; fuente = null; if (aj.mus) gMus.gain.setTargetAtTime(.3, ctx.currentTime, .9); ok(true) };
    if (b && t) { fuente = ctx.createBufferSource(); fuente.buffer = b; fuente.connect(gVoz); fuente.onended = fin; fuente.start(0, t[2 * i] / 100 + .03, t[2 * i + 1] / 100 + .05) }
    else if (window.speechSynthesis && texto) { const u = new SpeechSynthesisUtterance(texto); u.lang = 'es-ES'; const v = speechSynthesis.getVoices().find(v => /^es/i.test(v.lang)); if (v) u.voice = v; u.onend = u.onerror = fin; speechSynthesis.speak(u) } else setTimeout(fin, 60 * (texto || '').length);
  });
}
export const dura = (id, i) => tiempos && tiempos[id] ? tiempos[id][2 * i + 1] / 100 : 0;
export async function musica(id) { if (musId == id) return; musId = id; if (!ctx) return; const v = mus; if (v) { v.g.gain.setTargetAtTime(0, ctx.currentTime, .8); setTimeout(() => { try { v.s.stop() } catch { } }, 3500) } mus = null; if (!id) return; try { const r = await fetch(`musica/${id}.mp3${VER}`), b = await ctx.decodeAudioData(await r.arrayBuffer()); if (musId != id) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = b.duration - .05; g.gain.value = 0; g.gain.setTargetAtTime(1, ctx.currentTime, 1.4); s.connect(g); g.connect(gMus); s.start(); mus = { s, g } } catch { } }
// efectos breves
const env = (g, t, a, d) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .004); g.gain.exponentialRampToValueAtTime(.0008, t + d) };
const tono = (f, a, d, tp = 'sine', f2 = 0, q = 0) => { const t = ctx.currentTime + q, o = ctx.createOscillator(), g = ctx.createGain(); o.type = tp; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * .7); env(g, t, a, d); o.connect(g); g.connect(gFx); o.start(t); o.stop(t + d + .05) };
let rb = null; const ruido = (f, a, d, q = 1, tp = 'bandpass', r = 0) => { if (!rb) { rb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const x = rb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1 } const t = ctx.currentTime + r, s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = rb; b.type = tp; b.frequency.value = f; b.Q.value = q; env(g, t, a, d); s.connect(b); b.connect(g); g.connect(gFx); s.start(t, Math.random() * .5, d + .05) };
const FX = { pon: () => { tono(170, .5, .13, 'sine', 90); ruido(1900, .22, .05, .8) }, quita: () => { ruido(2600, .16, .09, .7); tono(240, .14, .08, 'sine', 330) }, no: () => { tono(120, .32, .2, 'triangle', 84); tono(127, .2, .2, 'triangle', 88) }, toca: () => ruido(3200, .1, .03, 1.2), bien: () => { [392, 523.25, 659.25].forEach((f, i) => tono(f, .16, .7, 'triangle', 0, i * .09)) }, sello: () => { tono(88, .9, .24, 'sine', 42); ruido(700, .5, .09, .6); ruido(3800, .16, .04, 1) }, hoja: () => { ruido(2400, .2, .24, .5, 'highpass'); ruido(5200, .1, .3, .6, 'bandpass', .05) }, fin: () => { [130.8, 196, 261.6, 311.1, 392].forEach((f, i) => tono(f, .2, 2.2, 'triangle', 0, i * .13)) } };
export const fx = n => { if (ctx && aj.fx && ctx.state == 'running') try { FX[n]() } catch { } };
