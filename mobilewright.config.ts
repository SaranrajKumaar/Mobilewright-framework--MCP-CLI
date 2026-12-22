import { defineConfig } from 'mobilewright';

export default defineConfig({
  //steps1
  testDir: "./tests",
  //steps2
  timeout: 30000,
  globalTimeout: 60000,
  //steps3
  retries: 1,
  viewTree: 'on-failure',
  //steps4
  workers: 1,
  //step5 device specific information

  platform: "android",
  deviceId: "d5090796",
  //demo.fun.com.apis

  bundleId: "com.swaglabsmobileapp",
  installApps: "D:\\mobileWright\\apk\\Android.SauceLabs.Mobile.Sample.app.2.7.1.apk",
   
  // bundleId:"com.wdiodemoapp",
  //   installApps: "D:\\mobileWright\\apk\\Android-NativeDemoApp-0.4.0.apk",

  // bundleId: "io.appium.android.apis",
  // installApps: "D:\\mobileWright\\apk\\ApiDemos.apk",


  deviceName: /.*/,
  autoAppLaunch: true,
  //step6 reporter configuration
  reporter: [['html', { open: 'never' }]],

  //step7 fully parallel 
  fullyParallel: false,
});
