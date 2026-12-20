import { test, expect } from '@mobilewright/test';
//API demo

test("example test for Switches", async ({ screen, device }) => {
    await screen.getByText('Views').tap();

    const switchesEntry = screen.getByText('Switches');
    await switchesEntry.scrollIntoViewIfNeeded();
    await switchesEntry.tap();

    const switches = screen.getByRole('switch');
    const switchCount = await switches.count();
    expect(switchCount).toBeGreaterThan(0);

    for (let index = 0; index < switchCount; index++) {
        const currentSwitch = switches.nth(index);
        await currentSwitch.scrollIntoViewIfNeeded();
        await expect(currentSwitch).toBeVisible();
        await expect(currentSwitch).toBeEnabled();

        const wasChecked = await currentSwitch.isChecked();
        await currentSwitch.tap();

        if (wasChecked) {
            await expect(currentSwitch).not.toBeChecked();
        } else {
            await expect(currentSwitch).toBeChecked();
        }
    }
});
