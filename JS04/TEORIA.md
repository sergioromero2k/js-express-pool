# JS04 — Teoría: asincronía en JavaScript

## 1. Síncrono vs asíncrono

**Código síncrono:** cada línea espera a que termine la anterior.

```js
console.log('A');
console.log('B');
console.log('C');
// A, B, C
```

**Código asíncrono:** hay operaciones que tardan (leer un archivo, consultar MongoDB, esperar un tiempo). JavaScript **no se queda parado** esperando: lanza la operación, sigue con lo siguiente y, cuando la operación termina, ejecuta lo que le dijiste que hiciera con el resultado.

```js
console.log('A');
setTimeout(() => console.log('B'), 1000);
console.log('C');
// A, C, B   ← B sale un segundo después
```

### Por qué funciona así

JavaScript tiene **un solo hilo**: solo puede hacer una cosa a la vez. Si se quedara bloqueado esperando a la base de datos, tu servidor Express no podría atender a nadie más mientras tanto.

### El event loop (bucle de eventos)

Simplificando:

1. JavaScript ejecuta todo el código síncrono, de arriba abajo.
2. Las operaciones lentas (`setTimeout`, leer archivos, consultas a Mongo) se delegan a Node, que las hace "por detrás".
3. Cuando una termina, su función pendiente se pone **en una cola**.
4. Cuando el código síncrono ha acabado, el event loop va sacando funciones de la cola y ejecutándolas.

Por eso esto imprime `A, C, B` aunque el tiempo sea `0`:

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
```

`B` va a la cola y no se ejecuta hasta que termina todo el código síncrono.

---

## 2. Callbacks

Un **callback** es una función que le pasas a otra para que la llame cuando termine.

```js
function runAfter(ms, callback) {
  setTimeout(callback, ms);
}

runAfter(500, () => console.log('Listo'));
```

### Error primero (estilo Node)

En Node, por convención, el primer parámetro del callback es el **error** (`null` si todo fue bien) y el segundo, el **resultado**:

```js
function divide(a, b, callback) {
  if (b === 0) {
    callback(new Error('Division by zero'));
  } else {
    callback(null, a / b);
  }
}

divide(10, 2, (err, result) => {
  if (err) {
    console.log('Error:', err.message);
    return;
  }
  console.log(result); // 5
});
```

### El problema: callback hell

Cuando una operación depende de otra, los callbacks se anidan y el código se vuelve ilegible:

```js
readUser(id, (err, user) => {
  readPosts(user, (err, posts) => {
    readComments(posts[0], (err, comments) => {
      // ...y así hasta el infinito
    });
  });
});
```

Para resolver esto se inventaron las promesas.

---

## 3. Promesas

Una **promesa** (`Promise`) es un objeto que representa un valor que **todavía no existe**, pero existirá en el futuro (o fallará).

### Estados

| Estado | Significado |
|---|---|
| `pending` | Todavía en marcha |
| `fulfilled` | Terminó bien, tiene un valor |
| `rejected` | Falló, tiene un error |

Una promesa solo cambia de estado **una vez**: de `pending` a `fulfilled` o de `pending` a `rejected`.

### Crear una promesa

```js
function wait(ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(ms), ms);
  });
}
```

- `resolve(valor)`: la promesa termina bien con ese valor.
- `reject(error)`: la promesa falla con ese error.

```js
function divide(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error('Division by zero'));
    } else {
      resolve(a / b);
    }
  });
}
```

### Usar una promesa: `then`, `catch` y `finally`

```js
divide(10, 2)
  .then(result => console.log(result))      // si va bien
  .catch(err => console.log(err.message))   // si falla
  .finally(() => console.log('Terminado')); // siempre
```

### Encadenar promesas

Si dentro de un `then` devuelves algo, el siguiente `then` lo recibe. Si devuelves otra promesa, espera a que termine:

```js
wait(100)
  .then(ms => {
    console.log(`Esperé ${ms}`);
    return wait(200);
  })
  .then(ms => console.log(`Y luego ${ms}`))
  .catch(err => console.log(err));
```

Un solo `catch` al final captura el error de **cualquier** paso de la cadena.

---

## 4. async / await

`async/await` es otra forma de escribir promesas, **mucho más legible**. Por debajo sigue habiendo promesas.

### `await`

`await` pausa la función hasta que la promesa termina y te da directamente el valor:

```js
const result = await divide(10, 2);
console.log(result); // 5
```

### `async`

Si una función usa `await` dentro, tiene que declararse `async`:

```js
async function showDivision() {
  const result = await divide(10, 2);
  console.log(result);
}
```

Una función `async` **siempre devuelve una promesa**, aunque tú devuelvas un valor normal:

```js
async function getNumber() {
  return 42;
}

