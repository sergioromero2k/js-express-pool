# JS02 — Objetos, clases y excepciones

> Objetos literales, `this`, destructuring, spread, JSON, clases, herencia, `static`, atributos privados y errores propios.

## Instrucciones generales

- Cada ejercicio va en su carpeta: `ex00/`, `ex01/`, …
- Entrega **solo** los archivos que pide el enunciado, con ese nombre exacto.
- Módulos **ESM**: salvo que el ejercicio diga otra cosa, cada archivo exporta por defecto su función o clase (`export default`).
- **Nunca modifiques los objetos que recibes.** Devuelve uno nuevo.
- Prueba cada ejercicio con un `test.js` propio (no se entrega).

---

## ex00 — createRectangle

| | |
|---|---|
| **Archivo** | `ex00/createRectangle.js` |
| **Prototipo** | `function createRectangle(color, width, height)` |
| **Permitido** | objetos literales, `this` |

Devuelve un **objeto literal** (sin clases) con los atributos `color`, `width` y `height`, y dos métodos:
- `area()` → `width * height`
- `perimeter()` → `2 * width + 2 * height`

Los métodos tienen que usar `this`, no las variables de la función.

```js
const r = createRectangle('red', 3, 4);
r.area();        // 12
r.perimeter();   // 14

r.width = 10;
r.area();        // 40   ← si devuelve 12, no estás usando this
```

---

## ex01 — describePerson

| | |
|---|---|
| **Archivo** | `ex01/describePerson.js` |
| **Prototipo** | `function describePerson({ name, age, city })` |
| **Permitido** | destructuring en los parámetros, template strings |

Recibe un objeto y devuelve una frase. Usa **destructuring en la cabecera de la función** y **valores por defecto**: si falta `city`, vale `'un lugar desconocido'`; si falta `age`, vale `'?'`.

```js
describePerson({ name: 'Ana', age: 30, city: 'Madrid' });
// 'Ana tiene 30 años y vive en Madrid'

describePerson({ name: 'Luis', age: 25 });
// 'Luis tiene 25 años y vive en un lugar desconocido'

describePerson({ name: 'Eva' });
// 'Eva tiene ? años y vive en un lugar desconocido'
```

---

## ex02 — mergeSettings

| | |
|---|---|
| **Archivo** | `ex02/mergeSettings.js` |
| **Prototipo** | `function mergeSettings(defaults, userSettings)` |
| **Permitido** | spread `...` (**prohibido** `Object.assign` y bucles) |

Devuelve un objeto **nuevo** con todas las propiedades de `defaults`, sobrescritas por las de `userSettings`. Además, el resultado debe tener la propiedad `updatedBy: 'user'`, que **siempre** gana.

```js
const defaults = { theme: 'light', lang: 'es', fontSize: 14 };

mergeSettings(defaults, { theme: 'dark' });
// { theme: 'dark', lang: 'es', fontSize: 14, updatedBy: 'user' }

mergeSettings(defaults, { updatedBy: 'hacker' });
// { theme: 'light', lang: 'es', fontSize: 14, updatedBy: 'user' }

console.log(defaults);
// { theme: 'light', lang: 'es', fontSize: 14 }   ← no se ha modificado
```

---

## ex03 — parseAdults

| | |
|---|---|
| **Archivo** | `ex03/parseAdults.js` |
| **Prototipo** | `function parseAdults(jsonString)` |
| **Permitido** | `JSON.parse`, `filter`, `map`, `try/catch` |

Recibe un **string JSON** con un array de personas `{ name, age }` y devuelve un array con los **nombres** de las que tienen 18 años o más. Si el string no es JSON válido, devuelve `[]` sin que el programa explote.

```js
parseAdults('[{"name":"Ana","age":30},{"name":"Leo","age":12}]');
// ['Ana']

parseAdults('[]');
// []

parseAdults('esto no es json');
// []
```

---

## ex04 — analyzeRectangles

| | |
|---|---|
| **Archivo** | `ex04/analyzeRectangles.js` |
| **Prototipo** | `function analyzeRectangles(rectangles)` |
| **Permitido** | `reduce`, `map`, el `createRectangle` del ex00 (impórtalo, no lo copies) |

Recibe un array de rectángulos creados con `createRectangle` y devuelve un objeto con:
- `totalArea`: suma de todas las áreas
- `totalPerimeter`: suma de todos los perímetros
- `avgArea`: área media
- `avgPerimeter`: perímetro medio

Si el array está vacío, todo vale `0` (ojo con dividir entre cero).

```js
import createRectangle from '../ex00/createRectangle.js';

analyzeRectangles([
  createRectangle('red', 2, 3),
  createRectangle('blue', 4, 5),
]);
// { totalArea: 26, totalPerimeter: 28, avgArea: 13, avgPerimeter: 14 }

analyzeRectangles([]);
// { totalArea: 0, totalPerimeter: 0, avgArea: 0, avgPerimeter: 0 }
```

> Es el ejercicio 5b del tema 3.2.

---

## ex05 — Shapes

