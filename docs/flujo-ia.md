# Cómo trabajar con Claude y Codex a la vez

Los dos agentes leen las mismas instrucciones (`AGENTS.md`), así que pueden trabajar en el mismo repositorio sin contradecirse. La clave es **una tarea pequeña y bien definida por rama**, y que **quien no escribió el código lo revise**.

## Reparto sugerido

| Trabajo | Agente recomendado | Por qué |
|---|---|---|
| Decisiones de diseño y arquitectura | Claude Code (aquí, en VS Code) | Conversación interactiva contigo. |
| Redactar lecciones y ejercicios (ES + EN) | Claude Code | Calidad didáctica y de redacción en ambos idiomas. |
| Implementar tareas del backlog bien definidas | Codex (tareas en la nube, en paralelo) | Puede trabajar varias tareas a la vez mientras tú haces otra cosa. |
| Revisar cada PR | El agente que **no** lo escribió | Una segunda mirada encuentra lo que la primera pasa por alto. |
| Probar la app y decidir | **Tú** | Eres el usuario real: tu experiencia aprendiendo es el mejor test. |

No es una regla rígida: los dos pueden hacer de todo. Lo importante es no tener a ambos tocando los mismos archivos a la vez.

## El ciclo de una tarea

1. **Elegir** una tarea de `docs/backlog.md` (están ordenadas y tienen criterios de aceptación).
2. **Pedirla** al agente citando su identificador, por ejemplo:
   > Implementa la tarea H1-2 de docs/backlog.md. Sigue AGENTS.md. Trabaja en la rama `feat/h1-2-map-react`.
3. El agente crea la rama, implementa, ejecuta `npm run check` y abre un **pull request** usando la plantilla.
4. **Revisión cruzada.** Pide al otro agente:
   > Revisa el PR #12 contra AGENTS.md y los criterios de H1-2. Comprueba la corrección matemática y los dos idiomas.
5. **Tú pruebas** la vista previa: ¿se entiende?, ¿es cómodo?, ¿funciona en los dos idiomas?
6. Fusionas el PR a `main` cuando la comprobación `check` esté en verde. La tarea ya va marcada en el backlog dentro del mismo PR.

## Saber en qué punto está el proyecto

Escribe `/estado` en Claude Code, o pide a Codex que use el skill `estado`. Muestra la próxima acción, el avance por hito, los PR abiertos y tus pendientes, leídos de `main` y de GitHub.

Para verlo sin ningún agente: `node scripts/estado.mjs`.

El script lee el formato de `docs/backlog.md`: conserva los títulos `## Hito N: …` y las líneas `- [ ] **H0-1 · Título.**`, y pon el identificador entre paréntesis en el título del commit y del PR, por ejemplo `(H0-1)`.

## Reglas de convivencia

- `main` siempre funciona. Nunca se trabaja directamente sobre `main` (conviene activar la protección de rama en GitHub).
- Una rama por tarea; ramas de vida corta (horas o pocos días).
- Si dos tareas tocan los mismos archivos, se hacen una después de la otra, no en paralelo.
- Cuando un agente toma una decisión que afecta al resto (una convención, una dependencia nueva), la deja escrita en `AGENTS.md` o en `docs/`.
- Las tareas de contenido (`content/<id>`) se pueden paralelizar fácilmente: cada lección vive en su propia carpeta.

## Preparación única

1. Crear el repositorio en GitHub y subir este proyecto.
2. Conectar Codex al repositorio (desde Codex en la web o el CLI) para que pueda abrir PR.
3. Activar la protección de la rama `main` (exigir PR y que pase la integración continua).
4. Claude Code ya funciona aquí en VS Code; puede usar `gh` para abrir y revisar PR.
