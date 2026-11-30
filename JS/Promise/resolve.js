// let a = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         return resolve({
//             id: 1,
//             name:
//         });

//     },1000);

// });

//console.log(a);

// let promise1=new Promise((resolve, reject) =>{
//     return reject(1);

// });
// let promise2 = Promise.resolve(45);
// let promise3 = 4;

// Promise.allSettled([promise1.promise2,promise3]).then(res =>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// }).finally(()=>{
//     console.log("Finally");
// });

let promise1=new Promise((resolve, reject) =>{
    setTimeout(()=>{
        return reject(1);
    },1000);

});

id.then(id=>{
    return id
}).then