import { Locator, Page } from '@playwright/test'

export class Login {
    page: Page
    inputUser: Locator
    inputPass: Locator
    loginButton: Locator
    username: string
    password: string
    url: string

    constructor(page: Page) {
        this.page = page
        this.inputUser = page.locator('[id="user-name"]')
        this.inputPass = page.locator('[id="password"]')
        this.loginButton = page.locator('[id="login-button"]')
        this.username = process.env.USER_NAME || ''
        this.password = process.env.PASS_WORD || ''
        this.url = process.env.URL || ''
    }

    async navigateToLoginPage() {
        await this.page.goto(this.url);
    }

    async appLogin() {
        await this.inputUser.fill(this.username);
        await this.inputPass.fill(this.password);
        await this.loginButton.click();
    }

}