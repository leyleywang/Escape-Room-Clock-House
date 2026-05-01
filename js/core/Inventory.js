export class Inventory {
    constructor() {
        this.items = [];
        this.selectedItem = null;
        this.maxSlots = 8;
    }

    addItem(item) {
        if (this.items.length >= this.maxSlots) {
            return false;
        }
        if (this.hasItem(item.id)) {
            return false;
        }
        this.items.push(item);
        return true;
    }

    removeItem(itemId) {
        const index = this.items.findIndex(item => item.id === itemId);
        if (index !== -1) {
            if (this.selectedItem && this.selectedItem.id === itemId) {
                this.selectedItem = null;
            }
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }

    hasItem(itemId) {
        return this.items.some(item => item.id === itemId);
    }

    getItem(itemId) {
        return this.items.find(item => item.id === itemId);
    }

    selectItem(itemId) {
        if (this.selectedItem && this.selectedItem.id === itemId) {
            this.selectedItem = null;
            return null;
        }
        const item = this.getItem(itemId);
        if (item) {
            this.selectedItem = item;
            return item;
        }
        return null;
    }

    getSelectedItem() {
        return this.selectedItem;
    }

    clearSelection() {
        this.selectedItem = null;
    }

    clear() {
        this.items = [];
        this.selectedItem = null;
    }

    getAllItems() {
        return [...this.items];
    }
}
