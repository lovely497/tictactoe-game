let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let cells, statusDisplay, scoreX, scoreO, scoreDraw;

function init() {
    cells = document.querySelectorAll('.cell');
    statusDisplay = document.getElementById('status');
    scoreX = document.getElementById('scoreX');
    scoreO = document.getElementById('scoreO');
    scoreDraw = document.getElementById('scoreDraw');
    
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    updateStatus();
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    
    if (board[index] || !gameActive) return;
    
    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());
    e.target.disabled = true;
    
    if (checkWinner()) {
        gameActive = false;
        highlightWinner();
        scores[currentPlayer]++;
        updateScores();
        statusDisplay.textContent = `Player ${currentPlayer} Wins! 🎉`;
        return;
    }
    
    if (board.every(cell => cell)) {
        gameActive = false;
        scores.draw++;
        updateScores();
        statusDisplay.textContent = "It's a Draw! 🤝";
        return;
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

function checkWinner() {
    return winPatterns.some(([a, b, c]) => 
        board[a] && board[a] === board[b] && board[a] === board[c]
    );
}

function highlightWinner() {
    winPatterns.forEach(([a, b, c]) => {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            [cells[a], cells[b], cells[c]].forEach(cell => cell.classList.add('winner'));
        }
    });
}

function updateStatus() {
    if (gameActive) statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScores() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.disabled = false;
        cell.classList.remove('x', 'o', 'winner');
    });
    
    updateStatus();
}

document.addEventListener('DOMContentLoaded', init);