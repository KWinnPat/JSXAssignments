let p1Input = undefined;
let p2Input = undefined;

let playerTurn = 1;

function toggleVisibility(className, shouldShow) {
  const elements = document.getElementsByClassName(className);
  Array.from(elements).forEach((element) => {
    element.classList.toggle("hidden", !shouldShow);
  });
}

function getPlayerInput(playerChoice, player) {
  if (player === 1) {
    p1Input = playerChoice;
    playerTurn = 2;
    toggleVisibility("p1-turn", false);
    toggleVisibility("p2-turn", true);
  } else if (player === 2) {
    p2Input = playerChoice;
    playerTurn = 1;
    toggleVisibility("p2-turn", false);
    toggleVisibility("p1-turn", true);
    runGame();
  }
}
function resultScreen(p1, p2) {
  toggleVisibility("play-screen", false);
  toggleVisibility("result-screen", true);
  toggleVisibility("p1-" + p1, true);
  toggleVisibility("p2-" + p2, true);
}

function resetGame() {
  p1Input = undefined;
  p2Input = undefined;
  playerTurn = 1;
  toggleVisibility("play-screen", true);
  [
    "p1-rock",
    "p1-paper",
    "p1-scissors",
    "p2-rock",
    "p2-paper",
    "p2-scissors",
    "result-screen",
    "p1-victory",
    "p2-victory",
    "draw",
  ].forEach((className) => toggleVisibility(className, false));
}
function runGame() {
  const winningCombinations = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };

  if (p1Input === p2Input) {
    resultScreen(p1Input, p2Input);
    toggleVisibility("draw", true);
  } else if (winningCombinations[p1Input] === p2Input) {
    resultScreen(p1Input, p2Input);
    toggleVisibility("p1-victory", true);
  } else {
    resultScreen(p1Input, p2Input);
    toggleVisibility("p2-victory", true);
  }
}
