export class ShopDisplay {
    constructor(eventBus, shop) {
        this.eventBus = eventBus;
        this.shop = shop;
        this.container = document.getElementById('shop-display');
        
        this.setupListeners();
        this.render();
    }

    setupListeners() {
        this.eventBus.on('shop:stock:refreshed', () => this.render());
        this.eventBus.on('shop:purchase:success', () => this.render());
    }

    render() {
        const stock = this.shop.getStock();
        
        this.container.innerHTML = `
            <div class="panel">
                <h2>Shop</h2>
                <button onclick="window.game.shop.refresh()">Refresh (10 Gold)</button>
                <div style="margin-top: 15px;">
                    ${stock.map(shopItem => `
                        <div class="shop-item" onclick="window.game.shop.purchaseItem('${shopItem.id}')">
                            <div style="font-weight: bold; margin-bottom: 4px;" class="rarity-${shopItem.item.rarity}">${shopItem.item.name}</div>
                            <div style="font-size: 11px; color: #888;">${shopItem.item.description}</div>
                            <div style="font-size: 12px; color: #4a9eff; margin-top: 8px; font-weight: bold;">${shopItem.price} Gold</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

