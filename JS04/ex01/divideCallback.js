function divideCallback(a, b, callback) {
    setTimeout(() => {
        if (b === 0) {
            callback(new Error('Division by zero'));
        } else {
            callback(null, a / b);
        }
    }, 100);
}

// function main() {
//     divideCallback(10, 2, (err, result) => {
//         if (err) console.log(err.message);
//         else console.log(result);
//     });

//     divideCallback(10, 0, (err, result) => {
//         if (err) console.log(err.message);
//         else console.log(result);
//     })
// }

// main();