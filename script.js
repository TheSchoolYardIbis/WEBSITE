// Simple daily word scramble game logic
const secretWord = "APPLE";

function checkGuess() {
    const userGuess = document.getElementById("user-guess").value.toUpperCase().trim();
    const feedback = document.getElementById("feedback");

    if (userGuess === secretWord) {
        feedback.textContent = "🎉 Correct! You solved today's puzzle!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "❌ Not quite. Try again!";
        feedback.style.color = "red";
    }
}
