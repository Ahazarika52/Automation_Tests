
import {expect } from '@playwright/test';

class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailinput = page.locator('[data-qa="login-email"]')
        this.passwordinput = page.locator('[data-qa="login-password"]')
        this.loginbutton = page.getByRole('button', { name: 'Login' });
    }
    async goto(){
        await this.page.goto('https://automationexercise.com/login');
    }
    async validateLoginPage(userremail, password){
        await this.emailinput.fill(userremail);
        await this.passwordinput.fill(password);
        await expect(this.emailinput).toBeVisible();
        await expect(this.passwordinput).toBeVisible();
        await expect(this.loginbutton).toBeVisible();
        await expect (this.page).toHaveURL('https://automationexercise.com/login');
    }
}

export default LoginPage;

