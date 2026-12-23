import { test, expect } from '@mobilewright/test';

const apkPath = String.raw`D:\\mobileWright\\apk\\Android.SauceLabs.Mobile.Sample.app.2.7.1.apk`;
const bundleId = 'com.swaglabsmobileapp';

test.beforeEach(async ({ device }) => {
   await device.installApp(apkPath);
    await device.launchApp(bundleId);
});

// test.afterEach(async ({ device }) => {
//         await device.terminateApp(bundleId);
//         await device.uninstallApp(bundleId);
// });

//swaglabs demo test: run this with com.swaglabsmobileapp configuration.
test("Swag Labs Test scenario 2", async ({ screen }) => {

    test.setTimeout(60000);
    const stand = screen.getByText('standard_user')
    await stand.scrollIntoViewIfNeeded();

    await stand.tap();
    await screen.getByRole('text', { name: 'LOGIN' }).tap()

    await screen.screenshot({
        path:"screenshots/login.jpg",
        format:'jpeg',
        quality:100,

    })
})