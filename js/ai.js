import { PLAYER_X, PLAYER_O, EMPTY, DIFFICULTY } from './constants.js';

/* ---------- PUBLIC API ---------- */
export function getAIMove(board, difficulty) {
    if (difficulty === DIFFICULTY.EASY) {
        return randomMove(board);
    }

    if (difficulty === DIFFICULTY.MEDIUM) {
        return minimaxMove(board, 2); // depth-limited
    }

    // HARD
    return minimaxMove(board, Infinity);
}

/* ---------- EASY ---------- */
function randomMove(board) {
    const moves = [];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === EMPTY) {
                moves.push({ i, j });
            }
        }
    }

    return moves[Math.floor(Math.random() * moves.length)];
}

/* ---------- MEDIUM / HARD ---------- */
function minimaxMove(board, depthLimit) {
    let bestScore = -Infinity;
    let move = null;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === EMPTY) {
                board[i][j] = PLAYER_O;
                const score = minimax(board, 0, false, depthLimit);
                board[i][j] = EMPTY;

                if (score > bestScore) {
                    bestScore = score;
                    move = { i, j };
                }
            }
        }
    }
    return move;
}

function minimax(board, depth, isMax, depthLimit) {
    const result = evaluate(board);
    if (result !== null || depth === depthLimit) {
        return result ?? 0;
    }

    if (isMax) {
        let best = -Infinity;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i][j] === EMPTY) {
                    board[i][j] = PLAYER_O;
                    best = Math.max(best, minimax(board, depth + 1, false, depthLimit));
                    board[i][j] = EMPTY;
                }
            }
        }
        return best;
    } else {
        let best = Infinity;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i][j] === EMPTY) {
                    board[i][j] = PLAYER_X;
                    best = Math.min(best, minimax(board, depth + 1, true, depthLimit));
                    board[i][j] = EMPTY;
                }
            }
        }
        return best;
    }
}

function evaluate(board) {
    const wins = [
        [[0,0],[0,1],[0,2]],
        [[1,0],[1,1],[1,2]],
        [[2,0],[2,1],[2,2]],
        [[0,0],[1,0],[2,0]],
        [[0,1],[1,1],[2,1]],
        [[0,2],[1,2],[2,2]],
        [[0,0],[1,1],[2,2]],
        [[0,2],[1,1],[2,0]]
    ];

    for (const line of wins) {
        if (line.every(([r,c]) => board[r][c] === PLAYER_O)) return 10;
        if (line.every(([r,c]) => board[r][c] === PLAYER_X)) return -10;
    }

    if (board.flat().every(c => c !== EMPTY)) return 0;
    return null;
}
