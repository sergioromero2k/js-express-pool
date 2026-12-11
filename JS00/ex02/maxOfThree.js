function maxOfThree(a, b, c) {
    let max = 0
    if (a >= b) {
        max = a
    } else {
        max = b
    }
    if (c >= max) {
        max = c
    }
    console.log(max)
}

// function main() {
//     maxOfThree(1, 5, 3);     // 5
//     maxOfThree(-1, -5, -3);  // -1
//     maxOfThree(2, 2, 2);     // 2
// }
// main()