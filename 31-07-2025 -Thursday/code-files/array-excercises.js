/* Count of each element - return as object */
const fruits = ["apple", "banana", "apple", "orange", "banana"];

const result = fruits.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
}, {});

console.log(result);


/* Give it as single array */

const nested = [[1, 2], [3, 4], [5, [7, 8]]];

const singleArray = nested.reduce((acc, curr) => {
    acc = acc.concat(curr);
    return acc;
}, []);

console.log(singleArray);

/* Group admins and users */
const users = [
    { name: "Alice", group: "admin" },
    { name: "Bob", group: "user" },
    { name: "Charlie", group: "admin" }
];

const grouped = users.reduce((acc, curr) => {
    const key = curr.group;
    acc[key] = acc[key] || [];
    acc[key].push(curr.name);
    return acc;
}, {});

console.log(grouped);


/* Convert string into array */
const stringArr = Array.from("hello");
console.log(stringArr);

const words = ["hello", "world"];
const wordsArr = words.map(word => word.split(''));
console.log(wordsArr.flat());
const simpleWordArr = words.flatMap(word => word.split(''));
console.log(simpleWordArr);



// value assigning 
const sample = {};
console.log(sample);
sample["First"] = ["1"];
sample["Second"] = ["2"];
console.log(sample);
sample["First"] = sample["Second"];
console.log(sample);


// count each word by their first letter
{
    const words = ["apple", "ball", "angle", "bill", "cat", "dog", "eat", "ant"];

    let output = words.reduce((acc, cur) => {
        let curvalue = cur.charAt(0);
        acc[curvalue] = (acc[curvalue] || 0) + 1;
        return acc;
    }, {});
    console.log(output);
}


// count words from sentence
{
    let sentence = "I am at Gislen Software";
    const arr = sentence.split(' ');
    console.log(arr.length);
}

// duplicate removes
{
    const words = ["ant", "ant", "ant", "ball", "cat", "dog", "dog"];
    // const output = [...new Set(words)];
    const output = Array.from(new Set(words));
    console.log(output);
}


for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i + "First"), 1000);
}
//   (function(j) {
//     setTimeout(() => console.log(j), 1000);
//   })(i);



// map function
{
    const nums = [1, 2, 3];

    const result = nums.map(n => { return n * 2; });

    console.log(result);
}



// count of vowels in string
{
    let input = "Hello";
    let vowels = ['a', 'e', 'i', 'o', 'u'];

    let count = 0;

    let output = [...input].forEach((item) => {
        if (vowels.includes(item)) {
            count++;
        }
    })

    console.log(count);

}


// count of vowels in string
{
    let sentence = "I am at Gislen Software";
    let matches = sentence.match(/[aeiou]/gi);
    console.log(matches.length);

}
