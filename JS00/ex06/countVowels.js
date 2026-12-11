function countVowels(str) {
    const vocals = 'aeiouAEIOU';
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        for (let j = 0; j < vocals.length; j++) {
            if (str[i] === vocals[j]) {
                count++;
                break;
            }
        }
    }

    return count;
}

// function main() {
//     console.log(countVowels('Hola Mundo'));
//     // countVowels('AEIOU');        // 5
//     // countVowels('xyz');          // 0
//     // countVowels('');             // 0
// }
// main();