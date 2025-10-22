
// Response object
const response = new Response('Hello I am Durai');
response.text().then((data)=>console.log(data));


// apiFetch.then((data)=>{
//     data.json().then((res)=>console.log(res));
// })


// Header object
const header = new Headers();
header.append('Content-Type','application/json')
header.append('name','Durai')

console.log(header);
console.log(header.get('name'));

// Request object
const request = new Request('http://localhost:3000/quotes',{
    headers:header,
});


const apiFetch = await setTimeout(()=>fetch(request),2000);

console.log("Hello from Durai")