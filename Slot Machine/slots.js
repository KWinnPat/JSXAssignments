const { clear } = require("console");
const readline = require("readline");
const { promisify } = require("util");

const symbolsList = {
  "♩": { name: "Quarter Note", multiplier: 2 },
  "♪": { name: "Eighth Note", multiplier: 3 },
  "♬": { name: "Beamed Notes", multiplier: 5 },
  "♭": { name: "Flat", multiplier: 7, isWild: true },
  "♮": { name: "Natural", multiplier: 10 },
  "♯": { name: "Sharp", multiplier: 15 },
};

const reelsNum = 4;
const initialBalance = 100;
const bet = 10;

let balance = initialBalance;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = promisify(rl.question).bind(rl);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getRandomSymbol() {
  const symbols = Object.keys(symbolsList);
  const weights = [30, 25, 15, 10, 12, 8];
  let totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;

  let weightSum = 0;
  for (let i = 0; i < symbols.length; i++) {
    weightSum += weights[i];
    if (random <= weightSum) return symbols[i];
  }

  return symbols[0];
}

async function spinReels() {
  const reels = [];
  process.stdout.write("\nSpinning ");

  for (let i = 0; i < 8; i++) {
    await sleep(100 + i * 20);
    process.stdout.write(".");
  }

  console.log("\n");

  for (let i = 0; i < reelsNum; i++) {
    reels.push(getRandomSymbol());
  }

  return reels;
}

function displayReels(reels) {
  console.log("[" + reels.join(" ") + "]");
}

function checkWins(reels) {
  const wins = [];
  const wildSymbol = "♭";

  let firstSymbol = reels[0] === wildSymbol ? reels[1] : reels[0];
  let count = 1;

  for (let i = 1; i < reels.length; i++) {
    if (reels[i] === firstSymbol || reels[i] === wildSymbol) {
      count++;
    } else {
      break;
    }
  }

  if (count >= 3) {
    const symbol =
      firstSymbol === wildSymbol
        ? reels.find((s) => s !== wildSymbol) || wildSymbol
        : firstSymbol;
    wins.push({
      symbol: symbol,
      count: count,
      multiplier: symbolsList[symbol].multiplier * (count - 2),
    });
  }

  return wins;
}

function calculateWinAmount(wins) {
  return wins.reduce((total, win) => {
    return total + bet * win.multiplier;
  }, 0);
}

function displayWins(wins, winAmount) {
  if (wins.length === 0) {
    console.log("\nNo winning combinations this spin. Try again!");
    return;
  }

  console.log("\n🎵 Winning Combination:");
  wins.forEach((win) => {
    console.log(
      `${win.count}x ${symbolsList[win.symbol].name} (${
        win.multiplier
      }x multiplier)`
    );
  });

  console.log(`\n💰 Total Win: ${winAmount.toFixed(2)}`);
}

async function playGame() {
  try {
    const answer = await question('\nPress Enter to spin or "q" to quit: ');

    if (answer.toLowerCase() === "q") {
      console.log(
        "\nThanks for playing! Final balance: $" + balance.toFixed(2)
      );
      rl.close();
      return;
    }

    if (balance < bet) {
      console.log("\nInsufficient funds! Game over.");
      rl.close();
      return;
    }

    balance -= bet;
    console.clear();
    console.log(
      `\nBet placed: $${bet.toFixed(2)}. Remaining balance: $${balance.toFixed(
        2
      )}`
    );

    const reels = await spinReels();
    console.clear();
    displayReels(reels);

    const wins = checkWins(reels);
    const winAmount = calculateWinAmount(wins);
    balance += winAmount;

    displayWins(wins, winAmount);
    console.log(`\nNew Balance: $${balance.toFixed(2)}`);

    if (balance <= 0) {
      console.log("\nGame over! You ran out of funds.");
      rl.close();
      return;
    }

    await playGame();
  } catch (err) {
    console.error("An error occurred:", err);
    rl.close();
  }
}

console.clear();
console.log(`=== 🎵 Musical Notes Slot Machine 🎵 ===`);
console.log(`Balance: $${balance.toFixed(2)} | Fixed Bet: $${bet.toFixed(2)}`);
console.log("\nSymbols:");
for (const [symbol, info] of Object.entries(symbolsList)) {
  console.log(`${symbol} = ${info.name} (${info.multiplier}x per match)`);
}
console.log("\nRules:");
console.log(`- Match 3-4 symbols from left to win`);
console.log(`- Wild symbol (♭) substitutes for any symbol`);
console.log(`- Payouts: 3 symbols = 1x, 4 symbols = 2x multiplier`);

playGame();
