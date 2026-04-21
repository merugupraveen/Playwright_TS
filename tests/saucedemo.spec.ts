import { test, expect, mergeTests } from '@playwright/test';

test.beforeEach('Login to app', async ({ page }) => {
    await page.goto("https://sauce-demo.myshopify.com/");

})

test('Add product to cart', async ({ page }) => {
    let prodName = await page.locator("//*[@id='product-2']/h3").textContent();
    await page.locator("//*[@id='product-2']").click();
    let resulPage_prodName = await page.locator("//*[@id='product-form']/h1").textContent();
    await expect(resulPage_prodName).toEqual(prodName);

    await page.getByLabel('Size').selectOption('L');
    await page.getByLabel('Color').selectOption('Red');

    let cartS = await page.getByRole('link', { name: /^My Cart/ }).locator('#cart-target-desktop').textContent();

    let cart: number = parseInt((cartS ?? '').replace("(", "").replace(")", ""), 10);
    await page.getByRole('button', { name: 'Add to Cart' }).click();

    //   await new Promise(resolve => setTimeout(resolve, 5000)); // waits for 2 seconds
    await expect(page.getByRole('link', { name: /^My Cart/ }).locator('#cart-target-desktop')).toContainText((cart + 1).toString());

})


// try flakyness
// data parametrization
// parallel tests
