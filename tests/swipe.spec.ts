import { test, expect } from '@mobilewright/test';

//API demo
test("API Demos - swipes", async ({ screen, device }) => {

    await screen.getByText('Views').tap();
    await screen.getByText('Switches').scrollIntoViewIfNeeded();
    await screen.getByText('Popup Menu').swipe({ direction: 'up' });
    await screen.getByText('Progress Bar').swipe({ direction: 'down' });

})
// WebdriverIO demo test: run this with com.wdiodemoapp configuration.
test("WebdriverIO demo - Swipe", async ({ screen, device }) => {
    await screen.getByText('Swipe').tap();
    await screen.getByText('FULLY OPEN SOURCE').swipe({direction: 'left'});
    await screen.getByText('GREAT COMMUNITY').swipe({direction:'left'})
});
