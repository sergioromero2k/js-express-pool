function topWords(counts, n) {
    let arr = [...counts.entries()];

    arr.sort(([wordA, countA], [wordB, countB]) => {
        if (countA !== countB) {
            return countB - countA;
        }

        return wordA.localeCompare(wordB);
    });

    let array = arr.slice(0, n);
    let result = [];

    for (const [key, value] of array) {
        result.push(key);
    }

    return result;
}

// function main() {
//     const counts = new Map([['hola', 3], ['mundo', 1], ['adios', 3], ['js', 2]]);
//     console.log(topWords(counts, 2));
//     // topWords(counts, 10);  
//     // topWords(new Map(), 3);

// }

// main()