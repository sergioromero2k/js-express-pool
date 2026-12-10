# JS00 — Fundamentos de JavaScript

> Variables, tipos, condicionales, bucles y funciones.

## Instrucciones generales

- Cada ejercicio va en su carpeta: `ex00/`, `ex01/`, …
- Entrega **solo** el archivo que pide el enunciado, con ese nombre exacto.
- Salvo en el ex00, cada archivo **exporta** su función así:
  ```js
  module.exports = nombreDeLaFuncion;
  ```
- **No** uses métodos de arrays o strings (`split`, `reverse`, `includes`, `Math.max`…) salvo que el ejercicio lo permita.
- Prueba cada ejercicio con un archivo `test.js` propio (no se entrega):
  ```js
  const isEven = require('./ex01/isEven');
  console.log(isEven(4)); // true
  ```

---

## ex00 — Hola piscina

| | |
|---|---|
| **Archivo** | `ex00/hello.js` |
| **Permitido** | `console.log` |

Escribe un programa que muestre exactamente:

```
$> node ex00/hello.js
Hello, Piscina!
$>
```

---

## ex01 — isEven

| | |
|---|---|
| **Archivo** | `ex01/isEven.js` |
| **Prototipo** | `function isEven(n)` |
| **Permitido** | nada |

Devuelve `true` si `n` es par y `false` si es impar. `n` siempre es un entero.

```js
isEven(4);   // true
isEven(7);   // false
isEven(0);   // true
isEven(-2);  // true
```

---

## ex02 — maxOfThree

| | |
|---|---|
| **Archivo** | `ex02/maxOfThree.js` |
| **Prototipo** | `function maxOfThree(a, b, c)` |
| **Permitido** | nada (**prohibido** `Math.max`) |

Devuelve el mayor de los tres números.

```js
maxOfThree(1, 5, 3);     // 5
maxOfThree(-1, -5, -3);  // -1
maxOfThree(2, 2, 2);     // 2
```

---

## ex03 — fizzBuzz

| | |
|---|---|
| **Archivo** | `ex03/fizzBuzz.js` |
| **Prototipo** | `function fizzBuzz(n)` |
| **Permitido** | `console.log` |

Muestra los números del `1` al `n`, uno por línea, pero:
- si es múltiplo de 3 → `Fizz`
- si es múltiplo de 5 → `Buzz`
- si es múltiplo de los dos → `FizzBuzz`

Si `n < 1`, no muestra nada.

```
fizzBuzz(15);
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

---

## ex04 — sumTo

| | |
|---|---|
| **Archivo** | `ex04/sumTo.js` |
| **Prototipo** | `function sumTo(n)` |
| **Permitido** | nada |

Devuelve la suma de todos los enteros del `1` al `n`. Si `n < 1`, devuelve `0`.

```js
sumTo(5);    // 15
sumTo(1);    // 1
sumTo(0);    // 0
sumTo(-3);   // 0
```

---

## ex05 — reverseString

| | |
|---|---|
| **Archivo** | `ex05/reverseString.js` |
| **Prototipo** | `function reverseString(str)` |
| **Permitido** | `str.length`, `str[i]` (**prohibido** `split`, `reverse`, `join`) |

Devuelve el string al revés.

```js
reverseString('hola');   // 'aloh'
reverseString('42');     // '24'
reverseString('');       // ''
```

---

## ex06 — countVowels

| | |
|---|---|
| **Archivo** | `ex06/countVowels.js` |
| **Prototipo** | `function countVowels(str)` |
| **Permitido** | `str.length`, `str[i]` |

Devuelve cuántas vocales (`a e i o u`, en mayúscula o minúscula) tiene `str`. Las vocales con tilde no cuentan.

```js
countVowels('Hola Mundo');   // 4
countVowels('AEIOU');        // 5
countVowels('xyz');          // 0
countVowels('');             // 0
```

---

## ex07 — isPrime

| | |
|---|---|
| **Archivo** | `ex07/isPrime.js` |
| **Prototipo** | `function isPrime(n)` |
| **Permitido** | nada |

Devuelve `true` si `n` es primo y `false` si no lo es. Los números menores que `2` no son primos.

```js
isPrime(2);    // true
isPrime(17);   // true
isPrime(1);    // false
isPrime(0);    // false
isPrime(-7);   // false
isPrime(21);   // false
```

>  **Bonus:** consigue que `isPrime(1000000007)` responda al instante. Pista: no hace falta probar todos los divisores hasta `n`.

---

✅ **Módulo superado** cuando los 8 ejercicios funcionan con todos los ejemplos y con casos límite que se te ocurran a ti.