| | |
|---|---|
| **Archivo** | `ex05/shapes.js` |
| **Exporta** | `Shape`, `Rectangle`, `Circle` (**named exports**, no default) |
| **Permitido** | `class`, `extends`, `super`, `static`, `#privados`, `Math.PI` |

Implementa tres clases:

**`Shape`** (clase base)
- `constructor(id)`: guarda el id en un atributo **privado** `#id`.
- `getId()`: devuelve el id.
- `toString()`: devuelve `'Shape(<id>)'`.

**`Rectangle extends Shape`**
- `constructor(id, width, height)`
- `area()` y `perimeter()`
- `toString()`: devuelve `'Rectangle > Shape(<id>)'` usando `super.toString()`.
- Método **estático** `square(id, side)` que devuelve un `Rectangle` con los dos lados iguales.

**`Circle extends Shape`**
- `constructor(id, radius)`
- `area()` → `Math.PI * radius * radius`
- `perimeter()` → `2 * Math.PI * radius`
- `toString()`: devuelve `'Circle > Shape(<id>)'`.

```js
import { Shape, Rectangle, Circle } from './ex05/shapes.js';

const r = new Rectangle('A', 3, 4);
r.area();          // 12
r.perimeter();     // 14
r.toString();      // 'Rectangle > Shape(A)'
r.getId();         // 'A'
r.id;              // undefined   ← es privado

const s = Rectangle.square('S', 5);
s.area();          // 25

const c = new Circle('C', 1);
c.area();          // 3.141592653589793
c.toString();      // 'Circle > Shape(C)'
```

---

## ex06 — ShapeAnalyzer

| | |
|---|---|
| **Archivos** | `ex06/ShapeAnalyzer.js` y una copia de tu `shapes.js` |
| **Exporta** | `ShapeAnalyzer` (default) |
| **Permitido** | todo lo anterior |

Crea la clase `ShapeAnalyzer`, que guarda una lista de figuras (rectángulos y círculos mezclados):
- `add(shape)`: añade una figura. Devuelve `this` para poder encadenar llamadas.
- `totalArea()` y `totalPerimeter()`
- `avgArea()` y `avgPerimeter()` (`0` si no hay figuras)
- `ratios()`: devuelve un array con el ratio `area / perimeter` de cada figura, en orden.
- `avgRatio()`: la media de los ratios (`0` si no hay figuras).

El analizador **no sabe** si cada figura es un rectángulo o un círculo: solo llama a `area()` y `perimeter()`. Eso es polimorfismo.

```js
import ShapeAnalyzer from './ex06/ShapeAnalyzer.js';
import { Rectangle, Circle } from './ex06/shapes.js';

const analyzer = new ShapeAnalyzer()
  .add(new Rectangle('A', 3, 4))
  .add(new Circle('B', 2));

analyzer.totalArea();   // 24.566370614359172   (12 + 4π)
analyzer.ratios();      // [0.8571428571428571, 1]
analyzer.avgRatio();    // 0.9285714285714286

new ShapeAnalyzer().avgArea();   // 0
```

> Son los ejercicios 6 y 7 del tema 3.2.

---

## ex07 — Errores propios

| | |
|---|---|
| **Archivos** | `ex07/errors.js` y `ex07/shapes.js` |
| **Exporta** | `errors.js`: `ValidationError`. `shapes.js`: `Shape`, `Rectangle`, `Circle` |
| **Permitido** | `class ... extends Error`, `throw`, `try/catch/finally`, `isNaN`, `new.target` |

**1. `errors.js`**: crea `ValidationError extends Error` con:
- `constructor(message)`: llama a `super(message)`.
- `name = 'ValidationError'` y `statusCode = 400`.
- `toString()`: devuelve `'ValidationError (400): <message>'`.

**2. `shapes.js`**: copia tus clases del ex05 y añade validaciones que lancen `ValidationError`:
- No se puede hacer `new Shape(...)` directamente, solo de sus hijas. Pista: busca qué es `new.target`.
- Si se llama a `area()` o `perimeter()` en la clase `Shape`, lanza un error.
- Si alguna dimensión (`width`, `height`, `radius`) es menor o igual que `0` o no es un número, lanza un error **en el constructor**.

```js
import { ValidationError } from './ex07/errors.js';
import { Shape, Rectangle, Circle } from './ex07/shapes.js';

new Rectangle('A', 3, 4).area();   // 12, sin errores

try {
  new Rectangle('B', -3, 4);
} catch (e) {
  console.log(e instanceof ValidationError);   // true
  console.log(e.statusCode);                   // 400
  console.log(e.toString());                   // 'ValidationError (400): ...'
}

new Circle('C', 'hola');   // lanza ValidationError
new Shape('D');            // lanza ValidationError
```

El mensaje de cada error lo eliges tú, pero que explique qué ha fallado.

> Es el ejercicio 8 del tema 3.2. Fíjate en que `statusCode = 400` es justo lo que más adelante devolverás en Express cuando un formulario venga mal.

---

**Módulo superado** cuando los 8 ejercicios pasan todos los ejemplos, ninguno modifica su entrada y los errores del ex07 se lanzan y se capturan bien.