export class Scene {
    constructor(config) {
        this.id = config.id;
        this.name = config.name;
        this.description = config.description;
        this.objects = [];
        this.collectibles = [];
        this.puzzles = [];
        this.hints = [];
        this.nextScene = config.nextScene || null;
        this.isCompleted = false;
    }

    addObject(obj) {
        this.objects.push(obj);
    }

    addCollectible(collectible) {
        this.collectibles.push(collectible);
    }

    addPuzzle(puzzle) {
        this.puzzles.push(puzzle);
    }

    addHint(hint) {
        this.hints.push(hint);
    }

    getObjectAt(x, y) {
        for (let i = this.objects.length - 1; i >= 0; i--) {
            const obj = this.objects[i];
            if (this.isPointInObject(x, y, obj)) {
                return obj;
            }
        }
        return null;
    }

    getCollectibleAt(x, y) {
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const collectible = this.collectibles[i];
            if (!collectible.collected && this.isPointInObject(x, y, collectible)) {
                return collectible;
            }
        }
        return null;
    }

    isPointInObject(x, y, obj) {
        return x >= obj.x && x <= obj.x + obj.width &&
               y >= obj.y && y <= obj.y + obj.height;
    }

    getAllPuzzles() {
        return [...this.puzzles];
    }

    getPuzzle(puzzleId) {
        return this.puzzles.find(p => p.id === puzzleId);
    }

    getAllHints() {
        return [...this.hints];
    }

    getNextHint(currentProgress) {
        const progressOrder = ['start', 'first_item', 'first_puzzle', 'second_item', 'second_puzzle', 'door'];
        const currentIndex = progressOrder.indexOf(currentProgress);
        
        for (const hint of this.hints) {
            const hintIndex = progressOrder.indexOf(hint.trigger);
            if (hintIndex > currentIndex || (hintIndex === currentIndex && !hint.used)) {
                return hint;
            }
        }
        return this.hints[this.hints.length - 1];
    }

    checkCompletion() {
        const allPuzzlesSolved = this.puzzles.every(p => p.solved);
        const allItemsCollected = this.collectibles.every(c => c.collected);
        this.isCompleted = allPuzzlesSolved;
        return this.isCompleted;
    }

    reset() {
        this.isCompleted = false;
        this.collectibles.forEach(c => c.collected = false);
        this.puzzles.forEach(p => {
            p.solved = false;
            if (p.reset) p.reset();
        });
        this.hints.forEach(h => h.used = false);
    }

    render(renderer) {
    }
}
