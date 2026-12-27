// TRIFOLIO · de los hechos lógicos a frases en español (las mismas que se leen, se oyen y se verifican)
import { OBJ, AMB } from './datos.js';
export const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete'];
export const ESPECIAL = [{ n: 'la víctima', N: 'La víctima', rol: 'asesino', regla: 'Estaba a solas con su asesino' }, { n: 'el botín', N: 'El botín', rol: 'ladrón', regla: 'Estaba a solas con el ladrón' }, { n: 'el arma', N: 'El arma', rol: 'cómplice', regla: 'Estaba a solas con el cómplice' }];
export const de = n => n.startsWith('el ') ? 'del ' + n.slice(3) : 'de ' + n;
export const may = s => s[0].toUpperCase() + s.slice(1);
const junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
// c = contexto {amb, zonas[], nombre(t), T}
const REL = {
  mZ: x => `en la misma zona que ${x}`, mP: x => `en el mismo folio que ${x}`, mF: x => `en la misma fila que ${x}, pero en otro folio`, mC: x => `en la misma columna que ${x}, pero en otro folio`, mK: x => `en la misma casilla que ${x}, pero en otro folio`,
  F1: x => `justo una fila por encima ${de(x)}, en su mismo folio`, F2: x => `justo una fila por debajo ${de(x)}, en su mismo folio`, C1: x => `justo una columna a la izquierda ${de(x)}, en su mismo folio`, C2: x => `justo una columna a la derecha ${de(x)}, en su mismo folio`,
  aF: x => `más arriba que ${x}, en su mismo folio`, bF: x => `más abajo que ${x}, en su mismo folio`, aC: x => `más a la izquierda que ${x}, en su mismo folio`, bC: x => `más a la derecha que ${x}, en su mismo folio`
};
export function pista(ctx, t, hs) {
  const esp = t >= ctx.T - 3 ? t - ctx.T + 3 : -1, L = AMB[ctx.amb].l, pos = [], neg = [], al = [];
  const orden = ['P', 'Z', 'S', 'E', 'F', 'C', 'L']; const o = [...hs].sort((a, b) => (orden.indexOf(a[0]) + 1 || 20) - (orden.indexOf(b[0]) + 1 || 20));
  for (const [k, v] of o) {
    if (k == 'P') pos.push('en ' + L[v].n); else if (k == 'Z') pos.push('en ' + ctx.zonas[v].n); else if (k == 'S') pos.push(OBJ[v].en); else if (k == 'E') pos.push('en una esquina'); else if (k == 'F') pos.push(`en la fila ${v + 1}`); else if (k == 'C') pos.push(`en la columna ${v + 1}`);
    else if (k == 'L') al.push(OBJ[v].un); else if (REL[k]) pos.push(REL[k](ctx.nombre(v)));
    else if (k == 'nP') neg.push(esp == 0 ? `No estuvo en ${L[v].n}.` : esp > 0 ? `No estaba en ${L[v].n}.` : `No pisé ${L[v].n}.`); else if (k == 'nZ') neg.push(esp == 0 ? `No estuvo en ${ctx.zonas[v].n}.` : esp > 0 ? `No estaba en ${ctx.zonas[v].n}.` : `No estuve en ${ctx.zonas[v].n}.`);
    else if (k == 'nL') neg.push(`No tenía ${OBJ[v].un} al lado.`); else if (k == 'nS') neg.push('No estaba sobre ningún objeto.'); else if (k == 'xP') neg.push(`No estaba en el mismo folio que ${ctx.nombre(v)}.`);
    else if (k == 'solo') neg.push('En mi zona no había nadie más: ni víctima, ni botín, ni arma.'); else if (k == 'son') neg.push(`En mi zona éramos ${NUM[v]}.`);
  }
  if (al.length) { const i = pos.findIndex(x => /otro folio|mismo folio|misma zona/.test(x)), f = 'al lado de ' + junta(al); i < 0 ? pos.push(f) : pos.splice(i, 0, f) }
  if (esp >= 0) { const S = ESPECIAL[esp]; if (!hs.length) return ['Nadie recuerda dónde cayó la víctima.', 'El botín sigue sin aparecer.', 'Falta encontrar el arma del crimen.'][esp]; return pos.length ? [`${S.N} estaba ${pos.join(', ')}.`, ...neg].join(' ') : [S.N + ' ' + neg[0][0].toLowerCase() + neg[0].slice(1), ...neg.slice(1)].join(' ') }
  return pos.length ? [`Estaba ${pos.join(', ')}.`, ...neg].join(' ') : neg.join(' ');
}
