import { Upgrade } from './upgrade.js';
import { Random } from '../../core/utils/random.js';
import { BALANCE_CONFIG } from '../../core/constants/balance-config.js';

export class UpgradeManager {
    constructor(eventBus, player) {
        this.eventBus = eventBus;
        this.player = player;
        this.currentOptions = [];
        this.upgradePool = this.createUpgradePool();
    }

    createUpgradePool() {
        return [
            { name: 'Health Boost', description: '+20 Max Health', apply: (player) => player.maxHealth += 20, rarity: 'common' },
            { name: 'Strength', description: '+5 Damage', apply: (player) => player.applyStatModifier('damage', 5), rarity: 'common' },
            { name: 'Vitality', description: '+10% Max Health', apply: (player) => player.maxHealth *= 1.1, rarity: 'uncommon' },
            { name: 'Critical Strike', description: '+15% Crit Chance', apply: (player) => player.applyStatModifier('critChance', 15), rarity: 'rare' },
            { name: 'Legendary Power', description: '+50% All Stats', apply: (player) => player.applyStatModifier('allStats', 50), rarity: 'legendary' }
        ];
    }

    generateOptions(count) {
        this.currentOptions = [];
        
        for (let i = 0; i < count; i++) {
            const rarity = Random.weightedChoice(BALANCE_CONFIG.RARITY.WEIGHTS);
            const pool = this.upgradePool.filter(u => u.rarity === rarity);
            
            if (pool.length > 0) {
                const config = Random.choice(pool);
                this.currentOptions.push(new Upgrade(config));
            }
        }

        this.eventBus.emit('upgrades:options:generated', { options: this.currentOptions });
    }

    selectUpgrade(upgradeId) {
        const upgrade = this.currentOptions.find(u => u.id === upgradeId);
        
        if (upgrade) {
            upgrade.apply(this.player);
            this.eventBus.emit('upgrades:selected', { upgrade });
            this.currentOptions = [];
        }
    }

    getOptions() {
        return [...this.currentOptions];
    }
}

