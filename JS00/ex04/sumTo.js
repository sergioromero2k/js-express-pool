function sumTo(n) {
    if (n < 1) {
        return 0;
    }

    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

// function main() {
//     console.log(sumTo(5));   // 15
//     console.log(sumTo(1));   // 1
//     console.log(sumTo(0));   // 0
//     console.log(sumTo(-3));  // 0
// }

// main();