function mergeSettings(defaults, userSettings) {
    return { ...defaults, ...userSettings, updatedBy: 'user' };
}

// function main() {
//     const defaults = { theme: 'light', lang: 'es', fontSize: 14 };
//     console.log(mergeSettings(defaults, { theme: 'dark' }));
//     console.log(mergeSettings(defaults, { updatedBy: 'hacker' }));
//     console.log(defaults);
// }

// main();