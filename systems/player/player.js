import { GAME_CONFIG } from '../../core/constants/game-config.js';
import { Stats } from './stats.js';

export class Player {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.stats = new Stats();
        this.level = GAME_CONFIG.PLAYER.STARTING_LEVEL;
        this.health = GAME_CONFIG.PLAYER.STARTING_HEALTH;
        this.maxHealth = GAME_CONFIG.PLAYER.STARTING_HEALTH;
    }

    applyStatModifier(stat, value) {
        this.stats.modify(stat, value);
        this.eventBus.emit('player:stats:updated', { stat, value });
    }

    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
        this.eventBus.emit('player:health:changed', { health: this.health, maxHealth: this.maxHealth });
        
        if (this.health === 0) {
            this.eventBus.emit('player:died');
        }
    }

    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
        this.eventBus.emit('player:health:changed', { health: this.health, maxHealth: this.maxHealth });
    }

    levelUp() {
        this.level++;
        this.eventBus.emit('player:level:up', { level: this.level });
    }

    getState() {
        return {
            level: this.level,
            health: this.health,
            maxHealth: this.maxHealth,
            stats: this.stats.getAll()
        };
    }
}

