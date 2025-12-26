export function renderBoard(board, onClick, winningCells = []) {
    const container = document.getElementById('board-container');
    container.innerHTML = '';

    board.forEach((row, i) => {
        row.forEach((cell, j) => {
            const div = document.createElement('div');
            div.className = 'cell';
            div.textContent = cell;

            if (winningCells.some(([r, c]) => r === i && c === j)) {
                div.classList.add('win');
            }

            div.addEventListener('click', () => onClick(i, j));
            container.appendChild(div);
        });
    });
}

export function updateStatus(text) {
    document.getElementById('status').textContent = text;
}

export function updateScoreboard(score) {
    document.getElementById('score-x').textContent = `X: ${score.X}`;
    document.getElementById('score-o').textContent = `O: ${score.O}`;
    document.getElementById('score-draw').textContent = `Draws: ${score.draw}`;
}

export function updateHistory(moves) {
    const list = document.getElementById('move-history');
    list.innerHTML = '';

    moves.forEach((m, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${m.player} → (${m.row}, ${m.col})`;
        list.appendChild(li);
    });
}
