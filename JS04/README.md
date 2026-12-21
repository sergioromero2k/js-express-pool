# JS04 — Asincronía

> Callbacks, promesas, `async/await`, `try/catch`, `Promise.all` y `Promise.race`. Todo lo que hace falta para trabajar con MongoDB y con `fs/promises` sin perderte.

## Instrucciones generales

- Cada ejercicio va en su carpeta: `ex00/`, `ex01/`, …
- Entrega **solo** el archivo que pide el enunciado, con ese nombre exacto.
- Módulos **ESM**: cada archivo exporta por defecto su función o clase (`export default`).
- Para probar código con `await` en tu `test.js`, puedes usar **top-level await** (funciona en ESM):
  ```js
  import wait from './ex02/wait.js';
  await wait(1000);
  console.log('Ha pasado 1 segundo');
  ```
- Prohibido usar librerías externas. Solo JavaScript y `setTimeout`.

---

## ex00 — runAfter

| | |
|---|---|
| **Archivo** | `ex00/runAfter.js` |
| **Prototipo** | `function runAfter(ms, callback)` |
| **Permitido** | `setTimeout` |

Ejecuta `callback` pasados `ms` milisegundos. La función **no devuelve nada**.

```js
runAfter(500, () => console.log('segundo'));
console.log('primero');

// Salida:
// primero
// segundo   ← medio segundo después
```

> Antes de ejecutarlo, intenta adivinar en qué orden salen los mensajes. Si no lo entiendes, no sigas: es la base de todo el módulo.

---

## ex01 — divideCallback

| | |
|---|---|
| **Archivo** | `ex01/divideCallback.js` |
| **Prototipo** | `function divideCallback(a, b, callback)` |
| **Permitido** | `setTimeout`, `Error` |

Pasados 100 ms, llama a `callback` con el estilo clásico de Node, **error primero**:
- Si `b === 0`: `callback(new Error('Division by zero'))`
- Si no: `callback(null, a / b)`

```js
divideCallback(10, 2, (err, result) => {
  if (err) console.log(err.message);
  else console.log(result);           // 5
});

divideCallback(10, 0, (err, result) => {
  if (err) console.log(err.message);  // 'Division by zero'
  else console.log(result);
});
```

---

## ex02 — wait

| | |
|---|---|
| **Archivo** | `ex02/wait.js` |
| **Prototipo** | `function wait(ms)` |
| **Permitido** | `new Promise`, `setTimeout` |

Devuelve una **promesa** que se resuelve pasados `ms` milisegundos. El valor con el que se resuelve es `ms`.

```js
wait(300).then(ms => console.log(`Han pasado ${ms} ms`));

const ms = await wait(200);
console.log(ms);   // 200
```

> Vas a reutilizar este `wait` en el resto de ejercicios. Impórtalo, no lo copies.

---

## ex03 — dividePromise

| | |
|---|---|
| **Archivo** | `ex03/dividePromise.js` |
| **Prototipo** | `function dividePromise(a, b)` |
| **Permitido** | `new Promise`, `resolve`, `reject`, `setTimeout` |

Lo mismo que el ex01, pero devolviendo una **promesa**: se resuelve con `a / b` o se rechaza con `new Error('Division by zero')`.

```js
dividePromise(10, 2)
  .then(result => console.log(result))      // 5
  .catch(err => console.log(err.message));

try {
  await dividePromise(1, 0);
} catch (err) {
  console.log(err.message);                 // 'Division by zero'
}
```

---

## ex04 — runTasks

| | |
|---|---|
| **Archivo** | `ex04/runTasks.js` |
| **Exporta** | `runSequential` y `runParallel` (**named exports**) |
| **Permitido** | `async/await`, `for...of`, `Promise.all` |

Una **tarea** es una función sin parámetros que devuelve una promesa. Implementa:
- `async function runSequential(tasks)`: ejecuta las tareas **una detrás de otra** (no empieza una hasta que acaba la anterior) y devuelve un array con los resultados en orden.
- `async function runParallel(tasks)`: las lanza **todas a la vez** y devuelve un array con los resultados en orden.

```js
import { runSequential, runParallel } from './ex04/runTasks.js';
import wait from './ex02/wait.js';

const tasks = [() => wait(300), () => wait(100), () => wait(200)];

console.time('seq');
await runSequential(tasks);   // [300, 100, 200]
console.timeEnd('seq');       // ~600 ms

console.time('par');
await runParallel(tasks);     // [300, 100, 200]
console.timeEnd('par');       // ~300 ms
```

