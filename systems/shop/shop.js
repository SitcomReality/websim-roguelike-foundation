import { ShopItem } from './shop-item.js';
import { Item } from '../inventory/item.js';
import { Random } from '../../core/utils/random.js';
import { GAME_CONFIG } from '../../core/constants/game-config.js';
import { BALANCE_CONFIG } from '../../core/constants/balance-config.js';

export class Shop {
    constructor(eventBus, currencyManager, inventory) {
        this.eventBus = eventBus;
        this.currency = currencyManager;
        this.inventory = inventory;
        this.stock = [];
    }

    generateStock() {
        this.stock = [];
        
        for (let i = 0; i < GAME_CONFIG.SHOP.STOCK_SIZE; i++) {
            const rarity = Random.weightedChoice(BALANCE_CONFIG.RARITY.WEIGHTS);
            const item = this.generateItem(rarity);
            const price = this.calculatePrice(item);
            
            this.stock.push(new ShopItem(item, price));
        }

        this.eventBus.emit('shop:stock:refreshed', { stock: this.stock });
    }

    generateItem(rarity) {
        const rarityMultiplier = { common: 1, uncommon: 2, rare: 4, epic: 8, legendary: 16 };
        
        return new Item({
            name: `${rarity} Item`,
            description: `A ${rarity} quality item`,
            rarity: rarity,
            value: Random.int(10, 50) * rarityMultiplier[rarity],
            effects: { power: Random.int(1, 10) * rarityMultiplier[rarity] }
        });
    }

    calculatePrice(item) {
        return item.value;
    }

    purchaseItem(shopItemId) {
        const shopItem = this.stock.find(item => item.id === shopItemId);
        
        if (!shopItem) return false;
        if (!this.currency.canAfford('gold', shopItem.price)) {
            this.eventBus.emit('shop:purchase:failed', { reason: 'insufficient_funds' });
            return false;
        }

        this.currency.subtract('gold', shopItem.price);
        this.inventory.addItem(shopItem.item);
        this.stock = this.stock.filter(item => item.id !== shopItemId);
        
        this.eventBus.emit('shop:purchase:success', { item: shopItem.item });
        return true;
    }

    getStock() {
        return [...this.stock];
    }

    refresh() {
        const cost = GAME_CONFIG.SHOP.REFRESH_COST;
        
        if (!this.currency.canAfford('gold', cost)) {
            this.eventBus.emit('shop:refresh:failed', { reason: 'insufficient_funds' });
            return false;
        }

        this.currency.subtract('gold', cost);
        this.generateStock();
        return true;
    }
}

