export class DebugPanel {
    constructor(eventBus, systems) {
        this.eventBus = eventBus;
        this.systems = systems;
        this.container = document.getElementById('debug-panel');
        
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="panel">
                <h2>Debug Panel</h2>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button onclick="window.game.experience.addXP(50)">+50 XP</button>
                    <button onclick="window.game.currency.add('gold', 100)">+100 Gold</button>
                    <button onclick="window.game.player.takeDamage(10)">-10 Health</button>
                    <button onclick="window.game.player.heal(20)">+20 Health</button>
                    <button onclick="window.game.shop.generateStock()">Refresh Shop</button>
                    <button onclick="window.game.inventory.clear()">Clear Inventory</button>
                </div>
            </div>
        `;
    }
}

