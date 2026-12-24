import { Rectangle, Circle } from '../ex05/shapes.js'

class ShapeAnalyzer {

    constructor() {
        this.shapes = [];
    }
    add(shape) {
        this.shapes.push(shape);
        return this;
    }
    totalArea() {
        let total = 0;
        for (const shape of this.shapes) {
            total += shape.area();
        }
        return total;
    }
    totalPerimeter() {
        let total = 0;
        for (const shape of this.shapes) {
            total += shape.perimeter();
        }
        return total;
    }
    avgArea() {
        if (this.shapes.length === 0) {
            return 0;
        }
        return (this.totalArea() / this.shapes.length);
    }
    avgPerimeter() {
        if (this.shapes.length === 0) {
            return 0;
        }
        return (this.totalPerimeter() / this.shapes.length);
    }

    ratios() {
        let ratios = [];
        for (const shape of this.shapes) {
            ratios.push(shape.area() / shape.perimeter());
        }
        return ratios
    }
    avgRatio() {
        let total = 0;
        for (const r of this.ratios()) {
            total += r
        }
        if (this.ratios().length === 0) {
            return 0;
        }
        return (total / this.ratios().length);
    }
}

export default ShapeAnalyzer;