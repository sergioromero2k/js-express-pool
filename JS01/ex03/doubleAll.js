function doubleAll(arr) {
    if (arr.length <= 0) {
        return [];
    }

    const result = arr.map((a) => a * 2);
    return result;
}

// function main() {
//     console.log(doubleAll([1, 2, 3]));
//     console.log(doubleAll([]));
//     const original = [5];
//     doubleAll(original);
//     console.log(original);
// }

// main()