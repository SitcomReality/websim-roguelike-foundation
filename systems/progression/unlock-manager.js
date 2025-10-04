export class UnlockManager {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.unlocks = new Set();
        this.requirements = new Map();
    }

    registerUnlock(id, requirement) {
        this.requirements.set(id, requirement);
    }

    unlock(id) {
        if (!this.unlocks.has(id)) {
            this.unlocks.add(id);
            this.eventBus.emit('unlock:acquired', { id });
            return true;
        }
        return false;
    }

    isUnlocked(id) {
        return this.unlocks.has(id);
    }

    checkRequirement(id, context) {
        const requirement = this.requirements.get(id);
        if (!requirement) return false;
        
        return requirement(context);
    }

    getUnlocks() {
        return Array.from(this.unlocks);
    }
}

