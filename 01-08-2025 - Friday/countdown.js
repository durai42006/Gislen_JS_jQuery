function display(time)
{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>
        {
            resolve();
        },time)
    })
}


display(1000)
.then(()=>
{
    console.log("3");
    return display(1000);
})
.then(()=>
{
    console.log("2");
    return display(1000);
})
.then(()=>
{
    console.log("1");
    return display(1000);
})
.then(()=>
{
    console.log("You are selected !");
})

