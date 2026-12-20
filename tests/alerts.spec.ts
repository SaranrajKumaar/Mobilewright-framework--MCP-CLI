
import { test, expect } from '@mobilewright/test';


test('alert message API demo', async ({ screen, device }) => {

    await screen.getByText('App').tap();
    await screen.getByText('Alert Dialogs').tap();
    await screen.getByLabel('List dialog').tap();
    await screen.getByText('Command two').tap();

    const alertMessage = screen.getByTestId('android:id/message');
    await expect(alertMessage).toBeVisible();
    //await screen.getByText('You selected: 1 , Command two').tap()
    //await screen.pressButton("HOME")
    await screen.pressButton('BACK');
    await screen.pressButton('BACK');



})
test('alert message 1', async ({ screen, device }) => {

    const inputValue = 'Hello World';

    // Navigate to Forms
    await screen.getByText('Forms').tap();

    // Enter text
    const textField = screen.getByRole('textfield', { name: 'text-input' });
    await textField.fill(inputValue);
    //keyboard Hide
    await screen.keyboard.hide();

    // Validate entered text
    const result = screen.getByRole('text', { name: 'input-text-result' });
    await expect(result).toHaveText(inputValue);

    await screen.getByRole('switch', { name: 'switch' }).tap();
    // Handle Active button

    const activeButton = screen.getByText('Active');
    await expect(activeButton).toBeVisible();
    await expect(activeButton).toBeEnabled();
    await activeButton.scrollIntoViewIfNeeded();
    await activeButton.tap();

    // Cancel action
    await screen.getByRole('button', { name: 'CANCEL' }).tap();

});


test('dialog', async ({ screen, device }) => {

    await screen.getByText('App').tap();
    await screen.getByText('Alert Dialogs').tap();
    await screen.getByTestId('io.appium.android.apis:id/two_buttons_old_school').tap();

    // screen.on('dialog', async (dialog) => {
    //     console.log(`Dialog message: ${dialog.message()}`);
    //     await dialog.accept();
    // })
    await screen.getByText('OK').tap();
    //await screen.getByText('You selected: 1 , Command two').tap()
    //await screen.pressButton("HOME")




})

