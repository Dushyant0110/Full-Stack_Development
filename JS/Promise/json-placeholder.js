fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(res => res.json())
.then(json=>console.log(json))
.catch(err=>{
    console.log(err);
}).finally(()=>{
    console.log("Finally");
});