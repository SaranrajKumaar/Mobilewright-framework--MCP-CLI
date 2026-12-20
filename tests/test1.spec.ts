import { test, expect } from '@mobilewright/test';


test('app launches and shows home screen', async ({ screen,device }) => { 
    
    await screen.getByLabel('test-Username').fill("standard_user");
    await screen.getByLabel('test-Password').fill("secret_sauce");
    await screen.getByText('LOGIN').doubleTap();



})