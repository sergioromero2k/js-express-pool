function isPalindrome(str) {
    let txt = str.toLowerCase();
    txt = txt.replace(/[^a-z0-9]/g, "");
    return txt === txt.split("").reverse().join("")
}

// function main() {
//     console.log(isPalindrome('Anita lava la tina'));
//     console.log(isPalindrome('Anita lava la casa'));
//     console.log(isPalindrome('A man, a plan, a canal: Panama!'));
//     console.log(isPalindrome('hola'));
//     console.log(isPalindrome(''));
// }

// main()