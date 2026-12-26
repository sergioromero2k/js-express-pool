# JS03 — Teoría: Set y Map

## 1. Por qué no usar objetos `{}` como diccionario

Hasta ahora, para asociar claves con valores habrías hecho esto:

```js
const ages = {};
ages['ana'] = 30;
ages['luis'] = 25;
```

Funciona, pero tiene problemas:

- Las claves **siempre se convierten en string**: `ages[1]` y `ages['1']` son lo mismo.
- Los objetos traen propiedades heredadas (`toString`, `constructor`…) que pueden chocar con tus claves.
- No tienen `size`: para saber cuántos hay, necesitas `Object.keys(ages).length`.
- Recorrerlos es más incómodo.

Para esto existen **`Map`** (clave → valor) y **`Set`** (valores únicos).

| Necesito… | Uso |
|---|---|
| Una lista ordenada que puede tener repetidos | `Array` |
| Valores **únicos**, sin repetidos | `Set` |
| Asociar una **clave** con un **valor** | `Map` |
| Un "registro" con campos fijos (`name`, `age`…) | Objeto `{}` |

Un objeto `{}` sigue siendo lo correcto para representar **una cosa** con sus campos (`{ code, name, city }`). Lo que no hay que hacer es usarlo como diccionario.

---

## 2. Set

Un `Set` es una colección de valores **sin repetidos**.

### Crear

```js
const empty = new Set();
const numbers = new Set([1, 2, 2, 3, 3, 3]);

console.log(numbers);        // Set(3) { 1, 2, 3 }
console.log(numbers.size);   // 3   ← size, no length
```

Puedes crearlo a partir de cualquier cosa recorrible, por ejemplo un string:

```js
const letters = new Set('banana');
console.log(letters);        // Set(3) { 'b', 'a', 'n' }
```

### Métodos

```js
const colors = new Set();

colors.add('rojo');
colors.add('verde');
colors.add('rojo');          // ya estaba: no hace nada

colors.has('rojo');          // true
colors.has('azul');          // false

colors.delete('verde');      // true (lo ha borrado)
colors.delete('negro');      // false (no estaba)

colors.size;                 // 1
colors.clear();              // lo vacía entero
```

`add` devuelve el propio `Set`, así que se puede encadenar:

```js
const s = new Set().add(1).add(2).add(3);
```

### Recorrer

```js
const fruits = new Set(['pera', 'kiwi', 'uva']);

for (const fruit of fruits) {
  console.log(fruit);
}
// pera, kiwi, uva   ← en orden de inserción
```

### Convertir a array

Con spread o con `Array.from`:

```js
const s = new Set([3, 1, 2]);

const arr1 = [...s];           // [3, 1, 2]
const arr2 = Array.from(s);    // [3, 1, 2]
```

Así puedes usar después `map`, `filter`, `sort`…

```js
const sorted = [...s].sort((a, b) => a - b);   // [1, 2, 3]
```

### Ejemplo: letras únicas de una palabra

```js
function uniqueLetters(word) {
  return [...new Set(word)];
}

uniqueLetters('mississippi');   // ['m', 'i', 's', 'p']
```

> Con esto ya tienes el **ex00**: es lo mismo, pero con un array en vez de un string.

---

## 3. Operaciones entre conjuntos

La gracia de `Set` es que `has` es **instantáneo**, aunque el `Set` tenga un millón de elementos. Con un array, `includes` tiene que recorrerlo entero.

El patrón básico es: **convierte uno de los dos en `Set` y recorre el otro preguntando con `has`**.

### Ejemplo: alumnos que están en las dos asignaturas

```js
const maths = ['ana', 'luis', 'eva'];
const physics = ['eva', 'ana', 'marta'];

const physicsSet = new Set(physics);
const both = [];

for (const student of maths) {
  if (physicsSet.has(student)) {
    both.push(student);
  }
}

console.log(both);   // ['ana', 'eva']
```

O con `filter`:

```js
const both = maths.filter(s => physicsSet.has(s));
```

### Ejemplo: alumnos de matemáticas que NO están en física

```js
const onlyMaths = maths.filter(s => !physicsSet.has(s));   // ['luis']
```

### Ejemplo: todos los alumnos, sin repetir

```js
const all = [...new Set([...maths, ...physics])];
// ['ana', 'luis', 'eva', 'marta']
```

Fíjate en el orden: primero salen los de `maths` y luego los nuevos de `physics`.

### Cuidado con los repetidos

Si los arrays originales tienen repetidos, el `filter` también los repite:

```js
const a = [1, 1, 2];
const bSet = new Set([1, 2]);

a.filter(x => bSet.has(x));                // [1, 1, 2]   ← 1 repetido
[...new Set(a)].filter(x => bSet.has(x));  // [1, 2]
```

