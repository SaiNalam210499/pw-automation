import { test, expect } from '@playwright/test';
import { AmazonDemoSignUp } from '../../test-utilities/amazon-demo/signUp';
import userData from '../../test-data/amazone-demo/userData.json';

const data = userData.details;

test.describe('Amazon Demo Website', () => {
    test('Should open Amazon demo signup page and verify fields', async ({ page }) => {
        const amazonDemo = new AmazonDemoSignUp(page);

        await amazonDemo.navigate();
        await amazonDemo.verifySignupFormVisible();
        await amazonDemo.enterSignupDetails(data.firstName, data.lastName, data.email);
        await amazonDemo.fillAccountDetails();
        await amazonDemo.verifyFillValues();

        await expect(amazonDemo.continueButton).toBeVisible();
    });
});

