// import {test, expect} from '@playwright/test'
import { Login } from '../src/pages/loginpage'
import { HomePage } from '../src/pages/homepage'
import {test} from '../src/config/fixture'

test.describe('saucedemo login page', () => {

  let home: HomePage

  test.beforeEach(async({pageWithLogin}) => {
    home = new HomePage(pageWithLogin)

  })

  test ('login page', async({page}) => {
    // await page.goto('https://www.saucedemo.com/');
    // await page.locator('[id="user-name"]').fill('problem_user');
    // await page.locator('[id="password"]').fill('secret_sauce');
    // await page.locator('[id="login-button"]').click();
    // await expect(page.locator('[class="title"]')).toBeVisible();
    // await page.locator('[class="shopping_cart_link"]').click();
    // await expect(page.locator('[id="checkout"]')).toBeVisible();

    // const login = new Login(page)
    // const home = new HomePage(page)

    // await login.navigateToLoginPage()
    // await login.appLogin()
    await home.verifyhomepage()
  })

})