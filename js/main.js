import { Game } from './game.js';
import { getAIMove } from './ai.js';
import { loadScore, saveScore } from './storage.js';
import { History } from './history.js';
import {
    renderBoard,
    updateStatus,
    updateScoreboard,
    updateHistory
} from './ui.js';
import { PLAYER_O, DIFFICULTY } from './constants.js';

let game;
let history;
let score = loadScore();

let mode = 'pvp';
let difficulty = DIFFICULTY.EASY;

const setupScreen = document.getElementById('setup-screen');
const gameScreen = document.getElementById('game-screen');
const difficultyGroup = document.getElementById('difficulty-group');

/* Game mode */
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.mode;
        difficultyGroup.classList.toggle('hidden', mode !== 'ai');
    };
});

/* Difficulty */
document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        difficulty = btn.dataset.diff;
    };
});

/* Start */
document.getElementById('start-btn').onclick = () => {
    game = new Game();
    history = new History();

    setupScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');

    resetGame();
};

/* Restart */
document.getElementById('restart-btn').onclick = resetGame;

/* Quit */
document.getElementById('quit-btn').onclick = () => {
    setupScreen.classList.remove('hidden');
    gameScreen.classList.add('hidden');
};

function resetGame() {
    game.reset();
    history.clear();
    updateStatus('');
    render();
}

function render() {
    renderBoard(game.board, handleMove, game.winningCells);
    updateHistory(history.moves);
    updateScoreboard(score);
}

function handleMove(row, col) {
    if (!game.makeMove(row, col)) return;

    history.add(game.currentPlayer, row, col);

    if (game.checkWin(game.currentPlayer)) {
        score[game.currentPlayer]++;
        saveScore(score);
        updateStatus(`${game.currentPlayer} wins!`);
        game.gameOver = true;
        render();
        return;
    }

    if (game.isBoardFull()) {
        score.draw++;
        saveScore(score);
        updateStatus("It's a draw!");
        return;
    }

    game.switchPlayer();
    render();

    if (mode === 'ai' && game.currentPlayer === PLAYER_O) {
        const move = getAIMove(game.board, difficulty);
        if (move) handleMove(move.i, move.j);
    }
}

/* Panels */
document.querySelectorAll('.panel-header').forEach(btn => {
    btn.onclick = () => btn.parentElement.classList.toggle('open');
});
