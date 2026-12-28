import {test,expect } from "@playwright/test";

test("verify the login", async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
})

//Failed testing 1
// test("verify the account", async ({page})=>{
//     await page.goto("https://instagram.com");
//     await page.getByPlaceholder('Mobile number, username or email').fill('cheelisumanth2@gmail.com');
//     await page.getByPlaceholder('Password').fill('sumanth@72');
//     await page.getByRole('button', {name:'Log in'}).click();
//     await expect(page.getByRole('button', { name: 'Log in' })).toBeHidden();
// })

//Failed Testing 2
// test("verify the account", async ({ page }) => {
//     await page.goto("https://www.instagram.com/accounts/login/");
//     await page.locator('input[name="username"]').fill('cheelisumanth2@gmail.com');
//     await page.locator('input[name="password"]').fill('sumanth@72');
//     await page.locator('button[type="submit"]').click();
//     await expect(page.locator('button[type="submit"]')).toBeHidden({ timeout: 10000 });
// });