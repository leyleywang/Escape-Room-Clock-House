import { Constants } from '../utils/Constants.js';

export class Item {
    constructor(config) {
        this.id = config.id;
        this.name = config.name;
        this.type = config.type;
        this.icon = config.icon;
        this.description = config.description;
        this.useable = config.useable !== undefined ? config.useable : true;
        this.requiresItem = config.requiresItem || null;
        this.onUse = config.onUse || null;
        this.hint = config.hint || null;
    }

    canUse(selectedItem, gameState) {
        if (!this.useable) return false;
        if (this.requiresItem) {
            return selectedItem && selectedItem.id === this.requiresItem;
        }
        return true;
    }

    use(game) {
        if (this.onUse) {
            this.onUse(game);
        }
    }

    getHint() {
        return this.hint || `仔细观察这个${this.name}，也许能发现什么线索。`;
    }
}
