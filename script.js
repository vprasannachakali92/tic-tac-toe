let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

const cells = document.getElementsByClassName("cell");
const statusText = document.getElementById("status");

const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function makeMove(index) {
    if (board[index] === "" && !gameOver) {
        board[index] = currentPlayer;
        cells[index].innerText = currentPlayer;
        checkWinner();
        currentPlayer = currentPlayer === "X" ? "O" : "X";
    }
}

function checkWinner() {
    for (let c of winConditions) {
        let [a,b,d] = c;
        if (board[a] && board[a] === board[b] && board[a] === board[d]) {
            statusText.innerText = board[a] + " Wins!";
            gameOver = true;
            return;
        }
    }

    if (!board.includes("")) {
        statusText.innerText = "Draw!";
        gameOver = true;
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    for (let cell of cells) cell.innerText = "";
    currentPlayer = "X";
    gameOver = false;
    statusText.innerText = "";
}
