/* -Number- */
let a = Number("5");
let b = 5;
let c = new Number(5);
console.log(a==b);
console.log(a===b);
console.log(a==c);
console.log(a===c);
console.log(b==c);
console.log(b===c);

console.log(Number(null));
console.log(Number(true));
console.log(Number(undefined));
console.log(Number("Hello"));