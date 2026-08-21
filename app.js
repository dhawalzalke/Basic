const cells = [...document.querySelectorAll('.cell')];
const status = document.querySelector('#status');
const restartButton = document.querySelector('#restart');
const scoreX = document.querySelector('#score-x .score-value');
const scoreO = document.querySelector('#score-o .score-value');
const scorePanels = { X: document.querySelector('#score-x'), O: document.querySelector('#score-o') };
const winningLines = [
	[0, 1, 2], [3, 4, 5], [6, 7, 8],
	[0, 3, 6], [1, 4, 7], [2, 5, 8],
	[0, 4, 8], [2, 4, 6]
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let roundOver = false;
let scores = { X: 0, O: 0 };

function updateStatus(message) {
	status.innerHTML = message;
}

function setActivePlayer() {
	Object.entries(scorePanels).forEach(([player, panel]) => {
		panel.classList.toggle('active', player === currentPlayer && !roundOver);
	});
}

function checkWinner() {
	return winningLines.find(([first, second, third]) =>
		board[first] && board[first] === board[second] && board[first] === board[third]
	);
}

function finishRound(line) {
	roundOver = true;
	const winner = board[line[0]];
	line.forEach(index => cells[index].classList.add('winner'));
	scores[winner] += 1;
	scoreX.textContent = scores.X;
	scoreO.textContent = scores.O;
	updateStatus(`Player <strong>${winner}</strong> wins the round`);
	setActivePlayer();
}

function playTurn(event) {
	const cell = event.currentTarget;
	const index = Number(cell.dataset.index);
	if (roundOver || board[index]) return;

	board[index] = currentPlayer;
	cell.textContent = currentPlayer;
	cell.classList.add(currentPlayer.toLowerCase());
	cell.disabled = true;

	const winningLine = checkWinner();
	if (winningLine) {
		finishRound(winningLine);
		return;
	}

	if (board.every(Boolean)) {
		roundOver = true;
		updateStatus('A draw. The grid holds its breath.');
		setActivePlayer();
		return;
	}

	currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
	updateStatus(`Player <strong>${currentPlayer}</strong>'s turn`);
	setActivePlayer();
}

function restartRound() {
	board = Array(9).fill('');
	currentPlayer = 'X';
	roundOver = false;
	cells.forEach(cell => {
		cell.textContent = '';
		cell.disabled = false;
		cell.classList.remove('x', 'o', 'winner');
	});
	updateStatus("Player <strong>X</strong>'s turn");
	setActivePlayer();
}

cells.forEach(cell => cell.addEventListener('click', playTurn));
restartButton.addEventListener('click', restartRound);
