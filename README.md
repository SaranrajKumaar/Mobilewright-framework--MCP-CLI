# Mobilewright Framework - MCP/CLI

This repository contains Android mobile automation examples built with [Mobilewright](https://mobilewright.dev/docs/) and `@mobilewright/test`.

## Prerequisites

- Node.js 22.12 or newer
- Android SDK and JDK 11 or newer
- `ANDROID_HOME` configured
- `adb` available on `PATH`
- A connected Android device or running emulator
- The target app installed on the device

Verify the environment:

```bash
npx mobilewright doctor
npx mobilewright devices
adb devices
```

## Create a Mobilewright project

To create a new project:

```bash
npm init mobilewright@latest
```

The scaffold prompts for the project language, test directory, and app bundle ID. To add Mobilewright to an existing Node.js project:

```bash
npm install --save-dev mobilewright @mobilewright/test
npx mobilewright init
```

Official installation guide: [Mobilewright documentation](https://mobilewright.dev/docs/)

## Install dependencies in this project

From the repository root:

```bash
npm install
```

## Configure a device and app

Configuration is defined in `mobilewright.config.ts`:

```ts
import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  deviceId: 'd5090796',
  deviceName: /.*/,
  bundleId: 'com.wdiodemoapp',
  installApps: 'D:\\mobileWright\\apk\\Android-NativeDemoApp-0.4.0.apk',
  autoAppLaunch: true,
  testDir: './tests',
  timeout: 30_000,
  globalTimeout: 60_000,
  retries: 1,
  workers: 1,
  fullyParallel: false,
  viewTree: 'on-failure',
  reporter: [['html', { open: 'never' }]],
});
```

Replace `deviceId`, `bundleId`, and `installApps` with values for the target environment. `deviceId` can be omitted when `deviceName` is sufficient.

For the Android ApiDemos app, use:

```ts
bundleId: 'io.appium.android.apis',
installApps: 'D:\\mobileWright\\apk\\ApiDemos.apk',
```

Use only one app configuration for a run. Tests written for the WDIO demo app should not run against ApiDemos, and vice versa.

## Use the Mobilewright Inspector

Launch the Inspector from the project root:

```bash
npx mobilewright inspect
```

The Inspector:

1. Lists connected devices.
2. Shows a live screenshot and screen elements.
3. Displays recommended locators.
4. Helps identify duplicate or unreliable locators.

Optional custom port:

```bash
npx mobilewright inspect --port 8080
```

Inspector guide: [Mobilewright Inspector](https://mobilewright.dev/docs/guides/inspector.md)

## Add a spec file

Create a file under `tests/` whose name ends in `.spec.ts`, for example `tests/login.spec.ts`:

```ts
import { test, expect } from '@mobilewright/test';

test('shows the login screen', async ({ screen }) => {
  await expect(screen.getByText('Login')).toBeVisible();
});
```

Before writing a test:

1. Open the target app.
2. Navigate to the screen to automate.
3. Run `npx mobilewright inspect`.
4. Select an element and copy a reliable locator.
5. Prefer `getByTestId`, then `getByRole`, `getByLabel`, or `getByText`.
6. Avoid `test.only` in committed suite files unless it is intentional.

Example interactions:

```ts
await screen.getByText('Forms').tap();
await screen.getByLabel('Username').fill('test-user');
await screen.getByRole('button', { name: 'Submit' }).tap();

await expect(screen.getByText('Welcome')).toBeVisible();
await expect(screen.getByRole('button', { name: 'Submit' })).toBeEnabled();
```

Writing-tests guide: [Writing Tests](https://mobilewright.dev/docs/getting-started/writing-tests.md)

## Run tests

Run the complete suite:

```bash
npm test
# or
npx mobilewright test
```

Run one spec:

```bash
npx mobilewright test tests/example.spec.ts
```

Filter tests by title:

```bash
npx mobilewright test --grep "Switches"
```

CLI options and test-runner guides:

- [Running Tests](https://mobilewright.dev/docs/getting-started/running-tests.md)
- [Configuration](https://mobilewright.dev/docs/test/configuration.md)
- [Locators](https://mobilewright.dev/docs/guides/locators.md)
- [Assertions](https://mobilewright.dev/docs/guides/assertions.md)

HTML reports are configured in `mobilewright.config.ts`. Open the report:

```bash
npx mobilewright show-report
```

## Existing examples

The `tests/` directory contains examples for alerts, switches, swipes, dropdowns, and the WDIO/API demo applications. Their success depends on the configured app package and the current screen, so select or update the app configuration before running an example.

## Push this project to GitHub

Repository:

```text
https://github.com/SaranrajKumaar/Mobilewright-framework--MCP-CLI.git
```

If Git is not initialized:

```bash
git init
git add .
git commit -m "Initial Mobilewright framework setup"
git branch -M main
git remote add origin https://github.com/SaranrajKumaar/Mobilewright-framework--MCP-CLI.git
git push -u origin main
```

If `origin` already exists:

```bash
git remote set-url origin https://github.com/SaranrajKumaar/Mobilewright-framework--MCP-CLI.git
git push -u origin main
```

If the remote repository already contains commits, pull and reconcile before pushing:

```bash
git pull --rebase origin main
git push -u origin main
```

Use GitHub authentication (browser sign-in, SSH key, or a credential manager) for the push. Do not store passwords or personal access tokens in the repository.

## Documentation

- [Mobilewright documentation](https://mobilewright.dev/docs/)
- [Mobilewright GitHub](https://github.com/mobile-next/mobilewright)
- [Mobilewright MCP/CLI guidance](https://github.com/mobile-next/mobilewright-skill)
