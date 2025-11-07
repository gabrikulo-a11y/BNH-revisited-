
const choices = ["Bear", "Ninja", "Hunter"];

let playerWins = 0;
let computerWins = 0;

const introSection = document.getElementById("intro-section");
const resultSection = document.getElementById("result-section");
const resultText = document.getElementById("result-text");
const scoreDisplay = document.getElementById("score");
const playAgainBtn = document.getElementById("play-again");
const endSessionBtn = document.getElementById("end-session");

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function decideWinner(player, computer) {
  if (player === computer) return "tie";
  if (
    (player === "Bear" && computer === "Ninja") ||
    (player === "Ninja" && computer === "Hunter") ||
    (player === "Hunter" && computer === "Bear")
  ) {
    return "player";
  } else {
    return "computer";
  }
}


function updateScore() {
  scoreDisplay.textContent = `Player: ${playerWins} | Computer: ${computerWins}`;
}


function showResult(playerChoice) {
  const computerChoice = getComputerChoice();
  const winner = decideWinner(playerChoice, computerChoice);

  let message = `You chose ${playerChoice}, computer chose ${computerChoice}. `;

  if (winner === "tie") {
    message += "It's a tie!";
  } else if (winner === "player") {
    playerWins++;
    message += "You win this round!";
  } else {
    computerWins++;
    message += "Computer wins this round!";
  }

  resultText.textContent = message;
  updateScore();

  introSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
}

function resetView() {
  resultSection.classList.add("hidden");
  introSection.classList.remove("hidden");
}

// End the session: reset the win counters and return to the initial view
function endSession() {
  // confirmation in French
  const ok = window.confirm("Voulez-vous vraiment terminer la session et remettre les compteurs à zéro ?");
  if (!ok) return; // do nothing if user cancels

  playerWins = 0;
  computerWins = 0;
  updateScore();
  resetView();
}


document.querySelectorAll(".choice").forEach((btn) => {
  btn.addEventListener("click", () => {
    showResult(btn.dataset.choice);
  });
});

playAgainBtn.addEventListener("click", resetView);
endSessionBtn.addEventListener("click", endSession);
