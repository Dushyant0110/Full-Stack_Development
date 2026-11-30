function a(x){
    return function b(y){
        return function c(z){
            return x+y+z;
        }
    }
}
console.log(a(6));
console.log(a(6)()(7));
console.log(a(6)(7)(8));