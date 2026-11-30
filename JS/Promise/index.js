let promise1 = new Promise((resolve , reject) =>{
    setTimeout(() =>{
        return reject({
            message : "Failure"
        });

    },1000);
});

promise1.then(result =>{
    console.log(result);
}).catch(err=>{
    console.log(err);
}).finally(()=>{
    console.log("Completed");
});