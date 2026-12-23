// Valida curriculum/ruta.json y los textos de cada idioma.
// Uso: node scripts/validar-ruta.mjs   (sale con código 1 si hay errores)
import { readFileSync } from 'node:fs';

const leer = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const ruta = leer('curriculum/ruta.json');
const errores = [];
const err = (m) => errores.push(m);

const ordenFase = new Map(ruta.fases.map((f, i) => [f.id, i]));
const temas = new Map();
for (const t of ruta.temas) {
  if (temas.has(t.id)) err(`Id repetido: ${t.id}`);
  temas.set(t.id, t);
  if (!ordenFase.has(t.fase)) err(`${t.id}: fase desconocida "${t.fase}"`);
  if (!(t.horas > 0)) err(`${t.id}: horas debe ser > 0`);
}

for (const t of ruta.temas) {
  for (const p of t.prereqs) {
    const pt = temas.get(p);
    if (!pt) { err(`${t.id}: prerrequisito inexistente ${p}`); continue; }
    if (ordenFase.get(pt.fase) > ordenFase.get(t.fase))
      err(`${t.id}: su prerrequisito ${p} está en una fase posterior`);
  }
}

// Ciclos (DFS con colores)
const color = new Map();
const visitar = (id, camino) => {
  if (color.get(id) === 1) { err(`Ciclo: ${[...camino, id].join(' → ')}`); return; }
  if (color.get(id) === 2) return;
  color.set(id, 1);
  for (const p of temas.get(id)?.prereqs ?? []) visitar(p, [...camino, id]);
  color.set(id, 2);
};
for (const id of temas.keys()) visitar(id, []);

// Textos por idioma
for (const idioma of ruta.idiomas) {
  const tx = leer(`curriculum/textos/${idioma}.json`);
  if (tx.idioma !== idioma) err(`[${idioma}] campo "idioma" incorrecto`);
  for (const f of ruta.fases) {
    const x = tx.fases?.[f.id];
    for (const k of ['nombre', 'descripcion', 'proyecto']) if (!x?.[k]) err(`[${idioma}] fase ${f.id}: falta ${k}`);
  }
  for (const id of temas.keys()) {
    const x = tx.temas?.[id];
    if (!x) { err(`[${idioma}] falta el tema ${id}`); continue; }
    for (const k of ['titulo', 'resumen', 'paraQue']) if (!x[k]) err(`[${idioma}] ${id}: falta ${k}`);
    if (!Array.isArray(x.objetivos) || x.objetivos.length < 2) err(`[${idioma}] ${id}: necesita al menos 2 objetivos`);
  }
  for (const id of Object.keys(tx.temas ?? {})) if (!temas.has(id)) err(`[${idioma}] tema sobrante ${id}`);
}

// Resumen
const porFase = ruta.fases.map((f) => {
  const ts = ruta.temas.filter((t) => t.fase === f.id);
  return `${f.id.padEnd(13)} ${String(ts.length).padStart(2)} temas  ${String(ts.reduce((s, t) => s + t.horas, 0)).padStart(3)} h`;
});
const total = ruta.temas.reduce((s, t) => s + t.horas, 0);
const nucleo = ruta.temas.filter((t) => !t.opcional).reduce((s, t) => s + t.horas, 0);
console.log(porFase.join('\n'));
console.log(`Total: ${ruta.temas.length} temas, ${total} h (${nucleo} h sin opcionales)`);

if (errores.length) {
  console.error(`\n${errores.length} error(es):\n- ${errores.join('\n- ')}`);
  process.exit(1);
}
console.log('OK: currículo válido');
