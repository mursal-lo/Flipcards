const gameBoard = document.getElementById("gameBoard");
const statusText = document.getElementById("status");

let icons = ["🍎","🍌","🍇","🍉","🍓","🍍","🥝","🍒"];
let cards = [...icons, ...icons]; // duplicate for pairs
cards.sort(() => Math.random() - 0.5); // shuffle

let flippedCards = [];
let matchedPairs = 0;

// Create cards
cards.forEach(icon => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.icon = icon;
  card.innerText = "❓"; // hidden
  card.addEventListener("click", flipCard);
  gameBoard.appendChild(card);
});

function flipCard() {
  if (flippedCards.length === 2 || this.classList.contains("flipped")) return;

  this.innerText = this.dataset.icon;
  this.classList.add("flipped");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  let [card1, card2] = flippedCards;

  if (card1.dataset.icon === card2.dataset.icon) {
    matchedPairs++;
    statusText.innerText = `✅ Matched pairs: ${matchedPairs}`;
    flippedCards = [];

    if (matchedPairs === icons.length) {
      statusText.innerText = "🎉 You won! All pairs matched!";
    }
  } else {
    setTimeout(() => {
      card1.innerText = "❓";
      card2.innerText = "❓";
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 1000);
  }
}
