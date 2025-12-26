export class History {
    constructor() {
        this.moves = [];
    }

    add(player, row, col) {
        this.moves.push({ player, row, col });
    }

    clear() {
        this.moves = [];
    }
}
