import createPrompt from 'prompt-sync'

const prompt = createPrompt();

let input = prompt("Enter multiple inputs and seperate by comma > ");
let array=input.split(",");
for(let i of array)
{
    console.log(i);
}