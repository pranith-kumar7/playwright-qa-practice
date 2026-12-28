import {Page,expect, Locator} from '@playwright/test'; 
export class InventoryPage{

    readonly page:Page;
    readonly addtocart:Locator;
    readonly cartbadge:Locator;

    constructor(page:Page){
        this.page=page;
        this.addtocart=page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'}).getByRole('button',{name:'Add to cart'});
        this.cartbadge=page.locator('.shopping_cart_link');
    }
    
    async additem(){
        await this.addtocart.click();
    }

    async checkbadge(){
        await expect(this.cartbadge).toHaveCount(1);
    }
}
