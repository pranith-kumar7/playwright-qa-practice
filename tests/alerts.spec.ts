import {test,expect} from '@playwright/test';
test.skip('Alert with OK', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept(); 
    })
    
    await page.click('#alertBtn');
    await page.waitForTimeout(5000);
})

test.skip('Confirmation Alert with OK and Cancel', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept(); 
        //await dialog.dismiss();
    })
    
    await page.click('#confirmBtn');
    await expect(page.locator('p[id="demo"]')).toHaveText('You pressed OK!');
    await page.waitForTimeout(5000);
})

test('Prompt Alert with Textbox, OK and Cancel', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(await dialog.defaultValue()).toContain('Harry Potter'); 
        await dialog.accept('Ammu');
    })
    
    await page.click('#promptBtn');
    await expect(page.locator('p[id="demo"]')).toHaveText('Hello Ammu! How are you today?');
    await page.waitForTimeout(5000);
})