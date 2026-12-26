function groupByFirstLetter(words) {
    let map = new Map();

    for (const w of words) {
        if (w.length === 0) {
            continue;
        }

        let letter = w[0].toLowerCase();

        if (!map.has(letter)) {
            map.set(letter, []);
        }

        map.get(letter).push(w);
    }

    return map;
}

// function main() {
//     console.log(groupByFirstLetter(['Ana', 'bob', 'alba', 'Carlos', '', 'beto']));
// }
// main()