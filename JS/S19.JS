function greet(name) {
    console.log("Hello " + name);
}

function processUser(hill) {
    hill("Dushyant");
}

processUser(greet);