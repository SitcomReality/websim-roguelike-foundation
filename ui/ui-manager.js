import { PlayerDisplay } from './components/player-display.js';
import { InventoryDisplay } from './components/inventory-display.js';
import { ShopDisplay } from './components/shop-display.js';
import { UpgradeDisplay } from './components/upgrade-display.js';
import { DebugPanel } from './components/debug-panel.js';

export class UIManager {
    constructor(eventBus, systems) {
        this.eventBus = eventBus;
        this.systems = systems;
        
        this.initializeComponents();
    }

    initializeComponents() {
        this.playerDisplay = new PlayerDisplay(this.eventBus, this.systems.player, this.systems.currency, this.systems.experience);
        this.inventoryDisplay = new InventoryDisplay(this.eventBus, this.systems.inventory);
        this.shopDisplay = new ShopDisplay(this.eventBus, this.systems.shop);
        this.upgradeDisplay = new UpgradeDisplay(this.eventBus, this.systems.upgrades);
        this.debugPanel = new DebugPanel(this.eventBus, this.systems);
    }
}

