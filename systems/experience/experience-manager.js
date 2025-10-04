import { LevelCalculator } from './level-calculator.js';

export class ExperienceManager {
    constructor(eventBus, player) {
        this.eventBus = eventBus;
        this.player = player;
        this.currentXP = 0;
        this.calculator = new LevelCalculator();
    }

    addXP(amount) {
        this.currentXP += amount;
        this.eventBus.emit('experience:gained', { amount, total: this.currentXP });
        this.checkLevelUp();
    }

    checkLevelUp() {
        const xpNeeded = this.calculator.getXPForLevel(this.player.level + 1);
        
        if (this.currentXP >= xpNeeded) {
            this.currentXP -= xpNeeded;
            this.player.levelUp();
            this.checkLevelUp();
        }
    }

    getProgress() {
        const xpNeeded = this.calculator.getXPForLevel(this.player.level + 1);
        return {
            current: this.currentXP,
            needed: xpNeeded,
            percentage: (this.currentXP / xpNeeded) * 100
        };
    }
}

