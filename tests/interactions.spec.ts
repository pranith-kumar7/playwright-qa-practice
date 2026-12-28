import {test,expect} from '@playwright/test';

test('dropdown interaction', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dropdown'); 
    const dropdown=page.locator('select[id="dropdown"]');
    await dropdown.selectOption('Option 2');
    await expect(dropdown).toHaveValue('2');
});

test('checkbox interaction', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const checkbox=page.getByRole('checkbox').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
})

test('js alert',async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('I am a JS prompt');
        await dialog.accept('pranith');
    })

    await page.getByRole('button',{name:'click for JS Prompt'}).click();
    await expect(page.locator('p[id="result"]')).toHaveText('You entered: pranith');
});