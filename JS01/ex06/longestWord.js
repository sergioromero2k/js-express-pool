function longestWord(sentence) {
    const arr = sentence.trim().split(' ');

    if (sentence.trim() === '') return '';
    const result = arr.reduce((longest, word) => 
        longest.length >= word.length ? longest : word
    );
    return result;
}

// function main() {
//     console.log(longestWord('me gusta mucho javascript'));
//     console.log(longestWord('hola  que   tal'));
//     console.log(longestWord(''));
// }

// main();