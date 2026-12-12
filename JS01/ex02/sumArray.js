
function sumArray(arr) {
    if (arr.length <= 0) {
        return 0;
    }

    const result = arr.reduce((total, accun) => total + accun, 0);

    return result;
}

// function main() {
//     console.log(sumArray([1, 2, 3, 4])); // 10
//     console.log(sumArray([-5, 5]));      // 0
//     console.log(sumArray([]));           // 0
// }

// main();
