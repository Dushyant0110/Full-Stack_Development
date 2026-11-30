async function getId(){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
            return resolve(1);
        },1000);
    });
}
async function getDetails(){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
            return resolve({
                id : id,
                name: "ABCD"
            });
        },1000);
    });
}
async function