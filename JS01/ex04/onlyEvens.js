function onlyEvens(arr) {
    if (arr.length <= 0) {
        return [];
    }

    const result = arr.filter((a) => a % 2 == 0);
    return result;
}

// function main() {
//     console.log(onlyEvens([1, 2, 3, 4, 5, 6]));
//     console.log(onlyEvens([1, 3, 5]));
// }

// main()
