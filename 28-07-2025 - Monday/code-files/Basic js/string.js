/* Primitive vs Object */
{
    console.log("----------------Primitive vs Object------------------")
    let str1=new String("Hello");
    let str2="Hello";

    console.log(str1==str2);
    console.log(str1===str2);

    const str3="2+2";
    const str4=new String("2+2");
    console.log(eval(str3));
    console.log(eval(str4));
    console.log(eval(str4.valueOf()));
}


/* -concatenation- */
{
    let str1="Hello"
    let str2="World"
    console.log("-------------------Concatenation---------------")
    console.log(str1.concat(" ",str2));
}

/* Slice */
{

}


/* Important string operations */
{
    console.log("-------------------Important string operations---------------")
    console.log("\n")
    let str1="Hello";
    let str2="World";
    console.log("-----------------charAt and charCodeAt----------------");
    console.log(str1.charAt(2));
    console.log(str1.charCodeAt(2));
    console.log("----------------Uppercase and Lowercase-----------------");
    console.log(str1.toUpperCase());
    console.log(str1.toLowerCase());
    console.log("-----------------Includes----------------");
    console.log("Hello includes 'e' : ",str1.includes("e"));
    console.log("Starts with 'H': ",str1.startsWith("H"));
    console.log("Ends with 'o' :",str1.endsWith("o"));
    console.log("------------------Slice---------------");
    console.log(str1.slice(0,3));
}




/* others */
{
    console.log("-----------Others--------")
    let str=new String("Hello ");
    console.log(str);
    console.log(str.valueOf());
    console.log(str.repeat(5));
}

