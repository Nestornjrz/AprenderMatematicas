# Backlog

Tareas ordenadas. Cada una es un PR. Márcala `[x]` en su propio PR: contará como hecha al fusionarlo. Los criterios de aceptación se suman siempre a la «definición de terminado» de `AGENTS.md`.

Estrategia: primero una **fase completa y excelente** (Fase 1, Números y lógica) de principio a fin, y solo después ampliar el contenido. Así validas el método aprendiendo de verdad antes de invertir en las demás fases.

## Pendientes del usuario

Lo que depende de ti y no es una tarea de código. `/estado` muestra los que sigan abiertos.

- [ ] **Conectar Codex al repositorio.** Para que pueda abrir y revisar PR (`docs/flujo-ia.md`, «Preparación única»).
- [x] **Proteger la rama `main` en GitHub.** Exigir PR y que pase la comprobación `check`.

## Hito 0: base del proyecto

- [x] **H0-1 · Andamiaje.** Vite + React + TypeScript strict, React Router con `createHashRouter`, CSS Modules, ESLint, Prettier, Vitest, Playwright y los scripts `dev`, `build`, `preview`, `test`, `e2e`, `lint` y `check` (este último incluye `node scripts/validar-ruta.mjs`). `base: '/AprenderMatematicas/'` en `vite.config.ts`.
  - Acepta: `npm run check` pasa en un proyecto vacío; `npm run build && npm run preview` sirve la app bajo `/AprenderMatematicas/`; los comandos se documentan en `AGENTS.md`.
- [x] **H0-2 · Integración continua.** GitHub Actions ejecuta `npm run check` (que ya incluye `npm run e2e`) en cada PR.
- [x] **H0-3 · Idiomas.** react-i18next con `es` y `en`, botón de idioma en la cabecera, preferencia guardada, regla de lint que prohíbe texto literal en JSX.
  - Acepta: un test e2e cambia de idioma con un clic y comprueba que la pantalla cambia sin recargar.
- [ ] **H0-4 · Diseño base.** Tipografía (texto ≥ 18 px), colores claro/oscuro tomados del prototipo `mapa/index.html` como variables CSS, ajuste de tamaño de letra en la configuración, layout adaptable de 360 px a escritorio.
- [ ] **H0-5 · Publicación en GitHub Pages.** Workflow de GitHub Actions que, en cada fusión a `main`, ejecuta `npm run check`, construye y publica con `actions/upload-pages-artifact` + `actions/deploy-pages`.
  - Acepta: la app se abre en `https://<usuario>.github.io/AprenderMatematicas/`, también entrando directamente por un enlace interno (`…/#/…`). Requiere el repositorio público y Pages configurado con «GitHub Actions» como origen.
- [x] **H0-6 · Comando `/estado`.** `scripts/estado.mjs` lee el backlog de `origin/main` y los PR abiertos; el skill `estado` lo presenta en Claude Code y en Codex.
  - Acepta: muestra la próxima acción, el avance por hito, los PR abiertos y los pendientes del usuario; avisa si algo no se pudo consultar.

## Hito 1: el mapa dentro de la app

- [ ] **H1-1 · Capa de datos del currículo.** `src/lib/curriculum.ts` carga `curriculum/ruta.json` y los textos del idioma activo, con tipos TypeScript y funciones `prerequisites()`, `unlocks()`, `nextRecommended()`.
  - Acepta: tests unitarios de cada función.
- [ ] **H1-2 · Mapa en React.** Portar `mapa/index.html` a `src/features/map/` conservando el diseño y el comportamiento (selección, panel, aristas, estado, siguiente paso, ritmo semanal).
- [ ] **H1-3 · Progreso persistente.** Dexie/IndexedDB según `docs/arquitectura.md`; importa el progreso del prototipo (`localStorage` `ruta-mate-v1`).
- [ ] **H1-4 · PWA instalable.** vite-plugin-pwa con manifiesto bilingüe, `start_url` y `scope` bajo `/AprenderMatematicas/`, iconos 192/512 px, icono *maskable* y `apple-touch-icon`; precaché de la app (sin Pyodide); aviso «Hay una versión nueva» en lugar de recargar a la fuerza; `navigator.storage.persist()` al arrancar.
  - Acepta: Lighthouse marca la app como instalable; se instala en Windows (Chrome/Edge), Android (Chrome) e iPhone (Safari → Añadir a pantalla de inicio); con el modo avión activado abre y muestra el mapa y el progreso.

