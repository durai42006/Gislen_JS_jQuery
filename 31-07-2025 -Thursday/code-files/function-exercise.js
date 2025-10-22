{
    function logOnly() {
        return 5;
    }

    const obj = logOnly();
    console.log(obj);

}


/* print who are all active is true */
{
    const users = [
        { name: "Alice", active: true },
        { name: "Bob", active: false },
        { name: "Carol", active: true }
    ];

    const activeUserNames = users
        .filter(user => user.active)
        .map(user => user.name);

    console.log("-------array output with name only------");
    console.log(activeUserNames);
    console.log("-------String output------");
   users.filter(a=>a.active).forEach(b=>console.log(b.name));

   const words = ["   apple", "ball   ", "angle", "   bill", "cat", "dog", "eat", "ant"];
let i = 0;
for (let word of words) {
    word=word.trim();
    words[i++] = word[0].toUpperCase() + word.slice(1);
}
console.log(words);
    
}


