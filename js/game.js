import { PLAYER_X, PLAYER_O, EMPTY } from './constants.js';

export class Game {
    constructor() {
        this.reset();
    }

    reset() {
        this.board = Array.from({ length: 3 }, () =>
            Array(3).fill(EMPTY)
        );
        this.currentPlayer = PLAYER_X;
        this.gameOver = false;
        this.winningCells = [];
    }

    makeMove(row, col) {
        if (this.gameOver) return false;
        if (this.board[row][col] !== EMPTY) return false;

        this.board[row][col] = this.currentPlayer;
        return true;
    }

    switchPlayer() {
        this.currentPlayer =
            this.currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
    }

    isBoardFull() {
        return this.board.flat().every(cell => cell !== EMPTY);
    }

    checkWin(player) {
        const b = this.board;
        this.winningCells = [];

        const lines = [
            // rows
            [[0,0],[0,1],[0,2]],
            [[1,0],[1,1],[1,2]],
            [[2,0],[2,1],[2,2]],
            // columns
            [[0,0],[1,0],[2,0]],
            [[0,1],[1,1],[2,1]],
            [[0,2],[1,2],[2,2]],
            // diagonals
            [[0,0],[1,1],[2,2]],
            [[0,2],[1,1],[2,0]]
        ];

        for (const line of lines) {
            if (line.every(([r,c]) => b[r][c] === player)) {
                this.winningCells = line;
                return true;
            }
        }
        return false;
    }
}
