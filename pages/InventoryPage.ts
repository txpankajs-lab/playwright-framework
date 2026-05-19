import { Page, expect } from "@playwright/test";
export class InventoryPage {
    readonly page: Page;

    // Locators
    readonly addToCartBackPack = '[data-test="add-to-cart-sauce-labs-backpack"]';
    readonly shoppingCartBadge = '.shopping_cart_badge';
    constructor(page: Page) {
        this.page = page;
    }

    async addBackPackToCart() {
        await this.page.click(this.addToCartBackPack);
    }
    async verifyCartCount(count: string) {
        await expect(this.page.locator(this.shoppingCartBadge)).toHaveText(count);
    }}