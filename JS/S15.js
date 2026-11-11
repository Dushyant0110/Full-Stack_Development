let obj = {
    name : "Dushyant",
    location:{
        nh : "NH-2",
        city : "Mathura"
    }
};

obj.location.state??="UP";

console.log(obj.location?.state);
console.log(obj.location?.nh);
console.log(obj.location?.city);

let [a,b] = [5,6,7,8];
console.log(a,b);

function test(){
    return[10,11];
}
[c,d] = test();
console.log(c,d);
