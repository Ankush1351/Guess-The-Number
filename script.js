let attempts = 0;
let randomNum = Math.floor(Math.random() * 100 + 1);

const guess = document.getElementById("guess");
const submit = document.getElementById("submit");
const hint = document.getElementById("hint");
const attemptsText = document.getElementById("attempts");

submit.addEventListener("click", 
    checkGuess);

function checkGuess() {
    const userValue = Number(guess.value);
    attempts++;

    if (userValue === randomNum) {
        hint.textContent = "Congratulations, you gussed!";
    } else if (userValue < randomNum){
        hint.textContent = "Too low! Try again.";
    } else {
        hint.textContent = "Too High! Try again.";
    }
    attemptsText.textContent = "Attempts: " + attempts;
}