const STORAGE_KEY = 'tic_tac_toe_score';

export function loadScore() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
        ? JSON.parse(saved)
        : { X: 0, O: 0, draw: 0 };
}

export function saveScore(score) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(score));
}
