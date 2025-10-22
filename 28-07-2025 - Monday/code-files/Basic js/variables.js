/* -var-let-const- */
var a=10;
let b=20;
const c=30;
console.log(a);
console.log(b);
console.log(c);
{
    let d=50;
    console.log(d);
}
console.log(d); // terminal : d is not defined
{
    console.log("a : ",a);
    var a=0;
}


/* -Global variable- */
{
    x=100;
    console.log(x);
}
x=200;
console.log(x);