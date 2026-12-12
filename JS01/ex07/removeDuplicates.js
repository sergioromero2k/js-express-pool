function removeDuplicates(arr) {
    return arr.filter((element, index) => {
        return arr.indexOf(element) === index;
    }
    );
}

// function main() {
//     console.log(removeDuplicates([1, 2, 2, 3, 1]));
//     console.log(removeDuplicates(['a', 'b', 'a']));
//     console.log(removeDuplicates([]));
// }

// main();
