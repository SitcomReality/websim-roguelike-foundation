import { BALANCE_CONFIG } from '../../core/constants/balance-config.js';

export class LevelCalculator {
    getXPForLevel(level) {
        const { BASE_XP_TO_LEVEL, XP_SCALING } = BALANCE_CONFIG.EXPERIENCE;
        return Math.floor(BASE_XP_TO_LEVEL * Math.pow(level - 1, XP_SCALING));
    }

    getTotalXPForLevel(level) {
        let total = 0;
        for (let i = 2; i <= level; i++) {
            total += this.getXPForLevel(i);
        }
        return total;
    }
}

