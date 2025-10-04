export class PlayerDisplay {
    constructor(eventBus, player, currency, experience) {
        this.eventBus = eventBus;
        this.player = player;
        this.currency = currency;
        this.experience = experience;
        this.container = document.getElementById('player-display');
        
        this.setupListeners();
        this.render();
    }

    setupListeners() {
        this.eventBus.on('player:level:up', () => this.render());
        this.eventBus.on('player:health:changed', () => this.render());
        this.eventBus.on('player:stats:updated', () => this.render());
        this.eventBus.on('currency:changed', () => this.render());
        this.eventBus.on('experience:gained', () => this.render());
    }

    render() {
        const state = this.player.getState();
        const currencies = this.currency.getAll();
        const xpProgress = this.experience.getProgress();
        
        this.container.innerHTML = `
            <div class="panel">
                <h2>Player</h2>
                <div class="stat-row">
                    <span class="stat-label">Level</span>
                    <span class="stat-value">${state.level}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Health</span>
                    <span class="stat-value">${state.health} / ${state.maxHealth}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(state.health / state.maxHealth) * 100}%"></div>
                </div>
                <div class="stat-row">
                    <span class="stat-label">XP</span>
                    <span class="stat-value">${xpProgress.current} / ${xpProgress.needed}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${xpProgress.percentage}%"></div>
                </div>
                <h2 style="margin-top: 20px">Currency</h2>
                ${Object.entries(currencies).map(([type, amount]) => `
                    <div class="stat-row">
                        <span class="stat-label">${type}</span>
                        <span class="stat-value">${amount}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

