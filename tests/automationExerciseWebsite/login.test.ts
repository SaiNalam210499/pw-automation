import { test, expect } from '@playwright/test';
import { LoginPage } from '../../test-utilities/automation-exercise/logInPage';
import userData from '../../test-data/userData.json';

const data = userData.details;

test.describe('Login Page - Automation Exercise', () => {

    test('Should successfully login', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        await loginPage.enterLoginDetails(data.email, data.password);

        await expect(page.locator("//a[text()='Logout']")).toBeVisible();
        await expect(page).toHaveURL(/\/logged_in|\/login/);
    });

});