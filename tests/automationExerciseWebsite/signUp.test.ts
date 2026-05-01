import { test } from '@playwright/test';
import { SignUpPage } from '../../test-utilities/automation-exercise/signUpPage';
import userData from '../../test-data/userData.json';

const data = userData.details;

test.describe('Signup Page - Automation Exercise', () => {

    test('Should successfully create a new account', async ({ page }) => {
        const signUpPage = new SignUpPage(page);

        await signUpPage.navigate();
        await signUpPage.enterSignupDetails(data.username, data.email);
        await signUpPage.selectGender(1);
        await signUpPage.enterPassword(data.password);
        await signUpPage.selectDateOfBirth(data.day, data.month, data.year);
        await signUpPage.checkNewsletterAndOffers();
        await signUpPage.fillAddressDetails();
        await signUpPage.clickCreateAccount();
        await signUpPage.verifyAccountCreated();
    });

});