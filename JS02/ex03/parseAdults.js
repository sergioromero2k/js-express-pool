function parseAdults(jsonString) {
    try {
        const personas = JSON.parse(jsonString);
        const adultos = personas.filter(p => p.age >= 18);
        return adultos.map(p => p.name);
    } catch (error) {
        return [];
    }
}

// function main() {
//     console.log(parseAdults('[{"name":"Ana","age":30},{"name":"Leo","age":12}]'));
//     console.log(parseAdults('[]'));
//     console.log(parseAdults('esto no es json'));
// }
// main()