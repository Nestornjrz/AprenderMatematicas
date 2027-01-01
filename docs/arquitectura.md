# Arquitectura

## Resumen

Aplicación web instalable (PWA) hecha con **React + TypeScript**, publicada en **GitHub Pages**, que funciona **sin conexión** en el ordenador, la tableta y el móvil. No tiene servidor propio: todo el progreso vive en el dispositivo y se puede pasar de uno a otro exportándolo e importándolo.

## Decisiones tomadas

| Decisión | Elección | Alternativas descartadas |
|---|---|---|
| Lenguaje y framework | **React + TypeScript** | HTML/CSS/JS sin framework o Web Components: más ligeros, pero sin una estructura común es difícil que dos agentes mantengan el código ordenado durante meses, y conservar el estado al cambiar de idioma habría que programarlo pantalla por pantalla. |
| Tipo de app | **PWA** (web instalable) | App nativa (Flutter, React Native): exige publicar en tiendas, con cuotas y revisiones. |
| Alojamiento | **GitHub Pages** | Next.js con servidor, Netlify, Vercel: no hace falta servidor y Pages es gratuito e integrado con el repositorio. |
| Datos del usuario | **En el dispositivo** (IndexedDB) | Backend con cuentas: innecesario al principio; puede añadirse si se quiere sincronización automática. |

## Stack

| Necesidad | Elección | Por qué |
|---|---|---|
| Base | **Vite + React + TypeScript** (strict) | Estándar, rápido, el ecosistema que mejor conocen Claude y Codex. Genera archivos estáticos para Pages. |
| Navegación | **React Router** con `createHashRouter` | GitHub Pages no reescribe rutas: con `#/…` cualquier enlace funciona, incluso el primero. |
| Estilos | **CSS Modules** + variables CSS | Sin dependencias extra; los colores y los temas claro/oscuro salen del prototipo `mapa/index.html`. |
| Tipografía | **Overpass** (`@fontsource-variable/overpass`) | La del prototipo, incluida en la app: funciona sin conexión y no pide nada a los servidores de Google. |
| Idiomas | **react-i18next** + `eslint-plugin-i18next` | Cambio de idioma instantáneo; el lint impide dejar textos sin traducir en el código. |
| Fórmulas | **KaTeX** | Renderiza LaTeX rápido y nítido. |
| Escribir matemáticas | **MathLive** | Teclado matemático en pantalla; cómodo en tableta y móvil. |
| Corregir respuestas | **Compute Engine** (Cortex JS) | Reconoce que `2(x+1)` y `2x+2` son equivalentes. |
| Gráficos interactivos | **Mafs** | Funciones, vectores y puntos arrastrables en React. |
| Gráficos de datos | **Observable Plot** | Histogramas, dispersión y diagramas de caja para estadística. |
| Lecciones | **MDX** | Texto + componentes interactivos en el mismo archivo, uno por idioma. |
| Python en el navegador | **Pyodide** (carga diferida) | Talleres PY1–PY3 y fases 4–8 sin instalar nada. Unos 10 MB: se descarga al llegar a los talleres, no al instalar. |
| Leer en voz alta (opcional) | **Web Speech API** | Incluida en el navegador; lee las explicaciones en el idioma activo. |
| Repaso espaciado | **ts-fsrs** | Algoritmo moderno de repetición espaciada. |
| Progreso | **IndexedDB** con **Dexie** | Persistente, local y privado. |
| Instalable y sin conexión | **vite-plugin-pwa** | Manifiesto y service worker casi sin configuración. |
| Pruebas | **Vitest** + Testing Library, **Playwright** | Unitarias y de extremo a extremo. |
| Calidad | ESLint, Prettier, GitHub Actions | Cada PR se comprueba automáticamente; cada fusión en `main` se publica. |

Estado de la interfaz: el estado local de React y `useLiveQuery` de Dexie para el progreso. Solo se añadiría una biblioteca de estado (por ejemplo, Zustand) si de verdad hace falta.

Más adelante (Hito 6, opcional): un **tutor con IA** (API de Claude) mediante una pequeña función en el servidor para no exponer la clave.

## Publicación en GitHub Pages y PWA

- Dirección: `https://<usuario>.github.io/AprenderMatematicas/`. Con una cuenta gratuita de GitHub, Pages exige que el repositorio sea **público**; no hay datos personales en él.
- La app vive en una **subcarpeta**, así que hay que configurar la misma ruta base en tres sitios: `base: '/AprenderMatematicas/'` en `vite.config.ts`, `start_url` y `scope` del manifiesto, y el alcance del service worker.
- Navegación con `#/…` (`createHashRouter`), así que no hace falta el truco de `404.html`.
- **GitHub Actions** construye la app y la publica en Pages en cada fusión a `main` (`actions/upload-pages-artifact` + `actions/deploy-pages`).
- Manifiesto con nombre en ambos idiomas, iconos de 192 y 512 px, icono *maskable* para Android y `apple-touch-icon` para iOS.
- El service worker precachea la app (no Pyodide). Cuando hay una versión nueva, se avisa con «Hay una versión nueva: actualizar», sin recargar a la fuerza en mitad de un ejercicio.
- Al arrancar se pide almacenamiento persistente (`navigator.storage.persist()`). En iPhone y iPad se recomienda instalar en la pantalla de inicio: Safari puede borrar los datos de webs no instaladas que no se visitan en unos días.

