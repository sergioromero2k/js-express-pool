function isPrime(n) {
    if (n < 2) {
        return false;
    }
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

// function main() {
//     console.log(isPrime(2));
//     console.log(isPrime(17));
//     console.log(isPrime(1));
//     console.log(isPrime(0));
//     console.log(isPrime(-7));
//     console.log(isPrime(21));
// }
// main()