> Pregunta para ti: si cargas los anuncios del tablón desde MongoDB, ¿cuándo te conviene cada una?

---

## ex05 — retry

| | |
|---|---|
| **Archivo** | `ex05/retry.js` |
| **Prototipo** | `async function retry(task, attempts)` |
| **Permitido** | `async/await`, `try/catch` |

Ejecuta `task()` (una función que devuelve una promesa). Si falla, la vuelve a intentar, hasta un máximo de `attempts` intentos en total. Devuelve el resultado del primer intento que funcione. Si fallan todos, lanza el **error del último intento**.

```js
let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error(`Fallo ${calls}`);
  return 'OK';
};

await retry(flaky, 5);   // 'OK'   (calls === 3)

calls = 0;
await retry(flaky, 2);   // lanza Error('Fallo 2')
```

---

## ex06 — withTimeout

| | |
|---|---|
| **Archivo** | `ex06/withTimeout.js` |
| **Prototipo** | `function withTimeout(promise, ms)` |
| **Permitido** | `Promise.race`, `new Promise`, `setTimeout` |

Devuelve una promesa que se resuelve con el valor de `promise` si termina antes de `ms` milisegundos. Si tarda más, se rechaza con `new Error('Timeout')`.

```js
import wait from './ex02/wait.js';

await withTimeout(wait(100), 500);   // 100

try {
  await withTimeout(wait(1000), 200);
} catch (err) {
  console.log(err.message);          // 'Timeout'
}
```

---

## ex07 — FakeCollection

| | |
|---|---|
| **Archivo** | `ex07/FakeCollection.js` |
| **Exporta** | `FakeCollection` (default) |
| **Permitido** | `class`, `Map`, `async/await`, el `wait` del ex02 |

Imita una colección de MongoDB **en memoria**, con la misma forma de uso que el driver real. Así, cuando llegues al EX04, ya tendrás los `await` en las manos. Cada método debe esperar `10 ms` (con `wait`) antes de responder, para simular la base de datos.

Los documentos se guardan en un `Map` privado de `_id` → documento. El `_id` es un **string** generado con un contador (`'0'`, `'1'`, `'2'`…).

Un **filtro** es un objeto: un documento cumple el filtro si **todas** sus propiedades son iguales (`===`). El filtro vacío `{}` lo cumplen todos.

| Método | Devuelve |
|---|---|
| `async insertOne(doc)` | `{ insertedId }`. Añade `_id` al propio `doc`, como hace Mongo. |
| `find(filter = {})` | Un objeto con un método `async toArray()` que devuelve los documentos que cumplen el filtro. **`find` no es `async`**, `toArray` sí. |
| `async findOne(filter)` | El primer documento que cumple el filtro, o `null`. |
| `async updateOne(filter, { $set })` | `{ matchedCount, modifiedCount }`. Aplica los campos de `$set` al primer documento que cumpla el filtro. |
| `async deleteOne(filter)` | `{ deletedCount }` |
| `async deleteMany(filter = {})` | `{ deletedCount }` |

```js
import FakeCollection from './ex07/FakeCollection.js';

const posts = new FakeCollection();

const post = { user: 'ana', title: 'Hola' };
const { insertedId } = await posts.insertOne(post);
console.log(insertedId, post._id);           // '0' '0'

await posts.insertOne({ user: 'luis', title: 'Adiós' });

await posts.find().toArray();                // los 2 documentos
await posts.find({ user: 'ana' }).toArray(); // [{ user: 'ana', title: 'Hola', _id: '0' }]
await posts.findOne({ _id: '7' });           // null

await posts.updateOne({ _id: '0' }, { $set: { title: 'Editado' } });
// { matchedCount: 1, modifiedCount: 1 }

await posts.deleteOne({ _id: '1' });         // { deletedCount: 1 }
await posts.deleteMany();                    // { deletedCount: 1 }
```

> Fíjate en dónde va cada `await`: `await posts.find().toArray()`, no `await posts.find()`. Es uno de los errores más típicos con MongoDB.

---

**Módulo superado** cuando los 8 ejercicios pasan todos los ejemplos, entiendes por qué `runSequential` tarda el doble que `runParallel`, y el ex07 se usa exactamente igual que una colección de MongoDB.