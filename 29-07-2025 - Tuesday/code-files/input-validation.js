function validateEmail(email) {
  const emailRegex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

function validatePassword(password) {

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
}

function validateAge(age) {
  const num = Number(age);
  return !Number.isNaN(num) && num >= 18 && num <= 120;
}


// check with defined functions
const email = "example@domain.com";
const password = "StrongPass1";
const age = "25";

if (!validateEmail(email)) {
  console.log("Invalid email address.");
} else if (!validatePassword(password)) {
  console.log("Password must follow rules");
} else if (!validateAge(age)) {
  console.log("Age must be a number between 18 and 120.");
} else {
  console.log("All are ok !");
}

//check number or not
const a=()=>{return Number.isNaN(7)};
console.log(a());