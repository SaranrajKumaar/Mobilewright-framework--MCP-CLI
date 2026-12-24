import { test, expect } from '@mobilewright/test';

const apkPath = String.raw`D:\\mobileWright\\apk\\Android.SauceLabs.Mobile.Sample.app.2.7.1.apk`;
const bundleId = 'com.swaglabsmobileapp';

test.beforeEach(async ({ device }) => {
    await device.installApp(apkPath);
    await device.launchApp(bundleId);
});

const dataSet = [
    { userName: 'demo_user1', password: 'Pass@135' },
    { userName: 'demo_user2', password: 'Pass@456' },
    { userName: 'standard_user', password: 'secret_sauce' }
];

const validCredentials = dataSet[dataSet.length - 1];

for (const [index, data] of dataSet.entries()) {
    const isValid = data.userName === validCredentials.userName
        && data.password === validCredentials.password;

    test(`Swag Labs Test scenario 2 - credentials ${index + 1}`, async ({ screen }) => {
        const username = screen.getByLabel('test-Username');
        const password = screen.getByLabel('test-Password');
        const loginButton = screen.getByText('LOGIN');
        const invalidCredentialsMessage = screen.getByText(
            /Username and password do not match any user in this service/
        );

        try {
            await username.fill(data.userName);
            await password.fill(data.password);
            await loginButton.tap();

            if (isValid) {
                await expect(screen.getByText('PRODUCTS', { exact: true })).toBeVisible();
            } else {
                await expect(invalidCredentialsMessage).toBeVisible();
            }
        } catch (error) {
            if (isValid) {
                throw error;
            }

            await expect(invalidCredentialsMessage).toBeVisible();
        }
    });
}
