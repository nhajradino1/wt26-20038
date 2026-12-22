const reBrojOznaka = /^\d+_.{2,}$/;
const reDatum = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

console.log("a) 42_ab:", reBrojOznaka.test("42_ab"));
console.log("a) 42_a:", reBrojOznaka.test("42_a"));
console.log("a) abc_12:", reBrojOznaka.test("abc_12"));

console.log("b) 20-12-2026:", reDatum.test("20-12-2026"));
console.log("b) 35-13-2026:", reDatum.test("35-13-2026"));
