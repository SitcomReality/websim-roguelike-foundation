import { EventBus } from './core/events/event-bus.js';
import { Player } from './systems/player/player.js';
import { ExperienceManager } from './systems/experience/experience-manager.js';
import { Inventory } from './systems/inventory/inventory.js';
import { UpgradeManager } from './systems/upgrades/upgrade-manager.js';
import { Shop } from './systems/shop/shop.js';
import { CurrencyManager } from './systems/currency/currency-manager.js';
import { UnlockManager } from './systems/progression/unlock-manager.js';
import { UIManager } from './ui/ui-manager.js';

class Game {
    constructor() {
        this.eventBus = new EventBus();
        this.initializeSystems();
        this.initializeUI();
        this.setupTestScenario();
    }

    initializeSystems() {
        this.player = new Player(this.eventBus);
        this.currency = new CurrencyManager(this.eventBus);
        this.experience = new ExperienceManager(this.eventBus, this.player);
        this.inventory = new Inventory(this.eventBus);
        this.upgrades = new UpgradeManager(this.eventBus, this.player);
        this.shop = new Shop(this.eventBus, this.currency, this.inventory);
        this.unlocks = new UnlockManager(this.eventBus);
    }

    initializeUI() {
        this.ui = new UIManager(this.eventBus, {
            player: this.player,
            currency: this.currency,
            experience: this.experience,
            inventory: this.inventory,
            upgrades: this.upgrades,
            shop: this.shop,
            unlocks: this.unlocks
        });
    }

    setupTestScenario() {
        this.currency.add('gold', 100);
        this.shop.generateStock();
        this.upgrades.generateOptions(3);
    }
}

window.game = new Game();

