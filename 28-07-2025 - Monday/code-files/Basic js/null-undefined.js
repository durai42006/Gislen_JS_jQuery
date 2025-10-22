/* Null */
function f(name)
{
    if(name==null)
    {
        console.log("Name is null or undefined!");
        if(name===null)
        {
            console.log("Name is Null !")
            console.log("-----------------------");
        }
        else{
            console.log("Name is undefined")
            console.log("-----------------------");
        }
    }
    else{
        console.log(`Name is ${name} !`);
        console.log("-----------------------");
    }
}

f();
f(null);
f(undefined);
f("Durai");
f("");