## Progreso en varios dispositivos

El progreso se guarda por dispositivo. Para pasarlo de uno a otro:

1. **Exportar e importar** (Hito 3): un archivo JSON con versión, y también un código QR para pasarlo del ordenador al móvil. Al importar, se fusiona con lo que haya, quedándose con el dato más reciente de cada tema.
2. **Sincronización automática** (futuro, opcional): requiere un servicio externo y cuentas de usuario; es un proyecto aparte.

## Estructura de carpetas

```
curriculum/
  ruta.json                 estructura: fases, temas, prerrequisitos, horas
  textos/es.json, en.json   textos del mapa por idioma
content/
  lecciones/<id>/
    es.mdx, en.mdx          la lección en cada idioma
    ejercicios.ts           ejercicios con textos en ambos idiomas
    ejercicios.test.ts      verifica soluciones
mapa/index.html             prototipo estático del mapa (referencia de diseño)
scripts/validar-ruta.mjs    validador del currículo
src/
  app/                      rutas (hash router), layout, proveedores
  features/
    map/                    mapa interactivo (porta mapa/index.html a React)
    lesson/                 reproductor de lecciones (6 pasos)
    practice/               motor de ejercicios, pistas, corrección
    review/                 repaso espaciado (FSRS)
    diagnostic/             pruebas de diagnóstico por fase
    progress/               estado de dominio, estadísticas, exportar/importar
  components/               componentes compartidos (Formula, Graph, MathInput…)
  i18n/                     configuración de i18next
  settings/                 ajustes del usuario (tamaño de letra)
  locales/es.json, en.json  textos de la interfaz
  lib/                      utilidades puras (grading, scheduling, curriculum)
public/                     iconos de la PWA, apple-touch-icon
.github/workflows/          integración continua y publicación en Pages
docs/
```

## Internacionalización (español ⇄ inglés con un clic)

- **Interfaz:** `src/locales/{es,en}.json`, mediante `useTranslation()`. Prohibido escribir texto literal en JSX (lo vigila el lint).
- **Currículo:** la estructura (`curriculum/ruta.json`) no tiene texto; los textos están en `curriculum/textos/<idioma>.json` con las mismas claves. Añadir un idioma = añadir un archivo.
- **Lecciones:** un MDX por idioma (`es.mdx`, `en.mdx`) que comparten los mismos componentes interactivos y los mismos ejercicios.
- **Ejercicios:** los textos visibles son objetos `{ es: '…', en: '…' }`; un test falla si falta algún idioma.
- **Botón de idioma** siempre visible en la cabecera. Al pulsarlo: cambia todo al instante, **sin recargar**, en la misma pantalla y sin perder lo que el usuario estaba escribiendo. La preferencia se guarda; la primera vez se deduce del navegador (inglés si no es ninguno de los dos). Hasta que exista IndexedDB (H1-3), esta y las demás preferencias se guardan en `localStorage` (`src/lib/storage.ts`).
- Números con el formato de cada idioma (`Intl.NumberFormat`: 0,5 en español y 0.5 en inglés) y el corrector acepta ambos separadores decimales.
- Las fórmulas son universales, pero la notación que cambia entre idiomas se traduce (por ejemplo, `sen x` / `sin x`).

## Modelo de datos (IndexedDB)

```ts
type TopicStatus = 'not_started' | 'studying' | 'practiced' | 'mastered';

interface TopicProgress {
  topicId: string;          // 'N3'
  status: TopicStatus;
  practiceScore: number;    // 0..1, último intento de práctica final
  masteredAt?: string;      // ISO; requiere repaso diferido superado
  sessions: number;
  minutes: number;
}

interface ReviewCard {      // una tarjeta FSRS por objetivo de aprendizaje
  id: string;               // 'N3:obj2'
  topicId: string;
  fsrs: import('ts-fsrs').Card;
}

interface Attempt {         // para detectar errores frecuentes
  exerciseId: string;
  correct: boolean;
  hintsUsed: number;
  misconception?: string;   // id del error típico detectado
  at: string;
}

interface Settings { lang: 'es' | 'en'; fontScale: number; weeklyHours: number; }
```

El prototipo `mapa/index.html` guarda en `localStorage` la clave `ruta-mate-v1` (`{ v, lang, hpw, estado }`); la app debe importar ese progreso la primera vez.

Cualquier cambio del esquema de IndexedDB se hace con una **migración de versión de Dexie**: nunca se pierde el progreso guardado.
