
function countChar(str, c) {
    const string = str.split('');

    const result = string.filter(char => char === c).length;

    return result;
}

// function main() {
//     console.log(countChar('banana', 'a')); // 3
//     console.log(countChar('Banana', 'b')); // 0
//     console.log(countChar('', 'a'));      // 0
// }

// main();
