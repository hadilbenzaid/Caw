
const { mean } = require('./notation');


const scores1 = [12, 15.5, 8, 16];
console.log("Moyenne scores1 =", mean(scores1));

const scores2 = ["10", "20", 30, "abc"]; // "abc" sera ignoré
console.log("Moyenne scores2 =", mean(scores2));
