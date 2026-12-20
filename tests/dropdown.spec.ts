import { test, expect } from '@mobilewright/test';

//webdriverIO demo test: run this with com.wdiodemoapp configuration.
test.only("dropdown test", async ({ screen, device }) => {

    await screen.getByText('Forms').tap();
    await screen.getByText('Select an item...').tap();
    await screen.getByText('webdriver.io is awesome').tap();

    //await screen.getByText('Select an item...').longPress({duration: 2000});

})

