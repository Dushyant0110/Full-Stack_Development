// function add(fn){
//     let obj = {};
//     return function(x,y){
//         let key =`x,y`;
//         if(obj.hasOwnProperty(key)){
//             console.log('from cache');
//             return obj[key];
//         }
//         let res =fn(x,y);
//         obj[key] = res;
//         return obj[key];
//     }
// }
// const myAdd = add((x,y)=>{
//     return x+y;
// });
// console.log(myAdd(2,3));
// console.log(myAdd(2,3));
// console.log(myAdd(2,3));


// function mul(fn){
//     let obj ={}; // Cache
//     return function(x,y){
//         let key = `${x},${y}`;
//         if(obj.hasOwnProperty(key)){
//             console.log("From Cache");
//             return obj[key];
//         }
//         let res = fn(x,y);
//         obj[key] = res;
//         return obj[key];
//     }
// }

// const myMul = mul((a,b)=>{
//     return a*b;
// });
// const mySub = mul((a,b)=> { return a-b; });
// console.log(myMul(4,5));
// console.log(myMul(4,5));
// console.log(myMul(4,5));
// console.log(mySub(4,5));
// console.log(mySub(4,5));

////// Factorial such that -- Multiple of next two

function mul(fn){
    let obj ={}; // Cache
    return function(x){
        let key = `${x}`;
        if(obj.hasOwnProperty(key)){
            console.log("From Cache");
            return obj[key];
        }
        let res = fn(x);
        obj[key] = res;
        return obj[key];
    }
}

const myFact = mul((a)=>{
    return a*(a+1)*(a+2);
});
console.log(myFact(5));