function sortByLength(words) {
    return words.slice().sort((a,b)=> {
        if (a.length !== b.length) {
            return a.length - b.length;
        }
        if (a < b) {
            return -1;
        }
        if (a > b) {
            return 1;
        }
        return 0;
    })
}

// function main() {
//     console.log(sortByLength(['banana', 'kiwi', 'pera', 'uva']));
//     // ['uva', 'kiwi', 'pera', 'banana']

//     const original = ['bb', 'a'];
//     sortByLength(original);
//     console.log(original);   // ['bb', 'a']  ← no se ha modificado

// }

// main();

export default sortByLength;