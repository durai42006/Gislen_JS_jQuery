import createPrompt from "prompt-sync";
const prompt = createPrompt();

const d=new Date("2025-02-30");
console.log(d.getTime())
console.log(d);



// check input is between 1 to 120
{
    let a = prompt("Enter number between (1-120) : ");

    while (a.trim() === "" || isNaN(Number(a)) || !Number.isInteger(Number(a)) || Number(a) < 1 || Number(a) > 120) {
        a = prompt("Error: Enter number between (1-120) : ");
    }
    console.log("Successfully entered !");
}



// find age 
{
    function findAge(dob) {
        let today = new Date();
        let birthDay = new Date(dob);

        let ageDiff=today-birthDay;
        let age=(ageDiff/(24*60*60*1000))/365;

        // let age = today.getFullYear()-birthDay.getFullYear();
        // let month=today.getMonth()-birthDay.getMonth();
        // if(month<0 || (month==0 && today.getDate()<birthDay.getDate()))
        // {
        //     age--;
        // }
        return age;
    }
    function isValidInput(dob)
    {
        const dobRegex = /^\d{4}-\d{2}-\d{2}$/;

        if(!dobRegex.test(dob))
        {
            return false;
        }
        
        const[year,month,day]=dob.split("-").map(Number);

        const validDate=new Date(year,month-1,day);

        return validDate.getFullYear() === year &&
            validDate.getMonth() === month-1 &&
            validDate.getDate() === day;
    }

    


    let dob=prompt("Enter your DOB {yyyy-mm-dd} : ");

    

    while( !isValidInput(dob))
    {
        dob=prompt("Error : Enter correct format {yyyy-mm-dd} :");
    }

    let age=findAge(dob);
    console.log(`Your age is ${Math.floor(age)}`);
}



