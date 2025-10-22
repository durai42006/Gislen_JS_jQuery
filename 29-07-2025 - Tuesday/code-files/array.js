{
    const arr = ["one", "two", "three"];
    arr[2]; // three
    arr["length"]; // 3
    arr["2"]; // three
    console.log(arr["2"]);
}

{
    console.log("---------------No need array length to specify------------------");
    const emp = [];
    emp[0] = "Casey Jones";
    emp[1] = "Phil Lesh";
    emp[2] = "August West";
    for(let i of emp)
    {
        console.log(i);
    }
    console.log("---------------No similar types-------------------");
    const myArray = new Array("Hello", true, 3.14159);
    for(let i of myArray)
    {
        console.log(i);
    }
}

{
    console.log("----------------Array length------------------");
    const cats = [];
    cats[30] = ["Dusty"];
    console.log(cats.length); // 31

}


{
    console.log("----------------------------------");
}


{
    console.log("----------------------------------");
}