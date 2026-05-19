import {Page,expect } from '@playwright/test';
export class CartPage {
   private cartIcon: any;
    constructor(private page: Page) {
         this.cartIcon = this.page.locator('[data-test="shopping-cart-link"]');             
    }
  
    async navigateToCart() {
        await this.cartIcon.click();
    }}