> Con esto tienes el **ex01**. Piensa en qué orden haces "quitar repetidos" y "filtrar".

---

## 4. Map

Un `Map` asocia **claves** con **valores**. La clave puede ser de cualquier tipo: string, número, objeto…

### Crear

```js
const empty = new Map();

const prices = new Map([
  ['pan', 1.2],
  ['leche', 0.9],
]);

console.log(prices);        // Map(2) { 'pan' => 1.2, 'leche' => 0.9 }
console.log(prices.size);   // 2
```

Para crearlo con datos, se le pasa un **array de pares** `[clave, valor]`.

### Métodos

```js
const stock = new Map();

stock.set('manzanas', 5);       // añade
stock.set('peras', 2);
stock.set('manzanas', 8);       // la clave ya existía: sobrescribe

stock.get('manzanas');          // 8
stock.get('kiwis');             // undefined   ← no existe

stock.has('peras');             // true
stock.delete('peras');          // true
stock.size;                     // 1
stock.clear();                  // lo vacía
```

`set` también devuelve el `Map`, así que se puede encadenar:

```js
const m = new Map().set('a', 1).set('b', 2);
```

### Las claves no se convierten a string

```js
const m = new Map();
m.set(1, 'número');
m.set('1', 'texto');

m.get(1);     // 'número'
m.get('1');   // 'texto'
m.size;       // 2
```

Con un objeto `{}` sería una sola clave.

### Valor por defecto cuando no existe

`get` devuelve `undefined` si no existe la clave. Para dar un valor por defecto se usa `??`:

```js
const qty = stock.get('kiwis') ?? 0;   // 0 si no existe
```

> `??` solo cambia `undefined` y `null`. Con `||` también cambiaría el `0`, que aquí sería un valor válido.

---

## 5. Recorrer un Map

Un `Map` se recorre **en orden de inserción**.

### Pares clave-valor con destructuring

```js
const ages = new Map([['ana', 30], ['luis', 25]]);

for (const [name, age] of ages) {
  console.log(`${name} tiene ${age} años`);
}
// ana tiene 30 años
// luis tiene 25 años
```

Cada elemento es un array `[clave, valor]`, y `[name, age]` lo desestructura.

### Solo claves o solo valores

```js
for (const name of ages.keys()) { ... }    // 'ana', 'luis'
for (const age of ages.values()) { ... }   // 30, 25
for (const [name, age] of ages.entries()) { ... }   // igual que recorrer el Map
```

### Convertir a array

```js
[...ages.keys()];      // ['ana', 'luis']
[...ages.values()];    // [30, 25]
[...ages.entries()];   // [['ana', 30], ['luis', 25]]
[...ages];             // [['ana', 30], ['luis', 25]]   ← igual que entries()
```

Una vez es un array, puedes usar `filter`, `map`, `sort`, `reduce`…

```js
const totalAge = [...ages.values()].reduce((sum, age) => sum + age, 0);   // 55
const adults = [...ages].filter(([name, age]) => age >= 18).map(([name]) => name);
```

---

## 6. Patrón: contar

Es uno de los usos más típicos de `Map`. La idea: recorrer los elementos y, para cada uno, sumar 1 a su contador.

### Ejemplo: contar cuántas veces sale cada letra

```js
function countLetters(word) {
  const counts = new Map();

  for (const letter of word) {
    const current = counts.get(letter) ?? 0;
    counts.set(letter, current + 1);
  }

  return counts;
}

countLetters('banana');
// Map(3) { 'b' => 1, 'a' => 3, 'n' => 2 }
```

En una línea, dentro del bucle:

```js
counts.set(letter, (counts.get(letter) ?? 0) + 1);
```

### Separar palabras con varios espacios

`split(' ')` deja strings vacíos si hay varios espacios seguidos:

```js
'hola   mundo'.split(' ');   // ['hola', '', '', 'mundo']
```

Dos formas de arreglarlo:

```js
'hola   mundo'.split(' ').filter(w => w !== '');   // ['hola', 'mundo']
'hola   mundo'.trim().split(/\s+/);                // ['hola', 'mundo']
```

`/\s+/` es una expresión regular que significa "uno o más espacios". Con `''` (string vacío), `''.trim().split(/\s+/)` devuelve `['']`, así que en ese caso también tendrás que filtrar o comprobar antes.

> Con esto tienes el **ex02**: es contar letras, pero con palabras y en minúscula.

---

## 7. Patrón: agrupar

Otro uso típico: un `Map` cuyo valor es un **array** donde vas metiendo cosas.

### Ejemplo: agrupar números por si son pares o impares

