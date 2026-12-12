function findFirstAdult(ages) {
    const result = ages.findIndex((a) => a>= 18);
    return result;
}

function main() {
    console.log(findFirstAdult([12, 15, 18, 30]));
    console.log(findFirstAdult([10, 11]));
    console.log(findFirstAdult([]));
}

main()