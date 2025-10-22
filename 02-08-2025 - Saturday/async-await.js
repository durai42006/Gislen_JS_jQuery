// console.log('Started');

// const pr = new Promise((response,reject)=>
// {
//     setTimeout(() => {
//         response("Response is received");
//         console.log("Hello from Promise");
//     }, 3000);
// });

// async function check() {
    
//     console.log("Before await : ",pr);
//     const output = await pr;
//     console.log("After await : ",pr);
// }

// check();

// console.log("Ended");



// two promises

{
    console.log('Started');

const pr1 = new Promise((response,reject)=>
{
    setTimeout(() => {
        response("Response is received");
        console.log("Hello from Promise");
    }, 5000);
});

async function check() {
    
    console.log("Before await pr1 : ",pr1);
    const output = await pr1;
    console.log("After await pr1 : ",pr1);
}



const pr2 = new Promise((response,reject)=> {
    setTimeout(() => {
        response("I am Durai");
        console.log("I am verify promise");
    }, 3000);
});

async function verify(num) {
    const output=await pr2;
    console.log(output);
    console.log(`Got number : ${num}`);
}

check();
verify(10)
console.log("Ended");

}