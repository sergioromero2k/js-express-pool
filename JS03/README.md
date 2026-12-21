# JS03 — Estructuras de datos: Set y Map

> `Set`, `Map`, `for...of`, destructuring de entradas y cómo elegir la estructura adecuada para cada problema.

## Instrucciones generales

- Cada ejercicio va en su carpeta: `ex00/`, `ex01/`, …
- Entrega **solo** los archivos que pide el enunciado, con ese nombre exacto.
- Módulos **ESM**: cada archivo exporta por defecto su función o clase (`export default`).
- **Nunca modifiques lo que recibes.** Devuelve estructuras nuevas.
- En este módulo, **prohibido usar objetos literales `{}` como diccionario**. Si necesitas asociar claves con valores, usa `Map`. Si necesitas valores únicos, usa `Set`.
- Recorre siempre con `for...of` (prohibido `for...in` y el `for` clásico con índice).
- Prueba cada ejercicio con un `test.js` propio (no se entrega).

---

## ex00 — uniqueValues

| | |
|---|---|
| **Archivo** | `ex00/uniqueValues.js` |
| **Prototipo** | `function uniqueValues(arr)` |
| **Permitido** | `Set`, spread `[...set]` |

Devuelve un array nuevo sin repetidos, en el orden de su primera aparición. Ahora sí, con `Set` y en una línea.

```js
uniqueValues([1, 2, 2, 3, 1]);        // [1, 2, 3]
uniqueValues(['a', 'b', 'a']);        // ['a', 'b']
uniqueValues([]);                     // []
```

> Compáralo con el `removeDuplicates` del JS01. Esta es la forma que se usa en el trabajo real.

---

## ex01 — setOperations

| | |
|---|---|
| **Archivo** | `ex01/setOperations.js` |
| **Prototipo** | `function setOperations(a, b)` |
| **Permitido** | `Set`, `has`, `add`, `for...of`, spread |

Recibe dos arrays y devuelve un objeto con tres arrays (sin repetidos, en el orden en que aparecen recorriendo primero `a` y luego `b`):
- `union`: los elementos que están en `a` **o** en `b`
- `intersection`: los que están en `a` **y** en `b`
- `difference`: los que están en `a` pero **no** en `b`

```js
setOperations([1, 2, 3, 3], [2, 3, 4]);
// { union: [1, 2, 3, 4], intersection: [2, 3], difference: [1] }

setOperations([], [1]);
// { union: [1], intersection: [], difference: [] }
```

---

## ex02 — countWords

| | |
|---|---|
| **Archivo** | `ex02/countWords.js` |
| **Prototipo** | `function countWords(text)` |
| **Permitido** | `Map`, `get`, `set`, `has`, `split`, `trim`, `toLowerCase`, `for...of` |

Devuelve un **`Map`** con cada palabra (en minúscula) como clave y el número de veces que aparece como valor. Las palabras están separadas por uno o varios espacios. El orden del `Map` es el de primera aparición.

```js
countWords('Hola mundo hola  HOLA');
// Map(2) { 'hola' => 3, 'mundo' => 1 }

countWords('');
// Map(0) {}
```

---

## ex03 — groupByFirstLetter

| | |
|---|---|
| **Archivo** | `ex03/groupByFirstLetter.js` |
| **Prototipo** | `function groupByFirstLetter(words)` |
| **Permitido** | `Map`, `for...of`, `toLowerCase` |

Devuelve un **`Map`** cuya clave es la primera letra de cada palabra (en minúscula) y cuyo valor es un **array** con las palabras que empiezan por esa letra, en su orden original. Las palabras vacías se ignoran.

```js
groupByFirstLetter(['Ana', 'bob', 'alba', 'Carlos', '', 'beto']);
// Map(3) {
//   'a' => ['Ana', 'alba'],
//   'b' => ['bob', 'beto'],
//   'c' => ['Carlos']
// }
```

---

## ex04 — topWords

| | |
|---|---|
| **Archivo** | `ex04/topWords.js` |
| **Prototipo** | `function topWords(counts, n)` |
| **Permitido** | `entries()`, spread, `sort`, `slice`, destructuring `[key, value]` |

Recibe un `Map` como el que devuelve `countWords` y devuelve un **array** con las `n` palabras más repetidas, de más a menos. Si hay empate, van en orden alfabético. Si `n` es mayor que el número de palabras, devuelve todas.

```js
const counts = new Map([['hola', 3], ['mundo', 1], ['adios', 3], ['js', 2]]);

topWords(counts, 2);    // ['adios', 'hola']
topWords(counts, 10);   // ['adios', 'hola', 'js', 'mundo']
topWords(new Map(), 3); // []
```

> Pista: en el `sort` puedes desestructurar directamente: `([wordA, countA], [wordB, countB]) => ...`

---

## ex05 — Inventory

| | |
|---|---|
| **Archivo** | `ex05/Inventory.js` |
| **Exporta** | `Inventory` (default) |
| **Permitido** | `class`, `#privados`, `Map`, `throw` |

