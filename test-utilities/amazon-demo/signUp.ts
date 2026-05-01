import { Page, Locator, expect } from '@playwright/test';
import userData from '../../test-data/amazone-demo/userData.json';

const data = userData.details;

export class AmazonDemoSignUp {
    readonly page: Page;
    readonly signButton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly passwordInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly postalCodeInput: Locator;
    readonly countrySelect: Locator;
    readonly phoneNumber: Locator;
    readonly billingCheckbox: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.signButton = page.locator("//a[@class='d-lg-none nav-link']/img[contains(@src,'profileicon')]");
        this.firstName = page.locator("//input[@id='firstName']");
        this.lastName = page.locator("//input[@id='lastName']");
        this.email = page.locator("(//div/input[@class='form-control' and @type='email'])[2]");
        this.passwordInput = page.locator("(//div/input[@class='form-control' and @type='password'])[2]");
        this.addressInput = page.locator("//input[@class='form-control' and @placeholder='Enter street address']");
        this.cityInput = page.locator("//input[@class='form-control' and @placeholder='Enter city']");
        this.stateInput = page.locator("//input[@class='form-control' and @placeholder='State or Region']");
        this.postalCodeInput = page.locator("//input[@class='form-control' and @placeholder='Enter postal code']");
        this.countrySelect = page.locator("//select[@name='country' and @id='country']");
        this.phoneNumber = page.locator("//input[@class='form-control' and @placeholder='Enter Phone Number']");
        this.billingCheckbox = page.locator("//input[@type='checkbox']");
        this.continueButton = page.locator("//button[contains(@class,'sc-gWHigU') or contains(text(),'Continue')]");
    }

    async navigate() {
        await this.page.goto('https://pay.amazon.com/demosite#/');
        await this.signButton.click();
    }

    async verifySignupFormVisible() {
        await expect(this.firstName).toBeVisible();
        await expect(this.lastName).toBeVisible();
        await expect(this.email).toBeVisible();
    }

    async enterSignupDetails(firstName: string, lastName: string, email: string) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
    }

    async fillAccountDetails() {
        await this.passwordInput.fill(data.password);
        await this.addressInput.fill(data.address);
        await this.cityInput.fill(data.city);
        await this.stateInput.fill(data.state);
        await this.postalCodeInput.fill(data.postalCode);
        await this.countrySelect.selectOption({ label: data.country });
        await this.phoneNumber.fill(data.phoneNumber);
        await this.billingCheckbox.check();
    }

    async verifyFillValues() {
        await expect(this.firstName).toHaveValue(data.firstName);
        await expect(this.lastName).toHaveValue(data.lastName);
        await expect(this.email).toHaveValue(data.email);
        await expect(this.passwordInput).toHaveValue(data.password);
    }

    async submitForm() {
        await expect(this.continueButton).toBeVisible();
        await this.continueButton.click();
    }
}
