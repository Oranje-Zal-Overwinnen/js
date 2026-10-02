const dealButton = document.getElementById("deal");
const passButton = document.getElementById("pass");

const dealerCardsDiv = document.getElementById("dealer_cards");
const playerCardsDiv = document.getElementById("player_cards");

const dealerScoreDisplay = document.getElementById("dealer_score");
const playerScoreDisplay = document.getElementById("player_score");

const statusDisplay = document.getElementById("status_display");

const suits = ["♠", "♥", "♦", "♣"];
const ranks = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "A",
];

let deck = [];
let dealerHand = [];
let playerHand = [];

let gameOver = true;

function createDeck() {
  deck = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({
        suit: suit,
        rank: rank,
      });
    }
  }
}

function drawCard() {
  if (deck.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * deck.length);

  return deck.splice(randomIndex, 1)[0];
}

function calculateScore(hand) {
  let score = 0;
  let aces = 0;

  for (const card of hand) {
    if (card.rank === "A") {
      score += 11;
      aces++;
    } else if (["K", "Q", "J"].includes(card.rank)) {
      score += 10;
    } else {
      score += Number(card.rank);
    }
  }

  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }

  return score;
}

function createCardElement(card, hidden = false) {
  const cardElement = document.createElement("div");

  cardElement.classList.add("card");

  if (hidden) {
    cardElement.classList.add("hidden");
    cardElement.textContent = "?";
    return cardElement;
  }

  if (card.suit === "♥" || card.suit === "♦") {
    cardElement.classList.add("red");
  }

  const rankElement = document.createElement("div");
  rankElement.classList.add("card-rank");
  rankElement.textContent = card.rank;

  const suitElement = document.createElement("div");
  suitElement.classList.add("card-suit");
  suitElement.textContent = card.suit;

  cardElement.appendChild(rankElement);
  cardElement.appendChild(suitElement);

  return cardElement;
}

function displayCards() {
  playerCardsDiv.innerHTML = "";
  dealerCardsDiv.innerHTML = "";

  for (const card of playerHand) {
    playerCardsDiv.appendChild(createCardElement(card));
  }

  dealerHand.forEach((card, index) => {
    const hideCard = index === 1 && !gameOver;

    dealerCardsDiv.appendChild(createCardElement(card, hideCard));
  });

  updateScores();
}

function updateScores() {
  const playerScore = calculateScore(playerHand);

  playerScoreDisplay.textContent = `Score: ${playerScore}`;

  if (gameOver) {
    const dealerScore = calculateScore(dealerHand);

    dealerScoreDisplay.textContent = `Score: ${dealerScore}`;
  } else {
    // Tijdens het spel is de tweede dealerkaart verborgen.
    // Daarom tonen we hier geen volledige score.
    dealerScoreDisplay.textContent = "Score: ?";
  }
}

function deal() {
  createDeck();

  dealerHand = [];
  playerHand = [];

  gameOver = false;

  playerHand.push(drawCard());
  playerHand.push(drawCard());

  dealerHand.push(drawCard());
  dealerHand.push(drawCard());

  dealButton.textContent = "Hit";

  passButton.disabled = false;

  displayCards();

  checkPlayerStatus();
}

function hit() {
  if (gameOver) {
    return;
  }

  const card = drawCard();

  if (card === null) {
    return;
  }

  playerHand.push(card);

  displayCards();

  checkPlayerStatus();
}

function checkPlayerStatus() {
  const score = calculateScore(playerHand);

  if (score === 21) {
    statusDisplay.textContent = "Blackjack! Je hebt 21 punten.";

    finishGame();
    return;
  }

  if (score > 21) {
    statusDisplay.textContent = `Je hebt ${score} punten. Je bent over 21.`;

    finishGame();
    return;
  }

  statusDisplay.textContent = `${score} punten. Je kunt doorgaan of passen.`;
}

function pass() {
  if (gameOver) {
    return;
  }

  // De dealer mag nu spelen.
  playDealer();

  // Alle kaarten worden zichtbaar.
  gameOver = true;

  displayCards();

  determineWinner();
}

function playDealer() {
  let dealerScore = calculateScore(dealerHand);
  const playerScore = calculateScore(playerHand);

  /*
   * Dealer:
   * - onder 16: kaart pakken
   * - bij 16 stopt de dealer als speler ook 16 heeft
   * - bij 17 of hoger stoppen
   */

  while (dealerScore < 17) {
    // Speciale regel:
    // dealer en speler hebben allebei 16.
    if (dealerScore === 16 && playerScore === 16) {
      break;
    }

    const card = drawCard();

    if (card === null) {
      break;
    }

    dealerHand.push(card);

    dealerScore = calculateScore(dealerHand);
  }
}

function determineWinner() {
  const playerScore = calculateScore(playerHand);
  const dealerScore = calculateScore(dealerHand);

  if (playerScore > 21) {
    statusDisplay.textContent = `Je bent bust met ${playerScore}. Dealer wint.`;
  } else if (dealerScore > 21) {
    statusDisplay.textContent = `Dealer is bust met ${dealerScore}. Jij wint met ${playerScore}!`;
  } else if (playerScore === dealerScore) {
    statusDisplay.textContent = `Gelijkspel! ${playerScore} - ${dealerScore}`;
  } else if (playerScore > dealerScore) {
    statusDisplay.textContent = `Je wint! ${playerScore} - ${dealerScore}`;
  } else {
    statusDisplay.textContent = `Dealer wint. ${dealerScore} - ${playerScore}`;
  }

  updateScores();
}

function finishGame() {
  gameOver = true;

  passButton.disabled = true;

  dealButton.textContent = "Nieuw spel";

  displayCards();

  if (calculateScore(playerHand) > 21) {
    const dealerScore = calculateScore(dealerHand);

    dealerCardsDiv.innerHTML = "";

    dealerHand.forEach((card) => {
      dealerCardsDiv.appendChild(createCardElement(card));
    });

    dealerScoreDisplay.textContent = `Score: ${dealerScore}`;

    return;
  }

  if (calculateScore(playerHand) === 21) {
    dealerCardsDiv.innerHTML = "";

    dealerHand.forEach((card) => {
      dealerCardsDiv.appendChild(createCardElement(card));
    });

    dealerScoreDisplay.textContent = `Score: ${calculateScore(dealerHand)}`;
  }
}

dealButton.addEventListener("click", () => {
  if (gameOver) {
    deal();
  } else {
    hit();
  }
});

passButton.addEventListener("click", pass);

createDeck();
