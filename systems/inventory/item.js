import { Random } from '../../core/utils/random.js';

export class Item {
    constructor(config) {
        this.id = config.id || `item_${Date.now()}_${Random.int(1000, 9999)}`;
        this.name = config.name;
        this.description = config.description || '';
        this.rarity = config.rarity || 'common';
        this.value = config.value || 0;
        this.effects = config.effects || {};
        this.tags = config.tags || [];
        this.stackable = config.stackable || false;
        this.stackSize = config.stackSize || 1;
    }

    use(target) {
        return this.effects;
    }

    clone() {
        return new Item({
            name: this.name,
            description: this.description,
            rarity: this.rarity,
            value: this.value,
            effects: { ...this.effects },
            tags: [...this.tags],
            stackable: this.stackable,
            stackSize: this.stackSize
        });
    }
}