```js
function groupByParity(numbers) {
  const groups = new Map();

  for (const n of numbers) {
    const key = n % 2 === 0 ? 'par' : 'impar';

    if (!groups.has(key)) {
      groups.set(key, []);       // primera vez: creo el array vacío
    }
    groups.get(key).push(n);     // meto el número en su grupo
  }

  return groups;
}

groupByParity([1, 2, 3, 4, 5]);
// Map(2) { 'impar' => [1, 3, 5], 'par' => [2, 4] }
```

Fíjate en que `groups.get(key)` devuelve **el mismo array** que está dentro del `Map` (no una copia), así que hacer `push` sobre él modifica lo que hay guardado. No hace falta volver a hacer `set`.

### Primera letra de un string

```js
const word = 'Carlos';
word[0];                  // 'C'
word[0].toLowerCase();    // 'c'

''[0];                    // undefined   ← cuidado con las palabras vacías
```

> Con esto tienes el **ex03**: es agrupar, pero la clave es la primera letra.

---

## 8. Ordenar el contenido de un Map

Un `Map` no tiene `sort`. Hay que pasarlo a array, ordenarlo y, si hace falta, quedarse solo con una parte.

### Ejemplo: ordenar productos por precio, del más caro al más barato

```js
const prices = new Map([['pan', 1.2], ['jamón', 8], ['leche', 0.9], ['queso', 8]]);

const sorted = [...prices].sort(([nameA, priceA], [nameB, priceB]) => {
  if (priceA !== priceB) {
    return priceB - priceA;            // más caro primero
  }
  return nameA.localeCompare(nameB);   // empate: orden alfabético
});

// [['jamón', 8], ['queso', 8], ['pan', 1.2], ['leche', 0.9]]
```

Cómo funciona la función del `sort`:
- Si devuelve un número **negativo**, `a` va antes que `b`.
- Si devuelve **positivo**, `b` va antes que `a`.
- Si devuelve `0`, se quedan como estaban.

`priceB - priceA` ordena de mayor a menor; `priceA - priceB`, de menor a mayor. `localeCompare` compara strings alfabéticamente (y funciona bien con tildes).

### Quedarse con los N primeros y solo con el nombre

```js
const top2 = sorted.slice(0, 2).map(([name]) => name);   // ['jamón', 'queso']
```

`slice(0, n)` no falla si `n` es mayor que la longitud: devuelve todo lo que haya.

> Con esto tienes el **ex04**. Recuerda que `[...map]` crea un array nuevo, así que ordenarlo no modifica el `Map` original.

---

## 9. Map dentro de una clase

En los ejercicios 5, 6 y 7 el `Map` va **dentro de una clase**, como atributo privado. Así nadie puede tocarlo desde fuera y solo se accede a él a través de los métodos.

### Ejemplo: agenda de teléfonos

```js
export default class PhoneBook {
  #contacts = new Map();   // nombre → teléfono

  add(name, phone) {
    if (this.#contacts.has(name)) {
      throw new Error(`El contacto ${name} ya existe`);
    }
    this.#contacts.set(name, phone);
  }

  get(name) {
    return this.#contacts.get(name) ?? null;
  }

  remove(name) {
    if (!this.#contacts.has(name)) {
      throw new Error(`El contacto ${name} no existe`);
    }
    this.#contacts.delete(name);
  }

  count() {
    return this.#contacts.size;
  }

  names() {
    return [...this.#contacts.keys()].sort();
  }
}
```

```js
const pb = new PhoneBook();
pb.add('ana', '600111222');
pb.add('luis', '600333444');

pb.get('ana');        // '600111222'
pb.names();           // ['ana', 'luis']
pb.add('ana', '1');   // lanza Error
```

Fíjate en:
- `#contacts = new Map()` se declara fuera del constructor, como campo de la clase.
- Los métodos **validan primero** y lanzan un `Error` si algo no cuadra. Solo después modifican el `Map`.
- `names()` devuelve un **array nuevo**, no el `Map` interno. Si devolvieras `this.#contacts`, desde fuera podrían modificarlo y dejaría de ser privado.

> Con esto tienes la base del **ex05**. Para `add` y `remove`, combina este ejemplo con el patrón de contar del apartado 6.

---

## 10. Map de objetos y Map de Sets

En los gestores (ex06 y ex07) necesitas estructuras **anidadas**.

### Map de id → objeto

Es lo que usarás en el tablón de anuncios del examen:

```js
const books = new Map();

books.set('b1', { id: 'b1', title: 'Dune', author: 'Herbert' });
books.set('b2', { id: 'b2', title: 'Neuromante', author: 'Gibson' });

books.get('b1').title;   // 'Dune'

// Todos los libros de un autor
const byGibson = [...books.values()].filter(b => b.author === 'Gibson');
```

Los objetos dentro del `Map` se guardan **por referencia**: si haces `books.get('b1').title = 'Otro'`, cambias el objeto que está guardado.