## Hito 2: motor de lecciones

- [ ] **H2-1 · Reproductor de sesión.** Carga el MDX del idioma activo y guía por los seis pasos con barra de progreso; se puede pausar y continuar.
- [ ] **H2-2 · Componentes matemáticos.** `<Formula>` (KaTeX), `<MathInput>` (MathLive), `<Graph>` (Mafs) con ejemplos en una página de catálogo.
- [ ] **H2-3 · Motor de ejercicios.** Tipos `numero`, `expresion`, `opcion` y `ordenar`; corrección por equivalencia (Compute Engine); pistas en tres niveles; feedback por error típico.
  - Acepta: tests de corrección (`2(x+1)` equivale a `2x+2`; acepta `0,5` y `0.5`).
- [ ] **H2-4 · Criterio de dominio.** Práctica final ≥ 80 % → estado `practiced`; repaso diferido superado → `mastered`.

## Hito 3: repaso espaciado

- [ ] **H3-1 · Tarjetas FSRS** (ts-fsrs) por objetivo, creadas al practicar un tema.
- [ ] **H3-2 · Repaso diario** de 5–10 minutos, intercalado entre temas, integrado como primer paso de cada sesión.
- [ ] **H3-3 · Panel de progreso.** Racha suave, minutos de la semana, temas dominados y próximos repasos.
- [ ] **H3-4 · Exportar e importar progreso.** Archivo JSON con versión y código QR para pasarlo a otro dispositivo; al importar, fusiona quedándose con el dato más reciente de cada tema.
  - Acepta: exportar en un navegador e importar en otro deja el mismo progreso y los mismos repasos pendientes; un archivo de una versión antigua se convierte sin perder datos.

## Hito 4: contenido de la Fase 1 (Números y lógica)

Una tarea por tema; se pueden hacer en paralelo (carpetas distintas).

- [ ] **H4-0 · Diagnóstico de la Fase 1.**
- [ ] **H4-1 · N1** Naturales y enteros
- [ ] **H4-2 · N2** Divisibilidad y primos
- [ ] **H4-3 · N3** Fracciones y porcentajes
- [ ] **H4-4 · N4** Potencias y raíces
- [ ] **H4-5 · N5** Irracionales y reales
- [ ] **H4-6 · N6** Conjuntos y lógica
- [ ] **H4-7 · Proyecto de la fase** (mapa de los números)

**Hito de validación:** estudia tú la Fase 1 completa durante 2–3 semanas y anota qué ayuda y qué sobra. Ajusta la plantilla antes de seguir.

## Hito 5: resto del contenido

Repetir el Hito 4 para cada fase, en orden: Álgebra → Funciones, gráficos y datos → Álgebra lineal / Cálculo / Probabilidad (pueden alternarse) → Estadística → Matemática de la IA.

- [ ] **H5-1 · Pyodide** para los talleres de Python (necesario antes de PY1), con carga diferida y barra de progreso real de la descarga.
- [ ] **H5-2 · Gráficos de datos** con Observable Plot (necesario antes de F8 y PY3).

## Hito 6: opcional

- [ ] **H6-1 · Tutor con IA.** Comenta las explicaciones del paso «Explícalo» y responde dudas sobre la lección actual (API de Claude a través de una función de servidor).
- [ ] **H6-2 · Leer en voz alta** las explicaciones con la Web Speech API, en el idioma activo.
- [ ] **H6-3 · Sincronización automática** entre dispositivos (requiere servicio externo y cuentas; evaluar antes de empezar).
