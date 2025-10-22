console.log("5" + 2);         
console.log("5" - 2);         
console.log("5" * "2");       
console.log("5" + true);      
console.log(true + false);    
console.log("5" - true);      
console.log(null + 1);        
console.log(undefined + 1);   


console.log("---------------------------------");

let a = "123";
let b = "123abc";
let c = true;
let d = null;
let e = undefined;
let f = 0;
let g = [];

console.log(Number(a)); 
console.log(Number(b)); 
console.log(String(c)); 
console.log(Boolean(e)); 
console.log(Boolean(g)); 

console.log("---------------------------------");

function toBoolean(value) {
    if(value)
    {
        return "Boolean check ",value;
    }
  return 0;
}

console.log(toBoolean(""));      
console.log(toBoolean("hi"));    
console.log(toBoolean(0));       
console.log(toBoolean([]));      

console.log("---------------------------------");

function createMessage(name, age, isMember) {
  age=Number(age);
  isMember=Boolean(isMember);
  if(age>=18 && (typeof isMember === "boolean"))
  {
    return `${name} is ${age} years old. Membership status: ${isMember}`;
  }
  else
  {
    return "Age is small or status is invalid";
  }

}

console.log(createMessage("Alice", "30", ));
// "Alice is 30 years old. Membership status: true"
