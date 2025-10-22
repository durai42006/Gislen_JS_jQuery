function read() {

    const abort = new AbortController();
    let sig = abort.signal;


    setTimeout(async () => {
        try {
            const data = await fetch('http://localhost:3000/quotes', {
                signal: sig
            });

            console.log(await data.json());
            console.log("Read successfully !");
        }
        catch (error) {
            console.log("Error : ", error.message);
            console.log("Error root cause : Request aborted !")
            console.log("---------------------------------------");
        }
    }, 5000);


    setTimeout(() => {
        abort.abort();
        console.log("aborted successfully !")
        console.log("---------------------------------------");
    }, 3000);

}




read();