import { test, expect } from '@mobilewright/test';

//swaglabs demo test: run this with com.swaglabsmobileapp configuration.
test("Swag Labs Test scenario 2", async ({ screen }) => {

    test.setTimeout(60000);
    const stand = screen.getByText('standard_user')
    await stand.scrollIntoViewIfNeeded();

    await stand.tap();
    await screen.getByRole('text', { name: 'LOGIN' }).tap();

    //sauce labs backpack
    await screen.getByText('ADD TO CART').first().tap();
    await screen.getByLabel('test-Cart').tap();
    await screen.getByText('CHECKOUT').tap();
    await screen.getByLabel('test-First Name').fill("Saran");
    await screen.getByLabel('test-Last Name').fill("Raj");
    await screen.getByLabel('test-Zip/Postal Code').fill("600001");
    await screen.keyboard.hide();
    await screen.getByLabel('test-CONTINUE').tap();

    await expect(screen.getByText('CHECKOUT: OVERVIEW')).toBeVisible();
    const finishBtn = screen.getByLabel('test-FINISH');
    await finishBtn.scrollIntoViewIfNeeded();
    await finishBtn.tap();

     await expect(screen.getByText('CHECKOUT: COMPLETE!')).toBeVisible();

     await screen.getByText('BACK HOME').tap();

     //menu 
     await screen.getByLabel('test-Menu').tap();

     const logout = screen.getByText('LOGOUT');
     await expect(logout).toBeVisible();
     await logout.tap();




})