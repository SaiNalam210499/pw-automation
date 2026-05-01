import { Page, Locator, expect } from '@playwright/test';
import userData from '../../test-data/automation-execution/userData.json';

const data = userData.details;

export class LoginPage {
    readonly page: Page;

    // Step 1 - Login 
    readonly signButton: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Step 1
        this.signButton = page.locator("//a[@href='/login']");
        this.emailInput = page.locator("//input[@data-qa='login-email']");
        this.passwordInput = page.locator("//input[@data-qa='login-password']");
        this.loginButton = page.locator("//button[@data-qa='login-button']");

    }

    // ✅ Navigate to login/signup page
    async navigate() {
        await this.page.goto('https://automationexercise.com');
        await this.signButton.click();
    }

    // ✅ Step 1: Enter name and email, click Signup
    async enterLoginDetails(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}