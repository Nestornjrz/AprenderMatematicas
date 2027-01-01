# AGENTS.md: instrucciones para agentes de código (Codex, Claude y otros)

Este archivo es la fuente común de instrucciones. Codex lo lee directamente; Claude Code lo importa desde `CLAUDE.md`. Si cambias una regla, cámbiala aquí.

## Qué es este proyecto

Una aplicación web **bilingüe (español / inglés)** que guía a una persona adulta, paso a paso, desde los tipos de números hasta la matemática de la estadística y la inteligencia artificial. Debe ser muy didáctica, interactiva y basada en evidencia sobre cómo se aprende mejor.

- Usuario principal: adulto de 51 años, hispanohablante, que aprende por su cuenta. Sin prisas artificiales, sin infantilizar.
- Objetivo: que los conceptos **queden firmes** (dominio real), en el menor tiempo razonable.

## Decisiones de base (no cambiar sin hablarlo con el usuario)

- **React + TypeScript** (Vite), sin servidor propio. Detalles y motivos en `docs/arquitectura.md`.
- **PWA instalable** que funciona sin conexión, publicada en **GitHub Pages** bajo `/AprenderMatematicas/`.
- Navegación con **hash router** (`#/…`), porque Pages no reescribe rutas.
- El progreso vive **en el dispositivo** (IndexedDB) y se pasa entre dispositivos exportando e importando.
- No añadas dependencias fuera del stack de `docs/arquitectura.md` sin justificarlo en el PR.

## Documentos que debes leer antes de trabajar

| Documento | Para qué |
|---|---|
| `curriculum/ruta.json` | Estructura del currículo: temas, fases, prerrequisitos, horas. **Fuente única de verdad.** |
| `curriculum/textos/{es,en}.json` | Textos de cada tema y fase por idioma (mismas claves). |
| `docs/didactica.md` | Principios pedagógicos obligatorios y el ciclo de cada sesión. |
| `docs/arquitectura.md` | Stack, estructura de carpetas, modelo de datos e internacionalización. |
| `docs/plantilla-leccion.md` | Formato de una lección y de sus ejercicios. |
| `docs/backlog.md` | Tareas ordenadas por hitos, con criterios de aceptación. |
| `docs/flujo-ia.md` | Cómo colaboran Claude y Codex (ramas, PR, revisión cruzada). |

Para saber en qué punto está el proyecto, usa el skill `estado` (`.claude/skills/estado/SKILL.md`), que ejecuta `node scripts/estado.mjs`.

## Reglas no negociables

1. **Bilingüe siempre.** Ningún texto visible al usuario se escribe directamente en el código: va en los archivos de idioma (`src/locales/{es,en}.json` para la interfaz, `curriculum/textos/` y `content/` para el contenido). Toda funcionalidad o contenido nuevo se entrega **en los dos idiomas** en el mismo PR. Cambiar de idioma es un solo clic, no recarga la página y conserva el lugar donde estaba el usuario.
2. **Corrección matemática.** Cada ejercicio tiene solución verificada por un test automático. Nada de fórmulas copiadas sin comprobar.
3. **Didáctica primero.** Toda lección sigue `docs/plantilla-leccion.md` y los principios de `docs/didactica.md`. Si una decisión técnica choca con la didáctica, gana la didáctica y se discute en el PR.
4. **Accesibilidad para un adulto.** Texto base ≥ 18 px, contraste AA, objetivos táctiles ≥ 44 px, todo usable con teclado, sin límites de tiempo en los ejercicios, respeta `prefers-reduced-motion`.
5. **Currículo válido.** Si tocas `curriculum/`, ejecuta `node scripts/validar-ruta.mjs` y debe terminar en `OK`.
6. **Privacidad.** El progreso se guarda en el dispositivo (IndexedDB). Ningún dato personal sale del navegador sin una decisión explícita del usuario.
7. **Cambios pequeños.** Un PR = una tarea del backlog. Si una tarea crece, divídela.

## Convenciones

- Código (variables, funciones, componentes, archivos de `src/`): **inglés**. Contenido y documentación: español, con su versión en inglés cuando la ve el usuario.
- Las claves de datos del currículo ya están en español (`titulo`, `resumen`, `objetivos`, `paraQue`, `prereqs`, `horas`): no las renombres.
- TypeScript en modo `strict`. Sin `any` salvo justificación en un comentario.
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `content:`, `test:`, `refactor:`, `chore:`). Usa `content:` para lecciones y ejercicios.
- Ramas: `feat/<tarea>`, `fix/<tema>`, `content/<id-tema>` (por ejemplo `content/N3`).
- Formato con Prettier; lint con ESLint. No desactives reglas sin explicarlo.

## Comandos

```bash
node scripts/validar-ruta.mjs          # valida el currículo (ya disponible)
python -m http.server 8000             # sirve el prototipo del mapa en http://localhost:8000/mapa/
```

Cuando exista la app (Hito 0 del backlog), se documentarán aquí:

```bash
npm install
npm run dev        # servidor de desarrollo
npm test           # pruebas unitarias (Vitest)
npm run e2e        # pruebas de extremo a extremo (Playwright)
npm run lint       # ESLint + comprobación de tipos
npm run check      # todo lo anterior + validar-ruta: debe pasar antes de abrir un PR
```

## Definición de terminado (para cualquier PR)

- [ ] `npm run check` pasa (o, antes del Hito 0, `node scripts/validar-ruta.mjs`).
- [ ] Textos nuevos en español **y** en inglés; probado cambiando de idioma.
- [ ] Probado a 400 px de ancho y en escritorio, con teclado.
- [ ] Ejercicios nuevos con test que verifica la solución.
- [ ] Descripción del PR con qué cambia, cómo probarlo y capturas si hay interfaz.
