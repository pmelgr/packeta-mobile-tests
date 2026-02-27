# Packeta Mobile Test Automation

Automated test for the native Google Maps Android application, verifying search functionality and place detail information for Packeta Group headquarters.

**Author:** Petr Melgr  
**GitHub:** [github.com/pmelgr](https://github.com/pmelgr)

---

## Test Scenario

1. Launch Google Maps on Android device (emulator or real device)
2. Interact with the search field
3. Enter "Packeta Group" and select the correct result from autocomplete
4. Wait for place detail to load
5. **Assertion 1:** Verify the place name contains "Packeta Group" or "Packeta s.r.o."
6. **Assertion 2:** Verify the address contains "Českomoravská 2408" and "Praha 9"

---

## Tech Stack

- **Framework:** [WebdriverIO](https://webdriver.io/) v9
- **Mobile Automation:** [Appium](https://appium.io/) v3 + UIAutomator2
- **Language:** TypeScript
- **Test Runner:** Mocha
- **Architecture:** Page Object Model (POM)

---

## Prerequisites

- Node.js v18+
- Java JDK 11+ (required by Android emulator)
- Android Studio with Android SDK installed
- Android emulator running (API 34+) **or** real Android device connected via USB

### Install Appium globally (optional)

```bash
npm install -g appium
appium driver install uiautomator2
```

---

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/pmelgr/packeta-mobile-tests.git
cd packeta-mobile-tests
```

**2. Install dependencies**

```bash
npm install
```

**3. Install UIAutomator2 driver locally**

```bash
./node_modules/.bin/appium driver install uiautomator2
```

---

## Running the Tests

**1. Start an Android emulator**

Open Android Studio → Device Manager → Start your AVD  
Or via command line:

```bash
emulator -avd <your_avd_name>
```

**2. Verify the device is connected**

```bash
adb devices
# Expected output: emulator-5554   device
```

**3. Run the tests**

```bash
npm test
```

Appium server starts automatically via `@wdio/appium-service` – no need to start it manually.

---

## Configuration

The device name defaults to `emulator-5554`. To override (e.g. for CI/CD or a real device):

```bash
DEVICE_NAME=emulator-5556 npm test
```

---

## Project Structure

```
packeta-mobile-tests/
├── pages/
│   ├── BasePage.ts          # Abstract base with shared wait utilities
│   ├── MapsSearchPage.ts    # Search bar interactions
│   └── PlaceDetailPage.ts   # Place detail assertions
├── tests/
│   └── googlemaps.spec.ts   # Test scenarios
├── wdio.conf.ts             # WebdriverIO + Appium configuration
├── tsconfig.json
└── package.json
```

---

## Notes

- `noReset: true` is set to avoid re-accepting permissions on every run
- All waits use explicit `waitForDisplayed` / `waitForEnabled` – no hardcoded sleeps
- Google Maps must be installed on the device (pre-installed on most Android emulators)