import { Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    // Locators
    readonly username = '#user-name';
    readonly password = '#password';
    readonly loginButton = '#login-button';

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(user: string, pass: string) {
        await this.page.fill(this.username, user);
        await this.page.fill(this.password, pass);
        await this.page.click(this.loginButton);
    }
}