import { defineConfig } from 'mobilewright';

declare module 'mobilewright' {
  interface MobilewrightUseOptions {
    video?: import('@playwright/test').PlaywrightWorkerOptions['video'];
  }
}

export default defineConfig({
  //steps1
  testDir: "./tests",
  //steps2
  timeout: 30000,
  globalTimeout: 60000,

  use:{
    actionTimeout: 10000,  //required for fixture level not for runnner level
    video: "retain-on-failure",
  },

  expect: {
    timeout: 5000,
  },
  //steps3
  retries: 1,
  viewTree: 'on-failure',
  //steps4
  workers: 1,
  //step5 device specific information

  platform: "android",
  deviceId: "d5090796",
  //demo.fun.com.apis
  bundleId: "",

  // bundleId:"com.wdiodemoapp",
  //   installApps: "D:\\mobileWright\\apk\\Android-NativeDemoApp-0.4.0.apk",

  // bundleId: "io.appium.android.apis",
  // installApps: "D:\\mobileWright\\apk\\ApiDemos.apk",

    // bundleId: "com.demo.lebyy",
  // installApps: "D:\\mobileWright\\apk\\Lebyy-debug.apk",


  deviceName: /.*/,
  autoAppLaunch: false,
  //step6 reporter configuration
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/results.xml' }],

  ],

  //step7 fully parallel 
  fullyParallel: false,
});
