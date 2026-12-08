const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const draws = document.getElementById("draws");

const restartButton = document.getElementById("restart");
const resetButton = document.getElementById("reset");

let currentPlayer = "X";
let gameActive = true;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (!gameActive || cell.textContent !== "") return;

        cell.textContent = currentPlayer;
        cell.disabled = true;

        checkWinner();
    });
});

function checkWinner() {
    let winner = null;

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            cells[a].textContent &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            winner = currentPlayer;

            combination.forEach(index => {
                cells[index].style.background = "#15803d";
            });

            break;
        }
    }

    if (winner) {
        statusText.textContent = `Player ${winner} Wins!`;

        scores[winner]++;
        updateScore();

        gameActive = false;
        return;
    }

    const isDraw = [...cells].every(cell => cell.textContent !== "");

    if (isDraw) {
        statusText.textContent = "It's a Draw!";

        scores.draw++;
        updateScore();

        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScore() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    draws.textContent = scores.draw;
}

function restartGame() {
    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.style.background = "";
    });

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X's Turn";
}

restartButton.addEventListener("click", restartGame);

resetButton.addEventListener("click", () => {
    scores = { X: 0, O: 0, draw: 0 };

    updateScore();
    restartGame();
});