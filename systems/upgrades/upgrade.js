import { Random } from '../../core/utils/random.js';

export class Upgrade {
    constructor(config) {
        this.id = `upgrade_${Date.now()}_${Random.int(1000, 9999)}`;
        this.name = config.name;
        this.description = config.description;
        this.rarity = config.rarity || 'common';
        this.applyEffect = config.apply;
    }

    apply(player) {
        if (this.applyEffect) {
            this.applyEffect(player);
        }
    }
}

