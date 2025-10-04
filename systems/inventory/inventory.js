export class Inventory {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.items = [];
        this.maxSlots = Infinity;
    }

    addItem(item) {
        if (this.items.length >= this.maxSlots) {
            this.eventBus.emit('inventory:full');
            return false;
        }

        this.items.push(item);
        this.eventBus.emit('inventory:item:added', { item });
        return true;
    }

    removeItem(itemId) {
        const index = this.items.findIndex(item => item.id === itemId);
        if (index !== -1) {
            const item = this.items.splice(index, 1)[0];
            this.eventBus.emit('inventory:item:removed', { item });
            return item;
        }
        return null;
    }

    hasItem(itemId) {
        return this.items.some(item => item.id === itemId);
    }

    getItems() {
        return [...this.items];
    }

    clear() {
        this.items = [];
        this.eventBus.emit('inventory:cleared');
    }
}

