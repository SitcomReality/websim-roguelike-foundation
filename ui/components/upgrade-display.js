export class UpgradeDisplay {
    constructor(eventBus, upgradeManager) {
        this.eventBus = eventBus;
        this.upgradeManager = upgradeManager;
        this.container = document.getElementById('upgrade-display');
        
        this.setupListeners();
        this.render();
    }

    setupListeners() {
        this.eventBus.on('upgrades:options:generated', () => this.render());
        this.eventBus.on('upgrades:selected', () => this.render());
        this.eventBus.on('player:level:up', () => {
            this.upgradeManager.generateOptions(3);
        });
    }

    render() {
        const options = this.upgradeManager.getOptions();
        
        this.container.innerHTML = `
            <div class="panel">
                <h2>Upgrades</h2>
                <button onclick="window.game.upgrades.generateOptions(3)">Generate Options</button>
                <div style="margin-top: 15px;">
                    ${options.length === 0 ? '<p style="color: #555; text-align: center; padding: 20px;">No options available</p>' : ''}
                    ${options.map(upgrade => `
                        <div class="upgrade-option" onclick="window.game.upgrades.selectUpgrade('${upgrade.id}')">
                            <div style="font-weight: bold; margin-bottom: 4px;" class="rarity-${upgrade.rarity}">${upgrade.name}</div>
                            <div style="font-size: 11px; color: #888;">${upgrade.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

