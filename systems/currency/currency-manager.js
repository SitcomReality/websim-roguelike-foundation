import { GAME_CONFIG } from '../../core/constants/game-config.js';

export class CurrencyManager {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.currencies = {};
        
        for (const type of GAME_CONFIG.CURRENCY.TYPES) {
            this.currencies[type] = 0;
        }
    }

    add(type, amount) {
        if (!this.currencies.hasOwnProperty(type)) return false;
        
        this.currencies[type] += amount;
        this.eventBus.emit('currency:changed', { type, amount: this.currencies[type] });
        return true;
    }

    subtract(type, amount) {
        if (!this.canAfford(type, amount)) return false;
        
        this.currencies[type] -= amount;
        this.eventBus.emit('currency:changed', { type, amount: this.currencies[type] });
        return true;
    }

    canAfford(type, amount) {
        return this.currencies[type] >= amount;
    }

    get(type) {
        return this.currencies[type] || 0;
    }

    getAll() {
        return { ...this.currencies };
    }
}

