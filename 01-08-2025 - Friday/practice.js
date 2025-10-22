// 🔹 1. Capitalize Each Word
// Write a function that capitalizes the first letter of each word in a sentence.
// jsCopyEditcapitalizeSentence("hello world from js"); // Output: "Hello World From Js" 
{
    let sentence = "hello world from js";
    let arr = sentence.split(" ");
    console.log(arr);
    let modified = arr.map(item=>item[0].toUpperCase()+item.slice(1));
    let output = modified.join(" ");
    console.log(output);
}




// 🔹 2. Count Vowels
// Write a function that counts the number of vowels in a string.
// jsCopyEditcountVowels("JavaScript is awesome"); // Output: 7 
{
    let sentence = "JavaScript is awesome";
    let pattern=/[aeiou]/gi;
    let output=sentence.match(pattern).length;
    console.log(output);
}

// 🔹 3. Filter Prime Numbers
// Write a function that filters out the prime numbers from an array.
// jsCopyEditfilterPrimes([1, 2, 3, 4, 5, 6, 7, 8, 9]); // Output: [2, 3, 5, 7] 
{
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const primeNumbers = arr.filter(x=>{
        if(x<2)
        {
            return false;
        }
        for(let i=2;i<x;i++)
        {
            if(x%i == 0)
            {
                return false;
            }
        }
        return true;
    })
    console.log(primeNumbers);
}

// 🔹 4. Palindrome Checker
// Write a function that checks if a string is a palindrome (same forward and backward).
// jsCopyEditisPalindrome("racecar"); // true isPalindrome("hello");   // false 
{
    let word="racecar";
    let reversed = word.split('').reverse().join('');
    if(word===reversed)
    {
        console.log("Palindrome");
    }
    else{
        console.log("Not palindrome");
    }
}

// 🔹 5. Fibonacci using Recursion
// Write a recursive function to get the nth Fibonacci number.
// jsCopyEditfibonacci(6); // Output: 8 (0, 1, 1, 2, 3, 5, 8) 
{
    function fibo(n)
    {
        let first=0;
        let Second=1;
        let final=0;
        // for(let i =1; i<n;i++)
        // {
        //     final = first+Second;
        //     first = Second;
        //     Second=final;
        // }
        if(n<=1)
        {
            return n;
        }
        return fibo(n-1)+fibo(n-2);
    }

    let output=fibo(6);
    console.log("Fibo output : ",output)
}
// 🔹 6. Array of Even Squares
// Write a function that takes an array of numbers, filters out the even numbers, and returns their squares.
// jsCopyEditevenSquares([1, 2, 3, 4, 5]); // Output: [4, 16] 
{
    let arr = [1, 2, 3, 4, 5];
    let output = arr.filter(x => x%2==0).map(x=> x*2);
    console.log(output);
}
// 🔹 7. Custom Filter Function (Higher Order)
// Implement your own version of the filter function.
// jsCopyEditcustomFilter([1, 2, 3, 4, 5], n => n % 2 === 0);// Output: [2, 4] 
{
    function even(n)
    {
        if(n%2 == 0)
        {
            return true;
        }

        return false;
    }
}
// 🔹 8. Sum of Digits (Recursive)
// Write a recursive function that returns the sum of digits of a number.
// jsCopyEditsumDigits(123); // Output: 6

// 🔹 9. Function Returning a Function
// Write a function createMultiplier(factor) that returns a function which multiplies any number by that factor.
// jsCopyEditconst double = createMultiplier(2);double(5); // Output: 10 
// 🔹 10. Most Frequent Element
// Write a function that returns the element that appears most frequently in an array.
// jsCopyEditmostFrequent([1, 3, 2, 1, 4, 1,
 
 
 