getNumber();         // Promise { 42 }
await getNumber();   // 42
```

### Errores con `try/catch`

Si la promesa se rechaza, `await` lanza el error como una excepción normal:

```js
async function safeDivide(a, b) {
  try {
    const result = await divide(a, b);
    console.log(result);
  } catch (err) {
    console.log('Error:', err.message);
  } finally {
    console.log('Terminado');
  }
}
```

### Comparación

```js
// Con then/catch
divide(10, 2)
  .then(r => console.log(r))
  .catch(e => console.log(e.message));

// Con async/await
try {
  const r = await divide(10, 2);
  console.log(r);
} catch (e) {
  console.log(e.message);
}
```

En clase y en el examen se usa sobre todo **async/await**.

### Top-level await

En módulos **ESM** (`"type": "module"`) puedes usar `await` fuera de una función, directamente en el archivo:

```js
// archivo.js (ESM)
import { readFile } from 'fs/promises';

const text = await readFile('data.json', 'utf8');
console.log(text);
```

Con CommonJS (`require`) esto no funciona.

---

## 5. Secuencial vs paralelo

### Secuencial: una detrás de otra

```js
const a = await wait(300);
const b = await wait(200);
// Tarda ~500 ms
```

Úsalo cuando **la segunda operación necesita el resultado de la primera**.

### Paralelo: todas a la vez con `Promise.all`

```js
const [a, b] = await Promise.all([wait(300), wait(200)]);
// Tarda ~300 ms (la más lenta)
```

Úsalo cuando las operaciones **son independientes**.

- Devuelve un array con los resultados **en el mismo orden** que las promesas.
- Si **una** falla, `Promise.all` falla entera con ese error.

### Otros métodos útiles

| Método | Qué hace |
|---|---|
| `Promise.all([...])` | Espera a todas. Falla si falla una. |
| `Promise.race([...])` | Termina con la **primera** que termine (bien o mal). |
| `Promise.allSettled([...])` | Espera a todas y te dice cuáles fueron bien y cuáles mal. Nunca falla. |
| `Promise.any([...])` | Termina con la primera que vaya **bien**. |

`Promise.race` sirve, por ejemplo, para poner un tiempo máximo:

```js
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Timeout')), 1000)
);

const result = await Promise.race([slowOperation(), timeout]);
```

---

## 6. Dónde vas a usar esto en el temario

### Leer archivos con `fs/promises`

```js
import { readFile } from 'fs/promises';

const text = await readFile('./data/data.json', 'utf8');
const posts = JSON.parse(text);
```

### MongoDB

Todas las operaciones de MongoDB devuelven promesas:

```js
await posts.insertOne({ user: 'ana', title: 'Hola' });
const all = await posts.find().toArray();
const one = await posts.findOne({ _id: new ObjectId(id) });
await posts.deleteOne({ _id: new ObjectId(id) });
```

### Rutas de Express

Si una ruta usa MongoDB, la función de la ruta tiene que ser `async`:

```js
router.get('/', async (req, res) => {
  const posts = await board.getPosts();
  res.render('index', { posts });
});
```

---

## 7. Errores típicos

### Olvidar el `await`

```js
const posts = board.getPosts();   // MAL: posts es una Promise
res.render('index', { posts });   // La plantilla no muestra nada

const posts = await board.getPosts();   // BIEN
```

Si al hacer `console.log` ves `Promise { <pending> }`, te falta un `await`.

### Poner el `await` en el sitio equivocado con Mongo

```js
await posts.find();             // MAL: find() no es una promesa, es un cursor
await posts.find().toArray();   // BIEN
```

### Usar `await` sin `async`

```js
function getPosts() {
  return await posts.find().toArray();   // SyntaxError
}

async function getPosts() {
  return await posts.find().toArray();   // BIEN
}
```

### `await` dentro de `forEach`

`forEach` **no espera** a las funciones `async`:

```js
ids.forEach(async id => {
  await posts.deleteOne({ _id: id });   // MAL: forEach no espera
});
console.log('Borrados');               // Se imprime antes de borrar

for (const id of ids) {
  await posts.deleteOne({ _id: id });   // BIEN: secuencial
}

await Promise.all(ids.map(id => posts.deleteOne({ _id: id })));   // BIEN: paralelo
```

### No capturar errores

Si una promesa falla y nadie la captura, Node muestra `UnhandledPromiseRejection` y puede tumbar el servidor. Usa siempre `try/catch` alrededor de los `await` que puedan fallar.

---

## Resumen

| Concepto | Para qué |
|---|---|
| Callback | Pasar una función para que se ejecute al terminar |
| Error primero | Convención de Node: `callback(err, result)` |
| `new Promise((resolve, reject) => ...)` | Crear una promesa |
| `.then` / `.catch` / `.finally` | Usar una promesa encadenando |
| `async` | Marca una función que usa `await` (y devuelve una promesa) |
| `await` | Espera a una promesa y da su valor |
| `try/catch` | Capturar errores de un `await` |
| `Promise.all` | Lanzar varias en paralelo y esperar a todas |
| `Promise.race` | Quedarse con la primera que termine |
