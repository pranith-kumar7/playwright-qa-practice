import {test,expect} from '@playwright/test';

test('Handle checkboxes',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('input[type="checkbox"][value="sunday"]').check();
    await expect(await page.locator('input[type="checkbox"][value="sunday"]')).toBeChecked();
    expect(await page.locator('input[type="checkbox"][value="sunday"]').isChecked()).toBeTruthy();
    expect(await page.locator('input[type="checkbox"][value="monday"]').isChecked()).toBeFalsy();
    const checkboxes=[
                'input[type="checkbox"][value="sunday"]',
                'input[type="checkbox"][value="monday"]',
                'input[type="checkbox"][value="thursday"]'
    ];
    for(const locator of checkboxes){
        await page.locator(locator).check(); 
    }
    await page.waitForTimeout(5000);
    for(const locator of checkboxes ){
        if(await page.locator(locator).isChecked()){
            await page.locator(locator).uncheck();
        }
    }
    
});