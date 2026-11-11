let num = Math.floor(Math.random() * 20) + 1;
let attempts = 7;
let score = 0;
let won = false;

while (attempts > 0) {
    let guess = Number(prompt("Guess a number between 1 and 20"));

    if (guess === num) {
        score = attempts * 10;
        alert("Correct! You won.");
        won = true;
        break;
    } else if (guess < num) {
        alert("Too low!");
    } else {
        alert("Too high!");
    }

    attempts--;
}

if (!won) {
    alert("Game Over! The number was " + num);
}

alert("Your score: " + score);