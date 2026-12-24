import { test, expect } from '@mobilewright/test';
import loginJson from '../../testData/login.json';
import productJson from '../../testData/product.json';

const apkPath = String.raw`D:\\mobileWright\\apk\\Lebyy-debug.apk`;
const bundleId = 'com.lebyy.app';

test.beforeEach(async ({ device }) => {
    await device.installApp(apkPath);
    await device.launchApp(bundleId);
});

for (const [loginIndex, credentials] of loginJson.loginData.entries()) {
    for (const [productIndex, product] of productJson.productData.entries()) {
        test(`Lebyy login ${loginIndex + 1} - product ${productIndex + 1}`, async ({ screen, device }) => {
            await screen.getByLabel('test-Username').fill(credentials.userName);
            await screen.getByLabel('test-Password').fill(credentials.password);

            await screen.keyboard.hide();
            await screen.getByText('LOGIN').tap();

            const course = screen.getByText(product.productName).first();
            await course.scrollIntoViewIfNeeded();
            await expect(course).toBeVisible();

            const courseBox = await course.boundingBox();
            const addToCartButtons = await screen.getByText('ADD TO CART').all();
            let nearestAddToCart = addToCartButtons[0];
            let nearestDistance = Number.POSITIVE_INFINITY;

            for (const button of addToCartButtons) {
                const buttonBox = await button.boundingBox();
                const distance = Math.abs(buttonBox.y - courseBox.y);
                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestAddToCart = button;
                }
            }

            await nearestAddToCart.tap();

            await screen.getByLabel('test-Cart').tap();
            await expect(screen.getByText(product.productName)).toBeVisible();
            await expect(screen.getByLabel('test-CartQty')).toHaveText(
                new RegExp(`Qty:\\s*${product.quantity}`, 'i')
            );
            await expect(screen.getByText(`Total: $${product.price}`, { exact: true })).toBeVisible();

            await screen.getByLabel('test-CHECKOUT').tap();
            await screen.getByLabel('test-First Name').fill(product.firstName);
            await screen.getByLabel('test-Last Name').fill(product.lastName);
            await screen.getByLabel('test-Zip/Postal Code').fill(product.postalCode);
            await screen.keyboard.hide();
            await screen.getByLabel('test-CONTINUE').tap();

            await expect(screen.getByText('Checkout Overview', { exact: true })).toBeVisible();
            await expect(
                screen.getByText(`• ${product.productName} x${product.quantity} — $${product.price}`)
            ).toBeVisible();
            await expect(screen.getByText(`Total: $${product.price}`, { exact: true })).toBeVisible();

            const finishButton = screen.getByLabel('test-FINISH');
            await finishButton.scrollIntoViewIfNeeded();
            await finishButton.tap();

            await expect(screen.getByText(/Thank you for your order!/i)).toBeVisible();
            await device.terminateApp(bundleId)
        });

        test(`test menu tap alerts  ${loginIndex + 1}`, async ({ screen, device }) => {
            await screen.getByLabel('test-Username').fill(credentials.userName);
            await screen.getByLabel('test-Password').fill(credentials.password);

            await screen.keyboard.hide();
            await screen.getByText('LOGIN').tap();

            await screen.getByLabel('test-Menu').tap();
            await screen.getByText('Alerts').tap()

            await screen.getByText('SHOW ALERT').tap()
            await screen.getByText('OK').tap()


            await device.terminateApp(bundleId)
        })

        test.only(`test menu tap forms  ${loginIndex + 1}`, async ({ screen, device }) => {
            await screen.getByLabel('test-Username').fill(credentials.userName);
            await screen.getByLabel('test-Password').fill(credentials.password);

            await screen.keyboard.hide();
            await screen.getByText('LOGIN').tap();

            await screen.getByLabel('test-Menu').tap();



            //await device.terminateApp(bundleId)
        })
    }
}
