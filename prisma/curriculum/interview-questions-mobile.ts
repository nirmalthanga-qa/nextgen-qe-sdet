import type { SeedInterviewQuestion } from "./interview-questions";

export const interviewQuestionsMobile: SeedInterviewQuestion[] = [
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "FOUNDATIONAL",
    question:
      "What are the core testing differences between a Web App, a Mobile Web App, a Hybrid App, and a Native Mobile App?",
    answerMd: `- **Web / Mobile Web App:** Runs inside a browser (Safari/Chrome) using HTML/CSS/JS DOM; deployed instantly via web servers with zero user install.
- **Native Mobile App (Swift/SwiftUI, Kotlin/Jetpack Compose):** Installed as \`.ipa\` / \`.apk\` / \`.aab\` binaries; renders OS native UI views, accesses hardware (Camera, Face ID, GPS, Push), handles background/kill lifecycles, and requires backend **backward compatibility** because users delay app updates!
- **Cross-Platform Native (React Native / Expo / Flutter):** Single codebase compiling/bridging to real native OS UI trees.
- **Hybrid / WebView App (Capacitor / Ionic):** Native app shell embedding an internal browser WebView — QA must verify native-to-WebView context handoffs, auth cookies, and back-button navigation.`,
    followUpTip:
      "Emphasize backward compatibility: on web every user gets your new code on refresh, whereas on mobile 30% of users may still be running a 6-month-old `.ipa`/`.apk`!",
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "FOUNDATIONAL",
    question:
      "What is the difference between an iOS Simulator, an Android Emulator, and a Physical Real Device — and when should QA use each?",
    answerMd: `- **iOS Simulator (Xcode on macOS):** Simulates iOS OS APIs on Mac CPU (fast, ideal for local dev & PR smoke suites) — does NOT emulate real iPhone ARM hardware, camera, Bluetooth, or real RAM/battery constraints.
- **Android Emulator (AVD):** Virtualizes Android hardware + OS image across macOS/Linux/Windows — great for automated CI across Android versions and screen densities.
- **Physical Real Device (local USB or Cloud Device Farm):** Mandatory before store release for biometrics, camera/QR scanning, push notifications, real 4G/5G handoffs, thermal throttling, and low-RAM OOM testing.`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "FOUNDATIONAL",
    question:
      "What mobile-specific testing scenarios should every QA include that do NOT exist in desktop web testing?",
    answerMd: `1. **Touch Gestures & Hit Targets:** Tap, long-press, swipe, pinch-to-zoom, pull-to-refresh, virtual keyboard occlusion, and ≥ 44pt / 48dp touch targets.
2. **OS Permission Flows:** Testing *Allow*, *Allow Once*, and especially **Don't Allow (Deny)** for Camera, Location, and Notifications without crashes.
3. **App Lifecycle & Interruptions:** Backgrounding mid-form, incoming phone call/SMS, screen lock, low-battery alert, and OS memory kill recovery.
4. **Network Transitions & Offline Mode:** 5G → 3G → Airplane Mode mid-request (no duplicate orders, graceful retry UI).
5. **Install, Upgrade & Deep Links:** Clean install vs. upgrading over version \`N-1\` preserving user data, plus warm-start and cold-start Universal/Deep Link routing.`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "SENIOR",
    question:
      "How does Mobilewright differ architecturally from legacy Appium?",
    answerMd: `- **Appium (Legacy WebDriver):** Requires running a separate Appium server, configuring XCUITest/UiAutomator2 drivers, maintaining verbose Desired Capabilities JSON, and parsing slow XML UI dumps (often leading to brittle XPath locators and explicit sleeps).
- **Mobilewright (\`mobile-next/mobilewright\`):** Eliminates the Appium server layer and communicates directly via native OS tooling (\`adb\` for Android, \`mobilecli\` for iOS) against the **native OS Accessibility Tree**.
- It brings **Playwright's exact TypeScript DX** (\`screen.getByRole\`, \`getByLabel\`, \`.tap()\`, built-in auto-waiting, auto-retrying assertions, and **Mobile MCP** for AI agents) across iOS and Android.`,
    followUpTip:
      "Draw the clean parallel for interviewers: Selenium → Playwright on the web is now happening as Appium → Mobilewright on native mobile!",
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "FOUNDATIONAL",
    question:
      "How do Playwright web concepts map to Mobilewright native mobile tests?",
    answerMd: `- \`page\` fixture → **\`screen\`** (UI locators, \`.tap()\`, \`.fill()\`, \`.swipe()\`) + **\`device\`** (app lifecycle \`terminateApp\`, \`launchApp\`, hardware \`pressButton\`).
- \`page.click()\` → **\`screen.getByRole("button", { name: "Sign In" }).tap()\`**.
- \`playwright.config.ts\` → **\`mobilewright.config.ts\`** with \`bundleId\`, \`platform: "ios" | "android"\`, \`deviceName\`, and \`app\` binary path.
- Auto-waiting and web-first assertions (\`await expect(screen.getByText(...)).toBeVisible()\`) work identically without manual \`sleep()\`.`,
    codeExample: `import { test, expect } from "@mobilewright/test";

test("signs in on iOS and Android", async ({ screen }) => {
  await screen.getByLabel("Email").fill("learner@nextgenqe.dev");
  await screen.getByRole("button", { name: "Sign In" }).tap();
  await expect(screen.getByText("Learning Roadmap")).toBeVisible();
});`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "SENIOR",
    question:
      "How do you write ONE cross-platform automation suite that works reliably on both iOS and Android without brittle XPaths?",
    answerMd: `1. **Target the Native Accessibility Tree, never XPaths or pixel coordinates:** Use semantic roles (\`getByRole\`), accessible labels (\`getByLabel\`), and visible text (\`getByText\`).
2. **Shift-Left with Mobile Developers on Test IDs:** Standardize shared identifiers across platforms — \`accessibilityIdentifier\` (SwiftUI/UIKit), \`Modifier.testTag()\` / \`resource-id\` (Android), or \`testID\` (React Native/Expo) — accessed uniformly via \`screen.getByTestId()\`.
3. **Configure platform projects cleanly in \`mobilewright.config.ts\`:** Define separate \`ios-simulator\` and \`android-emulator\` projects sharing the exact same TypeScript spec files!`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "SENIOR",
    question:
      "How do you handle test isolation and app state reset between mobile E2E tests?",
    answerMd: `Mobile apps persist login sessions, SQLite caches, and navigation stacks on the device across test runs — causing flaky cascading failures if not reset!
- **Fast Isolation in \`beforeEach\`:** Call \`await device.terminateApp(bundleId)\` followed by \`await device.launchApp(bundleId)\` to guarantee a clean cold start.
- **Deep Clean / Fresh Install State:** Use \`adb shell pm clear <package>\` (Android) or \`xcrun simctl privacy booted reset\` / app reinstall when testing onboarding or first-time OS permission prompts.
- **API Seeding:** Seed user state via backend REST APIs before launching the app rather than clicking through 5 onboarding screens in every test.`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "SENIOR",
    question:
      "How do you choose a mobile device testing matrix when Android has thousands of device models?",
    answerMd: `Never guess or test random phones — build an **Analytics-Driven Risk Matrix**:
1. Pull real traffic data (Firebase Analytics / Amplitude / Sentry) to identify the **top 80% of active devices & OS versions**.
2. Cover key boundary dimensions with **5–8 strategic devices**:
   - **iOS:** 1 latest flagship (Dynamic Island / large screen) + 1 compact/older iOS version (e.g., iPhone SE).
   - **Android:** 1 Google Pixel (Stock Android latest) + 1 Samsung Galaxy (One UI) + 1 budget/low-RAM Android (3–4GB RAM to catch OOM & animation jank!).
3. Run fast **Simulators/Emulators on every PR** and the **real-device cloud matrix nightly / pre-release**.`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "SENIOR",
    question:
      "How do you test an app upgrade (e.g., v2.1 → v2.2) and why do upgrade bugs frequently escape into production?",
    answerMd: `CI pipelines usually run tests on a **fresh install**, which completely misses local database schema migrations (SQLite/Realm/AsyncStorage) and cached auth token format changes!
- **Upgrade Test Procedure:**
  1. Install the **previous production release (\`v2.1\`)** on a device/emulator.
  2. Sign in, save offline items/preferences, and put the app into a realistic active state.
  3. Install the **new release candidate (\`v2.2\`) over the top** without uninstalling (\`adb install -r\` / TestFlight upgrade).
  4. Launch \`v2.2\` and verify zero migration crashes, preserved authentication, intact local data, and working API calls.`,
  },
  {
    category: "Mobile Testing & Mobilewright",
    difficulty: "LEAD",
    question:
      "How do you design a fast, cost-effective Mobile CI/CD pipeline with Mobilewright and Mobile MCP?",
    answerMd: `1. **PR Gate (< 5 mins):** Run \`npx mobilewright doctor\` + \`@smoke\` suite on GitHub Actions (\`macos-15\` for iOS Simulator, KVM-enabled Linux for Android Emulator), uploading traces/screenshots with \`if: always()\`.
2. **Release Gate (Real Devices):** Run the full regression suite against real cloud devices (Mobile Next Cloud / BrowserStack / Sauce Labs) on release tags before pushing to TestFlight / Google Play Internal Track.
3. **AI-Driven Authoring & Triage with Mobile MCP:** Connect coding agents to running simulators/emulators via **Mobile MCP** so they inspect the real native accessibility tree (instead of brittle screenshots) to author grounded \`@mobilewright/test\` specs and triage failures alongside web Playwright MCP!`,
    followUpTip:
      "Highlighting macOS runner cost control (smoke on PR, full real-device farm on nightly/release) shows real Staff/Lead SDET engineering judgment.",
  },
];
