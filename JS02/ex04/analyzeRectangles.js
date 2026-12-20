import createRectangle from '../ex00/createRectangle.js';

function analyzeRectangles(rectangles) {
    const totalArea = rectangles.reduce(
        (accum, rect) => accum + rect.area(),
        0
    );

    const totalPerimeter = rectangles.reduce(
        (accum, rect) => accum + rect.perimeter(),
        0
    );

    const length = rectangles.length;
    const avgArea = length === 0 ? 0 : totalArea / length;
    const avgPerimeter = length === 0 ? 0 : totalPerimeter / length;

    return {
        totalArea,
        totalPerimeter,
        avgArea,
        avgPerimeter
    };
}

// function main() {
//     const rectangles = [
//         createRectangle('red', 2, 3),
//         createRectangle('blue', 4, 5)
//     ];

//     console.log(analyzeRectangles(rectangles));
//     console.log(analyzeRectangles([]));
// }

// main();