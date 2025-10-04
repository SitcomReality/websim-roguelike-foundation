import { Random } from '../../core/utils/random.js';

export class ShopItem {
    constructor(item, price) {
        this.id = `shop_${Date.now()}_${Random.int(1000, 9999)}`;
        this.item = item;
        this.price = price;
    }
}

