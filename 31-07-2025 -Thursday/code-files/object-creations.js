// -- CHATGPT CONTENT

// Define the Person constructor  
function Person(name, age, sex) {
  this.name = name;
  this.age = age;
  this.sex = sex;
}

// Define the Car constructor, including an 'owner' property
function Car(make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner; // owner is expected to be a Person object
}

// Create a Person object
const rand = new Person("Rand McKinnon", 33, "M");

// Create a Car object and assign 'rand' as the owner
const car1 = new Car("Eagle", "Talon TSi", 1993, rand);

// Access and print details
console.log("Car Make:", car1.make); // "Eagle"
console.log("Car Model:", car1.model); // "Talon TSi"
console.log("Car Year:", car1.year); // 1993
console.log("Car Owner Name:", car1.owner.name); // "Rand McKinnon"
console.log("Car Owner Age:", car1.owner.age); // 33
console.log("Car Owner Sex:", car1.owner.sex); // "M"


/* MDN code practice */

/* 1. Object creation */
// const o = new Object();
// const o = new Object(undefined);
const o = new Object(null);

console.log(o);

