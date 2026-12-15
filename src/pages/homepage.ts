import { expect, Locator, Page } from "playwright/test";

export class HomePage {
    page: Page
    products: Locator
    cart: Locator
    checkout: Locator

    constructor(page: Page) {
        this.page = page
        this.products = page.locator('[class="title"]')
        this.cart = page.locator('[class="shopping_cart_link"]')
        this.checkout = page.locator('[id="checkout"]')

    }

    async verifyhomepage() {
        await expect(this.products).toBeVisible();
        await this.cart.click();
        await expect(this.checkout).toBeVisible();
    }
}