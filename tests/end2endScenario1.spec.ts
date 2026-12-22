
import { test, expect } from '@mobilewright/test';

//webdriverIO demo test: run this with com.wdiodemoapp configuration.
test("WebdriverIO Demo Test", async ({ screen, device }) => {

    await screen.getByText('Login').tap();
    await screen.getByText('Sign up').tap();
    await screen.getByLabel('input-email').fill("saranrajkumar65@gmail.com")
    await screen.getByLabel('input-password').fill("Pass@123")
    await screen.getByRole('textfield', { name: 'input-repeat-password' }).fill("Pass@123")
    await screen.keyboard.hide();

    await screen.getByLabel('button-SIGN UP').tap();

    const successMessage = screen.getByText('You successfully signed up!');

    await expect(successMessage).toBeVisible();

    await screen.getByText('OK').tap();

    //login 
    await screen.getByText('Login').tap();
    const email = screen.getByLabel('input-email')
    const password = screen.getByLabel('input-password')
    await email.clear();
    await email.fill("saranrajkumar65@gmail.com");
    await password.clear();
    await password.fill("Pass@123");
    await screen.keyboard.hide();

    //login button 
    await screen.getByLabel('button-LOGIN').tap();

    const loginMessage = screen.getByText('You are logged in!');
    await expect(loginMessage).toBeVisible();

    await screen.getByText('OK').tap();

})