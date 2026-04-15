const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const winModal = document.getElementById("winModal");
const marqueeText = document.getElementById("marqueeText");
const marqueeText2 = document.getElementById("marqueeText2");
const modalEmoji = document.getElementById("modalEmoji");
const modalMessage = document.getElementById("modalMessage");
const modalResetBtn = document.getElementById("modalResetBtn");

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function handleCellClick(event) {
  const clickedCell = event.target;
  const cellIndex = Number(clickedCell.dataset.index);

  if (board[cellIndex] !== "" || !gameActive) {
    return;
  }

  board[cellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.dataset.mark = currentPlayer;
  clickedCell.disabled = true;

  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    disableAllCells();
    showModal(`Player ${currentPlayer} Wins!`, currentPlayer === "X" ? "🟣" : "🔵");
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    showModal("It's a Draw!", "🤝");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  return winPatterns.some((pattern) => {
    const [a, b, c] = pattern;
    return board[a] !== "" && board[a] === board[b] && board[a] === board[c];
  });
}

function disableAllCells() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function showModal(message, emoji) {
  const text = `🏆 ${message} 🏆`;
  marqueeText.textContent = text;
  marqueeText2.textContent = text;
  modalEmoji.textContent = emoji;
  modalMessage.textContent = message;
  winModal.hidden = false;
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    delete cell.dataset.mark;
  });
  winModal.hidden = true;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

resetBtn.addEventListener("click", resetGame);
modalResetBtn.addEventListener("click", resetGame);