### Map de clave → Set

Sirve para relaciones del tipo "a cada X le corresponden varios Y, sin repetir". Por ejemplo, quién sigue a quién en una red social:

```js
const follows = new Map();   // usuario → Set de usuarios a los que sigue

function follow(user, target) {
  if (!follows.has(user)) {
    follows.set(user, new Set());
  }
  follows.get(user).add(target);   // si ya lo seguía, el Set no lo duplica
}

follow('ana', 'luis');
follow('ana', 'eva');
follow('ana', 'luis');   // no se duplica
follow('luis', 'eva');

follows.get('ana');      // Set(2) { 'luis', 'eva' }
[...(follows.get('marta') ?? [])];   // []   ← no sigue a nadie
```

Es el mismo patrón que agrupar (apartado 7), pero con un `Set` en vez de un array.

### Recorrer dos niveles: "amigos de mis amigos"

```js
function suggested(user) {
  const direct = follows.get(user) ?? new Set();
  const result = new Set();

  for (const friend of direct) {
    const friendsOfFriend = follows.get(friend) ?? new Set();
    for (const candidate of friendsOfFriend) {
      if (candidate !== user && !direct.has(candidate)) {
        result.add(candidate);
      }
    }
  }

  return [...result].sort();
}

suggested('ana');   // []   ← eva ya la sigue directamente
```

> Esto es justo lo que necesitas para `reachableWithOneStop` del **ex06**: los "amigos" son los destinos directos y los "amigos de amigos", los destinos con una escala.

### Objeto que contiene un Set

En el ex07, cada viaje es un objeto con un `Set` dentro:

```js
const groups = new Map();

groups.set('g1', { id: 'g1', name: 'Fútbol', members: new Set() });

groups.get('g1').members.add('ana');
groups.get('g1').members.add('luis');

// ¿En qué grupos está ana?
const anaGroups = [...groups.values()]
  .filter(g => g.members.has('ana'))
  .map(g => g.name);   // ['Fútbol']

// El grupo con más miembros
let biggest = null;
for (const g of groups.values()) {
  if (biggest === null || g.members.size > biggest.members.size) {
    biggest = g;
  }
}
```

Con `>` (y no `>=`), si hay empate se queda el que apareció antes, porque solo se sustituye cuando el nuevo es **estrictamente mayor**.

> Con esto tienes todas las piezas del **ex07**. Para `commonTrips`, combina este ejemplo con la intersección del apartado 3.

---

## 11. Errores típicos

### Usar `length` en vez de `size`

```js
new Set([1, 2]).length;   // undefined
new Set([1, 2]).size;     // 2
```

### Usar corchetes en un Map

```js
const m = new Map();
m['ana'] = 30;      // MAL: esto crea una propiedad del objeto, no una entrada del Map
m.size;             // 0

m.set('ana', 30);   // BIEN
```

### Usar `for...in`

`for...in` recorre propiedades de objetos, no elementos de `Map` o `Set`:

```js
for (const x in new Set([1, 2])) { }   // no entra nunca
for (const x of new Set([1, 2])) { }   // BIEN
```

### Comparar objetos en un Set

Dos objetos con el mismo contenido **no son iguales** para un `Set`:

```js
const s = new Set();
s.add({ id: 1 });
s.add({ id: 1 });
s.size;   // 2

s.has({ id: 1 });   // false
```

Por eso en los gestores se usan **ids** (strings o números) como claves, no los objetos.

### Devolver la estructura interna

```js
getTravelers() {
  return this.#trips.get(id).travelers;   // MAL: desde fuera pueden hacer .add()
}

getTravelers() {
  return [...this.#trips.get(id).travelers];   // BIEN: una copia
}
```

---

## Resumen

| Operación | `Set` | `Map` |
|---|---|---|
| Crear | `new Set([1, 2])` | `new Map([['a', 1]])` |
| Añadir | `s.add(x)` | `m.set(k, v)` |
| Leer | — | `m.get(k)` |
| Existe | `s.has(x)` | `m.has(k)` |
| Borrar | `s.delete(x)` | `m.delete(k)` |
| Tamaño | `s.size` | `m.size` |
| Recorrer | `for (const x of s)` | `for (const [k, v] of m)` |
| A array | `[...s]` | `[...m]`, `[...m.keys()]`, `[...m.values()]` |

| Patrón | Estructura |
|---|---|
| Quitar repetidos | `[...new Set(arr)]` |
| Intersección / diferencia | `Set` + `filter` con `has` |
| Contar | `Map` de clave → número |
| Agrupar | `Map` de clave → array |
| Relaciones sin repetir | `Map` de clave → `Set` |
| Registro por id | `Map` de id → objeto |
