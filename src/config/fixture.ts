import { test as testNew, Page} from "playwright/test";
import { Login } from "../pages/loginpage";
import {customLoginFixture} from '../types/types'

export const test = testNew.extend<customLoginFixture>({
    pageWithLogin: async ({ page }, use) => {
        const login = new Login(page)
        await login.navigateToLoginPage()
        await login.appLogin()
        await use(page);
    }
})