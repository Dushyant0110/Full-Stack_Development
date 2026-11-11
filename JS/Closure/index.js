function outer() {
    let a=0;
    function increment() {
        a++;
        console.log(a);
    }
    return(increment);
}
const count = outer();
count.increment();
count.increment();
