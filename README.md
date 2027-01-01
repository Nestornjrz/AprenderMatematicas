# Aprender Matemáticas · Learn Mathematics

Aplicación web bilingüe (español ⇄ inglés) que guía paso a paso desde los tipos de números hasta la matemática de la estadística y la inteligencia artificial.

*Bilingual (Spanish ⇄ English) web app that guides a learner step by step from the kinds of numbers to the mathematics of statistics and AI.*

## La ruta

67 temas en 8 fases, unas 309 horas de estudio enfocado:

1. Números y lógica (24 h)
2. Álgebra (36 h)
3. Funciones, gráficos y datos (42 h)
4. Álgebra lineal (46 h)
5. Cálculo (43 h)
6. Probabilidad (40 h)
7. Estadística (36 h)
8. Matemática de la IA (42 h)

Con 5 horas por semana (más repasos), son unos 18 meses; con 8 horas, unos 11.

## Arrancar la app

```bash
npm install
npm run dev
# abre http://localhost:5173/AprenderMatematicas/
```

## Ver el mapa interactivo

```bash
python -m http.server 8000
# abre http://localhost:8000/mapa/
```

## Tecnología

React + TypeScript (Vite), como aplicación web instalable (PWA) que funciona sin conexión en ordenador, tableta y móvil. Se publica en GitHub Pages. El progreso se guarda en cada dispositivo y se puede exportar e importar. Detalles en [docs/arquitectura.md](docs/arquitectura.md).

## Estado

Currículo, mapa prototipo y documentación listos. En curso: Hito 0 (base de la app) de [docs/backlog.md](docs/backlog.md).

## Documentación

- [AGENTS.md](AGENTS.md): reglas para los agentes de código (Codex, Claude)
- [docs/didactica.md](docs/didactica.md): cómo enseña la app
- [docs/arquitectura.md](docs/arquitectura.md): stack, carpetas, datos e idiomas
- [docs/plantilla-leccion.md](docs/plantilla-leccion.md): formato de lecciones y ejercicios
- [docs/flujo-ia.md](docs/flujo-ia.md): cómo trabajar con Claude y Codex
- [docs/backlog.md](docs/backlog.md): tareas por hitos
