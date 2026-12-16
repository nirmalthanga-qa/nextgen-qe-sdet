import type { SeedTrack } from "./types";

export const track04MobileMobilewright: SeedTrack = {
  slug: "mobile-testing-mobilewright",
  title: "Mobile Automation: Mobilewright",
  description:
    "Master mobile QA fundamentals—Web vs. Mobile Web vs. Native vs. Hybrid apps, Simulators vs. Emulators vs. Real Devices, gestures, OS permissions, lifecycle & offline testing—then automate iOS & Android apps with Playwright-style TypeScript using Mobilewright and Mobile MCP.",
  orderIndex: 4,
  isPublished: true,
  lessons: [
    {
      slug: "web-apps-vs-mobile-native-and-hybrid-apps",
      title: "Web Apps vs. Mobile Web vs. Native vs. Hybrid Apps (Fresher Guide)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Why Mobile Testing Is Completely Different from Web Testing
Many beginners assume *"mobile testing just means resizing Chrome to iPhone width."* **That only tests Mobile Web (responsive CSS)!** Real native iOS and Android applications installed from the App Store or Google Play do **not** run inside a web browser at all — they run directly on the phone's operating system with completely different UI engines, distribution rules, hardware access, and failure modes.

\`\`\`mermaid
flowchart TD
  Apps["Modern Application Types"] --> Web["Web / Mobile Web App<br/>Runs in Safari / Chrome (HTML/CSS/JS DOM)"]
  Apps --> Native["Native Mobile App<br/>Swift/SwiftUI (iOS) · Kotlin/Jetpack Compose (Android)"]
  Apps --> Cross["Cross-Platform Native<br/>React Native · Expo · Flutter (Native UI Tree)"]
  Apps --> Hybrid["Hybrid / WebView App<br/>Native Shell + Embedded Browser (Capacitor / Ionic)"]
\`\`\`

---

### Side-by-Side Comparison: Web Application vs. Native Mobile Application
| Dimension | Web / Mobile Web Application | Native Mobile Application (iOS / Android) | What This Means for QA |
| :--- | :--- | :--- | :--- |
| **UI Engine** | Browser **DOM** (HTML tags, CSS, ARIA) | OS **Native View Hierarchy & Accessibility Tree** (UIKit/SwiftUI, Android Views/Compose) | Browser tools like Playwright or DevTools cannot inspect native views — you need native-aware tools like **Mobilewright** |
| **Installation & Packaging** | Instant URL — zero install | Compiled binaries: **\`.ipa\`** (iOS) and **\`.apk\` / \`.aab\`** (Android) via App Store / Play Store | You must test upgrades (v2.1 → v2.2 preserving login & local storage) and clean installs |
| **Release & Rollback Speed** | Fix production bug in 5 minutes via CI deploy | App Store / Play Store review takes hours to days; users stay on **old versions** for months! | Backend APIs must stay **backward-compatible** with older app versions still in the wild |
| **Hardware & OS Integration** | Limited browser APIs | Deep access to **Camera, GPS, Face ID / Fingerprint, Push Notifications, Bluetooth, Offline SQLite** | Must test OS permission prompts (Allow / Deny / Ask Next Time) and hardware edge cases |
| **Execution Lifecycle** | Browser tab open or closed | **Foreground → Background → Suspended → OS Killed** (memory pressure) | Apps must restore state cleanly when reopened after a phone call or low-memory kill |
| **Testing Strategy** | Playwright / Cypress on Chromium, Firefox, WebKit | **Mobilewright** (native iOS & Android) + real-device smoke tests | Web responsive checks do NOT replace native app testing |

---

### What About Cross-Platform & Hybrid Apps?
- **React Native / Expo / .NET MAUI:** Developers write JavaScript/TypeScript or C#, which renders **real native iOS and Android UI components** underneath — meaning **Mobilewright** inspects them natively through the OS Accessibility Tree!
- **Hybrid / WebView Apps (Capacitor / Ionic / in-app checkout screens):** A native app shell embeds a miniature browser (**WebView**) inside a screen. QA must watch carefully for **context switches**, cookie sharing, and back-button glitches between native screens and embedded WebViews!`,
      codeSnippet: `# Practical Mobile Release Smoke Checklist (Before App Store / Play Store Submission)
[ ] 1. Build Identity: Verify Version Name (e.g., 3.4.0), Build Number, and Bundle ID / Package Name
[ ] 2. Clean Install vs. Upgrade:
       - Clean install on fresh OS -> onboarding + login succeeds
       - Upgrade over previous production version (3.3.x -> 3.4.0) -> session & local cache stay intact
[ ] 3. Backward Compatibility: Confirm old app version (N-1) still works against updated backend APIs
[ ] 4. Permissions Matrix: Test "Allow", "Allow Once", and "Don't Allow" for Camera, Location & Notifications
[ ] 5. Offline & Weak Network: Toggle Airplane Mode mid-checkout -> graceful retry banner (zero crash!)
[ ] 6. Background / Kill Recovery: Send app to background for 60s -> reopen -> form state preserved`,
    },
    {
      slug: "simulators-emulators-real-devices-and-fragmentation",
      title: "iOS Simulators, Android Emulators, Real Devices & Fragmentation",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Simulator vs. Emulator vs. Real Device — Explained Simply
Freshers frequently mix up **Simulator** and **Emulator** in interviews. Here is the plain-English difference:

| Environment | Platform | How It Works | Best Used For | Key Limitations |
| :--- | :--- | :--- | :--- | :--- |
| **iOS Simulator** (Xcode on macOS) | iOS / iPadOS | **Simulates** the iOS OS APIs natively on your Mac's CPU (fast!). Does *not* emulate iPhone ARM hardware sensors. | Fast local dev, PR CI smoke tests, layout & accessibility tree checks | No real Camera, Bluetooth, cellular modem, real battery drain, or true iPhone RAM limits |
| **Android Emulator** (Android Studio AVD) | Android | **Emulates** virtual Android hardware + OS image (AVD) on macOS, Linux, or Windows | Automated CI suites, testing Android 13/14/15 + different screen sizes | Slower than iOS Simulator without hardware virtualization; no real carrier/sensor physics |
| **Physical Real Device** | iOS & Android | Actual phone connected via USB or hosted in a **Cloud Device Farm** (BrowserStack, Sauce Labs, AWS Device Farm, Mobile Next Cloud) | Release sign-off, biometrics, camera/QR scanning, push notifications, real 4G/5G latency & thermal throttling | Higher cost & slower to provision than local simulators |

---

### Understanding Mobile Device Fragmentation
Unlike desktop browsers where 95% of users run a few standard widths, mobile QA deals with **Device Fragmentation**:
- **Android Ecosystem:** Thousands of device models (Samsung One UI, Google Pixel Stock Android, Xiaomi MIUI, foldables) running Android 11–15 with different manufacturer battery-kill rules and back-gesture styles.
- **iOS Ecosystem:** Tighter OS adoption (most users upgrade quickly), but still spans iPhone SE (small 4.7" screen), Dynamic Island Pro Max screens, iPads, and iOS 16–18.
- **Display & Accessibility Settings:** Safe areas (notches, home indicators), **Portrait vs. Landscape rotation**, **Dark Mode**, and **OS Dynamic Type / Large Font Scaling (200%)** — text truncation and clipped buttons are among the most common real-world mobile bugs!

\`\`\`mermaid
flowchart LR
  PR["Every Pull Request<br/>Fast & Cheap"] --> Sim["iOS Simulator + Android Emulator<br/>(Mobilewright Automated Suite)"]
  Sim --> Nightly["Nightly / Release Candidate<br/>High Confidence"]
  Nightly --> Real["Top 5–8 Real Cloud Devices<br/>(Analytics-Driven Device Matrix)"]
\`\`\`

> **Senior SDET Strategy:** Never try to buy 50 phones! Pull your company's **production analytics** (Firebase / Amplitude) to identify the **top 80% of real user devices & OS versions** (e.g., 2 iPhones + 3 Androids covering small, large, and budget low-RAM phones) for release validation.`,
      codeSnippet: `# Essential Mobile QA CLI Inspection Commands (macOS / Linux)

# --- Android (ADB: Android Debug Bridge) ---
adb devices                              # List connected Android devices & emulators
adb install -r ./app-release.apk         # Install/upgrade APK on target device
adb shell pm clear com.example.myapp     # Reset app storage & cache (clean-install test)
adb logcat *:E                           # Stream Android crash & error logs in real time

# --- iOS Simulator (Xcode simctl on macOS) ---
xcrun simctl list devices booted         # List currently running iOS Simulators
xcrun simctl install booted ./MyApp.app  # Install .app bundle into booted Simulator
xcrun simctl launch booted com.example.myapp
xcrun simctl privacy booted reset all com.example.myapp  # Reset iOS permissions`,
    },
    {
      slug: "mobile-specific-testing-scenarios-and-checklists",
      title: "Mobile-Specific Testing: Gestures, Permissions, Interruptions & Offline",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### 6 Bug Categories Unique to Mobile Apps (That Web Testers Miss!)
When interviewing for a Mobile QE / Full-Stack SDET role, mentioning these six mobile-native failure modes immediately sets you apart:

1. **Touch Gestures & Hit Targets:**
   - **Tap, Double-Tap, Long-Press, Swipe (left/right/up/down), Pull-to-Refresh, Pinch-to-Zoom.**
   - Accessibility touch-target minimum: **44×44 pt on iOS** and **48×48 dp on Android** (tiny close \`X\` buttons are frustrating and fail mobile accessibility!).
   - On-screen **Virtual Keyboard** handling: Does opening the keyboard cover the "Submit" button? Does the field use the right keyboard type (\`email\`, \`numeric\` keypad for OTP/PIN)?
2. **OS Permission Flows (Privacy Controls):**
   - Camera, Photo Library, Precise vs. Approximate Location, Push Notifications, Biometrics (Face ID / Touch ID).
   - **Golden QA Rule:** Always test the **Deny** path! Clicking "Don't Allow" on Location must show a helpful message + button to open OS Settings — **never crash or loop infinitely**.
3. **App Lifecycle & Interruptions:**
   - Backgrounding mid-form, switching to another app for an OTP code, incoming phone call, low-battery 10% popup, or screen lock/unlock.
   - Verify the app does **not** wipe typed form fields or double-charge payments upon resuming!
4. **Flaky Networks & Offline Mode:**
   - Walking into an elevator (5G → 3G → Offline → Wi-Fi mid-API-request).
   - Verify idempotent retries, clear offline banners, cached read views, and zero unhandled Promise crashes.
5. **Deep Links & Universal Links:**
   - Clicking an email/SMS link (\`myapp://tracks/playwright\` or \`https://app.example.com/reset-password\`) should launch the exact screen directly — both when the app is **already running (warm start)** and **completely closed (cold start)**.
6. **Non-Functional Mobile Health:**
   - **Cold Launch Time** (target < 2s), **App Binary Size**, **Battery/CPU drain**, **Memory Leaks** (OOM crashes on budget 3GB RAM Android phones), and **Secure Local Storage** (tokens stored in **iOS Keychain / Android Keystore**, never plaintext logs or SharedPreferences!).`,
      codeSnippet: `# Mobile QA Bug Report Template (What Developers Need to Fix Mobile Bugs Fast)
Title: [iOS 18.2][iPhone 15] Checkout screen crashes after denying Location permission

Environment:
- App Version / Build: v3.4.0 (build 412) - Staging
- Device & OS: iPhone 15 (Physical Device), iOS 18.2
- Network: 4G LTE -> toggled Airplane Mode ON during step 3
- Account Role: Standard Learner (learner@nextgenqe.dev)

Steps to Reproduce:
1. Clean install build 412 and sign in.
2. Tap "Find Nearby Center" -> OS Location prompt appears.
3. Tap "Don't Allow" -> tap "Retry".

Expected Result:
- App displays inline message explaining location is disabled with an "Open Settings" CTA.

Actual Result:
- App terminates immediately (SIGABRT crash).

Evidence Attached:
- Screen recording (.mp4) + Xcode crash log (.ips) / Android logcat stack trace`,
    },
    {
      slug: "mobilewright-architecture-vs-appium-and-setup",
      title: "Why Mobilewright vs. Legacy Appium: Architecture, Setup & Doctor",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### The Mobile Equivalent of Selenium → Playwright: Appium → Mobilewright
For over a decade, **Appium** was the default cross-platform mobile automation tool — built directly on the **Selenium WebDriver HTTP protocol**. Just like Selenium on the web, Appium comes with heavy operational pain:
- Running and babysitting a separate **Appium Server** process
- Installing fragile platform drivers (**XCUITest**, **UiAutomator2**) and matching version matrices
- Writing massive **Desired Capabilities JSON** objects
- Slow XML page-source dumps and brittle XPath selectors (\`//XCUIElementTypeOther[2]/XCUIElementTypeButton[1]\`)

**Mobilewright** (\`mobile-next/mobilewright\`) brings **Playwright's modern architecture and exact TypeScript API** to native iOS & Android testing!

\`\`\`mermaid
flowchart LR
  subgraph Legacy["Legacy Appium Stack"]
    ATest["Test Script"] -->|"HTTP JSON"| AServer["Appium Server"]
    AServer -->|"WebDriver Proxy"| ADriver["XCUITest / UiAutomator2"]
    ADriver --> ADev["iOS / Android Device"]
  end

  subgraph Modern["Modern Mobilewright Stack"]
    MTest["Mobilewright TS Spec<br/>(screen.getByRole + auto-wait)"] -->|"Direct Native Bridge<br/>(adb / mobilecli · No Appium Server!)"| MTree["Native OS Accessibility Tree<br/>(iOS Simulator / Android Emulator / Real Device)"]
  end
\`\`\`

---

### Mobilewright vs. Appium vs. Native Frameworks
| Criterion | Mobilewright (Modern JS/TS) | Appium (Legacy WebDriver) | XCTest / Espresso (Native) |
| :--- | :--- | :--- | :--- |
| **API Style** | **Playwright-style** (\`screen.getByRole\`, \`.tap()\`, auto-wait) | Verbose WebDriver + Capabilities JSON | Swift (iOS only) / Kotlin (Android only) |
| **Server Setup** | **Zero external server** — direct \`adb\` & \`mobilecli\` | Requires Appium server + driver plugins | Built into Xcode / Android Studio |
| **Cross-Platform** | **1 unified TypeScript suite** for iOS + Android | 1 suite (often fragmented XPaths per OS) | Must maintain 2 separate codebases |
| **Supported App Tech** | SwiftUI, UIKit, Jetpack Compose, Android Views, **React Native, Expo, Capacitor, .NET MAUI** | Broad native & hybrid | Platform-locked |
| **AI Agent Support** | Native **Mobile MCP** (accessibility tree driven) | Community plugins | Limited |

---

### Quick Setup & Environment Verification
**Prerequisites:**
- **Node.js 22.12+**
- **For iOS:** macOS with **Xcode** + iOS Simulator runtime installed
- **For Android:** **Android SDK** with \`ANDROID_HOME\` configured and an AVD Emulator created

Scaffold a project and verify your machine in two commands:
\`\`\`bash
npm init mobilewright@latest
npx mobilewright doctor   # Verifies Node, Xcode simctl, Android adb & booted devices!
npx mobilewright test     # Runs your mobile test suite
\`\`\``,
      codeSnippet: `// mobilewright.config.ts — Cross-platform iOS & Android configuration
import { defineConfig } from "mobilewright";

export default defineConfig({
  testDir: "./mobile-tests",
  timeout: 30_000,
  bundleId: "com.nextgenqe.mobile", // iOS Bundle ID / Android Package Name
  use: {
    actionTimeout: 15_000,
  },
  projects: [
    {
      name: "ios-simulator",
      use: {
        platform: "ios",
        deviceName: /iPhone 16/,
        app: "./builds/NextGenQE.app",
      },
    },
    {
      name: "android-emulator",
      use: {
        platform: "android",
        deviceName: /Pixel/,
        app: "./builds/nextgenqe-release.apk",
      },
    },
  ],
});`,
    },
    {
      slug: "mobilewright-screen-locators-and-touch-actions",
      title: "Playwright-to-Mobilewright: screen Fixture, Locators & Touch Actions",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Zero Learning Curve If You Know Playwright!
Because Mobilewright mirrors Playwright's design philosophy, every locator habit you built in Step 03 transfers straight to native iOS and Android testing:

| Concept | Playwright (Web) | Mobilewright (Native iOS & Android) |
| :--- | :--- | :--- |
| **Primary Fixture** | \`async ({ page }) => { ... }\` | \`async ({ screen, device }) => { ... }\` |
| **Accessible Role Locator** | \`page.getByRole("button", { name: "Sign In" })\` | \`screen.getByRole("button", { name: "Sign In" })\` |
| **Form Field by Label** | \`page.getByLabel("Email")\` | \`screen.getByLabel("Email")\` |
| **Visible Text Locator** | \`page.getByText("Welcome back")\` | \`screen.getByText("Welcome back")\` |
| **Test ID Locator** | \`page.getByTestId("submit-btn")\` | \`screen.getByTestId("submit-btn")\` (\`accessibilityIdentifier\` on iOS / \`resource-id\` or \`testTag\` on Android) |
| **Primary Pointer Action** | \`await locator.click()\` | \`await locator.tap()\` |
| **Auto-Retrying Assertion** | \`await expect(locator).toBeVisible()\` | \`await expect(locator).toBeVisible()\` |

---

### How Accessibility Tree Locators Make Tests Cross-Platform
In legacy Appium, iOS elements had tags like \`XCUIElementTypeButton\` while Android used \`android.widget.Button\` — forcing QA engineers to maintain ugly \`if (isIOS) ... else ...\` locator maps!

**Mobilewright reads the native OS Accessibility Tree** on both platforms and normalizes roles, labels, text, and test IDs into **one clean locator API**:
- **Auto-Waiting:** Calling \`.tap()\` or \`.fill()\` automatically waits for the native element to appear, finish animating, and become interactive — zero \`sleep(3000)\`!
- **Retrying Assertions:** \`await expect(screen.getByText("Track Completed")).toBeVisible()\` polls the live accessibility tree until true or timeout.
- **Interactive Codegen:** Just like \`playwright codegen\`, Mobilewright can record real interactions on your Simulator/Emulator and emit clean accessibility-first TypeScript code!`,
      codeSnippet: `// mobile-tests/auth-and-roadmap.spec.ts
import { test, expect } from "@mobilewright/test";

test.describe("Native App Authentication & Roadmap Smoke", () => {
  test("learner signs in and opens Step 01 Track", async ({ screen }) => {
    // 1. User-facing accessibility locators — identical across iOS & Android!
    await screen.getByLabel("Email").fill("learner@nextgenqe.dev");
    await screen.getByLabel("Password").fill("Learner@1234");
    await screen.getByRole("button", { name: "Sign In" }).tap();

    // 2. Auto-retrying assertion waits cleanly for API login + screen transition
    await expect(screen.getByText("Learning Roadmap")).toBeVisible();

    // 3. Navigate into Track 01 via accessible label/text
    await screen.getByText("QA Foundations").tap();
    await expect(
      screen.getByRole("heading", { name: /QA Foundations/i })
    ).toBeVisible();
  });

  test("shows validation message on invalid login credentials", async ({ screen }) => {
    await screen.getByLabel("Email").fill("wrong@example.com");
    await screen.getByLabel("Password").fill("BadPass123");
    await screen.getByRole("button", { name: "Sign In" }).tap();

    await expect(screen.getByText(/Invalid email or password/i)).toBeVisible();
  });
});`,
    },
    {
      slug: "mobilewright-gestures-device-lifecycle-and-cross-platform",
      title: "Gestures (swipe), App Lifecycle (device Fixture) & Real Mobile Flows",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Controlling Gestures & Native Device State in Mobilewright
Real mobile journeys involve far more than tapping buttons — users scroll long feeds, swipe cards, hit hardware buttons, background the app, and handle native OS alerts. Mobilewright exposes two clean fixtures for this:

1. **\`screen\` Fixture — Touch & Gesture Interactions:**
   - \`await screen.swipe("up")\` / \`await screen.swipe("down")\` — Natural center-screen directional swipes for scrolling feeds and pull-to-refresh.
   - Custom distance & speed: \`await screen.swipe("down", { distance: 350, duration: 500 })\` for precise pull-to-refresh or drawer interactions.
2. **\`device\` Fixture — Hardware & App Lifecycle Control:**
   - **Clean App Restart between tests:** \`await device.terminateApp(bundleId)\` followed by \`await device.launchApp(bundleId)\` guarantees deterministic cold-start state!
   - **Hardware Buttons:** \`await device.pressButton("HOME")\` (background the app) or \`await device.pressButton("BACK")\` (Android system back navigation).

---

### Mistake vs. Best Practice in Cross-Platform Mobile Automation
| Mistake (Flaky Mobile Tests) | Best Practice (Production Mobilewright) | Why It Matters |
| :--- | :--- | :--- |
| Using pixel coordinates (\`tap(210, 640)\`) | Use \`screen.getByRole()\` / \`getByLabel()\` / \`getByTestId()\` | Coordinates break instantly between iPhone SE, iPhone 16 Pro Max, and Pixel 9 |
| Leaving app logged in between tests | Reset state cleanly in \`beforeEach\` via \`device.terminateApp()\` + \`launchApp()\` | Prevents state bleed and flaky ordering failures |
| Hardcoding \`await new Promise(r => setTimeout(r, 3000))\` | Rely on Mobilewright's auto-waiting & \`await expect(...).toBeVisible()\` | Eliminates slow, race-prone test runs |
| Forgetting accessibility IDs in React Native / SwiftUI / Compose | Partner with mobile devs to add \`testID\` / \`accessibilityIdentifier\` / \`Modifier.testTag()\` | Shift-Left collaboration guarantees rock-solid cross-platform locators |`,
      codeSnippet: `// mobile-tests/gestures-and-lifecycle.spec.ts
import { test, expect } from "@mobilewright/test";

test.describe("Mobile Gestures & App Lifecycle", () => {
  test.beforeEach(async ({ device, bundleId }) => {
    // Guarantee clean cold start before each test
    await device.terminateApp(bundleId).catch(() => {});
    await device.launchApp(bundleId);
  });

  test("scrolls down roadmap feed and preserves state after backgrounding", async ({
    screen,
    device,
    bundleId,
  }) => {
    await expect(screen.getByText("Learning Roadmap")).toBeVisible();

    // 1. Scroll down with natural swipe gesture to reach Capstone card
    await screen.swipe("up");
    await screen.swipe("up", { distance: 400, duration: 450 });
    await expect(screen.getByText("AI-Driven Quality Engineering")).toBeVisible();

    // 2. Simulate user pressing Home button (backgrounding) and returning
    await device.pressButton("HOME");
    await device.launchApp(bundleId);

    // 3. Verify app restores cleanly without crashing or losing context
    await expect(screen.getByText("AI-Driven Quality Engineering")).toBeVisible();
  });

  test("pull-to-refresh reloads latest curriculum items", async ({ screen }) => {
    await screen.swipe("down", { distance: 350, duration: 500 });
    await expect(screen.getByText("QA Foundations")).toBeVisible();
  });
});`,
    },
    {
      slug: "mobile-cicd-cloud-devices-and-mobile-mcp",
      title: "Mobile CI/CD, Cloud Device Farms & AI-Driven Mobile MCP",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Running Mobilewright in GitHub Actions & Cloud Device Farms
Mobile CI/CD has one unique infrastructure constraint compared to web CI: **iOS Simulators require macOS runners** (e.g., \`macos-15\` on GitHub Actions), whereas **Android Emulators** run fast on KVM-accelerated Linux runners or macOS!

\`\`\`mermaid
flowchart LR
  PR["GitHub Pull Request"] --> AndroidJob["ubuntu-latest / macOS<br/>Android Emulator + Mobilewright"]
  PR --> IOSJob["macos-15 Runner<br/>Xcode iOS Simulator + Mobilewright"]
  AndroidJob --> Gate["PR Quality Gate"]
  IOSJob --> Gate
  Gate -->|"Nightly / Release Tag"| Cloud["Cloud Real-Device Farm<br/>(Mobile Next Cloud / BrowserStack / Sauce Labs)"]
\`\`\`

#### Cost-Smart Mobile CI Strategy
- **On Every PR:** Run fast \`@smoke\` tests on 1 iOS Simulator + 1 Android Emulator (catches 90% of regressions in < 5 minutes).
- **On Release Candidates (Pre-Store Upload):** Route the same \`npx mobilewright test\` suite to **real physical devices** in a cloud device farm (e.g., Mobile Next Cloud, BrowserStack, or Sauce Labs) across your top analytics-driven OS/device matrix!

---

### AI-Driven Mobile QE with Mobile MCP
Just as **Playwright MCP (\`@playwright/mcp\`)** lets AI agents inspect a web page's live accessibility tree instead of guessing CSS selectors, **Mobilewright includes Mobile MCP**!
- AI coding agents connect directly to a running iOS Simulator, Android Emulator, or real phone via **Mobile MCP**.
- Instead of burning tokens sending blurry screenshots and guessing pixel \`(x, y)\` tap coordinates, the AI reads the **structured native accessibility tree**, explores screens live, and generates grounded, accurate \`@mobilewright/test\` TypeScript specs!
- Combined with our **AI-Driven QE Capstone**, your team can run one unified AI testing stack across **Web (Playwright MCP)** AND **Native Mobile (Mobile MCP)** in pure TypeScript!`,
      codeSnippet: `# .github/workflows/mobile-e2e.yml — Running Mobilewright on iOS Simulator in CI
name: Mobilewright Native CI Gate

on:
  pull_request:
    branches: [main]

jobs:
  ios-mobilewright:
    runs-on: macos-15
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci

      # Verify Xcode simctl & device readiness before test run
      - run: npx mobilewright doctor

      # Execute Mobilewright suite against iOS Simulator project
      - run: npx mobilewright test --project=ios-simulator

      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: mobilewright-ios-report
          path: test-results/`,
      quiz: {
        title: "Mobile Testing & Mobilewright Quiz",
        questions: [
          {
            question:
              "Why is resizing Chrome DevTools to iPhone dimensions NOT enough to test a native iOS/Android app?",
            options: [
              "Chrome DevTools cannot render CSS media queries",
              "Mobile Web only tests browser HTML/CSS DOM, whereas native apps use OS native view trees, binary installs (.ipa/.apk), hardware permissions, app backgrounding, and App Store version lifecycles",
              "Native apps do not use REST APIs",
              "Playwright cannot test responsive web layouts",
            ],
            correctIndex: 1,
            explanation:
              "Responsive browser testing only validates Mobile Web. Native mobile apps run directly on iOS/Android OS view hierarchies with unique permissions, gestures, lifecycle, and binary upgrade behaviors.",
          },
          {
            question:
              "What is the key architectural difference between legacy Appium and Mobilewright?",
            options: [
              "Mobilewright only tests mobile websites inside Chrome",
              "Mobilewright eliminates the separate Appium WebDriver server & capabilities JSON by communicating directly with native OS tooling (adb / mobilecli) and accessibility trees using Playwright-style TypeScript",
              "Appium only supports iOS while Mobilewright only supports Android",
              "Mobilewright requires Java and TestNG XML files",
            ],
            correctIndex: 1,
            explanation:
              "Mobilewright removes the Appium WebDriver proxy layer and brings Playwright's accessibility-first locators, auto-waiting, and TypeScript DX directly to native iOS & Android.",
          },
          {
            question:
              "In Mobilewright, which fixture pair replaces Playwright's `page` for tapping UI elements and restarting the native app?",
            options: [
              "`browser` and `context`",
              "`screen` (for locators, `.tap()`, `.swipe()`) and `device` (for `terminateApp()`, `launchApp()`, `pressButton()`)",
              "`driver` and `desiredCaps`",
              "`cy` and `window`",
            ],
            correctIndex: 1,
            explanation:
              "Mobilewright provides `screen` for UI interactions/gestures (`getByRole`, `.tap()`, `.swipe()`) and `device` for OS/hardware lifecycle controls.",
          },
        ],
      },
    },
    {
      slug: "mobilewright-webviews-inspector-codegen-and-pom",
      title: "Hybrid WebViews, Device APIs (Deep Links/GPS), Inspector, Codegen & Sharding",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### 1. Unified Device API (\`device\`) & Hybrid WebViews
Modern mobile apps frequently mix native screens with embedded web pages (checkout, OAuth, Capacitor/Ionic/Cordova). Mobilewright handles **both** in one TypeScript spec without switching tools:
- **Deep Links:** \`await device.goto("myapp://settings")\`
- **App Lifecycle & Locales:** \`await device.launchApp("com.example.app", { locales: ["fr-FR"] })\`
- **Geolocation & Orientation:** \`await device.setGeolocation({ latitude: 37.7749, longitude: -122.4194 })\` and screen rotation
- **Playwright-Compatible WebView Switching:** Step directly inside an embedded WKWebView / Android WebView via **\`const page = await screen.getByWebView().page()\`** — then use standard Playwright \`page.getByRole("button").click()\` inside it!

\`\`\`mermaid
flowchart LR
  Native["Native Screen (screen.getByRole / .tap())"] -->|"Opens Embedded WebView"| Switch["const page = await screen.getByWebView().page()"]
  Switch --> Web["Standard Playwright API (page.getByRole / .click())"]
\`\`\`

---

### 2. Mobilewright Inspector, Codegen, POM & Sharded Reporting
- **Live Inspector:** \`npx mobilewright inspect\` opens a browser UI to browse the native view tree, inspect screenshots, and copy ranked semantic locators.
- **Interactive Codegen:** \`npx mobilewright codegen\` records taps, text input, assertions, Home/Back presses, URLs, and GPS locations directly into clean TypeScript.
- **POM & Custom Fixtures:** Structure reusable Screen Objects using \`Screen\` and \`Locator\` types from \`@mobilewright/core\`, and extend \`@mobilewright/test\` fixtures.
- **Built-In Reporters & Sharding:** HTML (\`npx mobilewright show-report\`), JSON, JUnit, Allure, screenshot-on-failure, \`video: "retain-on-failure"\`, and merging sharded CI blob reports with \`npx mobilewright merge-reports\`!
- **Framework Support Note:** Automates UIKit, SwiftUI, Jetpack Compose, Android Views, React Native, Expo, .NET MAUI, Capacitor/Cordova, and NativeScript natively (note: Flutter's custom Skia/Impeller canvas rendering requires Flutter-specific semantics bridging).`,
      codeSnippet: `// Hybrid Native + WebView + Deep Link + Geolocation in Mobilewright
import { test, expect } from "@mobilewright/test";

test("switches cleanly from native deep link into embedded WebView checkout", async ({
  screen,
  device,
}) => {
  await device.setGeolocation({ latitude: 13.0827, longitude: 80.2707 });
  await device.goto("myapp://checkout");

  // Step seamlessly into embedded Capacitor / WKWebView
  const webPage = await screen.getByWebView().page();
  await webPage.getByRole("button", { name: "Pay Now" }).click();
  await expect(webPage.getByText("Order Confirmed")).toBeVisible();
});`,
    },
    {
      slug: "mobilewright-docker-and-github-actions-cicd",
      title: "Docker & CI/CD · Dockerized Android Emulator + GitHub Actions Pipeline for Mobilewright",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### 1. Containerizing Mobilewright (Android Emulator in Docker vs. macOS iOS Runners)
Dockerizing mobile automation brings **reproducible SDK versions, deterministic ADB tooling, and zero "works on my machine" drift**—with one key OS rule every QE engineer must know:
- **Android (Linux Containers + KVM):** Android Emulators run inside Linux Docker containers when hardware virtualization (\`/dev/kvm\`) is mounted (on Linux CI runners or local Linux/WSL2 hosts).
- **iOS (macOS Runners Only):** Apple's Xcode Simulator requires macOS/Darwin—it **cannot** run inside Linux Docker containers, so GitHub Actions uses \`macos-15\` runners for iOS while Linux Docker handles Android!

\`\`\`mermaid
flowchart LR
  Commit["Git Push / Pull Request"] --> AndroidDocker["Linux Runner (KVM) + Docker Compose<br/>Android Emulator + Mobilewright"]
  Commit --> MacIOS["macOS-15 Runner (Native Xcode)<br/>iOS Simulator + Mobilewright"]
  AndroidDocker --> Merge["npx mobilewright merge-reports"]
  MacIOS --> Merge
  Merge --> Gate["Unified PR Quality Gate + HTML Artifact"]
\`\`\`

---

### 2. Multi-Container Compose Architecture & Ephemeral Cleanliness
In \`docker-compose.mobile.yml\`, separate the **Android Emulator sidecar** from your **Mobilewright test runner** so tests wait for \`adb wait-for-device\` and \`sys.boot_completed=1\` before executing:
- Mount your compiled \`.apk\` build artifact into \`/apps/app-release.apk\` (read-only).
- Pass \`ADB_SERVER_SOCKET=tcp:android-emulator:5037\` or connect via ADB over TCP (\`adb connect android-emulator:5555\`).
- Always upload \`test-results/\`, \`playwright-report/\`, and failure screenshots/videos with \`if: always()\` in GitHub Actions so CI failures are immediately debuggable!`,
      codeSnippet: `# Dockerfile.mobilewright — Deterministic Node.js + Android SDK / ADB runner
FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \\
    android-tools-adb curl ca-certificates \\
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Verify Mobilewright CLI & native bridge health at image build time
RUN npx mobilewright --version

CMD ["sh", "-c", "adb connect \${ANDROID_ADB_HOST:-android-emulator:5555} && adb wait-for-device && npx mobilewright test --project=android-emulator --reporter=blob"]

# --- .github/workflows/mobilewright-docker-ci.yml ---
# jobs:
#   android-docker:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - name: Enable KVM for hardware-accelerated Android Emulator
#         run: |
#           echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm4all.rules
#           sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
#       - name: Run Mobilewright Android suite in Docker Compose
#         run: docker compose -f docker-compose.mobile.yml up --abort-on-container-exit --exit-code-from mobilewright-runner
#       - uses: actions/upload-artifact@v4
#         if: always()
#         with:
#           name: mobilewright-android-blob-report
#           path: blob-report/`,
    },
  ],
};
