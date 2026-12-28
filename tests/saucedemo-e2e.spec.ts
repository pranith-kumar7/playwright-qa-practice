import {test,expect} from '@playwright/test';

test('Automate saucedemo', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'}).getByRole('button',{name:'Add to cart'}).click();
    await expect(page.locator('.shopping_cart_link')).toHaveCount(1);
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('First Name').fill('pranith');
    await page.getByPlaceholder('Last Name').fill('golimela');
    await page.getByPlaceholder('Zip/Postal Code').fill('503111');
    await page.getByRole('button',{name:'Continue'}).click();
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await page.getByRole('button',{name:'Finish'}).click();
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
})