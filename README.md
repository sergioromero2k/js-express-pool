# JS Express Pool

Piscina intensiva estilo 42 para aprender **JavaScript, Node, Express y MongoDB** desde casi cero hasta montar una aplicación web completa con base de datos.

> Basada en el temario de *Fundamentos de la Web, Bloque III* (temas 3.1 a 3.4.2 + MongoDB), con extras para el trabajo real.

## Reglas

- Cada módulo tiene su carpeta (`JS00/`, `EX02/`…) con un `README.md` (el enunciado) y una carpeta por ejercicio (`ex00/`, `ex01/`…).
- Desde JS01 se usan **módulos ESM** (`import`/`export`), no `require`. Hace falta un `package.json` con `"type": "module"` en la raíz del repo.
- **Entrega exactamente** los archivos que pide el enunciado, con el nombre exacto.
- Solo puedes usar las funciones o paquetes que permite cada ejercicio.
- Si un ejercicio falla, **no pasas al siguiente** (como la moulinette).
- Pruébalo todo con `node`, el navegador, `curl` o Postman antes de darlo por bueno.
- Nada de copiar soluciones: si te atascas, lee la documentación oficial ([MDN](https://developer.mozilla.org/es/docs/Web/JavaScript), [Express](https://expressjs.com/es/), [MongoDB](https://www.mongodb.com/docs/drivers/node/current/)).

## Módulos

| # | Módulo | Tema | Tipo | Ejercicios | Estado |
|---|--------|------|------|:---:|:---:|
| 1 | [JS00](./JS00) | Variables, tipos, condicionales, bucles y funciones | Examen | 8 | Hecho |
| 2 | [JS01](./JS01) | Strings, arrays y funciones como parámetro (`map`, `filter`, `reduce`, `sort`) | Examen | 10 | Pendiente |
| 3 | [JS02](./JS02) | Objetos, destructuring, spread, JSON, clases, herencia y excepciones | Examen | 8 | Pendiente |
| 4 | [JS03](./JS03) | Estructuras de datos: `Set`, `Map`, `for...of` y búsquedas | Examen | 8 | Pendiente |
| 5 | [JS04](./JS04) | Asincronía: callbacks, promesas, `async/await` y `try/catch` | Examen | 8 | Pendiente |
| 6 | [NODE00](./NODE00) | Módulos ESM, npm, `package.json`, lodash, `fs/promises` y nodemon | Examen | 7 | Pendiente |
| 7 | [EX00](./EX00) | Express básico: `app.js` + `router.js`, `public/`, rutas, `req.params`, `req.query` y códigos de estado | Examen | 8 | Pendiente |
| 8 | [EX01](./EX01) | Mustache y middleware: variables, condicionales, listas, partials, `res.locals` y `next()` | Examen | 8 | Pendiente |
| 9 | [EX02](./EX02) | Formularios y tablón CRUD: GET/POST, `req.body`, `Map` en memoria y `data.json` | Examen | 8 | Pendiente |
| 10 | [EX03](./EX03) | Imágenes con Multer: subir, mostrar con `res.download`, borrar y path traversal | Examen | 6 | Pendiente |
| 11 | [EX04](./EX04) | MongoDB en Node: `insertOne`/`insertMany` (desde JSON), `findOne` por `ObjectId`, filtros (`$lt`, `$in`, `$or`, `$regex`), `sort`, paginación, proyección, búsqueda de texto, `updateOne`/`replaceOne`, `deleteOne`/`deleteMany` y arrays (`$push`, `$set`, `$pull`, `$elemMatch`) | Examen | 10 | Pendiente |
| 12 | [EX05](./EX05) | API REST con JSON: `express.json()`, CRUD JSON, códigos de estado y middleware de errores | Extra | 6 | Pendiente |
| R | [RUSH](./RUSH) | Examen simulado: tablón completo con MongoDB + imágenes desde cero en 3–4 h | Examen | 1 | Pendiente |

**Total: 95 ejercicios + 1 rush**

Marca cada módulo como Hecho cuando tengas todos sus ejercicios en verde.

> JWT, bcrypt, CORS, tests, TypeScript y despliegue no entran en el examen. Van en las siguientes piscinas.

## Plan rápido

- **Día 1:** JS01 + JS02.
- **Día 2:** JS03 + JS04. No pases por la asincronía a la ligera: MongoDB es todo `await`.
- **Día 3:** NODE00 + EX00.
- **Día 4:** EX01 + EX02.
- **Día 5:** EX03 + EX04, sin prisas. Es lo más parecido al examen.
- **Día 6:** EX05 (si te sobra tiempo) y RUSH cronometrado.

## Preparación

```bash
# Requisitos: Node.js 18 o superior y MongoDB (local o Docker)
node -v
npm -v

git clone https://github.com/sergioromero2k/js-express-pool.git
cd js-express-pool
```

`package.json` mínimo en la raíz:

```json
{
  "name": "js-express-pool",
  "version": "1.0.0",
  "type": "module"
}
```

`.gitignore`:

```
node_modules/
uploads/
test.js
```

## Estructura

```
js-express-pool/
├── README.md
├── package.json
├── JS00/
│   ├── README.md
│   ├── ex00/
│   └── ...
├── ...
└── RUSH/
    └── README.md
```