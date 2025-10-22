const quotes = fetch('http://localhost:3000/quotes',{
    method: "POST",
    body: JSON.stringify({ username:"Raj", password:"Raj@2003" }),
    headers: { "Content-Type": "application/json" }
});
console.log("Initial : ",quotes);

quotes.then((response)=>
{
    console.log("Response : ",response);
    return response.json();
})
.then((data)=>
{
    console.log("Data : ", data);
})

