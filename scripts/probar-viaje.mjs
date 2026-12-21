// Verifica el bloque de viaje (S16-S18, 21 dic 2026 → 10 ene 2027).
//
// Lo importante: que esas tres semanas no pidan nado ni bici de ruta, que los
// totales del plan salgan de los minutos de las sesiones, y que las semanas de
// los lados queden igual que antes.
//
//   node scripts/probar-viaje.mjs
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { writeFile, rm } from 'node:fs/promises';

const RAIZ = dirname(dirname(fileURLToPath(import.meta.url)));
const ENTRADA = join(RAIZ, '.tmp-viaje-entrada.ts');
const SALIDA = join(RAIZ, '.tmp-viaje.mjs');

await writeFile(ENTRADA, `
export { SEMANAS } from './src/app/data/plan.data';
export { SEMANA_BASE } from './src/app/data/sesiones.data';
export { diasDe, esViaje } from './src/app/data/viaje.data';
export { volumenPorSesion, claveSesion } from './src/app/data/volumen';
export { aplicarAdaptacion } from './src/app/data/adaptacion';
`);
await build({ entryPoints: [ENTRADA], outfile: SALIDA, bundle: true,
              format: 'esm', platform: 'node', logLevel: 'silent' });
const m = await import(pathToFileURL(SALIDA).href);
await rm(ENTRADA); await rm(SALIDA);

const { SEMANAS, SEMANA_BASE, diasDe, esViaje, volumenPorSesion, claveSesion, aplicarAdaptacion } = m;

let f = 0;
const ok = (n, c, x = '') => { if (!c) f++; console.log(`${c ? 'OK ' : 'X  '} ${n}${x ? ' — ' + x : ''}`); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;

const viaje = SEMANAS.filter(s => esViaje(s.n));
ok('son tres semanas, del 21 dic al 10 ene',
   viaje.length === 3 && viaje[0].inicio === '2026-12-21' && viaje[2].fin === '2027-01-10');

for (const s of viaje) {
  const dias = diasDe(s.n);
  const ses = dias.flatMap(d => d.sesiones);
  const min = ds => ses.filter(x => !ds || ds.includes(x.disciplina)).reduce((a, x) => a + x.min, 0);

  ok(`S${s.n}: siete días en orden`, dias.map(d => d.dow).join('') === '1234567');
  ok(`S${s.n}: sin nado ni brick`, !ses.some(x => ['nado', 'brick'].includes(x.disciplina)) && s.nadoM === 0);
  ok(`S${s.n}: horas = minutos de las sesiones`, cerca(s.horas, min() / 60, 0.06), `${s.horas} h vs ${min()} min`);
  ok(`S${s.n}: bici a 18 km/h`, cerca(s.biciKm, min(['bici']) * 0.3, 0.6), `${s.biciKm} km`);
  ok(`S${s.n}: trote a 8:00/km`, cerca(s.correKm, min(['corre']) / 8, 0.06), `${s.correKm} km`);
  ok(`S${s.n}: días de fuerza`, s.crossfitDias === ses.filter(x => x.disciplina === 'fuerza').length);
  ok(`S${s.n}: el descanso siempre explica algo`, dias.every(d => d.sesiones.length || d.descanso));
  ok(`S${s.n}: el ajuste automático no la toca`,
     aplicarAdaptacion(s, { nadoM: 1.3, biciKm: 1.3, correKm: 1.3, horas: 1.3 }) === s);
}

const diez = volumenPorSesion(SEMANAS[16]).get(claveSesion(5, 0));
ok('el 10K del viernes 1 de enero vale 10 km', cerca(diez.correKm, 10, 0.05), diez.correKm.toFixed(2));

ok('S15 y S19 siguen con la semana normal', diasDe(15) === SEMANA_BASE && diasDe(19) === SEMANA_BASE);
ok('S19 vuelve a pedir nado', SEMANAS[18].nadoM > 0, `${SEMANAS[18].nadoM} m`);

console.log(f ? `\n${f} fallas` : '\nTodo bien');
process.exit(f ? 1 : 0);
