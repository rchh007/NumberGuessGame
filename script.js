let secretNumber = getRandomNumber();
let attempts = 0;
let previousGuesses = [];

const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const guessesDisplay = document.getElementById("guesses");
const resetButton = document.getElementById("reset-btn");

function getRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function updateStats() {
  attemptsDisplay.textContent = attempts;
  guessesDisplay.textContent = previousGuesses.length > 0 ? previousGuesses.join(", ") : "None";
}

function resetGame() {
  secretNumber = getRandomNumber();
  attempts = 0;
  previousGuesses = [];
  guessInput.disabled = false;
  guessInput.value = "";
  guessInput.focus();
  feedback.textContent = "New game started! Take your first guess!";
  updateStats();
}

resetButton.addEventListener("click", resetGame);

guessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawGuess = guessInput.value.trim();
  if (!rawGuess) {
    feedback.textContent = "Please enter a number before submitting.";
    return;
  }

  const guess = Number(rawGuess);
  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    feedback.textContent = "Please enter a whole number between 1 and 100.";
    return;
  }

  attempts += 1;
  previousGuesses.push(guess);
  updateStats();

  if (guess === secretNumber) {
    feedback.textContent = `Correct! ${secretNumber} was the right number. You won in ${attempts} attempts.`;
    guessInput.disabled = true;
    return;
  }

  if (attempts >= 7) {
    feedback.textContent = `Game over! The number was ${secretNumber}.`;
    guessInput.disabled = true;
    return;
  }

  const difference = Math.abs(secretNumber - guess);
  let hint = "";

  if (difference > 30) {
    hint = "very far";
  } else if (difference > 10) {
    hint = "fairly close";
  } else {
    hint = "very close";
  }

  feedback.textContent = `${guess} is too ${guess < secretNumber ? "low" : "high"}. You are ${hint}.`;
  guessInput.value = "";
  guessInput.focus();
});

updateStats();
