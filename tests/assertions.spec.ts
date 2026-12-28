import {test,expect} from '@playwright/test';

test('AssertionTest',async({page})=>{
    
        await page.goto('https://demowebshop.tricentis.com/register');
        //1.toHaveURL
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');
        //2.toHaveTitle
        await expect(page).toHaveTitle('Demo Web Shop. Register');
        //3.toBeVisible
        const logoElement = await page.locator('.header-logo');
        await expect(logoElement).toBeVisible();
        //4.toBeEnabled
        const searchBox = await page.locator('#small-searchterms');
        await expect(searchBox).toBeEnabled(); //toBeDisabled()
        //5.toBeChecked
        const radioButtonCheck=await page.locator('#gender-male');
        await radioButtonCheck.click();
        await expect(radioButtonCheck).toBeChecked();
        //6.toHaveAttribute
        const checkAttribute=await page.locator('#register-button');
        await expect(checkAttribute).toHaveAttribute('value','Register');
        //7.toHaveText
        await expect(await page.locator('.page-title')).toHaveText('Register');
        //8.toContainText
        await expect(await page.locator('.page-title')).toContainText('ister');
        //9.toHaveValue
        const emailInput=await page.locator('#Email');
        await emailInput.fill('pk@gmail.com');
        await expect(emailInput).toHaveValue('pk@gmail.com');
        //10.toHaveCount 
        // const options=await page.locator('select[name="DateOfBirthMonth"] option');
        // await expect(options).toHaveCount(13);
        // await expect(options).not.toHaveCount(13);
        await expect(await page.locator('input[name="Gender"]')).toHaveCount(2);

});