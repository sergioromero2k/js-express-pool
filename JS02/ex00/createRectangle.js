function createRectangle(color, width, height) {
    return {
        color: color,
        width: width,
        height: height,
        area: function () {
            return this.width * this.height;
        },
        perimeter: () => 2 * width + 2 * height,
    }
}

// function main() {
//     const a = createRectangle('red', 3, 4);
//     console.log(a.area());
//     console.log(a.perimeter());
//     a.width = 10;
//     console.log(a.area());

// }

// main();

export default createRectangle;