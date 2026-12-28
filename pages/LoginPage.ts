import {Page, Locator} from '@playwright/test'; 
export class LoginPage2{

    readonly page:Page;
    readonly username_textbox:Locator;
    readonly password_textbox:Locator;
    readonly login_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.username_textbox=page.getByPlaceholder('Username');
        this.password_textbox=page.getByPlaceholder('Password');
        this.login_button=page.getByRole('button', { name: 'Login' });
    }

    async gotoLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
    }
    
    async login(username:string,password:string){
        await this.username_textbox.fill(username);
        await this.password_textbox.fill(password);
        await this.login_button.click();
    }
}
