function reverseString(str) {
    let letra = '';

    for (let i = str.length - 1; i >= 0; i--) {
        letra += str[i];
    }

    return letra;
}

// function main() {
//     console.log(reverseString('hola')); // 'aloh'
//     console.log(reverseString('42'));   // '24'
//     console.log(reverseString(''));     // ''
// }

// main();