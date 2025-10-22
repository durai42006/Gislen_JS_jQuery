/* detached from object */
{
    const person = {
        name: "Alice",
        greet() {
            console.log("Hello, " + this.name);
        }
    };

    const greet = person.greet.bind(person); // use .bind(person) here
    greet();
}

// inside arrow function
{
    const person = {
        name: "Bob",
        greet: () => {
            console.log(this.name);
        }
    };
    person.greet(); // undefined

}


// arrow function inside regular function
function outer() {
  let name = "Outer";
  const obj = {
    name: "Inner",
    greet: () => {
      console.log(this.name);
    }
  };
  obj.greet();
}

outer();