Crea la clase `Inventory`, que guarda los productos en un **`Map` privado** (`#items`) de nombre → cantidad:
- `add(name, qty)`: suma `qty` a ese producto (lo crea si no existe). Si `qty <= 0`, lanza un `Error`.
- `remove(name, qty)`: resta `qty`. Si el producto no existe o no hay suficiente cantidad, lanza un `Error`. Si la cantidad llega a `0`, el producto se borra del `Map`.
- `get(name)`: devuelve la cantidad, o `0` si no existe.
- `has(name)`: devuelve `true` o `false`.
- `total()`: suma de todas las cantidades.
- `list()`: array de `[name, qty]` ordenado alfabéticamente por nombre.

```js
import Inventory from './ex05/Inventory.js';

const inv = new Inventory();
inv.add('manzanas', 5);
inv.add('peras', 2);
inv.add('manzanas', 3);

inv.get('manzanas');   // 8
inv.total();           // 10
inv.list();            // [['manzanas', 8], ['peras', 2]]

inv.remove('peras', 2);
inv.has('peras');      // false

inv.remove('kiwis', 1);    // lanza Error
inv.add('uvas', 0);        // lanza Error
```

---

## ex06 — AirportManager

| | |
|---|---|
| **Archivo** | `ex06/AirportManager.js` |
| **Exporta** | `AirportManager` (default) |
| **Permitido** | todo lo anterior |

Gestor de aeropuertos y vuelos. Internamente usa:
- un `Map` de código de aeropuerto → objeto `{ code, name, city }`
- un `Map` de código de origen → `Set` de códigos de destino

Métodos:
- `addAirport(code, name, city)`: si ya existe un aeropuerto con ese código, lanza un `Error`.
- `getAirport(code)`: devuelve el objeto del aeropuerto, o `undefined`.
- `addFlight(from, to)`: añade un vuelo directo. Lanza un `Error` si alguno de los dos aeropuertos no existe o si `from === to`. Añadir dos veces el mismo vuelo no lo duplica.
- `destinationsFrom(code)`: array con los códigos de destino desde `code`, ordenado alfabéticamente (`[]` si no hay).
- `airportsInCity(city)`: array con los códigos de los aeropuertos de esa ciudad.
- `hasDirectFlight(from, to)`: `true` o `false`.
- `reachableWithOneStop(from)`: array ordenado con los aeropuertos a los que se llega con **exactamente una escala** y a los que **no** hay vuelo directo, sin incluir `from`.

```js
import AirportManager from './ex06/AirportManager.js';

const am = new AirportManager();
am.addAirport('MAD', 'Barajas', 'Madrid');
am.addAirport('BCN', 'El Prat', 'Barcelona');
am.addAirport('LHR', 'Heathrow', 'Londres');
am.addAirport('LGW', 'Gatwick', 'Londres');

am.addFlight('MAD', 'BCN');
am.addFlight('MAD', 'LHR');
am.addFlight('BCN', 'LGW');
am.addFlight('LHR', 'MAD');

am.destinationsFrom('MAD');         // ['BCN', 'LHR']
am.airportsInCity('Londres');       // ['LHR', 'LGW']
am.hasDirectFlight('BCN', 'MAD');   // false
am.reachableWithOneStop('MAD');     // ['LGW']

am.addFlight('MAD', 'JFK');         // lanza Error
```

> Inspirado en el ejercicio del gestor de aeropuertos del tema 3.3.

---

## ex07 — TripManager

| | |
|---|---|
| **Archivo** | `ex07/TripManager.js` |
| **Exporta** | `TripManager` (default) |
| **Permitido** | todo lo anterior |

Gestor de viajes en grupo. Internamente usa un `Map` de id de viaje → objeto `{ id, destination, travelers }`, donde `travelers` es un **`Set`** con los nombres de los viajeros.

Métodos:
- `createTrip(id, destination)`: crea un viaje vacío. Si el id ya existe, lanza un `Error`.
- `join(tripId, name)`: apunta a una persona. Lanza un `Error` si el viaje no existe.
- `leave(tripId, name)`: la desapunta. Lanza un `Error` si el viaje no existe o si esa persona no estaba apuntada.
- `travelersOf(tripId)`: array ordenado alfabéticamente con los viajeros.
- `tripsOf(name)`: array con los **destinos** de los viajes a los que está apuntada esa persona.
- `commonTrips(nameA, nameB)`: array con los destinos que comparten las dos personas.
- `mostPopular()`: el destino con más viajeros (si hay empate, el que se creó antes). Si no hay viajes, `null`.

```js
import TripManager from './ex07/TripManager.js';

const tm = new TripManager();
tm.createTrip('t1', 'Roma');
tm.createTrip('t2', 'Lisboa');

tm.join('t1', 'Ana');
tm.join('t1', 'Luis');
tm.join('t2', 'Ana');
tm.join('t1', 'Ana');            // ya estaba: no se duplica

tm.travelersOf('t1');            // ['Ana', 'Luis']
tm.tripsOf('Ana');               // ['Roma', 'Lisboa']
tm.commonTrips('Ana', 'Luis');   // ['Roma']
tm.mostPopular();                // 'Roma'

tm.leave('t2', 'Luis');          // lanza Error
```

> Inspirado en el ejercicio del gestor de viajes del tema 3.3. Fíjate en que este `Map` de id → objeto es exactamente lo que usarás en el tablón de anuncios del EX02.

---

**Módulo superado** cuando los 8 ejercicios pasan todos los ejemplos, no hay ningún objeto `{}` usado como diccionario y todos los errores se lanzan donde deben.