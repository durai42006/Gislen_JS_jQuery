console.log("Empty value :",Boolean());
console.log("Empty string(without space) :",Boolean(""));
console.log("Empty string(with space) :",Boolean(" "));
console.log("Zero :",Boolean(0));
console.log("false :",Boolean(false));
console.log("Null :",Boolean(null));
console.log("Undefined : ",Boolean(undefined));


/* Boolean with new */
console.log("----------with new----------");
let tr=new Boolean(true);
let fa=new Boolean(false)
console.log("True value : ",tr);
console.log("False value : ",fa);

if(tr){
    console.log("tr is True");
}
if(fa){
    console.log("fa is True")
}