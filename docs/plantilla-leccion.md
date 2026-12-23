# Plantilla de lección

Cada tema de `curriculum/ruta.json` tiene una carpeta `content/lecciones/<id>/` con:

```
es.mdx              lección en español
en.mdx              lección en inglés (misma estructura y mismos componentes)
ejercicios.ts       ejercicios, con textos en ambos idiomas
ejercicios.test.ts  verifica que cada solución es correcta y que no falta ningún idioma
```

Un tema de 4–6 horas se divide en **sesiones** de unos 30 minutos. Cada sesión cubre uno de los objetivos del tema y sigue los seis pasos de `docs/didactica.md`.

## Estructura del MDX

```mdx
---
id: N3
sesion: 1
objetivo: 0            # índice en objetivos[] de curriculum/textos/<idioma>.json
minutos: 30
---

<Repaso />                         {/* lo rellena automáticamente el motor FSRS */}

<Pregunta>
Una tienda anuncia «30 % de descuento y luego un 20 % más». ¿Es lo mismo que un 50 %?
</Pregunta>

<Explorar>
  <BarraFracciones arrastrable inicial="3/4" />
  Mueve la barra. ¿Qué pasa con el número de abajo cuando partes cada trozo en dos?
</Explorar>

<Ejemplo pasos>
  <Paso>Escribimos 30 % como 0,30 …</Paso>
  <Paso>…</Paso>
</Ejemplo>

<Practica ejercicios={['N3-1', 'N3-2', 'N3-3', 'N3-4', 'N3-5']} />

<Explicalo pregunta="¿Por qué dos descuentos seguidos no se suman?" />
```

## Formato de los ejercicios

```ts
import type { Exercise } from '@/features/practice/types';

export const ejercicios: Exercise[] = [
  {
    id: 'N3-1',
    objetivo: 0,
    tipo: 'opcion',                       // 'numero' | 'expresion' | 'opcion' | 'ordenar' | 'grafico'
    dificultad: 1,                        // 1 ejemplo resuelto · 2 con huecos · 3 independiente
    enunciado: {
      es: '¿Cuánto es $\\frac{1}{2} + \\frac{1}{3}$?',
      en: 'What is $\\frac{1}{2} + \\frac{1}{3}$?',
    },
    opciones: [
      { valor: '5/6', correcta: true },
      {
        valor: '2/5',
        error: 'suma-num-den',            // error típico que delata esta opción
        feedback: {
          es: 'Sumaste numeradores y denominadores. Antes hay que tener el mismo denominador: ¿en cuántos sextos se convierte 1/2?',
          en: 'You added the tops and the bottoms. First you need a common denominator: how many sixths is 1/2?',
        },
      },
      { valor: '1/5', error: 'multiplica-den', feedback: { es: '…', en: '…' } },
    ],
    pistas: [                              // de menos a más ayuda
      { es: '¿Qué tienen que tener en común dos fracciones para poder sumarlas?', en: 'What must two fractions share before you can add them?' },
      { es: 'Escribe ambas en sextos: 1/2 = 3/6.', en: 'Write both in sixths: 1/2 = 3/6.' },
      { es: '3/6 + 2/6 = 5/6.', en: '3/6 + 2/6 = 5/6.' },
    ],
    solucion: { es: '…explicación completa…', en: '…full explanation…' },
  },
];
```

Para el tipo `expresion`, la respuesta se compara por **equivalencia matemática** (Compute Engine), no como texto. Para `numero`, se acepta coma o punto decimal y una tolerancia definida en el ejercicio.

## Lista de comprobación de una lección

- [ ] Sigue los seis pasos y dura unos 30 minutos.
- [ ] Empieza con algo concreto o visual antes del símbolo.
- [ ] Al menos un interactivo manipulable.
- [ ] La práctica progresa de ejemplo resuelto a problema independiente.
- [ ] Cada opción incorrecta corresponde a un error típico y tiene su explicación.
- [ ] Tres niveles de pista en cada ejercicio.
- [ ] Ejemplos de la vida adulta y un «para qué te sirve».
- [ ] Español e inglés completos, escritos con naturalidad.
- [ ] `ejercicios.test.ts` verifica todas las soluciones.
