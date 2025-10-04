export class Stats {
    constructor() {
        this.base = {};
        this.modifiers = {};
    }

    set(stat, value) {
        this.base[stat] = value;
    }

    modify(stat, value) {
        if (!this.modifiers[stat]) {
            this.modifiers[stat] = 0;
        }
        this.modifiers[stat] += value;
    }

    get(stat) {
        const base = this.base[stat] || 0;
        const modifier = this.modifiers[stat] || 0;
        return base + modifier;
    }

    getAll() {
        const stats = {};
        const allStats = new Set([...Object.keys(this.base), ...Object.keys(this.modifiers)]);
        
        for (const stat of allStats) {
            stats[stat] = this.get(stat);
        }
        
        return stats;
    }
}

