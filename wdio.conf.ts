import type { Options } from '@wdio/types';

export const config: Options.Testrunner = {
    runner: 'local',
    port: 4723,
    specs: ['./tests/**/*.spec.ts'],
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': process.env.DEVICE_NAME ?? 'emulator-5554',
        'appium:automationName': 'UiAutomator2',
        'appium:appPackage': 'com.google.android.apps.maps',
        'appium:appActivity': 'com.google.android.maps.MapsActivity',
        'appium:noReset': true,
    }],
    logLevel: 'info',
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },
    services: ['appium'],
};