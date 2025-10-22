// let date1=new Date(); //current Date and Time
// let date2=new Date("2026-01-09");


// /* Date- Basics */
// {
//     console.log("-----------------------Date- Basics-------------------------");
//     console.log(date1);
//     console.log(date2);
// }

// /* Date with new and without new */
// {
//     console.log("----------------------Date with new and without new--------------------------");
//     let date3=Date("2026-01-09");
//     let date4=new Date("2026-01-09");
//     console.log(typeof date3);
//     console.log(typeof date4);
//     // console.log(date3.getFullYear());   //cause error - Becoz it is string type not a Date object type
//     console.log(date4.getFullYear());  // Here we can use the Date properties and methods with Date objects type.
// }

// /* Date with null and undefined*/
// {
//     console.log("------------------------Date with null and undefined------------------------");
//     console.log(new Date(undefined));
//     console.log(new Date(null));
//     console.log(new Date("Hello"));
// }

// /* Date as overflow and underflow */
// {
//     console.log("--------------------Date as overflow and underflow----------------------------");
//     console.log(new Date(2020,5,32)); //Date overflow
//     console.log(new Date(2020,11,2)); //Month overflow
//     console.log(new Date(2020,5,0)); //Date underflow
// }

// /* Date formatting */
// {
//     console.log("--------------------Date formatting----------------------------");
//     console.log(date1.toString());
//     console.log(date1.toDateString());
//     console.log(date1.toTimeString());
// }


const date=new Date("2025-2-32");
console.log(date);

const date2=new Date("2025-02-32");
console.log(date2);

import createPrompt from 'prompt-sync';
const prompt=createPrompt();

const userInput = prompt("Enter a date (YYYY-MM-DD):");

function isValidDate(input) {
  // Step 1: Check basic format using RegEx
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(input)) return false;

  // Step 2: Extract parts
  const [year, month, day] = input.split("-").map(Number);

  // Step 3: Create date using numeric constructor
  // Note: month - 1 because JS months are 0-based (0 = Jan)
  const date = new Date(year, month - 1, day);

  // Step 4: Compare components to ensure correctness
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

// ✅ Final check
if (isValidDate(userInput)) {
  console.log("✅ Valid Date:", new Date(userInput));
} else {
  console.log("❌ Invalid Date");
}
