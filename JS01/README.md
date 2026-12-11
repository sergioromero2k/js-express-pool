# JS01 — Strings y arrays

> `map`, `filter`, `reduce`, `find`, `sort` y los métodos de strings que vas a usar a diario.

## Instrucciones generales

- Cada ejercicio va en su carpeta: `ex00/`, `ex01/`, …
- Entrega **solo** el archivo que pide el enunciado, con ese nombre exacto.
- Cada archivo **exporta** su función: `module.exports = nombreDeLaFuncion;`
- A partir de este módulo **sí** puedes usar métodos de strings y arrays, pero solo los que permite cada ejercicio.
- Cuando un ejercicio diga **"sin bucles"**, prohibido `for`, `while` y `forEach`: usa `map`, `filter`, `reduce`…
- **Nunca modifiques el array o el string que recibes.** Devuelve uno nuevo.

---

## ex00 — capitalize

| | |
|---|---|
| **Archivo** | `ex00/capitalize.js` |
| **Prototipo** | `function capitalize(str)` |
| **Permitido** | `toUpperCase`, `toLowerCase`, `slice` |

Devuelve `str` con la primera letra en mayúscula y el resto en minúscula.

```js
capitalize('hola');      // 'Hola'
capitalize('mUNDO');     // 'Mundo'
capitalize('');          // ''
```

---

## ex01 — countChar

| | |
|---|---|
| **Archivo** | `ex01/countChar.js` |
| **Prototipo** | `function countChar(str, c)` |
| **Permitido** | `split`, `filter` — **sin bucles** |

Devuelve cuántas veces aparece el carácter `c` en `str`. Distingue mayúsculas de minúsculas.

```js
countChar('banana', 'a');   // 3
countChar('Banana', 'b');   // 0
countChar('', 'a');         // 0
```

---

## ex02 — sumArray

| | |
|---|---|
| **Archivo** | `ex02/sumArray.js` |
| **Prototipo** | `function sumArray(arr)` |
| **Permitido** | `reduce` — **sin bucles** |

Devuelve la suma de todos los números del array. Si está vacío, devuelve `0`.

```js
sumArray([1, 2, 3, 4]);   // 10
sumArray([-5, 5]);        // 0
sumArray([]);             // 0
```

---

## ex03 — doubleAll

| | |
|---|---|
| **Archivo** | `ex03/doubleAll.js` |
| **Prototipo** | `function doubleAll(arr)` |
| **Permitido** | `map` — **sin bucles** |

Devuelve un array nuevo con cada número multiplicado por 2.

```js
doubleAll([1, 2, 3]);   // [2, 4, 6]
doubleAll([]);          // []

const original = [5];
doubleAll(original);
console.log(original);  // [5]  ← no se ha modificado
```

---

## ex04 — onlyEvens

| | |
|---|---|
| **Archivo** | `ex04/onlyEvens.js` |
| **Prototipo** | `function onlyEvens(arr)` |
| **Permitido** | `filter` — **sin bucles** |

Devuelve un array nuevo solo con los números pares, en el mismo orden.

```js
onlyEvens([1, 2, 3, 4, 5, 6]);   // [2, 4, 6]
onlyEvens([1, 3, 5]);            // []
```

---

## ex05 — findFirstAdult

| | |
|---|---|
| **Archivo** | `ex05/findFirstAdult.js` |
| **Prototipo** | `function findFirstAdult(ages)` |
| **Permitido** | `find`, `findIndex` — **sin bucles** |

Recibe un array de edades y devuelve la **posición** de la primera persona de 18 años o más. Si no hay ninguna, devuelve `-1`.

```js
findFirstAdult([12, 15, 18, 30]);   // 2
findFirstAdult([10, 11]);           // -1
findFirstAdult([]);                 // -1
```

---

## ex06 — longestWord

| | |
|---|---|
| **Archivo** | `ex06/longestWord.js` |
| **Prototipo** | `function longestWord(sentence)` |
| **Permitido** | `split`, `reduce`, `trim` — **sin bucles** |

Devuelve la palabra más larga de la frase. Las palabras están separadas por espacios (puede haber varios seguidos). Si hay empate, devuelve la primera. Si la frase está vacía, devuelve `''`.

```js
longestWord('me gusta mucho javascript');   // 'javascript'
longestWord('hola  que   tal');             // 'hola'
longestWord('');                            // ''
```

---

## ex07 — removeDuplicates

| | |
|---|---|
| **Archivo** | `ex07/removeDuplicates.js` |
| **Prototipo** | `function removeDuplicates(arr)` |
| **Permitido** | `filter`, `indexOf` — **prohibido `Set`** |

Devuelve un array nuevo sin elementos repetidos, conservando el orden de su primera aparición.

```js
removeDuplicates([1, 2, 2, 3, 1]);        // [1, 2, 3]
removeDuplicates(['a', 'b', 'a']);        // ['a', 'b']
removeDuplicates([]);                     // []
```

> **Bonus:** cuando lo tengas, piensa cómo se haría en una línea con `Set` (pero no lo entregues así).

---

## ex08 — sortByLength

| | |
|---|---|
| **Archivo** | `ex08/sortByLength.js` |
| **Prototipo** | `function sortByLength(words)` |
| **Permitido** | `sort`, `slice`, spread `[...arr]` |

Devuelve un array **nuevo** con las palabras ordenadas de más corta a más larga. Si dos palabras tienen la misma longitud, se ordenan alfabéticamente.

```js
sortByLength(['banana', 'kiwi', 'pera', 'uva']);
// ['uva', 'kiwi', 'pera', 'banana']

const original = ['bb', 'a'];
sortByLength(original);
console.log(original);   // ['bb', 'a']  ← no se ha modificado
```

> `sort` modifica el array original. Ahí está la trampa.

---

## ex09 — isPalindrome

| | |
|---|---|
| **Archivo** | `ex09/isPalindrome.js` |
| **Prototipo** | `function isPalindrome(str)` |
| **Permitido** | cualquier método de strings y arrays |

Devuelve `true` si `str` se lee igual del derecho que del revés, **ignorando mayúsculas, espacios y signos de puntuación** (solo cuentan las letras `a-z` y los números). Un string vacío es palíndromo.

```js
isPalindrome('Anita lava la tina');                 // true
isPalindrome('A man, a plan, a canal: Panama!');    // true
isPalindrome('hola');                               // false
isPalindrome('');                                   // true
```

> Pista: busca qué es una expresión regular y cómo se usa `replace` con ella.

---

✅ **Módulo superado** cuando los 10 ejercicios pasan todos los ejemplos, ninguno modifica su entrada y los de **"sin bucles"** no usan bucles.