const words = ["MONGOL", "BOROO", "MUUR", "IPHONE", "PUBG", "PINECONE"];
let selectedWord = "";
let guessedLetters = [];
let mistakes = 0;
const maxMistakes = 7;

function updateFailDisplay() {
document.getElementById("fail-count").textContent = mistakes;
}

function startGame() {
selectedWord = words[Math.floor(Math.random() * words.length)];
guessedLetters = [];
mistakes = 0;

document.getElementById("hangmanImage").src = "images/0.png";
document.getElementById("message").textContent = "";
updateFailDisplay();
displayWord();
generateKeyboard();
}

function displayWord() {
const wordDisplay = selectedWord
.split("")
.map(letter => guessedLetters.includes(letter) ? letter : "_")
.join(" ");

document.getElementById("wordDisplay").textContent = wordDisplay;

if (!wordDisplay.includes("_")) {
document.getElementById("message").textContent = "🎉 Яллаа!";
disableAllButtons();
}
}

function generateKeyboard() {
const keyboard = document.getElementById("keyboard");
keyboard.innerHTML = "";

"QWERTYUIOPASDFGHJKLZXCVBNM".split("").forEach(letter => {
const btn = document.createElement("button");
btn.textContent = letter;
btn.onclick = () => handleGuess(letter, btn);
keyboard.appendChild(btn);
});
}

function handleGuess(letter, button) {
button.disabled = true;

if (selectedWord.includes(letter)) {
guessedLetters.push(letter);
displayWord();
} else {
mistakes++;
updateFailDisplay();
document.getElementById("hangmanImage").src = `images/${mistakes}.png`;

if (mistakes >= maxMistakes) {
document.getElementById("message").textContent = "☠️ Хожигдлоо!";
disableAllButtons();
}
}
}

function disableAllButtons() {
document.querySelectorAll("#keyboard button").forEach(btn => btn.disabled = true);
}

startGame();