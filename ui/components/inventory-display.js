export class InventoryDisplay {
    constructor(eventBus, inventory) {
        this.eventBus = eventBus;
        this.inventory = inventory;
        this.container = document.getElementById('inventory-display');
        
        this.setupListeners();
        this.render();
    }

    setupListeners() {
        this.eventBus.on('inventory:item:added', () => this.render());
        this.eventBus.on('inventory:item:removed', () => this.render());
        this.eventBus.on('inventory:cleared', () => this.render());
    }

    render() {
        const items = this.inventory.getItems();
        
        this.container.innerHTML = `
            <div class="panel">
                <h2>Inventory (${items.length})</h2>
                ${items.length === 0 ? '<p style="color: #555; text-align: center; padding: 20px;">Empty</p>' : ''}
                ${items.map(item => `
                    <div class="item">
                        <div style="font-weight: bold; margin-bottom: 4px;" class="rarity-${item.rarity}">${item.name}</div>
                        <div style="font-size: 11px; color: #888;">${item.description}</div>
                        <div style="font-size: 11px; color: #666; margin-top: 4px;">Value: ${item.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

