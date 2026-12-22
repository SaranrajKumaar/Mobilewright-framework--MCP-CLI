import { test, expect } from '@mobilewright/test';

//swaglabs demo test: run this with com.swaglabsmobileapp configuration.
test("Swag Labs WebView login", async ({ screen }) => {
    const stand = screen.getByText('standard_user')
    await stand.scrollIntoViewIfNeeded();

    await stand.tap();
    await screen.getByRole('text', { name: 'LOGIN' }).tap();

    await screen.getByLabel('test-Menu').tap();

    await screen.getByText('WEBVIEW').tap();

    await screen.getByLabel('test-enter a https url here...').fill("https://www.saucedemo.com");
    await screen.getByText('GO TO SITE').tap();

    const page = await screen.getByWebView().page();

    console.log("page url is: " + page.url() + " " + await page.title());

    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByText('Login', { exact: true }).click();

    await screen.getByLabel('test-Menu').tap();

    await screen.goBack()

    await screen.getByLabel('test-Menu').tap();

    await screen.goBack()

    const logout = screen.getByText('LOGOUT');
    await expect(logout).toBeVisible();
    await logout.tap();






})