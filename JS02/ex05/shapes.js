
class Shape {
    #id;

    constructor(id) {
        this.#id = id;
    }

    getId() {
        return this.#id;
    }
    toString() {
        return `Shape(${this.#id})`;
    }
}

class Rectangle extends Shape {
    #width;
    #height;

    constructor(id, width, height) {
        super(id);
        this.#width = width;
        this.#height = height;
    }

    area() {
        return this.#height * this.#width;
    }
    perimeter() {
    return 2 * (this.#height + this.#width);
    }
    toString() {
        return `Rectangle > ${super.toString()}`;
    }
    static square(id, side) {
        return new Rectangle(id, side, side);
    }
}

class Circle extends Shape {
    #radius;
    constructor(id, radius) {
        super(id);
        this.#radius = radius;
    }
    area() {
        return Math.PI * this.#radius * this.#radius;
    }
    perimeter() {
        return 2 * Math.PI * this.#radius;
    }
    toString() {
        return `Circle > ${super.toString()}`;
    }
}

export {Shape, Rectangle, Circle};