
import pepe from "./ShapeAnalyzer.js";
import { Rectangle, Circle } from "../ex05/shapes.js";

const analyzer = new pepe()
  .add(new Rectangle('A', 3, 4))
  .add(new Circle('B', 2));

console.log(analyzer.totalArea());
console.log(analyzer.ratios());
console.log(analyzer.avgRatio());

console.log(new pepe().avgArea());
