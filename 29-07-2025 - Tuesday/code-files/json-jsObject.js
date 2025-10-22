{
    const user = {
    name: "Alice",
    age: 25,
    isMember: true
    };

    const jsonString = JSON.stringify(user,null,3);
    console.log("---------------------------------");
    console.log(jsonString);
}




{
    const jsonString = '{"name":"Alice","age":25,"isMember":true}';
    const userObject = JSON.parse(jsonString);
    console.log("---------------------------------");
    console.log(userObject);
}