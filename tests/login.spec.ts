import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/cartPage';


test('Login Tests', async({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    // Navigate to the login page
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify successful login by checking for the presence of the inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    await inventoryPage.addBackPackToCart();
    await inventoryPage.verifyCartCount('1');
    const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(page.locator('.cart_contents_container')).toBeVisible();
   // await page.waitForTimeout(5000);
    await page.pause();
});