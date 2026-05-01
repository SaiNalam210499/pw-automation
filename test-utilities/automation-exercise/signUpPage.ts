import { Page, Locator, expect } from '@playwright/test';
import userData from '../../test-data/automation-execution/userData.json';

const data = userData.details;

export class SignUpPage {
    readonly page: Page;

    // Step 1 - Signup form
    readonly signButton: Locator;
    readonly usernameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;

    // Step 2 - Account details form
    readonly passwordInput: Locator;
    readonly daySelect: Locator;
    readonly monthSelect: Locator;
    readonly yearSelect: Locator;
    readonly newsletterCheckbox: Locator;
    readonly offersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly address1Input: Locator;
    readonly address2Input: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileInput: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Step 1
        this.signButton = page.locator("//a[@href='/login']");
        this.usernameInput = page.locator("//input[@data-qa='signup-name']");
        this.emailInput = page.locator("//input[@data-qa='signup-email']");
        this.signupButton = page.locator("//button[@data-qa='signup-button']");

        // Step 2
        this.passwordInput = page.locator("#password");
        this.daySelect = page.locator("//select[@data-qa='days']");
        this.monthSelect = page.locator("//select[@data-qa='months']");
        this.yearSelect = page.locator("//select[@data-qa='years']");
        this.newsletterCheckbox = page.locator("//input[@id='newsletter']");
        this.offersCheckbox = page.locator("//input[@id='optin']");
        this.firstNameInput = page.locator("//input[@data-qa='first_name']");
        this.lastNameInput = page.locator("//input[@data-qa='last_name']");
        this.companyInput = page.locator("//input[@data-qa='company']");
        this.address1Input = page.locator("//input[@data-qa='address']");
        this.address2Input = page.locator("//input[@data-qa='address2']");
        this.countrySelect = page.locator("//select[@data-qa='country']");
        this.stateInput = page.locator("//input[@data-qa='state']");
        this.cityInput = page.locator("//input[@data-qa='city']");
        this.zipcodeInput = page.locator("//input[@data-qa='zipcode']");
        this.mobileInput = page.locator("//input[@data-qa='mobile_number']");
        this.createAccountButton = page.locator("//button[@data-qa='create-account']");
    }

    // ✅ Navigate to login/signup page
    async navigate() {
        await this.page.goto('https://automationexercise.com');
        await this.signButton.click();
    }

    // ✅ Step 1: Enter name and email, click Signup
    async enterSignupDetails(username: string, email: string) {
        await this.usernameInput.fill(username);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    // ✅ Step 2: Select gender title
    async selectGender(genderNum: 1 | 2) {
        await this.page.locator(`#id_gender${genderNum}`).click();
    }

    // ✅ Step 2: Fill password
    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    // ✅ Step 2: Select date of birth
    async selectDateOfBirth(day: string, month: string, year: string) {
        await this.daySelect.selectOption(day);
        await this.monthSelect.selectOption(month);
        await this.yearSelect.selectOption(year);
    }

    // ✅ Step 2: Check newsletter and offers
    async checkNewsletterAndOffers() {
        await this.newsletterCheckbox.check();
        await this.offersCheckbox.check();
    }

    // ✅ Step 2: Fill address details
    async fillAddressDetails() {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.companyInput.fill(data.company);
        await this.address1Input.fill(data.address1);
        await this.address2Input.fill(data.address2);
        await this.countrySelect.selectOption(data.country);
        await this.stateInput.fill(data.state);
        await this.cityInput.fill(data.city);
        await this.zipcodeInput.fill(data.zipcode);
        await this.mobileInput.fill(data.mobileNumber);
    }

    // ✅ Click Create Account button
    async clickCreateAccount() {
        await this.createAccountButton.click();
    }

    // ✅ Validate account created page
    async verifyAccountCreated() {
        await expect(this.page.locator("//b[contains(text(),'Account Created!')]"))
            .toBeVisible();
        await expect(this.page).toHaveURL(/account_created/);
    }
}