# Piscina Express

Piscina intensiva estilo 42 para aprender **JavaScript, Node y Express** desde casi cero hasta montar una API REST completa.

## Reglas

- Cada módulo tiene su carpeta (`JS00/`, `EX02/`…) con un `subject.md` (el enunciado) y una carpeta por ejercicio (`ex00/`, `ex01/`…).
- **Entrega exactamente** los archivos que pide el enunciado, con el nombre exacto.
- Solo puedes usar las funciones o paquetes que permite cada ejercicio.
- Si un ejercicio falla, **no pasas al siguiente** (como la moulinette).
- Pruébalo todo con `node`, `curl`, Postman o los tests (`npm test`) antes de darlo por bueno.
- Nada de copiar soluciones: si te atascas, lee la documentación oficial ([MDN](https://developer.mozilla.org/es/docs/Web/JavaScript), [Express](https://expressjs.com/es/)).

## Módulos

| # | Módulo | Tema | Ejercicios | Estado |
|---|--------|------|:---:|:---:|
| 1 | [JS00](./JS00) | Variables, tipos, condicionales, bucles y funciones | 8 | ⬜ |
| 2 | [JS01](./JS01) | Strings y arrays: `map`, `filter`, `reduce`, `find`, `sort` | 10 | ⬜ |
| 3 | [JS02](./JS02) | Objetos, destructuring, spread, JSON y clases | 8 | ⬜ |
| 4 | [JS03](./JS03) | **Asincronía**: callbacks, promesas, `async/await`, `try/catch` | 8 | ⬜ |
| 5 | [NODE00](./NODE00) | Módulos, npm, `fs`, `process.env` y servidor con `http` nativo | 7 | ⬜ |
| 6 | [EX00](./EX00) | Express básico: rutas, `req`/`res`, `params`, `query` y códigos de estado | 10 | ⬜ |
| 7 | [EX01](./EX01) | Middleware: `express.json()`, middleware propio, `next()` y errores | 8 | ⬜ |
| 8 | [EX02](./EX02) | API REST CRUD con `Router` y validación (en memoria y en un archivo JSON) | 8 | ⬜ |
| 9 | [EX03](./EX03) | Base de datos (MongoDB/Mongoose o SQL) | 7 | ⬜ |
| 10 | [EX04](./EX04) | Extras: JWT, bcrypt, CORS, dotenv y archivos estáticos | 6 | ⬜ |
| 🏁 | [RUSH](./RUSH) | Examen simulado: API completa desde cero en 3–4 h | 1 | ⬜ |

**Total: 80 ejercicios + 1 rush**

Marca cada módulo como ✅ cuando tengas todos sus ejercicios en verde.

## Plan rápido

- **Días 1–2:** JS00 → JS02, a buen ritmo. Si el último ejercicio te sale fácil, sigue.
- **Día 3:** JS03, sin prisas. Es la base de todo Express.
- **Día 4:** NODE00 + EX00.
- **Días 5–6:** EX01 → EX02.
- **Día 7:** EX03 → EX04 (según lo que entre en el examen).
- **Último día:** RUSH cronometrado.^^

## Preparación

```bash
# Requisitos: Node.js 18 o superior
node -v
npm -v

git clone https://github.com/<tu-usuario>/piscina-express.git
cd piscina-express
```

## Estructura

```
piscina-express/
├── README.md
├── JS00/
│   ├── subject.md
│   ├── ex00/
│   └── ...
├── ...
└── RUSH/
    └── subject.md
```