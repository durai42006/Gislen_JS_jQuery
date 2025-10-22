// create data - POST

// async function create()
// {
//     const data= await fetch('http://localhost:3000/quotes',{
//         method:'POST',
//         headers:{
//             'ContentType':'application/json',
//         },
//         body:JSON.stringify({
//             id:40,
//             name:'Durai',
//             age:20
//         })
//     });

//     console.log(await data.json());
//     console.log("Create successfully !");
// }

// create();


// update - PUT

// async function update() {
//     const data= await fetch('http://localhost:3000/quotes/40',{
//         method:'PUT',
//         headers:{
//             'ContentType':'application/json',
//         },
//         body:JSON.stringify({
//             id:"40",
//             name:'Durai',
//             age:22,
//             quotes:"Trust your creativity"
//         })
//     });

//     console.log(await data.json());
//     console.log("Updated successfully !");
// }

// update();


/* Delete */
// async function Delete() {
//     const data= await fetch('http://localhost:3000/quotes/40',{
//         method:'DELETE',
       
//     });

//     console.log(await data.json());
//     console.log("Deleted successfully !");
// }

// Delete();


// async function patch() {
//     const data= await fetch('http://localhost:3000/quotes/40',{
//         method:'PATCH',
//         headers:{
//             'ContentType':'application/json',
//         },
//         body:JSON.stringify({
//             name:'Duraimurugan'
//         })
//     });

//     console.log(await data.json());
//     console.log("Updated name successfully !");
// }
// patch();