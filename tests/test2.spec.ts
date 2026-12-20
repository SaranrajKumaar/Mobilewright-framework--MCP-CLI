import { test, expect } from '@mobilewright/test';

test('error message ', async ({ screen, device }) => {

  const lock = screen.getByRole('text', { name: 'locked_out_user' });
  await lock.scrollIntoViewIfNeeded();
  await lock.tap();

  const loginBtn = screen.getByText('LOGIN');
  await loginBtn.tap();

  const errorMessage = screen.getByText(
    'Sorry, this user has been locked out.'
  );

  await expect(errorMessage).toHaveText(
    'Sorry, this user has been locked out.'
  );

});