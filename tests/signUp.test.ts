import { test } from '@playwright/test';
import { SignUpPage } from '../test-utilities/signUpPage';
import userData from '../test-data/userData.json';

const data = userData.details;

test.describe('Signup Page - Automation Exercise', () => {

    test('Should successfully create a new account', async ({ page }) => {
        const signUpPage = new SignUpPage(page);

        // Step 1: Navigate and enter signup details
        await signUpPage.navigate();
        await signUpPage.enterSignupDetails(data.username, data.email);

        // Step 2: Fill account details form
        await signUpPage.selectGender(1);
        await signUpPage.enterPassword(data.password);
        await signUpPage.selectDateOfBirth(data.day, data.month, data.year);
        await signUpPage.checkNewsletterAndOffers();
        await signUpPage.fillAddressDetails();

        // Step 3: Submit and verify
        await signUpPage.clickCreateAccount();
        await signUpPage.verifyAccountCreated();
    });

});