function countWords(text) {
    const arr = text.trim().split(" ");
    let m = new Map();

    for (const a of arr) {
        const word = a.toLowerCase();

        if (word === "") continue;
        if (m.has(word)) {
            m.set(word, m.get(word) + 1);
        } else {
            m.set(word, 1);
        }
    }
    return m;
}

// function main() {
//     console.log(countWords('Hola mundo hola  HOLA'));
//     console.log(countWords(''));
// }

// main();