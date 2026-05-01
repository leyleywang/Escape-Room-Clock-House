export class Puzzle {
    constructor(config) {
        this.id = config.id;
        this.name = config.name;
        this.type = config.type;
        this.solved = false;
        this.hint = config.hint || null;
        this.onSolve = config.onSolve || null;
        this.requiresItem = config.requiresItem || null;
        this.description = config.description || '';
    }

    canSolve(selectedItem) {
        if (this.solved) return false;
        if (this.requiresItem) {
            return selectedItem && selectedItem.id === this.requiresItem;
        }
        return true;
    }

    solve() {
        this.solved = true;
        if (this.onSolve) {
            this.onSolve();
        }
    }

    getHint() {
        return this.hint || `仔细想想这个${this.name}的解谜方法。`;
    }

    reset() {
        this.solved = false;
    }

    render(container) {
    }
}
