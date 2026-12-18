
const pieces = ["♔","♕","♖","♗","♘","♙",
                "♚","♛","♜","♝","♞","♟"];

let board = [];
let selected = null;
let mode = "move";
let chosen = "";
let history = [];

function save() {
  history.push([...board]);
}

function reset() {
  if (board.length) save();
  board = Array(64).fill("");

  const top = ["♜","♞","♝","♛","♚","♝","♞","♜"];
  const bottom = ["♖","♘","♗","♕","♔","♗","♘","♖"];

  for (let i = 0; i < 8; i++) {
    board[i] = top[i];
    board[8 + i] = "♟";
    board[48 + i] = "♙";
    board[56 + i] = bottom[i];
  }

  mode = "move";
  selected = null;
  draw();
}

function clickCell(i) {
  if (mode === "place") {
    save();
    board[i] = chosen;
  } else if (mode === "erase") {
    save();
    board[i] = "";
  } else if (selected === null) {
    if (board[i]) selected = i;
  } else {
    if (selected !== i) {
      save();
      board[i] = board[selected];
      board[selected] = "";
    }
    selected = null;
  }
  draw();
}

function draw() {
  const el = document.getElementById("board");
  el.innerHTML = "";

  board.forEach((piece, i) => {
    const cell = document.createElement("div");
    const row = Math.floor(i / 8);
    const col = i % 8;

    cell.className = "cell " +
      ((row + col) % 2 ? "dark" : "light") +
      (selected === i ? " selected" : "");

    cell.textContent = piece;
    cell.onclick = () => clickCell(i);
    el.appendChild(cell);
  });

  document.getElementById("status").textContent =
    mode === "place" ? "Создать " + chosen :
    mode === "erase" ? "Выбери фигуру для удаления." :
    selected !== null ? "Выбери клетку назначения." :
    "Выбери любую фигуру.";
}

function undo() {
  if (history.length) {
    board = history.pop();
    selected = null;
    mode = "move";
    draw();
  }
}

function clearBoard() {
  save();
  board = Array(64).fill("");
  selected = null;
  mode = "move";
  draw();
}

pieces.forEach(piece => {
  const button = document.createElement("button");
  button.textContent = piece;
  button.onclick = () => {
    chosen = piece;
    mode = "place";
    selected = null;
    draw();
  };
  document.getElementById("palette").appendChild(button);
});

reset();
