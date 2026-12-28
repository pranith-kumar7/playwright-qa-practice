import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

interface CheckoutUser {
  id: string;
  scenario: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedResult: 'pass' | 'fail';
  notes: string;
}

interface TestData {
  checkoutUsers: CheckoutUser[];
}

// Read test-data.json from the project root
const rawData = fs.readFileSync(path.resolve('test-data.json'), 'utf-8');
const testData: TestData = JSON.parse(rawData);

test.describe('SauceDemo Checkout - Data-Driven Users', () => {
  for (const user of testData.checkoutUsers) {
    test(`${user.id}: ${user.scenario}`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      // 1. Log in
      await page.getByPlaceholder('Username').fill('standard_user');
      await page.getByPlaceholder('Password').fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();

      // 2. Add an item and open checkout
      await page.getByRole('button', { name: 'Add to cart' }).first().click();
      await page.locator('[data-test="shopping-cart-link"]').click();
      await page.getByRole('button', { name: 'Checkout' }).click();

      // 3. Fill form from the JSON record
      await page.getByPlaceholder('First Name').fill(user.firstName);
      await page.getByPlaceholder('Last Name').fill(user.lastName);
      await page.getByPlaceholder('Zip/Postal Code').fill(user.postalCode);
      await page.getByRole('button', { name: 'Continue' }).click();

      // 4. Assert based on expectedResult
      if (user.expectedResult === 'pass') {
        await expect(page).toHaveURL(/checkout-step-two\.html/);
        await expect(page.getByText('Checkout: Overview')).toBeVisible();
      } else {
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }
    });
  }
});
