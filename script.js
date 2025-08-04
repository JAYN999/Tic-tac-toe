const board = document.getElementById('board');
const statusText = document.getElementById('status');
let cells = Array(9).fill("");
let currentPlayer = "X"; 
// human is X, computer is O
let gameOver = false;

function renderBoard() {
  board.innerHTML = "";
  cells.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.textContent = cell;
    div.addEventListener("click", () => handleClick(index));
    board.appendChild(div);
  });
}

function handleClick(index) {
  if (cells[index] !== "" || gameOver) return;

  cells[index] = "X";
  renderBoard();
  if (checkWinner("X")) return;

  setTimeout(() => {
    computerMove();
    renderBoard();
    checkWinner("O");
  }, 300);
}

function computerMove() {
  const winMove = findBestMove("O");
  const blockMove = findBestMove("X");
  let move = winMove !== -1 ? winMove : blockMove;

  if (move === -1) {
    const empty = cells.map((val, i) => val === "" ? i : null).filter(v => v !== null);
    move = empty[Math.floor(Math.random() * empty.length)];
  }

  if (move !== undefined) {
    cells[move] = "O";
  }
}

function findBestMove(player) {
  for (let i = 0; i < 9; i++) {
    if (cells[i] === "") {
      cells[i] = player;
      if (isWinner(player)) {
        cells[i] = "";
        return i;
      }
      cells[i] = "";
    }
  }
  return -1;
}

function checkWinner(player) {
  if (isWinner(player)) {
    statusText.textContent = player + " wins!";
    gameOver = true;
    return true;
  }
  if (!cells.includes("")) {
    statusText.textContent = "It's a tie!";
    gameOver = true;
    return true;
  }
  return false;
}

function isWinner(player) {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // cols
    [0,4,8], [2,4,6]           // diags
  ];
  return wins.some(comb => comb.every(i => cells[i] === player));
}

function restartGame() {
  cells = Array(9).fill("");
  gameOver = false;
  statusText.textContent = "";
  renderBoard();
}

renderBoard();
