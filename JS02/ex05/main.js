import { Shape, Rectangle, Circle } from './shapes.js';

const r = new Rectangle('A', 3, 4);
console.log(r.area());
console.log(r.perimeter());
console.log(r.toString());
console.log(r.getId());
console.log(r.id);

const s = Rectangle.square('S', 5);
console.log(s.area());

const c = new Circle('C', 1);
console.log(c.area());
console.log(c.toString());