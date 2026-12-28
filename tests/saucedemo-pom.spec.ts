import {test,expect} from '@playwright/test';
import { LoginPage2 } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('login,add to cart and assert check', async ({page})=>{

    const login=new LoginPage2(page);
    await login.gotoLoginPage();
    await login.login('standard_user','secret_sauce');
    const inventory=new InventoryPage(page);
    await inventory.additem();
    await inventory.checkbadge();
})