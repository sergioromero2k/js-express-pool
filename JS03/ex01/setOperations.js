function setOperations(a, b) {
    const setA = new Set(a);
    const setB = new Set(b);

    const union = new Set();
    const inter = new Set();
    const diff = new Set();

    for (const num of a) {
        union.add(num);
    }

    for (const num of b) {
        union.add(num);
    }

    // INTERSECTION
    for (const num of a) {
        if (setB.has(num)) {
            inter.add(num);
        }
    }

    // DIFFERENCE
    for (const num of a) {
        if (!setB.has(num)) {
            diff.add(num);
        }
    }

    return {
        union: [...union],
        intersection: [...inter],
        difference: [...diff],
    }
}

// function main() {
//     console.log(setOperations([1, 2, 3, 3], [2, 3, 4]));
//     console.log(setOperations([], [1]));
// }

// main();
