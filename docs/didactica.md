# Didáctica: cómo enseña esta aplicación

Principios basados en la investigación sobre aprendizaje (ciencia cognitiva y educación de adultos). Cada uno indica **qué hace la app** para aplicarlo. Son obligatorios para todo el contenido y las funcionalidades.

## Los principios

### 1. Dominio antes de avanzar (*mastery learning*, Bloom)
Un tema se marca como **dominado** solo cuando:
- el usuario acierta al menos el **80 %** de la práctica final del tema, **y**
- vuelve a acertar un **repaso diferido** (al menos 24 h después).

El mapa recomienda el siguiente tema solo cuando sus prerrequisitos están dominados, aunque el usuario siempre puede explorar libremente.

### 2. Diagnóstico para no perder tiempo
Una persona adulta ya sabe muchas cosas. Cada fase empieza con una **prueba de diagnóstico** corta y opcional: si demuestra dominio de un tema, se le ofrece marcarlo como dominado y saltarlo. Es la mayor fuente de ahorro de tiempo.

### 3. Práctica de recuperación (*retrieval practice*)
Recordar sin mirar fija mucho más que releer. Cada sesión empieza y termina con preguntas, no con lectura. No hay botón de «ver la respuesta» sin intentarlo antes.

### 4. Repetición espaciada (algoritmo FSRS)
Cada objetivo dominado genera **tarjetas de repaso** que vuelven a aparecer justo antes de olvidarse (algoritmo FSRS, biblioteca `ts-fsrs`). El repaso diario no pasa de 5 a 10 minutos.

### 5. Práctica intercalada (*interleaving*)
Los repasos mezclan temas distintos (por ejemplo, una derivada, una probabilidad y un producto de matrices) para que el usuario aprenda a **elegir** el método, no solo a aplicarlo.

### 6. De lo concreto a lo abstracto (enfoque CPA)
Concreto → pictórico → abstracto. Primero una situación real o un objeto manipulable, luego un dibujo o gráfico interactivo, y al final el símbolo y la fórmula. Ejemplo: fracciones como trozos de una pizza → barra dividida → a/b.

### 7. Ejemplos resueltos que se desvanecen (teoría de la carga cognitiva, Sweller)
Para un principiante, estudiar un ejemplo resuelto enseña más que resolver solo. La práctica avanza así: ejemplo completo → ejemplo con un paso en blanco → con varios pasos en blanco → problema completo.

### 8. Codificación dual y principios multimedia (Paivio, Mayer)
Palabra + imagen juntas. Explicaciones cortas pegadas al gráfico que describen (sin obligar a mirar arriba y abajo), resaltado de lo esencial, nada de decoración que distraiga, contenido segmentado en pasos cortos que el usuario avanza a su ritmo.

### 9. Retroalimentación inmediata y específica
Cada respuesta incorrecta recibe una explicación de **por qué** está mal. Las opciones incorrectas de los ejercicios se diseñan a partir de **errores típicos** (por ejemplo, sumar numeradores y denominadores), y cada una lleva su comentario.

### 10. Ayudas graduadas
Tres niveles de pista: 1) una pregunta orientadora, 2) el primer paso, 3) la solución resuelta. Usar pistas no penaliza, pero el ejercicio vuelve a aparecer más tarde.

### 11. Autoexplicación (técnica Feynman)
Al cerrar cada sesión, el usuario explica la idea con sus palabras en una o dos frases. En el futuro, un tutor con IA podrá comentar esa explicación (Hito 6).

### 12. Motivación adulta (andragogía, Knowles)
Los adultos aprenden mejor cuando saben **para qué** sirve algo y conectan con su experiencia. Cada tema muestra su «para qué te sirve» y usa ejemplos de la vida adulta: préstamos, salud, trabajo, noticias. El usuario decide su ritmo y su camino.

### 13. Dificultades deseables, sin frustración
Un poco de esfuerzo consolida (Bjork), pero el objetivo es acertar entre un 70 % y un 85 % de las veces. Si el usuario falla mucho, la app baja la dificultad y propone repasar un prerrequisito concreto.

### 14. Sesiones cortas y regulares
Sesiones de **25 a 35 minutos**, idealmente 4 o 5 días por semana. Dormir entre sesiones consolida la memoria. La app muestra una racha suave, sin castigos por saltarse un día.

## El ciclo de cada sesión (≈ 30 minutos)

| Paso | Minutos | Qué ocurre | Principio |
|---|---|---|---|
| Repaso | 5 | 3–5 tarjetas de repaso espaciado e intercalado | 3, 4, 5 |
| Pregunta | 2 | Una situación real que despierta la curiosidad | 12 |
| Explorar | 5 | Un interactivo manipulable para descubrir el patrón | 6, 8 |
| Ejemplo | 7 | Idea clave + ejemplos resueltos paso a paso | 7, 8 |
| Práctica | 8 | Ejercicios con ayudas que se retiran y corrección inmediata | 7, 9, 10 |
| Explícalo | 3 | Explicación con sus palabras + nueva tarjeta de repaso | 11, 3 |

Un tema de 4–6 horas equivale a unas 8–12 sesiones.

## Qué evitamos (por falta de evidencia o por ser contraproducente)

- Adaptar el contenido a «estilos de aprendizaje» (visual, auditivo…): es un mito; todos aprendemos mejor combinando palabra e imagen.
- Releer o subrayar como forma principal de estudio.
- Vídeos largos sin interacción.
- Cronómetros, rankings y presión de tiempo.
- Puntos y medallas que premian la cantidad en lugar del dominio.

## Lenguaje

- Trato de «tú», cercano y respetuoso. Nunca infantil.
- Frases cortas. Un concepto nuevo por párrafo.
- Todo símbolo nuevo se lee en voz alta la primera vez: «Σ se lee “sumatoria”».
- Los dos idiomas se escriben con el mismo cuidado: la versión inglesa no es una traducción literal, sino una adaptación natural.
